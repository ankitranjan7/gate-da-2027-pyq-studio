import type { LeanQuestionGuide } from './types'

/**
 * Probability & Statistics II Lean Guides (Module 4: 8 PYQs; Module 5: 4 PYQs + 4 Sleeping-Giant anchors).
 * Connected directly to PracticeQuestion.id inside PyqWorkspace.
 */
export const PROB2_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // 1. GATE DA 2025 · Q.61 (m4-c1-q3) — Urn Draws With Replacement
  // =========================================================================
  'm4-c1-q3': {
    questionId: 'm4-c1-q3',
    questionBreakdown: [
      {
        piece: '$5$ white balls and $10$ black balls',
        meaning:
          'Total balls in the urn $= 5 + 10 = 15$, so on any single random draw the probability of picking a black ball is $p = \\frac{10}{15} = \\frac{2}{3}$.',
        unpackNodeIds: ['p2-rv-basic'],
      },
      {
        piece: 'placed back in the urn ... repeated $100$ times',
        meaning:
          '"Placed back" means **with replacement**: the urn resets completely after every draw, making all $100$ draws **i.i.d.** $\\text{Bernoulli}(2/3)$ trials.',
        unpackNodeIds: ['p2-iid', 'p2-bernoulli'],
      },
      {
        piece: 'expected number of black balls drawn',
        meaning:
          'We want the long-run average total count $E[S_{100}]$, where $S_{100} = I_1 + I_2 + \\dots + I_{100}$ sums $100$ binary $0/1$ indicators (one per draw).',
        unpackNodeIds: ['p2-expectation', 'p2-indicator', 'p2-linearity'],
      },
      {
        piece: 'Round off to one decimal place',
        meaning:
          'Convert the exact fraction $\\frac{200}{3} = 66.666\\dots$ to one decimal place ($66.7$) for the NAT entry.',
        unpackNodeIds: [],
      },
    ],
    whatWeAreSolvingFor:
      'Find the average total number of black balls obtained across $100$ identical draws from a $15$-ball urn containing $10$ black balls.',
    requirements: [
      {
        id: 'm4-c1-q3-req-1',
        label: '1. Decompose the Total Count Into $0/1$ Indicators ($S_{100} = \\sum I_k$)',
        whatYouNeed:
          'Define $I_k = 1$ if draw $k$ is black and $0$ if white ($k = 1, \\dots, 100$). By the Indicator Bridge, each draw’s expectation is simply its single-draw probability $E[I_k] = P(\\text{black}) = \\frac{10}{5 + 10} = \\frac{2}{3}$.',
        formulaLatex: 'S_{100} = \\sum_{k=1}^{100} I_k, \\qquad E[I_k] = P(\\text{draw } k \\text{ is black}) = \\frac{10}{15} = \\frac{2}{3}',
        tinyExample:
          'Over just $3$ draws from the same urn, each draw averages $\\frac{2}{3}$ of a black ball, so $3$ draws average $3 \\times \\frac{2}{3} = 2$ black balls.',
        prereqNodeIds: ['p2-indicator', 'p2-bernoulli', 'p2-expectation'],
      },
      {
        id: 'm4-c1-q3-req-2',
        label: '2. Sum via Linearity of Expectation (or Recognize $\\text{Binomial}(100, 2/3)$)',
        whatYouNeed:
          'By Linearity of Expectation, $E[S_{100}] = \\sum_{k=1}^{100} E[I_k] = 100 \\times \\frac{2}{3} = \\frac{200}{3} \\approx 66.7$ — matching $E[\\text{Binomial}(n, p)] = np$ without touching a single binomial coefficient!',
        formulaLatex: 'E[S_{100}] = \\sum_{k=1}^{100} E[I_k] = 100 \\cdot \\frac{2}{3} = \\frac{200}{3} \\approx 66.7',
        tinyExample:
          'For $n = 60$ draws with $p = \\frac{1}{4}$: $E[S_{60}] = 60 \\times \\frac{1}{4} = 15$ immediately.',
        prereqNodeIds: ['p2-linearity', 'p2-iid', 'p2-bernoulli'],
      },
    ],
    takeaways: [
      'Always divide by the **total** count ($5 + 10 = 15$), never the ratio of white to black ($10/5$).',
      'For any *"expected number of successes across $n$ draws"*, split into indicators $S = \\sum I_k$ so $E[S] = np$ drops out in 5 seconds.',
      'Bonus GATE twist: Linearity gives the **exact same mean** $np$ even if drawn **without replacement** (for $n \\le 15$) — only the variance changes!',
    ],
  },

  // =========================================================================
  // 2. GATE DA 2024 · Q.36 (m4-c1-q4) — Two Consecutive Even Die Rolls
  // =========================================================================
  'm4-c1-q4': {
    questionId: 'm4-c1-q4',
    questionBreakdown: [
      {
        piece: 'fair six-sided die ... even numbers',
        meaning:
          'Faces $\\{2, 4, 6\\}$ are Even and $\\{1, 3, 5\\}$ are Odd, so every roll has $p = P(\\text{Even}) = \\frac{3}{6} = \\frac{1}{2}$ and $P(\\text{Odd}) = \\frac{1}{2}$.',
        unpackNodeIds: ['p2-rv-basic', 'p2-bernoulli'],
      },
      {
        piece: 'thrown repeatedly and independently',
        meaning:
          'Every roll is memoryless and does not depend on earlier rolls — returning to "no streak" faces the exact same expected remaining wait $\\mu_0$ as starting fresh!',
        unpackNodeIds: ['p2-prob-cond', 'p2-iid'],
      },
      {
        piece: 'until two consecutive throws show even numbers',
        meaning:
          'You stop the instant you see `EE`. Crucially, if you have one `E` and roll an `O`, your streak breaks and resets **all the way back to $0$**.',
        unpackNodeIds: ['p2-first-step'],
      },
      {
        piece: 'expected number of throws required',
        meaning:
          'Find the average total throws $\\mu_0$ needed to hit `EE` for the first time.',
        unpackNodeIds: ['p2-expectation', 'p2-first-step'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the expected number of independent fair-die rolls needed until two Even faces appear back-to-back (`EE`).',
    requirements: [
      {
        id: 'm4-c1-q4-req-1',
        label: '1. Model Progress States ($\\mu_0$ and $\\mu_1$) via First-Step Conditioning',
        whatYouNeed:
          'Let $\\mu_0$ be the expected remaining throws with $0$ active Evens, and $\\mu_1$ after just seeing $1$ Even (goal `EE` has $\\mu_2 = 0$). Every throw costs $+1$ step plus the probability-weighted future wait: $\\mu_0 = 1 + \\frac{1}{2}\\mu_1 + \\frac{1}{2}\\mu_0 \\implies \\mu_0 = 2 + \\mu_1$.',
        formulaLatex: '\\mu_0 = 1 + \\frac{1}{2}\\mu_1 + \\frac{1}{2}\\mu_0 \\implies \\mu_0 = 2 + \\mu_1',
        tinyExample:
          'To wait for just ONE Even ($p = 1/2$): $\\mu = 1 + \\frac{1}{2}(0) + \\frac{1}{2}\\mu \\implies \\mu = 2$ rolls on average.',
        prereqNodeIds: ['p2-first-step', 'p2-prob-cond', 'p2-expectation'],
      },
      {
        id: 'm4-c1-q4-req-2',
        label: '2. Track the Full Reset on Odd From State $1$ & Solve the $2 \\times 2$ System',
        whatYouNeed:
          'From State $1$ (one `E` matched), rolling `E` finishes ($0$ left) while rolling `O` wipes your streak back to State $0$: $\\mu_1 = 1 + \\frac{1}{2}(0) + \\frac{1}{2}\\mu_0$. Plugging into $\\mu_0 = 2 + \\mu_1$ gives $\\mu_0 = 3 + \\frac{1}{2}\\mu_0 \\implies \\mu_0 = 6$.',
        formulaLatex: '\\mu_1 = 1 + \\frac{1}{2}\\mu_0 \\implies \\mu_0 = 2 + \\left(1 + \\frac{1}{2}\\mu_0\\right) \\implies \\mu_0 = 6',
        tinyExample:
          'General two-consecutive shortcut: $\\mu_{SS} = \\frac{1}{p} + \\frac{1}{p^2}$. At $p = \\frac{1}{2}$, $\\mu_{EE} = 2 + 4 = 6$.',
        prereqNodeIds: ['p2-first-step'],
      },
    ],
    takeaways: [
      'Never sum infinite Fibonacci-like streak series by hand — condition on **one single step** to get a 2-equation linear system.',
      'Watch the classic trap: **`EE` takes $6$ throws** (rolling Odd resets you to $0$), whereas alternating **`EO` takes only $4$ throws** (rolling another Even keeps you at State $1$!).',
      'Memorize the 2-consecutive-successes shortcut $\\mu_{SS} = \\frac{1}{p} + \\frac{1}{p^2}$ (and always verify $\\mu_0 > 2$).',
    ],
  },

  // =========================================================================
  // 3. GATE DA 2024 · Q.57 (m4-c2-q2) — Exponential Rate from 5E[X] = Var(X)
  // =========================================================================
  'm4-c2-q2': {
    questionId: 'm4-c2-q2',
    questionBreakdown: [
      {
        piece: '$X$ be an Exponential random variable with rate parameter $\\lambda > 0$',
        meaning:
          '$X \\ge 0$ is a continuous waiting-time RV parameterized by positive rate $\\lambda$ (larger $\\lambda$ means faster arrivals and *shorter* waiting time).',
        unpackNodeIds: ['p2-exp-poisson', 'p2-rv-basic'],
      },
      {
        piece: '$f_X(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$',
        meaning:
          'Explicit PDF confirming $\\lambda$ is the **rate** parameter (not scale $\\theta = 1/\\lambda$), so its mean is $E[X] = \\frac{1}{\\lambda}$.',
        unpackNodeIds: ['p2-exp-poisson', 'p2-rv-basic'],
      },
      {
        piece: '$5E[X] = \\text{Var}(X)$',
        meaning:
          'An algebraic equation linking the first moment $E[X]$ and the variance $\\text{Var}(X) = E[X^2] - (E[X])^2$ — both functions of the single unknown $\\lambda$.',
        unpackNodeIds: ['p2-expectation', 'p2-variance'],
      },
      {
        piece: 'what is the value of $\\lambda$?',
        meaning:
          'Substitute the $\\text{Exp}(\\lambda)$ formulas for $E[X]$ and $\\text{Var}(X)$ and solve the resulting one-line equation for $\\lambda > 0$.',
        unpackNodeIds: ['p2-exp-poisson'],
      },
    ],
    whatWeAreSolvingFor:
      'Plug the mean and variance formulas of $\\text{Exp}(\\lambda)$ into $5E[X] = \\text{Var}(X)$ and solve for the positive rate parameter $\\lambda$.',
    requirements: [
      {
        id: 'm4-c2-q2-req-1',
        label: '1. Exact Mean & Variance of $\\text{Exp}(\\lambda)$ (Rate Parameterization)',
        whatYouNeed:
          'For $f_X(x) = \\lambda e^{-\\lambda x}$ ($x \\ge 0$), integration by parts gives $E[X] = \\frac{1}{\\lambda}$ and $E[X^2] = \\frac{2}{\\lambda^2}$, so $\\text{Var}(X) = E[X^2] - (E[X])^2 = \\frac{2}{\\lambda^2} - \\frac{1}{\\lambda^2} = \\frac{1}{\\lambda^2}$.',
        formulaLatex: 'E[X] = \\frac{1}{\\lambda}, \\qquad \\text{Var}(X) = \\frac{2}{\\lambda^2} - \\left(\\frac{1}{\\lambda}\\right)^2 = \\frac{1}{\\lambda^2}',
        tinyExample:
          'If arrivals happen at rate $\\lambda = 2$ per minute, the average wait is $E[X] = 0.5$ min and $\\text{Var}(X) = 0.25\\text{ min}^2$.',
        prereqNodeIds: ['p2-exp-poisson', 'p2-expectation', 'p2-variance'],
      },
      {
        id: 'm4-c2-q2-req-2',
        label: '2. Substitute Into $5E[X] = \\text{Var}(X)$ & Solve for $\\lambda > 0$',
        whatYouNeed:
          'Plug $E[X] = \\frac{1}{\\lambda}$ and $\\text{Var}(X) = \\frac{1}{\\lambda^2}$ into $5E[X] = \\text{Var}(X)$: $\\frac{5}{\\lambda} = \\frac{1}{\\lambda^2}$. Since $\\lambda > 0$, multiply both sides by $\\lambda^2$ to get $5\\lambda = 1 \\implies \\lambda = \\frac{1}{5} = 0.2$.',
        formulaLatex: '\\frac{5}{\\lambda} = \\frac{1}{\\lambda^2} \\xrightarrow{\\times \\lambda^2\\;(\\lambda > 0)} 5\\lambda = 1 \\implies \\lambda = 0.2',
        tinyExample:
          'Check $\\lambda = 0.2$: $E[X] = 5$, $\\text{Var}(X) = 25$, and indeed $5(5) = 25$.',
        prereqNodeIds: ['p2-exp-poisson'],
      },
    ],
    takeaways: [
      'Always read the exact PDF $f_X(x) = \\lambda e^{-\\lambda x}$ to verify **rate** ($E[X] = 1/\\lambda$) vs. **scale** ($E[X] = \\theta$) — the #1 Exponential trap!',
      'For any Exponential RV, **standard deviation equals the mean** ($\\text{SD}(X) = E[X] = 1/\\lambda$), so $\\text{Var}(X) = (E[X])^2$ lets you read off $E[X] = 5 \\implies \\lambda = 0.2$ in 3 seconds.',
      'Whenever $\\lambda > 0$ appears in the denominator on both sides, multiply through cleanly and substitute your answer back into the stem to verify.',
    ],
  },

  // =========================================================================
  // 4. GATE DA 2025 · Q.11 (m4-c2-q3) — Law of Iterated Expectations (EVE)
  // =========================================================================
  'm4-c2-q3': {
    questionId: 'm4-c2-q3',
    questionBreakdown: [
      {
        piece: '$X$ and $Y$ be two random variables with finite expectations',
        meaning:
          'Two arbitrary random variables (NOT assumed independent!) whose averages $E[|X|] < \\infty$ and $E[|Y|] < \\infty$ exist so sums/integrals can be safely swapped.',
        unpackNodeIds: ['p2-rv-basic', 'p2-expectation'],
      },
      {
        piece: '$E[X \\mid Y]$',
        meaning:
          'The **inner conditional expectation**: for each slice $Y = y$, compute the average of $X$ inside that slice. Because $y$ varies with $Y$, $E[X \\mid Y]$ is itself a **random variable** (a function of $Y$).',
        unpackNodeIds: ['p2-iterated-exp', 'p2-prob-cond'],
      },
      {
        piece: '$E[E[X \\mid Y]]$',
        meaning:
          'The **outer expectation** averages those slice-means $E[X \\mid Y = y]$ across all $y$ weighted by $P(Y = y)$, integrating $Y$ out completely to leave a fixed constant.',
        unpackNodeIds: ['p2-iterated-exp', 'p2-expectation'],
      },
      {
        piece: 'ALWAYS equal to',
        meaning:
          'Must hold unconditionally for EVERY pair $(X, Y)$ — even if $X$ and $Y$ are strongly dependent or have $E[Y] \\neq 1$.',
        unpackNodeIds: ['p2-prob-cond'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify which expression ALWAYS equals the nested expectation $E[E[X \\mid Y]]$ for any two random variables $X, Y$ with finite means.',
    requirements: [
      {
        id: 'm4-c2-q3-req-1',
        label: '1. Law of Iterated Expectations (Tower Property / EVE)',
        whatYouNeed:
          'Weighting each conditional slice mean $E[X \\mid Y = y]$ by $P(Y = y)$ merges $P(X = x \\mid Y = y)P(Y = y) = P(X = x, Y = y)$ and sums out $Y$, recovering $E[X]$ unconditionally — zero independence required!',
        formulaLatex: 'E\\!\\big[E[X \\mid Y]\\big] = \\sum_y E[X \\mid Y = y]\\,P(Y = y) = \\sum_x x\\,P(X = x) = E[X]',
        tinyExample:
          'Average test score in Class A ($60\\%$ of students) is $80$, and in Class B ($40\\%$) is $70$. The weighted average of class averages is $0.6(80) + 0.4(70) = 76$, the exact overall school mean $E[X]$!',
        prereqNodeIds: ['p2-iterated-exp', 'p2-expectation', 'p2-prob-cond'],
      },
      {
        id: 'm4-c2-q3-req-2',
        label: '2. Type-Check Random Variable vs. Constant to Kill Distractors',
        whatYouNeed:
          'The outer $E[\\cdot]$ integrates out all randomness, producing a **fixed number** (killing Option B, $E[X \\mid Y]$, which is still random!). The variable being averaged is $X$ (killing $E[Y]$), and $E[X]E[Y]$ fails whenever $E[Y] \\neq 1$.',
        formulaLatex: 'E[X \\mid Y] = g(Y)\\;(\\text{random}) \\quad \\text{vs.} \\quad E\\!\\big[E[X \\mid Y]\\big] = E[X]\\;(\\text{constant})',
        tinyExample:
          'Take $X = 5$ (constant) and $Y = 10$ (constant): $E[E[X \\mid Y]] = 5 = E[X]$, whereas $E[Y] = 10$ and $E[X]E[Y] = 50$.',
        prereqNodeIds: ['p2-iterated-exp', 'p2-rv-basic'],
      },
    ],
    takeaways: [
      'Spot the nested template **$E[E[X \\mid Y]]$** and drop the conditioning variable immediately to get **$E[X]$** — no independence needed!',
      'Always distinguish a **random function of $Y$** ($E[X \\mid Y]$) from a **fixed constant** ($E[E[X \\mid Y]] = E[X]$).',
      'On any *"ALWAYS equal to"* MCQ, test trivial constants like $X = 5, Y = 10$ to eliminate wrong options in 3 seconds.',
    ],
  },

  // =========================================================================
  // 5. GATE DA 2026 · Q.44 (m4-c2-q4) — Var((2X - 1)Y) for Bernoulli × Normal
  // =========================================================================
  'm4-c2-q4': {
    questionId: 'm4-c2-q4',
    questionBreakdown: [
      {
        piece: '$X \\sim \\text{Bernoulli}(0.3)$',
        meaning:
          '$X$ takes only two values: $X = 1$ with probability $0.3$ and $X = 0$ with probability $0.7$.',
        unpackNodeIds: ['p2-bernoulli'],
      },
      {
        piece: '$Y \\sim \\mathcal{N}(0, 100)$',
        meaning:
          '$Y$ is Normal with mean $E[Y] = 0$ and **variance** $\\text{Var}(Y) = 100$ (so $E[Y^2] = 100 + 0^2 = 100$; note the second slot is $\\sigma^2 = 100$, NOT $\\sigma$!).',
        unpackNodeIds: ['p2-normal', 'p2-variance'],
      },
      {
        piece: 'independent random variables',
        meaning:
          '$X \\perp Y$ means any function of $X$ (such as $S = 2X - 1$ or $S^2$) is independent of any function of $Y$ (such as $Y$ or $Y^2$), so expectations of products factor cleanly: $E[SY] = E[S]E[Y]$ and $E[S^2 Y^2] = E[S^2]E[Y^2]$.',
        unpackNodeIds: ['p2-prob-cond', 'p2-variance'],
      },
      {
        piece: '$\\text{Var}((2X - 1)Y)$',
        meaning:
          'Notice $S = 2X - 1$ maps $X \\in \\{0, 1\\}$ to a random **sign flip** $S \\in \\{-1, +1\\}$! We want the variance of the randomly sign-flipped variable $SY$.',
        unpackNodeIds: ['p2-variance', 'p2-bernoulli'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the variance of the product $(2X - 1)Y$ where $2X - 1$ is a random $\\pm 1$ sign independent of the zero-mean Gaussian $Y \\sim \\mathcal{N}(0, 100)$.',
    requirements: [
      {
        id: 'm4-c2-q4-req-1',
        label: '1. Spot That $S = 2X - 1 \\in \\{-1, +1\\}$ Forces $S^2 \\equiv 1$ Deterministically',
        whatYouNeed:
          'When $X = 1$, $2X - 1 = +1$; when $X = 0$, $2X - 1 = -1$. Squaring either value ALWAYS gives $1$, so $(2X - 1)^2 = 1$ on EVERY outcome — making $E[S^2] = 1$ completely independent of $p = 0.3$!',
        formulaLatex: 'S = 2X - 1 \\in \\{-1, +1\\} \\implies S^2 \\equiv 1 \\implies E[S^2] = 1',
        tinyExample:
          'Check directly: $E[S^2] = (+1)^2(0.3) + (-1)^2(0.7) = 0.3 + 0.7 = 1$.',
        prereqNodeIds: ['p2-bernoulli', 'p2-expectation'],
      },
      {
        id: 'm4-c2-q4-req-2',
        label: '2. Compute $\\text{Var}(SY) = E[(SY)^2] - (E[SY])^2$ (Avoid the $\\text{Var}(S)\\text{Var}(Y)$ Trap!)',
        whatYouNeed:
          'By independence, $E[SY] = E[S]E[Y] = (-0.4)(0) = 0$, and $E[(SY)^2] = E[S^2]E[Y^2] = 1 \\cdot 100 = 100$. Therefore $\\text{Var}(SY) = 100 - 0^2 = 100$. Never write $\\text{Var}(S)\\text{Var}(Y) = 0.84 \\times 100 = 84$ (Option C trap)!',
        formulaLatex: '\\text{Var}(SY) = E[S^2]E[Y^2] - (E[S]E[Y])^2 = (1)(100) - 0^2 = 100',
        tinyExample:
          'Edge-case sanity check: set $p = 1$ so $2X - 1 = +1$ always. Then $\\text{Var}(1 \\cdot Y)$ MUST be $100$ — instantly killing any formula containing $p(1-p) = 0$!',
        prereqNodeIds: ['p2-variance', 'p2-prob-cond', 'p2-normal'],
      },
    ],
    takeaways: [
      'NEVER write $\\text{Var}(UV) = \\text{Var}(U)\\text{Var}(V)$ for independent products! Always expand $\\text{Var}(UV) = E[U^2]E[V^2] - (E[U]E[V])^2$.',
      'Whenever $X \\in \\{0, 1\\}$, recognize $2X - 1 \\in \\{-1, +1\\}$ as a **Rademacher sign flip** whose square is identically $1$.',
      'Sanity-test answers on boundary cases like $p = 1$ (deterministic $+1$): if a candidate answer vanishes or shrinks when $p = 1$, it is wrong!',
    ],
  },

  // =========================================================================
  // 6. GATE DA 2026 · Q.62 (m4-c2-q5) — Pairwise Differences → Sample Variance
  // =========================================================================
  'm4-c2-q5': {
    questionId: 'm4-c2-q5',
    questionBreakdown: [
      {
        piece: '$x_1, x_2, \\dots, x_{100}$ ... with sample mean $\\bar{x} = \\frac{1}{100}\\sum_{i=1}^{100} x_i$',
        meaning:
          'You have $n = 100$ fixed real data points whose average is $\\bar{x}$, which automatically forces the sum of centered deviations to be zero: $\\sum_{i=1}^{100} (x_i - \\bar{x}) = 0$.',
        unpackNodeIds: ['p2-sample-mean', 'p2-sigma-sum'],
      },
      {
        piece: '$\\frac{1}{2000}\\sum_{i=1}^{100}\\sum_{j=1}^{100} (x_i - x_j)^2 = 99$',
        meaning:
          'A scaled **double sum** of squared gaps $(x_i - x_j)^2$ over all $100 \\times 100$ ordered pairs $(i, j)$ equals $99$.',
        unpackNodeIds: ['p2-sigma-sum', 'p2-sample-mean'],
      },
      {
        piece: '$\\frac{1}{99}\\sum_{i=1}^{100} (x_i - \\bar{x})^2$',
        meaning:
          'This target expression is the **unbiased sample variance** $s^2 = \\frac{1}{n - 1}\\sum_{i=1}^n (x_i - \\bar{x})^2$ with $n = 100$ ($n - 1 = 99$).',
        unpackNodeIds: ['p2-sample-mean', 'p2-variance'],
      },
    ],
    whatWeAreSolvingFor:
      'Convert the given double sum of all pairwise squared differences $\\sum_i\\sum_j (x_i - x_j)^2$ into the single centered sum $\\sum_i (x_i - \\bar{x})^2$ and divide by $99$ to get the sample variance $s^2$.',
    requirements: [
      {
        id: 'm4-c2-q5-req-1',
        label: '1. Center Pairwise Differences Around $\\bar{x}$ So the Cross-Term Vanishes',
        whatYouNeed:
          'Write $d_i = x_i - \\bar{x}$ (so $\\sum_{i=1}^n d_i = 0$) and rewrite $(x_i - x_j)^2 = (d_i - d_j)^2 = d_i^2 - 2d_i d_j + d_j^2$. Summing over all $i, j \\in \\{1, \\dots, n\\}$ kills $-2(\\sum d_i)(\\sum d_j) = 0$ and leaves $n\\sum d_i^2 + n\\sum d_j^2 = 2n\\sum_{i=1}^n (x_i - \\bar{x})^2$.',
        formulaLatex: '\\sum_{i=1}^{n}\\sum_{j=1}^{n} (x_i - x_j)^2 = 2n\\sum_{i=1}^{n} (x_i - \\bar{x})^2',
        tinyExample:
          'Check on $n = 2$ points $\\{0, 2\\}$ ($\\bar{x} = 1$): double sum $= 0 + 4 + 4 + 0 = 8$, and $2(2)[(0-1)^2 + (2-1)^2] = 4(2) = 8$!',
        prereqNodeIds: ['p2-sigma-sum', 'p2-sample-mean'],
      },
      {
        id: 'm4-c2-q5-req-2',
        label: '2. Plug $n = 100$ Into the Given Equation & Divide by $n - 1 = 99$',
        whatYouNeed:
          'With $n = 100$, $2n = 200$, so $\\frac{200}{2000}\\sum_{i=1}^{100}(x_i - \\bar{x})^2 = \\frac{1}{10}\\sum(x_i - \\bar{x})^2 = 99 \\implies \\sum(x_i - \\bar{x})^2 = 990$. Dividing by $99$ yields $\\frac{990}{99} = 10$.',
        formulaLatex: '\\frac{200}{2000}\\sum_{i=1}^{100} (x_i - \\bar{x})^2 = 99 \\implies \\sum_{i=1}^{100}(x_i - \\bar{x})^2 = 990 \\implies s^2 = \\frac{990}{99} = 10',
        tinyExample:
          'Direct shortcut: $\\sum_i\\sum_j(x_i - x_j)^2 = 2n(n-1)s^2 \\implies \\frac{2(100)(99)s^2}{2000} = 9.9\\,s^2 = 99 \\implies s^2 = 10$.',
        prereqNodeIds: ['p2-sample-mean', 'p2-variance'],
      },
    ],
    takeaways: [
      'Memorize the pairwise-spread identity **$\\sum_{i=1}^n\\sum_{j=1}^n (x_i - x_j)^2 = 2n\\sum_{i=1}^n (x_i - \\bar{x})^2 = 2n(n-1)s^2$** — it is the sample twin of $E[(X_1 - X_2)^2] = 2\\sigma^2$.',
      'Watch ordered vs. unordered sums: all $n^2$ pairs $(i, j)$ carry factor **$2n$**, whereas unordered pairs $i < j$ carry factor **$n$**.',
      'If you ever forget the constant under exam pressure, test it in 5 seconds on the 2-point dataset $\\{0, 2\\}$!',
    ],
  },

  // =========================================================================
  // 7. GATE DA 2025 · Q.20 (m4-c3-q3) — Affine Transform of Z ~ N(0, 1)
  // =========================================================================
  'm4-c3-q3': {
    questionId: 'm4-c3-q3',
    questionBreakdown: [
      {
        piece: '$Z \\sim \\mathcal{N}(0, 1)$',
        meaning:
          '$Z$ is Standard Normal, which immediately hands you three moments: $E[Z] = 0$, $\\text{Var}(Z) = 1$, and $E[Z^2] = 1$.',
        unpackNodeIds: ['p2-normal', 'p2-variance'],
      },
      {
        piece: '$X = aZ + b$ for real constants $a, b$',
        meaning:
          '$X$ is a straight-line rescaling and shift of $Z$: $+b$ moves the center (mean), $|a|$ stretches the spread, and the **sign** of $a$ flips or keeps direction.',
        unpackNodeIds: ['p2-linearity', 'p2-variance'],
      },
      {
        piece: '$E[X] = 1$',
        meaning:
          'The mean of $aZ + b$ equals $1$; since $E[Z] = 0$, this pins down $b$ immediately.',
        unpackNodeIds: ['p2-linearity', 'p2-expectation'],
      },
      {
        piece: '$E[(X - E[X])Z] = -2$ and $\\text{Var}(X) = 4$',
        meaning:
          'Because $E[Z] = 0$, $E[(X - E[X])Z]$ is literally **$\\text{Cov}(X, Z) = -2$**, which locks in BOTH the magnitude and the negative sign of $a$ (whereas $\\text{Var}(X) = a^2 = 4$ alone only gives $|a| = 2$).',
        unpackNodeIds: ['p2-cov-corr', 'p2-variance'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the mean, signed covariance with $Z$, and variance of $X = aZ + b$ to uniquely determine the pair of real constants $(a, b)$.',
    requirements: [
      {
        id: 'm4-c3-q3-req-1',
        label: '1. Find $b$ Instantly via Linearity of Expectation ($E[aZ + b] = b$)',
        whatYouNeed:
          'Apply Linearity to $X = aZ + b$ using $E[Z] = 0$: $E[X] = aE[Z] + b = a(0) + b = b$. Since $E[X] = 1$, we immediately get $b = 1$ (eliminating Options C and D).',
        formulaLatex: 'E[X] = aE[Z] + b = a(0) + b = b = 1',
        tinyExample:
          'If $Z \\sim \\mathcal{N}(0, 1)$ and $X = -5Z + 7$, then $E[X] = 7$ regardless of the slope $-5$.',
        prereqNodeIds: ['p2-linearity', 'p2-normal', 'p2-expectation'],
      },
      {
        id: 'm4-c3-q3-req-2',
        label: '2. Lock In $a$ (Including Its Sign!) Using $E[(X - E[X])Z] = \\text{Cov}(X, Z)$',
        whatYouNeed:
          'Notice $X - E[X] = (aZ + b) - b = aZ$. Plugging into $E[(X - E[X])Z] = -2$ gives $E[aZ^2] = aE[Z^2] = a(1) = -2 \\implies a = -2$. Finally cross-check $\\text{Var}(X) = a^2\\text{Var}(Z) = (-2)^2(1) = 4$ ✓!',
        formulaLatex: 'E[(X - E[X])Z] = E[(aZ)Z] = a\\,E[Z^2] = a = -2, \\qquad \\text{Var}(X) = (-2)^2(1) = 4',
        tinyExample:
          'Why $\\text{Var}(X) = 4$ isn’t enough: both $a = +2$ and $a = -2$ give $\\text{Var}(X) = 4$, yet $a = +2$ gives $\\text{Cov}(X, Z) = +2 \\neq -2$!',
        prereqNodeIds: ['p2-cov-corr', 'p2-variance', 'p2-normal'],
      },
    ],
    takeaways: [
      'Whenever $E[Z] = 0$, recognize $E[(X - E[X])Z]$ on sight as **$\\text{Cov}(X, Z)$**!',
      'Never extract $a$ solely from $\\text{Var}(aZ + b) = a^2\\text{Var}(Z)$ — squaring destroys the **sign** of $a$, which is why GATE includes both $+2$ and $-2$ as options.',
      'For $X = aZ + b$ with $Z \\sim \\mathcal{N}(0, 1)$, read off $b = E[X]$ and $a = \\text{Cov}(X, Z)$ in 5 seconds, then verify $a^2 = \\text{Var}(X)$.',
    ],
  },

  // =========================================================================
  // 8. GATE DA 2026 · Q.63 (m4-c3-q4) — Parabolic Conditional Uniform → ρ = 0
  // =========================================================================
  'm4-c3-q4': {
    questionId: 'm4-c3-q4',
    questionBreakdown: [
      {
        piece: '$X \\sim \\text{Uniform}(-1, 1)$',
        meaning:
          '$X$ has a flat PDF $f_X(x) = \\frac{1}{2}$ symmetric around $0$, so EVERY odd power vanishes ($E[X] = 0$, $E[X^3] = 0$) and $\\text{Var}(X) = \\frac{2^2}{12} = \\frac{1}{3} > 0$.',
        unpackNodeIds: ['p2-uniform', 'p2-expectation', 'p2-variance'],
      },
      {
        piece: '$Y \\mid (X = x) \\sim \\text{Uniform}(x^2 - 0.1,\\; x^2 + 0.1)$',
        meaning:
          'Once $X = x$ is fixed, $Y$ is uniformly spread in a narrow $\\pm 0.1$ strip centered right at the parabola **$x^2$** — so its conditional midpoint mean is $E[Y \\mid X = x] = x^2$.',
        unpackNodeIds: ['p2-uniform', 'p2-prob-cond', 'p2-iterated-exp'],
      },
      {
        piece: 'Pearson correlation coefficient $\\rho(X, Y)$',
        meaning:
          'The scale-free linear correlation $\\rho(X, Y) = \\frac{E[XY] - E[X]E[Y]}{\\sigma_X \\sigma_Y}$, which measures ONLY straight-line tilt (requires $\\sigma_X, \\sigma_Y > 0$).',
        unpackNodeIds: ['p2-cov-corr', 'p2-variance'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the Pearson linear correlation $\\rho(X, Y)$ between a zero-symmetric $X$ and a variable $Y$ tightly clustered around the even parabola $y = x^2$.',
    requirements: [
      {
        id: 'm4-c3-q4-req-1',
        label: '1. Compute $E[XY]$ via Iterated Expectation (EVE) Without Finding $f_Y(y)$',
        whatYouNeed:
          'Pull the known $X$ outside the inner conditional expectation: $E[XY] = E[E[XY \\mid X]] = E[X \\cdot E[Y \\mid X]]$. Since $Y \\mid (X = x) \\sim \\text{Uniform}(x^2 - 0.1, x^2 + 0.1)$ has midpoint $E[Y \\mid X = x] = x^2$, this collapses cleanly to $E[XY] = E[X \\cdot X^2] = E[X^3]$.',
        formulaLatex: 'E[XY] = E\\!\\big[X \\cdot E[Y \\mid X]\\big] = E[X \\cdot X^2] = E[X^3]',
        tinyExample:
          'Notice how EVE completely bypasses computing the ugly marginal PDF $f_Y(y)$ or $\\text{Var}(Y)$!',
        prereqNodeIds: ['p2-iterated-exp', 'p2-uniform'],
      },
      {
        id: 'm4-c3-q4-req-2',
        label: '2. Kill Odd Moments by Symmetry on $(-1, 1)$ & Verify $\\sigma_X, \\sigma_Y > 0$',
        whatYouNeed:
          'Because $f_X(x) = \\frac{1}{2}$ is mirror-symmetric around $0$, both $E[X] = 0$ and $E[X^3] = \\int_{-1}^1 \\frac{x^3}{2}\\,dx = 0$. Hence $\\text{Cov}(X, Y) = E[XY] - E[X]E[Y] = 0 - 0 = 0$. Both variances are strictly positive ($\\text{Var}(X) = \\frac{1}{3}$ and $\\text{Var}(Y) \\ge \\frac{0.2^2}{12} > 0$), so $\\rho(X, Y) = 0$.',
        formulaLatex: '\\text{Cov}(X, Y) = E[X^3] - E[X]E[Y] = 0 - 0 = 0 \\implies \\rho(X, Y) = \\frac{0}{\\sigma_X \\sigma_Y} = 0',
        tinyExample:
          'Pick symmetric points $(-1, 1)$ and $(+1, 1)$ on $y = x^2$: the left branch slopes down while the right branch slopes up identically, making the best-fit straight line flat ($\\rho = 0$).',
        prereqNodeIds: ['p2-cov-corr', 'p2-expectation', 'p2-variance'],
      },
    ],
    takeaways: [
      'Always evaluate the **numerator $\\text{Cov}(X, Y)$ first** via $E[XY] = E[X \\cdot E[Y \\mid X]]$ — if it hits $0$, you never have to compute $\\text{Var}(Y)$ (just verify $\\text{Var}(Y) > 0$)!',
      '**Uncorrelated $\\neq$ Independent:** Even though $Y$ practically sits on the curve $y = x^2$, Pearson $\\rho$ only detects *linear* trend and equals exact $0$.',
      '10-second pattern: whenever $X$ is symmetric around $0$ and $E[Y \\mid X = x]$ is an **even** function ($x^2, |x|, \\cos x$), $x \\cdot E[Y \\mid X = x]$ is odd $\\implies \\rho(X, Y) = 0$!',
    ],
  },

  // =========================================================================
  // 9. GATE DA 2025 · Q.36 (m5-c1-q2) — Var(((X - μ)/σ)²) = Var(χ²_1) = 2
  // =========================================================================
  'm5-c1-q2': {
    questionId: 'm5-c1-q2',
    questionBreakdown: [
      {
        piece: '$X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ ... with $\\sigma > 0$',
        meaning:
          '$X$ is ANY Normal random variable with mean $\\mu$ and positive standard deviation $\\sigma$ (so dividing by $\\sigma$ is valid).',
        unpackNodeIds: ['p2-normal'],
      },
      {
        piece: '$Y = \\left(\\frac{X - \\mu}{\\sigma}\\right)^2$',
        meaning:
          'First standardize $X$ into $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$, then square it: $Y = Z^2$. Notice $\\mu$ and $\\sigma$ completely cancel out of $Y$’s distribution!',
        unpackNodeIds: ['p2-normal', 'p2-chi2'],
      },
      {
        piece: 'What is $\\text{Var}(Y)$?',
        meaning:
          'Find the **variance** (NOT the mean $E[Y] = 1$, and NOT the fourth moment $E[Z^4] = 3$!) of the squared Standard Normal $Y = Z^2 \\sim \\chi^2_1$.',
        unpackNodeIds: ['p2-variance', 'p2-chi2'],
      },
    ],
    whatWeAreSolvingFor:
      'Standardize $X$ into $Z \\sim \\mathcal{N}(0, 1)$ and compute the variance of $Y = Z^2 \\sim \\chi^2_1$.',
    requirements: [
      {
        id: 'm5-c1-q2-req-1',
        label: '1. Standardize $X$ Into $Z \\sim \\mathcal{N}(0, 1)$ and Recognize $Y = Z^2 \\sim \\chi^2_1$',
        whatYouNeed:
          'Subtracting $\\mu$ and dividing by $\\sigma$ yields $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$, completely free of $\\mu$ and $\\sigma$ (instantly ruling out Option C, $\\sigma^2$). By definition, squaring $1$ Standard Normal gives $Y = Z^2 \\sim \\chi^2_1$.',
        formulaLatex: 'Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1) \\implies Y = Z^2 \\sim \\chi^2_1',
        tinyExample:
          'Whether $X \\sim \\mathcal{N}(50, 9)$ or $X \\sim \\mathcal{N}(-3, 100)$, $Y = ((X - \\mu)/\\sigma)^2$ ALWAYS has the exact same $\\chi^2_1$ distribution.',
        prereqNodeIds: ['p2-normal', 'p2-chi2'],
      },
      {
        id: 'm5-c1-q2-req-2',
        label: '2. Apply $\\text{Var}(\\chi^2_k) = 2k$ (or Derive $E[Z^4] - (E[Z^2])^2 = 3 - 1 = 2$)',
        whatYouNeed:
          'For $V \\sim \\chi^2_k$, $E[V] = k$ and $\\text{Var}(V) = 2k$. Setting $k = 1$ gives $\\text{Var}(Y) = 2(1) = 2$. Equivalently from moments of $Z \\sim \\mathcal{N}(0, 1)$: $E[Z^2] = 1$ and $E[Z^4] = 3$, so $\\text{Var}(Z^2) = 3 - 1^2 = 2$.',
        formulaLatex: '\\text{Var}(Y) = \\text{Var}(\\chi^2_1) = 2(1) = 2 \\qquad \\big(\\text{or } E[Z^4] - (E[Z^2])^2 = 3 - 1^2 = 2\\big)',
        tinyExample:
          'Watch the distractors: $1$ is $E[Z^2]$ (mean), $3$ is $E[Z^4]$ (second moment of $Y$), and $3 - 1^2 = 2$ is the variance!',
        prereqNodeIds: ['p2-chi2', 'p2-variance', 'p2-normal'],
      },
    ],
    takeaways: [
      'Memorize $\\chi^2_k$ moments cold: **mean $= k$**, **variance $= 2k$** — for $Z^2 \\sim \\chi^2_1$, that gives $\\text{Var}(Z^2) = 2$ in 3 seconds.',
      'Memorize the even Standard Normal moments $E[Z^2] = 1$ and $E[Z^4] = 3$ so you can always re-derive $\\text{Var}(Z^2) = 3 - 1 = 2$ from scratch.',
      'Any time you see $\\frac{X - \\mu}{\\sigma}$, immediately strip out $\\mu$ and $\\sigma$: the answer CANNOT depend on $\\mu$ or $\\sigma$!',
    ],
  },

  // =========================================================================
  // 10. GATE DA 2025 · Q.40 (m5-c1-q3) — CLT Approximation of Bernoulli Sum
  // =========================================================================
  'm5-c1-q3': {
    questionId: 'm5-c1-q3',
    questionBreakdown: [
      {
        piece: '$X_1, X_2, \\dots, X_{300}$ be iid $\\text{Bernoulli}(0.25)$',
        meaning:
          '$n = 300$ independent $0/1$ trials, each with $p = 0.25 = \\frac{1}{4}$, so $\\mu = \\frac{1}{4}$ and $\\sigma^2 = p(1 - p) = \\frac{1}{4}\\cdot\\frac{3}{4} = \\frac{3}{16}$.',
        unpackNodeIds: ['p2-iid', 'p2-bernoulli'],
      },
      {
        piece: '$Y = \\sum_{i=1}^{300} X_i$',
        meaning:
          '$Y$ is the **sum** (not the average $\\bar{X}$!) of all $300$ trials — i.e., $Y \\sim \\text{Binomial}(300, 0.25)$ with $E[Y] = np = 75$ and $\\text{Var}(Y) = np(1 - p) = 56.25$.',
        unpackNodeIds: ['p2-sigma-sum', 'p2-bernoulli', 'p2-iid'],
      },
      {
        piece: 'Using the Central Limit Theorem (with $\\Phi$ denoting the standard normal CDF)',
        meaning:
          'Standardize $Y$ into $Z = \\frac{Y - \\mu_Y}{\\sigma_Y} \\approx \\mathcal{N}(0, 1)$ and express the interval probability using $\\Phi(z) = P(Z \\le z)$.',
        unpackNodeIds: ['p2-clt', 'p2-normal'],
      },
      {
        piece: '$P(60 \\le Y \\le 90)$',
        meaning:
          'Convert both endpoints $60$ and $90$ into $Z$-scores and evaluate $P(z_{\\text{low}} \\le Z \\le z_{\\text{high}}) = \\Phi(z_{\\text{high}}) - \\Phi(z_{\\text{low}})$.',
        unpackNodeIds: ['p2-normal', 'p2-clt'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the mean and standard deviation of the sum $Y \\sim \\text{Binomial}(300, 0.25)$ and use CLT standardization to approximate $P(60 \\le Y \\le 90)$ in terms of $\\Phi$.',
    requirements: [
      {
        id: 'm5-c1-q3-req-1',
        label: '1. Find $\\mu_Y = np$ and $\\sigma_Y = \\sqrt{np(1 - p)}$ Using Clean Fractions',
        whatYouNeed:
          'With $n = 300$ and $p = \\frac{1}{4}$, $E[Y] = 300(\\frac{1}{4}) = 75$ and $\\text{Var}(Y) = 300(\\frac{1}{4})(\\frac{3}{4}) = \\frac{900}{16}$. Taking the square root in fraction form avoids messy decimals: $\\sigma_Y = \\frac{\\sqrt{900}}{\\sqrt{16}} = \\frac{30}{4} = 7.5$.',
        formulaLatex: '\\mu_Y = 300\\left(\\frac{1}{4}\\right) = 75, \\qquad \\sigma_Y = \\sqrt{300 \\cdot \\frac{1}{4} \\cdot \\frac{3}{4}} = \\sqrt{\\frac{900}{16}} = \\frac{30}{4} = 7.5',
        tinyExample:
          'Notice how keeping fractions exact turns $\\sqrt{56.25}$ straight into $\\sqrt{900/16} = 30/4 = 7.5$ with zero calculator!',
        prereqNodeIds: ['p2-bernoulli', 'p2-iid', 'p2-variance'],
      },
      {
        id: 'm5-c1-q3-req-2',
        label: '2. Standardize Both Endpoints Into $Z$-Scores & Apply $\\Phi(b) - \\Phi(a)$',
        whatYouNeed:
          'Subtract $75$ and divide by $7.5$: $z_{\\text{low}} = \\frac{60 - 75}{7.5} = -2$ and $z_{\\text{high}} = \\frac{90 - 75}{7.5} = +2$. By CLT, $P(60 \\le Y \\le 90) \\approx P(-2 \\le Z \\le 2) = \\Phi(2) - \\Phi(-2)$.',
        formulaLatex: 'P(60 \\le Y \\le 90) = P\\!\\left(\\frac{60 - 75}{7.5} \\le \\frac{Y - 75}{7.5} \\le \\frac{90 - 75}{7.5}\\right) \\approx \\Phi(2) - \\Phi(-2)',
        tinyExample:
          'Kill Option D ($2\\Phi(2)$) instantly: since $\\Phi(2) \\approx 0.977$, $2\\Phi(2) \\approx 1.95 > 1$ is an impossible probability (the true identity is $2\\Phi(2) - 1$)!',
        prereqNodeIds: ['p2-clt', 'p2-normal'],
      },
    ],
    takeaways: [
      'Keep $p$ and $1 - p$ as exact fractions ($\\frac{1}{4} \\cdot \\frac{3}{4} = \\frac{3}{16}$) so square roots like $\\sqrt{900/16} = 7.5$ simplify effortlessly.',
      'Check whether the target is the **sum** $Y = \\sum X_i$ ($\\text{SD} = \\sigma\\sqrt{n}$) or the **average** $\\bar{X} = Y/n$ ($\\text{SD} = \\sigma/\\sqrt{n}$)!',
      'Always sanity-check probability bounds ($0 \\le P \\le 1$): options like $2\\Phi(2) > 1$ are dead on arrival!',
    ],
  },

  // =========================================================================
  // 11. GATE DA 2026 · Q.53 Pattern (m5-c1-q4) — Chi-Square & Cochran Split MSQ
  // =========================================================================
  'm5-c1-q4': {
    questionId: 'm5-c1-q4',
    questionBreakdown: [
      {
        piece: '$X_1, X_2, \\dots, X_n$ ($n \\ge 3$) be iid $\\mathcal{N}(0, 1)$',
        meaning:
          'You have at least $3$ independent Standard Normal variables — importantly, $n \\ge 3$ guarantees $X_1$ and $X_n$ are two **distinct** independent variables (and $n \\neq 1$).',
        unpackNodeIds: ['p2-iid', 'p2-normal'],
      },
      {
        piece: 'sample mean $\\bar{X} = \\frac{1}{n}\\sum_{i=1}^n X_i$',
        meaning:
          'The average of the $n$ Standard Normals is itself Normal with mean $0$ and variance $\\frac{1}{n}$, so scaling by $\\sqrt{n}$ makes $\\sqrt{n}\\bar{X} \\sim \\mathcal{N}(0, 1)$.',
        unpackNodeIds: ['p2-sample-mean', 'p2-normal'],
      },
      {
        piece: 'Which of the following statements is/are TRUE?',
        meaning:
          'MSQ (one or more options correct!): test each squared-sum expression to see how many **independent** $\\mathcal{N}(0, 1)$ squares it contains (its exact $\\chi^2$ degrees of freedom).',
        unpackNodeIds: ['p2-chi2'],
      },
    ],
    whatWeAreSolvingFor:
      'Determine which of the four squared expressions built from i.i.d. $\\mathcal{N}(0, 1)$ variables follow the claimed $\\chi^2$ distributions (and catch the wrong df in Option D).',
    requirements: [
      {
        id: 'm5-c1-q4-req-1',
        label: '1. Direct $\\chi^2_k$ Definition Tests Options A and C Immediately',
        whatYouNeed:
          'By definition, summing the squares of $k$ independent $\\mathcal{N}(0, 1)$ variables produces $\\chi^2_k$. Thus $\\sum_{i=1}^n X_i^2 \\sim \\chi^2_n$ (Option A TRUE), and because $n \\ge 3$ ensures $1 \\neq n$, $X_1$ and $X_n$ are independent $\\mathcal{N}(0, 1)$ so $X_1^2 + X_n^2 \\sim \\chi^2_2$ (Option C TRUE).',
        formulaLatex: '\\sum_{i=1}^{n} X_i^2 \\sim \\chi^2_n, \\qquad X_1^2 + X_n^2 \\sim \\chi^2_2 \\;\\;(n \\ge 3 \\implies X_1 \\perp X_n)',
        tinyExample:
          'Think of $\\chi^2_k$ as a counter: count how many *independent* $\\mathcal{N}(0, 1)$ variables you squared and added!',
        prereqNodeIds: ['p2-chi2', 'p2-iid', 'p2-normal'],
      },
      {
        id: 'm5-c1-q4-req-2',
        label: '2. Cochran’s Split ($\\chi^2_n = \\chi^2_{n-1} + \\chi^2_1$) Proves Option B and Kills Option D',
        whatYouNeed:
          'Algebraically $\\sum_{i=1}^n X_i^2 = \\sum_{i=1}^n (X_i - \\bar{X})^2 + (\\sqrt{n}\\bar{X})^2$. Because $\\bar{X} \\sim \\mathcal{N}(0, 1/n)$, $\\sqrt{n}\\bar{X} \\sim \\mathcal{N}(0, 1)$ is a **single** Standard Normal — so $(\\sqrt{n}\\bar{X})^2 \\sim \\chi^2_1$, NOT $\\chi^2_n$ (Option D FALSE!). By Cochran’s theorem, the remaining residual sum takes the other $n - 1$ df: $\\sum_{i=1}^n (X_i - \\bar{X})^2 \\sim \\chi^2_{n-1}$ (Option B TRUE).',
        formulaLatex: '\\underbrace{\\sum_{i=1}^{n} X_i^2}_{\\chi^2_n} = \\underbrace{\\sum_{i=1}^{n} (X_i - \\bar{X})^2}_{\\chi^2_{n-1}} + \\underbrace{(\\sqrt{n}\\bar{X})^2}_{\\chi^2_1 \\;(\\neq \\chi^2_n)}',
        tinyExample:
          '2-second mean check on Option D: $E[(\\sqrt{n}\\bar{X})^2] = n\\,\\text{Var}(\\bar{X}) = n(1/n) = 1$, whereas $E[\\chi^2_n] = n \\ge 3 \\neq 1$!',
        prereqNodeIds: ['p2-chi2', 'p2-sample-mean', 'p2-variance'],
      },
    ],
    takeaways: [
      'Memorize Cochran’s degree-of-freedom conservation law: $\\underbrace{\\sum X_i^2}_{\\chi^2_n} = \\underbrace{\\sum(X_i - \\bar{X})^2}_{\\chi^2_{n-1}} + \\underbrace{(\\sqrt{n}\\bar{X})^2}_{\\chi^2_1}$.',
      'Fastest MSQ killer for any claimed $\\chi^2_k$ option: compute its **expectation** — if $E[\\text{term}] \\neq k$, it CANNOT be $\\chi^2_k$!',
      'Notice small inequalities in stems like $n \\ge 3$: they guarantee $1 \\neq n$ (so $X_1, X_n$ are distinct) and $n \\neq 1$ (so $\\chi^2_1 \\neq \\chi^2_n$).',
    ],
  },

  // =========================================================================
  // 12. GATE DA 2026 · Q.62 (m5-c1-q5) — Sampling Variance via Pairwise Gaps
  // =========================================================================
  'm5-c1-q5': {
    questionId: 'm5-c1-q5',
    questionBreakdown: [
      {
        piece: '$x_1, x_2, \\dots, x_{100}$ ... sample mean $\\bar{x} = \\frac{1}{100}\\sum_{i=1}^{100} x_i$',
        meaning:
          'A dataset of size $n = 100$ with sample mean $\\bar{x}$, whose centered residuals $r_i = x_i - \\bar{x}$ satisfy the fundamental constraint $\\sum_{i=1}^{100} r_i = 0$.',
        unpackNodeIds: ['p2-sample-mean', 'p2-sigma-sum'],
      },
      {
        piece: '$\\frac{1}{2000}\\sum_{i=1}^{100}\\sum_{j=1}^{100} (x_i - x_j)^2 = 99$',
        meaning:
          'You are given a scaled sum of squared distances between ALL $n^2 = 10{,}000$ ordered pairs $(x_i, x_j)$, equal to $99$.',
        unpackNodeIds: ['p2-sigma-sum', 'p2-sample-mean'],
      },
      {
        piece: '$\\frac{1}{99}\\sum_{i=1}^{100} (x_i - \\bar{x})^2$',
        meaning:
          'Recognize this immediately as the **Bessel-corrected unbiased sample variance** $s^2 = \\frac{1}{n - 1}\\sum_{i=1}^n (x_i - \\bar{x})^2$ with $n - 1 = 99$ degrees of freedom!',
        unpackNodeIds: ['p2-sample-mean', 'p2-variance'],
      },
    ],
    whatWeAreSolvingFor:
      'Relate the double sum of all pairwise squared differences to the Bessel-corrected sample variance $s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$ and solve for $s^2$.',
    requirements: [
      {
        id: 'm5-c1-q5-req-1',
        label: '1. Connect Pairwise Squared Gaps to Unbiased Sample Variance $s^2$',
        whatYouNeed:
          'Inserting $\\pm \\bar{x}$ into $(x_i - x_j)^2 = ((x_i - \\bar{x}) - (x_j - \\bar{x}))^2$ kills the cross-term via $\\sum_{i=1}^n (x_i - \\bar{x}) = 0$, giving the exact identity $\\sum_{i=1}^n\\sum_{j=1}^n (x_i - x_j)^2 = 2n\\sum_{i=1}^n (x_i - \\bar{x})^2 = 2n(n - 1)s^2$.',
        formulaLatex: '\\sum_{i=1}^{n}\\sum_{j=1}^{n} (x_i - x_j)^2 = 2n\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = 2n(n - 1)s^2',
        tinyExample:
          'On $\\{1, 5\\}$ ($n = 2, \\bar{x} = 3, s^2 = 8$): double sum $= 0 + 16 + 16 + 0 = 32$, and $2(2)(1)(8) = 32$.',
        prereqNodeIds: ['p2-sample-mean', 'p2-sigma-sum', 'p2-variance'],
      },
      {
        id: 'm5-c1-q5-req-2',
        label: '2. Substitute $n = 100$ and Solve One Linear Equation for $s^2$',
        whatYouNeed:
          'Replace $\\sum_i\\sum_j(x_i - x_j)^2$ with $2(100)(99)s^2$: $\\frac{2(100)(99)s^2}{2000} = 99 \\implies \\frac{99}{10}s^2 = 99 \\implies s^2 = 10$.',
        formulaLatex: '\\frac{2(100)(99)s^2}{2000} = 99 \\implies \\frac{99}{10}s^2 = 99 \\implies s^2 = 10',
        tinyExample:
          'Notice how the factor $99$ cancels cleanly on both sides, leaving $s^2 / 10 = 1 \\implies s^2 = 10$!',
        prereqNodeIds: ['p2-sample-mean'],
      },
    ],
    takeaways: [
      'Unbiased sample variance $s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$ equals **half the average squared distance** between distinct pairs: $s^2 = \\frac{1}{2n(n-1)}\\sum_{i=1}^n\\sum_{j=1}^n (x_i - x_j)^2$.',
      'Watch out for dividing by $n = 100$ instead of $n - 1 = 99$: Bessel’s correction reflects the $1$ degree of freedom used by $\\sum (x_i - \\bar{x}) = 0$.',
      'Always verify scaling constants on a 2-point toy sample like $\\{0, 2\\}$ before locking in a NAT answer.',
    ],
  },

  // =========================================================================
  // 13. IITM Sleeping Giant MSQ #1 (m5-c2-q3) — p-value, α, β & Power
  // =========================================================================
  'm5-c2-q3': {
    questionId: 'm5-c2-q3',
    questionBreakdown: [
      {
        piece: 'frequentist hypothesis test of $H_0$ vs $H_1$ at significance level $\\alpha$',
        meaning:
          '$H_0$ (null) and $H_1$ (alternative) are fixed non-random states of nature; $\\alpha = P(\\text{Reject } H_0 \\mid H_0)$ caps the false-positive rate if $H_0$ is true.',
        unpackNodeIds: ['p2-hyp-test', 'p2-prob-cond'],
      },
      {
        piece: 'observed $p$-value is $0.03$ ... probability that $H_0$ is true',
        meaning:
          'Option A tests the **Prosecutor’s Fallacy**: $p$-value is $P(\\text{extreme data} \\mid H_0)$, NEVER $P(H_0 \\text{ true} \\mid \\text{data})$!',
        unpackNodeIds: ['p2-pvalue', 'p2-prob-cond'],
      },
      {
        piece: 'rejected at $\\alpha = 0.01$ ... also be rejected at $\\alpha = 0.05$',
        meaning:
          'Option B tests the **nested rejection rule** ($\\text{Reject} \\iff p \\le \\alpha$): passing a stricter bar ($p \\le 0.01$) automatically passes a looser bar ($p \\le 0.05$).',
        unpackNodeIds: ['p2-pvalue', 'p2-hyp-test'],
      },
      {
        piece: 'increasing the sample size $n$ increases statistical power ($1 - \\beta$)',
        meaning:
          'Option C asks whether more data improves detection of a true non-null effect ($\\Delta > 0$) at fixed $\\alpha$; Option D tests the classic myth $\\alpha + \\beta = 1$.',
        unpackNodeIds: ['p2-hyp-test', 'p2-sample-mean'],
      },
    ],
    whatWeAreSolvingFor:
      'Audit all four frequentist statements about $p$-values, significance levels $\\alpha$, Type II error $\\beta$, and statistical power $1 - \\beta$ to pick EVERY statement that is ALWAYS true.',
    requirements: [
      {
        id: 'm5-c2-q3-req-1',
        label: '1. Keep Conditioning Worlds Separate: $(\\cdot \\mid H_0)$ vs. $(\\cdot \\mid H_1)$',
        whatYouNeed:
          'Write every quantity with its explicit conditioning bar: $p\\text{-value} = P(\\text{extreme data} \\mid H_0)$ (NOT $P(H_0 \\mid \\text{data})$ — kills Option A!) and $\\alpha = P(\\text{Reject} \\mid H_0)$ vs. $\\beta = P(\\text{Fail to reject} \\mid H_1)$. Because $\\alpha$ and $\\beta$ live in different worlds, $\\alpha + \\beta \\neq 1$ (kills Option D!).',
        formulaLatex: '\\alpha = P(R \\mid H_0), \\qquad \\beta = P(R^c \\mid H_1), \\qquad \\beta + \\text{Power} = 1 \\;(\\text{NOT } \\alpha + \\beta = 1)',
        tinyExample:
          'A good A/B test easily has $\\alpha = 0.05$ and $\\beta = 0.10$ ($90\\%$ power), giving $\\alpha + \\beta = 0.15 \\neq 1$.',
        prereqNodeIds: ['p2-hyp-test', 'p2-pvalue', 'p2-prob-cond'],
      },
      {
        id: 'm5-c2-q3-req-2',
        label: '2. Nested Rejection Rule ($p \\le \\alpha$) Proves Option B',
        whatYouNeed:
          'A test rejects $H_0$ at significance level $\\alpha$ iff $p\\text{-value} \\le \\alpha$. Therefore, rejecting at $\\alpha = 0.01$ implies $p \\le 0.01 < 0.05$, which guarantees rejection at $\\alpha = 0.05$ (Option B TRUE).',
        formulaLatex: 'p \\le 0.01 \\implies p \\le 0.05 \\quad (R_{0.01} \\subseteq R_{0.05})',
        tinyExample:
          'If a test yields $p = 0.004$, it beats both $0.01$ and $0.05$ (whereas $p = 0.03$ rejects at $0.05$ but NOT at $0.01$).',
        prereqNodeIds: ['p2-pvalue', 'p2-hyp-test'],
      },
      {
        id: 'm5-c2-q3-req-3',
        label: '3. Larger $n$ Shrinks Standard Error ($\\sigma / \\sqrt{n}$) and Boosts Power (Option C)',
        whatYouNeed:
          'For a fixed true non-null shift $\\Delta > 0$ and fixed $\\alpha$, increasing $n$ shrinks $\\text{SE} = \\sigma/\\sqrt{n}$ and increases signal-to-noise separation $\\frac{\\Delta\\sqrt{n}}{\\sigma}$, pulling the $H_0$ and $H_1$ sampling curves apart so $\\beta$ falls and Power $= 1 - \\beta$ rises (Option C TRUE).',
        formulaLatex: '\\text{SNR} = \\frac{|\\mu_1 - \\mu_0|}{\\sigma / \\sqrt{n}} = \\frac{\\Delta\\sqrt{n}}{\\sigma} \\uparrow \\text{ as } n \\uparrow \\implies \\text{Power } (1 - \\beta) \\uparrow',
        tinyExample:
          'Quadrupling $n$ halves the bell-curve widths under both $H_0$ and $H_1$, shrinking their overlap ($\\beta$) and boosting detection power.',
        prereqNodeIds: ['p2-hyp-test', 'p2-sample-mean'],
      },
    ],
    takeaways: [
      'Two immortal GATE MSQ traps to kill on sight: **$p\\text{-value} \\neq P(H_0 \\mid \\text{data})$** and **$\\alpha + \\beta \\neq 1$**!',
      'Memorize the rejection nesting chain: rejecting at $\\alpha = 0.01$ ALWAYS implies rejecting at $\\alpha = 0.05$ (never the reverse!).',
      'Fixed $\\alpha$ + fixed non-null effect + larger $n$ $\\implies$ smaller $\\text{SE}$ $\\implies$ smaller $\\beta$ $\\implies$ higher **Power ($1 - \\beta$)**.',
    ],
  },

  // =========================================================================
  // 14. IITM Sleeping Giant NAT #1 (m5-c2-q4) — Exact α + β for Uniform Test
  // =========================================================================
  'm5-c2-q4': {
    questionId: 'm5-c2-q4',
    questionBreakdown: [
      {
        piece: 'single observation $X$',
        meaning:
          'Sample size is $n = 1$ (no averaging and NO CLT!) — compute probabilities directly from the exact PDFs of $X$.',
        unpackNodeIds: ['p2-rv-basic'],
      },
      {
        piece: '$H_0: X \\sim \\text{Uniform}(0, 1)$ against $H_1: X \\sim \\text{Uniform}(0, 2)$',
        meaning:
          'Under $H_0$, $X$ has flat PDF $f_0(x) = 1$ on $[0, 1]$. Under $H_1$, $X$ has flat PDF $f_1(x) = \\frac{1}{2}$ on $[0, 2]$.',
        unpackNodeIds: ['p2-uniform', 'p2-hyp-test'],
      },
      {
        piece: 'rejects $H_0$ if and only if $X > 0.85$',
        meaning:
          'The cutoff $0.85$ splits the line into **rejection region** $R = (0.85, \\infty)$ and **non-rejection region** $R^c = (-\\infty, 0.85]$.',
        unpackNodeIds: ['p2-hyp-test'],
      },
      {
        piece: 'exact value of $\\alpha + \\beta$',
        meaning:
          'Compute Type I error $\\alpha = P_{H_0}(X \\in R)$ and Type II error $\\beta = P_{H_1}(X \\in R^c)$ separately, then add them.',
        unpackNodeIds: ['p2-hyp-test', 'p2-uniform'],
      },
    ],
    whatWeAreSolvingFor:
      'Integrate $f_0(x)$ over the rejection region $X > 0.85$ to get $\\alpha$, integrate $f_1(x)$ over the non-rejection region $X \\le 0.85$ to get $\\beta$, and add $\\alpha + \\beta$.',
    requirements: [
      {
        id: 'm5-c2-q4-req-1',
        label: '1. Compute Type I Error $\\alpha = P_{H_0}(X > 0.85)$ Under $\\text{Uniform}(0, 1)$',
        whatYouNeed:
          'Type I error is the chance of landing in the **rejection region** $R = (0.85, \\infty)$ when $H_0$ is true. Overlapping $(0.85, \\infty)$ with $H_0$’s support $[0, 1]$ gives $(0.85, 1]$ of width $1 - 0.85 = 0.15$ and height $1$, so $\\alpha = 0.15$.',
        formulaLatex: '\\alpha = P_{H_0}(X > 0.85) = \\int_{0.85}^{1} 1\\,dx = 1 - 0.85 = 0.15',
        tinyExample:
          'For $\\text{Uniform}(0, 1)$, probability is just interval length: $\\frac{1 - 0.85}{1 - 0} = 0.15$.',
        prereqNodeIds: ['p2-hyp-test', 'p2-uniform'],
      },
      {
        id: 'm5-c2-q4-req-2',
        label: '2. Compute Type II Error $\\beta = P_{H_1}(X \\le 0.85)$ Under $\\text{Uniform}(0, 2)$ & Add',
        whatYouNeed:
          'Type II error is the chance of landing in the **non-rejection region** $R^c = (-\\infty, 0.85]$ when $H_1$ is true. Overlapping with $[0, 2]$ gives $[0, 0.85]$ of width $0.85$ and height $\\frac{1}{2}$, so $\\beta = \\frac{0.85}{2} = 0.425$. Adding gives $\\alpha + \\beta = 0.15 + 0.425 = 0.575$.',
        formulaLatex: '\\beta = P_{H_1}(X \\le 0.85) = \\int_{0}^{0.85} \\frac{1}{2}\\,dx = 0.425 \\implies \\alpha + \\beta = 0.15 + 0.425 = 0.575',
        tinyExample:
          'Don’t flip the region for $\\beta$: integrating $H_1$ over $X > 0.85$ gives $\\frac{2 - 0.85}{2} = 0.575$, which is **Power** ($1 - \\beta$), NOT $\\beta$!',
        prereqNodeIds: ['p2-hyp-test', 'p2-uniform'],
      },
    ],
    takeaways: [
      'Always draw the vertical cutoff $c = 0.85$ across both PDFs: **$\\alpha$** is the $H_0$ area in $R$, while **$\\beta$** is the $H_1$ area in $R^c$.',
      'Watch each distribution’s support bounds carefully ($[0, 1]$ for $H_0$ vs. $[0, 2]$ for $H_1$) — never integrate a PDF outside its support!',
      'Notice $\\alpha + \\beta = 0.575 \\neq 1$ — a concrete numerical proof that $\\alpha$ and $\\beta$ are NOT complements of each other.',
    ],
  },

  // =========================================================================
  // 15. IITM Sleeping Giant MCQ #1 (m5-c2-q5) — Pearson χ² Goodness-of-Fit df
  // =========================================================================
  'm5-c2-q5': {
    questionId: 'm5-c2-q5',
    questionBreakdown: [
      {
        piece: '$200$ integer observations grouped into $6$ frequency bins (expected count $\\ge 5$)',
        meaning:
          'Sample size $N = 200$ is grouped into **$k = 6$ bins**; every $E_i \\ge 5$ guarantees the asymptotic $\\chi^2$ approximation is valid (crucially, $N = 200$ does NOT enter the df formula!).',
        unpackNodeIds: ['p2-gof-df'],
      },
      {
        piece: 'follows a $\\text{Poisson}(\\lambda)$ distribution, where $\\hat{\\lambda} = \\bar{x}$ is estimated from the sample',
        meaning:
          'The Poisson model has **$1$ unknown parameter** ($\\lambda$), and the hat $\\hat{\\lambda}$ tells you it was **estimated from the data** ($m = 1$), NOT fixed in advance ($m = 0$).',
        unpackNodeIds: ['p2-exp-poisson', 'p2-gof-df', 'p2-sample-mean'],
      },
      {
        piece: 'degrees of freedom ... Pearson $\\chi^2$ goodness-of-fit test',
        meaning:
          'Find $\\text{df} = k - 1 - m$ for $\\chi^2_{\\text{stat}} = \\sum_{i=1}^k \\frac{(O_i - E_i)^2}{E_i}$.',
        unpackNodeIds: ['p2-gof-df', 'p2-chi2'],
      },
    ],
    whatWeAreSolvingFor:
      'Count the bins ($k = 6$) and sample-estimated parameters ($m = 1$) to compute the exact degrees of freedom $\\text{df} = k - 1 - m$ for Pearson’s $\\chi^2$ goodness-of-fit test.',
    requirements: [
      {
        id: 'm5-c2-q5-req-1',
        label: '1. Apply the Pearson $\\chi^2$ Goodness-of-Fit df Formula ($k - 1 - m$)',
        whatYouNeed:
          'Start with $k = 6$ bin counts $O_1, \\dots, O_6$. Subtract **$1$** because the total count is fixed ($\\sum_{i=1}^6 O_i = 200$, forcing $\\sum(O_i - E_i) = 0$), and subtract **$m$** for every distribution parameter estimated from the sample.',
        formulaLatex: '\\text{df} = k - 1 - m',
        tinyExample:
          'If $\\lambda = 3.5$ had been specified *beforehand* ($m = 0$), $\\text{df} = 6 - 1 - 0 = 5$ (Option B). Estimating $\\hat{\\lambda}$ costs $1$ extra df!',
        prereqNodeIds: ['p2-gof-df', 'p2-chi2'],
      },
      {
        id: 'm5-c2-q5-req-2',
        label: '2. Count Estimated Parameters ($m = 1$ for Poisson) & Ignore Sample Size $N = 200$',
        whatYouNeed:
          '$\\text{Poisson}(\\lambda)$ has exactly $m = 1$ estimated parameter ($\\hat{\\lambda} = \\bar{x}$), NOT $2$ (unlike Normal $\\mathcal{N}(\\hat{\\mu}, \\hat{\\sigma}^2)$ where $m = 2$). Plugging $k = 6, m = 1$ gives $\\text{df} = 6 - 1 - 1 = 4$. Sample size $N = 200$ never enters $\\text{df}$!',
        formulaLatex: 'k = 6,\\; m = 1 \\;(\\hat{\\lambda}) \\implies \\text{df} = 6 - 1 - 1 = 4',
        tinyExample:
          'Same $6$ bins testing Normal with BOTH $\\hat{\\mu}, \\hat{\\sigma}$ estimated ($m = 2$) would give $\\text{df} = 6 - 1 - 2 = 3$.',
        prereqNodeIds: ['p2-gof-df', 'p2-exp-poisson'],
      },
    ],
    takeaways: [
      'Memorize **$\\text{df} = k - 1 - m$** for 1D $\\chi^2$ Goodness-of-Fit ($k =$ bins, $-1$ for fixed total, $-m$ for parameters with hats!).',
      'Sample size $N$ ($200$) is a distractor for goodness-of-fit $\\text{df}$ — unlike a $t$-test ($n - 1$), $\\chi^2$ GoF df depends ONLY on bins and estimated parameters.',
      'Check parameter count $m$ carefully: pre-specified $= 0$, Poisson/Exponential/Geometric $= 1$, Normal (unknown $\\mu, \\sigma$) $= 2$.',
    ],
  },

  // =========================================================================
  // 16. IITM Sleeping Giant NAT #2 (m5-c2-q6) — Conservative Proportion CI Sizing
  // =========================================================================
  'm5-c2-q6': {
    questionId: 'm5-c2-q6',
    questionBreakdown: [
      {
        piece: 'unknown click-through probability $p$',
        meaning:
          'Each user click is a $\\text{Bernoulli}(p)$ trial, so the sample click-through rate $\\hat{p} = \\frac{1}{n}\\sum X_i$ has standard error $\\text{SE}(\\hat{p}) = \\sqrt{\\frac{p(1 - p)}{n}}$.',
        unpackNodeIds: ['p2-bernoulli', 'p2-sample-mean'],
      },
      {
        piece: '$95\\%$ confidence interval (take $z_{0.025} = 1.96$)',
        meaning:
          'A two-sided $95\\%$ CI leaves $2.5\\%$ in each tail, giving critical multiplier $z_{0.025} = 1.96$ and half-width $\\text{ME} = 1.96\\sqrt{\\frac{p(1 - p)}{n}}$.',
        unpackNodeIds: ['p2-ci', 'p2-clt', 'p2-normal'],
      },
      {
        piece: 'margin of error is at most $0.049$ regardless of the true value of $p$',
        meaning:
          'Margin of Error ($E = 0.049$) is the **half-width** (the "$\\pm$" part of the CI), and "regardless of $p$" forces us to plan for the **worst-case** variance $p(1 - p) \\le 0.25$ at $p = 0.5$.',
        unpackNodeIds: ['p2-ci', 'p2-bernoulli'],
      },
      {
        piece: 'minimum sample size $n$ required',
        meaning:
          'Solve $\\text{ME}_{\\max} \\le 0.049$ for $n$ and take the smallest integer satisfying the inequality (always round UP if fractional!).',
        unpackNodeIds: ['p2-ci'],
      },
    ],
    whatWeAreSolvingFor:
      'Plug the worst-case Bernoulli variance $p(1 - p) = 0.25$ into the $95\\%$ proportion margin-of-error bound $z_{0.025}\\sqrt{p(1-p)/n} \\le 0.049$ and solve for the minimum integer $n$.',
    requirements: [
      {
        id: 'm5-c2-q6-req-1',
        label: '1. Maximize $p(1 - p)$ at $p = 0.5$ to Guarantee the Bound for Every $p$',
        whatYouNeed:
          'Since true $p \\in [0, 1]$ is unknown, complete the square: $p(1 - p) = \\frac{1}{4} - (p - \\frac{1}{2})^2 \\le \\frac{1}{4} = 0.25$, achieved at $p = 0.5$. Thus $\\sqrt{p(1 - p)} \\le 0.5$ gives the conservative worst-case Margin of Error $\\text{ME}_{\\max} = \\frac{z_{\\alpha/2}}{2\\sqrt{n}}$.',
        formulaLatex: 'p(1 - p) \\le \\frac{1}{4} \\implies \\text{ME} = z_{0.025}\\sqrt{\\frac{p(1 - p)}{n}} \\le \\frac{1.96 \\times 0.5}{\\sqrt{n}} = \\frac{0.98}{\\sqrt{n}}',
        tinyExample:
          'At $p = 0.1$, $p(1-p) = 0.09 < 0.25$; at $p = 0.5$, $p(1-p) = 0.25$ is as wide as a proportion CI can ever get!',
        prereqNodeIds: ['p2-ci', 'p2-bernoulli', 'p2-clt'],
      },
      {
        id: 'm5-c2-q6-req-2',
        label: '2. Invert $\\frac{0.98}{\\sqrt{n}} \\le 0.049$ & Square to Get $n = 400$',
        whatYouNeed:
          'Rearrange $\\frac{0.98}{\\sqrt{n}} \\le 0.049$ to $\\sqrt{n} \\ge \\frac{0.98}{0.049} = \\frac{980}{49} = 20$. Squaring both sides gives $n \\ge 20^2 = 400$. Because $400$ is already an exact integer, the minimum sample size is $400$.',
        formulaLatex: '\\sqrt{n} \\ge \\frac{0.98}{0.049} = 20 \\implies n \\ge 20^2 = 400',
        tinyExample:
          'Verify at $n = 400, p = 0.5$: $\\text{ME} = 1.96 \\times \\frac{0.5}{\\sqrt{400}} = \\frac{0.98}{20} = 0.049$ exact!',
        prereqNodeIds: ['p2-ci', 'p2-normal'],
      },
    ],
    takeaways: [
      'Memorize the conservative proportion sizing formula **$n \\ge \\left(\\frac{z_{\\alpha/2}}{2E}\\right)^2$** (using worst-case $p = 0.5 \\implies \\sqrt{p(1-p)} = 0.5$).',
      'Watch **Margin of Error (half-width $E$)** vs. **Full CI Width ($2E$)**: if a question gives full width $0.098$, halve it to $E = 0.049$ first!',
      'Always take the **ceiling** ($\\lceil n \\rceil$): if the algebra gives $400.1$, the answer is $401$, because $400$ fails the $\\le E$ guarantee.',
    ],
  },
}
