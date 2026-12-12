import type { LeanPrereqNode } from './types'

/**
 * Shared recursive prerequisite graph (bottom-up down to Level 0).
 * Every node is concise (exact definition + rules/formula + 1 tiny example, zero fluff)
 * and links to deeper nodes until Level 0 (needs nothing prior).
 */
export const LEAN_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'vec-rn': {
    id: 'vec-rn',
    level: 0,
    title: 'Vector in ℝⁿ & Column Notation',
    symbol: '$x = [x_1, x_2, x_3]^T \\in \\mathbb{R}^3$',
    definition:
      'A **vector** in $\\mathbb{R}^n$ is simply an ordered list of $n$ real numbers — geometrically, a point (or arrow from the origin) in $n$-dimensional space. By convention in Linear Algebra, every vector $x$ is written as a **column** of numbers.',
    formulaOrRules: [
      '$\\mathbb{R}$ = all real numbers on a line; $\\mathbb{R}^2$ = flat 2D plane $(x_1, x_2)$; $\\mathbb{R}^3$ = ordinary 3D space $(x_1, x_2, x_3)$.',
      'The **origin** (zero vector) is $\\mathbf{0} = [0, 0, 0]^T$. A **non-zero vector** simply means at least one coordinate is $\\neq 0$.',
      'Writing $[x_1, x_2, x_3]^T$ saves vertical space — the superscript $^T$ means "flip this horizontal row into a vertical column."',
    ],
    miniExample:
      '$x = \\begin{bmatrix} 3 \\\\ 4 \\\\ 0 \\end{bmatrix} = [3, 4, 0]^T \\in \\mathbb{R}^3$ is the point $3$ units along $x_1$, $4$ along $x_2$, and $0$ along $x_3$.',
    dependsOn: [],
  },

  'set-notation': {
    id: 'set-notation',
    level: 0,
    title: 'Set-Builder Notation, Subsets (⊆) & Intersection (∩)',
    symbol: '$\\{x \\in \\mathbb{R}^3 \\mid \\text{rule}\\},\\; W \\subseteq \\mathbb{R}^3,\\; S_1 \\cap S_2$',
    definition:
      'Set-builder notation $\\{x \\in A \\mid \\text{rule}\\}$ means **"the collection of all $x$ from $A$ that pass the rule."** A **subset** $W \\subseteq \\mathbb{R}^3$ is just any smaller collection of points picked from $\\mathbb{R}^3$. The **intersection** $S_1 \\cap S_2$ is the overlap belonging to BOTH sets.',
    formulaOrRules: [
      'Read "$\\mid$" aloud as **"such that"** (the condition right after it is the entry filter).',
      'Read "$\\in$" as **"belongs to / is inside"**, and "$\\notin$" as **"is NOT inside."**',
      '$S_1 \\cap S_2$ = geometric cross-section where the two shapes meet.',
    ],
    miniExample:
      '$\\{\\alpha u \\mid \\alpha \\in \\mathbb{R}\\}$ = "pick every real number $\\alpha$ (positive, zero, or negative), multiply by $u$, and collect all resulting vectors."',
    dependsOn: [],
  },

  'scalar-mult': {
    id: 'scalar-mult',
    level: 0,
    title: 'Vector Addition & Scalar Multiplication (c · v)',
    symbol: '$u + v,\\; c \\cdot v \\; (c \\in \\mathbb{R})$',
    definition:
      'A **scalar** is just a single ordinary real number (like $3$, $0$, or $-1$). **Vector addition** adds matching coordinates slot-by-slot. **Scalar multiplication** $c \\cdot v$ multiplies every coordinate of $v$ by $c$ — stretching, shrinking, or flipping the arrow.',
    formulaOrRules: [
      '$c > 1$: stretches arrow longer; $0 < c < 1$: shrinks arrow.',
      '**$c = 0$:** crushes ANY vector straight to the origin: $0 \\cdot v = \\mathbf{0} = [0, 0, 0]^T$.',
      '**$c = -1$:** flips the arrow to the exact opposite direction ($-v$).',
    ],
    miniExample:
      'If $u = [1, 2, 0]^T$: $3u = [3, 6, 0]^T$, $0u = [0, 0, 0]^T$, and $(-1)u = [-1, -2, 0]^T$.',
    dependsOn: ['vec-rn'],
  },

  'vector-space': {
    id: 'vector-space',
    level: 0,
    title: 'Vector Space (e.g., ℝ² and ℝ³)',
    symbol: '$V$ (such as $\\mathbb{R}^3$)',
    definition:
      'A **vector space** $V$ is a complete "playground" of vectors where you can **add any two vectors** ($u + v$) and **multiply any vector by any real number** ($c \\cdot v$, including $0$ and negative numbers), and you ALWAYS stay inside the playground.',
    formulaOrRules: [
      'The most common vector spaces in GATE DA are $\\mathbb{R}^2$ (all 2D points) and $\\mathbb{R}^3$ (all 3D points).',
      'Closure rules: for any $u, v \\in V$ and any scalar $c \\in \\mathbb{R}$, both $u + v \\in V$ and $c v \\in V$.',
      'Setting $c = 0$ forces $0 \\cdot v = \\mathbf{0} \\in V$ — every vector space MUST contain the origin $\\mathbf{0}$!',
    ],
    miniExample:
      '$\\mathbb{R}^3$ is a vector space: $[1, 2, 0]^T + [3, -1, 4]^T = [4, 1, 4]^T \\in \\mathbb{R}^3$, and $(-2)[1, 2, 0]^T = [-2, -4, 0]^T \\in \\mathbb{R}^3$.',
    dependsOn: ['vec-rn', 'scalar-mult'],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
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
      'Linearity rule: $a^T(c_1 x + c_2 y) = c_1(a^T x) + c_2(a^T y)$ — you can distribute a dot product across sums and scalars just like ordinary algebra.',
    ],
    miniExample:
      'For $a = [1, 2, -1]^T$ and $x = [x_1, x_2, x_3]^T$: $a^T x = 1x_1 + 2x_2 - 1x_3 = x_1 + 2x_2 - x_3$.',
    dependsOn: ['vec-rn'],
  },

  subspace: {
    id: 'subspace',
    level: 1,
    title: 'Subspace (The 3 Exact Rules)',
    symbol: '$\\mathbf{0} \\in W,\\; x+y \\in W,\\; c x \\in W$',
    definition:
      'A **subspace** $W$ of $\\mathbb{R}^3$ is a subset living inside $\\mathbb{R}^3$ that is **still a valid vector space on its own**. You test ANY candidate set $W$ with 3 exact checks (or 1 failure instantly kills it!):',
    formulaOrRules: [
      '**Check 1 (Zero Vector / Origin):** Does $\\mathbf{0} = [0, 0, 0]^T$ belong to $W$? If NO → **immediately NOT a subspace!**',
      '**Check 2 (Closed under Addition):** Pick ANY $x, y \\in W$. Is $x + y$ still inside $W$?',
      '**Check 3 (Closed under ALL Real Scaling):** Pick ANY $x \\in W$ and ANY real number $c \\in \\mathbb{R}$ (especially **$c = -1$**!). Is $cx$ still inside $W$?',
      '*(One-line combined test: $W \\neq \\emptyset$ and $c_1 x + c_2 y \\in W$ for all $x, y \\in W$ and $c_1, c_2 \\in \\mathbb{R}$.)*',
    ],
    miniExample:
      'The first quadrant $\\{(x_1, x_2) : x_1 \\ge 0, x_2 \\ge 0\\}$ contains $(0,0)$ and is closed under $+$, YET fails Check 3 because $(1, 0)$ is inside while $(-1)(1, 0) = (-1, 0)$ is outside → **NOT a subspace**!',
    dependsOn: ['vector-space', 'scalar-mult'],
  },

  'span-lincomb': {
    id: 'span-lincomb',
    level: 1,
    title: 'Linear Combination & Span(u, v)',
    symbol: '$\\text{span}(u, v) = \\{\\alpha u + \\beta v \\mid \\alpha, \\beta \\in \\mathbb{R}\\}$',
    definition:
      'A **linear combination** of $u$ and $v$ is any expression $\\alpha u + \\beta v$ formed by scaling $u$ and $v$ by real weights $\\alpha, \\beta$ and adding them. The **span** of $\\{u, v\\}$ is the set of ALL linear combinations using **unrestricted** real weights $\\alpha, \\beta \\in \\mathbb{R}$.',
    formulaOrRules: [
      '**Golden Theorem:** For ANY vectors $u, v \\in \\mathbb{R}^n$, $\\text{span}(u, v)$ is **ALWAYS a subspace** (even if $u$ and $v$ are parallel!).',
      '**Why restricted weights break it:** If weights are forced to be non-negative (like $\\alpha^2, \\beta^2 \\ge 0$), you only get a one-sided wedge/cone — flipping a vector by $c = -1$ kicks you OUT of the set!',
    ],
    miniExample:
      'For $u = [1, 0, 0]^T$ and $v = [0, 1, 0]^T$: $\\text{span}(u, v) = \\{[\\alpha, \\beta, 0]^T\\}$ is the entire $xy$-plane (subspace). With $\\alpha^2, \\beta^2$, you only get the top-right quadrant $x_1 \\ge 0, x_2 \\ge 0$ (NOT a subspace!).',
    dependsOn: ['subspace', 'scalar-mult', 'set-notation'],
  },

  'homogeneous-eq': {
    id: 'homogeneous-eq',
    level: 1,
    title: 'Homogeneous ($a^T x = 0$) vs. Non-Homogeneous ($a^T x = 1$) Equations',
    symbol: '$a_1 x_1 + a_2 x_2 + a_3 x_3 = 0 \\text{ vs. } = 1$',
    definition:
      'A linear equation is called **homogeneous** when the constant on the right-hand side is **$0$** ($a^T x = 0$), and **non-homogeneous** when the right-hand side is **non-zero** ($a^T x = 1$).',
    formulaOrRules: [
      '**Homogeneous ($a^T x = 0$) is ALWAYS a subspace:** Plugging $x = \\mathbf{0}$ gives $a^T \\mathbf{0} = 0$ ✓, and $a^T(c_1 x + c_2 y) = c_1(0) + c_2(0) = 0$ ✓!',
      '**Non-homogeneous ($a^T x = d$ with $d \\neq 0$) is NEVER a subspace:** Plugging $x = \\mathbf{0}$ gives $0 = d$ (FALSE!), so the origin is missing!',
      'Geometrically in $\\mathbb{R}^3$: $a^T x = 0$ is a plane **through the origin**; $a^T x = 1$ is a parallel plane **shifted off the origin**.',
    ],
    miniExample:
      '$x_1 + 2x_2 - x_3 = 0$ passes through $(0,0,0)$ → **subspace**. $x_1 + 2x_2 - x_3 = 1$ gives $0 + 0 - 0 = 0 \\neq 1$ → **NOT a subspace**!',
    dependsOn: ['subspace', 'dot-product'],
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

  // =========================================================================
  // LEVEL 2 — DERIVED TOOLS
  // =========================================================================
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
      'Check if $x = [2, 2, 2]^T$ is inside $x^T x \\le 16$: $x^T x = 4 + 4 + 4 = 12 \\le 16$ → YES, distance is $\\sqrt{12} \\approx 3.46 \\le 4$.',
    dependsOn: ['dot-product'],
  },

  'span-dim': {
    id: 'span-dim',
    level: 2,
    title: 'Basis & Dimension of a Subspace',
    symbol: '$x = c_1 v_1 + c_2 v_2,\\; \\dim(S) = 2$',
    definition:
      'A **basis** of a subspace $S$ is a minimal set of non-redundant direction vectors that spans all of $S$. The **dimension** $\\dim(S)$ is simply **how many independent direction vectors you need**.',
    formulaOrRules: [
      'In $\\mathbb{R}^3$, all subspaces are completely classified by dimension:\n• $\\dim = 0$: just the origin $\\{\\mathbf{0}\\}$\n• $\\dim = 1$: a straight line through $\\mathbf{0}$\n• **$\\dim = 2$: a flat plane through $\\mathbf{0}$**\n• $\\dim = 3$: all of $\\mathbb{R}^3$.',
      'For any $2$-D subspace $S_2$, pick 2 independent basis vectors $\\{v_1, v_2\\}$: every point in $S_2$ is uniquely $x = c_1 v_1 + c_2 v_2$ with $(c_1, c_2) \\in \\mathbb{R}^2$.',
    ],
    miniExample:
      'The $xy$-plane in $\\mathbb{R}^3$ has basis $e_1 = [1,0,0]^T, e_2 = [0,1,0]^T$ (2 vectors → dimension $= 2$).',
    dependsOn: ['span-lincomb', 'subspace'],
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
      'Take $q_1 = [\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0]^T$ and $q_2 = [0, 0, 1]^T$. For $x = 3q_1 + 4q_2$, $x^T x = 3^2 + 4^2 = 25$ immediately!',
    dependsOn: ['l2-norm', 'orthogonality', 'span-dim'],
  },
}
