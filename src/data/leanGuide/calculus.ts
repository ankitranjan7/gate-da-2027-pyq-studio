import type { LeanQuestionGuide } from './types'

/**
 * Calculus Lean Guides — covers all 20 GATE DA PYQs across chapters 1–6,
 * connected directly to real PYQs by exact PracticeQuestion.id.
 */
export const CALCULUS_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // CH 1 · Q1: GATE DA 2026 · Q.35 (q-1-3)
  // =========================================================================
  'q-1-3': {
    questionId: 'q-1-3',
    questionBreakdown: [
      {
        piece: '$\\sum_{i=0}^{\\infty}$',
        meaning:
          'Outer infinite sum: plug $i = 0, 1, 2, 3, \\dots$ forever and add every result. Notice $i$ starts at **$0$**!',
        unpackNodeIds: ['calc-sigma'],
      },
      {
        piece: '$\\sum_{j=1}^{\\infty}$',
        meaning:
          'Inner infinite sum: for each $i$, plug $j = 1, 2, 3, \\dots$ forever. Notice $j$ starts at **$1$** (NOT $0$!) and does NOT depend on $i$.',
        unpackNodeIds: ['calc-sigma', 'calc-double-sum'],
      },
      {
        piece: '$2^{-i} 3^{-j}$',
        meaning:
          'Shorthand for $\\left(\\frac{1}{2}\\right)^i \\cdot \\left(\\frac{1}{3}\\right)^j$ — a clean product of an $i$-only factor and a $j$-only factor.',
        unpackNodeIds: ['calc-geom-series', 'calc-double-sum'],
      },
    ],
    whatWeAreSolvingFor:
      'Split this separable 2D sum into the product of two 1D infinite geometric sums — carefully plugging $i = 0$ for the first and $j = 1$ for the second — and multiply their values.',
    requirements: [
      {
        id: 'q-1-3-req-1',
        label: '1. Factor a Separable Double Sum Into Two 1D Sums',
        whatYouNeed:
          'Because all terms are positive, the bounds ($i \\ge 0$ and $j \\ge 1$) are completely independent, and the summand splits as $a_i \\cdot b_j$, pull $2^{-i}$ outside the inner $j$-sum to factor the grid sum cleanly.',
        formulaLatex:
          '\\sum_{i=0}^{\\infty} \\sum_{j=1}^{\\infty} 2^{-i} 3^{-j} = \\left(\\sum_{i=0}^{\\infty} \\left(\\frac{1}{2}\\right)^i\\right) \\cdot \\left(\\sum_{j=1}^{\\infty} \\left(\\frac{1}{3}\\right)^j\\right)',
        tinyExample:
          'Think of summing $(1 + \\frac{1}{2})(\\frac{1}{3} + \\frac{1}{9})$: summing row-by-row equals (sum of $i$-factors) $\\times$ (sum of $j$-factors).',
        prereqNodeIds: ['calc-double-sum', 'calc-sigma'],
      },
      {
        id: 'q-1-3-req-2',
        label: '2. Apply First Term / $(1 - r)$ Respecting Each Starting Index',
        whatYouNeed:
          'For $|r| < 1$, an infinite geometric series equals $\\frac{\\text{First Term}}{1 - r}$. Always plug the bottom index directly to read off the First Term: $i = 0$ gives $(1/2)^0 = 1$, while $j = 1$ gives $(1/3)^1 = 1/3$.',
        formulaLatex:
          'S_1 = \\frac{(1/2)^0}{1 - 1/2} = \\frac{1}{1/2} = 2, \\qquad S_2 = \\frac{(1/3)^1}{1 - 1/3} = \\frac{1/3}{2/3} = \\frac{1}{2} \\implies S = 2 \\times \\frac{1}{2} = 1',
        tinyExample:
          'Check $S_2$: $\\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\dots = \\frac{1/3}{2/3} = 0.5$ (NOT $\\frac{1}{2/3} = 1.5$!).',
        prereqNodeIds: ['calc-geom-series', 'calc-sigma'],
      },
    ],
    takeaways: [
      'Check if the inner bound mentions $i$ before factoring: independent bounds factor as $(\\sum a_i)(\\sum b_j)$, whereas coupled bounds ($j \\ge i$) require summing the inner loop first.',
      'NEVER blindly write $\\frac{1}{1 - r}$ — always plug the actual starting index ($k = m$) into $r^k$ to get the exact First Term $\\frac{r^m}{1 - r}$.',
      'Memorize $\\sum_{k=1}^{\\infty} b^{-k} = \\frac{1}{b - 1}$: for $b = 3$ that gives $\\frac{1}{2}$ in 2 seconds!',
    ],
  },

  // =========================================================================
  // CH 1 · Q2: GATE DA 2024 · GA Q.4 (q-1-4)
  // =========================================================================
  'q-1-4': {
    questionId: 'q-1-4',
    questionBreakdown: [
      {
        piece: '$2 + \\dots$',
        meaning:
          'A single standalone constant $2$ sitting out front — keep it separate so you don’t accidentally double-count $1$ inside the fractions.',
        unpackNodeIds: ['calc-sigma'],
      },
      {
        piece: '$\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{9} + \\frac{1}{16} + \\frac{1}{27} + \\dots$',
        meaning:
          'Two familiar geometric progressions riffle-shuffled together: powers of $\\frac{1}{2}$ ($\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}, \\dots$) and powers of $\\frac{1}{3}$ ($\\frac{1}{3}, \\frac{1}{9}, \\frac{1}{27}, \\dots$).',
        unpackNodeIds: ['calc-geom-series', 'calc-sigma'],
      },
      {
        piece: 'The sum of the infinite series ... is:',
        meaning:
          'Find the exact single fraction that the infinite running total converges to.',
        unpackNodeIds: ['calc-sigma'],
      },
    ],
    whatWeAreSolvingFor:
      'Un-shuffle the positive denominators into two separate infinite geometric series (base $\\frac{1}{2}$ and base $\\frac{1}{3}$), sum each one, and add them to the leading $2$.',
    requirements: [
      {
        id: 'q-1-4-req-1',
        label: '1. Spot Interleaved Prime-Power Buckets & Regroup Positive Terms',
        whatYouNeed:
          'Consecutive ratios fluctuate ($\\frac{1}{4}, \\frac{2}{3}, \\frac{3}{4}$), signaling multiple interleaved series. Because EVERY term is positive and both sub-series converge, regrouping into two clean buckets is 100% legal.',
        formulaLatex:
          'S = 2 + \\left(\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots\\right) + \\left(\\frac{1}{3} + \\frac{1}{9} + \\frac{1}{27} + \\dots\\right)',
        tinyExample:
          'Denominators $2, 4, 8, 16$ are $2^k$ ($k \\ge 1$) and $3, 9, 27$ are $3^k$ ($k \\ge 1$).',
        prereqNodeIds: ['calc-sigma'],
      },
      {
        id: 'q-1-4-req-2',
        label: '2. Sum Both Infinite Geometric Buckets Starting at $k = 1$',
        whatYouNeed:
          'Use $S = \\frac{\\text{First Term}}{1 - r}$ (or $\\sum_{k=1}^\\infty \\frac{1}{b^k} = \\frac{1}{b - 1}$) on each bucket and add to $2$.',
        formulaLatex:
          'S = 2 + \\frac{1/2}{1 - 1/2} + \\frac{1/3}{1 - 1/3} = 2 + 1 + \\frac{1}{2} = \\frac{7}{2}',
        tinyExample:
          '$\\frac{1}{2} + \\frac{1}{4} + \\dots = 1$, and $\\frac{1}{3} + \\frac{1}{9} + \\dots = 0.5$, so $2 + 1 + 0.5 = 3.5 = \\frac{7}{2}$.',
        prereqNodeIds: ['calc-geom-series'],
      },
    ],
    takeaways: [
      'When consecutive ratios jump erratically, scan denominators for prime families ($2^k, 3^k, 5^k$) to un-shuffle interleaved geometric series.',
      'Reordering an infinite series is guaranteed safe when all terms are positive (absolute convergence); never blindly reorder alternating series.',
      'Keep standalone front constants (like $2$) outside both buckets so you never fall for the $k = 0$ double-counting distractor ($9/2$).',
    ],
  },

  // =========================================================================
  // CH 1 · Q3: GATE DA 2026 · GA Q.4 (q-1-5)
  // =========================================================================
  'q-1-5': {
    questionId: 'q-1-5',
    questionBreakdown: [
      {
        piece: '$m > n > 0$',
        meaning:
          'Both $m$ and $n$ are strictly positive real numbers (so $\\log_{10}(m)$ and $\\log_{10}(n)$ are defined, and note $n$ could be either $> 1$ or between $0$ and $1$!).',
        unpackNodeIds: ['calc-func-domain', 'calc-exp-log'],
      },
      {
        piece: '$x = n^{\\log_{10}(m)}$ and $y = m^{\\log_{10}(n)}$',
        meaning:
          'Two exponential towers where the base ($n$ vs $m$) and the number inside $\\log_{10}$ ($m$ vs $n$) are swapped.',
        unpackNodeIds: ['calc-exp-log'],
      },
      {
        piece: 'Which of the following is ALWAYS true?',
        meaning:
          'The chosen relation between $x$ and $y$ must hold for EVERY valid pair $m > n > 0$ (both $n > 1$ and $0 < n < 1$).',
        unpackNodeIds: ['calc-func-domain'],
      },
    ],
    whatWeAreSolvingFor:
      'Take $\\log_{10}$ of both $x$ and $y$ to bring the exponents down and compare the two numbers directly.',
    requirements: [
      {
        id: 'q-1-5-req-1',
        label: '1. Bring Exponents Down Using $\\log_{10}(a^k) = k\\log_{10}(a)$',
        whatYouNeed:
          'Since $m, n > 0$, both $x > 0$ and $y > 0$, so taking $\\log_{10}$ of both expressions turns the exponent towers into the exact same commutative product.',
        formulaLatex:
          '\\log_{10}(x) = \\log_{10}(m)\\cdot\\log_{10}(n) = \\log_{10}(n)\\cdot\\log_{10}(m) = \\log_{10}(y)',
        tinyExample:
          'With $m = 100, n = 10$: $\\log_{10}(x) = (2)(1) = 2$ and $\\log_{10}(y) = (1)(2) = 2$.',
        prereqNodeIds: ['calc-exp-log'],
      },
      {
        id: 'q-1-5-req-2',
        label: '2. Undo $\\log_{10}$ via Strict Monotonicity (Injectivity) for ALL $n > 0$',
        whatYouNeed:
          'Because $\\log_{10}$ is strictly increasing (one-to-one) on $(0, \\infty)$, $\\log_{10}(x) = \\log_{10}(y)$ forces $x = y$ universally — even when $0 < n < 1$ (where $\\log_{10}(n) < 0$!).',
        formulaLatex:
          '\\log_{10}(x) = \\log_{10}(y) \\implies 10^{\\log_{10}(x)} = 10^{\\log_{10}(y)} \\implies x = y \\;\\;(\\forall m, n > 0)',
        tinyExample:
          'Check $0 < n < 1$ with $m = 10, n = 0.1$: $x = (0.1)^1 = 0.1$ and $y = 10^{-1} = 0.1$ — still equal!',
        prereqNodeIds: ['calc-exp-log', 'calc-parity-mono'],
      },
    ],
    takeaways: [
      'Memorize the universal base-argument swap identity: $n^{\\log_c m} = m^{\\log_c n}$ for ALL $m, n > 0$ and any valid base $c > 0, c \\neq 1$.',
      'Whenever variables live inside exponents, immediately take $\\log$ on both sides to linearize the comparison.',
      'To defeat "depends on whether $n > 1$ or $n < 1$" distractors, test one clean number in each regime (e.g., $n = 10$ and $n = 0.1$).',
    ],
  },

  // =========================================================================
  // CH 1 · Q4: GATE DA 2025 · GA Q.7 (q-1-6)
  // =========================================================================
  'q-1-6': {
    questionId: 'q-1-6',
    questionBreakdown: [
      {
        piece: 'strictly increases ... up to age $50$, and strictly decreases ... after age $50$',
        meaning:
          'Weight $W(a)$ forms a single-peak (**unimodal**) mountain peaking at age $50$: strictly climbing on $[0, 50]$ and strictly falling on $[50, \\infty)$. No formula or symmetry is assumed!',
        unpackNodeIds: ['calc-parity-mono'],
      },
      {
        piece: 'Two brothers have different ages $a_1 < a_2$',
        meaning:
          '$a_1$ is the younger brother and $a_2$ is strictly older than $a_1$.',
        unpackNodeIds: ['calc-intervals'],
      },
      {
        piece: 'they have the exact same weight',
        meaning:
          '$W(a_1) = W(a_2)$ — visually, a single horizontal line slices the mountain at both $a_1$ and $a_2$.',
        unpackNodeIds: ['calc-parity-mono'],
      },
      {
        piece: 'Which of the following MUST be true?',
        meaning:
          'Find the inequality forced for EVERY valid rise-then-fall curve — including lopsided (asymmetric) ones.',
        unpackNodeIds: ['calc-parity-mono'],
      },
    ],
    whatWeAreSolvingFor:
      'Use strict monotonicity on each side of the peak $a = 50$ to prove that two different ages with equal weight must sit on opposite sides of $50$ ($a_1 < 50 < a_2$), without assuming symmetry.',
    requirements: [
      {
        id: 'q-1-6-req-1',
        label: '1. Rule Out Both Ages on the Same Side of $50$ via Strict Monotonicity',
        whatYouNeed:
          'A strictly monotonic segment can NEVER hit the same height twice. If $a_1 < a_2 \\le 50$, strict increase forces $W(a_1) < W(a_2)$ (contradiction!). If $50 \\le a_1 < a_2$, strict decrease forces $W(a_1) > W(a_2)$ (contradiction!).',
        formulaLatex:
          'a_1 < a_2 \\;\\wedge\\; W(a_1) = W(a_2) \\implies a_1 < 50 < a_2',
        tinyExample:
          'Both in their 30s ($30 < 40 \\le 50$) forces $W(30) < W(40)$; both past 50 ($60 < 70$) forces $W(60) > W(70)$.',
        prereqNodeIds: ['calc-parity-mono'],
      },
      {
        id: 'q-1-6-req-2',
        label: '2. Kill the Fake-Symmetry Distractor ($a_1 + a_2 = 100$) With a Lopsided Curve',
        whatYouNeed:
          'The problem never states that the climb before $50$ and the drop after $50$ have equal slopes. Build a simple asymmetric tent curve to disprove $a_1 + a_2 = 100$ immediately.',
        formulaLatex:
          'W(a) = \\begin{cases} a, & a \\le 50 \\\\ 50 - 2(a - 50), & a > 50 \\end{cases} \\implies W(30) = W(60) = 30,\\; 30 + 60 = 90 \\neq 100',
        tinyExample:
          'Gentle climb of $+1$/yr before $50$ and steep drop of $-2$/yr after $50$: ages $30$ and $60$ both weigh $30$, yet $30 + 60 = 90 \\neq 100$!',
        prereqNodeIds: ['calc-parity-mono', 'calc-func-domain'],
      },
    ],
    takeaways: [
      'On any unimodal curve peaking at $c$, equal heights $f(a_1) = f(a_2)$ with $a_1 < a_2$ ALWAYS force $a_1 < c < a_2$ and nothing stronger.',
      'Strict monotonicity ($\\nearrow$ or $\\searrow$) acts as an injectivity lock: a horizontal line can cross each side at most once.',
      'Whenever no formula is given in an MCQ, deliberately sketch an **asymmetric** curve so hidden-symmetry distractors ($a_1 + a_2 = 2c$) never fool you.',
    ],
  },

  // =========================================================================
  // CH 2 · Q5: GATE DA 2025 · Q.32 (q-2-3)
  // =========================================================================
  'q-2-3': {
    questionId: 'q-2-3',
    questionBreakdown: [
      {
        piece: '$\\lim_{t \\to +\\infty}$',
        meaning:
          'Let $t$ grow arbitrarily large and **positive** ($t > 0$, so $\\sqrt{t^2} = +t$ with no sign flip!).',
        unpackNodeIds: ['calc-limit'],
      },
      {
        piece: '$\\sqrt{t^2 + t} - t$',
        meaning:
          'Both $\\sqrt{t^2 + t}$ and $t$ shoot to $+\\infty$, creating an **$\\infty - \\infty$ indeterminate tug-of-war** — never guess $0$!',
        unpackNodeIds: ['calc-indet'],
      },
      {
        piece: '(round off to one decimal place)',
        meaning:
          'NAT format: compute the exact rational limit ($1/2$) and enter `0.5`.',
        unpackNodeIds: ['calc-limit'],
      },
    ],
    whatWeAreSolvingFor:
      'Resolve the $\\infty - \\infty$ radical tug-of-war by rationalizing with its conjugate $\\sqrt{t^2 + t} + t$ and dividing top and bottom by $t > 0$.',
    requirements: [
      {
        id: 'q-2-3-req-1',
        label: '1. Rationalize Using the Conjugate $(A - B)(A + B) = A^2 - B^2$',
        whatYouNeed:
          'Multiply and divide by $\\sqrt{t^2 + t} + t$ to erase the square root in the numerator and convert $\\infty - \\infty$ into a clean $\\frac{\\infty}{\\infty}$ fraction.',
        formulaLatex:
          '(\\sqrt{t^2 + t} - t) \\cdot \\frac{\\sqrt{t^2 + t} + t}{\\sqrt{t^2 + t} + t} = \\frac{(t^2 + t) - t^2}{\\sqrt{t^2 + t} + t} = \\frac{t}{\\sqrt{t^2 + t} + t}',
        tinyExample:
          'Quick sanity check at $t = 100$: $\\sqrt{10100} - 100 \\approx 100.499 - 100 \\approx 0.5$ (definitely NOT $0$!).',
        prereqNodeIds: ['calc-indet'],
      },
      {
        id: 'q-2-3-req-2',
        label: '2. Divide Top & Bottom by $t = \\sqrt{t^2}$ ($t > 0$) and Send $1/t \\to 0$',
        whatYouNeed:
          'Because $t \\to +\\infty$, $t > 0$, so pushing $1/t$ inside the square root divides by $t^2$ cleanly without a sign flip; then $1/t \\to 0$ yields $1/(1+1) = 0.5$.',
        formulaLatex:
          '\\lim_{t \\to +\\infty} \\frac{1}{\\sqrt{1 + 1/t} + 1} = \\frac{1}{\\sqrt{1 + 0} + 1} = \\frac{1}{2} = 0.5',
        tinyExample:
          'Universal shortcut for $k > 0$: $\\lim_{t\\to+\\infty}(\\sqrt{k^2 t^2 + at + b} - kt) = \\frac{a}{2k}$; here $k=1, a=1 \\implies \\frac{1}{2}$.',
        prereqNodeIds: ['calc-indet', 'calc-limit'],
      },
    ],
    takeaways: [
      'Memorize the 3-second radical limit formula: $\\lim_{t\\to+\\infty}(\\sqrt{k^2 t^2 + at + b} - kt) = \\frac{a}{2k}$ ($k > 0$; constant $b$ vanishes!).',
      'Watch the sign of infinity: if $t \\to -\\infty$, substitute $u = -t > 0$ first so $\\sqrt{t^2} = |t| = -t$ never flips your answer.',
      'A 5-second mental plug-in ($t = 100$) instantly confirms $\\infty - \\infty$ is nonzero ($\\approx 0.5$) and guards against arithmetic slips.',
    ],
  },

  // =========================================================================
  // CH 2 · Q6: GATE DA 2026 · Q.45 (q-2-4)
  // =========================================================================
  'q-2-4': {
    questionId: 'q-2-4',
    questionBreakdown: [
      {
        piece: '$\\lim_{n \\to \\infty}$',
        meaning:
          'Send $n$ to infinity **everywhere simultaneously** — both in the top bound $\\sum_{k=0}^n$ AND inside $e^{-n}n^k$ (never freeze one $n$ while sending the other to $\\infty$!).',
        unpackNodeIds: ['calc-limit'],
      },
      {
        piece: '$\\frac{e^{-n} n^k}{k!}$',
        meaning:
          'Recognize this exact formula as the **Poisson($n$) PMF** $P(S_n = k)$ with rate parameter $\\lambda = n$!',
        unpackNodeIds: ['calc-poisson-clt', 'calc-exp-log', 'calc-factorial'],
      },
      {
        piece: '$\\sum_{k=0}^{n} \\dots$',
        meaning:
          'Adding $P(S_n = k)$ from $k = 0$ up to $k = n$ literally computes the cumulative probability **$P(S_n \\le n)$** — stopping right at the mean $\\mu = n$!',
        unpackNodeIds: ['calc-sigma', 'calc-poisson-clt'],
      },
    ],
    whatWeAreSolvingFor:
      'Recognize the truncated factorial sum as the cumulative probability $P(S_n \\le n)$ of a $\\text{Poisson}(n)$ variable up to its own mean, then apply the Central Limit Theorem to get $\\Phi(0) = 0.5$.',
    requirements: [
      {
        id: 'q-2-4-req-1',
        label: '1. Identify the Sum as $P(S_n \\le n)$ for $S_n \\sim \\text{Poisson}(n)$',
        whatYouNeed:
          'Since $\\sum_{k=0}^\\infty \\frac{e^{-n}n^k}{k!} = e^{-n} e^n = 1$, each term is $P(S_n = k)$ for $S_n \\sim \\text{Poisson}(n)$. Truncating at $k = n$ gives $P(S_n \\le n)$ — slicing the hill right at its peak (ratio $T_k / T_{k-1} = n/k$ flips at $k = n$!).',
        formulaLatex:
          '\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = P(S_n \\le n), \\qquad S_n \\sim \\text{Poisson}(n)',
        tinyExample:
          'Sanity check at $n = 2$: $e^{-2}(1 + 2 + 2) = 5e^{-2} \\approx 0.677$ (already well below $1$, heading down toward $0.5$!).',
        prereqNodeIds: ['calc-poisson-clt', 'calc-sigma', 'calc-factorial'],
      },
      {
        id: 'q-2-4-req-2',
        label: '2. Split $\\text{Poisson}(n)$ Into $n$ i.i.d. $\\text{Poisson}(1)$ Pieces & Apply CLT',
        whatYouNeed:
          'Write $S_n = Y_1 + \\dots + Y_n$ with $Y_i \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$ (mean $\\mu = 1$, variance $\\sigma^2 = 1$). Standardize $S_n \\le n$ by subtracting mean $n$ and dividing by $\\sqrt{n}$: by CLT, $Z_n \\to \\mathcal{N}(0, 1)$, so $P(Z_n \\le 0) \\to \\Phi(0) = 0.5$.',
        formulaLatex:
          'P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) \\xrightarrow{n \\to \\infty} P(Z \\le 0) = \\Phi(0) = 0.5',
        tinyExample:
          'Any symmetric bell curve $\\mathcal{N}(0, 1)$ has exact $50\\%$ of its total area to the left of $0$, so $\\Phi(0) = 0.5$.',
        prereqNodeIds: ['calc-poisson-clt', 'calc-limit'],
      },
    ],
    takeaways: [
      'Whenever $n$ appears BOTH as the upper limit $\\sum_{k=0}^n$ AND inside $\\frac{e^{-n}n^k}{k!}$ (or $\\binom{n}{k}2^{-n}$), translate it into $P(S_n \\le E[S_n]) \\to \\Phi(0) = 0.5$ via CLT!',
      'NEVER pass $n \\to \\infty$ into the upper summation bound while holding $n$ frozen inside $e^{-n}n^k$ — that is the #1 trap yielding wrong option $1$.',
      'Testing $n = 2$ ($5e^{-2} \\approx 0.68$) immediately eliminates both $0$ and $1$ in 10 seconds.',
    ],
  },

  // =========================================================================
  // CH 3 · Q7: GATE DA 2026 · Q.27 (q-3-3)
  // =========================================================================
  'q-3-3': {
    questionId: 'q-3-3',
    questionBreakdown: [
      {
        piece: '$f(x) = x^3 - 3x^2 + 2$',
        meaning:
          'A cubic polynomial (continuous and smooth everywhere). Notice its coefficients add to $1 - 3 + 2 = 0$, immediately flagging $x = 1$ as a root!',
        unpackNodeIds: ['calc-factorial', 'calc-continuity'],
      },
      {
        piece: 'half-open interval $(-1, 3]$',
        meaning:
          'Every $x$ with $-1 < x \\le 3$: the **left endpoint $-1$ is EXCLUDED** (open `(`), while the **right endpoint $3$ is INCLUDED** (closed `]`).',
        unpackNodeIds: ['calc-intervals'],
      },
      {
        piece: 'root in $(-1, 0)$ / exactly three roots in $(-1, 3]$',
        meaning:
          'Check how many solutions to $f(x) = 0$ fall inside $(-1, 0)$ and inside $(-1, 3]$ using factoring or IVT sign changes.',
        unpackNodeIds: ['calc-ivt', 'calc-factorial'],
      },
      {
        piece: 'attains its global min / global max ... at a unique point',
        meaning:
          'Compare all turning points AND watch which endpoints are actually inside $(-1, 3]$ to see whether the highest/lowest value is reached at ONE point or TIED at two points!',
        unpackNodeIds: ['calc-evt-closed', 'calc-intervals'],
      },
    ],
    whatWeAreSolvingFor:
      'Factor $f(x) = x^3 - 3x^2 + 2$ to place all three roots, differentiate to find its turning points, and check open $-1$ vs. closed $3$ to test uniqueness of global min and max on $(-1, 3]$.',
    requirements: [
      {
        id: 'q-3-3-req-1',
        label: '1. Factor via Coefficient-Sum ($f(1) = 0$) & Place All 3 Roots',
        whatYouNeed:
          'Since $1 - 3 + 2 = 0$, divide out $(x - 1)$ to get $(x - 1)(x^2 - 2x - 2) = 0$. Solving the quadratic gives $1 \\pm \\sqrt{3}$ ($\\sqrt{3} \\approx 1.732$), placing all 3 roots cleanly inside $(-1, 3]$ (with $-0.732 \\in (-1, 0)$ — also confirmed by IVT $f(-1)=-2 < 0 < 2=f(0)$).',
        formulaLatex:
          'f(x) = (x - 1)(x^2 - 2x - 2) = 0 \\implies x \\in \\{1 - \\sqrt{3} \\approx -0.732,\\; 1,\\; 1 + \\sqrt{3} \\approx 2.732\\} \\subset (-1, 3]',
        tinyExample:
          'Check $-0.732 \\in (-1, 0)$ (Option A TRUE) and all three roots lie in $(-1, 3]$ (Option D TRUE).',
        prereqNodeIds: ['calc-factorial', 'calc-ivt'],
      },
      {
        id: 'q-3-3-req-2',
        label: '2. Find Turning Points $f\'(x) = 0$ & Build the Half-Open Endpoint Table',
        whatYouNeed:
          'Solve $f\'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \\implies x = 0$ (local max, $f(0) = 2$) and $x = 2$ (local min, $f(2) = -2$). Now compare against BOTH endpoints respecting the brackets `(` and `]`!',
        formulaLatex:
          'f(-1^+) = -2 \\;(\\text{EXCLUDED!}),\\quad f(0) = +2,\\quad f(2) = -2,\\quad f(3) = +2 \\;(\\text{INCLUDED!})',
        tinyExample:
          'Global min $-2$ is attained ONLY at $x = 2$ (since $-1 \\notin (-1, 3]$ → Option B TRUE); global max $+2$ is TIED at $x = 0$ and $x = 3$ (Option C FALSE!).',
        prereqNodeIds: ['calc-evt-closed', 'calc-critical', 'calc-intervals'],
      },
    ],
    takeaways: [
      'Always sum a cubic’s coefficients first ($1 - 3 + 2 = 0 \\implies (x - 1)$ factors out instantly!).',
      'On half-open $(a, b]$, mark $a$ with a hollow circle (cannot attain min/max) and $b$ with a solid dot (CAN tie an interior peak and break uniqueness!).',
      'Never skip evaluating closed endpoints: here $f(3) = 2$ quietly ties the interior peak $f(0) = 2$ and kills Option C.',
    ],
  },

  // =========================================================================
  // CH 4 · Q8: GATE DA 2024 · Q.33 (q-4-3)
  // =========================================================================
  'q-4-3': {
    questionId: 'q-4-3',
    questionBreakdown: [
      {
        piece: '$f(x) = \\frac{1}{1 + e^{-x}},\\; x \\in \\mathbb{R}$',
        meaning:
          'The standard **Sigmoid** activation function $\\sigma(x)$, defined and smooth for every real number $x$.',
        unpackNodeIds: ['calc-sigmoid-relu', 'calc-exp-log'],
      },
      {
        piece: 'value of $f\'(x)$',
        meaning:
          'The first derivative (instantaneous slope) of Sigmoid with respect to $x$.',
        unpackNodeIds: ['calc-derivative'],
      },
      {
        piece: 'at the point where $f(x) = 0.4$',
        meaning:
          'Notice we are handed the **output value** $f(x) = 0.4$, NOT the input $x$ — a direct clue to express $f\'(x)$ purely in terms of $f(x)$!',
        unpackNodeIds: ['calc-sigmoid-relu'],
      },
    ],
    whatWeAreSolvingFor:
      'Use Sigmoid’s self-derivative identity $f\'(x) = f(x)(1 - f(x))$ to compute the slope directly from $f(x) = 0.4$ without ever solving for $x$.',
    requirements: [
      {
        id: 'q-4-3-req-1',
        label: '1. Derive or Recall Sigmoid’s Self-Derivative $f\'(x) = f(x)(1 - f(x))$',
        whatYouNeed:
          'Differentiate $(1 + e^{-x})^{-1}$ by the Chain Rule to get $\\frac{e^{-x}}{(1+e^{-x})^2}$, then recognize $\\frac{1}{1+e^{-x}} = f(x)$ and $\\frac{e^{-x}}{1+e^{-x}} = 1 - f(x)$.',
        formulaLatex:
          'f\'(x) = \\frac{e^{-x}}{(1 + e^{-x})^2} = \\frac{1}{1 + e^{-x}} \\cdot \\frac{e^{-x}}{1 + e^{-x}} = f(x)\\big(1 - f(x)\\big)',
        tinyExample:
          'At midpoint $x = 0$: $f(0) = 0.5 \\implies f\'(0) = 0.5(0.5) = 0.25$ (maximum possible Sigmoid slope!).',
        prereqNodeIds: ['calc-sigmoid-relu', 'calc-chain-rule'],
      },
      {
        id: 'q-4-3-req-2',
        label: '2. Plug $f(x) = 0.4$ Straight Into $f(x)(1 - f(x))$',
        whatYouNeed:
          'Substitute $0.4$ directly — no logarithm or solving for $x$ needed — and sanity-check that the result lies in $(0, 0.25]$.',
        formulaLatex:
          'f\'(x) = 0.4 \\times (1 - 0.4) = 0.4 \\times 0.6 = 0.24',
        tinyExample:
          'Since $0.4$ is close to $0.5$, $f\'(x) = 0.24$ sits right below the peak slope $0.25$ ✓.',
        prereqNodeIds: ['calc-sigmoid-relu'],
      },
    ],
    takeaways: [
      'Memorize both ML self-derivatives cold: $\\sigma\'(x) = \\sigma(x)(1 - \\sigma(x))$ and $\\tanh\'(x) = 1 - \\tanh^2(x)$.',
      'Whenever a GATE question hands you the output $f(x_0)$ instead of $x_0$, look for a self-derivative identity before trying to invert for $x_0$.',
      'Sanity bound: Sigmoid’s derivative ALWAYS satisfies $0 < \\sigma\'(x) \\le 0.25$ (peaking at $0.25$ when $\\sigma(x) = 0.5$).',
    ],
  },

  // =========================================================================
  // CH 4 · Q9: GATE DA 2024 · Q.37 (q-4-4)
  // =========================================================================
  'q-4-4': {
    questionId: 'q-4-4',
    questionBreakdown: [
      {
        piece: '$f(x) = \\begin{cases} -x, & x < -2 \\\\ ax^2 + bx + c, & x \\in [-2, 2] \\\\ x, & x > 2 \\end{cases}$',
        meaning:
          'A 3-piece function: outer rays $-x$ ($x < -2$) and $+x$ ($x > 2$) form the two symmetric arms of $|x|$, bridged across $[-2, 2]$ by a parabola $ax^2 + bx + c$.',
        unpackNodeIds: ['calc-func-domain', 'calc-intervals', 'calc-parity-mono'],
      },
      {
        piece: 'continuous and differentiable everywhere on $\\mathbb{R}$',
        meaning:
          'Each polynomial piece is already smooth inside its own interval — so we ONLY need heights AND slopes to match at the two seams **$x = -2$** and **$x = +2$** ($C^1$ gluing).',
        unpackNodeIds: ['calc-piecewise-c1', 'calc-continuity', 'calc-derivative'],
      },
      {
        piece: 'Which values of $(a, b, c)$',
        meaning:
          'Solve the boundary equations to uniquely determine the three parabola coefficients $a, b, c$.',
        unpackNodeIds: ['calc-piecewise-c1'],
      },
    ],
    whatWeAreSolvingFor:
      'Match BOTH the function heights ($C^0$) and the first-derivative slopes ($C^1$) at $x = -2$ and $x = +2$ to solve for $(a, b, c)$.',
    requirements: [
      {
        id: 'q-4-4-req-1',
        label: '1. Match Slopes at Both Seams ($x = \\pm 2$) First to Solve $a$ and $b$',
        whatYouNeed:
          'Differentiate each piece: left slope is $-1$, middle slope is $2ax + b$, right slope is $+1$. Equating LHD $=$ RHD at $x = -2$ and $x = 2$ eliminates $c$ immediately (or note even symmetry of outer arms kills $b = 0$ on sight!).',
        formulaLatex:
          '-4a + b = -1 \\;\\;\\text{and}\\;\\; 4a + b = 1 \\implies 2b = 0 \\implies b = 0,\\quad 4a = 1 \\implies a = \\frac{1}{4}',
        tinyExample:
          'Check slopes with $a = \\frac{1}{4}, b = 0$: $2(\\frac{1}{4})(-2) = -1$ ✓ and $2(\\frac{1}{4})(2) = +1$ ✓.',
        prereqNodeIds: ['calc-piecewise-c1', 'calc-derivative', 'calc-parity-mono'],
      },
      {
        id: 'q-4-4-req-2',
        label: '2. Match Heights at $x = \\pm 2$ Next to Lock In $c$',
        whatYouNeed:
          'Equating the parabola height $4a \\pm 2b + c$ to the outer ray height $2$ at both seams (with $a = 1/4, b = 0$) gives $c = 1$ and cross-checks consistency at both boundaries.',
        formulaLatex:
          '4a + 2b + c = 2 \\implies 4\\!\\left(\\frac{1}{4}\\right) + 0 + c = 2 \\implies 1 + c = 2 \\implies c = 1',
        tinyExample:
          'Verify at $x = -2$: $\\frac{1}{4}(-2)^2 + 1 = 2 = -(-2)$ ✓. Notice Option B ($a=\\frac{1}{2}, c=0$) matches heights but fails slopes ($2 \\neq 1$)!',
        prereqNodeIds: ['calc-piecewise-c1', 'calc-continuity'],
      },
    ],
    takeaways: [
      'Smooth piecewise $C^1$ gluing ALWAYS needs TWO checks at every seam: **heights match** ($f_- = f_+$) AND **slopes match** ($f\'_- = f\'_+$).',
      'Solve in speed order: (1) Even/Odd symmetry first ($b = 0$), (2) slopes second (kills $+c$), (3) heights last.',
      'Distractors like B ($a = 1/2, b = 0, c = 0$) intentionally pass continuity while failing differentiability — never stop after checking heights alone!',
    ],
  },

  // =========================================================================
  // CH 4 · Q10: GATE DA 2025 · Q.24 (q-4-5)
  // =========================================================================
  'q-4-5': {
    questionId: 'q-4-5',
    questionBreakdown: [
      {
        piece: '$f: \\mathbb{R} \\to \\mathbb{R}$ and $g: \\mathbb{R} \\to (1, \\infty)$',
        meaning:
          'READ THAT CODOMAIN! Because $g$ maps into $(1, \\infty)$, we are guaranteed **$g(x) > 1 > 0$ for every $x$** — so $g(c)$ can NEVER equal $0$!',
        unpackNodeIds: ['calc-func-domain', 'calc-intervals'],
      },
      {
        piece: 'both differentiable at a point $c \\in \\mathbb{R}$',
        meaning:
          'Careful! Differentiability is promised **ONLY at the single point $c$** — NOT everywhere on $\\mathbb{R}$! Both $f$ and $g$ are free to have corners at any other point.',
        unpackNodeIds: ['calc-derivative'],
      },
      {
        piece: 'Which of the following functions is/are ALWAYS differentiable at $c$?',
        meaning:
          'MSQ: test $f + g$, $f \\cdot g$, $f / g$, and $f(g(x))$ to see which ones MUST be differentiable at $c$ under these exact hypotheses.',
        unpackNodeIds: ['calc-diff-rules', 'calc-chain-rule'],
      },
    ],
    whatWeAreSolvingFor:
      'Apply pointwise derivative closure rules for $+, \\cdot, \\div$ (using $g(c) > 1 \\neq 0$), and spot that composition $f(g(x))$ fails because $f\'$ is needed at $g(c)$, not at $c$.',
    requirements: [
      {
        id: 'q-4-5-req-1',
        label: '1. Verify Pointwise Sum, Product & Nonzero-Denominator Quotient Rules at $c$',
        whatYouNeed:
          'Whenever $f\'(c)$ and $g\'(c)$ both exist, $(f + g)\'(c)$ and $(f \\cdot g)\'(c)$ ALWAYS exist. Because $g: \\mathbb{R} \\to (1, \\infty)$ forces $g(c) > 1 \\neq 0$, the denominator $[g(c)]^2$ never vanishes, so $(f / g)\'(c)$ ALSO always exists!',
        formulaLatex:
          '(f+g)\'(c) = f\'(c)+g\'(c),\\quad (fg)\'(c) = f\'(c)g(c)+f(c)g\'(c),\\quad (f/g)\'(c) = \\frac{f\'(c)g(c)-f(c)g\'(c)}{[g(c)]^2}',
        tinyExample:
          'Options A, B, and C all evaluate $f, g, f\', g\'$ strictly at $x = c$, with $g(c) > 1 > 0$ → ALL THREE are TRUE!',
        prereqNodeIds: ['calc-diff-rules', 'calc-func-domain'],
      },
      {
        id: 'q-4-5-req-2',
        label: '2. Catch the Pointwise Chain-Rule Location Mismatch in $f(g(x))$',
        whatYouNeed:
          'By the Chain Rule, $(f \\circ g)\'(c) = f\'(g(c)) \\cdot g\'(c)$ requires $f$ to be differentiable at **$g(c)$** — NOT at $c$! Whenever $g(c) \\neq c$, $f$ can have a sharp kink right at $g(c)$.',
        formulaLatex:
          'c = 0,\\; g(x) = e^x + 1 \\in (1, \\infty),\\; f(y) = |y - 2| \\implies f(g(x)) = |e^x - 1| \\;(\\text{kink at } x = 0!)',
        tinyExample:
          'Here $f$ is smooth at $c = 0$ ($f\'(0) = -1$) and $g$ is smooth everywhere with $g(0) = 2$, yet $f(g(x)) = |e^x - 1|$ has LHD $-1 \\neq$ RHD $+1$ at $0$ → Option D FALSE!',
        prereqNodeIds: ['calc-chain-rule', 'calc-derivative'],
      },
    ],
    takeaways: [
      'Always decode codomain clues: $g: \\mathbb{R} \\to (1, \\infty)$ was specifically engineered to guarantee $g(c) \\neq 0$ for the quotient rule!',
      'Pointwise differentiability at ONE point $c$ closes under $+, -, \\times$, and $\\div$ (when $g(c) \\neq 0$), NEVER automatically under composition $f(g(x))$.',
      'To disprove pointwise composition claims, plant a V-corner $f(y) = |y - g(c)|$ right at $y = g(c) \\neq c$.',
    ],
  },

  // =========================================================================
  // CH 4 · Q11: GATE DA 2025 · Q.48 (q-4-6)
  // =========================================================================
  'q-4-6': {
    questionId: 'q-4-6',
    questionBreakdown: [
      {
        piece: '$\\text{ReLU}(x) = \\max(x, 0)$ for $x \\in \\mathbb{R}$',
        meaning:
          'Piecewise hockey-stick rule: outputs $0$ for all $x < 0$, outputs $0$ at $x = 0$, and outputs $x$ for all $x > 0$.',
        unpackNodeIds: ['calc-sigmoid-relu', 'calc-func-domain'],
      },
      {
        piece: 'continuous everywhere / discontinuous at $x = 0$',
        meaning:
          'Check whether the left limit, right limit, and dot $\\text{ReLU}(0)$ meet cleanly at the only seam $x = 0$.',
        unpackNodeIds: ['calc-continuity'],
      },
      {
        piece: 'differentiable everywhere / NOT differentiable at $x = 0$',
        meaning:
          'Check whether the left slope (LHD) and right slope (RHD) match at the seam $x = 0$.',
        unpackNodeIds: ['calc-derivative', 'calc-sigmoid-relu'],
      },
    ],
    whatWeAreSolvingFor:
      'Test $\\text{ReLU}(x)$ at its only switching seam $x = 0$ to confirm that heights meet (continuous everywhere) while slopes clash (not differentiable at $x = 0$).',
    requirements: [
      {
        id: 'q-4-6-req-1',
        label: '1. Verify 3-Way Continuity at $x = 0$ (and Smoothness Away From $0$)',
        whatYouNeed:
          'For $x < 0$ ($0$) and $x > 0$ ($x$), ReLU is linear (hence continuous and differentiable). At $x = 0$, LHL, RHL, and $\\text{ReLU}(0)$ all equal $0$, so ReLU is continuous everywhere on $\\mathbb{R}$.',
        formulaLatex:
          '\\lim_{x \\to 0^-} 0 = 0 = \\lim_{x \\to 0^+} x = \\text{ReLU}(0) \\implies \\text{continuous everywhere on } \\mathbb{R}',
        tinyExample:
          'Option A is TRUE and Option D ("discontinuous at $0$") is immediately FALSE.',
        prereqNodeIds: ['calc-continuity', 'calc-sigmoid-relu'],
      },
      {
        id: 'q-4-6-req-2',
        label: '2. Compute LHD and RHD at $x = 0$ to Expose the Sharp Corner',
        whatYouNeed:
          'Use the difference quotient $\\frac{\\text{ReLU}(h) - 0}{h}$ from the left ($h < 0$) and right ($h > 0$): left slope is $0$, right slope is $1$, so the two-sided derivative does NOT exist at $0$.',
        formulaLatex:
          '\\text{LHD} = \\lim_{h \\to 0^-} \\frac{0 - 0}{h} = 0 \\;\\neq\\; 1 = \\lim_{h \\to 0^+} \\frac{h - 0}{h} = \\text{RHD}',
        tinyExample:
          'Since $0 \\neq 1$, ReLU is NOT differentiable at $x = 0$ → Option C is TRUE and Option B is FALSE!',
        prereqNodeIds: ['calc-derivative', 'calc-sigmoid-relu'],
      },
    ],
    takeaways: [
      'ReLU ($\\frac{x + |x|}{2}$) and $|x|$ are the two canonical counterexamples proving Continuous $\\not\\Rightarrow$ Differentiable.',
      'Always test continuity (heights) and differentiability (slopes) separately at piecewise seams: meeting heights give continuity; matching slopes give differentiability.',
      'ReLU is smooth everywhere EXCEPT the single point $x = 0$ (left slope $0$, right slope $1$).',
    ],
  },

  // =========================================================================
  // CH 4 · Q12: GATE DA 2025 · Q.59 (q-4-7)
  // =========================================================================
  'q-4-7': {
    questionId: 'q-4-7',
    questionBreakdown: [
      {
        piece: '$f: \\mathbb{R} \\to \\mathbb{R}$',
        meaning:
          'An unknown real-valued function defined on the entire real line — notice NO explicit formula for $f(x)$ is given!',
        unpackNodeIds: ['calc-func-domain'],
      },
      {
        piece: '$|f(x) - f(y)| \\le (x - y)^2$ for all $x, y \\in \\mathbb{R}$',
        meaning:
          'Super-linear Hölder bound with exponent **$p = 2 > 1$** holding for **EVERY pair $(x, y)$** on the real line.',
        unpackNodeIds: ['calc-holder-const'],
      },
      {
        piece: 'Find the value of $f(1) - f(0)$',
        meaning:
          'Plugging $x = 1, y = 0$ directly only yields $|f(1) - f(0)| \\le 1$ (useless!) — we must prove $f$ is constant so $f(1) - f(0) = 0$.',
        unpackNodeIds: ['calc-mvt', 'calc-holder-const'],
      },
    ],
    whatWeAreSolvingFor:
      'Divide the inequality by $|x - y|$, squeeze $f\'(y) = 0$ at every $y \\in \\mathbb{R}$, and apply the Mean Value Theorem to prove $f$ is constant, giving $f(1) - f(0) = 0$.',
    requirements: [
      {
        id: 'q-4-7-req-1',
        label: '1. Divide by $|x - y|$ & Squeeze $f\'(y) = 0$ for Every $y \\in \\mathbb{R}$',
        whatYouNeed:
          'Fix any $y \\in \\mathbb{R}$ and take any $x \\neq y$. Dividing both sides by $|x - y| > 0$ turns the distance bound into a difference-quotient bound $\\le |x - y|$, which squeezes to $0$ as $x \\to y$.',
        formulaLatex:
          '0 \\le \\left|\\frac{f(x) - f(y)}{x - y}\\right| \\le \\frac{(x - y)^2}{|x - y|} = |x - y| \\xrightarrow{x \\to y} 0 \\implies f\'(y) = 0 \\;\\;(\\forall y \\in \\mathbb{R})',
        tinyExample:
          'Over any tiny step $h = 10^{-6}$, average speed is at most $10^{-6}$; sending $h \\to 0$ forces instantaneous slope $f\'(y) = 0$ everywhere!',
        prereqNodeIds: ['calc-holder-const', 'calc-squeeze', 'calc-derivative'],
      },
      {
        id: 'q-4-7-req-2',
        label: '2. Apply Mean Value Theorem on $[0, 1]$ to Force $f(1) - f(0) = 0$',
        whatYouNeed:
          'Since $f\'(x) = 0$ everywhere on $\\mathbb{R}$, $f$ is differentiable (hence continuous) on $[0, 1]$, and MVT guarantees $f(1) - f(0) = f\'(c)(1 - 0) = 0$.',
        formulaLatex:
          'f(1) - f(0) = f\'(c) \\cdot (1 - 0) = 0 \\cdot 1 = 0',
        tinyExample:
          'Derivative-free cross-check: split $[0, 1]$ into $N$ hops of $1/N$; $|f(1) - f(0)| \\le N(1/N)^2 = 1/N \\to 0$!',
        prereqNodeIds: ['calc-mvt', 'calc-holder-const'],
      },
    ],
    takeaways: [
      'Any global Hölder inequality $|f(x) - f(y)| \\le K|x - y|^p$ with **$p > 1$** holding for **all** $x, y \\in \\mathbb{R}$ forces $f\' \\equiv 0 \\implies f$ is constant ($f(b) - f(a) = 0$)!',
      'Check BOTH gatekeepers: if $p = 1$ (Lipschitz), $f(x) = x$ is non-constant; if $y$ is fixed at $0$ ($|f(x) - f(0)| \\le x^2$), $f(x) = x^2$ is non-constant!',
      'Never stop at plugging $x = 1, y = 0$ directly into an abstract inequality — convert $|f(x) - f(y)|$ into a difference quotient by dividing by $|x - y|$.',
    ],
  },

  // =========================================================================
  // CH 4 · Q13: GATE DA 2025 · Q.42 (q-4-8)
  // =========================================================================
  'q-4-8': {
    questionId: 'q-4-8',
    questionBreakdown: [
      {
        piece: '$u = 2, v = 3$; $a = 1, b = 1, e = -1, f = -1, c = 4, d = 5$',
        meaning:
          'Concrete numerical inputs and weights — plug these in FIRST during a forward pass to see which ReLUs are ON ($z > 0$) vs. DEAD ($z < 0$).',
        unpackNodeIds: ['calc-sigmoid-relu'],
      },
      {
        piece: '$h_1 = \\text{ReLU}(au + bv)$, $h_2 = \\text{ReLU}(eu + fv)$, $y = \\text{ReLU}(ch_1 + dh_2)$',
        meaning:
          'A 2-layer ReLU computation graph with two hidden pre-activations $z_1 = au + bv$, $z_2 = eu + fv$, and output pre-activation $z_{\\text{out}} = ch_1 + dh_2$.',
        unpackNodeIds: ['calc-sigmoid-relu', 'calc-chain-rule'],
      },
      {
        piece: '$\\left(\\frac{\\partial y}{\\partial a},\\; \\frac{\\partial y}{\\partial f}\\right)$ at $(u, v) = (2, 3)$',
        meaning:
          'Find the partial derivatives of output $y$ with respect to weight $a$ (feeding $h_1$) and weight $f$ (feeding $h_2$), holding all other weights and inputs frozen.',
        unpackNodeIds: ['calc-chain-rule'],
      },
    ],
    whatWeAreSolvingFor:
      'Run the numerical forward pass to identify active vs. dead ReLU gates, then multiply local slopes along each path via the Chain Rule to get $\\partial y / \\partial a$ and $\\partial y / \\partial f$.',
    requirements: [
      {
        id: 'q-4-8-req-1',
        label: '1. Run the Numerical Forward Pass First to Classify Every ReLU Gate',
        whatYouNeed:
          'Evaluate $z_1, z_2,$ and $z_{\\text{out}}$ numerically before differentiating: any gate with $z > 0$ is ACTIVE (slope $1$), while any gate with $z < 0$ is DEAD (output $0$, slope $0$).',
        formulaLatex:
          'z_1 = 1(2)+1(3) = +5 > 0 \\;(\\text{ON},\\, h_1=5),\\quad z_2 = -2-3 = -5 < 0 \\;(\\text{DEAD},\\, h_2=0),\\quad z_{\\text{out}} = 4(5)+5(0) = +20 > 0 \\;(\\text{ON})',
        tinyExample:
          'Because $z_2 = -5 < 0$, $\\text{ReLU}\'(-5) = 0$ immediately kills every gradient passing through $h_2$!',
        prereqNodeIds: ['calc-sigmoid-relu'],
      },
      {
        id: 'q-4-8-req-2',
        label: '2. Multiply Local Slopes Along Each Path via the Chain Rule',
        whatYouNeed:
          'Trace $f \\to z_2 \\to h_2 \\to z_{\\text{out}} \\to y$ (hits $\\text{ReLU}\'(-5) = 0 \\implies 0$) and $a \\to z_1 \\to h_1 \\to z_{\\text{out}} \\to y$ (all gates active, multiplying $1 \\cdot c \\cdot 1 \\cdot u = 4 \\times 2 = 8$).',
        formulaLatex:
          '\\frac{\\partial y}{\\partial f} = 1 \\cdot d \\cdot \\underbrace{\\text{ReLU}\'(-5)}_{0} \\cdot v = 0, \\qquad \\frac{\\partial y}{\\partial a} = 1 \\cdot c \\cdot \\underbrace{\\text{ReLU}\'(5)}_{1} \\cdot u = 4 \\times 2 = 8',
        tinyExample:
          'Quick cross-check: deleting dead $h_2$ reduces the network locally to $y = 4(au + bv) = 4au + 4bv$, so $\\frac{\\partial y}{\\partial a} = 4u = 4(2) = 8$!',
        prereqNodeIds: ['calc-chain-rule', 'calc-sigmoid-relu'],
      },
    ],
    takeaways: [
      'Golden ReLU backprop habit: **1) Run forward numbers first $\\to$ 2) Cross out $z < 0$ dead nodes $\\to$ 3) Treat $z > 0$ nodes as plain linear wires!**',
      'Watch both distractors: forgetting $\\text{ReLU}\'(-5) = 0$ gives wrong $\\partial y/\\partial f = d\\cdot v = 15$ (Option B), and forgetting $\\partial z_1/\\partial a = u = 2$ gives wrong $\\partial y/\\partial a = 4$ (Option C).',
      'Every dead ReLU ($z < 0$) multiplies the entire upstream Chain Rule product by $0$.',
    ],
  },

  // =========================================================================
  // CH 5 · Q14: GATE DA 2024 · Q.60 (q-5-3)
  // =========================================================================
  'q-5-3': {
    questionId: 'q-5-3',
    questionBreakdown: [
      {
        piece: '$\\lim_{x \\to 0}$',
        meaning:
          'Zoom in right around $x = 0$: plugging $x = 0$ gives $\\frac{\\ln(1 \\cdot 1)}{0} = \\frac{0}{0}$ (indeterminate form).',
        unpackNodeIds: ['calc-limit', 'calc-indet'],
      },
      {
        piece: '$\\ln\\big((x^2 + 1)\\cos x\\big)$',
        meaning:
          'Logarithm of a product — split immediately into $\\ln(1 + x^2) + \\ln(\\cos x)$ before touching Taylor series or L’Hôpital!',
        unpackNodeIds: ['calc-exp-log', 'calc-taylor'],
      },
      {
        piece: '$\\frac{\\dots}{x^2}$',
        meaning:
          'Denominator degree is **$x^2$** — this tells you to expand every numerator piece ONLY up to $x^2$, sweeping $O(x^4)$ into dust!',
        unpackNodeIds: ['calc-taylor'],
      },
    ],
    whatWeAreSolvingFor:
      'Split $\\ln((1 + x^2)\\cos x)$ into two separate logs, replace each with its degree-$2$ Maclaurin expansion, and divide by $x^2$ to read off the limit $0.5$.',
    requirements: [
      {
        id: 'q-5-3-req-1',
        label: '1. Split the Log of a Product First ($\\ln(AB) = \\ln A + \\ln B$)',
        whatYouNeed:
          'Near $x = 0$, both $1 + x^2 > 0$ and $\\cos x > 0$, so splitting $\\ln((1 + x^2)\\cos x) = \\ln(1 + x^2) + \\ln(\\cos x)$ avoids messy nested product rules.',
        formulaLatex:
          '\\frac{\\ln\\big((1 + x^2)\\cos x\\big)}{x^2} = \\frac{\\ln(1 + x^2) + \\ln(\\cos x)}{x^2}',
        tinyExample:
          'Splitting turns one ugly composite log into two easy standard pieces.',
        prereqNodeIds: ['calc-exp-log'],
      },
      {
        id: 'q-5-3-req-2',
        label: '2. Expand Each Piece Up to $x^2$ Using Big-5 Maclaurin Series',
        whatYouNeed:
          'Use $\\ln(1 + u) = u + O(u^2)$ and $\\cos x = 1 - \\frac{x^2}{2} + O(x^4)$: $\\ln(1 + x^2) = x^2 + O(x^4)$ and $\\ln(\\cos x) = \\ln(1 - \\frac{x^2}{2} + O(x^4)) = -\\frac{x^2}{2} + O(x^4)$.',
        formulaLatex:
          '\\frac{\\big(x^2 + O(x^4)\\big) + \\big(-\\frac{1}{2}x^2 + O(x^4)\\big)}{x^2} = \\frac{\\frac{1}{2}x^2 + O(x^4)}{x^2} = \\frac{1}{2} + O(x^2) \\xrightarrow{x \\to 0} 0.5',
        tinyExample:
          'L’Hôpital sanity check after splitting: $\\lim_{x\\to 0}\\frac{2x/(1+x^2)}{2x} + \\lim_{x\\to 0}\\frac{-\\tan x}{2x} = 1 - \\frac{1}{2} = 0.5$ ✓.',
        prereqNodeIds: ['calc-taylor', 'calc-lhopital'],
      },
    ],
    takeaways: [
      'Always split $\\ln(AB) = \\ln A + \\ln B$ BEFORE applying Maclaurin series or L’Hôpital’s Rule.',
      'Let the denominator degree ($x^2$) dictate where to stop expanding — any $O(x^4)/x^2 = O(x^2)$ vanishes as $x \\to 0$!',
      'Pocket shortcut: near $x = 0$, $\\ln(\\cos x) = -\\frac{x^2}{2} + O(x^4)$ (negative because $0 < \\cos x < 1$!).',
    ],
  },

  // =========================================================================
  // CH 5 · Q15: GATE DA 2025 · Q.14 (q-5-4)
  // =========================================================================
  'q-5-4': {
    questionId: 'q-5-4',
    questionBreakdown: [
      {
        piece: '$f(x) = \\frac{e^x - e^{-x}}{2}$ for $x \\in \\mathbb{R}$',
        meaning:
          'This is the hyperbolic sine $\\sinh x$ — immediately notice $f(-x) = \\frac{e^{-x} - e^x}{2} = -f(x)$, so $f$ is an **Odd** function!',
        unpackNodeIds: ['calc-parity-mono', 'calc-exp-log'],
      },
      {
        piece: '10th derivative $f^{(10)}$',
        meaning:
          'Parentheses in $f^{(10)}$ mean "differentiate $10$ times" (NOT raise to the 10th power!). Notice the derivative order $n = 10$ is **even**!',
        unpackNodeIds: ['calc-higher-deriv'],
      },
      {
        piece: 'evaluated at $x = 0$',
        meaning:
          'Plug $x = 0$ after differentiating $10$ times — directly matching the Maclaurin coefficient rule $f^{(10)}(0) = 10! \\cdot [x^{10}]f(x)$.',
        unpackNodeIds: ['calc-taylor'],
      },
    ],
    whatWeAreSolvingFor:
      'Use either odd-function Maclaurin parity or the period-2 derivative cycle of $e^{\\pm x}$ to evaluate $f^{(10)}(0) = 0$ in 3 seconds.',
    requirements: [
      {
        id: 'q-5-4-req-1',
        label: '1. Apply the Odd-Function Parity Killer (or Maclaurin Coefficient Reading)',
        whatYouNeed:
          'Since $f(-x) = -f(x)$ is **Odd**, its Maclaurin series $x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\dots$ contains ONLY odd powers of $x$. Thus $[x^{10}]f(x) = 0$, forcing $f^{(10)}(0) = 10! \\cdot 0 = 0$.',
        formulaLatex:
          'f(-x) = -f(x) \\;(\\text{Odd}) \\implies [x^{2m}]f(x) = 0 \\implies f^{(2m)}(0) = 0 \\;\\;(\\text{here } 2m = 10)',
        tinyExample:
          'Every even derivative of $\\sinh x$ at $0$ is $0$: $f(0) = f^{(2)}(0) = \\dots = f^{(10)}(0) = 0$.',
        prereqNodeIds: ['calc-parity-mono', 'calc-taylor', 'calc-higher-deriv'],
      },
      {
        id: 'q-5-4-req-2',
        label: '2. Cross-Check With the Period-2 Exponential Derivative Cycle',
        whatYouNeed:
          'Differentiating $e^x$ stays $e^x$, while each derivative of $e^{-x}$ pulls out $(-1)$. Thus $f^{(n)}(x) = \\frac{e^x - (-1)^n e^{-x}}{2}$; plugging $n = 10$ (even) and $x = 0$ gives $\\frac{1 - 1}{2} = 0$.',
        formulaLatex:
          'f^{(n)}(x) = \\frac{e^x - (-1)^n e^{-x}}{2} \\implies f^{(10)}(0) = \\frac{e^0 - (+1)e^0}{2} = \\frac{1 - 1}{2} = 0',
        tinyExample:
          'Contrast odd order $n = 9$: $f^{(9)}(0) = \\frac{1 - (-1)}{2} = 1$ (explaining distractor Option B!).',
        prereqNodeIds: ['calc-higher-deriv', 'calc-exp-log'],
      },
    ],
    takeaways: [
      'For ANY high-order derivative $f^{(n)}(0)$ at the origin, ALWAYS check Even/Odd parity first — half the time the answer is instant $0$!',
      'Odd function $\\implies f^{(2m)}(0) = 0$ (all even orders vanish); Even function $\\implies f^{(2m+1)}(0) = 0$ (all odd orders vanish).',
      'Don’t confuse $f^{(n)}(0)$ with the series coefficient $c_n = \\frac{f^{(n)}(0)}{n!}$ (Option D trap $\\frac{1}{10!}$).',
    ],
  },

  // =========================================================================
  // CH 6 · Q16: GATE DA 2024 · Q.15 (q-6-3)
  // =========================================================================
  'q-6-3': {
    questionId: 'q-6-3',
    questionBreakdown: [
      {
        piece: '$f: \\mathbb{R} \\to \\mathbb{R}$ be a twice-differentiable function',
        meaning:
          'Both slope $f\'$ and curvature $f\'\'$ exist smoothly on $\\mathbb{R}$ (allowing Degree-2 Taylor expansion around $x^*$).',
        unpackNodeIds: ['calc-higher-deriv', 'calc-func-domain'],
      },
      {
        piece: '$f\'(x^*) = 0$ and $f\'\'(x^*) > 0$ at some point $x^* \\in \\mathbb{R}$',
        meaning:
          'Flat tangent ($f\' = 0$) with upward cup curvature ($f\'\' > 0$) promised **ONLY at the single point $x^*$** — NOT for all $x \\in \\mathbb{R}$!',
        unpackNodeIds: ['calc-second-deriv', 'calc-critical'],
      },
      {
        piece: 'then $x^*$ is NECESSARILY a:',
        meaning:
          'Pick the strongest classification guaranteed for EVERY function meeting this pointwise condition.',
        unpackNodeIds: ['calc-second-deriv'],
      },
    ],
    whatWeAreSolvingFor:
      'Apply the pointwise Second Derivative Test to identify $x^*$ as a local minimum, and disprove "global minimum" using a cubic counterexample.',
    requirements: [
      {
        id: 'q-6-3-req-1',
        label: '1. Prove Strict Local Minimum via Degree-2 Taylor / Second Derivative Test',
        whatYouNeed:
          'Near $x^*$, plugging $f\'(x^*) = 0$ into Taylor’s expansion gives $f(x^* + h) - f(x^*) \\approx \\frac{1}{2}f\'\'(x^*)h^2$. Since $h^2 > 0$ on both sides and $f\'\'(x^*) > 0$, $f(x) > f(x^*)$ in a small neighborhood around $x^*$.',
        formulaLatex:
          'f\'(x^*) = 0 \\;\\wedge\\; f\'\'(x^*) > 0 \\implies f(x^* + h) - f(x^*) = \\frac{1}{2}f\'\'(x^*)h^2 + o(h^2) > 0 \\;\\text{ (small } h \\neq 0\\text{)}',
        tinyExample:
          'Positive curvature ($+$) bends upward like a smiling cup $\\cup$ → strict **local minimum** (eliminating local max and saddle).',
        prereqNodeIds: ['calc-second-deriv', 'calc-taylor'],
      },
      {
        id: 'q-6-3-req-2',
        label: '2. Disprove "Global Minimum" (Option A) Because $f\'\' > 0$ Is Only Pointwise',
        whatYouNeed:
          'Because $f\'\'(x^*) > 0$ holds only AT $x^*$ (not globally for all $x \\in \\mathbb{R}$), the curve can bend downward elsewhere and drop below $f(x^*)$.',
        formulaLatex:
          'f(x) = x^3 - 3x: \\quad f\'(1) = 0,\\; f\'\'(1) = 6 > 0,\\; f(1) = -2 \\;\\text{ yet }\\; f(-10) = -970 < -2',
        tinyExample:
          '$x^3 - 3x$ has a local valley at $x^* = 1$ ($f\'\'(1) = 6 > 0$) while plunging to $-\\infty$ on the left — NOT a global minimum!',
        prereqNodeIds: ['calc-second-deriv', 'calc-convexity'],
      },
    ],
    takeaways: [
      'Pointwise Second Derivative Test ($f\'(x^*)=0, f\'\'(x^*)>0$ at ONE point) guarantees ONLY a **local** minimum — NEVER global!',
      'Upgrading from local min to unique global min requires global convexity ($f\'\'(x) \\ge 0$ for ALL $x \\in \\mathbb{R}$).',
      'Keep $f(x) = x^3 - 3x$ at $x^* = 1$ as your instant counterexample against pointwise-to-global MCQ traps.',
    ],
  },

  // =========================================================================
  // CH 6 · Q17: GATE DA 2024 · Q.50 (q-6-4)
  // =========================================================================
  'q-6-4': {
    questionId: 'q-6-4',
    questionBreakdown: [
      {
        piece: '$f(x) = \\frac{x^4}{4} - \\frac{2x^3}{3} - \\frac{3x^2}{2} + 1$',
        meaning:
          'A smooth quartic polynomial whose denominators $4, 3, 2$ are deliberately chosen to cancel cleanly when you differentiate!',
        unpackNodeIds: ['calc-derivative'],
      },
      {
        piece: '$x \\in \\mathbb{R}$',
        meaning:
          'Unbounded domain with $+\\frac{1}{4}x^4 \\to +\\infty$ at both ends — no boundary endpoints to check, so every local extremum sits at a stationary point $f\'(x) = 0$.',
        unpackNodeIds: ['calc-func-domain', 'calc-critical'],
      },
      {
        piece: '$x = 0, 3, -1$ is a point of local maximum / local minimum',
        meaning:
          'MSQ: classify each stationary point as a local peak or local valley — note you do NOT need to compute any $f(x)$ heights!',
        unpackNodeIds: ['calc-critical', 'calc-second-deriv'],
      },
    ],
    whatWeAreSolvingFor:
      'Differentiate $f(x)$, factor $f\'(x) = x(x - 3)(x + 1)$ to get the three stationary points $-1, 0, 3$, and classify each using $f\'\'(x)$ or a sign chart.',
    requirements: [
      {
        id: 'q-6-4-req-1',
        label: '1. Differentiate & Factor $f\'(x) = 0$ to Find All Stationary Points',
        whatYouNeed:
          'Differentiating cancels every fraction cleanly into a cubic that factors by pulling out $x$ and factoring the quadratic.',
        formulaLatex:
          'f\'(x) = x^3 - 2x^2 - 3x = x(x^2 - 2x - 3) = x(x - 3)(x + 1) = 0 \\implies x \\in \\{-1,\\; 0,\\; 3\\}',
        tinyExample:
          'Check roots in ascending order: $-1 < 0 < 3$ (all three are simple roots with multiplicity $1$).',
        prereqNodeIds: ['calc-critical', 'calc-derivative'],
      },
      {
        id: 'q-6-4-req-2',
        label: '2. Classify $-1, 0, 3$ via $f\'\'(x)$ (and Cross-Check With W-Shape Sign Chart)',
        whatYouNeed:
          'Evaluate $f\'\'(x) = 3x^2 - 4x - 3$ at each stationary point (or read the alternating sign chart `(-), (+), (-), (+)` of a positive quartic W-curve: Min $\\to$ Max $\\to$ Min).',
        formulaLatex:
          'f\'\'(-1) = +4 > 0 \\;(\\text{Min}),\\qquad f\'\'(0) = -3 < 0 \\;(\\text{Max}),\\qquad f\'\'(3) = +12 > 0 \\;(\\text{Min})',
        tinyExample:
          'Local max ONLY at $x = 0$ (Option A TRUE, D FALSE); local min at $x = 3$ and $x = -1$ (Option B TRUE, C FALSE).',
        prereqNodeIds: ['calc-second-deriv', 'calc-critical'],
      },
    ],
    takeaways: [
      'A positive quartic ($+c x^4$) with 3 distinct roots of $f\'(x) = 0$ ALWAYS forms a W-curve: **Min $\\to$ Max $\\to$ Min** from left to right!',
      'Don’t waste exam time plugging $x = -1, 0, 3$ back into $f(x)$ when options only ask for local max/min locations.',
      'Cross-check $f\'\'(x^*)$ signs against the 1D sign chart of $f\'(x)$ to prevent sign slips on negative roots like $x = -1$.',
    ],
  },

  // =========================================================================
  // CH 6 · Q18: GATE DA 2025 · Q.49 (q-6-5)
  // =========================================================================
  'q-6-5': {
    questionId: 'q-6-5',
    questionBreakdown: [
      {
        piece: '$f(x) = \\frac{x^3}{3} + \\frac{7}{2}x^2 + 10x + \\frac{133}{2}$',
        meaning:
          'A smooth cubic polynomial whose derivative $f\'(x) = x^2 + 7x + 10$ cleanly drops all fractions!',
        unpackNodeIds: ['calc-derivative', 'calc-continuity'],
      },
      {
        piece: 'closed interval $x \\in [-8, 0]$',
        meaning:
          'Both endpoints $x = -8$ and $x = 0$ are **INCLUDED** (`[ ]`) — global max/min CAN sit on the boundary walls instead of interior critical points!',
        unpackNodeIds: ['calc-intervals', 'calc-evt-closed'],
      },
      {
        piece: 'maximum / minimum value of $f(x)$ on $[-8, 0]$',
        meaning:
          'Options A, B, C ask about the **global** extrema of $f(x)$ on $[-8, 0]$ — compare BOTH endpoints $f(-8), f(0)$ against interior critical points!',
        unpackNodeIds: ['calc-evt-closed'],
      },
      {
        piece: 'The derivative $f\'(x)$ attains its minimum on $[-8, 0]$ at $x = -\\frac{7}{2}$',
        meaning:
          'READ THE TARGET CAREFULLY! Option D minimizes **$f\'(x)$** (NOT $f(x)$!) — treat $g(x) = f\'(x)$ as a new function and solve $g\'(x) = f\'\'(x) = 0$!',
        unpackNodeIds: ['calc-higher-deriv', 'calc-critical'],
      },
    ],
    whatWeAreSolvingFor:
      'Build the 4-point closed-interval candidate table ($x = -8, -5, -2, 0$) to find the true global max and min of $f(x)$ on $[-8, 0]$, and separately find the vertex of the parabola $f\'(x)$ for Option D.',
    requirements: [
      {
        id: 'q-6-5-req-1',
        label: '1. Find Interior Critical Points in $(-8, 0)$ via $f\'(x) = 0$',
        whatYouNeed:
          'Differentiate $f(x)$ and factor the quadratic to locate all interior suspects inside $(-8, 0)$.',
        formulaLatex:
          'f\'(x) = x^2 + 7x + 10 = (x + 5)(x + 2) = 0 \\implies x = -5,\\; x = -2 \\in (-8, 0)',
        tinyExample:
          'Interior local max sits at $x = -5$ and local min at $x = -2$ — but do NOT stop here on a closed interval!',
        prereqNodeIds: ['calc-critical', 'calc-derivative'],
      },
      {
        id: 'q-6-5-req-2',
        label: '2. Evaluate ALL 4 Candidates ($-8, -5, -2, 0$) to Beat the Boundary Trap',
        whatYouNeed:
          'By EVT on $[-8, 0]$, compare $f(x)$ at BOTH boundary walls ($-8, 0$) and both interior points ($-5, -2$). Both global extrema turn out to sit on the endpoints!',
        formulaLatex:
          'f(-8) = 39.83 \\;(\\text{Global Min}),\\quad f(-5) = 62.33,\\quad f(-2) = 57.83,\\quad f(0) = \\frac{133}{2} = 66.50 \\;(\\text{Global Max})',
        tinyExample:
          'Boundary $f(0) = 66.5$ beats interior peak $f(-5) = 62.33$ (Option A FALSE, C TRUE!); boundary $f(-8) = 39.83$ beats $f(-2) = 57.83$ (Option B FALSE!).',
        prereqNodeIds: ['calc-evt-closed', 'calc-intervals'],
      },
      {
        id: 'q-6-5-req-3',
        label: '3. Minimize the Derivative Function $g(x) = f\'(x)$ via $f\'\'(x) = 0$ (Option D)',
        whatYouNeed:
          'Option D switches target to $g(x) = f\'(x) = x^2 + 7x + 10$, an upward parabola ($g\'\' = 2 > 0$). Its unique global minimum sits at its vertex $g\'(x) = f\'\'(x) = 0$.',
        formulaLatex:
          'f\'\'(x) = 2x + 7 = 0 \\implies x = -\\frac{7}{2} = -3.5 \\in [-8, 0] \\quad (f\'\'\' = 2 > 0 \\implies \\text{unique min of } f\')',
        tinyExample:
          'Vertex of $ax^2 + bx + c$ is $-b/(2a) = -7/2 \\in [-8, 0]$ → Option D is TRUE!',
        prereqNodeIds: ['calc-higher-deriv', 'calc-critical'],
      },
    ],
    takeaways: [
      '#1 GATE Calculus Trap: On a closed interval $[a, b]$, ALWAYS evaluate BOTH boundary endpoints $f(a), f(b)$ alongside interior critical points — here BOTH global extrema sat on the walls!',
      'Read MSQ option subjects like a hawk: Options A–C ask about **$f(x)$**, while Option D asks about **$f\'(x)$** (minimized by $f\'\'(x) = 0$!).',
      'Check easy endpoints first: computing $f(0) = 133/2 = 66.5$ takes 1 second and immediately flags Option C.',
    ],
  },

  // =========================================================================
  // CH 6 · Q19: GATE DA 2025 · Q.51 (q-6-6)
  // =========================================================================
  'q-6-6': {
    questionId: 'q-6-6',
    questionBreakdown: [
      {
        piece: '$f: \\mathbb{R} \\to \\mathbb{R}$ be a twice-differentiable function',
        meaning:
          'Smooth everywhere on the **unbounded** open real line $(-\\infty, \\infty)$ — no endpoints and no kinks, so every local extremum MUST satisfy $f\'(x) = 0$.',
        unpackNodeIds: ['calc-func-domain', 'calc-higher-deriv'],
      },
      {
        piece: '$f\'\'(x) > 0$ for all $x \\in \\mathbb{R}$',
        meaning:
          'Strictly positive curvature EVERYWHERE on $\\mathbb{R}$ — meaning $f$ is **strictly convex** and its derivative $f\'(x)$ is **strictly increasing** across all of $\\mathbb{R}$!',
        unpackNodeIds: ['calc-convexity', 'calc-mvt'],
      },
      {
        piece: 'exactly one vs. at most one ... MUST be TRUE',
        meaning:
          'Watch the quantifiers! "Exactly one" demands existence (test $e^x$!), whereas "at most one" allows $0$ or $1$ solutions.',
        unpackNodeIds: ['calc-convexity'],
      },
    ],
    whatWeAreSolvingFor:
      'Use $f\'\'(x) > 0$ everywhere to show $f\'(x)$ is strictly increasing (forcing at most one stationary point / unique global min if one exists), and kill "exactly one global minimum" with $f(x) = e^x$.',
    requirements: [
      {
        id: 'q-6-6-req-1',
        label: '1. Translate $f\'\'(x) > 0$ Everywhere Into Strictly Increasing $f\'(x)$',
        whatYouNeed:
          'By MVT applied to $f\'$, $f\'\'(x) > 0 \\;\\forall x$ forces $f\'(x)$ to be strictly increasing on $\\mathbb{R}$. Hence $f\'(x) = 0$ can occur **at most once** (proving Option B, and since smooth local mins require $f\' = 0$, also Option C!).',
        formulaLatex:
          'f\'\'(x) > 0 \\;(\\forall x \\in \\mathbb{R}) \\implies f\' \\text{ strictly increasing} \\implies \\#\\{x : f\'(x) = 0\\} \\le 1',
        tinyExample:
          'If $f\'(x^*) = 0$, then $f\'(x) < 0$ for all $x < x^*$ and $f\'(x) > 0$ for all $x > x^*$, so $x^*$ is the **unique global min** (Option D TRUE!).',
        prereqNodeIds: ['calc-convexity', 'calc-mvt', 'calc-critical'],
      },
      {
        id: 'q-6-6-req-2',
        label: '2. Run the $e^x$ Counterexample Filter to Kill Existence Claims (Option A)',
        whatYouNeed:
          'Strict convexity on unbounded $\\mathbb{R}$ does NOT force $f\'(x)$ to ever cross $0$! Test $f(x) = e^x$: $f\'\'(x) = e^x > 0$ everywhere, yet $e^x$ decreases forever as $x \\to -\\infty$ with ZERO minima.',
        formulaLatex:
          'f(x) = e^x: \\quad f\'\'(x) = e^x > 0 \\;\\forall x \\in \\mathbb{R}, \\quad \\text{yet } \\min_{x \\in \\mathbb{R}} e^x \\text{ does NOT exist!}',
        tinyExample:
          'Dual filter $\\{x^2, e^x\\}$: Option A ("exactly one") dies on $e^x$; Options B, C, D survive BOTH $x^2$ and $e^x$!',
        prereqNodeIds: ['calc-convexity', 'calc-exp-log'],
      },
    ],
    takeaways: [
      'Always test strict-convexity ($f\'\' > 0$ on $\\mathbb{R}$) MSQ options against BOTH **$x^2$** (1 min) AND **$e^x$** (0 mins)!',
      'Quantifier rule: "at most one" ($0$ or $1$) and "if $f\'(x^*) = 0$ then unique global min" are TRUE; "exactly one / always exists" is FALSE without coercivity.',
      'Translating $f\'\' > 0$ into "$f\'$ is strictly increasing" makes every uniqueness property obvious in 5 seconds.',
    ],
  },

  // =========================================================================
  // CH 6 · Q20: GATE DA 2026 · Q.29 (q-6-7)
  // =========================================================================
  'q-6-7': {
    questionId: 'q-6-7',
    questionBreakdown: [
      {
        piece: '$f_w(x) = wx$ ... training example $(x, y) = (10.00,\\; 0.00)$',
        meaning:
          'The data point $(x, y) = (10, 0)$ is frozen while $w$ is the single scalar variable we optimize, giving prediction $f_w(10) = 10w$.',
        unpackNodeIds: ['calc-sgd', 'calc-func-domain'],
      },
      {
        piece: 'absolute error loss $L(w) = |f_w(x) - y|$',
        meaning:
          'WATCH THE LOSS TYPE! This is **$L_1$ / MAE** ($|wx - y|$), NOT squared error $(wx - y)^2$ — check the sign inside $|\\cdot|$ before differentiating!',
        unpackNodeIds: ['calc-sgd', 'calc-func-domain'],
      },
      {
        piece: 'learning rate $\\eta = 0.10$ ... initial weight $w_i = 10.00$',
        meaning:
          'Start at $w_i = 10.00$ and take one downhill SGD step $w_{\\text{new}} = w_i - \\eta L\'(w_i)$ with step size $0.10$.',
        unpackNodeIds: ['calc-sgd', 'calc-derivative'],
      },
    ],
    whatWeAreSolvingFor:
      'Plug $(x, y) = (10, 0)$ into $L(w) = |wx - y|$ to simplify $L(w) = 10w$ near $w_i = 10$, differentiate to get slope $+10$, and subtract $\\eta \\cdot 10$ from $w_i = 10$.',
    requirements: [
      {
        id: 'q-6-7-req-1',
        label: '1. Plug Numerical $(x, y)$ Into $L(w)$ First & Drop $|\\cdot|$ Using Sign at $w_i$',
        whatYouNeed:
          'Substitute $x = 10, y = 0$ immediately: $L(w) = |10w - 0| = 10|w|$. Near $w_i = 10 > 0$, $10w > 0$, so $L(w) = 10w$ with exact derivative $+10$.',
        formulaLatex:
          'L(w) = |10w - 0| = 10w \\;\\;(\\text{for } w > 0) \\implies \\left.\\frac{dL}{dw}\\right|_{w = 10} = +10.00',
        tinyExample:
          'Do NOT use the squared-error derivative $2x(wx - y) = 2000$ — absolute error $|wx - y|$ has constant slope $+x = 10$ whenever $wx > y$!',
        prereqNodeIds: ['calc-sgd', 'calc-func-domain', 'calc-derivative'],
      },
      {
        id: 'q-6-7-req-2',
        label: '2. Execute the 1-Step SGD Update With the Minus Sign',
        whatYouNeed:
          'Subtract $\\eta \\cdot L\'(w_i)$ from $w_i$ to step downhill, and verify that the loss actually drops from $L(10) = 100$ to $L(9) = 90$.',
        formulaLatex:
          'w_{\\text{new}} = w_i - \\eta \\left.\\frac{dL}{dw}\\right|_{w_i} = 10.00 - (0.10)(10.00) = 10.00 - 1.00 = 9.00',
        tinyExample:
          'Sanity check: $L(9) = |90 - 0| = 90 < 100 = L(10)$ ✓ (a wrong $+$ sign would give $11$ and raise loss to $110$!).',
        prereqNodeIds: ['calc-sgd'],
      },
    ],
    takeaways: [
      'Always plug the concrete sample $(x, y)$ into $L(w)$ BEFORE differentiating — it turns multivariable ML notation into a 5-second 1-variable derivative.',
      'Read the loss formula carefully: $L_1$ loss $|wx - y|$ has constant slope $\\pm x$ (away from $wx = y$), never $2x(wx - y)$!',
      'Always verify $L(w_{\\text{new}}) < L(w_i)$ after an SGD step to catch accidental plus-sign errors instantly.',
    ],
  },
}
