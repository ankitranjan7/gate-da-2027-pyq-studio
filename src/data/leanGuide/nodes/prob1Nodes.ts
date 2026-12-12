import type { LeanPrereqNode } from '../types'

/**
 * Probability Part 1 & 2 (Modules 2 & 3) prerequisite graph.
 * Every node is prefixed `p1-`, acyclic, and terminates at Level 0 (`dependsOn: []`)
 * or an existing Level 0 node in `prereqNodes.ts` (e.g., `set-notation`).
 */
export const PROB1_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'p1-sample-space': {
    id: 'p1-sample-space',
    level: 0,
    title: 'Sample Space (Ω), Events & Equally Likely Probability',
    symbol: '$\\Omega,\\; E \\subseteq \\Omega,\\; P(E) = \\frac{|E|}{|\\Omega|}$',
    definition:
      'The **sample space** $\\Omega$ is the complete set of all possible outcomes of a random experiment. An **event** $E$ is simply a subset of $\\Omega$. When every outcome in a finite $\\Omega$ is **uniformly (equally) likely**, the probability of $E$ is just the ratio of favorable outcomes to total outcomes.',
    formulaOrRules: [
      'Axioms for every event $E$: $0 \\le P(E) \\le 1$, $P(\\emptyset) = 0$, and $P(\\Omega) = 1$.',
      '**Uniform / Equally Likely Rule:** $P(E) = \\dfrac{|E|}{|\\Omega|}$ (where $|S|$ is the count of items in set $S$).',
      'Always lock down the exact denominator $|\\Omega|$ first — watch for restrictions like **"non-empty"** or **"non-negative"**!',
    ],
    miniExample:
      'Rolling one fair die has $\\Omega = \\{1,2,3,4,5,6\\}$ ($|\\Omega|=6$). For $E = \\{\\text{even}\\} = \\{2,4,6\\}$, $P(E) = \\frac{3}{6} = \\frac{1}{2}$.',
    dependsOn: [],
  },

  'p1-counting': {
    id: 'p1-counting',
    level: 0,
    title: 'Multiplication Rule & Factorial (n!)',
    symbol: '$a \\times b,\\; n! = n(n-1)\\cdots 1$',
    definition:
      'If a process happens in sequential stages where Stage 1 has $a$ options and (for every Stage-1 choice) Stage 2 has $b$ options, the total number of full outcomes is **$a \\times b$**. Multiplying shrinking counts from $n$ down to $1$ gives **$n$ factorial** ($n!$).',
    formulaOrRules: [
      '**Multiply** for "Stage 1 **AND** Stage 2"; **add** for non-overlapping "Case 1 **OR** Case 2".',
      '$n! = n \\times (n-1) \\times \\dots \\times 2 \\times 1$, with the universal convention **$0! = 1$**.',
      'Arranging $n$ distinct objects in a row has $n!$ possible orderings.',
    ],
    miniExample:
      '$3$ shirts and $4$ pants give $3 \\times 4 = 12$ outfits. Arranging $4$ distinct books on a shelf gives $4! = 4 \\times 3 \\times 2 \\times 1 = 24$ ways.',
    dependsOn: [],
  },

  'p1-complement': {
    id: 'p1-complement',
    level: 0,
    title: 'Complement Event (Aᶜ / Ā) & Complement Rule',
    symbol: '$|A| = |\\Omega| - |A^c|,\\; P(A) = 1 - P(A^c)$',
    definition:
      'The **complement** of event $A$ (written $A^c$ or $\\bar{A}$) is everything in the sample space $\\Omega$ where $A$ does **NOT** happen. Because $A$ and $A^c$ have zero overlap and together cover all of $\\Omega$, their probabilities always sum to $1$.',
    formulaOrRules: [
      '$P(A) + P(A^c) = 1 \\implies P(A) = 1 - P(A^c)$ and $|A| = |\\Omega| - |A^c|$.',
      '**Exam Trigger:** Whenever you see **"at least one"** or **"even product"**, flip immediately to the complement (**"none at all"** or **"all odd"**)!',
    ],
    miniExample:
      'If the probability of rain is $P(R) = 0.3$, the probability of no rain is $P(\\bar{R}) = 1 - 0.3 = 0.7$.',
    dependsOn: [],
  },

  'p1-mutually-exclusive': {
    id: 'p1-mutually-exclusive',
    level: 0,
    title: 'Mutually Exclusive (Disjoint) Events',
    symbol: '$A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$',
    definition:
      'Two events $A$ and $B$ are **mutually exclusive (disjoint)** if they **cannot happen at the same time** — their overlap $A \\cap B$ is empty ($\\emptyset$).',
    formulaOrRules: [
      'Disjoint means $A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$.',
      '**Classic Trap:** Mutually exclusive is NOT the same as independent! If $P(A)>0$ and $P(B)>0$ are disjoint, knowing $A$ occurred forces $P(B \\mid A) = 0 \\neq P(B)$ — they are maximally **dependent**.',
    ],
    miniExample:
      'On a single die roll, $A = \\{\\text{even}\\}$ and $B = \\{\\text{odd}\\}$ cannot both occur: $A \\cap B = \\emptyset$, so $P(A \\cap B) = 0$.',
    dependsOn: [],
  },

  'p1-rv': {
    id: 'p1-rv',
    level: 0,
    title: 'Random Variable (Discrete vs. Continuous)',
    symbol: '$X: \\Omega \\to \\mathbb{R}$',
    definition:
      'A **random variable** $X$ is a numerical label assigned to each random outcome (like the number of heads or the waiting time in minutes). **Discrete** RVs take isolated countable values (e.g., $0, 1, 2, \\dots$); **continuous** RVs take values across smooth real intervals (e.g., $[1, 3]$ or $[0, \\infty)$).',
    formulaOrRules: [
      'Capital $X$ = the random quantity itself; lowercase $x$ = one specific number it can take.',
      '**Key Split:** Discrete RVs place positive probability on single points ($P(X = a) > 0$ possible); continuous RVs place **zero** probability on any single point ($P(X = a) = 0$ always, so $<$ and $\\le$ give identical probabilities!).',
    ],
    miniExample:
      'Count of heads in $3$ flips ($X \\in \\{0,1,2,3\\}$) is **discrete**; exact time until a bulb fails ($T \\in [0, \\infty)$) is **continuous**.',
    dependsOn: [],
  },

  'p1-bernoulli': {
    id: 'p1-bernoulli',
    level: 0,
    title: 'Bernoulli Trial & Indicator Variable',
    symbol: '$X \\sim \\text{Bernoulli}(p),\\; X \\in \\{0, 1\\}$',
    definition:
      'A **Bernoulli($p$)** random variable models a single **yes/no trial** that outputs **$1$ (success)** with probability $p$ and **$0$ (failure)** with probability $1 - p$.',
    formulaOrRules: [
      '$P(X = 1) = p$ and $P(X = 0) = 1 - p$.',
      'Mean: $E[X] = 1 \\cdot p + 0 \\cdot (1-p) = p$.',
      'Variance: $\\text{Var}(X) = p(1 - p)$ (since $X^2 = X$ for $X \\in \\{0, 1\\}$).',
    ],
    miniExample:
      'Drawing a black ball from an urn of $10$ black and $5$ white balls is $\\text{Bernoulli}(p = \\frac{10}{15} = \\frac{2}{3})$ with mean $\\frac{2}{3}$.',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
  'p1-subsets': {
    id: 'p1-subsets',
    level: 1,
    title: 'Power Set & Non-Empty Subset Count',
    symbol: '$|\\mathcal{P}(S)| = 2^n,\\; \\text{non-empty} = 2^n - 1$',
    definition:
      'To build any subset of an $n$-element set $S$, each element independently chooses **IN** or **OUT** ($2$ choices per element). Multiplying gives $2^n$ total subsets — which ALWAYS includes the empty set $\\emptyset$.',
    formulaOrRules: [
      'Total subsets of a set of size $n$: $2^n$.',
      '**Non-empty subsets** (excluding $\\emptyset$): **$2^n - 1$** — never forget to subtract $1$ when the stem says "non-empty"!',
      'Subsets chosen strictly from a sub-pool of size $m$: $2^m$ total, or $2^m - 1$ non-empty.',
    ],
    miniExample:
      'For $S = \\{1, 2\\}$ ($n=2$): $2^2 = 4$ subsets ($\\emptyset, \\{1\\}, \\{2\\}, \\{1,2\\}$) and $2^2 - 1 = 3$ non-empty subsets.',
    dependsOn: ['p1-counting', 'set-notation'],
  },

  'p1-combinations': {
    id: 'p1-combinations',
    level: 1,
    title: 'Permutations P(n, r) & Combinations C(n, r)',
    symbol: '$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$',
    definition:
      'A **permutation** counts **ordered** selections of $r$ distinct items from $n$. A **combination** $\\binom{n}{r}$ (read "$n$ choose $r$") counts **unordered** teams/subsets of size $r$ by dividing out the $r!$ internal shuffles.',
    formulaOrRules: [
      'Ordered: $P(n, r) = \\dfrac{n!}{(n-r)!}$. Unordered: $\\binom{n}{r} = \\dfrac{n!}{r!(n-r)!}$.',
      'Symmetry & edge cases: $\\binom{n}{r} = \\binom{n}{n-r}$, $\\binom{n}{0} = \\binom{n}{n} = 1$, $\\binom{n}{1} = n$.',
      '**Order Test:** If swapping two chosen elements gives the SAME outcome, use $\\binom{n}{r}$.',
    ],
    miniExample:
      'Choosing $2$ elements out of $4$ to swap together: $\\binom{4}{2} = \\frac{4 \\times 3}{2 \\times 1} = 6$ unordered pairs.',
    dependsOn: ['p1-counting'],
  },

  'p1-bijection-cycles': {
    id: 'p1-bijection-cycles',
    level: 1,
    title: 'Bijections, Permutations & Disjoint Cycles',
    symbol: '$f: \\{1,\\dots,n\\} \\to \\{1,\\dots,n\\}$',
    definition:
      'A **bijection** on a finite set $\\{1, \\dots, n\\}$ is a one-to-one, onto mapping — literally a **permutation** (rearrangement) of the $n$ elements. Tracing $a \\to f(a) \\to f(f(a)) \\to \\dots$ splits EVERY permutation into non-overlapping closed loops (**disjoint cycles**).',
    formulaOrRules: [
      'Total bijections on $n$ elements $= n!$ (e.g., $4! = 24$).',
      '**1-cycle (fixed point):** $f(a) = a$ (stays put).',
      '**2-cycle (swap / transposition):** $f(a) = b$ and $f(b) = a$ ($a \\neq b$).',
      'Applying a cycle of length $L$ twice returns every element to its start **if and only if** $L$ divides $2$ (i.e., $L = 1$ or $L = 2$).',
    ],
    miniExample:
      'On $\\{1,2,3\\}$, the bijection $f(1)=2, f(2)=1, f(3)=3$ decomposes into one $2$-cycle $(1\\,2)$ and one fixed point $(3)$.',
    dependsOn: ['p1-counting'],
  },

  'p1-demorgan': {
    id: 'p1-demorgan',
    level: 1,
    title: "De Morgan's Laws for Events",
    symbol: '$\\left(\\bigcup A_i\\right)^c = \\bigcap A_i^c$',
    definition:
      "**De Morgan's Laws** flip unions ($\\cup$, OR) into intersections ($\\cap$, AND) when you take a complement: saying **\"NOT (at least one event happened)\"** is identical to saying **\"EVERY single event failed.\"**",
    formulaOrRules: [
      '$\\left(\\bigcup_{i=1}^n A_i\\right)^c = \\bigcap_{i=1}^n A_i^c$ ("NOT at least one" $\\iff$ "all fail").',
      '$\\left(\\bigcap_{i=1}^n A_i\\right)^c = \\bigcup_{i=1}^n A_i^c$ ("NOT all succeed" $\\iff$ "at least one fails").',
      'Turning a messy union into an intersection lets you multiply probabilities immediately when trials are independent!',
    ],
    miniExample:
      'Negating "at least one of $3$ rolls is a $6$" gives "roll 1 is NOT $6$ **AND** roll 2 is NOT $6$ **AND** roll 3 is NOT $6$."',
    dependsOn: ['p1-complement', 'set-notation'],
  },

  'p1-cond-prob': {
    id: 'p1-cond-prob',
    level: 1,
    title: 'Conditional Probability P(A | B) & Product Rule',
    symbol: '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$',
    definition:
      'The **conditional probability** $P(A \\mid B)$ (read "$P$ of $A$ **given** $B$") shrinks the universe from $\\Omega$ down to just the outcomes where $B$ occurred, and asks what fraction of $B$ also belongs to $A$.',
    formulaOrRules: [
      'Definition (for $P(B) > 0$): $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$.',
      '**Product Rule (rearranged):** $P(A \\cap B) = P(A \\mid B)\\,P(B) = P(B \\mid A)\\,P(A)$.',
      '**Direction Warning:** $P(A \\mid B)$ and $P(B \\mid A)$ are generally DIFFERENT (e.g., $P(+ \\mid \\text{sick}) \\neq P(\\text{sick} \\mid +)$)!',
    ],
    miniExample:
      'Given a fair die roll is even ($B = \\{2,4,6\\}$), the chance it is $2$ ($A = \\{2\\}$) is $P(A \\mid B) = \\frac{1/6}{3/6} = \\frac{1}{3}$.',
    dependsOn: ['p1-sample-space', 'set-notation'],
  },

  'p1-indep': {
    id: 'p1-indep',
    level: 1,
    title: 'Independent Events & Independent Random Variables',
    symbol: '$A \\perp B \\iff P(A \\cap B) = P(A)\\,P(B)$',
    definition:
      'Two events $A$ and $B$ are **independent** ($A \\perp B$) when learning that $B$ happened does not change the probability of $A$ at all ($P(A \\mid B) = P(A)$). Equivalently, their joint probability simply **multiplies**.',
    formulaOrRules: [
      'Events: $A \\perp B \\iff P(A \\cap B) = P(A)\\,P(B)$. For mutually independent $A_1,\\dots,A_n$: $P(\\bigcap A_i) = \\prod P(A_i)$.',
      'If $A \\perp B$, then complements $A^c$ and $B^c$ are also independent!',
      'Continuous RVs $X \\perp Y$: joint PDF factors into marginals, $f_{X,Y}(x, y) = f_X(x)\\,f_Y(y)$.',
      '**Watch Out:** Independent trials (like $3$ fair coin flips) can still produce **dependent** events (like "$\\ge 2$ heads" and "$\\ge 2$ tails")!',
    ],
    miniExample:
      'Two fair die rolls are independent: $P(\\text{roll 1} \\neq 1 \\text{ AND roll 2} \\neq 1) = \\frac{5}{6} \\times \\frac{5}{6} = \\frac{25}{36}$.',
    dependsOn: ['p1-sample-space', 'p1-mutually-exclusive'],
  },

  'p1-pmf': {
    id: 'p1-pmf',
    level: 1,
    title: 'Probability Mass Function (PMF)',
    symbol: '$p_X(x) = P(X = x),\\; \\sum_x p_X(x) = 1$',
    definition:
      'For a **discrete** random variable $X$, the **PMF** $p_X(x) = P(X = x)$ gives the exact probability weight sitting at each allowed value $x$.',
    formulaOrRules: [
      'Two axioms: $p_X(x) \\ge 0$ for every $x$, and $\\sum_x p_X(x) = 1$ (total weight $= 1$).',
      'Range probability: $P(a \\le X \\le b) = \\sum_{a \\le x \\le b} p_X(x)$ — endpoints matter for discrete RVs!',
    ],
    miniExample:
      'For $X =$ Heads in $2$ fair flips: $p_X(0) = 0.25,\\; p_X(1) = 0.50,\\; p_X(2) = 0.25$ (sum $= 1$).',
    dependsOn: ['p1-rv', 'p1-sample-space'],
  },

  'p1-pdf': {
    id: 'p1-pdf',
    level: 1,
    title: 'Probability Density Function (PDF) & Continuous Area',
    symbol: '$P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx$',
    definition:
      'For a **continuous** random variable $X$, the **PDF** $f_X(x)$ is the height of the density curve; **probability equals the area under $f_X(x)$**, NOT the point value $f_X(x)$ itself.',
    formulaOrRules: [
      'Valid PDF rules: $f_X(x) \\ge 0$ everywhere and $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$.',
      'Because a single point has width $0$, $P(X = a) = 0$ — so $P(a < X < b) = P(a \\le X \\le b)$ always!',
      'Relation to CDF: $f_X(x) = F_X\'(x)$ wherever $F_X$ is differentiable, and $F_X(x) = \\int_{-\\infty}^{x} f_X(t)\\,dt$.',
    ],
    miniExample:
      'For $f_X(x) = \\frac{1}{2}$ on $[0, 2]$, $P(0.5 \\le X \\le 1.5) = \\int_{0.5}^{1.5} \\frac{1}{2}\\,dx = 0.5$ (and $P(X = 1) = 0$).',
    dependsOn: ['p1-rv', 'p1-sample-space'],
  },

  'p1-cdf': {
    id: 'p1-cdf',
    level: 1,
    title: 'Cumulative Distribution Function (CDF)',
    symbol: '$F_X(x) = P(X \\le x)$',
    definition:
      'The **CDF** $F_X(x) = P(X \\le x)$ tracks the **running total probability** accumulated at or to the left of $x$. It is defined for EVERY random variable (discrete, continuous, or mixed).',
    formulaOrRules: [
      '**4 Universal CDF Axioms:** (1) Non-decreasing ($a < b \\implies F(a) \\le F(b)$), (2) Right-continuous ($F(a^+) = F(a)$), (3) $\\lim_{x \\to -\\infty} F(x) = 0$, (4) $\\lim_{x \\to +\\infty} F(x) = 1$.',
      'Interval formula: $P(a < X \\le b) = F_X(b) - F_X(a)$. For **continuous** RVs (zero point mass), $P(a \\le X \\le b) = F_X(b) - F_X(a)$ directly!',
      'Tail / survival shortcut: $P(X > x) = 1 - F_X(x)$.',
    ],
    miniExample:
      'If a continuous RV has $F_X(x) = x$ on $[0, 1]$, then $P(0.2 \\le X \\le 0.7) = F_X(0.7) - F_X(0.2) = 0.5$ — no integral needed!',
    dependsOn: ['p1-rv', 'p1-sample-space'],
  },

  'p1-expectation': {
    id: 'p1-expectation',
    level: 1,
    title: 'Expectation (Mean) E[X] & Symmetry Zero Rule',
    symbol: '$E[X] = \\sum x p_X(x) \\;\\text{ or }\\; \\int x f_X(x)\\,dx$',
    definition:
      'The **expected value (mean)** $E[X]$ is the probability-weighted long-run average (center of mass) of $X$. For any function $g(X)$, LOTUS computes $E[g(X)]$ directly by summing/integrating $g(x)$ against $X$’s PMF/PDF.',
    formulaOrRules: [
      'Discrete: $E[X] = \\sum_x x\\,p_X(x)$. Continuous: $E[X] = \\int_{-\\infty}^{\\infty} x\\,f_X(x)\\,dx$.',
      '**LOTUS:** $E[g(X)] = \\int_{-\\infty}^{\\infty} g(x)\\,f_X(x)\\,dx$ (no need to derive the PDF of $g(X)$!).',
      '**Odd-Symmetry Shortcut:** If $f_X(x)$ is symmetric around $0$ (like $\\text{Uniform}(-1, 1)$ or $\\mathcal{N}(0, 1)$), EVERY odd moment vanishes immediately: $E[X] = E[X^3] = 0$!',
    ],
    miniExample:
      'For $X \\sim \\text{Uniform}(-1, 1)$, $f_X(x) = \\frac{1}{2}$ is symmetric around $0$, so $E[X] = 0$ and $E[X^3] = \\int_{-1}^1 \\frac{x^3}{2}\\,dx = 0$.',
    dependsOn: ['p1-pmf', 'p1-pdf'],
  },

  'p1-linearity-exp': {
    id: 'p1-linearity-exp',
    level: 1,
    title: 'Linearity of Expectation',
    symbol: '$E[aX + bY + c] = aE[X] + bE[Y] + c$',
    definition:
      'Expectation pulls constants out and splits cleanly across sums — and miraculously, **it ALWAYS holds even if $X$ and $Y$ are dependent!**',
    formulaOrRules: [
      'For any constants $a, b, c$: $E[aX + b] = aE[X] + b$.',
      'For any sum of variables: $E\\left[\\sum_{i=1}^n X_i\\right] = \\sum_{i=1}^n E[X_i]$ (independence NOT required!).',
      'Decomposing a count into $0/1$ indicators $S = I_1 + \\dots + I_n$ instantly gives $E[S] = \\sum P(I_i = 1)$.',
    ],
    miniExample:
      'If $E[Z] = 0$ and $X = aZ + b$, then $E[X] = aE[Z] + b = 0 + b = b$ immediately.',
    dependsOn: ['p1-expectation'],
  },

  'p1-variance': {
    id: 'p1-variance',
    level: 1,
    title: 'Variance Var(X) & Affine Scaling Law',
    symbol: '$\\text{Var}(X) = E[X^2] - (E[X])^2,\\; \\text{Var}(aX+b) = a^2\\text{Var}(X)$',
    definition:
      '**Variance** $\\text{Var}(X) = E[(X - E[X])^2] \\ge 0$ measures the average squared spread of $X$ around its mean. Standard deviation is $\\sigma_X = \\sqrt{\\text{Var}(X)}$.',
    formulaOrRules: [
      '**Shortcut formula:** $\\text{Var}(X) = E[X^2] - (E[X])^2 \\implies E[X^2] = \\text{Var}(X) + (E[X])^2$.',
      '**Affine scaling:** $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ — adding $+b$ changes variance by **$0$**, and scaling by $a$ squares **$a$** (erasing the sign of $a$!).',
      'For **independent** RVs: $\\text{Var}(X_1 + \\dots + X_n) = \\sum_{i=1}^n \\text{Var}(X_i)$.',
    ],
    miniExample:
      'If $\\text{Var}(Z) = 1$ and $X = -2Z + 1$, then $\\text{Var}(X) = (-2)^2(1) = 4$ (note $+1$ vanishes and $-2$ squares to $+4$).',
    dependsOn: ['p1-expectation', 'p1-linearity-exp'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED TOOLS & DISTRIBUTIONS
  // =========================================================================
  'p1-stars-bars': {
    id: 'p1-stars-bars',
    level: 2,
    title: 'Stars-and-Bars (Integer Equation Solutions)',
    symbol: '$\\binom{n+k-1}{k-1} \\;\\text{ vs. }\\; \\binom{n-1}{k-1}$',
    definition:
      '**Stars-and-Bars** counts ordered integer tuples $(n_1, \\dots, n_k)$ summing to $n$ by arranging $n$ identical stars (`*`) and **$k - 1$ divider bars** (`|`) in a line.',
    formulaOrRules: [
      '**Non-negative ($n_i \\ge 0$):** Choose $k-1$ bar slots out of $n + k - 1$ total slots $\\implies \\binom{n + k - 1}{k - 1}$.',
      '**Strictly positive ($n_i \\ge 1$):** Pre-give $1$ star to each of the $k$ bins ($m_i = n_i - 1 \\ge 0$, sum $= n - k$) $\\implies \\binom{(n-k)+k-1}{k-1} = \\binom{n - 1}{k - 1}$.',
      '**Fatal Trap:** $k$ bins ALWAYS use **$k - 1$** bars (never $k$!).',
    ],
    miniExample:
      'Solutions to $n_1 + n_2 + n_3 = 5$: non-negative $= \\binom{5+3-1}{3-1} = \\binom{7}{2} = 21$; positive $= \\binom{5-1}{3-1} = \\binom{4}{2} = 6$.',
    dependsOn: ['p1-combinations'],
  },

  'p1-involutions': {
    id: 'p1-involutions',
    level: 2,
    title: 'Involutions (f(f(n)) = n) & Involution Recurrence',
    symbol: '$I_n = I_{n-1} + (n-1)I_{n-2}$',
    definition:
      'An **involution** is a bijection satisfying $f(f(n)) = n$ for all $n$ (it is its own inverse). In cycle form, it can ONLY consist of **fixed points ($1$-cycles)** and disjoint **mutual swaps ($2$-cycles)**.',
    formulaOrRules: [
      '**Case-by-case count:** Sum over $k = 0, 1, \\dots, \\lfloor n/2 \\rfloor$ disjoint $2$-cycles; when picking $k$ pairs sequentially, **divide by $k!$** so pair order is not double-counted!',
      '**Fast Recurrence:** Element $n$ either stays fixed ($I_{n-1}$ ways) or swaps with one of $n-1$ others ($(n-1)I_{n-2}$ ways): $I_n = I_{n-1} + (n-1)I_{n-2}$ with $I_0 = 1, I_1 = 1$.',
      'Quick values: $I_1 = 1,\\; I_2 = 2,\\; I_3 = 4,\\; I_4 = 10,\\; I_5 = 26$.',
    ],
    miniExample:
      'On $\\{1,2,3\\}$: identity ($1$) + single swaps $\\binom{3}{2} = 3$ gives $I_3 = 4$; check recurrence: $I_3 = I_2 + 2I_1 = 2 + 2(1) = 4$.',
    dependsOn: ['p1-bijection-cycles', 'p1-combinations'],
  },

  'p1-total-prob': {
    id: 'p1-total-prob',
    level: 2,
    title: 'Law of Total Probability (Case Splitting)',
    symbol: '$P(B) = \\sum_i P(B \\mid A_i)\\,P(A_i)$',
    definition:
      'When an event $B$ is hard to compute directly, slice the universe into mutually exclusive, exhaustive cases $A_1, \\dots, A_k$ (often just $A$ and $\\bar{A}$), compute $B$ inside each case, and take the **probability-weighted sum**.',
    formulaOrRules: [
      'Two-case partition ($A, \\bar{A}$): $P(B) = P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})$.',
      'Each term $P(B \\mid A_i)\\,P(A_i) = P(A_i \\cap B)$ is the joint probability of one tree branch.',
      '**Hinge Trick:** When two random sums share one overlapping variable $H$, split on all values of $H$ via Total Probability!',
    ],
    miniExample:
      'If $P(T)=0.4, P(\\bar{T})=0.6$ and $P(S\\mid T)=0.3, P(S\\mid \\bar{T})=0.6$, then $P(S) = 0.3(0.4) + 0.6(0.6) = 0.12 + 0.36 = 0.48$.',
    dependsOn: ['p1-cond-prob', 'p1-mutually-exclusive', 'p1-complement'],
  },

  'p1-bayes': {
    id: 'p1-bayes',
    level: 2,
    title: "Bayes' Theorem (Reversing Conditioning)",
    symbol: '$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})}$',
    definition:
      "**Bayes' Theorem** flips a known forward likelihood $P(\\text{evidence} \\mid \\text{cause})$ into the reverse **posterior** $P(\\text{cause} \\mid \\text{evidence})$: take the target branch's joint weight and divide by the sum of all branches that produce the evidence.",
    formulaOrRules: [
      'Formula: $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{P(B \\mid A)\\,P(A)}{P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})}$.',
      '**Medical mapping:** Prevalence $= P(D)$; Sensitivity (TPR) $= P(+ \\mid D)$; False Positive Rate (FPR) $= P(+ \\mid \\bar{D})$; Positive Predictive Value $= P(D \\mid +)$.',
      '**Unnormalized Weight Shortcut:** Compute $w_1 = P(B\\mid A)P(A)$ and $w_2 = P(B\\mid \\bar{A})P(\\bar{A})$, then answer $= \\dfrac{w_1}{w_1 + w_2}$.',
    ],
    miniExample:
      'With weights $w_T = 0.12$ and $w_{\\bar{T}} = 0.36$, Bayes gives $P(T \\mid S) = \\frac{0.12}{0.12 + 0.36} = \\frac{1}{4} = 0.25$.',
    dependsOn: ['p1-cond-prob', 'p1-total-prob'],
  },

  'p1-map-error': {
    id: 'p1-map-error',
    level: 2,
    title: 'MAP / Bayes Classifier & Posterior Misclassification Error',
    symbol: '$P(\\text{error} \\mid x) = 1 - \\max_i P(C_i \\mid x)$',
    definition:
      'Given an observation $x$, a **Bayes / Naive Bayes (MAP)** classifier predicts the class $C_i$ with the **highest posterior probability** $P(C_i \\mid x)$. An error occurs whenever the true class is NOT the predicted class.',
    formulaOrRules: [
      'Compute joint weights $w_i = P(C_i)\\,P(x \\mid C_i)$ and normalize: $P(C_i \\mid x) = \\dfrac{w_i}{\\sum_j w_j}$.',
      'For **2 classes**, the classifier picks the larger posterior, so misclassification probability is the **smaller** posterior: $P(\\text{error} \\mid x) = \\min(P(C_1 \\mid x),\\, P(C_2 \\mid x)) = \\dfrac{\\min(w_1, w_2)}{w_1 + w_2}$.',
      '**Sanity Bound:** For $2$ classes, posterior error MUST lie in $[0,\\; 0.50]$!',
    ],
    miniExample:
      'If $w_1 = 3/12$ and $w_2 = 2/12$, posteriors are $3/5 = 0.60$ and $2/5 = 0.40$; classifier picks $C_1$, so error $= 0.40$.',
    dependsOn: ['p1-bayes', 'p1-complement'],
  },

  'p1-cond-indep': {
    id: 'p1-cond-indep',
    level: 2,
    title: 'Conditional Independence (A ⊥ B | C)',
    symbol: '$P(A, B \\mid C) = P(A \\mid C)\\,P(B \\mid C)$',
    definition:
      'Two events or variables $A$ and $B$ are **conditionally independent given $C$** ($A \\perp B \\mid C$) when, **once $C$ is fixed**, $A$ and $B$ carry no further information about each other and their conditional probabilities multiply.',
    formulaOrRules: [
      'Exact test: $A \\perp B \\mid C \\iff P(A, B \\mid C) = P(A \\mid C)\\,P(B \\mid C) \\iff P(A \\mid B, C) = P(A \\mid C)$.',
      '**Grid / Hinge Power Move:** Two sums sharing one cell $H$ are NOT independent marginally, yet become **conditionally independent** once you fix $H$!',
      '**Non-Implication:** Marginal independence ($A \\perp B$) neither implies nor is implied by conditional independence ($A \\perp B \\mid C$).',
    ],
    miniExample:
      'If Row 2 and Col 3 of an i.i.d. binary matrix intersect only at cell $A_{2,3}$, fixing $A_{2,3} = 1$ makes the remaining $4$ row cells and $4$ column cells completely independent!',
    dependsOn: ['p1-cond-prob', 'p1-indep'],
  },

  'p1-bayes-net-collider': {
    id: 'p1-bayes-net-collider',
    level: 2,
    title: 'Bayesian Network Factorization: Chains, Forks & Colliders',
    symbol: '$U \\to W \\leftarrow V \\implies U \\perp V,\\; U \\not\\perp V \\mid W$',
    definition:
      'A **Bayesian Network** writes a joint distribution as $\\prod_i P(X_i \\mid \\text{Parents}(X_i))$, drawing directed arrows $\\text{parents} \\to \\text{child}$. How conditioning on a middle node $W$ behaves depends on which of the 3 basic triples $W$ sits in.',
    formulaOrRules: [
      '**Chain ($U \\to W \\to X$):** Conditioning on $W$ **blocks** the path $\\implies U \\perp X \\mid W$ is TRUE.',
      '**Fork ($X \\leftarrow W \\to Y$):** Conditioning on common cause $W$ **blocks** the path $\\implies X \\perp Y \\mid W$ is TRUE.',
      '**Collider / V-structure ($U \\to W \\leftarrow V$):** Parents are marginally independent ($U \\perp V$ is TRUE), YET conditioning on common child $W$ **OPENS** the path ("explaining away") $\\implies U \\perp V \\mid W$ is **FALSE**!',
    ],
    miniExample:
      'Let $U, V \\stackrel{\\text{iid}}{\\sim} \\text{Bernoulli}(0.5)$ and $W = U + V$. Marginally $U \\perp V$, yet given $W = 1$, knowing $U = 1$ forces $V = 0$ — dependent!',
    dependsOn: ['p1-cond-indep', 'p1-indep'],
  },

  'p1-binomial': {
    id: 'p1-binomial',
    level: 2,
    title: 'Binomial Distribution Bin(n, p)',
    symbol: '$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$',
    definition:
      'A **Binomial($n, p$)** random variable counts total successes across **$n$ independent $\\text{Bernoulli}(p)$ trials** (e.g., draws **with replacement**). It is literally a sum of $n$ independent $0/1$ indicators: $X = I_1 + \\dots + I_n$.',
    formulaOrRules: [
      'PMF ($k = 0, 1, \\dots, n$): $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.',
      'Mean & Variance: **$E[X] = np$** and **$\\text{Var}(X) = np(1 - p)$**.',
      'Special case $p = 0.5$: $P(X = k) = \\dfrac{\\binom{n}{k}}{2^n}$.',
    ],
    miniExample:
      'In $4$ independent fair coin flips ($n=4, p=0.5$), $P(X = 2) = \\frac{\\binom{4}{2}}{2^4} = \\frac{6}{16} = \\frac{3}{8}$, and $E[X] = 4(0.5) = 2$.',
    dependsOn: ['p1-bernoulli', 'p1-combinations', 'p1-indep', 'p1-pmf'],
  },

  'p1-poisson': {
    id: 'p1-poisson',
    level: 2,
    title: 'Poisson Distribution Poisson(λ) & Additivity',
    symbol: '$P(K = k) = \\frac{e^{-\\lambda} \\lambda^k}{k!},\\; E[K] = \\text{Var}(K) = \\lambda$',
    definition:
      'The **Poisson($\\lambda$)** distribution models the count $K \\in \\{0, 1, 2, \\dots\\}$ of rare, independent events occurring at average rate $\\lambda > 0$. Its signature property is that **mean equals variance**.',
    formulaOrRules: [
      'PMF ($k = 0, 1, 2, \\dots$): $P(K = k) = \\dfrac{e^{-\\lambda} \\lambda^k}{k!}$ (sums to $1$ because $\\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!} = e^\\lambda$).',
      '**Signature Moments:** $E[K] = \\lambda$ AND $\\text{Var}(K) = \\lambda$ (so $E[K^2] = \\lambda + \\lambda^2$).',
      '**Additivity:** If $X_1, \\dots, X_n \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$, then $S_n = \\sum_{i=1}^n X_i \\sim \\text{Poisson}(n)$!',
    ],
    miniExample:
      'For $K \\sim \\text{Poisson}(2)$, $E[K] = \\text{Var}(K) = 2$, and $P(K = 0) = e^{-2}$, $P(K = 1) = 2e^{-2}$.',
    dependsOn: ['p1-pmf', 'p1-expectation', 'p1-variance'],
  },

  'p1-geom': {
    id: 'p1-geom',
    level: 2,
    title: 'Geometric Distribution Geom(p)',
    symbol: '$P(X = k) = (1-p)^{k-1} p,\\; E[X] = \\frac{1}{p}$',
    definition:
      'The **Geometric($p$)** distribution counts how many independent $\\text{Bernoulli}(p)$ trials it takes until the **very first success**. It is the unique discrete **memoryless** distribution.',
    formulaOrRules: [
      '1-based support ($k = 1, 2, \\dots$ total trials): $P(X = k) = (1-p)^{k-1}p$, $E[X] = \\dfrac{1}{p}$, $\\text{Var}(X) = \\dfrac{1-p}{p^2}$.',
      '0-based support ($\\ell = 0, 1, \\dots$ failures before success): $E[Y] = \\dfrac{1-p}{p} = \\dfrac{1}{p} - 1$.',
      'Tail & memorylessness: $P(X > t) = (1-p)^t$ and $P(X > s + t \\mid X > s) = P(X > t)$.',
    ],
    miniExample:
      'Rolling a fair die until the first $6$ ($p = 1/6$) takes an average of $E[X] = 1 / (1/6) = 6$ rolls.',
    dependsOn: ['p1-bernoulli', 'p1-indep', 'p1-pmf'],
  },

  'p1-discrete-cdf-jump': {
    id: 'p1-discrete-cdf-jump',
    level: 2,
    title: 'Discrete CDF Staircase & Jump Discontinuity',
    symbol: '$P(X = a) = F_X(a) - F_X(a^-)$',
    definition:
      'Because a discrete RV puts positive weight $p_i > 0$ at each support point $x_i$, its CDF $F_X(x) = P(X \\le x)$ is a **flat right-continuous staircase** that leaps vertically upward by exact height $P(X = x_i)$ at every $x_i$.',
    formulaOrRules: [
      'Left-hand limit $F_X(a^-) = \\lim_{t \\to a^-} F_X(t) = P(X < a)$ excludes $a$; $F_X(a) = P(X \\le a)$ includes $a$.',
      '**Jump Identity:** $F_X(a) - F_X(a^-) = P(X = a)$. Thus $F_X$ has a **jump discontinuity** at every point where $P(X = a) > 0$ (and is NEVER continuous on $\\mathbb{R}$ for a discrete RV!).',
      'Between support points, $F_X$ stays completely flat.',
    ],
    miniExample:
      'For a fair coin $X \\in \\{0, 1\\}$: $F(0^-) = 0$ while $F(0) = 0.5$ (jump $= 0.5$); $F(1^-) = 0.5$ while $F(1) = 1$ (jump $= 0.5$).',
    dependsOn: ['p1-cdf', 'p1-pmf'],
  },

  'p1-uniform': {
    id: 'p1-uniform',
    level: 2,
    title: 'Continuous Uniform Distribution Uniform(a, b)',
    symbol: '$f_X(x) = \\frac{1}{b-a},\\; E[X] = \\frac{a+b}{2},\\; \\text{Var}(X) = \\frac{(b-a)^2}{12}$',
    definition:
      '$X \\sim \\text{Uniform}(a, b)$ spreads probability **completely flat** across the interval $[a, b]$: every sub-interval of equal width gets the exact same probability.',
    formulaOrRules: [
      'PDF: $f_X(x) = \\dfrac{1}{b - a}$ for $a \\le x \\le b$ ($0$ outside).',
      'CDF: $F_X(x) = \\dfrac{x - a}{b - a}$ on $[a, b]$ — a straight ramp from $(a, 0)$ to $(b, 1)$!',
      'Mean & Median: both equal the midpoint $\\dfrac{a + b}{2}$. Variance: $\\dfrac{(b - a)^2}{12}$.',
    ],
    miniExample:
      'For $X \\sim \\text{Uniform}[1, 3]$: width $= 2$, $f_X(x) = \\frac{1}{2}$, mean $= \\text{median} = 2$, $\\text{Var}(X) = \\frac{4}{12} = \\frac{1}{3}$.',
    dependsOn: ['p1-pdf', 'p1-cdf', 'p1-expectation'],
  },

  'p1-median-quantile': {
    id: 'p1-median-quantile',
    level: 2,
    title: 'Median & Quantiles of a Continuous RV',
    symbol: '$F_X(m) = P(X \\le m) = 0.5$',
    definition:
      'The **median** $m$ of a continuous random variable is the exact horizontal cut-point that splits the total probability mass **50% to the left and 50% to the right**.',
    formulaOrRules: [
      '**Direct Equation:** $F_X(m) = \\dfrac{1}{2}$ (or equivalently $\\int_{-\\infty}^{m} f_X(x)\\,dx = 0.5$).',
      'If you are ALREADY handed the CDF $F_X(x)$, plug $x = m$ straight into $F_X(m) = 0.5$ — never differentiate into a PDF just to integrate back!',
      'Always verify $m$ lies strictly inside the active support where $0 < F_X(x) < 1$.',
    ],
    miniExample:
      'If $F_X(x) = \\frac{x - 2}{4 - 2}$ on $[2, 4]$, solving $\\frac{m - 2}{2} = 0.5$ gives median $m = 3$.',
    dependsOn: ['p1-cdf', 'p1-pdf'],
  },

  'p1-exp-dist': {
    id: 'p1-exp-dist',
    level: 2,
    title: 'Exponential Distribution Exp(λ) — Rate, Survival & Moments',
    symbol: '$f_X(x) = \\lambda e^{-\\lambda x},\\; P(X \\ge t) = e^{-\\lambda t}$',
    definition:
      'The **Exponential($\\lambda$)** distribution models continuous waiting time $X \\ge 0$ until a random event occurs at constant **rate $\\lambda > 0$**.',
    formulaOrRules: [
      'PDF ($x \\ge 0$): $f_X(x) = \\lambda e^{-\\lambda x}$. CDF ($x \\ge 0$): $F_X(x) = 1 - e^{-\\lambda x}$.',
      '**Survival (Tail) Shortcut:** $P(X \\ge t) = P(X > t) = e^{-\\lambda t}$ for $t \\ge 0$.',
      '**Moments:** $E[X] = \\dfrac{1}{\\lambda}$ and $\\text{Var}(X) = \\dfrac{1}{\\lambda^2} = (E[X])^2$ (note $\\text{SD}(X) = E[X]$!).',
      '**Rate vs. Mean Trap:** Check whether the parameter is rate $\\lambda$ ($E[X] = 1/\\lambda$) or mean $\\beta$ ($E[X] = \\beta$)!',
    ],
    miniExample:
      'For $X \\sim \\text{Exp}(\\lambda = 0.2)$: $E[X] = \\frac{1}{0.2} = 5$, $\\text{Var}(X) = 25$, and $P(X \\ge 5) = e^{-1}$.',
    dependsOn: ['p1-pdf', 'p1-cdf', 'p1-expectation', 'p1-variance'],
  },

  'p1-exp-memoryless': {
    id: 'p1-exp-memoryless',
    level: 2,
    title: 'Memoryless Property of the Exponential Distribution',
    symbol: '$P(X > s + t \\mid X > s) = P(X > t)$',
    definition:
      'An Exponential waiting time **never ages**: given that you have already waited $s$ units without an event, the chance of waiting at least $t$ *additional* units is identical to starting fresh from time $0$.',
    formulaOrRules: [
      'One-line proof: $P(X > s+t \\mid X > s) = \\dfrac{P(X > s+t)}{P(X > s)} = \\dfrac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(X > t)$.',
      'Because $\\{X > s+t\\} \\subseteq \\{X > s\\}$, the numerator intersection simply collapses to $\\{X > s+t\\}$.',
      'You do NOT even need to solve for $\\lambda$ when $s$ and $t$ match a given survival probability!',
    ],
    miniExample:
      'If $X \\sim \\text{Exp}(\\lambda)$ has $P(X > 5) = 0.35$, then $P(X > 10 \\mid X > 5) = P(X > 5 + 5 \\mid X > 5) = P(X > 5) = 0.35$ immediately.',
    dependsOn: ['p1-exp-dist', 'p1-cond-prob'],
  },

  'p1-normal': {
    id: 'p1-normal',
    level: 2,
    title: 'Standard Normal N(0, 1) & Affine Normal X = aZ + b',
    symbol: '$Z \\sim \\mathcal{N}(0, 1),\\; \\Phi(0) = 0.5$',
    definition:
      'The **Standard Normal** $Z \\sim \\mathcal{N}(0, 1)$ is the canonical symmetric bell curve centered at **$0$** with variance **$1$**. Scaling and shifting $Z$ produces any general Normal $X = aZ + b \\sim \\mathcal{N}(b, a^2)$.',
    formulaOrRules: [
      'Canonical moments of $Z \\sim \\mathcal{N}(0, 1)$: $E[Z] = 0$, $\\text{Var}(Z) = 1$, and $E[Z^2] = 1$.',
      '**Symmetry around $0$:** The CDF $\\Phi(z) = P(Z \\le z)$ satisfies $\\Phi(0) = 0.5$ and $\\Phi(-z) = 1 - \\Phi(z)$.',
      'For $X = aZ + b$: $E[X] = b$, $\\text{Var}(X) = a^2$ (note $a$ can be **negative** — variance only pins down $|a|$!).',
    ],
    miniExample:
      'If $X = -2Z + 1$ with $Z \\sim \\mathcal{N}(0, 1)$, then $E[X] = 1$, $\\text{Var}(X) = (-2)^2 = 4$, and $P(Z \\le 0) = 0.5$.',
    dependsOn: ['p1-pdf', 'p1-expectation', 'p1-variance'],
  },

  'p1-joint-pdf': {
    id: 'p1-joint-pdf',
    level: 2,
    title: 'Joint PDF f(x, y) & 2D Geometric Area Probability',
    symbol: '$P((X,Y) \\in D) = \\iint_D f_{X,Y}(x, y)\\,dy\\,dx$',
    definition:
      'The **joint PDF** $f_{X,Y}(x, y)$ gives probability density over the 2D $xy$-plane. When $X$ and $Y$ are **independent Uniform** variables, $f_{X,Y}$ is constant on a rectangle $R$, turning every 2D probability into a simple **area ratio**.',
    formulaOrRules: [
      'Independent marginals multiply: $f_{X,Y}(x, y) = f_X(x)\\,f_Y(y)$ on the Cartesian rectangle $[a, b] \\times [c, d]$.',
      '**Uniform Area Shortcut:** When $f_{X,Y}$ is constant on $R$, $P((X, Y) \\in D) = \\dfrac{\\text{Area}(D \\cap R)}{\\text{Area}(R)}$.',
      'Always sketch the support box $R$ and draw the boundary line (like $y = x$) first — watch for non-overlapping edges!',
    ],
    miniExample:
      'For independent $X \\sim U[1, 3]$ and $Y \\sim U[2, 4]$, $R$ is a $2 \\times 2$ square (area $4$); $X \\ge Y$ cuts a $1 \\times 1$ corner triangle (area $0.5$), so $P = \\frac{0.5}{4} = 0.125$.',
    dependsOn: ['p1-pdf', 'p1-indep', 'p1-uniform'],
  },

  'p1-clt': {
    id: 'p1-clt',
    level: 2,
    title: 'Central Limit Theorem (CLT) & Standardized Sums',
    symbol: '$Z_n = \\frac{S_n - n\\mu}{\\sqrt{n}\\sigma} \\xrightarrow{d} \\mathcal{N}(0, 1)$',
    definition:
      'The **Central Limit Theorem** states that when you add $n$ i.i.d. random variables $X_1, \\dots, X_n$ with finite mean $\\mu$ and variance $\\sigma^2 > 0$, their standardized sum $Z_n$ converges to a **Standard Normal $\\mathcal{N}(0, 1)$** as $n \\to \\infty$.',
    formulaOrRules: [
      'For $S_n = \\sum_{i=1}^n X_i$: $E[S_n] = n\\mu$ and $\\text{SD}(S_n) = \\sqrt{n}\\sigma$.',
      'Standardizing: $P(S_n \\le n\\mu + z\\sqrt{n}\\sigma) = P(Z_n \\le z) \\to \\Phi(z)$ as $n \\to \\infty$.',
      '**Mean Cut-Point Limit:** Evaluating $P(S_n \\le E[S_n])$ sets $z = 0$, giving $\\lim_{n\\to\\infty} P(S_n \\le n\\mu) = \\Phi(0) = 0.5$!',
    ],
    miniExample:
      'Since $\\text{Poisson}(n)$ equals a sum of $n$ i.i.d. $\\text{Poisson}(1)$ RVs ($\\mu=1, \\sigma=1$), $\\lim_{n\\to\\infty} P(\\text{Poisson}(n) \\le n) = \\Phi(0) = 0.5$.',
    dependsOn: ['p1-normal', 'p1-expectation', 'p1-variance'],
  },

  'p1-covariance': {
    id: 'p1-covariance',
    level: 2,
    title: 'Covariance Cov(X, Y) & Pearson Correlation ρ(X, Y)',
    symbol: '$\\text{Cov}(X, Y) = E[XY] - E[X]E[Y],\\; \\rho = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}$',
    definition:
      '**Covariance** measures whether $X$ and $Y$ tend to move together linearly; **Pearson correlation** $\\rho(X, Y) \\in [-1, 1]$ divides by $\\sigma_X \\sigma_Y$ to remove units.',
    formulaOrRules: [
      'Two equivalent forms: $\\text{Cov}(X, Y) = E[(X - E[X])(Y - E[Y])] = E[XY] - E[X]\\,E[Y]$.',
      'If $E[Y] = 0$, then $\\text{Cov}(X, Y) = E[(X - E[X])Y] = E[XY]$ directly.',
      '**Classic Trap:** Independent $\\implies \\rho = 0$, YET **$\\rho = 0$ does NOT imply independent!** Pearson $\\rho$ detects ONLY *linear* trend (a symmetric parabola $Y \\approx X^2$ has $\\rho = 0$!).',
    ],
    miniExample:
      'For $X \\sim \\text{Uniform}(-1, 1)$ and $Y = X^2$: $E[X] = 0$ and $E[XY] = E[X^3] = 0$, so $\\text{Cov}(X, Y) = 0 \\implies \\rho(X, Y) = 0$ despite exact dependence!',
    dependsOn: ['p1-expectation', 'p1-variance'],
  },

  'p1-iterated-exp': {
    id: 'p1-iterated-exp',
    level: 2,
    title: 'Conditional Expectation E[Y | X] & Tower Rule',
    symbol: '$E[Y] = E[E[Y \\mid X]],\\; E[XY] = E[X \\cdot E[Y \\mid X]]$',
    definition:
      '**Conditional expectation** $E[Y \\mid X = x]$ is the average value of $Y$ after freezing $X$ at $x$. The **Law of Iterated Expectation (Tower Rule)** computes an overall expectation in two easy stages: average over $Y$ with $X$ frozen first, then average over $X$.',
    formulaOrRules: [
      'Tower Rule: $E[Y] = E\\big[E[Y \\mid X]\\big]$.',
      '**Pulling Out What Is Known:** Inside $E[XY \\mid X]$, $X$ acts like a constant and pulls right out, giving **$E[XY] = E\\big[X \\cdot E[Y \\mid X]\\big]$**!',
      'Saves you from ever deriving the messy marginal PDF $f_Y(y)$ when $Y \\mid X = x$ is handed to you directly.',
    ],
    miniExample:
      'If $Y \\mid (X=x) \\sim \\text{Uniform}(x^2 - 0.1, x^2 + 0.1)$, its midpoint is $E[Y \\mid X] = X^2$, so $E[XY] = E[X \\cdot X^2] = E[X^3]$ in one line!',
    dependsOn: ['p1-expectation', 'p1-cond-prob'],
  },
}
