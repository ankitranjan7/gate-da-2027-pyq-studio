import type { LeanPrereqNode } from '../types'

/**
 * Linear Algebra prerequisite nodes (all prefixed `la-`).
 * Acyclic DAG terminating at Level 0 nodes (here or in `../prereqNodes.ts`).
 */
export const LA_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM MATRIX BASICS
  // =========================================================================
  'la-matrix-basics': {
    id: 'la-matrix-basics',
    level: 0,
    title: 'Matrix Dimensions ($m \\times n$), Entries $A_{ij}$ & Transpose $A^T$',
    symbol: '$A \\in \\mathbb{R}^{m \\times n},\\; A_{ij},\\; (A^T)_{ij} = A_{ji}$',
    definition:
      'A **matrix** $A \\in \\mathbb{R}^{m \\times n}$ is a rectangular grid of real numbers with **$m$ horizontal rows** and **$n$ vertical columns**. The entry $A_{ij}$ sits in row $i$, column $j$. Its **transpose** $A^T \\in \\mathbb{R}^{n \\times m}$ flips rows into columns.',
    formulaOrRules: [
      'Always read dimensions as **Rows $\\times$ Columns** ($m \\times n$). A **square** matrix has $m = n$.',
      'Row $i$ of $A^T$ is identical to Column $i$ of $A$, so $(A^T)^T = A$.',
      'A **block-diagonal** matrix packs smaller square blocks along the main diagonal with zeros everywhere else; each block acts independently on its own coordinates.',
    ],
    miniExample:
      'For $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix} \\in \\mathbb{R}^{2 \\times 3}$: $A_{21} = 4$ (row 2, col 1), and $A^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix} \\in \\mathbb{R}^{3 \\times 2}$.',
    dependsOn: [],
  },

  'la-identity-mat': {
    id: 'la-identity-mat',
    level: 0,
    title: 'Identity Matrix ($I_n$), Zero Matrix & All-Ones Vector ($\\mathbf{1}$)',
    symbol: '$I_n,\\; \\mathbf{0},\\; \\mathbf{1} = [1, 1, \\dots, 1]^T$',
    definition:
      'The **identity matrix** $I_n$ is the $n \\times n$ square matrix with **$1$s on the main diagonal** and **$0$s everywhere else** — it acts just like the number $1$ ($I_n x = x$, $A I_n = I_n A = A$). The **all-ones vector** $\\mathbf{1} \\in \\mathbb{R}^n$ has $1$ in every coordinate.',
    formulaOrRules: [
      'Never add a scalar to a matrix directly: write $M + 12I_3$, NEVER $M + 12$.',
      'Multiplying ANY matrix $A$ by $\\mathbf{1}$ adds up each row of $A$: $(A\\mathbf{1})_i = \\sum_{j=1}^n A_{ij}$.',
      'The self dot product of $\\mathbf{1} \\in \\mathbb{R}^n$ is $\\mathbf{1}^T \\mathbf{1} = 1^2 + \\cdots + 1^2 = n$.',
    ],
    miniExample:
      '$I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$. For $A = \\begin{bmatrix} 0.3 & 0.7 \\\\ 0.5 & 0.5 \\end{bmatrix}$ and $\\mathbf{1} = [1, 1]^T$: $A\\mathbf{1} = [1, 1]^T = \\mathbf{1}$.',
    dependsOn: ['la-matrix-basics'],
  },

  'la-triangular': {
    id: 'la-triangular',
    level: 0,
    title: 'Diagonal & Upper Triangular Matrices ($U$)',
    symbol: '$U_{ij} = 0 \\text{ for all } i > j$',
    definition:
      'An **upper triangular** $n \\times n$ matrix $U$ has **all zeros strictly below the main diagonal** ($U_{ij} = 0$ whenever row $i >$ column $j$). A **diagonal** matrix has zeros both above and below the main diagonal.',
    formulaOrRules: [
      'An $n \\times n$ upper triangular matrix has $n$ diagonal entries and $\\frac{n(n-1)}{2}$ entries strictly above the diagonal.',
      'For any triangular (or diagonal) matrix, $\\det(U) = U_{11} U_{22} \\cdots U_{nn}$ (product of diagonal entries) and its eigenvalues ARE its diagonal entries.',
      'Therefore $U$ is invertible if and only if **every diagonal entry $U_{ii} \\neq 0$**.',
    ],
    miniExample:
      '$U = \\begin{bmatrix} 2 & 3 & 1 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$ is upper triangular with $\\det(U) = 2 \\cdot 4 \\cdot 6 = 48 \\neq 0$ (invertible).',
    dependsOn: ['la-matrix-basics'],
  },

  'la-trace': {
    id: 'la-trace',
    level: 0,
    title: 'Trace of a Square Matrix ($\\text{tr}(A)$)',
    symbol: '$\\text{tr}(A) = \\sum_{i=1}^n A_{ii}$',
    definition:
      'The **trace** of a square $n \\times n$ matrix $A$ is simply the **sum of its main-diagonal entries** from top-left to bottom-right.',
    formulaOrRules: [
      'Linearity: $\\text{tr}(cA + dB) = c\\,\\text{tr}(A) + d\\,\\text{tr}(B)$ and $\\text{tr}(I_n) = n$.',
      'Cyclic property: $\\text{tr}(AB) = \\text{tr}(BA)$ whenever both products are square (for vectors, $\\text{tr}(uv^T) = v^T u$).',
      'Invariant under transpose: $\\text{tr}(A^T) = \\text{tr}(A)$.',
    ],
    miniExample:
      'For $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$, $\\text{tr}(M) = 2 + 1 = 3$. For $u = [1, 2, 3]^T$, $\\text{tr}(uu^T) = u^T u = 1^2 + 2^2 + 3^2 = 14$.',
    dependsOn: ['la-matrix-basics'],
  },

  // =========================================================================
  // LEVEL 1 — CORE MATRIX OPERATIONS & STRUCTURE
  // =========================================================================
  'la-matrix-mult': {
    id: 'la-matrix-mult',
    level: 1,
    title: 'Matrix Multiplication ($AB$), $Ax$ & Matrix Powers ($A^k$)',
    symbol: '$(AB)_{ij} = (\\text{row } i \\text{ of } A) \\cdot (\\text{col } j \\text{ of } B)$',
    definition:
      'Multiplying $A$ ($m \\times k$) by $B$ ($k \\times n$) produces an $m \\times n$ matrix whose $(i,j)$ entry is the **dot product of row $i$ of $A$ with column $j$ of $B$**. For a square matrix, $A^2 = AA$, $A^3 = AAA$, etc.',
    formulaOrRules: [
      '**Column-combination view of $Ax$:** $Ax = x_1 a_1 + x_2 a_2 + \\cdots + x_n a_n$ mixes the columns $a_j$ of $A$ using the entries of $x$ as weights!',
      '**Associative, NOT commutative:** $(AB)C = A(BC)$ ALWAYS holds (so $(uv^T)w = u(v^T w)$!), whereas usually $AB \\neq BA$.',
      '**Never cancel a matrix:** $A^3 = A$ does NOT imply $A^2 = I$ unless $A$ is invertible (for example $A = \\mathbf{0}$ breaks cancellation).',
    ],
    miniExample:
      'With $A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix}$ and $x = \\begin{bmatrix} 4 \\\\ 5 \\end{bmatrix}$: $Ax = 4\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} + 5\\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 14 \\\\ 15 \\end{bmatrix}$.',
    dependsOn: ['la-matrix-basics', 'dot-product'],
  },

  'la-sym-mat': {
    id: 'la-sym-mat',
    level: 1,
    title: 'Symmetric Matrix ($A^T = A$) & Reverse-Order Transpose',
    symbol: '$A^T = A,\\; (AB)^T = B^T A^T$',
    definition:
      'A square matrix $A$ is **symmetric** if flipping it across its main diagonal leaves it unchanged ($A^T = A$, i.e. $A_{ij} = A_{ji}$). When taking the transpose of a product, **reverse the order**: $(AB)^T = B^T A^T$.',
    formulaOrRules: [
      'Both $X^T X$ and $X X^T$ are **ALWAYS symmetric** for ANY matrix $X$: $(X^T X)^T = X^T (X^T)^T = X^T X$.',
      'Real symmetric matrices ALWAYS have **100% real eigenvalues** and **orthogonal eigenvectors** for distinct eigenvalues.',
      'Warning: if $x^T S x = 0$ for all $x$ AND **$S$ is symmetric**, then $S = \\mathbf{0}$ (fails for skew-symmetric $K^T = -K$!).',
    ],
    miniExample:
      '$A = \\begin{bmatrix} 2 & -1 \\\\ -1 & 5 \\end{bmatrix}$ is symmetric ($A^T = A$), whereas $\\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$ is NOT symmetric ($-1 \\neq 3$).',
    dependsOn: ['la-matrix-basics', 'la-matrix-mult'],
  },

  'la-lin-indep': {
    id: 'la-lin-indep',
    level: 1,
    title: 'Linear Independence vs. Linear Dependence',
    symbol: '$c_1 x_1 + \\cdots + c_k x_k = \\mathbf{0} \\implies c_1 = \\cdots = c_k = 0$',
    definition:
      'Vectors $\\{x_1, \\dots, x_k\\}$ are **linearly independent** if NO vector in the list can be written as a linear combination of the others — equivalently, the ONLY way to mix them to get $\\mathbf{0}$ is setting every weight $c_i = 0$. Otherwise they are **linearly dependent** (redundant).',
    formulaOrRules: [
      '**Matrix equivalence:** Columns of $X = [x_1 \\; \\cdots \\; x_k]$ are linearly independent $\\iff Xc = \\mathbf{0}$ has ONLY the trivial solution $c = \\mathbf{0}$.',
      '**Row dependence kills determinant:** If one row of a square matrix equals a combination of other rows (e.g., $R_3 = R_1 + R_2$), the rows are dependent and $\\det = 0$.',
      '**Automatic independence:** Any set of mutually orthogonal **non-zero** vectors is ALWAYS linearly independent.',
    ],
    miniExample:
      '$x_1 = [1, 0]^T, x_2 = [1, 1]^T$ are linearly independent (not multiples of each other), whereas rows $[1, 2, 0]$, $[0, 1, 1]$, $[1, 3, 1]$ are dependent since $R_3 = R_1 + R_2$.',
    dependsOn: ['span-lincomb', 'homogeneous-eq'],
  },

  'la-det': {
    id: 'la-det',
    level: 1,
    title: 'Determinant ($\\det A$), Row Operations & Product Rule',
    symbol: '$\\det(AB) = \\det(A)\\det(B),\\; \\det(A^T) = \\det(A)$',
    definition:
      'The **determinant** $\\det(A)$ of a square $n \\times n$ matrix is a single real number measuring the signed **volume scaling factor** of $A$. If $A$ flattens space into a lower dimension (dependent rows or columns), $\\det(A) = 0$.',
    formulaOrRules: [
      '**$2 \\times 2$ formula:** $\\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc$.',
      '**Row-add invariance:** Replacing $R_i \\leftarrow R_i + c R_j$ ($i \\neq j$) leaves $\\det(A)$ **100% unchanged**; any all-zero row immediately makes $\\det(A) = 0$.',
      '**Product & transpose rules:** $\\det(AB) = \\det(A)\\det(B)$ and $\\det(A^T) = \\det(A)$ — **NEVER** write $\\det(A + B) = \\det(A) + \\det(B)$!',
    ],
    miniExample:
      'For $M = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$, $\\det(M) = (2)(1) - (-1)(3) = 2 + 3 = 5$. For $A = X^T X$ ($X$ square), $\\det(A) = \\det(X^T)\\det(X) = (\\det X)^2 \\ge 0$.',
    dependsOn: ['la-matrix-basics', 'la-matrix-mult', 'la-lin-indep'],
  },

  'la-invertible': {
    id: 'la-invertible',
    level: 1,
    title: 'Invertible (Nonsingular) vs. Singular Matrices ($A^{-1}$)',
    symbol: '$A^{-1} A = A A^{-1} = I_n \\iff \\det(A) \\neq 0$',
    definition:
      'A square $n \\times n$ matrix $A$ is **invertible** (or **nonsingular**) if there is an undo matrix $A^{-1}$ such that $A^{-1} A = I_n$. Otherwise $A$ is **singular** (it collapses at least one non-zero direction to $\\mathbf{0}$ and cannot be undone).',
    formulaOrRules: [
      '**All 5 conditions are 100% equivalent for square $A \\in \\mathbb{R}^{n \\times n}$:**\n• $A$ is invertible ($A^{-1}$ exists)\n• $\\det(A) \\neq 0$\n• $\\text{rank}(A) = n$ (full rank; independent columns & rows)\n• $Ax = \\mathbf{0}$ has ONLY $x = \\mathbf{0}$ ($\\text{nullity} = 0$)\n• $0$ is **NOT** an eigenvalue of $A$.',
      'If $A$ is invertible, then $Ax = b$ has the **unique** solution $x = A^{-1} b$ for EVERY $b \\in \\mathbb{R}^n$.',
    ],
    miniExample:
      '$\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ sends $[0, 1]^T \\mapsto [0, 0]^T$, so $\\det = 0$ (singular). $\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}$ has $\\det = 2 \\neq 0$ and inverse $\\begin{bmatrix} 1/2 & 0 \\\\ 0 & 1 \\end{bmatrix}$.',
    dependsOn: ['la-identity-mat', 'la-matrix-mult', 'la-det'],
  },

  'la-null-col-space': {
    id: 'la-null-col-space',
    level: 1,
    title: 'Column Space $C(A)$ & Null Space $N(A)$',
    symbol: '$C(A) = \\{Ax : x \\in \\mathbb{R}^n\\},\\; N(A) = \\{x \\in \\mathbb{R}^n : Ax = \\mathbf{0}\\}$',
    definition:
      'For any $m \\times n$ matrix $A$: the **column space** $C(A) \\subseteq \\mathbb{R}^m$ is the span of all columns of $A$ (every reachable output $Ax$), while the **null space** $N(A) \\subseteq \\mathbb{R}^n$ is the set of all input vectors $x$ crushed to $\\mathbf{0}$ ($Ax = \\mathbf{0}$).',
    formulaOrRules: [
      'Both $C(A)$ and $N(A)$ are **ALWAYS subspaces** (so $N(A)$ always contains $\\mathbf{0}$, and if $v \\neq \\mathbf{0}$ is in $N(A)$, then EVERY multiple $cv$ is in $N(A)$!).',
      'Solvability test: $Ax = b$ has at least one solution $\\iff b \\in C(A)$.',
      'Same-null-space trick: $N(X^T X) = N(X)$ for ANY matrix $X$, because $X^T X c = \\mathbf{0} \\implies \\|Xc\\|_2^2 = c^T X^T X c = 0 \\implies Xc = \\mathbf{0}$.',
    ],
    miniExample:
      'For $M = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$: $C(M) = \\{[c, 0]^T\\}$ ($1$-D line in $\\mathbb{R}^2$), while $N(M) = \\{[0, x_2, x_3]^T\\}$ ($2$-D plane in $\\mathbb{R}^3$).',
    dependsOn: ['la-matrix-mult', 'subspace', 'span-lincomb', 'homogeneous-eq'],
  },

  'la-orthog-comp': {
    id: 'la-orthog-comp',
    level: 1,
    title: 'Orthogonal Complement ($U^\\perp$) & Space Splitting',
    symbol: '$U^\\perp = \\{w \\in \\mathbb{R}^n : u^T w = 0 \\;\\forall u \\in U\\}$',
    definition:
      'The **orthogonal complement** $U^\\perp$ of a subspace $U \\subseteq \\mathbb{R}^n$ is the collection of all vectors in $\\mathbb{R}^n$ that stand at **$90^\\circ$ to every vector in $U$**.',
    formulaOrRules: [
      '**Dimension Sum Law:** $\\dim(U) + \\dim(U^\\perp) = n$, so $\\dim(U^\\perp) = n - \\dim(U)$.',
      '**Unique Decomposition:** Every vector $x \\in \\mathbb{R}^n$ splits uniquely as $x = u + w$ with $u \\in U$ and $w \\in U^\\perp$.',
      'Special case $U = \\text{span}(\\mathbf{1})$: $\\mathbf{1}^\\perp = \\{v \\in \\mathbb{R}^n : v_1 + \\cdots + v_n = 0\\}$ is the $(n-1)$-dimensional **zero-sum hyperplane**.',
    ],
    miniExample:
      'In $\\mathbb{R}^3$, if $U$ is the $xy$-plane ($\\dim = 2$), then $U^\\perp$ is the $z$-axis ($\\dim = 3 - 2 = 1$). For $\\mathbf{1} = [1, 1, 1]^T$, $v = [1, -1, 0]^T \\in \\mathbf{1}^\\perp$ since $1 - 1 + 0 = 0$.',
    dependsOn: ['orthogonality', 'subspace', 'span-dim'],
  },

  'la-rank1': {
    id: 'la-rank1',
    level: 1,
    title: 'Outer Product ($uv^T$) & Rank-1 Matrices',
    symbol: '$M = u v^T \\in \\mathbb{R}^{m \\times n},\\; (uv^T)_{ij} = u_i v_j$',
    definition:
      'Whereas the **inner (dot) product** $u^T v$ is a single $1 \\times 1$ number, flipping the transpose to the right gives the **outer product** $uv^T$ — an entire $m \\times n$ matrix whose every column is a multiple of $u$ (hence **rank $1$** whenever $u, v \\neq \\mathbf{0}$).',
    formulaOrRules: [
      '**Associativity Superpower:** $(uv^T)w = u(v^T w)$ — multiply the scalar dot product $v^T w$ FIRST instead of forming the big matrix $uv^T$!',
      '**Eigenvalues of $uu^T$ ($u \\in \\mathbb{R}^n$):** Along $u$: $(uu^T)u = (u^T u)u = \\|u\\|_2^2 u$; on $u^\\perp$ ($n-1$ directions): $(uu^T)v = \\mathbf{0}$. So spectrum $= \\{\\|u\\|_2^2,\\; 0, \\dots, 0\\}$.',
      '**Rank-1 update of $I_n$:** $I_n + c\\,uu^T$ has eigenvalue $1 + c\\|u\\|_2^2$ along $u$, and eigenvalue $1$ repeated $n-1$ times on $u^\\perp$.',
    ],
    miniExample:
      'For $u = [1, 2]^T$: $u^T u = 5$ (scalar), while $uu^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ (rank-1 symmetric matrix with eigenvalues $5$ and $0$).',
    dependsOn: ['la-matrix-mult', 'dot-product', 'la-sym-mat'],
  },

  'la-backsub': {
    id: 'la-backsub',
    level: 1,
    title: 'Back-Substitution & Big-$O$ Operation Counting',
    symbol: '$x_i = \\frac{1}{U_{ii}}\\left(y_i - \\sum_{j=i+1}^n U_{ij} x_j\\right)$',
    definition:
      '**Back-substitution** solves an already upper-triangular system $Ux = y$ from the **bottom row ($i = n$) upward to row $1$**: each row has only one unknown $x_i$ left, because $x_{i+1}, \\dots, x_n$ are already computed.',
    formulaOrRules: [
      'Row $i$ uses **$(n - i)$ multiplications** and **$(n - i)$ subtractions/additions** (plus $1$ division by $U_{ii}$).',
      'Summing $k = n - i$ from $0$ to $n - 1$ uses the arithmetic series $\\sum_{k=0}^{n-1} k = \\frac{n(n-1)}{2}$.',
      '**Cost ladder:** Diagonal solve $= O(n)$; Triangular back-substitution $= O(n^2)$; Dense Gaussian elimination $= O(n^3)$.',
    ],
    miniExample:
      'For $n = 3$, row 3 uses $0$ mults, row 2 uses $1$ mult, row 1 uses $2$ mults: total mults $= 0 + 1 + 2 = 3 = \\frac{3 \\cdot 2}{2}$, plus $3$ subtractions $= 6 = 3(2)$ ops.',
    dependsOn: ['la-triangular', 'la-invertible'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED EXAM POWERHOUSES
  // =========================================================================
  'la-rank-nullity': {
    id: 'la-rank-nullity',
    level: 2,
    title: 'Rank, Nullity & the Rank-Nullity Theorem',
    symbol: '$\\text{rank}(A) + \\dim N(A) = n \\quad (A \\in \\mathbb{R}^{m \\times n})$',
    definition:
      'The **rank** $r = \\text{rank}(A) = \\dim C(A)$ counts the number of linearly independent columns (equivalently independent rows / pivots) of $A$. The **nullity** $\\dim N(A)$ counts the independent free directions crushed to $\\mathbf{0}$. For ANY $m \\times n$ matrix, they always add up to the **number of columns $n$**.',
    formulaOrRules: [
      '**Rank-Nullity:** $\\text{rank}(A) + \\text{nullity}(A) = n$ (always the column count $n$, NOT rows $m$!).',
      '**Shape ceiling:** $0 \\le \\text{rank}(A) \\le \\min(m, n)$ — a $2 \\times 3$ matrix can NEVER have rank $3$, so its nullity is ALWAYS $\\ge 1$.',
      'Square $n \\times n$ matrix $A$ is invertible $\\iff \\text{rank}(A) = n \\iff \\text{nullity}(A) = 0$.',
    ],
    miniExample:
      'If $M \\in \\mathbb{R}^{3 \\times 3}$ projects onto a $2$-D plane, $\\text{rank}(M) = 2$, so $\\dim N(M) = 3 - 2 = 1$ immediately!',
    dependsOn: ['la-null-col-space', 'span-dim', 'la-lin-indep'],
  },

  'la-rank-prod': {
    id: 'la-rank-prod',
    level: 2,
    title: 'Rank of a Matrix Product ($\\text{rank}(XY) \\le \\text{rank}(X)$)',
    symbol: '$\\text{rank}(XY) \\le \\min\\big(\\text{rank}(X),\\; \\text{rank}(Y)\\big)$',
    definition:
      'Multiplying two matrices can **NEVER increase the rank**: every column of $XY$ is a linear combination of columns of $X$, so $C(XY) \\subseteq C(X)$ and $\\text{rank}(XY) \\le \\text{rank}(X)$ (and symmetrically $\\le \\text{rank}(Y)$).',
    formulaOrRules: [
      '**Monotonic power chain:** For any square matrix $A$, $\\text{rank}(A) \\ge \\text{rank}(A^2) \\ge \\text{rank}(A^3) \\ge \\cdots$',
      '**Power-squeeze trick:** Whenever $A^k = A$ ($k \\ge 2$), the chain starts and ends at $\\text{rank}(A)$, squeezing every power in between to equal $\\text{rank}(A)$!',
      'Rank of a sum: $\\text{rank}(A + B) \\le \\text{rank}(A) + \\text{rank}(B)$ (so summing $r$ rank-$1$ matrices has rank $\\le r$).',
    ],
    miniExample:
      'If $A^3 = A$, then $\\text{rank}(A) = \\text{rank}(A^3) \\le \\text{rank}(A^2) \\le \\text{rank}(A) \\implies \\text{rank}(A^2) = \\text{rank}(A)$ automatically!',
    dependsOn: ['la-rank-nullity', 'la-matrix-mult'],
  },

  'la-linear-sys': {
    id: 'la-linear-sys',
    level: 2,
    title: 'Solution Counts of $Mx = b$ ($0$, $1$, or $\\infty$ Solutions)',
    symbol: '$x = x_p + N(M) \\implies 0,\\; 1,\\; \\text{or } \\infty$',
    definition:
      'Any real linear system $Mx = b$ ($M \\in \\mathbb{R}^{m \\times n}$, rank $r$) can ONLY have **$0$**, **$1$**, or **$\\infty$** solutions (never $2$ or $n$!). Whether a solution exists depends on $b$; once one exists ($x_p$), whether it is unique ($1$) or infinite ($\\infty$) depends **ONLY on $\\text{nullity}(M) = n - r$**!',
    formulaOrRules: [
      '**$0$ solutions:** Happens $\\iff b \\notin C(M)$ (possible ONLY when $r < m$).',
      '**$1$ unique solution:** Happens $\\iff b \\in C(M)$ AND $\\text{nullity}(M) = 0$ ($r = n$).',
      '**$\\infty$ solutions:** Happens $\\iff b \\in C(M)$ AND $\\text{nullity}(M) \\ge 1$ ($r < n$). For a **fixed** matrix $M$, having $1$ solution for one RHS and $\\infty$ for another is **IMPOSSIBLE**!',
    ],
    miniExample:
      'For $M = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ ($3\\times 2$, $r=2=n < m$): $Mx = [1,1,0]^T$ has $1$ solution, while $Mx = [0,0,1]^T$ has $0$ solutions.',
    dependsOn: ['la-rank-nullity', 'la-null-col-space', 'la-invertible'],
  },

  'la-orthog-mat': {
    id: 'la-orthog-mat',
    level: 2,
    title: 'Orthogonal Matrix ($Q^T Q = I_n$) & Length Preservation',
    symbol: '$Q^T Q = I_n \\iff Q^{-1} = Q^T \\iff \\|Qx\\|_2 = \\|x\\|_2\\;\\forall x$',
    definition:
      'A real **square** $n \\times n$ matrix $Q$ is **orthogonal** if its columns are orthonormal ($Q^T Q = I_n$). Geometrically, orthogonal matrices are exact **rigid motions** (rotations and reflections) that preserve every vector’s length and every angle.',
    formulaOrRules: [
      '**Free inverse & full rank:** $Q^T Q = I_n \\implies Q^{-1} = Q^T$, so $Q$ is ALWAYS invertible ($\\text{rank}(Q) = n$).',
      '**Determinant is $\\pm 1$:** $(\\det Q)^2 = \\det(Q^T Q) = 1 \\implies \\det(Q) = +1$ (rotation) or $-1$ (reflection — watch out for $\\det = 1$ traps!).',
      '**Eigenvalues can be complex:** Every eigenvalue has $|\\lambda| = 1$, NOT necessarily real $\\pm 1$ (e.g., $90^\\circ$ rotation has $\\lambda = \\pm i$).',
    ],
    miniExample:
      'Reflection $Q = \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ has $Q^T Q = I_2$ and $\\det(Q) = -1$. Rotation $\\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ has $Q^T Q = I_2$ and $\\lambda = \\pm i$.',
    dependsOn: ['la-matrix-mult', 'la-invertible', 'orthonormal-basis', 'l2-norm'],
  },

  'la-rotation': {
    id: 'la-rotation',
    level: 2,
    title: '2D Rotation Matrix $R(\\theta)$ & Angle-Addition Power Law',
    symbol: '$R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix},\\; R(\\theta)^k = R(k\\theta)$',
    definition:
      'Multiplying a 2D vector by $R(\\theta)$ spins it **counter-clockwise by angle $\\theta$** without changing its length. Repeating the spin $k$ times simply multiplies the angle by $k$: **$R(\\theta)^k = R(k\\theta)$**.',
    formulaOrRules: [
      '**Angle addition:** $R(\\alpha)R(\\beta) = R(\\alpha + \\beta)$ and full circle $R(2\\pi) = I_2$.',
      '**Period shortcut:** If $\\theta = \\frac{2\\pi}{m}$, then $R(\\theta)^m = I_2$, so $R(\\theta)^k = R(\\theta)^{k \\bmod m}$!',
      '**Eigenvalues of $R(\\theta)$:** Characteristic polynomial is $\\lambda^2 - (2\\cos\\theta)\\lambda + 1 = 0$, giving $\\lambda = \\cos\\theta \\pm i\\sin\\theta$ (sum $= 2\\cos\\theta$, product $= 1$).',
    ],
    miniExample:
      'For $\\theta = \\pi/2$ ($90^\\circ$): $R(\\pi/2)^4 = R(2\\pi) = I_2$, so $R(\\pi/2)^{101} = R(\\pi/2)^1 = R(\\pi/2)$ since $101 = 4(25) + 1$.',
    dependsOn: ['la-orthog-mat', 'la-identity-mat'],
  },

  'la-proj': {
    id: 'la-proj',
    level: 2,
    title: 'Orthogonal Projection Matrix ($P^2 = P = P^T$) & Centering Matrix',
    symbol: '$P = Q Q^T,\\; P^2 = P = P^T,\\; M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$',
    definition:
      'An **orthogonal projection matrix** $P \\in \\mathbb{R}^{n \\times n}$ onto a subspace $U$ keeps every vector in $U$ untouched ($Pu = u$) and flattens every perpendicular vector $w \\in U^\\perp$ to $\\mathbf{0}$ ($Pw = \\mathbf{0}$).',
    formulaOrRules: [
      '**Defining identities:** $P^T = P$ (symmetric) and $P^2 = P$ (idempotent $\\implies P^k = P$ for all $k \\ge 1$). Note: **$P^2 = P$, NOT $I_n$!**',
      '**Spectrum, rank, nullity & trace:** Eigenvalues are **$1$** (multiplicity $d = \\dim U$) and **$0$** (multiplicity $n - d$), so $\\text{rank}(P) = \\text{tr}(P) = d$, $\\dim N(P) = n - d$, and $P$ is singular whenever $d < n$.',
      '**Orthonormal formula & centering:** With orthonormal basis columns $Q \\in \\mathbb{R}^{n \\times d}$, $P = QQ^T = \\sum_{i=1}^d q_i q_i^T$. Subtracting $u = \\frac{1}{\\sqrt{n}}\\mathbf{1}$ gives the **centering projection** $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ onto $\\mathbf{1}^\\perp$ ($\\text{tr} = n - 1$).',
    ],
    miniExample:
      'Projecting $\\mathbb{R}^3$ onto the $xy$-plane uses $P = \\text{diag}(1, 1, 0)$: $P^2 = P = P^T$, $\\text{rank}(P) = \\text{tr}(P) = 2$, $\\dim N(P) = 1$, eigenvalues $\\{1, 1, 0\\}$.',
    dependsOn: ['la-orthog-comp', 'la-sym-mat', 'orthonormal-basis', 'la-rank-nullity'],
  },

  'la-eigen': {
    id: 'la-eigen',
    level: 2,
    title: 'Eigenvalues & Eigenvectors ($Av = \\lambda v$)',
    symbol: '$Av = \\lambda v \\quad (v \\neq \\mathbf{0})$',
    definition:
      'A **non-zero** vector $v$ is an **eigenvector** of square matrix $A$ if multiplying by $A$ only stretches, shrinks, or flips $v$ along its own line — never spinning it sideways! The stretch factor $\\lambda$ is its **eigenvalue**.',
    formulaOrRules: [
      '**Zero-eigenvalue test:** $\\lambda = 0$ is an eigenvalue of $A \\iff Av = \\mathbf{0}$ for some $v \\neq \\mathbf{0} \\iff \\det(A) = 0$ ($A$ is singular).',
      '**Row-sum shortcut:** If every row of $A$ sums to $s$, then $A\\mathbf{1} = s\\mathbf{1}$, so $(\\lambda = s, v = \\mathbf{1})$ is an instant eigenpair!',
      '**Idempotent rule:** If $P^2 = P$, then $P^2 v = Pv \\implies \\lambda^2 v = \\lambda v \\implies \\lambda(\\lambda - 1) = 0$ (since $v \\neq \\mathbf{0}$), forcing $\\lambda \\in \\{0, 1\\}$.',
    ],
    miniExample:
      'For $A = \\begin{bmatrix} 3 & 0 \\\\ 0 & 1 \\end{bmatrix}$ and $v = [1, 0]^T$: $Av = [3, 0]^T = 3v$, so $\\lambda = 3$ is an eigenvalue with eigenvector $v$.',
    dependsOn: ['la-matrix-mult', 'la-invertible', 'la-null-col-space'],
  },

  'la-char-poly': {
    id: 'la-char-poly',
    level: 2,
    title: 'Characteristic Polynomial $\\det(A - \\lambda I) = 0$ & $2 \\times 2$ Discriminant',
    symbol: '$\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0,\\; \\Delta = (\\text{tr}\\,A)^2 - 4\\det(A)$',
    definition:
      'Rewriting $Av = \\lambda v$ as $(A - \\lambda I)v = \\mathbf{0}$ ($v \\neq \\mathbf{0}$) forces $\\det(A - \\lambda I) = 0$. The roots of this polynomial are **all eigenvalues** of $A$ (including complex conjugate pairs).',
    formulaOrRules: [
      '**Instant $2 \\times 2$ equation:** $\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$.',
      '**$2 \\times 2$ Discriminant $\\Delta = (\\text{tr}\\,A)^2 - 4\\det(A)$:**\n• $\\Delta > 0$: 2 distinct real eigenvalues\n• $\\Delta = 0$: 2 equal real eigenvalues\n• **$\\Delta < 0$: complex conjugate pair** $\\frac{\\text{tr}(A) \\pm i\\sqrt{|\\Delta|}}{2}$.',
    ],
    miniExample:
      'For $A = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$: $\\text{tr} = 0$, $\\det = 1$, so $\\lambda^2 + 1 = 0$ and $\\Delta = 0 - 4 = -4 < 0 \\implies \\lambda = \\pm i$.',
    dependsOn: ['la-eigen', 'la-det', 'la-trace'],
  },

  'la-mat-poly': {
    id: 'la-mat-poly',
    level: 2,
    title: 'Matrix Polynomials $p(A)$ & Eigenvalue Mapping',
    symbol: '$Av = \\lambda v \\implies p(A)v = p(\\lambda)v$',
    definition:
      'A **matrix polynomial** like $p(A) = A^3 - 2A^2 + A$ or $M^2 + 12M$ plugs a square matrix $A$ into an ordinary polynomial (replacing any constant term $c$ by $c I_n$). Every eigenpair $(\\lambda, v)$ of $A$ passes straight through $p$!',
    formulaOrRules: [
      '**Step-by-step power rule:** $Av = \\lambda v \\implies A^2 v = A(\\lambda v) = \\lambda^2 v \\implies A^k v = \\lambda^k v$.',
      '**Polynomial mapping:** $p(A)v = p(\\lambda)v$ — if $p(\\lambda) = 0$, then $v \\neq \\mathbf{0}$ sits in $N(p(A))$, forcing $\\det(p(A)) = 0$ and infinitely many solutions to $p(A)x = \\mathbf{0}$!',
      '**Factoring:** $M^2 + 12M = M(M + 12I_n)$ (never drop the $I_n$!).',
    ],
    miniExample:
      'If $A\\mathbf{1} = 1\\cdot\\mathbf{1}$ and $B = A^3 - 2A^2 + A$, then $B\\mathbf{1} = (1^3 - 2(1)^2 + 1)\\mathbf{1} = 0\\cdot\\mathbf{1} = \\mathbf{0}$.',
    dependsOn: ['la-eigen', 'la-matrix-mult', 'la-identity-mat'],
  },

  'la-trace-det-eig': {
    id: 'la-trace-det-eig',
    level: 2,
    title: 'Trace = Sum of Eigenvalues & Determinant = Product of Eigenvalues',
    symbol: '$\\sum_{i=1}^n \\lambda_i = \\text{tr}(A),\\qquad \\prod_{i=1}^n \\lambda_i = \\det(A)$',
    definition:
      'For **EVERY** square matrix $A \\in \\mathbb{R}^{n \\times n}$ (even non-symmetric matrices with complex eigenvalues!), adding all $n$ eigenvalues (with multiplicity) ALWAYS equals the **trace**, and multiplying them ALWAYS equals the **determinant**.',
    formulaOrRules: [
      '**Sum of eigenvalues $= \\text{tr}(A)$:** Complex conjugate pairs $a \\pm bi$ have imaginary parts that cancel, so their sum is always real and equals the diagonal sum!',
      '**Product of eigenvalues $= \\det(A)$:** Knowing all $n$ eigenvalues immediately hands you $\\det(A)$ without expanding any determinant!',
      'Zero appears as an eigenvalue $\\iff$ the product $\\det(A) = 0$.',
    ],
    miniExample:
      'If $A = I_n + xx^T$ ($\\|x\\|_2 = 1$) has eigenvalues $\\{2, 1, \\dots, 1\\}$, then $\\det(A) = 2 \\cdot 1^{n-1} = 2$ and $\\text{tr}(A) = 2 + (n - 1) = n + 1$.',
    dependsOn: ['la-eigen', 'la-trace', 'la-det'],
  },

  'la-gram': {
    id: 'la-gram',
    level: 2,
    title: 'Gram Matrix ($A = X^T X$, Entries $A_{ij} = x_i^T x_j$)',
    symbol: '$A_{ij} = x_i^T x_j \\iff A = X^T X$',
    definition:
      'Given vectors $x_1, \\dots, x_k \\in \\mathbb{R}^n$, stacking them as columns of $X = [x_1 \\; \\cdots \\; x_k]$ builds the **Gram matrix** $A = X^T X$, whose $(i,j)$ entry is the pairwise dot product $x_i^T x_j$.',
    formulaOrRules: [
      '**Always symmetric & PSD:** $A^T = A$ and $v^T A v = (Xv)^T(Xv) = \\|Xv\\|_2^2 \\ge 0$ for every $v$.',
      '**Invertibility & SPD test:** $A = X^T X$ is invertible (and strictly positive definite, all $\\lambda_i > 0$, $\\det A > 0$) $\\iff$ columns $x_1, \\dots, x_k$ are **linearly independent**!',
      '**Square $X$ determinant:** When $k = n$, $\\det(X^T X) = (\\det X)^2 > 0$. Watch out: independent $\\neq$ orthonormal, so $A$ is usually NOT $I_n$ and NOT orthogonal!',
    ],
    miniExample:
      'For independent $x_1 = [1, 0]^T, x_2 = [1, 1]^T$: $A = X^T X = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ has $\\det(A) = 1 > 0$ (invertible), yet $A^T A \\neq I_2$ (not orthogonal).',
    dependsOn: ['la-matrix-mult', 'la-sym-mat', 'la-lin-indep', 'la-det', 'l2-norm'],
  },

  'la-sym-psd': {
    id: 'la-sym-psd',
    level: 2,
    title: 'Quadratic Form ($x^T A x$) & Positive (Semi)Definite Matrices',
    symbol: 'PSD: $x^T A x \\ge 0 \\iff \\lambda_i \\ge 0$;\\; SPD: $x^T A x > 0 \\iff \\lambda_i > 0$',
    definition:
      'For a symmetric $n \\times n$ matrix $A$, the scalar $x^T A x$ is called a **quadratic form**. $A$ is **Positive Semidefinite (PSD)** if $x^T A x \\ge 0$ for all $x$, and **Symmetric Positive Definite (SPD)** if $x^T A x > 0$ for every $x \\neq \\mathbf{0}$.',
    formulaOrRules: [
      '**Eigenvalue equivalence (symmetric $A$):** PSD $\\iff$ all eigenvalues $\\lambda_i \\ge 0$; SPD $\\iff$ all eigenvalues $\\lambda_i > 0$.',
      '**Automatic PSD templates:** Every Gram matrix $X^T X$, every outer product $uu^T$, and every orthogonal projection $P = QQ^T$ is ALWAYS symmetric PSD!',
      'Every SPD matrix has $\\det(A) = \\prod \\lambda_i > 0$ and is ALWAYS invertible.',
    ],
    miniExample:
      'For $M = uu^T$, $x^T M x = (u^T x)^2 \\ge 0$ (symmetric PSD). For $A = I_n + xx^T$, $v^T A v = \\|v\\|_2^2 + (x^T v)^2 > 0$ for $v \\neq \\mathbf{0}$ (SPD!).',
    dependsOn: ['la-sym-mat', 'la-eigen', 'l2-norm'],
  },

  'la-rayleigh': {
    id: 'la-rayleigh',
    level: 2,
    title: 'Rayleigh Quotient Theorem ($\\max_{\\|x\\|_2 = 1} x^T A x = \\lambda_{\\max}$)',
    symbol: '$\\lambda_{\\min}(A) \\le \\frac{x^T A x}{x^T x} \\le \\lambda_{\\max}(A) \\quad (A^T = A)$',
    definition:
      'For any real **symmetric** matrix $A$ ($A^T = A$), the **Rayleigh quotient** $\\frac{x^T A x}{x^T x}$ (which equals $x^T A x$ on the unit sphere $x^T x = 1$) is trapped between the smallest and largest eigenvalues of $A$, achieving both extremes at their eigenvectors.',
    formulaOrRules: [
      '**Unit-sphere optimization:** $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A)$ and $\\min_{x^T x = 1} x^T A x = \\lambda_{\\min}(A)$.',
      '**Symmetry check:** Only invoke this theorem directly when **$A^T = A$** (always verify symmetry first!).',
      '**Attainment check:** Always verify the eigenspace of $\\lambda_{\\max}$ is non-empty (e.g., for $I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, we need $n \\ge 2$ so $\\dim(\\mathbf{1}^\\perp) = n - 1 \\ge 1$).',
    ],
    miniExample:
      'For $A = \\text{diag}(5, 2, 0)$, $\\max_{x^T x = 1} x^T A x = \\lambda_{\\max} = 5$ (hit at $x = [1, 0, 0]^T$) and $\\min = 0$ (hit at $x = [0, 0, 1]^T$).',
    dependsOn: ['la-sym-psd', 'la-eigen', 'l2-norm'],
  },

  'la-svd': {
    id: 'la-svd',
    level: 2,
    title: 'Singular Values ($\\sigma_i$) & Symmetric PSD Shortcut',
    symbol: '$\\sigma_i(A) = \\sqrt{\\lambda_i(A^T A)} \\ge 0$',
    definition:
      'The **singular values** $\\sigma_1 \\ge \\sigma_2 \\ge \\cdots \\ge \\sigma_n \\ge 0$ of ANY matrix $A$ are the non-negative square roots of the eigenvalues of $A^T A$ — geometrically, the exact stretch factors along orthogonal axes.',
    formulaOrRules: [
      '**Count of non-zero $\\sigma_i$:** The number of strictly positive singular values ALWAYS equals $\\text{rank}(A)$!',
      '**Symmetric PSD golden shortcut:** If $A^T = A$ and all $\\lambda_i \\ge 0$, then $\\sigma_i(A) = |\\lambda_i(A)| = \\lambda_i(A)$ — singular values are **identical** to eigenvalues! (Warning: if a symmetric matrix has $\\lambda = -3$, then $\\sigma = |-3| = +3 \\neq -3$.)',
      '**Rank-1 outer product shortcut:** $M = uv^T$ has ONLY ONE non-zero singular value $\\sigma_1 = \\|u\\|_2 \\|v\\|_2$ (so for $M = uu^T$, $\\sigma_1 = \\|u\\|_2^2$ and $\\sigma_2 = \\cdots = \\sigma_n = 0$).',
    ],
    miniExample:
      'For $u = [3, 4]^T$, $M = uu^T$ has $\\text{rank} = 1$, $\\|u\\|_2^2 = 9 + 16 = 25$, so its singular values are $\\sigma_1 = 25$ and $\\sigma_2 = 0$.',
    dependsOn: ['la-sym-psd', 'la-eigen', 'la-rank-nullity'],
  },
}
