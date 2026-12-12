import type { LeanPrereqNode } from '../types'

/**
 * Calculus prerequisite graph (bottom-up down to Level 0).
 * Every node is concise (exact definition + rules/formula + 1 tiny example, zero fluff)
 * and every dependsOn chain is strictly acyclic, terminating at Level 0 (dependsOn: []).
 */
export const CALC_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'calc-func-domain': {
    id: 'calc-func-domain',
    level: 0,
    title: 'Function Notation f: A → B, Domain, Codomain & |x|',
    symbol: '$f: A \\to B,\\; |x|$',
    definition:
      'Writing $f: A \\to B$ means **$f$ is a rule taking every valid input $x$ from set $A$ (domain) and producing exactly one output $f(x)$ inside target set $B$ (codomain)**. The **absolute value** $|x|$ strips any minus sign: $|x| = x$ if $x \\ge 0$, and $|x| = -x$ if $x < 0$.',
    formulaOrRules: [
      'Read "$x \\in \\mathbb{R}$" as "$x$ is any real number on the number line $(-\\infty, \\infty)$."',
      'Always read the codomain $B$ carefully — e.g., $g: \\mathbb{R} \\to (1, \\infty)$ guarantees $g(x) > 1 > 0$ for EVERY $x$ (so $g(x)$ can NEVER be $0$!).',
      'Absolute value split: $|u| = u$ when $u > 0$, and $|u| = -u$ when $u < 0$ (never drop $|\\cdot|$ without checking the sign of $u$!).',
    ],
    miniExample:
      'If $g: \\mathbb{R} \\to (1, \\infty)$, then $g(c) > 1 \\neq 0$ at every $c \\in \\mathbb{R}$. For $u = 10w$ at $w = 10 > 0$, $|10w| = 10w$.',
    dependsOn: [],
  },

  'calc-intervals': {
    id: 'calc-intervals',
    level: 0,
    title: 'Open (a, b), Closed [a, b] & Half-Open (a, b] Intervals',
    symbol: '$[a, b],\\; (a, b),\\; (a, b]$',
    definition:
      'Interval brackets tell you whether boundary endpoints belong to the domain: a **square bracket** `[` or `]` **includes** the endpoint, whereas a **round parenthesis** `(` or `)` **excludes** it.',
    formulaOrRules: [
      '**Closed $[a, b]$:** $a \\le x \\le b$ — BOTH $a$ and $b$ are inside the domain (you MUST test $f(a)$ and $f(b)$ for global extrema!).',
      '**Open $(a, b)$:** $a < x < b$ — neither endpoint is in the domain ($\\pm\\infty$ ALWAYS gets a round parenthesis).',
      '**Half-open $(-1, 3]$:** $-1 < x \\le 3$ — $x = 3$ IS inside the domain, whereas $x = -1$ is NOT (you can only approach $-1^+$ without reaching it!).',
    ],
    miniExample:
      'On $(-1, 3]$, $f(3)$ is an actual attained value of $f$, while $f(-1)$ is excluded even if $\\lim_{x\\to -1^+} f(x)$ exists.',
    dependsOn: [],
  },

  'calc-sigma': {
    id: 'calc-sigma',
    level: 0,
    title: 'Summation Notation (Σ) & Infinite Series',
    symbol: '$\\sum_{k=m}^{\\infty} a_k = a_m + a_{m+1} + \\dots$',
    definition:
      'The big sigma $\\sum_{k=m}^{N} a_k$ means **"plug $k = m, m+1, \\dots, N$ into $a_k$ and add all the terms together."** When the top bound is $\\infty$, it is an **infinite series**, which **converges** if its running partial sums settle onto one finite real number.',
    formulaOrRules: [
      '**Always check the starting index $m$:** $\\sum_{k=0}^\\infty$ starts at $k = 0$, whereas $\\sum_{k=1}^\\infty$ starts at $k = 1$ (missing the $k = 0$ term!).',
      '**Constant Pull-Out:** Any factor not depending on the summation index pulls straight outside: $\\sum_k c \\cdot a_k = c \\sum_k a_k$.',
      '**Positive Regrouping:** If every term $a_k > 0$ and sub-series converge, you can split or regroup terms freely without changing the total sum.',
    ],
    miniExample:
      '$\\sum_{j=1}^{3} 3^{-j} = 3^{-1} + 3^{-2} + 3^{-3} = \\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27}$.',
    dependsOn: [],
  },

  'calc-exp-log': {
    id: 'calc-exp-log',
    level: 0,
    title: 'Exponentials (eˣ, aˣ) & Logarithms (ln x, log₁₀ x)',
    symbol: '$e^x,\\; \\ln(ab) = \\ln a + \\ln b,\\; \\log(a^k) = k\\log a$',
    definition:
      'Euler’s exponential $e^x$ ($e \\approx 2.718$) is always strictly positive ($e^x > 0$) and strictly increasing. Its inverse **natural log** $\\ln x = \\log_e x$ (and base-10 log $\\log_{10} x$) accepts only $x > 0$ and turns multiplication into addition and powers into front multipliers.',
    formulaOrRules: [
      '**Product & Power Laws ($a, b > 0$):** $\\ln(ab) = \\ln a + \\ln b$, $\\ln(a/b) = \\ln a - \\ln b$, and $\\log_c(a^k) = k \\cdot \\log_c(a)$.',
      '**Injectivity (One-to-One):** Since $\\log_c(u)$ is strictly increasing for $c > 1$, $\\log_c(x) = \\log_c(y) \\iff x = y$ (for $x, y > 0$).',
      '**Base-Argument Swap Identity:** For all $m, n > 0$, $n^{\\log_c m} = m^{\\log_c n}$ because taking $\\log_c$ of both sides gives $(\\log_c m)(\\log_c n)$!',
    ],
    miniExample:
      'For $m = 100, n = 10$: $10^{\\log_{10} 100} = 10^2 = 100$ and $100^{\\log_{10} 10} = 100^1 = 100$. Also $\\ln((1+x^2)\\cos x) = \\ln(1+x^2) + \\ln(\\cos x)$.',
    dependsOn: [],
  },

  'calc-parity-mono': {
    id: 'calc-parity-mono',
    level: 0,
    title: 'Even/Odd Symmetry & Strictly Monotonic / Unimodal Curves',
    symbol: '$f(-x) = \\pm f(x),\\; x_1 < x_2 \\implies f(x_1) < f(x_2)$',
    definition:
      'An **even** function satisfies $f(-x) = f(x)$ (mirror across $y$-axis); an **odd** function satisfies $f(-x) = -f(x)$ (flips upside down across $(0,0)$). A **strictly monotonic** curve moves strictly one way (never hits the same height twice), while a **unimodal** curve rises to a single peak and then falls.',
    formulaOrRules: [
      '**Even ($f(-x) = f(x)$):** Keeps only even powers ($x^0, x^2, x^4, \\dots$) — e.g., $|x|, x^2, \\cos x$; a symmetric parabola $ax^2 + bx + c$ MUST have $b = 0$.',
      '**Odd ($f(-x) = -f(x)$):** Keeps only odd powers ($x, x^3, x^5, \\dots$) and forces $f(0) = 0$ — e.g., $\\sin x, \\sinh x = \\frac{e^x - e^{-x}}{2}$.',
      '**Unimodal Level-Set Rule:** If $f$ strictly increases up to peak $c$ and strictly decreases after $c$, then $a_1 < a_2$ with $f(a_1) = f(a_2)$ forces $a_1 < c < a_2$ (never both on the same side!).',
    ],
    miniExample:
      'For $\\sinh x = \\frac{e^x - e^{-x}}{2}$, $\\sinh(-x) = \\frac{e^{-x}-e^x}{2} = -\\sinh x$ (odd!). For a hill peaking at age $50$, equal heights at $a_1 < a_2$ force $a_1 < 50 < a_2$.',
    dependsOn: [],
  },

  'calc-factorial': {
    id: 'calc-factorial',
    level: 0,
    title: 'Factorial (k!) & Quick Polynomial Root Factoring',
    symbol: '$k! = k(k-1)\\cdots 1,\\; \\sum a_i = 0 \\implies f(1) = 0$',
    definition:
      'The **factorial** $k!$ multiplies all positive integers from $1$ up to $k$ (with $0! = 1$ by convention). For polynomials, a **root** is any $r$ with $f(r) = 0$, which means $(x - r)$ divides $f(x)$ cleanly.',
    formulaOrRules: [
      '**Factorial Anchors:** $0! = 1,\\; 1! = 1,\\; 2! = 2,\\; 3! = 6,\\; 4! = 24$, and $\\frac{d^k}{dx^k}(x^k) = k!$.',
      '**Coefficient-Sum Root Shortcut:** If the coefficients of a polynomial add to $0$, then $x = 1$ is immediately a root and $(x - 1)$ factors out!',
      '**Quadratic Formula:** Roots of $Ax^2 + Bx + C = 0$ are $x = \\frac{-B \\pm \\sqrt{B^2 - 4AC}}{2A}$.',
    ],
    miniExample:
      'For $x^3 - 3x^2 + 2$: coefficients sum $1 - 3 + 2 = 0 \\implies x = 1$ is a root, factoring into $(x - 1)(x^2 - 2x - 2)$.',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
  'calc-geom-series': {
    id: 'calc-geom-series',
    level: 1,
    title: 'Infinite Geometric Series (First Term / (1 − r))',
    symbol: '$\\sum_{k=m}^{\\infty} a \\cdot r^k = \\frac{a \\cdot r^m}{1 - r} \\; (|r| < 1)$',
    definition:
      'In a **geometric series**, each term multiplies the previous term by the same constant ratio $r$. Whenever $|r| < 1$, the infinite sum collapses to exact **First Term divided by $(1 - r)$**.',
    formulaOrRules: [
      '**Convergence Gate:** Converges to a finite number **if and only if** $|r| < 1$.',
      '**Universal Formula:** Plug the **starting index** $k = m$ to find the First Term $T_{\\text{first}}$, then compute $S = \\frac{T_{\\text{first}}}{1 - r}$.',
      '**Base-$b$ Speed Identity:** Starting at $k = 1$, $\\sum_{k=1}^\\infty \\frac{1}{b^k} = \\frac{1/b}{1 - 1/b} = \\frac{1}{b - 1}$ (so $b=2 \\implies 1$, $b=3 \\implies \\frac{1}{2}$!).',
    ],
    miniExample:
      '$\\sum_{i=0}^\\infty 2^{-i} = \\frac{1}{1 - 1/2} = 2$ (starts at $i=0$), whereas $\\sum_{j=1}^\\infty 3^{-j} = \\frac{1/3}{1 - 1/3} = \\frac{1}{2}$ (starts at $j=1$).',
    dependsOn: ['calc-sigma'],
  },

  'calc-double-sum': {
    id: 'calc-double-sum',
    level: 1,
    title: 'Separable vs. Coupled Double Sums',
    symbol: '$\\sum_{i} \\sum_{j} a_i b_j = \\left(\\sum_i a_i\\right)\\left(\\sum_j b_j\\right)$',
    definition:
      'When a double sum runs over **independent constant bounds** (the inner $j$-range does NOT mention $i$) and the summand factors as $a_i \\cdot b_j$, you can pull $a_i$ outside the inner sum and split the 2D sum into the product of two 1D sums.',
    formulaOrRules: [
      '**Separable Condition:** Bounds are independent (e.g., $i = 0 \\dots \\infty$ and $j = 1 \\dots \\infty$) AND terms are non-negative / absolutely convergent.',
      '**Factorization Formula:** $\\sum_{i=m_1}^\\infty \\sum_{j=m_2}^\\infty a_i b_j = \\left(\\sum_{i=m_1}^\\infty a_i\\right)\\left(\\sum_{j=m_2}^\\infty b_j\\right)$.',
      '**Caution:** If the inner limit depends on $i$ (like $j = i$ to $\\infty$), you CANNOT factor directly — evaluate the inner $j$-sum first!',
    ],
    miniExample:
      '$\\sum_{i=0}^\\infty \\sum_{j=1}^\\infty 2^{-i} 3^{-j} = \\left(\\sum_{i=0}^\\infty 2^{-i}\\right)\\left(\\sum_{j=1}^\\infty 3^{-j}\\right) = 2 \\times \\frac{1}{2} = 1$.',
    dependsOn: ['calc-sigma', 'calc-geom-series'],
  },

  'calc-limit': {
    id: 'calc-limit',
    level: 1,
    title: 'Limit of a Function (lim), LHL & RHL',
    symbol: '$\\lim_{x \\to c} f(x) = L \\iff \\text{LHL} = \\text{RHL} = L$',
    definition:
      'A **limit** $\\lim_{x \\to c} f(x) = L$ asks which finite height $f(x)$ approaches as $x$ gets arbitrarily close to $c$ ($x \\neq c$), deliberately ignoring what sits right at $x = c$. At $+\\infty$, $\\lim_{t \\to +\\infty} f(t)$ tracks where $f(t)$ settles as $t$ grows without bound.',
    formulaOrRules: [
      '**Two-Sided Existence:** $\\lim_{x \\to c} f(x) = L$ exists iff Left-Hand Limit ($x \\to c^-$) $=$ Right-Hand Limit ($x \\to c^+$) $= L \\in \\mathbb{R}$.',
      '**Reciprocal Decay at $\\infty$:** For any constant $k$, $\\lim_{t \\to +\\infty} \\frac{k}{t} = 0$ and $\\lim_{t \\to +\\infty} \\frac{k}{t^2} = 0$.',
      '**Never freeze one $n$:** In $\\lim_{n \\to \\infty}$, EVERY occurrence of $n$ (in both summation bounds and inside terms) must grow to $\\infty$ simultaneously!',
    ],
    miniExample:
      'As $t \\to +\\infty$, $\\frac{1}{\\sqrt{1 + 1/t} + 1} \\to \\frac{1}{\\sqrt{1 + 0} + 1} = \\frac{1}{2} = 0.5$.',
    dependsOn: ['calc-func-domain', 'calc-intervals'],
  },

  'calc-indet': {
    id: 'calc-indet',
    level: 1,
    title: 'Indeterminate Forms (0/0, ∞ − ∞) & Algebraic Conjugate',
    symbol: '$(\\sqrt{A} - B)(\\sqrt{A} + B) = A - B^2$',
    definition:
      'An **indeterminate form** ($\\frac{0}{0}, \\frac{\\infty}{\\infty}, \\infty - \\infty, 0 \\cdot \\infty, 1^\\infty, 0^0, \\infty^0$) is an unresolved tug-of-war where direct substitution cannot reveal the answer. For radical $\\infty - \\infty$ differences, multiplying top and bottom by the **conjugate** erases the square root cleanly.',
    formulaOrRules: [
      '**Never guess $\\infty - \\infty = 0$!** Two growing terms can keep a constant gap forever (like $\\sqrt{t^2 + t} - t \\to 0.5$).',
      '**Conjugate Identity:** Multiply by $\\frac{\\sqrt{A} + B}{\\sqrt{A} + B} = 1$ to turn $\\sqrt{A} - B$ into $\\frac{A - B^2}{\\sqrt{A} + B}$.',
      '**Sign Law & Shortcut:** $\\sqrt{t^2} = |t| = +t$ for $t \\to +\\infty$ (and $-t$ for $t \\to -\\infty$). For $k > 0$: $\\lim_{t\\to+\\infty}(\\sqrt{k^2 t^2 + at + b} - kt) = \\frac{a}{2k}$.',
    ],
    miniExample:
      '$\\sqrt{t^2+t}-t = \\frac{(t^2+t)-t^2}{\\sqrt{t^2+t}+t} = \\frac{t}{\\sqrt{t^2+t}+t} = \\frac{1}{\\sqrt{1+1/t}+1} \\to 0.5$.',
    dependsOn: ['calc-limit'],
  },

  'calc-squeeze': {
    id: 'calc-squeeze',
    level: 1,
    title: 'Squeeze (Sandwich) Theorem',
    symbol: '$g(x) \\le f(x) \\le h(x) \\;\\wedge\\; g, h \\to L \\implies f \\to L$',
    definition:
      'If $f(x)$ is trapped between a lower fence $g(x)$ and an upper fence $h(x)$ near $c$, and both fences converge to the **exact same limit $L$**, then $f(x)$ has no room to escape and MUST also converge to $L$.',
    formulaOrRules: [
      '**Zero-Pinch Form (Most Common):** If $0 \\le |Q(x)| \\le B(x)$ and $B(x) \\to 0$, then $\\lim Q(x) = 0$ automatically!',
      '**Difference-Quotient Application:** Bounding $\\left|\\frac{f(x)-f(y)}{x-y}\\right| \\le |x-y|$ squeezes the derivative to $f\'(y) = 0$ as $x \\to y$.',
    ],
    miniExample:
      'If $0 \\le \\left|\\frac{f(x)-f(y)}{x-y}\\right| \\le |x-y|$, sending $x \\to y$ sends $|x-y| \\to 0$, squeezing $f\'(y) = 0$.',
    dependsOn: ['calc-limit'],
  },

  'calc-continuity': {
    id: 'calc-continuity',
    level: 1,
    title: 'Continuity at a Point (3-Way Handshake)',
    symbol: '$\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)$',
    definition:
      'A function $f$ is **continuous at $x = c$** when its graph passes through $c$ with no hole, no jump, and no blow-up: the left limit, right limit, and plotted dot $f(c)$ all match at the same finite real number.',
    formulaOrRules: [
      '**3-Way Check:** (1) $f(c)$ is defined and finite, (2) $\\text{LHL} = \\text{RHL}$ exists finitely, and (3) $\\text{LHL} = \\text{RHL} = f(c)$.',
      '**Automatic Continuity:** Polynomials, $e^x$, $\\sin x$, $\\cos x$, $|x|$, and $\\text{ReLU}(x)$ are continuous everywhere — on piecewise functions, you ONLY need to check the boundary seams!',
      '**Piecewise Seam Rule:** For left piece $g(x)$ and right piece $h(x)$ meeting at $c$, continuity requires $g(c) = h(c)$.',
    ],
    miniExample:
      'For $\\text{ReLU}(x)$ at $0$: $\\text{LHL} = 0$, $\\text{RHL} = 0$, and $\\text{ReLU}(0) = 0$ — all three match, so $\\text{ReLU}$ is continuous everywhere!',
    dependsOn: ['calc-limit'],
  },

  'calc-ivt': {
    id: 'calc-ivt',
    level: 1,
    title: 'Intermediate Value Theorem (IVT) — Sign-Change Root Radar',
    symbol: '$f \\in C([a,b]) \\;\\wedge\\; f(a)f(b) < 0 \\implies \\exists\\, c \\in (a,b):\\, f(c)=0$',
    definition:
      'If a continuous curve $f$ starts below zero at $a$ and finishes above zero at $b$ (or vice versa, i.e., $f(a) \\cdot f(b) < 0$), it cannot teleport — it MUST cross $y = 0$ at least once strictly inside $(a, b)$.',
    formulaOrRules: [
      '**Continuity Gate:** $f$ MUST be continuous on the entire closed interval $[a, b]$.',
      '**Opposite Signs $\\implies \\ge 1$ Root:** $f(a)f(b) < 0$ guarantees at least one root $c \\in (a, b)$.',
      '**Upgrading to Exact 1 Root:** Pair IVT ($\\ge 1$ root) with strict monotonicity ($f\'(x) > 0$ or $f\'(x) < 0$ everywhere, $\\le 1$ root) to lock in a unique root.',
    ],
    miniExample:
      'For $f(x) = x^3 - 3x^2 + 2$: $f(-1) = -2 < 0$ and $f(0) = +2 > 0$, so IVT instantly guarantees a root in $(-1, 0)$.',
    dependsOn: ['calc-continuity', 'calc-intervals'],
  },

  'calc-derivative': {
    id: 'calc-derivative',
    level: 1,
    title: 'Derivative f′(c), LHD = RHD & Smoothness vs. Kinks',
    symbol: '$f\'(c) = \\lim_{h \\to 0} \\frac{f(c+h)-f(c)}{h}$',
    definition:
      'The **derivative** $f\'(c)$ is the instantaneous tangent slope of $f$ at $x = c$. It exists if and only if the Left-Hand Derivative ($h \\to 0^-$) and Right-Hand Derivative ($h \\to 0^+$) are finite and equal.',
    formulaOrRules: [
      '**Two-Sided Slope Check:** $f\'(c)$ exists $\\iff f\'_-(c) = f\'_+(c) \\in \\mathbb{R}$.',
      '**One-Way Implication:** Differentiable at $c$ **ALWAYS** implies continuous at $c$, whereas continuous at $c$ does **NOT** imply differentiable (sharp corners like $|x|$ and $\\text{ReLU}(x)$ at $0$ break $f\'$!).',
      '**Core Power & Exp Rules:** $(x^n)\' = nx^{n-1}$, $(e^{kx})\' = ke^{kx}$, $(\\ln x)\' = 1/x$.',
    ],
    miniExample:
      'For $\\text{ReLU}(x)$ at $x = 0$: $\\text{LHD} = 0$ (flat left arm) and $\\text{RHD} = 1$ (slope-$1$ right arm). Since $0 \\neq 1$, $\\text{ReLU}\'(0)$ does NOT exist!',
    dependsOn: ['calc-limit', 'calc-continuity'],
  },

  'calc-diff-rules': {
    id: 'calc-diff-rules',
    level: 1,
    title: 'Pointwise Algebra of Derivatives (Sum, Product & Quotient Rules)',
    symbol: '$(f+g)\',\\; (fg)\',\\; (f/g)\' \\; (g(c) \\neq 0)$',
    definition:
      'If BOTH $f$ and $g$ are differentiable at a single point $c$, then their sum $f + g$ and product $f \\cdot g$ are ALWAYS differentiable at $c$, and their quotient $f / g$ is differentiable at $c$ **whenever $g(c) \\neq 0$**.',
    formulaOrRules: [
      '**Sum Rule:** $(f \\pm g)\'(c) = f\'(c) \\pm g\'(c)$ — always exists.',
      '**Product Rule:** $(f \\cdot g)\'(c) = f\'(c)g(c) + f(c)g\'(c)$ — always exists.',
      '**Quotient Rule:** $(f/g)\'(c) = \\frac{f\'(c)g(c) - f(c)g\'(c)}{[g(c)]^2}$ — valid **iff** denominator $g(c) \\neq 0$ (check $g$’s codomain!).',
    ],
    miniExample:
      'If $g: \\mathbb{R} \\to (1, \\infty)$, then $g(c) > 1 \\neq 0$ automatically, so $f(x)/g(x)$ is guaranteed differentiable at $c$.',
    dependsOn: ['calc-derivative'],
  },

  'calc-chain-rule': {
    id: 'calc-chain-rule',
    level: 1,
    title: 'Chain Rule & Partial Derivatives (∂y/∂w)',
    symbol: '$(f(g(x)))\' = f\'(g(x)) \\cdot g\'(x),\\quad \\frac{\\partial y}{\\partial w}$',
    definition:
      'The **Chain Rule** differentiates a nested composition $f(g(x))$ by multiplying the outer derivative evaluated at **$g(x)$** times the inner derivative $g\'(x)$. A **partial derivative** $\\frac{\\partial y}{\\partial w}$ simply treats every variable other than $w$ as a frozen constant.',
    formulaOrRules: [
      '**Pointwise Evaluation Trap:** $(f \\circ g)\'(c) = f\'(g(c)) \\cdot g\'(c)$ requires $f$ to be differentiable at **$g(c)$**, NOT at $c$!',
      '**Multi-Layer Path Product:** Along a computation path $w \\to z \\to h \\to y$, multiply every local link derivative: $\\frac{\\partial y}{\\partial w} = \\frac{\\partial y}{\\partial h} \\cdot \\frac{\\partial h}{\\partial z} \\cdot \\frac{\\partial z}{\\partial w}$.',
      '**Partial Rule:** For $z = au + bv$, holding $u, b, v$ constant gives $\\frac{\\partial z}{\\partial a} = u$.',
    ],
    miniExample:
      'For $f(x) = (1 + e^{-x})^{-1}$, outer derivative is $-(1+e^{-x})^{-2}$ and inner is $-e^{-x}$, giving $\\frac{e^{-x}}{(1+e^{-x})^2}$.',
    dependsOn: ['calc-derivative'],
  },

  'calc-mvt': {
    id: 'calc-mvt',
    level: 1,
    title: 'Mean Value Theorem (MVT) & Zero-Derivative Constant Rule',
    symbol: '$f(b) - f(a) = f\'(c)(b - a)$',
    definition:
      'If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there is some interior point $c \\in (a, b)$ whose tangent slope equals the average secant slope $\\frac{f(b)-f(a)}{b-a}$. This links local slope signs directly to global curve behavior.',
    formulaOrRules: [
      '**Constant Function Rule:** If $f\'(x) = 0$ for ALL $x \\in \\mathbb{R}$, then $f(b) - f(a) = 0 \\cdot (b - a) = 0$, so $f$ is identically constant!',
      '**Strict Monotonicity Rule:** If $f\'(x) > 0$ on an interval, then $x_1 < x_2 \\implies f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) > 0$ ($f$ strictly increases).',
      '**Applied to $f\'$:** If $f\'\'(x) > 0$ for all $x \\in \\mathbb{R}$, MVT applied to $f\'$ proves $f\'$ is strictly increasing everywhere!',
    ],
    miniExample:
      'Once you prove $f\'(x) = 0$ for every $x \\in \\mathbb{R}$, MVT on $[0, 1]$ immediately forces $f(1) - f(0) = 0$.',
    dependsOn: ['calc-derivative', 'calc-continuity', 'calc-intervals'],
  },

  'calc-higher-deriv': {
    id: 'calc-higher-deriv',
    level: 1,
    title: 'Higher-Order Derivatives f″(x), f⁽ⁿ⁾(x) & Derivative Cycles',
    symbol: '$f\'\'(x),\\; f^{(n)}(x)$',
    definition:
      'The notation $f^{(n)}(x)$ (with parentheses around $n$) means **differentiating $f$ exactly $n$ times** (NOT raising $f$ to the $n$-th power!). $f\'\'(x)$ measures **curvature**: positive bends upward like a cup ($\\cup$), negative bends downward like a cap ($\\cap$).',
    formulaOrRules: [
      '**Exponential Sign Cycle:** $\\frac{d^n}{dx^n}(e^x) = e^x$ always, while $\\frac{d^n}{dx^n}(e^{-x}) = (-1)^n e^{-x}$ (flips sign every derivative!).',
      '**Parity Killer at $x = 0$:** Differentiating flips Even $\\leftrightarrow$ Odd! Thus for any **Odd** function, EVERY even derivative at $0$ vanishes ($f^{(2m)}(0) = 0$); for any **Even** function, EVERY odd derivative at $0$ vanishes ($f^{(2m+1)}(0) = 0$).',
      '**Minimizing $f\'(x)$:** Treating $g(x) = f\'(x)$ as a function means its stationary point solves $g\'(x) = f\'\'(x) = 0$!',
    ],
    miniExample:
      'For $f(x) = \\frac{e^x - e^{-x}}{2}$, $f\'\'(x) = f(x)$, so $f^{(10)}(x) = f(x)$ and $f^{(10)}(0) = \\frac{1 - 1}{2} = 0$.',
    dependsOn: ['calc-derivative'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED TOOLS & EXAM WEAPONS
  // =========================================================================
  'calc-poisson-clt': {
    id: 'calc-poisson-clt',
    level: 2,
    title: 'Poisson(n) PMF & Central Limit Theorem (CLT) Mean Cutoff',
    symbol: '$\\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!} = P(S_n \\le n) \\to \\Phi(0) = 0.5$',
    definition:
      'The terms $P(S_n = k) = \\frac{e^{-n}n^k}{k!}$ ($k = 0, 1, 2, \\dots$) form the **Poisson($n$) probability distribution**, which equals the sum of $n$ independent $\\text{Poisson}(1)$ random variables $S_n = Y_1 + \\dots + Y_n$ (each with mean $\\mu = 1$ and variance $\\sigma^2 = 1$). By the **Central Limit Theorem (CLT)**, standardizing $S_n$ smooths into a symmetric bell curve $\\mathcal{N}(0, 1)$ as $n \\to \\infty$.',
    formulaOrRules: [
      '**Full sum $= 1$:** $\\sum_{k=0}^\\infty \\frac{e^{-n} n^k}{k!} = e^{-n} e^n = 1$, and consecutive ratios $\\frac{T_k}{T_{k-1}} = \\frac{n}{k}$ peak right at $k = n$ — so stopping at $k = n$ captures only the left half!',
      '**CLT Standardization:** $S_n$ has mean $n$ and std dev $\\sqrt{n}$, so $P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) \\xrightarrow{n\\to\\infty} P(Z \\le 0) = \\Phi(0) = 0.5$.',
      '**Fatal Trap:** NEVER replace the upper index $n$ with $\\infty$ while freezing $n$ inside $e^{-n}n^k$ (that falsely gives $1$!).',
    ],
    miniExample:
      'At $n = 2$, $e^{-2}(1 + 2 + 2) = 5e^{-2} \\approx 0.677$; at $n = 10$, $\\approx 0.583$; as $n \\to \\infty$, it converges cleanly to $0.5$.',
    dependsOn: ['calc-sigma', 'calc-exp-log', 'calc-factorial', 'calc-limit'],
  },

  'calc-lhopital': {
    id: 'calc-lhopital',
    level: 2,
    title: 'L’Hôpital’s Rule (0/0 & ∞/∞ Verification Tool)',
    symbol: '$\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$',
    definition:
      'Whenever a ratio genuinely hits $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, differentiating numerator and denominator **separately** gives the same limit — provided $\\lim \\frac{f\'(x)}{g\'(x)}$ exists.',
    formulaOrRules: [
      '**Gatekeeper:** Confirm genuine $0/0$ or $\\infty/\\infty$ BEFORE differentiating.',
      '**Separate Derivatives:** Take $f\'(x) / g\'(x)$ — NEVER use the quotient rule!',
      '**Speed Tip:** For composite $0/0$ limits like $\\frac{\\ln((1+x^2)\\cos x)}{x^2}$, splitting logs + Maclaurin series is faster and safer than repeated L’Hôpital.',
    ],
    miniExample:
      'For $\\lim_{x\\to 0}\\frac{\\ln(1+x^2)}{x^2}$ ($0/0$): differentiate top & bottom to get $\\lim_{x\\to 0}\\frac{2x/(1+x^2)}{2x} = 1$.',
    dependsOn: ['calc-indet', 'calc-derivative'],
  },

  'calc-piecewise-c1': {
    id: 'calc-piecewise-c1',
    level: 2,
    title: 'Smooth Piecewise C¹ Gluing (Heights + Slopes)',
    symbol: '$f_-(c) = f_+(c) \\;\\wedge\\; f\'_-(c) = f\'_+(c)$',
    definition:
      'A piecewise function built from smooth formulas (like polynomials) is continuous and differentiable everywhere ($C^1$) if and only if at **every switching seam $x = c$**, BOTH the **heights match** ($C^0$ continuity) AND the **derivatives match** (no sharp corner).',
    formulaOrRules: [
      '**2 Equations per Seam:** At each seam $x = c$, enforce (1) $f_-(c) = f_+(c)$ and (2) $f\'_-(c) = f\'_+(c)$.',
      '**Speed Order:** Check Even/Odd symmetry first (kills odd terms like $bx$!), match **slopes second** (eliminates additive constant $c$!), then match **heights last**.',
      '**Never skip height check:** Equal slopes alone allow parallel pieces with a vertical jump!',
    ],
    miniExample:
      'Gluing $ax^2 + c$ to $x$ at $x = 2$: slope match $2a(2) = 1 \\implies a = 1/4$; height match $4(1/4) + c = 2 \\implies c = 1$.',
    dependsOn: ['calc-continuity', 'calc-derivative'],
  },

  'calc-sigmoid-relu': {
    id: 'calc-sigmoid-relu',
    level: 2,
    title: 'ML Activations: Sigmoid Self-Derivative & ReLU On/Off Switch',
    symbol: '$\\sigma\'(x) = \\sigma(x)(1 - \\sigma(x)),\\quad \\text{ReLU}(z) = \\max(z, 0)$',
    definition:
      '**Sigmoid** $\\sigma(x) = \\frac{1}{1+e^{-x}}$ squashes $\\mathbb{R}$ smoothly into $(0, 1)$ and expresses its slope purely from its output. **ReLU** $\\max(z, 0)$ is continuous everywhere yet acts as a sharp on/off switch with a non-differentiable corner at $z = 0$.',
    formulaOrRules: [
      '**Sigmoid Self-Derivative:** $\\sigma\'(x) = \\sigma(x)\\big(1 - \\sigma(x)\\big) \\in (0, 0.25]$ — plug output $\\sigma(x)$ straight in without ever solving for $x$!',
      '**ReLU Smoothness:** Continuous everywhere on $\\mathbb{R}$, differentiable for all $z \\neq 0$, **NOT differentiable at $z = 0$** (LHD $= 0 \\neq$ RHD $= 1$).',
      '**Dead-ReLU Backprop Rule:** Run the numerical forward pass FIRST! If pre-activation $z < 0$, $\\text{ReLU}(z) = 0$ and $\\text{ReLU}\'(z) = 0$ (kills all upstream gradients along that path); if $z > 0$, $\\text{ReLU}\'(z) = 1$.',
    ],
    miniExample:
      'If $\\sigma(x) = 0.4$, then $\\sigma\'(x) = 0.4(0.6) = 0.24$. If $z_2 = -5 < 0$, $\\text{ReLU}(-5) = 0$ and $\\text{ReLU}\'(-5) = 0$.',
    dependsOn: ['calc-exp-log', 'calc-derivative', 'calc-chain-rule'],
  },

  'calc-holder-const': {
    id: 'calc-holder-const',
    level: 2,
    title: 'Hölder (p > 1) Zero-Derivative Constant Theorem',
    symbol: '$|f(x) - f(y)| \\le K|x - y|^p \\;(p > 1,\\; \\forall x, y) \\implies f \\text{ constant}$',
    definition:
      'If a function’s change between ANY two points $x, y \\in \\mathbb{R}$ is bounded by $K|x - y|^p$ with exponent **$p > 1$**, dividing by $|x - y|$ squeezes the derivative to $0$ everywhere — forcing $f$ to be completely flat (constant)!',
    formulaOrRules: [
      '**Step 1 (Divide by $|x - y|$ for $x \\neq y$):** $0 \\le \\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le K|x - y|^{p-1}$.',
      '**Step 2 (Squeeze as $x \\to y$):** Since $p - 1 > 0$, $K|x - y|^{p-1} \\to 0$, forcing $f\'(y) = 0$ for EVERY $y \\in \\mathbb{R}$.',
      '**Step 3 (MVT):** $f\' \\equiv 0$ on $\\mathbb{R} \\implies f(b) - f(a) = 0$ for every $a, b$! (Fails if $p = 1$, e.g. $f(x)=x$, or if $y$ is fixed at one point!)',
    ],
    miniExample:
      '$|f(x) - f(y)| \\le (x - y)^2$ ($p = 2 > 1$) for all $x, y \\in \\mathbb{R} \\implies f\'(y) = 0$ everywhere $\\implies f(1) - f(0) = 0$.',
    dependsOn: ['calc-squeeze', 'calc-derivative', 'calc-mvt'],
  },

  'calc-taylor': {
    id: 'calc-taylor',
    level: 2,
    title: 'Taylor & Maclaurin Series (Big 5 & Reverse Derivative Extraction)',
    symbol: '$f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(0)}{k!} x^k \\iff f^{(n)}(0) = n!\\,[x^n]f(x)$',
    definition:
      'A **Maclaurin series** (Taylor series centered at $0$) turns any smooth function near $x = 0$ into a polynomial whose $x^n$ coefficient equals $\\frac{f^{(n)}(0)}{n!}$. Truncating to match the denominator degree crushes $0/0$ limits in seconds.',
    formulaOrRules: [
      '**Core Expansions (near $u = 0$):** $e^u = 1 + u + \\frac{u^2}{2!} + \\dots$, $\\ln(1+u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} - \\dots$ (NO factorials!), $\\cos u = 1 - \\frac{u^2}{2!} + \\frac{u^4}{4!} - \\dots$, $\\sin u = u - \\frac{u^3}{3!} + \\dots$.',
      '**Degree Matching:** When dividing by $x^d$ as $x \\to 0$, keep terms up to $x^d$ and sweep higher powers into $O(x^{d+1})$ since $O(x^{d+1})/x^d \\to 0$.',
      '**Reverse Extraction:** $f^{(n)}(0) = n! \\cdot [x^n]f(x)$ — and if $f$ is Odd, $[x^{2m}]f(x) = 0 \\implies f^{(2m)}(0) = 0$ instantly!',
    ],
    miniExample:
      '$\\ln(1 + x^2) = x^2 + O(x^4)$ and $\\ln(\\cos x) = \\ln(1 - \\frac{x^2}{2} + O(x^4)) = -\\frac{x^2}{2} + O(x^4)$, so their sum over $x^2$ gives $1 - \\frac{1}{2} = 0.5$.',
    dependsOn: ['calc-higher-deriv', 'calc-factorial', 'calc-exp-log'],
  },

  'calc-critical': {
    id: 'calc-critical',
    level: 2,
    title: 'Stationary/Critical Points & First-Derivative Sign Chart',
    symbol: '$f\'(x^*) = 0 \\text{ or DNE};\\quad (-\\to+) \\text{ Min},\\; (+\\to-) \\text{ Max}$',
    definition:
      'A **stationary point** is an interior point where the curve flattens ($f\'(x^*) = 0$); a **critical point** also includes kinks where $f\'$ fails to exist. Tracking the sign of $f\'(x)$ on either side classifies every critical point without fail.',
    formulaOrRules: [
      '**Sign Transitions:** $f\'$ flips $- \\to +$ (falling then rising) $\\implies$ **Local Min**; flips $+ \\to -$ (rising then falling) $\\implies$ **Local Max**; same sign ($+\\to+$ or $-\\to-$) $\\implies$ **Saddle / Inflection**.',
      '**Necessary, NOT Sufficient:** Every smooth interior extremum has $f\'(x^*) = 0$, yet $f\'(x^*) = 0$ alone could be a saddle like $x^3$ at $0$.',
      '**Polynomial Speed Trick:** Factor $f\'(x)$ into linear roots — across simple roots of a positive-leading polynomial, signs alternate cleanly from right (`+`) to left!',
    ],
    miniExample:
      'For $f\'(x) = x(x - 3)(x + 1)$: signs on $(-\\infty,-1), (-1,0), (0,3), (3,\\infty)$ are `(-),(+),(-),(+)` $\\implies$ Min at $-1, 3$; Max at $0$.',
    dependsOn: ['calc-derivative', 'calc-intervals'],
  },

  'calc-second-deriv': {
    id: 'calc-second-deriv',
    level: 2,
    title: 'Second Derivative Test (Pointwise Local Min/Max)',
    symbol: '$f\'(x^*) = 0 \\;\\wedge\\; f\'\'(x^*) > 0 \\implies \\text{strict LOCAL min}$',
    definition:
      'At a stationary point $f\'(x^*) = 0$, the Degree-2 Taylor approximation is $f(x^*+h) \\approx f(x^*) + \\frac{1}{2}f\'\'(x^*)h^2$. Because $h^2 > 0$ on both sides, positive curvature $f\'\'(x^*) > 0$ bends both sides upward into a strict **local** minimum.',
    formulaOrRules: [
      '**$f\'\'(x^*) > 0$:** Strict **local minimum** (cup $\\cup$).',
      '**$f\'\'(x^*) < 0$:** Strict **local maximum** (cap $\\cap$).',
      '**$f\'\'(x^*) = 0$:** **Inconclusive** (could be a min like $x^4$, max like $-x^4$, or saddle like $x^3$).',
      '**Pointwise Scope Trap:** Checking $f\'\'(x^*) > 0$ at ONE point guarantees ONLY a **local** minimum — NEVER a global minimum (counterexample: $x^3 - 3x$ at $x^* = 1$)!',
    ],
    miniExample:
      'For $f(x) = \\frac{x^4}{4}-\\frac{2x^3}{3}-\\frac{3x^2}{2}+1$, $f\'\'(x) = 3x^2 - 4x - 3$: $f\'\'(0) = -3 < 0$ (local max) and $f\'\'(3) = +12 > 0$ (local min).',
    dependsOn: ['calc-critical', 'calc-higher-deriv', 'calc-taylor'],
  },

  'calc-evt-closed': {
    id: 'calc-evt-closed',
    level: 2,
    title: 'Extreme Value Theorem (EVT) & Closed-Interval [a, b] Candidate Table',
    symbol: '$\\text{Candidates on } [a, b] = \\{a, b\\} \\cup \\{c \\in (a, b) : f\'(c) = 0 \\text{ or DNE}\\}$',
    definition:
      'By the **Extreme Value Theorem**, every continuous function on a closed bounded interval $[a, b]$ attains both a global maximum and a global minimum — and they can ONLY sit at interior critical points OR at the boundary endpoints $a$ and $b$.',
    formulaOrRules: [
      '**Mandatory Endpoint Check:** A curve can climb higher or drop lower straight into the boundary wall with $f\'(a), f\'(b) \\neq 0$ — NEVER stop at interior $f\'(x) = 0$!',
      '**Domain Filter:** Discard any root of $f\'(x) = 0$ that falls outside $(a, b)$.',
      '**Half-Open Bracket Trap $(a, b]$:** An excluded endpoint `(` gives a limiting bound that is NEVER attained inside the domain, whereas an included endpoint `]` CAN attain or tie a global extremum!',
    ],
    miniExample:
      'On $[-8, 0]$, a cubic can have local max $f(-5) = 62.33$, yet right endpoint $f(0) = 66.5$ wins the global maximum!',
    dependsOn: ['calc-continuity', 'calc-intervals', 'calc-critical'],
  },

  'calc-convexity': {
    id: 'calc-convexity',
    level: 2,
    title: 'Strict Convexity (f″(x) > 0 ∀x) & The eˣ Quantifier Filter',
    symbol: '$f\'\'(x) > 0 \\;(\\forall x \\in \\mathbb{R}) \\implies \\#\\{x : f\'(x) = 0\\} \\le 1$',
    definition:
      'When $f\'\'(x) > 0$ for **all** $x \\in \\mathbb{R}$, $f$ is **strictly convex** and its slope $f\'(x)$ is **strictly increasing** everywhere — so $f\'(x)$ can cross zero **at most once** ($0$ or $1$ times, never $2$!).',
    formulaOrRules: [
      '**At Most One Stationary Point / Local Min:** Since $f\'$ is strictly increasing, $f\'(x) = 0$ has either $0$ or $1$ solution (and every local min on $\\mathbb{R}$ must have $f\' = 0$).',
      '**If $f\'(x^*) = 0$ Exists $\\implies$ Unique Global Min:** $f\' < 0$ for all $x < x^*$ and $f\' > 0$ for all $x > x^*$, forcing $f(x) > f(x^*)$ for every $x \\neq x^*$.',
      '**The $e^x$ Counterexample Trap:** On unbounded $\\mathbb{R}$, $f\'\'(x) > 0$ does NOT guarantee a minimum exists! Test **$f(x) = e^x$**: $f\'\' = e^x > 0$ everywhere, yet ZERO minima!',
    ],
    miniExample:
      'Test any strict-convexity MSQ option on BOTH $x^2$ (1 global min) and $e^x$ (0 minima): "at most one" survives both; "exactly one" dies on $e^x$!',
    dependsOn: ['calc-higher-deriv', 'calc-mvt', 'calc-critical'],
  },

  'calc-sgd': {
    id: 'calc-sgd',
    level: 2,
    title: 'Gradient Descent / 1-Step SGD & Absolute Error (L₁ / MAE) Loss',
    symbol: '$w_{\\text{new}} = w_i - \\eta \\left.\\frac{dL}{dw}\\right|_{w = w_i}$',
    definition:
      '**Stochastic Gradient Descent (SGD)** updates weight $w$ from a single training sample $(x, y)$ by stepping in the **opposite** direction of the loss derivative (minus sign!) scaled by the learning rate $\\eta > 0$.',
    formulaOrRules: [
      '**Plug Numerical $(x, y)$ First:** Substitute the given sample numbers $(x, y)$ into $L(w)$ BEFORE differentiating so $L(w)$ becomes a simple 1-variable function of $w$.',
      '**Watch the Exact Loss Formula:** For $L_1$/MAE loss $L(w) = |wx - y|$, check the sign of $(wx_i - y)$ first: if $wx_i > y$, $L(w) = wx - y$ has constant slope $+x$ (NOT the squared-error $2x(wx - y)$!).',
      '**Sign Sanity Check:** Always subtract $-\\eta \\cdot L\'(w_i)$ to minimize loss, and verify $L(w_{\\text{new}}) < L(w_i)$!',
    ],
    miniExample:
      'For $L(w) = |10w - 0| = 10w$ ($w > 0$) at $w_i = 10, \\eta = 0.10$: $L\'(10) = 10 \\implies w_{\\text{new}} = 10 - 0.10(10) = 9.00$.',
    dependsOn: ['calc-derivative', 'calc-chain-rule', 'calc-func-domain'],
  },
}
