import type { LeanQuestionGuide } from './types'

/**
 * Linear Algebra Lean Guides — authored one question at a time, connected
 * directly to the real PYQs inside PyqWorkspace by exact PracticeQuestion.id.
 */
export const LINEAR_ALGEBRA_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // Q1: GATE DA 2026 · Q.22 (m6-c1-q3)
  // =========================================================================
  'm6-c1-q3': {
    questionId: 'm6-c1-q3',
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
        id: 'q1-req-1',
        label: '1. Recognize $x^T x \\le R^2$ as a Solid Ball Centered at $(0,0,0)$',
        whatYouNeed:
          'Expanding $x^T x = x_1^2 + x_2^2 + x_3^2$ gives the squared distance from the origin. So $x^T x \\le 16$ is a solid 3D ball centered at $(0,0,0)$ with radius $R = \\sqrt{16} = 4$ (NOT $R = 16$).',
        formulaLatex: 'x^T x = x_1^2 + x_2^2 + x_3^2 = \\|x\\|_2^2 \\le R^2 \\implies R = \\sqrt{16} = 4',
        tinyExample:
          'Point $(4, 0, 0)$ sits right on the boundary ($4^2+0^2+0^2 = 16$). Point $(5, 0, 0)$ is outside ($25 > 16$).',
        prereqNodeIds: ['l2-norm', 'dot-product', 'set-notation', 'vec-rn'],
      },
      {
        id: 'q1-req-2',
        label: '2. Know What a "2-Dimensional Subspace of $\\mathbb{R}^3$" Is',
        whatYouNeed:
          'Every subspace MUST contain the origin $\\mathbf{0} = (0,0,0)$. In 3D space, a 2-dimensional subspace is ALWAYS a flat plane passing straight through the exact center $(0,0,0)$ — never a shifted plane.',
        formulaLatex:
          '0 \\cdot v = \\mathbf{0} \\in S_2 \\quad \\text{and} \\quad \\dim(S_2) = 2 \\implies \\text{plane through } (0,0,0)',
        tinyExample:
          '$x + y + z = 0$ is a 2D subspace (passes through $(0,0,0)$). $x + y + z = 3$ is NOT a subspace (misses $(0,0,0)$).',
        prereqNodeIds: ['span-dim', 'subspace', 'vector-space'],
      },
      {
        id: 'q1-req-3',
        label: '3. Use an Orthonormal Basis $\\{q_1, q_2\\}$ to Turn Any Tilted Plane Into Standard 2D',
        whatYouNeed:
          'Inside ANY 2D plane through the origin, choose 2 perpendicular unit vectors $q_1, q_2$ ($q_1^T q_1 = q_2^T q_2 = 1$, $q_1^T q_2 = 0$). Writing $x = c_1 q_1 + c_2 q_2$ simplifies $x^T x \\le 16$ into $c_1^2 + c_2^2 \\le 4^2$ — proving the tilt of $S_2$ does not change the disk at all!',
        formulaLatex: 'x = c_1 q_1 + c_2 q_2 \\implies x^T x = c_1^2 + c_2^2 \\le 16',
        tinyExample:
          'Slice a solid orange of radius $4\\text{ cm}$ straight through its center at *any* angle — every cut gives a circle of radius $4\\text{ cm}$.',
        prereqNodeIds: ['orthonormal-basis', 'orthogonality', 'l2-norm'],
      },
      {
        id: 'q1-req-4',
        label: '4. Area of a 2D Disk ($\\pi R^2$) vs. Circumference ($2\\pi R$)',
        whatYouNeed:
          'Once you know $S_1 \\cap S_2$ is a 2D disk of radius $R = 4$, compute its **area** $\\pi R^2 = 16\\pi$ (don’t fall for option B’s circumference trap $2\\pi R = 8\\pi$!).',
        formulaLatex: '\\text{Area} = \\pi R^2 = \\pi (4)^2 = 16\\pi \\qquad (\\text{NOT } 2\\pi R = 8\\pi)',
        tinyExample: 'Radius $R = 4$: Area $= \\pi(4^2) = 16\\pi$; Circumference $= 2\\pi(4) = 8\\pi$.',
        prereqNodeIds: [],
      },
    ],
    takeaways: [
      'Always check if a set is a **subspace** (forced through $(0,0,0)$) vs. a shifted **affine plane** (at distance $d$ from $(0,0,0)$, which would cut a smaller radius $\\sqrt{R^2 - d^2}$).',
      'Watch out for $x^T x \\le 16$: the right-hand side is $R^2$, so take the square root ($R = 4$) before applying $\\pi R^2$ or $2\\pi R$.',
      'Any time a problem asks about a $k$-D subspace and lengths/angles, drop an **orthonormal basis** $\\{q_1, \\dots, q_k\\}$ onto it — all cross-terms die ($q_i^T q_j = 0$) and lengths stay exact.',
    ],
  },

  // =========================================================================
  // Q2: GATE DA 2024 · Q.47 (Concept Match) (m6-c1-q4)
  // =========================================================================
  'm6-c1-q4': {
    questionId: 'm6-c1-q4',
    questionBreakdown: [
      {
        piece: '$u, v \\in \\mathbb{R}^3$ be two non-zero vectors',
        meaning:
          'You are handed two fixed 3D arrows $u$ and $v$ that are NOT $[0,0,0]^T$ (e.g., imagine $u = [1,0,0]^T$ and $v = [0,1,0]^T$). Anything true must work for **ALL** possible non-zero choices of $u, v$!',
        unpackNodeIds: ['vec-rn', 'vector-space'],
      },
      {
        piece: 'Which of the following subsets ... is/are subspaces of $\\mathbb{R}^3$?',
        meaning:
          'Notice **"is/are"** (MSQ — one OR MORE options can be right!). Each option defines a subset of 3D points; we test which ones pass all 3 **subspace rules** (contains $\\mathbf{0}$, closed under $+$, closed under scaling by ANY real number $c$, including $c = -1$).',
        unpackNodeIds: ['subspace', 'set-notation'],
      },
      {
        piece: '$\\{\\alpha u + \\beta v \\mid \\alpha, \\beta \\in \\mathbb{R}\\}$ vs. $\\{\\alpha^2 u + \\beta^2 v \\mid \\alpha, \\beta \\in \\mathbb{R}\\}$',
        meaning:
          'Option A mixes $u$ and $v$ with **any** real numbers $\\alpha, \\beta$ (positive, zero, or negative). Option B squares them ($\\alpha^2, \\beta^2$), secretly forcing both weights to be **$\\ge 0$** (non-negative only!).',
        unpackNodeIds: ['span-lincomb', 'scalar-mult'],
      },
      {
        piece: '$x_1 + 2x_2 - x_3 = 0$ vs. $x_1 + 2x_2 - x_3 = 1$',
        meaning:
          'Options C and D collect all 3D points $(x_1, x_2, x_3)^T$ satisfying a flat-plane equation — C equals **$0$** (homogeneous), while D equals **$1$** (non-homogeneous).',
        unpackNodeIds: ['homogeneous-eq', 'dot-product'],
      },
    ],
    whatWeAreSolvingFor:
      'Test all 4 candidate subsets of $\\mathbb{R}^3$ against the 3 subspace rules (origin $\\mathbf{0} \\in W$, addition closure, and negative/real scalar closure) and pick **EVERY** option that is ALWAYS a valid subspace.',
    requirements: [
      {
        id: 'q2-req-1',
        label: '1. The 3-Step Subspace Test (and How One Counterexample Kills an Option)',
        whatYouNeed:
          'A set $W \\subseteq \\mathbb{R}^3$ is a subspace iff: (1) $\\mathbf{0} \\in W$, (2) $x, y \\in W \\implies x + y \\in W$, and (3) $x \\in W, c \\in \\mathbb{R} \\implies cx \\in W$. To **disprove** an option, just find ONE concrete vector $x \\in W$ and ONE scalar (usually $c = -1$) or check $\\mathbf{0} \\notin W$!',
        formulaLatex: 'W \\text{ is a subspace} \\iff \\mathbf{0} \\in W \\;\\text{ and }\\; \\forall x, y \\in W,\\; \\forall c_1, c_2 \\in \\mathbb{R}:\\; c_1 x + c_2 y \\in W',
        tinyExample:
          'Quick killer order: test $\\mathbf{0} \\in W$ first (takes 2 seconds), then test $c = -1$ (negation)!',
        prereqNodeIds: ['subspace', 'scalar-mult', 'vector-space'],
      },
      {
        id: 'q2-req-2',
        label: '2. Unrestricted Span $\\{\\alpha u + \\beta v\\}$ Is ALWAYS a Subspace; Squared Weights $\\alpha^2, \\beta^2 \\ge 0$ Break Negation',
        whatYouNeed:
          'With unrestricted $\\alpha, \\beta \\in \\mathbb{R}$, $c_1(\\alpha_1 u + \\beta_1 v) + c_2(\\alpha_2 u + \\beta_2 v)$ just creates new real weights, so Option A ALWAYS stays inside. With $\\alpha^2, \\beta^2 \\ge 0$ (Option B), pick $u = [1,0,0]^T, v = [0,1,0]^T$: $u$ is inside ($\\alpha=1, \\beta=0$), yet $(-1)u = [-1,0,0]^T$ would need $\\alpha^2 = -1$ (impossible in $\\mathbb{R}$)!',
        formulaLatex: '\\alpha^2 \\ge 0,\\; \\beta^2 \\ge 0 \\implies (-1)u \\notin \\{\\alpha^2 u + \\beta^2 v\\}',
        tinyExample:
          'For $u = [1,0,0]^T, v = [0,1,0]^T$, Option B is only the positive quadrant $x_1 \\ge 0, x_2 \\ge 0$ — multiplying $[1,0,0]^T$ by $-1$ exits the set immediately!',
        prereqNodeIds: ['span-lincomb', 'scalar-mult'],
      },
      {
        id: 'q2-req-3',
        label: '3. Homogeneous Plane ($a^T x = 0$) Is ALWAYS a Subspace; Shifted Plane ($a^T x = 1$) Is NEVER One',
        whatYouNeed:
          'Rewrite $x_1 + 2x_2 - x_3$ as $a^T x$ with $a = [1, 2, -1]^T$. For $= 0$ (Option C): $a^T\\mathbf{0} = 0$ and $a^T(c_1 x + c_2 y) = c_1(0) + c_2(0) = 0$ → ALWAYS a subspace! For $= 1$ (Option D): plugging $\\mathbf{0} = [0,0,0]^T$ gives $0 + 0 - 0 = 0 \\neq 1$ → misses origin → NEVER a subspace!',
        formulaLatex: 'a^T x = 0 \\implies \\text{subspace (passes through } \\mathbf{0}\\text{)} \\qquad | \\qquad a^T x = 1 \\implies \\mathbf{0} \\notin W \\;(\\text{NOT a subspace})',
        tinyExample:
          'Check $(0,0,0)$ in Option D: $0 + 2(0) - 0 = 0 \\neq 1$ → killed in 2 seconds!',
        prereqNodeIds: ['homogeneous-eq', 'dot-product', 'subspace'],
      },
    ],
    takeaways: [
      'Always run the **2-Second Subspace Killer Order**: (1) Plug in $\\mathbf{0} = [0,0,0]^T$ (instantly kills any $= 1$ or non-zero constant), (2) Multiply a test vector by **$c = -1$** (instantly kills squared weights $\\alpha^2$, $|x|$, $\\ge 0$ cones, or $x_1 x_2 \\ge 0$).',
      'For MSQs saying *"for any non-zero $u, v$"*, pick the simplest concrete test vectors $u = [1,0,0]^T, v = [0,1,0]^T$ to see if an option breaks!',
      'Two automatic YES templates in $\\mathbb{R}^n$: (a) unrestricted real spans $\\{\\sum \\alpha_i v_i\\}$, and (b) homogeneous linear systems $Ax = \\mathbf{0}$.',
    ],
  },

  // =========================================================================
  // Q3: GATE DA 2024 · Q.35 (m6-c2-q2)
  // =========================================================================
  'm6-c2-q2': {
    questionId: 'm6-c2-q2',
    questionBreakdown: [
      {
        piece: '$M$ be a $3 \\times 3$ matrix',
        meaning:
          '$M$ is a square grid of real numbers with $3$ horizontal rows and $3$ vertical columns — so matrix powers $M^2$ and determinants $\\det(\\cdot)$ are both well-defined.',
        unpackNodeIds: ['la-matrix-basics'],
      },
      {
        piece: 'third row is equal to the sum of its first and second rows',
        meaning:
          'Writing the rows as $R_1, R_2, R_3$, we are told $R_3 = R_1 + R_2$ — meaning Row $3$ is redundant (**linearly dependent** on Rows $1$ and $2$).',
        unpackNodeIds: ['la-lin-indep', 'la-matrix-basics'],
      },
      {
        piece: '$M^2 + 12M$',
        meaning:
          'A **matrix polynomial**: multiply $M$ by itself ($M^2 = M \\cdot M$), multiply every entry of $M$ by $12$, and add the two $3 \\times 3$ matrices entry-by-entry. Notice there is **no constant $+ cI_3$ term**, so $M$ factors right out!',
        unpackNodeIds: ['la-matrix-mult', 'la-identity-mat', 'la-mat-poly'],
      },
      {
        piece: '$\\det(M^2 + 12M)$',
        meaning:
          'Compute the **determinant** (a single real number) of the resulting $3 \\times 3$ matrix $M^2 + 12M$ — without knowing the actual entries of $M$!',
        unpackNodeIds: ['la-det'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the row dependence $R_3 = R_1 + R_2$ to prove $\\det(M) = 0$, factor $M^2 + 12M = M(M + 12I_3)$, and evaluate $\\det(M^2 + 12M)$ using the determinant product rule.',
    requirements: [
      {
        id: 'm6-c2-q2-req-1',
        label: '1. Dependent Rows ($R_3 = R_1 + R_2$) Force $\\det(M) = 0$',
        whatYouNeed:
          'Subtracting a multiple of one row from another never changes the determinant. Performing $R_3 \\leftarrow R_3 - R_1 - R_2$ turns Row $3$ into $[0, 0, 0]$, and any matrix with an all-zero row has $\\det(M) = 0$.',
        formulaLatex: 'R_3 = R_1 + R_2 \\xrightarrow{R_3 \\leftarrow R_3 - R_1 - R_2} [0, 0, 0] \\implies \\det(M) = 0',
        tinyExample:
          'If $M = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 1 & 0 \\end{bmatrix}$, subtracting $R_1$ and $R_2$ from $R_3$ leaves a zero bottom row $\\implies \\det(M) = 0$.',
        prereqNodeIds: ['la-det', 'la-lin-indep'],
      },
      {
        id: 'm6-c2-q2-req-2',
        label: '2. Factor $M^2 + 12M = M(M + 12I_3)$ Using the Identity Matrix $I_3$',
        whatYouNeed:
          'Rewrite $12M$ as $M(12I_3)$ so you can pull $M$ cleanly out to the left — NEVER write $M(M + 12)$, because you cannot add a scalar $12$ to a $3 \\times 3$ matrix!',
        formulaLatex: 'M^2 + 12M = M \\cdot M + M(12I_3) = M(M + 12I_3)',
        tinyExample:
          'For $2 \\times 2$ matrix $M$: $M^2 + 5M = M(M + 5I_2)$, where $5I_2 = \\begin{bmatrix} 5 & 0 \\\\ 0 & 5 \\end{bmatrix}$.',
        prereqNodeIds: ['la-identity-mat', 'la-matrix-mult', 'la-mat-poly'],
      },
      {
        id: 'm6-c2-q2-req-3',
        label: '3. Apply $\\det(AB) = \\det(A)\\det(B)$ to Kill the Whole Expression',
        whatYouNeed:
          'Determinant multiplies cleanly across square matrix products (NEVER across sums!). Once $\\det(M) = 0$, the product $\\det(M)\\det(M + 12I_3) = 0 \\cdot \\det(M + 12I_3) = 0$ regardless of what $\\det(M + 12I_3)$ is!',
        formulaLatex: '\\det(M^2 + 12M) = \\det(M)\\det(M + 12I_3) = 0 \\cdot \\det(M + 12I_3) = 0',
        tinyExample:
          'Even if $\\det(M + 12I_3) = 999$, multiplying by $\\det(M) = 0$ immediately gives $0$.',
        prereqNodeIds: ['la-det'],
      },
    ],
    takeaways: [
      'Whenever one row (or column) is a linear combination of the others, **immediately lock in $\\det(M) = 0$** (and $\\lambda = 0$ is an eigenvalue).',
      'Any matrix polynomial $p(M)$ with **zero constant term** ($M^2 + 12M$, $M^3 - 5M$) factors out $M$, forcing $\\det(p(M)) = 0$ whenever $\\det(M) = 0$.',
      'Never distribute $\\det$ over addition ($\\det(A + B) \\neq \\det(A) + \\det(B)$) — always **factor first**, then apply $\\det(AB) = \\det(A)\\det(B)$.',
    ],
  },

  // =========================================================================
  // Q4: GATE DA 2025 · Q.13 (m6-c2-q3)
  // =========================================================================
  'm6-c2-q3': {
    questionId: 'm6-c2-q3',
    questionBreakdown: [
      {
        piece: '$A \\in \\mathbb{R}^{n \\times n}$ ($n \\ge 2$)',
        meaning:
          '$A$ is a square $n \\times n$ real matrix (at least $2 \\times 2$), with unknown entries — our answer must hold for **every** such $A$.',
        unpackNodeIds: ['la-matrix-basics'],
      },
      {
        piece: 'sum of entries in each row of $A$ is $1$',
        meaning:
          'For every row $i$, $A_{i1} + A_{i2} + \\cdots + A_{in} = 1$. In matrix-vector language, multiplying $A$ by the all-ones vector $\\mathbf{1} = [1, 1, \\dots, 1]^T$ reproduces $\\mathbf{1}$: **$A\\mathbf{1} = \\mathbf{1}$**!',
        unpackNodeIds: ['la-identity-mat', 'la-matrix-mult', 'la-eigen'],
      },
      {
        piece: '$B = A^3 - 2A^2 + A$',
        meaning:
          'Build a new $n \\times n$ matrix $B$ by plugging $A$ into the polynomial $p(\\lambda) = \\lambda^3 - 2\\lambda^2 + \\lambda$.',
        unpackNodeIds: ['la-mat-poly', 'la-matrix-mult'],
      },
      {
        piece: 'How many solutions does the system $Bx = 0$ have?',
        meaning:
          'Count how many vectors $x \\in \\mathbb{R}^n$ sit in the **null space** $N(B)$ (get crushed to $\\mathbf{0}$ by $B$). A homogeneous real system can ONLY have **$1$ solution** ($x = \\mathbf{0}$ only) or **$\\infty$ solutions**!',
        unpackNodeIds: ['homogeneous-eq', 'la-null-col-space', 'la-linear-sys'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the built-in row-sum vector $\\mathbf{1} \\neq \\mathbf{0}$ (where $A\\mathbf{1} = \\mathbf{1}$) to check whether $B\\mathbf{1} = \\mathbf{0}$, which immediately decides if $Bx = \\mathbf{0}$ has $1$ or infinitely many solutions.',
    requirements: [
      {
        id: 'm6-c2-q3-req-1',
        label: '1. Equal Row Sums ($= s$) Automatically Give $A\\mathbf{1} = s\\mathbf{1}$',
        whatYouNeed:
          'Multiplying any matrix $A$ by $\\mathbf{1} = [1, \\dots, 1]^T$ literally sums each row of $A$. Since every row sums to $1$, we get $A\\mathbf{1} = 1 \\cdot \\mathbf{1} = \\mathbf{1}$ (a free eigenpair with $\\lambda = 1$ and $v = \\mathbf{1} \\neq \\mathbf{0}$!).',
        formulaLatex: '(A\\mathbf{1})_i = \\sum_{j=1}^n A_{ij} \\cdot 1 = 1 \\implies A\\mathbf{1} = \\mathbf{1}',
        tinyExample:
          'For $A = \\begin{bmatrix} 0.2 & 0.8 \\\\ 0.6 & 0.4 \\end{bmatrix}$, $A\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 0.2 + 0.8 \\\\ 0.6 + 0.4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$.',
        prereqNodeIds: ['la-identity-mat', 'la-matrix-mult', 'la-eigen'],
      },
      {
        id: 'm6-c2-q3-req-2',
        label: '2. Pass $\\mathbf{1}$ Through the Matrix Polynomial $B = A^3 - 2A^2 + A$',
        whatYouNeed:
          'Since $A\\mathbf{1} = \\mathbf{1}$, applying $A$ again gives $A^2\\mathbf{1} = A(A\\mathbf{1}) = \\mathbf{1}$ and $A^3\\mathbf{1} = \\mathbf{1}$. Plugging into $B$ gives $B\\mathbf{1} = \\mathbf{1} - 2\\mathbf{1} + \\mathbf{1} = \\mathbf{0}$!',
        formulaLatex: 'B\\mathbf{1} = A^3\\mathbf{1} - 2A^2\\mathbf{1} + A\\mathbf{1} = (1 - 2 + 1)\\mathbf{1} = \\mathbf{0}',
        tinyExample:
          'In general, if $Av = \\lambda v$, then $(A^3 - 2A^2 + A)v = (\\lambda^3 - 2\\lambda^2 + \\lambda)v$; at $\\lambda = 1$, $1 - 2 + 1 = 0$.',
        prereqNodeIds: ['la-mat-poly', 'la-eigen'],
      },
      {
        id: 'm6-c2-q3-req-3',
        label: '3. One Non-Zero Solution to $Bx = \\mathbf{0}$ Guarantees Infinitely Many Solutions',
        whatYouNeed:
          'Because $N(B)$ is a subspace and $\\mathbf{1} \\neq \\mathbf{0}$ satisfies $B\\mathbf{1} = \\mathbf{0}$, EVERY real scalar multiple $x = c\\mathbf{1}$ ($c \\in \\mathbb{R}$) also satisfies $B(c\\mathbf{1}) = c(B\\mathbf{1}) = \\mathbf{0}$ — giving infinitely many solutions!',
        formulaLatex: '\\mathbf{1} \\neq \\mathbf{0} \\text{ and } B\\mathbf{1} = \\mathbf{0} \\implies B(c\\mathbf{1}) = \\mathbf{0} \\;\\forall c \\in \\mathbb{R} \\;(\\infty \\text{ solutions})',
        tinyExample:
          'Since $\\mathbf{1} = [1, 1]^T$ solves $Bx = \\mathbf{0}$, so do $2\\mathbf{1} = [2, 2]^T$, $-7\\mathbf{1} = [-7, -7]^T$, and all $c\\mathbf{1}$.',
        prereqNodeIds: ['la-null-col-space', 'homogeneous-eq', 'la-linear-sys'],
      },
    ],
    takeaways: [
      'Spot the **Row-Sum Trigger**: whenever every row of $A$ sums to $s$, instantly write down $A\\mathbf{1} = s\\mathbf{1}$ ($\\lambda = s$, eigenvector $\\mathbf{1} \\neq \\mathbf{0}$).',
      'For any matrix polynomial $B = p(A)$, test $p(s)$ immediately: if $p(s) = 0$, then $B\\mathbf{1} = \\mathbf{0}$ and $B$ is guaranteed singular!',
      'A homogeneous linear system $Bx = \\mathbf{0}$ over $\\mathbb{R}$ can **NEVER** have $0$ solutions (since $x = \\mathbf{0}$ always works) and can ONLY have $1$ or $\\infty$ solutions.',
    ],
  },

  // =========================================================================
  // Q5: GATE DA 2025 · Q.38 (m6-c2-q4)
  // =========================================================================
  'm6-c2-q4': {
    questionId: 'm6-c2-q4',
    questionBreakdown: [
      {
        piece: '$\\{x_1, x_2, \\dots, x_n\\} \\subset \\mathbb{R}^n$ be a set of $n$ linearly independent vectors',
        meaning:
          'You have $n$ column vectors in $n$-dimensional space with ZERO redundancy — stacking them into an $n \\times n$ matrix $X = [x_1 \\; \\cdots \\; x_n]$ makes $X$ square and **invertible** ($Xc = \\mathbf{0} \\implies c = \\mathbf{0}$). Note: independent does **NOT** mean perpendicular or unit length!',
        unpackNodeIds: ['vec-rn', 'la-lin-indep', 'la-invertible'],
      },
      {
        piece: '$n \\times n$ matrix $A$ with entries $A_{ij} = x_i^T x_j$',
        meaning:
          'Entry $(i, j)$ of $A$ is the **dot product** between vector $x_i$ and vector $x_j$. Recognizing this pattern packs the entire matrix into one compact product: **$A = X^T X$** (the **Gram matrix**)!',
        unpackNodeIds: ['dot-product', 'la-gram', 'la-matrix-mult'],
      },
      {
        piece: 'Which of the following statements is ALWAYS true?',
        meaning:
          'Pick the one property guaranteed for **EVERY** linearly independent set $\\{x_1, \\dots, x_n\\}$ — and kill false options (like orthogonal or $\\det < 0$) using a tiny $2 \\times 2$ non-orthogonal counterexample!',
        unpackNodeIds: ['la-invertible', 'la-orthog-mat', 'la-det'],
      },
    ],
    whatWeAreSolvingFor:
      'Rewrite the dot-product matrix $A_{ij} = x_i^T x_j$ as $A = X^T X$ and prove that linear independence of $\\{x_1, \\dots, x_n\\}$ ALWAYS forces $A$ to be invertible with $\\det(A) = (\\det X)^2 > 0$.',
    requirements: [
      {
        id: 'm6-c2-q4-req-1',
        label: '1. Spot the Gram Matrix Factorization $A_{ij} = x_i^T x_j \\iff A = X^T X$',
        whatYouNeed:
          'Stack the $n$ vectors as columns of $X = [x_1 \\; \\cdots \\; x_n] \\in \\mathbb{R}^{n \\times n}$. Then row $i$ of $X^T$ is $x_i^T$ and column $j$ of $X$ is $x_j$, so $(X^T X)_{ij} = x_i^T x_j = A_{ij}$.',
        formulaLatex: 'X = [x_1 \\; x_2 \\; \\cdots \\; x_n] \\implies (X^T X)_{ij} = x_i^T x_j = A_{ij} \\implies A = X^T X',
        tinyExample:
          'For $x_1 = [1, 0]^T, x_2 = [1, 1]^T$: $X = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$, so $A = X^T X = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$.',
        prereqNodeIds: ['la-gram', 'la-matrix-mult', 'dot-product'],
      },
      {
        id: 'm6-c2-q4-req-2',
        label: '2. Prove $A = X^T X$ Is Invertible with $\\det(A) = (\\det X)^2 > 0$',
        whatYouNeed:
          'If $Ac = \\mathbf{0}$, then $0 = c^T X^T X c = \\|Xc\\|_2^2 \\implies Xc = \\mathbf{0} \\implies c = \\mathbf{0}$ (by linear independence!). So $N(A) = \\{\\mathbf{0}\\}$, making $A$ ALWAYS invertible (Option A), and $\\det(A) = \\det(X^T)\\det(X) = (\\det X)^2 > 0$ (instantly killing Option D!).',
        formulaLatex: 'Ac = \\mathbf{0} \\implies \\|Xc\\|_2^2 = 0 \\implies c = \\mathbf{0}; \\qquad \\det(A) = (\\det X)^2 > 0',
        tinyExample:
          'With $X = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$, $\\det(X) = 1 \\neq 0$ and $\\det(A) = 1^2 = 1 > 0$ (invertible!).',
        prereqNodeIds: ['la-invertible', 'la-det', 'la-lin-indep', 'l2-norm'],
      },
      {
        id: 'm6-c2-q4-req-3',
        label: '3. Independent $\\neq$ Orthonormal (Kills Options B & C)',
        whatYouNeed:
          'Linearly independent vectors do NOT have to be perpendicular or length $1$, so $A = X^T X$ is usually NOT $I_n$ and NOT an orthogonal matrix ($A^T A \\neq I_n$). Test $x_1 = [1, 0]^T, x_2 = [1, 1]^T$ to kill both B and C in 5 seconds!',
        formulaLatex: 'A = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix} \\implies A^T A = \\begin{bmatrix} 2 & 3 \\\\ 3 & 5 \\end{bmatrix} \\neq I_2',
        tinyExample:
          'For $x_1 = [1,0]^T, x_2 = [1,1]^T$: $(x_1+x_2)^T x_1 = 2 \\neq 0$ (not orthogonal), yet $\\det(A) = 1 \\neq 0$ (still invertible!).',
        prereqNodeIds: ['la-orthog-mat', 'orthogonality', 'la-lin-indep'],
      },
    ],
    takeaways: [
      'Whenever you see $A_{ij} = x_i^T x_j$, **immediately rewrite $A = X^T X$** — it is ALWAYS symmetric PSD, and strictly invertible (SPD, $\\det A > 0$) iff the vectors are linearly independent.',
      'Never confuse **linearly independent** with **orthonormal**: independent vectors give a general SPD Gram matrix $A$, whereas orthonormal vectors give $A = I_n$.',
      'For any square $X$, $\\det(X^T X) = (\\det X)^2 \\ge 0$ can **NEVER** be negative (regardless of whether $n$ is odd or even!).',
    ],
  },

  // =========================================================================
  // Q6: GATE DA 2024 · Q.49 (Concept Match) (m6-c2-q5)
  // =========================================================================
  'm6-c2-q5': {
    questionId: 'm6-c2-q5',
    questionBreakdown: [
      {
        piece: '$U$ be a subspace of $\\mathbb{R}^3$',
        meaning:
          '$U$ is a flat sheet through $(0,0,0)$ inside 3D space — its dimension $\\dim(U)$ can be $0$ (origin), $1$ (line), $2$ (plane), or $3$ (all of $\\mathbb{R}^3$).',
        unpackNodeIds: ['subspace', 'span-dim'],
      },
      {
        piece: '$M \\in \\mathbb{R}^{3 \\times 3}$ be the orthogonal projection matrix onto $U$',
        meaning:
          'Multiplying any 3D vector $x$ by $M$ drops its $90^\\circ$ perpendicular shadow onto $U$: arrows already in $U$ stay frozen ($Mu = u$), while arrows perpendicular to $U$ ($w \\in U^\\perp$) get crushed to $\\mathbf{0}$ ($Mw = \\mathbf{0}$).',
        unpackNodeIds: ['la-proj', 'la-orthog-comp'],
      },
      {
        piece: 'Which of the following statements is/are ALWAYS true?',
        meaning:
          'MSQ (one or more answers!) — every true option must hold for **ALL** valid subspaces $U \\subseteq \\mathbb{R}^3$. Test nullity, powers ($M^2, M^3$), and invertibility across $\\dim(U) = 1, 2, 3$!',
        unpackNodeIds: ['la-rank-nullity', 'la-invertible'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the defining geometry of an orthogonal projection matrix $M$ onto $U \\subseteq \\mathbb{R}^3$ ($C(M) = U$, $N(M) = U^\\perp$, $M^2 = M$) to identify every statement that ALWAYS holds.',
    requirements: [
      {
        id: 'm6-c2-q5-req-1',
        label: '1. Column Space $C(M) = U$ & Rank-Nullity Gives $\\dim N(M) = 3 - \\dim(U)$',
        whatYouNeed:
          'Every output $Mx$ lands in $U$ and every $u \\in U$ is hit ($Mu = u$), so $C(M) = U$ and $\\text{rank}(M) = \\dim(U)$. Since $M$ has $n = 3$ columns, Rank-Nullity instantly gives $\\dim N(M) = 3 - \\dim(U)$ (Option A is TRUE!).',
        formulaLatex: '\\text{rank}(M) = \\dim(U) \\implies \\dim N(M) = 3 - \\text{rank}(M) = 3 - \\dim(U)',
        tinyExample:
          'If $U$ is the $xy$-plane ($\\dim U = 2$), $M = \\text{diag}(1, 1, 0)$ has $\\text{rank}(M) = 2$ and $\\dim N(M) = 3 - 2 = 1$ (the $z$-axis).',
        prereqNodeIds: ['la-rank-nullity', 'la-proj', 'la-orthog-comp'],
      },
      {
        id: 'm6-c2-q5-req-2',
        label: '2. Idempotence ($M^2 = M$) Automatically Implies $M^3 = M$ (and All $M^k = M$)',
        whatYouNeed:
          'A shadow already lying on $U$ does not move when projected again, so $M(Mx) = Mx \\implies M^2 = M$ (Option B is TRUE!). Multiplying both sides by $M$ gives $M^3 = M \\cdot M^2 = M^2 = M$ (Option C is TRUE!).',
        formulaLatex: 'M^2 = M \\implies M^3 = M(M^2) = M \\cdot M = M^2 = M',
        tinyExample:
          'For $M = \\text{diag}(1, 1, 0)$: $M^2 = \\text{diag}(1^2, 1^2, 0^2) = M$ and $M^3 = M$.',
        prereqNodeIds: ['la-proj', 'la-matrix-mult'],
      },
      {
        id: 'm6-c2-q5-req-3',
        label: '3. Projection Is Singular Unless $U = \\mathbb{R}^3$ (Kills Option D)',
        whatYouNeed:
          'Option D claims $M$ is invertible whenever $\\dim(U) \\ge 1$. Test $\\dim(U) = 1$ (e.g., $x$-axis): then $\\dim N(M) = 3 - 1 = 2 > 0$, so $M = \\text{diag}(1, 0, 0)$ has $\\det(M) = 0$ and is **singular**! ($M$ is invertible ONLY when $\\dim U = 3$, i.e., $M = I_3$.)',
        formulaLatex: 'M = \\text{diag}(1, 0, 0) \\implies \\dim(U) = 1 \\ge 1, \\text{ yet } \\det(M) = 0 \\;(\\text{singular!})',
        tinyExample:
          'Only $M = I_3$ ($\\dim U = 3$) is invertible; projecting 3D space onto a 1D line or 2D plane crushes perpendicular arrows to $\\mathbf{0}$ and cannot be undone.',
        prereqNodeIds: ['la-invertible', 'la-rank-nullity'],
      },
    ],
    takeaways: [
      'Lock in the **Projection Checklist** for $P \\in \\mathbb{R}^{n \\times n}$ onto $U$: $P^T = P$, $P^k = P$ for all $k \\ge 1$, $\\text{rank}(P) = \\dim U$, and $\\dim N(P) = n - \\dim U$.',
      'An orthogonal projection in $\\mathbb{R}^n$ is invertible **ONLY** when $U = \\mathbb{R}^n$ ($P = I_n$); any proper subspace ($\\dim U < n$) makes $P$ singular!',
      'To sanity-check any projection statement in 5 seconds, plug in the diagonal toy projection $M = \\text{diag}(1, 0, 0)$ ($\\dim U = 1$) or $\\text{diag}(1, 1, 0)$ ($\\dim U = 2$).',
    ],
  },

  // =========================================================================
  // Q7: GATE DA 2025 · Q.12 (m6-c3-q2)
  // =========================================================================
  'm6-c3-q2': {
    questionId: 'm6-c3-q2',
    questionBreakdown: [
      {
        piece: '$Ux = y$, where $U$ is an $n \\times n$ invertible **upper triangular** matrix',
        meaning:
          '$U$ ALREADY has zeros everywhere below its main diagonal ($U_{ij} = 0$ for $i > j$), and every diagonal entry $U_{ii} \\neq 0$ (invertible) — so **no Gaussian elimination is needed**!',
        unpackNodeIds: ['la-triangular', 'la-invertible'],
      },
      {
        piece: 'solve for $x$ via back-substitution',
        meaning:
          'Start at the bottom row ($x_n = y_n / U_{nn}$) and climb up to row $1$, plugging each already-found $x_j$ ($j > i$) into row $i$ to isolate $x_i$.',
        unpackNodeIds: ['la-backsub'],
      },
      {
        piece: 'asymptotic number of additions and multiplications',
        meaning:
          'Count the exact total of multiplications and additions/subtractions across all $n$ rows as a function of $n$, then drop lower-order terms and constants to get the Big-$O$ growth rate.',
        unpackNodeIds: ['la-backsub'],
      },
    ],
    whatWeAreSolvingFor:
      'Count how many multiplications and additions/subtractions back-substitution performs across all $n$ rows of an already upper-triangular system $Ux = y$, and express the total in Big-$O$ notation.',
    requirements: [
      {
        id: 'm6-c3-q2-req-1',
        label: '1. Count Operations in a Single Row $i$ of Back-Substitution',
        whatYouNeed:
          'Row $i$ solves $x_i = \\frac{1}{U_{ii}}\\left(y_i - \\sum_{j=i+1}^n U_{ij} x_j\\right)$. Since there are $(n - i)$ already-known variables $x_{i+1}, \\dots, x_n$, Row $i$ takes $(n - i)$ multiplications and $(n - i)$ subtractions/additions.',
        formulaLatex: '\\text{Row } i:\\; (n - i) \\text{ mults} + (n - i) \\text{ adds/subs} = 2(n - i) \\text{ ops}',
        tinyExample:
          'For $n = 4$: Row 4 needs $0$ mults, Row 3 needs $1$, Row 2 needs $2$, Row 1 needs $3$.',
        prereqNodeIds: ['la-backsub', 'la-triangular'],
      },
      {
        id: 'm6-c3-q2-req-2',
        label: '2. Sum $0 + 1 + 2 + \\cdots + (n - 1)$ Across All $n$ Rows',
        whatYouNeed:
          'Letting $k = n - i$ run from $0$ to $n - 1$, total multiplications $= \\frac{n(n-1)}{2}$ and total additions/subtractions $= \\frac{n(n-1)}{2}$. Adding both gives $n(n - 1) = n^2 - n = O(n^2)$ (Option B)!',
        formulaLatex: '\\sum_{k=0}^{n-1} 2k = 2 \\cdot \\frac{n(n-1)}{2} = n^2 - n = O(n^2)',
        tinyExample:
          'Notice there are $\\frac{n(n-1)}{2}$ off-diagonal entries above the diagonal, and back-substitution touches each one once ($1$ mult + $1$ sub) $\\implies n^2 - n = O(n^2)$.',
        prereqNodeIds: ['la-backsub'],
      },
    ],
    takeaways: [
      'Memorize the **Linear-System Cost Ladder**: Diagonal solve $= O(n)$, Triangular forward/back-substitution $= O(n^2)$, Dense Gaussian elimination / $LU$ $= O(n^3)$.',
      'Read the stem carefully: if $U$ is **ALREADY** upper triangular, skip the $O(n^3)$ elimination cost and answer **$O(n^2)$**!',
      'Visual memory aid: an upper triangular matrix has $\\approx \\frac{1}{2}n^2$ entries above the diagonal, and touching each entry once immediately signals $\\Theta(n^2)$.',
    ],
  },

  // =========================================================================
  // Q8: GATE DA 2025 · Q.37 (m6-c3-q3)
  // =========================================================================
  'm6-c3-q3': {
    questionId: 'm6-c3-q3',
    questionBreakdown: [
      {
        piece: '$A \\in \\mathbb{R}^{n \\times n}$ be any matrix',
        meaning:
          '$A$ is ANY square $n \\times n$ real matrix — **NOT** guaranteed to be invertible, **NOT** guaranteed to be symmetric, and **NOT** guaranteed to be non-zero!',
        unpackNodeIds: ['la-matrix-basics', 'la-invertible', 'la-sym-mat'],
      },
      {
        piece: 'satisfying $A^3 = A$',
        meaning:
          'Multiplying $A$ by itself three times ($A \\cdot A \\cdot A$) lands right back on $A$. Do **NOT** divide both sides by $A$ to write $A^2 = I_n$ — $A$ could be singular (even $A = \\mathbf{0}$)!',
        unpackNodeIds: ['la-matrix-mult', 'la-invertible'],
      },
      {
        piece: 'Which of the following statements is ALWAYS true?',
        meaning:
          'Test the four candidates ($A^2 = I_n$, invertible, $A = A^T$, $\\text{rank}(A) = \\text{rank}(A^2)$): only one holds for EVERY matrix obeying $A^3 = A$, while the other three die to simple counterexamples.',
        unpackNodeIds: ['la-rank-prod', 'la-rank-nullity'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the monotonic rank-of-a-product chain $\\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A)$ to prove $\\text{rank}(A) = \\text{rank}(A^2)$ whenever $A^3 = A$, and disprove the three trap options with tiny counterexamples.',
    requirements: [
      {
        id: 'm6-c3-q3-req-1',
        label: '1. Squeeze the Monotonic Rank Chain $\\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A)$',
        whatYouNeed:
          'Multiplying matrices can never increase rank: $\\text{rank}(XY) \\le \\text{rank}(X)$. Thus $\\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A)$. Plugging in $A^3 = A$ traps $\\text{rank}(A^2)$ between $\\text{rank}(A)$ on BOTH ends, forcing $\\text{rank}(A) = \\text{rank}(A^2)$ (Option D)!',
        formulaLatex: '\\text{rank}(A) = \\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A) \\implies \\text{rank}(A) = \\text{rank}(A^2)',
        tinyExample:
          'If a number $r_2$ obeys $5 \\le r_2 \\le 5$, then $r_2$ MUST equal $5$ — zero extra calculation needed!',
        prereqNodeIds: ['la-rank-prod', 'la-rank-nullity'],
      },
      {
        id: 'm6-c3-q3-req-2',
        label: '2. Never Cancel a Matrix — Kill Options A, B, C with 2 Counterexamples',
        whatYouNeed:
          'Try $A = \\mathbf{0}$: clearly $\\mathbf{0}^3 = \\mathbf{0}$, yet $A^2 = \\mathbf{0} \\neq I_n$ (kills A) and $A$ is singular (kills B)! Try non-symmetric $A = \\begin{bmatrix} 1 & 5 \\\\ 0 & 0 \\end{bmatrix}$: $A^2 = A \\implies A^3 = A$, yet $A \\neq A^T$ (kills C)!',
        formulaLatex: 'A = \\mathbf{0} \\;(\\text{kills A, B}); \\qquad A = \\begin{bmatrix} 1 & 5 \\\\ 0 & 0 \\end{bmatrix} \\implies A^2 = A^3 = A,\\; A \\neq A^T \\;(\\text{kills C})',
        tinyExample:
          'Check $\\begin{bmatrix} 1 & 5 \\\\ 0 & 0 \\end{bmatrix}^2 = \\begin{bmatrix} 1 & 5 \\\\ 0 & 0 \\end{bmatrix}$ — idempotent ($A^2 = A$) automatically gives $A^3 = A$ without being symmetric!',
        prereqNodeIds: ['la-matrix-mult', 'la-invertible', 'la-sym-mat'],
      },
    ],
    takeaways: [
      '**NEVER cancel a matrix** from an equation like $A^3 = A$ or $AB = AC$ unless the stem explicitly guarantees $A$ is invertible!',
      'Whenever $A^k = A$ ($k \\ge 2$), the **Power-Rank Squeeze** instantly locks $\\text{rank}(A) = \\text{rank}(A^2) = \\cdots = \\text{rank}(A^k)$.',
      'Keep two instant counterexamples in your pocket for "ALWAYS true" matrix-equation MCQs: $A = \\mathbf{0}$ (kills invertibility & $I_n$) and $A = \\begin{bmatrix} 1 & 5 \\\\ 0 & 0 \\end{bmatrix}$ (kills symmetry).',
    ],
  },

  // =========================================================================
  // Q9: GATE DA 2024 · Q.48 (Concept Match) (m6-c3-q4)
  // =========================================================================
  'm6-c3-q4': {
    questionId: 'm6-c3-q4',
    questionBreakdown: [
      {
        piece: 'two systems $Mx = p$ and $Mx = q$ with the same coefficient matrix $M$',
        meaning:
          'Both systems use the **EXACT same matrix $M$** (same dimensions $m \\times n$, same rank $r$, same column space $C(M)$, and same null space $N(M)$) — only the right-hand target vector changes from $p$ to $q$.',
        unpackNodeIds: ['la-null-col-space', 'la-linear-sys'],
      },
      {
        piece: '$M$ is $3 \\times 3$, $2 \\times 3$, or $3 \\times 2$',
        meaning:
          'Remember **Rows $\\times$ Columns ($m \\times n$)**! Square ($3 \\times 3$), wide ($2 \\times 3$, fewer rows than columns), and tall ($3 \\times 2$, more rows than columns) obey different rank ceilings $r \\le \\min(m, n)$.',
        unpackNodeIds: ['la-matrix-basics', 'la-rank-nullity'],
      },
      {
        piece: '$0$ solutions, $1$ solution, infinitely many solutions',
        meaning:
          'Test which **pairs** of solution counts — $(0, 1)$, $(0, \\infty)$, or $(1, \\infty)$ — are possible or impossible for the same matrix $M$ of each shape.',
        unpackNodeIds: ['la-linear-sys', 'la-rank-nullity'],
      },
    ],
    whatWeAreSolvingFor:
      'Apply the $Mx = b$ solution-count law (consistency via $C(M)$ + uniqueness via $\\text{nullity}(M) = n - r$) to decide which $(p, q)$ solution-count combinations can occur for $3 \\times 3$, $2 \\times 3$, and $3 \\times 2$ matrices.',
    requirements: [
      {
        id: 'm6-c3-q4-req-1',
        label: '1. The Nullity Gate: $(1, \\infty)$ Is ALWAYS Impossible for ANY Shape (Kills Option D)',
        whatYouNeed:
          'If $Mx = b$ is solvable, its full solution set is $x_p + N(M)$: it has $1$ solution iff $\\dim N(M) = 0$, and $\\infty$ solutions iff $\\dim N(M) \\ge 1$. Because $\\dim N(M)$ depends ONLY on $M$ (never on $p$ or $q$), the same $M$ can NEVER give $1$ solution for $p$ and $\\infty$ for $q$!',
        formulaLatex: '1 \\text{ sol} \\iff \\dim N(M) = 0 \\qquad \\text{vs.} \\qquad \\infty \\text{ sols} \\iff \\dim N(M) \\ge 1 \\;(\\text{contradiction!})',
        tinyExample:
          'Once $Mx = p$ has $1$ unique solution, $N(M) = \\{\\mathbf{0}\\}$, so ANY other $Mx = q$ can ONLY have $0$ or $1$ solution — NEVER $\\infty$!',
        prereqNodeIds: ['la-linear-sys', 'la-null-col-space', 'la-rank-nullity'],
      },
      {
        id: 'm6-c3-q4-req-2',
        label: '2. Square $3 \\times 3$ Rule: $1$ Solution Forces Invertibility, Killing $0$ Solutions (Option A TRUE)',
        whatYouNeed:
          'If $M$ is $3 \\times 3$ and $Mx = q$ has $1$ solution, then $\\text{nullity}(M) = 0 \\implies r = 3 = m$. That means $C(M) = \\mathbb{R}^3$ (invertible!), so EVERY $p \\in \\mathbb{R}^3$ has a unique solution — $0$ solutions is IMPOSSIBLE!',
        formulaLatex: 'm = n = 3 \\text{ and } \\text{nullity}(M) = 0 \\implies r = 3 = m \\implies C(M) = \\mathbb{R}^3 \\implies \\text{no } 0\\text{-sol RHS!}',
        tinyExample:
          'For $M = I_3$, $Mx = q$ has $1$ solution and $Mx = p$ also has $1$ solution for EVERY $p \\in \\mathbb{R}^3$.',
        prereqNodeIds: ['la-invertible', 'la-rank-nullity', 'la-linear-sys'],
      },
      {
        id: 'm6-c3-q4-req-3',
        label: '3. Construct Tiny $0$-$1$ Matrices to Prove Options B ($2 \\times 3$) & C ($3 \\times 2$) Are Possible',
        whatYouNeed:
          'To prove "is possible", build a tiny diagonal-block $M$ with $r < m$ (gives $0$ solutions for an unreachable $p$): for $2 \\times 3$ pick $r = 1$ ($n - r = 2 \\ge 1 \\implies \\infty$ sols for $q$); for $3 \\times 2$ pick $r = 2$ ($n - r = 0 \\implies 1$ sol for $q$). Both B and C are TRUE!',
        formulaLatex: 'B:\\; M = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix} \\;(0, \\infty); \\qquad C:\\; M = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{bmatrix} \\;(0, 1)',
        tinyExample:
          'In C, $M[x_1, x_2]^T = [x_1, x_2, 0]^T$: hits $q = [1, 1, 0]^T$ uniquely ($1$ sol), misses $p = [0, 0, 1]^T$ ($0$ sols).',
        prereqNodeIds: ['la-linear-sys', 'la-matrix-basics', 'la-rank-nullity'],
      },
    ],
    takeaways: [
      '**Nullity Gate**: For any fixed matrix $M$, getting **$1$ solution** for one RHS and **$\\infty$ solutions** for another is **ALWAYS impossible**!',
      '**Shape Cheat-Sheet**: Square ($m = n$) cannot mix $(0, 1)$; Wide ($m < n$) can NEVER have $1$ solution ($r \\le m < n \\implies \\text{nullity} \\ge 1$); Tall ($m > n$) ALWAYS allows $0$ solutions ($r \\le n < m$).',
      'Whenever an MSQ option says *"it is possible..."*, spend 5 seconds writing down a concrete $0$-$1$ diagonal-block matrix $M$ and explicit $p, q$ to be $100\\%$ sure.',
    ],
  },

  // =========================================================================
  // Q10: GATE DA 2026 · Q.21 (m7-c1-q2)
  // =========================================================================
  'm7-c1-q2': {
    questionId: 'm7-c1-q2',
    questionBreakdown: [
      {
        piece: '$M = \\begin{bmatrix} \\cos(2\\pi/5) & -\\sin(2\\pi/5) \\\\ \\sin(2\\pi/5) & \\cos(2\\pi/5) \\end{bmatrix}$',
        meaning:
          'Spot the exact **2D counter-clockwise rotation matrix** $R(\\theta)$ with angle $\\theta = \\frac{2\\pi}{5} = 72^\\circ$: equal $\\cos\\theta$ on the diagonal and opposite $-\\sin\\theta, +\\sin\\theta$ off the diagonal.',
        unpackNodeIds: ['la-rotation', 'la-orthog-mat'],
      },
      {
        piece: '$M^{2026}$',
        meaning:
          'Apply the rotation $M$ to a 2D vector **$2026$ times in a row** — NEVER multiply the matrix out $2026$ times; just add the rotation angle $2026$ times modulo one full $2\\pi$ circle!',
        unpackNodeIds: ['la-rotation', 'la-matrix-mult'],
      },
      {
        piece: 'Options: $M$, $I_2$, $M^2$, $-M$',
        meaning:
          '$I_2$ is zero net rotation ($0$ or $2\\pi$), $M$ is $1$ step ($2\\pi/5$), $M^2$ is $2$ steps ($4\\pi/5$), and $-M = R(\\pi)M$ adds a $180^\\circ$ flip ($7\\pi/5$).',
        unpackNodeIds: ['la-identity-mat', 'la-rotation'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the rotation angle-addition law $R(\\theta)^k = R(k\\theta)$ to find how many spins complete a full $2\\pi$ circle ($M^5 = I_2$), then reduce the exponent $2026$ modulo $5$.',
    requirements: [
      {
        id: 'm7-c1-q2-req-1',
        label: '1. Rotation Power Law: Multiplying $R(\\theta)$ by Itself $k$ Times Multiplies the Angle by $k$',
        whatYouNeed:
          'By trig angle-addition identities, $R(\\alpha)R(\\beta) = R(\\alpha + \\beta)$, so $R(\\theta)^k = R(k\\theta)$. Here $\\theta = 2\\pi/5$, so $5$ spins complete one exact full circle: $M^5 = R(5 \\cdot 2\\pi/5) = R(2\\pi) = I_2$!',
        formulaLatex: 'R(\\theta)^k = R(k\\theta) \\implies M^5 = R\\!\\left(5 \\cdot \\frac{2\\pi}{5}\\right) = R(2\\pi) = I_2',
        tinyExample:
          'Spinning a clock hand by $72^\\circ$ five times ($5 \\times 72^\\circ = 360^\\circ$) brings it right back to its starting spot ($I_2$).',
        prereqNodeIds: ['la-rotation', 'la-identity-mat'],
      },
      {
        id: 'm7-c1-q2-req-2',
        label: '2. Reduce Exponent $2026$ Modulo the Period $5$',
        whatYouNeed:
          'Divide $2026$ by $5$: $2026 = 5 \\times 405 + 1$ (remainder $1$). Every block of $5$ spins equals $I_2$ and drops out, leaving $M^{2026} = (M^5)^{405} M^1 = I_2^{405} M = M$ (Option A)!',
        formulaLatex: '2026 = 5(405) + 1 \\implies M^{2026} = (M^5)^{405} M^1 = I_2^{405} M = M',
        tinyExample:
          'Watch out for Option B: $M^{2025} = (M^5)^{405} = I_2$, so $M^{2026}$ is one spin past $I_2$, i.e. $M$!',
        prereqNodeIds: ['la-rotation', 'la-matrix-mult'],
      },
    ],
    takeaways: [
      'For any pure 2D rotation $R(2\\pi/m)$, the period is $m$ ($M^m = I_2$), so $M^k = M^{k \\bmod m}$ in 5 seconds!',
      'Always check the signs to distinguish a **rotation** ($\\det = +1$, diagonal $\\cos, \\cos$, off-diagonal $-\\sin, +\\sin$) from a **reflection** ($\\det = -1$, diagonal $\\cos, -\\cos$, period $2$: $H^2 = I_2$)!',
      'If a scalar $r \\neq 1$ sits in front ($M = r R(\\theta)$), remember the radius scales too: $M^k = r^k R(k\\theta)$.',
    ],
  },

  // =========================================================================
  // Q11: GATE DA 2024 · Q.49 (m7-c1-q3)
  // =========================================================================
  'm7-c1-q3': {
    questionId: 'm7-c1-q3',
    questionBreakdown: [
      {
        piece: '$U$ be a proper non-zero subspace of $\\mathbb{R}^3$ with $\\dim(U) = d$ ($1 \\le d \\le 2$)',
        meaning:
          '$U$ is either a **1D line** ($d = 1$) or a **2D plane** ($d = 2$) passing through $(0,0,0)$ — explicitly ruling out the trivial extremes $U = \\{\\mathbf{0}\\}$ ($d = 0$) and $U = \\mathbb{R}^3$ ($d = 3$).',
        unpackNodeIds: ['subspace', 'span-dim'],
      },
      {
        piece: '$M \\in \\mathbb{R}^{3 \\times 3}$ be the orthogonal projection matrix onto $U$',
        meaning:
          'Writing an orthonormal basis of $U$ as columns of $Q \\in \\mathbb{R}^{3 \\times d}$ ($Q^T Q = I_d$), $M = Q Q^T$ keeps every vector in $U$ fixed ($Mu = u$) and kills every perpendicular vector in $U^\\perp$ ($Mw = \\mathbf{0}$).',
        unpackNodeIds: ['la-proj', 'la-orthog-comp', 'orthonormal-basis'],
      },
      {
        piece: '$\\dim(\\text{Null}(M))$, $M^2 = M$, $M^3 = M$, invertible, eigenvalues in $\\{0, 1\\}$',
        meaning:
          'MSQ testing all 4 classic invariants of a non-trivial orthogonal projection: its nullity, its powers, whether it can be inverted, and its allowed eigenvalues.',
        unpackNodeIds: ['la-rank-nullity', 'la-invertible', 'la-eigen'],
      },
    ],
    whatWeAreSolvingFor:
      'Verify the exact nullity, idempotent power identities ($M^2 = M = M^3$), non-invertibility (since $d \\le 2$), and eigenvalue set $\\{0, 1\\}$ of an orthogonal projection onto a proper $d$-D subspace of $\\mathbb{R}^3$.',
    requirements: [
      {
        id: 'm7-c1-q3-req-1',
        label: '1. Rank-Nullity Gives $\\dim(\\text{Null}(M)) = 3 - d \\ge 1$ (A TRUE, C FALSE)',
        whatYouNeed:
          'Since $\\text{Col}(M) = U$, we have $\\text{rank}(M) = d$. By Rank-Nullity on $3 \\times 3$ matrix $M$, $\\dim(\\text{Null}(M)) = 3 - d$ (Option A TRUE). Because $d \\le 2$, $\\dim(\\text{Null}(M)) = 3 - d \\ge 1$, so $M$ kills non-zero vectors in $U^\\perp$ and is **singular** (Option C FALSE)!',
        formulaLatex: '\\text{rank}(M) = d \\implies \\dim(\\text{Null}(M)) = 3 - d \\ge 1 \\implies \\det(M) = 0 \\;(\\text{not invertible})',
        tinyExample:
          'For $d = 2$ ($xy$-plane), $M = \\text{diag}(1, 1, 0)$ has $\\text{nullity} = 3 - 2 = 1$ (kills the $z$-axis), so $M$ cannot be inverted.',
        prereqNodeIds: ['la-rank-nullity', 'la-proj', 'la-invertible'],
      },
      {
        id: 'm7-c1-q3-req-2',
        label: '2. Idempotence $M^2 = M$ Immediately Yields $M^3 = M$ (Option B TRUE)',
        whatYouNeed:
          'With $M = Q Q^T$ and $Q^T Q = I_d$, $M^2 = Q(Q^T Q)Q^T = Q I_d Q^T = M$. Multiplying by $M$ again gives $M^3 = M \\cdot M^2 = M^2 = M$.',
        formulaLatex: 'M^2 = (QQ^T)(QQ^T) = Q(Q^T Q)Q^T = QQ^T = M \\implies M^3 = M',
        tinyExample:
          'Projecting a shadow that already lies on $U$ changes nothing — whether you apply $M$ twice ($M^2$) or $100$ times ($M^{100}$).',
        prereqNodeIds: ['la-proj', 'orthonormal-basis'],
      },
      {
        id: 'm7-c1-q3-req-3',
        label: '3. Plug $M^2 = M$ Into $Mv = \\lambda v$ to Prove $\\lambda \\in \\{0, 1\\}$ (Option D TRUE)',
        whatYouNeed:
          'For any eigenpair $Mv = \\lambda v$ ($v \\neq \\mathbf{0}$), left-multiply by $M$ to get $M^2 v = \\lambda^2 v$. Equating $M^2 v = Mv$ gives $(\\lambda^2 - \\lambda)v = \\mathbf{0}$; since $v \\neq \\mathbf{0}$, $\\lambda(\\lambda - 1) = 0 \\implies \\lambda \\in \\{0, 1\\}$!',
        formulaLatex: 'M^2 v = Mv \\implies \\lambda^2 v = \\lambda v \\implies \\lambda(\\lambda - 1) = 0 \\implies \\lambda \\in \\{0, 1\\}',
        tinyExample:
          'Vectors in $U$ give $Mu = 1 \\cdot u$ ($\\lambda = 1$); vectors in $U^\\perp$ give $Mw = 0 \\cdot w$ ($\\lambda = 0$).',
        prereqNodeIds: ['la-eigen', 'la-proj'],
      },
    ],
    takeaways: [
      'Any matrix satisfying $M^2 = M$ (even non-symmetric!) can ONLY have eigenvalues in **$\\{0, 1\\}$** via $\\lambda^2 - \\lambda = 0$.',
      'Watch the strict constraint **"proper subspace ($1 \\le d \\le 2$)"**: it guarantees BOTH $1$ and $0$ appear as eigenvalues, making $M$ **guaranteed singular**!',
      'Every orthogonal projection $M = QQ^T$ onto $U$ obeys $M^T = M = M^k$, $\\text{rank}(M) = \\text{tr}(M) = d$, and $\\text{nullity}(M) = n - d$.',
    ],
  },

  // =========================================================================
  // Q12: GATE DA 2025 · Q.52 (m7-c1-q4)
  // =========================================================================
  'm7-c1-q4': {
    questionId: 'm7-c1-q4',
    questionBreakdown: [
      {
        piece: '$A \\in \\mathbb{R}^{n \\times n}$ ($n \\ge 2$)',
        meaning:
          '$A$ is a real square matrix of size at least $2 \\times 2$ — big enough to allow 2D rotations AND mirror reflections!',
        unpackNodeIds: ['la-matrix-basics'],
      },
      {
        piece: '$\\|Ax\\|_2^2 = \\|x\\|_2^2$ for every $x \\in \\mathbb{R}^n$',
        meaning:
          'Multiplying ANY vector $x$ by $A$ leaves its squared Euclidean length completely unchanged — meaning $A$ is a rigid motion (**norm-preserving map**). Note $\\|Ax\\|_2^2 = x^T A^T A x$ and $\\|x\\|_2^2 = x^T I_n x$.',
        unpackNodeIds: ['l2-norm', 'la-orthog-mat', 'dot-product'],
      },
      {
        piece: 'Which of the following statements MUST be true?',
        meaning:
          'MSQ testing what follows **for EVERY** length-preserving $A$: orthogonal ($A^T A = I_n$), real $\\pm 1$ eigenvalues, $\\det(A) = 1$, and full rank $\\text{rank}(A) = n$.',
        unpackNodeIds: ['la-orthog-mat', 'la-det', 'la-eigen', 'la-rank-nullity'],
      },
    ],
    whatWeAreSolvingFor:
      'Convert $\\|Ax\\|_2^2 = \\|x\\|_2^2\\;\\forall x$ into the orthogonal condition $A^T A = I_n$ (and $\\text{rank}(A) = n$), then test the two canonical orthogonal counterexamples ($90^\\circ$ rotation and mirror reflection) to eliminate false options.',
    requirements: [
      {
        id: 'm7-c1-q4-req-1',
        label: '1. Length Preservation for All $x$ Forces $A^T A = I_n$ (Option A TRUE)',
        whatYouNeed:
          'Rewrite $\\|Ax\\|_2^2 = \\|x\\|_2^2$ as $x^T(A^T A - I_n)x = 0$ for all $x$. Because $S = A^T A - I_n$ is **symmetric** ($S^T = S$), plugging $x = e_i$ forces $S_{ii} = 0$ and plugging $x = e_i + e_j$ forces $2S_{ij} = 0$, proving $A^T A = I_n$!',
        formulaLatex: 'x^T(A^T A - I_n)x = 0 \\;\\forall x \\;\\text{ with }\\; (A^T A - I_n)^T = A^T A - I_n \\implies A^T A = I_n',
        tinyExample:
          'Checking $x = e_1$ gives $(A^T A)_{11} = 1$ (unit column 1); checking $e_1 + e_2$ gives $(A^T A)_{12} = 0$ (columns 1 & 2 are perpendicular!).',
        prereqNodeIds: ['la-orthog-mat', 'la-sym-mat', 'l2-norm'],
      },
      {
        id: 'm7-c1-q4-req-2',
        label: '2. Zero Vector Is the Only Thing with Length $0$ $\\implies \\text{rank}(A) = n$ (Option D TRUE)',
        whatYouNeed:
          'If $Ax = \\mathbf{0}$, then $\\|x\\|_2^2 = \\|Ax\\|_2^2 = 0 \\implies x = \\mathbf{0}$, so $\\text{Null}(A) = \\{\\mathbf{0}\\}$ and $\\text{rank}(A) = n$ (equivalently $A^T A = I_n \\implies A^{-1} = A^T$, so $A$ is invertible!).',
        formulaLatex: 'A^T A = I_n \\implies A^{-1} = A^T \\implies \\text{rank}(A) = n',
        tinyExample:
          'A rigid motion never flattens any non-zero arrow to $\\mathbf{0}$, so it never loses a dimension ($\\text{rank} = n$).',
        prereqNodeIds: ['la-invertible', 'la-rank-nullity', 'la-orthog-mat'],
      },
      {
        id: 'm7-c1-q4-req-3',
        label: '3. Test the Two Killer Orthogonal Counterexamples (Kills Options B & C)',
        whatYouNeed:
          'For $n \\ge 2$, test **(1) $90^\\circ$ rotation** $R(\\pi/2) = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ (padded with $I_{n-2}$): $A^T A = I_n$, yet $\\lambda^2 + 1 = 0 \\implies \\lambda = \\pm i \\notin \\mathbb{R}$ (kills B!). Test **(2) reflection** $\\text{diag}(-1, 1, \\dots, 1)$: $A^T A = I_n$, yet $\\det(A) = -1 \\neq 1$ (kills C!).',
        formulaLatex: 'R(\\pi/2):\\; \\lambda = \\pm i \\;(\\text{kills B}); \\qquad \\text{diag}(-1, 1, \\dots, 1):\\; \\det = -1 \\;(\\text{kills C})',
        tinyExample:
          'In general $(\\det A)^2 = \\det(A^T A) = 1 \\implies \\det(A) \\in \\{+1, -1\\}$, NOT strictly $+1$!',
        prereqNodeIds: ['la-rotation', 'la-char-poly', 'la-det'],
      },
    ],
    takeaways: [
      'Memorize the exact equivalence: $\\|Ax\\|_2 = \\|x\\|_2\\;\\forall x \\iff A^T A = I_n$ (orthogonal) $\\implies A^{-1} = A^T$, $\\text{rank}(A) = n$, $|\\det A| = 1$, and $|\\lambda_i| = 1$.',
      'Whenever an MSQ tests orthogonal matrices with $n \\ge 2$, immediately throw BOTH **$R(\\pi/2)$** (complex eigenvalues $\\pm i$) and **$\\text{diag}(-1, 1, \\dots, 1)$** ($\\det = -1$) at every option!',
      'Notice WHY symmetry mattered in proving $A^T A = I_n$: $x^T S x = 0\\;\\forall x$ forces $S = \\mathbf{0}$ **only when $S$ is symmetric** (skew-symmetric $\\begin{bmatrix}0 & 1 \\\\ -1 & 0\\end{bmatrix}$ has $x^T K x = 0$ without being $\\mathbf{0}$!).',
    ],
  },

  // =========================================================================
  // Q13: GATE DA 2026 · Q.52 (m7-c1-q5)
  // =========================================================================
  'm7-c1-q5': {
    questionId: 'm7-c1-q5',
    questionBreakdown: [
      {
        piece: '$\\mathbf{1} = [1, 1, \\dots, 1]^T \\in \\mathbb{R}^n$ ($n \\ge 2$)',
        meaning:
          'The $n \\times 1$ all-ones column vector. Note two tiny building blocks: inner product $\\mathbf{1}^T \\mathbf{1} = n$ (scalar), and outer product $\\mathbf{1}\\mathbf{1}^T$ is the $n \\times n$ all-ones matrix!',
        unpackNodeIds: ['la-identity-mat', 'la-rank1', 'dot-product'],
      },
      {
        piece: '$M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\in \\mathbb{R}^{n \\times n}$',
        meaning:
          'The famous **mean-centering matrix**! Every diagonal entry is $1 - \\frac{1}{n}$, every off-diagonal entry is $-\\frac{1}{n}$, and multiplying $Mx$ subtracts the average $\\bar{x}$ from every coordinate of $x$.',
        unpackNodeIds: ['la-proj', 'la-rank1', 'la-identity-mat'],
      },
      {
        piece: '$M^T = M$, $M^2 = I_n$, $\\text{tr}(M) = n - 1$, orthogonal projection onto $\\mathbf{1}^\\perp$',
        meaning:
          'MSQ testing symmetry, squaring ($M^2 = M$ vs. the trap $M^2 = I_n$!), trace, and whether $M$ projects onto the zero-sum hyperplane $\\mathbf{1}^\\perp = \\{v : \\mathbf{1}^T v = 0\\}$.',
        unpackNodeIds: ['la-sym-mat', 'la-trace', 'la-orthog-comp', 'la-proj'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute $M^T$, $M^2$, $\\text{tr}(M)$, and the action of $M$ on $\\mathbf{1}$ and $\\mathbf{1}^\\perp$ to verify that the centering matrix is a symmetric orthogonal projection onto $\\mathbf{1}^\\perp$ (with $M^2 = M \\neq I_n$).',
    requirements: [
      {
        id: 'm7-c1-q5-req-1',
        label: '1. Symmetry ($M^T = M$) & Direct Trace Calculation ($\\text{tr}(M) = n - 1$) — A & C TRUE',
        whatYouNeed:
          'Both $I_n$ and $\\mathbf{1}\\mathbf{1}^T$ are symmetric ($(\\mathbf{1}\\mathbf{1}^T)^T = \\mathbf{1}\\mathbf{1}^T$), so $M^T = M$ (Option A TRUE). Each of the $n$ diagonal entries equals $1 - \\frac{1}{n}$, so $\\text{tr}(M) = n\\left(1 - \\frac{1}{n}\\right) = n - 1$ (Option C TRUE)!',
        formulaLatex: 'M^T = I_n^T - \\frac{1}{n}(\\mathbf{1}\\mathbf{1}^T)^T = M; \\qquad \\text{tr}(M) = \\text{tr}(I_n) - \\frac{1}{n}\\text{tr}(\\mathbf{1}\\mathbf{1}^T) = n - \\frac{n}{n} = n - 1',
        tinyExample:
          'For $n = 3$, $M = \\begin{bmatrix} 2/3 & -1/3 & -1/3 \\\\ -1/3 & 2/3 & -1/3 \\\\ -1/3 & -1/3 & 2/3 \\end{bmatrix}$: symmetric, and $\\text{tr}(M) = \\frac{2}{3} + \\frac{2}{3} + \\frac{2}{3} = 2 = 3 - 1$.',
        prereqNodeIds: ['la-sym-mat', 'la-trace', 'la-rank1'],
      },
      {
        id: 'm7-c1-q5-req-2',
        label: '2. Expand $M^2$ Using $\\mathbf{1}^T \\mathbf{1} = n$ $\\implies M^2 = M \\neq I_n$ (Option B FALSE)',
        whatYouNeed:
          'Multiply out $M^2$ using associativity $(\\mathbf{1}\\mathbf{1}^T)(\\mathbf{1}\\mathbf{1}^T) = \\mathbf{1}(\\mathbf{1}^T\\mathbf{1})\\mathbf{1}^T = n\\mathbf{1}\\mathbf{1}^T$: you get $M^2 = I_n - \\frac{2}{n}\\mathbf{1}\\mathbf{1}^T + \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T = M$. Since $M\\mathbf{1} = \\mathbf{0}$, $M^2\\mathbf{1} = \\mathbf{0} \\neq \\mathbf{1} = I_n\\mathbf{1}$, killing Option B!',
        formulaLatex: 'M^2 = I_n - \\frac{2}{n}\\mathbf{1}\\mathbf{1}^T + \\frac{1}{n^2}\\mathbf{1}(\\underbrace{\\mathbf{1}^T\\mathbf{1}}_{n})\\mathbf{1}^T = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T = M \\neq I_n',
        tinyExample:
          'For $n = 2$: $M = \\frac{1}{2}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}$ satisfies $M^2 = M \\neq I_2$ (only the reflection $I_n - \\frac{2}{n}\\mathbf{1}\\mathbf{1}^T$ squares to $I_n$!).',
        prereqNodeIds: ['la-proj', 'la-rank1', 'la-matrix-mult'],
      },
      {
        id: 'm7-c1-q5-req-3',
        label: '3. Action on $\\mathbf{1}$ & $\\mathbf{1}^\\perp$ Proves Orthogonal Projection onto $\\mathbf{1}^\\perp$ (Option D TRUE)',
        whatYouNeed:
          'We already have $M^T = M$ and $M^2 = M$ (orthogonal projection!). Check where it projects: $M\\mathbf{1} = \\mathbf{1} - \\frac{n}{n}\\mathbf{1} = \\mathbf{0}$ (kills $\\text{span}(\\mathbf{1})$), and for every $v \\in \\mathbf{1}^\\perp$ ($\\mathbf{1}^T v = 0$), $Mv = v - \\frac{1}{n}\\mathbf{1}(0) = v$ (fixes $\\mathbf{1}^\\perp$!).',
        formulaLatex: 'M\\mathbf{1} = \\mathbf{0} \\quad \\text{and} \\quad \\forall v \\in \\mathbf{1}^\\perp\\;(\\mathbf{1}^T v = 0):\\; Mv = v',
        tinyExample:
          'On $x = [2, 5, 8]^T$, $Mx = [-3, 0, 3]^T$ (entries sum to $0$, so $Mx \\in \\mathbf{1}^\\perp$), and applying $M$ again leaves $[-3, 0, 3]^T$ unchanged!',
        prereqNodeIds: ['la-proj', 'la-orthog-comp'],
      },
    ],
    takeaways: [
      'Write $u = \\frac{1}{\\sqrt{n}}\\mathbf{1}$ (a unit vector!): then $M = I_n - uu^T$ is an **orthogonal projection** ($M^2 = M$), NOT a Householder **reflection** $H = I_n - 2uu^T$ ($H^2 = I_n$)!',
      'Spot that missing factor of $2$ instantly — confusing $I - uu^T$ with $I - 2uu^T$ is the exact exam trap behind Option B ($M^2 = I_n$).',
      'The centering matrix $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ has spectrum $\\{1^{n-1}, 0^1\\}$, so $\\text{rank}(M) = \\text{tr}(M) = n - 1$ and $M$ is singular for every $n \\ge 1$.',
    ],
  },

  // =========================================================================
  // Q14: GATE DA 2024 · Q.13 (m7-c2-q2)
  // =========================================================================
  'm7-c2-q2': {
    questionId: 'm7-c2-q2',
    questionBreakdown: [
      {
        piece: '$M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$',
        meaning:
          'A $2 \\times 2$ real matrix — notice immediately it is **NOT symmetric** ($-1 \\neq 3$), so its eigenvalues are NOT guaranteed to be real! Read off $\\text{tr}(M) = 2 + 1 = 3$ and $\\det(M) = (2)(1) - (-1)(3) = 5$.',
        unpackNodeIds: ['la-matrix-basics', 'la-trace', 'la-det', 'la-sym-mat'],
      },
      {
        piece: 'eigenvalues of $M$',
        meaning:
          'The two roots $\\lambda_1, \\lambda_2$ of the quadratic **characteristic equation** $\\det(M - \\lambda I_2) = \\lambda^2 - \\text{tr}(M)\\lambda + \\det(M) = 0$.',
        unpackNodeIds: ['la-eigen', 'la-char-poly'],
      },
      {
        piece: 'real and distinct / real and equal / complex conjugate pair / zero is an eigenvalue',
        meaning:
          'Decide the exact nature of the two quadratic roots using the **discriminant** $\\Delta = b^2 - 4ac = (\\text{tr}\\,M)^2 - 4\\det(M)$ and whether $\\det(M) = 0$.',
        unpackNodeIds: ['la-char-poly', 'la-det'],
      },
    ],
    whatWeAreSolvingFor:
      'Form the $2 \\times 2$ characteristic quadratic $\\lambda^2 - \\text{tr}(M)\\lambda + \\det(M) = 0$ for $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$ and check the sign of its discriminant $\\Delta$ to classify its eigenvalues.',
    requirements: [
      {
        id: 'm7-c2-q2-req-1',
        label: '1. Write the $2 \\times 2$ Characteristic Equation via Trace and Determinant',
        whatYouNeed:
          'For ANY $2 \\times 2$ matrix $M$, $\\det(M - \\lambda I_2) = \\lambda^2 - \\text{tr}(M)\\lambda + \\det(M) = 0$. Compute carefully: $\\text{tr}(M) = 2 + 1 = 3$ and $\\det(M) = 2(1) - (-1)(3) = 2 + 3 = 5$ (watch the double negative!), giving $\\lambda^2 - 3\\lambda + 5 = 0$.',
        formulaLatex: '\\lambda^2 - \\text{tr}(M)\\lambda + \\det(M) = \\lambda^2 - 3\\lambda + 5 = 0',
        tinyExample:
          'Double-check directly: $(2 - \\lambda)(1 - \\lambda) - (-1)(3) = (\\lambda^2 - 3\\lambda + 2) + 3 = \\lambda^2 - 3\\lambda + 5$.',
        prereqNodeIds: ['la-char-poly', 'la-trace', 'la-det'],
      },
      {
        id: 'm7-c2-q2-req-2',
        label: '2. Classify the Roots with $\\Delta = (\\text{tr}\\,M)^2 - 4\\det(M)$',
        whatYouNeed:
          'Compute $\\Delta = (-3)^2 - 4(1)(5) = 9 - 20 = -11 < 0$. A strictly negative discriminant means $\\lambda = \\frac{3 \\pm i\\sqrt{11}}{2}$ — a **complex conjugate pair with non-zero imaginary part** (Option C)! Also $\\det(M) = 5 \\neq 0$ rules out $0$ as an eigenvalue (Option D).',
        formulaLatex: '\\Delta = 3^2 - 4(5) = -11 < 0 \\implies \\lambda = \\frac{3 \\pm i\\sqrt{11}}{2} \\;(\\text{complex conjugate pair})',
        tinyExample:
          'Sign rules: $\\Delta > 0 \\implies$ distinct real; $\\Delta = 0 \\implies$ equal real; $\\Delta < 0 \\implies$ complex conjugate pair.',
        prereqNodeIds: ['la-char-poly', 'la-eigen'],
      },
    ],
    takeaways: [
      'For ANY $2 \\times 2$ matrix, skip full expansion and jump straight to **$\\Delta = (\\text{tr}\\,M)^2 - 4\\det(M)$** to classify its eigenvalues in 5 seconds!',
      'Watch the double-negative trap in $ad - bc$: here $-(-1)(3) = +3$ gives $\\det = 5$ ($\\Delta = -11 < 0$); dropping the minus sign falsely gives $\\det = -1$ ($\\Delta = +13 > 0$)!',
      'Only real **symmetric** matrices ($M^T = M$) are guaranteed real eigenvalues — opposite-sign off-diagonals like $-1$ and $+3$ are an instant visual clue for complex rotation-like eigenvalues.',
    ],
  },

  // =========================================================================
  // Q15: GATE DA 2024 · Q.35 (Module 7 Ch.2 Eigenvalues view) (m7-c2-q3)
  // =========================================================================
  'm7-c2-q3': {
    questionId: 'm7-c2-q3',
    questionBreakdown: [
      {
        piece: '$M$ be a $3 \\times 3$ real matrix with $R_3 = R_1 + R_2$',
        meaning:
          '$M$ is a $3 \\times 3$ square matrix whose third row equals the sum of its first two rows — so the rows are **linearly dependent**, forcing $\\det(M) = 0$ and making **$\\lambda = 0$ an eigenvalue** of $M$.',
        unpackNodeIds: ['la-lin-indep', 'la-det', 'la-eigen'],
      },
      {
        piece: '$M^2 + 12M$',
        meaning:
          'The matrix polynomial $p(M) = M^2 + 12M = M(M + 12I_3)$ — notice it has **no constant $+ cI_3$ term**, so both factoring ($M$ pulls out) and eigenvalue mapping ($p(0) = 0$) work instantaneously!',
        unpackNodeIds: ['la-mat-poly', 'la-identity-mat'],
      },
      {
        piece: 'Compute $\\det(M^2 + 12M)$',
        meaning:
          'Find the single numerical determinant of $p(M)$ — equal to both $\\det(M)\\det(M + 12I_3)$ and the product of eigenvalues $\\prod_{i=1}^3 p(\\lambda_i)$.',
        unpackNodeIds: ['la-det', 'la-trace-det-eig'],
      },
    ],
    whatWeAreSolvingFor:
      'Deduce $\\det(M) = 0$ (and $\\lambda_1 = 0$) from the row dependence $R_3 = R_1 + R_2$, then evaluate $\\det(M^2 + 12M) = \\det(M)\\det(M + 12I_3) = 0$.',
    requirements: [
      {
        id: 'm7-c2-q3-req-1',
        label: '1. Dependent Rows ($R_3 = R_1 + R_2$) Force $\\det(M) = 0$ and Eigenvalue $\\lambda_1 = 0$',
        whatYouNeed:
          'The determinant-preserving row operation $R_3 \\leftarrow R_3 - R_1 - R_2$ creates an all-zero bottom row, proving $\\det(M) = 0$ — equivalently $M$ is singular and has at least one eigenvalue $\\lambda_1 = 0$.',
        formulaLatex: 'R_3 = R_1 + R_2 \\implies \\det(M) = 0 \\iff \\lambda_1 = 0 \\text{ is an eigenvalue of } M',
        tinyExample:
          'Take $M = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 1 & 3 & 3 \\end{bmatrix}$: $R_3 - R_1 - R_2 = [0, 0, 0] \\implies \\det(M) = 0$.',
        prereqNodeIds: ['la-det', 'la-lin-indep', 'la-eigen'],
      },
      {
        id: 'm7-c2-q3-req-2',
        label: '2. Factor $M(M + 12I_3)$ (or Map Eigenvalue $p(0) = 0$) to Get $\\det = 0$',
        whatYouNeed:
          'Method 1 (Factoring): $\\det(M^2 + 12M) = \\det(M(M + 12I_3)) = \\det(M)\\det(M + 12I_3) = 0 \\cdot \\det(M + 12I_3) = 0$. Method 2 (Spectral): $p(\\lambda) = \\lambda^2 + 12\\lambda$ maps $\\lambda_1 = 0$ to $p(0) = 0$, so $\\det(p(M)) = \\prod p(\\lambda_i) = 0$!',
        formulaLatex: '\\det(M^2 + 12M) = \\det(M)\\det(M + 12I_3) = 0 \\qquad (\\text{also } p(0) = 0^2 + 12(0) = 0)',
        tinyExample:
          'Notice if the question had asked $\\det(M^2 + 12M + 5I_3)$, $p(0) = 5 \\neq 0$, so you could NOT force $0$ — the zero constant term is the key!',
        prereqNodeIds: ['la-det', 'la-mat-poly', 'la-trace-det-eig'],
      },
    ],
    takeaways: [
      'Both the **Factoring Route** ($\\det(M(M+12I_3)) = \\det(M)\\det(M+12I_3)$) and the **Eigenvalue Route** ($p(0) = 0 \\implies \\prod p(\\lambda_i) = 0$) confirm the answer $0$ in under 10 seconds.',
      'Always keep $I_3$ inside the factored expression ($M + 12I_3$, NEVER $M + 12$) and NEVER write $\\det(A + B) = \\det(A) + \\det(B)$.',
      'Dependent rows/columns $\\iff \\det(M) = 0 \\iff \\lambda = 0$ is an eigenvalue — all three signals are interchangeable.',
    ],
  },

  // =========================================================================
  // Q16: GATE DA 2025 · Q.13 (Module 7 Ch.2 Eigenvalues view) (m7-c2-q4)
  // =========================================================================
  'm7-c2-q4': {
    questionId: 'm7-c2-q4',
    questionBreakdown: [
      {
        piece: '$A \\in \\mathbb{R}^{n \\times n}$ whose row sums are all equal to $1$',
        meaning:
          'Every row of $A$ adds up to $1$, which translates into the exact **eigenpair equation** $A\\mathbf{1} = 1 \\cdot \\mathbf{1}$ where $\\mathbf{1} = [1, 1, \\dots, 1]^T \\neq \\mathbf{0}$!',
        unpackNodeIds: ['la-eigen', 'la-identity-mat', 'la-matrix-mult'],
      },
      {
        piece: '$B = A^3 - 2A^2 + A$',
        meaning:
          'A matrix polynomial $B = p(A)$ with $p(\\lambda) = \\lambda^3 - 2\\lambda^2 + \\lambda$. Any eigenpair $(\\lambda, v)$ of $A$ automatically becomes an eigenpair $(p(\\lambda), v)$ of $B$!',
        unpackNodeIds: ['la-mat-poly', 'la-eigen'],
      },
      {
        piece: 'How many solutions does the homogeneous system $Bx = 0$ have?',
        meaning:
          'A homogeneous real system $Bx = \\mathbf{0}$ ALWAYS has $x = \\mathbf{0}$ (so NEVER $0$ solutions!) and its solution set $N(B)$ is a subspace (so NEVER a finite count like $n$!) — only **$1$** (trivial) or **$\\infty$** (if $B$ has a non-zero eigenvector with eigenvalue $0$).',
        unpackNodeIds: ['homogeneous-eq', 'la-null-col-space', 'la-linear-sys'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the guaranteed row-sum eigenpair $A\\mathbf{1} = 1 \\cdot \\mathbf{1}$ to evaluate $B\\mathbf{1} = p(1)\\mathbf{1} = \\mathbf{0}$, proving $0$ is an eigenvalue of $B$ and $Bx = \\mathbf{0}$ has infinitely many solutions.',
    requirements: [
      {
        id: 'm7-c2-q4-req-1',
        label: '1. Constant Row Sums $= 1$ Guarantee Eigenpair $(\\lambda = 1,\\; v = \\mathbf{1})$',
        whatYouNeed:
          'Computing entry $i$ of $A\\mathbf{1}$ adds all entries in row $i$, which equals $1$ for every row: $A\\mathbf{1} = 1 \\cdot \\mathbf{1}$. Since $\\mathbf{1} \\neq \\mathbf{0}$, $\\lambda = 1$ is ALWAYS an eigenvalue of $A$ with eigenvector $\\mathbf{1}$!',
        formulaLatex: '(A\\mathbf{1})_i = \\sum_{j=1}^n A_{ij} = 1 \\implies A\\mathbf{1} = 1 \\cdot \\mathbf{1} \\;(\\mathbf{1} \\neq \\mathbf{0})',
        tinyExample:
          'For $A = \\begin{bmatrix} 3 & -2 \\\\ -4 & 5 \\end{bmatrix}$ (row sums $= 1$): $A\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$!',
        prereqNodeIds: ['la-eigen', 'la-identity-mat'],
      },
      {
        id: 'm7-c2-q4-req-2',
        label: '2. Map the Eigenvalue Through $p(\\lambda) = \\lambda^3 - 2\\lambda^2 + \\lambda$ to Get $B\\mathbf{1} = \\mathbf{0}$',
        whatYouNeed:
          'Applying $A$ repeatedly keeps $\\mathbf{1}$ unchanged ($A^2\\mathbf{1} = \\mathbf{1}$, $A^3\\mathbf{1} = \\mathbf{1}$), so $B\\mathbf{1} = p(1)\\mathbf{1} = (1^3 - 2(1)^2 + 1)\\mathbf{1} = 0\\cdot\\mathbf{1} = \\mathbf{0}$. Thus $\\lambda = 0$ is an eigenvalue of $B$!',
        formulaLatex: 'B\\mathbf{1} = (A^3 - 2A^2 + A)\\mathbf{1} = (1 - 2 + 1)\\mathbf{1} = \\mathbf{0}',
        tinyExample:
          'Notice $B = A(A - I_n)^2$, so $(A - I_n)\\mathbf{1} = \\mathbf{0}$ kills $\\mathbf{1}$ immediately!',
        prereqNodeIds: ['la-mat-poly', 'la-eigen'],
      },
      {
        id: 'm7-c2-q4-req-3',
        label: '3. Non-Zero Vector in $\\text{Null}(B)$ Forces Infinitely Many Solutions (Option C)',
        whatYouNeed:
          'Since $\\mathbf{1} \\neq \\mathbf{0}$ solves $B\\mathbf{1} = \\mathbf{0}$, every real multiple $x = c\\mathbf{1}$ ($c \\in \\mathbb{R}$) solves $B(c\\mathbf{1}) = c\\mathbf{0} = \\mathbf{0}$ — giving infinitely many solutions! (Option B "no solution" and Option D "exact finite $n$" are impossible for any real homogeneous system!)',
        formulaLatex: 'B\\mathbf{1} = \\mathbf{0}\\;(\\mathbf{1} \\neq \\mathbf{0}) \\implies \\{c\\mathbf{1} : c \\in \\mathbb{R}\\} \\subseteq \\text{Null}(B) \\implies \\infty \\text{ solutions}',
        tinyExample:
          'If $\\dim(\\text{Null}(B)) \\ge 1$ over $\\mathbb{R}$, there are infinitely many real scalars $c$, hence infinitely many solutions $c\\mathbf{1}$.',
        prereqNodeIds: ['la-null-col-space', 'la-linear-sys', 'homogeneous-eq'],
      },
    ],
    takeaways: [
      'Equal **row sums** $= s \\implies A\\mathbf{1} = s\\mathbf{1}$ (eigenvalue $s$, eigenvector $\\mathbf{1}$); equal **column sums** $= s \\implies A^T\\mathbf{1} = s\\mathbf{1}$ (same eigenvalue $s$ for $A$!).',
      'To test if $B = p(A)$ is singular when you know an eigenvalue $\\lambda$ of $A$, just check whether **$p(\\lambda) = 0$** — takes 2 seconds!',
      'A homogeneous linear system over $\\mathbb{R}$ can **ONLY** have $1$ solution or $\\infty$ solutions — instantly cross out "No solution" and "Exactly $n$ solutions"!',
    ],
  },

  // =========================================================================
  // Q17: GATE DA 2025 · Q.28 (m7-c2-q5)
  // =========================================================================
  'm7-c2-q5': {
    questionId: 'm7-c2-q5',
    questionBreakdown: [
      {
        piece: '$x \\in \\mathbb{R}^n$ ($n \\ge 2$) be a unit vector ($x^T x = 1$)',
        meaning:
          '$x$ is an $n$-dimensional column arrow of exact Euclidean length $1$ ($\\|x\\|_2^2 = x^T x = 1$, so $x \\neq \\mathbf{0}$).',
        unpackNodeIds: ['vec-rn', 'dot-product', 'l2-norm'],
      },
      {
        piece: '$A = I_n + x x^T$',
        meaning:
          'A **rank-1 update of the identity**: $x x^T$ is an $n \\times n$ symmetric rank-1 outer-product matrix added to $I_n$. Never expand an $n \\times n$ determinant — just test how $A$ acts along $x$ and perpendicular to $x$ ($x^\\perp$)!',
        unpackNodeIds: ['la-rank1', 'la-identity-mat', 'la-orthog-comp'],
      },
      {
        piece: '$\\text{rank}(A) = n$, $A$ is invertible, $0$ is an eigenvalue, $\\det(A) = 1$',
        meaning:
          'MSQ asking you to read off rank, invertibility, whether $0$ is in the spectrum, and the exact determinant $\\det(A)$ directly from the complete list of $n$ eigenvalues.',
        unpackNodeIds: ['la-eigen', 'la-trace-det-eig', 'la-invertible'],
      },
    ],
    whatWeAreSolvingFor:
      'Find all $n$ eigenvalues of the rank-1 update $A = I_n + xx^T$ by splitting $\\mathbb{R}^n = \\text{span}(x) \\oplus x^\\perp$, then immediately read off $\\text{rank}(A)$, invertibility, and $\\det(A) = \\prod \\lambda_i$.',
    requirements: [
      {
        id: 'm7-c2-q5-req-1',
        label: '1. Find All $n$ Eigenvalues Directly via $\\text{span}(x)$ and $x^\\perp$',
        whatYouNeed:
          'Use associativity $(xx^T)w = x(x^T w)$! Along $x$: $Ax = x + x(x^T x) = x + x(1) = 2x$ (eigenvalue **$\\lambda_1 = 2$**, multiplicity $1$). For any of the $n - 1$ independent directions $v \\in x^\\perp$ ($x^T v = 0$): $Av = v + x(0) = 1 \\cdot v$ (eigenvalue **$\\lambda = 1$**, multiplicity $n - 1$)!',
        formulaLatex: 'Ax = (1 + x^T x)x = 2x; \\qquad Av = v + x(0) = 1 \\cdot v \\;(\\forall v \\in x^\\perp) \\implies \\text{eig}(A) = \\{2,\\; \\underbrace{1, \\dots, 1}_{n-1}\\}',
        tinyExample:
          'For $n = 3$ and $x = [1, 0, 0]^T$: $A = I_3 + xx^T = \\text{diag}(2, 1, 1)$ — eigenvalues are visibly $2, 1, 1$!',
        prereqNodeIds: ['la-rank1', 'la-orthog-comp', 'la-eigen'],
      },
      {
        id: 'm7-c2-q5-req-2',
        label: '2. Read Off $\\det(A) = 2$, $\\text{rank}(A) = n$, and Invertibility from the Spectrum',
        whatYouNeed:
          'Every eigenvalue is strictly positive ($2$ and $1$): so $0$ is NOT an eigenvalue (Option C FALSE), $\\det(A) = \\prod \\lambda_i = 2 \\cdot 1^{n-1} = 2 \\neq 1$ (Option D FALSE), $\\det(A) \\neq 0 \\implies A$ is invertible (Option B TRUE), and $\\text{rank}(A) = n$ (Option A TRUE)!',
        formulaLatex: '\\det(A) = 2 \\cdot 1^{n-1} = 2 \\neq 0 \\implies \\text{rank}(A) = n,\\; A \\text{ is invertible},\\; 0 \\notin \\text{eig}(A)',
        tinyExample:
          'Bonus sanity check: $v^T A v = \\|v\\|_2^2 + (x^T v)^2 > 0$ for all $v \\neq \\mathbf{0}$ (SPD!), and $A^{-1} = I_n - \\frac{1}{2}xx^T$.',
        prereqNodeIds: ['la-trace-det-eig', 'la-invertible', 'la-sym-psd'],
      },
    ],
    takeaways: [
      'Memorize the **Rank-1 Update Spectrum**: for ANY $c \\in \\mathbb{R}$ and $x \\neq \\mathbf{0}$, $I_n + c\\,xx^T$ has eigenvalues $\\{1 + c\\|x\\|_2^2,\\; 1, \\dots, 1\\}$ and $\\det(I_n + c\\,xx^T) = 1 + c\\|x\\|_2^2$!',
      'Watch the sign: **$I_n + xx^T$** ($\\|x\\|_2 = 1$) has $\\det = 2$ (invertible SPD), whereas **$I_n - xx^T$** has $\\lambda_1 = 0$ and $\\det = 0$ (singular projection!).',
      'Quickest sanity check for any unit-vector matrix formula: plug in $x = [1, 0, \\dots, 0]^T$ so $A$ becomes a simple diagonal matrix $\\text{diag}(2, 1, \\dots, 1)$!',
    ],
  },

  // =========================================================================
  // Q18: GATE DA 2026 · Q.46 (m7-c2-q6)
  // =========================================================================
  'm7-c2-q6': {
    questionId: 'm7-c2-q6',
    questionBreakdown: [
      {
        piece: '$M(t) = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & \\cos t & -\\sin t \\\\ 0 & \\sin t & \\cos t \\end{bmatrix}$',
        meaning:
          'A **$3 \\times 3$ block-diagonal rotation matrix**: the top-left $1 \\times 1$ block fixes the $x$-axis ($1$), while the bottom-right $2 \\times 2$ block spins the $yz$-plane by angle $t$.',
        unpackNodeIds: ['la-matrix-basics', 'la-rotation'],
      },
      {
        piece: 'for $t \\in [-\\pi, \\pi]$',
        meaning:
          'The search window includes **BOTH negative angles $[-\\pi, 0)$ AND positive angles $[0, \\pi]$** — watch out for options that forget the negative solution $-t$!',
        unpackNodeIds: ['set-notation'],
      },
      {
        piece: 'sum of the eigenvalues of $M(t)$ equals $1 + \\sqrt{2}$',
        meaning:
          'Do NOT even need to factor the characteristic polynomial! For **EVERY** square matrix (even with complex eigenvalues!), the sum of all eigenvalues ALWAYS equals the **trace** (sum of diagonal entries)!',
        unpackNodeIds: ['la-trace-det-eig', 'la-trace', 'la-eigen'],
      },
    ],
    whatWeAreSolvingFor:
      'Set the trace of $M(t)$ (which equals the sum of its 3 eigenvalues, including complex conjugates) equal to $1 + \\sqrt{2}$, solve for $\\cos t$, and collect EVERY angle $t$ in $[-\\pi, \\pi]$.',
    requirements: [
      {
        id: 'm7-c2-q6-req-1',
        label: '1. Sum of Eigenvalues Equals Trace — Even When Two Eigenvalues Are Complex!',
        whatYouNeed:
          'The eigenvalues of $M(t)$ are $1$ and $\\cos t \\pm i\\sin t$; their imaginary parts $\\pm i\\sin t$ cancel when summed, matching the universal identity $\\sum \\lambda_i = \\text{tr}(M(t)) = 1 + \\cos t + \\cos t = 1 + 2\\cos t$!',
        formulaLatex: '\\lambda_1 + \\lambda_2 + \\lambda_3 = \\text{tr}(M(t)) = 1 + \\cos t + \\cos t = 1 + 2\\cos t',
        tinyExample:
          'At $t = \\pi/2$: eigenvalues are $1, +i, -i$, whose sum is $1 + i - i = 1 = 1 + 2\\cos(\\pi/2) = \\text{tr}(M(\\pi/2))$.',
        prereqNodeIds: ['la-trace-det-eig', 'la-trace', 'la-rotation'],
      },
      {
        id: 'm7-c2-q6-req-2',
        label: '2. Solve $1 + 2\\cos t = 1 + \\sqrt{2}$ Across the FULL Interval $[-\\pi, \\pi]$',
        whatYouNeed:
          'Subtract $1$ and divide by $2$: $\\cos t = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}$. Because cosine is an **even** function ($\\cos(-t) = \\cos t$), BOTH $t = +\\pi/4$ AND $t = -\\pi/4$ lie inside $[-\\pi, \\pi]$ — giving $\\{\\pi/4, -\\pi/4\\}$ (Option B, NOT Option A)!',
        formulaLatex: '1 + 2\\cos t = 1 + \\sqrt{2} \\implies \\cos t = \\frac{1}{\\sqrt{2}} \\implies t \\in \\left\\{\\frac{\\pi}{4},\\; -\\frac{\\pi}{4}\\right\\}',
        tinyExample:
          'Check $-\\pi/4$: $\\cos(-\\pi/4) = \\cos(\\pi/4) = 1/\\sqrt{2} \\implies \\text{tr} = 1 + 2(1/\\sqrt{2}) = 1 + \\sqrt{2}$ ✓!',
        prereqNodeIds: ['la-trace-det-eig', 'la-char-poly'],
      },
    ],
    takeaways: [
      '**10-Second Eigenvalue-Sum Shortcut**: Never solve a $3 \\times 3$ characteristic polynomial when asked for the *sum* of eigenvalues — just add the main diagonal ($\\text{tr}$)!',
      'Complex conjugate eigenvalues $a \\pm bi$ ALWAYS have a real sum $2a$ that is already captured inside $\\text{tr}(M)$ — you do not exclude complex eigenvalues when summing!',
      'Whenever solving $\\cos t = c$ on $[-\\pi, \\pi]$, **always pair $+t_0$ with $-t_0$** (since $\\cos(-t) = \\cos t$) so you never fall for an incomplete single-angle distractor like Option A.',
    ],
  },

  // =========================================================================
  // Q19: GATE DA 2024 · Q.61 (m7-c3-q2)
  // =========================================================================
  'm7-c3-q2': {
    questionId: 'm7-c3-q2',
    questionBreakdown: [
      {
        piece: '$u = [1, 2, 3, 4, 5]^T \\in \\mathbb{R}^5$',
        meaning:
          'A single $5 \\times 1$ column vector whose squared Euclidean length is $u^T u = \\|u\\|_2^2 = 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 55$.',
        unpackNodeIds: ['vec-rn', 'dot-product', 'l2-norm'],
      },
      {
        piece: '$5 \\times 5$ matrix $M = u u^T$',
        meaning:
          'The **outer product** of $u$ with itself — a $5 \\times 5$ **rank-1**, **symmetric** ($M^T = M$), **positive semidefinite** ($x^T M x = (u^T x)^2 \\ge 0$) matrix! Never write out all $25$ entries.',
        unpackNodeIds: ['la-rank1', 'la-sym-psd'],
      },
      {
        piece: 'sum of all five singular values $\\sum_{i=1}^5 \\sigma_i$ of $M$',
        meaning:
          'Each singular value $\\sigma_i = \\sqrt{\\lambda_i(M^T M)} \\ge 0$. Because $M$ has **rank $1$**, FOUR of the five singular values are immediately $0$, and only $\\sigma_1$ is non-zero!',
        unpackNodeIds: ['la-svd', 'la-rank-nullity'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the rank-1 symmetric PSD structure of $M = uu^T$ to find its sole non-zero singular value $\\sigma_1 = \\|u\\|_2^2$ (with $\\sigma_2 = \\dots = \\sigma_5 = 0$), and sum all five singular values.',
    requirements: [
      {
        id: 'm7-c3-q2-req-1',
        label: '1. Rank-1 Matrix $M = uu^T$ Has Only ONE Non-Zero Singular Value $\\sigma_1$',
        whatYouNeed:
          'Every column of $M = uu^T$ is a multiple of the single vector $u$, so $\\text{rank}(M) = 1$. Since the number of strictly positive singular values ALWAYS equals $\\text{rank}(M)$, we immediately get $\\sigma_2 = \\sigma_3 = \\sigma_4 = \\sigma_5 = 0$!',
        formulaLatex: '\\text{rank}(uu^T) = 1 \\implies \\sigma_2 = \\sigma_3 = \\sigma_4 = \\sigma_5 = 0',
        tinyExample:
          'For $u = [1, 2]^T$, $uu^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ has Col 2 $= 2 \\cdot$ Col 1 (rank $1$), so $\\sigma_2 = 0$.',
        prereqNodeIds: ['la-svd', 'la-rank1', 'la-rank-nullity'],
      },
      {
        id: 'm7-c3-q2-req-2',
        label: '2. Compute $\\sigma_1 = \\|u\\|_2^2 = 55$ (NOT $\\sqrt{55}$!)',
        whatYouNeed:
          'Since $M = uu^T$ is symmetric PSD, $\\sigma_1(M) = \\lambda_1(M)$! Testing $M$ on $u$ gives $Mu = u(u^T u) = \\|u\\|_2^2 u$, so $\\sigma_1 = \\|u\\|_2^2 = 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1 + 4 + 9 + 16 + 25 = 55$. (Check via $M^T M = \\|u\\|_2^2 uu^T \\implies \\lambda_1(M^T M) = (\\|u\\|_2^2)^2 = 55^2 \\implies \\sigma_1 = \\sqrt{55^2} = 55$!)',
        formulaLatex: '\\sigma_1 = \\|u\\|_2^2 = 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 55 \\implies \\sum_{i=1}^5 \\sigma_i = 55 + 0 + 0 + 0 + 0 = 55',
        tinyExample:
          'Writing unit vector $\\hat{u} = u / \\sqrt{55}$ directly displays the SVD: $M = 55\\,\\hat{u}\\hat{u}^T$, so $\\sigma_1 = 55$!',
        prereqNodeIds: ['la-svd', 'la-sym-psd', 'l2-norm', 'la-eigen'],
      },
    ],
    takeaways: [
      'Memorize the **Rank-1 Singular Value Formula**: for ANY $M = uv^T$, the sole non-zero singular value is **$\\sigma_1 = \\|u\\|_2 \\|v\\|_2$** (and all other $\\sigma_i = 0$).',
      'For $M = uu^T$, $\\sigma_1 = \\|u\\|_2 \\|u\\|_2 = \\|u\\|_2^2 = \\text{tr}(uu^T)$ — **do NOT take a square root** and write $\\sqrt{55}$!',
      'Quick cross-check: for any symmetric PSD matrix, $\\sum \\sigma_i = \\sum \\lambda_i = \\text{tr}(M) = \\sum u_i^2 = 55$.',
    ],
  },

  // =========================================================================
  // Q20: GATE DA 2025 · Q.38 (Module 7 Ch.3 SPD/PSD view) (m7-c3-q3)
  // =========================================================================
  'm7-c3-q3': {
    questionId: 'm7-c3-q3',
    questionBreakdown: [
      {
        piece: '$\\{x_1, x_2, \\dots, x_n\\}$ be $n$ linearly independent column vectors in $\\mathbb{R}^n$',
        meaning:
          'Stack them into $X = [x_1 \\; \\cdots \\; x_n] \\in \\mathbb{R}^{n \\times n}$: linear independence means $Xv = v_1 x_1 + \\cdots + v_n x_n \\neq \\mathbf{0}$ for EVERY non-zero vector $v \\neq \\mathbf{0}$!',
        unpackNodeIds: ['la-lin-indep', 'la-matrix-mult'],
      },
      {
        piece: '$n \\times n$ matrix $A$ with entries $A_{ij} = x_i^T x_j$',
        meaning:
          'The pairwise dot-product matrix is the **Gram matrix** $A = X^T X$, which is automatically symmetric ($A^T = A$) and has quadratic form $v^T A v = \\|Xv\\|_2^2$!',
        unpackNodeIds: ['la-gram', 'la-sym-psd', 'dot-product'],
      },
      {
        piece: 'Options: invertible / $0$ is an eigenvalue / orthogonal / $\\det(A) < 0$',
        meaning:
          'Test all 4 spectral/structural properties of $A = X^T X$ using positive definiteness ($v^T A v > 0$) and a tiny $2 \\times 2$ counterexample.',
        unpackNodeIds: ['la-sym-psd', 'la-invertible', 'la-orthog-mat', 'la-det'],
      },
    ],
    whatWeAreSolvingFor:
      'Write $A = X^T X$, prove $A$ is Symmetric Positive Definite ($v^T A v = \\|Xv\\|_2^2 > 0$ for all $v \\neq \\mathbf{0}$), and use SPD properties ($\\lambda_i > 0$, $\\det A > 0$) to identify the sole ALWAYS-true option.',
    requirements: [
      {
        id: 'm7-c3-q3-req-1',
        label: '1. Factor $A = X^T X$ and Prove It Is Symmetric Positive Definite (SPD)',
        whatYouNeed:
          'With $X = [x_1 \\; \\cdots \\; x_n]$, $A = X^T X$ is symmetric ($A^T = A$). For EVERY non-zero $v \\in \\mathbb{R}^n$, $v^T A v = v^T X^T X v = \\|Xv\\|_2^2 > 0$ because linear independence forbids $Xv = \\mathbf{0}$! Thus $A$ is strictly **SPD**.',
        formulaLatex: 'A = X^T X \\implies v^T A v = (Xv)^T(Xv) = \\|Xv\\|_2^2 > 0 \\quad \\forall\\, v \\neq \\mathbf{0} \\;(\\text{SPD!})',
        tinyExample:
          'For $x_1 = [2, 0]^T, x_2 = [0, 1]^T$: $A = \\begin{bmatrix} 4 & 0 \\\\ 0 & 1 \\end{bmatrix}$, and $v^T A v = 4v_1^2 + v_2^2 > 0$ whenever $v \\neq \\mathbf{0}$.',
        prereqNodeIds: ['la-gram', 'la-sym-psd', 'la-lin-indep'],
      },
      {
        id: 'm7-c3-q3-req-2',
        label: '2. SPD Forces $\\lambda_i > 0$, $\\det(A) > 0$, and Invertibility (A TRUE; B & D FALSE)',
        whatYouNeed:
          'For any eigenpair $Av = \\lambda v$ with $\\|v\\|_2 = 1$, $\\lambda = v^T A v = \\|Xv\\|_2^2 > 0$: so EVERY eigenvalue is strictly positive ($0$ is NEVER an eigenvalue — kills B!), $\\det(A) = \\prod \\lambda_i = (\\det X)^2 > 0$ (kills D!), and $A$ is ALWAYS invertible (Option A TRUE)!',
        formulaLatex: '\\lambda_i > 0 \\;\\forall i \\implies 0 \\notin \\text{eig}(A),\\; \\det(A) = (\\det X)^2 > 0,\\; A \\text{ is invertible}',
        tinyExample:
          'And to kill Option C (orthogonal): take independent $x_1 = [2, 0]^T, x_2 = [0, 1]^T \\implies A = \\text{diag}(4, 1) \\implies A^T A = \\text{diag}(16, 1) \\neq I_2$!',
        prereqNodeIds: ['la-sym-psd', 'la-trace-det-eig', 'la-invertible', 'la-orthog-mat'],
      },
    ],
    takeaways: [
      'Gram matrix $A = X^T X$ is **ALWAYS symmetric PSD** ($\\lambda_i \\ge 0$), and becomes **strictly SPD** ($\\lambda_i > 0$, $\\det A > 0$, invertible) iff the columns of $X$ are linearly independent.',
      'Instant SPD triple-kill: once you prove $v^T A v > 0\\;\\forall v \\neq \\mathbf{0}$, immediately rule out $\\lambda = 0$, negative eigenvalues, singular $A$, and $\\det(A) \\le 0$!',
      'Remember **linearly independent $\\neq$ orthonormal**: scaling a basis vector to length $2$ ($x_1 = [2, 0]^T$) keeps independence while instantly breaking $A^T A = I_n$!',
    ],
  },

  // =========================================================================
  // Q21: GATE DA 2025 · Q.50 (m7-c3-q4)
  // =========================================================================
  'm7-c3-q4': {
    questionId: 'm7-c3-q4',
    questionBreakdown: [
      {
        piece: '$\\{x_1, x_2, x_3, x_4, x_5\\}$ be an orthonormal set of vectors in $\\mathbb{R}^{10}$',
        meaning:
          'Five $10$-dimensional vectors that each have **length $1$** ($x_i^T x_i = 1$) and stand at **$90^\\circ$ to each other** ($x_i^T x_j = 0$ for $i \\neq j$). Stacking them into $Q \\in \\mathbb{R}^{10 \\times 5}$ gives $Q^T Q = I_5$.',
        unpackNodeIds: ['orthonormal-basis', 'orthogonality', 'vec-rn'],
      },
      {
        piece: '$A = \\sum_{i=1}^5 x_i x_i^T \\in \\mathbb{R}^{10 \\times 10}$',
        meaning:
          'Sum of $5$ symmetric rank-1 outer products — which equals **$A = Q Q^T$**, the **$10 \\times 10$ orthogonal projection matrix** onto the $5$-D subspace $U = \\text{span}(x_1, \\dots, x_5)$! (Watch out: $Q$ is tall $10 \\times 5$, so $Q Q^T \\neq I_{10}$!)',
        unpackNodeIds: ['la-rank1', 'la-proj', 'la-orthog-comp'],
      },
      {
        piece: 'eigenvalues, singular values identical to eigenvalues, $\\text{rank}(A) = 10$, negative eigenvalue',
        meaning:
          'MSQ testing all 4 spectral facts of a rank-5 symmetric PSD orthogonal projection in $\\mathbb{R}^{10}$ — especially the crucial link between eigenvalues and singular values.',
        unpackNodeIds: ['la-eigen', 'la-svd', 'la-sym-psd', 'la-rank-nullity'],
      },
    ],
    whatWeAreSolvingFor:
      'Recognize $A = \\sum_{i=1}^5 x_i x_i^T = Q Q^T$ as a rank-5 symmetric PSD orthogonal projection in $\\mathbb{R}^{10}$, find all $10$ eigenvalues, and check whether its singular values match its eigenvalues.',
    requirements: [
      {
        id: 'm7-c3-q4-req-1',
        label: '1. Find All $10$ Eigenvalues Directly Using Orthonormality ($U$ vs. $U^\\perp$)',
        whatYouNeed:
          'For each $x_k$ ($k = 1, \\dots, 5$): $A x_k = \\sum_{i=1}^5 x_i(x_i^T x_k) = x_k(1) + 0 = 1 \\cdot x_k$ (five $\\lambda = 1$!). For any $v \\in U^\\perp$ ($\\dim U^\\perp = 10 - 5 = 5$, all $x_i^T v = 0$): $Av = \\mathbf{0} = 0 \\cdot v$ (five $\\lambda = 0$!). So **Option A is TRUE**, $\\text{rank}(A) = 5 \\neq 10$ (**C FALSE**), and no $\\lambda < 0$ (**D FALSE**)!',
        formulaLatex: 'A x_k = 1 \\cdot x_k \\;(5 \\text{ times}), \\qquad Av = 0 \\cdot v \\;(\\forall v \\in U^\\perp,\\; 5 \\text{ times}) \\implies \\text{eig}(A) = \\{1^5, 0^5\\}',
        tinyExample:
          'In $\\mathbb{R}^{10}$, picking the first 5 standard basis vectors gives $A = \\text{diag}(1,1,1,1,1,0,0,0,0,0)$ — visibly five $1$s, five $0$s, rank $5$!',
        prereqNodeIds: ['la-proj', 'la-orthog-comp', 'la-eigen', 'orthonormal-basis'],
      },
      {
        id: 'm7-c3-q4-req-2',
        label: '2. Symmetric + PSD ($\\lambda_i \\ge 0$) Guarantees Singular Values Equal Eigenvalues (Option B TRUE)',
        whatYouNeed:
          'Because $A^T = A$ and $A^2 = (QQ^T)(QQ^T) = Q(Q^T Q)Q^T = QQ^T = A$, we get $A^T A = A$! Hence $\\sigma_i(A) = \\sqrt{\\lambda_i(A^T A)} = \\sqrt{\\lambda_i(A)}$, giving five $\\sqrt{1} = 1$s and five $\\sqrt{0} = 0$s — **100% identical** to the eigenvalues!',
        formulaLatex: 'A^T = A \\text{ and } \\lambda_i \\ge 0 \\implies \\sigma_i(A) = |\\lambda_i(A)| = \\lambda_i(A) \\in \\{1^5, 0^5\\}',
        tinyExample:
          'Caution: $\\sigma_i = \\lambda_i$ requires BOTH symmetry AND $\\lambda_i \\ge 0$ (if a symmetric matrix had $\\lambda = -2$, then $\\sigma = |-2| = +2 \\neq -2$!).',
        prereqNodeIds: ['la-svd', 'la-sym-psd', 'la-proj'],
      },
    ],
    takeaways: [
      'Sum of $r$ orthonormal outer products $\\sum_{i=1}^r x_i x_i^T$ in $\\mathbb{R}^n$ is ALWAYS the rank-$r$ symmetric PSD orthogonal projection $QQ^T$ with eigenvalues $=$ singular values $= \\{1^r, 0^{n-r}\\}$.',
      'Watch tall $Q \\in \\mathbb{R}^{n \\times r}$ ($r < n$): **$Q^T Q = I_r$**, whereas **$Q Q^T$ is rank $r < n$** (NEVER $I_n$!).',
      'Remember the exact condition for **"singular values = eigenvalues"**: $A$ must be **symmetric AND positive semidefinite** ($A^T = A$ and all $\\lambda_i \\ge 0$).',
    ],
  },

  // =========================================================================
  // Q22: GATE DA 2026 · Q.65 (m7-c3-q5)
  // =========================================================================
  'm7-c3-q5': {
    questionId: 'm7-c3-q5',
    questionBreakdown: [
      {
        piece: '$n \\ge 2$ and $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\in \\mathbb{R}^{n \\times n}$',
        meaning:
          'The $n \\times n$ **symmetric centering projection matrix** ($A^T = A = A^2$) onto the $(n-1)$-dimensional zero-sum hyperplane $\\mathbf{1}^\\perp$. Crucially, **$n \\ge 2$** guarantees $\\dim(\\mathbf{1}^\\perp) = n - 1 \\ge 1$ (non-empty!).',
        unpackNodeIds: ['la-proj', 'la-rank1', 'la-orthog-comp'],
      },
      {
        piece: '$x^T x = 1$',
        meaning:
          'Restrict $x \\in \\mathbb{R}^n$ to lie on the **unit sphere** $\\|x\\|_2 = 1$ (squared length $x_1^2 + \\cdots + x_n^2 = 1$).',
        unpackNodeIds: ['dot-product', 'l2-norm'],
      },
      {
        piece: '$\\max_{x^T x = 1} x^T A x$',
        meaning:
          'Find the **largest possible value** of the quadratic form $x^T A x$ over all unit vectors $x$. Because $A$ is symmetric, this is literally the **Rayleigh quotient maximum** $\\lambda_{\\max}(A)$!',
        unpackNodeIds: ['la-rayleigh', 'la-sym-psd', 'la-eigen'],
      },
    ],
    whatWeAreSolvingFor:
      'Maximize the symmetric quadratic form $x^T A x$ over unit vectors $x^T x = 1$ for the centering projection $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($n \\ge 2$), either via the Rayleigh Quotient Theorem ($\\lambda_{\\max}(A)$) or direct expansion.',
    requirements: [
      {
        id: 'm7-c3-q5-req-1',
        label: '1. Fast Path — Rayleigh Quotient Theorem: $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A)$',
        whatYouNeed:
          'First confirm $A^T = A$ (symmetric!). Next read the eigenvalues of the centering projection $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$: $A\\mathbf{1} = \\mathbf{0}$ gives $\\lambda = 0$ (once), and $Av = v$ for every $v \\in \\mathbf{1}^\\perp$ gives **$\\lambda = 1$** ($n - 1 \\ge 1$ times). Hence $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A) = 1$!',
        formulaLatex: 'A^T = A \\text{ and } \\text{eig}(A) = \\{1^{n-1}, 0^1\\} \\;(n \\ge 2) \\implies \\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A) = 1',
        tinyExample:
          'Why did the stem say $n \\ge 2$? If $n = 1$, $A = [0]$ has NO $\\lambda = 1$ eigenvalue, so the max would drop to $0$!',
        prereqNodeIds: ['la-rayleigh', 'la-proj', 'la-eigen'],
      },
      {
        id: 'm7-c3-q5-req-2',
        label: '2. Zero-Theorem Verification — Expand $x^T A x$ & Plug in an Explicit Unit Vector',
        whatYouNeed:
          'Expand directly: $x^T A x = x^T x - \\frac{1}{n}(\\mathbf{1}^T x)^2 = 1 - \\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2 \\le 1$ (since any square is $\\ge 0$). Confirm $1$ is actually achieved (using $n \\ge 2$) at unit vector $x_0 = \\left[\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0, \\dots, 0\\right]^T$: $x_0^T x_0 = 1$ and $\\sum (x_0)_i = 0 \\implies x_0^T A x_0 = 1$!',
        formulaLatex: 'x^T A x = 1 - \\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2 \\le 1, \\qquad \\text{attained at } x_0 = \\left[\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0, \\dots, 0\\right]^T',
        tinyExample:
          'At $n = 2$, $x_0 = [1/\\sqrt{2}, -1/\\sqrt{2}]^T$ has $x_0^T x_0 = 1/2 + 1/2 = 1$ and sum $= 0$, hitting $x_0^T A x_0 = 1 - 0 = 1$ exactly!',
        prereqNodeIds: ['la-sym-psd', 'l2-norm', 'la-orthog-comp'],
      },
    ],
    takeaways: [
      'Whenever a GATE problem asks for **$\\max_{x^T x = 1} x^T A x$** (or $\\min$) for a **symmetric** matrix $A$, instantly write **$\\lambda_{\\max}(A)$** (or $\\lambda_{\\min}(A)$)!',
      'Always verify two guards before finalizing: (1) **$A$ is symmetric** ($A^T = A$; if not, symmetrize $\\frac{A + A^T}{2}$ first!), and (2) the $\\lambda_{\\max}$ eigenspace has dimension $\\ge 1$ (here guaranteed by $n \\ge 2$).',
      'Geometrically, $x^T A x = x^T A^T A x = \\|Ax\\|_2^2$ is the squared length of $x$’s orthogonal shadow onto $\\mathbf{1}^\\perp$ — clearly capped at $\\|x\\|_2^2 = 1$ and hit whenever $x$ lies flat inside $\\mathbf{1}^\\perp$!',
    ],
  },
}
