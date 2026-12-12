import type { LeanQuestionGuide } from './types'

/**
 * Machine Learning, Bayesian Networks, General Aptitude & Cross-Topic Synthesis
 * Lean Question Guides — covering all 41 `tier: 'pyq'` questions across
 * module14.ts (13), module15.ts (10), module16.ts (12), and module17.ts (6).
 */
export const ML_GA_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // MODULE 14 — SUPERVISED LEARNING & NEURAL NETWORKS (13 PYQs)
  // =========================================================================

  // 1. GATE DA 2025 · Q.34 (m14-c1-q2)
  'm14-c1-q2': {
    questionId: 'm14-c1-q2',
    questionBreakdown: [
      {
        piece: 'simple linear regression model $y = wx$ (with no intercept)',
        meaning:
          'We are fitting a single straight line forced to pass straight through the origin $(0, 0)$ — there is ONLY one slope $w$ to pick and NO constant shift $+ b$.',
        unpackNodeIds: ['mg-ols'],
      },
      {
        piece: 'fitted using ordinary least squares',
        meaning:
          'Choose $w$ to make the sum of squared vertical errors $\\sum_{i=1}^3 (y_i - w x_i)^2$ as small as possible.',
        unpackNodeIds: ['mg-ols', 'mg-loss-grad'],
      },
      {
        piece: 'dataset $\\{(-1, 1),\\; (2, -5),\\; (3, 5)\\}$',
        meaning:
          'Three training pairs $(x_1, y_1) = (-1, 1)$, $(x_2, y_2) = (2, -5)$, and $(x_3, y_3) = (3, 5)$, which form input vector $x = [-1, 2, 3]^T$ and target vector $y = [1, -5, 5]^T$.',
        unpackNodeIds: ['vec-rn', 'set-notation'],
      },
      {
        piece: 'optimal value of $w$ (rounded to 3 decimal places)',
        meaning:
          'Find the exact unique minimizer $w^*$ and convert the fraction to a decimal accurate to 3 decimal places.',
        unpackNodeIds: ['mg-deriv-opt'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the single slope $w^*$ of the best-fit line through the origin $(0, 0)$ minimizing total squared vertical error on the three given points.',
    requirements: [
      {
        id: 'm14-c1-q2-req-1',
        label: '1. Zero-Intercept OLS Formula $w^* = \\frac{\\sum x_i y_i}{\\sum x_i^2}$',
        whatYouNeed:
          'Differentiating $J(w) = \\sum_{i=1}^3 (y_i - wx_i)^2$ and setting $J\'(w) = -2\\sum x_i(y_i - wx_i) = 0$ immediately gives $w^* = \\frac{\\sum x_i y_i}{\\sum x_i^2}$ (never subtract means $\\bar{x}, \\bar{y}$ when there is no intercept!).',
        formulaLatex: 'w^* = \\frac{x^T y}{x^T x} = \\frac{\\sum_{i=1}^n x_i y_i}{\\sum_{i=1}^n x_i^2}',
        tinyExample:
          'For $(1, 2)$ and $(2, 5)$ with $y = wx$: $\\sum x_i y_i = 2 + 10 = 12$ and $\\sum x_i^2 = 1 + 4 = 5 \\implies w^* = 12/5 = 2.4$.',
        prereqNodeIds: ['mg-ols', 'mg-deriv-opt', 'dot-product'],
      },
      {
        id: 'm14-c1-q2-req-2',
        label: '2. Clean Sign Arithmetic in $x^T y$ and $x^T x$',
        whatYouNeed:
          'Compute $\\sum x_i y_i = (-1)(1) + (2)(-5) + (3)(5) = 4$ and $\\sum x_i^2 = (-1)^2 + 2^2 + 3^2 = 14$ (keep $(-1)^2 = +1 > 0$!), then divide $4/14 = 2/7 \\approx 0.286$.',
        formulaLatex: 'w^* = \\frac{(-1)(1) + (2)(-5) + (3)(5)}{(-1)^2 + 2^2 + 3^2} = \\frac{4}{14} = \\frac{2}{7} \\approx 0.286',
        tinyExample:
          'Denominator check: $\\sum x_i^2$ is a sum of squares, so it is ALWAYS strictly positive ($14 > 0$, confirming $J\'\'(w) = 28 > 0$ is a minimum).',
        prereqNodeIds: ['dot-product', 'l2-norm'],
      },
    ],
    takeaways: [
      'Spot **"no intercept ($y = wx$)"** immediately: jump straight to $w^* = (x^T y)/(x^T x)$ and NEVER center $x$ or $y$ by subtracting $\\bar{x}, \\bar{y}$.',
      'Skip expanding three quadratics — two tiny dot products ($x^T y$ and $x^T x$) give the exact normal equation in 10 seconds.',
      'Double-check negative signs: $(-1)^2 = +1$ in the denominator, while $(-1)(1) = -1$ and $(2)(-5) = -10$ keep their minus signs in the numerator.',
    ],
  },

  // 2. GATE DA 2026 · Q.55 (m14-c1-q3)
  'm14-c1-q3': {
    questionId: 'm14-c1-q3',
    questionBreakdown: [
      {
        piece: 'linear predictor $\\hat{y} = w^\\top x$',
        meaning:
          'The model’s predicted number $\\hat{y}$ is the dot product of weight vector $w$ and feature vector $x$: $w_1 x_1 + w_2 x_2$.',
        unpackNodeIds: ['dot-product', 'vec-rn'],
      },
      {
        piece: '$w = [-3,\\; 4]^\\top$ and input $x = [1,\\; 2]^\\top$',
        meaning:
          'Two 2D column vectors: weights $w_1 = -3, w_2 = 4$ and feature values $x_1 = 1, x_2 = 2$.',
        unpackNodeIds: ['vec-rn'],
      },
      {
        piece: 'true label is $y_{\\text{true}} = x_1 + x_2$',
        meaning:
          'The ground-truth target for this input is simply the sum of its two coordinates: $1 + 2 = 3$.',
        unpackNodeIds: ['mg-loss-grad'],
      },
      {
        piece: '$|y_{\\text{true}} - w^\\top x| + 0.20\\|w\\|_2^2$',
        meaning:
          'Add two separate terms: **absolute error (MAE)** $|y_{\\text{true}} - \\hat{y}|$ (NOT squared!) plus $0.20$ times the **squared** Euclidean length $w_1^2 + w_2^2$ (NOT $\\sqrt{w_1^2+w_2^2}$!).',
        unpackNodeIds: ['mg-loss-grad', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Evaluate the prediction $w^T x$, take its absolute gap from $y_{\\text{true}}$, and add the $0.20\\|w\\|_2^2$ Ridge penalty literally as written.',
    requirements: [
      {
        id: 'm14-c1-q3-req-1',
        label: '1. Compute $y_{\\text{true}}$ and Prediction $\\hat{y} = w^T x$ for the MAE Term',
        whatYouNeed:
          'Evaluate $y_{\\text{true}} = 1 + 2 = 3$ and $\\hat{y} = (-3)(1) + (4)(2) = 5$, then take the **unsquared** absolute difference $|3 - 5| = 2$.',
        formulaLatex: 'L_{\\text{data}} = |y_{\\text{true}} - w^\\top x| = |3 - (-3 + 8)| = |-2| = 2',
        tinyExample:
          'Do NOT square $|3 - 5|$ into $4$: the stem has absolute-value bars $|\\cdot|$ with exponent $1$, not $2$.',
        prereqNodeIds: ['mg-loss-grad', 'dot-product'],
      },
      {
        id: 'm14-c1-q3-req-2',
        label: '2. Evaluate the Squared $L_2$ Penalty $0.20\\|w\\|_2^2$',
        whatYouNeed:
          'Notice $\\|w\\|_2^2 = w_1^2 + w_2^2 = (-3)^2 + 4^2 = 25$ (no square root because of the $^2$!). Multiply by $0.20 = 1/5$ to get $5$, then sum $2 + 5 = 7.00$.',
        formulaLatex: 'L_{\\text{reg}} = 0.20\\|w\\|_2^2 = 0.20\\big((-3)^2 + 4^2\\big) = 0.20(25) = 5 \\implies L = 2 + 5 = 7.00',
        tinyExample:
          'Spot the $3$-$4$-$5$ triple in $w = [-3, 4]^T$: length is $5$, so squared length $\\|w\\|_2^2$ is $25$, and $20\\%$ of $25$ is $5$.',
        prereqNodeIds: ['l2-norm', 'mg-loss-grad'],
      },
    ],
    takeaways: [
      'Read every exponent and bar in a loss formula **literally** — GATE loves mixing MAE ($|y - \\hat{y}|$) with squared $L_2$ ($\\lambda\\|w\\|_2^2$).',
      'Watch the two decoy traps: squaring $|3-5|$ wrongly gives $4 + 5 = 9$, and taking unsquared $\\|w\\|_2 = 5$ wrongly gives $2 + 1 = 3$.',
      'Always split regularized losses cleanly into two lines (`Data Error` + `Weight Penalty`) before adding.',
    ],
  },

  // 3. GATE DA 2026 · Q.37 (Concept) (m14-c1-q4)
  'm14-c1-q4': {
    questionId: 'm14-c1-q4',
    questionBreakdown: [
      {
        piece: '$L_2$ (Ridge) regularization in linear regression',
        meaning:
          'OLS modified by adding $+\\lambda \\|w\\|_2^2$ to the squared-error loss, giving closed-form estimator $\\hat{w}_{\\text{Ridge}} = (X^T X + \\lambda I)^{-1} X^T y$.',
        unpackNodeIds: ['mg-ridge-bias-var', 'mg-ols'],
      },
      {
        piece: 'as the regularization parameter $\\lambda > 0$ increases from $0$',
        meaning:
          'Turning up the complexity penalty knob $\\lambda$ from pure OLS ($\\lambda = 0$) toward heavier weight shrinkage.',
        unpackNodeIds: ['mg-ridge-bias-var'],
      },
      {
        piece: 'estimation bias ... prediction variance ... exact zeros ... $X^\\top X + \\lambda I$ singular',
        meaning:
          'The four options test the four signature properties of Ridge: bias direction, variance direction, sparsity ($L_1$ vs $L_2$), and matrix invertibility when $d > n$.',
        unpackNodeIds: ['mg-ridge-bias-var', 'mg-eigen-sym'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify the single true statement about how increasing Ridge parameter $\\lambda > 0$ affects bias, variance, weight sparsity, and matrix invertibility.',
    requirements: [
      {
        id: 'm14-c1-q4-req-1',
        label: '1. Ridge Bias–Variance Trade-off as $\\lambda \\uparrow$',
        whatYouNeed:
          'At $\\lambda = 0$, OLS is unbiased; increasing $\\lambda > 0$ shrinks $\\hat{w}_{\\text{Ridge}}$ systematically toward $0$ (increasing **estimation bias**) while enlarging denominators $(\\mu_j + \\lambda)^2$ to strictly reduce **prediction variance**.',
        formulaLatex: '\\hat{w}_{\\text{Ridge}} = (X^\\top X + \\lambda I)^{-1} X^\\top y \\implies \\lambda \\uparrow \\;\\Rightarrow\\; \\text{Bias} \\uparrow,\\; \\text{Var} \\downarrow',
        tinyExample:
          'In 1D, shrinking $\\hat{w} = \\frac{x^T y}{x^T x + \\lambda}$ pulls estimates toward $0$ (adds bias) so noisy $y$ fluctuations budge $\\hat{w}$ far less (cuts variance).',
        prereqNodeIds: ['mg-ridge-bias-var', 'mg-ols'],
      },
      {
        id: 'm14-c1-q4-req-2',
        label: '2. Eliminate the Sparsity ($L_1$) and Singularity ($+\\lambda I$) Decoys',
        whatYouNeed:
          'Exact-zero sparsity belongs to **$L_1$ (Lasso)**, not smooth $L_2$ (Ridge). And for ANY $\\lambda > 0$, $v^T(X^T X + \\lambda I)v = \\|Xv\\|_2^2 + \\lambda\\|v\\|_2^2 > 0$, so $X^T X + \\lambda I$ is ALWAYS strictly positive definite and invertible even when $d > n$!',
        formulaLatex: '\\lambda_j(X^\\top X + \\lambda I) = \\mu_j + \\lambda \\ge \\lambda > 0 \\implies \\det(X^\\top X + \\lambda I) > 0',
        tinyExample:
          'Even if $X^T X$ has eigenvalue $0$ (singular because $d > n$), adding $\\lambda = 0.5$ lifts that eigenvalue to $+0.5 > 0$, curing singularity.',
        prereqNodeIds: ['mg-ridge-bias-var', 'mg-eigen-sym', 'l2-norm'],
      },
    ],
    takeaways: [
      'Universal regularization compass: turning $\\lambda \\uparrow$ reduces model flexibility $\\implies$ **Bias $\\uparrow$, Variance $\\downarrow$**.',
      'Never mix up **$L_2$ (Ridge)** = smooth shrinkage + always-invertible $(X^T X + \\lambda I)$ with **$L_1$ (Lasso)** = sharp diamond corners + exact zero weights.',
      'Adding $+\\lambda I$ ($\\lambda > 0$) to any positive semi-definite matrix $X^T X$ guarantees strict positive definiteness and invertibility even when $d > n$.',
    ],
  },

  // 4. GATE DA 2024 · Q.33 (m14-c2-q2)
  'm14-c2-q2': {
    questionId: 'm14-c2-q2',
    questionBreakdown: [
      {
        piece: '$f(x) = \\frac{1}{1 + e^{-x}}$ for $x \\in \\mathbb{R}$',
        meaning:
          'The standard logistic **sigmoid** function $\\sigma(x)$, which maps any real input $x$ smoothly into $(0, 1)$.',
        unpackNodeIds: ['mg-sigmoid-logistic'],
      },
      {
        piece: 'If $f(x) = 0.4$ at some point $x$',
        meaning:
          'You are given the **output value** $f(x) = 0.4$ directly — you do NOT know $x$ (and you never need to solve for $x$!).',
        unpackNodeIds: ['mg-sigmoid-logistic'],
      },
      {
        piece: 'find the value of its derivative $f\'(x)$ at that point',
        meaning:
          'Compute the slope of the sigmoid curve at that exact input $x$.',
        unpackNodeIds: ['mg-deriv-opt', 'mg-sigmoid-logistic'],
      },
    ],
    whatWeAreSolvingFor:
      'Evaluate the slope $f\'(x)$ of the logistic sigmoid directly from its output value $f(x) = 0.4$ without ever solving for $x$.',
    requirements: [
      {
        id: 'm14-c2-q2-req-1',
        label: '1. Sigmoid Self-Referential Derivative Identity $f\'(x) = f(x)(1 - f(x))$',
        whatYouNeed:
          'Differentiating $(1 + e^{-x})^{-1}$ gives $\\frac{e^{-x}}{(1+e^{-x})^2} = \\left(\\frac{1}{1+e^{-x}}\\right)\\left(1 - \\frac{1}{1+e^{-x}}\\right) = f(x)(1 - f(x))$.',
        formulaLatex: 'f\'(x) = f(x)\\big(1 - f(x)\\big)',
        tinyExample:
          'At $x = 0$, $f(0) = 0.5$, so the steepest possible slope of the sigmoid is $0.5(1 - 0.5) = 0.25$.',
        prereqNodeIds: ['mg-sigmoid-logistic', 'mg-deriv-opt'],
      },
      {
        id: 'm14-c2-q2-req-2',
        label: '2. Direct Substitution & Range Sanity Check',
        whatYouNeed:
          'Plug $f(x) = 0.4$ straight into $f(x)(1 - f(x))$: $0.4 \\times 0.6 = 0.24$, which sits cleanly just below the global maximum slope $0.25$.',
        formulaLatex: 'f\'(x) = 0.4 \\times (1 - 0.4) = 0.4 \\times 0.6 = 0.24',
        tinyExample:
          'Sanity check: $0 < f\'(x) \\le 0.25$ always holds for sigmoid — any answer $> 0.25$ is immediately wrong.',
        prereqNodeIds: ['mg-sigmoid-logistic'],
      },
    ],
    takeaways: [
      'Memorize $\\sigma\'(x) = \\sigma(x)(1 - \\sigma(x))$ cold — it appears in Logistic Regression, MLP backprop, and standalone Calculus NATs.',
      'Never waste time solving $x = \\ln(0.4/0.6)$ with a calculator when $f\'(x)$ depends purely on $f(x)$.',
      'Always sanity-check against the sigmoid slope ceiling: $0 < \\sigma\'(x) \\le 0.25$, peaking at $\\sigma(x) = 0.5$.',
    ],
  },

  // 5. GATE DA 2024 · Q.20 (m14-c2-q3)
  'm14-c2-q3': {
    questionId: 'm14-c2-q3',
    questionBreakdown: [
      {
        piece: '$2$-class Naive Bayes classifier',
        meaning:
          'A generative classifier with $C = 2$ classes ($Y \\in \\{0, 1\\}$) assuming all features are conditionally independent given the class label: $P(Y, X_1, \\dots, X_K) = P(Y)\\prod_{j=1}^K P(X_j \\mid Y)$.',
        unpackNodeIds: ['mg-naive-bayes', 'mg-prob-bayes'],
      },
      {
        piece: '$K$ binary-valued attributes ($X_1, \\dots, X_K \\in \\{0, 1\\}$)',
        meaning:
          'There are $K$ input features and each feature takes $V_j = 2$ possible values ($0$ or $1$).',
        unpackNodeIds: ['mg-naive-bayes', 'set-notation'],
      },
      {
        piece: 'minimum number of independent parameters that must be estimated',
        meaning:
          'Count how many free probability numbers must be stored once you eliminate redundant probabilities that are fixed by summing to $1$ (e.g., $P(0) = 1 - P(1)$).',
        unpackNodeIds: ['mg-naive-bayes', 'mg-prob-bayes'],
      },
    ],
    whatWeAreSolvingFor:
      'Count the exact number of non-redundant probability parameters needed to specify the class prior table and all $K$ binary feature likelihood tables for both classes.',
    requirements: [
      {
        id: 'm14-c2-q3-req-1',
        label: '1. Count Free Class Prior Parameters: $C - 1$',
        whatYouNeed:
          'Because $P(Y = 0) + P(Y = 1) = 1$, specifying $P(Y = 1)$ automatically fixes $P(Y = 0)$. That costs exactly $C - 1 = 2 - 1 = 1$ independent parameter.',
        formulaLatex: '\\text{Prior parameters} = C - 1 = 2 - 1 = 1',
        tinyExample:
          'If $P(Y=1) = 0.3$, you don’t store $P(Y=0)$ separately — it is forced to $0.7$.',
        prereqNodeIds: ['mg-naive-bayes', 'mg-prob-bayes'],
      },
      {
        id: 'm14-c2-q3-req-2',
        label: '2. Count Free Class-Conditional Feature Parameters: $C\\sum_{j=1}^K (V_j - 1)$',
        whatYouNeed:
          'For each class ($2$ choices) and each binary feature ($K$ features), knowing $P(X_j = 1 \\mid Y = c)$ fixes $P(X_j = 0 \\mid Y = c)$, costing $1$ parameter per feature per class ($2K$ total). Adding the $1$ prior gives $2K + 1$.',
        formulaLatex: '\\text{Total} = (C - 1) + C\\sum_{j=1}^K (V_j - 1) = 1 + 2K(2 - 1) = 2K + 1',
        tinyExample:
          'For $K = 3$ binary features and $2$ classes: $1$ prior $+\\; 3$ likelihoods for $Y=1$ $+\\; 3$ likelihoods for $Y=0 = 7 = 2(3) + 1$.',
        prereqNodeIds: ['mg-naive-bayes'],
      },
    ],
    takeaways: [
      'Use the universal Naive Bayes count formula: **$(C - 1) + C \\sum_{j=1}^K (V_j - 1)$** — works for any number of classes $C$ and feature cardinalities $V_j$.',
      'Watch out for the **$2K$ decoy** (forgetting the $+1$ class prior $P(Y=1)$!) and the **$2^K + 1$ decoy** (ignoring Naive Bayes conditional independence).',
      'Picture Naive Bayes as a star DAG ($Y \\to X_1, \\dots, Y \\to X_K$): counting parameters is identical to counting independent CPT entries.',
    ],
  },

  // 6. GATE DA 2024 · Q.22 (m14-c2-q4)
  'm14-c2-q4': {
    questionId: 'm14-c2-q4',
    questionBreakdown: [
      {
        piece: 'Fisher’s Linear Discriminant Analysis (LDA)',
        meaning:
          'A supervised dimensionality-reduction method that projects data onto a 1D direction $u$ to separate classes as cleanly as possible.',
        unpackNodeIds: ['mg-lda'],
      },
      {
        piece: 'maximizes $J(u) = \\frac{u^\\top S_B u}{u^\\top S_W u}$ with respect to $u \\neq 0$',
        meaning:
          'Maximize the ratio of projected **between-class scatter** (numerator: class centers far apart) to projected **within-class scatter** (denominator: points inside each class tightly packed).',
        unpackNodeIds: ['mg-lda', 'mg-rayleigh'],
      },
      {
        piece: '$S_B$ ... $S_W$ is the invertible within-class scatter matrix',
        meaning:
          'Both $S_B$ and $S_W$ are real symmetric matrices ($S_B^T = S_B, S_W^T = S_W$), and $S_W^{-1}$ exists so you can multiply on the left by $S_W^{-1}$.',
        unpackNodeIds: ['mg-eigen-sym', 'mg-lda'],
      },
      {
        piece: 'optimal direction $u^*$ satisfies which equation?',
        meaning:
          'Set the gradient $\\nabla_u J(u^*) = 0$ and simplify into a standard eigenvalue equation $A u^* = \\lambda u^*$.',
        unpackNodeIds: ['mg-deriv-opt', 'mg-eigen-sym'],
      },
    ],
    whatWeAreSolvingFor:
      'Differentiate the generalized Rayleigh quotient $J(u) = \\frac{u^T S_B u}{u^T S_W u}$ to obtain the exact eigenvalue equation satisfied by the optimal Fisher LDA direction $u^*$.',
    requirements: [
      {
        id: 'm14-c2-q4-req-1',
        label: '1. Quotient Rule + Symmetric Quadratic Gradient $\\nabla_u(u^T A u) = 2Au$',
        whatYouNeed:
          'Applying the quotient rule to $J(u) = \\frac{N(u)}{D(u)}$ with $\\nabla N = 2S_B u$ and $\\nabla D = 2S_W u$ sets $(u^T S_W u)(2S_B u) - (u^T S_B u)(2S_W u) = 0$.',
        formulaLatex: '\\nabla_u J(u^*) = 0 \\implies S_B u^* = \\underbrace{\\left(\\frac{u^{*\\top} S_B u^*}{u^{*\\top} S_W u^*}\\right)}_{\\lambda} S_W u^*',
        tinyExample:
          'Notice the scalar value $J(u^*)$ itself becomes the eigenvalue $\\lambda$, turning the stationary condition into $S_B u^* = \\lambda S_W u^*$.',
        prereqNodeIds: ['mg-lda', 'mg-deriv-opt', 'mg-eigen-sym'],
      },
      {
        id: 'm14-c2-q4-req-2',
        label: '2. Multiply by $S_W^{-1}$ on the Left (and Distinguish LDA from PCA)',
        whatYouNeed:
          'Because $S_W$ is invertible, left-multiplying $S_B u^* = \\lambda S_W u^*$ by $S_W^{-1}$ yields $S_W^{-1} S_B u^* = \\lambda u^*$ (whereas $S_B + S_W = S_T$ corresponds to unsupervised PCA, not LDA!).',
        formulaLatex: 'S_B u^* = \\lambda S_W u^* \\iff S_W^{-1} S_B u^* = \\lambda u^*',
        tinyExample:
          'Check denominator placement: $S_W$ sits in the denominator of $J(u)$, so $S_W^{-1}$ (never $S_W$) appears in the eigen-equation.',
        prereqNodeIds: ['mg-lda', 'mg-rayleigh'],
      },
    ],
    takeaways: [
      'For ANY generalized Rayleigh quotient $\\max \\frac{u^T A u}{u^T B u}$ with symmetric $A, B$ and invertible $B$, the stationary condition is ALWAYS $B^{-1} A u^* = \\lambda u^*$.',
      'Keep LDA ($S_W^{-1} S_B$, supervised class separation) clearly separated from PCA ($S_T = S_B + S_W$, unsupervised total variance).',
      'Maximizing $J(u)$ selects the eigenvector of $S_W^{-1} S_B$ corresponding to its **largest** eigenvalue $\\lambda_{\\max}$.',
    ],
  },

  // 7. GATE DA 2025 · Q.35 (m14-c2-q5)
  'm14-c2-q5': {
    questionId: 'm14-c2-q5',
    questionBreakdown: [
      {
        piece: 'prior probabilities $P(C_1) = \\frac{1}{3}$ and $P(C_2) = \\frac{2}{3}$',
        meaning:
          'Before seeing the feature $x$, $1/3$ of all examples belong to class $C_1$ and $2/3$ belong to class $C_2$.',
        unpackNodeIds: ['mg-prob-bayes'],
      },
      {
        piece: 'likelihoods $P(x \\mid C_1) = \\frac{3}{4}$ and $P(x \\mid C_2) = \\frac{1}{4}$',
        meaning:
          'The probability of observing this exact feature vector $x$ inside class $C_1$ ($3/4$) versus inside class $C_2$ ($1/4$).',
        unpackNodeIds: ['mg-prob-bayes', 'mg-naive-bayes'],
      },
      {
        piece: 'Bayes (MAP) classifier',
        meaning:
          'The optimal decision rule that picks whichever class has the larger **posterior** probability $P(C_i \\mid x) \\propto P(C_i)P(x \\mid C_i)$.',
        unpackNodeIds: ['mg-naive-bayes'],
      },
      {
        piece: 'probability of misclassifying $x$',
        meaning:
          'Once the classifier predicts the higher-posterior class, an error happens iff the true class is the OTHER (lower-posterior) class — equal to $\\min(P(C_1 \\mid x), P(C_2 \\mid x))$.',
        unpackNodeIds: ['mg-naive-bayes', 'mg-prob-bayes'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the two posterior probabilities $P(C_1 \\mid x)$ and $P(C_2 \\mid x)$ via Bayes’ Rule, predict the larger one, and report the smaller posterior as the misclassification probability.',
    requirements: [
      {
        id: 'm14-c2-q5-req-1',
        label: '1. Compute Both Joint Masses $J_i = P(C_i)P(x \\mid C_i)$',
        whatYouNeed:
          'Multiply prior by likelihood for each class: $J_1 = \\frac{1}{3}\\cdot\\frac{3}{4} = \\frac{3}{12}$ and $J_2 = \\frac{2}{3}\\cdot\\frac{1}{4} = \\frac{2}{12}$.',
        formulaLatex: 'J_1 = P(C_1)P(x \\mid C_1) = \\frac{3}{12}, \\qquad J_2 = P(C_2)P(x \\mid C_2) = \\frac{2}{12}',
        tinyExample:
          'Keeping the shared denominator $12$ makes the ratio $J_1 : J_2 = 3 : 2$ jump right off the page!',
        prereqNodeIds: ['mg-prob-bayes', 'mg-naive-bayes'],
      },
      {
        id: 'm14-c2-q5-req-2',
        label: '2. Normalize by $P(x) = J_1 + J_2$ and Take $\\min$ for Bayes Error',
        whatYouNeed:
          'Normalize by $P(x) = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$ to get $P(C_1 \\mid x) = 3/5 = 0.60$ and $P(C_2 \\mid x) = 2/5 = 0.40$. MAP picks $C_1$, so error $= P(C_2 \\mid x) = 0.40$.',
        formulaLatex: 'P(\\text{error} \\mid x) = \\frac{\\min(J_1, J_2)}{J_1 + J_2} = \\frac{2}{3 + 2} = \\frac{2}{5} = 0.40',
        tinyExample:
          'Never skip dividing by $P(x) = J_1 + J_2$: raw joint mass $J_2 = 1/6 \\approx 0.167$ is NOT the conditional error given $x$!',
        prereqNodeIds: ['mg-naive-bayes', 'mg-prob-bayes'],
      },
    ],
    takeaways: [
      'Binary Bayes misclassification probability at $x$ is ALWAYS **$\\frac{\\min(J_1, J_2)}{J_1 + J_2}$** and can never exceed $0.50$.',
      'Always weight likelihood by prior ($P(C_i)P(x \\mid C_i)$) — never classify using likelihoods or priors alone.',
      'Don’t forget to normalize by $P(x) = J_1 + J_2$: raw $P(C_2 \\cap x) = 1/6$ is joint probability, whereas misclassification given $x$ is conditional $P(C_2 \\mid x) = 0.40$.',
    ],
  },

  // 8. GATE DA 2025 · Q.53 (m14-c3-q2)
  'm14-c3-q2': {
    questionId: 'm14-c3-q2',
    questionBreakdown: [
      {
        piece: 'Hard-Margin linear Support Vector Machine',
        meaning:
          'Find the straight separating line $w^T x + b = 0$ that cleanly separates both classes with the widest possible empty margin street ($\\min \\frac{1}{2}\\|w\\|_2^2$ subject to $y_i(w^T x_i + b) \\ge 1$).',
        unpackNodeIds: ['mg-svm-margin', 'mg-hyperplane-margin'],
      },
      {
        piece: 'Class $+1$: $\\{(2,0),\\; (0,2),\\; (2,2)\\}$ and Class $-1$: $\\{(0,0)\\}$',
        meaning:
          'Plot all four corners of a $2 \\times 2$ square: the origin $(0,0)$ is Class $-1$, and the other three corners are Class $+1$ (with $(2,0)$ and $(0,2)$ sitting closest to the origin along the line $x_1 + x_2 = 2$).',
        unpackNodeIds: ['vec-rn', 'set-notation'],
      },
      {
        piece: 'support vectors ... margin width $\\frac{2}{\\|w\\|_2}$ ... Removing $(2,2)$',
        meaning:
          'MSQ testing: (1) which points touch the margin gutters $y_i(w^T x_i + b) = 1$, (2) the full street width $2/\\|w\\|_2$, and (3) whether deleting an inactive point behind the margin affects $(w^*, b^*)$.',
        unpackNodeIds: ['mg-svm-margin', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the exact canonical Hard-Margin SVM hyperplane $(w^*, b^*)$ for these four 2D points, count the active support vectors, and compute the maximum margin width $2/\\|w^*\\|_2$.',
    requirements: [
      {
        id: 'm14-c3-q2-req-1',
        label: '1. Find the Canonical Separator $x_1 + x_2 - 1 = 0$ via Primal Constraints',
        whatYouNeed:
          'Constraints give $-b \\ge 1$ (from $(0,0)$), $2w_1 + b \\ge 1$ (from $(2,0)$), and $2w_2 + b \\ge 1$ (from $(0,2)$). Thus $b \\le -1 \\implies w_1 \\ge 1, w_2 \\ge 1$, uniquely minimizing $\\frac{1}{2}(w_1^2+w_2^2)$ at $w^* = [1, 1]^T, b^* = -1$.',
        formulaLatex: 'w^* = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix},\\quad b^* = -1 \\implies \\text{hyperplane } x_1 + x_2 - 1 = 0',
        tinyExample:
          'Geometrically, the midline halfway between $(0,0)$ ($x_1+x_2=0$) and the diagonal $(2,0)-(0,2)$ ($x_1+x_2=2$) is $x_1 + x_2 = 1$.',
        prereqNodeIds: ['mg-svm-margin', 'mg-hyperplane-margin'],
      },
      {
        id: 'm14-c3-q2-req-2',
        label: '2. Count Support Vectors ($y_i(w^{*T} x_i + b^*) = 1$) & Non-SV Invariance',
        whatYouNeed:
          'Evaluating $y_i(x_1 + x_2 - 1)$ gives $+1$ on $(0,0), (2,0), (0,2)$ ($3$ support vectors!) and $+3 > 1$ on $(2,2)$ (NOT a support vector, $\\alpha_4 = 0$, so removing $(2,2)$ leaves the hyperplane completely unchanged).',
        formulaLatex: 'y_4(w^{*\\top} x_4 + b^*) = (+1)(2 + 2 - 1) = 3 > 1 \\implies \\alpha_4 = 0',
        tinyExample:
          'Only points sitting directly on the two gutter lines $x_1 + x_2 = 0$ and $x_1 + x_2 = 2$ hold up the SVM street.',
        prereqNodeIds: ['mg-svm-margin'],
      },
      {
        id: 'm14-c3-q2-req-3',
        label: '3. Compute Full Margin Width $\\frac{2}{\\|w^*\\|_2}$',
        whatYouNeed:
          'Since $w^* = [1, 1]^T$ satisfies the canonical scaling $y_i(w^{*T} x_i + b^*) = 1$ on support vectors, $\\|w^*\\|_2 = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ and full street width $= 2/\\sqrt{2} = \\sqrt{2}$ (half-margin $= 1/\\sqrt{2}$).',
        formulaLatex: '\\text{Margin Width} = \\frac{2}{\\|w^*\\|_2} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}',
        tinyExample:
          'Check directly: perpendicular distance from $(0,0)$ to $x_1 + x_2 - 2 = 0$ is $\\frac{|0+0-2|}{\\sqrt{2}} = \\sqrt{2}$ ✓.',
        prereqNodeIds: ['mg-svm-margin', 'l2-norm', 'mg-hyperplane-margin'],
      },
    ],
    takeaways: [
      'Always plot tiny 2D SVM datasets first — the optimal hyperplane is simply the midline between the closest faces of the two classes’ convex hulls.',
      'Verify canonical scaling ($y_i(w^T x_i + b) = 1$ on boundary points) BEFORE plugging into $\\text{width} = 2/\\|w\\|_2$.',
      'Deleting any non-support vector ($y_i(w^T x_i + b) > 1$, $\\alpha_i = 0$) NEVER changes the optimal Hard-Margin SVM hyperplane.',
    ],
  },

  // 9. GATE DA 2025 · Q.22 (m14-c3-q3)
  'm14-c3-q3': {
    questionId: 'm14-c3-q3',
    questionBreakdown: [
      {
        piece: 'linear classifier $f(x) = w^\\top x + b$',
        meaning:
          'Outputs a real score $w^T x + b$; predicts Class $+1$ when $f(x) > 0$ and Class $-1$ when $f(x) < 0$.',
        unpackNodeIds: ['mg-hyperplane-margin', 'dot-product'],
      },
      {
        piece: '$(x_n, y_n = +1)$ is currently misclassified ($f(x_n) < 0$)',
        meaning:
          'True label is $+1$, yet the current score $f(x_n)$ is negative — so we want the score to move UP toward positive values.',
        unpackNodeIds: ['mg-hyperplane-margin'],
      },
      {
        piece: 'Perceptron updates $w_{\\text{new}} = w + y_n x_n$ and $b_{\\text{new}} = b + y_n$',
        meaning:
          'With $y_n = +1$, we add $x_n$ to $w$ and add $1$ to $b$: $w_{\\text{new}} = w + x_n$ and $b_{\\text{new}} = b + 1$.',
        unpackNodeIds: ['mg-hyperplane-margin', 'scalar-mult'],
      },
      {
        piece: 'new score $f_{\\text{new}}(x_n) = w_{\\text{new}}^\\top x_n + b_{\\text{new}}$',
        meaning:
          'Plug the updated weights directly into the linear score formula at the same point $x_n$ and compare it with $f(x_n)$.',
        unpackNodeIds: ['dot-product', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Substitute $w_{\\text{new}} = w + x_n$ and $b_{\\text{new}} = b + 1$ into $f_{\\text{new}}(x_n)$ to find the exact change $\\Delta f = f_{\\text{new}}(x_n) - f(x_n)$ and test edge cases.',
    requirements: [
      {
        id: 'm14-c3-q3-req-1',
        label: '1. Exact Algebraic Expansion of $f_{\\text{new}}(x_n)$',
        whatYouNeed:
          'Substitute $w_{\\text{new}} = w + x_n$ and $b_{\\text{new}} = b + 1$: $f_{\\text{new}}(x_n) = (w + x_n)^T x_n + (b + 1) = (w^T x_n + b) + \\|x_n\\|_2^2 + 1 = f(x_n) + \\|x_n\\|_2^2 + 1$.',
        formulaLatex: 'f_{\\text{new}}(x_n) - f(x_n) = \\|x_n\\|_2^2 + 1 \\ge 1 > 0',
        tinyExample:
          'Since $\\|x_n\\|_2^2 \\ge 0$ for every vector $x_n$, the score strictly increases by at least $+1$!',
        prereqNodeIds: ['mg-hyperplane-margin', 'dot-product', 'l2-norm'],
      },
      {
        id: 'm14-c3-q3-req-2',
        label: '2. Test the Two Classic Edge-Case Decoys ($x_n = \\mathbf{0}$ and Deep Negative Score)',
        whatYouNeed:
          'At $x_n = \\mathbf{0}$, the bias update $b_{\\text{new}} = b + 1$ STILL adds $+1$, so $f_{\\text{new}}(0) = f(0) + 1 > f(0)$ (kills Option C!). And if $f(x_n) = -100$ with $\\|x_n\\|_2^2 = 1$, $f_{\\text{new}}(x_n) = -98 < 0$ (not guaranteed positive in 1 step — kills Option D!).',
        formulaLatex: 'x_n = \\mathbf{0} \\implies \\Delta f = 0 + 1 = +1 > 0 \\qquad | \\qquad f(x_n) = -100 \\implies f_{\\text{new}}(x_n) = -98 < 0',
        tinyExample:
          'One Perceptron step strictly moves $f(x_n)$ in the right direction, but may need several steps to cross $0$.',
        prereqNodeIds: ['mg-hyperplane-margin'],
      },
    ],
    takeaways: [
      'Never guess Perceptron behavior verbally — expand $w_{\\text{new}}^T x_n + b_{\\text{new}}$ in 2 lines to get exact $\\Delta(y_n f(x_n)) = \\|x_n\\|_2^2 + 1 \\ge 1$.',
      'Watch whether the bias $b$ is updated: when $b_{\\text{new}} = b + y_n$, even $x_n = \\mathbf{0}$ gets a strict $+1$ jump!',
      'Strict improvement ($f_{\\text{new}} > f$) does NOT mean immediate correct classification ($f_{\\text{new}} > 0$) in a single step.',
    ],
  },

  // 10. GATE DA 2025 · Q.55 (m14-c3-q4)
  'm14-c3-q4': {
    questionId: 'm14-c3-q4',
    questionBreakdown: [
      {
        piece: 'class means $\\mu_{\\text{red}}, \\mu_{\\text{green}} \\in \\mathbb{R}^d$ ($\\mu_{\\text{red}} \\neq \\mu_{\\text{green}}$)',
        meaning:
          'Two distinct fixed points (class centroids) in $d$-dimensional space.',
        unpackNodeIds: ['vec-rn'],
      },
      {
        piece: '$f(x) = \\|\\mu_{\\text{red}} - x\\|_2^2 - \\|\\mu_{\\text{green}} - x\\|_2^2$',
        meaning:
          'Difference of squared Euclidean distances from query point $x$ to the two centroids: negative when $x$ is closer to `red`, positive when closer to `green`, and $0$ when equidistant.',
        unpackNodeIds: ['mg-nearest-centroid', 'l2-norm'],
      },
      {
        piece: 'decision boundary $f(x) = 0$ ... linear form $w^\\top x + b$ ... midpoint',
        meaning:
          'MSQ testing whether the decision boundary is curved or linear, its normal direction, and its exact value at the midpoint $\\frac{\\mu_{\\text{red}} + \\mu_{\\text{green}}}{2}$.',
        unpackNodeIds: ['mg-nearest-centroid', 'mg-hyperplane-margin'],
      },
    ],
    whatWeAreSolvingFor:
      'Expand $f(x) = \\|\\mu_{\\text{red}} - x\\|_2^2 - \\|\\mu_{\\text{green}} - x\\|_2^2$ to see why $\\|x\\|_2^2$ cancels into a linear perpendicular bisector passing through the midpoint.',
    requirements: [
      {
        id: 'm14-c3-q4-req-1',
        label: '1. Expand Both Squared Norms and Watch $\\|x\\|_2^2$ Cancel Identically',
        whatYouNeed:
          'Using $\\|a - x\\|_2^2 = \\|a\\|_2^2 - 2a^T x + \\|x\\|_2^2$, subtracting the two squared distances cancels $+\\|x\\|_2^2 - \\|x\\|_2^2$ completely, leaving a pure affine/linear function $w^T x + b$!',
        formulaLatex: 'f(x) = \\underbrace{2(\\mu_{\\text{green}} - \\mu_{\\text{red}})^\\top}_{w^\\top} x + \\underbrace{\\left(\\|\\mu_{\\text{red}}\\|_2^2 - \\|\\mu_{\\text{green}}\\|_2^2\\right)}_{b}',
        tinyExample:
          'Even though both terms look quadratic in $x$, their difference is 100% linear (so Option B is True and Option A is False).',
        prereqNodeIds: ['mg-nearest-centroid', 'l2-norm', 'dot-product'],
      },
      {
        id: 'm14-c3-q4-req-2',
        label: '2. Perpendicular Bisector Geometry & Midpoint Test $f(m) = 0$',
        whatYouNeed:
          'The normal vector $w = 2(\\mu_{\\text{green}} - \\mu_{\\text{red}})$ is perpendicular to $f(x) = 0$, and the midpoint $m = \\frac{\\mu_{\\text{red}} + \\mu_{\\text{green}}}{2}$ is equidistant from both centroids, giving $f(m) = 0$ (confirming C and killing D).',
        formulaLatex: 'f\\!\\left(\\frac{\\mu_{\\text{red}} + \\mu_{\\text{green}}}{2}\\right) = 0 \\implies w^\\top(x - m) = 0',
        tinyExample:
          'In 2D, points equidistant from $(0,0)$ and $(2,0)$ form the straight vertical line $x_1 = 1$, perpendicular to $[2,0]^T$ through midpoint $(1,0)$.',
        prereqNodeIds: ['mg-nearest-centroid', 'mg-hyperplane-margin'],
      },
    ],
    takeaways: [
      'Subtracting two squared Euclidean distances $\\|a - x\\|_2^2 - \\|b - x\\|_2^2$ ALWAYS kills $\\|x\\|_2^2$, yielding a flat **linear** hyperplane.',
      'The Nearest-Centroid boundary is literally the **perpendicular bisector** of the segment joining $\\mu_{\\text{red}}$ and $\\mu_{\\text{green}}$ (same geometry as k-Means Voronoi boundaries!).',
      'Always sanity-check the midpoint $m$: equidistant from both means immediately forces $f(m) = 0$.',
    ],
  },

  // 11. GATE DA 2026 · Q.12 (m14-c4-q2)
  'm14-c4-q2': {
    questionId: 'm14-c4-q2',
    questionBreakdown: [
      {
        piece: '$1{,}000$ samples, out of which $100$ samples are reserved strictly as a held-out test set',
        meaning:
          'Lock the $100$ test samples in a vault untouched; only $N_{\\text{CV}} = 1{,}000 - 100 = 900$ samples enter cross-validation.',
        unpackNodeIds: ['mg-cv-loocv', 'set-notation'],
      },
      {
        piece: 'Leave-One-Out Cross-Validation (LOOCV) is performed on the remaining data',
        meaning:
          'LOOCV is $k$-fold cross-validation where each validation fold has size $1$, so $k = N_{\\text{CV}}$ (every point in the remaining pool gets one turn as the sole validation sample).',
        unpackNodeIds: ['mg-cv-loocv'],
      },
      {
        piece: 'How many validation splits (training-validation iterations) are created?',
        meaning:
          'Count the number of separate train/val iterations (NOT the training set size $899$ inside one iteration!).',
        unpackNodeIds: ['mg-cv-loocv'],
      },
    ],
    whatWeAreSolvingFor:
      'Subtract the locked held-out test set from the total dataset and count how many train-validation splits LOOCV creates on the remaining pool.',
    requirements: [
      {
        id: 'm14-c4-q2-req-1',
        label: '1. Remove Held-Out Test Set Before Cross-Validation',
        whatYouNeed:
          'Held-out test samples NEVER participate in cross-validation, leaving $N_{\\text{CV}} = 1{,}000 - 100 = 900$ samples.',
        formulaLatex: 'N_{\\text{CV}} = N_{\\text{total}} - N_{\\text{test}} = 1{,}000 - 100 = 900',
        tinyExample:
          'If a dataset has $50$ rows and $10$ are held out for test, CV runs strictly on $40$ rows.',
        prereqNodeIds: ['mg-cv-loocv'],
      },
      {
        id: 'm14-c4-q2-req-2',
        label: '2. LOOCV Split Count $= N_{\\text{CV}}$ (vs. Training Fold Size $N_{\\text{CV}} - 1$)',
        whatYouNeed:
          'In LOOCV on $N_{\\text{CV}}$ points, each of the $900$ points serves once as the single validation sample while the other $899$ train — producing exactly **$900$** splits.',
        formulaLatex: '\\text{LOOCV splits} = k = N_{\\text{CV}} = 900 \\quad (\\text{each trains on } 899,\\text{ validates on } 1)',
        tinyExample:
          'On $3$ points $\\{A, B, C\\}$, LOOCV creates $3$ splits: val $A$, val $B$, val $C$ (each training on $2$ points).',
        prereqNodeIds: ['mg-cv-loocv'],
      },
    ],
    takeaways: [
      'Always exclude the **held-out test set** first: $N_{\\text{CV}} = N_{\\text{total}} - N_{\\text{test}}$.',
      'LOOCV has **$N_{\\text{CV}}$ splits** (one per sample) and trains on **$N_{\\text{CV}} - 1$** samples per split — never confuse the two!',
      'Remember $k$-fold CV creates $k$ models/iterations; LOOCV is simply the extreme case $k = N_{\\text{CV}}$.',
    ],
  },

  // 12. GATE DA 2026 · Q.56 (m14-c4-q3)
  'm14-c4-q3': {
    questionId: 'm14-c4-q3',
    questionBreakdown: [
      {
        piece: 'fully connected feed-forward Multi-Layer Perceptron (MLP)',
        meaning:
          'Every neuron in layer $\\ell - 1$ connects by one learnable scalar weight to every neuron in layer $\\ell$ (a dense weight matrix $W^{(\\ell)} \\in \\mathbb{R}^{n_\\ell \\times n_{\\ell-1}}$).',
        unpackNodeIds: ['mg-mlp-params', 'vec-rn'],
      },
      {
        piece: 'architecture $30 - 4 - 3 - 1$',
        meaning:
          'Four layer widths in order: $n_0 = 30$ (input), $n_1 = 4$ (hidden 1), $n_2 = 3$ (hidden 2), and $n_3 = 1$ (output).',
        unpackNodeIds: ['mg-mlp-params'],
      },
      {
        piece: 'with **no bias terms**',
        meaning:
          'Crucial flag! Count ONLY connection weights $n_{\\ell-1} \\cdot n_\\ell$ — do NOT add $+ n_\\ell$ bias parameters to any layer.',
        unpackNodeIds: ['mg-mlp-params'],
      },
      {
        piece: 'total number of learnable parameters',
        meaning:
          'Sum the number of scalar weights across all three layer-to-layer transitions ($0 \\to 1$, $1 \\to 2$, $2 \\to 3$).',
        unpackNodeIds: ['mg-mlp-params'],
      },
    ],
    whatWeAreSolvingFor:
      'Count all scalar edge weights across the three fully connected layer transitions of a $30 - 4 - 3 - 1$ MLP with zero bias terms.',
    requirements: [
      {
        id: 'm14-c4-q3-req-1',
        label: '1. Sum Adjacent Layer-Width Products $\\sum_{\\ell=1}^L n_{\\ell-1} n_\\ell$',
        whatYouNeed:
          'Slide a 2-element window across $30 - 4 - 3 - 1$: $W^{(1)}$ has $30 \\times 4 = 120$, $W^{(2)}$ has $4 \\times 3 = 12$, and $W^{(3)}$ has $3 \\times 1 = 3$ weights.',
        formulaLatex: '\\text{Total} = (30 \\times 4) + (4 \\times 3) + (3 \\times 1) = 120 + 12 + 3 = 135',
        tinyExample:
          'For a tiny $5 - 2 - 1$ MLP with no bias: $(5 \\times 2) + (2 \\times 1) = 12$ weights.',
        prereqNodeIds: ['mg-mlp-params', 'vec-rn'],
      },
      {
        id: 'm14-c4-q3-req-2',
        label: '2. Sanity-Check the Bias Trap ($135$ vs. $143$)',
        whatYouNeed:
          'If biases WERE included, you would add $n_1 + n_2 + n_3 = 4 + 3 + 1 = 8$ (never $n_0 = 30$!) to get $143$. Because the stem specifies **no bias terms**, stop cleanly at $135$.',
        formulaLatex: '\\text{No bias: } 135 \\qquad | \\qquad \\text{With bias: } 135 + (4 + 3 + 1) = 143',
        tinyExample:
          'Always re-read the stem for "no bias" vs. "including bias" right before typing the NAT integer.',
        prereqNodeIds: ['mg-mlp-params'],
      },
    ],
    takeaways: [
      'Fully connected MLP weights (no bias) = sum of adjacent products $\\sum_{\\ell=1}^L n_{\\ell-1} n_\\ell$.',
      'Read **"no bias terms"** carefully — adding biases blindly would turn $135$ into the wrong answer $143$.',
      'Even when biases ARE requested, NEVER add biases to the input layer $n_0$ — only to hidden and output layers ($n_1 + \\dots + n_L$).',
    ],
  },

  // 13. GATE DA 2025 · Q.48 (m14-c4-q4)
  'm14-c4-q4': {
    questionId: 'm14-c4-q4',
    questionBreakdown: [
      {
        piece: 'ReLU activation function $f(x) = \\max(x, 0)$ for $x \\in \\mathbb{R}$',
        meaning:
          'Piecewise function equal to $0$ for all $x < 0$ and equal to $x$ for all $x \\ge 0$ — a flat ray on the left joined to a $45^\\circ$ line on the right at $(0, 0)$.',
        unpackNodeIds: ['mg-relu-piecewise'],
      },
      {
        piece: 'continuous for all $x \\in \\mathbb{R}$',
        meaning:
          'Tests whether the graph has zero breaks/jumps everywhere, especially at the junction $x = 0$ (requires $\\text{LHL} = \\text{RHL} = f(0)$).',
        unpackNodeIds: ['mg-relu-piecewise', 'mg-deriv-opt'],
      },
      {
        piece: 'differentiable at $x = 0$ vs. NOT differentiable at $x = 0$',
        meaning:
          'Tests whether the left-hand slope $f\'_-(0)$ matches the right-hand slope $f\'_+(0)$ at the corner $(0, 0)$.',
        unpackNodeIds: ['mg-relu-piecewise', 'mg-deriv-opt'],
      },
      {
        piece: 'strictly increasing on all of $\\mathbb{R}$',
        meaning:
          'Tests whether $x_1 < x_2 \\implies f(x_1) < f(x_2)$ everywhere (strict inequality — any flat horizontal region immediately falsifies it!).',
        unpackNodeIds: ['mg-ga-monotonicity', 'mg-relu-piecewise'],
      },
    ],
    whatWeAreSolvingFor:
      'Test the piecewise ReLU function $f(x) = \\max(x, 0)$ for global continuity, differentiability at its corner $x = 0$, and strict monotonicity on $\\mathbb{R}$.',
    requirements: [
      {
        id: 'm14-c4-q4-req-1',
        label: '1. Continuity vs. Differentiability at the Junction $x = 0$',
        whatYouNeed:
          'Left and right limits both equal $f(0) = 0$ (so continuous everywhere: **A is True**), but the left slope is $f\'_-(0) = 0$ while the right slope is $f\'_+(0) = 1 \\neq 0$ (sharp corner $\\implies$ NOT differentiable at $0$: **C is True, B is False**).',
        formulaLatex: '\\lim_{x\\to 0^-} f(x) = 0 = \\lim_{x\\to 0^+} f(x), \\qquad f\'_-(0) = 0 \\neq 1 = f\'_+(0)',
        tinyExample:
          'Just like $|x|$, ReLU has an unbroken graph with a sharp bend at $x = 0$: continuous YES, differentiable at $0$ NO.',
        prereqNodeIds: ['mg-relu-piecewise', 'mg-deriv-opt'],
      },
      {
        id: 'm14-c4-q4-req-2',
        label: '2. Flat Dead Zone Breaks "Strictly Increasing"',
        whatYouNeed:
          'Pick $x_1 = -2 < x_2 = -1$: $f(-2) = 0 = f(-1)$, violating $f(x_1) < f(x_2)$. ReLU is only *non-decreasing*, NOT strictly increasing (**D is False**).',
        formulaLatex: '-2 < -1 \\quad \\text{yet} \\quad f(-2) = 0 = f(-1) \\implies \\text{NOT strictly increasing}',
        tinyExample:
          'To disprove "strictly increasing" on an MSQ, just grab two distinct points on the flat segment $(-\\infty, 0]$.',
        prereqNodeIds: ['mg-ga-monotonicity', 'mg-relu-piecewise'],
      },
    ],
    takeaways: [
      'ReLU $= \\max(x, 0)$ is **continuous everywhere** on $\\mathbb{R}$ and differentiable everywhere **except** at the corner $x = 0$ (where LHD $= 0 \\neq 1 =$ RHD).',
      'Always separate **non-decreasing** ($f(x_1) \\le f(x_2)$, true for ReLU) from **strictly increasing** ($f(x_1) < f(x_2)$, false due to the flat dead zone $x \\le 0$).',
      'On any piecewise-function MSQ, isolate the stitch point ($x = 0$) and run values first (continuity) then slopes (differentiability).',
    ],
  },

  // =========================================================================
  // MODULE 15 — UNSUPERVISED LEARNING & BAYESIAN NETWORKS (10 PYQs)
  // =========================================================================

  // 14. GATE DA 2024 · Q.19 (Adapted) (m15-c1-q2)
  'm15-c1-q2': {
    questionId: 'm15-c1-q2',
    questionBreakdown: [
      {
        piece: 'k-Means clustering ($k = 4$) on a 2D dataset using Euclidean distance until convergence',
        meaning:
          'At convergence, every 2D point belongs to whichever of the $4$ cluster centroids $\\mu_1, \\dots, \\mu_4$ is closest in straight-line Euclidean distance (no ties).',
        unpackNodeIds: ['mg-kmeans-voronoi', 'l2-norm'],
      },
      {
        piece: '$x_1 = [1, 1]^T$ and $x_2 = [-1, 1]^T$ both belong to Cluster 3',
        meaning:
          'Two known 2D points sitting horizontally opposite at height $y = 1$ are both strictly closer to $\\mu_3$ than to $\\mu_1, \\mu_2, \\mu_4$.',
        unpackNodeIds: ['vec-rn', 'mg-kmeans-voronoi'],
      },
      {
        piece: 'which cluster must the point $x_3 = [0, 1]^T$ belong to?',
        meaning:
          'Notice $x_3 = [0, 1]^T = \\frac{1}{2}x_1 + \\frac{1}{2}x_2$ is the exact midpoint sitting on the straight segment between $x_1$ and $x_2$ — even though the 4 centroids are completely unknown!',
        unpackNodeIds: ['mg-convex-voronoi', 'scalar-mult'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the convexity of Euclidean k-Means Voronoi cells to deduce which cluster must contain the midpoint $x_3 = [0, 1]^T$ without knowing any of the 4 centroids.',
    requirements: [
      {
        id: 'm15-c1-q2-req-1',
        label: '1. Every Converged Euclidean k-Means Cluster Is a Convex Voronoi Cell',
        whatYouNeed:
          'Expanding $\\|x - \\mu_3\\|_2^2 \\le \\|x - \\mu_m\\|_2^2$ cancels $\\|x\\|_2^2$ on both sides, turning Cluster 3 into an intersection of linear half-spaces $2(\\mu_m - \\mu_3)^T x \\le \\|\\mu_m\\|_2^2 - \\|\\mu_3\\|_2^2$, which is ALWAYS convex.',
        formulaLatex: 'C_3 = \\bigcap_{m \\neq 3} \\left\\{x \\in \\mathbb{R}^2 \\;\\Big|\\; 2(\\mu_m - \\mu_3)^T x \\le \\|\\mu_m\\|_2^2 - \\|\\mu_3\\|_2^2\\right\\}',
        tinyExample:
          'Every Voronoi cell is a flat-sided convex polygon — a straight line between two points inside it can never step outside and come back.',
        prereqNodeIds: ['mg-kmeans-voronoi', 'mg-convex-voronoi', 'l2-norm'],
      },
      {
        id: 'm15-c1-q2-req-2',
        label: '2. Spot $x_3$ as a Convex Combination $\\frac{1}{2}x_1 + \\frac{1}{2}x_2$',
        whatYouNeed:
          'Since $x_3 = 0.5[1, 1]^T + 0.5[-1, 1]^T$ lies directly on the line segment joining $x_1, x_2 \\in C_3$, convexity mathematically forces $x_3 \\in C_3$ regardless of where $\\mu_1, \\dots, \\mu_4$ sit!',
        formulaLatex: 'x_1, x_2 \\in C_3,\\; x_3 = \\tfrac{1}{2}x_1 + \\tfrac{1}{2}x_2 \\implies x_3 \\in C_3',
        tinyExample:
          'Adding half of the inequality for $x_1$ and half for $x_2$ proves $x_3$ satisfies every half-space defining $C_3$ automatically.',
        prereqNodeIds: ['mg-convex-voronoi', 'mg-kmeans-voronoi'],
      },
    ],
    takeaways: [
      'Converged Euclidean k-Means clusters are **always convex Voronoi cells** — any point on the line segment (or inside the convex hull) of points in $C_j$ MUST also belong to $C_j$.',
      'Don’t fall for the *"Cannot be determined without knowing centroids"* decoy when the query point is a convex combination of known members of $C_j$!',
      'Remember this convexity property holds for Euclidean k-Means, NOT for Single-Linkage clustering or concentric-ring clusters.',
    ],
  },

  // 15. GATE DA 2025 · Q.30 (Style MSQ) (m15-c1-q3)
  'm15-c1-q3': {
    questionId: 'm15-c1-q3',
    questionBreakdown: [
      {
        piece: '$D(C_1, C_2)$ ... inter-cluster dissimilarity ... agglomerative hierarchical clustering',
        meaning:
          'The rule used by bottom-up hierarchical clustering to score how far apart two multi-point clusters $C_1$ and $C_2$ are, built from pairwise point distances $d(x, y)$.',
        unpackNodeIds: ['mg-linkage-mst', 'set-notation'],
      },
      {
        piece: '$\\max_{x \\in C_1,\\, y \\in C_2} d(x, y)$ vs. $\\min_{x \\in C_1,\\, y \\in C_2} d(x, y)$',
        meaning:
          'Taking the **farthest** pair across $C_1$ and $C_2$ ($\\max$) versus taking the **closest** bridge pair ($\\min$).',
        unpackNodeIds: ['mg-linkage-mst'],
      },
      {
        piece: 'dendrogram inversions ... Kruskal’s MST',
        meaning:
          'Tests two core properties: whether Single-Linkage merge heights can ever decrease (inversions), and whether Single-Linkage merges match Kruskal’s Minimum Spanning Tree edges.',
        unpackNodeIds: ['mg-linkage-mst'],
      },
    ],
    whatWeAreSolvingFor:
      'Match $\\min$ vs. $\\max$ inter-cluster rules to Single vs. Complete linkage, verify merge-height monotonicity, and confirm Single-Linkage’s equivalence to Kruskal’s MST.',
    requirements: [
      {
        id: 'm15-c1-q3-req-1',
        label: '1. Exact Definitions: Single-Linkage ($\\min$) vs. Complete-Linkage ($\\max$)',
        whatYouNeed:
          'Single-Linkage uses the nearest cross-pair ($\\min d(x,y)$), while Complete-Linkage uses the farthest cross-pair ($\\max d(x,y)$). Thus **Option B is True** and **Option A is False**.',
        formulaLatex: 'D_{\\text{single}}(C_1, C_2) = \\min_{x\\in C_1, y\\in C_2} d(x,y), \\qquad D_{\\text{complete}}(C_1, C_2) = \\max_{x\\in C_1, y\\in C_2} d(x,y)',
        tinyExample:
          'If cross-distances between $C_1$ and $C_2$ are $\\{4, 7, 9\\}$, Single-Linkage $= 4$ and Complete-Linkage $= 9$.',
        prereqNodeIds: ['mg-linkage-mst'],
      },
      {
        id: 'm15-c1-q3-req-2',
        label: '2. Monotonicity (Zero Inversions) & Kruskal’s MST Equivalence',
        whatYouNeed:
          'After merging $C_1, C_2$ at minimum distance $h_t$, every remaining cluster $C_3$ has $\\min(D(C_1,C_3), D(C_2,C_3)) \\ge h_t$, so merge heights NEVER decrease (**C is False**). Merging the shortest cross-component edge every step is word-for-word **Kruskal’s MST** (**D is True**).',
        formulaLatex: 'h_1 \\le h_2 \\le \\dots \\le h_{n-1} \\qquad \\text{and} \\qquad \\text{Single-Linkage merges} \\equiv \\text{Kruskal’s MST edges}',
        tinyExample:
          'Only Centroid and Median linkage can suffer dendrogram inversions; Single, Complete, and Average linkage never invert.',
        prereqNodeIds: ['mg-linkage-mst'],
      },
    ],
    takeaways: [
      'Lock the pair instantly: **Single = $\\min$ = Kruskal’s MST** (chaining effect); **Complete = $\\max$** (compact spherical clusters).',
      'Single, Complete, and Average linkage are **strictly monotonic** (zero dendrogram inversions); inversions happen only in Centroid/Median linkage.',
      'On MSQs, verify BOTH halves of a compound statement like Option D (`min` definition AND `Kruskal’s MST`).',
    ],
  },

  // 16. GATE DA 2026 · Q.36 (Pattern Drill) (m15-c1-q4)
  'm15-c1-q4': {
    questionId: 'm15-c1-q4',
    questionBreakdown: [
      {
        piece: 'four 3D points $P_1 = (0,0,0),\\; P_2 = (1,3,2),\\; P_3 = (4,1,0),\\; P_4 = (2,1,3)$',
        meaning:
          'Four points in $\\mathbb{R}^3$, creating $\\binom{4}{2} = 6$ distinct pairwise distances to check.',
        unpackNodeIds: ['vec-rn'],
      },
      {
        piece: 'using **Manhattan ($L_1$) distance**',
        meaning:
          'Measure distance by summing coordinate-wise absolute jumps $|\\Delta x| + |\\Delta y| + |\\Delta z|$ — do NOT square or take square roots (watch out for the $\\sqrt{6}$ Euclidean decoy!).',
        unpackNodeIds: ['mg-l1-metric'],
      },
      {
        piece: 'which pair of points merges **first**, and at what distance?',
        meaning:
          'The very first step of agglomerative clustering merges the single closest pair among all $6$ pairs, regardless of linkage rule.',
        unpackNodeIds: ['mg-linkage-mst', 'mg-l1-metric'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute all 6 pairwise Manhattan ($L_1$) distances among the four 3D points and select the strictly smallest pair and its exact $L_1$ distance.',
    requirements: [
      {
        id: 'm15-c1-q4-req-1',
        label: '1. Apply the 3D Manhattan ($L_1$) Formula Literally',
        whatYouNeed:
          'Sum absolute coordinate differences $|x_1-x_2| + |y_1-y_2| + |z_1-z_2|$ across all $6$ pairs: $(P_1,P_2)=6$, $(P_1,P_3)=5$, $(P_1,P_4)=6$, $(P_2,P_3)=7$, $(P_2,P_4)=4$, $(P_3,P_4)=5$.',
        formulaLatex: 'd_{L_1}(P_2, P_4) = |1 - 2| + |3 - 1| + |2 - 3| = 1 + 2 + 1 = 4',
        tinyExample:
          'Check rival pair $(P_3, P_4)$: $|4-2| + |1-1| + |0-3| = 2 + 0 + 3 = 5 > 4$.',
        prereqNodeIds: ['mg-l1-metric', 'mg-linkage-mst'],
      },
      {
        id: 'm15-c1-q4-req-2',
        label: '2. Reject the Euclidean ($L_2$) Decoy $\\sqrt{6}$',
        whatYouNeed:
          'Option C lists the right pair $\\{P_2, P_4\\}$ with its **Euclidean** distance $\\sqrt{1^2+2^2+1^2} = \\sqrt{6}$ instead of Manhattan distance $4$ — always match the metric requested in the stem!',
        formulaLatex: 'd_{L_1}(P_2, P_4) = 4 \\quad (\\text{correct}) \\qquad \\text{vs.} \\qquad d_{L_2}(P_2, P_4) = \\sqrt{6} \\quad (\\text{trap!})',
        tinyExample:
          'On integer coordinates, Manhattan ($L_1$) distance is ALWAYS an exact integer — any radical like $\\sqrt{6}$ instantly flags an $L_2$ trap.',
        prereqNodeIds: ['mg-l1-metric'],
      },
    ],
    takeaways: [
      'Underline the exact metric (**Manhattan $L_1$** vs. **Euclidean $L_2$**) before calculating — GATE routinely plants the $L_2$ radical as a distractor.',
      'For $n = 4$ points, check all $\\binom{4}{2} = 6$ pairs systematically in 15 seconds so you never miss the true minimum.',
      'The very **first** agglomerative merge (among singletons) is identical across Single, Complete, and Average linkage.',
    ],
  },

  // 17. GATE DA 2024 · Q.42 (Matrix Trace) (m15-c1-q5)
  'm15-c1-q5': {
    questionId: 'm15-c1-q5',
    questionBreakdown: [
      {
        piece: 'five objects $\\{A, B, C, D, E\\}$ with pairwise distances',
        meaning:
          'A $5$-vertex weighted complete graph whose edge weights are the $10$ given distances ($d(A,B)=2$ up to $d(A,E)=12$).',
        unpackNodeIds: ['mg-linkage-mst', 'set-notation'],
      },
      {
        piece: '$h_S$ be the height of the **final** merge under **Single-Linkage**',
        meaning:
          'The $4^{\\text{th}}$ (last) merge height when joining clusters by their **minimum** cross-edge — identical to the heaviest edge of Kruskal’s MST.',
        unpackNodeIds: ['mg-linkage-mst'],
      },
      {
        piece: '$h_C$ be the height of the **final** merge under **Complete-Linkage**',
        meaning:
          'The $4^{\\text{th}}$ (last) merge height when joining clusters by their **maximum** cross-edge — requiring step-by-step $\\max$ updates.',
        unpackNodeIds: ['mg-linkage-mst'],
      },
      {
        piece: 'Compute $h_C - h_S$',
        meaning:
          'Subtract the Single-Linkage final merge height from the Complete-Linkage final merge height.',
        unpackNodeIds: ['mg-linkage-mst'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace both Single-Linkage and Complete-Linkage across all 4 merges on $\\{A, B, C, D, E\\}$ to find their final merge heights $h_S$ and $h_C$ and compute $h_C - h_S$.',
    requirements: [
      {
        id: 'm15-c1-q5-req-1',
        label: '1. Find $h_S = 6$ via Single-Linkage / Kruskal’s MST',
        whatYouNeed:
          'Sort edges ascending and add non-cycle edges: $d(A,B)=2$, $d(D,E)=3$, $d(B,C)=4$ (skip cycle $d(A,C)=5$), and finally $d(C,D)=6$ connecting $\\{A,B,C\\}$ to $\\{D,E\\}$. Thus $h_S = 6$.',
        formulaLatex: '\\text{MST edges: } 2,\\; 3,\\; 4,\\; \\mathbf{6} \\implies h_S = D_S(\\{A,B,C\\}, \\{D,E\\}) = d(C, D) = 6',
        tinyExample:
          'Skipping $d(A,C)=5$ is crucial: $A$ and $C$ are already inside $\\{A,B,C\\}$ after merging $(A,B)$ and $(B,C)$!',
        prereqNodeIds: ['mg-linkage-mst'],
      },
      {
        id: 'm15-c1-q5-req-2',
        label: '2. Find $h_C = 12$ via Complete-Linkage ($\\max$) Matrix Reduction',
        whatYouNeed:
          'Merge 1: $\\{A,B\\}$ at $2$. Merge 2: $\\{D,E\\}$ at $3$. Merge 3: compare $D_C(\\{A,B\\},C) = \\max(5,4) = 5$, $D_C(C,\\{D,E\\}) = \\max(6,8.5) = 8.5$, $D_C(\\{A,B\\},\\{D,E\\}) = 12 \\implies$ merge $\\{A,B,C\\}$ at $5$. Final merge $\\{A,B,C\\} \\cup \\{D,E\\}$ has height $h_C = \\max\\{9,12,9,10,6,8.5\\} = d(A,E) = 12$, giving $h_C - h_S = 12 - 6 = 6$.',
        formulaLatex: 'h_C = D_C(\\{A,B,C\\}, \\{D,E\\}) = d(A, E) = 12 \\implies h_C - h_S = 12 - 6 = 6',
        tinyExample:
          'Because the two globally farthest points ($A$ and $E$, distance $12$) sit in opposite final clusters, $h_C$ automatically equals the dataset diameter $12$!',
        prereqNodeIds: ['mg-linkage-mst'],
      },
    ],
    takeaways: [
      'Single-Linkage’s final merge height $h_S$ is ALWAYS the **heaviest edge of Kruskal’s MST** ($n - 1$ non-cycle edges in ascending order).',
      'For Complete-Linkage, ALWAYS recompute inter-cluster distances with $\\max$ at each step; once the final two clusters separate the dataset’s farthest pair, $h_C = \\max_{i,j} d(i, j)$.',
      'Always double-check whether the stem asks for $h_S$, $h_C$, or their **difference $h_C - h_S$**!',
    ],
  },

  // 18. GATE DA 2025 · Q.60 (Pattern) (m15-c2-q2)
  'm15-c2-q2': {
    questionId: 'm15-c2-q2',
    questionBreakdown: [
      {
        piece: '$n$ centered data points $x^{(1)}, \\dots, x^{(n)} \\in \\mathbb{R}^{100}$',
        meaning:
          'The dataset already has sample mean $\\bar{x} = \\mathbf{0}$ in $100$-dimensional space, so the average squared projection $\\frac{1}{n}\\sum (u^T x^{(j)})^2$ equals the exact sample variance along direction $u$.',
        unpackNodeIds: ['vec-rn', 'mg-pca'],
      },
      {
        piece: 'sample covariance matrix $S = \\frac{1}{n}\\sum_{j=1}^n x^{(j)}(x^{(j)})^T$ has eigenvalues $\\lambda_i = 100^{2-i}$',
        meaning:
          '$S$ is a $100 \\times 100$ real symmetric matrix whose eigenvalues shrink rapidly: $\\lambda_1 = 100^{1} = 100$, $\\lambda_2 = 100^{0} = 1$, $\\lambda_3 = 100^{-1} = 0.01, \\dots$.',
        unpackNodeIds: ['mg-eigen-sym', 'mg-pca'],
      },
      {
        piece: 'maximum value of $\\frac{1}{n}\\sum_{j=1}^n (u^T x^{(j)})^2$ over all unit vectors $u$ ($\\|u\\|_2 = 1$)',
        meaning:
          'Find the largest possible projected variance across every 1D unit direction $u$ in $\\mathbb{R}^{100}$ — the defining objective of the $1^{\\text{st}}$ Principal Component!',
        unpackNodeIds: ['mg-pca', 'mg-rayleigh', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Rewrite the empirical projected variance as the quadratic form $u^T S u$ and read off its maximum over unit vectors $\\|u\\|_2 = 1$ as the largest eigenvalue $\\lambda_{\\max}(S)$.',
    requirements: [
      {
        id: 'm15-c2-q2-req-1',
        label: '1. Factor Projected Variance Into $u^T S u$',
        whatYouNeed:
          'Since $(u^T x^{(j)})^2 = u^T x^{(j)} (x^{(j)})^T u$, pulling $u^T$ and $u$ outside the sum immediately converts the objective into the symmetric quadratic form $u^T S u$.',
        formulaLatex: '\\frac{1}{n}\\sum_{j=1}^n (u^T x^{(j)})^2 = u^T \\left(\\frac{1}{n}\\sum_{j=1}^n x^{(j)}(x^{(j)})^T\\right) u = u^T S u',
        tinyExample:
          'Scalar squared dot products $(u^T x)^2$ ALWAYS rewrite as $u^T (x x^T) u$!',
        prereqNodeIds: ['mg-pca', 'dot-product'],
      },
      {
        id: 'm15-c2-q2-req-2',
        label: '2. Apply Rayleigh Quotient Theorem & Check Index $i = 1$',
        whatYouNeed:
          'By the Rayleigh Quotient Theorem for symmetric $S$, $\\max_{\\|u\\|_2 = 1} u^T S u = \\lambda_{\\max}(S)$. Evaluating $\\lambda_i = 100^{2 - i}$ at $i = 1$ gives $\\lambda_1 = 100^{2 - 1} = 100$ (strictly decreasing for $i \\ge 2$).',
        formulaLatex: '\\max_{\\|u\\|_2 = 1} u^T S u = \\lambda_{\\max}(S) = \\lambda_1 = 100^{2 - 1} = 100',
        tinyExample:
          'Check $i = 1, 2, 3$: $\\lambda_1 = 100, \\lambda_2 = 1, \\lambda_3 = 0.01$ — watch the exponent $2 - 1 = 1$ (not $2$!).',
        prereqNodeIds: ['mg-rayleigh', 'mg-eigen-sym', 'mg-pca'],
      },
    ],
    takeaways: [
      'For centered data, $\\frac{1}{n}\\sum (u^T x^{(j)})^2 = u^T S u$, whose maximum over $\\|u\\|_2 = 1$ is ALWAYS **$\\lambda_{\\max}(S)$** (first PC variance).',
      'Don’t let dimension $d = 100$ or unknown $n$ intimidate you — they cancel out completely once you spot the Rayleigh Quotient.',
      'Double-check the starting index $i = 1$ in eigenvalue formulas like $100^{2-i}$ so you don’t slip between $100^1 = 100$ and $100^2 = 10000$.',
    ],
  },

  // 19. GATE DA 2026 · Q.11 (Pattern) (m15-c2-q3)
  'm15-c2-q3': {
    questionId: 'm15-c2-q3',
    questionBreakdown: [
      {
        piece: 'Principal Component Analysis (PCA)',
        meaning:
          'Computes the unit eigenvectors $v_1, v_2, \\dots, v_d$ of the symmetric sample covariance matrix $S$ to rotate centered data onto uncorrelated orthogonal axes.',
        unpackNodeIds: ['mg-pca', 'mg-eigen-sym'],
      },
      {
        piece: 'reduce a $100$-dimensional dataset to $10$ dimensions',
        meaning:
          'Keep only the top $10$ principal component directions $v_1, \\dots, v_{10} \\in \\mathbb{R}^{100}$ — large numbers like $100$ and $10$ do NOT change the geometry between distinct components.',
        unpackNodeIds: ['mg-pca', 'vec-rn'],
      },
      {
        piece: 'angle $\\theta$ (in degrees) between the $1^{\\text{st}}$ ... and the $10^{\\text{th}}$ principal component vector',
        meaning:
          'Find the angle between two distinct principal axes $v_1$ and $v_{10}$ using $\\cos\\theta = \\frac{v_1^T v_{10}}{\\|v_1\\|_2 \\|v_{10}\\|_2}$.',
        unpackNodeIds: ['orthogonality', 'orthonormal-basis', 'mg-pca'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the universal orthonormality of PCA principal component directions to determine the exact angle between $v_1$ and $v_{10}$.',
    requirements: [
      {
        id: 'm15-c2-q3-req-1',
        label: '1. Principal Components Always Form an Orthonormal Set ($v_i^T v_j = 0$ for $i \\neq j$)',
        whatYouNeed:
          'By definition of PCA (and the Spectral Theorem for real symmetric covariance matrix $S^T = S$), every new principal component $v_k$ is constrained to be orthogonal to all prior components: $v_i^T v_j = 0$ for all $i \\neq j$.',
        formulaLatex: 'v_1^T v_{10} = 0 \\implies \\cos\\theta = \\frac{v_1^T v_{10}}{\\|v_1\\|_2 \\|v_{10}\\|_2} = 0 \\implies \\theta = 90^\\circ',
        tinyExample:
          'Whether you compare PC 1 & PC 2 or PC 1 & PC 10 in $\\mathbb{R}^{100}$, any two distinct principal components ALWAYS meet at $90^\\circ$.',
        prereqNodeIds: ['mg-pca', 'orthogonality', 'orthonormal-basis'],
      },
      {
        id: 'm15-c2-q3-req-2',
        label: '2. Reject the "Depends on Covariance Values" Decoy',
        whatYouNeed:
          'Even if two eigenvalues tie, PCA explicitly selects an orthonormal eigenbasis for the eigenspace — so orthogonality ($90^\\circ$) holds unconditionally for EVERY dataset.',
        formulaLatex: '\\forall\\, i \\neq j:\\; v_i \\perp v_j \\quad (\\text{independent of data entries!})',
        tinyExample:
          'Think of PCA as rigidly rotating the original $100$ perpendicular coordinate axes — rigid rotations preserve every $90^\\circ$ right angle.',
        prereqNodeIds: ['mg-pca', 'mg-eigen-sym'],
      },
    ],
    takeaways: [
      'ANY two distinct principal components $v_i$ and $v_j$ ($i \\neq j$) are ALWAYS orthogonal ($v_i^T v_j = 0$, angle $= 90^\\circ$), regardless of dataset size or covariance values.',
      'Ignore distracting numbers like "$100$-D to $10$-D" — PCA axes are a rigid rotation of orthogonal coordinate axes.',
      'Recall the deeper reason: sample covariance $S = \\frac{1}{n}\\tilde{X}^T \\tilde{X}$ is real symmetric ($S^T = S$), so its eigenvectors form an orthonormal basis.',
    ],
  },

  // 20. GATE DA 2026 · Q.52 & Q.65 (Centering Matrix MSQ) (m15-c2-q4)
  'm15-c2-q4': {
    questionId: 'm15-c2-q4',
    questionBreakdown: [
      {
        piece: '$M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\in \\mathbb{R}^{n\\times n}$ ($n \\ge 3$)',
        meaning:
          'The $n \\times n$ **data-centering matrix**, where $\\mathbf{1} = [1, 1, \\dots, 1]^T$. Multiplying $Mx$ subtracts the mean $\\bar{x}$ from every coordinate of $x$.',
        unpackNodeIds: ['mg-centering-proj', 'vec-rn'],
      },
      {
        piece: 'symmetric ($M^T = M$) and satisfies $M^2 = M$ vs. $M^2 = I_n$',
        meaning:
          'Tests whether $M$ is an **orthogonal projection** ($M^2 = M$, centering twice equals centering once) or a reflection/orthogonal matrix ($M^2 = I_n$).',
        unpackNodeIds: ['mg-centering-proj'],
      },
      {
        piece: '$\\text{tr}(M) = n - 1$',
        meaning:
          'Sum of the $n$ diagonal entries of $M$ (which also equals the sum of all eigenvalues of $M$).',
        unpackNodeIds: ['mg-eigen-sym', 'mg-centering-proj'],
      },
      {
        piece: '$\\max_{x^T x = 1} x^T M x = 1$',
        meaning:
          'Maximum value of the Rayleigh quotient $x^T M x$ over all unit vectors $\\|x\\|_2 = 1$, which equals $\\lambda_{\\max}(M)$.',
        unpackNodeIds: ['mg-rayleigh', 'mg-centering-proj', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Verify every structural invariant of the $n \\times n$ centering projection matrix $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$: symmetry, idempotence ($M^2 = M$), trace $n - 1$, and max Rayleigh quotient $\\lambda_{\\max}(M) = 1$.',
    requirements: [
      {
        id: 'm15-c2-q4-req-1',
        label: '1. Symmetry ($M^T = M$) & Idempotence ($M^2 = M$, NOT $M^2 = I_n$)',
        whatYouNeed:
          'Using $\\mathbf{1}^T \\mathbf{1} = n$, expanding $M^2 = I_n - \\frac{2}{n}\\mathbf{1}\\mathbf{1}^T + \\frac{1}{n^2}\\mathbf{1}(n)\\mathbf{1}^T$ simplifies cleanly back to $M$ (**A is True**, **B is False** — $I - 2uu^T$ has $H^2 = I$, whereas $I - uu^T$ has $M^2 = M$).',
        formulaLatex: 'M^T = M, \\qquad M^2 = I_n - \\frac{2}{n}\\mathbf{1}\\mathbf{1}^T + \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T = M \\neq I_n',
        tinyExample:
          'Intuition: subtracting the mean from an already zero-mean vector changes nothing ($M(Mx) = Mx \\implies M^2 = M$).',
        prereqNodeIds: ['mg-centering-proj', 'dot-product'],
      },
      {
        id: 'm15-c2-q4-req-2',
        label: '2. Trace $\\text{tr}(M) = n - 1$ & Spectrum $\\{1^{n-1}, 0^1\\}$',
        whatYouNeed:
          'Every diagonal entry of $M$ is $1 - \\frac{1}{n}$, so $\\text{tr}(M) = n(1 - \\frac{1}{n}) = n - 1$ (**C is True**). Testing $M\\mathbf{1} = \\mathbf{0}$ ($\\lambda = 0$) and $Mv = v$ for $v \\perp \\mathbf{1}$ ($\\lambda = 1$, mult. $n-1$) gives $\\lambda_{\\max}(M) = 1$, so $\\max_{x^T x=1} x^T M x = 1$ (**D is True**).',
        formulaLatex: '\\text{tr}(M) = n - 1, \\qquad \\text{eig}(M) = \\{\\underbrace{1, \\dots, 1}_{n-1},\\; 0\\} \\implies \\max_{x^T x = 1} x^T M x = \\lambda_{\\max}(M) = 1',
        tinyExample:
          'For $n = 3$: $M$ has diagonal $2/3, 2/3, 2/3$ ($\\text{tr} = 2 = 3 - 1$) and eigenvalues $1, 1, 0$ ($\\lambda_{\\max} = 1$).',
        prereqNodeIds: ['mg-centering-proj', 'mg-eigen-sym', 'mg-rayleigh'],
      },
    ],
    takeaways: [
      'Memorize the $M = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ scorecard: **symmetric**, **idempotent ($M^2 = M$)**, **rank $= \\text{tr} = n - 1$**, eigenvalues **$\\{1^{n-1}, 0^1\\}$**, and **$\\max_{\\|x\\|=1} x^T M x = 1$**.',
      'Never confuse an **orthogonal projection** $I - uu^T$ ($M^2 = M$, singular) with a **Householder reflection** $I - 2uu^T$ ($H^2 = I$, invertible).',
      'Test $M\\mathbf{1} = \\mathbf{0}$ and $Mv = v$ ($v \\perp \\mathbf{1}$) to recover every eigenvalue of $M$ in 5 seconds.',
    ],
  },

  // 21. GATE DA 2024 · Q.64 (Pattern) (m15-c3-q2)
  'm15-c3-q2': {
    questionId: 'm15-c3-q2',
    questionBreakdown: [
      {
        piece: 'four Bernoulli variables $U, V, W, Z \\in \\{0, 1\\}$',
        meaning:
          'Four binary ($0/1$) random variables forming the nodes of a Bayesian Network.',
        unpackNodeIds: ['mg-bayes-net', 'set-notation'],
      },
      {
        piece: 'factors as $P(U, V, W, Z) = P(U)\\,P(V)\\,P(W \\mid U, V)\\,P(Z \\mid W)$',
        meaning:
          'The DAG structure has roots $U, V$, edges $U \\to W$, $V \\to W$, and $W \\to Z$; the joint probability of ANY complete assignment is the exact product of these $4$ CPT lookups.',
        unpackNodeIds: ['mg-bayes-net', 'mg-prob-bayes'],
      },
      {
        piece: 'compute $P(U=1, V=1, W=1, Z=1)$',
        meaning:
          'Every single variable in the network is fixed to $1$ (a **full joint** query) — zero marginalization or summing is needed!',
        unpackNodeIds: ['mg-bayes-net'],
      },
    ],
    whatWeAreSolvingFor:
      'Plug $(U=1, V=1, W=1, Z=1)$ directly into the given Bayesian Network factorization product and multiply the four CPT entries.',
    requirements: [
      {
        id: 'm15-c3-q2-req-1',
        label: '1. Full Joint Assignment = Straight Product of All $n$ CPT Lookups',
        whatYouNeed:
          'Because every variable $(U, V, W, Z)$ is assigned a specific value, simply evaluate each factor at $(1,1,1,1)$ and multiply: $P(U=1) \\cdot P(V=1) \\cdot P(W=1 \\mid U=1, V=1) \\cdot P(Z=1 \\mid W=1)$.',
        formulaLatex: 'P(1,1,1,1) = P(U=1)\\,P(V=1)\\,P(W=1\\mid U=1,V=1)\\,P(Z=1\\mid W=1)',
        tinyExample:
          'No summing over hidden variables is needed unless a variable from the DAG is *missing* from the query!',
        prereqNodeIds: ['mg-bayes-net', 'mg-prob-bayes'],
      },
      {
        id: 'm15-c3-q2-req-2',
        label: '2. Clean Fraction Multiplication & Bound Check',
        whatYouNeed:
          'Substitute $0.5 \\times 0.5 \\times 1.0 \\times 0.5 = \\frac{1}{2} \\cdot \\frac{1}{2} \\cdot 1 \\cdot \\frac{1}{2} = \\frac{1}{8} = 0.125$.',
        formulaLatex: '0.5 \\times 0.5 \\times 1.0 \\times 0.5 = \\frac{1}{8} = 0.125',
        tinyExample:
          'Sanity check: multiplying probabilities in $[0, 1]$ can never exceed the smallest factor ($0.125 \\le 0.5$).',
        prereqNodeIds: ['mg-bayes-net'],
      },
    ],
    takeaways: [
      'When a Bayes Net query fixes **every** variable in the DAG, you need ZERO summing — just multiply the $n$ matching CPT entries straight across.',
      'Check every conditioning state carefully: if a binary node were set to $0$ instead of $1$, remember to substitute $1 - P(\\text{node}=1 \\mid \\text{Pa})$.',
      'Convert clean decimals ($0.5 = 1/2$) to fractions if it helps avoid decimal-place slips ($1/8 = 0.125$).',
    ],
  },

  // 22. GATE DA 2024 · Q.24 (Exact Structure) (m15-c3-q3)
  'm15-c3-q3': {
    questionId: 'm15-c3-q3',
    questionBreakdown: [
      {
        piece: '$P(U, V, W, X, Y) = P(U)\\,P(V)\\,P(W \\mid U, V)\\,P(X \\mid W)\\,P(Y \\mid W)$',
        meaning:
          'Reconstruct the DAG arrows directly from the parent sets: $U \\to W \\leftarrow V$ (a **collider** at $W$) and $X \\leftarrow W \\to Y$ (a **fork** at $W$, forming chains $U \\to W \\to X$ and $V \\to W \\to Y$).',
        unpackNodeIds: ['mg-bayes-net', 'mg-dsep'],
      },
      {
        piece: 'Which one of the following conditional independence statements is **NOT** implied?',
        meaning:
          'Find the ONE statement among A–D whose undirected trail is **OPEN** (active) under d-separation — pay close attention to the bold word **NOT**!',
        unpackNodeIds: ['mg-dsep'],
      },
      {
        piece: '$U \\perp V$ vs. $X \\perp Y \\mid W$ vs. $U \\perp X \\mid W$ vs. $U \\perp V \\mid W$',
        meaning:
          'Each option tests one of the three fundamental d-separation triples: unobserved collider, observed fork, observed chain, and **observed collider**.',
        unpackNodeIds: ['mg-dsep'],
      },
    ],
    whatWeAreSolvingFor:
      'Draw the DAG from the factorization and apply d-separation rules to find the single independence claim that fails because conditioning on collider $W$ opens the path between $U$ and $V$.',
    requirements: [
      {
        id: 'm15-c3-q3-req-1',
        label: '1. Reconstruct the DAG & Classify All Three Triples at $W$',
        whatYouNeed:
          'From $P(W\\mid U,V)$ and $P(X\\mid W)P(Y\\mid W)$: $U \\to W \\leftarrow V$ is a **collider** (head-to-head), $X \\leftarrow W \\to Y$ is a **fork** (tail-to-tail), and $U \\to W \\to X$ is a **chain** (head-to-tail).',
        formulaLatex: 'U \\to W \\leftarrow V \\;(\\text{collider}), \\qquad X \\leftarrow W \\to Y \\;(\\text{fork}), \\qquad U \\to W \\to X \\;(\\text{chain})',
        tinyExample:
          'Always draw the arrows on scratch paper first — every factor $P(B \\mid A)$ draws an arrow $A \\to B$.',
        prereqNodeIds: ['mg-bayes-net', 'mg-dsep'],
      },
      {
        id: 'm15-c3-q3-req-2',
        label: '2. Apply the Collider Explaining-Away Flip ($U \\not\\perp V \\mid W$)',
        whatYouNeed:
          'Observing $W$ **blocks** the fork $X \\leftarrow W \\to Y$ ($X \\perp Y \\mid W$ ✓) and the chain $U \\to W \\to X$ ($U \\perp X \\mid W$ ✓). Unobserved collider $U \\to W \\leftarrow V$ is **blocked** ($U \\perp V$ ✓), but observing $W$ **OPENS** the collider — making $U \\perp V \\mid W$ **FALSE** (**Option D**)!',
        formulaLatex: '\\text{Unobserved collider: } U \\perp V \\;(\\checkmark) \\qquad | \\qquad \\text{Observed collider: } U \\not\\perp V \\mid W \\;(\\text{Option D!})',
        tinyExample:
          'Counterexample: let $U, V$ be independent fair coins and $W = U \\oplus V$ (XOR). Seeing $W = 1$ forces $U \\neq V$, making $U$ and $V$ completely dependent!',
        prereqNodeIds: ['mg-dsep'],
      },
    ],
    takeaways: [
      'Spot any factor $P(W \\mid U, V)$ immediately: it creates a **collider $U \\to W \\leftarrow V$** whose parents start independent ($U \\perp V$) and become **dependent** once $W$ (or any descendant of $W$) is observed!',
      'Chains ($\\to W \\to$) and Forks ($\\leftarrow W \\to$) behave identically (blocked when $W$ is observed); Colliders ($\\to W \\leftarrow$) behave **strictly opposite**.',
      'Underline **"NOT implied"** in the stem so you don’t accidentally click an implied statement like $U \\perp V$.',
    ],
  },

  // 23. GATE DA 2025 · Q.26 (Exact Taxonomy MSQ) (m15-c3-q4)
  'm15-c3-q4': {
    questionId: 'm15-c3-q4',
    questionBreakdown: [
      {
        piece: 'inference in Bayesian Networks',
        meaning:
          'Computing marginal or conditional probabilities $P(Q \\mid E = e)$ from the network’s CPTs by summing out (or sampling over) hidden variables $H$.',
        unpackNodeIds: ['mg-bn-inference', 'mg-bayes-net'],
      },
      {
        piece: 'Variable Elimination',
        meaning:
          'A **deterministic, exact** algebraic algorithm that multiplies relevant CPT factors and sums out hidden variables one by one using the distributive law (zero randomness, no "sample size").',
        unpackNodeIds: ['mg-bn-inference'],
      },
      {
        piece: 'Rejection sampling and Gibbs sampling',
        meaning:
          'Two **approximate** Monte Carlo / MCMC inference algorithms: Rejection sampling draws from the prior and *discards* samples conflicting with evidence $E = e$, while Gibbs resamples non-evidence nodes given their Markov Blanket.',
        unpackNodeIds: ['mg-bn-inference'],
      },
    ],
    whatWeAreSolvingFor:
      'Classify Variable Elimination, Rejection sampling, and Gibbs sampling cleanly into Exact vs. Approximate Bayes Net inference and catch false mechanism claims.',
    requirements: [
      {
        id: 'm15-c3-q4-req-1',
        label: '1. Variable Elimination = Exact Algebraic Factor Summation',
        whatYouNeed:
          'Variable Elimination computes exact probabilities deterministically by pushing sums over hidden variables inside CPT factor products (**C is True**); it uses zero sampling, so accuracy does NOT depend on "sample size" (**A is False**).',
        formulaLatex: 'P(Q \\mid E=e) = \\alpha \\sum_{H_1} \\cdots \\sum_{H_m} \\prod_i f_i(\\cdot) \\quad \\text{(Exact, Deterministic)}',
        tinyExample:
          'Just like factoring $ab + ac = a(b + c)$, VE reuses intermediate factor sums to compute exact posteriors without random draws.',
        prereqNodeIds: ['mg-bn-inference', 'mg-bayes-net'],
      },
      {
        id: 'm15-c3-q4-req-2',
        label: '2. Rejection & Gibbs Sampling = Approximate Inference (and Rejection Discards Samples!)',
        whatYouNeed:
          'Both Rejection sampling and Gibbs sampling are **approximate** inference methods (**D is True**). Rejection sampling literally gets its name from *discarding* every prior sample that disagrees with evidence $E = e$, and is approximate (**B is False**).',
        formulaLatex: '\\text{Exact: Enumeration, Variable Elimination, Junction Tree} \\quad | \\quad \\text{Approx: Rejection, Likelihood Weighting, Gibbs}',
        tinyExample:
          'If evidence is $E = 1$ and a prior sample draws $E = 0$, Rejection sampling throws that entire sample away.',
        prereqNodeIds: ['mg-bn-inference'],
      },
    ],
    takeaways: [
      'Instant GATE taxonomy filter: **Elimination / Enumeration / Junction Tree = Exact**; anything with **Sampling (Rejection, Likelihood Weighting, Gibbs) = Approximate**.',
      'Rejection sampling **discards** evidence-mismatched samples (Likelihood Weighting and Gibbs fix evidence instead of discarding).',
      'Any option claiming Variable Elimination "improves with sample size" is an instant FALSE trap.',
    ],
  },

  // =========================================================================
  // MODULE 16 — GENERAL APTITUDE (12 PYQs)
  // =========================================================================

  // 24. GATE DA 2024 · Q.4 (1M) (m16-c1-q2)
  'm16-c1-q2': {
    questionId: 'm16-c1-q2',
    questionBreakdown: [
      {
        piece: 'infinite series $2 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{9} + \\frac{1}{16} + \\frac{1}{27} + \\dots$',
        meaning:
          'A sum of strictly positive fractions hiding **two interleaved geometric progressions**: powers of $\\frac{1}{2}$ ($\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}, \\dots$) and powers of $\\frac{1}{3}$ ($\\frac{1}{3}, \\frac{1}{9}, \\frac{1}{27}, \\dots$).',
        unpackNodeIds: ['mg-ga-geo-series'],
      },
      {
        piece: 'leading $2 + \\dots$',
        meaning:
          'Split the leading constant $2 = 1 + 1$ so each geometric progression gets its own $k = 0$ starting term $a = 1$!',
        unpackNodeIds: ['mg-ga-geo-series'],
      },
      {
        piece: 'What is the sum of the infinite series',
        meaning:
          'Compute the exact finite limit by applying $\\frac{a}{1 - r}$ to both convergent sub-series and adding them.',
        unpackNodeIds: ['mg-ga-geo-series'],
      },
    ],
    whatWeAreSolvingFor:
      'Split $2 = 1 + 1$, separate the interleaved powers of $1/2$ and $1/3$ into two geometric series, and add their exact $\\frac{a}{1-r}$ sums.',
    requirements: [
      {
        id: 'm16-c1-q2-req-1',
        label: '1. De-Interleave by Denominator Base and Split $2 = 1 + 1$',
        whatYouNeed:
          'Because every term is positive and both sub-series converge, regroup cleanly into $S_1 = 1 + \\frac{1}{2} + \\frac{1}{4} + \\dots$ and $S_2 = 1 + \\frac{1}{3} + \\frac{1}{9} + \\dots$.',
        formulaLatex: 'S = \\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots\\right) + \\left(1 + \\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\dots\\right)',
        tinyExample:
          'If you instead kept $2$ separate and started $S_1$ at $1/2$ and $S_2$ at $1/3$: $2 + \\frac{1/2}{1-1/2} + \\frac{1/3}{1-1/3} = 2 + 1 + 0.5 = 3.5$ — exact same answer!',
        prereqNodeIds: ['mg-ga-geo-series'],
      },
      {
        id: 'm16-c1-q2-req-2',
        label: '2. Apply $\\frac{a}{1 - r}$ ($|r| < 1$) to Both Sub-Series',
        whatYouNeed:
          'Compute $S_1 = \\frac{1}{1 - 1/2} = 2$ and $S_2 = \\frac{1}{1 - 1/3} = \\frac{3}{2} = 1.5$, then sum $2 + 1.5 = 3.5$.',
        formulaLatex: 'S = \\frac{1}{1 - \\frac{1}{2}} + \\frac{1}{1 - \\frac{1}{3}} = 2 + 1.5 = 3.5',
        tinyExample:
          'Quick partial-sum check: first 6 terms already sum to $2 + 0.5 + 0.333 + 0.25 + 0.125 + 0.111 \\approx 3.32$, climbing right toward $3.5$.',
        prereqNodeIds: ['mg-ga-geo-series'],
      },
    ],
    takeaways: [
      'When consecutive fractions have no single common ratio, scan denominators for **two interleaved geometric families** ($2^k$ and $3^k$).',
      'Watch the leading integer carefully: splitting $2 = 1 + 1$ puts both GPs into the cleanest $a = 1$ form.',
      'A 5-second partial sum of the visible terms instantly eliminates wildly off options like $3.0$ or $4.5$.',
    ],
  },

  // 25. GATE DA 2024 · Q.3 (1M) (m16-c1-q3)
  'm16-c1-q3': {
    questionId: 'm16-c1-q3',
    questionBreakdown: [
      {
        piece: '4-digit integers without repeated digits ... from $\\{1, 3, 4, 6, 7\\}$',
        meaning:
          'Pick $4$ out of the $5$ distinct digits (leaving $1$ digit out) and arrange them in any order. Notice **$0$ is NOT in the set**, so there is no leading-zero restriction!',
        unpackNodeIds: ['mg-ga-mod-count', 'set-notation'],
      },
      {
        piece: 'such that the number is divisible by $3$',
        meaning:
          'An integer is divisible by $3$ iff the **sum of its $4$ digits** is a multiple of $3$ — regardless of how those $4$ digits are ordered!',
        unpackNodeIds: ['mg-ga-mod-count'],
      },
      {
        piece: 'How many 4-digit integers',
        meaning:
          'Count `(number of valid 4-digit subsets)` $\\times$ `(number of permutations per subset = 4!)`.',
        unpackNodeIds: ['mg-ga-mod-count'],
      },
    ],
    whatWeAreSolvingFor:
      'Find which single digit can be omitted from $\\{1, 3, 4, 6, 7\\}$ while keeping the remaining 4-digit sum divisible by 3, then multiply by $4!$ arrangements per valid subset.',
    requirements: [
      {
        id: 'm16-c1-q3-req-1',
        label: '1. Complement-Digit Mod-3 Sieve',
        whatYouNeed:
          'Sum all $5$ digits: $S_{\\text{all}} = 1 + 3 + 4 + 6 + 7 = 21 \\equiv 0 \\pmod 3$. Since $S_{\\text{kept}} = 21 - d_{\\text{omit}}$, the kept $4$ digits are divisible by $3$ iff $d_{\\text{omit}}$ is itself a multiple of $3$ — namely **$3$** or **$6$** ($2$ valid subsets).',
        formulaLatex: 'S_{\\text{all}} = 21 \\equiv 0 \\pmod 3 \\implies d_{\\text{omit}} \\equiv 0 \\pmod 3 \\implies d_{\\text{omit}} \\in \\{3, 6\\}',
        tinyExample:
          'Omit $3 \\implies \\{1,4,6,7\\}$ (sum $18$, div. by $3$ ✓); omit $6 \\implies \\{1,3,4,7\\}$ (sum $15$, div. by $3$ ✓); omitting $1, 4, 7$ gives sums $20, 17, 14$ (✗).',
        prereqNodeIds: ['mg-ga-mod-count'],
      },
      {
        id: 'm16-c1-q3-req-2',
        label: '2. Multiply Valid Subsets by $4!$ Permutations (Checking for Zero)',
        whatYouNeed:
          'Because $0 \\notin \\{1, 3, 4, 6, 7\\}$, every permutation of a valid 4-digit subset is a legal 4-digit number: $4! = 24$ per subset, giving $2 \\times 24 = 48$ total.',
        formulaLatex: '\\text{Total} = 2 \\times 4! = 2 \\times 24 = 48',
        tinyExample:
          'Warning if $0$ WERE in a subset: valid 4-digit arrangements would drop from $4! = 24$ to $3 \\times 3! = 18$ (no leading $0$).',
        prereqNodeIds: ['mg-ga-mod-count'],
      },
    ],
    takeaways: [
      'Always split digit-divisibility counting into 2 clean steps: **(1) valid unordered digit subsets** via mod-$3$ sum, then **(2) ordered permutations** ($r!$).',
      'Choosing $n - 1$ digits out of $n$ is fastest via the **single omitted digit** $S_{\\text{all}} - d_{\\text{omit}}$.',
      'Always check whether the digit $0$ is in the set before writing $r!$.',
    ],
  },

  // 26. GATE DA 2026 · Q.4 (1M) (m16-c1-q4)
  'm16-c1-q4': {
    questionId: 'm16-c1-q4',
    questionBreakdown: [
      {
        piece: 'real numbers $m > n > 0$',
        meaning:
          'Both $m$ and $n$ are strictly positive (so $\\log_{10}(m)$, $\\log_{10}(n)$, $x$, and $y$ are all well-defined and strictly positive), and $m$ is strictly larger than $n$ (a deliberate decoy trying to trick you into guessing $x < y$ or $x > y$!).',
        unpackNodeIds: ['mg-ga-exp-log'],
      },
      {
        piece: '$x = n^{\\log_{10}(m)}$ and $y = m^{\\log_{10}(n)}$',
        meaning:
          'Two nested power-logarithm expressions that swap the outer base ($n \\leftrightarrow m$) and the inner log argument ($m \\leftrightarrow n$).',
        unpackNodeIds: ['mg-ga-exp-log'],
      },
      {
        piece: 'Which relation always holds?',
        meaning:
          'Compare $x$ and $y$ for EVERY valid pair $m > n > 0$ — take $\\log_{10}$ of both sides to drop the exponents into ordinary multiplication.',
        unpackNodeIds: ['mg-ga-exp-log', 'mg-ga-monotonicity'],
      },
    ],
    whatWeAreSolvingFor:
      'Compare $x = n^{\\log_{10}(m)}$ and $y = m^{\\log_{10}(n)}$ by taking $\\log_{10}$ of both sides to reveal they are identically equal.',
    requirements: [
      {
        id: 'm16-c1-q4-req-1',
        label: '1. Apply $\\log_{10}$ and the Logarithm Power Rule $\\log(a^b) = b\\log(a)$',
        whatYouNeed:
          'Since $\\log_{10}$ is strictly increasing (one-to-one) on $(0, \\infty)$, comparing $x$ and $y$ is identical to comparing $\\log_{10}(x) = \\log_{10}(m)\\log_{10}(n)$ and $\\log_{10}(y) = \\log_{10}(n)\\log_{10}(m)$ — which are equal by commutativity!',
        formulaLatex: '\\log_{10}(x) = \\log_{10}(m)\\log_{10}(n) = \\log_{10}(y) \\implies x = y',
        tinyExample:
          'Test $m = 100 > n = 10$: $x = 10^{\\log_{10}(100)} = 10^2 = 100$, and $y = 100^{\\log_{10}(10)} = 100^1 = 100 \\implies x = y$!',
        prereqNodeIds: ['mg-ga-exp-log', 'mg-ga-monotonicity'],
      },
      {
        id: 'm16-c1-q4-req-2',
        label: '2. Ignore the $m > n$ Inequality Decoy & Sanity-Check Distractors',
        whatYouNeed:
          'The condition $m > n$ does NOT make the larger base win — equality $x = y$ holds for ALL $m, n > 0$. Plugging $m = 100, n = 10$ ($x = y = 100$) also kills $x + y = 1$ in 2 seconds.',
        formulaLatex: '\\forall\\, m, n > 0:\\; n^{\\log_b m} = m^{\\log_b n}',
        tinyExample:
          'Whenever an identity holds for all $m > n > 0$, testing friendly powers of $10$ ($100, 10$) immediately verifies the answer.',
        prereqNodeIds: ['mg-ga-exp-log'],
      },
    ],
    takeaways: [
      'Remember the universal base-swap identity: **$n^{\\log_b m} = m^{\\log_b n}$** for all $m, n > 0$ (regardless of whether $m > n$!).',
      'Whenever variables appear in both the base AND the exponent, take $\\log$ of both sides to flatten nested powers into multiplication.',
      'Plug in clean powers of the log base (like $m = 100, n = 10$) to cross-check your answer in 5 seconds.',
    ],
  },

  // 27. GATE DA 2025 · Q.9 (2M) (m16-c1-q5)
  'm16-c1-q5': {
    questionId: 'm16-c1-q5',
    questionBreakdown: [
      {
        piece: '$3^{x^2} = 27 \\times 9^x$',
        meaning:
          'Every base on both sides is a power of the prime $3$ ($27 = 3^3$, $9 = 3^2$) — rewrite the right-hand side as $3^{2x+3}$ so you can equate exponents directly.',
        unpackNodeIds: ['mg-ga-exp-log', 'mg-ga-monotonicity'],
      },
      {
        piece: 'numerator $2^{x^2}$ vs. denominator $(2^x)^2$',
        meaning:
          'Watch exponent precedence carefully: $2^{x^2}$ means $2^{(x^2)}$, whereas $(2^x)^2 = 2^{2x}$ (multiply exponents, NEVER square the exponent!).',
        unpackNodeIds: ['mg-ga-exp-log'],
      },
      {
        piece: 'what is the value of $\\frac{2^{x^2}}{(2^x)^2}$?',
        meaning:
          'Combine both powers of base $2$ via the quotient rule into $2^{x^2 - 2x}$ — notice the composite block $x^2 - 2x$ drops straight out without solving for $x$!',
        unpackNodeIds: ['mg-ga-exp-log'],
      },
    ],
    whatWeAreSolvingFor:
      'Convert $3^{x^2} = 27 \\times 9^x$ into a common base $3$ to extract $x^2 - 2x = 3$, then plug that block directly into $\\frac{2^{x^2}}{(2^x)^2} = 2^{x^2 - 2x}$.',
    requirements: [
      {
        id: 'm16-c1-q5-req-1',
        label: '1. Common Prime Base $3$ Gives $x^2 - 2x = 3$',
        whatYouNeed:
          'Write $27 \\times 9^x = 3^3 \\cdot (3^2)^x = 3^{2x + 3}$. Since $3^t$ is strictly increasing (one-to-one), equate exponents: $x^2 = 2x + 3 \\implies x^2 - 2x = 3$.',
        formulaLatex: '3^{x^2} = 3^3 \\cdot 3^{2x} = 3^{2x+3} \\implies x^2 - 2x = 3',
        tinyExample:
          'You don’t even need to solve for $x$ — the entire target depends only on the block $x^2 - 2x$!',
        prereqNodeIds: ['mg-ga-exp-log', 'mg-ga-monotonicity'],
      },
      {
        id: 'm16-c1-q5-req-2',
        label: '2. Simplify Target $\\frac{2^{x^2}}{(2^x)^2} = 2^{x^2 - 2x}$ Without Precedence Slips',
        whatYouNeed:
          'Apply $(a^m)^n = a^{mn}$ to get $(2^x)^2 = 2^{2x}$ (NOT $2^{x^2}$!), then subtract exponents: $\\frac{2^{x^2}}{2^{2x}} = 2^{x^2 - 2x} = 2^3 = 8$.',
        formulaLatex: '\\frac{2^{x^2}}{(2^x)^2} = \\frac{2^{x^2}}{2^{2x}} = 2^{x^2 - 2x} = 2^3 = 8',
        tinyExample:
          'Root sanity check: $x^2 - 2x - 3 = 0 \\implies x \\in \\{3, -1\\}$; both $2^9/(2^3)^2 = 512/64 = 8$ and $2^1/(2^{-1})^2 = 2/(1/4) = 8$ ✓!',
        prereqNodeIds: ['mg-ga-exp-log'],
      },
    ],
    takeaways: [
      'Convert numbers like $9, 27, 81$ into one common prime base ($3^2, 3^3, 3^4$) immediately.',
      'Always simplify the **target expression** before solving for $x$ — GATE loves composite blocks like $x^2 - 2x = 3$ that skip quadratic factoring.',
      'Never confuse $(2^x)^2 = 2^{2x}$ with $2^{x^2} = 2^{(x^2)}$!',
    ],
  },

  // 28. GATE DA 2025 · Q.7 (2M) (m16-c2-q2)
  'm16-c2-q2': {
    questionId: 'm16-c2-q2',
    questionBreakdown: [
      {
        piece: 'weight $W(a)$ strictly increases with age $a$ up to age $50$ and strictly decreases after age $50$',
        meaning:
          'A **unimodal** mountain-shaped function peaking at $a = 50$: strictly rising on $[0, 50]$ (one-to-one) and strictly falling on $[50, \\infty)$ (one-to-one), with NO symmetry assumed between left and right slopes!',
        unpackNodeIds: ['mg-ga-monotonicity'],
      },
      {
        piece: 'Two brothers of different ages $a_1 < a_2$ have the exact same weight ($W(a_1) = W(a_2)$)',
        meaning:
          'A horizontal line at height $W_0$ intersects the mountain curve at two distinct horizontal positions $a_1$ and $a_2$.',
        unpackNodeIds: ['mg-ga-monotonicity'],
      },
      {
        piece: 'Which inequality MUST hold?',
        meaning:
          'Find the relation that holds for **EVERY** such strictly unimodal curve peaking at $50$ (rejecting anything that requires extra unstated symmetry!).',
        unpackNodeIds: ['mg-ga-monotonicity'],
      },
    ],
    whatWeAreSolvingFor:
      'Use strict monotonicity on $[0, 50]$ and $[50, \\infty)$ to prove that two distinct ages with equal weight must straddle the peak ($a_1 < 50 < a_2$), without assuming symmetry.',
    requirements: [
      {
        id: 'm16-c2-q2-req-1',
        label: '1. Strictly Monotonic Intervals Forbid Equal Outputs (Unimodal Straddle Rule)',
        whatYouNeed:
          'If both ages were $\\le 50$, strict increase would force $W(a_1) < W(a_2)$ (killing A); if both were $\\ge 50$, strict decrease would force $W(a_1) > W(a_2)$ (killing C). Hence one MUST lie strictly left of $50$ and one strictly right: $a_1 < 50 < a_2$ (**Option B**).',
        formulaLatex: 'a_1 < a_2 \\le 50 \\implies W(a_1) < W(a_2) \\qquad | \\qquad 50 \\le a_1 < a_2 \\implies W(a_1) > W(a_2) \\implies a_1 < 50 < a_2',
        tinyExample:
          'Draw a horizontal line through any single-peaked hill: its two crossings always sit on opposite sides of the summit $50$.',
        prereqNodeIds: ['mg-ga-monotonicity'],
      },
      {
        id: 'm16-c2-q2-req-2',
        label: '2. Kill the Symmetry Trap ($a_1 + a_2 = 100$) with an Asymmetric Counterexample',
        whatYouNeed:
          'Nothing says the rising and falling slopes are equal! A hill rising at slope $+1$ up to $50$ and dropping at slope $-2$ after $50$ hits height $40$ at $a_1 = 40$ and $a_2 = 55$, where $a_1 + a_2 = 95 \\neq 100$ (killing Option D).',
        formulaLatex: 'W(40) = 40 = W(55) \\implies 40 < 50 < 55, \\quad \\text{but } 40 + 55 = 95 \\neq 100',
        tinyExample:
          'In "MUST hold" questions, one simple counterexample instantly eliminates an overly strong equality option.',
        prereqNodeIds: ['mg-ga-monotonicity'],
      },
    ],
    takeaways: [
      'A strictly monotonic interval is **one-to-one**: it can never hit the same value twice, so equal outputs on a unimodal curve MUST straddle the peak ($a_1 < 50 < a_2$).',
      'Never assume unstated **symmetry** ($a_1 + a_2 = 100$) — test an asymmetric lopsided curve to eliminate symmetry decoys.',
      'Sketching a 3-second graph with a horizontal cut solves monotonicity word problems visually with zero guesswork.',
    ],
  },

  // 29. GATE DA 2026 · Q.9 (2M) (m16-c2-q3)
  'm16-c2-q3': {
    questionId: 'm16-c2-q3',
    questionBreakdown: [
      {
        piece: '$PQ$ and $RS$ be two consecutive two-digit integers ($RS = PQ + 1$)',
        meaning:
          'Two adjacent 2-digit numbers $n = 10P + Q$ and $n + 1 = 10R + S$ with $10 \\le n \\le 98$.',
        unpackNodeIds: ['mg-ga-di-linear'],
      },
      {
        piece: '$(PQ)^2 + (RS)^2 = XYP$',
        meaning:
          'The sum of their squares is a **3-digit number** ($\\le 999$) whose **units digit** matches the tens digit $P$ of the first number!',
        unpackNodeIds: ['mg-ga-di-linear', 'mg-ga-mod-count'],
      },
      {
        piece: '$P, Q, R, S, X, Y$ are all distinct decimal digits',
        meaning:
          'All $6$ letters represent pairwise different digits from $\\{0, 1, \\dots, 9\\}$ — in particular **$R \\neq P$** (the tens digit MUST change when adding $1$!).',
        unpackNodeIds: ['mg-ga-di-linear'],
      },
    ],
    whatWeAreSolvingFor:
      'Stack 3-digit size bounds, odd-sum parity, and the $R \\neq P$ carry constraint to uniquely pinpoint $PQ = 19, RS = 20$ and read off the tens digit $Y$ of $19^2 + 20^2$.',
    requirements: [
      {
        id: 'm16-c2-q3-req-1',
        label: '1. Sieve 1 (3-Digit Bound) + Sieve 2 (Odd Parity) Lock $P = 1$',
        whatYouNeed:
          'Since $22^2 + 23^2 = 1013 > 999$ while $21^2 + 22^2 = 925 \\le 999$, we have $10 \\le PQ \\le 21$, forcing $P \\in \\{1, 2\\}$. Next, $n^2 + (n+1)^2 = \\text{even} + \\text{odd}$ is ALWAYS **odd**, so units digit $P$ must be odd $\\implies P = 1$ uniquely!',
        formulaLatex: 'n^2 + (n+1)^2 \\le 999 \\implies P \\in \\{1, 2\\}, \\qquad n^2 + (n+1)^2 \\text{ is odd} \\implies P = 1',
        tinyExample:
          'Notice how two 5-second checks wipe out 80+ candidates and lock $P = 1$ with zero trial-and-error!',
        prereqNodeIds: ['mg-ga-di-linear', 'mg-ga-mod-count'],
      },
      {
        id: 'm16-c2-q3-req-2',
        label: '2. Sieve 3 (Distinct $R \\neq P$) Forces Carry $19 \\to 20$',
        whatYouNeed:
          'With $P = 1$, any $PQ \\in \\{10, \\dots, 18\\}$ gives $RS = PQ + 1 \\le 19$ with the same tens digit $R = 1 = P$ (illegal!). Only $PQ = 19, RS = 20$ changes the tens digit ($R = 2 \\neq 1$). Compute $19^2 + 20^2 = 361 + 400 = 761 = XYP$, giving distinct digits $(1,9,2,0,7,6)$ and $Y = 6$.',
        formulaLatex: 'R \\neq P = 1 \\implies PQ = 19,\\; RS = 20 \\implies 19^2 + 20^2 = 361 + 400 = 761 \\implies Y = 6',
        tinyExample:
          'Verify all 6 digits $\\{1, 9, 2, 0, 7, 6\\}$ are distinct and the units digit equals $P = 1$ ✓!',
        prereqNodeIds: ['mg-ga-di-linear'],
      },
    ],
    takeaways: [
      'Solve cryptarithmetic by stacking 3 structural sieves — **digit-length bound $\\to$ parity $\\to$ distinct-digit carry** — instead of brute-forcing.',
      'Whenever consecutive numbers $PQ$ and $RS = PQ + 1$ require $R \\neq P$, $Q$ is immediately forced to be $9$ (and $S = 0$)!',
      'Always verify every single constraint on your final number (distinctness + repeated letter match $P = 1$).',
    ],
  },

  // 30. GATE DA 2024 · Q.8 Pattern (2M) (m16-c2-q4)
  'm16-c2-q4': {
    questionId: 'm16-c2-q4',
    questionBreakdown: [
      {
        piece: 'Investor X: Rs. $15{,}000$ (A), Rs. $25{,}000$ (B), Rs. $10{,}000$ (C)',
        meaning:
          'Investor X’s annual return is the linear sum $R_X = 15{,}000 r_A + 25{,}000 r_B + 10{,}000 r_C$.',
        unpackNodeIds: ['mg-ga-di-linear'],
      },
      {
        piece: 'Investor Y: Rs. $25{,}000$ (A), Rs. $25{,}000$ (B), Rs. $10{,}000$ (C)',
        meaning:
          'Investor Y holds the **exact same amounts** in Funds B and C, and holds Rs. $10{,}000$ more in Fund A.',
        unpackNodeIds: ['mg-ga-di-linear'],
      },
      {
        piece: 'Investor Y earns Rs. $500$ more than Investor X ... annual return rate of Mutual Fund A',
        meaning:
          'The entire Rs. $500$ difference in return comes purely from the extra Rs. $10{,}000$ invested in Fund A!',
        unpackNodeIds: ['mg-ga-di-linear'],
      },
    ],
    whatWeAreSolvingFor:
      'Subtract Investor X’s linear return equation from Investor Y’s so identical Funds B and C cancel out, isolating Fund A’s annual return rate $r_A$.',
    requirements: [
      {
        id: 'm16-c2-q4-req-1',
        label: '1. Subtract Aligned Portfolio Rows to Cancel Unknowns $r_B, r_C$',
        whatYouNeed:
          'Subtracting $R_X$ from $R_Y$ eliminates $25{,}000 r_B$ and $10{,}000 r_C$ identically, leaving $(25{,}000 - 15{,}000)r_A = 500 \\implies 10{,}000\\,r_A = 500$.',
        formulaLatex: 'R_Y - R_X = (25{,}000 - 15{,}000)r_A = 10{,}000\\,r_A = 500',
        tinyExample:
          'Don’t panic at "3 unknowns ($r_A, r_B, r_C$) and 1 difference" — identical columns cancel automatically!',
        prereqNodeIds: ['mg-ga-di-linear'],
      },
      {
        id: 'm16-c2-q4-req-2',
        label: '2. Convert Decimal Return to Percentage Carefully',
        whatYouNeed:
          'Divide $r_A = \\frac{500}{10{,}000} = 0.05$, then multiply by $100\\%$ to get **$5\\%$** (Option B).',
        formulaLatex: 'r_A = \\frac{500}{10{,}000} = 0.05 = 5\\%',
        tinyExample:
          'Check back: $5\\%$ of an extra Rs. $10{,}000$ is Rs. $500$ ✓.',
        prereqNodeIds: ['mg-ga-di-linear'],
      },
    ],
    takeaways: [
      'Align multi-item DI comparisons as rows of a table: any column with identical entries cancels out when you subtract rows.',
      'Never assume a problem is "underdetermined" just because $r_B, r_C$ are unknown — check whether they drop out of $R_Y - R_X$!',
      'Watch zeroes when converting decimals to percentages: $500 / 10{,}000 = 0.05 = 5\\%$ (not $0.5\\%$ or $10\\%$).',
    ],
  },

  // 31. GATE DA 2025 · Q.10 Pattern (2M) (m16-c2-q5)
  'm16-c2-q5': {
    questionId: 'm16-c2-q5',
    questionBreakdown: [
      {
        piece: 'Over $100$ clinic shifts, sees $4, 5, 6, 7, 8$ patients in $10, 15, 30, 25, 20$ shifts',
        meaning:
          'A discrete frequency distribution with values $x_i \\in \\{4, 5, 6, 7, 8\\}$ and counts $f_i \\in \\{10, 15, 30, 25, 20\\}$ summing cleanly to $N = 100$ shifts.',
        unpackNodeIds: ['mg-exp-var'],
      },
      {
        piece: 'pay per shift with $X$ patients is Rs. $1000(X - 0.2)$',
        meaning:
          'Pay is an **affine linear** function of $X$ ($1000X - 200$) — so by linearity of expectation, average pay equals $1000(\\bar{X} - 0.2)$!',
        unpackNodeIds: ['mg-exp-var'],
      },
      {
        piece: 'Compute her average earning per shift (in Rs.)',
        meaning:
          'Find the mean patient count $\\bar{X}$ first, then plug $\\bar{X}$ once into $1000(\\bar{X} - 0.2)$ instead of computing $5$ separate Rupee figures.',
        unpackNodeIds: ['mg-exp-var'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the weighted mean patient count $\\bar{X}$ across the 100 shifts and apply linearity of expectation to evaluate average earning $1000(\\bar{X} - 0.2)$.',
    requirements: [
      {
        id: 'm16-c2-q5-req-1',
        label: '1. Weighted Mean $\\bar{X} = 6.3$ (Direct or Working-Origin Shortcut)',
        whatYouNeed:
          'Compute $\\sum f_i x_i = 10(4) + 15(5) + 30(6) + 25(7) + 20(8) = 40 + 75 + 180 + 175 + 160 = 630$, so $\\bar{X} = 630/100 = 6.3$. (Faster: deviations around $6$ give $(-20 - 15 + 0 + 25 + 40)/100 = +0.3 \\implies \\bar{X} = 6.3$.)',
        formulaLatex: '\\bar{X} = 6 + \\frac{10(-2) + 15(-1) + 30(0) + 25(+1) + 20(+2)}{100} = 6 + \\frac{30}{100} = 6.3',
        tinyExample:
          'Working-origin deviations keep every product tiny ($-20, -15, +25, +40$) so you can cross-check in your head.',
        prereqNodeIds: ['mg-exp-var'],
      },
      {
        id: 'm16-c2-q5-req-2',
        label: '2. Linearity of Expectation: $\\mathbb{E}[1000(X - 0.2)] = 1000(\\bar{X} - 0.2)$',
        whatYouNeed:
          'Because $1000(X - 0.2)$ is linear in $X$, plug $\\bar{X} = 6.3$ directly: $1000(6.3 - 0.2) = 1000 \\times 6.1 = 6100$.',
        formulaLatex: '\\overline{\\text{Pay}} = 1000(\\bar{X} - 0.2) = 1000(6.3 - 0.2) = 6100',
        tinyExample:
          'Bounds check: since $X \\in [4, 8]$, average pay must sit between $3800$ and $7800$ — $6100$ sits right above the midpoint ✓.',
        prereqNodeIds: ['mg-exp-var'],
      },
    ],
    takeaways: [
      'For any linear pay/cost function $aX + b$, ALWAYS compute $\\bar{X}$ first and apply **$\\mathbb{E}[aX + b] = a\\bar{X} + b$** once at the end.',
      'Centering a histogram around its middle value ($x_0 = 6$) turns big multiplications into instant mental math and serves as a built-in double-check.',
      'Verify total frequency $N = \\sum f_i = 100$ before dividing.',
    ],
  },

  // 32. GATE DA 2025 · Q.8 (2M) (m16-c3-q2)
  'm16-c3-q2': {
    questionId: 'm16-c3-q2',
    questionBreakdown: [
      {
        piece: 'regular dodecagon ($12$-sided polygon) inscribed in a circle of radius $r$',
        meaning:
          'A symmetric $12$-sided polygon whose vertices all touch a circle of radius $r$ — so its total area MUST be strictly smaller than the enclosing circle’s area $\\pi r^2 \\approx 3.14\\,r^2$!',
        unpackNodeIds: ['mg-ga-spatial'],
      },
      {
        piece: 'dividing it into $12$ congruent central triangles each of area $r^2/4$',
        meaning:
          'Each central slice has sides $r, r$ and central angle $360^\\circ / 12 = 30^\\circ$, giving exact area $\\frac{1}{2}r^2\\sin(30^\\circ) = r^2/4$ (already verified for you in the stem!).',
        unpackNodeIds: ['mg-ga-spatial'],
      },
      {
        piece: 'How many squares of side $r$ can be formed with total area equal to that of the dodecagon?',
        meaning:
          'Divide the dodecagon’s total area by the area of one square of side $r$ ($A_{\\text{sq}} = r^2$).',
        unpackNodeIds: ['mg-ga-spatial'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the total area of the 12 central triangles ($12 \\times r^2/4 = 3r^2$) and divide by one square’s area $r^2$ to get the exact number of squares.',
    requirements: [
      {
        id: 'm16-c3-q2-req-1',
        label: '1. Total Dodecagon Area & Division by Square Area $r^2$',
        whatYouNeed:
          'Sum all $12$ congruent triangles: $A_{\\text{dodecagon}} = 12 \\times \\frac{r^2}{4} = 3r^2$. Since one square of side $r$ has area $r^2$, the count is $\\frac{3r^2}{r^2} = 3$.',
        formulaLatex: 'A_{\\text{12-gon}} = 12 \\cdot \\left(\\frac{1}{2} r^2 \\sin 30^\\circ\\right) = 12 \\cdot \\frac{r^2}{4} = 3r^2 \\implies N = \\frac{3r^2}{r^2} = 3',
        tinyExample:
          'Every $4$ triangles of area $r^2/4$ make $1$ square of area $r^2$, so $12$ triangles make $12 / 4 = 3$ squares.',
        prereqNodeIds: ['mg-ga-spatial'],
      },
      {
        id: 'm16-c3-q2-req-2',
        label: '2. Instant Enclosing-Circle Sanity Bound ($< \\pi r^2 \\approx 3.14 r^2$)',
        whatYouNeed:
          'Because the dodecagon sits strictly inside a circle of area $\\pi r^2 \\approx 3.14\\,r^2$, it can NEVER equal $4$, $6$, or $12$ squares of area $r^2$ — instantly locking **Option A ($3$)**!',
        formulaLatex: 'A_{\\text{12-gon}} < A_{\\text{circle}} = \\pi r^2 \\approx 3.14\\,r^2 \\implies N < 3.14',
        tinyExample:
          'Geometric upper bounds kill impossible options ($4, 6, 12$) in 2 seconds!',
        prereqNodeIds: ['mg-ga-spatial'],
      },
    ],
    takeaways: [
      'Inscribed regular $n$-gon area $= \\frac{n}{2}r^2\\sin(360^\\circ/n)$ — for $n = 12$, $\\sin 30^\\circ = 1/2$ yields exact area **$3r^2$**.',
      'Always use the **enclosing circle bound** ($< \\pi r^2 \\approx 3.14 r^2$) as a zero-effort sanity check on inscribed polygon areas.',
      'When taking area ratios, notice $r^2$ cancels completely — never substitute messy numeric values for $r$.',
    ],
  },

  // 33. GATE DA 2024 · Q.10 (2M) (m16-c3-q3)
  'm16-c3-q3': {
    questionId: 'm16-c3-q3',
    questionBreakdown: [
      {
        piece: 'Two identical right circular cones (slant height $s$, base radius $r$, height $h \\neq r$) joined base-to-base',
        meaning:
          'Picture a spinning top / double-cone symmetric across its shared circular equator of radius $r$, with top apex at $(0, 0, +h)$ and bottom apex at $(0, 0, -h)$. Notice the deliberate constraint **$h \\neq r$**!',
        unpackNodeIds: ['mg-ga-spatial'],
      },
      {
        piece: 'A plane slices the combined solid passing through both vertices',
        meaning:
          'The cutting plane contains the vertical axis joining both apexes and slices the circular base cleanly along a straight diameter of length $2r$.',
        unpackNodeIds: ['mg-ga-spatial'],
      },
      {
        piece: 'shape of the outer boundary of the resulting cross-section',
        meaning:
          'Classify the resulting 2D quadrilateral by checking: (1) all $4$ outer edge lengths, and (2) whether its two perpendicular diagonals ($2r$ and $2h$) are equal.',
        unpackNodeIds: ['mg-ga-spatial'],
      },
    ],
    whatWeAreSolvingFor:
      'Determine the 2D cross-section cut through both apexes of two base-joined identical cones ($h \\neq r$) by checking its 4 equal slant sides $s$ and unequal perpendicular diagonals $2r \\neq 2h$.',
    requirements: [
      {
        id: 'm16-c3-q3-req-1',
        label: '1. All 4 Boundary Edges Equal the Cone Slant Height $s = \\sqrt{r^2 + h^2}$',
        whatYouNeed:
          'Slicing one cone through its apex produces an isosceles triangle with two straight slant edges of length $s = \\sqrt{r^2 + h^2}$ and base $2r$. Mirroring it across the shared base forms a diamond with all $4$ outer edges equal to $s$ (ruling out Ellipse and non-square Rectangle).',
        formulaLatex: '|V_1 A| = |V_1 B| = |V_2 A| = |V_2 B| = \\sqrt{r^2 + h^2} = s',
        tinyExample:
          'Any straight line along a right cone’s surface from apex to base rim has exact length $s$ — zero curves!',
        prereqNodeIds: ['mg-ga-spatial', 'l2-norm'],
      },
      {
        id: 'm16-c3-q3-req-2',
        label: '2. Unequal Perpendicular Diagonals ($2h \\neq 2r$) Separate Rhombus from Square',
        whatYouNeed:
          'The two diagonals are the base diameter $2r$ and apex-to-apex height $2h$, meeting at $90^\\circ$. Because the stem explicitly states $h \\neq r$, we have $2h \\neq 2r$ — making the shape a **Rhombus** (NOT a Square!).',
        formulaLatex: '\\text{4 equal sides } (s,s,s,s) \\;\\&\\; \\text{perpendicular diagonals } 2h \\neq 2r \\implies \\textbf{Rhombus}',
        tinyExample:
          'If $h = r$, the diagonals would tie ($2h = 2r$) and the rhombus would become a square — that’s the exact reason the stem wrote $h \\neq r$!',
        prereqNodeIds: ['mg-ga-spatial'],
      },
    ],
    takeaways: [
      'A vertical plane through a right circular cone’s apex ALWAYS cuts an **isosceles triangle** with slant sides $s$; gluing two identical cones mirrors it into a **rhombus**.',
      'Pay close attention to inequality clauses like **$h \\neq r$** — exam writers add them specifically to distinguish **Rhombus** from **Square**!',
      'Classify 2D cross-section quadrilaterals rigorously via two checks: `(1) side lengths` and `(2) diagonal lengths & angle`.',
    ],
  },

  // 34. GATE DA 2026 · Q.1 (1M) (m16-c3-q4)
  'm16-c3-q4': {
    questionId: 'm16-c3-q4',
    questionBreakdown: [
      {
        piece: '**Verbosity : Brevity**',
        meaning:
          '*Verbosity* (using too many words) and *Brevity* (concise use of few words) are **direct antonyms**, and BOTH are **abstract nouns**.',
        unpackNodeIds: ['mg-ga-verbal'],
      },
      {
        piece: '**:: Insolence**',
        meaning:
          '*Insolence* is an **abstract noun** meaning rude, arrogant, disrespectful behavior.',
        unpackNodeIds: ['mg-ga-verbal'],
      },
      {
        piece: '**: ___** (best completes the analogy)',
        meaning:
          'Pick the choice matching **both** filters simultaneously: **direct antonym** of insolence AND **abstract noun** (rejecting synonyms like *Arrogance* and adjectives like *Rude*).',
        unpackNodeIds: ['mg-ga-verbal'],
      },
    ],
    whatWeAreSolvingFor:
      'Match both the antonym relationship and the abstract-noun part of speech of Verbosity : Brevity to find the exact counterpart of Insolence.',
    requirements: [
      {
        id: 'm16-c3-q4-req-1',
        label: '1. Lock Both Analogy Filters: Polarity (Antonym) + Part of Speech (Noun)',
        whatYouNeed:
          'Bridge sentence: *"Verbosity is the exact opposite quality (antonym noun) of Brevity."* Apply to *Insolence* (rude disrespect): we need an **abstract noun** meaning courteous regard $\\implies$ **Respect** (Option B).',
        formulaLatex: '\\text{Verbosity (noun)} \\xleftrightarrow{\\text{antonym}} \\text{Brevity (noun)} \\quad :: \\quad \\text{Insolence (noun)} \\xleftrightarrow{\\text{antonym}} \\textbf{Respect (noun)}',
        tinyExample:
          'Always state the target bridge BEFORE reading the four options so synonym decoys can’t hijack your eye.',
        prereqNodeIds: ['mg-ga-verbal'],
      },
      {
        id: 'm16-c3-q4-req-2',
        label: '2. Eliminate Synonym & Wrong-Part-of-Speech Traps',
        whatYouNeed:
          '*Arrogance* is a **synonym** of insolence (wrong polarity!); *Rude* is an **adjective** AND a synonym (fails both filters!); *Brevity* is unrelated.',
        tinyExample:
          'Checking Part of Speech alone (`noun : noun :: noun : noun`) instantly eliminates adjectives like *Rude*.',
        prereqNodeIds: ['mg-ga-verbal'],
      },
    ],
    takeaways: [
      'Solve every verbal analogy with a 2-step filter: **(1) Semantic relation** (antonym/synonym/cause-effect) AND **(2) Part of speech** (noun/verb/adjective).',
      'Watch out for the classic **synonym decoy** (*Arrogance*) planted inside an antonym analogy.',
      'Build a crisp one-line bridge sentence for `A : B` before peeking at options A–D.',
    ],
  },

  // 35. GATE DA 2025 · Q.2 & 2026 · Q.5 Synthesis (1M) (m16-c3-q5)
  'm16-c3-q5': {
    questionId: 'm16-c3-q5',
    questionBreakdown: [
      {
        piece: '"By the time the coach **arrived** at the ground"',
        meaning:
          'Sets a **Simple Past** reference anchor on the timeline — immediately locking the entire sentence into past-tense harmony (eliminating present-anchored `has been` and `will`).',
        unpackNodeIds: ['mg-ga-verbal'],
      },
      {
        piece: '"the team ___ in the rain **for forty minutes**"',
        meaning:
          'An ongoing action lasting for an explicit duration (*for forty minutes*) up to a past anchor strictly triggers **Past Perfect Continuous** (`had been + V-ing`).',
        unpackNodeIds: ['mg-ga-verbal'],
      },
      {
        piece: '"**had the captain checked** the forecast, they ___ outdoors."',
        meaning:
          'Inverted **Type-3 Counterfactual** (`Had S + V3` $\\equiv$ `If S had + V3`), describing an unreal past condition — which strictly pairs with `would (not) have + V3` in the result clause.',
        unpackNodeIds: ['mg-ga-verbal'],
      },
    ],
    whatWeAreSolvingFor:
      'Match the past-duration timeline marker to Past Perfect Continuous (`had been practicing`) and the inverted Type-3 counterfactual to `would not have practiced`.',
    requirements: [
      {
        id: 'm16-c3-q5-req-1',
        label: '1. Clause 1: "By the time [Past] ... for [Duration]" $\\to$ Past Perfect Continuous',
        whatYouNeed:
          'An action starting earlier and continuing for a stated duration (*for forty minutes*) up to a past reference point (*arrived*) requires **`had been practicing`** — killing `was practicing` (A), `has been practicing` (C, wrong present tense), and `practiced` (D).',
        formulaLatex: '\\text{By the time [Simple Past]} + \\text{for [duration]} \\implies \\textbf{had been + V-ing}',
        tinyExample:
          'Compare: *"has been practicing"* anchors to NOW, whereas *"had been practicing"* anchors to a past event (*arrived*).',
        prereqNodeIds: ['mg-ga-verbal'],
      },
      {
        id: 'm16-c3-q5-req-2',
        label: '2. Clause 2: Inverted Type-3 Counterfactual `"Had S + V3"` $\\to$ `"would (not) have + V3"`',
        whatYouNeed:
          'Recognize `"had the captain checked"` $=$ `"if the captain had checked"`. Type-3 unreal past conditionals ALWAYS pair `had + V3` with **`would (not) have + V3`** (`would not have practiced`), confirming **Option B**.',
        formulaLatex: '\\text{Had + S + } V_3 \\;(\\equiv \\text{If S had } V_3) \\implies \\text{S + } \\textbf{would (not) have + } V_3',
        tinyExample:
          '*"Had she studied, she would have passed"* (past unreal) vs. *"If she studied, she would pass"* (present unreal).',
        prereqNodeIds: ['mg-ga-verbal'],
      },
    ],
    takeaways: [
      'Timeline rule: `"By the time [past verb] ... for [duration]"` ALWAYS takes **Past Perfect Continuous** (`had been + V-ing`).',
      'Spot formal inversion instantly: `"Had [Subject] + V3"` means `"If [Subject] had + V3"` and strictly requires **`would (not) have + V3`**.',
      'Maintain tense harmony across a past narrative — never mix present-anchored `has been` or `will` into a past sentence.',
    ],
  },

  // =========================================================================
  // MODULE 17 — CROSS-TOPIC SYNTHESIS RANK-DECIDERS (6 PYQs)
  // =========================================================================

  // 36. GATE DA 2026 · Q.45 (Prob/CLT + Calculus Limit) (m17-c1-q3)
  'm17-c1-q3': {
    questionId: 'm17-c1-q3',
    questionBreakdown: [
      {
        piece: '$\\frac{e^{-n} n^k}{k!}$',
        meaning:
          'Recognize this exact expression as the probability mass function $P(S_n = k)$ of a $\\text{Poisson}(n)$ random variable (rate $\\lambda = n$)!',
        unpackNodeIds: ['mg-poisson-clt', 'mg-prob-bayes'],
      },
      {
        piece: '$\\sum_{k=0}^n \\frac{e^{-n} n^k}{k!}$',
        meaning:
          'Summing the $\\text{Poisson}(n)$ PMF from $k = 0$ up to $k = n$ (its exact mean!) equals the cumulative probability $P(S_n \\le n)$ — NOT $1$ (which would sum all the way to $\\infty$!).',
        unpackNodeIds: ['mg-poisson-clt', 'mg-exp-var'],
      },
      {
        piece: '$L = \\lim_{n \\to \\infty} \\dots$',
        meaning:
          'Send $n \\to \\infty$ and invoke the **Central Limit Theorem (CLT)** on $S_n = \\sum_{i=1}^n X_i$ where $X_i \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$.',
        unpackNodeIds: ['mg-poisson-clt'],
      },
    ],
    whatWeAreSolvingFor:
      'Translate the finite sum $\\sum_{k=0}^n \\frac{e^{-n} n^k}{k!}$ into the CDF $P(\\text{Poisson}(n) \\le n)$ and apply the Central Limit Theorem to evaluate its limit as $n \\to \\infty$.',
    requirements: [
      {
        id: 'm17-c1-q3-req-1',
        label: '1. Rewrite the Sum as $P(S_n \\le n)$ for $S_n = \\sum_{i=1}^n X_i$ ($X_i \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$)',
        whatYouNeed:
          'A $\\text{Poisson}(n)$ variable equals the sum of $n$ independent $\\text{Poisson}(1)$ variables, each with mean $\\mu = 1$ and variance $\\sigma^2 = 1$, giving $\\mathbb{E}[S_n] = n$ and $\\text{SD}(S_n) = \\sqrt{n}$.',
        formulaLatex: '\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = P(S_n \\le n), \\qquad S_n = \\sum_{i=1}^n X_i \\sim \\text{Poisson}(n)',
        tinyExample:
          'Summing $k = 0 \\to \\infty$ equals $e^{-n} e^n = 1$; stopping right at the mean $k = n$ captures the lower half of the distribution!',
        prereqNodeIds: ['mg-poisson-clt', 'mg-exp-var'],
      },
      {
        id: 'm17-c1-q3-req-2',
        label: '2. Standardize and Apply the Central Limit Theorem to Get $\\Phi(0) = 0.5$',
        whatYouNeed:
          'Standardizing inside the probability gives $P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right)$. By CLT, $\\frac{S_n - n}{\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$, so the limit equals $\\Phi(0) = 0.5$ (**Option B**).',
        formulaLatex: 'L = \\lim_{n\\to\\infty} P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) = \\Phi(0) = 0.5',
        tinyExample:
          'Bonus pattern: stopping at $k = n + c\\sqrt{n}$ would yield $\\Phi(c)$ by the exact same CLT standardization!',
        prereqNodeIds: ['mg-poisson-clt'],
      },
    ],
    takeaways: [
      'Whenever an $n \\to \\infty$ Calculus limit contains $\\frac{e^{-n} n^k}{k!}$ or $\\binom{n}{k} p^k (1-p)^{n-k}$ summed up to its mean, stop doing pure Calculus and invoke the **CLT**!',
      'Poisson additivity turns $\\text{Poisson}(n)$ into an i.i.d. sum of $n$ $\\text{Poisson}(1)$ terms ($\\mu = 1, \\sigma^2 = 1$), unlocking $\\Phi(0) = 0.5$ in 5 seconds.',
      'Watch the upper summation limit: $k = 0 \\to \\infty$ gives $1$, whereas $k = 0 \\to n$ cuts the asymptotic bell curve right down the middle at $0.5$.',
    ],
  },

  // 37. GATE DA 2026 · Q.65 (Linear Algebra + Optimization) (m17-c1-q4)
  'm17-c1-q4': {
    questionId: 'm17-c1-q4',
    questionBreakdown: [
      {
        piece: '$n \\ge 2$ and $\\mathbf{1}$ is the all-ones column vector',
        meaning:
          'Requiring $n \\ge 2$ ensures there is at least one non-zero vector orthogonal to $\\mathbf{1}$ (so $A$ is NOT the $1 \\times 1$ zero matrix and has rank $n - 1 \\ge 1$).',
        unpackNodeIds: ['vec-rn', 'mg-centering-proj'],
      },
      {
        piece: '$A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T \\in \\mathbb{R}^{n \\times n}$',
        meaning:
          'The $n \\times n$ symmetric **centering projection matrix** ($A^T = A$ and $A^2 = A$), whose eigenvalues are strictly $1$ (multiplicity $n - 1$) and $0$ (multiplicity $1$).',
        unpackNodeIds: ['mg-centering-proj', 'mg-eigen-sym'],
      },
      {
        piece: 'maximum value of $x^T A x$ over all unit vectors $x \\in \\mathbb{R}^n$ satisfying $x^T x = 1$',
        meaning:
          'This is the exact **Rayleigh quotient** optimization problem over the unit sphere $\\|x\\|_2 = 1$, whose maximum equals the largest eigenvalue $\\lambda_{\\max}(A)$!',
        unpackNodeIds: ['mg-rayleigh', 'l2-norm', 'dot-product'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the exact maximum of the quadratic form $x^T A x$ on the unit sphere $x^T x = 1$ for the centering projection matrix $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$ ($n \\ge 2$).',
    requirements: [
      {
        id: 'm17-c1-q4-req-1',
        label: '1. Direct Algebraic Bound + Explicit Achievability for $n \\ge 2$',
        whatYouNeed:
          'Expand $x^T A x = x^T x - \\frac{1}{n}(x^T \\mathbf{1})^2 = 1 - \\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2 \\le 1$. Because $n \\ge 2$, the explicit unit vector $x^* = [\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0, \\dots, 0]^T$ has $\\sum x_i^* = 0$, attaining exact $1$!',
        formulaLatex: 'x^T A x = 1 - \\frac{1}{n}\\left(\\sum_{i=1}^n x_i\\right)^2 \\le 1, \\qquad \\text{attained at } x^* = \\left[\\tfrac{1}{\\sqrt{2}},\\; -\\tfrac{1}{\\sqrt{2}},\\; 0, \\dots, 0\\right]^T',
        tinyExample:
          'Why $n \\ge 2$ matters: at $n = 1$, $A = [1] - [1] = [0]$ so the maximum would drop to $0$ instead of $1$!',
        prereqNodeIds: ['mg-centering-proj', 'dot-product', 'l2-norm'],
      },
      {
        id: 'm17-c1-q4-req-2',
        label: '2. Rayleigh Quotient Cross-Check: $\\lambda_{\\max}(A) = 1$',
        whatYouNeed:
          'Since $A^T = A$ and $A^2 = A$ (idempotent orthogonal projection) with $\\text{tr}(A) = n - 1 \\ge 1$, its eigenvalues are $1$ (multiplicity $n - 1$) and $0$ (multiplicity $1$). By Rayleigh Quotient, $\\max_{x^T x=1} x^T A x = \\lambda_{\\max}(A) = 1$.',
        formulaLatex: 'A^T = A = A^2,\\; \\text{rank}(A) = n - 1 \\ge 1 \\implies \\max_{x^T x = 1} x^T A x = \\lambda_{\\max}(A) = 1',
        tinyExample:
          'Any nonzero orthogonal projection matrix ($A^T = A = A^2$) has eigenvalues strictly in $\\{0, 1\\}$ and Rayleigh maximum $1$.',
        prereqNodeIds: ['mg-rayleigh', 'mg-centering-proj', 'mg-eigen-sym'],
      },
    ],
    takeaways: [
      'Spot $\\max_{x^T x = 1} x^T A x$ for symmetric $A$ immediately: skip Lagrange multipliers and read off **$\\lambda_{\\max}(A)$**.',
      'For the centering matrix $A = I_n - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T$, expanding $1 - \\frac{1}{n}(\\sum x_i)^2$ gives both the upper bound ($\\le 1$) and a 5-second proof of achievability ($\\sum x_i = 0$).',
      'Always check the dimension condition ($n \\ge 2$ ensures $\\mathbf{1}^\\perp$ is non-empty so eigenvalue $1$ exists).',
    ],
  },

  // 38. GATE DA 2025 · Q.60 (ML PCA + LA Eigenvalues + Covariance) (m17-c1-q5)
  'm17-c1-q5': {
    questionId: 'm17-c1-q5',
    questionBreakdown: [
      {
        piece: 'centered data points $x^{(1)}, \\dots, x^{(n)} \\in \\mathbb{R}^{100}$',
        meaning:
          'Zero-mean $100$-dimensional vectors, so the empirical mean of any 1D projection $u^T x^{(j)}$ is $0$ and $\\frac{1}{n}\\sum (u^T x^{(j)})^2$ is the exact sample variance along $u$.',
        unpackNodeIds: ['vec-rn', 'mg-pca'],
      },
      {
        piece: 'sample covariance matrix $\\Sigma = \\frac{1}{n}\\sum_{j=1}^n x^{(j)}(x^{(j)})^T$ has eigenvalues $\\lambda_i = 100^{2-i}$',
        meaning:
          '$\\Sigma$ is real symmetric positive semi-definite with strictly decreasing eigenvalues $\\lambda_1 = 100^{1} = 100,\\; \\lambda_2 = 100^{0} = 1,\\; \\lambda_3 = 100^{-1} = 0.01, \\dots$.',
        unpackNodeIds: ['mg-eigen-sym', 'mg-pca'],
      },
      {
        piece: 'find $\\max_{\\|u\\|_2 = 1} \\frac{1}{n}\\sum_{j=1}^n (u^T x^{(j)})^2$',
        meaning:
          'Maximize the projected variance over all unit directions $u$ — identical to maximizing the Rayleigh quotient $u^T \\Sigma u$ (the $1^{\\text{st}}$ PCA principal component variance)!',
        unpackNodeIds: ['mg-pca', 'mg-rayleigh', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Convert the empirical projected variance sum into the quadratic form $u^T \\Sigma u$ and evaluate its Rayleigh-quotient maximum $\\lambda_{\\max}(\\Sigma) = \\lambda_1$.',
    requirements: [
      {
        id: 'm17-c1-q5-req-1',
        label: '1. Convert Sum of Squared Projections into $u^T \\Sigma u$',
        whatYouNeed:
          'Rewrite $(u^T x^{(j)})^2 = u^T x^{(j)} (x^{(j)})^T u$ and pull $u^T$ and $u$ outside the sum to obtain $\\frac{1}{n}\\sum_{j=1}^n (u^T x^{(j)})^2 = u^T \\Sigma u$.',
        formulaLatex: '\\frac{1}{n}\\sum_{j=1}^n (u^T x^{(j)})^2 = u^T \\left(\\frac{1}{n}\\sum_{j=1}^n x^{(j)}(x^{(j)})^T\\right) u = u^T \\Sigma u',
        tinyExample:
          'Because $u^T x$ is a scalar, $(u^T x)^2 = (u^T x)(x^T u) = u^T (x x^T) u$ always holds.',
        prereqNodeIds: ['mg-pca', 'dot-product'],
      },
      {
        id: 'm17-c1-q5-req-2',
        label: '2. Maximize via Rayleigh Quotient & Plug $i = 1$ into $\\lambda_i = 100^{2 - i}$',
        whatYouNeed:
          'Since $\\Sigma$ is symmetric, $\\max_{\\|u\\|_2 = 1} u^T \\Sigma u = \\lambda_{\\max}(\\Sigma)$ (achieved at the $1^{\\text{st}}$ principal component $q_1$). Since $100^{2 - i}$ decreases with $i$, $\\lambda_{\\max}(\\Sigma) = \\lambda_1 = 100^{2 - 1} = 100$.',
        formulaLatex: '\\max_{\\|u\\|_2 = 1} u^T \\Sigma u = \\lambda_1(\\Sigma) = 100^{2 - 1} = 100',
        tinyExample:
          'Check $i = 1 \\to 100$, $i = 2 \\to 1$, $i = 3 \\to 0.01$ — independent of sample count $n$ and dimension $100$!',
        prereqNodeIds: ['mg-rayleigh', 'mg-eigen-sym', 'mg-pca'],
      },
    ],
    takeaways: [
      'PCA’s maximum projected variance over unit vectors is ALWAYS **$\\lambda_1(\\Sigma)$** via the Rayleigh Quotient $\\max_{\\|u\\|_2=1} u^T \\Sigma u$.',
      'Spot the shared spine across 2025 Q.60 (PCA) and 2026 Q.65 (Centering Matrix): BOTH are literally $\\max_{\\|x\\|_2=1} x^T A x = \\lambda_{\\max}(A)$!',
      'Carefully check the formula exponent at $i = 1$: $100^{2 - 1} = 100$ (not $100^2$).',
    ],
  },

  // 39. GATE DA 2026 · Q.57 (Prob Bayes + ML Confusion Matrix / AI) (m17-c2-q3)
  'm17-c2-q3': {
    questionId: 'm17-c2-q3',
    questionBreakdown: [
      {
        piece: 'sensitivity (true positive rate) of $80\\%$',
        meaning:
          'Forward conditional probability $P(+ \\mid D) = 0.80$: among people who truly have Disease $D$, $80\\%$ test positive (ML Recall / TPR).',
        unpackNodeIds: ['mg-conf-matrix', 'mg-prob-bayes'],
      },
      {
        piece: 'false positive rate of $10\\%$',
        meaning:
          'False alarm rate $P(+ \\mid \\neg D) = 0.10$: among healthy people without Disease $D$, $10\\%$ wrongly test positive (ML FPR).',
        unpackNodeIds: ['mg-conf-matrix', 'mg-prob-bayes'],
      },
      {
        piece: 'prevalence of Disease $D$ in the population is $30\\%$',
        meaning:
          'Prior probability $P(D) = 0.30$, which automatically fixes the healthy prior $P(\\neg D) = 1 - 0.30 = 0.70$.',
        unpackNodeIds: ['mg-prob-bayes', 'mg-conf-matrix'],
      },
      {
        piece: 'probability that a randomly selected person who tests positive actually has Disease $D$',
        meaning:
          'Flip the conditioning via Bayes’ Theorem to compute $P(D \\mid +)$ — which is literally ML **Precision (Positive Predictive Value)** $\\frac{\\text{TP}}{\\text{TP} + \\text{FP}}$!',
        unpackNodeIds: ['mg-conf-matrix', 'mg-prob-bayes'],
      },
    ],
    whatWeAreSolvingFor:
      'Combine disease prevalence ($0.30$), sensitivity ($0.80$), and false positive rate ($0.10$) via Bayes’ Theorem to find the posterior precision $P(D \\mid +)$.',
    requirements: [
      {
        id: 'm17-c2-q3-req-1',
        label: '1. Compute Both Positive-Test Joint Masses & Total $P(+)$',
        whatYouNeed:
          'True Positive mass $= P(D)P(+ \\mid D) = 0.30 \\times 0.80 = 0.24$; False Positive mass $= P(\\neg D)P(+ \\mid \\neg D) = 0.70 \\times 0.10 = 0.07$; Total positive mass $P(+) = 0.24 + 0.07 = 0.31$.',
        formulaLatex: 'P(D \\cap +) = 0.30 \\times 0.80 = 0.24, \\qquad P(\\neg D \\cap +) = 0.70 \\times 0.10 = 0.07 \\implies P(+) = 0.31',
        tinyExample:
          'Out of $1{,}000$ people: $300$ diseased ($240$ TP, $60$ FN) and $700$ healthy ($70$ FP, $630$ TN) $\\implies 240 + 70 = 310$ total positive tests.',
        prereqNodeIds: ['mg-prob-bayes', 'mg-conf-matrix'],
      },
      {
        id: 'm17-c2-q3-req-2',
        label: '2. Divide TP Mass by Total Positive Mass ($\\text{Precision} = P(D \\mid +)$)',
        whatYouNeed:
          'Apply Bayes’ Rule: $P(D \\mid +) = \\frac{0.24}{0.31} = \\frac{24}{31} \\approx 0.77419$, which rounds to **$0.77$** (2 decimal places).',
        formulaLatex: 'P(D \\mid +) = \\frac{0.24}{0.24 + 0.07} = \\frac{24}{31} \\approx 0.77',
        tinyExample:
          'Never divide by $0.30$ or $0.80$ alone — the denominator of $P(D \\mid +)$ MUST sum ALL ways to test positive ($\\text{TP} + \\text{FP}$).',
        prereqNodeIds: ['mg-conf-matrix', 'mg-prob-bayes'],
      },
    ],
    takeaways: [
      'Translate medical/ML wording immediately: **Sensitivity = $P(+ \\mid D)$**, **FPR = $P(+ \\mid \\neg D)$**, **Prevalence = $P(D)$**, and **PPV / Precision = $P(D \\mid +)$**.',
      'Convert percentages into a concrete **$1{,}000$-person confusion matrix** ($\\text{TP}=240, \\text{FP}=70 \\implies 240/310$) to guarantee zero denominator errors.',
      'Round carefully only at the very last step ($24/31 = 0.77419\\dots \\to 0.77$).',
    ],
  },

  // 40. GATE DA 2026 · Q.55 (ML Regularized MAE + LA Dot Product/Norm) (m17-c2-q4)
  'm17-c2-q4': {
    questionId: 'm17-c2-q4',
    questionBreakdown: [
      {
        piece: 'predicts $\\hat{y} = w^T x$ with $w = [-3, 4]^T$ for input $x = [1, 2]^T$',
        meaning:
          'Linear dot-product prediction $\\hat{y} = (-3)(1) + (4)(2) = -3 + 8 = 5$.',
        unpackNodeIds: ['dot-product', 'vec-rn'],
      },
      {
        piece: 'true label is $y_{\\text{true}} = x_1 + x_2$',
        meaning:
          'Sum the input’s two entries to get the ground truth: $y_{\\text{true}} = 1 + 2 = 3$.',
        unpackNodeIds: ['mg-loss-grad'],
      },
      {
        piece: '$L = |y_{\\text{true}} - w^T x| + 0.20\\|w\\|_2^2$',
        meaning:
          'Add **absolute error (MAE)** $|y_{\\text{true}} - \\hat{y}|$ (unsquared!) and **$0.20$ times the squared $L_2$ norm** $\\|w\\|_2^2 = w_1^2 + w_2^2$ (squared!).',
        unpackNodeIds: ['mg-loss-grad', 'l2-norm'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute $\\hat{y} = w^T x$ and $y_{\\text{true}} = x_1 + x_2$, then sum the unsquared absolute residual $|y_{\\text{true}} - \\hat{y}|$ and the squared Ridge penalty $0.20\\|w\\|_2^2$.',
    requirements: [
      {
        id: 'm17-c2-q4-req-1',
        label: '1. Evaluate Data Error Literally as MAE $|y_{\\text{true}} - w^T x|$',
        whatYouNeed:
          'With $y_{\\text{true}} = 1 + 2 = 3$ and $w^T x = (-3)(1) + (4)(2) = 5$, the absolute residual is $|3 - 5| = 2$ (do NOT square it into $4$!).',
        formulaLatex: '|y_{\\text{true}} - w^T x| = |3 - 5| = |-2| = 2',
        tinyExample:
          'Literalism check: absolute-value bars $|\\cdot|$ mean MAE $= 2$, whereas $(3 - 5)^2 = 4$ would wrongly give $4 + 5 = 9$.',
        prereqNodeIds: ['mg-loss-grad', 'dot-product'],
      },
      {
        id: 'm17-c2-q4-req-2',
        label: '2. Evaluate Squared Norm Penalty $0.20\\|w\\|_2^2$ and Sum',
        whatYouNeed:
          'Spot the $3$-$4$-$5$ norm in $w = [-3, 4]^T$: $\\|w\\|_2^2 = (-3)^2 + 4^2 = 9 + 16 = 25$ (keep squared — do NOT take $\\sqrt{25} = 5$!). Multiply $0.20 \\times 25 = 5$, and add $2 + 5 = 7$.',
        formulaLatex: 'L = 2 + 0.20\\big((-3)^2 + 4^2\\big) = 2 + 0.20(25) = 2 + 5 = 7',
        tinyExample:
          'Avoiding the unsquared-norm trap: using $\\|w\\|_2 = 5$ would wrongly yield $2 + 0.20(5) = 3$.',
        prereqNodeIds: ['l2-norm', 'mg-loss-grad'],
      },
    ],
    takeaways: [
      'Always evaluate ML loss formulas **symbol-for-symbol** from the stem: here MAE ($|y - \\hat{y}|$) is intentionally paired with squared $L_2$ ($\\lambda\\|w\\|_2^2$).',
      'Spot Pythagorean vectors like $[-3, 4]^T$ immediately ($\\|w\\|_2 = 5,\\; \\|w\\|_2^2 = 25$) and check whether the exponent $2$ is present.',
      'Separate `Data Error` and `Regularizer` onto two distinct lines so no exponent or sign leaks across.',
    ],
  },

  // 41. GATE DA 2026 · Q.63 (Prob Conditional Dist + Calculus Symmetry) (m17-c2-q5)
  'm17-c2-q5': {
    questionId: 'm17-c2-q5',
    questionBreakdown: [
      {
        piece: '$X \\sim \\text{Uniform}(-1, 1)$',
        meaning:
          '$X$ is evenly distributed on the symmetric interval $[-1, 1]$ with PDF $f_X(x) = \\frac{1}{2}$ — so its mean is $\\mathbb{E}[X] = 0$ and EVERY odd moment $\\mathbb{E}[X^{2k+1}]$ vanishes!',
        unpackNodeIds: ['mg-exp-var', 'mg-tower-corr'],
      },
      {
        piece: '$Y \\mid (X = x) \\sim \\text{Uniform}(x^2 - 0.1,\\; x^2 + 0.1)$',
        meaning:
          'Once $X = x$ is fixed, $Y$ sits uniformly in a thin band of width $0.2$ centered right on the symmetric U-shaped parabola $x^2$, giving conditional mean $\\mathbb{E}[Y \\mid X = x] = x^2$.',
        unpackNodeIds: ['mg-exp-var', 'mg-tower-corr'],
      },
      {
        piece: 'Find the Pearson correlation coefficient $\\rho(X, Y)$',
        meaning:
          'Compute $\\rho(X, Y) = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}$, where $\\text{Cov}(X, Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y]$ measures ONLY *linear* trend (and equals $0$ whenever $\\text{Cov}(X, Y) = 0$!).',
        unpackNodeIds: ['mg-tower-corr'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the Law of Iterated Expectation (Tower Rule) and odd-function integration on $[-1, 1]$ to show $\\mathbb{E}[XY] = \\mathbb{E}[X^3] = 0$, giving Pearson correlation $\\rho(X, Y) = 0$.',
    requirements: [
      {
        id: 'm17-c2-q5-req-1',
        label: '1. Read Off $\\mathbb{E}[X] = 0$ and $\\mathbb{E}[Y \\mid X = x] = x^2$ from Uniform Midpoints',
        whatYouNeed:
          'The midpoint of $[-1, 1]$ gives $\\mathbb{E}[X] = 0$, and the midpoint of $[x^2 - 0.1,\\; x^2 + 0.1]$ gives $\\mathbb{E}[Y \\mid X = x] = x^2$ (no need to ever derive the messy marginal PDF $f_Y(y)$!).',
        formulaLatex: '\\mathbb{E}[X] = 0, \\qquad \\mathbb{E}[Y \\mid X = x] = \\frac{(x^2 - 0.1) + (x^2 + 0.1)}{2} = x^2',
        tinyExample:
          'For ANY $\\text{Uniform}(a, b)$, the mean is instantly $\\frac{a + b}{2}$ — here the $\\pm 0.1$ noise cancels cleanly!',
        prereqNodeIds: ['mg-exp-var', 'mg-tower-corr'],
      },
      {
        id: 'm17-c2-q5-req-2',
        label: '2. Apply Tower Rule + Odd-Symmetry Integral $\\int_{-1}^1 x^3\\,dx = 0$',
        whatYouNeed:
          'By Iterated Expectation, $\\mathbb{E}[XY] = \\mathbb{E}[X \\cdot \\mathbb{E}[Y \\mid X]] = \\mathbb{E}[X^3] = \\frac{1}{2}\\int_{-1}^1 x^3\\,dx = 0$. Since $\\mathbb{E}[X] = 0$, $\\text{Cov}(X, Y) = 0 - 0\\cdot\\mathbb{E}[Y] = 0$, so $\\rho(X, Y) = 0$ (both $\\sigma_X, \\sigma_Y > 0$).',
        formulaLatex: '\\mathbb{E}[XY] = \\mathbb{E}\\big[X\\,\\mathbb{E}[Y \\mid X]\\big] = \\mathbb{E}[X^3] = \\frac{1}{2}\\int_{-1}^{1} x^3\\,dx = 0 \\implies \\rho(X, Y) = 0',
        tinyExample:
          'Geometrically, $(X, Y)$ hugs the symmetric U-parabola $y = x^2$ on $[-1, 1]$ — any straight best-fit line across a symmetric U is dead flat (slope $0 \\implies \\rho = 0$)!',
        prereqNodeIds: ['mg-tower-corr', 'mg-exp-var'],
      },
    ],
    takeaways: [
      'Whenever $Y$ is defined via $Y \\mid X$, NEVER hunt for the marginal PDF $f_Y(y)$ — jump straight to the Tower Rule **$\\mathbb{E}[XY] = \\mathbb{E}[X\\,\\mathbb{E}[Y \\mid X]]$**.',
      'Symmetric zero-mean $X$ paired with an even conditional mean ($\\mathbb{E}[Y \\mid X] = X^2$) creates an odd integrand $X^3$, instantly killing covariance and Pearson correlation ($\\rho = 0$).',
      'Deep conceptual takeaway: **$\\rho(X, Y) = 0$ does NOT imply independence!** $Y$ tracks $X^2$ tightly, yet has zero *linear* correlation.',
    ],
  },
}
