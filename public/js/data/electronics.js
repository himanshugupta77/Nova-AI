(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.NOVA_DATA = root.NOVA_DATA || {}; root.NOVA_DATA.electronics = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  const TOPICS = [
    {
      id: 'el-01', simId: 'el-01-gates', code: 'EL-01',
      title: 'Digital Logic Gates',
      topicName: 'AND, OR, NOT, NAND, NOR, XOR, XNOR',
      shortDescription: 'Flip interactive input switches A and B across all 7 IEEE logic gates watching live signal flow, LEDs, and truth-table row highlights.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 16, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Interactive Logic Gate Bench', is3D: false, motif: 'circuit',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['logic gates', 'and', 'or', 'xor', 'nand', 'nor', 'truth table', 'digital'],
      edu: {
        intro: 'Digital logic gates are the microscopic switches inside every processor and memory chip, transforming binary voltage levels (0 = LOW, 1 = HIGH) using Boolean operations.',
        objectives: [
          'Distinguish all 7 fundamental gates: AND, OR, NOT, NAND, NOR, XOR, and XNOR.',
          'Observe universal gate behavior: why NAND (or NOR) alone can synthesize any Boolean circuit.',
          'Trace live signal propagation through switches, wire voltages, and truth-table rows.'
        ],
        concept: 'AND outputs 1 only when all inputs equal 1; OR outputs 1 when any input equals 1; XOR detects inequality (outputs 1 when A ≠ B). Inverting AND/OR creates universal NAND and NOR CMOS building blocks.',
        definitions: [
          { term: 'Universal Gate (NAND/NOR)', def: 'Single gate type capable of constructing NOT, AND, OR, XOR, and full CPUs.' },
          { term: 'XOR (Exclusive OR)', def: 'Outputs 1 strictly when an odd number of inputs are 1 (parity & addition!).' },
          { term: 'Truth Table', def: 'Complete enumeration of outputs across all 2^n binary input rows.' }
        ],
        formula: 'AND: A·B   |   OR: A+B   |   XOR: A⊕B = A B̄ + Ā B   |   NAND: ¬(A·B)',
        variables: [
          { symbol: 'Gate', name: 'Gate Type', unit: '7 gates', meaning: 'AND, OR, NOT, NAND, NOR, XOR, XNOR' },
          { symbol: 'A, B', name: 'Binary Inputs', unit: '0 / 1', meaning: 'Toggle input switches live' }
        ],
        units: 'Binary Logic (0 V LOW / 5 V HIGH)',
        workedExample: {
          problem: 'Evaluate A=1, B=0 across AND, OR, NAND, and XOR gates.',
          steps: [
            'AND(1, 0) = 0; OR(1, 0) = 1.',
            'NAND(1, 0) = NOT(0) = 1.',
            'XOR(1, 0) = 1 (inputs differ!).'
          ],
          answer: 'AND=0, OR=1, NAND=1, XOR=1'
        },
        realWorld: ['BILLIONS of NAND/NOR CMOS transistors in modern CPUs & GPUs', 'Parity bit error checking via XOR chains', 'Safety interlocks requiring dual-button AND activation'],
        mistakes: ['Confusing OR (1+1 = 1) with XOR (1⊕1 = 0) — inclusive OR outputs HIGH when both inputs are HIGH!', 'Assuming NAND outputs 0 only when both are 0 — NAND outputs 0 ONLY when both are 1!'],
        levels: {
          beginner: 'Flip A and B switches to light up the output LED and watch the active Truth Table row glow.',
          intermediate: 'Compare XOR vs OR when A=1 and B=1 simultaneously.',
          advanced: 'Build NOT, AND, OR equivalents mentally using strictly NAND gates.'
        },
        guidedExperiment: {
          goal: 'Compare all 4 input states across XOR and Universal NAND.',
          steps: [
            'Select XOR gate and test (0,0), (0,1), (1,0), (1,1) verifying output glows strictly when A ≠ B.',
            'Switch to NAND gate and verify output stays HIGH for 3 of 4 states and drops LOW only when A=1 & B=1.',
            'Inspect XNOR confirming equality detection (1 when A == B).'
          ],
          observe: 'Notice NAND equals inverted AND, and XNOR equals inverted XOR.'
        },
        challenge: {
          title: 'Verify Equality Detector XNOR',
          description: 'Select the XNOR gate and verify HIGH (1) output for matching inputs (e.g., A=1, B=1 or A=0, B=0).',
          checkHint: 'Choose Gate = XNOR and match A = B.',
          targetSummary: 'Verify XNOR outputs 1 when A == B'
        }
      },
      quiz: [
        { type: 'multiple_choice', prompt: 'Which two gates are individually "Universal" (able to build every possible Boolean logic circuit)?', options: ['AND and OR', 'XOR and XNOR', 'NAND and NOR', 'NOT and AND'], correctIndex: 2, explanation: 'Both NAND and NOR are functionally complete; CMOS silicon natively favors inverting NAND/NOR gates.', wrongExplanations: ['AND+OR alone cannot invert without NOT.', 'XOR/XNOR are linear over GF(2) and cannot synthesize AND.', 'NOT+AND works as a pair, not individually.'] },
        { type: 'prediction', prompt: 'When BOTH inputs to a 2-input XOR gate are HIGH (A=1, B=1), its output is:', options: ['1', '0', 'Undefined', 'High-Z'], correctIndex: 1, explanation: 'Exclusive OR requires inputs to be DIFFERENT (1⊕1 = 0).', wrongExplanations: ['Inclusive OR outputs 1; XOR outputs 0.', 'Strictly defined 0.', 'Standard driven output.'] },
        { type: 'formula', prompt: 'What is the output of a 2-input NOR gate when A = 0 and B = 0?', options: ['0', '1', 'A', 'B'], correctIndex: 1, explanation: 'OR(0,0) = 0, inverted by NOR gives 1.', wrongExplanations: ['0 happens whenever at least one input is 1.', 'Both 0 gives 1.', 'Output is constant 1 here.'] },
        { type: 'conceptual', prompt: 'Tying both inputs of a NAND gate together (feeding signal A into both A and B pins) builds which basic gate?', options: ['AND', 'OR', 'NOT (Inverter)', 'XOR'], correctIndex: 2, explanation: '¬(A · A) = ¬A cleanly inverts the input.', wrongExplanations: ['¬(1·1)=0, ¬(0·0)=1.', 'Inverts rather than ORing.', 'Not XOR.'] },
        { type: 'scenario', prompt: 'An elevator must only move when DoorClosed=1 AND WeightSafe=1 AND StopSwitch=0. Which gate expression expresses Move?', options: ['DoorClosed OR WeightSafe', 'DoorClosed AND WeightSafe AND (NOT StopSwitch)', 'DoorClosed XOR StopSwitch', 'NAND(DoorClosed, WeightSafe)'], correctIndex: 1, explanation: 'All safety interlocks must pass simultaneously while StopSwitch is NOT active.', wrongExplanations: ['OR would move with open doors!', 'XOR ignores WeightSafe.', 'NAND runs whenever unsafe.'] }
      ]
    },
    {
      id: 'el-02', simId: 'el-02-boolean', code: 'EL-02',
      title: 'Boolean Algebra',
      topicName: 'De Morgan’s Laws, Karnaugh Simplification & SOP',
      shortDescription: 'Toggle a 3-variable 8-cell Karnaugh Map interactively to group 1s into minimal Sum-of-Products expressions and check De Morgan equivalence.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Interactive 3-Var K-Map & Simplifier Lab', is3D: false, motif: 'matrix',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['boolean algebra', 'kmap', 'karnaugh map', 'de morgan', 'sum of products', 'minterm'],
      edu: {
        intro: 'Boolean algebra compresses sprawling truth tables into minimal gate circuits using algebraic identities, De Morgan duality, and Gray-code Karnaugh Maps (K-Maps).',
        objectives: [
          'Apply De Morgan’s Laws: ¬(A·B) = Ā + B̄ and ¬(A + B) = Ā · B̄.',
          'Read Gray-code ordered K-Map adjacency (00, 01, 11, 10) including cylindrical wrap-around edges.',
          'Group power-of-two rectangles (1, 2, 4, 8) to eliminate redundant literals cleanly.'
        ],
        concept: 'Adjacent K-Map cells differ by exactly ONE variable (Gray code!). Pairing two adjacent 1s cancels 1 variable; grouping a quad of 4 cancels 2 variables — turning costly 8-gate logic into 1 or 2 gates with lower propagation delay and power.',
        definitions: [
          { term: 'De Morgan’s Theorem', def: 'Break the bar, change the sign: NOT(A·B) = NOT A + NOT B.' },
          { term: 'Karnaugh Map (K-Map)', def: 'Gray-coded truth-table grid revealing combinable minterms visually.' },
          { term: 'Prime Implicant', def: 'Largest valid power-of-2 rectangle of 1s reducing the expression maximally.' }
        ],
        formula: '¬(A · B) = Ā + B̄   |   ¬(A + B) = Ā · B̄   |   A·B + A·B̄ = A',
        variables: [
          { symbol: 'K-Map Cells', name: 'Minterms m0–m7', unit: 'Click 0/1 cells!', meaning: 'Toggle minterms in 2×4 K-Map' },
          { symbol: 'Preset', name: 'Classic Logic', unit: '4 presets', meaning: 'Majority, Carry-Out, Even Parity, Custom' }
        ],
        units: 'Literal Count, Gate Savings %',
        workedExample: {
          problem: 'Simplify F(A, B, C) = Σm(2, 3, 6, 7) using Boolean algebra / K-Map.',
          steps: [
            'Minterms: m2(010), m3(011), m6(110), m7(111).',
            'Notice in all four minterms A varies (0/1) AND C varies (0/1), while B = 1 consistently!',
            'They form one 4-cell K-Map quad → simplifies all 4 minterms down to F = B!'
          ],
          answer: 'F(A, B, C) = B (saves 11 literals!)'
        },
        realWorld: ['RTL Verilog/VHDL hardware synthesis optimizing FPGA LUT counts', 'Database SQL predicate simplifiers', 'Static timing optimization in chip design'],
        mistakes: ['Ordering K-Map columns 00, 01, 10, 11 instead of Gray code 00, 01, 11, 10 — regular binary puts 01 next to 10 (2 bits changing!), breaking adjacency!', 'Forgetting K-Map left and right outer columns wrap around like a cylinder!'],
        levels: {
          beginner: 'Click 1s on the map and watch glowing rectangles automatically find the shortest possible circuit formula!',
          intermediate: 'Test left-to-right cylindrical wrap-around pairing m0(000) with m2(010).',
          advanced: 'Minimize a 3-variable Majority Voter into exact AB + BC + AC without redundant terms.'
        },
        guidedExperiment: {
          goal: 'Verify Gray-code K-Map grouping and edge wrap-around simplification.',
          steps: [
            'Click Clear Map and toggle m0 (000) and m2 (010) ON — inspect wrap-around pair simplifying to Ā C̄!',
            'Load Majority Preset (m3, m5, m6, m7) and inspect the three overlapping 2-cell pairs yielding AB + BC + AC.',
            'Toggle m4 (100) + m6 (110) + m0 + m2 to form a 4-cell quad simplifying to pure C̄.'
          ],
          observe: 'Overlapping a 1 into two valid groups is completely legal (since X + X = X in Boolean logic) and eliminates variables!'
        },
        challenge: {
          title: 'Build a 1-Literal 4-Cell Quad',
          description: 'Configure a 3-variable K-Map whose minimal Sum-of-Products simplifies cleanly to a single literal (e.g. A, B, C, Ā, B̄, or C̄).',
          checkHint: 'Fill any 4-cell row or two adjacent columns (e.g. m4,m5,m6,m7 simplifies to A).',
          targetSummary: 'Form a 4-minterm K-Map simplifying to 1 literal'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'By De Morgan’s Theorem, ¬(A + B̄) simplifies identically to:', options: ['Ā + B', 'Ā · B', 'A · B̄', 'Ā + B̄'], correctIndex: 1, explanation: 'Break the bar over OR → change to AND, invert both inputs: Ā · ¬(B̄) = Ā · B.', wrongExplanations: ['Did not change + to ·.', 'Inverted wrong term.', 'Left + instead of ·.'] },
        { type: 'conceptual', prompt: 'Why MUST Karnaugh Map column labels follow Gray code (00, 01, 11, 10) instead of standard binary (00, 01, 10, 11)?', options: ['Looks prettier', 'So every physically adjacent pair of cells differs by strictly 1 bit (allowing A + Ā = 1 cancellation)', 'Saves memory', 'Binary 10 overflows'], correctIndex: 1, explanation: 'Single-bit adjacency guarantees X·Y + X·Ȳ = X simplification between neighbors.', wrongExplanations: ['Mathematical requirement.', 'Same 4 columns.', 'Not about overflow.'] },
        { type: 'prediction', prompt: 'In a 3-variable K-Map, grouping an 8-cell group of ALL eight 1s simplifies to:', options: ['A·B·C', '1 (constant HIGH)', '0', 'A + B + C'], correctIndex: 1, explanation: 'All 3 variables drop out (1 group of 2³ = 1).', wrongExplanations: ['1 cell = 3 literals.', 'All zeros = 0.', 'OR uses 7 minterms, not 8.'] },
        { type: 'multiple_choice', prompt: 'Is it valid to use the SAME "1" cell inside TWO overlapping K-Map rectangles?', options: ['Never, illegal duplication', 'Yes — Boolean idempotence (X + X = X) allows overlapping to form larger, simpler rectangles', 'Only on edges', 'Only for 1-cell groups'], correctIndex: 1, explanation: 'Reusing a 1 to turn a 1-cell into a 2-cell or 4-cell removes a variable at zero algebraic penalty.', wrongExplanations: ['Overlap is encouraged whenever it grows a group!', 'Allowed everywhere.', 'Pointless for 1-cells.'] },
        { type: 'scenario', prompt: 'Simplify the algebraic expression F = X·Y + X·Ȳ + X̄·Y:', options: ['X', 'Y', 'X + Y', '1'], correctIndex: 2, explanation: 'First two give X(Y+Ȳ) = X; combined with X̄·Y → X + X̄·Y = X + Y (absorption!).', wrongExplanations: ['Misses X̄·Y.', 'Misses X·Ȳ.', '0,0 still outputs 0.'] }
      ]
    },
    {
      id: 'el-03', simId: 'el-03-half-adder', code: 'EL-03',
      title: 'Half Adder',
      topicName: 'Binary Single-Bit Addition (XOR Sum + AND Carry)',
      shortDescription: 'Add binary bits A + B using live XOR (Sum) and AND (Carry) gate wires watching live base-2 and decimal carry readouts.',
      academicLevel: 'School', difficulty: 'Beginner', durationMinutes: 15, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'Half Adder Gate Schematic Lab', is3D: false, motif: 'circuit',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['half adder', 'binary addition', 'sum', 'carry', 'xor', 'and', 'alu'],
      edu: {
        intro: 'Every CPU Arithmetic Logic Unit begins with the Half Adder: combining just two gates (XOR and AND) to add two single binary bits A and B into Sum and Carry.',
        objectives: [
          'Verify binary addition table: 0+0=00, 0+1=01, 1+0=01, 1+1=10 (decimal 2!).',
          'Wire Sum = A ⊕ B (XOR) and Carry = A · B (AND) cleanly.',
          'Explain why a Half Adder alone cannot chain multi-bit ripple addition without a Carry-In pin.'
        ],
        concept: 'Adding 1 + 1 in binary equals 2, written "10"₂: bit 0 in the 1s column (Sum = 0) and bit 1 carried to the 2s column (Carry = 1). Remarkably, the 4-row Sum column matches XOR exactly and the Carry column matches AND!',
        definitions: [
          { term: 'Sum (S = A ⊕ B)', def: 'Least-significant 1s-place bit of A + B.' },
          { term: 'Carry (C = A · B)', def: 'Overflow bit carried left into the 2s column when A = B = 1.' },
          { term: 'Half Adder Limit', def: 'Lacks a Carry-In input, limiting it to the very first LSB bit position.' }
        ],
        formula: 'Sum = A ⊕ B   |   Carry = A · B   |   Value = 2·Carry + Sum',
        variables: [
          { symbol: 'A, B', name: 'Input Bits', unit: '0 / 1', meaning: 'Toggle A and B bits live' }
        ],
        units: 'Binary bits (0/1), Gate propagation (2 gates)',
        workedExample: {
          problem: 'Trace Half Adder outputs when A = 1 and B = 1.',
          steps: [
            'Sum = 1 ⊕ 1 = 0.',
            'Carry = 1 · 1 = 1.',
            'Combined binary output = (Carry)(Sum) = 10₂ = 2₁₀.'
          ],
          answer: 'Sum = 0, Carry = 1 (binary 10₂ = 2)'
        },
        realWorld: ['Least-significant bit column of CPU hardware adders', 'Binary incrementers (PC = PC + 1)', 'Teaching digital logic synthesis'],
        mistakes: ['Saying 1 + 1 = 1 (confusing binary addition with logical OR!) — 1 + 1 in binary equals 10₂ (Sum=0, Carry=1)!', 'Trying to add bits 1..31 using only Half Adders without handling incoming carries from the previous column.'],
        levels: {
          beginner: 'Flip A=1 and B=1 to watch the blue Sum wire turn off while the orange Carry wire lights up = binary 10 (two)!',
          intermediate: 'Step all 4 binary rows observing live schematic signal flow and Truth Table highlight.',
          advanced: 'Inspect transistor/NAND-equivalent count (5 NAND gates build a complete Half Adder).'
        },
        guidedExperiment: {
          goal: 'Verify all 4 binary addition states on the Half Adder schematic.',
          steps: [
            'Set A=0, B=0 → observe Sum=0, Carry=0 (0+0=00₂).',
            'Test A=1, B=0 and A=0, B=1 → verify Sum=1, Carry=0 (01₂ = 1).',
            'Set A=1, B=1 → observe XOR cancel to Sum=0 while AND lights Carry=1 (10₂ = 2).'
          ],
          observe: 'Two simple 2-input gates implement complete single-bit binary arithmetic.'
        },
        challenge: {
          title: 'Produce Binary Carry Overflow (10₂)',
          description: 'Drive the Half Adder inputs to generate Sum = 0 AND Carry = 1 (binary 10₂ = decimal 2).',
          checkHint: 'Set both A = 1 and B = 1.',
          targetSummary: 'Drive A=1, B=1 producing Carry=1, Sum=0 (10₂)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Which two basic logic gates form a standard Half Adder?', options: ['OR and NOT', 'XOR (Sum) and AND (Carry)', 'NAND and NOR', 'XNOR and OR'], correctIndex: 1, explanation: 'Sum matches A⊕B and Carry matches A·B.', wrongExplanations: ['OR outputs 1+1=1.', 'Wrong mapping.', 'XNOR detects equality, not sum.'] },
        { type: 'prediction', prompt: 'With inputs A = 1 and B = 1, the Half Adder outputs:', options: ['Sum = 1, Carry = 1', 'Sum = 0, Carry = 1', 'Sum = 1, Carry = 0', 'Sum = 0, Carry = 0'], correctIndex: 1, explanation: '1 + 1 = 2₁₀ = 10₂ → Carry=1, Sum=0.', wrongExplanations: ['11₂ would be 3!', '01₂ is 1.', '00₂ is 0.'] },
        { type: 'conceptual', prompt: 'Why is a Half Adder insufficient for adding bit column #5 of two 32-bit integers?', options: ['XOR breaks above bit 1', 'It has NO Carry-In (C_in) input to accept carry generated by column #4', 'AND gates slow down', 'It subtracts instead'], correctIndex: 1, explanation: 'Multi-bit columns add THREE bits (A_i + B_i + C_in), requiring a Full Adder.', wrongExplanations: ['XOR works identically at any bit.', 'Missing 3rd input C_in.', 'Adds cleanly.'] },
        { type: 'multiple_choice', prompt: 'How many total rows are in a Half Adder truth table?', options: ['2', '4', '8', '16'], correctIndex: 1, explanation: '2 inputs (A, B) produce 2² = 4 input combinations.', wrongExplanations: ['1 input has 2 rows.', '3 inputs (Full Adder) have 8 rows.', '4 inputs have 16.'] },
        { type: 'scenario', prompt: 'If you need to add 1 to an 8-bit Counter register (`x + 1`), why can you use a chain of 8 Half Adders instead of 8 Full Adders?', options: ['Counters ignore carries', 'Adding constant +1 sets B = 0 on all upper bits, leaving only 2 signals per column (A_i and Carry_i)!', 'Half adders store memory', 'Carry is always zero'], correctIndex: 1, explanation: 'An incrementer has no external second operand B_i on bits 1..7, so each bit only adds A_i + C_{i−1} using a Half Adder!', wrongExplanations: ['Carries ripple normally up to overflow.', 'Combinational logic stores nothing.', 'Carries ripple up across trailing 1s.'] }
      ]
    },
    {
      id: 'el-04', simId: 'el-04-full-adder', code: 'EL-04',
      title: 'Full Adder',
      topicName: '3-Input Addition & 4-Bit Ripple-Carry ALU',
      shortDescription: 'Add A + B + Cin across two cascaded Half Adders + OR gate and test a live 4-bit Ripple Carry Adder summing decimal numbers 0–15.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Full Adder & 4-Bit Ripple ALU Lab', is3D: false, motif: 'circuit',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#ffe066',
      keywords: ['full adder', 'ripple carry', 'carry in', 'carry out', '4-bit adder', 'alu'],
      edu: {
        intro: 'A Full Adder adds three bits (A + B + Cin) by chaining two Half Adders and an OR gate — and chaining N Full Adders builds a multi-bit CPU Ripple-Carry Adder.',
        objectives: [
          'Trace Sum = A ⊕ B ⊕ Cin and Cout = (A·B) + Cin·(A ⊕ B) through internal Half Adder 1 & 2.',
          'Verify all 8 truth-table rows summing 0, 1, 2, or 3 active input bits into 2·Cout + Sum.',
          'Cascade four Full Adders in 4-bit mode watching Carry bits ripple from Bit 0 to Bit 3.'
        ],
        concept: 'Whenever at least two of {A, B, Cin} equal 1, Carry-Out turns 1 (Majority function!). Sum equals 1 whenever an ODD number (1 or 3) of inputs are 1. In 4-bit mode, Worst-case carry ripples all the way from LSB to MSB.',
        definitions: [
          { term: 'Carry-In (Cin)', def: 'Incoming carry bit passed from the previous lower bit column.' },
          { term: 'Ripple-Carry Delay', def: 'Propagation latency O(N) waiting for carry to ripple across N chained Full Adders.' },
          { term: '4-Bit Overflow (Cout)', def: 'Carry out of Bit 3 indicating unsigned sum ≥ 16.' }
        ],
        formula: 'Sum = A ⊕ B ⊕ Cin   |   Cout = (A·B) + (Cin · (A ⊕ B))   |   (Cout Sum)₂ = A + B + Cin',
        variables: [
          { symbol: 'Mode', name: '1-Bit / 4-Bit', unit: 'Single FA / 4-Bit Ripple', meaning: 'Inspect internal gates or 4-bit decimal addition' },
          { symbol: 'Inputs', name: 'A, B, Cin', unit: '0/1 or 0..15', meaning: 'Toggle bits or operands' }
        ],
        units: 'Binary 0..31, Gate delay stages',
        workedExample: {
          problem: 'Trace Full Adder with A=1, B=1, Cin=1 AND 4-bit add 7 (0111₂) + 5 (0101₂).',
          steps: [
            '1-Bit: A⊕B = 0 → Sum = 0⊕1 = 1; Cout = (1·1) + 1·(0) = 1 → 11₂ = 3.',
            '4-Bit 0111 + 0101: Bit0 (1+1=10), Bit1 (1+0+1=10), Bit2 (1+1+1=11), Bit3 (0+0+1=01) → 1100₂ = 12!'
          ],
          answer: '1-Bit (1,1,1) → 11₂ (3); 4-Bit 7+5 = 12 (1100₂)'
        },
        realWorld: ['CPU 64-bit Arithmetic Logic Units (with Carry-Lookahead acceleration)', 'GPU vector FP/INT multiply-accumulate pipelines', 'FPGA DSP arithmetic slices'],
        mistakes: ['Thinking Cout = A·B·Cin — Cout triggers whenever ANY TWO (or three) inputs are 1 (1+1+0 = 2 → Carry=1)!', 'Assuming Ripple-Carry finishes all 64 bits instantaneously — carry delay scales linearly with bit width unless Carry-Lookahead is used!'],
        levels: {
          beginner: 'Switch between 1-bit internal wiring and a working 4-bit calculator adding any numbers 0–15!',
          intermediate: 'Trace how 2 Half Adders + 1 OR gate implement any 3-bit sum.',
          advanced: 'Test 1111 + 0001 (15 + 1) in 4-bit mode watching carry cascade all 4 stages from Bit 0 to Overflow Cout!'
        },
        guidedExperiment: {
          goal: 'Verify 3-input sum and trigger a full 4-stage carry ripple.',
          steps: [
            'In 1-Bit Full Adder mode, set A=1, B=1, Cin=1 and trace both Sum=1 and Cout=1 through HA1, HA2, and OR.',
            'Switch to 4-Bit Ripple Adder mode and set A = 15 (1111₂) and B = 1 (0001₂).',
            'Watch Carry ripple cleanly across Bit 0 → Bit 1 → Bit 2 → Bit 3 → Cout = 1 (16).'
          ],
          observe: 'A + B = 15 + 1 triggers the exact worst-case ripple propagation chain across every Full Adder stage.'
        },
        challenge: {
          title: 'Trigger Full 4-Stage Carry Ripple Overflow',
          description: 'In 4-Bit Ripple Adder mode, configure operands (with A > 0 and B > 0) producing Sum = 0000₂ and Cout = 1 (16).',
          checkHint: 'Any pair summing to 16 (e.g. A = 15, B = 1 or A = 10, B = 6) overflows cleanly!',
          targetSummary: 'Generate 4-bit sum 16 (Sum=0000₂, Cout=1)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'With A = 1, B = 0, Cin = 1, what does a Full Adder output?', options: ['Sum = 1, Cout = 0', 'Sum = 0, Cout = 1', 'Sum = 1, Cout = 1', 'Sum = 0, Cout = 0'], correctIndex: 1, explanation: '1 + 0 + 1 = 2₁₀ = 10₂ → Sum = 0, Cout = 1.', wrongExplanations: ['01₂ equals 1.', '11₂ equals 3.', '00₂ equals 0.'] },
        { type: 'multiple_choice', prompt: 'How many Half Adders and extra gates combine to build ONE standard Full Adder?', options: ['1 Half Adder + 1 NOT', '2 Half Adders + 1 OR gate', '3 Half Adders', '1 Half Adder + 1 XOR'], correctIndex: 1, explanation: 'HA1 computes A⊕B & A·B; HA2 adds Cin producing final Sum and second carry; OR merges both carries.', wrongExplanations: ['Needs two HA stages.', 'Only 2 HAs needed.', 'Missing carry merge OR.'] },
        { type: 'conceptual', prompt: 'Why is the Full Adder Carry-Out Cout identical to the 3-input "Majority" function?', options: ['Always outputs 1', 'Cout = 1 iff at least 2 of the 3 bits (A, B, Cin) are 1 (sum ≥ 2)', 'Outputs only when all 3 are 1', 'Outputs A'], correctIndex: 1, explanation: 'Adding 3 binary digits overflows into the 2s place whenever the count of 1s is 2 or 3.', wrongExplanations: ['0+0+0 gives 0.', '1+1+0 = 2 also sets Cout=1!', 'Symmetric in all 3 inputs.'] },
        { type: 'prediction', prompt: 'Adding 15 (1111₂) + 1 (0001₂) in a 4-bit Ripple-Carry Adder represents the worst-case propagation delay because:', options: ['15 overflows memory', 'The carry generated at Bit 0 must ripple sequentially through Bits 1, 2, and 3 to reach Cout', 'XOR takes 4 cycles', 'Carry goes backward'], correctIndex: 1, explanation: 'Each stage’s final Cout depends on the previous stage’s carry signal settling first.', wrongExplanations: ['Valid 4-bit + Cout result.', 'Sequential ripple across N bits takes O(N) gate delays.', 'Carries travel LSB → MSB.'] },
        { type: 'scenario', prompt: 'How do modern 64-bit CPUs overcome slow O(64) ripple-carry wait times?', options: ['Use 1-bit CPUs', 'Carry-Lookahead / Parallel Prefix Adders precompute Generate (A·B) & Propagate (A⊕B) in O(log N) gate levels', 'Skip carry bits', 'Run at 1 Hz'], correctIndex: 1, explanation: 'Kogge-Stone / Brent-Kung trees compute all 64 carries in ~6 gate levels!', wrongExplanations: ['Modern CPUs are 64-bit.', 'Dropping carries ruins math.', 'Clock runs at GHz thanks to lookahead.'] }
      ]
    },
    {
      id: 'el-05', simId: 'el-05-mux', code: 'EL-05',
      title: 'Multiplexer and Demultiplexer',
      topicName: '4:1 Data Routing, Select Lines & 1:4 Demux',
      shortDescription: 'Route selectable data streams across a 4:1 MUX and 1:4 DEMUX watching animated select-line decoding and binary address control.',
      academicLevel: 'Engineering', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: '4:1 MUX & 1:4 DEMUX Router Lab', is3D: false, motif: 'circuit',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['multiplexer', 'mux', 'demultiplexer', 'demux', 'select lines', 'routing', 'fpga lut'],
      edu: {
        intro: 'A Multiplexer (MUX) acts as a digital rotary selector switch funneling one of 2^k input channels onto a single shared wire using k Select bits — while a Demultiplexer reverses the route.',
        objectives: [
          'Relate select-line width s to input capacity 2^s (2 select bits → 4 inputs; 3 → 8 inputs).',
          'Write canonical 4:1 MUX equation Y = S̄₁S̄₀D₀ + S̄₁S₀D₁ + S₁S̄₀D₂ + S₁S₀D₃.',
          'Observe 1:4 DEMUX routing one serial stream to selectable destination outputs.'
        ],
        concept: 'Rather than laying N separate long cables across a chip or network trunk, a MUX time-multiplexes sources onto 1 shared wire and a synchronized DEMUX unpacks them cleanly at the far end. Better yet: wiring truth-table values onto D₀..D₃ lets any 4:1 MUX implement ANY 2-variable Boolean gate!',
        definitions: [
          { term: 'Multiplexer (2^s : 1)', def: 'Data selector routing exactly 1 of 2^s inputs to single output Y.' },
          { term: 'Select Pins (S₁, S₀)', def: 'Binary address lines picking which channel connects through.' },
          { term: 'Demultiplexer (1 : 2^s)', def: 'Distributor sending 1 input bit to exactly 1 chosen output pin (all others 0).' }
        ],
        formula: '4:1 MUX: Y = S̄₁S̄₀D₀ + S̄₁S₀D₁ + S₁S̄₀D₂ + S₁S₀D₃   |   Select bits = ⌈log₂ N⌉',
        variables: [
          { symbol: 'Mode', name: 'MUX / DEMUX', unit: 'toggle', meaning: 'Switch between 4:1 MUX and 1:4 DEMUX' },
          { symbol: 'S₁, S₀', name: 'Select Address', unit: '00..11', meaning: 'Choose active channel 0..3' },
          { symbol: 'D₀..D₃', name: 'Data Pins', unit: '0 / 1', meaning: 'Toggle live data bits' }
        ],
        units: 'Channels (2^s), Address bits',
        workedExample: {
          problem: 'How many Select pins are needed for a 16:1 Multiplexer, and how can a 4:1 MUX act as an XOR gate?',
          steps: [
            '16 = 2⁴ → 4 Select lines (S₃ S₂ S₁ S₀).',
            'Wire A→S₁, B→S₀, and set data inputs to XOR truth table: D₀=0, D₁=1, D₂=1, D₃=0 → Y = A ⊕ B!'
          ],
          answer: '4 Select bits; D=[0,1,1,0] turns 4:1 MUX into XOR!'
        },
        realWorld: ['FPGA Lookup Tables (LUTs) implemented literally out of configurable MUX trees!', 'CPU register-file read ports selecting 1 of 32 registers', 'Fiber-optic time-division telecom multiplexing'],
        mistakes: ['Swapping S₁ (MSB) and S₀ (LSB) so select (S₁=1, S₀=0) picks D₁ instead of D₂ — S₁S₀ = 10₂ = 2 → D₂!', 'Forgetting non-selected DEMUX output lines drop cleanly to 0 (not floating/unchanged).'],
        levels: {
          beginner: 'Dial the Select switches 00, 01, 10, 11 like a train track switch routing glowing signals onto the single exit track.',
          intermediate: 'Program D₀..D₃ on the 4:1 MUX to mimic an AND or XOR truth table controlled by (S₁, S₀)!',
          advanced: 'Switch to 1:4 DEMUX mode observing address decoding across output channels Y₀..Y₃.'
        },
        guidedExperiment: {
          goal: 'Use a 4:1 MUX as a programmable FPGA Lookup Table (LUT) implementing XOR.',
          steps: [
            'In 4:1 MUX mode, program data inputs D₀ = 0, D₁ = 1, D₂ = 1, D₃ = 0.',
            'Step Select switches (S₁, S₀) across 00, 01, 10, 11.',
            'Confirm output Y matches S₁ ⊕ S₀ identically on every row — you just built an FPGA LUT!'
          ],
          observe: 'Changing D₀..D₃ turns the same fixed MUX hardware into ANY 2-input logic function instantly.'
        },
        challenge: {
          title: 'Program MUX as an XNOR Lookup Table',
          description: 'Set data inputs D₀..D₃ on the 4:1 MUX so Y implements XNOR(S₁, S₀) (=1 when S₁==S₀), then test S₁=1, S₀=1.',
          checkHint: 'Program D₀ = 1, D₁ = 0, D₂ = 0, D₃ = 1 and select S₁=1, S₀=1.',
          targetSummary: 'Configure 4:1 MUX LUT as XNOR ([1,0,0,1]) with S=11'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'How many Select lines are required for a 32:1 Multiplexer?', options: ['4', '5', '6', '16'], correctIndex: 1, explanation: '2⁵ = 32 → 5 binary select pins.', wrongExplanations: ['2⁴ = 16.', '2⁶ = 64.', '16 far exceeds log₂(32).'] },
        { type: 'prediction', prompt: 'On a 4:1 MUX with D₀=1, D₁=0, D₂=1, D₃=0 and Select (S₁=1, S₀=0), output Y equals:', options: ['D₀ (1)', 'D₁ (0)', 'D₂ (1)', 'D₃ (0)'], correctIndex: 2, explanation: 'Binary address (S₁ S₀) = 10₂ = 2 selects input D₂ = 1.', wrongExplanations: ['00₂ picks D₀.', '01₂ picks D₁ (watch MSB S₁!).', '11₂ picks D₃.'] },
        { type: 'conceptual', prompt: 'Why can a single 8:1 Multiplexer implement ANY arbitrary 3-variable Boolean function F(A, B, C) without any extra gates?', options: ['MUX stores RAM', 'Connect A, B, C to Select pins S₂, S₁, S₀ and tie D₀..D₇ permanently to the 8 truth-table output bits (0 or 1)!', 'MUX multiplies signals', 'Select pins invert automatically'], correctIndex: 1, explanation: 'That exact principle is how modern FPGAs implement custom hardware inside 4/6-input LUTs!', wrongExplanations: ['Combinational LUT ties D pins to 0/1.', 'Logic selection, not multiplication.', 'Outputs map directly from D₀..D₇.'] },
        { type: 'multiple_choice', prompt: 'In a 1:4 Demultiplexer with Data_in = 1 and Select (S₁=0, S₀=1), what are outputs (Y₃, Y₂, Y₁, Y₀)?', options: ['(0, 0, 1, 0)', '(0, 1, 0, 0)', '(1, 1, 0, 1)', '(0, 0, 0, 1)'], correctIndex: 0, explanation: 'Select 01₂ = 1 routes Data_in=1 exclusively to Y₁ while Y₀, Y₂, Y₃ remain 0.', wrongExplanations: ['(0,1,0,0) has Y₂=1 (10₂).', 'Non-selected outputs stay 0.', 'Y₀ is 00₂.'] },
        { type: 'scenario', prompt: 'You want to transmit 8 different sensor bits over ONE copper wire between two rooms. Which pair of chips sits at Transmitter and Receiver?', options: ['Two Adders', '8:1 Multiplexer at Transmitter → 1:8 Demultiplexer at Receiver (driven by synchronized 3-bit counter)', 'Two OR gates', 'Two Inverters'], correctIndex: 1, explanation: 'Synchronized MUX/DEMUX time-division multiplexes all 8 channels cleanly over one link.', wrongExplanations: ['Adders sum values rather than routing channels.', 'OR merges signals destructively.', 'Inverters cannot separate channels.'] }
      ]
    },
    {
      id: 'el-06', simId: 'el-06-flipflops', code: 'EL-06',
      title: 'Flip-Flops',
      topicName: 'SR, D, JK & T Bistable Memory & Clock Edges',
      shortDescription: 'Clock SR, D, JK, and T Flip-Flops interactively watching master-slave rising-edge capture, Q/Q̄ waveforms, and SR forbidden race.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 22, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Clocked Flip-Flop & Timing Lab', is3D: false, motif: 'wave',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#f5e72d',
      keywords: ['flip flop', 'd flip flop', 'jk flip flop', 'sr latch', 'clock edge', 'sequential logic', 'timing diagram'],
      edu: {
        intro: 'Unlike combinational gates whose output vanishes the instant inputs change, Flip-Flops add cross-coupled feedback to store 1 bit of state (0 or 1) synchronized cleanly to rising clock edges.',
        objectives: [
          'Distinguish level-sensitive Latches from rising-edge-triggered Flip-Flops.',
          'Trace characteristic tables of SR (avoiding S=R=1 invalid!), D (Data capture), JK (J=K=1 toggle!), and T Flip-Flops.',
          'Read live digital timing waveforms showing Q transitioning strictly on ↑ Clock edges.'
        ],
        concept: 'Cross-coupled NOR/NAND feedback remembers its previous bit whenever inputs sit in Hold. Gating updates strictly onto the rising clock transition prevents messy combinational glitches from corrupting downstream state.',
        definitions: [
          { term: 'Edge Trigger (↑ CLK)', def: 'Flip-flop samples inputs only during the tiny rising 0→1 clock edge.' },
          { term: 'D Flip-Flop', def: 'Delay/Data latch: Q_next = D on every rising clock edge — backbone of CPU registers.' },
          { term: 'JK Toggle (J=K=1)', def: 'Eliminates SR’s forbidden 1,1 state by cleanly flipping Q_next = Q̄.' }
        ],
        formula: 'D: Q⁺ = D   |   T: Q⁺ = T ⊕ Q   |   JK: Q⁺ = J Q̄ + K̄ Q   |   SR: Q⁺ = S + R̄ Q (SR=0)',
        variables: [
          { symbol: 'Type', name: 'Flip-Flop', unit: 'SR / D / JK / T', meaning: 'Switch bistable architecture' },
          { symbol: 'Inputs', name: 'S,R / D / J,K / T', unit: '0 / 1 switches', meaning: 'Set control pins, then pulse Clock ↑' }
        ],
        units: 'State (Q, Q̄), Clock Cycles, Timing Waveform',
        workedExample: {
          problem: 'A JK Flip-Flop starts at Q = 0. Over 3 rising clock edges, inputs are (J=1,K=0), then (J=1,K=1), then (J=0,K=0). Trace Q.',
          steps: [
            'Clock 1 (1, 0 Set): Q becomes 1.',
            'Clock 2 (1, 1 Toggle): Q flips from 1 → 0.',
            'Clock 3 (0, 0 Hold): Q holds cleanly at 0.'
          ],
          answer: 'Q sequence: 0 → 1 → 0 → 0'
        },
        realWorld: ['Every CPU general-purpose register, SRAM flip-flop, and pipeline stage', 'Switch debouncing using SR latches', 'Clock frequency division (T=1 divides clock by 2!)'],
        mistakes: ['Forgetting that changing D in the middle of a clock cycle leaves Q completely UNCHANGED until the NEXT ↑ Clock pulse!', 'Driving S=1 and R=1 simultaneously on a basic SR latch (forces Q=Q̄ and creates unpredictable race on release!).'],
        levels: {
          beginner: 'Flip input switches, then press the Clock ↑ button to snap the new bit into memory!',
          intermediate: 'Read live multi-cycle timing diagrams comparing CLK, Input, and Q transitions.',
          advanced: 'Test SR S=R=1 forbidden state warning vs JK J=K=1 clean toggle division.'
        },
        guidedExperiment: {
          goal: 'Compare D capture, JK toggle, and SR invalid-state guard.',
          steps: [
            'Select D Flip-Flop: flip D=1, note Q stays 0 until clicking Pulse Clock ↑!',
            'Switch to JK Flip-Flop, set J=1, K=1, and click Clock ↑ 4 times watching Q toggle 0→1→0→1 (÷2 divider!).',
            'Switch to SR and test S=1, R=1 to observe the forbidden metastability/race alert.'
          ],
          observe: 'Synchronous edge triggering ignores intermediate glitches between clock edges.'
        },
        challenge: {
          title: 'Divide Clock Frequency by 2 via JK Toggle',
          description: 'Configure JK (or T) Flip-Flop in continuous Toggle mode and run 6+ clock edges producing alternating 0→1→0→1 square wave at half clock frequency.',
          checkHint: 'Choose JK with J=1, K=1 (or T with T=1) and run Auto-Clock or pulse 6+ ticks.',
          targetSummary: 'Toggle Q across 6+ clocks in J=K=1 / T=1 mode'
        }
      },
      quiz: [
        { type: 'prediction', prompt: 'In a rising-edge-triggered D Flip-Flop currently storing Q = 0, you set D = 1 while Clock sits steady at 1. What happens immediately to Q?', options: ['Q flips immediately to 1', 'Q stays 0 until the NEXT 0→1 rising clock transition', 'Q becomes undefined', 'Oscillates'], correctIndex: 1, explanation: 'Edge-triggered flip-flops sample D strictly during the 0→1 clock edge, ignoring mid-cycle input changes.', wrongExplanations: ['Immediate tracking happens in transparent Latches, not Flip-Flops.', 'Deterministic.', 'Clean bistable state.'] },
        { type: 'multiple_choice', prompt: 'On a JK Flip-Flop, setting J = 1 and K = 1 at the rising clock edge performs:', options: ['Hold (unchanged)', 'Reset to 0', 'Toggle (Q_next = Q̄)', 'Forbidden race error'], correctIndex: 2, explanation: 'JK improves upon SR by turning (1, 1) into a useful reliable toggle.', wrongExplanations: ['0,0 holds.', '0,1 resets.', 'SR forbids 1,1; JK toggles cleanly.'] },
        { type: 'conceptual', prompt: 'Why does an SR latch forbid setting S = 1 and R = 1 simultaneously?', options: ['Draws too much current', 'Forces Q and Q̄ equal (violating complement), and returning both to 0 causes a race condition settling unpredictably', 'Destroys transistors', 'Stops the clock'], correctIndex: 1, explanation: 'Both NOR outputs drop to 0 together, racing unpredictably to 0 or 1 when S, R return to 0.', wrongExplanations: ['Logical race ambiguity, not physical burnout.', 'Hardware survives fine.', 'SR latches can even be unclocked.'] },
        { type: 'formula', prompt: 'Feeding a 100 MHz clock into a T Flip-Flop with T tied permanently HIGH (1) outputs Q at frequency:', options: ['200 MHz', '100 MHz', '50 MHz', '25 MHz'], correctIndex: 2, explanation: 'Q toggles once per rising edge, completing one full 0→1→0 cycle every 2 input clocks (100/2 = 50 MHz).', wrongExplanations: ['Toggling divides, never multiplies.', 'Output half as fast.', 'Two chained T=1 FFs give 25 MHz.'] },
        { type: 'scenario', prompt: 'How many D Flip-Flops are needed inside a CPU to build ONE 32-bit general-purpose register?', options: ['1', '5', '32', '64'], correctIndex: 2, explanation: 'Each D Flip-Flop stores exactly 1 single bit, so a 32-bit register requires 32 parallel D Flip-Flops sharing a common clock.', wrongExplanations: ['1 holds 1 bit.', '5 addresses 32 locations (2⁵), doesn’t store 32 bits.', '32 bits = 32 flip-flops.'] }
      ]
    },
    {
      id: 'el-07', simId: 'el-07-counters', code: 'EL-07',
      title: 'Counters and Registers',
      topicName: 'Binary Up/Down Counters & Serial Shift Registers',
      shortDescription: 'Clock a 4-bit Synchronous Binary Counter and SISO/SIPO Shift Register watching Q₃Q₂Q₁Q₀ bits cascade across LEDs and decimal readouts.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: '4-Bit Counter & Shift Register Lab', is3D: false, motif: 'bars',
      cover: '#f26b1d', spine: '#c9520f', endpaper: '#141414',
      keywords: ['counter', 'shift register', 'synchronous', 'ripple counter', 'ring counter', 'binary count'],
      edu: {
        intro: 'Chaining flip-flops creates Registers (storing multi-bit words), Shift Registers (sliding serial streams left/right), and Binary Counters (stepping cleanly 0→15 every clock pulse).',
        objectives: [
          'Trace 4-bit Synchronous Up/Down counting 0000₂ (0) through 1111₂ (15) and modulo-N wrap-around.',
          'Operate a 4-bit Shift Register pushing serial input bits one stage right per ↑ Clock tick.',
          'Contrast Frequency Division across Q₀ (÷2), Q₁ (÷4), Q₂ (÷8), and Q₃ (÷16).'
        ],
        concept: 'In a Shift Register, each D_i connects to Q_{i−1}, shifting an entire serial byte across 4 flip-flops in 4 clocks (SPI / UART hardware!). In a Binary Counter, toggle logic flips bit k only when all lower bits equal 1, counting monotonically.',
        definitions: [
          { term: 'Synchronous Counter', def: 'All flip-flops share one common clock edge so bits update simultaneously without ripple skew.' },
          { term: 'Shift Register', def: 'Chain Q₀→D₁→Q₁→D₂ moving serial bits one position per clock.' },
          { term: 'MOD-N Counter', def: 'Counter wrapping back to 0 after N states (e.g. MOD-10 BCD decimal counter).' }
        ],
        formula: 'Max States = 2^n   |   Q_k Frequency = f_clk / 2^{k+1}   |   Serial-to-Parallel Latency = n clocks',
        variables: [
          { symbol: 'Mode', name: 'Circuit Mode', unit: 'Up Counter / Down / Shift Reg / Ring', meaning: 'Compare counter vs shift behavior' },
          { symbol: 'Serial Bit', name: 'Shift In (D_in)', unit: '0 / 1', meaning: 'Bit pushed into Shift Register on next ↑ clock' }
        ],
        units: '4-bit nibble (0–15), Clock frequency division',
        workedExample: {
          problem: 'A 4-bit Shift Register starts at [0, 0, 0, 0]. Feed serial input sequence 1, 0, 1, 1 (oldest first) across 4 clocks. Show register state.',
          steps: [
            'Clk 1 (in=1): [1, 0, 0, 0].',
            'Clk 2 (in=0): [0, 1, 0, 0].',
            'Clk 3 (in=1): [1, 0, 1, 0].',
            'Clk 4 (in=1): [1, 1, 0, 1].'
          ],
          answer: 'Final parallel nibble [1, 1, 0, 1] after 4 clocks'
        },
        realWorld: ['SPI / I²C / USB serial-to-parallel bus deserializers', 'CPU Program Counter (PC) stepping instructions', 'Digital stopwatch MOD-10 / MOD-60 clock dividers'],
        mistakes: ['Assuming a ripple (asynchronous) counter updates all bits simultaneously — ripple counters suffer cumulative propagation lag causing momentary decoding glitches!', 'Forgetting a 4-bit shift register multiplies/divides unsigned integers by 2 per single bit shift!'],
        levels: {
          beginner: 'Watch binary LEDs count smoothly 0..15 or slide serial 1s and 0s across the 4-bit belt!',
          intermediate: 'Compare Up Counter frequency halving on Q₀, Q₁, Q₂, Q₃ timing traces.',
          advanced: 'Load bits serially into Shift Register mode (e.g. 1010₂) verifying 4-clock serial-to-parallel conversion.'
        },
        guidedExperiment: {
          goal: 'Observe frequency division and shift-register arithmetic scaling.',
          steps: [
            'Select Synchronous Up Counter and clock through 0 → 15 observing Q₀ toggle every tick, Q₁ every 2, Q₂ every 4, Q₃ every 8.',
            'Switch to Shift Register mode, set Serial Input = 1, pulse Clock twice, then set Serial Input = 0 and pulse twice.',
            'Verify bits march left-to-right cleanly across all 4 stages.'
          ],
          observe: 'A 1-step right/left shift multiplies or divides binary magnitude by powers of 2.'
        },
        challenge: {
          title: 'Shift Pattern 1010₂ into Register',
          description: 'Using Shift Register mode starting from 0000, clock in serial bits to hold exact nibble [1, 0, 1, 0] in Q₀Q₁Q₂Q₃.',
          checkHint: 'Feed 0, then 1, then 0, then 1 into left-shift-right serial input across 4 ticks.',
          targetSummary: 'Shift exact bit pattern 1010 into the 4-bit register'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'How many flip-flops are required at minimum to build a MOD-10 (0 to 9 decimal) counter?', options: ['3', '4', '5', '10'], correctIndex: 1, explanation: '2³ = 8 < 10 ≤ 16 = 2⁴ → requires 4 flip-flops (resetting early at 1010₂).', wrongExplanations: ['3 bits only reach 7 (8 states).', '5 handles up to 32.', '10 would be a one-hot ring counter, not minimal binary.'] },
        { type: 'prediction', prompt: 'A 4-bit binary Up Counter sits at 1111₂ (15). On the very next rising clock edge, it transitions to:', options: ['10000₂ (inside 4 bits)', '0000₂ (rolls over with Overflow Carry = 1)', '1110₂', 'Stops permanently'], correctIndex: 1, explanation: '4-bit register wraps modulo 16 cleanly back to 0000₂.', wrongExplanations: ['4 bits cannot hold a 5th bit internally.', '1110₂ is counting down.', 'Continues cycling periodically.'] },
        { type: 'conceptual', prompt: 'Why do high-speed CPUs prefer Synchronous Counters over Asynchronous Ripple Counters?', options: ['Use fewer wires', 'Every flip-flop shares the exact same clock edge so bits change together without cumulative ripple skew glitches', 'Count backwards only', 'Need no flip-flops'], correctIndex: 1, explanation: 'Ripple delay accumulates n · t_pd across n stages and breaks timing margins.', wrongExplanations: ['Synchronous needs extra AND gating.', 'Supports up/down cleanly.', 'Both use flip-flops.'] },
        { type: 'multiple_choice', prompt: 'If you connect Q₃ output of a Ring Counter back into D₀ (with initial state 1000) and pulse Clock, the 1 circulates through how many unique states before repeating?', options: ['2 states', '4 states (1000 → 0100 → 0010 → 0001)', '8 states', '16 states'], correctIndex: 1, explanation: 'An N-bit one-hot Ring Counter cycles through N states (whereas a Johnson twisted ring gives 2N states).', wrongExplanations: ['4 stages rotate through 4 states.', '8 is Johnson counter (2×4).', '16 is full binary counter.'] },
        { type: 'scenario', prompt: 'How do microcontroller SPI interfaces convert 8 wires of internal parallel CPU data into 1 single output wire (`MOSI`)?', options: ['Analog ADC', 'Parallel-In Serial-Out (PISO) Shift Register clocking out 1 bit per SCK pulse', 'Half Adder', 'Comparator'], correctIndex: 1, explanation: 'Parallel load grabs all 8 bits at once, then shifts them sequentially onto one pin.', wrongExplanations: ['Digital serialization, not analog.', 'Exact function of PISO shift registers.', 'Not arithmetic.'] }
      ]
    },
    {
      id: 'el-08', simId: 'el-08-diode', code: 'EL-08',
      title: 'Semiconductor Diodes',
      topicName: 'PN Junctions, Forward Knee (~0.7V) & Shockley I-V Curve',
      shortDescription: 'Sweep source voltage across a Silicon/Germanium/LED/Zener diode circuit with series resistor plotting the exponential Shockley I-V curve and depletion zone.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'PN Junction & Shockley I-V Lab', is3D: false, motif: 'calculus',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['diode', 'pn junction', 'depletion region', 'forward bias', 'reverse bias', 'shockley', 'zener'],
      edu: {
        intro: 'A PN junction diode acts as a one-way electrical valve: shrinking its insulating depletion barrier under forward bias (~0.7 V in Silicon) while blocking reverse current until Zener breakdown.',
        objectives: [
          'Observe depletion-layer narrowing under Forward Bias vs widening under Reverse Bias.',
          'Trace the exponential Shockley I-V knee at ~0.7 V (Si), ~0.3 V (Ge), and ~2.0 V (Red LED).',
          'Calculate circuit load current I = (V_s − V_f)/R using series current-limiting resistance.'
        ],
        concept: 'At V_D < 0.5 V in Silicon, almost zero current flows despite positive bias. Past the ~0.7 V barrier knee, tiny millivolt increases surge current exponentially — which is why real circuits ALWAYS include a series resistor to cap I safely!',
        definitions: [
          { term: 'Depletion Region', def: 'Charge-free insulating barrier at the P-N boundary swept clear of mobile carriers.' },
          { term: 'Forward Knee (V_f)', def: 'Turn-on potential (~0.7 V Si, ~0.3 V Ge, ~1.8–3.2 V LEDs).' },
          { term: 'Zener Breakdown', def: 'Controlled reverse voltage (V_Z) used as precision voltage references.' }
        ],
        formula: 'I_D = I_s ( e^{V_D / (n V_T)} − 1 )   |   I_circuit = (V_s − V_f) / R  (for V_s > V_f)',
        variables: [
          { symbol: 'Diode', name: 'Device Type', unit: 'Silicon / Ge / LED / Zener 5.1V', meaning: 'Switch junction chemistry' },
          { symbol: 'V_s', name: 'Source Voltage', unit: '-8 V to +8 V', meaning: 'Sweep reverse to forward bias' },
          { symbol: 'R', name: 'Series Resistor', unit: '100–1000 Ω', meaning: 'Current-limiting resistor' }
        ],
        units: 'Volts (V), Milliamps (mA), Watts (mW)',
        workedExample: {
          problem: 'A 5.0 V supply drives a Red LED (V_f = 2.0 V) through a 150 Ω resistor. Find LED current.',
          steps: [
            'Voltage dropped across resistor: V_R = 5.0 − 2.0 = 3.0 V.',
            'I = V_R / R = 3.0 / 150 = 0.020 A = 20.0 mA (ideal bright LED current!).'
          ],
          answer: 'I = 20.0 mA'
        },
        realWorld: ['LED solid-state lighting and reverse-polarity battery protection', 'Zener voltage regulators & ESD surge clamp diodes', 'Photodiodes and solar cells (reverse/illuminated PN junctions)'],
        mistakes: ['Connecting an LED or diode directly across a 5 V battery without a series resistor — exponential current blows past amps and fries the junction instantly!', 'Assuming zero current flows below 0.7 V — tiny microamps already leak exponentially above 0.4 V.'],
        levels: {
          beginner: 'Watch the insulating middle wall shrink thin when pushing forward (+V) and stretch thick blocking reverse (−V).',
          intermediate: 'Sweep V_s from −8 V to +8 V tracing live load-line intersection on the Shockley curve.',
          advanced: 'Switch to Zener 5.1 V diode and sweep negative past −5.1 V to observe sharp regulated reverse breakdown.'
        },
        guidedExperiment: {
          goal: 'Measure Si vs Ge vs LED knees and Zener reverse clamping.',
          steps: [
            'Select Silicon (0.7 V) with R = 220 Ω and sweep V_s from −3 V → 0 → +5 V watching depletion width collapse around +0.7 V.',
            'Switch to Red LED (2.0 V) at V_s = +5 V and measure mA current across R = 150 Ω.',
            'Switch to Zener (5.1 V) and drag V_s to −7 V to observe reverse breakdown clamping V_diode near −5.1 V.'
          ],
          observe: 'Past turn-on, diode voltage clamps nearly constant (~0.7 V or ~2.0 V) while excess supply voltage drops safely across R.'
        },
        challenge: {
          title: 'Drive Red LED at Safe 20 mA',
          description: 'With Red LED selected at V_s = 5.0 V, pick series resistance R achieving safe target LED current 18–22 mA.',
          checkHint: 'I = (5.0 − 2.0)/R → R ≈ 150 Ω gives 20 mA.',
          targetSummary: 'Drive Red LED at 18–22 mA from V_s = 5.0 V'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A Silicon diode (V_f ≈ 0.7 V) is in series with a 430 Ω resistor across a 5.0 V battery in forward bias. Current is approximately:', options: ['11.6 mA', '10.0 mA', '1.6 mA', '0 mA'], correctIndex: 1, explanation: '(5.0 − 0.7) / 430 = 4.3 / 430 = 0.010 A = 10.0 mA.', wrongExplanations: ['11.6 mA forgot to subtract V_f = 0.7 V.', '1.6 mA is 0.7/430.', 'Forward bias > 0.7 V conducts strongly.'] },
        { type: 'conceptual', prompt: 'What physically happens inside a PN junction’s depletion region when you apply REVERSE bias (P connected to −, N to +)?', options: ['Depletion width shrinks to zero', 'Majority carriers pull away from the junction, WIDENING the insulating depletion barrier', 'Electrons flood across freely', 'Turns metallic'], correctIndex: 1, explanation: 'Pulling holes left and electrons right exposes wider fixed ionized donor/acceptor charges, blocking current.', wrongExplanations: ['Shrinking happens in forward bias.', 'Current drops to tiny nanoamp leakage.', 'Remains semiconductor insulator until breakdown.'] },
        { type: 'prediction', prompt: 'Why must a standard Red LED (V_f = 2.0 V) NEVER be wired directly across a stiff 5.0 V supply without a current-limiting resistor?', options: ['LED turns blue', 'Exponential I-V curve causes massive runaway current above 2.0 V, destroying the LED instantly', 'Polarity flips', 'Resistance drops to negative'], correctIndex: 1, explanation: 'Even 0.5 V over V_f pushes orders of magnitude more amps on an exponential diode curve.', wrongExplanations: ['Color depends on bandgap.', 'Destroys junction thermally.', 'Positive differential resistance stays small.'] },
        { type: 'multiple_choice', prompt: 'Which specialized diode is designed specifically to operate reliably in REVERSE breakdown to hold a steady reference voltage?', options: ['Schottky diode', 'Zener diode', 'Varactor', 'LED'], correctIndex: 1, explanation: 'Zener diodes clamp reverse voltage crisply at V_Z (e.g. 5.1 V) for shunt regulation.', wrongExplanations: ['Schottky excels at low forward drop (~0.25 V) and fast switching.', 'Varactor tunes capacitance.', 'LED emits light in forward bias.'] },
        { type: 'scenario', prompt: 'If you place a Silicon diode (V_f = 0.7 V) in series with your microcontroller’s 5.0 V DC barrel jack to guard against backward battery insertion, what voltage reaches the MCU when plugged in right?', options: ['5.7 V', '5.0 V', '4.3 V', '0 V'], correctIndex: 2, explanation: 'Forward diode subtracts one ~0.7 V drop while blocking backward voltage completely.', wrongExplanations: ['Passive diodes drop, never boost, DC voltage.', 'Drops ~0.7 V (use Schottky for ~0.25 V or P-MOSFET for ~0 V).', 'Conducts cleanly in right polarity.'] }
      ]
    },
    {
      id: 'el-09', simId: 'el-09-rectifier', code: 'EL-09',
      title: 'Half-Wave and Full-Wave Rectifiers',
      topicName: 'AC-to-DC Rectification, Bridge Diodes & Ripple Filtering',
      shortDescription: 'Feed AC sine waves into Half-Wave or Full-Wave Bridge rectifiers with a tunable smoothing capacitor C watching ripple voltage ΔV shrink.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.8,
      simulationType: 'Rectifier & Filter Scope Lab', is3D: false, motif: 'wave',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f4f1ea',
      keywords: ['rectifier', 'bridge rectifier', 'half wave', 'full wave', 'ripple voltage', 'capacitor filter', 'ac to dc'],
      edu: {
        intro: 'Every wall-powered DC charger starts by converting bidirectional AC sine mains into unidirectional pulsating DC via diode rectifiers, then smoothing pulses flat with filter capacitors.',
        objectives: [
          'Compare Half-Wave (clips negative half: 50 Hz ripple) vs Full-Wave Bridge (flips negative half upward: 100 Hz ripple).',
          'Account for real diode forward drops (1×0.7 V Half-Wave vs 2×0.7 V = 1.4 V Bridge).',
          'Compute peak-to-peak DC ripple ΔV ≈ I_load / (f_ripple · C) as smoothing capacitance C grows.'
        ],
        concept: 'A single Half-Wave diode throws away 50% of every AC cycle, requiring twice the capacitance to bridge the long dead gap. A 4-diode Graetz Bridge flips both halves positive, doubling ripple frequency and cutting ripple sag cleanly in half!',
        definitions: [
          { term: 'Half-Wave Rectifier', def: 'Single diode passing only positive half-cycles (V_dc ≈ 0.318 V_p without cap).' },
          { term: 'Full-Wave Bridge', def: '4-diode diamond steering both positive and negative AC peaks upward through the load.' },
          { term: 'Ripple Voltage (ΔV_pp)', def: 'Small sawtooth sag between capacitor recharges: V_peak / (f_rip R_L C).' }
        ],
        formula: 'Bridge V_out,peak = V_in,peak − 1.4 V   |   ΔV_ripple ≈ I_load / (f_rip · C)   (f_rip = 2 f_AC for Full-Wave)',
        variables: [
          { symbol: 'Topology', name: 'Rectifier', unit: 'Half-Wave / Full-Wave Bridge', meaning: 'Compare 1-diode vs 4-diode rectification' },
          { symbol: 'Cap C', name: 'Filter Cap', unit: '0–1000 μF', meaning: '0 = raw pulsating; >100 μF = smooth DC' },
          { symbol: 'Load R', name: 'Load Resistor', unit: '100–2000 Ω', meaning: 'Current draw draining C' }
        ],
        units: 'Volts (V_peak, ΔV_pp), μF, Hz',
        workedExample: {
          problem: 'A 60 Hz 12 V_rms AC transformer feeds a Full-Wave Bridge rectifier (V_p = 12√2 = 17.0 V) drawing 0.12 A across C = 1000 μF. Find peak DC and ripple ΔV.',
          steps: [
            'Two diodes conduct in series each half-cycle: V_dc,peak = 17.0 − 1.4 = 15.6 V.',
            'Full-wave ripple frequency f_rip = 2 × 60 = 120 Hz.',
            'ΔV ≈ I / (f_rip · C) = 0.12 / (120 × 0.001) = 1.00 V_pp ripple!'
          ],
          answer: 'Peak DC = 15.6 V, Ripple = 1.00 V_pp'
        },
        realWorld: ['Phone & laptop brick AC-DC power adapters', 'Automotive alternator 3-phase bridge rectifier charging 12 V battery', 'AM radio envelope diode detectors'],
        mistakes: ['Forgetting a Full-Wave Bridge drops TWO diodes (2 × 0.7 = 1.4 V) at every peak because current passes through one forward pair!', 'Using f_AC instead of 2·f_AC for Full-Wave ripple frequency — flipping the negative hump doubles pulse frequency!'],
        levels: {
          beginner: 'Watch negative sine waves vanish (Half-Wave) or bounce positive (Full-Wave) while the filter bucket smooths bumps flat!',
          intermediate: 'Compare ripple sawtooth amplitude between Half-Wave and Full-Wave at equal C = 100 μF.',
          advanced: 'Inspect RC exponential sag between peak diode conduction pulses.'
        },
        guidedExperiment: {
          goal: 'Compare Half vs Full-Wave ripple and flatten DC output under load.',
          steps: [
            'Run Half-Wave with Filter Cap = 0 μF observing pure positive half-humps (dead negative half).',
            'Switch to Full-Wave Bridge (0 μF) and observe double-frequency humps with slight −1.4 V peak drop.',
            'Raise Filter Cap C to 470 μF and compare ripple ΔV between Half-Wave and Full-Wave!'
          ],
          observe: 'Full-wave cuts capacitor discharge wait time in half, cutting ripple voltage ΔV roughly 2×!'
        },
        challenge: {
          title: 'Smooth Clean Low-Ripple DC Supply',
          description: 'Produce Full-Wave rectified DC with average ≥ 10 V and peak-to-peak ripple ΔV_pp ≤ 0.60 V under load R ≤ 500 Ω.',
          checkHint: 'Select Full-Wave Bridge and raise smoothing capacitor C ≥ 470–800 μF.',
          targetSummary: 'Achieve Full-Wave DC ≥ 10 V with ripple ≤ 0.60 V_pp'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A 50 Hz AC mains transformer feeds a Full-Wave Bridge Rectifier. What is the frequency of the rectified ripple waveform?', options: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'], correctIndex: 2, explanation: 'Both positive and negative half-cycles produce positive peaks, doubling pulse rate to 2 × 50 = 100 Hz.', wrongExplanations: ['Never halves.', '50 Hz belongs to Half-Wave.', '200 Hz would be 4×.'] },
        { type: 'prediction', prompt: 'An AC input has peak voltage V_p = 12.0 V. Through a 4-diode Silicon Bridge Rectifier (V_f = 0.7 V each), what is the output peak?', options: ['12.0 V', '11.3 V', '10.6 V', '8.4 V'], correctIndex: 2, explanation: 'Two diodes sit in series along every bridge current path: 12.0 − 2(0.7) = 10.6 V.', wrongExplanations: ['Real diodes drop 0.7 V each.', '11.3 V subtracts only 1 diode (Half-Wave).', 'Never all 4 simultaneously.'] },
        { type: 'conceptual', prompt: 'Adding a large electrolytic capacitor across the rectifier load resistor reduces ripple because the capacitor:', options: ['Blocks DC completely', 'Charges to V_peak on each pulse and supplies load current during valleys between pulses', 'Short-circuits the transformer', 'Turns DC back to AC'], correctIndex: 1, explanation: 'Reservoir storage slows voltage decay (τ = R_L C >> period).', wrongExplanations: ['Passes AC ripple to ground while holding DC voltage!', 'Series diode prevents backflow.', 'Smooths AC toward flat DC.'] },
        { type: 'multiple_choice', prompt: 'What happens to DC ripple ΔV_pp if the attached electronic load suddenly draws TWICE as much current I_load?', options: ['Ripple halves', 'Ripple doubles (ΔV ≈ I / (f·C))', 'Ripple vanishes', 'Output peaks double'], correctIndex: 1, explanation: 'Heavier current drains the filter capacitor twice as fast between peaks.', wrongExplanations: ['Doubling load worsens ripple.', 'Larger C cuts ripple, heavier load increases it.', 'Peak stays fixed by input AC.'] },
        { type: 'scenario', prompt: 'Wait — why can Peak Inverse Voltage (PIV) across a single Half-Wave diode with a smoothing capacitor reach 2·V_peak instead of just 1·V_peak?', options: ['Transformer doubles turns', 'Capacitor holds +V_peak on the cathode while negative AC swing pulls anode to −V_peak → 2·V_peak difference!', 'Capacitor reverses polarity', 'Frequency doubles'], correctIndex: 1, explanation: 'Across the reverse-biased diode, V_cathode − V_anode = (+V_p) − (−V_p) = 2 V_p!', wrongExplanations: ['Pure voltage difference between stored +Vp and AC −Vp.', 'Polarity stays fixed.', 'Frequency stays 50/60 Hz.'] }
      ]
    },
    {
      id: 'el-10', simId: 'el-10-bjt-switch', code: 'EL-10',
      title: 'Transistor as a Switch',
      topicName: 'NPN BJT Cutoff, Active & Saturation Regions',
      shortDescription: 'Drive an NPN transistor base with tunable V_in and R_b to transition cleanly from Cutoff (LED off) through Active into Hard Saturation (LED bright).',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'NPN BJT Switch & Load-Line Lab', is3D: false, motif: 'circuit',
      cover: '#121212', spine: '#000000', endpaper: '#d7ff3a',
      keywords: ['transistor', 'bjt', 'npn', 'saturation', 'cutoff', 'switch', 'base current'],
      edu: {
        intro: 'A Bipolar Junction Transistor (BJT) uses a tiny microamp/milliamp base current I_B to control a 100× larger collector load current I_C — acting either as a linear amplifier or a crisp digital switch.',
        objectives: [
          'Distinguish Cutoff (V_in < 0.7 V: I_C = 0, switch OFF), Active (I_C = β I_B), and Saturation (V_CE ≈ 0.2 V, switch ON).',
          'Size base resistor R_b to guarantee full saturation even across varying transistor gain β.',
          'Compute switch power dissipation I_C · V_CE showing why Saturation runs cool while half-open Active wastes heat!'
        ],
        concept: 'To switch a relay or high-power LED cleanly without overheating the transistor, push enough base current so β·I_B easily exceeds maximum collector load (V_cc − 0.2)/R_c — slamming V_CE down to ~0.2 V Saturation!',
        definitions: [
          { term: 'Cutoff Region', def: 'V_BE < 0.7 V; base-emitter off so I_B = I_C = 0 (open switch).' },
          { term: 'Active Region', def: 'Linear current gain I_C = β I_B while V_CE > 0.2 V (high heat loss as switch!).' },
          { term: 'Saturation Region', def: 'Fully closed switch where I_B > I_C,sat / β clamps V_CE ≈ 0.2 V.' }
        ],
        formula: 'I_B = (V_in − 0.7)/R_b   |   I_C = min(β I_B, (V_cc − 0.2)/R_c)   |   P_Q = I_C · V_CE',
        variables: [
          { symbol: 'V_in', name: 'Base Drive', unit: '0–5.0 V', meaning: 'GPIO control input voltage' },
          { symbol: 'R_b', name: 'Base Resistor', unit: '0.5–50 kΩ', meaning: 'Controls base current I_B' },
          { symbol: 'β', name: 'Current Gain h_FE', unit: '50–250', meaning: 'Transistor beta' }
        ],
        units: 'mA (I_B, I_C), V (V_CE), mW (Transistor heat)',
        workedExample: {
          problem: 'V_cc = 5 V, R_c = 220 Ω, β = 100, V_in = 3.3 V, R_b = 4.7 kΩ. Is the NPN saturated?',
          steps: [
            'I_B = (3.3 − 0.7) / 4700 = 0.553 mA.',
            'Max collector load if saturated: I_C,sat = (5 − 0.2) / 220 = 21.8 mA.',
            'Available drive β·I_B = 100 × 0.553 = 55.3 mA > 21.8 mA → Yes! Hard Saturation (V_CE ≈ 0.2 V)!'
          ],
          answer: 'Hard Saturation (I_C = 21.8 mA, V_CE = 0.2 V)'
        },
        realWorld: ['Microcontroller Arduino/ESP32 pins driving high-current motors & relays', 'Logic inverter gates & open-collector pull-down drivers', 'PWM LED dimmers minimizing transistor heat via fast Cutoff↔Saturation'],
        mistakes: ['Leaving a half-open transistor sitting in the Active region (V_CE = 2.5 V) as a switch — P = I·V cooks the transistor instead of running cool in Saturation!', 'Omitting base resistor R_b on a 5 V GPIO pin — shorts BE diode and destroys MCU pin or BJT!'],
        levels: {
          beginner: 'Turn small control input ON/OFF to watch a tiny trickle at the Base unleash heavy load current through the Collector!',
          intermediate: 'Inspect transistor Power Heat (mW) peaking dangerously right in middle Active mode vs cool Cutoff & Saturation.',
          advanced: 'Verify forced-beta rule of thumb (β_forced = 10–20) guarantees robust saturation across temperature.'
        },
        guidedExperiment: {
          goal: 'Compare Cutoff, hot Active middle ground, and cool Hard Saturation.',
          steps: [
            'Set V_in = 0.3 V → observe Cutoff (I_B = 0, I_C = 0, V_CE = V_cc = 5 V, Power = 0 mW).',
            'Raise V_in = 5 V with huge R_b = 40 kΩ → transistor stalls in Active region with elevated V_CE and peak heat!',
            'Lower R_b = 4.7 kΩ → watch V_CE slam to 0.2 V Saturation and transistor power drop cleanly while load reaches full brightness.'
          ],
          observe: 'Ideal switches dissipate minimum heat when fully OFF (I=0) or fully ON (V_CE ≈ 0.2 V).'
        },
        challenge: {
          title: 'Achieve Cool Hard Saturation',
          description: 'Drive the 220 Ω collector load into Hard Saturation (V_CE ≤ 0.25 V) from V_in = 3.3 V while keeping I_B ≥ 0.4 mA.',
          checkHint: 'With V_in = 3.3 V, choose base resistor R_b ≤ 6.5 kΩ (e.g., 2.2 kΩ or 4.7 kΩ).',
          targetSummary: 'Drive NPN into Hard Saturation (V_CE ≤ 0.25 V) from 3.3 V'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Why does an NPN transistor dissipate the MOST heat when biased halfway in the Active region rather than full Saturation?', options: ['Base resistance doubles', 'Both V_CE (~half V_cc) AND I_C (~half I_max) are large simultaneously, maximizing P = I_C · V_CE', 'Beta drops to zero', 'Cutoff heats up more'], correctIndex: 1, explanation: 'Power P = V_CE × I_C vanishes at Cutoff (I_C=0) and stays tiny at Saturation (V_CE≈0.2 V), peaking halfway!', wrongExplanations: ['Power = V×I product governs heat.', 'Beta remains active.', 'Cutoff burns ~0 mW.'] },
        { type: 'formula', prompt: 'An NPN switch has V_cc = 10 V, R_c = 500 Ω, β = 100. What minimum base current I_B is required just to reach Saturation (V_CE = 0.2 V)?', options: ['1.96 mA', '0.196 mA', '19.6 mA', '20.0 mA'], correctIndex: 1, explanation: 'I_C,sat = (10 − 0.2)/500 = 19.6 mA → I_B,min = 19.6 mA / 100 = 0.196 mA.', wrongExplanations: ['Off by 10×.', '19.6 mA is I_C, not I_B.', 'Divide by β = 100!'] },
        { type: 'prediction', prompt: 'If you forget the base current-limiting resistor and wire a 5 V logic output straight into an NPN Base (Emitter at 0 V), what occurs?', options: ['Normal operation', 'Forward BE junction clamps near ~0.7 V drawing huge destructive short-circuit current', 'Collector voltage hits 50 V', 'Transistor freezes'], correctIndex: 1, explanation: 'The Base-Emitter diode acts just like a forward Silicon diode to ground!', wrongExplanations: ['Severe overcurrent damage!', 'Voltage stays bounded by V_cc.', 'Burns hot immediately.'] },
        { type: 'multiple_choice', prompt: 'In Cutoff mode (V_in = 0 V), an ideal NPN switch between Collector and Emitter acts like:', options: ['A closed wire (0 V)', 'An open switch (V_CE ≈ V_cc, I_C ≈ 0)', 'A 10 A current source', 'An oscillator'], correctIndex: 1, explanation: 'With zero base drive, no collector current flows so zero drops across R_c, leaving Collector at V_cc.', wrongExplanations: ['Closed switch is Saturation.', 'No current flows.', 'Static OFF.'] },
        { type: 'scenario', prompt: 'When switching a 12 V DC inductive relay coil OFF abruptly with an NPN transistor, why must engineers wire a "flyback" diode across the coil?', options: ['Boost coil brightness', 'Inductor resists sudden di/dt=0 by spiking V = L di/dt potentially hundreds of volts, frying the transistor unless clamped cleanly', 'Increase β', 'Double speed'], correctIndex: 1, explanation: 'The reverse diode provides a safe circulating loop for collapsing magnetic energy.', wrongExplanations: ['Protects transistor collector from destructive inductive kickback.', 'Beta is fixed.', 'Protects silicon.'] }
      ]
    },
    {
      id: 'el-11', simId: 'el-11-bjt-amp', code: 'EL-11',
      title: 'Transistor Amplifier',
      topicName: 'Common-Emitter Q-Point, Voltage Gain & Clipping',
      shortDescription: 'Bias a Common-Emitter BJT amplifier along its DC Load Line and inject an AC sine signal watching voltage inversion and saturation/cutoff clipping.',
      academicLevel: 'Engineering', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Common-Emitter Q-Point & Scope Lab', is3D: false, motif: 'wave',
      cover: '#f0491f', spine: '#c23612', endpaper: '#f4f1ea',
      keywords: ['transistor amplifier', 'common emitter', 'q point', 'load line', 'clipping', 'gain', '180 phase'],
      edu: {
        intro: 'Biased near the midpoint of its DC Load Line (Q-point), an NPN Common-Emitter transistor amplifies tiny millivolt AC signals into large undistorted inverted collector voltage swings.',
        objectives: [
          'Center the quiescent DC operating point V_CEQ ≈ V_cc / 2 for maximum symmetric AC swing.',
          'Observe 180° phase inversion between base input v_in and collector output v_out.',
          'Diagnose asymmetrical Cutoff clipping (top flat) vs Saturation clipping (bottom flat) when Q-point drifts or V_in overdrives.'
        ],
        concept: 'As v_in rises slightly, base & collector current rise, pulling MORE voltage drop across R_c so collector output V_C = V_cc − I_C R_c drops downward — giving negative inverted voltage gain A_v ≈ −R_c / r_e!',
        definitions: [
          { term: 'Q-Point', def: 'No-signal DC quiescent bias point (I_CQ, V_CEQ) sitting on the load line.' },
          { term: '180° Inversion', def: 'Higher base voltage boosts I_C, pulling collector node voltage DOWN.' },
          { term: 'Clipping Distortion', def: 'Flattening peaks when output tries swinging above V_cc (cutoff) or below ~0.2 V (saturation).' }
        ],
        formula: 'V_CE = V_cc − I_C R_c   |   r_e ≈ 26 mV / I_CQ   |   A_v ≈ −R_c / (R_E + r_e)',
        variables: [
          { symbol: 'V_bias', name: 'DC Base Bias', unit: '0.6–2.4 V', meaning: 'Slide Q-point up/down the Load Line' },
          { symbol: 'v_in (mV)', name: 'AC Input Amp', unit: '5–120 mV', meaning: 'Small-signal sine amplitude' },
          { symbol: 'R_c', name: 'Collector R', unit: '1–5 kΩ', meaning: 'Sets slope & gain magnitude' }
        ],
        units: 'Volts (V_CEQ), Gain |A_v| (V/V), % THD clipping',
        workedExample: {
          problem: 'A Common-Emitter stage has V_cc = 12 V, R_c = 2 kΩ, bypassed R_e, and quiescent I_CQ = 3.0 mA. Find V_CEQ and small-signal voltage gain.',
          steps: [
            'V_CEQ = 12 − (0.003)(2000) = 6.0 V (dead center of 12 V!).',
            'r_e = 26 mV / 3.0 mA = 8.67 Ω.',
            'A_v = −2000 / 8.67 ≈ −231× (inverted!).'
          ],
          answer: 'V_CEQ = 6.0 V (midpoint), A_v ≈ −231×'
        },
        realWorld: ['Microphone & guitar preamp analog stages', 'RF low-noise intermediate frequency amplifiers', 'Audio Class-A / Class-AB power output drivers'],
        mistakes: ['Biasing Q-point way up near V_cc or down near 0 V — even modest signals immediately clip one half of the sine wave!', 'Thinking negative gain A_v = −50 shrinks the signal — the minus sign strictly means 180° phase flip!'],
        levels: {
          beginner: 'Watch small input ripples turn into giant upside-down waves — and see what happens when waves hit the roof or floor!',
          intermediate: 'Slide DC Bias until Q-point hits V_cc/2 center, maximizing clean unclipped amplitude.',
          advanced: 'Increase input amplitude past headroom to distinguish bottom saturation vs top cutoff clipping.'
        },
        guidedExperiment: {
          goal: 'Center Q-point for clean max swing and induce/fix clipping distortion.',
          steps: [
            'Set V_cc = 10 V, deliberately bias too low so V_CEQ ≈ 8.8 V and observe TOP cutoff clipping on negative input half.',
            'Adjust DC Base Bias to center Q-point right at V_CEQ ≈ 5.0 V on the Load Line.',
            'Inspect undistorted 180°-inverted amplified output swing.'
          ],
          observe: 'Maximum symmetric AC swing occurs strictly when quiescent V_CEQ sits halfway between saturation and cutoff.'
        },
        challenge: {
          title: 'Maximize Unclipped AC Amplifier Swing',
          description: 'Center Q-point within 4.5 V ≤ V_CEQ ≤ 5.5 V (at V_cc=10 V) and deliver clean gain |A_v| ≥ 10 with 0% clipping at v_in = 30 mV.',
          checkHint: 'Tune Bias near V_CEQ = 5.0 V and adjust R_c / R_e for clean amplitude.',
          targetSummary: 'Center Q-point at 5.0±0.5 V with clean gain ≥ 10'
        }
      },
      quiz: [
        { type: 'conceptual', prompt: 'Why is a standard Common-Emitter amplifier’s AC output inverted 180° relative to its base input?', options: ['Transistors reverse electron charge', 'Rising v_in increases I_C, which drops MORE voltage across R_c, pulling collector V_c DOWN', 'Capacitors flip phase', 'Ground oscillates'], correctIndex: 1, explanation: 'V_out = V_cc − I_C R_c decreases whenever I_C rises!', wrongExplanations: ['Charge sign stays unchanged.', 'Inversion occurs even at DC without capacitors.', 'Ground stays 0 V.'] },
        { type: 'prediction', prompt: 'If a Common-Emitter Q-point sits too close to Saturation (V_CEQ = 1.0 V on a 10 V rail), a large sine input first clips:', options: ['The top positive half-peaks (cutoff)', 'The bottom negative half-peaks (hitting ~0.2 V saturation floor)', 'Neither peak', 'Frequency'], correctIndex: 1, explanation: 'Positive base input tries driving V_out below 0.2 V, clipping the bottom cleanly flat.', wrongExplanations: ['Top clipping occurs near V_cc.', 'Asymmetric clipping cuts bottom first.', 'Frequency stays unchanged.'] },
        { type: 'formula', prompt: 'With V_cc = 10 V and R_c = 2.0 kΩ, what collector current I_CQ places the Q-point dead center at V_CEQ = 5.0 V?', options: ['1.0 mA', '2.5 mA', '5.0 mA', '10.0 mA'], correctIndex: 1, explanation: '(10 − 5.0) / 2000 = 2.5 mA.', wrongExplanations: ['1 mA puts V_CE at 8 V.', '5 mA saturates at 0 V.', '10 mA exceeds limit.'] },
        { type: 'multiple_choice', prompt: 'How does adding an unbypassed small emitter resistor R_E benefit a Common-Emitter amplifier?', options: ['Makes gain infinite', 'Stabilizes gain (A_v ≈ −R_c/R_E) against temperature and transistor β variation via negative feedback', 'Causes heavy clipping', 'Removes power supply'], correctIndex: 1, explanation: 'Emitter degeneration trades extreme β-sensitive gain for rock-solid linear accuracy.', wrongExplanations: ['Lowers gain deliberately for precision.', 'Improves linearity and reduces distortion.', 'Still powered by V_cc.'] },
        { type: 'scenario', prompt: 'An audio engineer hears harsh square-wave fuzz when boosting mic gain on a 9 V preamp. Inspecting the scope shows flat tops at 9 V and flat bottoms at 0.2 V. What happened?', options: ['Thermal noise', 'Overdrive clipping past supply rails', 'Shorted speaker', 'Wrong impedance'], correctIndex: 1, explanation: 'Input × Gain exceeded supply rail headroom, slamming symmetrically into both cutoff and saturation.', wrongExplanations: ['Noise sounds hissy, not flat-topped clipping.', 'Rail clipping is exact signature.', 'Amplifier rail limit.'] }
      ]
    },
    {
      id: 'el-12', simId: 'el-12-opamp', code: 'EL-12',
      title: 'Operational Amplifier',
      topicName: 'Virtual Short, Inverting & Non-Inverting Gain',
      shortDescription: 'Wire Inverting, Non-Inverting, and Summing Op-Amp feedback networks watching V+ ≈ V− virtual short, gain R_f/R_in, and ±12V rail limits.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Op-Amp Feedback & Scope Lab', is3D: false, motif: 'circuit',
      cover: '#1f4a3a', spine: '#163629', endpaper: '#efe6d4',
      keywords: ['op amp', 'virtual ground', 'inverting amplifier', 'non inverting', 'negative feedback', 'gain'],
      edu: {
        intro: 'Operational Amplifiers harness huge open-loop gain (10⁵+) inside negative feedback loops so closed-loop amplification depends strictly on precision resistor ratios R_f / R_in.',
        objectives: [
          'Apply the two Golden Rules of ideal negative-feedback Op-Amps: zero input pin current and V− = V+.',
          'Compute Inverting Gain A_v = −R_f / R_in and Non-Inverting Gain A_v = 1 + R_f / R_in.',
          'Observe output saturation clamping when A_v · V_in attempts to exceed ±V_supply rails.'
        ],
        concept: 'Because negative feedback relentlessly pushes V− to match V+, wiring V+ = 0 V forces the inverting node to sit at 0 V ("Virtual Ground")! Every microamp entering R_in must detour cleanly through R_f, setting V_out = −(R_f/R_in) V_in.',
        definitions: [
          { term: 'Virtual Ground', def: 'Node held at 0 V by negative feedback action without being physically shorted to ground.' },
          { term: 'Inverting Gain', def: 'A_v = −R_f / R_in (can amplify or attenuate below 1!).' },
          { term: 'Non-Inverting Gain', def: 'A_v = 1 + R_f / R_in (always ≥ +1, ultra-high input impedance).' }
        ],
        formula: 'Inverting: V_out = −(R_f / R_in) V_in   |   Non-Inverting: V_out = (1 + R_f / R_in) V_in',
        variables: [
          { symbol: 'Topology', name: 'Config', unit: 'Inverting / Non-Inverting / Follower', meaning: 'Switch Op-Amp wiring' },
          { symbol: 'R_f, R_in', name: 'Resistors', unit: '1–100 kΩ', meaning: 'Feedback and input resistors' },
          { symbol: 'V_in', name: 'Input Wave', unit: '0.2–4.0 V', meaning: 'Input AC amplitude' }
        ],
        units: 'Volts (V), Gain (V/V), ±12 V Rails',
        workedExample: {
          problem: 'Design an Inverting Op-Amp with gain −10 using R_in = 10 kΩ, and test V_in = +0.5 V vs +1.5 V (±12 V rails).',
          steps: [
            'Choose R_f = 10 × 10 kΩ = 100 kΩ.',
            'At V_in = +0.5 V: V_out = −10(0.5) = −5.0 V (clean!).',
            'At V_in = +1.5 V: ideal −15 V clips right at the −12.0 V negative supply rail!'
          ],
          answer: 'R_f = 100 kΩ; −5.0 V clean, −15 V clips at −12 V'
        },
        realWorld: ['Instrumentation sensor buffers & medical ECG differential front ends', 'Active audio crossovers, mixers (Summing Amp), and DAC I/V converters', 'PID analog analog-computer controllers'],
        mistakes: ['Saying Virtual Ground literally shorts the pin to earth ground — measuring with a voltmeter reads 0 V ONLY while feedback is intact and not saturated!', 'Using a Non-Inverting Op-Amp hoping for gain = 0.5 — non-inverting gain 1 + R_f/R_in is ALWAYS ≥ 1.0!'],
        levels: {
          beginner: 'Turn R_f bigger than R_in to stretch small input ripples bigger — watch out when waves hit the ±12 V ceiling!',
          intermediate: 'Compare Inverting (−R_f/R_in) phase flip vs Non-Inverting (1 + R_f/R_in) in-phase amplification.',
          advanced: 'Observe Virtual Short V− ≈ V+ collapse immediately the moment output hits ±12 V saturation!'
        },
        guidedExperiment: {
          goal: 'Verify Virtual Ground breakdown during saturation and compare Inverting vs Non-Inverting gains.',
          steps: [
            'In Inverting mode set R_in = 10 kΩ, R_f = 50 kΩ (Gain = −5), V_in = 1.0 V → check V− = 0.00 V and V_out = ±5 V.',
            'Raise V_in = 3.0 V (demanding 15 V > 12 V rail) and observe square clipping + V− breaking away from 0 V.',
            'Switch to Non-Inverting mode with R_f = 50 kΩ, R_in = 10 kΩ and confirm gain rises from 5 to +6 (1 + 5).'
          ],
          observe: 'The Golden Rule V− = V+ holds ONLY while the Op-Amp remains inside its linear ±12 V supply rails.'
        },
        challenge: {
          title: 'Build a Clean −4× Inverting Amplifier',
          description: 'Configure an Inverting Op-Amp delivering exact gain A_v = −4.0 (± 0.1) with 0% rail clipping at V_in = 2.0 V.',
          checkHint: 'Set Topology = Inverting and R_f = 4 × R_in (e.g., 40 kΩ / 10 kΩ) so peak ±8 V stays inside ±12 V.',
          targetSummary: 'Configure Inverting Gain = −4.0 cleanly at V_in = 2.0 V'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'A Non-Inverting Op-Amp has R_f = 30 kΩ and R_in = 10 kΩ. With V_in = +2.0 V (±15 V rails), V_out equals:', options: ['−6.0 V', '+6.0 V', '+8.0 V', '+4.0 V'], correctIndex: 2, explanation: 'A_v = 1 + 30/10 = +4 → V_out = 4 × 2.0 = +8.0 V.', wrongExplanations: ['Negative gain is Inverting mode.', '+6 V forgot the +1 term!', '+4 V miscomputed.'] },
        { type: 'conceptual', prompt: 'Why is the "Virtual Short" assumption (V− ≈ V+) ONLY valid when the Op-Amp has NEGATIVE feedback and is NOT saturated?', options: ['Positive feedback reverses battery polarity', 'Negative feedback drives the output in whatever direction cancels (V+ − V−); if positive feedback or rail limits hit, error cannot cancel', 'Input pins melt', 'Resistors turn capacitive'], correctIndex: 1, explanation: 'Negative feedback stabilizes difference V+ − V− ≈ V_out / 10⁵ ≈ 0 only inside linear rails.', wrongExplanations: ['Positive feedback latches to rails immediately (Schmitt comparator).', 'No melting.', 'Purely resistive.'] },
        { type: 'prediction', prompt: 'An Inverting Op-Amp has R_in = 5 kΩ, R_f = 50 kΩ, and ±12 V supplies. Applying DC V_in = +2.0 V outputs:', options: ['−20 V', '−12 V (saturated at negative rail!)', '+12 V', '0 V'], correctIndex: 1, explanation: 'Ideal output −10 × 2 = −20 V cannot surpass the −12 V supply rail, clamping at −12 V.', wrongExplanations: ['Passive supply limits cap output at rails.', 'Inverting makes it negative.', 'Saturates negative.'] },
        { type: 'multiple_choice', prompt: 'Setting R_f = 0 Ω (direct wire from V_out to V−) and removing R_in to ground in a Non-Inverting stage creates a Unity-Gain Voltage Follower (A_v = +1). Why is an amplifier of gain 1 useful?', options: ['Makes voltage 10× bigger', 'Buffers weak high-impedance sensors to drive heavy low-impedance loads without voltage sag', 'Inverts phase', 'Acts as fuse'], correctIndex: 1, explanation: 'Infinite input impedance draws zero current from fragile sensors while low output impedance drives cables.', wrongExplanations: ['Gain stays 1.00.', 'Non-inverting keeps phase 0°.', 'Buffer, not fuse.'] },
        { type: 'scenario', prompt: 'When an Inverting Op-Amp uses R_in = 10 kΩ from V_in = +3 V with V+ grounded, what is the exact input impedance seen by the V_in signal source?', options: ['Infinite', '10 kΩ (straight into the 0 V Virtual Ground node!)', '0 Ω', 'R_f'], correctIndex: 1, explanation: 'Because V− stays fixed at 0 V, current drawn from source equals V_in / R_in.', wrongExplanations: ['Non-inverting has ~infinite Z_in; inverting has Z_in = R_in!', 'R_in limits current.', 'R_f sits on feedback loop.'] }
      ]
    },
    {
      id: 'el-13', simId: 'el-13-rc', code: 'EL-13',
      title: 'RC Charging and Discharging',
      topicName: 'Time Constant τ = RC & Exponential Transients',
      shortDescription: 'Flip Charge/Discharge switch on a series RC circuit watching capacitor V_c(t) and current I(t) curves evolve across 5τ.',
      academicLevel: 'Class 11-12', difficulty: 'Beginner', durationMinutes: 18, modulesCount: 5, learningLevel: 4.8,
      simulationType: 'RC Transient & Time Constant Lab', is3D: false, motif: 'calculus',
      cover: '#ecebe6', spine: '#cfccc4', endpaper: '#1d4fd6',
      keywords: ['rc circuit', 'time constant', 'capacitor', 'charging', 'discharging', 'exponential'],
      edu: {
        intro: 'Capacitors resist abrupt voltage jumps, charging and discharging exponentially along a universal time constant τ = R·C that controls digital reset timers, filters, and power decoupling.',
        objectives: [
          'Calculate time constant τ = R × C and memorize key milestones: 63.2% at 1τ, 86.5% at 2τ, 99.3% at 5τ.',
          'Contrast charging V_c(t) = V_s(1 − e^{−t/τ}) against decaying current I(t) = (V_s/R)e^{−t/τ}.',
          'Predict discharging transients V_c(t) = V₀ e^{−t/τ} when supply disconnects.'
        ],
        concept: 'At t=0 when charging an empty capacitor, V_c=0 acts momentarily like a short circuit drawing peak current V_s/R; as charge builds up, opposing voltage slows inflow exponentially until V_c reaches ~99.3% V_s after 5τ.',
        definitions: [
          { term: 'Time Constant (τ = R C)', def: 'Seconds required to charge 63.2% (1 − 1/e) toward steady state, or drop to 36.8% on discharge.' },
          { term: 'Stored Energy', def: 'Electrostatic field energy E = ½ C V² in Joules.' },
          { term: '5τ Rule', def: 'Practical engineering settling horizon (~99.3% complete).' }
        ],
        formula: 'τ = R · C   |   Charge: V_c(t) = V_s(1 − e^{−t/τ})   |   Discharge: V_c(t) = V₀ e^{−t/τ}',
        variables: [
          { symbol: 'R', name: 'Resistance', unit: '1–50 kΩ', meaning: 'Series resistor' },
          { symbol: 'C', name: 'Capacitance', unit: '10–500 μF', meaning: 'Capacitor size' },
          { symbol: 'Switch', name: 'Charge / Discharge', unit: 'toggle', meaning: 'Flip SPDT circuit switch' }
        ],
        units: 'Seconds (s), Volts (V), Milliamps (mA), mJ',
        workedExample: {
          problem: 'A 10 kΩ resistor charges a 100 μF capacitor from V_s = 10 V. Find τ, V_c at t = τ, and time to 99% full.',
          steps: [
            'τ = 10,000 × 100×10⁻⁶ = 1.00 second.',
            'At t = 1.0 s: V_c = 10(1 − e⁻¹) = 6.32 V.',
            'Full (~99.3%) at 5τ = 5.0 seconds.'
          ],
          answer: 'τ = 1.00 s; V_c(1τ) = 6.32 V; Full ≈ 5.0 s'
        },
        realWorld: ['Camera flash high-voltage capacitors & defibrillators', 'Microcontroller power-on reset & analog switch debounce timers', 'RC low-pass anti-aliasing audio filters'],
        mistakes: ['Thinking a capacitor finishes charging in exactly 1τ — at t=1τ it only reaches 63.2% (still 36.8% to go!), taking ~5τ to settle!', 'Confusing capacitor voltage (continuous!) with current (can jump abruptly when switch flips!).'],
        levels: {
          beginner: 'Watch the voltage tank fill fast at first, then slow gently near the top — flip to Discharge and watch it drain back.',
          intermediate: 'Mark vertical grid ticks at 1τ, 2τ, 3τ, 5τ verifying 63.2% and 36.8% exponential checkpoints.',
          advanced: 'Inspect instantaneous energy power transfer vs ½CV² stored vs ½CV² burned as heat in R!'
        },
        guidedExperiment: {
          goal: 'Verify exact 63.2% and 36.8% 1τ milestones across different R×C products.',
          steps: [
            'Set R = 10 kΩ, C = 100 μF (τ = 1.00 s), V_s = 10 V and press Charge — verify V_c hits 6.32 V right at t = 1.00 s.',
            'Let settle near 5 s, flip Switch = Discharge, and verify voltage drops to 3.68 V after 1.00 s.',
            'Double R = 20 kΩ and halve C = 50 μF confirming τ = R·C stays identical (1.00 s) while peak initial current halves!'
          ],
          observe: 'Same R·C product produces identical timing shapes even when R and C scale inversely.'
        },
        challenge: {
          title: 'Tune Exact 2.0-Second RC Timer',
          description: 'Configure R and C producing a time constant τ = 2.00 s (± 0.05 s) and charge V_c past 1τ (≥ 63% of V_s).',
          checkHint: 'Set e.g. R = 10 kΩ and C = 200 μF (or 20 kΩ × 100 μF) → τ = 2.0 s, and run Charge past 2 s.',
          targetSummary: 'Build τ ≈ 2.00 s RC timer and charge past 1τ'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'Calculate the RC time constant for R = 20 kΩ and C = 250 μF:', options: ['0.5 s', '5.0 s', '50 s', '0.05 s'], correctIndex: 1, explanation: '20,000 Ω × 250 × 10⁻⁶ F = 5.0 seconds.', wrongExplanations: ['Check decimal zeros: 2×10⁴ × 2.5×10⁻⁴ = 5.0.', '50 s is 10× off.', '0.05 s is 100× off.'] },
        { type: 'prediction', prompt: 'An uncharged capacitor begins charging through a resistor toward 10.0 V. What is V_c right at t = 1τ?', options: ['5.00 V', '6.32 V', '3.68 V', '9.93 V'], correctIndex: 1, explanation: '1 − e⁻¹ = 1 − 0.3679 = 0.6321 → 6.32 V.', wrongExplanations: ['5.00 V occurs at t ≈ 0.693τ (half-life!).', '3.68 V is 1τ on DISCHARGE from 10 V.', '9.93 V occurs at 5τ.'] },
        { type: 'conceptual', prompt: 'Immediately at t = 0⁺ when closing a switch to charge an EMPTY capacitor from 12 V through 1 kΩ, what is initial current I(0⁺)?', options: ['0 mA', '12 mA (empty capacitor acts briefly like a 0 V short circuit!)', '6 mA', 'Infinite'], correctIndex: 1, explanation: 'Because V_c cannot jump instantaneously, V_c(0⁺) = 0 V → all 12 V drops across 1 kΩ giving 12 mA.', wrongExplanations: ['Current starts at maximum and decays to 0.', 'Full 12 V drops across R initially.', 'Limited by series R = 1 kΩ.'] },
        { type: 'multiple_choice', prompt: 'If you connect two identical 100 μF capacitors in PARALLEL with resistor R, the new time constant becomes:', options: ['τ / 2', 'τ', '2 τ', '4 τ'], correctIndex: 2, explanation: 'Parallel capacitances add: C_eq = C₁ + C₂ = 2C, doubling τ = R·C_eq.', wrongExplanations: ['Halving happens in SERIES connection.', 'Capacity doubled.', 'Linear in C.'] },
        { type: 'scenario', prompt: 'What happens to the energy wasted in resistor R when charging capacitor C from 0 to V_s through ANY value of R?', options: ['Bigger R wastes more', 'Exactly ½ C V_s² is ALWAYS dissipated as heat in R (50% efficiency), independent of R!', 'Zero heat wasted', 'All energy is wasted'], correctIndex: 1, explanation: '∫ I² R dt = ½ C V_s² regardless of R (provided R > 0)!', wrongExplanations: ['Remarkably, R cancels out of total charging dissipation!', 'Only stored electrostatic energy is ½CV²; equal ½CV² turns to heat.', '50% efficiency.'] }
      ]
    },
    {
      id: 'el-14', simId: 'el-14-rlc', code: 'EL-14',
      title: 'RLC Circuits',
      topicName: 'Resonance f₀ = 1/(2π√LC), Quality Factor Q & Bode',
      shortDescription: 'Sweep drive frequency across a series RLC circuit to trace the resonance gain spike, impedance valley, and phase flip at f₀.',
      academicLevel: 'Engineering', difficulty: 'Advanced', durationMinutes: 24, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'RLC Resonance & Bode Scope Lab', is3D: false, motif: 'wave',
      cover: '#1d4fd6', spine: '#153ba3', endpaper: '#f5e72d',
      keywords: ['rlc circuit', 'resonance', 'impedance', 'quality factor', 'bandwidth', 'inductor', 'bode plot'],
      edu: {
        intro: 'Combining Resistor R, Inductor L, and Capacitor C creates electrical resonance: at frequency f₀ = 1/(2π√LC), inductive and capacitive reactances cancel completely so current spikes to maximum.',
        objectives: [
          'Locate series resonance f₀ where X_L = ωL equals X_C = 1/(ωC), dropping impedance Z cleanly down to pure R.',
          'Observe sharp high-Q selectivity when R is small vs wide damped curves when R is large.',
          'Watch phase angle shift from −90° (capacitive below f₀) through 0° (purely resistive at f₀) to +90° (inductive above f₀).'
        ],
        concept: 'Below f₀, the capacitor dominates (current leads voltage); above f₀, the inductor dominates (current lags). Right at resonance, stored energy sloshes back and forth between L’s magnetic field and C’s electric field so the source only pays resistor heat!',
        definitions: [
          { term: 'Resonant Frequency (f₀)', def: '1 / (2π√(LC)) where X_L = X_C and reactive impedances cancel.' },
          { term: 'Impedance (Z)', def: '√(R² + (X_L − X_C)²), minimizing to Z = R at resonance.' },
          { term: 'Quality Factor (Q)', def: 'Sharpness ratio (1/R)√(L/C) = f₀ / Bandwidth measuring selectivity and voltage magnification.' }
        ],
        formula: 'f₀ = 1 / (2π√(LC))   |   Z = √(R² + (ωL − 1/(ωC))²)   |   Q = (1/R)√(L/C)',
        variables: [
          { symbol: 'R', name: 'Resistance', unit: '5–100 Ω', meaning: 'Controls damping & Q bandwidth' },
          { symbol: 'L', name: 'Inductance', unit: '1–50 mH', meaning: 'Series coil inductance' },
          { symbol: 'C', name: 'Capacitance', unit: '0.5–20 μF', meaning: 'Series capacitor' },
          { symbol: 'f', name: 'Drive Freq', unit: '100–3000 Hz', meaning: 'Sweep across f₀!' }
        ],
        units: 'Hz (f₀), Ohms (Z, X_L, X_C), Phase (°), Q-factor',
        workedExample: {
          problem: 'Find resonant frequency f₀, impedance Z, and Q factor for R = 10 Ω, L = 10 mH, C = 10 μF.',
          steps: [
            'ω₀ = 1 / √(0.01 × 10×10⁻⁶) = 1 / √(10⁻⁷) = 3162.3 rad/s.',
            'f₀ = 3162.3 / (2π) = 503.3 Hz.',
            'At resonance: X_L = X_C = 31.62 Ω (cancel!), so Z = R = 10 Ω; Q = 31.62 / 10 = 3.16.'
          ],
          answer: 'f₀ = 503.3 Hz, Z(f₀) = 10 Ω, Q = 3.16'
        },
        realWorld: ['AM/FM radio frequency tuner selecting one station out of hundreds', 'Wireless smartphone Qi inductive charging coils tuned to 100–200 kHz', 'RFID tag LC resonance antennas'],
        mistakes: ['Thinking inductor and capacitor voltages stay below source voltage at resonance — in high-Q series RLC, V_L and V_C each reach Q × V_source (e.g. 50 V from a 5 V supply!), canceling each other because they are 180° out of phase!', 'Confusing series RLC (minimum Z at f₀) with parallel tank RLC (maximum Z at f₀).'],
        levels: {
          beginner: 'Sweep the frequency dial to watch current spike brightly right at the radio-station tuning peak f₀!',
          intermediate: 'Compare Bode amplitude peak and phase zero-crossing at f₀ across different R.',
          advanced: 'Measure voltage magnification Q = V_C/V_s and 3-dB bandwidth Δf = f₀ / Q.'
        },
        guidedExperiment: {
          goal: 'Tune directly onto resonance f₀ and verify sharp high-Q selectivity.',
          steps: [
            'Set L = 10 mH, C = 10 μF, R = 15 Ω and read calculated f₀ (≈ 503 Hz).',
            'Sweep drive frequency f through 503 Hz watching Impedance Z dip to R = 15 Ω and Phase cross 0.0°.',
            'Drop R = 5 Ω to watch the resonance peak triple in height and sharpen dramatically (Q climbs 3×!).'
          ],
          observe: 'At resonance, reactive voltages V_L and V_C sit 180° opposed and completely cancel out from source impedance!'
        },
        challenge: {
          title: 'Tune High-Q Resonance Peak',
          description: 'Configure R, L, C with Quality Factor Q ≥ 4.0 and dial Drive Frequency f within ± 25 Hz of exact resonance f₀ (Phase within ±10°).',
          checkHint: 'Use small R (e.g. 5–10 Ω), moderate L/C, read computed f₀, and slide f right onto f₀.',
          targetSummary: 'Achieve Q ≥ 4.0 and tune within ±25 Hz of f₀'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'In a series RLC circuit with R = 20 Ω, X_L = 80 Ω, and X_C = 80 Ω at frequency f, what is total impedance Z?', options: ['180 Ω', '160 Ω', '20 Ω', '80 Ω'], correctIndex: 2, explanation: 'Z = √(20² + (80 − 80)²) = 20 Ω (resonance!).', wrongExplanations: ['Never add reactances straight to R.', 'X_L and X_C are 180° opposed and cancel.', 'X_L − X_C = 0.'] },
        { type: 'prediction', prompt: 'In a series RLC circuit, if you QUADRUPLE capacitance C (4×) while keeping L fixed, resonant frequency f₀ becomes:', options: ['4× higher', '2× higher', '1/2× (halves)', '1/4×'], correctIndex: 2, explanation: 'f₀ = 1/(2π√(LC)) → √4 in denominator halves f₀.', wrongExplanations: ['Larger L or C lowers f₀.', 'Denominator square root.', 'Halves, not quarters.'] },
        { type: 'conceptual', prompt: 'Right at series resonance f = f₀, what is the phase angle between source voltage and circuit current?', options: ['+90°', '−90°', '0° (purely resistive in-phase!)', '180°'], correctIndex: 2, explanation: 'Reactive cancellations leave Z = R pure real, putting current and voltage completely in phase.', wrongExplanations: ['+90° is pure inductor.', '−90° is pure capacitor.', 'Never 180°.'] },
        { type: 'multiple_choice', prompt: 'How can a 5 V AC generator produce 50 V across the capacitor inside a resonant series RLC circuit without breaking energy conservation?', options: ['Magic energy creation', 'Reactive energy oscillates back and forth between L and C; V_L (+50 V) and V_C (−50 V) are 180° out of phase so their vector sum cancels to 0', 'Resistor amplifies voltage', 'Frequency drops to 0'], correctIndex: 1, explanation: 'Kirchhoff vector sum V_R + (V_L + V_C) = 5 + (50j − 50j) = 5 V still holds strictly!', wrongExplanations: ['Conservation holds identically.', 'Resistors dissipate, never amplify.', 'AC remains at f₀.'] },
        { type: 'scenario', prompt: 'An old AM radio tuner receives two adjacent stations bleeding together because its LC tank bandwidth is too wide. How do engineers sharpen selectivity (raise Q)?', options: ['Increase series resistance R greatly', 'Reduce coil/parasitic series resistance R (and raise L/C ratio)', 'Remove the capacitor', 'Double antenna height'], correctIndex: 1, explanation: 'Q = (1/R)√(L/C) and Δf = f₀/Q — lowering R narrows passband cleanly.', wrongExplanations: ['Higher R widens bandwidth and kills selectivity.', 'Needs both L and C to resonate.', 'Unrelated to LC Q-factor.'] }
      ]
    },
    {
      id: 'el-15', simId: 'el-15-phasors', code: 'EL-15',
      title: 'AC Circuits and Phasors',
      topicName: 'Rotating Complex Phasors, Impedance & Power Factor',
      shortDescription: 'Spin synchronized rotating phasors alongside a live dual-channel v(t)/i(t) oscilloscope tracking apparent VA, real Watts, and Power Factor cos φ.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'Rotating Phasor & AC Power Lab', is3D: false, motif: 'circle',
      cover: '#121212', spine: '#000000', endpaper: '#1d4fd6',
      keywords: ['ac circuit', 'phasor', 'power factor', 'reactive power', 'rms', 'reactance', 'phase angle'],
      edu: {
        intro: 'Phasors freeze oscillating AC sine waves into rotating complex vectors whose lengths give RMS amplitudes and whose relative angles directly reveal lead, lag, and Real vs Reactive power.',
        objectives: [
          'Visualize how the vertical y-projection of rotating vectors traces v(t) and i(t) waveforms in real time.',
          'Apply ELI the ICE man: Inductor voltage LEADS current (φ > 0); Capacitor current LEADS voltage (φ < 0).',
          'Calculate Real Power P = V_rms I_rms cos φ, Reactive Power Q = V I sin φ, and Power Factor PF = cos φ.'
        ],
        concept: 'Instead of wrestling trigonometric identities for R+L+C series networks, complex phasor impedance Z = R + j(X_L − X_C) obeys Ohm’s Law I = V/Z directly! Poor Power Factor (cos φ << 1) forces utilities to carry wasteful oscillating reactive current without delivering real work.',
        definitions: [
          { term: 'Phasor', def: 'Rotating complex amplitude V ∠θ capturing steady-state sinusoidal magnitude and phase.' },
          { term: 'Power Factor (cos φ)', def: 'Ratio P / S of Real Power (W) to Apparent Power (VA); 1.0 = zero reactive waste.' },
          { term: 'Lead / Lag', def: 'Phase order: inductive loads lag current behind voltage; capacitive loads lead current.' }
        ],
        formula: 'V_rms = V_peak / √2   |   Z = R + j(X_L − X_C)   |   P = V_rms I_rms cos φ   |   PF = cos φ',
        variables: [
          { symbol: 'R', name: 'Resistance', unit: '10–100 Ω', meaning: 'Real dissipative load' },
          { symbol: 'X_net', name: 'Net Reactance', unit: '-80 to +80 Ω', meaning: 'Negative = Capacitive; Positive = Inductive' },
          { symbol: 'V_rms', name: 'AC Source', unit: '12–240 V', meaning: 'RMS supply voltage' }
        ],
        units: 'V_rms, A_rms, Watts (W), VAR, VA, deg (°)',
        workedExample: {
          problem: 'A 120 V_rms motor draws 10 A_rms lagging at phase φ = 36.87° (PF = 0.80). Find Apparent, Real, and Reactive power.',
          steps: [
            'Apparent Power S = 120 × 10 = 1200 VA.',
            'Real Power P = 1200 × cos(36.87°) = 1200 × 0.80 = 960 W.',
            'Reactive Power Q = 1200 × sin(36.87°) = 1200 × 0.60 = 720 VAR.'
          ],
          answer: 'S = 1200 VA, P = 960 W, Q = 720 VAR (PF = 0.80)'
        },
        realWorld: ['Factory capacitor banks correcting inductive motor Power Factor near 1.0', 'Grid 120V/230V RMS AC power delivery', 'Smart meter real vs reactive power billing'],
        mistakes: ['Using V_peak instead of V_rms when calculating AC heating power — P_avg = V_rms² / R = V_peak² / (2R)!', 'Adding Real Watts and Reactive VARs linearly — Apparent Power follows Pythagoras S = √(P² + Q²)!'],
        levels: {
          beginner: 'Watch two arrows spin together like clock hands while drawing smooth sine waves onto the scope.',
          intermediate: 'Sweep net reactance X from negative (Capacitive lead) through 0 (Unity PF) to positive (Inductive lag).',
          advanced: 'Inspect the live Power Triangle (P, Q, S) and correct an inductive motor back toward PF = 1.00.'
        },
        guidedExperiment: {
          goal: 'Verify Power Triangle geometry and Power Factor correction.',
          steps: [
            'Set R = 40 Ω, Net Reactance X = +30 Ω (Inductive) at 120 V_rms → note |Z| = 50 Ω, PF = 0.80 lagging.',
            'Inspect spinning phasor confirming Current arrow lags 36.9° behind Voltage arrow.',
            'Cancel inductive reactance down toward X = 0 Ω (simulating a parallel correction capacitor) to hit PF = 1.00!'
          ],
          observe: 'At PF = 1.00, 100% of current does useful real work and line current I_rms drops to minimum for the same Watts.'
        },
        challenge: {
          title: 'Correct Power Factor to ≥ 0.98',
          description: 'Bring an inductive load into near-unity Power Factor PF ≥ 0.98 while keeping Real Power P ≥ 100 W.',
          checkHint: 'Balance Net Reactance X close to 0 Ω relative to R so |φ| ≤ 11°.',
          targetSummary: 'Achieve PF ≥ 0.98 with Real Power P ≥ 100 W'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An AC wall outlet reads 120 V_rms. What is its actual peak sine amplitude V_peak?', options: ['120 V', '170 V (120√2)', '85 V', '240 V'], correctIndex: 1, explanation: 'V_peak = √2 × V_rms ≈ 1.414 × 120 = 169.7 V.', wrongExplanations: ['120 V is RMS.', '85 V divided instead of multiplied.', '240 V is double RMS.'] },
        { type: 'conceptual', prompt: 'Remembering "ELI the ICE man", in a purely capacitive AC branch (X_C), how does current relate to voltage?', options: ['Current lags voltage by 90°', 'Current LEADS voltage by 90°', 'In phase 0°', '180° opposed'], correctIndex: 1, explanation: 'I = C dV/dt peaks right as sine voltage crosses 0 rising (90° ahead!).', wrongExplanations: ['Current lags in Inductors (ELI).', '0° is pure Resistor.', 'Never 180° for ideal C.'] },
        { type: 'multiple_choice', prompt: 'A factory draws P = 800 kW real power and Q = 600 kVAR inductive reactive power. Total Apparent Power S is:', options: ['1400 kVA', '1000 kVA', '200 kVA', '700 kVA'], correctIndex: 1, explanation: 'Power triangle Pythagoras: S = √(800² + 600²) = 1000 kVA (PF = 0.80).', wrongExplanations: ['Cannot add P and Q linearly because they are 90° orthogonal.', 'Subtraction wrong.', 'Arithmetic mean wrong.'] },
        { type: 'prediction', prompt: 'Why do electrical utilities penalize factories running at low Power Factor (e.g. PF = 0.50)?', options: ['Low PF spins meters backward', 'For the same useful Watts P, PF=0.50 demands DOUBLE the current I_rms, causing 4× higher I²R heat losses in grid cables!', 'Voltage doubles', 'Frequency drops'], correctIndex: 1, explanation: 'P = V I cos φ → halving cos φ doubles current I needed for equal real power, overloading transformers and lines.', wrongExplanations: ['Low PF wastes transmission capacity.', 'Grid voltage stays fixed.', 'Grid stays 50/60 Hz.'] },
        { type: 'scenario', prompt: 'How do engineers fix a lagging inductive Power Factor caused by factory induction motors?', options: ['Add more inductors', 'Install parallel power-factor correction capacitors supplying opposite leading reactive current', 'Lower voltage', 'Add resistors'], correctIndex: 1, explanation: 'Capacitive −jQ cancels inductive +jQ locally at the factory, bringing grid PF close to 1.0.', wrongExplanations: ['Inductors worsen lag.', 'Resistors waste power.', 'Capacitors cancel inductance directly.'] }
      ]
    },
    {
      id: 'el-16', simId: 'el-16-adc', code: 'EL-16',
      title: 'Analog-to-Digital Conversion',
      topicName: 'Sampling, Bit Depth Quantization & Binary Encoding',
      shortDescription: 'Sample a continuous analog wave across adjustable Sample Rate f_s and Bit Resolution (2–8 bits) inspecting staircase quantization noise and binary output.',
      academicLevel: 'Engineering', difficulty: 'Intermediate', durationMinutes: 20, modulesCount: 6, learningLevel: 4.9,
      simulationType: 'ADC Sampling & Quantizer Lab', is3D: false, motif: 'bars',
      cover: '#f5e72d', spine: '#d6c61b', endpaper: '#141414',
      keywords: ['adc', 'quantization', 'sampling', 'bit depth', 'nyquist', 'snr', 'binary'],
      edu: {
        intro: 'An Analog-to-Digital Converter (ADC) bridges continuous physical reality into discrete computer numbers by executing two distinct discretizations: Time Sampling and Amplitude Quantization.',
        objectives: [
          'Distinguish Time Sampling (f_s ≥ 2 f_max Nyquist) from Amplitude Quantization (2^N discrete steps).',
          'Calculate quantization step size Δ = V_ref / 2^N and SNR ≈ 6.02 N + 1.76 dB.',
          'Observe staircase quantization error shrinking 4× in power for every 1 extra bit added.'
        ],
        concept: 'A 3-bit ADC divides [0, V_ref] into only 8 coarse stair steps, adding loud jagged quantization error; boosting to 8 bits (256 steps) or 16-bit CD audio (65,536 steps) shrinks steps finer than microphone noise!',
        definitions: [
          { term: 'Bit Depth (N)', def: 'Bits per sample yielding 2^N discrete amplitude levels.' },
          { term: 'LSB Step Size (Δ)', def: 'Smallest voltage change V_ref / 2^N resolved by 1 bit flip.' },
          { term: 'Quantization Error', def: 'Rounding gap between true analog sample and nearest digital level (± ½ LSB).' }
        ],
        formula: 'Levels = 2^N   |   Δ = V_ref / 2^N   |   SQNR_max ≈ 6.02 N + 1.76 dB',
        variables: [
          { symbol: 'Bits N', name: 'Resolution', unit: '2–8 bits', meaning: '4 to 256 discrete quantization rungs' },
          { symbol: 'f_s / f_in', name: 'Sample Rate Ratio', unit: '1.2–24×', meaning: 'Samples per sine cycle' }
        ],
        units: 'Bits, Levels (2^N), LSB (mV), SQNR (dB)',
        workedExample: {
          problem: 'A 10-bit Arduino Uno ADC spans V_ref = 5.0 V. Calculate number of levels, voltage resolution Δ (1 LSB), and digital code for 2.50 V.',
          steps: [
            'Levels = 2¹⁰ = 1024 codes (0..1023).',
            'Resolution Δ = 5.0 / 1024 = 4.88 mV per step.',
            'Code ≈ round(2.50 / 5.0 × 1023) = 512 (1000000000₂).'
          ],
          answer: '1024 levels, 4.88 mV/step, code 512'
        },
        realWorld: ['16-bit / 44.1 kHz & 24-bit studio digital audio recording', '12-bit / 14-bit digital oscilloscopes and RAW camera sensors', 'Microcontroller temperature, LiPo battery, and joystick sensing'],
        mistakes: ['Confusing Sample Rate (horizontal time resolution) with Bit Depth (vertical voltage resolution) — low f_s causes aliasing, whereas low N bits causes staircase quantization noise!', 'Expecting a 3-bit ADC to resolve 0.1 V changes on a 5 V rail (1 LSB = 0.625 V!).'],
        levels: {
          beginner: 'Watch smooth waves get chopped vertically into Lego stair-steps and translated into live 0/1 binary bits!',
          intermediate: 'Raise Bit Depth from 2 bits (4 steps) → 4 bits (16) → 8 bits (256) observing Quantization RMSE collapse.',
          advanced: 'Test dropping sample rate f_s / f_in below 2.0 (Nyquist) to witness distorted low-frequency aliasing!'
        },
        guidedExperiment: {
          goal: 'Measure the 6 dB/bit SNR gain and expose staircase quantization noise.',
          steps: [
            'Set Bit Depth = 2 bits (only 4 levels) and inspect massive staircase distortion & error waveform below.',
            'Raise Bits to 4, then 6, then 8 observing error drop by half every single bit added (+6.02 dB/bit!).',
            'Drop Sample Rate ratio below 2.0× to observe Nyquist aliasing warning.'
          ],
          observe: 'Each single extra bit doubles amplitude rungs and boosts theoretical SNR cleanly by ~6.02 dB.'
        },
        challenge: {
          title: 'Achieve High-Fidelity 45+ dB SQNR',
          description: 'Configure ADC Bit Depth and Sample Rate Ratio (≥ 8× oversampled) achieving theoretical SQNR ≥ 45 dB with zero Nyquist aliasing.',
          checkHint: '6.02×N + 1.76 ≥ 45 needs N ≥ 8 bits (49.9 dB) and f_s/f_in ≥ 8.',
          targetSummary: 'Achieve SQNR ≥ 45 dB with f_s/f_in ≥ 8 (no aliasing)'
        }
      },
      quiz: [
        { type: 'formula', prompt: 'An 8-bit ADC has input range 0 to 5.12 V. What is its step resolution (1 LSB)?', options: ['10 mV', '20 mV', '40 mV', '2.56 V'], correctIndex: 1, explanation: '2⁸ = 256 levels → 5.12 V / 256 = 0.020 V = 20 mV.', wrongExplanations: ['10 mV needs 9 bits.', '40 mV is 7 bits.', '2.56 V is 1 bit.'] },
        { type: 'conceptual', prompt: 'Adding ONE extra bit of ADC resolution (e.g., going from 11-bit to 12-bit) boosts ideal Signal-to-Quantization-Noise Ratio (SQNR) by:', options: ['1 dB', '3 dB', '6.02 dB', '20 dB'], correctIndex: 2, explanation: 'Halving step error Δ increases power ratio 4× → 10 log₁₀(4) = 6.02 dB per bit.', wrongExplanations: ['3 dB doubles power, not amplitude.', 'Exact 6.02 N + 1.76 formula.', '20 dB is 10× amplitude (~3.3 bits).'] },
        { type: 'prediction', prompt: 'If you sample a 1,000 Hz audio tone with a super-precise 24-bit ADC running at ONLY 1,200 samples/sec (f_s < 2 f_max), what fails?', options: ['Quantization noise stays huge', 'Time Aliasing folds the 1 kHz tone falsely down to 200 Hz regardless of 24-bit vertical precision!', 'Bits overflow', 'Signal turns square'], correctIndex: 1, explanation: 'Bit depth fixes amplitude error only; time accuracy strictly requires Nyquist f_s > 2 f_max (2,000 Hz).', wrongExplanations: ['24-bit vertical noise is tiny.', 'Nyquist aliasing occurs at 1200 − 1000 = 200 Hz.', 'Codes remain valid 24-bit integers.'] },
        { type: 'multiple_choice', prompt: 'Which fast ADC architecture compares the input simultaneously against 2^N − 1 parallel voltage comparators in ONE clock cycle?', options: ['Dual-Slope Integrating ADC', 'Flash ADC', 'SAR (Successive Approximation)', 'Sigma-Delta'], correctIndex: 1, explanation: 'Flash ADCs achieve GHz oscilloscope/radar speeds at the cost of exponential 2^N comparator hardware.', wrongExplanations: ['Integrating takes many clocks (slow, ultra-accurate).', 'SAR takes N clocks via binary search.', 'Sigma-Delta oversamples slowly at 24-bit audio precision.'] },
        { type: 'scenario', prompt: 'Why does an 8-bit 0–3.3 V ADC reading a 1.65 V midpoint output code 128 (`10000000₂`) rather than exact continuous 1.6500 V?', options: ['ADC rounds continuous voltage into the nearest discrete integer rung 0..255', 'Ground noise broke it', 'Voltage doubled', 'Missing parity bit'], correctIndex: 0, explanation: 'Rounding continuous analog voltages onto discrete codes 0..2^N−1 leaves intrinsic ±½ LSB uncertainty.', wrongExplanations: ['Deterministic quantization step.', '1.65 is exact half of 3.3.', '8 bits represent data value directly.'] }
      ]
    }
  ];

  return TOPICS.map((t, i) => ({
    ...t,
    subjectSlug: 'electronics',
    subjectName: 'Electronics',
    category: 'Electronics',
    author: `Electronics · ${t.topicName}`,
    year: 2026,
    pages: t.modulesCount,
    score: t.learningLevel,
    index: 96 + i
  }));
});
