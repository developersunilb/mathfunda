/**
 * Teaching Content — MathsFunda Teaching Mode
 *
 * All 40 scheduled sessions from the approved teaching programme
 * (5 Dec 2026 – 14 Jan 2027, Session 21 = rest day).
 *
 * Each session: id, date, chapter, topic, unit, weightage,
 * prerequisite, objective, explanation, vocabulary,
 * workedExamples[], guidedPractice[], independentQuestions[],
 * answers[], commonMistakes[], revisionSummary, examTypes, duration.
 *
 * Mathematical accuracy verified. No unverified student performance data.
 */

export const TEACHING_SESSIONS = [
  // ========================================================================
  // WEEK 1 — Foundation Repair + Chapter 13 (Linear Equations in Two Variables)
  // Unit: Algebra (20 marks)
  // ========================================================================

  {
    id: "s1",
    date: "2026-12-05",
    day: "Sat",
    chapter: "Chapter 13",
    topic: "What is a linear equation in two variables?",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Basic arithmetic; understanding that x and y stand for unknown numbers",
    objective: "Identify whether an equation has two variables and give one example of each type.",
    explanation: `
<p><strong>What is an equation?</strong> A statement that two sides are equal, separated by an equals sign.</p>
<p><strong>What is a variable?</strong> A letter like x or y that stands for a number we do not know yet.</p>
<p><strong>Linear equation in two variables:</strong> Can be written in the form ax + by + c = 0, where a, b and c are constants, and a and b are not both zero. Terms such as xy or x² do not belong in a linear equation.</p>
<p><strong>One variable:</strong> x + 5 = 10. Only x is unknown.</p>
<p><strong>Two variables:</strong> x + y = 6. Both x and y are unknown. We need to find a pair of numbers that work together.</p>
<div class="tm-callout tm-info">
<p><strong>Common mistake:</strong> Thinking x + y = 6 means x = 6 and y = 6 separately. It means x plus y together equals 6.</p>
</div>
`,
    vocabulary: ["variable", "equation", "linear equation", "two variables", "constant"],
    workedExamples: [
      {
        title: "Is x + y = 10 an equation in two variables?",
        steps: [
          { text: "Look at the letters: we see x and y.", expected: "two variables" },
          { text: "Both are unknown numbers.", expected: "two unknowns" },
          { text: "There is one equals sign.", expected: "equation" },
          { text: "Conclusion: Yes, it is an equation in two variables.", expected: "Yes" },
        ],
      },
      {
        title: "Is x + 5 = 10 an equation in two variables?",
        steps: [
          { text: "Look at the letters: we see only x. The number 5 is known.", expected: "one variable" },
          { text: "Only one unknown.", expected: "one variable" },
          { text: "Conclusion: No, it is an equation in one variable, not two.", expected: "No" },
        ],
      },
      {
        title: "Two pairs that satisfy x + y = 6",
        steps: [
          { text: "Pair 1: x = 3, y = 3. Check: 3 + 3 = 6.", expected: "6 = 6 ✓" },
          { text: "Pair 2: x = 2, y = 4. Check: 2 + 4 = 6.", expected: "6 = 6 ✓" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Is x + 2y = 8 an equation in two variables?",
        hint: "Count how many different letters appear.",
        answer: "Yes. x and y are both unknown.",
      },
      {
        question: "Is 3x = 12 an equation in two variables?",
        hint: "How many letters do you see?",
        answer: "No. Only x appears. It is an equation in one variable.",
      },
    ],
    independentQuestions: [
      "Write one equation with two variables.",
      "Write one equation with one variable.",
      "Is x − y = 4 an equation in two variables? Yes or No.",
      "Is 5 + 3 = 8 an equation in two variables? Yes or No.",
      "Give two pairs of numbers that satisfy x + y = 6.",
    ],
    answers: [
      "Any equation with x and y, e.g. x + y = 5, 2x − y = 7.",
      "Any equation with one letter, e.g. 3x = 9, y − 4 = 2.",
      "Yes — x and y are both unknown.",
      "No — no variables at all, just numbers.",
      "(3, 3) since 3 + 3 = 6; (2, 4) since 2 + 4 = 6.",
    ],
    commonMistakes: [
      "Thinking x + y = 6 means x = 6 and y = 6 separately.",
      "Confusing 'equation' with 'expression' (no equals sign).",
    ],
    revisionSummary: "An equation in two variables has two unknown letters. A solution is a pair that makes both sides equal.",
    examTypes: ["One-mark: 'Is this an equation in two variables?'", "Two-mark: 'Write an equation and identify variables'"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s2",
    date: "2026-12-06",
    day: "Sun",
    chapter: "Chapter 13",
    topic: "Standard form ax + by + c = 0",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Understanding of equals sign; moving terms",
    objective: "Write a simple equation in standard form and identify a, b, c.",
    explanation: `
<p><strong>Standard form</strong> means every term is on one side and zero is on the other.</p>
<p>For 2x + 3y = 12, subtract 12 from both sides: 2x + 3y − 12 = 0.</p>
<p>Here a = 2, b = 3, c = −12.</p>
<div class="tm-callout tm-info">
<p><strong>Rule:</strong> a and b are not both zero. c can be zero.</p>
</div>
`,
    vocabulary: ["standard form", "constant", "coefficient", "a", "b", "c"],
    workedExamples: [
      {
        title: "Convert x + y = 5 to standard form",
        steps: [
          { text: "Subtract 5 from both sides: x + y − 5 = 0.", expected: "x + y − 5 = 0" },
          { text: "a = 1, b = 1, c = −5.", expected: "a=1, b=1, c=−5" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Convert 3x − 2y = 8 to standard form.",
        hint: "Move the 8 to the left side.",
        answer: "3x − 2y − 8 = 0; a=3, b=−2, c=−8.",
      },
      {
        question: "Convert y = 4 to standard form.",
        hint: "y = 4 means 0x + y = 4. Move 4 to the left.",
        answer: "y − 4 = 0; a=0, b=1, c=−4.",
      },
    ],
    independentQuestions: [
      "Convert 5x + 2y = 20 to standard form.",
      "State a, b, c for x − 4y = 0.",
    ],
    answers: [
      "5x + 2y − 20 = 0; a=5, b=2, c=−20.",
      "x − 4y = 0; a=1, b=−4, c=0.",
    ],
    commonMistakes: ["Forgetting to change the sign when moving terms.", "Thinking c must be non-zero."],
    revisionSummary: "Standard form puts everything on one side: ax + by + c = 0. Identify a, b, c as the coefficients and constant.",
    examTypes: ["One-mark: 'Write in standard form and state a, b, c'"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s3",
    date: "2026-12-07",
    day: "Mon",
    chapter: "Chapter 13",
    topic: "Solution = ordered pair (x, y)",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Substitution into expressions",
    objective: "Understand that a solution is a pair of numbers that makes both sides equal.",
    explanation: `
<p>A <strong>solution</strong> is a pair (x, y) that works.</p>
<p>For x + y = 6, the pair (2, 4) works because 2 + 4 = 6. The pair (3, 3) also works.</p>
<div class="tm-callout tm-warning">
<p><strong>Verification habit:</strong> Always substitute and compare LHS with RHS. Only if they are equal is it a solution.</p>
</div>
`,
    vocabulary: ["solution", "ordered pair", "substitution", "LHS", "RHS"],
    workedExamples: [
      {
        title: "Check (2, 4) for x + y = 6",
        steps: [
          { text: "LHS = 2 + 4 = 6.", expected: "6" },
          { text: "RHS = 6.", expected: "6" },
          { text: "Equal, so it is a solution.", expected: "Yes" },
        ],
      },
      {
        title: "Check (1, 4) for x + y = 6",
        steps: [
          { text: "LHS = 1 + 4 = 5.", expected: "5" },
          { text: "RHS = 6.", expected: "6" },
          { text: "Not equal, so not a solution.", expected: "No" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Is (3, 2) a solution of x + y = 6?",
        hint: "Add 3 + 2 and compare with 6.",
        answer: "3 + 2 = 5 ≠ 6, so No.",
      },
      {
        question: "Is (5, 1) a solution of x + y = 6?",
        hint: "Add 5 + 1 and compare with 6.",
        answer: "5 + 1 = 6 = 6, so Yes.",
      },
    ],
    independentQuestions: [
      "Is (0, 6) a solution of x + y = 6?",
      "Is (2, 5) a solution of x + y = 7?",
      "Is (4, 3) a solution of x + y = 7?",
    ],
    answers: [
      "0 + 6 = 6 = 6, so Yes.",
      "2 + 5 = 7 = 7, so Yes.",
      "4 + 3 = 7 = 7, so Yes.",
    ],
    commonMistakes: ["Declaring a pair a solution without checking LHS = RHS.", "Adding incorrectly."],
    revisionSummary: "A solution pair makes LHS = RHS after substitution. Always check both sides.",
    examTypes: ["One-mark: 'Is (x, y) a solution?'", "Two-mark: 'Check whether a pair is a solution'"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s4",
    date: "2026-12-08",
    day: "Tue",
    chapter: "Chapter 13",
    topic: "Verification habit — LHS = RHS",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Substitution and arithmetic",
    objective: "Always check LHS and RHS separately before declaring a solution.",
    explanation: `
<p>The most important step: after substituting, compare the left-hand side with the right-hand side.</p>
<p>Only if they are equal is it a solution. The number printed in the question does not make every pair work.</p>
<div class="tm-callout tm-error">
<p><strong>Worked example (the student's error):</strong> For 2x + 3y = 12 with (2, 3):<br>
LHS = 2(2) + 3(3) = 4 + 9 = 13.<br>
RHS = 12.<br>
13 ≠ 12, so (2, 3) is NOT a solution.</p>
<p><strong>Contrast:</strong> For (0, 4):<br>
LHS = 2(0) + 3(4) = 0 + 12 = 12.<br>
RHS = 12.<br>
12 = 12, so (0, 4) IS a solution.</p>
</div>
`,
    vocabulary: ["left-hand side", "right-hand side", "verify", "substitute"],
    workedExamples: [
      {
        title: "2x + 3y = 12 with (2, 3)",
        steps: [
          { text: "LHS = 2(2) + 3(3) = 4 + 9 = 13.", expected: "13" },
          { text: "RHS = 12.", expected: "12" },
          { text: "13 ≠ 12, so NOT a solution.", expected: "No" },
        ],
      },
      {
        title: "2x + 3y = 12 with (0, 4)",
        steps: [
          { text: "LHS = 2(0) + 3(4) = 0 + 12 = 12.", expected: "12" },
          { text: "RHS = 12.", expected: "12" },
          { text: "12 = 12, so IS a solution.", expected: "Yes" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Check (1, 5) for 2x + 3y = 12.",
        hint: "LHS = 2(1) + 3(5). Compare with 12.",
        answer: "LHS = 2 + 15 = 17 ≠ 12, so No.",
      },
      {
        question: "Check (3, 2) for 2x + 3y = 12.",
        hint: "LHS = 2(3) + 3(2). Compare with 12.",
        answer: "LHS = 6 + 6 = 12 = 12, so Yes.",
      },
    ],
    independentQuestions: [
      "Check (2, 3) for 3x + y = 12.",
      "Check (0, 12) for 3x + y = 12.",
      "Check (1, 9) for 3x + y = 12.",
    ],
    answers: [
      "3(2) + 3 = 6 + 3 = 9 ≠ 12, so No.",
      "3(0) + 12 = 12 = 12, so Yes.",
      "3(1) + 9 = 12 = 12, so Yes.",
    ],
    commonMistakes: ["Declaring a pair a solution because a number appears in the question.", "Not comparing LHS with RHS."],
    revisionSummary: "Always compare LHS and RHS after substitution. Equal means solution; not equal means not a solution.",
    examTypes: ["Two-mark verification questions"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s5",
    date: "2026-12-09",
    day: "Wed",
    chapter: "Chapter 13",
    topic: "Finding solution pairs by choosing x",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Basic arithmetic; solving simple equations",
    objective: "Find solution pairs by choosing a value for x and solving for y.",
    explanation: `
<p>Pick any number for x, put it in the equation, and work out what y must be.</p>
<p>For 2x + y = 10: if x = 0, then y = 10. If x = 1, then 2 + y = 10, so y = 8.</p>
<div class="tm-callout tm-info">
<p>Every linear equation in two variables has infinitely many solutions — you can keep choosing different x values.</p>
</div>
`,
    vocabulary: ["infinitely many solutions", "substitute", "solve for y"],
    workedExamples: [
      {
        title: "3x + y = 12: choose x = 1",
        steps: [
          { text: "3(1) + y = 12, so 3 + y = 12.", expected: "3 + y = 12" },
          { text: "y = 12 − 3 = 9.", expected: "y = 9" },
          { text: "Pair: (1, 9).", expected: "(1, 9)" },
        ],
      },
      {
        title: "3x + y = 12: choose x = 2",
        steps: [
          { text: "3(2) + y = 12, so 6 + y = 12.", expected: "6 + y = 12" },
          { text: "y = 12 − 6 = 6.", expected: "y = 6" },
          { text: "Pair: (2, 6).", expected: "(2, 6)" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Find two solutions of 2x + y = 10.",
        hint: "Choose x = 0 and x = 1, then solve for y.",
        answer: "(0, 10) and (1, 8).",
      },
      {
        question: "Find two solutions of x + 2y = 8.",
        hint: "Choose x = 0 and x = 2, then solve for y.",
        answer: "(0, 4) and (2, 3).",
      },
    ],
    independentQuestions: [
      "Find three solutions of 3x + y = 12.",
      "Find three solutions of x − y = 2.",
    ],
    answers: [
      "e.g. (1, 9), (2, 6), (3, 3).",
      "e.g. (2, 0), (3, 1), (4, 2).",
    ],
    commonMistakes: ["Not checking that the pair actually satisfies the equation.", "Arithmetic errors in solving for y."],
    revisionSummary: "Choose any x, solve for y, then verify by substitution.",
    examTypes: ["Two-mark: 'Find two solutions'"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s6",
    date: "2026-12-10",
    day: "Thu",
    chapter: "Chapter 13",
    topic: "Word problem — notebook + pen = ₹50",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Simple addition; equation writing",
    objective: "Model a real-world situation as x + y = 50 and give valid combinations.",
    explanation: `
<p>If a notebook and pen together cost ₹50, let notebook = x and pen = y.</p>
<p>Then x + y = 50. Any pair that adds to 50 works: (1, 49), (2, 48), (10, 40).</p>
<div class="tm-callout tm-info">
<p><strong>Key idea:</strong> One equation, two unknowns — many correct answers. Any pair that satisfies the equation is valid.</p>
</div>
`,
    vocabulary: ["word problem", "model", "combinations", "₹"],
    workedExamples: [
      {
        title: "x + y = 50",
        steps: [
          { text: "If x = 25, then y = 25. Check: 25 + 25 = 50.", expected: "50 = 50 ✓" },
          { text: "If x = 10, then y = 40. Check: 10 + 40 = 50.", expected: "50 = 50 ✓" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Write an equation for: pencil + eraser = ₹20. Give two combinations.",
        hint: "Let pencil = x, eraser = y. Then x + y = 20.",
        answer: "x + y = 20; e.g. (5, 15) and (10, 10).",
      },
    ],
    independentQuestions: [
      "Write an equation for: two items cost ₹30 total. Give three combinations.",
    ],
    answers: [
      "x + y = 30; e.g. (10, 20), (15, 15), (5, 25).",
    ],
    commonMistakes: ["Writing only one combination instead of two or three.", "Not writing the equation first."],
    revisionSummary: "Model real situations as equations. Any pair satisfying the equation is a valid answer.",
    examTypes: ["Two-mark word problem"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s7",
    date: "2026-12-11",
    day: "Fri",
    chapter: "Chapter 13",
    topic: "Solving a pair by substitution",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Simple equation solving",
    objective: "Solve x + y = 9 and x − y = 3 by substitution.",
    explanation: `
<p>From x − y = 3, we get x = y + 3.</p>
<p>Put this into x + y = 9: (y + 3) + y = 9, so 2y = 6, y = 3.</p>
<p>Then x = 3 + 3 = 6. Solution: (6, 3).</p>
<p>Check: 6 + 3 = 9 and 6 − 3 = 3. Both work.</p>
`,
    vocabulary: ["substitution", "pair of equations", "simultaneous", "solution"],
    workedExamples: [
      {
        title: "Solve x + y = 7 and x − y = 1",
        steps: [
          { text: "From x − y = 1: x = y + 1.", expected: "x = y + 1" },
          { text: "Substitute: y + 1 + y = 7, so 2y = 6, y = 3.", expected: "y = 3" },
          { text: "x = 3 + 1 = 4. Solution: (4, 3).", expected: "(4, 3)" },
          { text: "Check: 4 + 3 = 7 ✓ and 4 − 3 = 1 ✓.", expected: "Both ✓" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Solve x + y = 8 and x − y = 2.",
        hint: "From x − y = 2: x = y + 2. Substitute into first.",
        answer: "y = 3, x = 5. Solution: (5, 3).",
      },
      {
        question: "Solve x + y = 5 and x − y = 1.",
        hint: "From x − y = 1: x = y + 1. Substitute into first.",
        answer: "y = 2, x = 3. Solution: (3, 2).",
      },
    ],
    independentQuestions: [
      "Solve x + y = 11 and x − y = 3.",
      "Solve x + y = 6 and x − y = 4.",
    ],
    answers: [
      "y = 4, x = 7. Solution: (7, 4).",
      "y = 1, x = 5. Solution: (5, 1).",
    ],
    commonMistakes: ["Sign error when rearranging.", "Forgetting to check both equations."],
    revisionSummary: "Substitute one equation into the other, solve for one variable, then back-substitute. Always check.",
    examTypes: ["Three-mark substitution method"],
    duration: "50 min",
    status: "Introduced",
  },
  {
    id: "s8",
    date: "2026-12-12",
    day: "Sat",
    chapter: "Chapter 13",
    topic: "Light revision — verification + pairs",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "All of Week 1",
    objective: "Consolidate verification habit and pair-finding.",
    explanation: `
<p>No new concept. Review:</p>
<ul>
<li>Always check LHS = RHS.</li>
<li>Practice finding pairs and verifying them.</li>
</ul>
<div class="tm-callout tm-error">
<p><strong>Review the key error:</strong> Is (2, 3) a solution of 2x + 3y = 12?<br>
LHS = 13, RHS = 12, not equal. So NOT a solution.</p>
</div>
`,
    vocabulary: ["verify", "solution pair", "LHS", "RHS"],
    workedExamples: [
      {
        title: "Review: Is (2, 3) a solution of 2x + 3y = 12?",
        steps: [
          { text: "LHS = 2(2) + 3(3) = 4 + 9 = 13.", expected: "13" },
          { text: "RHS = 12.", expected: "12" },
          { text: "13 ≠ 12, so NOT a solution.", expected: "No" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Is (3, −6) a solution of 3x + y = 12?",
        hint: "LHS = 3(3) + (−6) = 9 − 6 = 3. Compare with 12.",
        answer: "3 ≠ 12, so No.",
      },
      {
        question: "Is (0, 12) a solution of 3x + y = 12?",
        hint: "LHS = 3(0) + 12 = 12. Compare with 12.",
        answer: "12 = 12, so Yes.",
      },
    ],
    independentQuestions: [
      "Find two solutions of 2x + y = 10 and verify each.",
      "Find two solutions of x + y = 7 and verify each.",
    ],
    answers: [
      "e.g. (0, 10): 0 + 10 = 10 ✓; (1, 8): 2 + 8 = 10 ✓.",
      "e.g. (0, 7): 0 + 7 = 7 ✓; (1, 6): 1 + 6 = 7 ✓.",
    ],
    commonMistakes: ["Skipping the verification step.", "Arithmetic slips in checking."],
    revisionSummary: "Always check LHS = RHS. Find pairs by choosing x and solving for y.",
    examTypes: ["Mixed one- and two-mark questions"],
    duration: "45 min",
    status: "Introduced",
  },

  // ========================================================================
  // WEEK 2 — Lines and Angles + Probability
  // Units: Geometry (25 marks) + Statistics & Probability (10 marks)
  // ========================================================================

  {
    id: "s9",
    date: "2026-12-13",
    day: "Sun",
    chapter: "Lines and Angles",
    topic: "Angle types and pairs",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Understanding of angles",
    objective: "Identify acute, right, obtuse, straight angles; complementary and supplementary angles.",
    explanation: `
<p>Angles are measured in degrees.</p>
<ul>
<li><strong>Complementary angles</strong> add to 90°.</li>
<li><strong>Supplementary angles</strong> add to 180°.</li>
<li><strong>Angles on a straight line</strong> add to 180°.</li>
<li><strong>Vertically opposite angles</strong> are equal.</li>
</ul>
`,
    vocabulary: ["acute", "right", "obtuse", "straight", "complementary", "supplementary", "vertically opposite"],
    workedExamples: [
      {
        title: "Two angles are complementary. One is 35°.",
        steps: [
          { text: "The other is 90° − 35° = 55°. Check: 35 + 55 = 90.", expected: "55°" },
        ],
      },
      {
        title: "Two angles are supplementary. One is 110°.",
        steps: [
          { text: "The other is 180° − 110° = 70°. Check: 110 + 70 = 180.", expected: "70°" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Find the complement of 40°.",
        hint: "Subtract from 90°.",
        answer: "50°.",
      },
      {
        question: "Find the supplement of 125°.",
        hint: "Subtract from 180°.",
        answer: "55°.",
      },
    ],
    independentQuestions: [
      "Find complement of 28°.",
      "Find supplement of 145°.",
      "If two angles are vertically opposite and one is 65°, what is the other?",
    ],
    answers: ["62°.", "35°.", "65°."],
    commonMistakes: ["Subtracting from the wrong number (90 vs 180).", "Confusing complementary with supplementary."],
    revisionSummary: "Complementary = 90°, supplementary = 180°. Vertically opposite angles are equal.",
    examTypes: ["One-mark: angle pairs", "Two-mark: angle relationships"],
    duration: "35 min",
    status: "Introduced",
  },
  {
    id: "s10",
    date: "2026-12-14",
    day: "Mon",
    chapter: "Lines and Angles",
    topic: "Parallel lines and transversal",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Angle types; straight line",
    objective: "Identify corresponding, alternate interior, co-interior angles when a transversal crosses parallel lines.",
    explanation: `
<p>A <strong>transversal</strong> is a line crossing two parallel lines.</p>
<ul>
<li><strong>Corresponding angles</strong> are equal.</li>
<li><strong>Alternate interior angles</strong> are equal.</li>
<li><strong>Co-interior angles</strong> add to 180°.</li>
</ul>
`,
    vocabulary: ["transversal", "parallel lines", "corresponding angles", "alternate interior angles", "co-interior angles"],
    workedExamples: [
      {
        title: "Two parallel lines crossed by a transversal.",
        steps: [
          { text: "If one corresponding angle is 70°, all corresponding angles are 70°.", expected: "70°" },
          { text: "If one co-interior angle is 110°, the other is 180° − 110° = 70°.", expected: "70°" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "If alternate interior angles are equal and one is 55°, what is the other?",
        hint: "Alternate interior angles are equal.",
        answer: "55°.",
      },
      {
        question: "If corresponding angles are equal and one is 80°, what is the other?",
        hint: "Corresponding angles are equal.",
        answer: "80°.",
      },
    ],
    independentQuestions: [
      "Draw parallel lines with a transversal. Mark one pair of corresponding angles.",
      "Mark one pair of alternate interior angles.",
    ],
    answers: ["Diagram-based. Check: corresponding angles in same position; alternate interior angles on opposite sides of transversal, between parallel lines."],
    commonMistakes: ["Confusing corresponding with alternate interior.", "Forgetting that lines must be parallel."],
    revisionSummary: "Parallel lines + transversal: corresponding equal, alternate interior equal, co-interior add to 180°.",
    examTypes: ["Two-mark: angle relationships"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s11",
    date: "2026-12-15",
    day: "Tue",
    chapter: "Lines and Angles",
    topic: "Angles on a straight line and around a point",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Addition; subtraction",
    objective: "Calculate missing angles on a straight line and around a point.",
    explanation: `
<p><strong>Angles on a straight line</strong> add to 180°.</p>
<p><strong>Angles around a point</strong> add to 360°.</p>
`,
    vocabulary: ["straight line", "around a point", "missing angle"],
    workedExamples: [
      {
        title: "On a straight line, angles are x, 65°, and 45°.",
        steps: [
          { text: "x + 65 + 45 = 180, so x = 180 − 110 = 70°.", expected: "70°" },
        ],
      },
      {
        title: "Around a point, angles are 90°, 120°, x.",
        steps: [
          { text: "x = 360 − 210 = 150°.", expected: "150°" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Three angles on a straight line are 40°, 70°, x. Find x.",
        hint: "x = 180 − (40 + 70).",
        answer: "x = 70°.",
      },
      {
        question: "Four angles around a point are 80°, 100°, 90°, x. Find x.",
        hint: "x = 360 − (80 + 100 + 90).",
        answer: "x = 90°.",
      },
    ],
    independentQuestions: [
      "Two angles on a straight line are 110° and x. Find x.",
      "Three angles around a point are 100°, 110°, 85°. Find the fourth.",
    ],
    answers: ["70°.", "65°."],
    commonMistakes: ["Using 360° for straight line instead of 180°.", "Arithmetic errors."],
    revisionSummary: "Straight line = 180°. Around a point = 360°.",
    examTypes: ["Two-mark: missing angles"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s12",
    date: "2026-12-16",
    day: "Wed",
    chapter: "Probability",
    topic: "Probability scale and equally likely outcomes",
    unit: "Statistics & Probability",
    weightage: "Part of 10 marks",
    prerequisite: "Fractions; counting",
    objective: "Understand probability is between 0 and 1; applies when outcomes are equally likely.",
    explanation: `
<p>Probability measures how likely something is.</p>
<p><strong>0</strong> means impossible. <strong>1</strong> means certain.</p>
<p>P(E) = favourable outcomes / total outcomes, but ONLY when all outcomes are equally likely (fair coin, fair die).</p>
<div class="tm-callout tm-info">
<p>Tossing a fair coin: head or tail, both equally likely. P(head) = 1/2.</p>
<p>Rolling a fair die: 1,2,3,4,5,6 equally likely. P(even) = 3/6 = 1/2.</p>
</div>
`,
    vocabulary: ["probability", "equally likely", "impossible", "certain", "favourable", "total"],
    workedExamples: [
      {
        title: "Tossing a fair coin.",
        steps: [
          { text: "Head or tail, both equally likely.", expected: "2 outcomes" },
          { text: "P(head) = 1/2.", expected: "1/2" },
        ],
      },
      {
        title: "Rolling a fair die.",
        steps: [
          { text: "P(even) = 3/6 = 1/2.", expected: "1/2" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "What is P(getting a number less than 7 on a fair die)?",
        hint: "All 6 numbers are less than 7.",
        answer: "6/6 = 1.",
      },
      {
        question: "What is P(getting 7 on a fair die)?",
        hint: "A die has no 7.",
        answer: "0/6 = 0.",
      },
    ],
    independentQuestions: [
      "P(head in coin toss)?",
      "P(even number on fair die)?",
      "P(red card from well-shuffled deck)?",
    ],
    answers: ["1/2.", "1/2.", "26/52 = 1/2."],
    commonMistakes: ["Forgetting the equally likely condition.", "Counting favourable outcomes incorrectly."],
    revisionSummary: "Probability is between 0 and 1. P(E) = favourable/total for equally likely outcomes.",
    examTypes: ["One-mark: 'Probability range'"],
    duration: "35 min",
    status: "Introduced",
  },
  {
    id: "s13",
    date: "2026-12-17",
    day: "Thu",
    chapter: "Probability",
    topic: "Sample space and events",
    unit: "Statistics & Probability",
    weightage: "Part of 10 marks",
    prerequisite: "Listing outcomes",
    objective: "List all possible outcomes for simple experiments.",
    explanation: `
<p>Sample space is the list of everything that could happen.</p>
<p>For a coin: {head, tail}.</p>
<p>For a die: {1, 2, 3, 4, 5, 6}.</p>
`,
    vocabulary: ["sample space", "event", "outcome"],
    workedExamples: [
      {
        title: "Toss two coins.",
        steps: [
          { text: "Sample space = {HH, HT, TH, TT}.", expected: "4 outcomes" },
          { text: "P(two heads) = 1/4 (only HH out of 4).", expected: "1/4" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "List sample space for tossing a coin twice.",
        hint: "Each coin has 2 outcomes. Total = 2 × 2 = 4.",
        answer: "{HH, HT, TH, TT}.",
      },
      {
        question: "List sample space for rolling a fair die.",
        hint: "Six faces numbered 1 to 6.",
        answer: "{1, 2, 3, 4, 5, 6}.",
      },
    ],
    independentQuestions: [
      "List outcomes for drawing one card from 52 (just state total number).",
    ],
    answers: ["52 outcomes."],
    commonMistakes: ["Missing outcomes in the sample space.", "Confusing event with sample space."],
    revisionSummary: "Sample space = all possible outcomes. Count them to find the total.",
    examTypes: ["Two-mark: sample space"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s14",
    date: "2026-12-17",
    day: "Thu",
    chapter: "Probability",
    topic: "Single-event calculation",
    unit: "Statistics & Probability",
    weightage: "Part of 10 marks",
    prerequisite: "Fractions; division",
    objective: "Calculate P(E) = favourable / total for equally likely outcomes.",
    explanation: `
<p>Count total outcomes. Count favourable outcomes. Divide favourable by total.</p>
<p>Only valid when outcomes are equally likely.</p>
`,
    vocabulary: ["favourable outcomes", "total outcomes", "P(E)"],
    workedExamples: [
      {
        title: "Fair die roll.",
        steps: [
          { text: "Total = 6. Even numbers = 3 (2, 4, 6).", expected: "3/6" },
          { text: "P(even) = 3/6 = 1/2.", expected: "1/2" },
          { text: "P(number > 4) = 2/6 = 1/3 (5 and 6).", expected: "1/3" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "P(odd number on fair die)?",
        hint: "Odd numbers: 1, 3, 5. Total = 6.",
        answer: "3/6 = 1/2.",
      },
      {
        question: "P(number less than 3 on fair die)?",
        hint: "Numbers less than 3: 1, 2.",
        answer: "2/6 = 1/3.",
      },
    ],
    independentQuestions: [
      "P(tail on coin)?",
      "P(number less than 3 on fair die)?",
      "P(king from 52 cards)?",
    ],
    answers: ["1/2.", "1/3.", "4/52 = 1/13."],
    commonMistakes: ["Counting wrong favourable outcomes.", "Forgetting to simplify fractions."],
    revisionSummary: "P(E) = favourable / total. Simplify the fraction.",
    examTypes: ["Two-mark: probability calculation"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s15",
    date: "2026-12-18",
    day: "Fri",
    chapter: "Review",
    topic: "Light revision — Week 2",
    unit: "Review",
    weightage: "Review",
    prerequisite: "Lines and angles; probability",
    objective: "Consolidate angle pairs, parallel lines, probability.",
    explanation: `
<p>No new concept. Review:</p>
<ul>
<li>Complementary/supplementary angles.</li>
<li>Parallel line angle pairs.</li>
<li>P(E) = favourable/total for equally likely outcomes.</li>
</ul>
`,
    vocabulary: ["review", "consolidate"],
    workedExamples: [
      {
        title: "Complement of 50° is 40°.",
        steps: [{ text: "90 − 50 = 40.", expected: "40°" }],
      },
      {
        title: "P(even on fair die) = 1/2.",
        steps: [{ text: "3 even numbers out of 6 = 3/6 = 1/2.", expected: "1/2" }],
      },
    ],
    guidedPractice: [
      {
        question: "Find supplement of 130°.",
        hint: "180 − 130.",
        answer: "50°.",
      },
      {
        question: "P(odd on fair die)?",
        hint: "Odd numbers: 1, 3, 5.",
        answer: "3/6 = 1/2.",
      },
    ],
    independentQuestions: [
      "Find complement of 22°.",
      "Find P(number > 4 on fair die).",
    ],
    answers: ["68°.", "2/6 = 1/3."],
    commonMistakes: ["Mixing up complementary and supplementary.", "Miscounting favourable outcomes."],
    revisionSummary: "Review all Week 2 concepts before moving on.",
    examTypes: ["Mixed one- and two-mark questions"],
    duration: "40 min",
    status: "Introduced",
  },

  // ========================================================================
  // WEEK 3 — Number System + Coordinate Geometry
  // Units: Number System (7 marks) + Coordinate Geometry (4 marks)
  // ========================================================================

  {
    id: "s16",
    date: "2026-12-19",
    day: "Sat",
    chapter: "Number System",
    topic: "Rational vs irrational numbers",
    unit: "Number System",
    weightage: "Part of 7 marks",
    prerequisite: "Fractions; decimals",
    objective: "Classify numbers as rational or irrational.",
    explanation: `
<p><strong>Rational:</strong> can be written as p/q where q ≠ 0. Includes terminating decimals and repeating decimals.</p>
<p><strong>Irrational:</strong> cannot be written as p/q. √2 and √3 are irrational.</p>
`,
    vocabulary: ["rational", "irrational", "p/q", "terminating", "repeating"],
    workedExamples: [
      {
        title: "Is 0.333... rational?",
        steps: [
          { text: "Yes, it equals 1/3.", expected: "Rational" },
        ],
      },
      {
        title: "Is √2 rational?",
        steps: [
          { text: "No, it cannot be written as a fraction.", expected: "Irrational" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Is 5/4 rational?",
        hint: "Already in p/q form.",
        answer: "Yes, rational.",
      },
      {
        question: "Is 0.25 rational?",
        hint: "0.25 = 1/4.",
        answer: "Yes, rational.",
      },
      {
        question: "Is √3 rational?",
        hint: "Cannot be written as p/q.",
        answer: "No, irrational.",
      },
    ],
    independentQuestions: [
      "Is 7/8 rational?",
      "Is 0.125 rational?",
      "Is π rational?",
    ],
    answers: ["Yes.", "Yes.", "No."],
    commonMistakes: ["Thinking all decimals are irrational.", "Confusing π with rational."],
    revisionSummary: "Rational = p/q form. Irrational = cannot be p/q.",
    examTypes: ["One-mark: rational/irrational classification"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s17",
    date: "2026-12-20",
    day: "Sun",
    chapter: "Number System",
    topic: "Proof that √2 is irrational",
    unit: "Number System",
    weightage: "Part of 7 marks",
    prerequisite: "Basic algebra; even/odd numbers",
    objective: "Understand the outline of the √2 irrationality proof.",
    explanation: `
<p>Assume √2 = p/q in lowest terms, with p and q integers and q ≠ 0.</p>
<p>Then p² = 2q², so p² is even, so p is even. Let p = 2k.</p>
<p>Then 2q² = 4k², so q² = 2k², so q is even.</p>
<p>But p and q both even contradicts lowest terms. Hence √2 is irrational.</p>
`,
    vocabulary: ["irrationality proof", "lowest terms", "contradiction"],
    workedExamples: [
      {
        title: "Outline of the proof.",
        steps: [
          { text: "Assume √2 = p/q in lowest terms.", expected: "Assumption" },
          { text: "Square: 2 = p²/q², so p² = 2q².", expected: "p² = 2q²" },
          { text: "p² is even, so p is even. Let p = 2k.", expected: "p = 2k" },
          { text: "4k² = 2q², so q² = 2k², q is even.", expected: "q is even" },
          { text: "Contradiction: both even. Hence √2 is irrational.", expected: "Irrational" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "State the first step of the proof.",
        hint: "Assume √2 = p/q in lowest terms.",
        answer: "Assume √2 = p/q, p and q integers, q ≠ 0, lowest terms.",
      },
      {
        question: "State the contradiction step.",
        hint: "Both p and q are even.",
        answer: "p and q both even, contradicting lowest terms.",
      },
    ],
    independentQuestions: [
      "Explain in writing why √2 cannot be a fraction (2–3 sentences).",
    ],
    answers: ["Assume √2 = p/q lowest terms. Then p² = 2q², so p even, so p = 2k. Then q² = 2k², so q even. Both even — contradiction. Hence irrational."],
    commonMistakes: ["Skipping the lowest terms assumption.", "Not explaining the contradiction clearly."],
    revisionSummary: "√2 is irrational: assuming it's rational leads to a contradiction.",
    examTypes: ["Three-mark proof outline"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s18",
    date: "2026-12-21",
    day: "Mon",
    chapter: "Number System",
    topic: "Proof that √3 is irrational",
    unit: "Number System",
    weightage: "Part of 7 marks",
    prerequisite: "Basic algebra; multiples of 3",
    objective: "Understand the outline of the √3 irrationality proof.",
    explanation: `
<p>Assume √3 = p/q in lowest terms, with p and q integers and q ≠ 0.</p>
<p>Then p² = 3q², so p² is divisible by 3, so p is divisible by 3. Let p = 3k.</p>
<p>Then 3q² = 9k², so q² = 3k², so q is divisible by 3.</p>
<p>Contradiction: both p and q divisible by 3.</p>
`,
    vocabulary: ["divisible by 3", "contradiction", "lowest terms"],
    workedExamples: [
      {
        title: "Outline of the √3 proof.",
        steps: [
          { text: "Assume √3 = p/q in lowest terms.", expected: "Assumption" },
          { text: "Square: 3 = p²/q², so p² = 3q².", expected: "p² = 3q²" },
          { text: "p² divisible by 3, so p divisible by 3. Let p = 3k.", expected: "p = 3k" },
          { text: "9k² = 3q², so q² = 3k², q divisible by 3.", expected: "q divisible by 3" },
          { text: "Contradiction: both divisible by 3. Hence √3 is irrational.", expected: "Irrational" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "State the first step of the √3 proof.",
        hint: "Assume √3 = p/q in lowest terms.",
        answer: "Assume √3 = p/q, p and q integers, q ≠ 0, lowest terms.",
      },
      {
        question: "State the contradiction step.",
        hint: "Both p and q divisible by 3.",
        answer: "p and q both divisible by 3 — contradiction.",
      },
    ],
    independentQuestions: [
      "Explain in one sentence why √3 cannot be written as a fraction.",
    ],
    answers: ["Assume √3 = p/q lowest terms. Then p² = 3q², so p divisible by 3, so p = 3k. Then q² = 3k², so q divisible by 3. Both divisible by 3 — contradiction. Hence irrational."],
    commonMistakes: ["Skipping the lowest terms assumption.", "Not explaining the contradiction clearly."],
    revisionSummary: "√3 is irrational: assuming it's rational leads to a contradiction.",
    examTypes: ["Three-mark proof outline"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s19",
    date: "2026-12-22",
    day: "Tue",
    chapter: "Number System",
    topic: "Number-line representation",
    unit: "Number System",
    weightage: "Part of 7 marks",
    prerequisite: "Fractions; decimals",
    objective: "Represent rational and irrational numbers on the number line.",
    explanation: `
<p>Every real number corresponds to a point on the number line.</p>
<p>Rational numbers like 1/2, 3/4 can be located by dividing intervals.</p>
<p>Irrational numbers like √2 can be located using geometric construction.</p>
`,
    vocabulary: ["number line", "represent", "interval"],
    workedExamples: [
      {
        title: "Locate 3/4 on number line.",
        steps: [
          { text: "Divide interval [0,1] into 4 equal parts, mark 3 parts from 0.", expected: "3/4 marked" },
        ],
      },
      {
        title: "Locate √2 ≈ 1.414.",
        steps: [
          { text: "Between 1 and 2, closer to 1.5.", expected: "√2 marked approximately" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Locate 1/2 on number line.",
        hint: "Midpoint of [0,1].",
        answer: "Halfway between 0 and 1.",
      },
      {
        question: "Locate 5/8 on number line.",
        hint: "Divide [0,1] into 8 parts, mark 5.",
        answer: "5/8 marked.",
      },
    ],
    independentQuestions: [
      "Locate 3/5 on number line.",
      "Locate √2 approximately on number line.",
    ],
    answers: ["3/5 marked between 0 and 1.", "√2 ≈ 1.414 marked between 1 and 2."],
    commonMistakes: ["Miscounting interval divisions.", "Confusing rational and irrational placement."],
    revisionSummary: "Every real number has a point on the number line.",
    examTypes: ["One-mark: number-line representation"],
    duration: "35 min",
    status: "Introduced",
  },
  {
    id: "s20",
    date: "2026-12-23",
    day: "Wed",
    chapter: "Coordinate Geometry",
    topic: "Plotting points; quadrants; collinearity; right-triangle check",
    unit: "Coordinate Geometry",
    weightage: "Part of 4 marks",
    prerequisite: "Number line; negative numbers",
    objective: "Plot points and identify quadrants; check collinearity using distances; check right-angled triangle using converse of Pythagoras.",
    explanation: `
<p>The Cartesian plane has two axes: x-axis (horizontal) and y-axis (vertical).</p>
<p>The point (x, y) means x units right/left and y units up/down.</p>
<p><strong>Quadrants:</strong> I (+,+), II (−,+), III (−,−), IV (+,−).</p>
<p><strong>Collinearity:</strong> Three points are collinear if the largest of the three pairwise distances equals the sum of the other two.</p>
<p><strong>Right-angled triangle:</strong> If the largest squared side length equals the sum of the other two squared lengths.</p>
`,
    vocabulary: ["Cartesian plane", "quadrant", "collinear", "right-angled", "distance"],
    workedExamples: [
      {
        title: "Plot (2, 3).",
        steps: [
          { text: "2 right, 3 up. Quadrant I.", expected: "Quadrant I" },
        ],
      },
      {
        title: "Plot (-3, 4).",
        steps: [
          { text: "3 left, 4 up. Quadrant II.", expected: "Quadrant II" },
        ],
      },
      {
        title: "Right-triangle check: A(0,0), B(3,0), C(0,4).",
        steps: [
          { text: "AB = 3, AC = 4, BC = 5.", expected: "3, 4, 5" },
          { text: "Largest is 5. Check: 3² + 4² = 9 + 16 = 25 = 5².", expected: "25 = 25 ✓" },
          { text: "Right-angled at A.", expected: "Right angle at A" },
        ],
      },
      {
        title: "Collinearity: P(0,0), Q(1,1), R(2,2).",
        steps: [
          { text: "PQ = √((1−0)² + (1−0)²) = √2.", expected: "√2" },
          { text: "QR = √((2−1)² + (2−1)²) = √2.", expected: "√2" },
          { text: "PR = √((2−0)² + (2−0)²) = √8 = 2√2.", expected: "2√2" },
          { text: "PQ + QR = √2 + √2 = 2√2 = PR.", expected: "Collinear" },
          { text: "Therefore P, Q, R are collinear.", expected: "Collinear" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Plot (4, −2) and state quadrant.",
        hint: "4 right, 2 down. x positive, y negative.",
        answer: "Quadrant IV.",
      },
      {
        question: "Check if (0,0), (6,0), (0,8) is right-angled.",
        hint: "Sides: 6, 8, 10. Check 6² + 8² = 10².",
        answer: "36 + 64 = 100 = 10². Yes, right-angled.",
      },
      {
        question: "Check if (0,0), (2,2), (4,4) are collinear.",
        hint: "Distances: √8, √8, √32. Check √8 + √8 = √32.",
        answer: "2√8 = √32. Yes, collinear.",
      },
    ],
    independentQuestions: [
      "Plot (3, 5), (−4, 1), (−2, −3), (5, −4) and state quadrants.",
      "Check if (0,0), (5,0), (0,12) is right-angled.",
      "Check if (0,0), (1,1), (2,2) are collinear.",
    ],
    answers: [
      "(3,5): QI; (−4,1): QII; (−2,−3): QIII; (5,−4): QIV.",
      "5, 12, 13. 25 + 144 = 169 = 13². Yes.",
      "√2, √2, 2√2. √2 + √2 = 2√2. Yes, collinear.",
    ],
    commonMistakes: ["Confusing quadrants (signs of x and y).", "Comparing squared distances instead of actual distances for collinearity."],
    revisionSummary: "Plot by x then y. Collinear: largest distance = sum of other two. Right triangle: largest squared = sum of other squared.",
    examTypes: ["One-mark: quadrant identification", "Two-mark: distance", "Three-mark: collinearity/right triangle"],
    duration: "50 min",
    status: "Introduced",
  },

  // ========================================================================
  // Session 21 — Rest day (25 December)
  // ========================================================================

  // ========================================================================
  // WEEK 4 — Statistics + Circle Geometry
  // Units: Statistics & Probability (10 marks) + Geometry (25 marks)
  // ========================================================================

  {
    id: "s22",
    date: "2026-12-26",
    day: "Sat",
    chapter: "Statistics",
    topic: "Mean, median, mode",
    unit: "Statistics & Probability",
    weightage: "Part of 10 marks",
    prerequisite: "Addition; division; ordering numbers",
    objective: "Calculate mean, median, mode of a small data set.",
    explanation: `
<p><strong>Mean</strong> = sum ÷ count.</p>
<p><strong>Median</strong> = middle value when ordered.</p>
<p><strong>Mode</strong> = most frequent value.</p>
`,
    vocabulary: ["mean", "median", "mode", "data set"],
    workedExamples: [
      {
        title: "Data: 3, 5, 7, 5, 9.",
        steps: [
          { text: "Mean = (3+5+7+5+9)/5 = 29/5 = 5.8.", expected: "5.8" },
          { text: "Ordered: 3, 5, 5, 7, 9. Median = 5.", expected: "5" },
          { text: "Mode = 5 (appears twice).", expected: "5" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Data: 2, 4, 6, 8, 10. Find mean, median, mode.",
        hint: "Mean = 30/5 = 6. Ordered already. Median = 6. No mode.",
        answer: "Mean 6, median 6, no mode.",
      },
      {
        question: "Data: 1, 3, 3, 5, 7. Find mean, median, mode.",
        hint: "Mean = 19/5 = 3.8. Ordered already. Median = 3. Mode = 3.",
        answer: "Mean 3.8, median 3, mode 3.",
      },
    ],
    independentQuestions: [
      "Data: 4, 6, 8, 6, 10. Find mean, median, mode.",
      "Data: 2, 2, 4, 6, 8. Find mean, median, mode.",
    ],
    answers: [
      "Mean 6.8, median 6, mode 6.",
      "Mean 4.4, median 4, mode 2.",
    ],
    commonMistakes: ["Not ordering data before finding median.", "Missing the mode if no repeats."],
    revisionSummary: "Mean = average, median = middle, mode = most frequent.",
    examTypes: ["Three-mark: mean/median/mode"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s23",
    date: "2026-12-27",
    day: "Sun",
    chapter: "Statistics",
    topic: "Weighted mean",
    unit: "Statistics & Probability",
    weightage: "Part of 10 marks",
    prerequisite: "Multiplication; division; addition",
    objective: "Calculate weighted mean = (sum of weight × value) / sum of weights.",
    explanation: `
<p>When different items have different importance (weights), multiply each value by its weight, add them up, and divide by total weight.</p>
<div class="tm-callout tm-info">
<p>Two groups: 10 students average 5, 20 students average 8.<br>
Total = (10×5 + 20×8) / (10+20) = (50 + 160) / 30 = 210 / 30 = 7.</p>
</div>
`,
    vocabulary: ["weighted mean", "weight", "total weight"],
    workedExamples: [
      {
        title: "Two groups: 10 students average 5, 20 students average 8.",
        steps: [
          { text: "Total = (10×5 + 20×8) / (10+20) = 210/30 = 7.", expected: "7" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Weighted mean of 5 items at 4 and 3 items at 6.",
        hint: "(5×4 + 3×6) / (5+3) = (20+18)/8 = 38/8.",
        answer: "4.75.",
      },
      {
        question: "Weighted mean of 2 items at 10 and 4 items at 5.",
        hint: "(2×10 + 4×5) / (2+4) = (20+20)/6 = 40/6.",
        answer: "6.67 (approx).",
      },
    ],
    independentQuestions: [
      "Weighted mean of 3 items at 8 and 5 items at 2.",
      "Weighted mean of 4 items at 7 and 6 items at 3.",
    ],
    answers: [
      "(3×8 + 5×2) / 8 = 34/8 = 4.25.",
      "(4×7 + 6×3) / 10 = 46/10 = 4.6.",
    ],
    commonMistakes: ["Dividing by wrong total weight.", "Multiplying wrong weight with value."],
    revisionSummary: "Weighted mean accounts for different importance of values.",
    examTypes: ["Three-mark weighted mean"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s24",
    date: "2026-12-28",
    day: "Mon",
    chapter: "Statistics",
    topic: "Data collection and graphical representation",
    unit: "Statistics & Probability",
    weightage: "Part of 10 marks",
    prerequisite: "Counting; tables",
    objective: "Understand how data is collected and represented in tables and graphs.",
    explanation: `
<p>Data can be collected by observation or survey.</p>
<p>It can be shown in tables, bar graphs, or pictographs.</p>
<p>A bar graph uses bars of equal width to show frequencies.</p>
`,
    vocabulary: ["data collection", "table", "bar graph", "frequency"],
    workedExamples: [
      {
        title: "Survey: 10 students' favourite fruits.",
        steps: [
          { text: "apple (4), banana (3), orange (3).", expected: "Table and bar graph" },
          { text: "Table shows fruit and frequency.", expected: "Table" },
          { text: "Bar graph has fruits on x-axis, frequency on y-axis.", expected: "Bar graph" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Create a table for: red (5), blue (3), green (2). Draw a simple bar graph.",
        hint: "Three rows: colour and count.",
        answer: "Table: red 5, blue 3, green 2. Bar graph with three bars.",
      },
    ],
    independentQuestions: [
      "Create a table for: math (6), science (4), english (5). Describe what the graph shows.",
    ],
    answers: ["Table: math 6, science 4, english 5. Math has highest frequency, science lowest."],
    commonMistakes: ["Unequal bar widths.", "Missing axis labels."],
    revisionSummary: "Data can be shown in tables or bar graphs. Equal bar widths, labelled axes.",
    examTypes: ["Two-mark: data representation"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s25",
    date: "2026-12-29",
    day: "Tue",
    chapter: "Statistics",
    topic: "Light revision",
    unit: "Statistics",
    weightage: "Review",
    prerequisite: "Week 4 statistics",
    objective: "Consolidate mean, median, mode, weighted mean, data representation.",
    explanation: `
<p>No new concept. Review all statistics concepts from Sessions 22–24.</p>
`,
    vocabulary: ["review", "statistics"],
    workedExamples: [
      {
        title: "Data: 5, 7, 5, 9, 4.",
        steps: [
          { text: "Mean = 30/5 = 6.", expected: "6" },
          { text: "Ordered: 4, 5, 5, 7, 9. Median = 5. Mode = 5.", expected: "5, 5" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Data: 10, 20, 30, 20, 40. Find mean, median, mode.",
        hint: "Mean = 120/5 = 24. Ordered: 10, 20, 20, 30, 40. Median = 20. Mode = 20.",
        answer: "Mean 24, median 20, mode 20.",
      },
    ],
    independentQuestions: [
      "Data: 3, 6, 9, 6, 12. Find mean, median, mode.",
    ],
    answers: ["Mean 7.2, median 6, mode 6."],
    commonMistakes: ["Mixing up mean and median.", "Forgetting to order for median."],
    revisionSummary: "Review: mean, median, mode, weighted mean, data tables and graphs.",
    examTypes: ["Mixed one-, two-, three-mark questions"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s26",
    date: "2026-12-30",
    day: "Wed",
    chapter: "Circle Geometry",
    topic: "Circle vocabulary — radius, diameter, chord, arc",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Basic geometry terms",
    objective: "Identify parts of a circle.",
    explanation: `
<p><strong>Radius:</strong> centre to edge.</p>
<p><strong>Diameter:</strong> across through centre (2 × radius).</p>
<p><strong>Chord:</strong> line joining two points on circle.</p>
<p><strong>Arc:</strong> part of circumference.</p>
`,
    vocabulary: ["radius", "diameter", "chord", "arc", "circumference", "centre"],
    workedExamples: [
      {
        title: "Circle with centre O, radius 7 cm.",
        steps: [
          { text: "Diameter = 14 cm.", expected: "14 cm" },
          { text: "Chord AB joins two points on circumference.", expected: "Chord AB" },
          { text: "Arc AB is the curved part between A and B.", expected: "Arc AB" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Identify radius and diameter in a diagram.",
        hint: "Radius from centre to edge. Diameter across through centre.",
        answer: "Radius: centre to any point on circle. Diameter: through centre, touching both sides.",
      },
      {
        question: "Name a chord in a given circle.",
        hint: "Any line joining two points on the circle.",
        answer: "Any line segment with both endpoints on the circle.",
      },
    ],
    independentQuestions: [
      "Draw a circle and mark centre, radius, diameter, chord, arc.",
    ],
    answers: ["Diagram-based. Check: centre marked, radius from centre to edge, diameter through centre, chord between two circle points, arc as curved part."],
    commonMistakes: ["Confusing radius with diameter (forgetting to halve/double).", "Marking chord outside the circle."],
    revisionSummary: "Radius = centre to edge. Diameter = 2 × radius. Chord = line between two circle points. Arc = curved part.",
    examTypes: ["One-mark vocabulary"],
    duration: "35 min",
    status: "Introduced",
  },
  {
    id: "s27",
    date: "2026-12-31",
    day: "Thu",
    chapter: "Circle Geometry",
    topic: "Circumference and area of circle",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "π usage; squaring numbers",
    objective: "Calculate circumference 2πr and area πr².",
    explanation: `
<p><strong>Circumference</strong> is distance around circle: C = 2πr.</p>
<p><strong>Area</strong> is space inside: A = πr².</p>
<p>Always use radius, not diameter.</p>
`,
    vocabulary: ["circumference", "area", "π", "radius"],
    workedExamples: [
      {
        title: "r = 7 cm, π = 22/7.",
        steps: [
          { text: "C = 2 × 22/7 × 7 = 44 cm.", expected: "44 cm" },
          { text: "A = 22/7 × 7 × 7 = 154 cm².", expected: "154 cm²" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "r = 14 cm: find C and A.",
        hint: "C = 2 × 22/7 × 14 = 88. A = 22/7 × 14 × 14 = 616.",
        answer: "C = 88 cm, A = 616 cm².",
      },
      {
        question: "r = 3.5 cm: find C and A.",
        hint: "C = 2 × 22/7 × 3.5 = 22. A = 22/7 × 3.5 × 3.5 = 38.5.",
        answer: "C = 22 cm, A = 38.5 cm².",
      },
    ],
    independentQuestions: [
      "r = 5 cm (π = 3.14): find C and A.",
      "r = 10 cm: find C and A.",
    ],
    answers: [
      "C = 31.4 cm, A = 78.5 cm².",
      "C = 2 × 22/7 × 10 = 440/7 ≈ 62.86 cm, A = 22/7 × 100 = 2200/7 ≈ 314.29 cm².",
    ],
    commonMistakes: ["Using diameter instead of radius.", "Squaring wrong number."],
    revisionSummary: "C = 2πr, A = πr². Always convert diameter to radius first.",
    examTypes: ["Three-mark circle calculation"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s28",
    date: "2027-01-01",
    day: "Fri",
    chapter: "Circle Geometry",
    topic: "Chords, subtended angles, circumcentre; angle at centre; angles in same segment",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Circle vocabulary",
    objective: "Understand chords, angles subtended at centre and circumference; circumcentre location by triangle type.",
    explanation: `
<p><strong>Equal chords</strong> subtend equal angles at the centre.</p>
<p><strong>Angle at the centre:</strong> The angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle.</p>
<p><strong>Angles in the same segment:</strong> Angles subtended by the same arc at the circumference are equal.</p>
<p><strong>Circumcentre:</strong> equidistant from all vertices. In an acute triangle inside; in a right-angled triangle at midpoint of hypotenuse; in an obtuse triangle outside.</p>
`,
    vocabulary: ["chord", "subtended angle", "circumcentre", "angle at centre", "same segment"],
    workedExamples: [
      {
        title: "∠AOB = 80° at the centre.",
        steps: [
          { text: "Then ∠ACB = 40° at the circumference (half the centre angle).", expected: "40°" },
        ],
      },
      {
        title: "Circumcentre of right triangle.",
        steps: [
          { text: "Vertices A(0,0), B(4,0), C(0,3). Hypotenuse BC midpoint = ((4+0)/2, (0+3)/2) = (2, 1.5).", expected: "(2, 1.5)" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "If centre angle is 100°, what is the angle at circumference?",
        hint: "Half of centre angle.",
        answer: "50°.",
      },
      {
        question: "If one angle subtended by an arc at the circumference is 35°, what is the other angle subtended by the same arc?",
        hint: "Angles in the same segment are equal.",
        answer: "35°.",
      },
    ],
    independentQuestions: [
      "Circumcentre of right triangle with vertices (0,0), (6,0), (0,8).",
      "If the angle at the centre is 100°, what is the angle at the circumference?",
    ],
    answers: [
      "Midpoint of hypotenuse: ((0+6)/2, (0+8)/2) = (3, 4).",
      "50°.",
    ],
    commonMistakes: ["Thinking centre angle equals circumference angle (forgetting to halve).", "Confusing circumcentre with centroid."],
    revisionSummary: "Centre angle = 2 × circumference angle. Same segment angles are equal. Circumcentre position depends on triangle type.",
    examTypes: ["Two-mark: chord and angle properties"],
    duration: "40 min",
    status: "Introduced",
  },

  // ========================================================================
  // WEEK 5 — Quadrilaterals, Triangles, Mensuration Areas
  // Units: Geometry (25 marks) + Mensuration (14 marks)
  // ========================================================================

  {
    id: "s29",
    date: "2027-01-02",
    day: "Sat",
    chapter: "Quadrilaterals",
    topic: "Properties; angle sum 360°",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Angles; triangles",
    objective: "Understand that sum of angles in a quadrilateral is 360°.",
    explanation: `
<p>A quadrilateral has 4 angles.</p>
<p>Drawing a diagonal splits it into 2 triangles. Each triangle has 180°, so 2 × 180° = 360°.</p>
`,
    vocabulary: ["quadrilateral", "angle sum", "diagonal"],
    workedExamples: [
      {
        title: "Quadrilateral with angles 80°, 100°, 90°.",
        steps: [
          { text: "Fourth angle = 360° − (80+100+90) = 360° − 270° = 90°.", expected: "90°" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Three angles of quadrilateral are 70°, 80°, 90°. Find fourth.",
        hint: "360 − (70+80+90).",
        answer: "360 − 240 = 120°.",
      },
      {
        question: "Angles are 60°, 110°, 100°. Find fourth.",
        hint: "360 − (60+110+100).",
        answer: "360 − 270 = 90°.",
      },
    ],
    independentQuestions: [
      "Angles 85°, 95°, 75°. Find fourth.",
      "Angles 100°, 80°, 110°. Find fourth.",
    ],
    answers: ["360 − 255 = 105°.", "360 − 290 = 70°."],
    commonMistakes: ["Using 180° instead of 360°.", "Arithmetic errors."],
    revisionSummary: "Sum of angles in any quadrilateral is 360°.",
    examTypes: ["Two-mark angle sum"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s30",
    date: "2027-01-03",
    day: "Sun",
    chapter: "Quadrilaterals",
    topic: "Parallelogram properties",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Quadrilateral basics",
    objective: "Identify parallelogram properties: opposite sides equal/parallel, diagonals bisect.",
    explanation: `
<p>In a parallelogram, opposite sides are equal and parallel.</p>
<p>Opposite angles are equal. Diagonals bisect each other.</p>
<div class="tm-callout tm-info">
<p>Rectangle, rhombus and square properties are deferred to contingency sessions.</p>
</div>
`,
    vocabulary: ["parallelogram", "opposite sides", "diagonals bisect"],
    workedExamples: [
      {
        title: "Parallelogram ABCD.",
        steps: [
          { text: "AB = CD, BC = AD, ∠A = ∠C, ∠B = ∠D.", expected: "Properties stated" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "State two properties of a parallelogram.",
        hint: "Opposite sides equal; opposite angles equal.",
        answer: "Opposite sides equal and parallel; diagonals bisect each other.",
      },
      {
        question: "Name the quadrilateral with all properties of parallelogram plus equal sides.",
        hint: "All sides equal, parallelogram base.",
        answer: "Rhombus.",
      },
    ],
    independentQuestions: [
      "Draw a parallelogram and label opposite sides.",
      "State which quadrilateral has all sides equal.",
    ],
    answers: ["Diagram-based.", "Rhombus (or square if angles also 90°)."],
    commonMistakes: ["Confusing parallelogram with general quadrilateral.", "Forgetting diagonals bisect."],
    revisionSummary: "Parallelogram: opposite sides equal/parallel, opposite angles equal, diagonals bisect.",
    examTypes: ["Two-mark properties"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s31",
    date: "2027-01-04",
    day: "Mon",
    chapter: "Triangles",
    topic: "Congruence — SAS and SSS criteria with CPCT",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Triangle properties; corresponding parts",
    objective: "Identify congruent triangles using SAS and SSS; apply CPCT.",
    explanation: `
<p><strong>SAS:</strong> two sides and included angle equal → congruent.</p>
<p><strong>SSS:</strong> all three sides equal → congruent.</p>
<p><strong>CPCT:</strong> Corresponding Parts of Congruent Triangles are equal.</p>
`,
    vocabulary: ["SAS", "SSS", "CPCT", "congruent", "corresponding parts"],
    workedExamples: [
      {
        title: "ΔABC and ΔDEF: AB = DE, ∠B = ∠E, BC = EF.",
        steps: [
          { text: "Two sides and included angle equal → congruent by SAS.", expected: "SAS" },
          { text: "AC = DF by CPCT.", expected: "AC = DF" },
        ],
      },
      {
        title: "ΔPQR and ΔXYZ: PQ = XY, QR = YZ, PR = XZ.",
        steps: [
          { text: "All three sides equal → congruent by SSS.", expected: "SSS" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "State which criterion applies: two sides + included angle.",
        hint: "Two sides with the angle between them.",
        answer: "SAS.",
      },
      {
        question: "State which criterion: all three sides.",
        hint: "All three pairs of sides equal.",
        answer: "SSS.",
      },
    ],
    independentQuestions: [
      "Draw two triangles and mark SAS congruence.",
      "Draw two triangles and mark SSS congruence.",
    ],
    answers: ["Diagram-based. Check: two sides and included angle marked equal for SAS; all three sides marked equal for SSS."],
    commonMistakes: ["Confusing included angle with non-included angle.", "Thinking SSA is a valid criterion."],
    revisionSummary: "SAS and SSS prove congruence. CPCT gives corresponding equal parts.",
    examTypes: ["Three-mark congruence proof"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s32",
    date: "2027-01-05",
    day: "Tue",
    chapter: "Triangles",
    topic: "Congruence — ASA, RHS, AAS criteria with CPCT",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Triangle properties; right angles",
    objective: "Identify congruent triangles using ASA, RHS, AAS; apply CPCT.",
    explanation: `
<p><strong>ASA:</strong> two angles and included side equal → congruent.</p>
<p><strong>RHS:</strong> right angle, hypotenuse, side equal → congruent (for right triangles).</p>
<p><strong>AAS:</strong> two angles and non-included side equal → congruent.</p>
<div class="tm-callout tm-info">
<p>Right angles are at C and F. Hypotenuses are AB and DE (opposite the right angles).</p>
</div>
`,
    vocabulary: ["ASA", "RHS", "AAS", "hypotenuse", "congruent"],
    workedExamples: [
      {
        title: "ΔABC and ΔDEF: ∠C = ∠F = 90°, AB = DE (hypotenuse), BC = EF.",
        steps: [
          { text: "Right angle, hypotenuse, side equal → congruent by RHS.", expected: "RHS" },
        ],
      },
      {
        title: "ΔABC and ΔDEF: ∠A = ∠D, AB = DE, ∠B = ∠E.",
        steps: [
          { text: "Two angles and included side equal → congruent by ASA.", expected: "ASA" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "State criterion: two angles + included side.",
        hint: "Side is between the two angles.",
        answer: "ASA.",
      },
      {
        question: "State criterion: right angle + hypotenuse + side.",
        hint: "Right triangle with hypotenuse and one leg equal.",
        answer: "RHS.",
      },
    ],
    independentQuestions: [
      "Draw two triangles and mark ASA congruence.",
      "Draw two right triangles and mark RHS congruence.",
    ],
    answers: ["Diagram-based. Check: ASA has two angles and side between them; RHS has right angle, hypotenuse, and one leg."],
    commonMistakes: ["Confusing ASA with AAS (side position).", "Thinking SSA is valid."],
    revisionSummary: "ASA, RHS, AAS are valid congruence criteria. CPCT applies to all.",
    examTypes: ["Three-mark congruence proof"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s33",
    date: "2027-01-06",
    day: "Wed",
    chapter: "Triangles",
    topic: "Isosceles properties; triangle rigidity; SSA limitation",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Triangle properties; congruence criteria",
    objective: "Understand isosceles triangle properties; know SSA is not a general criterion.",
    explanation: `
<p>In an isosceles triangle, angles opposite equal sides are equal.</p>
<p><strong>Triangle rigidity:</strong> a triangle with fixed side lengths cannot flex.</p>
<p><strong>SSA limitation:</strong> two sides and non-included angle do not guarantee congruence.</p>
`,
    vocabulary: ["isosceles", "triangle rigidity", "SSA limitation"],
    workedExamples: [
      {
        title: "Isosceles triangle ABC with AB = AC.",
        steps: [
          { text: "Then ∠B = ∠C.", expected: "∠B = ∠C" },
          { text: "If ∠A = 40°, then ∠B = ∠C = (180−40)/2 = 70°.", expected: "70°" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "In isosceles triangle with AB = AC and ∠A = 50°, find ∠B and ∠C.",
        hint: "(180 − 50) / 2.",
        answer: "∠B = ∠C = 65°.",
      },
    ],
    independentQuestions: [
      "Draw an isosceles triangle and mark equal angles.",
      "Explain why SSA is not enough to prove congruence.",
    ],
    answers: ["Diagram-based.", "SSA gives two sides and a non-included angle, which can correspond to two different triangles."],
    commonMistakes: ["Thinking all triangles with two equal sides are congruent.", "Assuming SSA works like SAS."],
    revisionSummary: "Isosceles: base angles equal. SSA is not a congruence criterion.",
    examTypes: ["Three-mark: isosceles properties"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s34",
    date: "2027-01-07",
    day: "Thu",
    chapter: "Triangles",
    topic: "Medians, concurrency, 2:1 division",
    unit: "Geometry",
    weightage: "Part of 25 marks",
    prerequisite: "Triangle properties; midpoint",
    objective: "Understand that medians are concurrent and divide in 2:1 ratio.",
    explanation: `
<p>A <strong>median</strong> joins a vertex to the midpoint of the opposite side.</p>
<p>All three medians meet at the <strong>centroid</strong>.</p>
<p>The centroid divides each median in ratio 2:1 (2 parts from vertex, 1 part from midpoint).</p>
`,
    vocabulary: ["median", "centroid", "concurrent", "2:1 ratio"],
    workedExamples: [
      {
        title: "Triangle ABC with median AD.",
        steps: [
          { text: "If centroid G divides AD such that AG = 8 cm, then GD = 4 cm (AG:GD = 2:1).", expected: "4 cm" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "If AG = 6 cm, find GD.",
        hint: "GD = AG / 2.",
        answer: "3 cm.",
      },
      {
        question: "If GD = 5 cm, find AG.",
        hint: "AG = 2 × GD.",
        answer: "10 cm.",
      },
    ],
    independentQuestions: [
      "Draw a triangle and mark one median.",
      "Explain what the centroid is.",
    ],
    answers: ["Diagram-based.", "The point where all three medians meet."],
    commonMistakes: ["Reversing the 2:1 ratio.", "Confusing centroid with other centres."],
    revisionSummary: "Medians meet at centroid. Centroid divides median 2:1 from vertex.",
    examTypes: ["Two-mark: medians"],
    duration: "35 min",
    status: "Introduced",
  },
  {
    id: "s35",
    date: "2027-01-08",
    day: "Fri",
    chapter: "Mensuration",
    topic: "Rectangle and triangle areas",
    unit: "Mensuration",
    weightage: "Part of 14 marks",
    prerequisite: "Multiplication; addition",
    objective: "Calculate rectangle P = 2(l+w), A = l × w; triangle A = ½ × base × height.",
    explanation: `
<p><strong>Perimeter</strong> is distance around: add all sides.</p>
<p><strong>Area</strong> is space inside: length × width.</p>
<p>Perimeter in cm, area in cm².</p>
<p>Triangle area is half of base times height.</p>
`,
    vocabulary: ["perimeter", "area", "base", "height", "cm²"],
    workedExamples: [
      {
        title: "Rectangle l = 8, w = 5.",
        steps: [
          { text: "P = 2(8+5) = 26 cm.", expected: "26 cm" },
          { text: "A = 8 × 5 = 40 cm².", expected: "40 cm²" },
        ],
      },
      {
        title: "Triangle base 12 cm, height 5 cm.",
        steps: [
          { text: "A = ½ × 12 × 5 = 30 cm².", expected: "30 cm²" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Rectangle l = 12, w = 7: find P and A.",
        hint: "P = 2(12+7) = 38. A = 12 × 7 = 84.",
        answer: "P = 38 cm, A = 84 cm².",
      },
      {
        question: "Triangle base 10 cm, height 6 cm: find area.",
        hint: "½ × 10 × 6.",
        answer: "30 cm².",
      },
    ],
    independentQuestions: [
      "Rectangle l = 15, w = 6: find P and A.",
      "Triangle base 15 cm, height 8 cm: find area.",
    ],
    answers: [
      "P = 42 cm, A = 90 cm².",
      "½ × 15 × 8 = 60 cm².",
    ],
    commonMistakes: ["Using diameter instead of radius in circle problems.", "Forgetting square units for area."],
    revisionSummary: "Rectangle: P = 2(l+w), A = lw. Triangle: A = ½bh. Units matter.",
    examTypes: ["Two-mark rectangle/triangle area"],
    duration: "40 min",
    status: "Introduced",
  },

  // ========================================================================
  // WEEK 6 — Mensuration Areas + Volumes + Algebra + Revision
  // Units: Mensuration (14 marks) + Algebra (20 marks)
  // ========================================================================

  {
    id: "s36",
    date: "2027-01-09",
    day: "Sat",
    chapter: "Mensuration",
    topic: "Parallelogram area; Heron's formula",
    unit: "Mensuration",
    weightage: "Part of 14 marks",
    prerequisite: "Multiplication; square roots",
    objective: "Calculate parallelogram area; triangle area from three sides.",
    explanation: `
<p><strong>Parallelogram area</strong> = base × height.</p>
<p><strong>Heron's formula:</strong> s = (a+b+c)/2, then A = √(s(s-a)(s-b)(s-c)).</p>
<p>Use when height is not given but all three sides are known.</p>
`,
    vocabulary: ["parallelogram", "Heron's formula", "semiperimeter"],
    workedExamples: [
      {
        title: "Parallelogram base 10 cm, height 6 cm.",
        steps: [
          { text: "A = 10 × 6 = 60 cm².", expected: "60 cm²" },
        ],
      },
      {
        title: "Heron's sides 5, 6, 7.",
        steps: [
          { text: "s = (5+6+7)/2 = 9.", expected: "s = 9" },
          { text: "A = √(9(9−5)(9−6)(9−7)) = √(9×4×3×2) = √216 = 6√6 cm².", expected: "6√6 cm²" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Parallelogram base 8 cm, height 5 cm: find area.",
        hint: "8 × 5.",
        answer: "40 cm².",
      },
      {
        question: "Heron's sides 3, 4, 5: find area.",
        hint: "s = 6. A = √(6(3)(2)(1)) = √36 = 6.",
        answer: "6 cm².",
      },
    ],
    independentQuestions: [
      "Parallelogram base 12 cm, height 4 cm: find area.",
      "Heron's sides 7, 8, 9: find area.",
    ],
    answers: [
      "48 cm².",
      "s = 12. A = √(12(5)(4)(3)) = √720 = 12√5 cm².",
    ],
    commonMistakes: ["Using slanted side as height in parallelogram.", "Arithmetic errors in Heron's formula."],
    revisionSummary: "Parallelogram: base × height. Heron's: use when only three sides known.",
    examTypes: ["Three-mark Heron's formula"],
    duration: "50 min",
    status: "Introduced",
  },
  {
    id: "s37",
    date: "2027-01-10",
    day: "Sun",
    chapter: "Mensuration",
    topic: "Circle — arc length, sector area",
    unit: "Mensuration",
    weightage: "Part of 14 marks",
    prerequisite: "Circle area formula; fractions",
    objective: "Calculate arc length and sector area.",
    explanation: `
<p><strong>Arc length</strong> = (θ/360) × 2πr.</p>
<p><strong>Sector area</strong> = (θ/360) × πr².</p>
`,
    vocabulary: ["arc length", "sector area", "θ"],
    workedExamples: [
      {
        title: "Circle r = 7, θ = 60°.",
        steps: [
          { text: "Arc length = (60/360) × 2π×7 = (1/6) × 44 = 7.33 cm.", expected: "7.33 cm" },
          { text: "Sector area = (1/6) × 154 = 25.67 cm².", expected: "25.67 cm²" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Arc length r = 14, θ = 90°.",
        hint: "(90/360) × 2π×14 = (1/4) × 88 = 22.",
        answer: "22 cm.",
      },
      {
        question: "Sector area r = 10, θ = 120°.",
        hint: "(120/360) × π×100 = (1/3) × 314.29 ≈ 104.76.",
        answer: "Approx 104.76 cm².",
      },
    ],
    independentQuestions: [
      "Arc length r = 7, θ = 45°.",
      "Sector area r = 7, θ = 90°.",
    ],
    answers: [
      "(45/360) × 44 = 5.5 cm.",
      "(90/360) × 154 = 38.5 cm².",
    ],
    commonMistakes: ["Using degrees instead of fraction of 360.", "Confusing arc length with sector area."],
    revisionSummary: "Arc length and sector area are fractions of circumference and area.",
    examTypes: ["Three-mark: sectors"],
    duration: "45 min",
    status: "Introduced",
  },
  {
    id: "s38",
    date: "2027-01-11",
    day: "Mon",
    chapter: "Mensuration",
    topic: "Cuboid, cube, cylinder — TSA and volume",
    unit: "Mensuration",
    weightage: "Part of 14 marks",
    prerequisite: "Multiplication; squaring; cubing",
    objective: "Calculate TSA and volume of cuboid, cube, cylinder.",
    explanation: `
<p><strong>Cuboid:</strong> TSA = 2(lb + bh + hl), Volume = l × b × h.</p>
<p><strong>Cube:</strong> TSA = 6a², Volume = a³.</p>
<p><strong>Cylinder:</strong> CSA = 2πrh, TSA = 2πr(r+h), V = πr²h.</p>
`,
    vocabulary: ["TSA", "CSA", "volume", "cuboid", "cube", "cylinder"],
    workedExamples: [
      {
        title: "Cuboid 4 × 3 × 2.",
        steps: [
          { text: "TSA = 2(12+6+8) = 52 cm².", expected: "52 cm²" },
          { text: "V = 4×3×2 = 24 cm³.", expected: "24 cm³" },
        ],
      },
      {
        title: "Cylinder r = 3, h = 5.",
        steps: [
          { text: "TSA = 2π×3(3+5) = 48π cm².", expected: "48π cm²" },
          { text: "V = π×9×5 = 45π cm³.", expected: "45π cm³" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Cuboid 5 × 4 × 3: find TSA and V.",
        hint: "TSA = 2(20+12+15) = 94. V = 60.",
        answer: "TSA = 94 cm², V = 60 cm³.",
      },
      {
        question: "Cube side 4: find TSA and V.",
        hint: "TSA = 6×16 = 96. V = 64.",
        answer: "TSA = 96 cm², V = 64 cm³.",
      },
    ],
    independentQuestions: [
      "Cuboid 6 × 5 × 4: find TSA and V.",
      "Cube side 5: find TSA and V.",
      "Cylinder r = 5, h = 10: find TSA and V.",
    ],
    answers: [
      "TSA = 2(30+20+24) = 148 cm², V = 120 cm³.",
      "TSA = 150 cm², V = 125 cm³.",
      "TSA = 2π×5(15) = 150π cm², V = π×25×10 = 250π cm³.",
    ],
    commonMistakes: ["Confusing TSA with CSA.", "Using radius as diameter."],
    revisionSummary: "Know TSA, CSA (cylinder only), and volume formulas. Units: cm² for area, cm³ for volume.",
    examTypes: ["Three-mark cuboid/cube/cylinder"],
    duration: "50 min",
    status: "Introduced",
  },
  {
    id: "s39",
    date: "2027-01-12",
    day: "Tue",
    chapter: "Mensuration",
    topic: "Cone, pyramid, hemisphere",
    unit: "Mensuration",
    weightage: "Part of 14 marks",
    prerequisite: "π usage; squaring; square root",
    objective: "Calculate surface areas and volumes of cone, pyramid, hemisphere.",
    explanation: `
<p><strong>Cone:</strong> l = √(r²+h²), CSA = πrl, TSA = πr(l+r), V = ⅓πr²h.</p>
<p><strong>Pyramid:</strong> V = ⅓ × base area × height; TSA = base area + lateral face areas.</p>
<p><strong>Hemisphere:</strong> CSA = 2πr², TSA = 3πr², V = ⅔πr³.</p>
<div class="tm-callout tm-info">
<p><strong>Slant height</strong> is the height of each triangular face from base edge to apex.</p>
</div>
`,
    vocabulary: ["cone", "pyramid", "hemisphere", "slant height", "TSA", "CSA", "volume"],
    workedExamples: [
      {
        title: "Cone r = 3, h = 4.",
        steps: [
          { text: "l = √(3²+4²) = √25 = 5.", expected: "l = 5" },
          { text: "CSA = π×3×5 = 15π cm².", expected: "15π cm²" },
          { text: "TSA = π×3(5+3) = 24π cm².", expected: "24π cm²" },
          { text: "V = ⅓π×9×4 = 12π cm³.", expected: "12π cm³" },
        ],
      },
      {
        title: "Right square pyramid: base side 6 cm, slant height 5 cm, vertical height 4 cm.",
        steps: [
          { text: "Base area = 6 × 6 = 36 cm².", expected: "36 cm²" },
          { text: "Each triangular face = ½ × 6 × 5 = 15 cm².", expected: "15 cm²" },
          { text: "Four faces = 60 cm².", expected: "60 cm²" },
          { text: "TSA = 36 + 60 = 96 cm².", expected: "96 cm²" },
          { text: "V = ⅓ × 36 × 4 = 48 cm³.", expected: "48 cm³" },
        ],
      },
      {
        title: "Hemisphere r = 3.",
        steps: [
          { text: "CSA = 2π×9 = 18π cm².", expected: "18π cm²" },
          { text: "TSA = 3π×9 = 27π cm².", expected: "27π cm²" },
          { text: "V = ⅔π×27 = 18π cm³.", expected: "18π cm³" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Cone r = 6, h = 8: find l, CSA, TSA, V.",
        hint: "l = √(36+64) = 10. CSA = π×6×10 = 60π. TSA = π×6(10+6) = 96π. V = ⅓π×36×8 = 96π.",
        answer: "l = 10, CSA = 60π, TSA = 96π, V = 96π.",
      },
      {
        question: "Hemisphere r = 4: find CSA, TSA, V.",
        hint: "CSA = 2π×16 = 32π. TSA = 3π×16 = 48π. V = ⅔π×64 = 128π/3.",
        answer: "CSA = 32π, TSA = 48π, V = 128π/3.",
      },
    ],
    independentQuestions: [
      "Cone r = 5, h = 12: find V.",
      "Hemisphere r = 5: find CSA, TSA, V.",
      "Pyramid base side 4 cm, vertical height 3 cm, slant height √13 cm: find TSA and V.",
    ],
    answers: [
      "l = √(25+144) = 13. V = ⅓π×25×12 = 100π cm³.",
      "CSA = 50π, TSA = 75π, V = 250π/3.",
      "Base = 16. Face = ½ × 4 × √13 = 2√13. Four faces = 8√13. TSA = 16 + 8√13. V = ⅓ × 16 × 3 = 16.",
    ],
    commonMistakes: ["Using diameter instead of radius.", "Confusing vertical height with slant height.", "Forgetting to add base area in pyramid TSA."],
    revisionSummary: "Know formulas for all solids. Slant height ≠ vertical height for cones and pyramids.",
    examTypes: ["Three-mark solids"],
    duration: "50 min",
    status: "Introduced",
  },
  {
    id: "s40",
    date: "2027-01-13",
    day: "Wed",
    chapter: "Algebra",
    topic: "Linear polynomials — slope and y-intercept",
    unit: "Algebra",
    weightage: "Part of 20 marks",
    prerequisite: "Basic algebra; simple equations",
    objective: "Identify linear polynomials (degree 1); state slope and y-intercept from y = mx + d.",
    explanation: `
<p>A <strong>linear polynomial</strong> has the form ax + b where the highest power of x is 1.</p>
<p>Its graph is a straight line.</p>
<p><strong>Slope m</strong> tells how steep the line is. <strong>y-intercept d</strong> is where the line crosses the y-axis (x = 0).</p>
<div class="tm-callout tm-info">
<p>Finding zeroes of linear polynomials is not a prescribed CBSE examination competency. Focus on degree, linear form, slope, y-intercept and graphing.</p>
</div>
`,
    vocabulary: ["linear polynomial", "slope", "y-intercept", "degree 1"],
    workedExamples: [
      {
        title: "y = 2x + 3.",
        steps: [
          { text: "Slope = 2, y-intercept = 3.", expected: "m=2, d=3" },
          { text: "Line crosses y-axis at (0, 3) and rises 2 units for every 1 unit right.", expected: "Described" },
        ],
      },
      {
        title: "y = −x + 5.",
        steps: [
          { text: "Slope = −1, y-intercept = 5.", expected: "m=−1, d=5" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Find slope and y-intercept of y = 3x − 4.",
        hint: "m = 3, d = −4.",
        answer: "Slope 3, y-intercept −4.",
      },
      {
        question: "Find slope and y-intercept of y = 6.",
        hint: "y = 0x + 6. Slope 0, y-intercept 6.",
        answer: "Slope 0, y-intercept 6.",
      },
    ],
    independentQuestions: [
      "Slope/y-intercept of y = 4x − 7.",
      "Slope/y-intercept of y = −2x + 1.",
      "Is y = x² + 1 linear? Why or why not?",
    ],
    answers: [
      "Slope 4, y-intercept −7.",
      "Slope −2, y-intercept 1.",
      "No — x² has power 2, not degree 1.",
    ],
    commonMistakes: ["Confusing slope with y-intercept.", "Thinking any equation with x is linear."],
    revisionSummary: "Linear polynomial: degree 1, graph is straight line. y = mx + d gives slope m and y-intercept d directly.",
    examTypes: ["Two-mark: slope and y-intercept"],
    duration: "40 min",
    status: "Introduced",
  },
  {
    id: "s41",
    date: "2027-01-14",
    day: "Thu",
    chapter: "Chapter 13",
    topic: "Verification + brief revision of taught concepts",
    unit: "Review",
    weightage: "Review",
    prerequisite: "Chapter 13 substitution; previously taught formulas",
    objective: "Verify a solution pair using LHS = RHS; recall key formulas from taught topics.",
    explanation: `
<p>No new concepts.</p>
<p><strong>Chapter 13 check:</strong> compare LHS and RHS after substitution.</p>
<p>Briefly revisit: standard form, solution pairs, probability scale, mean/median/mode, circle formulas.</p>
`,
    vocabulary: ["verify", "recall", "LHS", "RHS"],
    workedExamples: [
      {
        title: "Verify: Is (0,4) a solution of 2x+3y=12?",
        steps: [
          { text: "LHS = 0+12 = 12, RHS = 12. Yes.", expected: "Yes" },
        ],
      },
      {
        title: "Recall: P(even on fair die) = 1/2.",
        steps: [
          { text: "3 even numbers out of 6 = 3/6 = 1/2.", expected: "1/2" },
        ],
      },
      {
        title: "Recall: Area of circle r = 7 is 154 cm².",
        steps: [
          { text: "A = 22/7 × 49 = 154.", expected: "154 cm²" },
        ],
      },
    ],
    guidedPractice: [
      {
        question: "Is (3,-6) a solution of 3x+y=12?",
        hint: "LHS = 9 + (−6) = 3. Compare with 12.",
        answer: "3 ≠ 12, so No.",
      },
      {
        question: "Find mean of 4, 6, 8.",
        hint: "18/3.",
        answer: "6.",
      },
      {
        question: "Find area of circle r = 7.",
        hint: "22/7 × 49.",
        answer: "154 cm².",
      },
    ],
    independentQuestions: [
      "Is (0,12) a solution of 3x+y=12?",
      "Find probability of tail on coin.",
    ],
    answers: [
      "0 + 12 = 12 = 12, so Yes.",
      "1/2.",
    ],
    commonMistakes: ["Skipping verification.", "Arithmetic slips in recall."],
    revisionSummary: "End of teaching programme. Review: verify solutions, recall key formulas.",
    examTypes: ["One-mark verification; One-mark formula recall"],
    duration: "35 min",
    status: "Introduced",
  },
];

export const TEACHING_PATH_INFO = {
  totalDays: 41,
  teachingSessions: 40,
  restDaySession: "s21",
  restDayDate: "2026-12-25",
  examDate: "2027-01-15",
  contingencyStart: "2027-01-16",
  contingencyEnd: "2027-01-31",
  startDate: "2026-12-05",
  endDate: "2027-01-14",
};

export function getSessionById(id) {
  return TEACHING_SESSIONS.find((s) => s.id === id);
}

export function getSessionByDate(dateStr) {
  return TEACHING_SESSIONS.find((s) => s.date === dateStr);
}

export function getAllSessions() {
  return [...TEACHING_SESSIONS];
}

export function getRestDay() {
  return TEACHING_SESSIONS.find((s) => s.id === "s21");
}
