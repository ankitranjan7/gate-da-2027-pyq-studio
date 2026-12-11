import type { PracticeQuestion } from '../../types/curriculum'

export interface LeanPrereqNode {
  id: string
  level: 0 | 1 | 2
  title: string
  symbol?: string
  /** Crisp, zero-fluff definition / rule */
  definition: string
  /** Exact formula or key rules to remember */
  formulaOrRules: string[]
  /** One tiny concrete example with real small numbers */
  miniExample: string
  /** Deeper prerequisite node IDs (empty = Level 0 rock-bottom basic!) */
  dependsOn: string[]
}

export interface QuestionPiece {
  /** Exact symbol or phrase copied straight from the question stem (in left-to-right order) */
  piece: string
  /** Plain-English translation assuming zero prior knowledge */
  meaning: string
  /** Clickable prerequisite nodes if the reader wants to unpack this term deeper */
  unpackNodeIds?: string[]
}

export interface LeanRequirement {
  id: string
  label: string
  /** Exact fact/method needed for THIS question */
  whatYouNeed: string
  /** Concrete formula/rule used inside the solution */
  formulaLatex?: string
  /** One tiny numerical sanity example */
  tinyExample: string
  /** Clickable prerequisite nodes if the reader doesn't know an underlying term */
  prereqNodeIds: string[]
}

export interface LeanQuestionEntry {
  questionNumber: number
  subject: string
  question: PracticeQuestion
  /** Step 0: Left-to-right breakdown of every symbol & term in the question itself */
  questionBreakdown: QuestionPiece[]
  /** One-sentence plain-English translation of what we are actually solving for */
  whatWeAreSolvingFor: string
  /** Exact minimal list of things you must know to solve THIS question */
  requirements: LeanRequirement[]
  /** Reusable 3–4 line mental takeaway */
  takeaways: string[]
}

/**
 * Recursive prerequisite nodes for Linear Algebra Q1 — bottom-up to Level 0.
 * Every node is concise (definition + formula/rules + 1 tiny example, zero fluff)
 * and links to deeper nodes until Level 0 (needs nothing prior).
 */
export const LA_Q1_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  'vec-rn': {
    id: 'vec-rn',
    level: 0,
    title: 'Vector in ℝⁿ & Column Notation',
    symbol: '$x = [x_1, x_2, x_3]^T \\in \\mathbb{R}^3$',
    definition:
      'A **vector** in $\\mathbb{R}^n$ is simply an ordered list of $n$ real numbers — geometrically, a point (or arrow from the origin) in $n$-dimensional space. By convention in Linear Algebra, every vector $x$ is written as a **column** of numbers.',
    formulaOrRules: [
      '$\\mathbb{R}$ = all real numbers on a line; $\\mathbb{R}^2$ = flat 2D plane $(x_1, x_2)$; $\\mathbb{R}^3$ = ordinary 3D space $(x_1, x_2, x_3)$.',
      'The **origin** (zero vector) is $\\mathbf{0} = [0, 0, 0]^T$.',
      'Writing $[x_1, x_2, x_3]^T$ saves vertical space — the superscript $^T$ means "flip this horizontal row into a vertical column."',
    ],
    miniExample:
      '$x = \\begin{bmatrix} 3 \\\\ 4 \\\\ 0 \\end{bmatrix} = [3, 4, 0]^T \\in \\mathbb{R}^3$ is the point $3$ units along the $x_1$-axis, $4$ along $x_2$, and $0$ along $x_3$.',
    dependsOn: [],
  },

  'set-notation': {
    id: 'set-notation',
    level: 0,
    title: 'Set-Builder Notation & Intersection (∩)',
    symbol: '$\\{x \\in \\mathbb{R}^3 \\mid \\text{condition}\\},\\; S_1 \\cap S_2$',
    definition:
      'Set-builder notation $\\{x \\in A \\mid \\text{rule}\\}$ means **"the collection of all $x$ from $A$ that pass the rule."** The intersection $S_1 \\cap S_2$ is simply the **overlap** — points belonging to BOTH $S_1$ and $S_2$ at the same time.',
    formulaOrRules: [
      'Read "$\\mid$" aloud as **"such that"** (e.g., $\\{x \\in \\mathbb{R}^3 \\mid x^T x \\le 16\\}$ = "all 3D points such that $x^T x \\le 16$").',
      'Read "$\\in$" aloud as **"belongs to / is inside."**',
      '$S_1 \\cap S_2$ = geometric cross-section where the two shapes meet.',
    ],
    miniExample:
      'If $S_1$ is a solid orange (3D ball) and $S_2$ is a flat knife blade (2D plane), then $S_1 \\cap S_2$ is the flat circular slice of orange touching the blade.',
    dependsOn: [],
  },

  'vector-space': {
    id: 'vector-space',
    level: 0,
    title: 'Vector Space (e.g., ℝ² and ℝ³)',
    symbol: '$V$ (such as $\\mathbb{R}^3$)',
    definition:
      'A **vector space** $V$ is a complete "playground" of vectors where you can **add any two vectors** ($u + v$) and **stretch/shrink/flip any vector by any real number** ($c \\cdot v$), and you ALWAYS stay inside the playground — with a zero vector $\\mathbf{0}$ sitting at the center.',
    formulaOrRules: [
      'The most common vector spaces in GATE DA are $\\mathbb{R}^2$ (all 2D points) and $\\mathbb{R}^3$ (all 3D points).',
      'Core closure rules: for any $u, v \\in V$ and any scalar $c \\in \\mathbb{R}$, both $u + v \\in V$ and $c v \\in V$.',
      'Setting $c = 0$ forces $0 \\cdot v = \\mathbf{0} \\in V$ — every vector space MUST contain the origin $\\mathbf{0}$!',
    ],
    miniExample:
      '$\\mathbb{R}^3$ is a vector space: take $[1, 2, 0]^T$ and $[3, -1, 4]^T$, add them → $[4, 1, 4]^T$ (still in $\\mathbb{R}^3$), multiply by $-2$ → $[-2, -4, 0]^T$ (still in $\\mathbb{R}^3$).',
    dependsOn: ['vec-rn'],
  },

  'dot-product': {
    id: 'dot-product',
    level: 1,
    title: 'Transpose (xᵀ) & Dot Product (xᵀy)',
    symbol: '$x^T y = x_1 y_1 + x_2 y_2 + x_3 y_3$',
    definition:
      'Taking the **transpose** $x^T$ flips a vertical $n \\times 1$ column vector into a horizontal $1 \\times n$ row vector. Multiplying a row $x^T$ by a column $y$ gives the **dot product** $x^T y$: multiply matching coordinates and add them up.',
    formulaOrRules: [
      'For $x = [x_1, x_2, x_3]^T$ and $y = [y_1, y_2, y_3]^T$: $$x^T y = x_1 y_1 + x_2 y_2 + x_3 y_3$$',
      'Special case $y = x$: $$x^T x = x_1^2 + x_2^2 + x_3^2$$ (sum of squares of all coordinates!).',
      'Algebra rules work just like numbers: $x^T y = y^T x$, and $(a u + b v)^T (a u + b v) = a^2(u^T u) + 2ab(u^T v) + b^2(v^T v)$.',
    ],
    miniExample:
      'For $x = [2, -1, 3]^T$: $x^T x = 2^2 + (-1)^2 + 3^2 = 4 + 1 + 9 = 14$.',
    dependsOn: ['vec-rn'],
  },

  'l2-norm': {
    id: 'l2-norm',
    level: 2,
    title: 'Euclidean Length (L₂ Norm ‖x‖₂) & Ball Equation',
    symbol: '$\\|x\\|_2 = \\sqrt{x^T x} = \\sqrt{x_1^2 + x_2^2 + x_3^2}$',
    definition:
      'The **Euclidean length ($L_2$ norm)** $\\|x\\|_2$ is the straight-line distance from the origin $(0,0,0)$ to the point $x$ — literally the 3D Pythagorean theorem! Therefore $x^T x = \\|x\\|_2^2$ is the **squared distance** from the origin.',
    formulaOrRules: [
      '$\\|x\\|_2^2 = x^T x = x_1^2 + x_2^2 + x_3^2$.',
      'All points with $x^T x = R^2$ form the **hollow sphere** of radius $R$ centered at $\\mathbf{0}$.',
      'All points with $x^T x \\le R^2$ form the **solid ball** of radius $R = \\sqrt{R^2}$ centered at $\\mathbf{0}$. Watch out: $x^T x \\le 16$ means $R = \\sqrt{16} = 4$, NOT $16$!',
    ],
    miniExample:
      'Check if $x = [2, 2, 2]^T$ is inside $x^T x \\le 16$: $x^T x = 4 + 4 + 4 = 12 \\le 16$ → YES, its distance from $(0,0,0)$ is $\\sqrt{12} \\approx 3.46 \\le 4$.',
    dependsOn: ['dot-product'],
  },

  subspace: {
    id: 'subspace',
    level: 1,
    title: 'Subspace (A Mini Vector Space Inside ℝ³)',
    symbol: '$\\mathbf{0} \\in S,\\; u+v \\in S,\\; c u \\in S$',
    definition:
      'A **subspace** $S$ of a vector space (like $\\mathbb{R}^3$) is a smaller slice living inside $\\mathbb{R}^3$ that is **still a valid vector space on its own**. The #1 exam consequence: **every subspace MUST contain the origin $\\mathbf{0}$** (because multiplying any vector $v \\in S$ by $c = 0$ forces $0 \\cdot v = \\mathbf{0} \\in S$).',
    formulaOrRules: [
      '**Rule 1 (Origin lock):** $\\mathbf{0} \\in S$ ALWAYS. Any line or plane shifted away from $(0,0,0)$ is NOT a subspace!',
      '**Rule 2 (Closed under addition):** If $u, v \\in S$, then $u + v \\in S$.',
      '**Rule 3 (Closed under scaling):** If $v \\in S$ and $c \\in \\mathbb{R}$, then $c v \\in S$.',
    ],
    miniExample:
      'In $\\mathbb{R}^3$: the plane $z = 0$ passes through $(0,0,0)$ → **subspace**. The plane $z = 2$ misses $(0,0,0)$ → **NOT a subspace**!',
    dependsOn: ['vector-space', 'vec-rn'],
  },

  'span-dim': {
    id: 'span-dim',
    level: 2,
    title: 'Linear Combination, Basis & Dimension',
    symbol: '$x = c_1 v_1 + c_2 v_2,\\; \\dim(S) = 2$',
    definition:
      'A **basis** of a subspace $S$ is a minimal set of non-redundant direction vectors that can reach every point in $S$ via **linear combinations** ($c_1 v_1 + c_2 v_2 + \\dots$). The **dimension** $\\dim(S)$ is simply **how many independent directions (basis vectors) you need**.',
    formulaOrRules: [
      'In $\\mathbb{R}^3$, all subspaces are completely classified by dimension:\n• $\\dim = 0$: just the origin $\\{\\mathbf{0}\\}$\n• $\\dim = 1$: a straight line through $\\mathbf{0}$\n• **$\\dim = 2$: a flat plane through $\\mathbf{0}$**\n• $\\dim = 3$: all of $\\mathbb{R}^3$.',
      'For any $2$-D subspace $S_2$, pick 2 independent basis vectors $\\{v_1, v_2\\}$: every point in $S_2$ is uniquely $x = c_1 v_1 + c_2 v_2$ with $(c_1, c_2) \\in \\mathbb{R}^2$.',
    ],
    miniExample:
      'The $xy$-plane in $\\mathbb{R}^3$ has basis $e_1 = [1,0,0]^T, e_2 = [0,1,0]^T$ (2 vectors → dimension $= 2$). Every point is $c_1 e_1 + c_2 e_2 = [c_1, c_2, 0]^T$.',
    dependsOn: ['subspace', 'vec-rn'],
  },

  orthogonality: {
    id: 'orthogonality',
    level: 1,
    title: 'Orthogonality (Perpendicular Vectors)',
    symbol: '$u \\perp v \\iff u^T v = 0$',
    definition:
      'Two vectors $u$ and $v$ are **orthogonal (perpendicular, $90^\\circ$ apart)** if and only if their dot product equals zero: $u^T v = 0$.',
    formulaOrRules: [
      'Geometric identity: $u^T v = \\|u\\|_2 \\|v\\|_2 \\cos\\theta$. At $\\theta = 90^\\circ$, $\\cos 90^\\circ = 0 \\implies u^T v = 0$.',
      'When $u^T v = 0$, the cross-term $2 c_1 c_2 (u^T v)$ completely vanishes when expanding $(c_1 u + c_2 v)^T (c_1 u + c_2 v)$!',
    ],
    miniExample:
      '$u = [1, 1, 0]^T$ and $v = [1, -1, 0]^T$: $u^T v = 1(1) + 1(-1) + 0(0) = 0$ → perpendicular!',
    dependsOn: ['dot-product'],
  },

  'orthonormal-basis': {
    id: 'orthonormal-basis',
    level: 2,
    title: 'Unit Vector & Orthonormal Basis {q₁, q₂}',
    symbol: '$q_1^T q_1 = 1,\\; q_2^T q_2 = 1,\\; q_1^T q_2 = 0$',
    definition:
      'An **orthonormal basis** $\\{q_1, q_2\\}$ of a 2D plane is just a tilted pair of standard $x, y$ coordinate axes living inside that plane: both vectors have **length $1$** (unit vectors) and sit at **$90^\\circ$** to each other.',
    formulaOrRules: [
      '**Every subspace has an orthonormal basis** (you can always build one via Gram–Schmidt).',
      '**Length & Area Preservation:** For $x = c_1 q_1 + c_2 q_2$, expanding $x^T x$ kills $q_1^T q_2 = 0$ and sets $q_1^T q_1 = q_2^T q_2 = 1$, giving exact $$x^T x = c_1^2 + c_2^2$$',
      'That means measuring distances and areas using coordinates $(c_1, c_2)$ inside the tilted plane $S_2$ is **100% identical** to ordinary flat 2D geometry!',
    ],
    miniExample:
      'Take $q_1 = [\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0]^T$ and $q_2 = [0, 0, 1]^T$. Check: $q_1^T q_1 = \\frac{1}{2}+\\frac{1}{2} = 1$, $q_2^T q_2 = 1$, $q_1^T q_2 = 0$. For $x = 3q_1 + 4q_2$, $x^T x = 3^2 + 4^2 = 25$ immediately!',
    dependsOn: ['l2-norm', 'orthogonality', 'span-dim'],
  },
}

export const LINEAR_ALGEBRA_LEAN_QUESTIONS: LeanQuestionEntry[] = [
  {
    questionNumber: 1,
    subject: 'Linear Algebra',
    question: {
      id: 'm6-c1-q3',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.22',
      year: 2026,
      marks: 1,
      type: 'MCQ',
      stem: 'Let $S_1 = \\{x \\in \\mathbb{R}^3 \\mid x^T x \\le 16\\}$ and let $S_2$ be a $2$-dimensional subspace of $\\mathbb{R}^3$. What is the area of $S_1 \\cap S_2$?',
      options: [
        {
          id: 'A',
          text: '$4\\pi$',
          whyTrueOrFalse: 'False — uses $R = 2$ or confuses $R^2$ with $R$. Here $x^T x \\le 16$ means $R = \\sqrt{16} = 4$.',
        },
        {
          id: 'B',
          text: '$8\\pi$',
          whyTrueOrFalse: 'False — $2\\pi R = 8\\pi$ is the **circumference** (perimeter) of the circle, NOT the area!',
        },
        {
          id: 'C',
          text: '$16\\pi$',
          whyTrueOrFalse:
            'True — $S_2$ is a 2D plane through the origin $(0,0,0)$, slicing a full-radius disk ($R = 4$) out of the ball, with area $\\pi R^2 = \\pi(4)^2 = 16\\pi$.',
        },
        {
          id: 'D',
          text: 'Cannot be determined without knowing the normal vector of $S_2$',
          whyTrueOrFalse:
            'False — because the ball is centered at $(0,0,0)$ and every 2D subspace passes through $(0,0,0)$, every tilt cuts the exact same radius-$4$ disk.',
        },
      ],
      correctOptions: ['C'],
      triggerHint:
        'What 3D shape is $x^T x \\le 16$, and what single point MUST every 2D subspace of $\\mathbb{R}^3$ pass through?',
      intuitiveSolution: [
        '**Step 1 — Decode $S_1$ in explicit coordinates:**\nWrite $x = [x_1, x_2, x_3]^T \\in \\mathbb{R}^3$. Expanding $x^T x$ gives:$$x^T x = x_1^2 + x_2^2 + x_3^2 = \\|x\\|_2^2 \\le 16 = 4^2$$So $S_1$ is a **closed solid 3D ball** of radius $R = \\sqrt{16} = 4$ centered right at the origin $(0, 0, 0)$.',
        '**Step 2 — Pin down $S_2$ using an orthonormal basis:**\nBecause $S_2$ is a $2$-dimensional **subspace** of $\\mathbb{R}^3$, it is a flat plane passing straight through the origin $(0,0,0)$ (since $0 \\cdot v = \\mathbf{0} \\in S_2$). Pick any orthonormal basis $\\{q_1, q_2\\}$ of $S_2$:$$q_1^T q_1 = 1, \\qquad q_2^T q_2 = 1, \\qquad q_1^T q_2 = 0$$Then every point $x \\in S_2$ can be written uniquely as $x = c_1 q_1 + c_2 q_2$ with $(c_1, c_2) \\in \\mathbb{R}^2$.',
        '**Step 3 — Plug $x = c_1 q_1 + c_2 q_2$ into $x^T x \\le 16$ (zero skipped algebra):**\nExpand every term of the dot product:$$\\begin{aligned} x^T x &= (c_1 q_1 + c_2 q_2)^T (c_1 q_1 + c_2 q_2) \\\\ &= c_1^2 (q_1^T q_1) + 2 c_1 c_2 (q_1^T q_2) + c_2^2 (q_2^T q_2) \\\\ &= c_1^2 (1) + 2 c_1 c_2 (0) + c_2^2 (1) \\\\ &= c_1^2 + c_2^2 \\le 16 = 4^2 \\end{aligned}$$The cross-term vanishes and the tilt of $S_2$ completely disappears!',
        '**Step 4 — Compute the 2D area of $S_1 \\cap S_2$:**\nBecause $\\{q_1, q_2\\}$ is orthonormal, the coordinates $(c_1, c_2)$ measure true Euclidean lengths and areas inside the plane $S_2$. Thus $S_1 \\cap S_2$ is an exact 2D disk of radius $R = 4$:$$\\text{Area}(S_1 \\cap S_2) = \\pi R^2 = \\pi (4)^2 = 16\\pi$$Correct answer: **(C) $16\\pi$**.',
      ],
      directShortcutUsed:
        'Centered ball $\\{x : x^T x \\le R^2\\} \\cap$ any 2D subspace (always contains $\\mathbf{0}$) $=$ full disk of radius $R \\implies \\text{Area} = \\pi R^2 = 16\\pi$.',
    },
    questionBreakdown: [
      {
        piece: '$x \\in \\mathbb{R}^3$',
        meaning:
          'Pick a 3D point (column vector) $x = [x_1, x_2, x_3]^T$ living in ordinary 3D space ($\\mathbb{R}^3$, which is a **vector space**).',
        unpackNodeIds: ['vec-rn', 'vector-space'],
      },
      {
        piece: '$S_1 = \\{ \\dots \\mid x^T x \\le 16 \\}$',
        meaning:
          '"$S_1$ is the set of all 3D points **such that** ($\\mid$) $x^T x \\le 16$." Here $x^T x = x_1^2 + x_2^2 + x_3^2$ is the **squared distance** from $(0,0,0)$ — so $S_1$ is a solid 3D ball of radius $\\sqrt{16} = 4$ centered at $(0,0,0)$.',
        unpackNodeIds: ['set-notation', 'dot-product', 'l2-norm'],
      },
      {
        piece: '$S_2$ is a $2$-dimensional subspace of $\\mathbb{R}^3$',
        meaning:
          '"$S_2$ is a flat 2D sheet inside 3D space that obeys the subspace rules" — which forces $S_2$ to pass straight through the origin $(0,0,0)$.',
        unpackNodeIds: ['subspace', 'vector-space', 'span-dim'],
      },
      {
        piece: 'area of $S_1 \\cap S_2$',
        meaning:
          '$\\cap$ means **overlap (intersection)**. We want the **2D area** (in square units) of the flat cross-section where the 3D ball $S_1$ and the flat plane $S_2$ intersect.',
        unpackNodeIds: ['set-notation'],
      },
    ],
    whatWeAreSolvingFor:
      'Take a solid 3D ball of radius $4$ centered at $(0,0,0)$, slice it straight through its center $(0,0,0)$ with ANY flat 2D plane, and find the **area** of the circular flat slice you get.',
    requirements: [
      {
        id: 'req-1',
        label: '1. Recognize $x^T x \\le R^2$ as a Solid Ball Centered at $(0,0,0)$',
        whatYouNeed:
          'Expanding $x^T x = x_1^2 + x_2^2 + x_3^2$ gives the squared distance from the origin. So $x^T x \\le 16$ is a solid 3D ball centered at $(0,0,0)$ with radius $R = \\sqrt{16} = 4$ (NOT $R = 16$).',
        formulaLatex: 'x^T x = x_1^2 + x_2^2 + x_3^2 = \\|x\\|_2^2 \\le R^2 \\implies R = \\sqrt{16} = 4',
        tinyExample:
          'Point $(4, 0, 0)$ sits right on the boundary ($4^2+0^2+0^2 = 16$). Point $(5, 0, 0)$ is outside ($25 > 16$).',
        prereqNodeIds: ['l2-norm', 'dot-product', 'set-notation', 'vec-rn'],
      },
      {
        id: 'req-2',
        label: '2. Know What a "2-Dimensional Subspace of $\\mathbb{R}^3$" Is',
        whatYouNeed:
          'Every subspace MUST contain the origin $\\mathbf{0} = (0,0,0)$. In 3D space, a 2-dimensional subspace is ALWAYS a flat plane passing straight through the exact center $(0,0,0)$ — never a shifted plane.',
        formulaLatex: '0 \\cdot v = \\mathbf{0} \\in S_2 \\quad \\text{and} \\quad \\dim(S_2) = 2 \\implies \\text{plane through } (0,0,0)',
        tinyExample:
          '$x + y + z = 0$ is a 2D subspace (passes through $(0,0,0)$). $x + y + z = 3$ is NOT a subspace (misses $(0,0,0)$).',
        prereqNodeIds: ['span-dim', 'subspace', 'vector-space'],
      },
      {
        id: 'req-3',
        label: '3. Use an Orthonormal Basis $\\{q_1, q_2\\}$ to Turn Any Tilted Plane Into Standard 2D',
        whatYouNeed:
          'Inside ANY 2D plane through the origin, choose 2 perpendicular unit vectors $q_1, q_2$ ($q_1^T q_1 = q_2^T q_2 = 1$, $q_1^T q_2 = 0$). Writing $x = c_1 q_1 + c_2 q_2$ simplifies $x^T x \\le 16$ into $c_1^2 + c_2^2 \\le 4^2$ — proving the tilt of $S_2$ does not change the disk at all!',
        formulaLatex: 'x = c_1 q_1 + c_2 q_2 \\implies x^T x = c_1^2 + c_2^2 \\le 16',
        tinyExample:
          'Slice a solid orange of radius $4\\text{ cm}$ straight through its center at *any* angle — every cut gives a circle of radius $4\\text{ cm}$.',
        prereqNodeIds: ['orthonormal-basis', 'orthogonality', 'l2-norm'],
      },
      {
        id: 'req-4',
        label: '4. Area of a 2D Disk ($\\pi R^2$) vs. Circumference ($2\\pi R$)',
        whatYouNeed:
          'Once you know $S_1 \\cap S_2$ is a 2D disk of radius $R = 4$, compute its **area** $\\pi R^2 = 16\\pi$ (don’t fall for option B’s circumference trap $2\\pi R = 8\\pi$!).',
        formulaLatex: '\\text{Area} = \\pi R^2 = \\pi (4)^2 = 16\\pi \\qquad (\\text{NOT } 2\\pi R = 8\\pi)',
        tinyExample:
          'Radius $R = 4$: Area $= \\pi(4^2) = 16\\pi$; Circumference $= 2\\pi(4) = 8\\pi$.',
        prereqNodeIds: [],
      },
    ],
    takeaways: [
      'Always check if a set is a **subspace** (forced through $(0,0,0)$) vs. a shifted **affine plane** (at distance $d$ from $(0,0,0)$, which would cut a smaller radius $\\sqrt{R^2 - d^2}$).',
      'Watch out for $x^T x \\le 16$: the right-hand side is $R^2$, so take the square root ($R = 4$) before applying $\\pi R^2$ or $2\\pi R$.',
      'Any time a problem asks about a $k$-D subspace and lengths/angles, immediately drop an **orthonormal basis** $\\{q_1, \\dots, q_k\\}$ onto it — all cross-terms die ($q_i^T q_j = 0$) and lengths stay exact.',
    ],
  },
]
