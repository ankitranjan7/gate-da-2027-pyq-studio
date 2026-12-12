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
}
