import type { LeanPrereqNode } from '../types'

/**
 * Machine Learning, Bayesian Networks, General Aptitude & Cross-Topic Synthesis
 * prerequisite node graph (all prefixed `mg-`, strictly acyclic, terminating at
 * Level 0 `dependsOn: []` or existing Level 0–2 nodes in `prereqNodes.ts`).
 */
export const ML_GA_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'mg-prob-bayes': {
    id: 'mg-prob-bayes',
    level: 0,
    title: 'Conditional Probability, Joint Mass & Bayes’ Rule',
    symbol: '$P(A \\mid B) = \\frac{P(A)\\,P(B \\mid A)}{P(B)}$',
    definition:
      'The **conditional probability** $P(A \\mid B)$ is the chance of $A$ happening *given that we already know $B$ happened*. **Bayes’ Rule** lets you flip the direction from $P(B \\mid A)$ (forward likelihood) to $P(A \\mid B)$ (posterior belief).',
    formulaOrRules: [
      '**Joint probability:** $P(A \\cap B) = P(A)\\,P(B \\mid A) = P(B)\\,P(A \\mid B)$.',
      '**Law of Total Probability:** If $C_1, C_2$ split all possibilities, $P(B) = P(C_1)P(B \\mid C_1) + P(C_2)P(B \\mid C_2)$.',
      '**Normalization check:** Conditional probabilities over all classes given $B$ ALWAYS sum to $1$: $P(C_1 \\mid B) + P(C_2 \\mid B) = 1$.',
    ],
    miniExample:
      'If $P(C_1)=0.3,\\; P(+\\mid C_1)=0.8$ and $P(C_2)=0.7,\\; P(+\\mid C_2)=0.1$, then joint masses are $0.24$ and $0.07$, so $P(C_1\\mid +) = \\frac{0.24}{0.24+0.07} = \\frac{24}{31}$.',
    dependsOn: [],
  },

  'mg-exp-var': {
    id: 'mg-exp-var',
    level: 0,
    title: 'Expectation E[X], Weighted Mean & Linearity',
    symbol: '$\\mathbb{E}[aX + b] = a\\mathbb{E}[X] + b,\\quad \\bar{X} = \\frac{1}{N}\\sum f_i x_i$',
    definition:
      'The **expectation** (mean) $\\mathbb{E}[X]$ is the probability-weighted average (balance point) of a random variable $X$. **Linearity** says that scaling $X$ by $a$ and shifting by $b$ scales and shifts the average in the exact same way.',
    formulaOrRules: [
      '**Frequency-table mean:** $\\bar{X} = \\frac{\\sum f_i x_i}{\\sum f_i}$, or shift around a middle working origin $x_0$: $\\bar{X} = x_0 + \\frac{\\sum f_i(x_i - x_0)}{N}$.',
      '**Continuous Uniform$(a, b)$:** Symmetric flat box on $[a, b]$ with midpoint mean $\\mathbb{E}[X] = \\frac{a + b}{2}$.',
      '**Variance:** $\\text{Var}(X) = \\mathbb{E}[(X - \\mathbb{E}[X])^2] = \\mathbb{E}[X^2] - (\\mathbb{E}[X])^2 \\ge 0$.',
    ],
    miniExample:
      'If average patient count is $\\bar{X} = 6.3$ and pay is $1000(X - 0.2)$, average pay is immediately $1000(6.3 - 0.2) = 6100$.',
    dependsOn: [],
  },

  'mg-deriv-opt': {
    id: 'mg-deriv-opt',
    level: 0,
    title: 'Derivative, Chain Rule & Setting Slope to Zero',
    symbol: '$f\'(x^*) = 0,\\quad f\'\'(x^*) > 0$',
    definition:
      'The **derivative** $f\'(x)$ measures the instantaneous slope of $f$ at $x$. At the bottom of a smooth U-shaped valley (minimum), the tangent line is completely flat ($f\'(x^*) = 0$) and curving upward ($f\'\'(x^*) > 0$).',
    formulaOrRules: [
      '**Chain Rule:** $\\frac{d}{dx} g(h(x)) = g\'(h(x)) \\cdot h\'(x)$ — differentiate the outer shell first, then multiply by the inner derivative.',
      '**Quotient Rule:** $\\left(\\frac{N}{D}\\right)\' = \\frac{D N\' - N D\'}{D^2}$.',
      '**One-sided continuity vs. differentiability:** Continuous at $x_0$ iff $\\text{LHL} = \\text{RHL} = f(x_0)$; differentiable at $x_0$ iff left slope $f\'_-(x_0)$ equals right slope $f\'_+(x_0)$ (no sharp corner!).',
    ],
    miniExample:
      'For $J(w) = (1 + w)^2 + (5 - 3w)^2$, setting $J\'(w) = 2(1+w) - 6(5-3w) = 20w - 28 = 0$ finds the unique minimum $w^* = 1.4$ (since $J\'\'(w) = 20 > 0$).',
    dependsOn: [],
  },

  'mg-eigen-sym': {
    id: 'mg-eigen-sym',
    level: 0,
    title: 'Symmetric Matrix, Trace & Eigenvalues',
    symbol: '$A^T = A,\\quad Av = \\lambda v,\\quad \\text{tr}(A) = \\sum \\lambda_i$',
    definition:
      'An **eigenvector** $v \\neq \\mathbf{0}$ of a square matrix $A$ is a special direction that $A$ only stretches or flips (never rotates): $Av = \\lambda v$, where $\\lambda$ is its **eigenvalue**. Real **symmetric** matrices ($A^T = A$) always have real eigenvalues and perpendicular eigenvectors.',
    formulaOrRules: [
      '**Trace = Sum of Diagonal = Sum of Eigenvalues:** $\\text{tr}(A) = \\sum_i A_{ii} = \\sum_i \\lambda_i$.',
      '**Diagonal Shift Rule:** Adding $+\\lambda I$ to $A$ leaves every eigenvector unchanged and shifts every eigenvalue $\\mu_i \\mapsto \\mu_i + \\lambda$.',
      '**Positive Definite ($A \\succ 0$):** $v^T A v > 0$ for all $v \\neq \\mathbf{0} \\iff$ all eigenvalues $\\lambda_i > 0 \\implies \\det(A) = \\prod \\lambda_i > 0$ (ALWAYS invertible!).',
    ],
    miniExample:
      'If $A$ has eigenvalues $\\{10, 0\\}$ (singular!), then $A + 2I$ has eigenvalues $\\{12, 2\\}$ (all $> 0$, strictly invertible!).',
    dependsOn: [],
  },

  'mg-l1-metric': {
    id: 'mg-l1-metric',
    level: 0,
    title: 'Manhattan (L₁) vs. Euclidean (L₂) Distance',
    symbol: '$d_{L_1}(x,y) = \\sum_r |x_r - y_r| \\quad \\text{vs.} \\quad d_{L_2}(x,y) = \\sqrt{\\sum_r (x_r - y_r)^2}$',
    definition:
      '**Manhattan ($L_1$) distance** adds up coordinate-wise absolute jumps like walking along city blocks. **Euclidean ($L_2$) distance** measures the straight-line "as-the-crow-flies" separation via the Pythagorean theorem.',
    formulaOrRules: [
      '**$L_1$ (Manhattan / City-Block):** $d_{L_1}(P, Q) = |x_1 - x_2| + |y_1 - y_2| + |z_1 - z_2|$ — no squares, no square roots!',
      '**$L_2$ (Euclidean):** $d_{L_2}(P, Q) = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2 + (z_1 - z_2)^2}$.',
      '**Always check the metric label:** GATE frequently includes the $L_2$ value as a decoy option in an $L_1$ question.',
    ],
    miniExample:
      'For $P_2 = (1, 3, 2)$ and $P_4 = (2, 1, 3)$: $d_{L_1} = |1-2|+|3-1|+|2-3| = 1+2+1 = 4$, while $d_{L_2} = \\sqrt{1^2+2^2+1^2} = \\sqrt{6}$.',
    dependsOn: [],
  },

  'mg-ga-exp-log': {
    id: 'mg-ga-exp-log',
    level: 0,
    title: 'Exponent Laws & Logarithm Power Rule',
    symbol: '$a^m a^n = a^{m+n},\\; (a^m)^n = a^{mn},\\; \\log_b(a^k) = k\\log_b(a)$',
    definition:
      '**Exponents** compress repeated multiplication and **logarithms** peel off exponents so powers become ordinary multiplication. When bases match ($a^u = a^v$ with $a > 0, a \\neq 1$), strict monotonicity lets you equate exponents directly ($u = v$).',
    formulaOrRules: [
      '**Power vs. Tower Precedence:** $(2^x)^2 = 2^{2x}$, whereas $2^{x^2} = 2^{(x^2)}$ — NEVER mix these two up!',
      '**Quotient Law:** $\\frac{a^u}{a^v} = a^{u - v}$.',
      '**Log-Exponent Swap Identity:** Taking $\\log_b$ of $n^{\\log_b m}$ gives $(\\log_b m)(\\log_b n) = \\log_b(m^{\\log_b n})$, proving $n^{\\log_b m} = m^{\\log_b n}$ for all $m, n > 0$.',
    ],
    miniExample:
      'Rewrite $27 \\times 9^x = 3^3 \\cdot (3^2)^x = 3^{2x+3}$. Equating to $3^{x^2}$ gives $x^2 - 2x = 3$ immediately.',
    dependsOn: [],
  },

  'mg-ga-mod-count': {
    id: 'mg-ga-mod-count',
    level: 0,
    title: 'Divisibility (Mod 3), Parity & Permutations (n!)',
    symbol: '$N \\equiv \\text{digit sum}(N) \\pmod 3,\\quad n! = n(n-1)\\cdots 1$',
    definition:
      'A decimal integer is divisible by $3$ iff the **sum of its digits** is divisible by $3$. **Parity** tracks whether an integer is even or odd, and **$n!$** counts all distinct orderings of $n$ distinct objects.',
    formulaOrRules: [
      '**Complement Omission Trick:** Picking $4$ of $5$ digits divisible by $3$ means omitting $1$ digit $d_{\\text{omit}}$ with $S_{\\text{all}} - d_{\\text{omit}} \\equiv 0 \\pmod 3$.',
      '**Consecutive Squares Parity:** Among any $n$ and $n+1$, one is even and one is odd, so $n^2 + (n+1)^2 = \\text{even} + \\text{odd}$ is ALWAYS **odd**.',
      '**No-Zero Permutation Count:** $r$ distinct non-zero digits form exactly $r!$ valid $r$-digit numbers (if $0$ is present, subtract leading-zero arrangements!).',
    ],
    miniExample:
      'From $\\{1,3,4,6,7\\}$ (sum $21$), omitting $3$ or $6$ leaves a multiple of $3$, giving $2 \\times 4! = 2 \\times 24 = 48$ valid 4-digit numbers.',
    dependsOn: [],
  },

  'mg-ga-geo-series': {
    id: 'mg-ga-geo-series',
    level: 0,
    title: 'Infinite Geometric Series & Interleaved Splitting',
    symbol: '$\\sum_{k=0}^{\\infty} a r^k = \\frac{a}{1 - r} \\quad (|r| < 1)$',
    definition:
      'A **geometric progression (GP)** multiplies each term by a constant ratio $r$. When $|r| < 1$, the infinite sum converges to $\\frac{\\text{first term}}{1 - \\text{ratio}}$. When two different bases alternate inside one positive series, split them into two separate GPs.',
    formulaOrRules: [
      '**Exact Formula:** $a + ar + ar^2 + \\dots = \\frac{a}{1 - r}$ whenever $|r| < 1$.',
      '**Leading Constant Split:** Look at leading integers like $2 = 1 + 1$ — each interleaved sub-series often claims one $1$ so both start cleanly at $a = 1$.',
      '**Rearrangement Safety:** When every term is strictly positive and each sub-series converges, rearranging/regrouping terms never changes the total sum.',
    ],
    miniExample:
      '$\\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\dots\\right) + \\left(1 + \\frac{1}{3} + \\frac{1}{9} + \\dots\\right) = \\frac{1}{1-1/2} + \\frac{1}{1-1/3} = 2 + 1.5 = 3.5$.',
    dependsOn: [],
  },

  'mg-ga-spatial': {
    id: 'mg-ga-spatial',
    level: 0,
    title: '2D/3D Mensuration & Cross-Section Geometry',
    symbol: '$A_\\triangle = \\frac{1}{2}ab\\sin\\theta,\\quad s = \\sqrt{r^2 + h^2}$',
    definition:
      'Regular polygons inscribed in a circle slice cleanly from the center into $n$ congruent isosceles triangles. In 3D solids like right circular cones, straight lines from the apex to any point on the circular base rim all share the same **slant height** $s = \\sqrt{r^2 + h^2}$.',
    formulaOrRules: [
      '**Inscribed Regular $n$-gon Area:** $n$ central triangles with sides $r, r$ and central angle $\\theta = \\frac{360^\\circ}{n}$ give total area $\\frac{n}{2} r^2 \\sin(360^\\circ/n) < \\pi r^2$.',
      '**Rhombus vs. Square:** A quadrilateral with $4$ equal sides ($s, s, s, s$) is a **rhombus**; it becomes a **square** ONLY when its two perpendicular diagonals are equal ($2h = 2r \\iff h = r$).',
      '**Area Conservation:** Number of target tiles $= \\frac{\\text{Total Area}}{\\text{Area of One Tile}}$ (radius $r^2$ cancels cleanly!).',
    ],
    miniExample:
      'A 12-gon in a circle of radius $r$ has $12$ triangles of area $\\frac{1}{2}r^2\\sin 30^\\circ = \\frac{r^2}{4}$, totaling $3r^2$ (= $3$ squares of side $r$).',
    dependsOn: [],
  },

  'mg-ga-verbal': {
    id: 'mg-ga-verbal',
    level: 0,
    title: 'Verbal Analogy Bridges & Past Tense / Conditional Grammar',
    symbol: '$\\text{A : B :: C : D} \\quad | \\quad \\text{had been + V-ing} \\;\\&\\; \\text{would have + V}_3$',
    definition:
      'Verbal analogies match **both** semantic relationship (antonym/synonym/degree) **and** part of speech (noun/adjective). Timeline grammar pairs ongoing duration before a past event with **Past Perfect Continuous**, and unreal past conditions with **Type-3 Counterfactuals**.',
    formulaOrRules: [
      '**2-Filter Analogy Check:** Build a bridge sentence for `A : B` (e.g., "A is the antonym noun of B") and reject any option failing either polarity OR part of speech.',
      '**Duration Before Past Anchor:** `"By the time [Simple Past] ... for [duration]"` ALWAYS triggers **Past Perfect Continuous** (`had been + V-ing`).',
      '**Inverted Type-3 Counterfactual:** `"Had [Subject] + V_3"` means `"If [Subject] had + V_3"`, which ALWAYS pairs with `"would (not) have + V_3"` in the result clause.',
    ],
    miniExample:
      '`Verbosity : Brevity` = Antonym Nouns $\\implies$ `Insolence : Respect` (reject *Arrogance* = synonym, *Rude* = adjective).',
    dependsOn: [],
  },

  'mg-ga-monotonicity': {
    id: 'mg-ga-monotonicity',
    level: 0,
    title: 'Strict Monotonicity vs. Non-Decreasing & Unimodal Curves',
    symbol: '$x_1 < x_2 \\implies f(x_1) < f(x_2) \\quad \\text{vs.} \\quad f(x_1) \\le f(x_2)$',
    definition:
      'A function is **strictly increasing** if moving right ALWAYS moves strictly up ($f(x_1) < f(x_2)$) — never flat! A **non-decreasing** function allows flat horizontal stretches ($f(x_1) \\le f(x_2)$). A **unimodal** curve strictly rises to a single peak and strictly falls afterward.',
    formulaOrRules: [
      '**One-to-One Law:** On any strictly increasing or strictly decreasing interval, two distinct inputs $a_1 \\neq a_2$ can NEVER produce the same output $f(a_1) = f(a_2)$.',
      '**Unimodal Straddle Rule:** If $W(a)$ strictly rises up to $a = 50$ and strictly falls after $50$, then $W(a_1) = W(a_2)$ with $a_1 < a_2$ FORCES $a_1 < 50 < a_2$ (no symmetry like $a_1 + a_2 = 100$ is implied!).',
      '**Flat-Segment Trap:** ReLU $\\max(x, 0)$ is flat ($0$) on $(-\\infty, 0]$, so it is non-decreasing, NOT strictly increasing.',
    ],
    miniExample:
      'For ReLU, $-2 < -1$ yet $f(-2) = 0 = f(-1)$, instantly refuting "strictly increasing."',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE ML, BAYES NET & SYNTHESIS BUILDING BLOCKS
  // =========================================================================
  'mg-loss-grad': {
    id: 'mg-loss-grad',
    level: 1,
    title: 'Data Loss (MSE vs. MAE) & L₂² Regularization Penalty',
    symbol: '$|y - \\hat{y}| \\;\\text{vs.}\\; (y - \\hat{y})^2, \\quad +\\lambda \\|w\\|_2^2$',
    definition:
      'A **regularized loss** adds two pieces: a **data-fidelity term** measuring how far prediction $\\hat{y} = w^T x$ misses $y_{\\text{true}}$, plus a **weight penalty** taxing large weights. Always read literally whether the stem uses **MAE** $|y - \\hat{y}|$ or **MSE** $(y - \\hat{y})^2$, and whether the norm is **squared** $\\|w\\|_2^2$ or unsquared $\\|w\\|_2$.',
    formulaOrRules: [
      '**Linear Prediction:** $\\hat{y} = w^T x = w_1 x_1 + \\dots + w_d x_d$.',
      '**MAE vs. Squared Error:** MAE $= |y_{\\text{true}} - \\hat{y}|$ (absolute value, NOT squared!); squared error $= (y_{\\text{true}} - \\hat{y})^2$.',
      '**Squared $L_2$ Penalty:** $\\lambda \\|w\\|_2^2 = \\lambda (w_1^2 + \\dots + w_d^2)$ — do NOT take a square root when the exponent $^2$ is written!',
    ],
    miniExample:
      'For $w = [-3, 4]^T$, $x = [1, 2]^T$, $y = 3$: $\\hat{y} = -3 + 8 = 5$, MAE $= |3 - 5| = 2$, and $0.20\\|w\\|_2^2 = 0.20(9 + 16) = 5$, total $= 7$.',
    dependsOn: ['dot-product', 'l2-norm', 'mg-deriv-opt'],
  },

  'mg-ols': {
    id: 'mg-ols',
    level: 1,
    title: 'Ordinary Least Squares (OLS) & Zero-Intercept Normal Equation',
    symbol: '$w^* = \\frac{\\sum x_i y_i}{\\sum x_i^2} \\qquad (\\text{or } w^* = (X^T X)^{-1} X^T y)$',
    definition:
      '**Ordinary Least Squares (OLS)** chooses slope(s) $w$ to minimize the Residual Sum of Squares $\\text{RSS}(w) = \\sum_{i=1}^n (y_i - \\hat{y}_i)^2$. For a 1D line through the origin ($y = wx$, **no intercept**), setting $J\'(w) = 0$ collapses to a single ratio of dot products.',
    formulaOrRules: [
      '**Zero-Intercept 1D Formula:** For $y = wx$ (NO bias term $b$), $w^* = \\frac{x^T y}{x^T x} = \\frac{\\sum_{i=1}^n x_i y_i}{\\sum_{i=1}^n x_i^2}$.',
      '**Do NOT center when there is no intercept:** Subtracting means $\\bar{x}, \\bar{y}$ applies ONLY when an intercept $b$ is included ($y = wx + b$).',
      '**Guaranteed Minimum:** $J\'\'(w) = 2\\sum x_i^2 > 0$, so $w^*$ is strictly the unique global minimum.',
    ],
    miniExample:
      'On $\\{(-1,1),(2,-5),(3,5)\\}$: $\\sum x_i y_i = -1 - 10 + 15 = 4$ and $\\sum x_i^2 = 1 + 4 + 9 = 14 \\implies w^* = 4/14 = 2/7 \\approx 0.286$.',
    dependsOn: ['mg-loss-grad', 'dot-product', 'mg-deriv-opt'],
  },

  'mg-ridge-bias-var': {
    id: 'mg-ridge-bias-var',
    level: 1,
    title: 'Ridge (L₂) Regularization, Bias–Variance Trade-off & L₁ Sparsity',
    symbol: '$\\hat{w}_{\\text{Ridge}} = (X^T X + \\lambda I)^{-1} X^T y$',
    definition:
      '**Ridge ($L_2$) regression** adds $+\\lambda \\|w\\|_2^2$ ($\\lambda > 0$) to OLS. As $\\lambda$ grows, weights shrink smoothly toward $0$ — trading a deliberate increase in **estimation bias** for a drop in **prediction variance**, while guaranteeing $(X^T X + \\lambda I)$ is always invertible.',
    formulaOrRules: [
      '**Bias–Variance Direction ($\\lambda \\uparrow$):** Model complexity decreases $\\implies$ **Bias increases**, **Variance decreases**.',
      '**Always Invertible (Even When $d > n$):** Every eigenvalue $\\mu_j \\ge 0$ of $X^T X$ shifts to $\\mu_j + \\lambda \\ge \\lambda > 0$, so $X^T X + \\lambda I \\succ 0$ is ALWAYS invertible.',
      '**Ridge ($L_2$) vs. Lasso ($L_1$):** Smooth $L_2$ sphere shrinks weights without hitting exact zero; pointy $L_1$ diamond snaps weights to exact $0$ (sparsity).',
    ],
    miniExample:
      'Along an eigenvector with eigenvalue $\\mu_j$, Ridge scales the OLS weight by $\\frac{\\mu_j}{\\mu_j + \\lambda} < 1$ (shrunk toward $0$, never exact $0$ for finite $\\lambda$).',
    dependsOn: ['mg-ols', 'mg-eigen-sym', 'l2-norm'],
  },

  'mg-sigmoid-logistic': {
    id: 'mg-sigmoid-logistic',
    level: 1,
    title: 'Logistic Sigmoid & Self-Referential Derivative Identity',
    symbol: '$\\sigma(x) = \\frac{1}{1 + e^{-x}},\\qquad \\sigma\'(x) = \\sigma(x)\\big(1 - \\sigma(x)\\big)$',
    definition:
      'The **logistic sigmoid** squashes any real number $x \\in (-\\infty, \\infty)$ into a probability in $(0, 1)$. Its superpower is that its slope $\\sigma\'(x)$ depends **only** on its own output value $\\sigma(x)$ — you never need to solve for $x$!',
    formulaOrRules: [
      '**Exact Derivative Identity:** $\\sigma\'(x) = \\frac{e^{-x}}{(1+e^{-x})^2} = \\sigma(x)\\big(1 - \\sigma(x)\\big)$.',
      '**Strict Slope Bounds:** Since $p(1-p)$ peaks at $p = 0.5$, $0 < \\sigma\'(x) \\le 0.25$ for every $x \\in \\mathbb{R}$.',
      '**Zero-Log Shortcut:** Given $\\sigma(x) = p$, plug straight into $p(1 - p)$ — never invert $x = \\ln\\frac{p}{1-p}$.',
    ],
    miniExample:
      'If $\\sigma(x) = 0.4$, then $\\sigma\'(x) = 0.4 \\times (1 - 0.4) = 0.4 \\times 0.6 = 0.24$.',
    dependsOn: ['mg-deriv-opt'],
  },

  'mg-naive-bayes': {
    id: 'mg-naive-bayes',
    level: 1,
    title: 'Bayes (MAP) Classifier & Naive Bayes Parameter Counting',
    symbol: '$\\hat{y} = \\arg\\max_i P(C_i)P(x\\mid C_i),\\quad (C-1) + C\\sum_{j=1}^K (V_j - 1)$',
    definition:
      'A **Bayes (MAP) classifier** predicts the class with the highest posterior $P(C_i \\mid x) \\propto P(C_i)P(x \\mid C_i)$; its error rate at $x$ is the smaller posterior. **Naive Bayes** assumes features are conditionally independent given $Y$, slashing parameter count from exponential to linear.',
    formulaOrRules: [
      '**Binary Bayes Error at $x$:** Compute joint masses $J_1 = P(C_1)P(x\\mid C_1)$ and $J_2 = P(C_2)P(x\\mid C_2)$; then $P(\\text{error} \\mid x) = \\frac{\\min(J_1, J_2)}{J_1 + J_2} \\le 0.5$.',
      '**Naive Bayes Factorization:** $P(Y, X_1, \\dots, X_K) = P(Y)\\prod_{j=1}^K P(X_j \\mid Y)$.',
      '**Independent Parameter Count:** $(C - 1)$ free class priors plus $C(V_j - 1)$ free likelihoods per feature $X_j$ (for $C=2$ classes and $K$ binary features: $1 + 2K = 2K + 1$).',
    ],
    miniExample:
      'For $J_1 = \\frac{1}{3}\\cdot\\frac{3}{4} = \\frac{3}{12}$ and $J_2 = \\frac{2}{3}\\cdot\\frac{1}{4} = \\frac{2}{12}$, Bayes predicts $C_1$ with error $\\frac{2}{3+2} = 0.40$.',
    dependsOn: ['mg-prob-bayes'],
  },

  'mg-conf-matrix': {
    id: 'mg-conf-matrix',
    level: 1,
    title: 'Confusion Matrix, Sensitivity (TPR), FPR & Precision (PPV)',
    symbol: '$\\text{TPR} = P(+ \\mid D),\\; \\text{FPR} = P(+ \\mid \\neg D),\\; \\text{Precision} = P(D \\mid +)$',
    definition:
      'Diagnostic tests and binary classifiers share the exact same $2 \\times 2$ probability table. **Sensitivity (Recall / TPR)** measures how often sick people test positive; **FPR** measures false alarms on healthy people; **Precision (PPV)** flips the conditioning to ask: given a positive test, what is the chance of true disease?',
    formulaOrRules: [
      '**Metric Dictionary:** Prevalence $= P(D)$, Sensitivity/TPR $= P(+ \\mid D) = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}$, FPR $= P(+ \\mid \\neg D) = \\frac{\\text{FP}}{\\text{FP}+\\text{TN}}$.',
      '**Bayes = Precision:** $P(D \\mid +) = \\frac{P(D)\\,\\text{TPR}}{P(D)\\,\\text{TPR} + (1 - P(D))\\,\\text{FPR}} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}$.',
      '**1,000-Person Sanity Check:** Turn percentages into counts out of $1{,}000$ to build TP, FN, FP, TN without formula slips.',
    ],
    miniExample:
      'Prevalence $30\\%$, TPR $80\\%$, FPR $10\\%$ on $1000$ people: $\\text{TP} = 240$, $\\text{FP} = 70 \\implies \\text{Precision} = \\frac{240}{240+70} = \\frac{24}{31} \\approx 0.77$.',
    dependsOn: ['mg-prob-bayes'],
  },

  'mg-hyperplane-margin': {
    id: 'mg-hyperplane-margin',
    level: 1,
    title: 'Linear Classifier (wᵀx + b), Perceptron Update & Distance to Line',
    symbol: '$f(x) = w^T x + b,\\quad d(x_0, H) = \\frac{|w^T x_0 + b|}{\\|w\\|_2}$',
    definition:
      'A **linear classifier** separates space with a flat hyperplane $w^T x + b = 0$ whose normal vector $w$ points strictly perpendicular to the boundary. The **Perceptron** nudges $(w, b)$ toward any misclassified point $(x_n, y_n)$ via $w \\leftarrow w + y_n x_n,\\; b \\leftarrow b + y_n$.',
    formulaOrRules: [
      '**Perpendicular Distance to Hyperplane:** Distance from point $x_0$ to $w^T x + b = 0$ is $\\frac{|w^T x_0 + b|}{\\|w\\|_2}$.',
      '**Perceptron Score Jump:** Substituting $w_{\\text{new}} = w + y_n x_n,\\; b_{\\text{new}} = b + y_n$ gives $y_n f_{\\text{new}}(x_n) = y_n f(x_n) + \\|x_n\\|_2^2 + 1$.',
      '**Two Crucial Edge Cases:** Even at $x_n = \\mathbf{0}$, the bias update adds $+1$ (strictly increasing the score); yet a single step need NOT flip the sign if $f(x_n)$ started at $-100$.',
    ],
    miniExample:
      'For $y_n = +1$ and $x_n = [1, 2]^T$ ($\\|x_n\\|_2^2 = 5$), one Perceptron update raises $f(x_n)$ by exactly $5 + 1 = +6$.',
    dependsOn: ['dot-product', 'l2-norm'],
  },

  'mg-convex-voronoi': {
    id: 'mg-convex-voronoi',
    level: 1,
    title: 'Convex Combinations, Half-Spaces & Voronoi Cells',
    symbol: '$x_\\theta = \\theta x_1 + (1 - \\theta)x_2 \\; (0 \\le \\theta \\le 1)$',
    definition:
      'A **convex combination** $\\theta x_1 + (1 - \\theta)x_2$ ($0 \\le \\theta \\le 1$) traces the straight line segment connecting $x_1$ and $x_2$ (with $\\theta = 0.5$ giving the exact midpoint). A set is **convex** if it contains the entire segment between any two of its points.',
    formulaOrRules: [
      '**Half-Space Rule:** Every linear inequality $a^T x \\le c$ defines a flat half-space, which is convex.',
      '**Intersection Preserves Convexity:** Intersecting any number of half-spaces ALWAYS produces a convex polygon/polytope (a **Voronoi cell**).',
      '**Membership Proof Shortcut:** If $x_1, x_2$ both satisfy $a^T x \\le c$, multiplying by $\\theta$ and $(1 - \\theta)$ and adding proves $a^T(\\theta x_1 + (1-\\theta)x_2) \\le c$ automatically!',
    ],
    miniExample:
      'For $x_1 = [1, 1]^T$ and $x_2 = [-1, 1]^T$, setting $\\theta = 0.5$ gives their midpoint $[0, 1]^T$, which must lie inside any convex set containing $x_1$ and $x_2$.',
    dependsOn: ['dot-product', 'l2-norm', 'scalar-mult'],
  },

  'mg-cv-loocv': {
    id: 'mg-cv-loocv',
    level: 1,
    title: 'Held-Out Test Set & Leave-One-Out Cross-Validation (LOOCV)',
    symbol: '$N_{\\text{CV}} = N_{\\text{total}} - N_{\\text{test}},\\quad k_{\\text{LOOCV}} = N_{\\text{CV}}$',
    definition:
      'In proper ML evaluation, a **held-out test set** is locked away untouched during model selection. **Cross-validation ($k$-fold CV)** runs strictly on the remaining pool $N_{\\text{CV}}$, and **LOOCV** sets $k = N_{\\text{CV}}$ so every single pool sample serves once as the lone validation point.',
    formulaOrRules: [
      '**Step 1 (Exclude Test Set):** Always subtract $N_{\\text{test}}$ first: $N_{\\text{CV}} = N_{\\text{total}} - N_{\\text{test}}$.',
      '**Step 2 (Number of Splits vs. Training Size):** LOOCV creates exactly **$N_{\\text{CV}}$ validation splits**; in each split, the model trains on $N_{\\text{CV}} - 1$ samples and validates on $1$ sample.',
      '**Classic Trap:** Do NOT confuse training-fold size ($N_{\\text{CV}} - 1$) with number of validation splits ($N_{\\text{CV}}$)!',
    ],
    miniExample:
      'With $1{,}000$ total samples and $100$ held-out test samples, $N_{\\text{CV}} = 900 \\implies$ LOOCV runs $900$ splits (each training on $899$ points).',
    dependsOn: ['set-notation'],
  },

  'mg-mlp-params': {
    id: 'mg-mlp-params',
    level: 1,
    title: 'Fully Connected MLP Architecture & Learnable Weight Counting',
    symbol: '$\\text{Params (no bias)} = \\sum_{\\ell=1}^{L} n_{\\ell-1}\\,n_\\ell$',
    definition:
      'A **fully connected Multi-Layer Perceptron (MLP)** with layer widths $n_0 - n_1 - \\dots - n_L$ connects every neuron in layer $\\ell - 1$ to every neuron in layer $\\ell$ via a weight matrix $W^{(\\ell)} \\in \\mathbb{R}^{n_\\ell \\times n_{\\ell-1}}$ containing $n_{\\ell-1} \\cdot n_\\ell$ learnable weights.',
    formulaOrRules: [
      '**No Bias Terms:** Total learnable parameters $= \\sum_{\\ell=1}^L n_{\\ell-1} n_\\ell$ (slide a 2-element window across layer sizes and sum products!).',
      '**With Bias Terms:** Add $+ n_\\ell$ for every non-input layer ($\\ell = 1, \\dots, L$); NEVER add biases to the input layer $n_0$.',
      '**Read the Stem Flag:** Check bold qualifiers like **"with no bias terms"** before adding $+ n_\\ell$!',
    ],
    miniExample:
      'Architecture $30 - 4 - 3 - 1$ (no biases): $(30 \\times 4) + (4 \\times 3) + (3 \\times 1) = 120 + 12 + 3 = 135$ parameters.',
    dependsOn: ['vec-rn'],
  },

  'mg-relu-piecewise': {
    id: 'mg-relu-piecewise',
    level: 1,
    title: 'ReLU Activation: Piecewise Continuity vs. Corner Kink',
    symbol: '$\\text{ReLU}(x) = \\max(x, 0) = \\begin{cases} 0, & x < 0 \\\\ x, & x \\ge 0 \\end{cases}$',
    definition:
      'The **Rectified Linear Unit (ReLU)** zeroes out negative inputs and passes positive inputs unchanged. Visually it is a flat ray at $y = 0$ joined to the $45^\\circ$ line $y = x$ at a sharp corner at $(0, 0)$ — unbroken (continuous) everywhere, but non-differentiable at $x = 0$.',
    formulaOrRules: [
      '**Continuous Everywhere:** $\\lim_{x \\to 0^-} 0 = 0 = f(0) = \\lim_{x \\to 0^+} x$, and linear on each side.',
      '**Not Differentiable at $x = 0$:** Left slope $f\'_-(0) = 0 \\neq 1 = f\'_+(0)$ (sharp kink!).',
      '**Non-Decreasing, NOT Strictly Increasing:** Flat ($0$) across $(-\\infty, 0]$, so $f(-2) = f(-1) = 0$.',
    ],
    miniExample:
      'At $x = 0$: LHL $= 0 =$ RHL $= f(0)$ (continuous ✓), while LHD $= 0 \\neq 1 =$ RHD (differentiable ✗).',
    dependsOn: ['mg-deriv-opt', 'mg-ga-monotonicity'],
  },

  'mg-linkage-mst': {
    id: 'mg-linkage-mst',
    level: 1,
    title: 'Agglomerative Linkage (Single / Complete) & Kruskal’s MST Equivalence',
    symbol: '$D_S = \\min d(x,y),\\quad D_C = \\max d(x,y)$',
    definition:
      '**Agglomerative hierarchical clustering** starts with $n$ singleton clusters and performs $n - 1$ greedy merges of the two closest clusters. **Single-Linkage** measures the shortest bridge ($\\min$), **Complete-Linkage** measures the farthest pair ($\\max$), and Single-Linkage executes **Kruskal’s MST** edge-by-edge.',
    formulaOrRules: [
      '**Single-Linkage ($\\min$):** $D_S(C_1, C_2) = \\min_{x \\in C_1, y \\in C_2} d(x, y)$ — identical to Kruskal’s MST (final merge height $h_S =$ heaviest MST edge).',
      '**Complete-Linkage ($\\max$):** $D_C(C_1, C_2) = \\max_{x \\in C_1, y \\in C_2} d(x, y)$ — update merged rows via element-wise $\\max$ (never rely on MST order!).',
      '**Zero Inversions:** Single, Complete, and Average linkage are strictly monotonic ($h_1 \\le h_2 \\le \\dots \\le h_{n-1}$); only Centroid/Median linkage can invert.',
    ],
    miniExample:
      'If $d(A,C) = 5$ and $d(B,C) = 4$, then $D_S(\\{A,B\\}, C) = \\min(5,4) = 4$ while $D_C(\\{A,B\\}, C) = \\max(5,4) = 5$.',
    dependsOn: ['mg-l1-metric', 'set-notation'],
  },

  'mg-rayleigh': {
    id: 'mg-rayleigh',
    level: 1,
    title: 'Rayleigh Quotient Theorem (Spectral Optimization)',
    symbol: '$\\max_{\\|u\\|_2 = 1} u^T A u = \\lambda_{\\max}(A) \\quad (A^T = A)$',
    definition:
      'For any real symmetric matrix $A$, the **Rayleigh quotient** $\\frac{u^T A u}{u^T u}$ is always sandwiched between the smallest and largest eigenvalues of $A$. Maximizing $u^T A u$ over all unit vectors ($u^T u = 1$) equals $\\lambda_{\\max}(A)$ instantly — achieved along the top unit eigenvector.',
    formulaOrRules: [
      '**Spectral Proof in 1 Line:** Expand $u = \\sum c_i q_i$ in $A$’s orthonormal eigenbasis ($\\sum c_i^2 = 1$); then $u^T A u = \\sum \\lambda_i c_i^2 \\le \\lambda_{\\max}(A)$.',
      '**Two-Sided Bound:** $\\lambda_{\\min}(A) \\le u^T A u \\le \\lambda_{\\max}(A)$ for every unit vector $\\|u\\|_2 = 1$.',
      '**Three GATE Disguises:** PCA variance ($A = S$), Centering matrix ($A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$), and generalized Fisher LDA ($\\frac{u^T S_B u}{u^T S_W u}$).',
    ],
    miniExample:
      'If symmetric $S$ has eigenvalues $\\lambda_1 = 100, \\lambda_2 = 1, \\lambda_3 = 0.01$, then $\\max_{\\|u\\|_2=1} u^T S u = 100$ directly.',
    dependsOn: ['mg-eigen-sym', 'orthonormal-basis', 'dot-product'],
  },

  'mg-centering-proj': {
    id: 'mg-centering-proj',
    level: 1,
    title: 'Data-Centering Matrix M = Iₙ − (1/n)11ᵀ (Orthogonal Projection)',
    symbol: '$M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T,\\quad M^T = M = M^2$',
    definition:
      'Multiplying a vector $x \\in \\mathbb{R}^n$ by the **centering matrix** $M$ subtracts the sample mean $\\bar{x}$ from every entry. Because centering an already-centered vector does nothing, $M$ is an **orthogonal projection** ($M^T = M$ and $M^2 = M$, NOT $M^2 = I_n$!).',
    formulaOrRules: [
      '**Exact Algebra:** $\\mathbf{1}^T \\mathbf{1} = n \\implies \\left(\\frac{1}{n}\\mathbf{1}\\mathbf{1}^T\\right)^2 = \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\implies M^2 = M$.',
      '**Eigenvalues & Trace:** $M\\mathbf{1} = \\mathbf{0}$ ($\\lambda = 0$, mult. $1$) and $Mv = v$ for all $v \\perp \\mathbf{1}$ ($\\lambda = 1$, mult. $n - 1$). Thus $\\text{tr}(M) = n - 1$.',
      '**Quadratic Form:** For $x^T x = 1$, $x^T M x = 1 - \\frac{1}{n}(\\sum x_i)^2 \\le 1$, attaining $1$ whenever $n \\ge 2$ (e.g., $x = [\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0, \\dots]^T$).',
    ],
    miniExample:
      'For $n = 4$: $\\text{tr}(M) = 4 - 1 = 3$, eigenvalues are $\\{1, 1, 1, 0\\}$, $M^2 = M$, and $\\max_{x^T x=1} x^T M x = 1$.',
    dependsOn: ['mg-eigen-sym', 'dot-product'],
  },

  'mg-bayes-net': {
    id: 'mg-bayes-net',
    level: 1,
    title: 'Bayesian Network DAG Factorization & Full Joint Product',
    symbol: '$P(X_1, \\dots, X_n) = \\prod_{i=1}^n P(X_i \\mid \\text{Pa}(X_i))$',
    definition:
      'A **Bayesian Network** encodes a joint probability distribution on a Directed Acyclic Graph (DAG): every variable $X_i$ depends directly only on its **parents** $\\text{Pa}(X_i)$ via its Conditional Probability Table (CPT). To evaluate a **complete** assignment, just multiply one CPT entry per node!',
    formulaOrRules: [
      '**Reading the DAG from Factors:** A factor $P(W \\mid U, V)$ means directed arrows $U \\to W$ and $V \\to W$; a bare $P(U)$ means $U$ is a root (no parents).',
      '**Full Joint Evaluation (No Summing Needed):** When every variable in the network is fixed (e.g., $U=1, V=1, W=1, Z=1$), multiply the matching CPT numbers straight across.',
      '**Complement Check:** For binary nodes, $P(X_i = 0 \\mid \\text{Pa}) = 1 - P(X_i = 1 \\mid \\text{Pa})$.',
    ],
    miniExample:
      'For $P(U)P(V)P(W\\mid U,V)P(Z\\mid W)$ at $(1,1,1,1)$: $0.5 \\times 0.5 \\times 1.0 \\times 0.5 = 0.125$.',
    dependsOn: ['mg-prob-bayes'],
  },

  'mg-poisson-clt': {
    id: 'mg-poisson-clt',
    level: 1,
    title: 'Poisson Additivity & Central Limit Theorem (Disguised Limits)',
    symbol: '$S_n \\sim \\text{Poisson}(n) = \\sum_{i=1}^n X_i \\implies \\lim_{n\\to\\infty} P(S_n \\le n) = \\Phi(0) = 0.5$',
    definition:
      'A $\\text{Poisson}(n)$ variable has PMF $\\frac{e^{-n} n^k}{k!}$ and equals the sum of $n$ i.i.d. $\\text{Poisson}(1)$ variables (mean $1$, variance $1$). By the **Central Limit Theorem (CLT)**, standardizing any i.i.d. sum $S_n$ approaches a symmetric Standard Normal $\\mathcal{N}(0, 1)$, slicing exactly $0.5$ probability at the mean!',
    formulaOrRules: [
      '**Spot the Hidden CDF:** $\\sum_{k=0}^n \\frac{e^{-n} n^k}{k!} = P(S_n \\le n)$ where $S_n \\sim \\text{Poisson}(n)$ has $\\mathbb{E}[S_n] = n$ and $\\text{SD}(S_n) = \\sqrt{n}$.',
      '**CLT Standardization:** $Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$ as $n \\to \\infty$.',
      '**Upper Limit Check:** Summing $k = 0 \\to \\infty$ gives $1$; stopping right at the mean $k = n$ gives $\\Phi(0) = 0.5$.',
    ],
    miniExample:
      '$\\lim_{n\\to\\infty} P(\\text{Poisson}(n) \\le n) = \\lim_{n\\to\\infty} P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) = \\Phi(0) = 0.5$.',
    dependsOn: ['mg-exp-var', 'mg-prob-bayes'],
  },

  'mg-tower-corr': {
    id: 'mg-tower-corr',
    level: 1,
    title: 'Tower Rule (Iterated Expectation), Odd Symmetry & Pearson Correlation',
    symbol: '$\\mathbb{E}[XY] = \\mathbb{E}\\big[X\\,\\mathbb{E}[Y \\mid X]\\big],\\qquad \\rho(X,Y) = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}$',
    definition:
      'The **Tower Rule** computes $\\mathbb{E}[XY]$ in two clean steps: average $Y$ first given $X$ (pulling $X$ outside as a known constant), then average over $X$. **Pearson correlation $\\rho$** measures only *linear* trend — so a symmetric nonlinear curve like $Y \\approx X^2$ can have $\\rho = 0$ even while strongly dependent!',
    formulaOrRules: [
      '**Covariance & Correlation:** $\\text{Cov}(X, Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y]$; if $\\text{Cov}(X, Y) = 0$ (with $\\sigma_X, \\sigma_Y > 0$), then $\\rho(X, Y) = 0$.',
      '**Odd-Function Integral Kill:** Whenever $f(-x) = -f(x)$ (e.g., $x$ or $x^3$) over a symmetric interval $[-a, a]$, $\\int_{-a}^a f(x)\\,dx = 0$ automatically!',
      '**Uncorrelated $\\neq$ Independent:** Independence forces $\\rho = 0$, but $\\rho = 0$ does NOT imply independence.',
    ],
    miniExample:
      'If $X \\sim U(-1,1)$ ($\\mathbb{E}[X]=0$) and $\\mathbb{E}[Y\\mid X] = X^2$, then $\\mathbb{E}[XY] = \\mathbb{E}[X^3] = 0 \\implies \\rho(X, Y) = 0$.',
    dependsOn: ['mg-exp-var', 'mg-prob-bayes'],
  },

  'mg-ga-di-linear': {
    id: 'mg-ga-di-linear',
    level: 1,
    title: 'Linear Row-Difference Cancellation & Cryptarithmetic Sieves',
    symbol: '$R_Y - R_X = \\Delta P_A \\cdot r_A \\quad | \\quad \\text{Bounds} \\to \\text{Parity} \\to \\text{Distinctness}$',
    definition:
      'In multi-variable Data Interpretation comparisons, subtracting two rows cancels every column with identical holdings — isolating one unknown rate instantly. In digit puzzles (cryptarithmetic), stacking **magnitude bounds**, **parity**, and **distinct-digit** constraints collapses hundreds of candidates to $1$.',
    formulaOrRules: [
      '**Row Subtraction:** If two portfolios differ only in Fund A by $\\Delta P_A$, then $\\Delta\\text{Return} = \\Delta P_A \\cdot r_A$ (unknown rates $r_B, r_C$ vanish!).',
      '**3-Sieve Cryptarithmetic Order:** (1) Bound size from digit count (e.g., $n^2 + (n+1)^2 \\le 999 \\implies n \\le 21$), (2) Apply parity (odd/even units digit), (3) Enforce distinct digits (forcing carry across $9 \\to 0$ when consecutive tens digits must differ!).',
      '**Final Verification:** Always plug back into the full equation to verify every single digit is distinct.',
    ],
    miniExample:
      'Extra $\\text{Rs. } 10{,}000$ in Fund A yielding $\\text{Rs. } 500$ more gives $r_A = 500/10{,}000 = 5\\%$ without knowing Funds B or C.',
    dependsOn: ['mg-ga-mod-count'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED ML & BAYESIAN NETWORK METHODS
  // =========================================================================
  'mg-lda': {
    id: 'mg-lda',
    level: 2,
    title: 'Fisher’s Linear Discriminant Analysis (LDA) & Generalized Eigenvalue',
    symbol: '$\\max_{u \\neq 0} \\frac{u^T S_B u}{u^T S_W u} \\implies S_W^{-1} S_B u^* = \\lambda u^*$',
    definition:
      '**Fisher’s LDA** finds a projection direction $u$ that maximizes the ratio of **between-class scatter** ($u^T S_B u$, class means far apart) to **within-class scatter** ($u^T S_W u$, each class tightly clustered). Setting the quotient-rule gradient to zero yields a generalized eigenvalue equation.',
    formulaOrRules: [
      '**Matrix Gradient Identity:** For any real symmetric $A$, $\\nabla_u(u^T A u) = 2Au$.',
      '**Quotient Rule Shortcut:** $\\nabla_u\\frac{u^T S_B u}{u^T S_W u} = 0 \\implies S_B u^* = \\lambda S_W u^*$ where $\\lambda = J(u^*)$.',
      '**Invertible $S_W$:** Left-multiplying by $S_W^{-1}$ gives the standard eigen-equation $S_W^{-1} S_B u^* = \\lambda u^*$ (contrast with PCA, which uses $S_T = S_B + S_W$!).',
    ],
    miniExample:
      'Denominator matrix $S_W$ always enters inverted on the left: $S_W^{-1} S_B u^* = \\lambda u^*$, maximized at the largest eigenvalue $\\lambda_{\\max}$.',
    dependsOn: ['mg-rayleigh', 'mg-deriv-opt', 'mg-eigen-sym'],
  },

  'mg-svm-margin': {
    id: 'mg-svm-margin',
    level: 2,
    title: 'Hard-Margin SVM, Support Vectors & Maximum Margin Width',
    symbol: '$\\min \\frac{1}{2}\\|w\\|_2^2 \\;\\text{s.t.}\\; y_i(w^T x_i + b) \\ge 1, \\quad \\text{Width} = \\frac{2}{\\|w\\|_2}$',
    definition:
      'A **Hard-Margin Linear SVM** places the widest possible empty "street" between Class $+1$ and Class $-1$. Only the boundary points touching the street gutters ($y_i(w^T x_i + b) = 1$) are **support vectors**; points strictly behind the gutters ($> 1$) can be deleted without changing $(w^*, b^*)$.',
    formulaOrRules: [
      '**Canonical Scaling Rule:** Fix the two gutters at $w^T x + b = +1$ and $w^T x + b = -1$. Then full street width $= \\frac{2}{\\|w\\|_2}$ and half-margin $= \\frac{1}{\\|w\\|_2}$.',
      '**Support Vector Test:** Plug every point into $y_i(w^{*T} x_i + b^*)$: equals $1 \\implies$ support vector; strictly $> 1 \\implies$ NOT a support vector ($\\alpha_i = 0$).',
      '**2D Geometric Shortcut:** The optimal street sits halfway between the closest boundary segments of the two classes’ convex hulls.',
    ],
    miniExample:
      'Separator $x_1 + x_2 - 1 = 0$ has $w = [1, 1]^T$, $\\|w\\|_2 = \\sqrt{2}$, so full margin width $= 2/\\sqrt{2} = \\sqrt{2}$ (half-margin $= 1/\\sqrt{2}$).',
    dependsOn: ['mg-hyperplane-margin', 'l2-norm'],
  },

  'mg-nearest-centroid': {
    id: 'mg-nearest-centroid',
    level: 2,
    title: 'Nearest-Centroid Classifier & Quadratic Norm Cancellation',
    symbol: '$\\|\\mu_1 - x\\|_2^2 - \\|\\mu_2 - x\\|_2^2 = 2(\\mu_2 - \\mu_1)^T x + (\\|\\mu_1\\|_2^2 - \\|\\mu_2\\|_2^2)$',
    definition:
      'A **Nearest-Centroid classifier** assigns $x$ to whichever class mean $\\mu_1$ or $\\mu_2$ is closer in Euclidean distance. Even though both terms look quadratic in $x$, subtracting them **cancels $\\|x\\|_2^2$ identically** — leaving a flat linear perpendicular bisector through the midpoint!',
    formulaOrRules: [
      '**Exact Cancellation:** $\\|a - x\\|_2^2 - \\|b - x\\|_2^2 = (\\|a\\|_2^2 - 2a^T x + \\|x\\|_2^2) - (\\|b\\|_2^2 - 2b^T x + \\|x\\|_2^2) = 2(b - a)^T x + \\|a\\|_2^2 - \\|b\\|_2^2$.',
      '**Linear Form:** $f(x) = w^T x + b$ with normal $w = 2(\\mu_{\\text{green}} - \\mu_{\\text{red}})$ perpendicular to the boundary.',
      '**Midpoint Zero Check:** At $m = \\frac{\\mu_1 + \\mu_2}{2}$, distances to both centroids are equal, so $f(m) = 0$ always!',
    ],
    miniExample:
      'For $\\mu_1 = [0, 0]^T$ and $\\mu_2 = [2, 0]^T$, $f(x) = \\|x\\|^2 - \\|[2,0]^T - x\\|^2 = 4x_1 - 4 = 0$ is the vertical line $x_1 = 1$ through midpoint $[1, 0]^T$.',
    dependsOn: ['mg-hyperplane-margin', 'mg-convex-voronoi'],
  },

  'mg-kmeans-voronoi': {
    id: 'mg-kmeans-voronoi',
    level: 2,
    title: 'k-Means Clustering & Voronoi Cell Convexity Theorem',
    symbol: '$\\|x - \\mu_j\\|_2^2 \\le \\|x - \\mu_m\\|_2^2 \\iff 2(\\mu_m - \\mu_j)^T x \\le \\|\\mu_m\\|_2^2 - \\|\\mu_j\\|_2^2$',
    definition:
      'At convergence of Euclidean **k-Means**, each cluster $C_j$ is the **Voronoi cell** of points closer to centroid $\\mu_j$ than to any rival centroid $\\mu_m$. Expanding the squared distances cancels $\\|x\\|_2^2$, proving every k-Means cluster is an intersection of half-spaces — hence ALWAYS **convex**!',
    formulaOrRules: [
      '**Centroid-Free Membership Rule:** If $x_1, x_2 \\in C_j$, then EVERY point $\\theta x_1 + (1 - \\theta)x_2$ ($0 \\le \\theta \\le 1$) on the segment joining them MUST also belong to $C_j$!',
      '**No Centroids Needed:** Convexity holds universally regardless of where $\\mu_1, \\dots, \\mu_k$ sit.',
      '**Shape Blind Spot:** Because cells are always convex polygons, k-Means cannot separate concentric rings or curved crescents.',
    ],
    miniExample:
      'If $[1, 1]^T$ and $[-1, 1]^T$ both lie in Cluster 3, their midpoint $[0, 1]^T = 0.5[1,1]^T + 0.5[-1,1]^T$ is mathematically forced into Cluster 3.',
    dependsOn: ['mg-convex-voronoi', 'l2-norm'],
  },

  'mg-pca': {
    id: 'mg-pca',
    level: 2,
    title: 'Principal Component Analysis (PCA): Max Variance & Orthogonal Axes',
    symbol: '$S = \\frac{1}{n}\\sum_{j=1}^n x^{(j)}(x^{(j)})^T,\\quad \\max_{\\|u\\|_2=1} u^T S u = \\lambda_1,\\quad v_i^T v_j = 0$',
    definition:
      '**PCA** rotates centered data onto a new set of **orthonormal** axes (the eigenvectors $v_1, v_2, \\dots, v_d$ of the symmetric sample covariance matrix $S$). The $1^{\\text{st}}$ principal component captures the maximum possible projected variance $\\lambda_{\\max}(S)$, and EVERY pair of distinct PCs sits at an exact **$90^\\circ$ angle**.',
    formulaOrRules: [
      '**Quadratic Form Conversion:** For centered data, $\\frac{1}{n}\\sum_{j=1}^n (u^T x^{(j)})^2 = u^T S u$ (exact projected variance along unit vector $u$).',
      '**Max Variance = Top Eigenvalue:** By the Rayleigh Quotient Theorem, $\\max_{\\|u\\|_2 = 1} u^T S u = \\lambda_{\\max}(S) = \\lambda_1$.',
      '**Universal $90^\\circ$ Angle:** Because $S^T = S$, distinct PCs satisfy $v_i^T v_j = 0 \\implies \\cos\\theta = 0 \\implies \\theta = 90^\\circ$ for ANY dataset and ANY $i \\neq j$!',
    ],
    miniExample:
      'With covariance eigenvalues $\\lambda_i = 100^{2-i}$, max projected variance is $\\lambda_1 = 100^{2-1} = 100$, and the angle between PC 1 and PC 10 is $90^\\circ$.',
    dependsOn: ['mg-rayleigh', 'mg-centering-proj', 'orthonormal-basis'],
  },

  'mg-dsep': {
    id: 'mg-dsep',
    level: 2,
    title: 'Bayes Net d-Separation: Chain, Fork & Collider Explaining-Away',
    symbol: '$U \\to W \\leftarrow V \\implies U \\perp V \\;\\text{ but }\\; U \\not\\perp V \\mid W$',
    definition:
      '**d-Separation** tests whether two variables in a Bayesian Network are conditionally independent given evidence set $\\mathcal{E}$ by checking if every undirected trail between them is blocked. **Chains** and **Forks** get blocked when you observe the middle node; **Colliders** do the exact opposite!',
    formulaOrRules: [
      '**Chain ($A \\to B \\to C$) & Fork ($A \\leftarrow B \\to C$):** OPEN by default; **BLOCKED** iff $B \\in \\mathcal{E}$.',
      '**Collider / V-Structure ($A \\to B \\leftarrow C$):** **BLOCKED** by default (marginal independence $A \\perp C$); **OPENED** iff $B \\in \\mathcal{E}$ OR any descendant of $B$ is in $\\mathcal{E}$ ("explaining away"!).',
      '**Spot Colliders Fast:** Look for any CPT with two parents like $P(W \\mid U, V)$ — conditioning on $W$ breaks $U \\perp V$!',
    ],
    miniExample:
      'In $P(U)P(V)P(W\\mid U,V)P(X\\mid W)P(Y\\mid W)$: $U \\perp V$ ✓, $X \\perp Y \\mid W$ ✓, $U \\perp X \\mid W$ ✓, but $U \\perp V \\mid W$ is **FALSE** (opened collider!).',
    dependsOn: ['mg-bayes-net'],
  },

  'mg-bn-inference': {
    id: 'mg-bn-inference',
    level: 2,
    title: 'Exact (Variable Elimination) vs. Approximate (Sampling) Inference',
    symbol: '$P(Q \\mid E=e) = \\alpha \\sum_H P(Q, H, E=e)$',
    definition:
      'Computing posterior queries $P(Q \\mid E = e)$ in a Bayesian Network splits into two families: **Exact** algebraic algorithms (zero randomness) and **Approximate** Monte Carlo / MCMC sampling algorithms whose estimates improve with more samples.',
    formulaOrRules: [
      '**Exact Inference (Deterministic):** Enumeration, **Variable Elimination (VE)** (pushes sums inside CPT factor products using the distributive law), and Junction Tree / Belief Propagation on trees.',
      '**Approximate Inference (Sampling):** **Rejection Sampling** (draws from prior and *discards* samples conflicting with evidence $E = e$), Likelihood Weighting, and **Gibbs Sampling** (MCMC resampling one variable at a time given its Markov Blanket).',
      '**Fast Exam Filter:** `Elimination` / `Junction Tree` = **Exact**; anything with `Sampling` = **Approximate**.',
    ],
    miniExample:
      'VE computes exact $P(Q \\mid E)$ deterministically (no sample size!); Rejection Sampling is approximate and throws away mismatched samples.',
    dependsOn: ['mg-bayes-net'],
  },
}
