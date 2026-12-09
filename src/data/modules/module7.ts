import type { ChapterData } from '../../types/curriculum'

export const MODULE_7_CHAPTERS: ChapterData[] = [
  {
    id: 'la2-ch1',
    number: 1,
    title: 'Orthogonal Projections, Gram-Schmidt QR & Rotation Matrices',
    shortTitle: 'Projections, QR & Rotations',
    estimatedHours: 3.5,
    dayLabel: 'Week 3 · Day 4',
    tagline:
      'Discover why perpendicular axes make Linear Algebra feel like magic! Together we will spin vectors with rotation matrices without changing their length, drop clean orthogonal shadows onto lines and subspaces, straighten any basis via Gram-Schmidt $A = QR$, and unlock the geometry powering Least Squares and centering matrices.',
    syllabusMapping: [
      'Vector spaces, orthogonality, orthonormal bases & orthogonal matrices',
      'Orthogonal projections, projection matrices & Gram-Schmidt QR factorization',
      'Rotation matrices and norm-preserving linear transformations',
    ],
    whatIsImportant: [
      'Orthogonal matrices ($Q^T Q = I_n$): norm preservation $\\|Qx\\|_2 = \\|x\\|_2$ and $2\\times 2$ rotation powers $R(\\theta)^k = R(k\\theta)$ (GATE DA 2025 Q.52, 2026 Q.21)',
      'Orthogonal projection matrices ($P^2 = P = P^T$): nullity $n - \\dim U$, eigenvalues $\\in \\{0, 1\\}$, and $\\text{rank}(P) = \\text{tr}(P)$ (GATE DA 2024 Q.49, 2025 Q.50)',
      'Centering projection matrix $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$: symmetric, idempotent ($M^2 = M$, NOT $I_n$), trace $n - 1$ (GATE DA 2026 Q.52)',
      'Gram-Schmidt orthogonalization & $A = QR$ factorization for clean least-squares solving $R\\hat{x} = Q^T b$',
    ],
    whatIsNotImportant: [
      'Householder reflections or Givens rotations implementation details — 0 GATE DA marks',
      'Infinite-dimensional Hilbert space projections or Fourier orthogonal series',
    ],
    inboundStream:
      'Module 6 (Linear Algebra I): Vector spaces, subspaces, linear independence, rank-nullity, and $Ax = b$ solution sets.',
    outboundStream: [
      'Module 7 Ch.2–3: Spectral Theorem ($Q\\Lambda Q^T$) and SVD ($U\\Sigma V^T$) orthogonal bases',
      'Module 14 (ML): Ordinary Least Squares closed form $(X^T X)^{-1} X^T y$ as orthogonal projection',
      'Module 15 (ML): Mean-centering & orthogonal principal components in PCA (GATE DA 2026 Q.11)',
    ],
    glossary: [
      {
        term: 'Orthogonal Vectors',
        symbol: '$u^T v = 0$',
        category: 'Linear Algebra',
        plainEnglish:
          'Two vectors are orthogonal when they meet at an exact $90^\\circ$ right angle, meaning their dot product vanishes and they share zero component along each other.',
        whyItExists:
          'Perpendicular directions decouple multi-dimensional math completely—turning tangled sums of squares into clean Pythagorean additions with zero cross-terms.',
        howItWorks: [
          '**Zero Dot Product:** $u^T v = \\sum u_i v_i = 0$ (and $\\mathbf{0}$ is trivially orthogonal to every vector).',
          '**Pythagorean Theorem in $\\mathbb{R}^n$:** Whenever $u^T v = 0$, $\\|u + v\\|_2^2 = \\|u\\|_2^2 + \\|v\\|_2^2$ with zero $2u^T v$ cross-term!',
          '**Automatic Independence:** Any set of mutually orthogonal **non-zero** vectors is automatically linearly independent.',
        ],
        tinyExample:
          '$[3, 4]^T$ and $[-4, 3]^T$ are orthogonal because $3(-4) + 4(3) = 0$, and $\\|[3,4]^T + [-4,3]^T\\|_2^2 = 50 = 25 + 25$.',
        howItConnects:
          'Foundation for orthogonal bases, projections, Spectral Theorem, SVD, and uncorrelated principal components in PCA (**GATE DA 2026 Q.11**).',
        prerequisiteTerms: ['Vector, Norm & Dot Product'],
      },
      {
        term: 'Orthonormal Set / Basis',
        symbol: '$q_i^T q_j = \\delta_{ij}$',
        category: 'Linear Algebra',
        plainEnglish:
          'Think of an orthonormal set as perpendicular unit rulers: every vector has exact length $1$, and every distinct pair meets at $90^\\circ$ — guaranteeing automatic linear independence.',
        whyItExists:
          'Expanding a vector in a tilted basis requires solving a linear system $Ac = x$, whereas in an orthonormal basis every coordinate is just one instant dot product $c_i = q_i^T x$!',
        howItWorks: [
          '**Kronecker Delta Rule ($\\delta_{ij}$):** $q_i^T q_i = \\|q_i\\|_2^2 = 1$ (unit length) and $q_i^T q_j = 0$ for all $i \\neq j$ (perpendicular).',
          '**Effortless Coordinates:** For any vector $x$ in the span, $x = (q_1^T x)q_1 + \\dots + (q_k^T x)q_k$—no matrix inversion needed!',
        ],
        tinyExample:
          '$\\{\\frac{1}{\\sqrt{2}}[1, 1]^T,\\; \\frac{1}{\\sqrt{2}}[-1, 1]^T\\}$ is an orthonormal basis of $\\mathbb{R}^2$: each has length $1$ and their dot product is $0$.',
        howItConnects:
          'Columns of every orthogonal matrix $Q$, $QR$ factor, Spectral basis, and SVD matrices $U, V$.',
        prerequisiteTerms: ['Orthogonal Vectors', 'Vector, Norm & Dot Product'],
      },
      {
        term: 'Orthogonal Matrix',
        symbol: '$Q^T Q = Q Q^T = I_n$',
        category: 'Linear Algebra',
        plainEnglish:
          'A square matrix whose columns are orthonormal is called orthogonal — its best superpower is that its inverse is simply its transpose ($Q^{-1} = Q^T$), saving you from elimination forever.',
        whyItExists:
          'Coordinate changes in PCA, QR, and SVD need transformations that never distort distances, never amplify numerical noise, and invert in zero arithmetic cost.',
        howItWorks: [
          '**Square + Orthonormal Columns:** $Q^T Q = I_n \\implies Q^{-1} = Q^T$ (and its rows are automatically orthonormal too!).',
          '**Determinant & Eigenvalues:** $\\det(Q) = \\pm 1$ ($+1$ for pure rotation, $-1$ for reflection), and every eigenvalue (real or complex) has magnitude $|\\lambda| = 1$.',
          '**Warning on Tall $Q$:** If $Q \\in \\mathbb{R}^{m\\times k}$ is rectangular ($m > k$) with orthonormal columns, then $Q^T Q = I_k$ holds, but $Q Q^T \\neq I_m$ (it is a projection matrix!).',
        ],
        tinyExample:
          'Any 2D rotation $R(\\theta)$ ($\\det = +1$) or reflection $\\text{diag}(1, -1)$ ($\\det = -1$) is an orthogonal matrix satisfying $Q^T Q = I_2$.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.52** (norm-preserving matrices) and **2026 Q.21**, and drives Spectral Theorem ($Q\\Lambda Q^T$) and SVD ($U\\Sigma V^T$).',
        prerequisiteTerms: ['Orthonormal Set / Basis', 'Matrix as a Linear Transformation'],
      },
      {
        term: 'Rotation Matrix',
        symbol: '$R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$',
        category: 'Linear Algebra',
        plainEnglish:
          'Multiplying by $R(\\theta)$ spins every 2D arrow counter-clockwise by angle $\\theta$ without stretching or flipping it; repeating the spin $k$ times simply adds the angles: $R(\\theta)^k = R(k\\theta)$.',
        whyItExists:
          'Multiplying a $2 \\times 2$ matrix $2026$ times by hand is impossible; spotting that it is a rotation turns $M^{2026}$ into a 5-second angle remainder modulo $2\\pi$.',
        howItWorks: [
          '**Spot-It Pattern:** Equal diagonal entries $\\cos\\theta$ and opposite off-diagonal entries $\\mp\\sin\\theta$ with $\\cos^2\\theta + \\sin^2\\theta = 1$ and $\\det = +1$.',
          '**Power Law:** $R(\\theta)^k = R(k\\theta)$ and $R(\\theta)^{-1} = R(-\\theta) = R(\\theta)^T$.',
          '**Complex Eigenvalues:** For $\\theta \\notin \\{0, \\pi\\}$, $R(\\theta)$ spins every non-zero vector off its line, so it has **no real eigenvectors** (eigenvalues are $e^{\\pm i\\theta}$).',
        ],
        tinyExample:
          'For $\\theta = 2\\pi/5$, $R(\\theta)^5 = R(2\\pi) = I_2$, so $R(\\theta)^{2026} = (I_2)^{405} R(\\theta) = R(\\theta)$ immediately!',
        howItConnects:
          'Directly solves **GATE DA 2026 Q.21** ($M^{2026}$) and **GATE DA 2026 Q.46** (block rotation trace $1 + 2\\cos t$).',
        prerequisiteTerms: ['Orthogonal Matrix'],
      },
      {
        term: 'Norm-Preserving Map (Isometry)',
        symbol: '$\\|Ax\\|_2 = \\|x\\|_2\\;\\forall x$',
        category: 'Linear Algebra',
        plainEnglish:
          'A rigid motion that keeps every vector’s length and every angle completely frozen — for real square matrices, preserving all Euclidean norms is 100% equivalent to $A^T A = I_n$.',
        whyItExists:
          'GATE MSQs often disguise orthogonal matrices behind geometric wording ("preserves Euclidean norm for all $x$") instead of writing $A^T A = I$; recognizing the equivalence unlocks all properties at once.',
        howItWorks: [
          '**Algebraic Proof:** $\\|Ax\\|_2^2 = \\|x\\|_2^2 \\iff x^T(A^T A)x = x^T I_n x$ for all $x \\iff A^T A = I_n$.',
          '**Automatic Bonuses:** Preserves all dot products ($(Ax)^T(Ay) = x^T y$), distances ($\\|Ax - Ay\\|_2 = \\|x - y\\|_2$), and invertibility ($\\text{rank} = n$, $|\\det A| = 1$).',
          '**Trap:** Does NOT guarantee real eigenvalues (e.g., $90^\\circ$ rotation has eigenvalues $\\pm i$)!',
        ],
        tinyExample:
          'Rotations and reflections are isometries; note that $R(\\pi/2) = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ preserves every length yet has complex eigenvalues $\\pm i$.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.52** (which properties follow from $\\|Ax\\|_2 = \\|x\\|_2$).',
        prerequisiteTerms: ['Orthogonal Matrix', 'Rotation Matrix', 'Vector, Norm & Dot Product'],
      },
      {
        term: 'Orthogonal Projection',
        symbol: '$p = Pb$',
        category: 'Linear Algebra',
        plainEnglish:
          'Think of dropping a vertical flashlight shadow from point $b$ straight down at $90^\\circ$ onto a line or subspace $U$ — the shadow $p$ is the single closest point in $U$ to $b$.',
        whyItExists:
          'When $Ax = b$ has no exact solution (noisy real-world data), you want the closest possible approximation inside $C(A)$—and Euclidean distance is minimized uniquely by dropping a $90^\\circ$ orthogonal shadow!',
        howItWorks: [
          '**Line Formula (1D):** Projecting $b$ onto non-zero line $a$ gives $p = \\frac{a^T b}{a^T a}\\,a$.',
          '**Perpendicular Error Rule:** The residual error $e = b - p$ satisfies $u^T e = 0$ for every $u \\in U$, so by Pythagoras $\\|b\\|_2^2 = \\|p\\|_2^2 + \\|e\\|_2^2$.',
        ],
        tinyExample:
          'Projecting $b = [3, 1]^T$ onto line $a = [1, 1]^T$ gives $p = \\frac{3+1}{1+1}[1,1]^T = [2, 2]^T$, with perpendicular error $e = [1, -1]^T$ ($e^T a = 0$).',
        howItConnects:
          'Geometric engine of Ordinary Least Squares regression, Gram-Schmidt orthogonalization, and PCA reconstruction error.',
        prerequisiteTerms: ['Orthogonal Vectors', 'Vector, Norm & Dot Product'],
      },
      {
        term: 'Projection Matrix',
        symbol: '$P^2 = P,\\; P^T = P$',
        category: 'Linear Algebra',
        plainEnglish:
          'The linear operator that performs orthogonal projection onto subspace $U$; it keeps everything in $U$ untouched (eigenvalue $1$) and flattens $U^\\perp$ to zero (eigenvalue $0$), with $\\text{tr}(P) = \\text{rank}(P) = \\dim U$.',
        whyItExists:
          'Packages orthogonal projection onto any subspace $U$ into one matrix $P$ whose algebraic identities ($P^2 = P = P^T$) solve rank, trace, nullity, and singular-value questions instantly.',
        howItWorks: [
          '**Two Explicit Formulas:** Using an orthonormal basis $Q$ of $U$: $P = Q Q^T$; using any independent basis $A$ of $U$: $P = A(A^T A)^{-1}A^T$.',
          '**Spectral Signature:** Eigenvalues are strictly $1$ (multiplicity $k = \\dim U$) and $0$ (multiplicity $n - k = \\text{nullity}(P)$), so $\\text{tr}(P) = \\text{rank}(P) = k$ and singular values equal eigenvalues!',
        ],
        tinyExample:
          'If $Q \\in \\mathbb{R}^{10\\times 5}$ has orthonormal columns, $P = Q Q^T$ has $P^2 = P = P^T$, $\\text{rank}(P) = \\text{tr}(P) = 5$, and $\\text{nullity}(P) = 5$.',
        howItConnects:
          'Directly tested across **GATE DA 2024 Q.49**, **2025 Q.50** (singular values of projection), and **2026 Q.52**.',
        prerequisiteTerms: ['Orthogonal Projection', 'Orthonormal Set / Basis', 'Eigenvalue & Eigenvector'],
      },
      {
        term: 'Normal Equations',
        symbol: '$A^T A \\hat{x} = A^T b$',
        category: 'Linear Algebra',
        plainEnglish:
          'When $Ax = b$ has no exact solution, forcing the error vector $b - A\\hat{x}$ to stand perpendicular to every column of $A$ immediately writes down the normal equations for the best least-squares fit.',
        whyItExists:
          'Turns an unsolvable overdetermined dataset ($m \\gg n$ equations) into a clean square $n \\times n$ linear system that yields the exact Ordinary Least Squares (OLS) weights $\\hat{x}$.',
        howItWorks: [
          '**One-Line Derivation:** Error $e = b - A\\hat{x}$ must be orthogonal to every column of $A \\iff A^T(b - A\\hat{x}) = \\mathbf{0} \\iff A^T A \\hat{x} = A^T b$.',
          '**Closed Form When Full Column Rank:** If columns of $A$ are linearly independent, $A^T A$ is invertible (SPD), giving the unique minimizer $\\hat{x} = (A^T A)^{-1} A^T b$.',
        ],
        tinyExample:
          'For 1D column $a = [2, 1]^T$ and target $b = [5, 1]^T$, $a^T a = 5$ and $a^T b = 11$, so $5\\hat{\\alpha} = 11 \\implies \\hat{\\alpha} = 2.2$.',
        howItConnects:
          'Exact closed-form solver for Ordinary Least Squares in Module 14 ML (and adding $+\\lambda I$ yields Ridge Regression!).',
        prerequisiteTerms: ['Orthogonal Projection', 'Matrix as a Linear Transformation'],
      },
      {
        term: 'Centering Matrix',
        symbol: '$M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$',
        category: 'Linear Algebra',
        plainEnglish:
          'Subtracting a vector’s mean from every entry is literally an orthogonal projection onto the zero-sum hyperplane $\\mathbf{1}^\\perp$, so $M^T = M = M^2$ (NOT $I_n$!) and $\\text{tr}(M) = n - 1$.',
        whyItExists:
          'Data preprocessing in PCA and covariance matrices always centers features to mean $0$; seeing $M$ as a projection onto $\\mathbf{1}^\\perp$ immediately reveals its rank, eigenvalues, and Rayleigh maximum.',
        howItWorks: [
          '**Complementary Projection:** $P_{\\mathbf{1}} = \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ projects onto the constant line $\\text{span}(\\mathbf{1})$, so $M = I_n - P_{\\mathbf{1}}$ projects onto $\\mathbf{1}^\\perp$.',
          '**Common Exam Trap:** $M$ is symmetric ($M^T = M$) and idempotent ($M^2 = M$), NOT orthogonal ($M^T M = M \\neq I_n$ because $M$ is singular with $M\\mathbf{1} = \\mathbf{0}$!).',
        ],
        tinyExample:
          'On $x = [2, 5, 8]^T$ (mean $5$), $Mx = [-3, 0, 3]^T$, $M^2 x = Mx$, and $\\text{tr}(M) = 3 - 1 = 2$.',
        howItConnects:
          'Directly tested in **GATE DA 2026 Q.52** and **GATE DA 2026 Q.65** ($\\max_{\\|x\\|=1} x^T M x = 1$).',
        prerequisiteTerms: ['Projection Matrix', 'Orthogonal Projection'],
      },
      {
        term: 'Gram-Schmidt Orthogonalization',
        symbol: '$u_k = a_k - \\sum_{j=1}^{k-1}(q_j^T a_k)q_j$',
        category: 'Linear Algebra',
        plainEnglish:
          'A step-by-step straightening recipe: take each tilted basis vector $a_k$, peel off its shadows along all previously built perpendicular unit vectors $q_j$, and divide by its length to get $q_k$.',
        whyItExists:
          'Raw linearly independent columns are rarely perpendicular; Gram-Schmidt converts any independent basis into an orthonormal basis spanning the exact same subspace without changing its span.',
        howItWorks: [
          '**Step 1 (Normalize First Vector):** $q_1 = a_1 / \\|a_1\\|_2$.',
          '**Step 2 (Subtract Prior Shadows):** For each $k \\ge 2$, compute $u_k = a_k - \\sum_{j=1}^{k-1}(q_j^T a_k)q_j$ so $u_k \\perp q_1, \\dots, q_{k-1}$.',
          '**Step 3 (Normalize):** Set $q_k = u_k / \\|u_k\\|_2$ (hitting $u_k = \\mathbf{0}$ means $a_k$ was linearly dependent on prior vectors!).',
        ],
        tinyExample:
          'From $a_1=[3,0]^T, a_2=[2,4]^T$: $q_1 = [1,0]^T$; peel shadow $(q_1^T a_2)q_1 = 2[1,0]^T$ from $a_2$ to leave $u_2 = [0,4]^T$, normalizing to $q_2=[0,1]^T$.',
        howItConnects:
          'Constructs the $Q$ matrix in $QR$ factorization and builds orthonormal bases for projections and numerical least squares.',
        prerequisiteTerms: ['Orthonormal Set / Basis', 'Orthogonal Projection'],
      },
      {
        term: 'QR Factorization',
        symbol: '$A = QR$',
        category: 'Linear Algebra',
        plainEnglish:
          'This packages Gram-Schmidt into one sleek equation: $Q$ holds the orthonormal directions and upper-triangular $R$ records the coordinates needed to rebuild $A$, turning least squares into quick back-substitution $R\\hat{x} = Q^T b$.',
        whyItExists:
          'Forming $A^T A$ directly in Normal Equations squares the condition number and can lose numerical accuracy; $QR$ solves Least Squares cleanly and stably with $O(n^2)$ back-substitution.',
        howItWorks: [
          '**Matrix Entries:** $Q = [q_1 \\; \\cdots \\; q_n]$ has orthonormal columns ($Q^T Q = I_n$), and upper-triangular $R$ has $R_{jk} = q_j^T a_k$ above the diagonal and $R_{kk} = \\|u_k\\|_2 > 0$ on the diagonal.',
          '**Least-Squares Shortcut:** Plugging $A = QR$ into $A^T A \\hat{x} = A^T b$ cancels $Q^T Q = I_n$ and $R^T$ cleanly, leaving $R\\hat{x} = Q^T b$!',
        ],
        tinyExample:
          'For $A = \\begin{bmatrix} 3 & 2 \\\\ 0 & 4 \\end{bmatrix}$, $q_1 = [1,0]^T, q_2 = [0,1]^T$, so $Q = I_2$ and $R = \\begin{bmatrix} 3 & 2 \\\\ 0 & 4 \\end{bmatrix}$.',
        howItConnects:
          'Core numerical factorization in the GATE DA Linear Algebra syllabus for stable Least Squares and eigenvalue iteration.',
        prerequisiteTerms: ['Gram-Schmidt Orthogonalization', 'Orthonormal Set / Basis', 'Normal Equations'],
      },
    ],
    generatorId: 'rotation-power-gen',
    concepts: [
      {
        id: 'm7-c1-1',
        title: 'Orthogonality, Orthonormal Bases & Rotation Matrices',
        subtitle: 'Transformations that rotate or reflect space while freezing every length and angle',
        priority: 'core-pillar',
        buildsOn: 'Dot products, Euclidean norm $\\|x\\|_2$, and matrix transposes',
        whyStudy:
          'When you switch coordinate axes in **PCA**, rotate a 3D camera in computer vision, or decompose a huge matrix via **QR** and **SVD**, you desperately want a coordinate change that **never distorts distances, never blows up floating-point rounding errors, and is effortless to invert**. Ordinary matrices warp space and cost $O(n^3)$ work to invert, whereas **orthogonal matrices** ($Q^T Q = I_n$) act like pure rigid motions — rotations and mirror flips — whose inverse is simply their transpose $Q^T$! In GATE DA, this geometry directly powers rotation-power questions like **GATE DA 2026 Q.21** ($M^{2026}$) and norm-preservation MSQs like **GATE DA 2025 Q.52**.',
        groundRules: [
          '**Orthonormal Columns Give Free Inversion ($Q^T Q = I_n \\implies Q^{-1} = Q^T$):** When a square $n \\times n$ matrix $Q$ has columns $q_1, \\dots, q_n$ of unit length ($q_i^T q_i = 1$) that all meet at $90^\\circ$ ($q_i^T q_j = 0$ for $i \\neq j$), the product $Q^T Q$ (whose $(i,j)$ entry is $q_i^T q_j$) equals the identity matrix $I_n$ — so flipping $Q$ on its side completely undoes $Q$!',
          '**Preserving All Lengths $\\iff$ Orthogonal ($\\|Ax\\|_2 = \\|x\\|_2\\;\\forall x \\iff A^T A = I_n$):** Squaring both sides turns $\\|Ax\\|_2^2 = \\|x\\|_2^2$ into $x^T A^T A x = x^T I_n x$ for every $x \\in \\mathbb{R}^n$, which forces $A^T A = I_n$. Consequently every real orthogonal matrix is automatically invertible ($\\text{rank} = n$) with $|\\det(Q)| = 1$ ($+1$ for pure rotations, $-1$ for reflections).',
          '**2D Rotations Add Their Angles ($R(\\theta)^k = R(k\\theta)$):** Multiplying a vector by $R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$ spins it counter-clockwise by $\\theta$. Repeating that spin $k$ times simply spins it by $k\\theta$, so you NEVER multiply rotation matrices — you add angles modulo $2\\pi$!',
          '**Rigid Motion Does NOT Force Real Eigenvalues:** A $90^\\circ$ rotation in $\\mathbb{R}^2$ preserves every single vector’s length, yet spins EVERY non-zero arrow off its original line — meaning it has ZERO real eigenvectors (its eigenvalues are the complex conjugates $+i$ and $-i$, both having modulus $|\\lambda| = 1$).',
        ],
        toyExample: {
          title: 'Spinning a 3-4-5 Right Triangle by 90° Without Stretching It',
          scenario:
            'Take column vector $x = [3, 4]^T$ of Euclidean length $\\|x\\|_2 = \\sqrt{3^2 + 4^2} = 5$. Multiply it by the $90^\\circ$ counter-clockwise rotation matrix $Q = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$.',
          walkthroughSteps: [
            '1. **Compute $Qx$:** $Qx = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} -4 \\\\ 3 \\end{bmatrix}$.',
            '2. **Check Length:** $\\|Qx\\|_2 = \\sqrt{(-4)^2 + 3^2} = 5 = \\|x\\|_2$. Nothing stretched or shrank!',
            '3. **Check Angle with $x$:** Take the dot product $x^T (Qx) = 3(-4) + 4(3) = 0$ — it rotated cleanly by $90^\\circ$.',
            '4. **Inspect Columns of $Q$:** $q_1 = [0, 1]^T$ and $q_2 = [-1, 0]^T$ each have unit length ($\\|q_i\\|_2 = 1$) and are perpendicular ($q_1^T q_2 = 0$), so $Q^T Q = I_2$ and $Q^{-1} = Q^T$!',
          ],
          ahaMoment:
            'Look at the reward of having orthonormal columns in a square matrix $Q$: flipping it on its side ($Q^T$) completely undoes $Q$ for free! Even better, spinning twice by $\\theta$ is literally the same as spinning once by $2\\theta$, so $R(\\theta)^k = R(k\\theta)$.',
        },
        theoremAndFormula: {
          statement:
            'A real square matrix $Q \\in \\mathbb{R}^{n\\times n}$ is **orthogonal** if its columns form an orthonormal set, equivalently $Q^T Q = Q Q^T = I_n \\iff Q^{-1} = Q^T$. Orthogonal maps preserve all inner products $(Qx)^T(Qy) = x^T y$ and Euclidean norms $\\|Qx\\|_2 = \\|x\\|_2$, and satisfy $\\det(Q) = \\pm 1$. In $\\mathbb{R}^2$, counter-clockwise rotation by $\\theta$ is $R(\\theta)$, which obeys angle addition $R(\\theta_1)R(\\theta_2) = R(\\theta_1 + \\theta_2)$.',
          formulaLatex:
            'Q^T Q = I_n \\iff \\|Qx\\|_2 = \\|x\\|_2\\;\\forall x \\in \\mathbb{R}^n, \\qquad R(\\theta)^k = \\begin{bmatrix} \\cos(k\\theta) & -\\sin(k\\theta) \\\\ \\sin(k\\theta) & \\cos(k\\theta) \\end{bmatrix}',
          plainEnglishDecoding:
            'Here is your exam shortcut: whenever you need the inverse of a square orthogonal matrix $Q$, skip Gaussian elimination completely and just take its transpose $Q^T$! And whenever a $2\\times 2$ rotation matrix $R(\\theta)$ is raised to a scary power like $2026$, just multiply the angle $\\theta$ by $2026$ and wrap around full circles of $2\\pi$.',
          workedMiniExamples: [
            {
              prompt: 'Check if $Q = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$ is orthogonal and find $Q^{-1}$.',
              solution:
                'Compute column dot products: $q_1^T q_1 = \\frac{1}{2}(1+1) = 1$, $q_2^T q_2 = \\frac{1}{2}(1+1) = 1$, and $q_1^T q_2 = \\frac{1}{2}(1-1) = 0$. Hence $Q^T Q = I_2$, so $Q$ is orthogonal and $Q^{-1} = Q^T = Q$ (a mirror reflection across $22.5^\\circ$, with $\\det Q = -1$).',
            },
            {
              prompt: 'Simplify $M^{2026}$ when $M = R(2\\pi/5)$ (GATE DA 2026 · Q.21).',
              solution:
                'Five spins complete one full circle: $M^5 = R(5 \\cdot 2\\pi/5) = R(2\\pi) = I_2$. Divide the exponent by $5$: $2026 = 5 \\times 405 + 1$, so $M^{2026} = (M^5)^{405} M^1 = I_2^{405} M = M$.',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'If $A \\in \\mathbb{R}^{n\\times n}$ satisfies $\\|Ax\\|_2 = \\|x\\|_2$ for all $x$, then all eigenvalues of $A$ are real and in $\\{-1, +1\\}$.',
            reality:
              'False! A rotation matrix in $\\mathbb{R}^2$ (for $\\theta \\notin \\{0, \\pi\\}$) preserves every length yet rotates every vector off its line — it has NO real eigenvectors, only complex eigenvalues $e^{\\pm i\\theta}$ of modulus $1$.',
            counterExample: '$R(\\pi/2) = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ has eigenvalues $+i$ and $-i$, neither real nor $\\pm 1$ (GATE DA 2025 · Q.52).',
          },
          {
            myth: 'Every vector space $\\mathbb{R}^n$ ($n \\ge 2$) has a unique orthonormal basis.',
            reality:
              'False! Rotating the standard basis $\\{e_1, \\dots, e_n\\}$ by any orthogonal matrix $Q$ creates another valid orthonormal basis, though any orthonormal set is always linearly independent.',
            counterExample: 'Both $\\{[1,0]^T, [0,1]^T\\}$ and $\\{[\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}]^T, [-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}]^T\\}$ are orthonormal bases of $\\mathbb{R}^2$ (GATE DA 2025 · Q.25).',
          },
          {
            myth: 'If tall matrix $Q \\in \\mathbb{R}^{m\\times n}$ ($m > n$) has orthonormal columns, then both $Q^T Q = I_n$ and $Q Q^T = I_m$.',
            reality:
              'Only $Q^T Q = I_n$ holds! $Q Q^T$ is an $m\\times m$ matrix of rank $n < m$, so it cannot equal $I_m$ — it is the orthogonal projection matrix onto $\\text{Col}(Q)$.',
            counterExample: 'For $q = [1, 0]^T$, $q^T q = 1$ while $q q^T = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} \\neq I_2$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'PCA Principal Axes Orthogonality',
            whyItMatters:
              'Principal components are mutually orthogonal unit eigenvectors of the covariance matrix, so the angle between the 1st and 10th principal components is always $90^\\circ$.',
            pyqProof: 'GATE DA 2026 · Q.11 (1M MCQ)',
          },
        ],
      },
      {
        id: 'm7-c1-2',
        title: 'Orthogonal Projections onto Lines & Subspaces',
        subtitle: 'Finding the closest point in a subspace by forcing the error vector to be perpendicular',
        priority: 'core-pillar',
        buildsOn: 'Dot product, column space $\\text{Col}(A)$, and null space $\\text{Null}(A^T)$',
        whyStudy:
          'In real-world Data Science, noisy observations $y$ almost NEVER fall cleanly onto your linear model’s column space $\\text{Col}(X)$, so $Xw = y$ has **zero exact solutions**. What is the single best approximation $\\hat{y} = X\\hat{w}$ inside $\\text{Col}(X)$? It is the **orthogonal projection** of $y$ straight down onto $\\text{Col}(X)$ — which is literally **Ordinary Least Squares (OLS) linear regression**! That same $90^\\circ$ shadow principle also builds the data-centering matrix $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ and explains **GATE DA 2024 Q.49**, **2025 Q.50**, and **2026 Q.52** at a glance.',
        groundRules: [
          '**Shortest Distance Means $90^\\circ$ Error ($A^T(b - A\\hat{x}) = \\mathbf{0}$):** To find the point $p = A\\hat{x}$ in subspace $U = \\text{Col}(A)$ closest to $b$, the leftover error vector $e = b - A\\hat{x}$ MUST stand at $90^\\circ$ to every column of $A$! Writing that perpendicularity condition as $A^T(b - A\\hat{x}) = \\mathbf{0}$ immediately produces the **Normal Equations** $A^T A\\hat{x} = A^T b$ — zero calculus needed!',
          '**Closed-Form Projection Matrix ($P = A(A^T A)^{-1}A^T$ or $P = Q Q^T$):** Solving $\\hat{x} = (A^T A)^{-1}A^T b$ and multiplying by $A$ gives the projection matrix $P = A(A^T A)^{-1}A^T$. Better yet, if your subspace basis columns are already orthonormal ($Q^T Q = I_k$), the messy inverse $(Q^T Q)^{-1}$ vanishes into $I_k$, leaving $P = Q Q^T$!',
          '**Both $P^2 = P$ AND $P^T = P$ Are Required:** Projecting a point that already lies on $U$ changes nothing ($P^2 = P$, idempotent), and making the drop perpendicular requires symmetry ($P^T = P$). If $P^2 = P$ holds without $P^T = P$, the shadow is slanted (*oblique*), NOT orthogonal.',
          '**Complete Spectral Fingerprint of Any Orthogonal Projection:** Every vector inside $U$ is fixed ($Pu = u \\implies \\lambda = 1$, repeated $d = \\dim U$ times) and every vector in $U^\\perp$ is flattened ($Pw = \\mathbf{0} \\implies \\lambda = 0$, repeated $m - d$ times). Hence $\\text{rank}(P) = \\text{tr}(P) = d$, $\\dim(\\text{Null}(P)) = m - d$, and $P$ is singular whenever $d < m$.',
        ],
        sandboxId: 'projection-eigen-lab',
        toyExample: {
          title: 'Dropping a Perpendicular Shadow from $[3, 1]^T$ onto the Line $y = x$',
          scenario:
            'Suppose our target vector is $b = [3, 1]^T$, and we are restricted to walk only along the line spanned by $a = [1, 1]^T$. What point $p = \\alpha a$ on that line is closest to $b$?',
          walkthroughSteps: [
            '1. **Geometric Rule:** The shortest distance from a point $b$ to a line hits at a $90^\\circ$ angle! So the residual error $e = b - \\alpha a$ must be perpendicular to $a$: $a^T (b - \\alpha a) = 0$.',
            '2. **Solve for $\\alpha$:** Expand the dot product: $a^T b - \\alpha (a^T a) = 0 \\implies \\alpha = \\frac{a^T b}{a^T a} = \\frac{1(3) + 1(1)}{1^2 + 1^2} = \\frac{4}{2} = 2$.',
            '3. **Projection & Error:** The closest point is $p = 2[1, 1]^T = [2, 2]^T$, and the leftover error is $e = b - p = [3, 1]^T - [2, 2]^T = [1, -1]^T$.',
            '4. **Verify Orthogonality:** $a^T e = 1(1) + 1(-1) = 0$, and Pythagoras checks out: $\\|p\\|_2^2 + \\|e\\|_2^2 = 8 + 2 = 10 = \\|b\\|_2^2$!',
          ],
          ahaMoment:
            'Rewriting $p = a \\frac{a^T b}{a^T a} = \\left(\\frac{a a^T}{a^T a}\\right) b = P b$ reveals the projection matrix $P$ right in front of you! And because a shadow already lying on the line does not move when you project it a second time ($P^2 b = P b$), we immediately get $P^2 = P$.',
        },
        theoremAndFormula: {
          statement:
            'Given a matrix $A \\in \\mathbb{R}^{m\\times n}$ with linearly independent columns spanning subspace $U = \\text{Col}(A)$, the closest point $p = A\\hat{x} \\in U$ to $b \\in \\mathbb{R}^m$ satisfies the **normal equations** $A^T(b - A\\hat{x}) = \\mathbf{0} \\iff A^T A \\hat{x} = A^T b$. The **orthogonal projection matrix** onto $U$ is $P = A(A^T A)^{-1}A^T$ (simplifying to $P = Q Q^T$ when $Q$ has orthonormal columns spanning $U$). Every orthogonal projection matrix satisfies $P^T = P$ and $P^2 = P$, has eigenvalues strictly in $\\{0, 1\\}$, and satisfies $\\text{rank}(P) = \\text{tr}(P) = \\dim(U)$ and $\\text{nullity}(P) = m - \\dim(U)$.',
          formulaLatex:
            'P = A(A^T A)^{-1} A^T = Q Q^T, \\qquad P^T = P = P^2, \\qquad \\text{tr}(P) = \\text{rank}(P) = \\dim(U)',
          plainEnglishDecoding:
            'Picture what $P$ does to every direction in space: vectors already inside $U$ stay right where they are ($Pu = u$, eigenvalue $1$), while vectors perpendicular to $U$ get flattened to zero ($Pw = \\mathbf{0}$, eigenvalue $0$). Subtracting the 1D projection onto $\\text{span}(\\mathbf{1})$ from $I_n$ hands you the **centering matrix** $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, which projects cleanly onto the $(n-1)$-dimensional zero-sum hyperplane $\\mathbf{1}^\\perp$!',
          workedMiniExamples: [
            {
              prompt: 'Apply the centering matrix $M = I_3 - \\frac{1}{3}\\mathbf{1}\\mathbf{1}^T$ to $x = [2, 5, 8]^T$ and find $\\text{tr}(M)$.',
              solution:
                'Mean $\\bar{x} = \\frac{2+5+8}{3} = 5$, so $Mx = x - \\bar{x}\\mathbf{1} = [-3, 0, 3]^T$ (mean is now $0$!). Trace $\\text{tr}(M) = \\text{tr}(I_3) - \\frac{1}{3}\\text{tr}(\\mathbf{1}\\mathbf{1}^T) = 3 - \\frac{1}{3}(3) = 2 = 3 - 1$.',
            },
            {
              prompt: 'If $x_1, \\dots, x_5 \\in \\mathbb{R}^{10}$ are orthonormal and $A = \\sum_{i=1}^5 x_i x_i^T$, find $\\text{rank}(A)$ and $\\dim(\\text{Null}(A))$ (GATE DA 2025 · Q.50).',
              solution:
                'Stack them as columns of $Q = [x_1\\;\\cdots\\;x_5] \\in \\mathbb{R}^{10\\times 5}$. By block multiplication, $A = \\sum_{i=1}^5 x_i x_i^T = Q Q^T$, which is the orthogonal projection onto the $5$-D subspace $\\text{span}(x_1,\\dots,x_5)$. Thus $\\text{rank}(A) = 5$ and $\\dim(\\text{Null}(A)) = 10 - 5 = 5$.',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'The centering matrix $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($n \\ge 2$) satisfies $M^2 = I_n$.',
            reality:
              'False! $M$ is an orthogonal projection, NOT a reflection — so $M^2 = M$, which cannot equal $I_n$ because $\\text{rank}(M) = n - 1 < n$ ($M\\mathbf{1} = 0$).',
            counterExample: 'For $n = 2$, $M = \\frac{1}{2}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}$ satisfies $M^2 = M \\neq I_2$ (GATE DA 2026 · Q.52).',
          },
          {
            myth: 'A non-trivial orthogonal projection matrix $P$ onto a proper subspace $U \\subsetneq \\mathbb{R}^n$ can be invertible.',
            reality:
              'False! Since $\\dim(U) < n$, $\\dim(U^\\perp) = n - \\dim(U) \\ge 1$, so $\\text{Null}(P) = U^\\perp$ contains non-zero vectors and $\\det(P) = 0$.',
            counterExample: 'Any $M \\in \\mathbb{R}^{3\\times 3}$ projecting onto a 2D plane has a 1D normal line in $\\text{Null}(M)$ (GATE DA 2024 · Q.49).',
          },
          {
            myth: 'Any square matrix satisfying $P^2 = P$ is an orthogonal projection.',
            reality:
              'False! $P^2 = P$ only defines a general (possibly oblique) projection. For an *orthogonal* projection, you ALSO need symmetry: $P^T = P$.',
            counterExample: '$P = \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$ satisfies $P^2 = P$, yet $P^T \\neq P$ and its eigenvalues/singular values do not match ($\\sigma_1 = \\sqrt{2} > 1$).',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'Ordinary Least Squares (OLS) Closed-Form Solution',
            whyItMatters:
              'Minimizing $\\|y - Xw\\|_2^2$ finds the orthogonal projection $\\hat{y} = X\\hat{w}$ of target vector $y$ onto the feature column space $\\text{Col}(X)$, giving the normal equations $X^T X \\hat{w} = X^T y \\implies \\hat{w} = (X^T X)^{-1} X^T y$.',
            pyqProof: 'GATE DA 2025 · Q.34 (1M NAT)',
          },
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'PCA Data Centering & Rayleigh Maximization',
            whyItMatters:
              'Centering a dataset multiplies the data matrix by $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, whose exact eigenvalues $\\{1, 0\\}$ were tested twice in GATE DA 2026.',
            pyqProof: 'GATE DA 2026 · Q.52 & Q.65',
          },
        ],
      },
      {
        id: 'm7-c1-3',
        title: 'Gram-Schmidt Process & QR Factorization ($A = QR$)',
        subtitle: 'Peeling off projections step-by-step to turn any independent basis into an orthonormal one',
        priority: 'high-yield',
        buildsOn: 'Orthogonal projections onto 1D lines and upper triangular back-substitution',
        whyStudy:
          'We just saw that projections become effortless ($P = Q Q^T$) when your basis vectors are orthonormal — yet real feature columns in a data matrix $A$ are almost always tilted and correlated! Worse still, solving least squares by explicitly multiplying $A^T A$ squares the condition number and destroys numerical accuracy on real computers. **Gram-Schmidt orthogonalization** and **$A = QR$ factorization** solve both problems at once: they straighten any tilted independent columns into clean $90^\\circ$ unit axes $Q$, turning least-squares fitting into fast, rock-solid triangular back-substitution $R\\hat{x} = Q^T b$ (used inside `NumPy` and `scikit-learn`!).',
        groundRules: [
          '**Peel Off All Prior Shadows, Then Normalize:** To orthogonalize independent columns $a_1, a_2, \\dots, a_n$ one by one, subtract $a_k$’s shadow along every ALREADY-unitized direction $q_1, \\dots, q_{k-1}$ via $u_k = a_k - \\sum_{j=1}^{k-1}(q_j^T a_k)q_j$. Because $q_j$ has unit length ($q_j^T q_j = 1$), the dot product $q_j^T a_k$ directly gives the shadow length; then divide by $\\|u_k\\|_2$ to get $q_k$!',
          '**Span Preservation Forces $R$ to Be Upper Triangular:** Because step $k$ builds $q_k$ using ONLY $a_1, \\dots, a_k$, reversing the formula writes each $a_k$ using ONLY $q_1, \\dots, q_k$ ($a_k = R_{1k}q_1 + \\dots + R_{kk}q_k$). That means every entry below the main diagonal of $R$ is strictly $0$, and every diagonal entry $R_{kk} = \\|u_k\\|_2 > 0$!',
          '**Works on Tall Rectangular Matrices Too ($m \\ge n$):** You do NOT need $A$ to be square! Any tall $m \\times n$ matrix with linearly independent columns has a unique thin factorization $A = QR$ with $Q \\in \\mathbb{R}^{m\\times n}$ ($Q^T Q = I_n$) and upper-triangular $R \\in \\mathbb{R}^{n\\times n}$ ($R_{kk} > 0$). (Caution: when $m > n$, $Q^T Q = I_n$, whereas $Q Q^T \\neq I_m$ is the projection onto $\\text{Col}(A)$!)',
          '**Normal Equations Collapse Under $A = QR$:** Plugging $A = QR$ into $A^T A\\hat{x} = A^T b$ gives $R^T (Q^T Q) R\\hat{x} = R^T Q^T b \\implies R^T R\\hat{x} = R^T Q^T b$. Cancelling invertible $R^T$ leaves $R\\hat{x} = Q^T b$ — solved cleanly in $O(n^2)$ back-substitution without ever forming $A^T A$!',
        ],
        toyExample: {
          title: 'Straightening Two Tilted Vectors into Perpendicular Unit Axes',
          scenario:
            'Start with two linearly independent columns $a_1 = [3, 0]^T$ and $a_2 = [2, 4]^T$ forming $A = \\begin{bmatrix} 3 & 2 \\\\ 0 & 4 \\end{bmatrix}$. Convert them into orthonormal $q_1, q_2$ and recover $A = QR$.',
          walkthroughSteps: [
            '1. **Normalize $a_1$:** Compute its length $R_{11} = \\|a_1\\|_2 = \\sqrt{3^2 + 0^2} = 3$, and divide to get unit vector $q_1 = \\frac{a_1}{3} = [1, 0]^T$.',
            '2. **Subtract $a_2$’s shadow along $q_1$:** Compute overlap $R_{12} = q_1^T a_2 = 1(2) + 0(4) = 2$. Peel that shadow off: $u_2 = a_2 - R_{12} q_1 = [2, 4]^T - 2[1, 0]^T = [0, 4]^T$.',
            '3. **Normalize $u_2$:** Compute $R_{22} = \\|u_2\\|_2 = 4$, and divide to get $q_2 = \\frac{u_2}{4} = [0, 1]^T$. Check: $q_1^T q_2 = 0$!',
            '4. **Pack into $A = QR$:** $Q = [q_1\\; q_2] = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ and $R = \\begin{bmatrix} R_{11} & R_{12} \\\\ 0 & R_{22} \\end{bmatrix} = \\begin{bmatrix} 3 & 2 \\\\ 0 & 4 \\end{bmatrix}$.',
          ],
          ahaMoment:
            'Notice how gentle Gram-Schmidt is: it never alters the span! Because each fresh unit vector $q_k$ is built purely from $a_1, \\dots, a_k$, writing $a_k$ back in terms of $q_1, \\dots, q_k$ automatically gives an upper-triangular matrix $R$ with strictly positive numbers down its diagonal.',
        },
        theoremAndFormula: {
          statement:
            'If $A \\in \\mathbb{R}^{m\\times n}$ ($m \\ge n$) has linearly independent columns, the **Gram-Schmidt process** produces a unique thin factorization $A = QR$ where $Q \\in \\mathbb{R}^{m\\times n}$ has orthonormal columns ($Q^T Q = I_n$) and $R \\in \\mathbb{R}^{n\\times n}$ is upper triangular with strictly positive diagonal entries $R_{kk} > 0$. Substituting $A = QR$ into the normal equations $A^T A \\hat{x} = A^T b$ collapses $A^T A$ into $R^T R$, simplifying least squares to back-substitution on $R\\hat{x} = Q^T b$.',
          formulaLatex:
            'u_k = a_k - \\sum_{j=1}^{k-1}(q_j^T a_k) q_j, \\quad q_k = \\frac{u_k}{\\|u_k\\|_2}, \\qquad A = QR \\implies R\\hat{x} = Q^T b',
          plainEnglishDecoding:
            'Think of $A = QR$ as a tidy partnership: $Q$ gives you the clean perpendicular unit axes, while $R$ acts as the recipe book telling you how much of each $q_j$ goes into building column $a_k$ ($R_{jk} = q_j^T a_k$ for $j < k$, and $R_{kk} = \\|u_k\\|_2$). Since $R$ is upper triangular, solving $R\\hat{x} = Q^T b$ is just quick back-substitution and avoids squaring numerical errors inside $A^T A$!',
          workedMiniExamples: [
            {
              prompt: 'Find the thin $QR$ factorization of $A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$.',
              solution:
                'Column 1: $R_{11} = \\|a_1\\|_2 = 1 \\implies q_1 = [1,0,0]^T$. Column 2: shadow $R_{12} = q_1^T a_2 = 1$, residual $u_2 = a_2 - 1\\cdot q_1 = [0,1,0]^T$, length $R_{22} = \\|u_2\\|_2 = 1$, and $q_2 = [0,1,0]^T$. Thus $Q = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ and $R = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$.',
            },
            {
              prompt: 'Using $A = QR$ above, find the least-squares solution $\\hat{x}$ to $Ax \\approx b = [2, 3, 5]^T$.',
              solution:
                'Compute $Q^T b = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 3 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}$. Solve $R\\hat{x} = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} \\hat{x}_1 \\\\ \\hat{x}_2 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}$ from bottom up: $\\hat{x}_2 = 3$, then $\\hat{x}_1 + 3 = 2 \\implies \\hat{x}_1 = -1$.',
            },
          ],
        },
        msqTraps: [
          {
            myth: '$QR$ factorization only exists for square invertible matrices.',
            reality:
              'False! Any tall $m\\times n$ matrix ($m \\ge n$) with linearly independent columns has a unique thin $QR$ factorization with $R_{kk} > 0$.',
            counterExample: '$A = [1, 1]^T \\in \\mathbb{R}^{2\\times 1}$ factors as $Q = \\begin{bmatrix} 1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{bmatrix}, R = [\\sqrt{2}]$.',
          },
          {
            myth: 'If $A = QR$ has linearly independent columns, then $Q Q^T = I_m$.',
            reality:
              'Only when $m = n$ (square $A$)! When $m > n$, $Q$ is rectangular ($m\\times n$), so $Q^T Q = I_n$ while $Q Q^T$ is the rank-$n$ projection onto $\\text{Col}(A)$.',
            counterExample: 'For $A = [1, 0]^T$, $Q = [1, 0]^T$ gives $Q^T Q = [1]$ but $Q Q^T = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} \\neq I_2$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'Numerically Stable Linear Regression via QR',
            whyItMatters:
              'Forming $X^T X$ squares the condition number $\\kappa(X)$ and loses floating-point precision; scikit-learn and numerical solvers use $QR$ or SVD directly instead.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm7-c1-ht1',
        title: 'High-Power 2D Rotation Matrices ($M^{2026}$) in 10 Seconds',
        difficulty: 'Moderate',
        relatedPyqs: ['GATE DA 2026 · Q.21'],
        problemStatement:
          'Given $M = \\begin{bmatrix} \\cos(2\\pi/5) & -\\sin(2\\pi/5) \\\\ \\sin(2\\pi/5) & \\cos(2\\pi/5) \\end{bmatrix}$, compute $M^{2026}$ (or $M^{2026} x$).',
        triggerCue:
          'You spot $\\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$ raised to a massive integer exponent $k$.',
        bruteForceTrap:
          'Trying to multiply $2\\times 2$ trigonometric matrices repeatedly or diagonalizing over $\\mathbb{C}$ with $e^{\\pm i\\theta}$ wastes minutes and invites sign errors.',
        mentalShift:
          'A rotation by $\\theta$ applied $k$ times is simply a single rotation by $k\\theta$: $R(\\theta)^k = R(k\\theta)$! Look for the period $m$ where $m\\theta = 2\\pi$, so $M^m = I_2$, and reduce the exponent modulo $m$.',
        steps: [
          {
            label: 'Step 1 — Read the rotation angle $\\theta$',
            detail: 'Match entries to $\\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$ (careful of sign on top-right: $-\\sin\\theta$ is counter-clockwise!). Here $\\theta = 2\\pi/5$.',
          },
          {
            label: 'Step 2 — Find the cycle length $m$',
            detail: 'Since $5 \\cdot (2\\pi/5) = 2\\pi$, $M^5 = R(2\\pi) = I_2$.',
          },
          {
            label: 'Step 3 — Reduce the exponent mod $m$',
            detail: 'Divide $2026$ by $5$: $2026 = 5 \\times 405 + 1 \\equiv 1 \\pmod{5}$, so $M^{2026} = (M^5)^{405} M^1 = I_2 M = M$.',
          },
        ],
        lockInTakeaway:
          'Never multiply rotation matrices — add their angles! $R(\\theta)^k = R(k\\theta \\bmod 2\\pi)$.',
      },
      {
        id: 'm7-c1-ht2',
        title: 'Norm-Preserving Maps ($\\|Ax\\|=\\|x\\|$) & Projection Matrix MSQs',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2024 · Q.49', 'GATE DA 2025 · Q.50', 'GATE DA 2025 · Q.52', 'GATE DA 2026 · Q.52'],
        problemStatement:
          'An MSQ hands you an abstract condition like "$\\|Ax\\|_2^2 = \\|x\\|_2^2$ for all $x \\in \\mathbb{R}^n$" or "$M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$" and asks about eigenvalues, invertibility, $M^2$, trace, and nullity.',
        triggerCue:
          'Norm equality $\\|Ax\\| = \\|x\\|$ for all $x$, OR symmetric idempotent projection form ($Q Q^T$, $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, $\\sum x_i x_i^T$).',
        bruteForceTrap:
          'Testing only diagonal matrices like $\\pm I_n$ tricks you into thinking orthogonal matrices always have real eigenvalues $\\pm 1$, or confusing $M^2 = M$ (projection) with $M^2 = I$ (reflection).',
        mentalShift:
          'Convert $\\|Ax\\|^2 = \\|x\\|^2$ immediately into $x^T(A^T A - I_n)x = 0 \\implies A^T A = I_n$ (orthogonal, full rank, $|\det A|=1$), then test a $90^\\circ$ rotation and a reflection as your two pocket counter-examples! For projections, check $P^2 = P$ and $P^T = P$ to lock in eigenvalues $\\in \\{0, 1\\}$ and $\\text{rank}(P) = \\text{tr}(P)$.',
        steps: [
          {
            label: 'Step 1 — Decode the matrix family',
            detail: '$\\|Ax\\|_2^2 = x^T A^T A x = x^T x\\;\\forall x$ forces $A^T A = I_n$ ($A$ is orthogonal and invertible). Conversely, $P = Q Q^T$ or $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ satisfies $P^2 = P = P^T$ (orthogonal projection).',
          },
          {
            label: 'Step 2 — Run the 2-counterexample stress test on orthogonal $A$',
            detail: 'Test $A_1 = R(\\pi/2)$ (complex eigenvalues $\\pm i$, $\\det = +1$) and $A_2 = \\text{diag}(1, -1)$ (real eigenvalues, $\\det = -1$). Any claim violated by either $A_1$ or $A_2$ is FALSE in an MSQ!',
          },
          {
            label: 'Step 3 — Read off projection invariants without coordinates',
            detail: 'For an orthogonal projection onto $d$-dimensional $U \\subset \\mathbb{R}^n$: $\\text{rank}(P) = \\text{tr}(P) = d$, $\\dim(\\text{Null}(P)) = n - d$, eigenvalues are $1$ ($d$ times) and $0$ ($n-d$ times), and singular values equal eigenvalues.',
          },
        ],
        lockInTakeaway:
          'Keep $R(\\pi/2)$ and $\\text{diag}(1, -1)$ in your back pocket for every orthogonal-matrix MSQ; keep $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($M^2 = M \\neq I_n$) for projection MSQs.',
      },
    ],
    arsenalCards: [
      {
        id: 'm7-c1-ar1',
        badge: 'Rotations & Orthogonal Maps',
        whenYouSpot: '$Q^T Q = I_n$, $\\|Ax\\|_2 = \\|x\\|_2$ for all $x$, or $R(\\theta)^k$',
        directWeaponLatex: 'Q^{-1} = Q^T, \\quad R(\\theta)^k = R(k\\theta), \\quad |\\det(Q)| = 1',
        instantRule:
          'Orthogonal matrices are invertible, preserve norms and angles, and have eigenvalues of modulus $1$ (possibly complex conjugates $e^{\\pm i\\theta}$!).',
        tenSecondExample: '$R(2\\pi/5)^{2026} = R(2\\pi \\cdot 405 + 2\\pi/5) = R(2\\pi/5)$.',
        oneFatalTrap:
          'Assuming real orthogonal matrices must have real eigenvalues $\\pm 1$ — $90^\\circ$ rotation has eigenvalues $\\pm i$.',
      },
      {
        id: 'm7-c1-ar2',
        badge: 'Orthogonal Projections',
        whenYouSpot: '$P = A(A^T A)^{-1}A^T$, $Q Q^T$, or centering matrix $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$',
        directWeaponLatex: 'P^2 = P = P^T, \\quad \\lambda(P) \\in \\{0, 1\\}, \\quad \\text{rank}(P) = \\text{tr}(P) = d',
        instantRule:
          'Nullity is $n - d$; singular values equal eigenvalues ($\\in \\{0, 1\\}$); singular whenever $d < n$.',
        tenSecondExample: 'For $M = I_5 - \\frac{1}{5}\\mathbf{1}\\mathbf{1}^T$: $\\text{tr}(M) = 5 - 1 = 4$, nullity $= 1$, $M^2 = M \\neq I_5$.',
        oneFatalTrap:
          'Confusing $M^2 = M$ (projection) with $M^2 = I_n$ (reflection) on $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ (GATE DA 2026 · Q.52).',
      },
      {
        id: 'm7-c1-ar3',
        badge: 'Gram-Schmidt & QR',
        whenYouSpot: 'Orthonormalizing columns $a_1, \\dots, a_n$ or solving $Ax \\approx b$ via $QR$',
        directWeaponLatex: 'u_k = a_k - \\sum_{j=1}^{k-1}(q_j^T a_k)q_j, \\quad R\\hat{x} = Q^T b',
        instantRule:
          'Peel off each prior unit direction $q_j$ from $a_k$, then normalize $u_k$ to get $R_{kk} = \\|u_k\\|_2 > 0$.',
        tenSecondExample: 'If $a_1 = [3,0]^T, a_2 = [2,4]^T$, then $R_{11}=3, R_{12}=2, R_{22}=4$.',
        oneFatalTrap:
          'Projecting onto the unnormalized $u_j$ using $u_j^T a_k$ instead of dividing by $u_j^T u_j$ (or using unit $q_j$).',
      },
    ],
    questions: [
      {
        id: 'm7-c1-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1',
        marks: 1,
        type: 'NAT',
        stem: 'Let $b = [5, 1]^T$ and $a = [2, 1]^T$ in $\\mathbb{R}^2$. If $p = \\alpha a$ is the orthogonal projection of $b$ onto the line spanned by $a$, what is the scalar value $\\alpha$?',
        natAnswer: { min: 2.19, max: 2.21, exactDisplay: '2.2' },
        triggerHint: 'Orthogonal projection coefficient onto a single vector $a$ is $\\alpha = (a^T b)/(a^T a)$.',
        intuitiveSolution: [
          'For $b - \\alpha a$ to be perpendicular to $a$, we require $a^T(b - \\alpha a) = 0$.',
          'Compute $a^T b = 2(5) + 1(1) = 11$ and $a^T a = 2^2 + 1^2 = 5$.',
          'Thus $\\alpha = \\frac{11}{5} = 2.2$.',
        ],
        directShortcutUsed: '1D projection scalar $\\alpha = \\frac{a^T b}{a^T a}$.',
      },
      {
        id: 'm7-c1-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.21',
        year: 2026,
        marks: 1,
        type: 'MCQ',
        stem: 'Let $M = \\begin{bmatrix} \\cos(2\\pi/5) & -\\sin(2\\pi/5) \\\\ \\sin(2\\pi/5) & \\cos(2\\pi/5) \\end{bmatrix}$. Which of the following equals $M^{2026}$?',
        options: [
          {
            id: 'A',
            text: '$M$',
            whyTrueOrFalse: 'Correct! $M$ is a $2\\pi/5$ rotation, so $M^5 = R(2\\pi) = I_2$, and $2026 = 5(405) + 1 \\implies M^{2026} = M$.',
          },
          {
            id: 'B',
            text: '$I_2$',
            whyTrueOrFalse: '$M^{2025} = I_2$, not $M^{2026}$.',
          },
          {
            id: 'C',
            text: '$M^2$',
            whyTrueOrFalse: '$2026 \\equiv 1 \\pmod 5$, not $2$.',
          },
          {
            id: 'D',
            text: '$-M$',
            whyTrueOrFalse: '$-M = R(2\\pi/5 + \\pi) = R(7\\pi/5)$, which does not match $R(2\\pi/5)$.',
          },
        ],
        correctOptions: ['A'],
        triggerHint: 'Rotation matrix power $R(\\theta)^k = R(k\\theta)$ with period $5\\theta = 2\\pi$.',
        intuitiveSolution: [
          '**Step 1 — Derive the rotation multiplication law from first principles:**\nLet $R(\\alpha) = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}$. Multiply $R(\\alpha)$ and $R(\\beta)$ entry-by-entry and apply the trigonometric sum identities:$$\\begin{aligned} R(\\alpha)R(\\beta) &= \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}\\begin{bmatrix} \\cos\\beta & -\\sin\\beta \\\\ \\sin\\beta & \\cos\\beta \\end{bmatrix} \\\\ &= \\begin{bmatrix} \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta & -(\\cos\\alpha\\sin\\beta + \\sin\\alpha\\cos\\beta) \\\\ \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta & \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta \\end{bmatrix} \\\\ &= \\begin{bmatrix} \\cos(\\alpha + \\beta) & -\\sin(\\alpha + \\beta) \\\\ \\sin(\\alpha + \\beta) & \\cos(\\alpha + \\beta) \\end{bmatrix} = R(\\alpha + \\beta) \\end{aligned}$$By induction on $k \\ge 1$, applying $R(\\theta)$ repeatedly simply adds the angle $k$ times: $R(\\theta)^k = R(k\\theta)$.',
          '**Step 2 — Find the exact period of $M = R(2\\pi/5)$:**\nHere $\\theta = \\frac{2\\pi}{5} = 72^\\circ$ counter-clockwise. Raising $M$ to the $5$-th power completes one full $2\\pi$ ($360^\\circ$) revolution:$$M^5 = R\\!\\left(5 \\cdot \\frac{2\\pi}{5}\\right) = R(2\\pi) = \\begin{bmatrix} \\cos 2\\pi & -\\sin 2\\pi \\\\ \\sin 2\\pi & \\cos 2\\pi \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I_2$$',
          '**Step 3 — Divide the exponent $2026$ by the period $5$:**\nWrite $2026$ using integer division with remainder:$$2026 = 5 \\times 405 + 1$$Substitute this exponent decomposition into $M^{2026}$:$$M^{2026} = M^{5 \\times 405 + 1} = (M^5)^{405} \\cdot M^1 = (I_2)^{405} \\cdot M = I_2 \\cdot M = M$$',
          '**Step 4 — Verify the distractors:**\n- **(B)** $I_2 = M^{2025}$ (off by $1$ spin).\n- **(C)** $M^2 = R(4\\pi/5)$ (corresponds to remainder $2 \\bmod 5$).\n- **(D)** $-M = R(\\pi)R(2\\pi/5) = R(7\\pi/5) \\neq R(2\\pi/5)$.\nHence Option **(A)** ($M$) is correct.',
        ],
        howToThink: [
          '**Visualize the geometry first:** $M = R(2\\pi/5)$ is a rigid counter-clockwise spin by $72^\\circ$ in the $2$-D plane—spinning $5$ times brings every arrow right back to its starting position ($I_2$).',
          '**Check dimensions & matrix structure:** Spot the $2 \\times 2$ rotation signature instantly: equal diagonal entries $\\cos\\theta$, opposite off-diagonals $\\mp\\sin\\theta$, unit-length orthogonal columns ($M^T M = I_2$), and $\\det(M) = +1$.',
          '**Guard against edge cases:** Check the sign of $\\det(M)$ carefully! A **reflection** $\\begin{bmatrix}\\cos\\theta & \\sin\\theta\\\\ \\sin\\theta & -\\cos\\theta\\end{bmatrix}$ has $\\det = -1$ and satisfies $H^2 = I_2$ (period $2$), NOT $R(k\\theta)$! Also check if a scalar $r \\neq 1$ sits outside the matrix ($M = r R(\\theta) \\implies M^k = r^k R(k\\theta)$).',
          '**Timed-Exam Shortcut:** For pure $2$-D rotation $R(2\\pi / m)$, reduce the exponent modulo $m$: $2026 \\equiv 1 \\pmod 5 \\implies M^{2026} = M^1 = M$.',
        ],
        directShortcutUsed: 'Rotation angle addition $R(\\theta)^k = R(k\\theta \\bmod 2\\pi)$ with $2026 \\equiv 1 \\pmod 5$.',
      },
      {
        id: 'm7-c1-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.49',
        year: 2024,
        marks: 2,
        type: 'MSQ',
        stem: 'Let $U$ be a proper non-zero subspace of $\\mathbb{R}^3$ with $\\dim(U) = d$ ($1 \\le d \\le 2$), and let $M \\in \\mathbb{R}^{3\\times 3}$ be the orthogonal projection matrix onto $U$. Which of the following statements is/are ALWAYS TRUE?',
        options: [
          {
            id: 'A',
            text: '$\\dim(\\text{Null}(M)) = 3 - d$',
            whyTrueOrFalse: 'True! $\\text{Col}(M) = U$ has dimension $d$, so by Rank-Nullity (and $\\text{Null}(M) = U^\\perp$), $\\dim(\\text{Null}(M)) = 3 - d$.',
          },
          {
            id: 'B',
            text: '$M^2 = M$ and $M^3 = M$',
            whyTrueOrFalse: 'True! Projecting twice or three times onto $U$ leaves points already in $U$ unchanged, so $M^k = M$ for all $k \\ge 1$.',
          },
          {
            id: 'C',
            text: '$M$ is invertible',
            whyTrueOrFalse: 'False! Since $d \\le 2$, $\\dim(\\text{Null}(M)) = 3 - d \\ge 1$, so $M$ is singular.',
          },
          {
            id: 'D',
            text: 'Every eigenvalue of $M$ belongs to $\\{0, 1\\}$',
            whyTrueOrFalse: 'True! From $M^2 = M$, any eigenvalue $\\lambda$ satisfies $\\lambda^2 = \\lambda \\implies \\lambda \\in \\{0, 1\\}$.',
          },
        ],
        correctOptions: ['A', 'B', 'D'],
        triggerHint: 'Orthogonal projection onto $d$-dimensional subspace $U \\subsetneq \\mathbb{R}^3$.',
        intuitiveSolution: [
          '**Step 1 — Construct $M$ explicitly via an orthonormal basis of $U$:**\nSince $\\dim(U) = d$ ($1 \\le d \\le 2$), choose an orthonormal basis $\\{q_1, \\dots, q_d\\}$ of $U$ and stack them as columns of $Q \\in \\mathbb{R}^{3 \\times d}$, which satisfies $Q^T Q = I_d$. The orthogonal projection matrix onto $U$ is:$$M = Q Q^T \\in \\mathbb{R}^{3 \\times 3}$$Decomposing any vector $x \\in \\mathbb{R}^3$ uniquely as $x = u + w$ with $u \\in U$ and $w \\in U^\\perp$ ($u^T w = 0$), $M$ acts as $Mx = u$.',
          '**Step 2 — Verify Option (A) and disprove Option (C) via Rank-Nullity:**\nBecause $Mx = u$ spans all of $U$, we have $\\text{Col}(M) = U$ and $\\text{rank}(M) = \\dim(U) = d$. Moreover, $Mx = \\mathbf{0} \\iff u = \\mathbf{0} \\iff x \\in U^\\perp$, so $\\text{Null}(M) = U^\\perp$. By Rank-Nullity on the $3 \\times 3$ matrix $M$:$$\\text{rank}(M) + \\dim(\\text{Null}(M)) = 3 \\implies \\dim(\\text{Null}(M)) = 3 - d$$Thus **(A) is TRUE.** Since $1 \\le d \\le 2$, we have $\\dim(\\text{Null}(M)) = 3 - d \\ge 1$, meaning non-zero vectors in $U^\\perp$ map to $\\mathbf{0}$ and $\\det(M) = 0$—so $M$ is singular. **(C) is FALSE.**',
          '**Step 3 — Verify Option (B) ($M^2 = M$ and $M^3 = M$) algebraically:**\nMultiply $M = QQ^T$ by itself using $Q^T Q = I_d$:$$\\begin{aligned} M^2 &= (Q Q^T)(Q Q^T) = Q(Q^T Q)Q^T = Q I_d Q^T = Q Q^T = M \\\\ M^3 &= M \\cdot M^2 = M \\cdot M = M^2 = M \\end{aligned}$$Thus **(B) is TRUE.**',
          '**Step 4 — Prove Option (D) directly from the eigenvector equation $Mv = \\lambda v$:**\nLet $\\lambda$ be any eigenvalue of $M$ with associated eigenvector $v \\neq \\mathbf{0}$. Multiply $Mv = \\lambda v$ on the left by $M$:$$M^2 v = M(\\lambda v) = \\lambda (Mv) = \\lambda^2 v$$Because $M^2 = M$, equate $M^2 v = Mv$:$$\\lambda^2 v = \\lambda v \\implies (\\lambda^2 - \\lambda)v = \\mathbf{0}$$Since an eigenvector MUST be non-zero ($v \\neq \\mathbf{0}$), the scalar coefficient must vanish:$$\\lambda^2 - \\lambda = \\lambda(\\lambda - 1) = 0 \\implies \\lambda \\in \\{0, 1\\}$$Thus **(D) is TRUE.** Correct options: **A, B, D**.',
        ],
        howToThink: [
          '**Visualize the geometry first:** Orthogonal projection splits $\\mathbb{R}^3 = U \\oplus U^\\perp$: every arrow inside $U$ stays fixed ($\\lambda = 1$), every arrow perpendicular to $U$ is flattened to $\\mathbf{0}$ ($\\lambda = 0$), and re-projecting changes nothing.',
          '**Check dimensions & matrix structure:** $M = QQ^T$ is $3 \\times 3$, symmetric ($M^T = M$), idempotent ($M^2 = M$), has $\\text{rank}(M) = d$, and has $\\text{nullity}(M) = 3 - d$.',
          '**Guard against edge cases:** Remember $v \\neq \\mathbf{0}$ is required to deduce $\\lambda^2 - \\lambda = 0$ from $(\\lambda^2 - \\lambda)v = \\mathbf{0}$; and notice $U$ is a *proper* subspace ($d \\le 2 < 3$), which guarantees $0$ is an eigenvalue and $M$ is singular.',
          '**Timed-Exam Shortcut:** Any non-trivial orthogonal projection $P$ onto a $d$-D subspace of $\\mathbb{R}^n$ obeys $P^k = P$, $P^T = P$, $\\text{nullity}(P) = n - d > 0$ (singular), and eigenvalues strictly in $\\{0, 1\\}$.',
        ],
        directShortcutUsed: 'Projection invariants: $M^k = M$, $\\lambda^2 = \\lambda \\implies \\lambda \\in \\{0,1\\}$, $\\text{nullity}(M) = 3 - d$.',
      },
      {
        id: 'm7-c1-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.52',
        year: 2025,
        marks: 2,
        type: 'MSQ',
        stem: 'Let $A \\in \\mathbb{R}^{n\\times n}$ ($n \\ge 2$) satisfy $\\|Ax\\|_2^2 = \\|x\\|_2^2$ for every $x \\in \\mathbb{R}^n$. Which of the following statements MUST be true?',
        options: [
          {
            id: 'A',
            text: '$A$ is an orthogonal matrix ($A^T A = I_n$)',
            whyTrueOrFalse: 'True! $x^T(A^T A - I_n)x = 0$ for all $x$ with symmetric $A^T A - I_n$ forces $A^T A = I_n$.',
          },
          {
            id: 'B',
            text: 'All eigenvalues of $A$ are real and equal to $\\pm 1$',
            whyTrueOrFalse: 'False! A $90^\\circ$ rotation matrix in $\\mathbb{R}^2$ preserves norms yet has complex eigenvalues $\\pm i$.',
          },
          {
            id: 'C',
            text: '$\\det(A) = 1$',
            whyTrueOrFalse: 'False! Reflection matrices satisfy $A^T A = I_n$ with $\\det(A) = -1$.',
          },
          {
            id: 'D',
            text: '$\\text{rank}(A) = n$ (i.e., $A$ is invertible)',
            whyTrueOrFalse: 'True! $A^T A = I_n \\implies A^{-1} = A^T$, so $A$ has full rank $n$.',
          },
        ],
        correctOptions: ['A', 'D'],
        triggerHint: 'Test the $90^\\circ$ rotation and reflection counterexamples against $A^T A = I_n$.',
        intuitiveSolution: [
          '**Step 1 — Rewrite the norm-preservation identity as a quadratic form:**\nFor every $x \\in \\mathbb{R}^n$, express $\\|Ax\\|_2^2 = \\|x\\|_2^2$ using transposes:$$\\begin{aligned} \\|Ax\\|_2^2 &= (Ax)^T(Ax) = x^T A^T A x \\\\ \\|x\\|_2^2 &= x^T x = x^T I_n x \\end{aligned}$$Subtracting the two equations yields:$$x^T (A^T A - I_n) x = 0 \\qquad \\forall\\, x \\in \\mathbb{R}^n$$',
          '**Step 2 — Prove $A^T A = I_n$ from first principles (Option A):**\nLet $S = A^T A - I_n$. First verify symmetry: $S^T = (A^T A)^T - I_n^T = A^T A - I_n = S$ (so $S_{ji} = S_{ij}$). Now probe every entry of $S$ explicitly:\n- Plug the $i$-th standard basis vector $x = e_i$:$$0 = e_i^T S e_i = S_{ii} \\qquad (1 \\le i \\le n)$$\n- For any $i \\neq j$, plug $x = e_i + e_j$:$$0 = (e_i + e_j)^T S (e_i + e_j) = S_{ii} + S_{ij} + S_{ji} + S_{jj} = 0 + 2S_{ij} + 0 \\implies S_{ij} = 0$$Every entry of $S$ is zero, so $A^T A = I_n$, proving $A$ is orthogonal. **(A) is TRUE.**',
          '**Step 3 — Prove $\\text{rank}(A) = n$ (Option D):**\nIf $Ax = \\mathbf{0}$, then $\\|x\\|_2^2 = \\|Ax\\|_2^2 = \\|\\mathbf{0}\\|_2^2 = 0$, forcing $x = \\mathbf{0}$. Hence $\\text{Null}(A) = \\{\\mathbf{0}\\}$ and by Rank-Nullity:$$\\text{rank}(A) = n - \\dim(\\text{Null}(A)) = n - 0 = n$$(Equivalently, $A^T A = I_n$ gives the explicit inverse $A^{-1} = A^T$.) **(D) is TRUE.**',
          '**Step 4 — Disprove Options (B) and (C) with explicit $n \\times n$ counterexamples ($n \\ge 2$):**\n- **Counterexample for (B) ($90^\\circ$ rotation):** Take $A_1 = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ (padded with $I_{n-2}$ on the diagonal for $n > 2$). Clearly $A_1^T A_1 = I_n$, yet its $2 \\times 2$ characteristic equation is:$$\\det\\begin{bmatrix} -\\lambda & -1 \\\\ 1 & -\\lambda \\end{bmatrix} = \\lambda^2 + 1 = 0 \\implies \\lambda = \\pm i \\notin \\mathbb{R}$$So eigenvalues need NOT be real! **(B) is FALSE.**\n- **Counterexample for (C) (mirror reflection):** Take $A_2 = \\text{diag}(-1, 1, \\dots, 1)$. Then $A_2^T A_2 = I_n$, yet $\\det(A_2) = -1 \\neq 1$ (in general $(\\det A)^2 = \\det(A^T A) = \\det(I_n) = 1 \\implies \\det(A) \\in \\{+1, -1\\}$). **(C) is FALSE.** Correct options: **A, D**.',
        ],
        howToThink: [
          '**Visualize the geometry first:** Preserving $\\|Ax\\|_2 = \\|x\\|_2$ for all $x$ means $A$ is a rigid motion of $\\mathbb{R}^n$—either a rotation ($\\det = +1$), a reflection ($\\det = -1$), or a combination of both.',
          '**Check dimensions & matrix structure:** $A$ is real and square $n \\times n$ ($n \\ge 2$). Note that $A^T A - I_n$ is symmetric, which is essential to conclude $S = 0$ from $x^T S x = 0$ (a skew-symmetric matrix like $\\begin{bmatrix}0 & 1\\\\ -1 & 0\\end{bmatrix}$ also has $x^T K x = 0$ for all $x$!).',
          '**Guard against edge cases:** Always test BOTH canonical orthogonal counterexamples whenever $n \\ge 2$: the $90^\\circ$ rotation $R(\\pi/2)$ (complex eigenvalues $\\pm i$) and the reflection $\\text{diag}(-1, 1, \\dots, 1)$ ($\\det = -1$).',
          '**Timed-Exam Shortcut:** $\\|Ax\\|_2 = \\|x\\|_2\\;\\forall x \\iff A^T A = I_n \\implies A^{-1} = A^T$ (rank $n$), $|\\det A| = 1$, and $|\\lambda_i| = 1$ (possibly complex!).',
        ],
        directShortcutUsed: 'Norm preservation $\\iff A^T A = I_n$; test $R(\\pi/2)$ (complex $\\pm i$) and $\\text{diag}(-1, 1, \\dots, 1)$.',
      },
      {
        id: 'm7-c1-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.52',
        year: 2026,
        marks: 2,
        type: 'MSQ',
        stem: 'Let $n \\ge 2$ and let $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\in \\mathbb{R}^{n\\times n}$, where $\\mathbf{1} = [1, 1, \\dots, 1]^T \\in \\mathbb{R}^n$. Which of the following statements is/are TRUE?',
        options: [
          {
            id: 'A',
            text: '$M$ is symmetric ($M^T = M$)',
            whyTrueOrFalse: 'True! Both $I_n$ and $\\mathbf{1}\\mathbf{1}^T$ are symmetric.',
          },
          {
            id: 'B',
            text: '$M^2 = I_n$',
            whyTrueOrFalse: 'False! $M^2 = M$, and $M\\mathbf{1} = 0 \\neq \\mathbf{1}$, so $M^2 \\neq I_n$.',
          },
          {
            id: 'C',
            text: '$\\text{tr}(M) = n - 1$',
            whyTrueOrFalse: 'True! $\\text{tr}(M) = \\text{tr}(I_n) - \\frac{1}{n}\\text{tr}(\\mathbf{1}\\mathbf{1}^T) = n - \\frac{n}{n} = n - 1$.',
          },
          {
            id: 'D',
            text: '$M$ is the orthogonal projection matrix onto $\\mathbf{1}^\\perp$',
            whyTrueOrFalse: 'True! $M^T = M$, $M^2 = M$, $M\\mathbf{1} = 0$, and $Mv = v$ for all $v \\perp \\mathbf{1}$.',
          },
        ],
        correctOptions: ['A', 'C', 'D'],
        triggerHint: 'Centering matrix $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ is an orthogonal projection, not a reflection.',
        intuitiveSolution: [
          '**Step 1 — Write out $M$ explicitly and verify symmetry (Option A):**\nSince $\\mathbf{1} = [1, 1, \\dots, 1]^T \\in \\mathbb{R}^n$, the outer product $\\mathbf{1}\\mathbf{1}^T$ is the $n \\times n$ all-ones matrix, so $M$ has explicit entries:$$M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T = \\begin{bmatrix} 1 - \\frac{1}{n} & -\\frac{1}{n} & \\cdots & -\\frac{1}{n} \\\\ -\\frac{1}{n} & 1 - \\frac{1}{n} & \\cdots & -\\frac{1}{n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ -\\frac{1}{n} & -\\frac{1}{n} & \\cdots & 1 - \\frac{1}{n} \\end{bmatrix}$$Using $(AB)^T = B^T A^T$, check the transpose:$$M^T = I_n^T - \\frac{1}{n}(\\mathbf{1}\\mathbf{1}^T)^T = I_n - \\frac{1}{n}(\\mathbf{1}^T)^T \\mathbf{1}^T = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T = M$$Thus **(A) is TRUE.**',
          '**Step 2 — Expand $M^2$ explicitly and test Option (B):**\nFirst note the scalar dot product $\\mathbf{1}^T \\mathbf{1} = \\underbrace{1^2 + 1^2 + \\cdots + 1^2}_{n\\text{ terms}} = n$. Now multiply $M$ by itself step-by-step:$$\\begin{aligned} M^2 &= \\left(I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T\\right)\\left(I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T\\right) \\\\ &= I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T + \\frac{1}{n^2}\\mathbf{1}(\\mathbf{1}^T \\mathbf{1})\\mathbf{1}^T \\\\ &= I_n - \\frac{2}{n}\\mathbf{1}\\mathbf{1}^T + \\frac{n}{n^2}\\mathbf{1}\\mathbf{1}^T = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T = M \\end{aligned}$$Now check $M\\mathbf{1} = \\mathbf{1} - \\frac{1}{n}\\mathbf{1}(\\mathbf{1}^T\\mathbf{1}) = \\mathbf{1} - \\frac{n}{n}\\mathbf{1} = \\mathbf{0}$. Hence $M^2\\mathbf{1} = M\\mathbf{1} = \\mathbf{0} \\neq \\mathbf{1} = I_n\\mathbf{1}$, proving $M^2 \\neq I_n$! **(B) is FALSE.**',
          '**Step 3 — Compute $\\text{tr}(M)$ directly from the diagonal entries (Option C):**\nEvery diagonal entry of $M$ is $M_{ii} = 1 - \\frac{1}{n}$. Summing all $n$ diagonal entries gives:$$\\text{tr}(M) = \\sum_{i=1}^n M_{ii} = \\sum_{i=1}^n \\left(1 - \\frac{1}{n}\\right) = n\\left(1 - \\frac{1}{n}\\right) = n - 1$$Thus **(C) is TRUE.**',
          '**Step 4 — Verify that $M$ is the orthogonal projection onto $\\mathbf{1}^\\perp$ (Option D):**\nWe already proved $M^T = M$ and $M^2 = M$, so $M$ is an orthogonal projection onto its column space. Now test its action on both $\\text{span}(\\mathbf{1})$ and $\\mathbf{1}^\\perp = \\{v \\in \\mathbb{R}^n : \\mathbf{1}^T v = 0\\}$:\n- Along $\\mathbf{1}$: $M\\mathbf{1} = \\mathbf{0}$ (kills the constant component).\n- For any $v \\in \\mathbf{1}^\\perp$ ($\\mathbf{1}^T v = 0$): $Mv = v - \\frac{1}{n}\\mathbf{1}(\\mathbf{1}^T v) = v - \\mathbf{0} = v$ (leaves every zero-sum vector unchanged).\n- For any $x \\in \\mathbb{R}^n$: $\\mathbf{1}^T(Mx) = (M\\mathbf{1})^T x = \\mathbf{0}^T x = 0 \\implies Mx \\in \\mathbf{1}^\\perp$.\nTherefore $M$ is the exact orthogonal projection onto $\\mathbf{1}^\\perp$. **(D) is TRUE.** Correct options: **A, C, D**.',
        ],
        howToThink: [
          '**Visualize the geometry first:** Multiplying $x$ by $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ subtracts the mean $\\bar{x}$ from every coordinate—geometrically dropping $x$ straight down at $90^\\circ$ onto the $(n-1)$-D zero-sum hyperplane $\\mathbf{1}^\\perp$.',
          '**Check dimensions & matrix structure:** Notice $\\mathbf{1}\\mathbf{1}^T$ is an $n \\times n$ symmetric rank-$1$ matrix, while $\\mathbf{1}^T\\mathbf{1} = n$ is a $1 \\times 1$ scalar. Writing $u = \\frac{1}{\\sqrt{n}}\\mathbf{1}$ (a unit vector!) turns $M$ into the clean complementary projection $I_n - uu^T$.',
          '**Guard against edge cases:** Do NOT confuse a **projection** $P = I_n - uu^T$ ($P^2 = P$, singular) with a **Householder reflection** $H = I_n - 2uu^T$ ($H^2 = I_n$, orthogonal)! That missing factor of $2$ is the exact trap in Option (B).',
          '**Timed-Exam Shortcut:** For unit vector $u = \\mathbf{1}/\\sqrt{n}$, $M = I_n - uu^T$ immediately satisfies $M^T = M = M^2$, $\\text{rank}(M) = \\text{tr}(M) = n - 1$, and $M\\mathbf{1} = \\mathbf{0}$.',
        ],
        directShortcutUsed: 'Centering projection $I_n - uu^T$ ($u = \\mathbf{1}/\\sqrt{n}$): $M^T = M = M^2 \\neq I_n$, $\\text{tr}(M) = n-1$.',
      },
      {
        id: 'm7-c1-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Style QR Drill',
        marks: 2,
        type: 'NAT',
        stem: 'Let $A = \\begin{bmatrix} 1 & 3 \\\\ 1 & 3 \\\\ 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$ have thin $QR$ factorization $A = QR$ where $Q \\in \\mathbb{R}^{4\\times 2}$ has orthonormal columns and $R = \\begin{bmatrix} R_{11} & R_{12} \\\\ 0 & R_{22} \\end{bmatrix}$ has $R_{11} > 0, R_{22} > 0$. Compute $R_{11} + R_{12} + R_{22}$.',
        natAnswer: { min: 7.99, max: 8.01, exactDisplay: '8' },
        triggerHint: 'Apply Gram-Schmidt to the two columns of $A$: $R_{11} = \\|a_1\\|_2$, $R_{12} = q_1^T a_2$, $R_{22} = \\|a_2 - R_{12} q_1\\|_2$.',
        intuitiveSolution: [
          'First column $a_1 = [1, 1, 1, 1]^T$: $R_{11} = \\|a_1\\|_2 = \\sqrt{1+1+1+1} = 2$, so $q_1 = \\frac{1}{2}[1, 1, 1, 1]^T$.',
          'Second column $a_2 = [3, 3, 1, 1]^T$: $R_{12} = q_1^T a_2 = \\frac{1}{2}(3 + 3 + 1 + 1) = 4$.',
          'Subtract projection: $u_2 = a_2 - R_{12} q_1 = [3, 3, 1, 1]^T - [2, 2, 2, 2]^T = [1, 1, -1, -1]^T$.',
          'Thus $R_{22} = \\|u_2\\|_2 = \\sqrt{1+1+1+1} = 2$, giving $R_{11} + R_{12} + R_{22} = 2 + 4 + 2 = 8$.',
        ],
        directShortcutUsed: 'Gram-Schmidt $QR$ entries $R_{11}=\\|a_1\\|_2$, $R_{12}=q_1^T a_2$, $R_{22}=\\|a_2 - R_{12}q_1\\|_2$.',
      },
    ],
  },
  {
    id: 'la2-ch2',
    number: 2,
    title: 'Determinants, Trace, Eigenvalues, Cayley-Hamilton & Matrix Powers',
    shortTitle: 'Eigenvalues & Cayley-Hamilton',
    estimatedHours: 4.0,
    dayLabel: 'Week 3 · Day 5',
    tagline:
      'Learn to read the hidden heartbeat of any square matrix without grinding through giant determinants! Together we will extract eigenvalues straight from trace, determinant, row sums, and rank-1 updates, factor polynomial determinants like $\\det(M^2 + 12M)$ in seconds, and tame high matrix powers with Cayley-Hamilton.',
    syllabusMapping: [
      'Determinants, trace invariants, and singular matrix characterization',
      'Eigenvalues, eigenvectors, algebraic/geometric multiplicity & diagonalization',
      'Cayley-Hamilton theorem, matrix polynomials, and matrix powers',
    ],
    whatIsImportant: [
      'Structural zero determinants & polynomial factoring: $\\det(M^2 + 12M) = \\det(M)\\det(M + 12I)$ (GATE DA 2024 Q.35)',
      '2×2 characteristic quadratic $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$ and discriminant $\\Delta < 0$ complex conjugate detection (GATE DA 2024 Q.13)',
      'Eigenvalue shift $p(A)v = p(\\lambda)v$, row-sum eigenvectors $A\\mathbf{1} = c\\mathbf{1}$ (GATE DA 2025 Q.13), and trace $= \\sum \\lambda_i$ (GATE DA 2026 Q.46)',
      'Rank-1 update spectrum $\\text{eig}(cI_n + uv^T) = \\{c + v^T u,\\; c, \\dots, c\\}$ (GATE DA 2025 Q.28)',
      'Matrix power identities ($A^3 = A \\implies \\text{rank}(A) = \\text{rank}(A^2)$, GATE DA 2025 Q.37) & Cayley-Hamilton degree reduction',
    ],
    whatIsNotImportant: [
      '4×4 or 5×5 cofactor expansion by brute force — GATE DA always embeds a rank/row/block shortcut',
      'Jordan canonical form chains and generalized eigenvectors — out of scope for GATE DA',
    ],
    inboundStream:
      'Module 7 Ch.1 & Module 6: Rank-nullity, $Ax = 0$ solution multiplicity, and rotation matrices.',
    outboundStream: [
      'Module 7 Ch.3: Spectral Theorem for symmetric matrices, Rayleigh quotient, and SVD ($\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$)',
      'Module 14 (ML): Fisher LDA generalized eigenvalue problem $S_W^{-1}S_B u = \\lambda u$ (GATE DA 2024 Q.22)',
      'Module 15 (ML): PCA covariance eigenvalues $\\lambda_i$ = projected variance (GATE DA 2025 Q.60)',
    ],
    glossary: [
      {
        term: 'Determinant',
        symbol: '$\\det(A) = \\prod_{i=1}^n \\lambda_i$',
        category: 'Linear Algebra',
        plainEnglish:
          'Geometrically, $\\det(A)$ is the signed volume scaling factor of the transformation $A$ — it equals $0$ if and only if $A$ flattens space (singular / dependent rows), and always equals the product of all eigenvalues.',
        whyItExists:
          'Tests invertibility in one number, measures Jacobian area/volume stretching in multivariate probability, and factors polynomial matrix determinants without expanding giant $n \\times n$ arrays.',
        howItWorks: [
          '**Multiplicative (NOT Linear!):** $\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T) = \\det(A)$, and scaling an $n \\times n$ matrix scales all $n$ dimensions: $\\det(cA) = c^n \\det(A)$!',
          '**Zero Detector:** $\\det(A) = 0 \\iff A$ is singular $\\iff \\text{rank}(A) < n \\iff 0$ is an eigenvalue of $A$.',
          '**Triangular Shortcut:** The determinant of any triangular or diagonal matrix is simply the product of its diagonal entries.',
        ],
        tinyExample:
          'If Row 3 $=$ Row 1 $+$ Row 2, space collapses flat so $\\det(M) = 0$, and factoring gives $\\det(M^2 + 12M) = \\det(M)\\det(M + 12I) = 0$ immediately.',
        howItConnects:
          'Directly cracks **GATE DA 2024 Q.35** ($\\det(M^2 + 12M)$), **2024 Q.13**, and powers Sylvester’s Criterion in Ch.3.',
        prerequisiteTerms: ['Matrix as a Linear Transformation', 'Eigenvalue & Eigenvector'],
      },
      {
        term: 'Trace',
        symbol: '$\\text{tr}(A) = \\sum_{i=1}^n A_{ii} = \\sum_{i=1}^n \\lambda_i$',
        category: 'Linear Algebra',
        plainEnglish:
          'Simply add the entries down the main diagonal of a square matrix — remarkably, that instant sum ALWAYS equals the sum of all its eigenvalues, and obeys cyclic invariance $\\text{tr}(AB) = \\text{tr}(BA)$.',
        whyItExists:
          'Finding eigenvalues of a large matrix can take minutes, yet trace gives you their exact sum in 2 seconds straight from the raw diagonal—even when eigenvalues are complex!',
        howItWorks: [
          '**Linear (NOT Multiplicative!):** $\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$ and $\\text{tr}(cA) = c\\,\\text{tr}(A)$ (unlike $\\det$, trace NEVER splits products!).',
          '**Cyclic Invariance:** $\\text{tr}(AB) = \\text{tr}(BA)$ and $\\text{tr}(ABC) = \\text{tr}(CAB)$, giving the instant outer-product shortcut $\\text{tr}(u v^T) = v^T u$.',
          '**Total Variance in PCA:** For a covariance matrix $\\Sigma$, $\\text{tr}(\\Sigma) = \\sum \\lambda_i$ equals the total variance across all features.',
        ],
        tinyExample:
          'For block matrix $M(t) = \\text{diag}(1, R(t))$, $\\text{tr}(M(t)) = 1 + \\cos t + \\cos t = 1 + 2\\cos t = \\sum \\lambda_i$ instantly.',
        howItConnects:
          'Directly solves **GATE DA 2026 Q.46** (sum of eigenvalues via trace) and computes total variance explained in PCA.',
        prerequisiteTerms: ['Matrix as a Linear Transformation', 'Eigenvalue & Eigenvector', 'Summation Notation (Sigma)'],
      },
      {
        term: 'Eigenvalue & Eigenvector',
        symbol: '$Av = \\lambda v \\;(v \\neq 0)$',
        category: 'Linear Algebra',
        plainEnglish:
          'An eigenvector $v$ is a special non-zero arrow that $A$ never knocks off its own line — $A$ only stretches, shrinks, or flips it by the scalar factor $\\lambda$ (its eigenvalue).',
        whyItExists:
          'Along an eigenvector, complicated matrix multiplication collapses into simple scalar multiplication—unlocking matrix powers $A^k$, Markov steady states, PCA axes, and stability analysis.',
        howItWorks: [
          '**Non-Zero Vector Mandatory:** $v$ MUST be $\\neq \\mathbf{0}$ (whereas $\\lambda = 0$ is 100% legal and means $v \\in N(A)$!).',
          '**Row-Sum Shortcut:** If every row of $A$ sums to the same constant $c$, then $A\\mathbf{1} = c\\mathbf{1}$—so $\\mathbf{1}$ is an eigenvector with eigenvalue $\\lambda = c$!',
          '**Transpose Keeps Eigenvalues:** $A$ and $A^T$ share the exact same eigenvalues (though usually different eigenvectors).',
        ],
        tinyExample:
          'If every row of a Markov matrix $A$ sums to $1$, then $A\\mathbf{1} = 1\\cdot\\mathbf{1}$, giving $\\lambda = 1$ with eigenvector $\\mathbf{1}$ in two seconds.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.13** (row-sum eigenvector) and underpins Diagonalization, Spectral Theorem, and PCA (**2025 Q.60**).',
        prerequisiteTerms: ['Matrix as a Linear Transformation'],
      },
      {
        term: 'Characteristic Polynomial',
        symbol: '$p(\\lambda) = \\det(\\lambda I_n - A)$',
        category: 'Linear Algebra',
        plainEnglish:
          'The degree-$n$ polynomial whose roots are the exact eigenvalues of $A$; for any $2\\times 2$ matrix, you can write it directly as $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$.',
        whyItExists:
          'Converts the matrix equation $Av = \\lambda v$ into an ordinary scalar polynomial equation whose roots give every eigenvalue (real or complex).',
        howItWorks: [
          '**Derivation:** $Av = \\lambda v \\iff (\\lambda I_n - A)v = \\mathbf{0}$ has a non-zero solution $v \\iff \\det(\\lambda I_n - A) = 0$.',
          '**$2\\times 2$ Instant Discriminant:** For $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$, $\\Delta = \\text{tr}(A)^2 - 4\\det(A)$ classifies roots as distinct real ($>0$), repeated real ($=0$), or complex conjugates ($<0$).',
        ],
        tinyExample:
          'For $\\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$ ($\\text{tr}=3, \\det=5$), $\\lambda^2 - 3\\lambda + 5 = 0$ has $\\Delta = 9 - 20 = -11 < 0$ (complex conjugate pair).',
        howItConnects:
          'Directly solves **GATE DA 2024 Q.13** (eigenvalue type classification) and defines Cayley-Hamilton ($p(A) = 0$).',
        prerequisiteTerms: ['Determinant', 'Trace', 'Eigenvalue & Eigenvector'],
      },
      {
        term: 'Eigenspace',
        symbol: '$E_\\lambda = \\text{Null}(A - \\lambda I_n)$',
        category: 'Linear Algebra',
        plainEnglish:
          'This is the subspace containing all eigenvectors belonging to the same eigenvalue $\\lambda$ (together with $0$), found by solving the homogeneous system $(A - \\lambda I_n)v = 0$.',
        whyItExists:
          'An eigenvalue can own a whole line, plane, or hyperplane of eigenvectors; measuring $\\dim(E_\\lambda)$ tells you whether a matrix has enough independent eigenvectors to be diagonalized.',
        howItWorks: [
          '**Always a Subspace:** Adding $\\mathbf{0}$ makes $E_\\lambda = N(A - \\lambda I_n)$ a true subspace of $\\mathbb{R}^n$ with dimension $\\text{nullity}(A - \\lambda I_n) = n - \\text{rank}(A - \\lambda I_n)$.',
          '**Distinct Eigenvalues Stay Independent:** Eigenvectors from different eigenvalues $\\lambda_1 \\neq \\lambda_2$ are ALWAYS linearly independent (and perpendicular when $A = A^T$!).',
        ],
        tinyExample:
          'For $A = I_n + xx^T$, $A - I_n = xx^T$ has rank $1$, so the eigenspace for $\\lambda = 1$ is the $(n-1)$-dimensional hyperplane $x^\\perp$.',
        howItConnects:
          'Determines Geometric Multiplicity, diagonalizability, and solves rank-1 update spectra (**GATE DA 2025 Q.28**).',
        prerequisiteTerms: ['Eigenvalue & Eigenvector'],
      },
      {
        term: 'Algebraic vs. Geometric Multiplicity',
        symbol: '$1 \\le \\text{GM}(\\lambda) \\le \\text{AM}(\\lambda)$',
        category: 'Linear Algebra',
        plainEnglish:
          'Algebraic multiplicity counts how many times root $\\lambda$ repeats in the characteristic polynomial, while geometric multiplicity counts how many independent eigenvectors $\\lambda$ actually owns ($\\dim E_\\lambda$).',
        whyItExists:
          'Repeated roots are the ONLY place diagonalization can fail; comparing $\\text{GM}(\\lambda)$ against $\\text{AM}(\\lambda)$ diagnoses defective (non-diagonalizable) matrices immediately.',
        howItWorks: [
          '**Algebraic Multiplicity ($\\text{AM}$):** Exponent $k$ of $(\\lambda - \\lambda_0)^k$ in $p(\\lambda)$; across all roots, $\\sum \\text{AM} = n$.',
          '**Geometric Multiplicity ($\\text{GM}$):** $\\text{GM}(\\lambda) = \\dim E_\\lambda = n - \\text{rank}(A - \\lambda I_n)$, always satisfying $1 \\le \\text{GM}(\\lambda) \\le \\text{AM}(\\lambda)$.',
          '**Diagonalization Rule:** $A$ is diagonalizable iff $\\text{GM}(\\lambda) = \\text{AM}(\\lambda)$ for every eigenvalue $\\lambda$.',
        ],
        tinyExample:
          'For $\\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$, $p(\\lambda) = (\\lambda - 2)^2$ gives $\\text{AM}(2) = 2$, yet $A - 2I$ has rank $1$, so $\\text{GM}(2) = 2 - 1 = 1 < 2$ (not diagonalizable).',
        howItConnects:
          'Frequent GATE MSQ test separating matrices that are diagonalizable from defective shear/nilpotent matrices.',
        prerequisiteTerms: ['Characteristic Polynomial', 'Eigenspace'],
      },
      {
        term: 'Diagonalization',
        symbol: '$A = P \\Lambda P^{-1}$',
        category: 'Linear Algebra',
        plainEnglish:
          'A square matrix is diagonalizable when it owns $n$ linearly independent eigenvectors (meaning $\\text{GM}(\\lambda) = \\text{AM}(\\lambda)$ for every $\\lambda$), turning messy matrix powers into simple powers of diagonal entries $A^k = P\\Lambda^k P^{-1}$.',
        whyItExists:
          'Changing coordinates into the eigenvector basis decouples a tangled $n$-variable system into $n$ independent scalar stretches—making $A^{100}$ or $e^{At}$ trivial to compute.',
        howItWorks: [
          '**Matrix Roles:** Columns of $P$ are $n$ linearly independent eigenvectors, and $\\Lambda = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ holds their matching eigenvalues in the same order.',
          '**Two Fast Guarantees:** Every matrix with **$n$ distinct eigenvalues** is diagonalizable, and every **real symmetric matrix** is *orthogonally* diagonalizable ($P^{-1} = P^T$) even with repeated eigenvalues!',
          '**Power Collapse:** $(P\\Lambda P^{-1})^k = P \\Lambda^k P^{-1}$ because every inner $P^{-1}P = I_n$ cancels out.',
        ],
        tinyExample:
          'Any $3 \\times 3$ matrix with eigenvalues $\\{1, 2, 5\\}$ (all distinct) is guaranteed diagonalizable, and $A^{10} = P\\,\\text{diag}(1^{10}, 2^{10}, 5^{10})\\,P^{-1}$.',
        howItConnects:
          'Bridge to the Spectral Theorem ($Q\\Lambda Q^T$) in Ch.3 and Markov-chain / matrix-power questions in GATE DA.',
        prerequisiteTerms: ['Eigenvalue & Eigenvector', 'Algebraic vs. Geometric Multiplicity'],
      },
      {
        term: 'Spectral Mapping (Matrix Polynomials)',
        symbol: '$Av = \\lambda v \\implies p(A)v = p(\\lambda)v$',
        category: 'Linear Algebra',
        plainEnglish:
          'Plugging a matrix $A$ into any polynomial $p(t)$ keeps the exact same eigenvectors and simply passes every eigenvalue through the polynomial $\\lambda \\mapsto p(\\lambda)$.',
        whyItExists:
          'Instead of actually multiplying out $A^3 + 5A^2 - 2A + 7I$ to find its eigenvalues, trace, or determinant, you simply evaluate $p(\\lambda_i)$ on each scalar eigenvalue in seconds.',
        howItWorks: [
          '**Shift & Power Rules:** Eigenvalues of $A + cI$ are $\\lambda_i + c$; eigenvalues of $A^k$ are $\\lambda_i^k$; eigenvalues of $A^{-1}$ (if invertible) are $1/\\lambda_i$.',
          '**Determinant & Trace Bonus:** $\\det(p(A)) = \\prod_i p(\\lambda_i)$ and $\\text{tr}(p(A)) = \\sum_i p(\\lambda_i)$—works even when $A$ is NOT diagonalizable!',
        ],
        tinyExample:
          'If $A$ has eigenvalues $5$ and $2$, then $A^2 + 2A$ has eigenvalues $5^2 + 2(5) = 35$ and $2^2 + 2(2) = 8$, so $\\det(A^2 + 2A) = 35 \\times 8 = 280$.',
        howItConnects:
          'Directly accelerates **GATE DA 2024 Q.35**, **2025 Q.13**, and Ridge shift $X^T X + \\lambda I$ ($\\mu_i \\mapsto \\mu_i + \\lambda$).',
        prerequisiteTerms: ['Eigenvalue & Eigenvector', 'Determinant', 'Trace'],
      },
      {
        term: 'Rank-1 Update (Perturbation)',
        symbol: '$A = cI_n + uv^T$',
        category: 'Linear Algebra',
        plainEnglish:
          'Adding an outer product $uv^T$ to $cI_n$ leaves all $n - 1$ directions perpendicular to $v$ untouched at eigenvalue $c$, and shifts only the single remaining eigenvalue to $c + v^T u$.',
        whyItExists:
          'GATE DA loves huge $n \\times n$ matrices built as $cI_n + uv^T$ (like $I_n + xx^T$ or all-ones matrices $aI + b\\mathbf{1}\\mathbf{1}^T$); knowing this 1-line spectrum avoids computing an $n \\times n$ determinant completely.',
        howItWorks: [
          '**Step 1 (The $n - 1$ Unchanged Directions):** For any $w \\perp v$ ($v^T w = 0$), $(cI + uv^T)w = cw$, giving eigenvalue $c$ with multiplicity $n - 1$.',
          '**Step 2 (The 1 Shifted Direction):** On $u$ itself, $(cI + uv^T)u = c u + (v^T u) u = (c + v^T u)u$, giving the final eigenvalue $c + v^T u$ (confirmed by $\\text{tr}(uv^T) = v^T u$!).',
          '**Instant Determinant:** $\\det(cI_n + uv^T) = c^{n-1}(c + v^T u)$ (Matrix Determinant Lemma!).',
        ],
        tinyExample:
          'For unit vector $x$ ($x^T x = 1$), $I_n + xx^T$ has eigenvalues $\\{2, 1, \\dots, 1\\}$, so $\\det = 2$ and $\\text{rank} = n$ instantaneously.',
        howItConnects:
          'Directly cracks **GATE DA 2025 Q.28** ($I_n + xx^T$ spectrum/determinant) and centering matrix $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ (**2026 Q.52**).',
        prerequisiteTerms: ['Eigenvalue & Eigenvector', 'Eigenspace', 'Trace'],
      },
      {
        term: 'Cayley-Hamilton Theorem',
        symbol: '$p(A) = 0$',
        category: 'Linear Algebra',
        plainEnglish:
          'Every square matrix obeys its own characteristic equation when you replace $\\lambda$ by $A$ — letting you collapse huge powers $A^k$ (and even $A^{-1}$) down to combinations of $I, A, \\dots, A^{n-1}$.',
        whyItExists:
          'Computes $A^5$, $A^{-1}$, or polynomial expressions in $A$ without ever finding eigenvectors or checking whether $A$ is diagonalizable.',
        howItWorks: [
          '**$2\\times 2$ Workhorse:** $A^2 - \\text{tr}(A)A + \\det(A)I_2 = 0 \\implies A^2 = \\text{tr}(A)A - \\det(A)I_2$.',
          '**Instant Inverse:** Whenever $\\det(A) \\neq 0$, rearranging gives $A^{-1} = \\frac{1}{\\det(A)}(\\text{tr}(A)I_2 - A)$ (and similarly for any $n \\times n$!).',
          '**Universal Validity:** Holds for EVERY square matrix over $\\mathbb{R}$ or $\\mathbb{C}$—even non-diagonalizable ones!',
        ],
        tinyExample:
          'For $A$ with $\\text{tr}(A)=3$ and $\\det(A)=2$, $A^2 = 3A - 2I_2$, so $A^3 = 3A^2 - 2A = 3(3A-2I) - 2A = 7A - 6I_2$.',
        howItConnects:
          'Fast degree-reduction tool for matrix-power and matrix-inverse problems across GATE Linear Algebra.',
        prerequisiteTerms: ['Characteristic Polynomial', 'Determinant', 'Trace'],
      },
      {
        term: 'Nilpotent Matrix',
        symbol: '$A^k = 0 \\;(A \\neq 0)$',
        category: 'Linear Algebra',
        plainEnglish:
          'A non-zero matrix whose powers eventually vanish to the zero matrix; every single eigenvalue of a nilpotent matrix is $0$, and a non-zero nilpotent matrix can never be diagonalized.',
        whyItExists:
          'Serves as the cleanest spectral counterexample proving that having all real eigenvalues (even all $0$s!) does NOT guarantee diagonalizability.',
        howItWorks: [
          '**All Eigenvalues Are Zero:** If $Av = \\lambda v$ and $A^k = 0$, then $0 = A^k v = \\lambda^k v \\implies \\lambda = 0$ (so $\\text{tr}(A) = 0$ and $\\det(A) = 0$!).',
          '**Never Diagonalizable (If $A \\neq 0$):** If $A = P\\Lambda P^{-1}$ with $\\Lambda = 0$, that would force $A = 0$—contradiction!',
        ],
        tinyExample:
          '$A = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix} \\neq 0$ satisfies $A^2 = 0$, has eigenvalues $0, 0$, and cannot be diagonalized.',
        howItConnects:
          'Standard GATE MSQ trap-buster whenever an option claims "$\\text{all eigenvalues } 0 \\implies A = 0$" or "real eigenvalues $\\implies$ diagonalizable".',
        prerequisiteTerms: ['Eigenvalue & Eigenvector', 'Diagonalization'],
      },
    ],
    generatorId: 'rotation-power-gen',
    concepts: [
      {
        id: 'm7-c2-1',
        title: 'Determinants & Trace as Geometric Volume and Spectral Invariants',
        subtitle: 'Why trace and determinant give you the sum and product of eigenvalues without solving a single root',
        priority: 'core-pillar',
        buildsOn: 'Row reduction, matrix multiplication, and linear dependence',
        whyStudy:
          'Imagine wanting to know how a $100 \\times 100$ covariance matrix in **PCA** stretches total data variance, whether a coordinate change in multivariate probability stretches area via its **Jacobian**, or whether a giant polynomial matrix $M^2 + 12M$ is invertible — WITHOUT solving a degree-100 polynomial! **Trace** ($\\text{tr}(A)$) and **Determinant** ($\\det(A)$) act like two instant X-ray gauges: they tell you the exact **sum** and **product** of all eigenvalues straight from the raw entries of $A$. Mastering these two invariants cracks **GATE DA 2024 Q.13 & Q.35** and **GATE DA 2026 Q.46** in seconds.',
        groundRules: [
          '**Determinant = Signed Volume Scaling ($\\det(A) = \\prod_{i=1}^n \\lambda_i$):** Think of $\\det(A)$ as the factor by which $A$ stretches the volume of a unit box. If ANY row (or column) is a linear combination of the others, $A$ flattens space to $0$ volume — so $\\det(A) = 0 \\iff A$ is singular $\\iff 0$ is an eigenvalue!',
          '**Trace = Sum of Diagonal Entries = Sum of All Eigenvalues ($\\text{tr}(A) = \\sum_{i=1}^n A_{ii} = \\sum_{i=1}^n \\lambda_i$):** Even when eigenvalues are ugly complex numbers, adding the main diagonal entries of $A$ ALWAYS gives their exact sum! Better yet, trace obeys **cyclic invariance**: $\\text{tr}(AB) = \\text{tr}(BA)$ (so $\\text{tr}(u v^T) = v^T u$ instantaneously).',
          '**Keep Linearity and Multiplicativity Strictly Separate:** **Trace is linear** ($\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$ and $\\text{tr}(cA) = c\\,\\text{tr}(A)$), NOT multiplicative! **Determinant is multiplicative** ($\\det(AB) = \\det(A)\\det(B)$, letting you factor $\\det(M^2 + 12M) = \\det(M)\\det(M + 12I)$), NOT linear — and scaling an $n\\times n$ matrix multiplies volume in all $n$ directions: $\\det(cA) = c^n \\det(A)$!',
          '**Instant $2 \\times 2$ Characteristic Equation:** For ANY $2 \\times 2$ matrix $A$, the eigenvalues satisfy $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$. Its discriminant $\\Delta = \\text{tr}(A)^2 - 4\\det(A)$ immediately classifies the eigenvalues: $\\Delta > 0$ (distinct real), $\\Delta = 0$ (repeated real), $\\Delta < 0$ (complex conjugate pair).',
        ],
        toyExample: {
          title: 'Squashing a 3D Matrix to Zero Before Ever Squaring It',
          scenario:
            'Suppose a $3\\times 3$ matrix $M$ satisfies Row 3 $=$ Row 1 $+$ Row 2 (for instance, $M = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 5 & 7 & 9 \\end{bmatrix}$). Someone asks you for $\\det(M^2 + 12M)$!',
          walkthroughSteps: [
            '1. **Don’t Square $M$!** Computing $M^2 + 12M$ and expanding a $3\\times 3$ determinant takes 5 minutes and begs for arithmetic slips.',
            '2. **Factor Inside $\\det$:** Notice $M^2 + 12M = M(M + 12I_3)$, and by multiplicativity $\\det(AB) = \\det(A)\\det(B)$.',
            '3. **Spot the Zero Factor:** Because Row 3 $=$ Row 1 $+$ Row 2, the rows of $M$ are linearly dependent — the 3D volume collapses flat, so $\\det(M) = 0$!',
            '4. **Instant Finish:** $\\det(M^2 + 12M) = \\det(M)\\det(M + 12I_3) = 0 \\times \\det(M + 12I_3) = 0$ in 5 seconds!',
          ],
          ahaMoment:
            'Think about how much pain you just avoided: that exact factoring trick solved **GATE DA 2024 · Q.35** in under 15 seconds. Train your eyes to factor $\\det(p(M))$ or spot dependent rows/columns BEFORE ever multiplying a single number!',
        },
        theoremAndFormula: {
          statement:
            'For any square matrix $A \\in \\mathbb{R}^{n\\times n}$ with eigenvalues $\\lambda_1, \\dots, \\lambda_n$ (counted with algebraic multiplicity over $\\mathbb{C}$, the complex numbers), the **trace** equals the sum of eigenvalues and the **determinant** equals their product. Determinants are multiplicative ($\\det(AB) = \\det(A)\\det(B)$), invariant under transpose ($\\det(A^T) = \\det(A)$), and scale as $\\det(cA) = c^n \\det(A)$. Trace is linear and **cyclically invariant** ($\\text{tr}(AB) = \\text{tr}(BA)$ whenever both products are square).',
          formulaLatex:
            '\\text{tr}(A) = \\sum_{i=1}^n A_{ii} = \\sum_{i=1}^n \\lambda_i, \\qquad \\det(A) = \\prod_{i=1}^n \\lambda_i, \\qquad \\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0\\;(2\\times 2)',
          plainEnglishDecoding:
            'Here is a habit that saves minutes on every paper: for any $2\\times 2$ matrix, skip expanding $\\det(\\lambda I - A)$ altogether — simply read $\\text{tr}(A)$ (sum of diagonal) and $\\det(A)$ ($ad - bc$) off the four entries and drop them straight into $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$! And whenever you spot an outer product $u v^T$, cyclic trace immediately flips it to the dot product $\\text{tr}(u v^T) = v^T u$.',
          workedMiniExamples: [
            {
              prompt: 'Classify the eigenvalues of $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$ (GATE DA 2024 · Q.13).',
              solution:
                'Read trace and determinant: $\\text{tr}(M) = 2 + 1 = 3$ and $\\det(M) = 2(1) - (-1)(3) = 2 + 3 = 5$. Characteristic quadratic: $\\lambda^2 - 3\\lambda + 5 = 0$. Discriminant $\\Delta = (-3)^2 - 4(1)(5) = 9 - 20 = -11 < 0 \\implies$ complex conjugate pair $\\frac{3 \\pm i\\sqrt{11}}{2}$.',
            },
            {
              prompt: 'Compute $\\text{tr}(A)$ if $A = u v^T$ where $u = [1, 2, 3]^T$ and $v = [4, -1, 2]^T$.',
              solution:
                'By cyclic invariance, $\\text{tr}(u v^T) = \\text{tr}(v^T u) = v^T u = 4(1) + (-1)(2) + 2(3) = 4 - 2 + 6 = 8$ without ever building the $3\\times 3$ matrix!',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'Determinant and trace both distribute over addition/multiplication: $\\det(A+B) = \\det(A) + \\det(B)$ and $\\text{tr}(AB) = \\text{tr}(A)\\text{tr}(B)$.',
            reality:
              'BOTH are false! Trace is linear ($\\text{tr}(A+B) = \\text{tr}(A)+\\text{tr}(B)$) but NOT multiplicative; Determinant is multiplicative ($\\det(AB) = \\det(A)\\det(B)$) but NOT linear.',
            counterExample: 'For $A = B = I_2$: $\\det(I_2 + I_2) = \\det(2I_2) = 4 \\neq 1 + 1 = 2$, and $\\text{tr}(I_2 I_2) = 2 \\neq 2 \\times 2 = 4$.',
          },
          {
            myth: 'If all entries of $A$ are strictly positive, then all eigenvalues of $A$ are positive.',
            reality:
              'False! Perron-Frobenius guarantees the largest-magnitude eigenvalue is positive, NOT the other eigenvalues.',
            counterExample: '$A = \\begin{bmatrix} 1 & 4 \\\\ 1 & 1 \\end{bmatrix}$ has all positive entries, yet $\\det(A) = -3 < 0$, forcing eigenvalues $3$ and $-1$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 1: Prob & Stats',
            targetWeek: 2,
            topic: 'Jacobian Determinant in Multivariate Transformations',
            whyItMatters:
              'Transforming a joint PDF from $(X, Y)$ to $(U, V)$ multiplies the density by $|\\det(J)|$, measuring local area scaling.',
          },
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'Total Variance in PCA = $\\text{tr}(\\Sigma)$',
            whyItMatters:
              'The sum of variances of all features equals $\\text{tr}(\\Sigma) = \\sum \\lambda_i$, so the fraction of variance kept by top $k$ PCs is $\\frac{\\lambda_1 + \\dots + \\lambda_k}{\\text{tr}(\\Sigma)}$.',
          },
        ],
      },
      {
        id: 'm7-c2-2',
        title: 'Eigenvalues, Polynomial Shifts & Rank-1 Perturbations',
        subtitle: 'Read eigenvalues of $A = cI + uv^T$, row-sum matrices, and block rotations by inspection',
        priority: 'core-pillar',
        buildsOn: 'Null spaces, homogeneous systems $Ax = 0$, and trace = sum of eigenvalues',
        whyStudy:
          'A square matrix $A$ usually twists AND stretches vectors in tangled ways — making it hard to see what happens when you apply $A$ repeatedly (like Google PageRank, Markov chains $P^k$, or finding the directions of maximum spread in **PCA**). **Eigenvectors** ($v \\neq \\mathbf{0}$) are the magic "straight-line" directions that $A$ NEVER twists: it only scales them by a pure number $\\lambda$ (**eigenvalue**)! Once you see a matrix along its own natural stretching axes, scary matrix polynomials $p(A)$ and giant $100 \\times 100$ rank-1 updates $I_n + xx^T$ collapse to 1-line arithmetic — directly unlocking **GATE DA 2025 Q.13 & Q.28** and **GATE DA 2026 Q.46**.',
        groundRules: [
          '**Defining Equation ($Av = \\lambda v$ with $v \\neq \\mathbf{0}$):** An eigenvector $v$ MUST be non-zero (otherwise $A\\mathbf{0} = \\lambda\\mathbf{0}$ would make every number an eigenvalue!). Rewriting as $(A - \\lambda I_n)v = \\mathbf{0}$ shows that $\\lambda$ is an eigenvalue $\\iff (A - \\lambda I_n)$ is singular $\\iff \\det(A - \\lambda I_n) = 0$.',
          '**Polynomial Mapping Preserves Eigenvectors ($Av = \\lambda v \\implies p(A)v = p(\\lambda)v$):** Applying $A$ twice simply multiplies by $\\lambda$ twice ($A^2 v = A(\\lambda v) = \\lambda^2 v$). Extending to any polynomial $p(t)$ keeps the exact same eigenvector $v$ and replaces $\\lambda$ with $p(\\lambda)$ — and if every row of $A$ sums to $c$, then $A\\mathbf{1} = c\\mathbf{1}$ gives you eigenvector $\\mathbf{1}$ with $\\lambda = c$ immediately!',
          '**Rank-1 Update Spectrum ($cI_n + u v^T$):** Adding an outer product $u v^T$ to $cI_n$ vanishes on the entire $(n-1)$-dimensional hyperplane $v^\\perp$ (every $w$ with $v^T w = 0$ satisfies $(cI_n + uv^T)w = cw$), locking in $(n-1)$ eigenvalues equal to $c$; the final $n$-th eigenvalue is $c + v^T u$ (confirmed via $\\text{tr}(cI_n + uv^T) = nc + v^T u$)!',
          '**Diagonalizability Rule ($\\text{GM}(\\lambda) = \\text{AM}(\\lambda)$):** Distinct eigenvalues ALWAYS produce linearly independent eigenvectors (NOT necessarily orthogonal unless $A$ is symmetric!). A matrix $A$ can be diagonalized as $A = P\\Lambda P^{-1}$ iff EVERY eigenvalue’s **geometric multiplicity** ($\\text{GM} = \\dim \\text{Null}(A - \\lambda I)$, count of independent eigenvectors) matches its **algebraic multiplicity** ($\\text{AM}$, root repetition count).',
        ],
        sandboxId: 'rotation-svd-lab',
        toyExample: {
          title: 'Finding All 100 Eigenvalues of $A = I_{100} + x x^T$ ($\\|x\\|_2 = 1$) in One Glance',
          scenario:
            'Suppose $x \\in \\mathbb{R}^{100}$ is a unit vector ($x^T x = 1$) and $A = I_{100} + x x^T$. How can you know every single eigenvalue, the rank, and the determinant without touching a $100\\times 100$ determinant?',
          walkthroughSteps: [
            '1. **Feed $x$ into $A$:** $Ax = (I_{100} + x x^T)x = x + x(x^T x) = x + 1\\cdot x = 2x$. So $x$ is an eigenvector with $\\lambda_1 = 2$!',
            '2. **Feed ANY $v \\perp x$ into $A$:** Since $x^T v = 0$, $Av = (I_{100} + x x^T)v = v + x(x^T v) = v + \\mathbf{0} = 1\\cdot v$.',
            '3. **Count the Perpendicular Directions:** The orthogonal complement $x^\\perp$ in $\\mathbb{R}^{100}$ has dimension $100 - 1 = 99$, giving $99$ independent eigenvectors all with $\\lambda = 1$!',
            '4. **Instant Readout:** All $100$ eigenvalues are $\\{2, 1, 1, \\dots, 1\\}$ (all non-zero!), so $\\text{rank}(A) = 100$, $A$ is invertible, and $\\det(A) = 2 \\cdot 1^{99} = 2$!',
          ],
          ahaMoment:
            'Look how clean that geometric picture is: whenever you meet $cI_n + u v^T$, the rank-$1$ outer product $uv^T$ cannot touch the $(n-1)$-dimensional hyperplane $v^\\perp$ (so all $n-1$ of those directions stay at eigenvalue $c$), and it nudges only the single remaining direction $u$ to $c + v^T u$!',
        },
        theoremAndFormula: {
          statement:
            'If $Av = \\lambda v$ ($v \\neq \\mathbf{0}$), then for any polynomial $p(t) = \\sum_{k=0}^d c_k t^k$, we have $p(A)v = p(\\lambda)v$ (and $A^{-1}v = \\lambda^{-1}v$ if $A$ is invertible). In particular, if $A$ has constant row sum $r$, then $A\\mathbf{1} = r\\mathbf{1}$ so $r$ is an eigenvalue; consequently $p(A)\\mathbf{1} = p(r)\\mathbf{1}$. A matrix $A \\in \\mathbb{R}^{n\\times n}$ is **diagonalizable** ($A = P\\Lambda P^{-1}$) over $\\mathbb{C}$ iff for every eigenvalue $\\lambda$, its geometric multiplicity $\\dim(\\text{Null}(A - \\lambda I))$ equals its algebraic multiplicity.',
          formulaLatex:
            'Av = \\lambda v \\implies p(A)v = p(\\lambda)v, \\qquad \\text{eig}(cI_n + uv^T) = \\{c + v^T u,\\; \\underbrace{c, \\dots, c}_{n-1\\text{ times}}\\}',
          plainEnglishDecoding:
            'Think of polynomials as keeping the exact same eigenvectors while calmly transforming every eigenvalue via $\\lambda \\mapsto p(\\lambda)$. So the moment you hear $A\\mathbf{1} = \\mathbf{1}$ ($\\lambda = 1$) and $B = A^3 - 2A^2 + A$, you plug $1$ into the polynomial to get $B\\mathbf{1} = (1^3 - 2(1)^2 + 1)\\mathbf{1} = \\mathbf{0}$, immediately proving $B$ is singular ($Bx = \\mathbf{0}$ has infinitely many solutions, **GATE DA 2025 · Q.13**)!',
          workedMiniExamples: [
            {
              prompt: 'For block-rotation $M(t) = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & \\cos t & -\\sin t \\\\ 0 & \\sin t & \\cos t \\end{bmatrix}$, find $t \\in [-\\pi, \\pi]$ where eigenvalues sum to $1 + \\sqrt{2}$ (GATE DA 2026 · Q.46).',
              solution:
                'Sum of eigenvalues equals the trace: $\\text{tr}(M(t)) = 1 + \\cos t + \\cos t = 1 + 2\\cos t$. Setting $1 + 2\\cos t = 1 + \\sqrt{2}$ gives $\\cos t = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}$, which holds on $[-\\pi, \\pi]$ at $t \\in \\{\\frac{\\pi}{4}, -\\frac{\\pi}{4}\\}$.',
            },
            {
              prompt: 'Show why $B = \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$ is NOT diagonalizable.',
              solution:
                'Because $B$ is upper triangular, its eigenvalues sit on the diagonal: $\\lambda = 2$ with algebraic multiplicity $\\text{AM} = 2$. Yet $B - 2I_2 = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ has rank $1$, so by Rank-Nullity its geometric multiplicity is $\\text{GM} = \\dim \\text{Null}(B - 2I_2) = 2 - 1 = 1 < 2$. Not enough independent eigenvectors!',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'If an $n\\times n$ matrix has repeated eigenvalues, it cannot be diagonalizable.',
            reality:
              'False! Repeated eigenvalues only *risk* non-diagonalizability. Diagonalizability fails ONLY when geometric multiplicity falls strictly below algebraic multiplicity.',
            counterExample: '$I_n$ and any orthogonal projection matrix $P$ have repeated eigenvalues ($0$ and $1$) yet are diagonalizable.',
          },
          {
            myth: 'Eigenvectors corresponding to distinct eigenvalues are always orthogonal.',
            reality:
              'False for general matrices! Distinct eigenvalues guarantee eigenvectors are *linearly independent*, NOT orthogonal. Orthogonality requires $A$ to be symmetric (or normal, $A^T A = A A^T$).',
            counterExample: '$A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 2 \\end{bmatrix}$ has $\\lambda_1 = 1, v_1 = [1,0]^T$ and $\\lambda_2 = 2, v_2 = [1,1]^T$, with $v_1^T v_2 = 1 \\neq 0$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'PCA Covariance Eigenvalues & Fisher LDA',
            whyItMatters:
              'Principal Component Analysis chooses unit eigenvectors of the sample covariance matrix $\\Sigma$ ordered by $\\lambda_1 \\ge \\lambda_2 \\ge \\dots$, while Fisher LDA maximizes $J(u) = \\frac{u^T S_B u}{u^T S_W u}$ via the generalized eigenvalue equation $S_W^{-1}S_B u^* = \\lambda u^*$.',
            pyqProof: 'GATE DA 2024 · Q.22 & 2025 · Q.60',
          },
        ],
      },
      {
        id: 'm7-c2-3',
        title: 'Cayley-Hamilton Theorem & Matrix Powers ($A^k$)',
        subtitle: 'Every square matrix obeys its own characteristic polynomial, collapsing $A^n$ and $A^{-1}$ into low powers',
        priority: 'high-yield',
        buildsOn: 'Characteristic polynomial $p(\\lambda) = \\det(\\lambda I - A)$ and rank inequalities',
        whyStudy:
          'Suppose you need to compute $A^{10}$, evaluate a matrix exponential $e^{At}$ in dynamical systems, or find $A^{-1}$ for a matrix that is NOT even diagonalizable! Multiplying $A$ by itself ten times is painfully slow and error-prone. The **Cayley-Hamilton Theorem** hands you an extraordinary shortcut: every $n \\times n$ matrix satisfies its own degree-$n$ characteristic polynomial $p(A) = 0$ — whether it is diagonalizable or not! That means any scary power $A^k$ (and even $A^{-1}$) always collapses down into a simple mix of $I_n, A, \\dots, A^{n-1}$.',
        groundRules: [
          '**Every Square Matrix Obeys Its Own Characteristic Equation ($p(A) = 0$):** If $p(\\lambda) = \\det(\\lambda I_n - A) = \\lambda^n + c_{n-1}\\lambda^{n-1} + \\dots + c_1\\lambda + c_0$, replacing every $\\lambda^k$ with $A^k$ and the constant term $c_0$ with $c_0 I_n$ ALWAYS gives the $n\\times n$ zero matrix $0$! (Never forget to multiply the constant $c_0$ by $I_n$!)',
          '**Strict Degree Cap ($A^n$ Never Escapes $\\{I, A, \\dots, A^{n-1}\\}$):** Rearranging $p(A) = 0$ expresses $A^n$ as a linear combination of lower powers $I_n, A, \\dots, A^{n-1}$. For ANY $2\\times 2$ matrix, memorize the golden reduction: $A^2 = \\text{tr}(A)A - \\det(A)I_2$!',
          '**Free Polynomial Formula for $A^{-1}$:** Whenever $\\det(A) \\neq 0$, the constant term $c_0 = (-1)^n \\det(A)$ is non-zero — move $c_0 I_n$ to the right side and factor out one $A$ on the left to read off $A^{-1}$ directly as a degree-$(n-1)$ polynomial in $A$!',
          '**Matrix Zero-Divisor Warning ($A^2 = 0 \\not\\implies A = 0$):** Unlike real numbers where $a^2 = 0$ forces $a = 0$, a non-zero **nilpotent** matrix like $\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ can square to $0$! Similarly, never cancel $A$ in $A^3 = A$ unless you know $A$ is invertible — use the rank sandwich $\\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A)$ instead.',
        ],
        toyExample: {
          title: 'Collapsing $A^3$ of a $2\\times 2$ Matrix Using Its Own Quadratic Equation',
          scenario:
            'Let $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$. Compute $A^3$ without multiplying $A \\cdot A \\cdot A$ directly.',
          walkthroughSteps: [
            '1. **Characteristic Polynomial:** $\\text{tr}(A) = 2 + 2 = 4$ and $\\det(A) = 2(2) - 1(1) = 3$, so $p(\\lambda) = \\lambda^2 - 4\\lambda + 3$.',
            '2. **Plug $A$ into $p(\\lambda) = 0$:** Cayley-Hamilton guarantees $A^2 - 4A + 3I_2 = 0 \\implies A^2 = 4A - 3I_2$.',
            '3. **Step Up to $A^3$:** Multiply both sides by $A$: $A^3 = 4A^2 - 3A = 4(4A - 3I_2) - 3A = 16A - 12I_2 - 3A = 13A - 12I_2$.',
            '4. **Evaluate Once:** $A^3 = 13\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix} - \\begin{bmatrix} 12 & 0 \\\\ 0 & 12 \\end{bmatrix} = \\begin{bmatrix} 14 & 13 \\\\ 13 & 14 \\end{bmatrix}$!',
          ],
          ahaMoment:
            'Keep this pocket identity close for EVERY $2\\times 2$ matrix: $A^2 = \\text{tr}(A)A - \\det(A)I_2$! With that one line, you can collapse any high power $A^k$ (or even $A^{-1}$) down into a simple mix $c_1 A + c_0 I_2$ without heavy multiplication.',
        },
        theoremAndFormula: {
          statement:
            '**Cayley-Hamilton Theorem:** Every matrix $A \\in \\mathbb{R}^{n\\times n}$ satisfies its own characteristic equation $p(A) = 0$, where $p(\\lambda) = \\det(\\lambda I_n - A)$. Consequently: (1) every power $A^k$ ($k \\ge n$) reduces to a linear combination of $\\{I_n, A, \\dots, A^{n-1}\\}$, and (2) if $\\det(A) \\neq 0$, $A^{-1}$ is also a polynomial in $A$. Furthermore, if $A^3 = A$, then $\\text{rank}(A) = \\text{rank}(A^2)$ always holds by rank-sandwiching ($\\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A)$).',
          formulaLatex:
            'p(A) = A^n + c_{n-1}A^{n-1} + \\dots + c_1 A + (-1)^n \\det(A) I_n = 0, \\qquad A^3 = A \\implies \\text{rank}(A) = \\text{rank}(A^2)',
          plainEnglishDecoding:
            'Think of Cayley-Hamilton as a strict degree cap: an $n\\times n$ matrix can never produce new independent powers past $A^{n-1}$. And even when you are handed only a bare polynomial rule like $A^3 = A$, remember that multiplying matrices can only shrink or maintain rank — so $A^3 = A$ sandwiches $\\text{rank}(A^2)$ cleanly between $\\text{rank}(A)$ and $\\text{rank}(A)$!',
          workedMiniExamples: [
            {
              prompt: 'Use Cayley-Hamilton to find $A^{-1}$ for $A = \\begin{bmatrix} 3 & 1 \\\\ 2 & 2 \\end{bmatrix}$.',
              solution:
                'Compute $\\text{tr}(A) = 3 + 2 = 5$ and $\\det(A) = 6 - 2 = 4$. Cayley-Hamilton gives $A^2 - 5A + 4I_2 = 0 \\implies 5A - A^2 = 4I_2 \\implies A(5I_2 - A) = 4I_2$. Dividing by $4$ yields $A^{-1} = \\frac{1}{4}(5I_2 - A) = \\frac{1}{4}\\begin{bmatrix} 2 & -1 \\\\ -2 & 3 \\end{bmatrix}$.',
            },
            {
              prompt: 'Prove $\\text{rank}(A) = \\text{rank}(A^2)$ whenever $A^3 = A$ (GATE DA 2025 · Q.37).',
              solution:
                'Always $\\text{rank}(A^2) \\le \\text{rank}(A)$. Conversely, since $A = A^3 = A^2 \\cdot A$, we have $\\text{rank}(A) = \\text{rank}(A^2 A) \\le \\text{rank}(A^2)$. Both inequalities together force $\\text{rank}(A) = \\text{rank}(A^2)$.',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'If $A^2 = 0$, then all entries of $A$ must be zero ($A = 0$).',
            reality:
              'False! Non-zero nilpotent matrices satisfy $A^k = 0$ and have all eigenvalues equal to $0$, yet are not the zero matrix (and are NOT diagonalizable).',
            counterExample: '$A = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix} \\neq 0$ satisfies $A^2 = 0$.',
          },
          {
            myth: 'If $\\text{rank}(A) = \\text{rank}(A^2)$, then $A$ must be invertible.',
            reality:
              'False! Invertible matrices satisfy $\\text{rank}(A) = \\text{rank}(A^2) = n$, but any idempotent projection matrix ($A^2 = A$) also satisfies $\\text{rank}(A) = \\text{rank}(A^2)$ even when singular.',
            counterExample: '$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ has $\\text{rank}(A) = \\text{rank}(A^2) = 1 < 2$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 1 & Sec 7: Markov / AI',
            targetWeek: 3,
            topic: 'Long-Run Powers of Transition Matrices $P^k$',
            whyItMatters:
              'Decomposing $P^k$ along eigenvectors shows why the $\\lambda_1 = 1$ stationary mode survives as $k \\to \\infty$ while all $|\\lambda_i| < 1$ modes decay exponentially.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm7-c2-ht1',
        title: 'Zero-Computation Determinant & Matrix-Polynomial Tricks ($p(M)$)',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2024 · Q.35', 'GATE DA 2025 · Q.13', 'GATE DA 2025 · Q.37'],
        problemStatement:
          'You are given a linear relation among rows of $M$ (or row sums equal to $1$, or $A^3 = A$) and asked for $\\det(M^2 + 12M)$, solutions to $Bx = 0$ where $B = A^3 - 2A^2 + A$, or $\\text{rank}(A^2)$.',
        triggerCue:
          'Any matrix polynomial ($M^2 + 12M$, $A^3 - 2A^2 + A$, $A^3 = A$) paired with a structural clue (dependent rows, constant row sums, or rank comparison).',
        bruteForceTrap:
          'Picking a concrete $3\\times 3$ example and actually multiplying $M^2$, or expanding determinants with entries, wastes 5+ minutes and only checks one case.',
        mentalShift:
          'Never evaluate the polynomial entry-by-entry! Either (1) factor $\\det(p(M)) = \\det(M)\\det(M + 12I)$ to let $\\det(M) = 0$ kill the whole product, (2) evaluate $p(A)$ on a known eigenvector like $\\mathbf{1}$ via $p(A)\\mathbf{1} = p(\\lambda)\\mathbf{1}$, or (3) use rank monotonicity $\\text{rank}(AB) \\le \\min(\\text{rank } A, \\text{rank } B)$.',
        steps: [
          {
            label: 'Step 1 — Translate the structural clue into an algebraic fact',
            detail: 'Row 3 = Row 1 + Row 2 $\\implies \\det(M) = 0$. Row sums equal $c \\implies A\\mathbf{1} = c\\mathbf{1}$. Matrix identity $A^3 = A \\implies A = A^2 \\cdot A$.',
          },
          {
            label: 'Step 2 — Apply the spectral/determinant shortcut',
            detail: 'Factor $\\det(M^2 + 12M) = \\det(M)\\det(M + 12I) = 0$. Plug $\\mathbf{1}$ into $B = A^3 - 2A^2 + A$ to get $B\\mathbf{1} = (1 - 2 + 1)\\mathbf{1} = 0$, proving $\\text{Null}(B) \\neq \\{0\\}$.',
          },
          {
            label: 'Step 3 — Lock in the rank sandwich when powers appear',
            detail: 'Since $\\text{rank}(A^2) \\le \\text{rank}(A)$ always holds, use $A = A^3 = A^2 A$ to get $\\text{rank}(A) \\le \\text{rank}(A^2)$, forcing equality.',
          },
        ],
        lockInTakeaway:
          'Factor determinants first, test $v = \\mathbf{1}$ on row-sum matrices, and sandwich ranks with $\\text{rank}(XY) \\le \\min(\\text{rank } X, \\text{rank } Y)$.',
      },
      {
        id: 'm7-c2-ht2',
        title: 'Instant Eigenvalues of Rank-1 Updates ($cI_n + uv^T$) Without Determinants',
        difficulty: 'Rank-Decider',
        relatedPyqs: ['GATE DA 2025 · Q.28'],
        problemStatement:
          'Given $A = cI_n + u v^T$ in $\\mathbb{R}^n$ (e.g., $I_n + xx^T$ for unit $x$), determine all eigenvalues, rank, invertibility, and $\\det(A)$.',
        triggerCue:
          'Identity multiple plus an outer product: $cI_n + uv^T$ or $cI_n + xx^T$.',
        bruteForceTrap:
          'Writing out an $n\\times n$ determinant $\\det(\\lambda I_n - cI_n - uv^T)$ by induction or testing $n=2$ and guessing.',
        mentalShift:
          'An outer product $uv^T$ has rank $\\le 1$, so $(n-1)$ independent vectors satisfy $v^T w = 0$! On all $n-1$ of those directions, $Aw = cw$ ($\lambda = c$). Only $u$ sees the perturbation: $Au = cu + (v^T u)u = (c + v^T u)u$.',
        steps: [
          {
            label: 'Step 1 — Grab the $(n-1)$ orthogonal eigenvalues',
            detail: 'Since $\\dim(v^\\perp) = n - 1$, $c$ is an eigenvalue of $A = cI_n + uv^T$ with multiplicity at least $n - 1$.',
          },
          {
            label: 'Step 2 — Grab the $n$-th eigenvalue via trace',
            detail: '$\\text{tr}(A) = nc + v^T u$. Subtracting $(n-1)c$ leaves the remaining eigenvalue $\\lambda_n = c + v^T u$ (confirmed directly when $u \\neq 0$ by $Au = (c + v^T u)u$).',
          },
          {
            label: 'Step 3 — Read off determinant & invertibility',
            detail: '$\\det(A) = c^{n-1}(c + v^T u)$. For $I_n + xx^T$ with $\\|x\\|_2 = 1$, eigenvalues are $2$ and $1^{n-1}$, so $\\det = 2 \\neq 0$ and $\\text{rank} = n$.',
          },
        ],
        lockInTakeaway:
          'Spectrum of $cI_n + uv^T$ is ALWAYS $\\{c + v^T u,\\; c, \\dots, c\\}$ — zero determinants required!',
      },
    ],
    arsenalCards: [
      {
        id: 'm7-c2-ar1',
        badge: '2×2 & Cyclic Trace',
        whenYouSpot: '$2\\times 2$ eigenvalues, $\\det(p(M))$, or trace of matrix products',
        directWeaponLatex: '\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0, \\quad \\text{tr}(AB) = \\text{tr}(BA)',
        instantRule:
          'Read $\\sum \\lambda_i = \\text{tr}(A)$ and $\\prod \\lambda_i = \\det(A)$ directly; factor $\\det(M^2 + kM) = \\det(M)\\det(M + kI)$ before computing anything.',
        tenSecondExample: 'For $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$: $\\lambda^2 - 3\\lambda + 5 = 0$, $\\Delta = -11 < 0 \\implies$ complex pair.',
        oneFatalTrap:
          'Assuming $\\det(A+B) = \\det(A) + \\det(B)$ or $\\text{tr}(AB) = \\text{tr}(A)\\text{tr}(B)$ — both are false.',
      },
      {
        id: 'm7-c2-ar2',
        badge: 'Rank-1 Update Spectrum',
        whenYouSpot: 'Matrix of the form $cI_n + uv^T$ or $I_n + xx^T$',
        directWeaponLatex: '\\text{eig}(cI_n + uv^T) = \\{c + v^T u,\\; \\underbrace{c, \\dots, c}_{n-1}\\}',
        instantRule:
          '$(n-1)$ eigenvalues equal $c$; the final eigenvalue equals $c + v^T u$, so $\\det = c^{n-1}(c + v^T u)$.',
        tenSecondExample: 'For $I_n + xx^T$ ($\\|x\\|_2=1$): eigenvalues are $2$ and $1$ ($\\times (n-1)$), $\\det = 2$, rank $= n$.',
        oneFatalTrap:
          'Thinking $\\det(I_n + xx^T) = 1$ because $x$ is a unit vector — the $2$ eigenvalue makes $\\det = 2$!',
      },
      {
        id: 'm7-c2-ar3',
        badge: 'Cayley-Hamilton & Shifts',
        whenYouSpot: 'High powers $A^k$, $A^{-1}$ as a polynomial, or $p(A)$ acting on $A\\mathbf{1} = c\\mathbf{1}$',
        directWeaponLatex: 'p(A) = 0 \\text{ for } p(\\lambda) = \\det(\\lambda I - A), \\qquad Av = \\lambda v \\implies p(A)v = p(\\lambda)v',
        instantRule:
          'For $2\\times 2$, $A^2 = \\text{tr}(A)A - \\det(A)I_2$; constant row sum $c$ guarantees $p(c)$ is an eigenvalue of $p(A)$ with eigenvector $\\mathbf{1}$.',
        tenSecondExample: 'If $A\\mathbf{1} = \\mathbf{1}$ and $B = A^3 - 2A^2 + A$, then $B\\mathbf{1} = (1-2+1)\\mathbf{1} = 0$.',
        oneFatalTrap:
          'Assuming $A^2 = 0 \\implies A = 0$, or $\\text{rank}(A) = \\text{rank}(A^2) \\implies A$ is invertible.',
      },
    ],
    questions: [
      {
        id: 'm7-c2-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1',
        marks: 1,
        type: 'NAT',
        stem: 'Let $A = \\begin{bmatrix} 4 & 2 \\\\ 1 & 3 \\end{bmatrix}$. Compute $\\det(A^2 + 2A)$.',
        natAnswer: { min: 279.9, max: 280.1, exactDisplay: '280' },
        triggerHint: 'Find the eigenvalues $\\lambda_1, \\lambda_2$ of $A$ first, then use $\\det(p(A)) = p(\\lambda_1) p(\\lambda_2)$.',
        intuitiveSolution: [
          'For $A$, $\\text{tr}(A) = 4 + 3 = 7$ and $\\det(A) = 4(3) - 2(1) = 10$.',
          'Solving $\\lambda^2 - 7\\lambda + 10 = 0$ gives eigenvalues $\\lambda_1 = 5$ and $\\lambda_2 = 2$.',
          'Eigenvalues of $p(A) = A^2 + 2A$ are $p(5) = 25 + 10 = 35$ and $p(2) = 4 + 4 = 8$.',
          'Therefore $\\det(A^2 + 2A) = 35 \\times 8 = 280$.',
        ],
        directShortcutUsed: 'Spectral polynomial mapping $\\det(p(A)) = \\prod p(\\lambda_i)$.',
      },
      {
        id: 'm7-c2-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.13',
        year: 2024,
        marks: 1,
        type: 'MCQ',
        stem: 'Consider the matrix $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$. Which of the following statements about the eigenvalues of $M$ is TRUE?',
        options: [
          {
            id: 'A',
            text: 'Both eigenvalues are real and distinct',
            whyTrueOrFalse: 'False — the characteristic polynomial has negative discriminant $\\Delta = -11$.',
          },
          {
            id: 'B',
            text: 'Both eigenvalues are real and equal',
            whyTrueOrFalse: 'False — equal real eigenvalues require $\\Delta = 0$.',
          },
          {
            id: 'C',
            text: 'The eigenvalues form a complex conjugate pair with non-zero imaginary part',
            whyTrueOrFalse: 'Correct! $\\lambda^2 - 3\\lambda + 5 = 0$ gives $\\lambda = \\frac{3 \\pm i\\sqrt{11}}{2}$.',
          },
          {
            id: 'D',
            text: 'Zero is an eigenvalue of $M$',
            whyTrueOrFalse: 'False — $\\det(M) = 5 \\neq 0$, so $0$ is not an eigenvalue.',
          },
        ],
        correctOptions: ['C'],
        triggerHint: 'Use $\\lambda^2 - \\text{tr}(M)\\lambda + \\det(M) = 0$ and check $\\Delta = \\text{tr}(M)^2 - 4\\det(M)$.',
        intuitiveSolution: [
          '**Step 1 — Set up the characteristic equation $\\det(M - \\lambda I_2) = 0$ from first principles:**\nAn eigenvalue $\\lambda$ satisfies $Mv = \\lambda v$ for some $v \\neq \\mathbf{0}$, equivalently $(M - \\lambda I_2)v = \\mathbf{0}$, which requires $\\det(M - \\lambda I_2) = 0$. Form $M - \\lambda I_2$ explicitly:$$M - \\lambda I_2 = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix} - \\begin{bmatrix} \\lambda & 0 \\\\ 0 & \\lambda \\end{bmatrix} = \\begin{bmatrix} 2 - \\lambda & -1 \\\\ 3 & 1 - \\lambda \\end{bmatrix}$$',
          '**Step 2 — Expand the $2 \\times 2$ determinant with zero skipped algebra:**$$\\begin{aligned} \\det(M - \\lambda I_2) &= (2 - \\lambda)(1 - \\lambda) - (-1)(3) \\\\ &= (2 - 2\\lambda - \\lambda + \\lambda^2) - (-3) \\\\ &= \\lambda^2 - 3\\lambda + 5 = 0 \\end{aligned}$$(Cross-check against the $2 \\times 2$ formula $\\lambda^2 - \\text{tr}(M)\\lambda + \\det(M) = 0$: $\\text{tr}(M) = 2 + 1 = 3$ and $\\det(M) = 2(1) - (-1)(3) = 2 + 3 = 5$—exact match!)',
          '**Step 3 — Compute the discriminant and solve with the quadratic formula:**\nFor $a\\lambda^2 + b\\lambda + c = 0$ with $a = 1, b = -3, c = 5$:$$\\Delta = b^2 - 4ac = (-3)^2 - 4(1)(5) = 9 - 20 = -11 < 0$$Therefore the exact eigenvalues are:$$\\lambda = \\frac{-(-3) \\pm \\sqrt{-11}}{2(1)} = \\frac{3 \\pm i\\sqrt{11}}{2}$$',
          '**Step 4 — Match to the options:**\nBecause $\\Delta = -11 < 0$, the eigenvalues form a **complex conjugate pair with non-zero imaginary part** $\\pm \\frac{\\sqrt{11}}{2}$.\n- **(A)** requires $\\Delta > 0$ (False); **(B)** requires $\\Delta = 0$ (False); **(D)** requires $\\det(M) = 0$, whereas $\\det(M) = 5 \\neq 0$ (False).\nHence Option **(C)** is correct.',
        ],
        howToThink: [
          '**Visualize the geometry first:** Real eigenvalues mean $M$ stretches vectors along invariant real lines; complex conjugate eigenvalues ($\\Delta < 0$) mean $M$ acts like a scaled rotation in $\\mathbb{R}^2$ that spins every real vector off its own line.',
          '**Check dimensions & matrix structure:** $M$ is $2 \\times 2$ and **non-symmetric** ($M_{12} = -1 \\neq 3 = M_{21}$)—only real *symmetric* matrices are guaranteed to have real eigenvalues! Opposite-sign off-diagonals ($-1$ and $+3$) are an instant visual cue for rotational/complex behavior.',
          '**Guard against edge cases:** Watch the minus signs in $\\det(M) = ad - bc$: here $-bc = -(-1)(3) = +3$, NOT $-3$! Dropping that double negative falsely gives $\\det = -1$ and $\\Delta = 13 > 0$.',
          '**Timed-Exam Shortcut:** For any $2 \\times 2$ matrix, check $\\Delta = (\\text{tr}\\,M)^2 - 4\\det(M)$ directly: $3^2 - 4(5) = -11 < 0 \\implies$ complex conjugate pair.',
        ],
        directShortcutUsed: '$2 \\times 2$ discriminant test: $(\\text{tr}\\,M)^2 - 4\\det(M) = 3^2 - 4(5) = -11 < 0$.',
      },
      {
        id: 'm7-c2-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.35',
        year: 2024,
        marks: 1,
        type: 'NAT',
        stem: 'Let $M$ be a $3\\times 3$ real matrix in which the third row equals the sum of the first two rows ($R_3 = R_1 + R_2$). Compute $\\det(M^2 + 12M)$.',
        natAnswer: { min: -0.01, max: 0.01, exactDisplay: '0' },
        triggerHint: 'Factor $M^2 + 12M = M(M + 12I_3)$ and apply $\\det(AB) = \\det(A)\\det(B)$.',
        intuitiveSolution: [
          '**Step 1 — Write $M$ explicitly by rows and apply row reduction:**\nRepresent $M \\in \\mathbb{R}^{3 \\times 3}$ using its three row vectors $R_1, R_2, R_3$ with $R_3 = R_1 + R_2$:$$M = \\begin{bmatrix} R_1 \\\\ R_2 \\\\ R_1 + R_2 \\end{bmatrix}$$Subtracting multiples of other rows from Row 3 preserves the determinant exactly. Perform $R_3 \\leftarrow R_3 - R_1 - R_2$:$$M \\xrightarrow{R_3 \\leftarrow R_3 - R_1 - R_2} M\' = \\begin{bmatrix} R_1 \\\\ R_2 \\\\ \\mathbf{0}^T \\end{bmatrix}$$',
          '**Step 2 — Evaluate $\\det(M)$ from the zero row:**\nExpanding $\\det(M\')$ along Row 3 gives:$$\\det(M) = \\det(M\') = 0 \\cdot C_{31} + 0 \\cdot C_{32} + 0 \\cdot C_{33} = 0$$Thus $M$ is singular ($\\text{rank}(M) \\le 2 < 3$, and $\\lambda = 0$ is an eigenvalue of $M$).',
          '**Step 3 — Factor $M^2 + 12M$ cleanly as a product of two $3 \\times 3$ matrices:**\nWrite $12M = M(12I_3)$ so dimensions match cleanly:$$M^2 + 12M = M \\cdot M + M \\cdot (12I_3) = M(M + 12I_3)$$',
          '**Step 4 — Apply $\\det(AB) = \\det(A)\\det(B)$:**\nSince both $M$ and $M + 12I_3$ are square $3 \\times 3$ matrices:$$\\begin{aligned} \\det(M^2 + 12M) &= \\det\\big(M(M + 12I_3)\\big) \\\\ &= \\det(M) \\cdot \\det(M + 12I_3) \\\\ &= 0 \\cdot \\det(M + 12I_3) = 0 \\end{aligned}$$(Spectral cross-check: if $M$ has eigenvalues $\\lambda_1 = 0, \\lambda_2, \\lambda_3$, then $p(M) = M^2 + 12M$ has eigenvalues $p(\\lambda_i) = \\lambda_i^2 + 12\\lambda_i$; since $p(0) = 0^2 + 12(0) = 0$, the product $\\det(p(M)) = \\prod p(\\lambda_i) = 0$.)',
        ],
        howToThink: [
          '**Visualize the geometry first:** Row dependence ($R_3 = R_1 + R_2$) flattens $3$-D space into at most a $2$-D plane, meaning zero volume scaling ($\\det M = 0$) and a non-trivial null space that stays killed after applying $M$ again.',
          '**Check dimensions & matrix structure:** $M$ is square $3 \\times 3$, and the polynomial $p(M) = M^2 + 12M$ has ZERO constant term ($+ 0 \\cdot I_3$), so $M$ factors cleanly out to the left.',
          '**Guard against edge cases:** Never distribute $\\det$ over addition ($\\det(M^2 + 12M) \\neq \\det(M^2) + \\det(12M)$!), and always keep $I_3$ inside the factored matrix ($M + 12I_3$, not $M + 12$).',
          '**Timed-Exam Shortcut:** Linearly dependent rows $\\implies \\det(M) = 0 \\implies \\det(M \\cdot q(M)) = \\det(M)\\det(q(M)) = 0$ for ANY polynomial $q(M)$.',
        ],
        directShortcutUsed: 'Determinant factoring $\\det(M(M + 12I_3)) = \\det(M)\\det(M + 12I_3) = 0$.',
      },
      {
        id: 'm7-c2-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.13',
        year: 2025,
        marks: 1,
        type: 'MCQ',
        stem: 'Let $A \\in \\mathbb{R}^{n\\times n}$ be a matrix whose row sums are all equal to $1$, and let $B = A^3 - 2A^2 + A$. How many solutions does the homogeneous system $Bx = 0$ have?',
        options: [
          {
            id: 'A',
            text: 'Only the trivial solution $x = 0$',
            whyTrueOrFalse: 'False — $B\\mathbf{1} = 0$ exhibits a non-zero vector in $\\text{Null}(B)$.',
          },
          {
            id: 'B',
            text: 'No solution',
            whyTrueOrFalse: 'False — every homogeneous system $Bx = 0$ always has at least $x = 0$.',
          },
          {
            id: 'C',
            text: 'Infinitely many solutions',
            whyTrueOrFalse: 'Correct! Since $\\mathbf{1} \\neq 0$ satisfies $B\\mathbf{1} = 0$, every scalar multiple $c\\mathbf{1}$ is a solution.',
          },
          {
            id: 'D',
            text: 'Exactly $n$ solutions',
            whyTrueOrFalse: 'False — linear subspaces over $\\mathbb{R}$ cannot have a finite size $n \\ge 2$.',
          },
        ],
        correctOptions: ['C'],
        triggerHint: 'Row sums equal $1$ means $A\\mathbf{1} = \\mathbf{1}$; plug $\\mathbf{1}$ into $B$.',
        intuitiveSolution: [
          '**Step 1 — Convert the row-sum condition into an eigenvector equation:**\nLet $\\mathbf{1} = [1, 1, \\dots, 1]^T \\in \\mathbb{R}^n$ ($\\mathbf{1} \\neq \\mathbf{0}$). Multiplying $A$ by $\\mathbf{1}$ sums the entries of each row:$$(A\\mathbf{1})_i = \\sum_{j=1}^n A_{ij} \\cdot 1 = 1 \\quad \\forall\\, i \\in \\{1, \\dots, n\\} \\implies A\\mathbf{1} = 1 \\cdot \\mathbf{1}$$Thus $\\lambda = 1$ is guaranteed to be an eigenvalue of $A$ with non-zero eigenvector $\\mathbf{1}$.',
          '**Step 2 — Apply $A$ successively to find $A^2\\mathbf{1}$ and $A^3\\mathbf{1}$:**\nDerive the polynomial action step-by-step (no black-box shortcut!):$$\\begin{aligned} A^2\\mathbf{1} &= A(A\\mathbf{1}) = A(\\mathbf{1}) = \\mathbf{1} \\\\ A^3\\mathbf{1} &= A(A^2\\mathbf{1}) = A(\\mathbf{1}) = \\mathbf{1} \\end{aligned}$$',
          '**Step 3 — Compute $B\\mathbf{1}$ explicitly:**\nSubstitute into $B = A^3 - 2A^2 + A$:$$\\begin{aligned} B\\mathbf{1} &= (A^3 - 2A^2 + A)\\mathbf{1} \\\\ &= A^3\\mathbf{1} - 2A^2\\mathbf{1} + A\\mathbf{1} \\\\ &= \\mathbf{1} - 2\\mathbf{1} + \\mathbf{1} = (1 - 2 + 1)\\mathbf{1} = \\mathbf{0} \\end{aligned}$$',
          '**Step 4 — Characterize the full solution set of $Bx = \\mathbf{0}$:**\nSince $\\mathbf{1} \\neq \\mathbf{0}$ satisfies $B\\mathbf{1} = \\mathbf{0}$, every real scalar multiple $x = c\\mathbf{1}$ ($c \\in \\mathbb{R}$) is also a solution:$$B(c\\mathbf{1}) = c(B\\mathbf{1}) = c\\mathbf{0} = \\mathbf{0}$$Thus $\\dim(\\text{Null}(B)) \\ge 1$, giving **infinitely many solutions**. Option **(C)** is correct (note that $Bx = \\mathbf{0}$ can never have $0$ solutions since $x = \\mathbf{0}$ always works, and a real subspace can never have exactly $n$ elements).',
        ],
        howToThink: [
          '**Visualize the geometry first:** Exhibiting even ONE non-zero vector $\\mathbf{1}$ sent to $\\mathbf{0}$ by $B$ shows that $B$ collapses the entire 1D line $\\text{span}(\\mathbf{1})$ onto the origin, guaranteeing infinitely many solutions.',
          '**Check dimensions & matrix structure:** Equal row sums ($= s$) on any square $n \\times n$ matrix $A$ immediately reveal the explicit eigenpair $(\\lambda = s, v = \\mathbf{1})$; equal *column* sums $= s$ give $A^T \\mathbf{1} = s\\mathbf{1}$ (same eigenvalue $\\lambda = s$, though a different eigenvector for $A$).',
          '**Guard against edge cases:** Always confirm the eigenvector is non-zero ($\\mathbf{1} \\neq \\mathbf{0}$), and remember homogeneous systems over $\\mathbb{R}$ ONLY ever have $1$ solution ($\\text{nullity} = 0$) or $\\infty$ solutions ($\\text{nullity} \\ge 1$).',
          '**Timed-Exam Shortcut:** Row sums $= 1 \\implies A\\mathbf{1} = \\mathbf{1} \\implies p(A)\\mathbf{1} = p(1)\\mathbf{1}$; check $p(1) = 1^3 - 2(1)^2 + 1 = 0 \\implies \\det(B) = 0 \\implies$ infinitely many solutions.',
        ],
        directShortcutUsed: 'Row-sum eigenpair $A\\mathbf{1} = \\mathbf{1} \\implies p(A)\\mathbf{1} = p(1)\\mathbf{1} = \\mathbf{0}$.',
      },
      {
        id: 'm7-c2-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.28',
        year: 2025,
        marks: 1,
        type: 'MSQ',
        stem: 'Let $x \\in \\mathbb{R}^n$ ($n \\ge 2$) be a unit vector ($x^T x = 1$), and define $A = I_n + x x^T$. Which of the following statements is/are TRUE?',
        options: [
          {
            id: 'A',
            text: '$\\text{rank}(A) = n$',
            whyTrueOrFalse: 'True! The eigenvalues of $A$ are $2$ (once) and $1$ ($n-1$ times), all non-zero, so $A$ has full rank $n$.',
          },
          {
            id: 'B',
            text: '$A$ is invertible',
            whyTrueOrFalse: 'True! $\\det(A) = 2 \\cdot 1^{n-1} = 2 \\neq 0$, so $A^{-1} = I_n - \\frac{1}{2}xx^T$ exists.',
          },
          {
            id: 'C',
            text: '$0$ is an eigenvalue of $A$',
            whyTrueOrFalse: 'False — all eigenvalues are strictly positive ($2$ and $1$).',
          },
          {
            id: 'D',
            text: '$\\det(A) = 1$',
            whyTrueOrFalse: 'False — $\\det(A) = 2 \\cdot 1^{n-1} = 2$.',
          },
        ],
        correctOptions: ['A', 'B'],
        triggerHint: 'Evaluate $Ax$ and $Av$ for $v \\perp x$ directly without expanding a determinant.',
        intuitiveSolution: [
          '**Step 1 — Inspect dimensions, symmetry, and orthogonal decomposition:**\nHere $x \\in \\mathbb{R}^n$ is an $n \\times 1$ unit vector ($x^T x = \\|x\\|_2^2 = 1$), so $xx^T$ is an $n \\times n$ symmetric rank-$1$ matrix and $A = I_n + xx^T$ is $n \\times n$ real symmetric ($A^T = A$). Because $x \\neq \\mathbf{0}$, $\\mathbb{R}^n$ decomposes orthogonally into the $1$-D line $\\text{span}(x)$ and the $(n-1)$-D hyperplane $x^\\perp = \\{v \\in \\mathbb{R}^n : x^T v = 0\\}$.',
          '**Step 2 — Compute the action of $A$ along $x$ directly:**\nMultiply $A$ by $x$ using associativity $(xx^T)x = x(x^T x)$ and $x^T x = 1$:$$\\begin{aligned} Ax &= (I_n + xx^T)x \\\\ &= I_n x + x(x^T x) \\\\ &= x + x(1) = 2x \\end{aligned}$$Since $x \\neq \\mathbf{0}$, $\\lambda_1 = 2$ is an eigenvalue of $A$ with eigenvector $x$.',
          '**Step 3 — Compute the action of $A$ on all $(n-1)$ orthogonal directions $x^\\perp$:**\nLet $\\{v_2, v_3, \\dots, v_n\\}$ be any basis of the $(n-1)$-dimensional subspace $x^\\perp$ (so $x^T v_k = 0$ for $k = 2, \\dots, n$). For each $v_k$:$$\\begin{aligned} Av_k &= (I_n + xx^T)v_k \\\\ &= v_k + x(x^T v_k) \\\\ &= v_k + x(0) = 1 \\cdot v_k \\end{aligned}$$We have explicitly constructed $1 + (n - 1) = n$ linearly independent eigenvectors, giving the COMPLETE spectrum of $A$:$$\\text{eigenvalues of } A = \\{2,\\; \\underbrace{1, 1, \\dots, 1}_{n - 1 \\text{ times}}\\}$$',
          '**Step 4 — Evaluate every option from the complete spectrum:**\nCompute the determinant as the product of all $n$ eigenvalues:$$\\det(A) = 2 \\cdot 1^{n-1} = 2 \\neq 0$$(Also check quadratic form: $v^T A v = \\|v\\|_2^2 + (x^T v)^2 \\ge \\|v\\|_2^2 > 0$ for all $v \\neq \\mathbf{0}$, confirming $A$ is SPD!)\n- **(A) $\\text{rank}(A) = n$:** TRUE (all $n$ eigenvalues are non-zero).\n- **(B) $A$ is invertible:** TRUE ($\\det(A) = 2 \\neq 0$; in fact $A^{-1} = I_n - \\frac{1}{2}xx^T$).\n- **(C) $0$ is an eigenvalue:** FALSE (eigenvalues are strictly $2$ and $1$).\n- **(D) $\\det(A) = 1$:** FALSE ($\\det(A) = 2$). Correct options: **A, B**.',
        ],
        howToThink: [
          '**Visualize the geometry first:** $A = I_n + xx^T$ stretches space by a factor of $2$ along the unit axis $x$ while leaving every direction perpendicular to $x$ completely untouched (factor $1$)—zero collapse anywhere, and volume doubles ($\\det = 2$)!',
          '**Check dimensions & matrix structure:** $I_n + c\\,uv^T$ is a classic **rank-$1$ update of the identity**: never expand an $n \\times n$ determinant—just evaluate $A$ on $u$ and on $v^\\perp$.',
          '**Guard against edge cases:** Check the sign and norm of the rank-$1$ term carefully! $I_n + xx^T$ has $\\lambda_1 = 1 + \\|x\\|_2^2 = 2$ (invertible), whereas $I_n - xx^T$ has $\\lambda_1 = 1 - \\|x\\|_2^2 = 0$ (singular projection!).',
          '**Timed-Exam Shortcut:** Rank-$1$ update $I_n + c\\,uv^T$ has eigenvalues $\\{1 + c(v^T u),\\; 1, \\dots, 1\\}$ and $\\det(I_n + c\\,uv^T) = 1 + c(v^T u)$ (Matrix Determinant Lemma); here $1 + 1 = 2$.',
        ],
        directShortcutUsed: 'Rank-1 update spectrum $\\text{eig}(I_n + xx^T) = \\{2, 1, \\dots, 1\\} \\implies \\det(A) = 2$, rank $n$.',
      },
      {
        id: 'm7-c2-q6',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.46',
        year: 2026,
        marks: 2,
        type: 'MCQ',
        stem: 'Consider the $3\\times 3$ block-rotation matrix $M(t) = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & \\cos t & -\\sin t \\\\ 0 & \\sin t & \\cos t \\end{bmatrix}$ for $t \\in [-\\pi, \\pi]$. What is the set of all values of $t$ for which the sum of the eigenvalues of $M(t)$ equals $1 + \\sqrt{2}$?',
        options: [
          {
            id: 'A',
            text: '$\\{\\pi/4\\}$',
            whyTrueOrFalse: 'Incomplete — misses $-\\pi/4$ since $\\cos(-\\pi/4) = \\cos(\\pi/4)$.',
          },
          {
            id: 'B',
            text: '$\\{\\pi/4,\\; -\\pi/4\\}$',
            whyTrueOrFalse: 'Correct! $\\sum \\lambda_i = \\text{tr}(M(t)) = 1 + 2\\cos t = 1 + \\sqrt{2} \\implies \\cos t = 1/\\sqrt{2} \\implies t = \\pm \\pi/4$.',
          },
          {
            id: 'C',
            text: '$\\{\\pi/3,\\; -\\pi/3\\}$',
            whyTrueOrFalse: 'Gives $1 + 2(1/2) = 2 \\neq 1 + \\sqrt{2}$.',
          },
          {
            id: 'D',
            text: '$\\{3\\pi/4,\\; -3\\pi/4\\}$',
            whyTrueOrFalse: 'Gives $1 - \\sqrt{2} \\neq 1 + \\sqrt{2}$.',
          },
        ],
        correctOptions: ['B'],
        triggerHint: 'Sum of eigenvalues equals the trace $\\text{tr}(M(t))$ — no characteristic polynomial needed!',
        intuitiveSolution: [
          '**Step 1 — Derive the characteristic polynomial $\\det(M(t) - \\lambda I_3) = 0$ explicitly:**\nForm $M(t) - \\lambda I_3$ and expand the $3 \\times 3$ determinant along Row 1 (whose off-diagonal entries are both $0$):$$\\begin{aligned} \\det(M(t) - \\lambda I_3) &= \\det\\begin{bmatrix} 1 - \\lambda & 0 & 0 \\\\ 0 & \\cos t - \\lambda & -\\sin t \\\\ 0 & \\sin t & \\cos t - \\lambda \\end{bmatrix} \\\\ &= (1 - \\lambda)\\Big[(\\cos t - \\lambda)(\\cos t - \\lambda) - (-\\sin t)(\\sin t)\\Big] \\\\ &= (1 - \\lambda)\\big[\\lambda^2 - 2(\\cos t)\\lambda + \\cos^2 t + \\sin^2 t\\big] \\\\ &= (1 - \\lambda)\\big(\\lambda^2 - (2\\cos t)\\lambda + 1\\big) = 0 \\end{aligned}$$',
          '**Step 2 — Extract all three eigenvalues and sum them explicitly:**\n- From $1 - \\lambda = 0$: $\\lambda_1 = 1$.\n- From $\\lambda^2 - (2\\cos t)\\lambda + 1 = 0$: using the quadratic formula and $\\cos^2 t - 1 = -\\sin^2 t$,$$\\lambda_{2, 3} = \\frac{2\\cos t \\pm \\sqrt{4\\cos^2 t - 4}}{2} = \\cos t \\pm i\\sin t$$Summing all three eigenvalues (notice the imaginary parts $\\pm i\\sin t$ cancel cleanly!):$$\\lambda_1 + \\lambda_2 + \\lambda_3 = 1 + (\\cos t + i\\sin t) + (\\cos t - i\\sin t) = 1 + 2\\cos t$$(Notice this matches $\\text{tr}(M(t)) = 1 + \\cos t + \\cos t = 1 + 2\\cos t$ exactly!)',
          '**Step 3 — Solve the trigonometric equation for $\\cos t$:**\nSet the eigenvalue sum equal to $1 + \\sqrt{2}$:$$1 + 2\\cos t = 1 + \\sqrt{2} \\implies 2\\cos t = \\sqrt{2} \\implies \\cos t = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}$$',
          '**Step 4 — Collect ALL solutions inside the full interval $t \\in [-\\pi, \\pi]$:**\nBecause cosine is an even function ($\\cos(-t) = \\cos t$) and positive in Quadrants I and IV:\n- On $[0, \\pi]$: $\\cos t = \\frac{1}{\\sqrt{2}} \\implies t = \\frac{\\pi}{4}$.\n- On $[-\\pi, 0)$: $\\cos t = \\frac{1}{\\sqrt{2}} \\implies t = -\\frac{\\pi}{4}$.\nTherefore the complete solution set is $\\{\\pi/4,\\; -\\pi/4\\}$, which is Option **(B)** (Option A misses $-\\pi/4$).',
        ],
        howToThink: [
          '**Visualize the geometry first:** $M(t)$ is a $3$-D rigid rotation by angle $t$ around the $x$-axis: the $x$-axis is fixed ($\\lambda_1 = 1$) while the $yz$-plane spins by $t$ ($\\lambda_{2,3} = e^{\\pm it}$).',
          '**Check dimensions & matrix structure:** Block-diagonal matrices split their eigenvalues cleanly across blocks ($1 \\times 1$ block gives $1$; $2 \\times 2$ rotation block gives $e^{\\pm it}$), and for EVERY square matrix over $\\mathbb{C}$ the sum of eigenvalues (counting multiplicity, including complex pairs) equals the trace.',
          '**Guard against edge cases:** Always check the EXACT domain given for $t$! Here $t \\in [-\\pi, \\pi]$ includes BOTH $+\\pi/4$ and $-\\pi/4$ since $\\cos(-t) = \\cos(t)$—stopping at the first angle $\\pi/4$ falls straight into Option (A).',
          '**Timed-Exam Shortcut:** Sum of eigenvalues $= \\text{tr}(M(t)) = 1 + 2\\cos t = 1 + \\sqrt{2} \\implies \\cos t = 1/\\sqrt{2} \\implies t = \\pm \\pi/4$ on $[-\\pi, \\pi]$.',
        ],
        directShortcutUsed: 'Sum of eigenvalues $= \\text{tr}(M(t)) = 1 + 2\\cos t = 1 + \\sqrt{2} \\implies t = \\pm \\pi/4$.',
      },
    ],
  },
  {
    id: 'la2-ch3',
    number: 3,
    title: 'Symmetric Positive-Definite Matrices, Quadratic Forms, Rayleigh Quotient & SVD / Pseudoinverse',
    shortTitle: 'SPD, Quadratic Forms & SVD',
    estimatedHours: 4.5,
    dayLabel: 'Week 3 · Day 6',
    tagline:
      'Here is where geometry, optimization, and Data Science come together in one grand finale! Together we will orthogonally diagonalize symmetric matrices ($Q\\Lambda Q^T$), tell upward bowls from saddles using quadratic forms and Sylvester minors, find unit-sphere maxima instantly via the Rayleigh quotient, and decode the Singular Value Decomposition ($U\\Sigma V^T$) and pseudoinverse.',
    syllabusMapping: [
      'Symmetric matrices, Spectral Theorem, quadratic forms & positive/semidefinite tests',
      'Rayleigh quotient & constrained spectral optimization on the unit sphere',
      'Singular Value Decomposition (SVD), rank-1 outer products, norms & Moore-Penrose pseudoinverse',
    ],
    whatIsImportant: [
      'Symmetric Positive-Definite (PD) vs. PSD: $x^T A x > 0$, eigenvalues $\\lambda_i > 0$, Sylvester leading minors $\\Delta_k > 0$, and Gram matrix $X^T X$ invertibility (GATE DA 2025 Q.38)',
      'Rayleigh quotient $\\max_{\\|x\\|_2=1} x^T A x = \\lambda_{\\max}(A)$ for symmetric $A$ — directly powers PCA and centering projection maxima (GATE DA 2025 Q.60, 2026 Q.65)',
      'SVD of rank-1 outer products $M = uv^T$ ($\\sigma_1 = \\|u\\|_2\\|v\\|_2$) and $M = uu^T$ ($\\sigma_1 = \\|u\\|_2^2$) (GATE DA 2024 Q.61)',
      'SVD vs. eigenvalues: $\\sigma_i(A) = \\lambda_i(A)$ for symmetric PSD matrices (such as projections), vs. $\\sigma_i(A) = |\\lambda_i(A)|$ when eigenvalues are negative (GATE DA 2025 Q.50)',
      'Condition number $\\kappa = \\lambda_{\\max}/\\lambda_{\\min}$ and Hessian PD strict convexity in Machine Learning',
    ],
    whatIsNotImportant: [
      'Hand-computing full $3\\times 3$ SVD $U, \\Sigma, V^T$ from scratch on arbitrary dense rectangular matrices',
      'Generalized Jordan/Schur decompositions or numerical SVD Golub-Kahan QR iteration steps',
    ],
    inboundStream:
      'Module 7 Ch.1–2: Orthonormal bases ($Q^T Q = I$), orthogonal projections, and eigenvalues/trace.',
    outboundStream: [
      'Module 14 (ML): Ridge regression Hessian $2(X^T X + \\lambda I) \\succ 0$ convexity & Gradient Descent step-size condition number $\\kappa$',
      'Module 15 (ML): PCA via covariance eigendecomposition / truncated SVD & optimal rank-$k$ approximation',
    ],
    glossary: [
      {
        term: 'Symmetric Matrix',
        symbol: '$A = A^T$',
        category: 'Linear Algebra',
        plainEnglish:
          'A square matrix that matches its own mirror image across the main diagonal ($A_{ij} = A_{ji}$) — real symmetric matrices are the friendliest matrices in math because their eigenvalues are always real and their eigenvectors are perpendicular.',
        whyItExists:
          'Every core matrix in Machine Learning and Statistics—covariance $\\Sigma$, Gram matrix $X^T X$, kernel matrices, and Hessians $\\nabla^2 f$—is symmetric, unlocking clean real geometry everywhere.',
        howItWorks: [
          '**Real Spectrum Guaranteed:** A real symmetric matrix NEVER has complex eigenvalues.',
          '**Orthogonal Eigenvectors:** Eigenvectors corresponding to distinct eigenvalues $\\lambda_1 \\neq \\lambda_2$ are automatically perpendicular ($v_1^T v_2 = 0$), and even repeated eigenvalues have full orthogonal bases.',
        ],
        tinyExample:
          'Every covariance matrix $\\Sigma$, Gram matrix $X^T X$, projection $P = Q Q^T$, and smooth Hessian $\\nabla^2 f$ satisfies $A = A^T$.',
        howItConnects:
          'Prerequisite for the Spectral Theorem, Positive Definiteness, Rayleigh Quotient, and PCA (**GATE DA 2025 Q.60**, **2026 Q.11 & Q.65**).',
        prerequisiteTerms: ['Matrix as a Linear Transformation', 'Eigenvalue & Eigenvector'],
      },
      {
        term: 'Spectral Theorem',
        symbol: '$A = Q \\Lambda Q^T$',
        category: 'Linear Algebra',
        plainEnglish:
          'This cornerstone theorem guarantees that every real symmetric matrix can be rotated by an orthogonal matrix $Q$ into a pure diagonal stretch $\\Lambda$ — erasing all messy cross-terms cleanly.',
        whyItExists:
          'Turns any coupled quadratic form $x^T A x$ into a pure sum of squares $\\sum \\lambda_i y_i^2$ along orthogonal axes—the exact mathematical engine behind PCA and convexity classification.',
        howItWorks: [
          '**Orthogonal Diagonalization:** $A = Q \\Lambda Q^T = \\sum_{i=1}^n \\lambda_i q_i q_i^T$, where $Q^T Q = I_n$ holds orthonormal eigenvectors and $\\Lambda = \\text{diag}(\\lambda_1, \\dots, \\lambda_n)$ holds real eigenvalues.',
          '**No Defective Cases:** Unlike general matrices, a real symmetric matrix is ALWAYS orthogonally diagonalizable—even when eigenvalues repeat!',
        ],
        tinyExample:
          'For $\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, rotating by $45^\\circ$ ($Q = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & -1 \\\\ 1 & 1 \\end{bmatrix}$) diagonalizes it to $\\Lambda = \\text{diag}(3, 1)$.',
        howItConnects:
          'Directly drives PCA principal axes (**GATE DA 2026 Q.11**), Rayleigh Quotient optimization (**2026 Q.65**), and SVD derivation via $A^T A$.',
        prerequisiteTerms: ['Symmetric Matrix', 'Eigenvalue & Eigenvector'],
      },
      {
        term: 'Quadratic Form',
        symbol: '$q(x) = x^T A x = \\sum_{i,j} A_{ij} x_i x_j$',
        category: 'Linear Algebra',
        plainEnglish:
          'Think of a quadratic form as a multi-dimensional parabola shaped by symmetric matrix $A$: it can curve purely upward like a bowl, purely downward like a dome, or twist into a saddle.',
        whyItExists:
          'Near any critical point $\\nabla f(w) = \\mathbf{0}$, Taylor’s expansion approximates a loss surface by $\\frac{1}{2}d^T H d$—so the sign of the quadratic form decides minimum vs. maximum vs. saddle.',
        howItWorks: [
          '**Diagonal vs. Off-Diagonal:** Diagonal entries $A_{ii}$ multiply pure squares $x_i^2$; symmetric off-diagonals $A_{ij} = A_{ji}$ combine into $2A_{ij} x_i x_j$.',
          '**Symmetrize First!** For any non-symmetric $C$, $x^T C x = x^T \\left(\\frac{C + C^T}{2}\\right) x$—always symmetrize before checking definiteness or eigenvalues!',
          '**Principal-Axis View:** Setting $y = Q^T x$ rewrites $x^T A x = \\sum_{i=1}^n \\lambda_i y_i^2$, making its sign transparent from the eigenvalues $\\lambda_i$.',
        ],
        tinyExample:
          'For $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, $x^T A x = 2x_1^2 + 2x_1 x_2 + 2x_2^2 = 3y_1^2 + y_2^2 > 0$ for all $x \\neq 0$.',
        howItConnects:
          'Links Linear Algebra directly to Calculus convexity/Hessians, Rayleigh Quotient (**GATE DA 2026 Q.65**), and Ridge Regression loss bowls.',
        prerequisiteTerms: ['Symmetric Matrix', 'Spectral Theorem', 'Vector, Norm & Dot Product'],
      },
      {
        term: 'Positive Definite (SPD)',
        symbol: '$A \\succ 0 \\iff x^T A x > 0\\;(\\forall x \\neq 0)$',
        category: 'Linear Algebra',
        plainEnglish:
          'A symmetric matrix is positive definite when its bowl $x^T A x$ curves strictly upward in every direction — equivalently, every single eigenvalue $\\lambda_i$ is strictly positive, guaranteeing invertibility and a unique global minimum.',
        whyItExists:
          'When an ML loss Hessian is SPD (like Ridge Regression’s $2(X^T X + \\lambda I)$), gradient descent is guaranteed to converge to the single unique global minimum with zero flat traps or saddles.',
        howItWorks: [
          '**3 Equivalent Tests (for Symmetric $A$):** (1) $x^T A x > 0$ for all $x \\neq \\mathbf{0}$, (2) ALL eigenvalues $\\lambda_i > 0$, (3) ALL leading principal minors $\\Delta_1, \\dots, \\Delta_n > 0$ (Sylvester’s Criterion).',
          '**Automatic Guarantees:** Every SPD matrix is strictly invertible ($\\det(A) = \\prod \\lambda_i > 0$), has positive diagonal entries ($A_{ii} > 0$), and admits Cholesky $A = L L^T$.',
        ],
        tinyExample:
          'When $X$ has linearly independent columns, $X^T X \\succ 0$; for ANY $X$ and $\\lambda > 0$, the Ridge matrix $X^T X + \\lambda I \\succ 0$ is strictly SPD!',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.38** (Gram matrix $X^T X$) and proves strict convexity of OLS and Ridge Regression in Module 14.',
        prerequisiteTerms: ['Quadratic Form', 'Spectral Theorem'],
      },
      {
        term: 'Positive Semidefinite (PSD)',
        symbol: '$A \\succeq 0 \\iff x^T A x \\ge 0\\;(\\forall x)$',
        category: 'Linear Algebra',
        plainEnglish:
          'Like a flat-bottomed trough, a PSD symmetric matrix never dips below zero (all $\\lambda_i \\ge 0$), though it may have flat directions with eigenvalue $0$; every Gram matrix $X^T X$ is automatically PSD.',
        whyItExists:
          'Real-world covariance matrices $\\Sigma$, kernel matrices, projections, and rank-deficient $X^T X$ can have zero-variance directions—so PSD (rather than strict SPD) is their exact universal property.',
        howItWorks: [
          '**Eigenvalue Rule:** Symmetric $A$ is PSD iff ALL eigenvalues satisfy $\\lambda_i \\ge 0$ (zero is allowed, so PSD matrices can be singular!).',
          '**Gram Guarantee:** For ANY rectangular matrix $A$, $x^T (A^T A) x = \\|Ax\\|_2^2 \\ge 0$, proving $A^T A$ and $A A^T$ are ALWAYS PSD.',
          '**Minor Trap:** Leading minors $\\Delta_k \\ge 0$ alone do NOT prove PSD (e.g., $\\text{diag}(0, -1)$ has $\\Delta_1 = \\Delta_2 = 0$ yet is NOT PSD)—you need ALL principal minors $\\ge 0$!',
        ],
        tinyExample:
          'An orthogonal projection $P = Q Q^T$ has eigenvalues $\\{1, 0\\}$, so $x^T P x = \\|Q^T x\\|_2^2 \\ge 0$ makes it symmetric PSD.',
        howItConnects:
          'Characterizes every covariance matrix $\\Sigma$, orthogonal projection (**GATE DA 2025 Q.50**), and convex ML loss Hessian.',
        prerequisiteTerms: ['Quadratic Form', 'Positive Definite (SPD)'],
      },
      {
        term: 'Sylvester’s Criterion',
        symbol: '$\\Delta_1 > 0, \\Delta_2 > 0, \\dots, \\Delta_n > 0$',
        category: 'Linear Algebra',
        plainEnglish:
          'A fast shortcut for checking if a **symmetric** matrix is strictly positive definite without finding eigenvalues: simply check that every top-left $k\\times k$ corner determinant $\\Delta_k$ is strictly positive.',
        whyItExists:
          'Computing eigenvalues of a $3 \\times 3$ matrix means solving a cubic equation; Sylvester’s Criterion checks just three tiny determinants ($1\\times 1$, $2\\times 2$, $3\\times 3$) in 15 seconds.',
        howItWorks: [
          '**Symmetric Input Only:** Confirm $A = A^T$ first (or replace $C$ by $\\frac{1}{2}(C + C^T)$ for quadratic forms).',
          '**Strict SPD Test:** $A \\succ 0 \\iff \\Delta_1 > 0, \\Delta_2 > 0, \\dots, \\Delta_n > 0$.',
          '**Negative Definite Flip:** $A \\prec 0$ (strictly downward dome) iff signs alternate starting negative: $\\Delta_1 < 0, \\Delta_2 > 0, \\Delta_3 < 0, \\dots$ ($(-1)^k \\Delta_k > 0$).',
        ],
        tinyExample:
          'For $\\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}$, $\\Delta_1 = 2 > 0$ and $\\Delta_2 = 4 - 1 = 3 > 0 \\implies$ strictly SPD without solving for eigenvalues.',
        howItConnects:
          'Fastest exam check for SPD Hessians in multivariable Calculus/ML optimization and parameter-range GATE questions ("find $k$ so $A \\succ 0$").',
        prerequisiteTerms: ['Positive Definite (SPD)', 'Symmetric Matrix'],
      },
      {
        term: 'Indefinite Matrix (Saddle)',
        symbol: '$\\lambda_{\\min} < 0 < \\lambda_{\\max}$',
        category: 'Linear Algebra',
        plainEnglish:
          'When a symmetric matrix has at least one positive and one negative eigenvalue, its surface curves upward along one axis and downward along another — forming a Pringles-chip saddle.',
        whyItExists:
          'In non-convex optimization (like deep neural networks), indefinite Hessians identify saddle points where the gradient is zero yet the point is neither a local minimum nor a local maximum.',
        howItWorks: [
          '**Mixed Signs:** There exist vectors with $x^T A x > 0$ AND vectors with $y^T A y < 0$.',
          '**Instant $2 \\times 2$ Detector:** For a $2 \\times 2$ symmetric matrix, $\\det(A) = \\lambda_1 \\lambda_2 < 0$ immediately proves one positive and one negative eigenvalue (indefinite saddle!).',
        ],
        tinyExample:
          '$\\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ has $\\det = 1 - 4 = -3 < 0$ (eigenvalues $3$ and $-1$), so it is indefinite.',
        howItConnects:
          'Directly classifies saddle points via the 2D Hessian test in Calculus and deep-learning optimization landscapes.',
        prerequisiteTerms: ['Quadratic Form', 'Symmetric Matrix', 'Derivative, Gradient & Gradient Descent'],
      },
      {
        term: 'Rayleigh Quotient',
        symbol: '$R_A(x) = \\frac{x^T A x}{x^T x}$',
        category: 'Linear Algebra',
        plainEnglish:
          'Dividing $x^T A x$ by $\\|x\\|_2^2$ gives a weighted average of the eigenvalues of symmetric $A$; therefore its maximum on the unit sphere is ALWAYS $\\lambda_{\\max}(A)$ and its minimum is $\\lambda_{\\min}(A)$.',
        whyItExists:
          'Solves constrained quadratic maximization ($\\max_{\\|x\\|_2 = 1} x^T A x$) in 5 seconds without Lagrange multipliers—which is literally how PCA finds the top variance direction!',
        howItWorks: [
          '**Spectral Sandwich:** Writing $y = Q^T x$ gives $R_A(x) = \\frac{\\sum \\lambda_i y_i^2}{\\sum y_i^2}$, locking $\\lambda_{\\min}(A) \\le R_A(x) \\le \\lambda_{\\max}(A)$ for every $x \\neq \\mathbf{0}$.',
          '**Where Extremes Hit:** Maximum $\\lambda_{\\max}$ is attained along the top unit eigenvector $q_1$; minimum $\\lambda_{\\min}$ along $q_n$.',
          '**Scaled Sphere Shortcut:** If the constraint is $\\|x\\|_2 = r$, multiply by $r^2$: $\\max_{\\|x\\|_2 = r} x^T A x = r^2 \\lambda_{\\max}(A)$.',
        ],
        tinyExample:
          'For centering projection $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ (eigenvalues $1, \\dots, 1, 0$), $\\max_{\\|x\\|_2=1} x^T A x = \\lambda_{\\max}(A) = 1$ immediately.',
        howItConnects:
          'Directly solves **GATE DA 2025 Q.60** (PCA max variance $= \\lambda_{\\max}$) and **GATE DA 2026 Q.65** (centering quadratic form max).',
        prerequisiteTerms: ['Spectral Theorem', 'Quadratic Form', 'Vector, Norm & Dot Product'],
      },
      {
        term: 'Singular Value Decomposition (SVD)',
        symbol: '$A = U \\Sigma V^T = \\sum_{i=1}^r \\sigma_i u_i v_i^T$',
        category: 'Linear Algebra',
        plainEnglish:
          'SVD works for EVERY matrix (even tall, wide, or singular ones!), breaking $A$ into three crystal-clear moves: rotate input space ($V^T$), stretch perpendicular axes by non-negative singular values ($\\Sigma$), and rotate output space ($U$).',
        whyItExists:
          'Eigendecomposition fails on rectangular data matrices ($m \\times n$) and non-symmetric matrices; SVD generalizes orthogonal diagonalization to EVERY real matrix, powering data compression, PCA, and pseudoinverses.',
        howItWorks: [
          '**Shapes & Orthogonal Factors:** For $A \\in \\mathbb{R}^{m\\times n}$, $U \\in \\mathbb{R}^{m\\times m}$ ($U^T U = I_m$, left singular vectors = eigenvectors of $A A^T$), $V \\in \\mathbb{R}^{n\\times n}$ ($V^T V = I_n$, right singular vectors = eigenvectors of $A^T A$), and $\\Sigma \\in \\mathbb{R}^{m\\times n}$ holds $\\sigma_1 \\ge \\dots \\ge \\sigma_r > 0$.',
          '**Four Subspaces Bonus:** First $r$ columns of $U$ give an orthonormal basis of $C(A)$; first $r$ columns of $V$ give $C(A^T)$; remaining columns give $N(A^T)$ and $N(A)$!',
          '**Optimal Low-Rank Approximation:** Keeping the top $k$ terms $\\sum_{i=1}^k \\sigma_i u_i v_i^T$ gives the best rank-$k$ approximation in both spectral and Frobenius norms (Eckart–Young).',
        ],
        tinyExample:
          'Any rank-1 outer product $uv^T$ is already in SVD form: $\\sigma_1 = \\|u\\|_2\\|v\\|_2$ with $\\hat{u} = u/\\|u\\|_2$ and $\\hat{v} = v/\\|v\\|_2$.',
        howItConnects:
          'Directly cracks **GATE DA 2024 Q.61** (rank-1 SVD of $uu^T$), **2025 Q.50**, and powers truncated-SVD PCA in Module 15.',
        prerequisiteTerms: ['Spectral Theorem', 'Positive Semidefinite (PSD)', 'Singular Values'],
      },
      {
        term: 'Singular Values',
        symbol: '$\\sigma_i(A) = \\sqrt{\\lambda_i(A^T A)} \\ge 0$',
        category: 'Linear Algebra',
        plainEnglish:
          'These non-negative stretch factors measure how much $A$ amplifies each principal axis; for symmetric matrices $\\sigma_i = |\\lambda_i|$, and for symmetric PSD matrices $\\sigma_i = \\lambda_i$ exactly.',
        whyItExists:
          'Quantifies the exact energy/importance of each independent mode of any rectangular or non-symmetric matrix, and counts true rank via the number of strictly positive $\\sigma_i > 0$.',
        howItWorks: [
          '**Always Real & Non-Negative:** Because $A^T A$ is always symmetric PSD, its eigenvalues are $\\ge 0$, so $\\sigma_i = \\sqrt{\\lambda_i(A^T A)} \\ge 0$ always exist.',
          '**Symmetric vs. Non-Symmetric Trap:** If $A = A^T$, $\\sigma_i(A) = |\\lambda_i(A)|$ (absolute value!); if $A$ is NOT symmetric, singular values do NOT equal $|\\lambda_i|$!',
          '**Rank-1 Shortcut:** For $M = uv^T$, $\\sigma_1 = \\|u\\|_2\\|v\\|_2$ (and for $uu^T$, $\\sigma_1 = \\|u\\|_2^2$), with all other $\\sigma_i = 0$.',
        ],
        tinyExample:
          'For $M = u u^T$ with $u = [1,2,3,4,5]^T$, $\\sigma_1 = \\|u\\|_2^2 = 1+4+9+16+25 = 55$ and $\\sigma_2 = \\dots = \\sigma_5 = 0$.',
        howItConnects:
          'Directly solves **GATE DA 2024 Q.61** ($uu^T$ largest singular value) and **GATE DA 2025 Q.50** (singular values of symmetric projection matrices).',
        prerequisiteTerms: ['Positive Semidefinite (PSD)', 'Eigenvalue & Eigenvector'],
      },
      {
        term: 'Spectral & Frobenius Norm',
        symbol: '$\\|A\\|_2 = \\sigma_1,\\quad \\|A\\|_F = \\sqrt{\\sum \\sigma_i^2}$',
        category: 'Linear Algebra',
        plainEnglish:
          'The spectral norm $\\sigma_1$ is the biggest stretch $A$ can apply to any unit vector, while the Frobenius norm measures the total energy across all entries ($\\sqrt{\\sum A_{ij}^2} = \\sqrt{\\sum \\sigma_i^2}$).',
        whyItExists:
          'Measures the size of matrix approximation errors (like low-rank SVD compression) and controls Lipschitz stability of neural-network weight layers.',
        howItWorks: [
          '**Spectral Norm ($\\|A\\|_2$):** $\\max_{\\|x\\|_2 = 1} \\|Ax\\|_2 = \\sigma_1$ (the largest singular value, matching $L_\\infty$ of the singular-value vector).',
          '**Frobenius Norm ($\\|A\\|_F$):** $\\sqrt{\\sum_{i,j} A_{ij}^2} = \\sqrt{\\text{tr}(A^T A)} = \\sqrt{\\sum_{i=1}^r \\sigma_i^2}$ (matching $L_2$ of the singular values!).',
          '**Orthogonal Invariance:** Multiplying $A$ by any orthogonal matrix $U$ or $V^T$ leaves both $\\|A\\|_2$ and $\\|A\\|_F$ completely unchanged.',
        ],
        tinyExample:
          'For rank-1 $M = uv^T$ with $\\|u\\|_2=5$ and $\\|v\\|_2=3$, $\\sigma_1 = 15$ is the only non-zero singular value, so both $\\|M\\|_2$ and $\\|M\\|_F$ equal $15$.',
        howItConnects:
          'Used to compute SVD rank-$k$ reconstruction error ($\\sigma_{k+1}$ in spectral norm, $\\sqrt{\\sum_{i>k}\\sigma_i^2}$ in Frobenius norm).',
        prerequisiteTerms: ['Singular Value Decomposition (SVD)', 'Singular Values', 'Vector, Norm & Dot Product'],
      },
      {
        term: 'Moore-Penrose Pseudoinverse & Condition Number',
        symbol: '$A^+ = V \\Sigma^+ U^T,\\quad \\kappa = \\frac{\\sigma_{\\max}}{\\sigma_{\\min}}$',
        category: 'Linear Algebra',
        plainEnglish:
          'The pseudoinverse $A^+$ reverses every non-zero stretch ($1/\\sigma_i$) to find the minimum-norm least-squares fit even when $A$ is non-invertible, while $\\kappa$ measures how stretched (ill-conditioned) the optimization valley is.',
        whyItExists:
          'Real datasets are rectangular or nearly collinear so $A^{-1}$ does not exist or blows up; $A^+$ gives a universal safe inverse, and $\\kappa$ predicts how fast Gradient Descent converges.',
        howItWorks: [
          '**Building $\\Sigma^+$:** Transpose $\\Sigma$’s shape, invert every non-zero $\\sigma_i \\mapsto 1/\\sigma_i$, and leave all zero entries as $0$; then $A^+ = V \\Sigma^+ U^T$ gives $\\hat{x} = A^+ b$.',
          '**Condition Number ($\\kappa \\ge 1$):** $\\kappa(A) = \\sigma_{\\max}/\\sigma_{\\min}$ (for SPD matrices, $\\lambda_{\\max}/\\lambda_{\\min}$); $\\kappa = 1$ is a perfect circle (orthogonal/identity), while huge $\\kappa$ creates a narrow canyon that makes Gradient Descent zig-zag!',
          '**Ridge Cure:** Adding $+\\lambda I$ to $X^T X$ shifts every eigenvalue up by $+\\lambda$, dramatically shrinking $\\kappa$ and stabilizing inversion.',
        ],
        tinyExample:
          'For SPD matrix $B$ with eigenvalues $3$ and $1$, $\\kappa(B) = 3/1 = 3$ (a gently shaped ellipse where Gradient Descent converges rapidly).',
        howItConnects:
          'Connects SVD directly to OLS/Ridge Regression stability and Gradient Descent convergence rates in Module 14 ML.',
        prerequisiteTerms: ['Singular Value Decomposition (SVD)', 'Singular Values', 'Derivative, Gradient & Gradient Descent'],
      },
    ],
    generatorId: 'rank1-svd-gen',
    concepts: [
      {
        id: 'm7-c3-1',
        title: 'Spectral Theorem, Quadratic Forms & Positive-Definite Matrices',
        subtitle: 'Turning cross-product bowls $x^T A x$ into pure sums of squares along orthogonal axes',
        priority: 'core-pillar',
        buildsOn: 'Symmetric matrices $A^T = A$, orthogonal matrices $Q$, and determinants',
        whyStudy:
          'When you train a Machine Learning model by minimizing a loss function $L(w)$ (like OLS, Ridge, or Logistic Regression), how do you know whether a flat spot $\\nabla L(w) = \\mathbf{0}$ is a **unique global bottom of a bowl** (convex!) rather than a treacherous **saddle point**? You inspect the second-derivative **Hessian matrix** $H = \\nabla^2 L(w)$ via its quadratic form $x^T H x$! Similarly, every **covariance matrix** $\\Sigma$ in PCA and every **Gram matrix** $X^T X$ in regression is symmetric and positive (semi)definite. Mastering the **Spectral Theorem** and **Positive Definiteness** reveals the geometry of every ML loss landscape and nails **GATE DA 2025 Q.38**.',
        groundRules: [
          '**The Spectral Theorem Miracle ($A = A^T \\implies A = Q \\Lambda Q^T$):** Every real **symmetric** matrix ($A_{ij} = A_{ji}$) ALWAYS has **100% real eigenvalues** (never complex!) and a full set of **mutually perpendicular unit eigenvectors** $Q$ ($Q^T Q = I_n$). Rotating coordinates by $y = Q^T x$ deletes every cross-term $x_i x_j$ from $x^T A x$, leaving pure squares $\\sum_{i=1}^n \\lambda_i y_i^2$!',
          '**Three Equivalent Tests for Positive Definite ($A \\succ 0$):** For a symmetric matrix $A = A^T$, being an upward soup bowl ($x^T A x > 0$ for every $x \\neq \\mathbf{0}$) is 100% equivalent to: **(a)** every eigenvalue $\\lambda_i > 0$, AND **(b)** every top-left leading principal minor $\\Delta_k = \\det(A_{1:k,1:k}) > 0$ (Sylvester’s criterion). Note: for **PSD ($A \\succeq 0$, $\\lambda_i \\ge 0$)**, leading minors $\\Delta_k \\ge 0$ alone are NOT enough — you need ALL principal minors $\\ge 0$!',
          '**$A^T A$ Is ALWAYS Symmetric PSD (and PD $\\iff$ Independent Columns):** For ANY rectangular matrix $X$, the Gram matrix $X^T X$ satisfies $v^T(X^T X)v = (Xv)^T(Xv) = \\|Xv\\|_2^2 \\ge 0$ automatically! It hits $0$ ONLY when $Xv = \\mathbf{0}$ — so $X^T X$ is strictly PD (hence invertible with $\\det > 0$) $\\iff$ the columns of $X$ are linearly independent!',
          '**Symmetrize Before Judging Any Quadratic Form:** Because $x^T C x$ is a single number, it equals its own transpose $x^T C^T x$, so $x^T C x = x^T \\left(\\frac{C + C^T}{2}\\right) x$. NEVER run Sylvester’s leading-minor test on a non-symmetric matrix $C$ — always symmetrize to $S = \\frac{1}{2}(C + C^T)$ first!',
        ],
        toyExample: {
          title: 'Proving $2x_1^2 + 2x_1 x_2 + 2x_2^2$ Is a Strict Upward Bowl',
          scenario:
            'Consider the quadratic function $q(x) = 2x_1^2 + 2x_1 x_2 + 2x_2^2 = x^T A x$ where $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ (notice the cross-term $2x_1 x_2$ splits evenly as $1$ and $1$ off the diagonal so $A$ is symmetric!). Is $q(x) > 0$ for every non-zero $x \\in \\mathbb{R}^2$?',
          walkthroughSteps: [
            '1. **Complete the Square (Algebraic View):** $2x_1^2 + 2x_1 x_2 + 2x_2^2 = (x_1 + x_2)^2 + x_1^2 + x_2^2$. Since real squares are always $\\ge 0$ and can all vanish only at $x_1 = x_2 = 0$, $q(x) > 0$ for every $x \\neq \\mathbf{0}$!',
            '2. **Check Eigenvalues:** $\\text{tr}(A) = 4$ and $\\det(A) = 4 - 1 = 3 \\implies \\lambda^2 - 4\\lambda + 3 = 0 \\implies \\lambda_1 = 3 > 0,\\; \\lambda_2 = 1 > 0$.',
            '3. **Check Leading Principal Minors (Sylvester’s Criterion):** Top-left $1\\times 1$ minor $\\Delta_1 = 2 > 0$, and full $2\\times 2$ minor $\\Delta_2 = \\det(A) = 3 > 0$.',
            '4. **Orthogonal Diagonalization:** Along orthonormal eigenvectors $q_1 = \\frac{1}{\\sqrt{2}}[1, 1]^T$ and $q_2 = \\frac{1}{\\sqrt{2}}[1, -1]^T$, $q(x) = 3y_1^2 + 1y_2^2$ — a tilted elliptical bowl with zero cross-terms!',
          ],
          ahaMoment:
            'Picture a **Positive Definite (PD, $A \\succ 0$)** symmetric matrix as a clean upward-curving soup bowl $x^T A x$ that rises in every direction — and you can confirm it in 5 seconds by checking that all eigenvalues satisfy $\\lambda_i > 0$ OR all leading principal minors satisfy $\\Delta_k > 0$!',
        },
        theoremAndFormula: {
          statement:
            '**Spectral Theorem:** Every real symmetric matrix $A = A^T \\in \\mathbb{R}^{n\\times n}$ has **all real eigenvalues** and an orthonormal eigenbasis $Q$, factoring as $A = Q \\Lambda Q^T$. A symmetric matrix $A$ is **Positive Definite ($A \\succ 0$)** iff $x^T A x > 0\\;\\forall x \\neq \\mathbf{0} \\iff$ all $\\lambda_i(A) > 0 \\iff$ all leading principal minors $\\Delta_1, \\dots, \\Delta_n > 0$ (Sylvester’s criterion). It is **Positive Semidefinite ($A \\succeq 0$)** iff $x^T A x \\ge 0\\;\\forall x \\iff$ all $\\lambda_i(A) \\ge 0 \\iff$ $A = B^T B$ for some matrix $B$. In particular, any Gram matrix $G = X^T X$ is always PSD, and is PD (hence invertible) iff $X$ has linearly independent columns!',
          formulaLatex:
            'A = A^T = Q \\Lambda Q^T, \\qquad A \\succ 0 \\iff \\lambda_i(A) > 0\\;\\forall i \\iff \\Delta_k > 0\\;\\forall k, \\qquad v^T(X^T X)v = \\|Xv\\|_2^2 \\ge 0',
          plainEnglishDecoding:
            'Whenever an exam hands you a Gram matrix $A_{ij} = x_i^T x_j$ ($A = X^T X$) and asks if it is invertible, leave determinants aside! Simply ask whether the columns of $X$ are linearly independent: because $v^T (X^T X) v = \\|Xv\\|_2^2 = 0 \\iff Xv = \\mathbf{0}$, linearly independent vectors automatically make $X^T X$ strictly positive definite and invertible (**GATE DA 2025 · Q.38**)!',
          workedMiniExamples: [
            {
              prompt: 'Given linearly independent vectors $x_1, \\dots, x_n \\in \\mathbb{R}^n$, prove the Gram matrix $A_{ij} = x_i^T x_j$ is invertible (GATE DA 2025 · Q.38).',
              solution:
                'Notice $A = X^T X$ where $X = [x_1\\;\\cdots\\;x_n]$. For any $v \\neq \\mathbf{0}$, $Xv \\neq \\mathbf{0}$ by linear independence, so $v^T A v = \\|Xv\\|_2^2 > 0$. Thus $A \\succ 0$ (all eigenvalues $> 0$), forcing $\\det(A) > 0$ and making $A$ invertible.',
            },
            {
              prompt: 'Classify the definiteness of $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$.',
              solution:
                'Leading minors: $\\Delta_1 = 1 > 0$, $\\Delta_2 = 1(1) - 2(2) = -3 < 0$. Eigenvalues solve $\\lambda^2 - 2\\lambda - 3 = 0 \\implies \\lambda = 3$ and $-1$ (opposite signs!), so $A$ is **indefinite** (a saddle surface, rising along $[1,1]^T$ and falling along $[1,-1]^T$).',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'If a non-symmetric matrix $C$ has all leading principal minors $\\Delta_k > 0$, then $x^T C x > 0$ for all $x \\neq 0$.',
            reality:
              'False! Sylvester’s criterion applies ONLY to symmetric matrices. The quadratic form $x^T C x$ equals $x^T S x$ for the symmetric part $S = \\frac{1}{2}(C + C^T)$, whose off-diagonal terms can turn $S$ indefinite!',
            counterExample: '$C = \\begin{bmatrix} 1 & 6 \\\\ 0 & 1 \\end{bmatrix}$ has $\\Delta_1 = 1, \\Delta_2 = 1 > 0$, yet $x = [1, -1]^T$ gives $x^T C x = 1 - 6 + 1 = -4 < 0$.',
          },
          {
            myth: 'A symmetric matrix with all leading principal minors $\\Delta_k \\ge 0$ must be Positive Semidefinite (PSD).',
            reality:
              'False! For PSD ($\\succeq 0$), you must check **all** principal minors (every diagonal submatrix), not just the top-left leading ones!',
            counterExample: '$A = \\begin{bmatrix} 0 & 0 \\\\ 0 & -1 \\end{bmatrix}$ has leading minors $\\Delta_1 = 0 \\ge 0$ and $\\Delta_2 = 0 \\ge 0$, yet $A$ is negative semidefinite ($\\lambda_2 = -1 < 0$).',
          },
          {
            myth: 'Every matrix with strictly positive entries and positive diagonal is Positive Definite.',
            reality:
              'False! Large off-diagonal entries pull the smallest eigenvalue negative even when every entry of $A$ is positive.',
            counterExample: '$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ has all positive entries, yet $\\lambda = 3, -1$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 3 & Sec 6: Opt / ML',
            targetWeek: 7,
            topic: 'Hessian PD Convexity & Unique Global Minima in Ridge Regression',
            whyItMatters:
              'A twice-differentiable loss $L(w)$ is strictly convex iff its Hessian $\\nabla^2 L(w) \\succ 0$. Adding $\\lambda\\|w\\|_2^2$ shifts the OLS Hessian from $2X^T X \\succeq 0$ to $2(X^T X + \\lambda I) \\succ 0$, guaranteeing invertibility and a unique global minimum.',
          },
          {
            targetSection: 'Sec 3 & Sec 6: Opt / ML',
            targetWeek: 7,
            topic: 'Gradient Descent Condition Number $\\kappa = \\lambda_{\\max}/\\lambda_{\\min}$',
            whyItMatters:
              'For quadratic loss $\\frac{1}{2}w^T H w$, the level sets are ellipses whose eccentricity is $\\sqrt{\\kappa}$. Large $\\kappa = \\lambda_{\\max}/\\lambda_{\\min}$ forces tiny learning rates $\\eta < 2/\\lambda_{\\max}$ and slow zig-zagging across narrow valleys.',
          },
        ],
      },
      {
        id: 'm7-c3-2',
        title: 'Rayleigh Quotient & Unit-Sphere Optimization',
        subtitle: 'Bounding $x^T A x / x^T x$ cleanly between $\\lambda_{\\min}$ and $\\lambda_{\\max}$ without Lagrange multipliers',
        priority: 'high-yield',
        buildsOn: 'Spectral Theorem $A = Q \\Lambda Q^T$ and orthonormal eigenbases',
        whyStudy:
          'When **Principal Component Analysis (PCA)** looks for the single best direction $u$ (with unit length $\\|u\\|_2 = 1$) that captures the maximum spread (variance) of a $100$-dimensional dataset, it solves the optimization problem $\\max_{\\|u\\|_2 = 1} u^T \\Sigma u$. Setting up $100$-variable Lagrange multipliers by hand would be a nightmare — yet the **Rayleigh Quotient** solves it in **one single step**: for any symmetric matrix $A$, the maximum of $x^T A x$ over the unit sphere is ALWAYS simply its largest eigenvalue $\\lambda_{\\max}(A)$! That single insight unlocks **GATE DA 2025 Q.60** and **GATE DA 2026 Q.65** in 10 seconds flat.',
        groundRules: [
          '**Why $R_A(x) = \\frac{x^T A x}{x^T x}$ Is Scale-Invariant:** Scaling $x$ to $cx$ ($c \\neq 0$) multiplies both numerator and denominator by $c^2$, which cancels cleanly — so optimizing $\\frac{x^T A x}{x^T x}$ over all non-zero $x$ is 100% identical to optimizing $x^T A x$ on the unit sphere $x^T x = \\|x\\|_2^2 = 1$!',
          '**Change of Coordinates Turns $x^T A x$ Into a Weighted Average of Eigenvalues:** Because $A = A^T = Q \\Lambda Q^T$ has an orthogonal $Q$, substituting $y = Q^T x$ preserves length ($\\sum y_i^2 = \\|y\\|_2^2 = \\|x\\|_2^2 = 1$) and rewrites $x^T A x = \\sum_{i=1}^n \\lambda_i y_i^2$. Since the weights $y_i^2 \\ge 0$ sum to $1$, a weighted average of numbers can NEVER beat the largest number $\\lambda_{\\max}$ or drop below the smallest number $\\lambda_{\\min}$!',
          '**Where the Extremes Are Achieved:** Putting $100\\%$ of the weight onto the top eigen-direction ($x = q_1$) achieves exact $\\lambda_{\\max}(A)$, and putting $100\\%$ onto the bottom eigen-direction ($x = q_n$) achieves exact $\\lambda_{\\min}(A)$. (If $\\lambda_{\\max}$ is repeated, EVERY unit vector inside that eigenspace achieves the maximum!)',
          '**Symmetry Gate (Non-Symmetric Trap):** The bound $\\max_{\\|x\\|_2=1} x^T A x = \\lambda_{\\max}(A)$ ONLY works for **symmetric** matrices $A = A^T$! If an exam slips in a non-symmetric matrix $A$, symmetrize it to $S = \\frac{1}{2}(A + A^T)$ first and take $\\lambda_{\\max}(S)$!',
        ],
        toyExample: {
          title: 'A Weighted Average of Eigenvalues on the Unit Circle',
          scenario:
            'Let $A = \\begin{bmatrix} 5 & 0 \\\\ 0 & 2 \\end{bmatrix}$ and restrict $x = [x_1, x_2]^T$ to the unit circle $x^T x = x_1^2 + x_2^2 = 1$. What are the maximum and minimum possible values of $x^T A x$?',
          walkthroughSteps: [
            '1. **Expand $x^T A x$:** $x^T A x = 5x_1^2 + 2x_2^2$.',
            '2. **Recognize the Weighted Average:** Since $x_1^2 \\ge 0$, $x_2^2 \\ge 0$, and $x_1^2 + x_2^2 = 1$, $5x_1^2 + 2x_2^2$ is literally a weighted average of $5$ and $2$!',
            '3. **Pin Down the Bounds:** A weighted average of $5$ and $2$ can never exceed $5(1) + 2(0) = 5$ (attained at $x = [\\pm 1, 0]^T$) and never drop below $5(0) + 2(1) = 2$ (attained at $x = [0, \\pm 1]^T$).',
            '4. **Generalize via $A = Q\\Lambda Q^T$:** For ANY symmetric $A$, changing coordinates $y = Q^T x$ preserves $\\|y\\|_2 = \\|x\\|_2 = 1$ and turns $x^T A x$ into $\\sum \\lambda_i y_i^2$, trapped strictly between $\\lambda_{\\min}$ and $\\lambda_{\\max}$!',
          ],
          ahaMoment:
            'Take a deep breath and appreciate that shortcut: maximizing $x^T A x$ over the unit sphere $\\|x\\|_2 = 1$ requires ZERO calculus or Lagrange multipliers — for symmetric $A$, the answer is ALWAYS simply $\\lambda_{\\max}(A)$!',
        },
        theoremAndFormula: {
          statement:
            'For any real symmetric matrix $A = A^T \\in \\mathbb{R}^{n\\times n}$ with eigenvalues ordered $\\lambda_{\\min} = \\lambda_n \\le \\dots \\le \\lambda_1 = \\lambda_{\\max}$, the **Rayleigh quotient** $R_A(x) = \\frac{x^T A x}{x^T x}$ ($x \\neq \\mathbf{0}$) is tightly bounded by the extreme eigenvalues, attaining its global maximum at any unit top eigenvector $q_1$ and global minimum at any unit bottom eigenvector $q_n$.',
          formulaLatex:
            '\\lambda_{\\min}(A) \\le \\frac{x^T A x}{x^T x} \\le \\lambda_{\\max}(A), \\qquad \\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A)',
          plainEnglishDecoding:
            'Whenever you spot $\\max_{x^T x = 1} x^T A x$ (as in **GATE DA 2026 · Q.65**) or maximum projected variance $\\max_{\\|u\\|_2=1} u^T \\Sigma u$ (as in **GATE DA 2025 · Q.60**), smile and go straight for the single largest eigenvalue of that symmetric matrix!',
          workedMiniExamples: [
            {
              prompt: 'Compute $\\max_{x^T x = 1} x^T A x$ for the centering projection matrix $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($n \\ge 2$) (GATE DA 2026 · Q.65).',
              solution:
                'Since $A$ is symmetric ($A^T = A$) and idempotent ($A^2 = A$) with rank $n - 1 \\ge 1$, its eigenvalues are $1$ (multiplicity $n-1$) and $0$ (multiplicity $1$). By Rayleigh’s theorem, $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A) = 1$.',
            },
            {
              prompt: 'In $\\mathbb{R}^{100}$, centered data has sample covariance eigenvalues $\\lambda_i = 100^{2-i}$ for $i = 1, \\dots, 100$. Find the maximum projected variance along a unit vector $u$ (GATE DA 2025 · Q.60).',
              solution:
                'Projected variance along unit vector $u$ is $u^T \\Sigma u$. Maximized over $\\|u\\|_2 = 1$, Rayleigh’s theorem gives $\\lambda_1 = 100^{2-1} = 100$. (The $100$-dimensionality is pure camouflage!)',
            },
          ],
        },
        msqTraps: [
          {
            myth: '$\\max_{\\|x\\|_2 = 1} x^T A x = \\lambda_{\\max}(A)$ holds even when $A$ is non-symmetric.',
            reality:
              'False! Only the symmetric part $S = \\frac{1}{2}(A + A^T)$ matters because $x^T A x = x^T S x$, so the true maximum is $\\lambda_{\\max}(\\frac{A + A^T}{2})$, which can exceed $\\lambda_{\\max}(A)$.',
            counterExample: '$A = \\begin{bmatrix} 0 & 2 \\\\ 0 & 0 \\end{bmatrix}$ has eigenvalues $0, 0$, yet $x = [\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}]^T$ gives $x^T A x = 1 > 0$.',
          },
          {
            myth: 'The unit vector maximizing $x^T A x$ is always unique up to sign $\\pm q_1$.',
            reality:
              'Only when $\\lambda_{\\max}$ has multiplicity $1$! If $\\lambda_{\\max}$ is repeated (like $1$ in a rank-2 projection), EVERY unit vector in that eigenspace achieves the maximum.',
            counterExample: 'For $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($n \\ge 3$), infinitely many unit vectors $x \\perp \\mathbf{1}$ achieve $x^T A x = 1$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'PCA Variance Maximization & Fisher LDA Generalized Rayleigh Quotient',
            whyItMatters:
              'PCA literally maximizes the Rayleigh quotient $u^T \\Sigma u / (u^T u)$, and Fisher LDA maximizes the ratio of two quadratic forms $J(u) = (u^T S_B u) / (u^T S_W u)$ via $S_W^{-1}S_B u = \\lambda u$.',
            pyqProof: 'GATE DA 2024 · Q.22 & 2025 · Q.60',
          },
        ],
      },
      {
        id: 'm7-c3-3',
        title: 'Singular Value Decomposition ($A = U\\Sigma V^T$) & Pseudoinverse ($A^+$)',
        subtitle: 'Decomposing ANY rectangular or singular matrix into orthogonal rotations and non-negative stretches',
        priority: 'core-pillar',
        buildsOn: 'Orthogonal matrices $U, V$ and Spectral Theorem applied to $A^T A$',
        whyStudy:
          'Eigendecomposition ($A = Q\\Lambda Q^T$) is wonderful, yet it has one huge limitation in real Data Science: it ONLY works on **square** (and for orthogonal $Q$, symmetric!) matrices! Real data tables — $10{,}000$ users by $500$ movies in Netflix recommendations, or $5000$ documents by $20{,}000$ words in NLP — are wildly **rectangular** and often **rank-deficient**! The **Singular Value Decomposition ($A = U\\Sigma V^T$)** is the crown jewel of Linear Algebra because it works on **EVERY single matrix in existence** — giving you optimal image compression, numerically rock-solid PCA, the **Moore-Penrose pseudoinverse** $A^+$ for under/over-determined ML systems, and 5-second solutions to **GATE DA 2024 Q.61** and **GATE DA 2025 Q.50**.',
        groundRules: [
          '**Universal 3-Move Factorization ($A = U \\Sigma V^T$):** EVERY $m \\times n$ real matrix $A$ (tall, wide, or singular!) breaks into three elementary moves: **(1)** $V^T$ ($n\\times n$ orthogonal) rotates input space $\\mathbb{R}^n$, **(2)** $\\Sigma$ ($m\\times n$ diagonal) stretches axes by **non-negative singular values** $\\sigma_1 \\ge \\dots \\ge \\sigma_r > 0$ (and zeroes out the rest), and **(3)** $U$ ($m\\times m$ orthogonal) rotates into output space $\\mathbb{R}^m$. The number of strictly positive $\\sigma_i$ equals $\\text{rank}(A) = r$!',
          '**Built Directly from Symmetric PSD $A^T A$ ($\\sigma_i(A) = \\sqrt{\\lambda_i(A^T A)} \\ge 0$):** Because $A^T A = V(\\Sigma^T \\Sigma)V^T$ is ALWAYS symmetric PSD, its eigenvalues are real and $\\ge 0$: the columns of $V$ are the eigenvectors of $A^T A$, the columns of $U$ are the eigenvectors of $A A^T$, and $\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$ is ALWAYS $\\ge 0$ (NEVER negative!).',
          '**Singular Values vs. Eigenvalues Rule:** For a **symmetric** matrix $A = A^T$, $\\sigma_i(A) = |\\lambda_i(A)|$ (absolute values!). They match identically ($\\sigma_i = \\lambda_i$) if and only if $A$ is **symmetric PSD** (all $\\lambda_i \\ge 0$, like orthogonal projections or $uu^T$). And for ANY rank-1 outer product $uv^T$, normalizing $u$ and $v$ immediately reveals $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$ with all other $\\sigma_{i \\ge 2} = 0$!',
          '**Pseudoinverse $A^+ = V\\Sigma^+ U^T$ Inverts Only Non-Zero Stretches:** To build $\\Sigma^+$ ($n \\times m$), transpose the shape of $\\Sigma$ and replace every non-zero $\\sigma_i$ with $1/\\sigma_i$ (keeping every $0$ as $0$). Then $\\hat{x} = A^+ b$ ALWAYS exists and returns the unique minimum-norm least-squares solution even when $A$ is rectangular or singular!',
        ],
        sandboxId: 'rotation-svd-lab',
        toyExample: {
          title: 'Finding All 5 Singular Values of a $5\\times 5$ Outer Product $M = u u^T$ in 5 Seconds',
          scenario:
            'Let $u = [1, 2, 3, 4, 5]^T \\in \\mathbb{R}^5$ and define the $5\\times 5$ matrix $M = u u^T$. What is the sum of its five singular values $\\sum_{i=1}^5 \\sigma_i$?',
          walkthroughSteps: [
            '1. **Normalize $u$:** Compute Euclidean length $\\|u\\|_2 = \\sqrt{1^2 + 2^2 + 3^2 + 4^2 + 5^2} = \\sqrt{55}$, and define unit vector $\\hat{u} = \\frac{u}{\\sqrt{55}}$ (so $\\|\\hat{u}\\|_2 = 1$).',
            '2. **Spot the Rank-1 SVD Immediately:** Factor out $\\|u\\|_2$ twice: $M = u u^T = (\\|u\\|_2 \\hat{u})(\\|u\\|_2 \\hat{u})^T = 55 \\, \\hat{u} \\hat{u}^T$!',
            '3. **Read Off $\\Sigma$:** Extending $\\hat{u}$ to an orthonormal basis $U = V$ of $\\mathbb{R}^5$ displays the exact SVD: $M = U \\text{diag}(55, 0, 0, 0, 0) V^T$.',
            '4. **Sum the Singular Values:** $\\sigma_1 = 55$ and $\\sigma_2 = \\sigma_3 = \\sigma_4 = \\sigma_5 = 0$, so $\\sum_{i=1}^5 \\sigma_i = 55$!',
          ],
          ahaMoment:
            'Look how effortlessly that 5-second normalization trick solved **GATE DA 2024 · Q.61** (a 2-mark NAT)! Whenever you meet a rank-1 outer product $u v^T$, its one and only non-zero singular value is ALWAYS $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$.',
        },
        theoremAndFormula: {
          statement:
            'Every real matrix $A \\in \\mathbb{R}^{m\\times n}$ of rank $r$ factors as $A = U \\Sigma V^T$, where $U \\in \\mathbb{R}^{m\\times m}$ and $V \\in \\mathbb{R}^{n\\times n}$ are orthogonal, and $\\Sigma \\in \\mathbb{R}^{m\\times n}$ is diagonal with **non-negative singular values** $\\sigma_1 \\ge \\dots \\ge \\sigma_r > 0$ (and $\\sigma_{r+1} = \\dots = 0$). Here $\\sigma_i(A) = \\sqrt{\\lambda_i(A^T A)} = \\sqrt{\\lambda_i(A A^T)}$, spectral norm $\\|A\\|_2 = \\sigma_1$, and Frobenius norm squared $\\|A\\|_F^2 = \\text{tr}(A^T A) = \\sum_{i=1}^r \\sigma_i^2$. For symmetric PSD matrices, $\\sigma_i(A) = \\lambda_i(A)$; for general symmetric matrices, $\\sigma_i(A) = |\\lambda_i(A)|$. The **Moore-Penrose pseudoinverse** $A^+ = V \\Sigma^+ U^T$ (inverting only the non-zero $\\sigma_i \\mapsto 1/\\sigma_i$) gives the unique minimum-norm least-squares solution $\\hat{x} = A^+ b$.',
          formulaLatex:
            'A = U \\Sigma V^T = \\sum_{i=1}^r \\sigma_i u_i v_i^T, \\qquad \\sigma_i(u v^T) = \\begin{cases} \\|u\\|_2 \\|v\\|_2 & i = 1 \\\\ 0 & i \\ge 2 \\end{cases}, \\qquad A^+ = V \\Sigma^+ U^T',
          plainEnglishDecoding:
            'Picture SVD as a three-step geometric dance that works for EVERY matrix $A$: first rotate the input space by $V^T$, then stretch (or zero out) along perpendicular axes by $\\sigma_i \\ge 0$, and finally rotate into the output space by $U$. Want to undo $A$ as best as possible even when $A$ is rectangular or singular? Simply run those three steps in reverse and flip each non-zero stretch to $1/\\sigma_i$ ($A^+ = V \\Sigma^+ U^T$)!',
          workedMiniExamples: [
            {
              prompt: 'Find the singular values of $A = u v^T$ where $u = [3, 4]^T$ and $v = [1, 2, 2]^T$.',
              solution:
                'Compute lengths: $\\|u\\|_2 = \\sqrt{3^2 + 4^2} = 5$ and $\\|v\\|_2 = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3$. Since $A \\in \\mathbb{R}^{2\\times 3}$ has rank $1$ (at most $\\min(2,3) = 2$ singular values), its singular values are $\\sigma_1 = 5 \\times 3 = 15$ and $\\sigma_2 = 0$.',
            },
            {
              prompt: 'Compare eigenvalues and singular values of the rank-5 orthogonal projection $P = \\sum_{i=1}^5 x_i x_i^T \\in \\mathbb{R}^{10\\times 10}$ (GATE DA 2025 · Q.50).',
              solution:
                '$P$ is symmetric PSD ($\\lambda_i \\ge 0$) with eigenvalues $1$ ($\\times 5$) and $0$ ($\\times 5$). Because every $\\lambda_i \\ge 0$, $\\sigma_i(P) = |\\lambda_i(P)| = \\lambda_i(P)$ — eigenvalues and singular values are identical!',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'For every real symmetric matrix $A$, its singular values equal its eigenvalues.',
            reality:
              'False when $A$ has negative eigenvalues! Singular values are ALWAYS $\\ge 0$: for symmetric $A$, $\\sigma_i(A) = |\\lambda_i(A)|$. Equality $\\sigma_i = \\lambda_i$ holds iff $A$ is symmetric PSD.',
            counterExample: '$A = \\begin{bmatrix} 2 & 0 \\\\ 0 & -5 \\end{bmatrix}$ has eigenvalues $2, -5$, but singular values $5, 2$.',
          },
          {
            myth: 'An orthogonal matrix $Q$ has singular values equal to $\\pm 1$.',
            reality:
              'False! $Q^T Q = I_n$, so every $\\sigma_i(Q) = \\sqrt{\\lambda_i(I_n)} = +1$ (never negative!).',
            counterExample: '$Q = -I_2$ has eigenvalues $-1, -1$, yet singular values $+1, +1$.',
          },
          {
            myth: 'The Moore-Penrose pseudoinverse always satisfies $A^+ A = I_n$.',
            reality:
              'Only when $A$ has full column rank $n$ (in which case $A^+ = (A^T A)^{-1} A^T$). In general, $A^+ A = V_r V_r^T$ is the orthogonal projection onto $\\text{Row}(A)$.',
            counterExample: 'For $A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$, $A^+ = A$ and $A^+ A = A \\neq I_2$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'Low-Rank Approximation (Eckart-Young) & SVD-Based PCA',
            whyItMatters:
              'Keeping only the top $k$ singular triplets $\\sum_{i=1}^k \\sigma_i u_i v_i^T$ yields the optimal rank-$k$ compression of a matrix and computes PCA directly on centered data $X_c$ without squaring condition numbers in $X_c^T X_c$.',
          },
          {
            targetSection: 'Sec 6: ML',
            targetWeek: 7,
            topic: 'Minimum-Norm Least Squares ($\\hat{w} = X^+ y$) when $p > n$',
            whyItMatters:
              'When features outnumber samples ($X^T X$ is singular), infinitely many interpolators achieve zero training loss; $\\hat{w} = X^+ y$ uniquely picks the minimum-L2-norm solution.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm7-c3-ht1',
        title: 'Instant Singular Values of Rank-1 Matrices ($u v^T$) & Symmetric Projections',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2024 · Q.61', 'GATE DA 2025 · Q.50'],
        problemStatement:
          'You are given a $5\\times 5$ rank-1 matrix $M = u u^T$ (or $u v^T$), OR a $10\\times 10$ rank-5 projection $A = \\sum_{i=1}^5 x_i x_i^T$, and asked for its singular values or $\\sum \\sigma_i$.',
        triggerCue:
          'Outer product $u v^T$ / $u u^T$, OR symmetric PSD / projection sum $\\sum_{i=1}^r x_i x_i^T$ asking for singular values.',
        bruteForceTrap:
          'Writing out the $5\\times 5$ matrix entries of $uu^T$, forming $M^T M$, and trying to solve a degree-$5$ characteristic polynomial.',
        mentalShift:
          'Write $u v^T = (\\|u\\|_2 \\|v\\|_2) \\hat{u} \\hat{v}^T$: that single term IS already the rank-1 SVD! So $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$ (reducing to $\\|u\\|_2^2$ when $v=u$) and all other $\\sigma_{i \\ge 2} = 0$. For any symmetric PSD matrix, $\\sigma_i = \\lambda_i$ directly!',
        steps: [
          {
            label: 'Step 1 — Check for Rank-1 Outer Product $u v^T$',
            detail: 'Compute the two vector lengths $\\|u\\|_2$ and $\\|v\\|_2$. Immediately set $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$ and $\\sigma_2 = \\dots = 0$.',
          },
          {
            label: 'Step 2 — Check for Symmetric PSD ($A = A^T$ with $\\lambda_i \\ge 0$)',
            detail: 'When $A = \\sum_{i=1}^r x_i x_i^T$ (orthonormal $x_i$), eigenvalues are $1$ ($r$ times) and $0$ ($n-r$ times). Because all $\\lambda_i \\ge 0$, singular values equal eigenvalues exactly.',
          },
          {
            label: 'Step 3 — Watch the negative-eigenvalue trap on general symmetric $A$',
            detail: 'If $A = A^T$ has negative eigenvalues (e.g. reflection), take absolute values: $\\sigma_i(A) = |\\lambda_i(A)|$.',
          },
        ],
        lockInTakeaway:
          'Rank-1 $uv^T$ has $\\sigma_1 = \\|u\\|_2\\|v\\|_2$; symmetric PSD has $\\sigma_i = \\lambda_i$; general symmetric has $\\sigma_i = |\\lambda_i|$.',
      },
      {
        id: 'm7-c3-ht2',
        title: 'Rayleigh Quotient Constrained Optimization Without Calculus',
        difficulty: 'Moderate',
        relatedPyqs: ['GATE DA 2025 · Q.60', 'GATE DA 2026 · Q.65'],
        problemStatement:
          'Find $\\max_{x^T x = 1} x^T A x$ (for an $n\\times n$ symmetric matrix like $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$) or maximum projected variance $\\max_{\\|u\\|_2=1} u^T \\Sigma u$ in $\\mathbb{R}^{100}$.',
        triggerCue:
          'Optimization of a quadratic form $x^T A x$ subject to unit-norm constraint $x^T x = 1$ (or $\\|u\\|_2 = 1$).',
        bruteForceTrap:
          'Setting up a $100$-variable Lagrangian $\\mathcal{L}(x, \\lambda) = x^T A x - \\lambda(x^T x - 1)$ and expanding coordinates.',
        mentalShift:
          'Whenever $A$ is symmetric, the Rayleigh quotient $\\frac{x^T A x}{x^T x}$ is ALWAYS bounded by $[\\lambda_{\\min}(A),\\; \\lambda_{\\max}(A)]$. Skip the calculus and just identify the largest eigenvalue of $A$!',
        steps: [
          {
            label: 'Step 1 — Verify symmetry of $A$',
            detail: 'Confirm $A = A^T$ (if not symmetric, replace $A$ by $\\frac{1}{2}(A + A^T)$ first!).',
          },
          {
            label: 'Step 2 — Read off $\\lambda_{\\max}(A)$ structurally',
            detail: 'For projection $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, eigenvalues are $1$ and $0 \\implies \\lambda_{\\max} = 1$. For covariance with $\\lambda_i = 100^{2-i}$, $\\lambda_{\\max} = \\lambda_1 = 100$.',
          },
          {
            label: 'Step 3 — Return $\\lambda_{\\max}$ directly',
            detail: 'Attained at any unit eigenvector corresponding to $\\lambda_{\\max}(A)$.',
          },
        ],
        lockInTakeaway:
          'Constrained quadratic max/min on $\\|x\\|_2 = 1$ for symmetric $A$ = simply $\\lambda_{\\max}(A)$ and $\\lambda_{\\min}(A)$.',
      },
    ],
    arsenalCards: [
      {
        id: 'm7-c3-ar1',
        badge: 'Rank-1 & PSD SVD',
        whenYouSpot: 'Singular values of $u v^T$, $u u^T$, or symmetric PSD matrices',
        directWeaponLatex: '\\sigma_1(uv^T) = \\|u\\|_2\\|v\\|_2, \\qquad A \\succeq 0 \\implies \\sigma_i(A) = \\lambda_i(A)',
        instantRule:
          'Rank-1 outer products have exactly one non-zero singular value; symmetric matrices have $\\sigma_i = |\\lambda_i|$.',
        tenSecondExample: 'For $u = [1,2,3,4,5]^T$, $\\sum \\sigma_i(uu^T) = \\|u\\|_2^2 = 55$.',
        oneFatalTrap:
          'Forgetting the absolute value on negative eigenvalues of a symmetric indefinite matrix ($\\sigma_i = |\\lambda_i|$, never negative!).',
      },
      {
        id: 'm7-c3-ar2',
        badge: 'Rayleigh Quotient',
        whenYouSpot: '$\\max_{\\|x\\|=1} x^T A x$, $\\min_{\\|x\\|=1} x^T A x$, or PCA maximum projected variance',
        directWeaponLatex: '\\lambda_{\\min}(A) \\le \\frac{x^T A x}{x^T x} \\le \\lambda_{\\max}(A) \\quad (A = A^T)',
        instantRule:
          'Unit-sphere quadratic extrema equal the largest and smallest eigenvalues of the symmetric matrix $A$.',
        tenSecondExample: 'For centering projection $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, $\\max_{\\|x\\|=1} x^T A x = \\lambda_{\\max}(A) = 1$.',
        oneFatalTrap:
          'Applying $\\lambda_{\\max}(A)$ directly when $A$ is non-symmetric — you must symmetrize to $\\frac{1}{2}(A + A^T)$ first!',
      },
      {
        id: 'm7-c3-ar3',
        badge: 'Sylvester & Gram PD',
        whenYouSpot: 'Checking if $x^T A x > 0$, condition number $\\kappa$, or Gram matrix $X^T X$ invertibility',
        directWeaponLatex: 'A = A^T \\succ 0 \\iff \\Delta_1, \\dots, \\Delta_n > 0 \\iff \\lambda_i > 0, \\quad \\kappa = \\frac{\\lambda_{\\max}}{\\lambda_{\\min}}',
        instantRule:
          '$X^T X$ is always PSD, and is PD (invertible) iff columns of $X$ are linearly independent.',
        tenSecondExample: '$\\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}$ has $\\Delta_1=2>0, \\Delta_2=3>0$, $\\lambda=3,1 \\implies$ PD with $\\kappa = 3$.',
        oneFatalTrap:
          'Using leading minors $\\Delta_k > 0$ on a non-symmetric matrix or $\\Delta_k \\ge 0$ alone to claim PSD.',
      },
    ],
    questions: [
      {
        id: 'm7-c3-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1',
        marks: 1,
        type: 'NAT',
        stem: 'Let $u = [3, 4]^T \\in \\mathbb{R}^2$ and $v = [2, -1, 2]^T \\in \\mathbb{R}^3$, and define $M = u v^T \\in \\mathbb{R}^{2\\times 3}$. Find the largest singular value $\\sigma_1(M)$.',
        natAnswer: { min: 14.99, max: 15.01, exactDisplay: '15' },
        triggerHint: 'Rank-1 outer product $u v^T$ has single non-zero singular value $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$.',
        intuitiveSolution: [
          'Compute $\\|u\\|_2 = \\sqrt{3^2 + 4^2} = 5$ and $\\|v\\|_2 = \\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9} = 3$.',
          'Writing $M = (5 \\cdot 3)\\left(\\frac{u}{5}\\right)\\left(\\frac{v}{3}\\right)^T$ displays the SVD directly.',
          'Thus $\\sigma_1(M) = 5 \\times 3 = 15$ (and $\\sigma_2 = 0$).',
        ],
        directShortcutUsed: 'Rank-1 outer-product singular value $\\sigma_1(u v^T) = \\|u\\|_2 \\|v\\|_2$.',
      },
      {
        id: 'm7-c3-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.61',
        year: 2024,
        marks: 2,
        type: 'NAT',
        stem: 'Let $u = [1, 2, 3, 4, 5]^T \\in \\mathbb{R}^5$, and define the $5\\times 5$ matrix $M = u u^T$. What is the sum of all five singular values $\\sum_{i=1}^5 \\sigma_i$ of $M$?',
        natAnswer: { min: 54.99, max: 55.01, exactDisplay: '55' },
        triggerHint: '$M = u u^T$ is rank-$1$ symmetric PSD with $\\sigma_1 = \\|u\\|_2^2$ and $\\sigma_2 = \\dots = \\sigma_5 = 0$.',
        intuitiveSolution: [
          '**Step 1 — Set up singular values from first principles via $M^T M$:**\nBy definition, the five singular values $\\sigma_1 \\ge \\sigma_2 \\ge \\cdots \\ge \\sigma_5 \\ge 0$ of $M \\in \\mathbb{R}^{5 \\times 5}$ are the square roots of the eigenvalues of $M^T M$. Since $M = uu^T$ is symmetric ($M^T = (uu^T)^T = uu^T = M$), compute $M^T M$ explicitly:$$M^T M = (uu^T)(uu^T) = u(u^T u)u^T = \\|u\\|_2^2 \\, (uu^T)$$',
          '**Step 2 — Evaluate the squared Euclidean norm $\\|u\\|_2^2 = u^T u$ term-by-term:**\nFor $u = [1, 2, 3, 4, 5]^T$:$$\\begin{aligned} \\|u\\|_2^2 = u^T u &= 1^2 + 2^2 + 3^2 + 4^2 + 5^2 \\\\ &= 1 + 4 + 9 + 16 + 25 = 55 \\end{aligned}$$Hence $M^T M = 55\\, uu^T$.',
          '**Step 3 — Find ALL five eigenvalues of $M^T M$ directly:**\nSplit $\\mathbb{R}^5 = \\text{span}(u) \\oplus u^\\perp$ (dimensions $1$ and $5 - 1 = 4$):\n- **Along $u$ ($1$-D):**$$(M^T M)u = 55\\, u(u^T u) = 55 \\cdot 55\\, u = 55^2 u \\implies \\lambda_1(M^T M) = 55^2$$\n- **On $u^\\perp$ ($4$-D, where $u^T v = 0$):**$$(M^T M)v = 55\\, u(u^T v) = 55\\, u(0) = \\mathbf{0} \\implies \\lambda_2 = \\lambda_3 = \\lambda_4 = \\lambda_5 = 0$$',
          '**Step 4 — Take square roots and sum all five singular values:**$$\\sigma_1 = \\sqrt{55^2} = 55, \\qquad \\sigma_2 = \\sigma_3 = \\sigma_4 = \\sigma_5 = \\sqrt{0} = 0$$$$\\sum_{i=1}^5 \\sigma_i = 55 + 0 + 0 + 0 + 0 = 55$$(Explicit SVD cross-check: normalizing $\\hat{u} = \\frac{u}{\\|u\\|_2} = \\frac{u}{\\sqrt{55}}$ writes $M = 55\\,\\hat{u}\\hat{u}^T$, displaying $\\sigma_1 = 55$ directly!)',
        ],
        howToThink: [
          '**Visualize the geometry first:** Every column of $M = uu^T$ is a scalar multiple of the single vector $u$, so $M$ squashes all of $\\mathbb{R}^5$ onto the 1D line $\\text{span}(u)$—meaning $4$ of the $5$ singular values MUST be $0$!',
          '**Check dimensions & matrix structure:** $M = uu^T$ is $5 \\times 5$, rank-$1$, symmetric, and positive semidefinite ($x^T M x = (u^T x)^2 \\ge 0$). Never expand a $5 \\times 5$ matrix or determinant—keep it factored as $uu^T$.',
          '**Guard against edge cases:** Don’t forget to square the entries of $u$! For $M = uu^T$, $\\sigma_1 = \\|u\\|_2^2 = 55$ (NOT $\\|u\\|_2 = \\sqrt{55}$!). More generally, for $M = uv^T$, $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$.',
          '**Timed-Exam Shortcut:** Rank-$1$ outer product $M = uv^T$ has sole non-zero singular value $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$; for $M = uu^T$, $\\sum \\sigma_i = \\sigma_1 = \\|u\\|_2^2 = \\text{tr}(uu^T) = 55$.',
        ],
        directShortcutUsed: 'Rank-1 PSD outer-product sum of singular values $= \\sigma_1 = \\|u\\|_2^2 = 55$.',
      },
      {
        id: 'm7-c3-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.38',
        year: 2025,
        marks: 2,
        type: 'MCQ',
        stem: 'Let $\\{x_1, x_2, \\dots, x_n\\}$ be a set of $n$ linearly independent column vectors in $\\mathbb{R}^n$, and define the $n\\times n$ matrix $A$ with entries $A_{ij} = x_i^T x_j$. Which of the following statements is ALWAYS TRUE?',
        options: [
          {
            id: 'A',
            text: '$A$ is invertible',
            whyTrueOrFalse: 'Correct! $A = X^T X$ where $X = [x_1\\;\\cdots\\;x_n]$ is invertible, so $A$ is symmetric positive definite and invertible.',
          },
          {
            id: 'B',
            text: '$0$ is an eigenvalue of $A$',
            whyTrueOrFalse: 'False — $v^T A v = \\|Xv\\|_2^2 > 0$ for all $v \\neq 0$, so all eigenvalues are strictly positive.',
          },
          {
            id: 'C',
            text: '$A$ is an orthogonal matrix',
            whyTrueOrFalse: 'False — $A$ is orthogonal only if $\\{x_i\\}$ are orthonormal (making $A = I_n$); linearly independent vectors need not have unit length or zero dot products.',
          },
          {
            id: 'D',
            text: '$\\det(A) < 0$',
            whyTrueOrFalse: 'False — since all eigenvalues of $X^T X$ are $> 0$, $\\det(A) = \\det(X)^2 > 0$.',
          },
        ],
        correctOptions: ['A'],
        triggerHint: 'Write $A = X^T X$ and check $v^T A v = \\|Xv\\|_2^2$.',
        intuitiveSolution: [
          '**Step 1 — Recognize $A$ explicitly as the Gram matrix $X^T X$:**\nStack the $n$ column vectors $x_1, x_2, \\dots, x_n \\in \\mathbb{R}^n$ into the square $n \\times n$ matrix $X = [x_1 \\; x_2 \\; \\cdots \\; x_n]$. The rows of $X^T$ are $x_1^T, \\dots, x_n^T$, so by matrix multiplication:$$(X^T X)_{ij} = x_i^T x_j = A_{ij} \\implies A = X^T X$$Also note $A^T = (X^T X)^T = X^T X = A$, so $A$ is real symmetric.',
          '**Step 2 — Evaluate the quadratic form $v^T A v$ for any non-zero $v \\in \\mathbb{R}^n$:**\nWrite $v = [v_1, v_2, \\dots, v_n]^T \\neq \\mathbf{0}$ and expand $v^T A v$ explicitly:$$\\begin{aligned} v^T A v &= v^T (X^T X) v \\\\ &= (Xv)^T (Xv) \\\\ &= \\|Xv\\|_2^2 = \\left\\|v_1 x_1 + v_2 x_2 + \\cdots + v_n x_n\\right\\|_2^2 \\end{aligned}$$Because $\\{x_1, \\dots, x_n\\}$ are **linearly independent** and $v \\neq \\mathbf{0}$, the combination $Xv = \\sum_{i=1}^n v_i x_i$ CANNOT equal $\\mathbf{0}$. Therefore:$$v^T A v = \\|Xv\\|_2^2 > 0 \\qquad \\forall\\, v \\neq \\mathbf{0}$$This proves from first principles that $A$ is **symmetric positive definite (SPD)**!',
          '**Step 3 — Deduce invertibility, positive eigenvalues, and positive determinant:**\n- If $\\lambda$ is any eigenvalue of $A$ with unit eigenvector $v$ ($\\|v\\|_2 = 1$), then $\\lambda = v^T A v = \\|Xv\\|_2^2 > 0$. Hence ALL eigenvalues of $A$ are strictly positive—$0$ is NEVER an eigenvalue (**B is FALSE**).\n- Because $X$ is square $n \\times n$ with independent columns, $\\det(X) \\neq 0$, so:$$\\det(A) = \\det(X^T X) = \\det(X^T)\\det(X) = (\\det X)^2 > 0$$Hence **D is FALSE** and **$A$ is ALWAYS invertible (A is TRUE)**.',
          '**Step 4 — Disprove Option (C) with an explicit $2 \\times 2$ counterexample:**\nPick linearly independent $x_1 = [2, 0]^T$ and $x_2 = [0, 1]^T$. Then:$$A = \\begin{bmatrix} 4 & 0 \\\\ 0 & 1 \\end{bmatrix} \\implies A^T A = \\begin{bmatrix} 16 & 0 \\\\ 0 & 1 \\end{bmatrix} \\neq I_2$$So $A$ is NOT orthogonal (orthogonality requires $\\{x_i\\}$ to be orthonormal, making $A = I_n$). Answer: **(A)**.',
        ],
        howToThink: [
          '**Visualize the geometry first:** The quadratic form $v^T A v = \\|Xv\\|_2^2$ is the squared length of a non-zero combination of basis vectors—for independent vectors, that length can NEVER collapse to $0$, forming a strict upward bowl (SPD).',
          '**Check dimensions & matrix structure:** Whenever entries are pairwise inner products $A_{ij} = x_i^T x_j$, immediately factor $A = X^T X$ (symmetric, always PSD, and strictly PD $\\iff$ columns of $X$ are linearly independent).',
          '**Guard against edge cases:** Note the difference between $X^T X$ ($k \\times k$, invertible iff $k$ columns are independent) and $X X^T$ ($n \\times n$, singular whenever $k < n$)! Also never confuse *linearly independent* with *orthonormal* ($A = I_n$).',
          '**Timed-Exam Shortcut:** Independent columns in $X \\in \\mathbb{R}^{n \\times n} \\implies A = X^T X$ is SPD ($\\lambda_i > 0$, $\\det A = (\\det X)^2 > 0$, always invertible).',
        ],
        directShortcutUsed: 'Gram matrix $A = X^T X \\succ 0$ ($\\lambda_i > 0, \\det A > 0$) whenever columns of $X$ are independent.',
      },
      {
        id: 'm7-c3-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.50',
        year: 2025,
        marks: 2,
        type: 'MSQ',
        stem: 'Let $\\{x_1, x_2, x_3, x_4, x_5\\}$ be an orthonormal set of vectors in $\\mathbb{R}^{10}$, and define $A = \\sum_{i=1}^5 x_i x_i^T \\in \\mathbb{R}^{10\\times 10}$. Which of the following statements is/are TRUE?',
        options: [
          {
            id: 'A',
            text: 'The eigenvalues of $A$ are $1$ (with multiplicity $5$) and $0$ (with multiplicity $5$)',
            whyTrueOrFalse: 'True! $A x_i = x_i$ for $i=1,\\dots,5$ and $A v = 0$ for any $v \\perp \\text{span}(x_1,\\dots,x_5)$ (dimension $5$).',
          },
          {
            id: 'B',
            text: 'The singular values of $A$ are identical to the eigenvalues of $A$',
            whyTrueOrFalse: 'True! Since $A$ is symmetric and PSD (all $\\lambda_i \\ge 0$), $\\sigma_i(A) = |\\lambda_i(A)| = \\lambda_i(A)$.',
          },
          {
            id: 'C',
            text: '$\\text{rank}(A) = 10$',
            whyTrueOrFalse: 'False — $A$ is a sum of $5$ rank-1 matrices, so $\\text{rank}(A) = 5$.',
          },
          {
            id: 'D',
            text: '$A$ has at least one negative eigenvalue',
            whyTrueOrFalse: 'False — $A$ is an orthogonal projection matrix ($A^2 = A = A^T$), so all eigenvalues are $0$ or $1$.',
          },
        ],
        correctOptions: ['A', 'B'],
        triggerHint: 'Recognize $A = Q Q^T$ as the rank-$5$ orthogonal projection in $\\mathbb{R}^{10}$.',
        intuitiveSolution: [
          '**Step 1 — Check dimensions, symmetry, and block structure of $A$:**\nEach outer product $x_i x_i^T$ is $10 \\times 10$ and symmetric ($(x_i x_i^T)^T = x_i x_i^T$), so $A = \\sum_{i=1}^5 x_i x_i^T \\in \\mathbb{R}^{10 \\times 10}$ is real symmetric ($A^T = A$). Stack $Q = [x_1 \\; x_2 \\; x_3 \\; x_4 \\; x_5] \\in \\mathbb{R}^{10 \\times 5}$. By orthonormality ($x_i^T x_j = \\delta_{ij}$), $Q^T Q = I_5$ and block multiplication gives:$$A = \\sum_{i=1}^5 x_i x_i^T = Q Q^T$$',
          '**Step 2 — Find ALL $10$ eigenvalues directly from $Av = \\lambda v$:**\nLet $U = \\text{span}(x_1, \\dots, x_5)$ ($\\dim U = 5$) and let $U^\\perp$ be its orthogonal complement ($\\dim U^\\perp = 10 - 5 = 5$).\n- **On $U$ (test each $x_k$, $k = 1, \\dots, 5$):**$$A x_k = \\sum_{i=1}^5 x_i (x_i^T x_k) = x_k(1) + \\sum_{i \\neq k} x_i(0) = 1 \\cdot x_k$$This yields $5$ orthonormal eigenvectors with eigenvalue $\\lambda = 1$.\n- **On $U^\\perp$ (any $v$ with $x_i^T v = 0$ for all $i = 1, \\dots, 5$):**$$A v = \\sum_{i=1}^5 x_i (x_i^T v) = \\sum_{i=1}^5 x_i(0) = \\mathbf{0} = 0 \\cdot v$$This yields $5$ linearly independent eigenvectors with eigenvalue $\\lambda = 0$.\nTherefore the complete eigenvalue multiset is $\\{1, 1, 1, 1, 1, 0, 0, 0, 0, 0\\}$: **(A) is TRUE**, **(D) is FALSE** (no negative eigenvalues), and $\\text{rank}(A) = 5 \\neq 10$ (**C is FALSE**).',
          '**Step 3 — Compute $A^T A$ to derive the singular values from first principles:**\nBecause $A^T = A$ and $Q^T Q = I_5$:$$A^T A = A^2 = (Q Q^T)(Q Q^T) = Q(Q^T Q)Q^T = Q I_5 Q^T = Q Q^T = A$$Thus $A^T A$ is literally equal to $A$, so $A^T A$ has the exact same $10$ eigenvalues: five $1$s and five $0$s.',
          '**Step 4 — Take square roots to get the singular values (Option B):**$$\\sigma_1 = \\cdots = \\sigma_5 = \\sqrt{1} = 1, \\qquad \\sigma_6 = \\cdots = \\sigma_{10} = \\sqrt{0} = 0$$Hence the singular values $\\{1^5, 0^5\\}$ are identical to the eigenvalues $\\{1^5, 0^5\\}$! **(B) is TRUE.** Correct options: **A, B**.',
        ],
        howToThink: [
          '**Visualize the geometry first:** $A = \\sum_{i=1}^5 x_i x_i^T = Q Q^T$ is the orthogonal projection in $\\mathbb{R}^{10}$ onto the $5$-D subspace $\\text{span}(x_1, \\dots, x_5)$—keeping $5$ perpendicular axes intact ($\\lambda = 1$) and crushing the other $5$ to zero ($\\lambda = 0$).',
          '**Check dimensions & matrix structure:** $Q$ is tall ($10 \\times 5$) with orthonormal columns: $Q^T Q = I_5$ (small identity), whereas $Q Q^T = A$ is $10 \\times 10$ of rank $5$ (NEVER $I_{10}$!).',
          '**Guard against edge cases:** Singular values equal eigenvalues ($\\sigma_i = \\lambda_i$) ONLY when $A$ is **symmetric AND PSD** ($\\lambda_i \\ge 0$)! For a symmetric matrix with a negative eigenvalue (say $-3$), $\\sigma = |-3| = +3 \\neq -3$; and for a non-symmetric matrix, $\\sigma_i$ and $|\\lambda_i|$ can differ completely.',
          '**Timed-Exam Shortcut:** Sum of $r$ orthonormal outer products $\\sum_{i=1}^r x_i x_i^T$ in $\\mathbb{R}^n$ is a rank-$r$ symmetric PSD projection with spectrum $=$ singular values $= \\{1^r, 0^{n-r}\\}$.',
        ],
        directShortcutUsed: 'Symmetric PSD $\\implies \\sigma_i = \\lambda_i$; rank-$5$ orthogonal projection in $\\mathbb{R}^{10}$ has spectrum $\\{1^5, 0^5\\}$.',
      },
      {
        id: 'm7-c3-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.65',
        year: 2026,
        marks: 2,
        type: 'NAT',
        stem: 'Let $n \\ge 2$ and let $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\in \\mathbb{R}^{n\\times n}$, where $\\mathbf{1}$ is the $n\\times 1$ all-ones column vector. Compute $\\max_{x^T x = 1} x^T A x$.',
        natAnswer: { min: 0.99, max: 1.01, exactDisplay: '1' },
        triggerHint: 'Apply Rayleigh quotient theorem: $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A)$ for symmetric $A$.',
        intuitiveSolution: [
          '**Step 1 — Expand the objective $x^T A x$ directly from first principles:**\nSubstitute $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ into $x^T A x$ and notice that $x^T \\mathbf{1} = \\mathbf{1}^T x = \\sum_{i=1}^n x_i$ is a scalar:$$\\begin{aligned} x^T A x &= x^T \\left(I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T\\right) x \\\\ &= x^T x - \\frac{1}{n}(x^T \\mathbf{1})(\\mathbf{1}^T x) \\\\ &= \\|x\\|_2^2 - \\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2 \\end{aligned}$$',
          '**Step 2 — Substitute the unit-sphere constraint $x^T x = 1$ to get a tight upper bound:**\nSince $x^T x = \\|x\\|_2^2 = 1$, the objective simplifies to:$$x^T A x = 1 - \\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2$$Because the square of any real number is non-negative, $\\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2 \\ge 0$, which proves the universal upper bound:$$x^T A x \\le 1 \\qquad \\forall\\, x \\in \\mathbb{R}^n \\text{ with } x^T x = 1$$',
          '**Step 3 — Exhibit an explicit unit vector achieving $x^T A x = 1$:**\nAn upper bound is the true maximum ONLY if it is actually attained! Because $n \\ge 2$, we can explicitly construct a unit vector with zero coordinate sum:$$x_0 = \\left[\\frac{1}{\\sqrt{2}},\\; -\\frac{1}{\\sqrt{2}},\\; 0,\\; \\dots,\\; 0\\right]^T \\in \\mathbb{R}^n$$Verify BOTH the constraint and objective explicitly:$$\\begin{aligned} x_0^T x_0 &= \\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\left(-\\frac{1}{\\sqrt{2}}\\right)^2 + 0 = \\frac{1}{2} + \\frac{1}{2} = 1 \\\\ \\sum_{i=1}^n (x_0)_i &= \\frac{1}{\\sqrt{2}} - \\frac{1}{\\sqrt{2}} + 0 = 0 \\implies x_0^T A x_0 = 1 - \\frac{0^2}{n} = 1 \\end{aligned}$$Hence $\\max_{x^T x = 1} x^T A x = 1$.',
          '**Step 4 — Cross-check via Spectral Theorem & Rayleigh Quotient:**\nBecause $A^T = A$, the Rayleigh quotient theorem states $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A)$. Here $A\\mathbf{1} = \\mathbf{0}$ gives $\\lambda = 0$ (multiplicity $1$), and for any $v \\in \\mathbf{1}^\\perp$ ($\\dim = n - 1 \\ge 1$), $Av = v$ gives $\\lambda = 1$ (multiplicity $n - 1$). Thus $\\lambda_{\\max}(A) = 1$—an exact match!',
        ],
        howToThink: [
          '**Visualize the geometry first:** $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ is the orthogonal projection onto $\\mathbf{1}^\\perp$, so $x^T A x = \\|Ax\\|_2^2$ is the squared length of $x$’s shadow on $\\mathbf{1}^\\perp$—maximized ($= 1$) by laying the unit arrow $x$ completely flat inside $\\mathbf{1}^\\perp$!',
          '**Check dimensions & matrix structure:** Verify $A$ is **symmetric** ($A^T = A$) BEFORE invoking the Rayleigh quotient theorem $\\max_{\\|x\\|_2=1} x^T A x = \\lambda_{\\max}(A)$ (for non-symmetric $C$, replace $C$ with $\\frac{1}{2}(C + C^T)$ first!).',
          '**Guard against edge cases:** Notice why the stem explicitly requires $n \\ge 2$! If $n = 1$, then $A = 1 - 1 = [0]$, $\\mathbf{1}^\\perp = \\{0\\}$, and the maximum would be $0$, NOT $1$. Always check that the eigenspace of $\\lambda_{\\max}$ has dimension $\\ge 1$.',
          '**Timed-Exam Shortcut:** Symmetric centering projection $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($n \\ge 2$) has eigenvalues $\\{1^{n-1}, 0^1\\}$, so $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A) = 1$ and $\\min_{x^T x = 1} x^T A x = \\lambda_{\\min}(A) = 0$.',
        ],
        directShortcutUsed: 'Rayleigh quotient maximum for symmetric $A$: $\\max_{\\|x\\|_2=1} x^T A x = \\lambda_{\\max}(A) = 1$.',
      },
      {
        id: 'm7-c3-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Style SPD & Non-Symmetric Trap',
        marks: 2,
        type: 'MSQ',
        stem: 'Let $B = \\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}$ and $C = \\begin{bmatrix} 1 & 6 \\\\ 0 & 1 \\end{bmatrix}$. Which of the following statements is/are TRUE?',
        options: [
          {
            id: 'A',
            text: '$B$ is symmetric positive definite with condition number $\\kappa(B) = \\lambda_{\\max}/\\lambda_{\\min} = 3$',
            whyTrueOrFalse: 'True! $\\text{tr}(B) = 4, \\det(B) = 3 \\implies \\lambda_1 = 3, \\lambda_2 = 1$, both $> 0$, and $\\kappa(B) = 3/1 = 3$.',
          },
          {
            id: 'B',
            text: 'The singular values of $B$ equal the eigenvalues of $B$',
            whyTrueOrFalse: 'True! Because $B$ is symmetric and positive definite ($\\lambda_i > 0$), $\\sigma_i(B) = |\\lambda_i(B)| = \\lambda_i(B)$.',
          },
          {
            id: 'C',
            text: 'Because both leading principal minors of $C$ are strictly positive, $x^T C x > 0$ for all non-zero $x \\in \\mathbb{R}^2$',
            whyTrueOrFalse: 'False! $C$ is NOT symmetric; for $x = [1, -1]^T$, $x^T C x = 1 - 6 + 1 = -4 < 0$.',
          },
          {
            id: 'D',
            text: 'The symmetric part $S = \\frac{1}{2}(C + C^T)$ is indefinite',
            whyTrueOrFalse: 'True! $S = \\begin{bmatrix} 1 & 3 \\\\ 3 & 1 \\end{bmatrix}$ has $\\det(S) = 1 - 9 = -8 < 0$, so its eigenvalues are $4$ and $-2$.',
          },
        ],
        correctOptions: ['A', 'B', 'D'],
        triggerHint: 'Never trust Sylvester’s leading-minors test on a non-symmetric matrix — symmetrize $C$ to $\\frac{1}{2}(C+C^T)$ first!',
        intuitiveSolution: [
          'For symmetric $B$: $\\lambda^2 - 4\\lambda + 3 = 0 \\implies \\lambda_1 = 3, \\lambda_2 = 1$. Both are $> 0$, so $B \\succ 0$, $\\kappa(B) = 3/1 = 3$ (A is true), and singular values equal eigenvalues (B is true).',
          'For non-symmetric $C$: $x^T C x = x^T S x$ where $S = \\frac{1}{2}(C + C^T) = \\begin{bmatrix} 1 & 3 \\\\ 3 & 1 \\end{bmatrix}$.',
          'Since $\\text{tr}(S) = 2$ and $\\det(S) = 1 - 9 = -8$, $S$ has eigenvalues $4 > 0$ and $-2 < 0$ (indefinite, so D is true and C fails at $x = [1, -1]^T$).',
        ],
        directShortcutUsed: 'Symmetrize $x^T C x = x^T \\left(\\frac{C+C^T}{2}\\right)x$ before testing definiteness.',
      },
    ],
  },
]
