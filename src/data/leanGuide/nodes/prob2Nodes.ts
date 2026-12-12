import type { LeanPrereqNode } from '../types'

/**
 * Probability & Statistics II (Expectation, Variance, Covariance, Sampling, CLT, Inference)
 * Recursive prerequisite DAG — all nodes prefixed `p2-`, acyclic, terminating at Level 0.
 */
export const PROB2_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'p2-rv-basic': {
    id: 'p2-rv-basic',
    level: 0,
    title: 'Random Variable (Discrete PMF vs. Continuous PDF)',
    symbol: '$X,\\; P(X = x),\\; f_X(x)$',
    definition:
      'A **random variable** $X$ is simply a rule that assigns a real number to each outcome of a random experiment. A **discrete** RV takes countable values with probabilities $p_X(x) = P(X = x)$ summing to $1$; a **continuous** RV lives over an interval with a density curve $f_X(x) \\ge 0$ whose total area is $1$.',
    formulaOrRules: [
      '**Discrete PMF:** $p_X(x) = P(X = x) \\ge 0$ and $\\sum_x p_X(x) = 1$.',
      '**Continuous PDF:** $f_X(x) \\ge 0$, $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$, and $P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx$.',
      'For any continuous RV, the probability at a single exact point is $0$: $P(X = c) = 0$, so $P(X \\le c) = P(X < c)$.',
    ],
    miniExample:
      'Rolling a fair die gives a discrete RV $X \\in \\{1, 2, 3, 4, 5, 6\\}$ with $P(X = k) = \\frac{1}{6}$ each. Waiting time $T \\ge 0$ is continuous with probabilities given by areas under $f_T(t)$.',
    dependsOn: [],
  },

  'p2-prob-cond': {
    id: 'p2-prob-cond',
    level: 0,
    title: 'Conditional Probability $P(A \\mid B)$ & Independence ($X \\perp Y$)',
    symbol: '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)},\\; X \\perp Y$',
    definition:
      '**Conditional probability** $P(A \\mid B)$ means **"the probability that $A$ happens, once you ALREADY know $B$ occurred"** (shrinking the universe to $B$). Two events or variables are **independent** when knowing one gives zero information about the other.',
    formulaOrRules: [
      'Read "$\\mid$" aloud as **"given that"** — NEVER swap the order! In general, $P(A \\mid B) \\neq P(B \\mid A)$.',
      'Multiplication rule: $P(A \\cap B) = P(A \\mid B)\\,P(B)$.',
      '**Independence:** $P(A \\cap B) = P(A)P(B)$, and for independent RVs $X \\perp Y$, any functions $g(X)$ and $h(Y)$ are also independent.',
    ],
    miniExample:
      'Two separate fair die rolls are independent: $P(\\text{Roll 2 is Even} \\mid \\text{Roll 1 is Even}) = \\frac{1}{2}$, unchanged by Roll 1.',
    dependsOn: [],
  },

  'p2-sigma-sum': {
    id: 'p2-sigma-sum',
    level: 0,
    title: 'Summation ($\\Sigma$) & Double-Sum ($\\Sigma\\Sigma$) Notation',
    symbol: '$\\sum_{i=1}^{n} a_i,\\; \\sum_{i=1}^{n}\\sum_{j=1}^{n} a_{ij}$',
    definition:
      'Capital Greek sigma $\\sum_{i=1}^n a_i$ is compact shorthand for adding $a_1 + a_2 + \\dots + a_n$. A **double sum** $\\sum_{i=1}^n \\sum_{j=1}^n a_{ij}$ adds all $n^2$ entries of an $n \\times n$ table (every ordered pair $(i, j)$).',
    formulaOrRules: [
      'Constants pull out: $\\sum_{i=1}^n c\\,a_i = c\\sum_{i=1}^n a_i$, and summing a constant $n$ times gives $\\sum_{i=1}^n c = n c$.',
      'Separable double sum: $\\sum_{i=1}^n \\sum_{j=1}^n u_i v_j = \\left(\\sum_{i=1}^n u_i\\right)\\left(\\sum_{j=1}^n v_j\\right)$.',
      'If $a_{ij} = d_i^2$ does not depend on $j$, then $\\sum_{i=1}^n \\sum_{j=1}^n d_i^2 = n\\sum_{i=1}^n d_i^2$.',
    ],
    miniExample:
      'For $x = (0, 2)$ ($n = 2$), $\\sum_{i=1}^2\\sum_{j=1}^2 (x_i - x_j)^2 = (0-0)^2 + (0-2)^2 + (2-0)^2 + (2-2)^2 = 0 + 4 + 4 + 0 = 8$.',
    dependsOn: [],
  },

  'p2-bernoulli': {
    id: 'p2-bernoulli',
    level: 0,
    title: 'Bernoulli($p$) & Binomial($n, p$) Distributions',
    symbol: '$X \\sim \\text{Bernoulli}(p),\\; Y \\sim \\text{Binomial}(n, p)$',
    definition:
      'A **$\\text{Bernoulli}(p)$** random variable models a single yes/no trial: it equals **$1$** (success) with probability $p$ and **$0$** (failure) with probability $1 - p$. Adding $n$ independent $\\text{Bernoulli}(p)$ trials produces a **$\\text{Binomial}(n, p)$** count.',
    formulaOrRules: [
      '**Bernoulli($p$) moments:** $E[X] = p$ and $\\text{Var}(X) = p(1 - p)$.',
      '**Binomial($n, p$) moments:** For $Y = \\sum_{i=1}^n X_i$ (i.i.d. $\\text{Bernoulli}(p)$), $E[Y] = np$ and $\\text{Var}(Y) = np(1 - p)$.',
      '**Maximum Bernoulli variance:** $p(1 - p) = \\frac{1}{4} - (p - \\frac{1}{2})^2 \\le 0.25$, peaking at $p = 0.5$.',
    ],
    miniExample:
      'If $X \\sim \\text{Bernoulli}(0.25)$, then $E[X] = 0.25$ and $\\text{Var}(X) = (0.25)(0.75) = \\frac{3}{16} = 0.1875$.',
    dependsOn: [],
  },

  'p2-uniform': {
    id: 'p2-uniform',
    level: 0,
    title: 'Continuous Uniform Distribution $\\text{Uniform}(a, b)$',
    symbol: '$X \\sim \\text{Uniform}(a, b),\\; f_X(x) = \\frac{1}{b - a}$',
    definition:
      'A **$\\text{Uniform}(a, b)$** random variable is completely flat across the interval $[a, b]$: every point inside $[a, b]$ is equally dense, with constant rectangle height $f_X(x) = \\frac{1}{b - a}$ (and $0$ outside $[a, b]$).',
    formulaOrRules: [
      '**Interval probability = length ratio:** For $[c, d] \\subseteq [a, b]$, $P(c \\le X \\le d) = \\frac{d - c}{b - a}$.',
      '**Mean (midpoint):** $E[X] = \\frac{a + b}{2}$.',
      '**Variance:** $\\text{Var}(X) = \\frac{(b - a)^2}{12}$.',
    ],
    miniExample:
      'For $X \\sim \\text{Uniform}(0, 2)$, $f_X(x) = \\frac{1}{2}$ on $[0, 2]$, $E[X] = 1$, and $P(X \\le 0.85) = \\frac{0.85}{2} = 0.425$.',
    dependsOn: [],
  },

  'p2-normal': {
    id: 'p2-normal',
    level: 0,
    title: 'Normal $\\mathcal{N}(\\mu, \\sigma^2)$, Standard Normal $Z$ & CDF $\\Phi(z)$',
    symbol: '$X \\sim \\mathcal{N}(\\mu, \\sigma^2),\\; Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1),\\; \\Phi(z)$',
    definition:
      'The **Normal (Gaussian) distribution** $\\mathcal{N}(\\mu, \\sigma^2)$ is the classic symmetric bell curve centered at mean $\\mu$ with variance $\\sigma^2$ (standard deviation $\\sigma$). Subtracting $\\mu$ and dividing by $\\sigma$ converts ANY Normal into the **Standard Normal** $Z \\sim \\mathcal{N}(0, 1)$.',
    formulaOrRules: [
      '**Convention check:** In GATE DA, $\\mathcal{N}(\\mu, \\sigma^2)$ puts **variance** $\\sigma^2$ in the second slot — so $\\mathcal{N}(0, 100)$ has $\\text{Var}(Y) = 100$ and $\\sigma = 10$!',
      '**Standardization:** If $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ ($\\sigma > 0$), then $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$ with $E[Z] = 0$, $\\text{Var}(Z) = 1$, and $E[Z^4] = 3$.',
      '**CDF $\\Phi(z) = P(Z \\le z)$:** Interval probability is $P(a \\le Z \\le b) = \\Phi(b) - \\Phi(a)$, and symmetry gives $\\Phi(-z) = 1 - \\Phi(z)$.',
    ],
    miniExample:
      'If $Z \\sim \\mathcal{N}(0, 1)$, $P(-2 \\le Z \\le 2) = \\Phi(2) - \\Phi(-2) = 2\\Phi(2) - 1 \\approx 0.954$ (and $z_{0.025} = 1.96$ cuts off $2.5\\%$ in each tail for $95\\%$ middle area).',
    dependsOn: [],
  },

  'p2-exp-poisson': {
    id: 'p2-exp-poisson',
    level: 0,
    title: 'Exponential $\\text{Exp}(\\lambda)$ & Poisson $\\text{Poisson}(\\lambda)$ Distributions',
    symbol: '$f_X(x) = \\lambda e^{-\\lambda x},\\; P(K = k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$',
    definition:
      '**Exponential($\\lambda$)** models the continuous waiting time $X \\ge 0$ until an event occurring at rate $\\lambda > 0$. **Poisson($\\lambda$)** models the discrete count $K \\in \\{0, 1, 2, \\dots\\}$ of random arrivals in a fixed window with a **single** rate parameter $\\lambda > 0$.',
    formulaOrRules: [
      '**Exponential($\\lambda$) moments:** $f_X(x) = \\lambda e^{-\\lambda x}$ ($x \\ge 0$) has $E[X] = \\frac{1}{\\lambda}$, $E[X^2] = \\frac{2}{\\lambda^2}$, and $\\text{Var}(X) = \\frac{1}{\\lambda^2} = (E[X])^2$.',
      '**Watch rate vs. scale:** When the PDF is $\\lambda e^{-\\lambda x}$, $\\lambda$ is the **rate** ($E[X] = 1/\\lambda$), NOT the mean!',
      '**Poisson($\\lambda$) parameter count:** Has exactly **$1$ parameter** ($\\lambda$), with $E[K] = \\lambda$ and $\\text{Var}(K) = \\lambda$; its sample estimate is $\\hat{\\lambda} = \\bar{x}$.',
    ],
    miniExample:
      'For $X \\sim \\text{Exp}(\\lambda = 0.2)$, $E[X] = \\frac{1}{0.2} = 5$ and $\\text{Var}(X) = \\frac{1}{(0.2)^2} = 25 = 5E[X]$.',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
  'p2-expectation': {
    id: 'p2-expectation',
    level: 1,
    title: 'Expectation $E[X]$, LOTUS $E[g(X)]$ & Odd-Symmetry Cancellation',
    symbol: '$E[g(X)] = \\sum_x g(x)p_X(x) \\text{ or } \\int g(x)f_X(x)\\,dx$',
    definition:
      'The **expectation** $E[X]$ is the probability-weighted average (seesaw balance point) of $X$ — a fixed deterministic number. By **LOTUS**, you compute $E[g(X)]$ directly by plugging $g(x)$ against $X$’s own PMF/PDF without deriving a new distribution for $g(X)$.',
    formulaOrRules: [
      '**Discrete & Continuous:** $E[X] = \\sum_x x\\,p_X(x)$ (discrete) or $\\int_{-\\infty}^{\\infty} x\\,f_X(x)\\,dx$ (continuous).',
      '**LOTUS:** $E[g(X)] = \\sum_x g(x)\\,p_X(x)$ or $\\int_{-\\infty}^{\\infty} g(x)\\,f_X(x)\\,dx$ — crucial for computing $E[X^2], E[X^3], E[X^4]$.',
      '**Zero-Centered Symmetry:** If $f_X(-x) = f_X(x)$ and moments exist (e.g., $\\text{Uniform}(-1, 1)$ or $\\mathcal{N}(0, \\sigma^2)$), EVERY odd power vanishes: $E[X] = E[X^3] = \\dots = 0$.',
    ],
    miniExample:
      'For $X \\sim \\text{Uniform}(-1, 1)$ ($f_X(x) = \\frac{1}{2}$), $E[X] = 0$ and $E[X^3] = 0$ immediately by mirror symmetry, while $E[X^2] = \\int_{-1}^1 \\frac{x^2}{2}\\,dx = \\frac{1}{3}$.',
    dependsOn: ['p2-rv-basic', 'p2-sigma-sum'],
  },

  'p2-linearity': {
    id: 'p2-linearity',
    level: 1,
    title: 'Linearity of Expectation (Zero Independence Needed!)',
    symbol: '$E\\!\\left[\\sum_{i=1}^{n} a_i X_i + b\\right] = \\sum_{i=1}^{n} a_i E[X_i] + b$',
    definition:
      '**Linearity of Expectation** says $E[\\cdot]$ ALWAYS splits cleanly across sums and pulls out constant multipliers $a_i$ and shifts $+b$ — **even when the random variables are heavily dependent!**',
    formulaOrRules: [
      '**Unconditional Rule:** $E[aX + bY + c] = aE[X] + bE[Y] + c$ requires ZERO independence assumption.',
      '**Sum of $n$ identical means:** If every $E[X_k] = \\mu$, then $E\\left[\\sum_{k=1}^n X_k\\right] = n\\mu$ immediately.',
      '**Contrast with products:** $E[XY] = E[X]E[Y]$ is NOT automatic — it requires independence (or $\\text{Cov}(X, Y) = 0$).',
    ],
    miniExample:
      'For $Z \\sim \\mathcal{N}(0, 1)$ and $X = aZ + b$: $E[X] = aE[Z] + b = a(0) + b = b$.',
    dependsOn: ['p2-expectation', 'p2-sigma-sum'],
  },

  'p2-indicator': {
    id: 'p2-indicator',
    level: 1,
    title: 'Indicator Random Variables & The Bridge ($E[I_k] = P(A_k)$)',
    symbol: '$I_k = \\mathbf{1}_{A_k} \\in \\{0, 1\\},\\; E[I_k] = P(A_k)$',
    definition:
      'An **indicator random variable** $I_k$ is a tiny $0/1$ switch that equals $1$ if event $A_k$ occurs and $0$ otherwise. Its expected value is literally the probability of the event: **$E[I_k] = P(A_k)$**.',
    formulaOrRules: [
      '**One-line proof:** $E[I_k] = 1 \\cdot P(A_k) + 0 \\cdot P(A_k^c) = P(A_k)$.',
      '**Counting trick:** Express any total count as a sum of indicators $S = I_1 + I_2 + \\dots + I_n$, then apply Linearity: $E[S] = \\sum_{k=1}^n P(A_k)$.',
      'Works for both **with-replacement** and **without-replacement** draws (only the variance changes!).',
    ],
    miniExample:
      'Drawing a ball from $5$ white + $10$ black balls: let $I_k = 1$ if draw $k$ is black. Then $E[I_k] = \\frac{10}{15} = \\frac{2}{3}$, so in $100$ draws $E[S] = 100 \\times \\frac{2}{3} = \\frac{200}{3}$.',
    dependsOn: ['p2-bernoulli', 'p2-expectation'],
  },

  'p2-variance': {
    id: 'p2-variance',
    level: 1,
    title: 'Variance $\\text{Var}(X)$, Scaling ($a^2$) & Independent Sums/Products',
    symbol: '$\\text{Var}(X) = E[X^2] - (E[X])^2,\\; \\text{Var}(aX + b) = a^2\\text{Var}(X)$',
    definition:
      '**Variance** $\\text{Var}(X) = E[(X - E[X])^2]$ measures average squared spread around the mean (its square root $\\sigma = \\sqrt{\\text{Var}(X)}$ is the **standard deviation**). In exams, the shortcut **$E[X^2] - (E[X])^2$** is almost always faster.',
    formulaOrRules: [
      '**Computational Shortcut:** $\\text{Var}(X) = E[X^2] - (E[X])^2$ (so $E[X^2] = \\text{Var}(X) + (E[X])^2$).',
      '**Affine Transform:** Adding $+b$ shifts the curve without changing spread, while multiplying by $a$ squares into variance: $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ (notice $a$’s sign disappears!).',
      '**Independent Sums vs. Products:** If $X \\perp Y$, then $\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y)$ and $E[XY] = E[X]E[Y]$ — BUT **NEVER** write $\\text{Var}(XY) = \\text{Var}(X)\\text{Var}(Y)$! Use $\\text{Var}(XY) = E[X^2]E[Y^2] - (E[X]E[Y])^2$ instead.',
    ],
    miniExample:
      'If $S \\in \\{-1, +1\\}$ ($S^2 \\equiv 1$) and $Y \\sim \\mathcal{N}(0, 100)$ are independent, $E[SY] = E[S]E[Y] = 0$ and $E[(SY)^2] = E[S^2]E[Y^2] = 1 \\cdot 100 = 100$, so $\\text{Var}(SY) = 100 - 0^2 = 100$.',
    dependsOn: ['p2-expectation', 'p2-prob-cond'],
  },

  'p2-iid': {
    id: 'p2-iid',
    level: 1,
    title: 'i.i.d. Random Variables (Independent & Identically Distributed)',
    symbol: '$X_1, X_2, \\dots, X_n \\stackrel{\\text{iid}}{\\sim} D$',
    definition:
      '**i.i.d.** stands for **independent and identically distributed**: every observation $X_i$ is drawn from the exact same distribution $D$ (same mean $\\mu$, same variance $\\sigma^2$), and no draw affects any other draw.',
    formulaOrRules: [
      '**Sum of $n$ i.i.d. RVs ($S_n = \\sum_{i=1}^n X_i$):** $E[S_n] = n\\mu$, $\\text{Var}(S_n) = n\\sigma^2$, and $\\text{SD}(S_n) = \\sigma\\sqrt{n}$.',
      '**Independence kills cross-terms:** Every distinct pair $X_i, X_j$ ($i \\neq j$) has $\\text{Cov}(X_i, X_j) = 0$, so variances simply add.',
      'Physical examples: repeated coin tosses, die rolls, or drawing balls **with replacement**.',
    ],
    miniExample:
      'For $300$ i.i.d. $\\text{Bernoulli}(0.25)$ draws ($\\mu = 0.25, \\sigma^2 = 3/16$), $Y = \\sum_{i=1}^{300} X_i$ has $E[Y] = 75$ and $\\text{Var}(Y) = 300(3/16) = 56.25$ ($\\text{SD} = 7.5$).',
    dependsOn: ['p2-rv-basic', 'p2-prob-cond'],
  },

  'p2-sample-mean': {
    id: 'p2-sample-mean',
    level: 1,
    title: 'Sample Mean $\\bar{X}$, Unbiased Sample Variance $S^2$ & Standard Error',
    symbol: '$\\bar{X} = \\frac{1}{n}\\sum X_i,\\; S^2 = \\frac{1}{n-1}\\sum (X_i - \\bar{X})^2,\\; \\text{SE} = \\frac{\\sigma}{\\sqrt{n}}$',
    definition:
      'From a sample $x_1, \\dots, x_n$, the **sample mean** $\\bar{x}$ estimates $\\mu$ and the **unbiased sample variance** $s^2$ (dividing by $n - 1$, **Bessel’s correction**) estimates $\\sigma^2$. The **Standard Error** $\\text{SE}(\\bar{X}) = \\sigma / \\sqrt{n}$ measures how tightly $\\bar{X}$ hugs $\\mu$.',
    formulaOrRules: [
      '**Zero-Sum Residual Identity:** Centered deviations ALWAYS sum to zero: $\\sum_{i=1}^n (x_i - \\bar{x}) = 0$ (this $1$ constraint leaves $n - 1$ degrees of freedom!).',
      '**Moments of $\\bar{X}$ (i.i.d.):** $E[\\bar{X}] = \\mu$, $\\text{Var}(\\bar{X}) = \\frac{\\sigma^2}{n}$, and $\\text{SE}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}$ (shrinks as $1/\\sqrt{n}$!).',
      '**Pairwise-Difference Variance Identity:** $\\sum_{i=1}^n\\sum_{j=1}^n (x_i - x_j)^2 = 2n\\sum_{i=1}^n (x_i - \\bar{x})^2 = 2n(n-1)s^2$.',
    ],
    miniExample:
      'For $\\{0, 2\\}$ ($n = 2, \\bar{x} = 1$): residuals $(-1, +1)$ sum to $0$; $s^2 = \\frac{(-1)^2 + 1^2}{2 - 1} = 2$; and $\\sum_i\\sum_j(x_i - x_j)^2 = 8 = 2(2)(1)(2)$.',
    dependsOn: ['p2-iid', 'p2-expectation', 'p2-variance', 'p2-sigma-sum'],
  },

  'p2-hyp-test': {
    id: 'p2-hyp-test',
    level: 1,
    title: 'Hypothesis Testing ($H_0, H_1$, Type I $\\alpha$, Type II $\\beta$ & Power)',
    symbol: '$\\alpha = P(\\text{Reject } H_0 \\mid H_0),\\; \\beta = P(\\text{Fail to reject} \\mid H_1),\\; \\text{Power} = 1 - \\beta$',
    definition:
      'A **frequentist hypothesis test** pits a default **null hypothesis $H_0$** against an **alternative $H_1$** by splitting all possible observations into a **rejection region $R$** and a **non-rejection region $R^c$**. Errors are defined *conditioned on* whichever hypothesis is actually true.',
    formulaOrRules: [
      '**Type I Error ($\\alpha$, False Positive):** Rejecting a true $H_0$: $\\alpha = P(X \\in R \\mid H_0)$.',
      '**Type II Error ($\\beta$, False Negative):** Failing to reject a false $H_0$: $\\beta = P(X \\in R^c \\mid H_1)$.',
      '**Statistical Power ($1 - \\beta$):** Correctly rejecting a false $H_0$: $\\text{Power} = P(X \\in R \\mid H_1) = 1 - \\beta$. Notice $\\alpha$ lives under $H_0$ while $\\beta$ lives under $H_1$, so **$\\alpha + \\beta \\neq 1$**!',
    ],
    miniExample:
      'Testing $H_0: U(0,1)$ vs. $H_1: U(0,2)$ with reject region $X > 0.85$: $\\alpha = P_{H_0}(X > 0.85) = 0.15$ and $\\beta = P_{H_1}(X \\le 0.85) = 0.425$, so $\\alpha + \\beta = 0.575 \\neq 1$.',
    dependsOn: ['p2-prob-cond', 'p2-rv-basic'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED TOOLS
  // =========================================================================
  'p2-first-step': {
    id: 'p2-first-step',
    level: 2,
    title: 'First-Step Conditioning (State Equations for Waiting Times)',
    symbol: '$\\mu_s = 1 + \\sum_{s\'} P(s \\to s\')\\,\\mu_{s\'},\\; \\mu_{\\text{goal}} = 0$',
    definition:
      'To find the expected number of independent trials until a consecutive pattern appears, define $\\mu_s$ as the expected **remaining** trials from progress state $s$. Condition on just the **next single trial** (costing $+1$ step) to build a tiny linear system instead of summing an infinite series.',
    formulaOrRules: [
      '**State Equation:** $\\mu_s = 1 + \\sum_{s\'} P(s \\to s\')\\,\\mu_{s\'}$, anchored by $\\mu_{\\text{goal}} = 0$.',
      '**Check Mismatch Resets Carefully:** Hunting `EE` from state `E` resets to state $0$ on Odd ($\\mu_1 = 1 + \\frac{1}{2}(0) + \\frac{1}{2}\\mu_0 \\implies \\mu_0 = 6$), whereas hunting `EO` stays in state `E` on another Even ($\\mu_0 = 4$)!',
      '**Two-consecutive shortcut:** For two consecutive independent successes of probability $p$, $\\mu_{SS} = \\frac{1}{p} + \\frac{1}{p^2} = \\frac{1 + p}{p^2}$.',
    ],
    miniExample:
      'First Head on a fair coin ($p = 1/2$): $\\mu = 1 + \\frac{1}{2}(0) + \\frac{1}{2}\\mu \\implies \\frac{1}{2}\\mu = 1 \\implies \\mu = 2$.',
    dependsOn: ['p2-expectation', 'p2-prob-cond'],
  },

  'p2-iterated-exp': {
    id: 'p2-iterated-exp',
    level: 2,
    title: 'Conditional Expectation $E[X \\mid Y]$ & Law of Total Expectation (EVE)',
    symbol: '$E[E[X \\mid Y]] = E[X],\\; E[XY] = E[X \\cdot E[Y \\mid X]]$',
    definition:
      '**$E[X \\mid Y]$** is a **random variable** (a function of $Y$) giving the conditional average of $X$ inside each slice $Y = y$. Wrapping an outer expectation averages across all slices of $Y$ and ALWAYS recovers the overall mean **$E[X]$** — the **Law of Iterated Expectations (EVE)**.',
    formulaOrRules: [
      '**EVE (Tower Property):** $E\\big[E[X \\mid Y]\\big] = E[X]$ ALWAYS holds whenever $E[|X|] < \\infty$ — **zero independence needed!**',
      '**Random Variable vs. Constant:** $E[X \\mid Y]$ still depends on $Y$ (random), whereas $E[E[X \\mid Y]] = E[X]$ has integrated out $Y$ completely (a fixed constant).',
      '**Taking Out What Is Known:** Once $X$ is given, $X$ acts like a constant inside $E[\\cdot \\mid X]$, so $E[XY \\mid X] = X\\,E[Y \\mid X]$ and therefore $E[XY] = E\\big[X\\,E[Y \\mid X]\\big]$.',
    ],
    miniExample:
      'If $E[Y \\mid X = x] = x^2$, then $E[XY] = E[X \\cdot E[Y \\mid X]] = E[X \\cdot X^2] = E[X^3]$ without ever deriving the joint PDF!',
    dependsOn: ['p2-expectation', 'p2-prob-cond'],
  },

  'p2-cov-corr': {
    id: 'p2-cov-corr',
    level: 2,
    title: 'Covariance $\\text{Cov}(X, Y)$ & Pearson Correlation $\\rho(X, Y)$',
    symbol: '$\\text{Cov}(X, Y) = E[XY] - E[X]E[Y],\\; \\rho(X, Y) = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}$',
    definition:
      '**Covariance** $\\text{Cov}(X, Y) = E[(X - E[X])(Y - E[Y])]$ measures the signed *linear* co-movement of $X$ and $Y$. Dividing by $\\sigma_X \\sigma_Y$ normalizes it into the unitless **Pearson correlation coefficient** $\\rho(X, Y) \\in [-1, 1]$.',
    formulaOrRules: [
      '**Shortcut Formula:** $\\text{Cov}(X, Y) = E[XY] - E[X]E[Y]$. When $E[Z] = 0$, $E[(X - E[X])Z] = \\text{Cov}(X, Z)$ directly!',
      '**Bilinearity:** $\\text{Cov}(aZ + b, Z) = a\\,\\text{Cov}(Z, Z) = a\\,\\text{Var}(Z)$ — preserves the **sign** of $a$ (unlike $\\text{Var}(aZ + b) = a^2\\text{Var}(Z)$!).',
      '**Uncorrelated $\\neq$ Independent:** $\\rho(X, Y) = 0$ only means zero *straight-line* trend; symmetric nonlinear relationships (like $Y \\approx X^2$ on $(-1, 1)$) have $\\rho = 0$ despite strong dependence!',
    ],
    miniExample:
      'For $Z \\sim \\mathcal{N}(0, 1)$ and $X = -2Z + 1$: $\\text{Cov}(X, Z) = (-2)\\text{Var}(Z) = -2$, locking in the minus sign on $a = -2$.',
    dependsOn: ['p2-expectation', 'p2-variance'],
  },

  'p2-chi2': {
    id: 'p2-chi2',
    level: 2,
    title: 'Chi-Square ($\\chi^2_k$) Distribution & Cochran’s Variance Split',
    symbol: '$\\sum_{i=1}^{k} Z_i^2 \\sim \\chi^2_k,\\; E[\\chi^2_k] = k,\\; \\text{Var}(\\chi^2_k) = 2k$',
    definition:
      'Squaring and summing $k$ independent Standard Normal draws $Z_1, \\dots, Z_k \\stackrel{\\text{iid}}{\\sim} \\mathcal{N}(0, 1)$ creates the **Chi-Square distribution** $\\chi^2_k$ with $k$ **degrees of freedom**.',
    formulaOrRules: [
      '**Exact Moments:** $E[\\chi^2_k] = k$ and $\\text{Var}(\\chi^2_k) = 2k$ (for $k = 1$, $E[Z^2] = 1$ and $\\text{Var}(Z^2) = E[Z^4] - 1^2 = 3 - 1 = 2$).',
      '**Cochran’s Split for i.i.d. $\\mathcal{N}(0, 1)$:** $\\sum_{i=1}^n X_i^2 = \\sum_{i=1}^n (X_i - \\bar{X})^2 + (\\sqrt{n}\\bar{X})^2$ splits $\\chi^2_n$ into two independent pieces: $\\sum(X_i - \\bar{X})^2 \\sim \\chi^2_{n-1}$ and $(\\sqrt{n}\\bar{X})^2 \\sim \\chi^2_1$ (since $\\sqrt{n}\\bar{X} \\sim \\mathcal{N}(0, 1)$!).',
      '**Sanity check by mean:** Any expression claimed to be $\\chi^2_k$ MUST have expectation equal to $k$!',
    ],
    miniExample:
      'For $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$, so $Z^2 \\sim \\chi^2_1$ immediately gives $\\text{Var}(Z^2) = 2(1) = 2$.',
    dependsOn: ['p2-normal', 'p2-variance', 'p2-sample-mean'],
  },

  'p2-clt': {
    id: 'p2-clt',
    level: 2,
    title: 'Central Limit Theorem (CLT) & Normal Approximation',
    symbol: '$\\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1),\\; \\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$',
    definition:
      'The **Central Limit Theorem (CLT)** guarantees that for large $n$, the standardized sum $S_n = \\sum_{i=1}^n X_i$ (or sample mean $\\bar{X}_n$) of ANY i.i.d. random variables with finite variance $\\sigma^2 < \\infty$ approximates a Standard Normal bell curve $\\mathcal{N}(0, 1)$ — regardless of the original shape of $X_i$!',
    formulaOrRules: [
      '**Sum Form ($S_n$):** Subtract $n\\mu$ and divide by $\\sigma\\sqrt{n}$: $P(a \\le S_n \\le b) \\approx \\Phi\\!\\left(\\frac{b - n\\mu}{\\sigma\\sqrt{n}}\\right) - \\Phi\\!\\left(\\frac{a - n\\mu}{\\sigma\\sqrt{n}}\\right)$.',
      '**Binomial Special Case ($X_i \\sim \\text{Bernoulli}(p)$):** $\\mu_Y = np$ and $\\sigma_Y = \\sqrt{np(1 - p)}$.',
      '**Sample-Proportion Form ($\\hat{p} = S_n/n$):** $\\frac{\\hat{p} - p}{\\sqrt{p(1 - p)/n}} \\approx \\mathcal{N}(0, 1)$ for large $n$.',
    ],
    miniExample:
      'For $Y = \\sum_{i=1}^{300} X_i$ with $X_i \\stackrel{\\text{iid}}{\\sim} \\text{Bernoulli}(0.25)$: $\\mu_Y = 75$, $\\sigma_Y = 7.5$, so $P(60 \\le Y \\le 90) \\approx \\Phi(2) - \\Phi(-2)$.',
    dependsOn: ['p2-iid', 'p2-normal', 'p2-sample-mean'],
  },

  'p2-pvalue': {
    id: 'p2-pvalue',
    level: 2,
    title: '$p$-Value, Significance Level ($\\alpha$) & Prosecutor’s Fallacy',
    symbol: '$p\\text{-value} = P(\\text{data as or more extreme} \\mid H_0),\\; \\text{Reject } H_0 \\iff p \\le \\alpha$',
    definition:
      'The **$p$-value** is the probability of observing a test statistic at least as extreme as yours **assuming $H_0$ is true**. You reject $H_0$ at significance level $\\alpha$ if and only if **$p\\text{-value} \\le \\alpha$**.',
    formulaOrRules: [
      '**Prosecutor’s Fallacy Trap:** $p\\text{-value} = P(\\text{extreme data} \\mid H_0)$ is **NEVER** $P(H_0 \\text{ is true} \\mid \\text{data})$ — flipping the conditional requires Bayes’ Rule and a prior $P(H_0)$!',
      '**Nested Rejection Rule:** If $H_0$ is rejected at a stricter level ($p \\le 0.01$), it MUST also be rejected at any looser level ($p \\le 0.05$).',
      '**Power & Sample Size:** At fixed $\\alpha$ and non-null shift $\\Delta > 0$, raising $n$ shrinks $\\text{SE} \\propto 1/\\sqrt{n}$, separating $H_0$ and $H_1$ curves and strictly increasing Power ($1 - \\beta$).',
    ],
    miniExample:
      'If a test produces $p = 0.008$, we reject $H_0$ at $\\alpha = 0.01$ AND automatically at $\\alpha = 0.05$ — yet we CANNOT say "$P(H_0 \\text{ true}) = 0.008$."',
    dependsOn: ['p2-hyp-test', 'p2-prob-cond'],
  },

  'p2-gof-df': {
    id: 'p2-gof-df',
    level: 2,
    title: 'Pearson $\\chi^2$ Goodness-of-Fit Test & Degrees of Freedom ($k - 1 - m$)',
    symbol: '$\\chi^2_{\\text{stat}} = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i},\\; \\text{df} = k - 1 - m$',
    definition:
      'Pearson’s **$\\chi^2$ goodness-of-fit test** checks whether observed counts $O_1, \\dots, O_k$ across $k$ bins match the expected counts $E_1, \\dots, E_k$ predicted by a candidate distribution (valid when every $E_i \\ge 5$).',
    formulaOrRules: [
      '**Exact df Rule:** $\\text{df} = k - 1 - m$, where $k =$ number of frequency bins, $-1$ comes from the fixed total constraint $\\sum_{i=1}^k O_i = N$, and $m =$ number of distribution parameters estimated from the sample.',
      '**Sample size $N$ NEVER enters $\\text{df}$!** Whether $N = 200$ or $N = 20{,}000$, $\\text{df}$ depends only on bins $k$ and estimated parameters $m$.',
      '**Parameter counts $m$:** Known/fixed parameters $\\implies m = 0$; estimated $\\text{Poisson}(\\hat{\\lambda}) \\implies m = 1$; estimated $\\mathcal{N}(\\hat{\\mu}, \\hat{\\sigma}^2) \\implies m = 2$.',
    ],
    miniExample:
      'Testing $\\text{Poisson}(\\lambda)$ across $k = 6$ bins after estimating $\\hat{\\lambda} = \\bar{x}$ ($m = 1$) gives $\\text{df} = 6 - 1 - 1 = 4$ (regardless of $N = 200$).',
    dependsOn: ['p2-chi2', 'p2-hyp-test', 'p2-exp-poisson'],
  },

  'p2-ci': {
    id: 'p2-ci',
    level: 2,
    title: 'Confidence Intervals (CI), Margin of Error & Sample-Size Sizing',
    symbol: '$\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{p(1 - p)}{n}},\\; n \\ge \\left(\\frac{z_{\\alpha/2}}{2E}\\right)^2$',
    definition:
      'A **$(1 - \\alpha)$ confidence interval** brackets an unknown parameter as $\\text{Estimate} \\pm \\text{ME}$, where **Margin of Error ($\\text{ME}$)** is the **half-width** $z_{\\alpha/2} \\cdot \\text{SE}$. Solving $\\text{ME} \\le E$ for $n$ tells you the minimum sample size needed for precision $E$.',
    formulaOrRules: [
      '**Proportion Margin of Error:** $\\text{ME} = z_{\\alpha/2}\\sqrt{\\frac{p(1 - p)}{n}}$ (for $95\\%$ CI, $\\alpha = 0.05 \\implies \\alpha/2 = 0.025 \\implies z_{0.025} = 1.96$).',
      '**Worst-Case Conservative Bound:** Since $p(1 - p) \\le 0.25$ (peaking at $p = 0.5$), guaranteeing $\\text{ME} \\le E$ for *every* possible $p$ sets $\\sqrt{p(1 - p)} = 0.5$, yielding $n \\ge \\left(\\frac{z_{\\alpha/2}}{2E}\\right)^2$.',
      '**Rounding & Width Traps:** Always round $n$ **UP** ($\\lceil n \\rceil$), and never confuse **margin of error** (half-width $E$) with **full CI width** ($2E$).',
    ],
    miniExample:
      'For $95\\%$ CI ($z_{0.025} = 1.96$) with $\\text{ME} \\le 0.049$ for any $p$: $n \\ge \\left(\\frac{1.96}{2 \\times 0.049}\\right)^2 = 20^2 = 400$.',
    dependsOn: ['p2-clt', 'p2-bernoulli', 'p2-normal'],
  },
}
