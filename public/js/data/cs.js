(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.cs = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'cs-01', simId: 'cs-01-sorting', code: 'CS-01',
      title: 'Sorting Algorithms',
      topicName: 'Comparison Sorts & Asymptotic Complexity',
      shortDescription: 'Race Bubble, Selection, Insertion, Merge, and Quick Sort on random, reversed, and nearly-sorted arrays counting live comparisons and swaps.',
      academicLevel: 'Computer Science', difficulty: 'Beginner', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Live Sorting Visualizer Lab', is3D: false, motif: 'bars',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['sorting', 'quicksort', 'mergesort', 'insertion sort', 'bubble sort', 'big o', 'time complexity'],
      edu: {
        intro: 'Sorting arranges unordered records into monotonic sequence, serving as a classic laboratory for asymptotic O(n²) vs O(n log n) trade-offs, memory overhead, and stability.',
        objectives: [
          'Contrast O(n²) quadratic algorithms (Bubble, Selection, Insertion) against O(n log n) divide-and-conquer (Merge, Quick).',
          'Measure how nearly-sorted inputs let Insertion Sort approach O(n) linear speed.',
          'Evaluate in-place memory efficiency vs Merge Sort O(n) stability.'
        ],
        concept: 'Quadratic sorts compare/shift adjacent or remaining elements across ~n²/2 passes. Merge Sort splits arrays recursively and merges sorted halves in guaranteed O(n log n); Quick Sort partitions around a pivot in-place averaging O(n log n) with O(n²) worst case on degenerate pivots.',
        definitions: [
          { term: 'Time Complexity (Big-O)', def: 'Asymptotic growth rate of operations as array length n scales.' },
          { term: 'Stable Sort', def: 'Preserves original relative order among elements with equal keys.' },
          { term: 'In-Place Sort', def: 'Requires only O(1) or O(log n) extra memory beyond the input array.' }
        ],
        formula: 'Bubble/Insertion Worst: O(n²)   |   Merge: Θ(n log n), Space O(n)   |   Quick Avg: O(n log n)',
        variables: [
          { symbol: 'Algorithm', name: 'Sort Method', unit: '5 algos', meaning: 'Bubble, Selection, Insertion, Merge, Quick' },
          { symbol: 'Distribution', name: 'Input Order', unit: '3 presets', meaning: 'Random, Reversed, Nearly Sorted' },
          { symbol: 'N', name: 'Array Size', unit: '12–64', meaning: 'Number of elements' }
        ],
        units: 'Comparisons, Swaps/Writes, Steps',
        workedExample: {
          problem: 'Compare exact worst-case comparisons for n = 1,000 elements between Bubble Sort (~n²/2) and Merge Sort (~n log₂ n).',
          steps: [
            'Bubble Sort: 1000² / 2 = 500,000 comparisons.',
            'Merge Sort: 1000 × log₂(1000) ≈ 1000 × 10 = 10,000 comparisons (~50× faster!).'
          ],
          answer: '500,000 vs ~10,000 operations'
        },
        realWorld: ['Database ORDER BY external merge-sort disk pipelines', 'Timsort (hybrid Merge + Insertion) powering Python and Java sorting', 'Graphics depth-buffer & leaderboard ranking'],
        mistakes: ['Using Bubble Sort on large production lists — even Insertion Sort runs significantly faster and hits O(n) on nearly-sorted streams!', 'Thinking Quick Sort is always faster than Merge Sort — naive last-element Quick Sort degrades to O(n²) on already-sorted arrays unless randomized/median-of-3.'],
        levels: {
          beginner: 'Watch tall and short bars trade places while active comparison pointers flash.',
          intermediate: 'Compare Insertion Sort vs Quick Sort on Nearly Sorted vs Reversed presets.',
          advanced: 'Inspect recursion tree merge partitions and worst-case quadratic behavior.'
        },
        guidedExperiment: {
          goal: 'Compare O(n²) vs O(n log n) comparison counts and Insertion Sort best case.',
          steps: [
            'Set N = 40, Input = Random, run Bubble Sort and record total comparisons (~780).',
            'Reset with Merge Sort on N = 40 Random and note ~170 comparisons (over 4× fewer!).',
            'Switch Input = Nearly Sorted with Insertion Sort to witness near-linear O(n) finish.'
          ],
          observe: 'Algorithm choice beats micro-optimizations dramatically as N grows.'
        },
        challenge: {
          title: 'Fastest Sort on Reversed N = 40',
          description: 'Sort a Reversed array of size N = 40 in under 250 comparisons.',
          checkHint: 'Bubble/Insertion hit ~780 comparisons on Reversed! Use Merge Sort or Quick Sort.',
          targetSummary: 'Sort Reversed N=40 in < 250 comparisons'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Which sorting algorithm guarantees O(n log n) worst-case time complexity regardless of input order?', options: ['Quick Sort (naive pivot)', 'Insertion Sort', 'Merge Sort', 'Bubble Sort'], correctIndex: 2, explanation: 'Merge Sort always splits cleanly in half, yielding T(n) = 2T(n/2) + Θ(n) = Θ(n log n).', wrongExplanations: ['Naive Quick Sort degrades to O(n²) on sorted/reversed inputs.', 'Insertion hits O(n²) on reversed input.', 'Bubble is O(n²).'] },
        { type: 'prediction', prompt: 'An array of 10,000 integers is already 99% sorted (only 3 adjacent inversions). Which simple algorithm finishes fastest (~O(n))?', options: ['Selection Sort', 'Insertion Sort', 'Naive Quick Sort (last-element pivot)', 'Heap Sort'], correctIndex: 1, explanation: 'Insertion Sort skips inner shifts whenever keys are already in order, running in O(n + inversions).', wrongExplanations: ['Selection always scans remaining suffix O(n²).', 'Last-element pivot hits O(n²) worst case on nearly sorted!', 'Heap Sort still does O(n log n).'] },
        { type: 'conceptual', prompt: 'What does it mean for a sorting algorithm to be "stable"?', options: ['Never crashes on NaNs', 'Items with equal sort keys retain their original relative sequence', 'Always runs in constant memory', 'Uses zero swaps'], correctIndex: 1, explanation: 'Stability preserves secondary ordering (e.g. sorting students by grade after already sorting by name).', wrongExplanations: ['Crash safety is correctness.', 'Memory is space complexity.', 'Swaps vary by algorithm.'] },
        { type: 'multiple_choice', prompt: 'What is the theoretical lower bound for ANY comparison-based sorting algorithm in the worst case?', options: ['Ω(n)', 'Ω(n log n)', 'Ω(n²)', 'Ω(log n)'], correctIndex: 1, explanation: 'Decision tree height distinguishing n! permutations requires log₂(n!) = Ω(n log n) comparisons.', wrongExplanations: ['Linear requires non-comparison bucket/radix assumptions.', 'n² is suboptimal.', 'log n only searches, cannot sort.'] },
        { type: 'scenario', prompt: 'You must sort 1 GB of integers inside an embedded device having only 1 KB of spare RAM. Why avoid standard Merge Sort?', options: ['Merge Sort is unstable', 'Standard array Merge Sort requires O(n) auxiliary buffer RAM', 'Merge Sort runs O(n²)', 'Merge Sort fails on negative numbers'], correctIndex: 1, explanation: 'In-place Heap Sort or Introsort uses O(1)/O(log n) extra memory instead of duplicating the array.', wrongExplanations: ['Merge Sort IS stable.', 'Always O(n log n).', 'Handles all ordered keys cleanly.'] }
      ]
    },
    {
      id: 'cs-02', simId: 'cs-02-bsearch', code: 'CS-02',
      title: 'Binary Search',
      topicName: 'Logarithmic Divide & Bound Convergence',
      shortDescription: 'Step low, mid, and high pointers across sorted arrays to find exact keys or lower/upper bounds in at most ⌈log₂ N⌉ probes.',
      academicLevel: 'Computer Science', difficulty: 'Beginner', durationMinutes: 16, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Sorted Array Pointer Lab', is3D: false, motif: 'bars',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['binary search', 'logarithmic', 'mid', 'lower bound', 'divide and conquer', 'sorted array'],
      edu: {
        intro: 'Binary search exploits sorted monotonicity to eliminate half of the remaining search space on every single comparison, turning billion-element lookups into ~30 checks.',
        objectives: [
          'Trace low, high, and safe midpoint mid = low + ⌊(high − low)/2⌋ across each step.',
          'Contrast O(log n) Binary Search against O(n) Linear Search as array size scales.',
          'Adapt loop bounds cleanly to locate lower_bound (first ≥ target) on duplicate arrays.'
        ],
        concept: 'Because every probe compares target against arr[mid] and discards the entire impossible half, search space shrinks n → n/2 → n/4 → … → 1 in ≤ ⌊log₂ n⌋ + 1 steps — ONLY valid when the array is sorted!',
        definitions: [
          { term: 'Precondition (Sorted)', def: 'Array must be monotonic ascending (or descending) so discarding half is sound.' },
          { term: 'Search Interval [low, high]', def: 'Active candidate indices enclosing any potential match.' },
          { term: 'Lower Bound', def: 'Smallest index i where arr[i] ≥ target.' }
        ],
        formula: 'mid = low + Math.floor((high − low) / 2)   |   Max steps = ⌊log₂ N⌋ + 1',
        variables: [
          { symbol: 'Target', name: 'Search key', unit: 'integer', meaning: 'Value to locate in sorted array' },
          { symbol: 'Size N', name: 'Array elements', unit: '16–64', meaning: 'Array size' },
          { symbol: 'Variant', name: 'Exact / LowerBound', unit: 'mode', meaning: 'Exact match vs first ≥ target' }
        ],
        units: 'Probes (comparisons), Indices',
        workedExample: {
          problem: 'How many comparisons at most does Binary Search need to search a sorted dictionary of 1,000,000 words vs Linear Search?',
          steps: [
            'Linear Search worst case = 1,000,000 comparisons.',
            'Binary Search worst case = ⌊log₂(1,000,000)⌋ + 1 = 19 + 1 = 20 comparisons (50,000× faster!).'
          ],
          answer: 'At most 20 comparisons'
        },
        realWorld: ['Git bisect pinpointing the exact regression commit across thousands of commits', 'Database B-Tree index page binary searches', 'Binary search on the answer in competitive optimization'],
        mistakes: ['Writing mid = (low + high) / 2 which overflows 32-bit integers on giant indices — always use low + Math.floor((high − low) / 2)!', 'Setting high = mid − 1 wrongly in lower-bound loops or off-by-one infinite loops when low == high.'],
        levels: {
          beginner: 'Guess the middle number and throw away half the list every guess!',
          intermediate: 'Compare exact probe path vs Linear Search step counter on the same target.',
          advanced: 'Trace Duplicate Lower-Bound variant locating the leftmost insertion index cleanly.'
        },
        guidedExperiment: {
          goal: 'Verify logarithmic O(log n) step ceiling vs O(n) linear scan.',
          steps: [
            'Generate a 32-element sorted array and pick a target near the far right end.',
            'Step Binary Search watching [low, high] halve 5 times (≤ 6 probes total!).',
            'Compare against Linear Search probe count shown side-by-side.'
          ],
          observe: 'Doubling array size from 16 to 32 adds at most ONE single comparison.'
        },
        challenge: {
          title: 'Logarithmic Worst-Case Verification',
          description: 'Search a sorted array of size ≥ 32 for a missing target and finish in ≤ 6 probes.',
          checkHint: 'Set Size N ≥ 32, pick an unlisted target value, and run Binary Search.',
          targetSummary: 'Verify absent target on N ≥ 32 finishes in ≤ 6 probes'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Approximately how many comparisons at most does Binary Search take on a sorted array of 4,096 items?', options: ['4,096', '64', '13', '256'], correctIndex: 2, explanation: 'log₂(4096) = 12 → ⌊12⌋ + 1 = 13 probes max.', wrongExplanations: ['4,096 is linear search.', '64 is √N.', '256 is N/16.'] },
        { type: 'conceptual', prompt: 'Why is mid = low + Math.floor((high − low) / 2) safer in systems languages than (low + high) / 2?', options: ['Faster division', 'Avoids signed 32-bit integer overflow when low + high exceeds 2³¹ − 1', 'Works on unsorted arrays', 'Avoids rounding'], correctIndex: 1, explanation: 'Famous Jon Bentley bug: adding two billion-scale indices overflows to negative before dividing!', wrongExplanations: ['Subtraction + addition is one extra op.', 'Still requires sorted input.', 'Same floor math.'] },
        { type: 'prediction', prompt: 'What happens if you run Binary Search on an UNSORTED array?', options: ['Still O(log n)', 'May return "not found" even when the element exists in the array', 'Automatically sorts it', 'Infinite loop guaranteed'], correctIndex: 1, explanation: 'Discarding the wrong half skips over unsorted matches.', wrongExplanations: ['Precondition violated → wrong results.', 'Never mutates array.', 'Still terminates in O(log n), just wrongly!'] },
        { type: 'multiple_choice', prompt: 'In standard binary search on [low, high], if arr[mid] < target, how should pointers update?', options: ['high = mid − 1', 'low = mid + 1', 'low = mid', 'return mid'], correctIndex: 1, explanation: 'Since arr[mid] is strictly too small (and everything ≤ mid is ≤ arr[mid]), search continues strictly right at mid + 1.', wrongExplanations: ['Discards the larger right half by mistake.', 'Keeping mid risks infinite loop when low+1==high.', 'arr[mid] didn’t match target.'] },
        { type: 'scenario', prompt: 'A software team has 1,024 sequential code commits where commit #1 passed tests and commit #1024 fails. Using `git bisect` (binary search), how many test builds locate the bug?', options: ['~512 builds', '~10 builds', '~100 builds', '1 build'], correctIndex: 1, explanation: 'log₂(1024) = 10 test runs pinpoint the exact breaking commit.', wrongExplanations: ['512 is average linear scan.', '100 wastes 90 builds.', '1 build can only eliminate half.'] }
      ]
    },
    {
      id: 'cs-03', simId: 'cs-03-recursion', code: 'CS-03',
      title: 'Recursion and Call Stack',
      topicName: 'Activation Frames, Base Cases & Memoization',
      shortDescription: 'Watch stack frames push and pop dynamically for Factorial, Fibonacci (naive vs memoized), and Tower of Hanoi.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Live Call Stack & Tree Lab', is3D: false, motif: 'tree',
      cover: '#c9b8ee', spine: '#a995d8', endpaper: '#141414',
      keywords: ['recursion', 'call stack', 'base case', 'fibonacci', 'memoization', 'tower of hanoi', 'stack overflow'],
      edu: {
        intro: 'Recursion solves a problem by reducing it to smaller self-similar subproblems while the runtime Call Stack tracks each suspended execution frame until a base case unwinds.',
        objectives: [
          'Trace push (call) and pop (return) frame lifecycles on the Call Stack.',
          'Verify why a missing or unreachable base case causes Stack Overflow.',
          'Compare exponential O(2^n) naive Fibonacci recursion against O(n) Memoized DP.'
        ],
        concept: 'Every recursive invocation pauses the caller and allocates a local frame holding its arguments and return address. When Naive Fibonacci calls fib(n−1) + fib(n−2), identical branches recompute millions of times — whereas caching (memoization) collapses the tree into a single linear chain!',
        definitions: [
          { term: 'Base Case', def: 'Non-recursive termination condition preventing infinite stack growth.' },
          { term: 'Call Frame', def: 'Stack memory block storing local parameters and return pointer for an active invocation.' },
          { term: 'Memoization', def: 'Caching previously solved subproblem outputs to avoid duplicate recursive calls.' }
        ],
        formula: 'fact(n) = n · fact(n−1)   |   Naive Fib: T(n) ≈ O(φ^n)   |   Memo Fib: O(n)   |   Hanoi: 2^n − 1 moves',
        variables: [
          { symbol: 'Fn', name: 'Recursive Problem', unit: '3 modes', meaning: 'Factorial(n), Fibonacci(n) vs Memo, Tower of Hanoi' },
          { symbol: 'n', name: 'Input size', unit: '1–8', meaning: 'Depth / disk count' }
        ],
        units: 'Call frames, Total calls, Max stack depth',
        workedExample: {
          problem: 'Count total recursive calls for naive fib(5) vs memoized fib(5).',
          steps: [
            'Naive fib(5): calls fib(4)+fib(3) → tree expands to 15 total calls (recomputing fib(2) three times!).',
            'Memoized fib(5): visits fib(5),4,3,2,1,0 plus 3 instant O(1) cache hits → 9 calls total (and for n=40: 102M vs 79!).'
          ],
          answer: 'Naive exponential O(1.618^n) vs Memo O(n)'
        },
        realWorld: ['Compiler AST parsing and filesystem directory traversal', 'Dynamic programming top-down memoization', 'JSON deep cloning and fractal rendering'],
        mistakes: ['Omitting base case or shrinking n the wrong way (causes StackOverflowError!).', 'Assuming call stack depth equals total call count — fib(40) makes >10⁸ calls yet max stack depth is only 40!'],
        levels: {
          beginner: 'Watch plates stack onto a spring-loaded tray on every call and pop off as answers return upward.',
          intermediate: 'Compare Naive Fibonacci tree explosion against Memoized cache hits at n = 6.',
          advanced: 'Solve Tower of Hanoi visually confirming 2^n − 1 minimal recursive disk transfers.'
        },
        guidedExperiment: {
          goal: 'Compare naive vs memoized call counts and verify Tower of Hanoi 2^n − 1 moves.',
          steps: [
            'Select Fibonacci (Naive) at n = 6 and record total calls (25 calls).',
            'Toggle Memoization = On at n = 6 and watch total calls shrink cleanly while green cache hits light up.',
            'Switch to Tower of Hanoi (n = 4 disks) and run to verify 2⁴ − 1 = 15 legal moves.'
          ],
          observe: 'Max stack depth equals tree height (n), even when total recursive calls grow exponentially!'
        },
        challenge: {
          title: 'Eliminate Overlapping Fib Calls',
          description: 'Compute Fibonacci(7) using Memoized recursion achieving ≤ 15 total calls (vs 41 naive).',
          checkHint: 'Select Fibonacci, set n = 7, enable Memoization, and run.',
          targetSummary: 'Run Memoized fib(7) in ≤ 15 calls'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What two ingredients are strictly mandatory in any terminating recursive function?', options: ['A for-loop and global variable', 'A base case AND a recursive step moving closer to that base case', 'Memoization and arrays', 'Two recursive calls'], correctIndex: 1, explanation: 'Without a base case or progress toward it, recursion overflows the call stack.', wrongExplanations: ['Loops/globals are unrelated.', 'Memoization optimizes overlapping subproblems.', 'Linear recursion uses 1 call.'] },
        { type: 'formula', prompt: 'What is the minimum number of disk moves to solve Tower of Hanoi with n = 5 disks?', options: ['10', '25', '31', '32'], correctIndex: 2, explanation: '2⁵ − 1 = 32 − 1 = 31 moves.', wrongExplanations: ['2×5=10.', '5²=25.', 'Forgot −1 in 2^n − 1.'] },
        { type: 'prediction', prompt: 'When calling naive fib(30), roughly how high does the active Call Stack grow at any single instant?', options: ['~2³⁰ frames', '30 frames (linear height of left branch)', '1 frame', '30² frames'], correctIndex: 1, explanation: 'Stack frames release on return! Depth only tracks the current recursion path (n = 30), not total tree size.', wrongExplanations: ['Frames reuse stack space sequentially.', 'Depth is 30, not 1.', 'Linear depth O(n).'] },
        { type: 'multiple_choice', prompt: 'Memoization improves naive Fibonacci from O(2^n) down to:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'Only n+1 distinct subproblems fib(0)..fib(n) ever run once; subsequent lookups cost O(1).', wrongExplanations: ['Still visits n values.', 'Visits all integers 0..n linearly.', 'Linear in n.'] },
        { type: 'scenario', prompt: 'Why can tail-call optimization (TCO) run factorial(n, acc) in O(1) stack space in Scheme/functional compilers?', options: ['Tail calls skip computing multiplication', 'No work remains after the recursive call, so the compiler overwrites the current frame instead of pushing a new one', 'Acc lives on disk', 'Loops convert to trees'], correctIndex: 1, explanation: 'When the recursive call is the absolute final action, caller frame state is unneeded.', wrongExplanations: ['Multiplication happens in acc before the tail call.', 'Lives in reused stack frame/registers.', 'Loops stay flat.'] }
      ]
    },
    {
      id: 'cs-04', simId: 'cs-04-stack', code: 'CS-04',
      title: 'Stack Operations',
      topicName: 'LIFO Push, Pop, Peek & Expression Parsing',
      shortDescription: 'Push, pop, and peek items on an interactive LIFO stack and run live balanced-parentheses and postfix RPN evaluation.',
      academicLevel: 'Computer Science', difficulty: 'Beginner', durationMinutes: 16, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'LIFO Stack & Expression Lab', is3D: false, motif: 'bars',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#f0491f',
      keywords: ['stack', 'lifo', 'push', 'pop', 'peek', 'postfix', 'parentheses', 'undo'],
      edu: {
        intro: 'A Stack enforces strict Last-In, First-Out (LIFO) discipline: only the top element is accessible, enabling O(1) push/pop operations across compilers, undo stacks, and expression engines.',
        objectives: [
          'Perform O(1) push, pop, and peek operations while catching Stack Overflow and Underflow.',
          'Validate nested brackets ([{()}]) using a character stack.',
          'Evaluate Reverse Polish Notation (RPN / Postfix) expressions step-by-step.'
        ],
        concept: 'Whenever an opening bracket appears, push it; when a closing bracket arrives, pop and verify a matching partner. Similarly, in postfix (3 4 + 2 ×), push operands and pop two operands whenever an operator arrives.',
        definitions: [
          { term: 'LIFO', def: 'Last-In, First-Out access order where newest pushed item exits first.' },
          { term: 'Underflow / Overflow', def: 'Popping an empty stack (underflow) or pushing past fixed capacity (overflow).' },
          { term: 'Postfix (RPN)', def: 'Parenthesis-free arithmetic notation placing operators right after operands.' }
        ],
        formula: 'push(x): O(1)   |   pop(): O(1)   |   peek(): O(1)',
        variables: [
          { symbol: 'Mode', name: 'Stack Lab', unit: 'Sandbox / Brackets / RPN', meaning: 'Manual ops, Bracket checker, or Postfix evaluator' },
          { symbol: 'Input', name: 'Value / Expr', unit: 'string', meaning: 'Item to push or expression to evaluate' }
        ],
        units: 'O(1) time, stack height',
        workedExample: {
          problem: 'Evaluate postfix expression "5 3 2 * + 4 -" using a stack.',
          steps: [
            'Push 5, 3, 2 → stack [5, 3, 2].',
            'See "*": pop 2 and 3, push 3×2 = 6 → stack [5, 6].',
            'See "+": pop 6 and 5, push 5+6 = 11 → stack [11].',
            'Push 4 → [11, 4]; see "-": pop 4 and 11, push 11−4 = 7.'
          ],
          answer: 'Result = 7'
        },
        realWorld: ['Browser Back-button navigation history & Ctrl+Z Undo stacks', 'JVM / Python bytecode stack-machine execution', 'HTML/JSON syntax bracket validation'],
        mistakes: ['Calling pop() on an empty stack without checking isEmpty() first.', 'Confusing operand order on non-commutative postfix subtraction/division: "10 3 -" means 10 − 3 (second-popped minus top-popped)!'],
        levels: {
          beginner: 'Push and pop numbered tiles watching the TOP pointer climb and shrink.',
          intermediate: 'Test valid vs broken bracket expressions to watch mismatch detection highlight immediately.',
          advanced: 'Step through a multi-operator RPN postfix expression watching operand stacks transform.'
        },
        guidedExperiment: {
          goal: 'Verify bracket matching and evaluate a postfix expression.',
          steps: [
            'In Sandbox mode, Push 4 items, Peek top, then Pop twice observing LIFO order.',
            'Switch to Bracket Validator and test "{[()]}" (valid) vs "{[(])}" (mismatch caught!).',
            'Switch to RPN Postfix and evaluate "6 2 + 5 * 4 -" step-by-step.'
          ],
          observe: 'A single pass left-to-right resolves arbitrarily deep nesting without backtracking.'
        },
        challenge: {
          title: 'Evaluate Postfix Target 24',
          description: 'In Postfix RPN mode, enter and evaluate a valid RPN expression producing final stack top = 24.',
          checkHint: 'Try "3 5 + 3 *" (= 24) or "6 4 *".',
          targetSummary: 'Evaluate an RPN expression leaving 24 on top'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'Push A, Push B, Pop, Push C, Push D, Pop. Which element sits at the TOP of the stack now?', options: ['A', 'B', 'C', 'D'], correctIndex: 2, explanation: '[A] → [A,B] → [A] → [A,C] → [A,C,D] → [A,C], so C is top.', wrongExplanations: ['A is at bottom.', 'B was already popped.', 'D was just popped.'] },
        { type: 'formula', prompt: 'Evaluate the postfix (RPN) expression: "8 2 / 3 4 * +"', options: ['16', '28', '10', '7'], correctIndex: 0, explanation: '8/2 = 4; 3×4 = 12; 4 + 12 = 16.', wrongExplanations: ['Check operator grouping.', 'Misread operands.', 'Added instead of multiplying 3×4.'] },
        { type: 'conceptual', prompt: 'What is the time complexity of checking whether a string of length n has balanced parentheses using a stack?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'Each of the n characters triggers at most one O(1) push or O(1) pop.', wrongExplanations: ['Must inspect all characters.', 'Every character matters.', 'Single linear pass suffices.'] },
        { type: 'multiple_choice', prompt: 'Attempting to execute pop() on a stack currently holding zero elements raises:', options: ['Stack Overflow', 'Stack Underflow', 'Null tree rotation', 'Deadlock'], correctIndex: 1, explanation: 'Popping an empty stack is Stack Underflow; pushing past capacity is Stack Overflow.', wrongExplanations: ['Overflow happens when pushing past capacity.', 'No trees involved.', 'Single-threaded ADT condition.'] },
        { type: 'scenario', prompt: 'While checking "10 3 -", you pop first x=3 then y=10. Which value must the stack push back?', options: ['−7', '7', '13', '30'], correctIndex: 1, explanation: 'Second-popped (left operand 10) minus top-popped (right operand 3) = 7.', wrongExplanations: ['Reversing operand order turns 10−3 into 3−10 = −7!', 'Minus, not plus.', 'Not multiply.'] }
      ]
    },
    {
      id: 'cs-05', simId: 'cs-05-queue', code: 'CS-05',
      title: 'Queue and Circular Queue',
      topicName: 'FIFO Ring Buffer & Producer-Consumer Wrap-Around',
      shortDescription: 'Enqueue and dequeue items inside an 8-slot circular ring buffer tracking head/tail modular wrap-around without shifting arrays.',
      academicLevel: 'Computer Science', difficulty: 'Beginner', durationMinutes: 16, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Circular Ring-Buffer Queue Lab', is3D: false, motif: 'orbit',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['queue', 'fifo', 'circular queue', 'ring buffer', 'enqueue', 'dequeue', 'modulo'],
      edu: {
        intro: 'A Queue enforces First-In, First-Out (FIFO) fairness, while a Circular Ring Buffer wraps indices modulo capacity so both enqueue and dequeue run in true O(1) without ever shifting elements.',
        objectives: [
          'Distinguish FIFO Queue order from LIFO Stack order.',
          'Trace modular index wrap-around: next = (idx + 1) % capacity.',
          'Resolve empty vs full ambiguity via tracked size counter (or 1-empty-slot convention).'
        ],
        concept: 'In a naive linear array queue, dequeuing from index 0 either wastes front slots permanently or forces O(n) element shifting. Wrapping tail and head around a ring via % N reuses freed front slots cleanly in O(1)!',
        definitions: [
          { term: 'FIFO', def: 'First-In, First-Out: earliest enqueued item leaves first.' },
          { term: 'Head / Front', def: 'Index of next item to dequeue.' },
          { term: 'Tail / Rear', def: 'Index where next enqueued item is written.' }
        ],
        formula: 'enqueue: tail = (tail + 1) % CAP   |   dequeue: head = (head + 1) % CAP   |   O(1)',
        variables: [
          { symbol: 'Op', name: 'Queue Action', unit: 'Enqueue / Dequeue', meaning: 'Add to tail or remove from head' },
          { symbol: 'Capacity', name: 'Ring Size', unit: '8 slots', meaning: 'Fixed ring buffer capacity' }
        ],
        units: 'Slot index (0..7), O(1) operations',
        workedExample: {
          problem: 'In a 5-slot circular queue starting empty (head=0, tail=0, count=0), enqueue A, B, C, D, dequeue 2 items, then enqueue E, F. Where are head and tail?',
          steps: [
            'Enqueue A..D at 0,1,2,3 → tail moves to 4, count=4.',
            'Dequeue A (0) and B (1) → head moves to 2, count=2.',
            'Enqueue E at 4 → tail wraps (4+1)%5 = 0; Enqueue F at 0 → tail moves to 1, count=4.'
          ],
          answer: 'head = 2 (C), tail = 1, count = 4'
        },
        realWorld: ['OS keyboard/network packet ring buffers and audio DSP streaming', 'Breadth-First Search (BFS) level-order frontier queues', 'Printer spoolers & ticket checkout lines'],
        mistakes: ['Forgetting that in naive head==tail checks without a size counter, empty and completely full look identical!', 'Shifting elements left on dequeue (O(n) bottleneck!) instead of advancing head modulo N (O(1)).'],
        levels: {
          beginner: 'Watch items enter at the Tail pointer and leave cleanly from the Head pointer around a clock face.',
          intermediate: 'Fill, dequeue front items, then enqueue past index 7 to witness modulo wrap-around back to slot 0.',
          advanced: 'Inspect count == CAP full guard vs empty check head == tail.'
        },
        guidedExperiment: {
          goal: 'Trigger circular wrap-around cleanly across index 7 → 0.',
          steps: [
            'Enqueue 6 items into the 8-slot ring buffer (head=0, tail=6).',
            'Dequeue 3 items (head advances to 3, freeing slots 0, 1, 2).',
            'Enqueue 3 more items and watch tail wrap cleanly around past slot 7 into slots 0 and 1!'
          ],
          observe: 'Freed front slots reuse seamlessly with zero array copying.'
        },
        challenge: {
          title: 'Demonstrate Ring Wrap-Around',
          description: 'Reach a state where Tail index is strictly LESS than Head index (tail < head) with ≥ 4 active items in the ring.',
          checkHint: 'Enqueue several items, dequeue 3+ from front, then enqueue past slot 7 so tail wraps to 0..2.',
          targetSummary: 'Wrap tail < head with count ≥ 4 active items'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'In a circular array queue of capacity N, advancing index rear by one step uses:', options: ['rear++ unconditionally', 'rear = (rear + 1) % N', 'rear = rear / N', 'rear = rear − 1'], correctIndex: 1, explanation: 'Modulo N wraps index N−1 seamlessly back to 0.', wrongExplanations: ['rear++ exceeds array bounds past N−1.', 'Division does not cycle.', 'Subtraction walks backward.'] },
        { type: 'conceptual', prompt: 'Why do audio and networking drivers prefer a circular ring buffer over a standard linear array?', options: ['Uses less disk', 'Supports O(1) enqueue/dequeue forever without shifting remaining items', 'Sorts packets automatically', 'Allows random removal'], correctIndex: 1, explanation: 'Eliminating O(n) memmove shifts keeps real-time streaming latency bounded.', wrongExplanations: ['Same RAM allocation.', 'Queues preserve arrival FIFO order.', 'Queues access ends only.'] },
        { type: 'prediction', prompt: 'Capacity = 6. Head = 4, Tail = 1, and queue is non-empty. How many elements are currently stored?', options: ['3', '2', '4', '5'], correctIndex: 0, explanation: 'Occupied slots: 4, 5, 0 → 3 items ((1 − 4 + 6) % 6 = 3).', wrongExplanations: ['Check (tail − head + N) % N.', 'Slot 1 is next free write slot.', '5 leaves only 1 empty.'] },
        { type: 'formula', prompt: 'What is the time complexity of Dequeue in both a circular array queue and a singly linked list with head+tail pointers?', options: ['O(n) for both', 'O(1) for both', 'O(n) array, O(1) linked list', 'O(log n)'], correctIndex: 1, explanation: 'Circular buffer advances head index in O(1); linked list advances head pointer in O(1).', wrongExplanations: ['Circular indexing avoids shifting.', 'Both hit constant O(1).', 'No tree search needed.'] },
        { type: 'scenario', prompt: 'Which graph algorithm relies directly on a FIFO Queue to visit nodes layer by layer in shortest unweighted hop distance?', options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Binary Search', 'Quick Sort'], correctIndex: 1, explanation: 'BFS enqueues discovered neighbors so closer depth-k vertices always expand before depth-(k+1).', wrongExplanations: ['DFS uses a LIFO Stack / recursion.', 'Binary search works on arrays.', 'Sorting partitions pivots.'] }
      ]
    },
    {
      id: 'cs-06', simId: 'cs-06-linkedlist', code: 'CS-06',
      title: 'Linked List',
      topicName: 'Dynamic Nodes, Pointers & In-Place Reversal',
      shortDescription: 'Insert at head/tail/index, delete nodes, search, and animate step-by-step three-pointer linked-list reversal.',
      academicLevel: 'Computer Science', difficulty: 'Beginner', durationMinutes: 20, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Pointer Chain & Reversal Lab', is3D: false, motif: 'tree',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['linked list', 'pointer', 'head', 'tail', 'node', 'reversal', 'singly linked'],
      edu: {
        intro: 'Linked lists store elements in non-contiguous heap nodes chained together by next pointers, enabling O(1) head/splice insertions at the cost of O(n) sequential indexing.',
        objectives: [
          'Contrast contiguous array O(1) indexing vs linked-list O(1) front insertion.',
          'Trace pointer rewiring during middle insertion and deletion without losing list references.',
          'Step through iterative O(n)-time, O(1)-space three-pointer reversal (prev, curr, next).'
        ],
        concept: 'Deleting or inserting inside a linked list never shifts neighbors in RAM — it simply redirects one node’s `next` arrow! During in-place reversal, saving `nextTemp = curr.next` before flipping `curr.next = prev` prevents cutting off the rest of the list.',
        definitions: [
          { term: 'Node', def: 'Data payload bundled with a `next` memory reference (and `prev` in doubly linked).' },
          { term: 'Head Pointer', def: 'Entry reference to the first node (null when list is empty).' },
          { term: 'In-Place Reversal', def: 'Flipping every next arrow backward using three rolling pointers in O(1) extra space.' }
        ],
        formula: 'Insert/Delete at Head: O(1)   |   Access index i: O(i)   |   Reverse: O(n) time, O(1) space',
        variables: [
          { symbol: 'Action', name: 'List Operation', unit: 'Insert/Delete/Reverse', meaning: 'Modify live pointer chain' },
          { symbol: 'Value / Pos', name: 'Node & Index', unit: 'inputs', meaning: 'Node value and optional position' }
        ],
        units: 'Pointer hops, O(1) vs O(n)',
        workedExample: {
          problem: 'Insert value 25 after index 1 in [10 → 20 → 30 → null]. Trace exact pointer steps.',
          steps: [
            '1. Walk 1 hop from head (10) to node 20.',
            '2. Point newNode(25).next = node20.next (so 25 → 30 FIRST!).',
            '3. Update node20.next = newNode(25) → [10 → 20 → 25 → 30 → null].'
          ],
          answer: '10 → 20 → 25 → 30 (preserving link to 30 before rewiring!)'
        },
        realWorld: ['LRU Cache (Doubly Linked List + HashMap for O(1) eviction)', 'Music playlist next/previous track chains', 'Free-block memory allocators & OS process queues'],
        mistakes: ['Overwriting node.next = newNode BEFORE saving node.next — that drops the entire tail of the list into memory leak/garbage!', 'Trying to binary-search a linked list in O(log n) — finding the middle node already takes O(n) traversal!'],
        levels: {
          beginner: 'Watch boxes connected by arrows snap cleanly apart and reconnect when adding or removing items.',
          intermediate: 'Watch why saving `next` matters before flipping pointers during Reversal.',
          advanced: 'Compare singly vs doubly linked tail deletion cost (O(n) vs O(1)).'
        },
        guidedExperiment: {
          goal: 'Build a 5-node chain, splice inside the middle, and run pointer-by-pointer reversal.',
          steps: [
            'Insert 4–5 values at Head and Tail watching pointers connect.',
            'Insert a node at Index 2 watching traversal hops light up.',
            'Click Reverse List (step-by-step) observing prev, curr, and next flip arrows one node at a time.'
          ],
          observe: 'Reversing in place changes only arrows — no data values move in memory.'
        },
        challenge: {
          title: 'Build and Reverse a 5-Node List',
          description: 'Grow the linked list to ≥ 5 nodes and execute an in-place Reverse operation flipping Head and Tail cleanly.',
          checkHint: 'Ensure length ≥ 5 nodes and run Reverse List.',
          targetSummary: 'Grow list to ≥ 5 nodes and complete Reverse'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'What is the worst-case time complexity to read the k-th element in a singly linked list of n nodes?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'No random-access pointer arithmetic exists; must traverse pointer hops from head.', wrongExplanations: ['O(1) applies to contiguous arrays.', 'Cannot jump to middle in O(1).', 'Single traversal suffices.'] },
        { type: 'conceptual', prompt: 'When inserting `newNode` right after `curr` in a singly linked list, why must you assign `newNode.next = curr.next` BEFORE `curr.next = newNode`?', options: ['Compiler requires alphabetical order', 'Reversing the order overwrites curr.next and loses the reference to the rest of the list', 'Saves RAM', 'Prevents null pointer at head'], correctIndex: 1, explanation: 'Once curr.next is overwritten, the remainder of the list becomes unreachable.', wrongExplanations: ['Pointer safety, not syntax.', 'Zero RAM difference.', 'Applies anywhere in the chain.'] },
        { type: 'prediction', prompt: 'Which operation is O(1) on a Doubly Linked List (with head & tail pointers) yet O(n) on a Singly Linked List (with head & tail pointers)?', options: ['Insert at Head', 'Insert at Tail', 'Delete the Tail node', 'Check if empty'], correctIndex: 2, explanation: 'Deleting Tail needs the second-to-last node (`tail.prev`), which singly linked lists must walk from Head to find.', wrongExplanations: ['Head insert is O(1) in both.', 'Tail insert is O(1) in both when tail pointer exists.', 'isEmpty is O(1) in both.'] },
        { type: 'multiple_choice', prompt: 'How much extra auxiliary memory does iterative three-pointer linked-list reversal require?', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correctIndex: 2, explanation: 'Only three pointer variables (prev, curr, next) regardless of list length.', wrongExplanations: ['Recursive reversal takes O(n) call-stack space; iterative takes O(1).', 'Constant 3 pointers.', 'Never quadratic.'] },
        { type: 'scenario', prompt: 'Why are arrays usually faster in practice than linked lists when iterating sequentially over 10 million integers on modern CPUs?', options: ['Linked lists have slower pointers', 'Contiguous arrays maximize CPU L1/L2 cache-line spatial locality; linked lists suffer pointer-chasing cache misses', 'Arrays run in parallel always', 'Linked lists skip elements'], correctIndex: 1, explanation: 'Hardware prefetchers love contiguous memory and stall waiting for scattered heap nodes.', wrongExplanations: ['Memory latency (cache misses), not pointer speed itself, dominates.', 'Sequential loop is single-threaded.', 'Both visit all items.'] }
      ]
    },
    {
      id: 'cs-07', simId: 'cs-07-bst', code: 'CS-07',
      title: 'Binary Search Tree',
      topicName: 'Ordered Subtrees, Traversals & Skew Degeneration',
      shortDescription: 'Insert, search, and delete keys in a live BST, animate Inorder/Preorder/Postorder traversals, and witness skewed O(n) chains.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Interactive BST & Traversal Lab', is3D: false, motif: 'tree',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['bst', 'binary search tree', 'inorder', 'preorder', 'postorder', 'successor', 'skewed'],
      edu: {
        intro: 'A Binary Search Tree organizes keys hierarchically so every left descendant is strictly smaller and every right descendant is strictly larger, supporting fast dynamic search, insert, and sorted iteration.',
        objectives: [
          'Enforce the global BST invariant: ALL left-subtree keys < node < ALL right-subtree keys.',
          'Compare Inorder (produces sorted output!), Preorder, and Postorder traversals.',
          'Handle 2-child node deletion via inorder successor (smallest key in right subtree) and see why sorted insertion degrades into O(n) skew.'
        ],
        concept: 'Searching follows one binary decision per level in O(h) where h is tree height. Balanced inputs give O(log n) height, whereas inserting sorted 10, 20, 30, 40, 50 builds a stick-like chain of height n!',
        definitions: [
          { term: 'BST Invariant', def: 'For every node x, max(left) < x.key < min(right).' },
          { term: 'Inorder Traversal', def: 'Left → Root → Right, yielding all BST keys in ascending sorted order.' },
          { term: 'Inorder Successor', def: 'Minimum node in the right subtree used when deleting a node with two children.' }
        ],
        formula: 'Avg Height h = O(log n)   |   Worst Skewed Height h = O(n)   |   Search/Insert/Delete: O(h)',
        variables: [
          { symbol: 'Key', name: 'Node integer', unit: '1–99', meaning: 'Insert, Search, or Delete value' },
          { symbol: 'Traversal', name: 'Walk order', unit: 'In / Pre / Post', meaning: 'Animate tree traversal path' }
        ],
        units: 'Tree height h, comparisons',
        workedExample: {
          problem: 'Insert 50, 30, 70, 20, 40, 60 into an empty BST, then delete 30.',
          steps: [
            '50 is root; 30<50 goes left, 70>50 goes right; 20<30 left, 40>30 right; 60<70 left.',
            'Inorder output: [20, 30, 40, 50, 60, 70].',
            'Delete 30 (2 children): replace with inorder successor 40 (min in right subtree of 30).'
          ],
          answer: 'Inorder after delete 30: [20, 40, 50, 60, 70]'
        },
        realWorld: ['Ordered dictionaries & range queries (SELECT WHERE x BETWEEN a AND b)', 'Expression syntax ASTs (Postorder compiles to stack RPN!)', 'Compiler symbol tables'],
        mistakes: ['Checking only immediate left/right children for BST validity — every descendant in the entire left subtree must be smaller (e.g. 25 under right-of-20 under left-of-22 violates!).', 'Forgetting that inserting pre-sorted keys degenerates an unbalanced BST to O(n).'],
        levels: {
          beginner: 'Smaller numbers go left, bigger numbers go right; Inorder reads them perfectly sorted!',
          intermediate: 'Compare balanced random inserts vs sorted ascending inserts creating a skewed stick.',
          advanced: 'Trace 0-, 1-, and 2-child deletion rewiring with inorder successor.'
        },
        guidedExperiment: {
          goal: 'Compare Inorder sorted output and observe sorted-input skew degeneration.',
          steps: [
            'Load Balanced Preset and click Inorder Traversal — confirm output prints strictly sorted.',
            'Click Clear and insert 10, 20, 30, 40, 50, 60 in order to watch a degenerate right-leaning vine of height 5.',
            'Delete a 2-child root node in the balanced tree to inspect successor replacement.'
          ],
          observe: 'Without self-balancing rotations, sorted inserts completely defeat binary search efficiency!'
        },
        challenge: {
          title: 'Build a Balanced Height-2 BST',
          description: 'Construct a valid BST containing at least 7 nodes whose total tree height stays ≤ 2 (root at depth 0, leaves at depth 2).',
          checkHint: 'Insert median first (e.g. 50), then 25 and 75, then 12, 37, 62, 87.',
          targetSummary: 'Build ≥ 7-node BST with height ≤ 2'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which traversal visits all keys of a Binary Search Tree in ascending sorted order?', options: ['Preorder (Root, L, R)', 'Inorder (L, Root, R)', 'Postorder (L, R, Root)', 'Level-order BFS'], correctIndex: 1, explanation: 'Visiting all smaller left keys before root before larger right keys yields sorted sequence.', wrongExplanations: ['Preorder puts root first.', 'Postorder puts root last.', 'Level-order visits by depth.'] },
        { type: 'prediction', prompt: 'What is the height and search complexity if you insert sorted keys 1, 2, 3, ..., 1000 into an ordinary unbalanced BST?', options: ['Height 10, O(log n)', 'Height 999, O(n) worst case', 'Height 100, O(√n)', 'Fails to insert'], correctIndex: 1, explanation: 'Every key goes strictly to the right child, forming a linked list of length 1000.', wrongExplanations: ['Requires self-balancing.', 'Linear chain, not √n.', 'Inserts cleanly, just skewed.'] },
        { type: 'conceptual', prompt: 'When deleting a node X that has BOTH left and right subtrees, which replacement preserves the BST property?', options: ['Root of the tree', 'Inorder successor (minimum key in X’s right subtree) or inorder predecessor', 'Any random leaf', 'Sum of left and right'], correctIndex: 1, explanation: 'Smallest right-subtree key sits strictly above all left-subtree keys and below remaining right-subtree keys.', wrongExplanations: ['Breaks ordering.', 'Random leaves break invariant.', 'Mutates key values.'] },
        { type: 'formula', prompt: 'What is the minimum possible height of a BST holding 15 nodes (counting root at height 0)?', options: ['2', '3', '4', '14'], correctIndex: 1, explanation: 'A full tree of height 3 holds 1 + 2 + 4 + 8 = 15 nodes.', wrongExplanations: ['Height 2 holds max 7 nodes.', 'Height 4 allows up to 31.', '14 is max skewed height.'] },
        { type: 'scenario', prompt: 'Check BST validity: Root = 20, Left child = 10, Left->Right grandchild = 25. Is this a valid BST?', options: ['Yes, because 25 > 10', 'No — 25 sits in the left subtree of 20 yet 25 > 20', 'Yes, if 20 has no right child', 'Only in AVL trees'], correctIndex: 1, explanation: 'BST property applies globally to entire subtrees, not just parent-child pairs.', wrongExplanations: ['Searching 25 from 20 would branch RIGHT and miss it!', 'Right child emptiness doesn’t fix invariant.', 'Invalid in all BSTs.'] }
      ]
    },
    {
      id: 'cs-08', simId: 'cs-08-avl', code: 'CS-08',
      title: 'AVL Tree',
      topicName: 'Self-Balancing Heights & LL/RR/LR/RL Rotations',
      shortDescription: 'Insert ascending or zigzag keys watching live balance factors and automatic LL, RR, LR, RL rotations restore O(log n) height.',
      academicLevel: 'Computer Science', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Self-Balancing AVL Rotation Lab', is3D: false, motif: 'tree',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['avl tree', 'rotation', 'balance factor', 'self balancing', 'll', 'rr', 'lr', 'rl'],
      edu: {
        intro: 'Named after Adelson-Velsky and Landis (1962), the AVL tree prevents BST skew forever by enforcing |height(L) − height(R)| ≤ 1 at every node through fast O(1) tree rotations.',
        objectives: [
          'Compute each node’s Balance Factor BF = height(Left) − height(Right) ∈ {−1, 0, +1}.',
          'Classify imbalance signatures into LL (Right rotate), RR (Left rotate), LR (Left-Right), and RL (Right-Left).',
          'Verify that sorted insertion stays strictly balanced at height O(log n).'
        ],
        concept: 'Single rotations fix outer-line imbalances (LL, RR), while kinked inner zigzag imbalances (LR, RL) perform two rotations to promote the grandchild cleanly to the local root while preserving Inorder sequence.',
        definitions: [
          { term: 'Balance Factor (BF)', def: 'height(leftSubtree) − height(rightSubtree); |BF| > 1 triggers rotation.' },
          { term: 'Single Rotation (LL / RR)', def: 'O(1) pointer flip correcting straight left-left or right-right skew.' },
          { term: 'Double Rotation (LR / RL)', def: 'Two-step child-then-parent rotation straightening inner zigzag.' }
        ],
        formula: '|h(L) − h(R)| ≤ 1   |   Max Height h < 1.44 log₂(n + 2)   |   All ops: O(log n) worst-case',
        variables: [
          { symbol: 'Key', name: 'Insert integer', unit: '1–99', meaning: 'Insert & auto-rebalance' },
          { symbol: 'Demo', name: 'Skew / Trigger', unit: '4 presets', meaning: 'Trigger LL, RR, LR, RL or sorted 10..70!' }
        ],
        units: 'Balance Factor (-2..+2), Height, Rotations',
        workedExample: {
          problem: 'Insert 10, 30, 20 sequentially into an empty AVL tree. Which rotation triggers?',
          steps: [
            '10 is root; 30 > 10 goes right (BF(10) = −1); 20 < 30 goes left of 30.',
            'Now BF(10) = 0 − 2 = −2 (right-heavy), while BF(30) = +1 (left-heavy) → RL double rotation!',
            'Rotate right at 30, then left at 10 → 20 becomes root with children 10 and 30 (all BF = 0).'
          ],
          answer: 'RL Double Rotation → Root 20 (10, 30)'
        },
        realWorld: ['In-memory ordered indexes requiring rigid worst-case latency guarantees', 'Network routing table lookup trees', 'C++ std::map / Red-Black sibling self-balancing trees'],
        mistakes: ['Using a single rotation on an LR/RL zigzag — a single flip just swaps which side is heavy without reducing height!', 'Confusing BF(node) = −2 (right-heavy) with +2 (left-heavy).'],
        levels: {
          beginner: 'Watch crooked sticks automatically snap back into tidy balanced triangles.',
          intermediate: 'Insert 10, 20, 30, 40, 50, 60, 70 and watch RR rotations keep height ≤ 2 instead of 6!',
          advanced: 'Trigger each of LL, RR, LR, RL explicitly and verify Inorder sequence never changes across any rotation.'
        },
        guidedExperiment: {
          goal: 'Compare sorted insertion in AVL vs unbalanced BST and trigger LR/RL.',
          steps: [
            'Insert ascending 10, 20, 30, 40, 50, 60, 70 (or click Sorted Demo) watching live rotation log.',
            'Verify final 7-node height is strictly 2 (perfectly balanced!).',
            'Clear and insert 30, 10, 20 to watch an LR Double Rotation promote 20.'
          ],
          observe: 'Every tree rotation preserves Inorder sequence identically while cutting height.'
        },
        challenge: {
          title: 'Trigger a Double Rotation (LR or RL)',
          description: 'Cause at least one LR or RL double rotation and achieve ≥ 7 balanced nodes with height ≤ 3.',
          checkHint: 'Insert a zigzag like 30, 10, 20 (triggers LR) then expand to ≥ 7 nodes.',
          targetSummary: 'Trigger LR/RL double rotation & reach ≥ 7 nodes'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Inserting 30, then 10, then 20 into an empty AVL tree triggers which rotation?', options: ['Single LL (right rotate)', 'Single RR (left rotate)', 'Double LR rotation', 'Double RL rotation'], correctIndex: 2, explanation: '10 is Left of 30, 20 is Right of 10 → Left-Right (LR) zigzag.', wrongExplanations: ['LL is 30, 20, 10.', 'RR is 10, 20, 30.', 'RL is 10, 30, 20.'] },
        { type: 'conceptual', prompt: 'What fundamental BST property MUST remain strictly unchanged before and after every AVL rotation?', options: ['Root key value', 'Inorder sorted traversal sequence of all keys', 'Number of leaves', 'Height of root'], correctIndex: 1, explanation: 'Rotations only re-parent nodes while keeping all left < parent < right ordering intact.', wrongExplanations: ['Root often changes during rotation.', 'Leaf count can change.', 'Height decreases to rebalance!'] },
        { type: 'formula', prompt: 'At node X, left subtree height = 3 and right subtree height = 1 (using leaf height = 0, null = −1). Balance Factor (h_L − h_R) is:', options: ['+2 (imbalanced!)', '+1', '−2', '0'], correctIndex: 0, explanation: '3 − 1 = +2, which violates |BF| ≤ 1 and triggers rebalancing.', wrongExplanations: ['Difference is 2, not 1.', 'Left is taller, so positive.', 'Heights differ.'] },
        { type: 'prediction', prompt: 'What is the time complexity of a single AVL tree rotation itself (rewiring pointers once imbalance is located)?', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'], correctIndex: 2, explanation: 'Each rotation modifies only 3–4 local pointers regardless of total tree size.', wrongExplanations: ['No tree scan needed.', 'Finding the spot takes O(log n); rotating takes O(1).', 'Much faster.'] },
        { type: 'scenario', prompt: 'Compare AVL trees vs Red-Black trees in systems engineering: when is AVL preferred?', options: ['When workloads are insertion/deletion heavy and can tolerate slightly deeper trees', 'When workloads are read/lookup heavy and demand the tightest possible search height', 'When keys are unsorted', 'When using hash tables'], correctIndex: 1, explanation: 'AVL maintains stricter balance (< 1.44 log n vs < 2 log n), speeding lookups while RB trees do slightly fewer rotations on writes.', wrongExplanations: ['Red-Black shines on heavy writes.', 'Both require comparable keys.', 'Both are ordered trees.'] }
      ]
    },
    {
      id: 'cs-09', simId: 'cs-09-hashing', code: 'CS-09',
      title: 'Hashing and Collision Resolution',
      topicName: 'Hash Tables, Separate Chaining & Open Addressing',
      shortDescription: 'Insert and lookup keys across fixed hash buckets watching hash(k) mod M, Separate Chaining, Linear Probing clusters, and Double Hashing.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Hash Bucket & Collision Lab', is3D: false, motif: 'matrix',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['hash table', 'collision', 'chaining', 'linear probing', 'load factor', 'double hashing'],
      edu: {
        intro: 'Hash tables achieve expected O(1) dictionary insert and lookup by mapping arbitrary keys to array slots via a deterministic hash function — resolving inevitable pigeonhole collisions systematically.',
        objectives: [
          'Compute bucket indices via hash(key) mod TableSize.',
          'Contrast Separate Chaining (bucket linked lists) against Open Addressing (Linear Probing & Double Hashing).',
          'Observe primary clustering as Load Factor α = n / M climbs past 0.70.'
        ],
        concept: 'Even great hash functions collide on small tables (Birthday Paradox!). Linear probing scans (h + i) mod M sequentially, forming dense adjacent clusters that degrade lookups — whereas Double Hashing (h₁ + i·h₂) jumps cleanly across buckets.',
        definitions: [
          { term: 'Load Factor (α)', def: 'Ratio n / M of stored items to table bucket capacity.' },
          { term: 'Separate Chaining', def: 'Each bucket stores a list/chain of all keys hashing to that index.' },
          { term: 'Primary Clustering', def: 'Runaway growth of contiguous occupied blocks in Linear Probing.' }
        ],
        formula: 'h(k) = k mod M   |   Linear: (h(k) + i) mod M   |   Double: (h₁(k) + i · h₂(k)) mod M',
        variables: [
          { symbol: 'Strategy', name: 'Collision Mode', unit: 'Chaining / Linear / Double', meaning: 'Compare collision handling' },
          { symbol: 'Key', name: 'Integer key', unit: '0–999', meaning: 'Insert or search key' }
        ],
        units: 'Load factor α, Probe steps',
        workedExample: {
          problem: 'Insert keys [12, 23, 34, 45] into an 11-slot Linear Probing table using h(k) = k mod 11.',
          steps: [
            '12 % 11 = 1 → slot 1.',
            '23 % 11 = 1 (collision!) → probes slot 2 → lands in 2.',
            '34 % 11 = 1 (collides 1, 2!) → lands in slot 3.',
            '45 % 11 = 1 (collides 1, 2, 3!) → lands in slot 4 (4 probes!).'
          ],
          answer: 'Slots 1..4 form a dense Linear Probing cluster'
        },
        realWorld: ['Python dicts, JavaScript Maps/Objects, and Redis in-memory key-value stores', 'Database Hash Joins and deduplication Bloom filters', 'Compiler identifier symbol tables'],
        mistakes: ['Deleting an item from a Linear Probing table by simply writing EMPTY — that breaks search chains for later colliding keys! Must place a TOMBSTONE marker instead.', 'Forgetting Open Addressing requires α < 1.0 (and rehashes around α ≈ 0.7), whereas Chaining can exceed α > 1.'],
        levels: {
          beginner: 'Watch keys drop into numbered cubbies and see what happens when two keys want the same cubby.',
          intermediate: 'Insert multiples of 11 (11, 22, 33, 44) in Linear Probing vs Double Hashing to see clustering directly.',
          advanced: 'Inspect probe-length surge as Load Factor α approaches 0.75–0.90.'
        },
        guidedExperiment: {
          goal: 'Compare Linear Probing clustering against Separate Chaining and Double Hashing.',
          steps: [
            'Select Linear Probing (M = 11) and insert 12, 23, 34, 45, 56 (all hash to 1) observing growing probe count.',
            'Reset with Double Hashing and insert the exact same colliding sequence (12, 23, 34, 45, 56) noticing scattered jumps.',
            'Switch to Separate Chaining and observe clean per-bucket chains.'
          ],
          observe: 'Double Hashing prevents multi-key pileups even when primary hashes collide identically.'
        },
        challenge: {
          title: 'Observe Load Factor ≥ 0.70 Rehash Threshold',
          description: 'Populate an 11-bucket hash table to Load Factor α ≥ 0.70 (≥ 8 items) using Double Hashing with ≤ 3.0 avg probes.',
          checkHint: 'Insert 8 diverse keys into M = 11 using Double Hashing.',
          targetSummary: 'Reach α ≥ 0.70 on Double Hashing keeping avg probes ≤ 3'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Using h(k) = k mod 10 and Linear Probing, insert 14, 24, 34 into an empty 10-slot table. Where does 34 land?', options: ['Slot 4', 'Slot 5', 'Slot 6', 'Slot 7'], correctIndex: 2, explanation: '14→4, 24→collides 4→5, 34→collides 4, 5→lands at 6.', wrongExplanations: ['4 holds 14.', '5 holds 24.', '6 is free.'] },
        { type: 'conceptual', prompt: 'When deleting a key from an Open-Addressed (Linear Probing) hash table, why must you leave a special Tombstone instead of marking the slot blank EMPTY?', options: ['For aesthetics', 'Marking EMPTY prematurely halts future searches for later keys that probed past that slot', 'Saves hash calls', 'Shrinks table size'], correctIndex: 1, explanation: 'Search stops at EMPTY; a Tombstone lets lookups keep probing while permitting future inserts to reuse it.', wrongExplanations: ['Correctness invariant!', 'Nothing to do with aesthetics.', 'Table size stays fixed until rehash.'] },
        { type: 'prediction', prompt: 'In an open-addressed hash table, as Load Factor α approaches 1.0 (completely full), expected lookup/insert probe count:', options: ['Stays 1', 'Explodes sharply toward O(n)', 'Drops to 0', 'Becomes O(log n)'], correctIndex: 1, explanation: 'Expected unsuccessful probes scale ~1/(1−α)² in linear probing — exploding near α → 1!', wrongExplanations: ['Collisions dominate near full.', 'Gets much slower, never 0.', 'Scales linearly/worse, not log.'] },
        { type: 'multiple_choice', prompt: 'Which collision strategy allows a table of M = 10 buckets to store n = 25 items cleanly (α = 2.5)?', options: ['Linear Probing', 'Quadratic Probing', 'Separate Chaining', 'Double Hashing'], correctIndex: 2, explanation: 'Open addressing cannot exceed 1 key per array slot (n ≤ M); chaining grows linked buckets arbitrarily.', wrongExplanations: ['Max n=M.', 'Max n=M.', 'Max n=M.'] },
        { type: 'scenario', prompt: 'Why do production languages (Python, Rust, Java) randomize hash seeds or upgrade long hash chains to balanced trees?', options: ['To prevent malicious Hash-DoS inputs that force all keys into one bucket (O(n²) attack)', 'To reduce RAM by 90%', 'To sort keys automatically', 'To eliminate hash functions'], correctIndex: 0, explanation: 'Adversarial inputs targeting deterministic hash collisions trigger worst-case O(n) per lookup unless mitigated.', wrongExplanations: ['Security against algorithmic complexity attacks.', 'Trees use slightly more RAM per node.', 'Hash tables remain unordered.'] }
      ]
    },
    {
      id: 'cs-10', simId: 'cs-10-bfs-dfs', code: 'CS-10',
      title: 'BFS and DFS',
      topicName: 'Graph Frontier Queues, Stacks & Shortest Hops',
      shortDescription: 'Draw walls on a 2D grid or inspect graphs to watch Breadth-First Search ripples vs Depth-First Search maze exploration.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Grid & Graph Traversal Lab', is3D: false, motif: 'tree',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#d7ff3a',
      keywords: ['bfs', 'dfs', 'breadth first search', 'depth first search', 'graph traversal', 'shortest path'],
      edu: {
        intro: 'Breadth-First Search (BFS) and Depth-First Search (DFS) are the two foundational graph traversals — visiting every reachable vertex in O(V + E) time while producing vastly different paths.',
        objectives: [
          'Contrast BFS FIFO Queue wave expansion against DFS LIFO Stack deep-dive.',
          'Prove why BFS guarantees the minimum-edge shortest path in unweighted graphs whereas DFS does not.',
          'Trace visited-set marking to avoid infinite cycles.'
        ],
        concept: 'BFS explores all distance-1 neighbors, then distance-2, radiating outward like water ripples — so the first time it touches Goal, that path is guaranteed fewest steps. DFS plunges greedily down one corridor until hitting a dead end, then backtracks.',
        definitions: [
          { term: 'BFS (Queue)', def: 'Layer-by-layer unweighted shortest-path traversal in O(V + E).' },
          { term: 'DFS (Stack)', def: 'Depth-first backtracking traversal used for cycle detection, topological sort, and SCCs.' },
          { term: 'Visited Set', def: 'Hash/boolean set preventing revisiting explored nodes on cyclic graphs.' }
        ],
        formula: 'Time Complexity: O(V + E)   |   BFS guarantees unweighted shortest hops; DFS does NOT',
        variables: [
          { symbol: 'Algo', name: 'Traversal', unit: 'BFS / DFS', meaning: 'Compare Queue vs Stack search' },
          { symbol: 'Grid', name: 'Obstacles', unit: 'Click to draw walls', meaning: 'Build custom mazes interactively' }
        ],
        units: 'Vertices Visited, Path Hops, O(V+E)',
        workedExample: {
          problem: 'Find the shortest path hops between Start and Goal in an unweighted grid containing a U-shaped wall.',
          steps: [
            'BFS expands concentrically around Start, wrapping around the U-wall edges simultaneously.',
            'Upon hitting Goal, backtracking parent pointers reconstructs the guaranteed minimum-hop path.'
          ],
          answer: 'BFS finds optimal minimum hops; DFS typically finds a winding longer path'
        },
        realWorld: ['Social network "degrees of separation" (6-hop friend distance via BFS)', 'Dependency topological sorting & cycle detection in package managers (DFS)', 'Web crawlers and garbage-collector reachability marking'],
        mistakes: ['Using DFS hoping for the shortest path in a maze — DFS often zigzags through long detours!', 'Marking a node visited ONLY when popped instead of when pushed/enqueued — causes duplicate insertions in BFS!'],
        levels: {
          beginner: 'Draw walls with your mouse and race BFS ripple waves against DFS corridor explorer.',
          intermediate: 'Compare Visited cells vs Final Path Length between BFS and DFS on an open grid.',
          advanced: 'Inspect frontier queue vs stack contents updating live step-by-step.'
        },
        guidedExperiment: {
          goal: 'Demonstrate BFS shortest-path optimality vs DFS meandering.',
          steps: [
            'Select Maze/Open preset with Start on left and Goal on right.',
            'Run BFS and record shortest path length (hops) and concentric exploration frontier.',
            'Reset same obstacle layout, switch to DFS, and run — observe winding non-optimal path!'
          ],
          observe: 'BFS always returns optimal unweighted hop count; DFS finds SOME path rapidly along its branch priority.'
        },
        challenge: {
          title: 'Build a Winding Maze & Verify BFS Optimality',
          description: 'Draw at least 10 wall cells blocking the direct line between Start and Goal, then find the optimal shortest path with BFS.',
          checkHint: 'Click/drag grid cells to place ≥ 10 walls while leaving a path open, then run BFS.',
          targetSummary: 'Solve custom ≥ 10-wall maze cleanly using BFS'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Which traversal data structure drives Breadth-First Search (BFS) so closer layers finish before deeper ones?', options: ['LIFO Stack', 'FIFO Queue', 'Max-Heap', 'Binary Search Tree'], correctIndex: 1, explanation: 'FIFO queue guarantees all distance-d vertices dequeue before any distance-(d+1) child.', wrongExplanations: ['Stack creates DFS.', 'Max-Heap orders by priority/weight.', 'BST sorts keys.'] },
        { type: 'prediction', prompt: 'On an empty 20×20 grid where Start=(2,2) and Goal=(2,5), which algorithm is guaranteed to return the 3-step straight path?', options: ['DFS', 'BFS', 'Both always', 'Neither'], correctIndex: 1, explanation: 'BFS guarantees shortest unweighted hop path; DFS could walk all the way down column 2 and spiral back!', wrongExplanations: ['DFS might pick down/left/up before right!', 'DFS path length depends arbitrarily on neighbor order.', 'BFS is exact.'] },
        { type: 'formula', prompt: 'What is the worst-case time complexity of running BFS or DFS on an adjacency-list graph with V vertices and E edges?', options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V · E)'], correctIndex: 2, explanation: 'Every reachable vertex is marked once and every incident edge scanned at most twice → O(V + E).', wrongExplanations: ['Edges must be traversed.', 'Disconnected vertices still take O(V) init.', 'Adjacency MATRIX takes O(V²), list takes O(V+E).'] },
        { type: 'multiple_choice', prompt: 'Which classic task is solved naturally using DFS (not BFS)?', options: ['Minimum hops in an unweighted map', 'Cycle detection & Topological Sort of a DAG', 'Shortest road distance with highway km weights', 'Level-order tree printing'], correctIndex: 1, explanation: 'DFS finishing times produce reverse topological ordering and detect back-edges cleanly.', wrongExplanations: ['Min hops is BFS.', 'Weighted shortest path uses Dijkstra/Bellman-Ford.', 'Level-order is BFS.'] },
        { type: 'scenario', prompt: 'Why must BFS mark a neighbor as `visited` the moment it is ENQUEUED rather than waiting until it is DEQUEUED?', options: ['To save memory', 'Otherwise multiple same-layer neighbors enqueue the same shared vertex repeatedly', 'Makes paths longer', 'Avoids stack overflow'], correctIndex: 1, explanation: 'Grid cells share multiple parents; early marking keeps each vertex entering the queue at most once.', wrongExplanations: ['Prevents exponential queue blowup!', 'Same path length.', 'BFS uses a queue, not call stack.'] }
      ]
    },
    {
      id: 'cs-11', simId: 'cs-11-dijkstra', code: 'CS-11',
      title: 'Dijkstra and A* Algorithms',
      topicName: 'Weighted Shortest Paths & Admissible Heuristics',
      shortDescription: 'Paint mud weights and walls to race Dijkstra uniform exploration against heuristic-guided A* search.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Weighted Pathfinding & Heuristic Lab', is3D: false, motif: 'tree',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['dijkstra', 'a star', 'heuristic', 'priority queue', 'shortest path', 'weighted graph'],
      edu: {
        intro: 'When graph edges carry varying travel costs (highway miles, network latency, muddy terrain), Dijkstra and A* use Priority Queues to find minimum-cost paths — with A* steering straight toward the goal using an admissible heuristic.',
        objectives: [
          'Distinguish Dijkstra f(n) = g(n) from A* f(n) = g(n) + h(n).',
          'Observe why A* visits dramatically fewer nodes than Dijkstra while still finding the exact optimal weighted cost.',
          'Understand admissibility (h(n) ≤ true remaining cost) and why negative edges break Dijkstra.'
        ],
        concept: 'Dijkstra expands whichever node has smallest cumulative distance g(n) from Start, radiating uniformly in every direction. A* adds estimated Manhattan/Euclidean distance h(n) to Goal, focusing search like a spotlight toward the destination without sacrificing optimality when h is admissible.',
        definitions: [
          { term: 'g(n)', def: 'Exact known path cost accumulated from Start to node n.' },
          { term: 'Admissible Heuristic h(n)', def: 'Estimated cost from n to Goal that NEVER overestimates true remaining cost.' },
          { term: 'Edge Relaxation', def: 'Updating dist[v] = min(dist[v], dist[u] + w(u,v)) when a cheaper route is found.' }
        ],
        formula: 'Dijkstra: f(n) = g(n)   |   A*: f(n) = g(n) + h(n)   |   Complexity: O((V + E) log V)',
        variables: [
          { symbol: 'Algo', name: 'Pathfinder', unit: 'Dijkstra / A*', meaning: 'Compare blind uniform vs heuristic search' },
          { symbol: 'Paint', name: 'Brush', unit: 'Wall / Mud(5×)', meaning: 'Add blocked walls or heavy 5-cost terrain' }
        ],
        units: 'Path Cost, Nodes Expanded, Time O((V+E)log V)',
        workedExample: {
          problem: 'Compare path cost through 2 steps of mud (weight 5 each = 10) vs a 5-step paved detour (weight 1 each = 5).',
          steps: [
            'Unweighted BFS would blindly plow through the 2-step mud (cost 10)!',
            'Both Dijkstra and A* recognize 5 < 10 and route cleanly around the mud along the paved path (cost 5).'
          ],
          answer: 'Optimal cost = 5 via paved detour'
        },
        realWorld: ['Google Maps / GPS car navigation across live traffic weights', 'Video game NPC obstacle & terrain navigation', 'OSPF internet packet routing protocols'],
        mistakes: ['Running Dijkstra on a graph with NEGATIVE edge weights — Dijkstra assumes finalized nodes can never get cheaper later (use Bellman-Ford for negative edges!).', 'Using an inadmissible overestimating heuristic (e.g. h × 10) — speeds search up into greedy best-first yet can return SUBOPTIMAL detours!'],
        levels: {
          beginner: 'Paint slow muddy zones and watch Dijkstra and A* smartly detour around heavy weights.',
          intermediate: 'Run identical maps with Dijkstra vs A* and compare total Nodes Expanded for the exact same optimal path cost.',
          advanced: 'Test weighted terrain traps where straight-line h misleads momentarily until g(n) corrects back to optimality.'
        },
        guidedExperiment: {
          goal: 'Measure A* search speedup over Dijkstra while preserving identical minimum cost.',
          steps: [
            'Place mud weights (cost 5) and a diagonal wall on the grid, then run Dijkstra and record Cost + Expanded Nodes.',
            'Click Reset Path (keeping map), switch to A* (Manhattan heuristic), and re-run.',
            'Verify Path Cost matches Dijkstra identically while Expanded Nodes drops sharply!'
          ],
          observe: 'Admissible A* explores only the forward cone toward Goal instead of wasting expansions behind Start.'
        },
        challenge: {
          title: 'Verify A* Beats Dijkstra Expansion Count',
          description: 'On a map with obstacles/mud, run A* finding the optimal path while expanding strictly ≤ 65% as many cells as Dijkstra (or ≤ 45 cells total on the default map).',
          checkHint: 'Run A* on the weighted map and confirm low expanded-cell count with optimal cost.',
          targetSummary: 'Solve weighted map optimally with A* in ≤ 45 expansions'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What single change transforms Dijkstra’s algorithm into the A* search algorithm?', options: ['Replacing priority queue with stack', 'Adding admissible heuristic h(n) to g(n): f(n) = g(n) + h(n)', 'Ignoring edge weights', 'Searching backward from goal only'], correctIndex: 1, explanation: 'h(n) estimates remaining distance so A* prioritizes promising goalward paths.', wrongExplanations: ['Both use a min-priority queue.', 'Both handle arbitrary positive weights.', 'Standard A* searches forward (or bidirectionally).'] },
        { type: 'prediction', prompt: 'On a 4-connected grid (up/down/left/right) where every open move costs ≥ 1, which heuristic is ALWAYS admissible for A*?', options: ['10 × Manhattan distance', 'Manhattan distance |Δx| + |Δy|', 'Euclidean distance squared (Δx² + Δy²)', 'Random estimate'], correctIndex: 1, explanation: 'Any 4-neighbor path must take at least |Δx| + |Δy| steps of cost ≥ 1, so Manhattan never overestimates.', wrongExplanations: ['10× overestimates and ruins optimality!', 'Squared distance massively overestimates.', 'Must underestimate consistently.'] },
        { type: 'multiple_choice', prompt: 'Why does Dijkstra fail to guarantee shortest paths when edges can have NEGATIVE weights?', options: ['Priority queues forbid negative numbers', 'A popped node marked "finalized" might later be reached even cheaper via a negative shortcut', 'It loops infinitely even without negative cycles', 'Runtime becomes exponential'], correctIndex: 1, explanation: 'Greedy locking assumes future paths only add ≥ 0 cost.', wrongExplanations: ['Heaps handle negatives fine.', 'Only negative cycles loop; acyclic negative edges just return wrong costs!', 'Bellman-Ford solves in O(VE).'] },
        { type: 'formula', prompt: 'If you set h(n) = 0 identically for all nodes inside A*, A* behaves identically to:', options: ['Depth-First Search', 'Dijkstra’s Algorithm', 'Bellman-Ford', 'Random Walk'], correctIndex: 1, explanation: 'f(n) = g(n) + 0 = g(n), which IS Dijkstra!', wrongExplanations: ['Not stack-based DFS.', 'Bellman-Ford relaxes all edges repeatedly.', 'Deterministic min-heap order.'] },
        { type: 'scenario', prompt: 'A game developer increases heuristic weight f(n) = g(n) + 3·h(n) ("Weighted A*") to get faster frame rates. What trade-off occurs?', options: ['Finds paths slower', 'Expands far fewer nodes, but the path may be slightly suboptimal (up to 3× bound)', 'Breaks walls', 'Always crashes'], correctIndex: 1, explanation: 'Overweighting h sacrifices strict admissibility for near-greedy speed.', wrongExplanations: ['Expands fewer, hence faster.', 'Walls stay impassable.', 'Valid heuristic termination.'] }
      ]
    },
    {
      id: 'cs-12', simId: 'cs-12-scheduling', code: 'CS-12',
      title: 'CPU Scheduling',
      topicName: 'FCFS, SJF, SRTF & Round Robin Gantt Charts',
      shortDescription: 'Schedule processes with arrival & burst times across FCFS, SJF, SRTF, and Round Robin (quantum q) generating live Gantt charts and metrics.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'OS Scheduler & Gantt Lab', is3D: false, motif: 'bars',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['cpu scheduling', 'fcfs', 'sjf', 'round robin', 'gantt chart', 'turnaround time', 'convoy effect'],
      edu: {
        intro: 'Operating systems multiplex dozens of competing threads onto limited CPU cores using scheduling policies balancing throughput, turnaround time, and interactive responsiveness.',
        objectives: [
          'Build exact execution timelines (Gantt charts) for FCFS, SJF (non-preemptive), SRTF (preemptive), and Round Robin.',
          'Compute Turnaround Time = Completion − Arrival and Waiting Time = Turnaround − Burst.',
          'Recognize the FCFS Convoy Effect and Round Robin time-quantum responsiveness trade-offs.'
        ],
        concept: 'SJF/SRTF provably minimize average waiting time by clearing quick jobs before slow CPU hogs, yet risk starving long jobs and cannot know future bursts perfectly. Round Robin rotates time-slices q cleanly to guarantee every interactive task responds rapidly.',
        definitions: [
          { term: 'Turnaround Time', def: 'Total elapsed time from arrival until process completion.' },
          { term: 'Waiting Time', def: 'Time spent sitting idle in the ready queue (Turnaround − Burst).' },
          { term: 'Convoy Effect', def: 'Short interactive jobs stuck queuing behind one huge CPU-bound process in FCFS.' }
        ],
        formula: 'TAT = C_t − A_t   |   WT = TAT − B_t   |   CPU Util = Busy / TotalTime',
        variables: [
          { symbol: 'Policy', name: 'Scheduler', unit: 'FCFS / SJF / SRTF / RR', meaning: 'Switch scheduling discipline' },
          { symbol: 'Quantum q', name: 'Time Slice (RR)', unit: '1–6 ms', meaning: 'Preemption slice for Round Robin' }
        ],
        units: 'ms (time ticks), % CPU utilization',
        workedExample: {
          problem: 'Three processes arrive at t=0: P1 (Burst=10), P2 (Burst=2), P3 (Burst=3). Compare FCFS vs SJF avg waiting time.',
          steps: [
            'FCFS order P1, P2, P3 → waits: P1=0, P2=10, P3=12 → Avg WT = 22/3 = 7.33 ms (Convoy Effect!).',
            'SJF order P2, P3, P1 → waits: P2=0, P3=2, P1=5 → Avg WT = 7/3 = 2.33 ms (over 3× lower!).'
          ],
          answer: 'FCFS Avg WT = 7.33 ms vs SJF Avg WT = 2.33 ms'
        },
        realWorld: ['Linux Completely Fair Scheduler (CFS / EEVDF)', 'Real-time avionics & audio preemptive RTOS priorities', 'Web server worker pool request scheduling'],
        mistakes: ['Choosing RR quantum q = 0.01 ms thinking it’s maximally fair — tiny quantums cause massive context-switch overhead burning CPU!', 'Forgetting Arrival Time when computing Turnaround (TAT = Finish − Arrival, NOT just Finish!).'],
        levels: {
          beginner: 'Watch colored process bars take turns on the CPU timeline and check who waited longest.',
          intermediate: 'Compare Convoy Effect under FCFS vs SJF vs SRTF on mixed short/long jobs.',
          advanced: 'Tune Round Robin quantum q across context-switch responsiveness vs throughput.'
        },
        guidedExperiment: {
          goal: 'Compare FCFS Convoy Effect against SJF/SRTF and Round Robin slicing.',
          steps: [
            'Load Default Mix (one long job at t=0 + quick arrivals) and run FCFS; note high Avg Waiting Time.',
            'Switch Policy to SJF and SRTF; inspect the dramatic drop in Average Waiting Time.',
            'Switch to Round Robin with q = 2 ms and observe fair interleaved time slices.'
          ],
          observe: 'Preemptive SRTF cuts response delay immediately when short interactive processes arrive.'
        },
        challenge: {
          title: 'Beat the Convoy Bottleneck',
          description: 'Schedule the active workload so Average Waiting Time drops below 4.0 ms (confirming optimal/preemptive scheduling vs FCFS).',
          checkHint: 'Switch from FCFS to SJF or SRTF on the process table.',
          targetSummary: 'Achieve Avg Waiting Time < 4.0 ms on workload'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which scheduling algorithm is mathematically proven to yield the lowest possible average waiting time?', options: ['FCFS', 'Round Robin', 'Shortest Remaining Time First (SRTF)', 'Random'], correctIndex: 2, explanation: 'Always running the job closest to completion minimizes total waiting across remaining tasks.', wrongExplanations: ['FCFS suffers convoy effect.', 'RR prioritizes response fairness over avg wait.', 'Random is suboptimal.'] },
        { type: 'formula', prompt: 'Process P2 arrives at t = 3 ms, needs Burst = 6 ms, and finishes execution at t = 14 ms. Its Waiting Time is:', options: ['11 ms', '8 ms', '5 ms', '14 ms'], correctIndex: 2, explanation: 'TAT = 14 − 3 = 11 ms; WT = TAT − Burst = 11 − 6 = 5 ms.', wrongExplanations: ['11 ms is Turnaround Time.', '8 ms miscomputed.', '14 ms is Completion Time.'] },
        { type: 'conceptual', prompt: 'What is the main hazard of pure Shortest Job First (SJF) without aging in a busy server?', options: ['Convoy effect', 'Starvation of long CPU-bound jobs when short tasks keep arriving', 'Deadlock', 'Zero throughput'], correctIndex: 1, explanation: 'Continuous arrival of tiny tasks indefinitely postpones large background jobs.', wrongExplanations: ['Convoy hurts FCFS.', 'SJF causes starvation, not circular lock deadlock.', 'Throughput stays high on short jobs.'] },
        { type: 'prediction', prompt: 'If you set Round Robin time quantum q larger than the longest process burst time, Round Robin behaves identically to:', options: ['SRTF', 'FCFS', 'Priority', 'SJF'], correctIndex: 1, explanation: 'Every process finishes within its very first turn before preemption ever fires.', wrongExplanations: ['No burst sorting occurs.', 'Arrival FIFO order governs turns.', 'No SJF ranking occurs.'] },
        { type: 'scenario', prompt: 'Why does an interactive desktop OS avoid setting Round Robin time slice q down to 1 microsecond?', options: ['Timers cannot measure microseconds', 'Frequent context switches saving/restoring registers and flushing caches waste CPU efficiency', 'Processes merge', 'RAM shrinks'], correctIndex: 1, explanation: 'Context-switch overhead (microseconds per switch) must remain a small fraction of quantum q (typically 1–20 ms).', wrongExplanations: ['Hardware timers easily handle μs.', 'Processes stay isolated.', 'RAM untouched.'] }
      ]
    },
    {
      id: 'cs-13', simId: 'cs-13-deadlock', code: 'CS-13',
      title: 'Operating System Deadlocks',
      topicName: 'Resource Allocation Graphs & Banker’s Algorithm',
      shortDescription: 'Toggle safe vs unsafe resource allocations on a Resource Allocation Graph and run Banker’s Safety Algorithm to break Coffman deadlocks.',
      academicLevel: 'Computer Science', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'RAG Cycle & Banker Safety Lab', is3D: false, motif: 'circuit',
      cover: '#121212', spine: '#000000', endpaper: '#f0491f',
      keywords: ['deadlock', 'coffman', 'banker algorithm', 'safe state', 'resource allocation graph', 'mutex'],
      edu: {
        intro: 'A deadlock permanently freezes two or more processes when each holds a resource exclusively while waiting endlessly for another resource locked by its neighbor.',
        objectives: [
          'Verify all 4 Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
          'Detect deadlock cycles directly inside a Resource Allocation Graph (RAG).',
          'Run Dijkstra’s Banker’s Algorithm to find a safe execution sequence or reject an unsafe grant.'
        ],
        concept: 'Breaking ANY single Coffman condition prevents deadlock completely — e.g., enforcing global lock ordering kills Circular Wait. Banker’s Algorithm dynamically simulates whether granting a request still leaves at least one safe sequence finishing all processes.',
        definitions: [
          { term: 'Coffman Conditions', def: 'Four necessary criteria that must hold simultaneously for deadlock to occur.' },
          { term: 'Safe State', def: 'State from which some valid ordering <P_i> lets every process finish and release resources.' },
          { term: 'Need Matrix', def: 'Remaining resources Need[i] = Max[i] − Allocation[i] required to finish.' }
        ],
        formula: 'Need = Max − Alloc   |   Safe iff ∃ sequence finishing while Work += Alloc[i]',
        variables: [
          { symbol: 'Scenario', name: 'System State', unit: 'Safe / Unsafe / Deadlock Cycle', meaning: 'Compare Banker safe vs circular deadlock' },
          { symbol: 'Fix', name: 'Lock Ordering', unit: 'toggle', meaning: 'Apply global lock order to break cycle' }
        ],
        units: 'Resource instances, Safe sequence',
        workedExample: {
          problem: 'Three processes share 10 tape drives: P1 holds 2 (needs max 4), P2 holds 4 (max 6), P3 holds 2 (max 9). Available = 2. Is this state SAFE?',
          steps: [
            'Needs: P1=2, P2=2, P3=7. Available Work = 2.',
            'Run P1 (Work≥2) → releases 2, Work = 4.',
            'Run P2 (Work≥2) → releases 4, Work = 8.',
            'Run P3 (Work≥7) → finishes! Safe sequence <P1, P2, P3> exists.'
          ],
          answer: 'SAFE State via <P1, P2, P3>'
        },
        realWorld: ['Database two-phase locking & deadlock timeout detectors', 'Dining Philosophers distributed lock ordering', 'Multi-threaded mutex lock hierarchies in OS kernels'],
        mistakes: ['Assuming every UNSAFE state is already deadlocked — unsafe means deadlock CAN happen if remaining max requests arrive simultaneously!', 'Thinking single-instance RAG cycle is not deadlock (for single instances, cycle ⇔ deadlock; for multi-instance resources, cycle is necessary but NOT sufficient!).'],
        levels: {
          beginner: 'Two people each hold one chopstick waiting for the other — breaking one condition frees everyone.',
          intermediate: 'Trace Resource Allocation Graph arrows between Processes and Mutex locks spotting red circular cycles.',
          advanced: 'Step through Banker’s Safety Work vector finding a valid completion sequence.'
        },
        guidedExperiment: {
          goal: 'Trigger a circular wait deadlock, break it via lock ordering, and verify Banker safe state.',
          steps: [
            'Load Circular Deadlock (P1 holds R1 wants R2; P2 holds R2 wants R1) and observe highlighted cycle.',
            'Enable Global Lock Ordering (acquire R1 before R2) to break Circular Wait cleanly.',
            'Switch to Banker’s Algorithm tab and step through Available Work recovery sequence.'
          ],
          observe: 'Ordering locks breaks only 1 of 4 Coffman conditions — yet that completely eliminates circular deadlock.'
        },
        challenge: {
          title: 'Find a Safe Banker Execution Sequence',
          description: 'Adjust available pool or run Banker’s Safety Check on a multi-process allocation to verify a 100% SAFE state with zero deadlocks.',
          checkHint: 'Ensure initial Available satisfies at least one process’s Need so Work cascades.',
          targetSummary: 'Verify SAFE sequence across all processes in Banker Lab'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which is NOT one of the four Coffman necessary conditions for deadlock?', options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption allowed', 'Circular Wait'], correctIndex: 2, explanation: 'Deadlock requires NO Preemption (resources cannot be forcibly snatched away).', wrongExplanations: ['Mutual exclusion is condition 1.', 'Hold & wait is condition 2.', 'Circular wait is condition 4.'] },
        { type: 'conceptual', prompt: 'Thread A locks Mutex 1 then requests Mutex 2; Thread B locks Mutex 2 then requests Mutex 1. Which simple coding rule prevents this deadlock forever?', options: ['Use faster CPUs', 'Require all threads to always acquire Mutex 1 BEFORE Mutex 2 (lock ordering)', 'Delete Mutex 1', 'Use FIFO queues'], correctIndex: 1, explanation: 'Consistent global lock order prevents Circular Wait mathematically.', wrongExplanations: ['Faster CPUs still race and deadlock.', 'Deleting locks creates race conditions.', 'Does not address dual lock ordering.'] },
        { type: 'prediction', prompt: 'Does an "Unsafe State" in Banker’s Algorithm mean the system is ALREADY deadlocked right now?', options: ['Yes, permanently frozen', 'No — it means the OS can no longer guarantee avoidance if processes demand max claims simultaneously', 'Yes, CPU stops', 'No, unsafe is safer'], correctIndex: 1, explanation: 'Processes might still release resources early before hitting worst-case max requests.', wrongExplanations: ['Unsafe ≠ Deadlocked yet; it means risk exists.', 'OS remains running until circular wait locks.', 'Safe guarantees zero deadlock.'] },
        { type: 'formula', prompt: 'In a Resource Allocation Graph where EVERY resource type has multiple (≥ 2) identical instances, a cycle in the graph indicates:', options: ['Guaranteed deadlock', 'Possible deadlock (necessary but not sufficient)', 'Impossible deadlock', 'Safe state'], correctIndex: 1, explanation: 'Another external process might finish and free a spare instance, breaking the cycle.', wrongExplanations: ['Only single-instance RAG cycles guarantee deadlock.', 'External release can dissolve multi-instance cycles.', 'Still requires Banker/reduction check.'] },
        { type: 'scenario', prompt: 'In databases (PostgreSQL/MySQL), why do engines use deadlock detection + victim rollback instead of Banker’s Algorithm?', options: ['Banker’s requires knowing every transaction’s max locks upfront, which SQL queries don’t declare', 'Banker’s is O(2^n)', 'SQL cannot lock rows', 'Rollbacks are free'], correctIndex: 0, explanation: 'Dynamic queries cannot pre-declare max resource needs, so DBs detect wait-for cycles and abort one transaction.', wrongExplanations: ['Banker’s is polynomial O(m·n²).', 'DBs lock rows extensively.', 'Detection + rollback is practical.'] }
      ]
    },
    {
      id: 'cs-14', simId: 'cs-14-vmem', code: 'CS-14',
      title: 'Virtual Memory and Page Replacement',
      topicName: 'FIFO, LRU, Optimal Replacement & Belady Anomaly',
      shortDescription: 'Feed page reference strings into physical RAM frames to race FIFO, LRU, and Optimal replacement tracking page faults and Belady’s Anomaly.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Page Fault & Frame Table Lab', is3D: false, motif: 'matrix',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['virtual memory', 'page fault', 'lru', 'fifo', 'optimal', 'belady anomaly', 'thrashing'],
      edu: {
        intro: 'Virtual memory gives every process a private contiguous address space mapped onto limited physical RAM frames, raising Page Faults whenever referenced pages must be fetched from disk.',
        objectives: [
          'Simulate page hit/fault traces across FIFO, Least Recently Used (LRU), and Belady’s Optimal policies.',
          'Observe Belady’s Anomaly where giving FIFO MORE RAM frames actually increases page faults!',
          'Explain why LRU avoids Belady’s anomaly (stack property) and prevents thrashing.'
        ],
        concept: 'Optimal replaces whichever page won’t be needed for the longest future time (the theoretical ceiling). Practical OS kernels approximate it using LRU (assuming recent pages stay hot), whereas naive FIFO ignores usage recency completely.',
        definitions: [
          { term: 'Page Fault', def: 'Hardware trap when a referenced virtual page is not currently loaded in physical RAM frames.' },
          { term: 'LRU', def: 'Evict whichever loaded page went unused for the longest past duration.' },
          { term: 'Belady’s Anomaly', def: 'Counterintuitive phenomenon in FIFO where adding RAM frames causes MORE page faults.' }
        ],
        formula: 'Hit Rate = Hits / Total Refs   |   EAT = (1 − p) · T_mem + p · T_fault',
        variables: [
          { symbol: 'Policy', name: 'Replacement', unit: 'FIFO / LRU / OPT', meaning: 'Compare eviction strategy' },
          { symbol: 'Frames', name: 'RAM Frames', unit: '2–5', meaning: 'Physical frame count' },
          { symbol: 'Ref String', name: 'Page Sequence', unit: 'Belady / Locality', meaning: 'Test reference stream' }
        ],
        units: 'Page Faults, Hit Ratio %',
        workedExample: {
          problem: 'Trace reference string [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5] in FIFO with 3 frames vs 4 frames.',
          steps: [
            'With 3 frames, FIFO suffers 9 page faults.',
            'With 4 frames on this exact Belady string, FIFO suffers 10 page faults — MORE RAM hurt FIFO!'
          ],
          answer: 'Belady’s Anomaly: 3 frames = 9 faults < 4 frames = 10 faults'
        },
        realWorld: ['OS swap / paging & Redis LRU eviction policies', 'CPU L1/L2 cache line replacement (Clock / pseudo-LRU)', 'Thrashing prevention via Working Set model'],
        mistakes: ['Thinking adding RAM ALWAYS reduces page faults under every policy — Belady’s classic string proves FIFO can get WORSE!', 'Assuming Optimal is buildable in real OS kernels — Optimal requires knowing future memory accesses!'],
        levels: {
          beginner: 'Watch virtual page numbers fill physical slots and glow green on Hits vs red on Faults.',
          intermediate: 'Run the classic Belady string in FIFO at 3 frames vs 4 frames to observe 9 → 10 faults.',
          advanced: 'Compare Effective Access Time (EAT) when disk fault penalty is 100,000× slower than RAM.'
        },
        guidedExperiment: {
          goal: 'Reproduce Belady’s Anomaly in FIFO and watch LRU defeat it.',
          steps: [
            'Load Belady Classic string (1,2,3,4,1,2,5,1,2,3,4,5) with Policy = FIFO, Frames = 3 → note 9 faults.',
            'Increase Frames to 4 under FIFO → verify faults RISE to 10!',
            'Switch Policy = LRU at 4 frames and watch faults drop cleanly to 8.'
          ],
          observe: 'Stack algorithms (LRU, Optimal) strictly guarantee monotonically fewer or equal faults as RAM grows.'
        },
        challenge: {
          title: 'Minimize Page Faults via LRU/Optimal',
          description: 'Achieve ≤ 8 page faults on the Belady string using 4 frames.',
          checkHint: 'Switch from FIFO (10 faults) to LRU (8 faults) or Optimal (6 faults) at 4 frames.',
          targetSummary: 'Achieve ≤ 8 faults on Belady string with 4 frames'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'What is Belady’s Anomaly in virtual memory page replacement?', options: ['A bug in CPU ALU', 'Under FIFO, increasing physical RAM frames can paradoxically INCREASE total page faults', 'LRU failing on sorted streams', 'Infinite page table loop'], correctIndex: 1, explanation: 'Non-stack eviction like FIFO allows a 4-frame set not to contain the 3-frame set.', wrongExplanations: ['Purely a page-replacement property.', 'LRU is a stack algorithm and immune to Belady.', 'Not an infinite loop.'] },
        { type: 'prediction', prompt: 'Why can an OS kernel NEVER directly implement Belady’s Optimal (MIN) page replacement algorithm?', options: ['Uses too much CPU', 'Requires knowing future page references in advance', 'Causes Belady’s anomaly', 'Only works with 2 frames'], correctIndex: 1, explanation: 'Optimal evicts the page used farthest in the FUTURE, serving as an offline theoretical benchmark.', wrongExplanations: ['Computation isn’t the barrier — clairvoyance is!', 'Optimal never exhibits Belady’s anomaly.', 'Works for any k.'] },
        { type: 'multiple_choice', prompt: 'Which replacement policy guarantees immunity to Belady’s Anomaly (satisfies the stack inclusion property)?', options: ['FIFO', 'Random eviction', 'LRU (Least Recently Used)', 'MRU'], correctIndex: 2, explanation: 'Any stack algorithm (LRU, Optimal) keeps the k-frame cache a strict subset of (k+1)-frame cache.', wrongExplanations: ['FIFO famously suffers Belady’s anomaly.', 'Random lacks inclusion.', 'LRU satisfies inclusion cleanly.'] },
        { type: 'scenario', prompt: 'When a system runs too many processes whose combined Working Set exceeds physical RAM, CPU utilization collapses while disk I/O pegs at 100%. This is called:', options: ['Deadlock', 'Thrashing', 'Fragmentation', 'Spooling'], correctIndex: 1, explanation: 'Processes spend nearly all time swapping pages back and forth with disk instead of computing.', wrongExplanations: ['Locks aren’t frozen; disk is frantically busy.', 'Fragmentation wastes space inside/between segments.', 'Spooling buffers print jobs.'] },
        { type: 'formula', prompt: 'RAM access = 100 ns, Page-fault disk fetch = 10,000,000 ns (10 ms). If page fault rate p = 0.001 (0.1%), Effective Access Time is:', options: ['100 ns', '~10,100 ns (100× slower!)', '1,000 ns', '10 ms'], correctIndex: 1, explanation: '0.999×100 + 0.001×10,000,000 ≈ 100 + 10,000 = 10,100 ns — tiny fault rates devastate speed!', wrongExplanations: ['Ignores massive disk latency.', 'Off by 10×.', 'Only 0.1% hit disk.'] }
      ]
    },
    {
      id: 'cs-15', simId: 'cs-15-db-norm', code: 'CS-15',
      title: 'Database Normalization and Transactions',
      topicName: '1NF → 2NF → 3NF Decomposition & ACID Isolation',
      shortDescription: 'Decompose an anomalous flat table step-by-step through 1NF, 2NF, and 3NF and race concurrent transactions testing ACID anomalies.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 24, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Schema Normalizer & ACID Lab', is3D: false, motif: 'matrix',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#efe6d4',
      keywords: ['normalization', '1nf', '2nf', '3nf', 'acid', 'transaction', 'dirty read', 'anomaly'],
      edu: {
        intro: 'Relational normalization eliminates redundant data and update anomalies by splitting messy multi-fact tables along functional dependencies, while ACID transactions guard concurrent edits.',
        objectives: [
          'Transform an unnormalized table through 1NF (atomic cells), 2NF (no partial dependencies), and 3NF (no transitive dependencies).',
          'Prevent Insertion, Update, and Deletion anomalies cleanly.',
          'Simulate concurrent Read/Write schedules across Read Uncommitted vs Serializable ACID isolation.'
        ],
        concept: 'Remember the classic rule: every non-key attribute depends on "the key (1NF), the whole key (2NF), and nothing but the key (3NF)." Meanwhile, ACID Atomicity & Isolation protect multi-step transfers against mid-flight crashes and dirty reads.',
        definitions: [
          { term: '2NF (No Partial Dependency)', def: 'No non-key attribute depends on only PART of a composite primary key.' },
          { term: '3NF (No Transitive Dependency)', def: 'No non-key attribute determines another non-key attribute.' },
          { term: 'ACID', def: 'Atomicity, Consistency, Isolation, Durability.' }
        ],
        formula: 'Unnormalized → 1NF (Atomic) → 2NF (Full Key) → 3NF (Direct Key)   |   ACID',
        variables: [
          { symbol: 'Stage', name: 'Normal Form / ACID', unit: 'Unnorm / 1NF / 2NF / 3NF / ACID', meaning: 'Inspect live split tables or transaction schedule' },
          { symbol: 'Isolation', name: 'ACID Level', unit: 'Read Uncomm / Serializable', meaning: 'Test dirty read / lost update' }
        ],
        units: 'Tables, Functional Dependencies, ACID checks',
        workedExample: {
          problem: 'In OrderLine(OrderID, ProductID, Qty, ProductName, CustomerID, CustomerCity) with PK=(OrderID, ProductID), identify 2NF and 3NF violations.',
          steps: [
            'ProductName depends ONLY on ProductID (part of PK) and CustomerID on OrderID → 2NF violations! Split into Orders, Products, OrderItems.',
            'Inside Orders(OrderID, CustomerID, CustomerCity), CustomerCity depends on CustomerID (not PK) → 3NF transitive violation! Split Customers(CustomerID, City).'
          ],
          answer: '3NF yields 4 clean tables: Customers, Orders, Products, OrderItems'
        },
        realWorld: ['E-commerce PostgreSQL schemas & Prisma foreign-key modeling', 'Bank ledger double-entry atomic transfers', 'Preventing double-booking race conditions in ticket reservations'],
        mistakes: ['Keeping a student’s AdvisorPhone inside Enrollment(StudentID, CourseID) — updating the advisor’s phone forces multi-row edits and risks inconsistency!', 'Confusing Atomicity (all-or-nothing rollback on crash) with Isolation (hiding uncommitted intermediate writes from other users).'],
        levels: {
          beginner: 'Watch one giant messy spreadsheet split neatly into clean non-repeating tables so editing a city updates just 1 cell!',
          intermediate: 'Trace exact Functional Dependency arrows violated at 1NF, 2NF, and 3NF.',
          advanced: 'Switch to ACID Transaction view and test Dirty Read / Lost Update under weak vs Serializable locks.'
        },
        guidedExperiment: {
          goal: 'Eliminate update anomalies through 3NF and trigger/block an ACID dirty read.',
          steps: [
            'Step from Unnormalized → 1NF → 2NF → 3NF watching duplicate rows collapse into clean foreign-key tables.',
            'Test updating CustomerCity in Unnormalized (4 scattered edits!) vs 3NF (1 single authoritative row).',
            'Open ACID Lab and run Concurrent Transfer A + Read B under Read Uncommitted vs Serializable.'
          ],
          observe: '3NF removes update/insert/delete anomalies completely while Serializable isolation blocks dirty reads.'
        },
        challenge: {
          title: 'Achieve Anomaly-Free 3NF Schema',
          description: 'Progress normalization cleanly to 3NF (zero partial or transitive dependencies) and pass an ACID Serializable consistency test.',
          checkHint: 'Advance stage to 3NF and run ACID Serializable schedule check.',
          targetSummary: 'Reach 3NF normalization & verify Serializable ACID run'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Table Enroll(StudentID, CourseID, CourseTitle, Grade) has composite PK (StudentID, CourseID). CourseTitle depends ONLY on CourseID. Which normal form is violated?', options: ['1NF', '2NF (partial dependency on part of composite PK)', '3NF only', 'None'], correctIndex: 1, explanation: 'Non-key CourseTitle depends only on CourseID, violating 2NF.', wrongExplanations: ['Values are atomic (satisfies 1NF).', 'Must fix 2NF partial dependency first.', 'Causes duplicate course titles and update anomalies.'] },
        { type: 'conceptual', prompt: 'In 3NF ("the key, the whole key, and nothing but the key"), which dependency is forbidden?', options: ['Foreign key referencing another table', 'Transitive dependency where non-key column A determines non-key column B', 'Composite primary key', 'Numeric IDs'], correctIndex: 1, explanation: 'PK → A → B must be factored into its own table with PK A.', wrongExplanations: ['Foreign keys are standard in 3NF.', 'Composite keys are fine in 3NF.', 'Unrelated.'] },
        { type: 'prediction', prompt: 'Transaction T1 subtracts $100 from Account A, crashes before adding $100 to Account B. Which ACID property rolls Account A cleanly back to its original balance?', options: ['Isolation', 'Atomicity', 'Normalization', 'Indexing'], correctIndex: 1, explanation: 'Atomicity guarantees either 100% of a transaction commits or 0% takes effect.', wrongExplanations: ['Isolation separates concurrent transactions.', 'Normalization designs schemas.', 'Indexing speeds queries.'] },
        { type: 'scenario', prompt: 'Transaction T1 writes an uncommitted temporary balance $0; T2 reads $0 right before T1 rolls back to $500. T2 suffered a:', options: ['Lost update', 'Dirty read', 'Phantom index', '3NF violation'], correctIndex: 1, explanation: 'Reading uncommitted data that may later vanish on rollback is a classic Dirty Read.', wrongExplanations: ['Lost update overwrites two concurrent writes.', 'Not a phantom row.', 'Concurrency anomaly, not schema.'] },
        { type: 'multiple_choice', prompt: 'What is a "Deletion Anomaly" in an unnormalized table mixing Students and Courses in one table?', options: ['Deleting the last student enrolled in Quantum Physics accidentally deletes the entire record of the Physics course itself', 'SQL refuses DELETE', 'Database shrinks to 0 bytes', 'Indexes double'], correctIndex: 0, explanation: 'Coupling independent entities causes losing info about one entity when deleting another.', wrongExplanations: ['SQL executes normally — losing unintended facts.', 'Only unnormalized coupling causes this.', 'Not about indexes.'] }
      ]
    },
    {
      id: 'cs-16', simId: 'cs-16-sql-index', code: 'CS-16',
      title: 'SQL Query Execution and Indexing',
      topicName: 'B+ Tree Index Scans vs Sequential Full Table Scans',
      shortDescription: 'Inspect B+ Tree leaf traversal vs Sequential Table Scan I/O page reads across varying table sizes and selectivity.',
      academicLevel: 'Computer Science', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Query Planner & B+ Tree Lab', is3D: false, motif: 'tree',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#141414',
      keywords: ['sql', 'b+ tree', 'index', 'query planner', 'full table scan', 'selectivity', 'btree'],
      edu: {
        intro: 'Why does an indexed SQL query return in 2 milliseconds across 10 million rows while an unindexed filter stalls for minutes? The query planner chooses between O(n) Sequential Scans and O(log n) B+ Tree Index Scans.',
        objectives: [
          'Trace B+ Tree root → internal → linked leaf node traversal for point and range SQL queries.',
          'Contrast Sequential Scan vs Index Scan page-I/O cost across low vs high query selectivity.',
          'Understand why query planners deliberately skip an index when returning > ~20% of a table.'
        ],
        concept: 'A B+ Tree keeps all record pointers in doubly-linked sorted leaf pages with high branching factor (fanout ~100+), giving depth 3–4 even for millions of rows! Yet scanning 50% of rows via random index jumps costs MORE disk seeks than one straight Sequential Scan.',
        definitions: [
          { term: 'B+ Tree', def: 'Balanced multi-way search tree storing values only in linked sorted leaves for fast point & BETWEEN range queries.' },
          { term: 'Selectivity', def: 'Fraction of table rows matching the WHERE predicate (low % = very selective!).' },
          { term: 'Covering Index', def: 'Index containing all SELECTed columns so DB never fetches heap table pages.' }
        ],
        formula: 'Seq Scan Cost ∝ N_pages   |   B+ Tree Depth = ⌈log_F(N)⌉   |   Index Range: Depth + k_matches',
        variables: [
          { symbol: 'Rows N', name: 'Table Size', unit: '1K – 10M', meaning: 'Simulated row count' },
          { symbol: 'Index', name: 'Index Toggle', unit: 'None / B+ Tree', meaning: 'Compare Seq Scan vs Index Scan' },
          { symbol: 'Selectivity', name: 'Match %', unit: '0.01% – 60%', meaning: 'Predicate selectivity (point vs wide range)' }
        ],
        units: 'Disk Page I/Os, Tree Hops, ms latency',
        workedExample: {
          problem: 'A 1,000,000-row table spans 20,000 disk pages. Estimate pages read for `WHERE user_id = 42` with vs without a B+ Tree (fanout 100).',
          steps: [
            'Without index (Sequential Scan): must scan all 20,000 pages (~100 ms+).',
            'With B+ Tree (depth log₁₀₀(10⁶) = 3): reads 3 index pages + 1 heap page = 4 page reads (~0.02 ms — 5,000× faster!).'
          ],
          answer: 'Seq Scan: 20,000 pages vs B+ Tree: 4 pages'
        },
        realWorld: ['PostgreSQL EXPLAIN ANALYZE query tuning', 'Composite multi-column indexes (a, b) obeying leftmost-prefix rule', 'E-commerce price/date range filtering on linked B+ leaf chains'],
        mistakes: ['Thinking adding an index on EVERY column is free — every INSERT/UPDATE/DELETE must update every active index, slowing writes!', 'Expecting `WHERE age > 0` (matching 90% of rows) to use an index — Postgres wisely picks Sequential Scan instead of random heap thrashing!'],
        levels: {
          beginner: 'Think of a book index at the back vs reading every single page cover-to-cover.',
          intermediate: 'Trace live B+ Tree root-to-leaf path and linked-leaf range scan across SQL queries.',
          advanced: 'Raise Selectivity above 25% to watch the Cost-Based Query Planner flip from Index Scan back to Sequential Scan.'
        },
        guidedExperiment: {
          goal: 'Compare point lookup speedup and find the selectivity crossover point.',
          steps: [
            'Set N = 1,000,000 rows, Selectivity = 0.01% (point query) and compare None vs B+ Tree page reads.',
            'Watch animated traversal walk down the 3-level B+ Tree straight to the matching leaf.',
            'Raise Selectivity slowly up to 40% and see random index heap-lookup cost surpass straight Sequential Scan!'
          ],
          observe: 'Indexes win by orders of magnitude on selective queries (< 5%), while Seq Scans beat random I/O on broad scans.'
        },
        challenge: {
          title: 'Optimize a 10M-Row Lookup Under 10 Page Reads',
          description: 'Run a selective SQL point lookup (`≤ 0.05%` selectivity) on a 10,000,000-row table finishing in ≤ 10 total disk page I/Os.',
          checkHint: 'Enable B+ Tree Index at N = 10M with very narrow selectivity (≤ 0.05%).',
          targetSummary: 'Query 10M rows in ≤ 10 page reads via B+ Tree'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Why do SQL databases store indexes in B+ Trees (rather than plain Binary Search Trees or Hash indexes alone)?', options: ['High branching factor keeps tree depth tiny (3–4 disk hops) AND linked leaves scan ORDER BY / BETWEEN ranges fast', 'B+ Trees need zero RAM', 'Hashes handle BETWEEN natively', 'BSTs forbid integers'], correctIndex: 0, explanation: 'Disk/SSD block size favors wide multi-key nodes (100+ children) plus sequential leaf pointers.', wrongExplanations: ['B+ buffers use RAM cache heavily.', 'Hash indexes fail on range `>` / `<` queries!', 'BSTs are too tall per pointer hop.'] },
        { type: 'prediction', prompt: 'Why might PostgreSQL’s EXPLAIN planner ignore your B+ Tree index on `status` and pick a Sequential Scan instead for `WHERE status = "ACTIVE"` when 85% of rows are ACTIVE?', options: ['Index is corrupted', 'Fetching 85% of rows via scattered random index-to-heap lookups costs MORE I/O than streaming sequential disk pages', 'Strings cannot be indexed', 'Planner dislikes WHERE'], correctIndex: 1, explanation: 'Cost-based planners prefer sequential disk streaming whenever selectivity exceeds ~15–25%.', wrongExplanations: ['Healthy behavior!', 'Strings index smoothly.', 'Planner optimizes I/O cost.'] },
        { type: 'multiple_choice', prompt: 'What is the main downside of putting 15 separate B+ Tree indexes on a high-write logging table?', options: ['SELECT queries crash', 'Every INSERT/UPDATE/DELETE becomes slower because all 15 indexes must also be maintained', 'Rows get deleted', 'Joins fail'], correctIndex: 1, explanation: 'Write amplification: maintaining numerous B+ Trees slows mutations and eats storage.', wrongExplanations: ['Reads benefit, writes suffer.', 'Data stays intact.', 'Joins can benefit from right indexes.'] },
        { type: 'formula', prompt: 'If a B+ Tree has branching factor (fanout) F = 100 per node, roughly how many levels deep does it reach to index 100,000,000 (10⁸) rows?', options: ['4 levels (100⁴ = 10⁸)', '27 levels', '100 levels', '10,000 levels'], correctIndex: 0, explanation: 'log₁₀₀(10⁸) = 4 levels! Just 4 disk hops locate 1 row out of 100 million.', wrongExplanations: ['27 is binary log₂(10⁸).', 'Far shallower than 100.', 'Unimaginably deep.'] },
        { type: 'scenario', prompt: 'You create a composite index `ON orders (customer_id, created_at)`. Which query can use this index efficiently without scanning the whole table?', options: ['WHERE created_at > "2026-01-01"', 'WHERE customer_id = 512 AND created_at > "2026-01-01"', 'WHERE total_price > 50', 'SELECT COUNT(*)'], correctIndex: 1, explanation: 'Leftmost-prefix rule! Queries filtering on leading key `customer_id` navigate the B+ Tree directly.', wrongExplanations: ['Skipping leading `customer_id` prevents B+ navigation.', 'Unindexed column.', 'Still scans all tuples unless visibility map suffices.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'cs',
    subjectName: 'Computer Science & DSA',
    category: 'CS & DSA',
    author: `CS & DSA · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 64 + i
  }));
});
