import type { ChapterData } from '../../types/curriculum'

export const MODULE_3_CHAPTERS: ChapterData[] = [
  {
    id: 'prob2-ch1',
    number: 1,
    title: 'Discrete Random Variables, PMF, Binomial, Poisson & Geometric',
    shortTitle: 'Discrete RVs, Bin/Pois/Geom',
    estimatedHours: 4.5,
    dayLabel: 'Week 2 · Day 3–4 (Part A)',
    tagline:
      'Let’s turn random outcomes into numbers with Probability Mass Functions, learn to read staircase discrete CDFs at a glance, and master the three discrete workhorses you will meet everywhere: Binomial, Poisson, and Geometric.',
    syllabusMapping: [
      'Random variables: Discrete random variables & Probability Mass Function (PMF)',
      'Cumulative Distribution Function (CDF) for discrete RVs',
      'Bernoulli, Binomial, Poisson, and Geometric distributions',
      'Expectation, Variance, and recurrence relations on discrete trials',
    ],
    whatIsImportant: [
      'PMF normalization $\\sum p_X(x) = 1$ and variance identity $\\text{Var}(X) = E[X^2] - (E[X])^2$',
      'Discrete CDF staircase properties: non-decreasing, right-continuous, jump height at $a$ equals $P(X=a) = F_X(a) - F_X(a^-)$ (GATE 2026 Q.54)',
      'Binomial expectation $np$ & variance $np(1-p)$ for with-replacement / independent counts (GATE 2025 Q.45, Q.61)',
      'Poisson mean $=$ variance $= \\lambda$ (GATE 2024 Q.11) and Geometric waiting-time conventions ($k \\ge 1$ vs $\\ell \\ge 0$)',
    ],
    whatIsNotImportant: [
      'Moment Generating Function (MGF) inversion theorems or Hypergeometric variance derivations',
      'Negative Binomial / Multinomial multi-page algebraic expansions beyond simple counting',
    ],
    inboundStream: 'Module 2 — Counting, Axioms of Probability, Conditional Probability & Bayes Theorem.',
    outboundStream: [
      'Week 2 Ch.2–3 Continuous PDFs, Exponential Discretization & CLT Normal Limits',
      'Week 3 Sampling Distributions, Sample Variance & Hypothesis Testing',
      'Week 7 Logistic Regression (Bernoulli MLE), Naive Bayes & Cross-Entropy Loss',
    ],
    glossary: [
      {
        term: 'Random Variable (RV)',
        symbol: '$X: \\Omega \\to \\mathbb{R}$',
        category: 'Probability & Stats',
        plainEnglish:
          'A rule that translates every messy experimental outcome (like `HTH`) into a clean **real number** (like `2` heads) so we can compute averages, spreads, and curves.',
        whyItExists:
          'You cannot average `"Head, Tail"` or differentiate `"Pass, Fail"`. Converting random outcomes into numbers unlocks all of algebra, Calculus, and Statistics.',
        howItWorks: [
          '**Capital vs. Lowercase:** Capital $X$ denotes the random rule itself; lowercase $x$ denotes one specific numerical value it might take.',
          '**Discrete vs. Continuous:** Discrete RVs take countable values (like $\\{0, 1, 2, \\dots\\}$); continuous RVs take values across intervals of $\\mathbb{R}$.',
        ],
        tinyExample: 'In two coin tosses, letting $X$ count Heads maps $TT \\mapsto 0$, $TH, HT \\mapsto 1$, and $HH \\mapsto 2$.',
        howItConnects:
          'Gateway concept for all of Module 3–5 distributions, expectations, sampling statistics, and ML loss expectations.',
        prerequisiteTerms: ['Random Variable', 'Probability Distribution'],
      },
      {
        term: 'Probability Mass Function (PMF)',
        symbol: '$p_X(x) = P(X = x)$',
        category: 'Probability & Stats',
        plainEnglish:
          'For a discrete random variable, the **PMF** tells you how much probability weight sits directly on each allowed value $x$. All weights are non-negative and must add up to $1$.',
        whyItExists:
          'Summarizes a discrete random variable completely in one table or formula so you can compute any event probability, mean, or variance immediately.',
        howItWorks: [
          '**Two Validity Checks:** $p_X(x) \\ge 0$ for every $x$, AND $\\sum_x p_X(x) = 1$ (use this immediately to solve for any unknown normalizing constant $c$!).',
          '**Event Probability:** To find $P(a \\le X \\le b)$, simply add $p_X(x)$ over every allowed integer $x$ in $[a, b]$.',
        ],
        tinyExample: 'For Heads in $2$ fair flips: $p_X(0)=0.25,\\; p_X(1)=0.50,\\; p_X(2)=0.25$ (sum $= 1$).',
        howItConnects:
          'Directly tested in GATE DA PMF normalization, discrete expectation, and Binomial/Poisson/Geometric problems.',
        prerequisiteTerms: ['Random Variable (RV)', 'PMF (Probability Mass Function)', 'Summation Notation (Sigma)'],
      },
      {
        term: 'Cumulative Distribution Function (CDF)',
        symbol: '$F_X(x) = P(X \\le x)$',
        category: 'Probability & Stats',
        plainEnglish:
          'A **running cumulative total** of all probability mass at or below $x$. For discrete RVs, its graph looks like a right-continuous staircase that climbs from $0$ to $1$.',
        whyItExists:
          'Turns range probabilities $P(a < X \\le b)$ into a single subtraction $F_X(b) - F_X(a)$ and works identically for discrete, continuous, and mixed random variables.',
        howItWorks: [
          '**Four Universal Properties:** Non-decreasing, $\\lim_{x\\to -\\infty} F_X(x) = 0$, $\\lim_{x\\to +\\infty} F_X(x) = 1$, and **right-continuous** everywhere.',
          '**Inclusive Subtlety for Discrete RVs:** $P(a < X \\le b) = F_X(b) - F_X(a)$, whereas $P(a \\le X \\le b) = F_X(b) - F_X(a^-)$!',
        ],
        tinyExample: 'If $p_X(0)=0.25$ and $p_X(1)=0.50$, then $F_X(1) = P(X \\le 1) = 0.75$.',
        howItConnects:
          'Directly tested in **GATE DA 2026 Q.54** (discrete CDF jumps) and Ch.2 continuous CDFs.',
        prerequisiteTerms: ['Probability Mass Function (PMF)', 'CDF (Cumulative Distribution Function)'],
      },
      {
        term: 'Jump Discontinuity (Discrete Mass)',
        symbol: '$P(X = a) = F_X(a) - F_X(a^-)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The vertical step height of a discrete CDF right at $x = a$. Whenever you see a jump on a CDF graph, that vertical gap is literally the **point probability** $P(X = a)$.',
        whyItExists:
          'Lets you read exact point probabilities straight off a piecewise CDF formula or graph without ever rebuilding the PMF from scratch.',
        howItWorks: [
          '**Symbol Decoding:** $F_X(a^-)$ means $\\lim_{x\\to a^-} F_X(x)$ (the height just *before* reaching $a$), while $F_X(a)$ already includes $x = a$.',
          '**Zero Jump $\\iff$ Zero Point Mass:** If $F_X$ is continuous at $a$, then $F_X(a) = F_X(a^-)$, forcing $P(X = a) = 0$.',
        ],
        tinyExample: 'If $F_X$ steps from $0.3$ just before $x=3$ up to $0.8$ at $x=3$, then $P(X=3) = 0.5$.',
        howItConnects:
          'Directly solves **GATE DA 2026 Q.54** and mixed discrete-continuous CDF questions.',
        prerequisiteTerms: ['Cumulative Distribution Function (CDF)'],
      },
      {
        term: 'Expectation (Mean)',
        symbol: '$E[X] = \\sum_x x\\,p_X(x)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The **long-run average** or balance point (center of mass) of a random variable — imagine placing weights $p_X(x)$ along a ruler and finding where it balances on your finger.',
        whyItExists:
          'Compresses an entire probability table into a single typical center value — and obeys linearity ($E[aX + bY] = aE[X] + bE[Y]$) even when variables are dependent!',
        howItWorks: [
          '**LOTUS (Function of $X$):** For any function $g(X)$, $E[g(X)] = \\sum_x g(x)\\,p_X(x)$ — no need to find the distribution of $g(X)$ first!',
          '**Linearity Superpower:** $E[aX + bY + c] = aE[X] + bE[Y] + c$ ALWAYS holds, whether $X$ and $Y$ are independent or NOT!',
        ],
        tinyExample: 'For a fair $6$-sided die, $E[X] = \\frac{1+2+3+4+5+6}{6} = 3.5$.',
        howItConnects:
          'Workhorse behind indicator-variable counting, Variance, Covariance, MLE/unbiased estimators, and Expected Loss in ML.',
        prerequisiteTerms: [
          'Probability Mass Function (PMF)',
          'Mean (Expected Value), Variance & Standard Deviation',
          'Summation Notation (Sigma)',
        ],
      },
      {
        term: 'Variance & Standard Deviation',
        symbol: '$\\text{Var}(X) = E[X^2] - (E[X])^2$',
        category: 'Probability & Stats',
        plainEnglish:
          '**Variance** measures the average squared distance from the mean, telling you how spread out outcomes are; **standard deviation** $\\sigma = \\sqrt{\\text{Var}(X)}$ brings that spread back to the original units.',
        whyItExists:
          'Two distributions can share the exact same mean yet have wildly different risk or noise. Variance quantifies spread algebraically and powers Chebyshev’s bound, Z-scores, and PCA.',
        howItWorks: [
          '**Computational Shortcut:** $\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2 \\ge 0$ (which also proves $E[X^2] \\ge (E[X])^2$ always!).',
          '**Affine Scaling Trap:** $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ — shifting by $+b$ changes variance by $0$, while scaling by $a$ multiplies variance by **$a^2$**!',
        ],
        tinyExample: 'For $X \\in \\{-1, +1\\}$ equally likely, $E[X]=0$ and $\\text{Var}(X) = 1 - 0 = 1$.',
        howItConnects:
          'Essential for every GATE DA distribution, **GATE DA 2025** sample-variance / CLT questions, and PCA variance maximization.',
        prerequisiteTerms: ['Expectation (Mean)', 'Mean (Expected Value), Variance & Standard Deviation'],
      },
      {
        term: 'Bernoulli Distribution',
        symbol: '$\\text{Bernoulli}(p)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The simplest building block in probability: a single **yes/no trial** that returns $1$ (success) with probability $p$ and $0$ (failure) with probability $1-p$.',
        whyItExists:
          'Acts as the atomic "indicator brick" $I_A$: adding $n$ independent bricks builds Binomial($n, p$), and adding dependent indicator bricks makes hard expectations trivial via Linearity of Expectation!',
        howItWorks: [
          '**PMF:** $P(X=1) = p$, $P(X=0) = 1 - p$ (compactly $p^x(1-p)^{1-x}$ for $x \\in \\{0, 1\\}$).',
          '**Mean & Variance:** $E[X] = p$ and $\\text{Var}(X) = p(1 - p)$ (peaking at $0.25$ when $p = 0.5$!).',
        ],
        tinyExample: 'Rolling a $6$ on one fair die is $\\text{Bernoulli}(1/6)$ with mean $1/6$ and variance $5/36$.',
        howItConnects:
          'Builds Binomial & Geometric distributions and defines the binary cross-entropy likelihood in Logistic Regression.',
        prerequisiteTerms: ['Probability Mass Function (PMF)', 'Expectation (Mean)', 'Variance & Standard Deviation'],
      },
      {
        term: 'Binomial Distribution',
        symbol: '$\\text{Bin}(n, p)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Counts total successes across $n$ **independent $\\text{Bernoulli}(p)$ trials** (or draws with replacement). Think of it as adding $n$ identical independent coin flips together!',
        whyItExists:
          'Whenever you repeat an experiment $n$ independent times with fixed success probability $p$, you never have to draw a giant $2^n$-branch tree — the Binomial PMF counts all $\\binom{n}{k}$ winning paths at once.',
        howItWorks: [
          '**PMF:** $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$ for $k = 0, 1, \\dots, n$.',
          '**Mean & Variance:** Adding $n$ independent $\\text{Bernoulli}(p)$ variables gives $E[X] = np$ and $\\text{Var}(X) = np(1 - p)$ instantly!',
        ],
        tinyExample: '$100$ independent draws with $p = 2/3$ gives $E[X] = np = 66.67$ and $\\text{Var}(X) = np(1-p) \\approx 22.22$.',
        howItConnects:
          'Directly tested in GATE DA discrete count PYQs and converges to Poisson($np$) for small $p$ and Normal via CLT for large $n$.',
        prerequisiteTerms: ['Bernoulli Distribution', 'Independent & Identically Distributed (i.i.d.)'],
      },
      {
        term: 'Poisson Distribution',
        symbol: '$\\text{Poisson}(\\lambda)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Models how many **rare, independent events** occur inside a fixed window of time or space at average rate $\\lambda$. Its famous fingerprint is that its mean and variance are identical: both equal $\\lambda$.',
        whyItExists:
          'When $n$ is huge and $p$ is tiny (like website hits per minute or server crashes per day), $\\text{Bin}(n, p)$ becomes cumbersome to compute; $\\text{Poisson}(\\lambda = np)$ replaces it with one crisp formula.',
        howItWorks: [
          '**PMF:** $P(X = k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}$ for $k = 0, 1, 2, \\dots$ (sums to $1$ via $e^\\lambda = \\sum \\lambda^k/k!$!).',
          '**Moments & Additivity:** $E[X] = \\text{Var}(X) = \\lambda$, and adding independent $\\text{Poisson}(\\lambda_1) + \\text{Poisson}(\\lambda_2)$ stays $\\text{Poisson}(\\lambda_1 + \\lambda_2)$!',
        ],
        tinyExample: 'At rate $\\lambda = 2$ crashes/hour, $P(K=0) = e^{-2} \\approx 0.135$ and $E[K] = \\text{Var}(K) = 2$.',
        howItConnects:
          'Powers **GATE DA 2026 Q.45** (Poisson CLT limit in Calculus), discrete arrival PYQs, and connects directly to Exponential inter-arrival times in Ch.2.',
        prerequisiteTerms: ['Euler’s Number & Exponential Function', 'Factorial'],
      },
      {
        term: 'Geometric Distribution',
        symbol: '$\\text{Geom}(p)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Counts how many independent $\\text{Bernoulli}(p)$ trials you wait until the **very first success** (or, in the $0$-based convention, how many failures happen before it). Always check whether support starts at $1$ or $0$!',
        whyItExists:
          'Models retry loops, coupon-collector waiting stages, and discrete memoryless waiting times until an event finally triggers.',
        howItWorks: [
          '**1-Based Convention ($k = 1, 2, \\dots$ total trials):** $P(X = k) = (1 - p)^{k-1} p$, with $E[X] = \\frac{1}{p}$ and $\\text{Var}(X) = \\frac{1 - p}{p^2}$.',
          '**Discrete Memorylessness:** $P(X > s + t \\mid X > s) = P(X > t) = (1 - p)^t$ — failing $s$ times in a row gives zero head start on the next attempt!',
        ],
        tinyExample: 'With success chance $p = 0.25$ per try, the average wait until the first hit is $E[X] = 1/0.25 = 4$ tries.',
        howItConnects:
          'Directly links to Module 1 infinite geometric sums and serves as the discrete twin of the Exponential distribution in Ch.2.',
        prerequisiteTerms: ['Bernoulli Distribution', 'Expectation (Mean)'],
      },
      {
        term: 'First-Step (Markov) Recurrence',
        category: 'Probability & Stats',
        plainEnglish:
          'A clever shortcut for **streak waiting times**: instead of summing an infinite series, ask what happens on just the **very next step** and write a tiny linear system for the remaining expected steps from each streak state.',
        whyItExists:
          'Finding the expected number of flips until `"HH"` or `"HTH"` via direct probability trees is an infinite nightmare. Conditioning on the first step produces 2–3 linear equations you solve in 30 seconds.',
        howItWorks: [
          '**Define Progress States:** Let $E_k$ be the expected *additional* steps needed when you already hold $k$ consecutive matching steps of your target pattern.',
          '**One-Step Equation:** $E_k = 1 + p \\cdot E_{\\text{advance}} + (1 - p) \\cdot E_{\\text{reset}}$ (remember the `$1 +$` for the step you just spent!).',
        ],
        tinyExample: 'Waiting for $2$ consecutive even die rolls ($p=1/2$) solves in $2$ lines to $E_0 = \\frac{1}{p} + \\frac{1}{p^2} = 6$.',
        howItConnects:
          'Directly solves GATE DA expected-streak NAT questions (like waiting for consecutive heads or even rolls) in under a minute.',
        prerequisiteTerms: ['Expectation (Mean)', 'Geometric Distribution'],
      },
    ],
    generatorId: 'exp-memoryless-gen',
    concepts: [
      {
        id: 'm3-c1-1',
        title: 'Random Variables, PMF, Discrete CDF & Variance',
        subtitle: 'Mapping outcomes to numbers, summing mass to 1, and reading staircase CDF jumps',
        priority: 'core-pillar',
        buildsOn: 'Sample spaces, probability axioms & sigma notation',
        whyStudy:
          'You cannot take the average of `"Head, Tail, Head"` or measure the spread of `"Pass, Fail"` directly — algebra only works on **numbers**! A **Random Variable (RV)** $X$ bridges messy real-world outcomes to numbers (such as the count of Heads, the number of server errors, or a model’s prediction loss). Once outcomes become numbers, three compact summaries — the **PMF** $p_X(x)$ (exact weight at each value), the **CDF** $F_X(x)$ (running total up to $x$), and **Mean & Variance** ($E[X], \\text{Var}(X)$) — tell you everything about the distribution’s shape, center, and risk.',
        groundRules: [
          '**A Random Variable Is a Function, Not an Algebra Unknown:** $X: \\Omega \\to \\mathbb{R}$ is a deterministic rule that tags every random outcome $\\omega \\in \\Omega$ with a real number $X(\\omega)$. Capital $X$ stands for the random rule; lowercase $x$ stands for one specific numerical value it might equal.',
          '**Every Valid Discrete PMF Must Sum to $1$:** The Probability Mass Function $p_X(x) = P(X = x)$ must satisfy $p_X(x) \\ge 0$ everywhere and $\\sum_x p_X(x) = 1$. Any unknown constant $c$ in a PMF is found immediately by setting that sum equal to $1$.',
          '**A Discrete CDF Is a Right-Continuous Staircase:** Because $F_X(x) = P(X \\le x)$ uses $\\le$ (inclusive!), the cumulative total already jumps UP *at* $x = a$ (not just after $a$). Thus the jump size at $a$ equals the exact point mass $P(X = a) = F_X(a) - F_X(a^-)$, where $F_X(a^-)$ is the height just to the left of $a$.',
          '**Variance Is Never Negative ($E[X^2] \\ge (E[X])^2$):** Because $\\text{Var}(X) = E[(X - \\mu)^2]$ averages squared distances, it is ALWAYS $\\ge 0$ (and equals $0$ ONLY if $X$ is a fixed constant). Expanding the square yields the shortcut $\\text{Var}(X) = E[X^2] - (E[X])^2$.',
        ],
        toyExample: {
          title: 'Counting Heads in 2 Fair Coin Tosses',
          scenario:
            'Toss a fair coin twice: $\\Omega = \\{TT, TH, HT, HH\\}$ with each outcome having probability $1/4$. Let $X$ be the **number of Heads** observed.',
          walkthroughSteps: [
            '1. **Outcome to Number:** $X(TT)=0$, $X(TH)=X(HT)=1$, $X(HH)=2$. So $X$ takes values in $\\{0, 1, 2\\}$.',
            '2. **PMF Table:** $p_X(0) = \\frac{1}{4}$, $p_X(1) = \\frac{2}{4} = \\frac{1}{2}$, $p_X(2) = \\frac{1}{4}$. Check total mass: $\\frac{1}{4} + \\frac{1}{2} + \\frac{1}{4} = 1$.',
            '3. **Staircase CDF $F_X(x) = P(X \\le x)$:** $F_X(x) = 0$ for $x < 0$; jumps to $0.25$ at $x=0$ (stays $0.25$ on $[0, 1)$); jumps to $0.75$ at $x=1$ (stays $0.75$ on $[1, 2)$); jumps to $1$ at $x=2$.',
            '4. **Mean & Variance:** $E[X] = 0(\\frac{1}{4}) + 1(\\frac{1}{2}) + 2(\\frac{1}{4}) = 1$. Next $E[X^2] = 0^2(\\frac{1}{4}) + 1^2(\\frac{1}{2}) + 2^2(\\frac{1}{4}) = 1.5$, so $\\text{Var}(X) = E[X^2] - (E[X])^2 = 1.5 - 1^2 = 0.5$.',
          ],
          ahaMoment:
            'Picture a discrete CDF as a **flat staircase with sudden vertical steps**: wherever the curve jumps up at $x=a$, the exact height of that step equals the point probability $P(X=a)$ sitting right there.',
        },
        theoremAndFormula: {
          statement:
            'A discrete random variable $X$ maps each outcome to a real number with PMF $p_X(x) = P(X=x) \\ge 0$ summing to $1$. Its CDF $F_X(x) = P(X \\le x)$ is non-decreasing, right-continuous, climbs from $0$ (as $x \\to -\\infty$) to $1$ (as $x \\to +\\infty$), and has vertical jumps at every point of positive mass.',
          formulaLatex:
            '\\sum_{x} p_X(x) = 1, \\qquad P(X=a) = F_X(a) - F_X(a^-), \\qquad \\text{Var}(X) = E[X^2] - (E[X])^2',
          plainEnglishDecoding:
            'Unpack every symbol right away: $p_X(x)$ is the probability sitting *exactly* at $x$, $F_X(x)$ is the cumulative probability at or *to the left* of $x$, $E[X] = \\sum_x x\\,p_X(x)$ is the probability-weighted average (mean $\\mu$), and $\\text{Var}(X)$ is the average squared distance from $\\mu$. Here is the easiest physical intuition: think of $E[X]$ as the **balance point** (center of mass) of your probability weights $p_X(x)$ along a ruler, and $\\text{Var}(X) = E[(X - \\mu)^2]$ as how wide those weights are spread around that balance point.',
          workedMiniExamples: [
            {
              prompt: 'Given PMF $p_X(k) = c k$ for $k \\in \\{1, 2, 3, 4\\}$, find $c$ and $P(X \\ge 3)$.',
              solution:
                'Normalize: $c(1+2+3+4) = 10c = 1 \\implies c = 0.1$. Then $P(X \\ge 3) = p_X(3) + p_X(4) = 0.3 + 0.4 = 0.7$.',
            },
            {
              prompt: 'Suppose a discrete CDF has $F_X(x) = 0$ ($x<1$), $0.3$ ($1 \\le x < 3$), $0.8$ ($3 \\le x < 5$), and $1$ ($x \\ge 5$). Compute $P(X=3)$ and $P(1 \\le X \\le 3)$.',
              solution:
                '$P(X=3) = F_X(3) - F_X(3^-) = 0.8 - 0.3 = 0.5$. For a closed interval, include the left endpoint mass: $P(1 \\le X \\le 3) = F_X(3) - F_X(1^-) = 0.8 - 0 = 0.8$ (whereas $P(1 < X \\le 3) = F_X(3) - F_X(1) = 0.5$).',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'The CDF $F_X(x)$ of a discrete random variable is continuous at every point, or left-continuous at jumps.',
            reality: 'A discrete CDF is **right-continuous** ($F_X(a) = \\lim_{t\\to a^+} F_X(t)$) because $F_X(a) = P(X \\le a)$ includes the point $a$. It has **jump discontinuities** wherever $P(X=a) > 0$.',
            counterExample: 'For $X \\sim \\text{Bernoulli}(0.5)$, $F_X(0^-) = 0$ while $F_X(0) = 0.5 \\neq 0$.',
          },
          {
            myth: '$E[X^2] = (E[X])^2$ for symmetric random variables.',
            reality: '$E[X^2] - (E[X])^2 = \\text{Var}(X) \\ge 0$, so $E[X^2] = (E[X])^2$ holds ONLY when $\\text{Var}(X)=0$ ($X$ is a constant).',
            counterExample: 'For symmetric $X \\in \\{-1, +1\\}$ with equal probability $0.5$, $E[X]=0$ so $(E[X])^2=0$, yet $E[X^2] = 1$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 (ML)',
            targetWeek: 7,
            topic: 'Cross-Entropy & KL Divergence',
            whyItMatters: 'Binary and categorical cross-entropy loss $H(p, q) = -\\sum_k p(k)\\log q(k)$ is literally the expectation $E_{Y \\sim p}[-\\log q(Y)]$ over a discrete PMF.',
          },
        ],
      },
      {
        id: 'm3-c1-2',
        title: 'Bernoulli & Binomial Distributions (Independent Counts & Scaling)',
        subtitle: 'Adding $n$ independent coin flips and using linearity of expectation to dodge algebra',
        priority: 'core-pillar',
        buildsOn: 'Independent events & binomial coefficients $\\binom{n}{k}$',
        whyStudy:
          'A huge fraction of real Data Science problems ask a simple binary question repeated $n$ times: *"Did the user click the ad?"*, *"Is the email spam?"*, *"Did the model predict correctly?"*, or *"Did a drawn ball turn out black?"* (**GATE DA 2025 Q.61**). Instead of re-deriving probabilities from scratch every time, recognizing a **Bernoulli** (single yes/no trial) or **Binomial** (sum of $n$ independent yes/no trials) pattern hands you the exact PMF, mean $np$, and variance $np(1-p)$ instantly — and it is the direct statistical backbone of Logistic Regression and Binary Cross-Entropy.',
        groundRules: [
          '**Three Strict Conditions for $\\text{Binomial}(n, p)$:** (1) Fixed number of trials $n$, (2) every trial is independent of all others (draws **with replacement**), and (3) every trial has the exact same success probability $p$. Break independence (draws *without* replacement) and the distribution ceases to be Binomial!',
          '**A Binomial Is Just $n$ Stacked Bernoulli Indicators:** Writing $X = I_1 + I_2 + \\dots + I_n$ where each $I_j \\in \\{0, 1\\}$ has $E[I_j] = p$ and $\\text{Var}(I_j) = p(1-p)$ derives $E[X] = np$ and $\\text{Var}(X) = np(1-p)$ in one line without touching a single factorial sum.',
          '**Why $\\binom{n}{k}$ Sits in Front of $p^k(1-p)^{n-k}$:** Any *one* specific sequence with $k$ successes and $n-k$ failures has probability $p^k(1-p)^{n-k}$. There are $\\binom{n}{k}$ different ways to choose which $k$ positions hold the successes — and all those sequences are disjoint, so we multiply by $\\binom{n}{k}$.',
          '**Affine Scaling Law ($\\text{Var}(aX+b) = a^2\\text{Var}(X)$):** Shifting every outcome by $+b$ moves the mean by $+b$ without changing the spread at all (so $+b$ vanishes from variance!), while multiplying $X$ by $a$ multiplies every distance $(X - \\mu)$ by $a$ — and therefore multiplies squared distances (variance) by $a^2$!',
        ],
        toyExample: {
          title: 'Rolling a Fair Die 3 Times and Counting Sixes',
          scenario:
            'Roll a fair 6-sided die $n = 3$ independent times. Each roll is a **Bernoulli($p = 1/6$)** trial: $I_j = 1$ if roll $j$ is a $6$, else $0$. Let $X = I_1 + I_2 + I_3$.',
          walkthroughSteps: [
            '1. **Single Trial Moments:** $E[I_j] = \\frac{1}{6}$ and $\\text{Var}(I_j) = \\frac{1}{6}\\cdot\\frac{5}{6} = \\frac{5}{36}$.',
            '2. **Exact Binomial PMF:** $P(X=k) = \\binom{3}{k} (\\frac{1}{6})^k (\\frac{5}{6})^{3-k}$, giving $P(X=0)=\\frac{125}{216}$, $P(X=1)=\\frac{75}{216}$, $P(X=2)=\\frac{15}{216}$, $P(X=3)=\\frac{1}{216}$.',
            '3. **Mean & Variance via Linearity:** Instead of summing $k \\binom{3}{k} p^k q^{3-k}$, just add the 3 independent indicators: $E[X] = 3 \\cdot \\frac{1}{6} = 0.5$ and $\\text{Var}(X) = 3 \\cdot \\frac{5}{36} = \\frac{5}{12}$.',
          ],
          ahaMoment:
            'Look how much algebra this saves you: a $\\text{Binomial}(n, p)$ random variable is really just a **sum of $n$ independent $\\text{Bernoulli}(p)$ coin flips**! That immediately explains why $E[X]=np$, $\\text{Var}(X)=np(1-p)$, and why large-$n$ Binomials shape into a bell curve.',
        },
        theoremAndFormula: {
          statement:
            'If $X \\sim \\text{Bin}(n, p)$ (where $\\sim$ reads "follows the distribution") counts successes in $n$ independent $\\text{Bernoulli}(p)$ trials (or draws **with replacement**), its PMF, mean, variance, and linear shift-and-scale rules are:',
          formulaLatex:
            'P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}, \\quad E[X] = np, \\quad \\text{Var}(X) = np(1-p), \\quad \\text{Var}(aX + b) = a^2\\text{Var}(X)',
          plainEnglishDecoding:
            'Read the symbols cleanly: $k \\in \\{0, 1, \\dots, n\\}$ is the exact number of successes, $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ counts which $k$ trials succeeded, $p^k$ is the chance those $k$ succeeded, and $(1-p)^{n-k}$ is the chance the rest failed. Notice what happens under a shift-and-scale $Y = aX + b$: sliding every value by $+b$ moves the center by $+b$ without changing the spread at all, while multiplying by $a$ stretches the standard deviation by $|a|$ and therefore multiplies the variance by $a^2$.',
          workedMiniExamples: [
            {
              prompt: 'An urn has 5 white and 10 black balls. Draw 100 balls **with replacement**. What is the expected number of black balls?',
              solution:
                'With replacement makes every draw independent with $p = \\frac{10}{15} = \\frac{2}{3}$. Thus $S_{100} \\sim \\text{Bin}(100, \\frac{2}{3})$ and $E[S_{100}] = 100 \\times \\frac{2}{3} = \\frac{200}{3} \\approx 66.67$ (GATE 2025 Q.61).',
            },
            {
              prompt: 'Roll 100 fair dice independently. What is the probability that **at least one** die shows $1$?',
              solution:
                'Use the complement of $X=0$ (no die shows $1$): $P(X \\ge 1) = 1 - P(X=0) = 1 - (\\frac{5}{6})^{100}$ (GATE 2025 Q.45).',
            },
          ],
        },
        sandboxId: 'distribution-clt-lab',
        msqTraps: [
          {
            myth: 'Drawing $n$ balls **without** replacement also follows $\\text{Binomial}(n, p)$.',
            reality: 'Without replacement creates dependence (Hypergeometric distribution). Mean $E[X] = np$ **still holds** by linearity of expectation, but $\\text{Var}(X)$ is smaller by the finite-population factor $\\frac{N-n}{N-1}$.',
            counterExample: 'Draw $n=2$ balls without replacement from 1 red, 1 blue: $X$ is ALWAYS $1$, so $\\text{Var}(X)=0 \\neq 2(0.5)(0.5)=0.5$.',
          },
          {
            myth: '$\\text{Var}(aX + b) = a^2\\text{Var}(X) + b$ or $a\\text{Var}(X)$.',
            reality: 'Constants have zero variance and shift every outcome equally, so $+b$ disappears completely and $a$ gets squared: $\\text{Var}(aX+b) = a^2\\text{Var}(X)$.',
            counterExample: 'For $Y = -X$, $\\text{Var}(-X) = (-1)^2\\text{Var}(X) = +\\text{Var}(X) \\ge 0$ (variance can NEVER be negative!).',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 (ML)',
            targetWeek: 7,
            topic: 'Logistic Regression & Bernoulli MLE',
            whyItMatters: 'Binary classification targets $y_i \\in \\{0,1\\}$ are modeled as $\\text{Bernoulli}(\\sigma(w^T x_i))$, and maximizing the Bernoulli likelihood produces Binary Cross-Entropy.',
            pyqProof: 'GATE DA 2025 · Q.54 (Bernoulli unbiasedness & variance)',
          },
        ],
      },
      {
        id: 'm3-c1-3',
        title: 'Poisson & Geometric Distributions (Rare Events & Waiting Times)',
        subtitle: 'When $n$ is huge and $p$ is tiny (Poisson), or when you wait until the first success (Geometric)',
        priority: 'high-yield',
        buildsOn: 'Binomial trials & infinite exponential/geometric series',
        whyStudy:
          'Not every discrete problem has a fixed small $n$! Sometimes you don’t know the maximum number of trials at all — you want to count **how many rare arrivals happen in an hour** (website clicks, server crashes, network packets, radioactive decays) OR **how many independent tries it takes until your very first success** (retrying a flaky API, flipping until the first Head). The **Poisson** and **Geometric** distributions model these two exact real-world scenarios cleanly using a single parameter ($\\lambda$ or $p$), and both are frequent GATE DA staples (**2024 Q.11**, **2025 Q.41**, **2026 Q.45**).',
        groundRules: [
          '**Poisson Is the "Large $n$, Tiny $p$" Limit of Binomial:** Whenever $n \\to \\infty$ and $p \\to 0$ with the average rate $\\lambda = np$ held steady, $\\binom{n}{k}p^k(1-p)^{n-k}$ converges cleanly to $\\frac{e^{-\\lambda}\\lambda^k}{k!}$ (and because $\\sum_{k=0}^\\infty \\frac{\\lambda^k}{k!} = e^\\lambda$, multiplying by $e^{-\\lambda}$ guarantees total probability $= 1$!).',
          '**Poisson Signature — Mean Equals Variance ($\\lambda$):** Because $1 - p \\to 1$ in the rare-event limit, $\\text{Var} = np(1-p) \\to np = \\lambda$. Thus EVERY $\\text{Poisson}(\\lambda)$ satisfies $E[X] = \\text{Var}(X) = \\lambda$, giving the instant second-moment trick $E[X^2] = \\lambda + \\lambda^2$.',
          '**Check Which Geometric Convention Is Used ($\\{1, 2, \\dots\\}$ vs. $\\{0, 1, \\dots\\}$):** Counting **total trials up to and including** the first success starts at $k = 1$ with $E[X] = 1/p$. Counting **failures before** the first success starts at $\\ell = 0$ with $E[Y] = (1-p)/p = 1/p - 1$. Always read the given support before writing the mean!',
          '**Discrete Memorylessness — Past Failures Never Build Credit:** For independent coin flips, having already failed $s$ times in a row leaves the coin completely unchanged: $P(X > s + t \\mid X > s) = P(X > t) = (1-p)^t$. Geometric is the *unique* discrete distribution with this memoryless property.',
        ],
        toyExample: {
          title: 'Two Ways to Think About Rare Bugs vs. First-Hit Retries',
          scenario:
            '**(A) Server Crashes:** A cluster processes $1000$ jobs/hour, each crashing independently with tiny probability $p = 0.002$, so average crashes/hour is $\\lambda = np = 2$. **(B) Retrying a Flaky API:** Each call succeeds with probability $p = 0.25$ until the first success.',
          walkthroughSteps: [
            '1. **Poisson Limit (A):** Instead of computing $\\binom{1000}{k}(0.002)^k(0.998)^{1000-k}$, use $\\text{Poisson}(\\lambda=2)$: $P(K=0) = e^{-2} \\approx 0.1353$, $P(K=1) = 2e^{-2} \\approx 0.2707$.',
            '2. **Poisson Signature:** Notice $E[K] = \\lambda = 2$ AND $\\text{Var}(K) = \\lambda = 2$ — mean equals variance!',
            '3. **Geometric Waiting (B):** Let $X \\in \\{1, 2, 3, \\dots\\}$ be the trial of the first success: $P(X=1)=0.25$, $P(X=2)=0.75(0.25)=0.1875$, ..., and average wait is $E[X] = \\frac{1}{0.25} = 4$ calls.',
          ],
          ahaMoment:
            'Keep these two stories side by side in your mind: Poisson counts **how many rare hits land inside a fixed window** (with $\\text{Mean} = \\text{Variance} = \\lambda$), whereas Geometric counts **how many tries you wait for the very first hit** (with $\\text{Mean} = 1/p$).',
        },
        theoremAndFormula: {
          statement:
            'The **Poisson($\\lambda$)** distribution models rare counts $K \\in \\{0, 1, 2, \\dots\\}$ at average rate $\\lambda > 0$ (where $e \\approx 2.718$ is Euler’s number). The **Geometric($p$)** distribution models either total trials $X \\in \\{1, 2, \\dots\\}$ to the first success or failures $Y = X - 1 \\in \\{0, 1, 2, \\dots\\}$ before the first success.',
          formulaLatex:
            '\\text{Pois}(\\lambda): P(K=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!},\\; E[K]=\\text{Var}(K)=\\lambda \\qquad \\text{Geom}(p): P(X=k)=(1-p)^{k-1}p,\\; E[X]=\\frac{1}{p},\\; \\text{Var}(X)=\\frac{1-p}{p^2}',
          plainEnglishDecoding:
            'Decode both formulas intuitively: in $\\text{Geom}(p)$, hitting the first success on trial $k$ requires exactly $k-1$ failures in a row ($(1-p)^{k-1}$) followed by $1$ success ($p$), and if your success rate is $p = 1/4$ ($1$ in $4$ tries), of course you wait $1/p = 4$ tries on average! Here is why Geometric($p$) on $\\{1, 2, \\dots\\}$ is called **memoryless**: $P(X > s + t \\mid X > s) = P(X > t) = (1-p)^t$. Having already failed $s$ times in a row gives you zero "overdue credit"—the coin has no memory of your bad streak.',
          workedMiniExamples: [
            {
              prompt: 'If $X \\sim \\text{Poisson}(\\lambda)$ satisfies $E[X^2] = 6$, compute $P(X = 0)$.',
              solution:
                'Use $E[X^2] = \\text{Var}(X) + (E[X])^2 = \\lambda + \\lambda^2 = 6 \\implies (\\lambda+3)(\\lambda-2)=0$. Since $\\lambda > 0$, $\\lambda = 2$, so $P(X=0) = e^{-2}$.',
            },
            {
              prompt: 'Suppose $Y \\in \\{0, 1, 2, \\dots\\}$ has PMF $P(Y = \\ell) = q^\\ell (1 - q)$ with $q = 0.1$. Find $E[Y]$ and $P(Y \\ge 2)$.',
              solution:
                'Here $Y$ counts **failures before first success** ($p = 1 - q = 0.9$), so $E[Y] = \\frac{q}{1-q} = \\frac{0.1}{0.9} = \\frac{1}{9}$ and $P(Y \\ge 2) = q^2 = 0.01$ (this exact parameterization appeared in GATE 2025 Q.41!).',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'The mean of a Geometric($p$) random variable is always $1/p$.',
            reality: 'Check the **support**! If $X \\in \\{1, 2, \\dots\\}$ (trials *including* the success), $E[X] = 1/p$. If $Y \\in \\{0, 1, 2, \\dots\\}$ (failures *before* the success), $E[Y] = (1-p)/p = 1/p - 1$. Both have the same variance $\\frac{1-p}{p^2}$.',
            counterExample: 'For $p=1$ (guaranteed immediate success), $X=1$ with $E[X]=1$, whereas failures $Y=0$ with $E[Y]=0$.',
          },
          {
            myth: 'If $E[X] = \\text{Var}(X)$ for a discrete RV, $X$ must be Poisson.',
            reality: 'Every Poisson($\\lambda$) satisfies $E[X] = \\text{Var}(X) = \\lambda$ (tested in GATE 2024 Q.11), **however** the converse is false—other custom discrete distributions can match mean and variance.',
            counterExample: 'Let $P(X=0)=0.5$ and $P(X=2)=0.5$: $E[X]=1$ and $\\text{Var}(X)=1$, yet $X$ is not Poisson.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 1 (Prob & Stats)',
            targetWeek: 2,
            topic: 'Exponential Inter-Arrival Times & Poisson-CLT Limit',
            whyItMatters: 'When arrivals occur at Poisson rate $\\lambda$, the continuous waiting time between consecutive arrivals is $\\text{Exp}(\\lambda)$ (Ch.2), and $\\lfloor \\text{Exp}(\\lambda) \\rfloor$ discretizes right back to Geometric (GATE 2025 Q.41)!',
            pyqProof: 'GATE DA 2026 · Q.45 & GATE DA 2025 · Q.41',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm3-c1-htt-1',
        title: 'First-Step State Recurrences for Consecutive Streaks',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2024 · Q.36'],
        problemStatement:
          'A fair 6-sided die is rolled repeatedly until **two consecutive even numbers** appear. What is the expected number of rolls?',
        triggerCue:
          'Phrases like *"expected trials until $k$ consecutive successes"* or *"until pattern HT appears"*.',
        bruteForceTrap:
          'Trying to list all valid ending sequences ($OEE, EOEE, OEOEE, \\dots$) and sum an infinite series $\\sum_{n=2}^{\\infty} n\\, P(T=n)$ by hand.',
        mentalShift:
          'You only care about **how much of the streak you currently hold**! Define two states: $E_0 =$ expected remaining rolls with streak $0$, and $E_1 =$ expected remaining rolls with streak $1$ (last roll was even). Use the Law of Total Expectation after **one** roll!',
        steps: [
          {
            label: 'Step 1 — Write equation from State 0 ($E_0$)',
            detail:
              'From scratch, you spend $1$ roll. With prob $1/2$ it is even (move to State 1, needing $E_1$ more rolls); with prob $1/2$ it is odd (stay at State 0, needing $E_0$ more rolls): $E_0 = 1 + \\frac{1}{2}E_1 + \\frac{1}{2}E_0 \\implies E_0 = 2 + E_1$.',
          },
          {
            label: 'Step 2 — Write equation from State 1 ($E_1$)',
            detail:
              'Having 1 even already, you spend $1$ roll. With prob $1/2$ it is even (DONE! $0$ more rolls); with prob $1/2$ it is odd (streak resets to $0$, needing $E_0$ more rolls): $E_1 = 1 + \\frac{1}{2}(0) + \\frac{1}{2}E_0$.',
          },
          {
            label: 'Step 3 — Solve the $2\\times 2$ system',
            detail:
              'Substitute $E_1 = 1 + \\frac{1}{2}E_0$ into $E_0 = 2 + E_1$: $E_0 = 2 + 1 + \\frac{1}{2}E_0 \\implies \\frac{1}{2}E_0 = 3 \\implies E_0 = 6$ rolls!',
          },
        ],
        lockInTakeaway:
          'For $k=2$ consecutive successes each with probability $p$, the expected wait is always $\\frac{1}{p} + \\frac{1}{p^2}$ (here $2 + 4 = 6$). Never sum infinite series when a 2-state Markov recurrence solves it in 20 seconds.',
      },
      {
        id: 'm3-c1-htt-2',
        title: 'Conditioning on the Overlapping Cell in Grid / Matrix Binomials',
        difficulty: 'Rank-Decider',
        relatedPyqs: ['GATE DA 2026 · Q.64'],
        problemStatement:
          'Each entry of a $5 \\times 5$ matrix $A$ is independently $\\text{Bernoulli}(0.5)$. What is the probability that **row 2 sums to $3$** AND **column 3 sums to $3$**?',
        triggerCue:
          'Two Binomial sums sharing a **single overlapping variable** (like row $r$ and column $c$ intersecting at $A_{r,c}$).',
        bruteForceTrap:
          'Multiplying $P(\\text{row 2}=3) \\times P(\\text{col 3}=3)$ directly—this is **WRONG** because row 2 and column 3 both contain $A_{2,3}$ so they are NOT independent!',
        mentalShift:
          'Condition on the **only shared bridge variable** $A_{2,3} \\in \\{0, 1\\}$! Once $A_{2,3}$ is fixed, the remaining 4 cells of row 2 and the remaining 4 cells of column 3 are completely disjoint and independent $\\text{Bin}(4, 0.5)$ counts.',
        steps: [
          {
            label: 'Step 1 — Case $A_{2,3} = 1$ (prob $0.5$)',
            detail:
              'We need $2$ more ones in the other $4$ entries of row 2 AND $2$ more ones in the other $4$ entries of col 3: $\\frac{\\binom{4}{2}}{16} \\cdot \\frac{\\binom{4}{2}}{16} = \\frac{6}{16}\\cdot\\frac{6}{16} = \\frac{36}{256} = \\frac{9}{64}$.',
          },
          {
            label: 'Step 2 — Case $A_{2,3} = 0$ (prob $0.5$)',
            detail:
              'We need $3$ ones in the other $4$ entries of row 2 AND $3$ ones in the other $4$ entries of col 3: $\\frac{\\binom{4}{3}}{16} \\cdot \\frac{\\binom{4}{3}}{16} = \\frac{4}{16}\\cdot\\frac{4}{16} = \\frac{16}{256} = \\frac{4}{64}$.',
          },
          {
            label: 'Step 3 — Law of Total Probability',
            detail:
              '$0.5 \\left(\\frac{9}{64} + \\frac{4}{64}\\right) = \\frac{13}{128} \\approx 0.1016$ (compare to the naive wrong independent product $(10/32)^2 = 0.0977$!).',
          },
        ],
        lockInTakeaway:
          'Whenever two counts share 1–2 overlapping trials, condition on the overlap first—conditional independence immediately returns!',
      },
    ],
    arsenalCards: [
      {
        id: 'm3-c1-ars-1',
        badge: 'Discrete CDF Jump',
        whenYouSpot: 'A step-function CDF $F_X(x)$ and a question asking $P(X=a)$ or $P(a \\le X < b)$',
        directWeaponLatex: 'P(X=a) = F_X(a) - F_X(a^-), \\qquad P(a < X \\le b) = F_X(b) - F_X(a)',
        instantRule: 'Right-closed intervals subtract $F(a)$; left-closed intervals must subtract $F(a^-)$ to keep the jump at $a$.',
        tenSecondExample: 'If $F(2^-)=0.2, F(2)=0.5, F(4)=0.9$, then $P(X=2)=0.3$ and $P(2 \\le X \\le 4) = 0.9 - 0.2 = 0.7$.',
        oneFatalTrap: 'Treating discrete $P(a < X \\le b)$ like continuous $P(a \\le X \\le b)$ and dropping the jump mass at $a$.',
      },
      {
        id: 'm3-c1-ars-2',
        badge: 'Binomial vs Poisson',
        whenYouSpot: 'Independent count $S_n$ with replacement, or rare-event rate $\\lambda = np$',
        directWeaponLatex: 'E[\\text{Bin}]=np,\\; \\text{Var}[\\text{Bin}]=np(1-p) \\quad|\\quad E[\\text{Pois}]=\\text{Var}[\\text{Pois}]=\\lambda',
        instantRule: 'In Poisson($\\lambda$), $E[X^2] = \\lambda + \\lambda^2$; in Binomial($n,p$), variance is strictly smaller than mean ($np(1-p) < np$).',
        tenSecondExample: '100 draws with replacement ($p=2/3$): $E[S_{100}] = 200/3 \\approx 66.67$ in 3 seconds.',
        oneFatalTrap: 'Forgetting to square the coefficient in $\\text{Var}(aX+b) = a^2\\text{Var}(X)$.',
      },
      {
        id: 'm3-c1-ars-3',
        badge: 'Consecutive Streak',
        whenYouSpot: 'Expected trials until $2$ consecutive successes (each with prob $p$)',
        directWeaponLatex: 'E[\\text{2 consecutive } p] = \\frac{1}{p} + \\frac{1}{p^2}',
        instantRule: 'General $k$ consecutive successes with prob $p$ takes $\\sum_{j=1}^k p^{-j}$ expected trials.',
        tenSecondExample: 'Two consecutive even die rolls ($p=1/2$): $2 + 4 = 6$ rolls (GATE 2024 Q.36).',
        oneFatalTrap: 'Thinking "average 2 rolls for 1st even, plus 2 for 2nd = 4"—forgetting that failing the 2nd roll resets the entire streak!',
      },
    ],
    questions: [
      {
        id: 'm3-c1-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1',
        marks: 1,
        type: 'NAT',
        stem: 'A discrete random variable $X$ takes values in $\\{1, 2, 3, 4\\}$ with PMF $p_X(x) = c x$ for some constant $c > 0$. Compute the variance $\\text{Var}(X)$.',
        natAnswer: { min: 0.99, max: 1.01, exactDisplay: '1' },
        triggerHint: 'First normalize $\\sum_{x=1}^4 c x = 1$ to find $c$, then compute $E[X^2] - (E[X])^2$.',
        intuitiveSolution: [
          'Sum of PMF: $c(1 + 2 + 3 + 4) = 10c = 1 \\implies c = 0.1$.',
          '$E[X] = 0.1(1^2 + 2^2 + 3^2 + 4^2) = 0.1(1 + 4 + 9 + 16) = 3.0$.',
          '$E[X^2] = 0.1(1^3 + 2^3 + 3^3 + 4^3) = 0.1(1 + 8 + 27 + 64) = 10.0$.',
          '$\\text{Var}(X) = E[X^2] - (E[X])^2 = 10.0 - 3.0^2 = 1$.',
        ],
        directShortcutUsed: 'PMF normalization + $\\text{Var}(X) = E[X^2] - (E[X])^2$',
      },
      {
        id: 'm3-c1-q2',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #2',
        marks: 1,
        type: 'MCQ',
        stem: 'Let $X \\sim \\text{Poisson}(\\lambda)$ with $\\lambda > 0$. If $E[X^2] = 6$, what is $P(X = 0)$?',
        options: [
          { id: 'A', text: '$e^{-2}$', whyTrueOrFalse: 'Correct: $\\lambda + \\lambda^2 = 6 \\implies \\lambda = 2$, so $P(X=0)=e^{-2}$.' },
          { id: 'B', text: '$e^{-3}$', whyTrueOrFalse: 'Incorrect: $-3$ is the negative root of $\\lambda^2 + \\lambda - 6 = 0$, invalid since $\\lambda > 0$.' },
          { id: 'C', text: '$2e^{-2}$', whyTrueOrFalse: 'Incorrect: $2e^{-2}$ is $P(X=1)$, not $P(X=0)$.' },
          { id: 'D', text: '$e^{-6}$', whyTrueOrFalse: 'Incorrect: Confuses $E[X^2]=6$ with $\\lambda=6$.' },
        ],
        correctOptions: ['A'],
        triggerHint: 'Recall that for Poisson($\\lambda$), both $E[X]$ and $\\text{Var}(X)$ equal $\\lambda$.',
        intuitiveSolution: [
          'Write $E[X^2] = \\text{Var}(X) + (E[X])^2 = \\lambda + \\lambda^2$.',
          'Solve $\\lambda^2 + \\lambda - 6 = 0 \\implies (\\lambda + 3)(\\lambda - 2) = 0$. Since $\\lambda > 0$, $\\lambda = 2$.',
          'Thus $P(X=0) = \\frac{e^{-2} 2^0}{0!} = e^{-2}$.',
        ],
        directShortcutUsed: 'Poisson moment identity $E[X^2] = \\lambda + \\lambda^2$',
      },
      {
        id: 'm3-c1-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.11',
        year: 2024,
        marks: 1,
        type: 'MCQ',
        stem: 'Consider two statements about probability distributions:\n- **S1:** For a Poisson random variable $X$ with parameter $\\lambda > 0$, the mean equals the variance.\n- **S2:** For a Standard Normal random variable $Z \\sim \\mathcal{N}(0, 1)$, the mean is $0$ and the variance is $1$.\n\nWhich of the following is TRUE?',
        options: [
          { id: 'A', text: 'Both S1 and S2 are true', whyTrueOrFalse: 'Correct: $\\text{Poisson}(\\lambda)$ has $E[X]=\\text{Var}(X)=\\lambda$, and $\\mathcal{N}(0,1)$ has mean $0$, variance $1$.' },
          { id: 'B', text: 'S1 is true, S2 is false', whyTrueOrFalse: 'Incorrect: Standard Normal by definition has mean $0$ and variance $1$.' },
          { id: 'C', text: 'S1 is false, S2 is true', whyTrueOrFalse: 'Incorrect: Poisson mean and variance both equal $\\lambda$.' },
          { id: 'D', text: 'Both S1 and S2 are false', whyTrueOrFalse: 'Incorrect: Both fundamental distribution properties hold.' },
        ],
        correctOptions: ['A'],
        triggerHint: 'Check the defining mean and variance of $\\text{Poisson}(\\lambda)$ and $\\mathcal{N}(0,1)$.',
        intuitiveSolution: [
          '**Step 1 — Verify S1 from first principles (Poisson PMF and Maclaurin series):** A random variable $X \\sim \\text{Poisson}(\\lambda)$ with rate $\\lambda > 0$ has PMF $p_X(k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$ for $k = 0, 1, 2, \\dots$, normalized by the exponential series $\\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!} = e^{\\lambda}$. Compute the mean $E[X]$ directly (the $k=0$ term vanishes, so let $j = k - 1$): $$\\begin{aligned} E[X] &= \\sum_{k=0}^{\\infty} k\\,\\frac{e^{-\\lambda}\\lambda^k}{k!} = \\sum_{k=1}^{\\infty} \\frac{e^{-\\lambda}\\lambda^k}{(k-1)!} \\\\ &= \\lambda e^{-\\lambda} \\sum_{j=0}^{\\infty} \\frac{\\lambda^j}{j!} = \\lambda e^{-\\lambda} \\cdot e^{\\lambda} = \\lambda. \\qquad \\text{(Eq. 1)} \\end{aligned}$$',
          '**Step 2 — Derive $\\text{Var}(X)$ for $\\text{Poisson}(\\lambda)$ using the factorial moment $E[X(X-1)]$:** Notice $k(k-1)$ cancels cleanly with $k! = k(k-1)(k-2)!$ (the $k=0$ and $k=1$ terms vanish; set $m = k - 2$): $$\\begin{aligned} E[X(X-1)] &= \\sum_{k=2}^{\\infty} k(k-1)\\,\\frac{e^{-\\lambda}\\lambda^k}{k!} = \\lambda^2 e^{-\\lambda}\\sum_{m=0}^{\\infty} \\frac{\\lambda^m}{m!} = \\lambda^2 e^{-\\lambda} e^{\\lambda} = \\lambda^2. \\end{aligned}$$ Expanding $E[X(X-1)] = E[X^2] - E[X]$ gives $E[X^2] = \\lambda^2 + \\lambda$. Plugging this and (Eq. 1) into $\\text{Var}(X) = E[X^2] - (E[X])^2$: $$\\text{Var}(X) = (\\lambda^2 + \\lambda) - \\lambda^2 = \\lambda = E[X]. \\qquad \\text{(Eq. 2)}$$ Therefore **S1 is TRUE**.',
          '**Step 3 — Verify S2 from first principles (Standard Normal PDF):** A Standard Normal random variable $Z \\sim \\mathcal{N}(0, 1)$ has PDF $\\phi(z) = \\frac{1}{\\sqrt{2\\pi}} e^{-z^2/2}$ for $z \\in (-\\infty, \\infty)$, with total area $\\int_{-\\infty}^{\\infty} \\phi(z)\\,dz = 1$.\n- **Mean $E[Z]$:** The integrand $z\\,\\phi(z)$ is an **odd** function ($f(-z) = -f(z)$) integrated over the symmetric interval $(-\\infty, \\infty)$ (and is absolutely integrable), so $$E[Z] = \\int_{-\\infty}^{\\infty} z\\,\\frac{1}{\\sqrt{2\\pi}} e^{-z^2/2}\\,dz = 0. \\qquad \\text{(Eq. 3)}$$\n- **Variance $\\text{Var}(Z) = E[Z^2] - (E[Z])^2 = E[Z^2]$:** Integrate by parts with $u = z$ ($du = dz$) and $dv = z e^{-z^2/2}\\,dz$ ($v = -e^{-z^2/2}$): $$\\begin{aligned} \\text{Var}(Z) = E[Z^2] &= \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} z \\cdot \\left(z e^{-z^2/2}\\right)dz \\\\ &= \\frac{1}{\\sqrt{2\\pi}}\\Big[-z e^{-z^2/2}\\Big]_{-\\infty}^{\\infty} + \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} e^{-z^2/2}\\,dz \\\\ &= 0 + 1 = 1. \\end{aligned}$$ Therefore **S2 is TRUE**.',
          '**Step 4 — Conclude:** Since both **S1** and **S2** are true, the correct choice is **Option A**.',
        ],
        howToThink: [
          '**Visualize the two canonical shapes:** Picture $\\text{Poisson}(\\lambda)$ as rare-event counts whose spread grows right alongside its average ($\\text{Mean} = \\text{Var} = \\lambda$), and $\\mathcal{N}(0, 1)$ as the centered unit bell curve with peak at $0$ and inflection points at $\\pm 1$.',
          '**Spot the two structural cues:** Poisson is the rare-event limit of $\\text{Bin}(n, p)$ as $n \\to \\infty, p \\to 0$ with $np = \\lambda$ — so $\\text{Var} = np(1-p) \\to \\lambda(1) = \\lambda$. Standard Normal $\\mathcal{N}(\\mu, \\sigma^2) = \\mathcal{N}(0, 1)$ encodes $(\\text{mean},\\, \\text{variance})$ directly in its two parameters.',
          '**Sanity-check parameter conventions & traps:** Confirm both variances are strictly positive ($\\lambda > 0$ and $1 > 0$), and remember the converse trap: $E[X] = \\text{Var}(X)$ is *necessary* for Poisson, NOT sufficient to prove a distribution is Poisson!',
          '**Timed-Exam Shortcut:** Recall the canonical moment table directly — $\\text{Poisson}(\\lambda) \\implies (\\mu, \\sigma^2) = (\\lambda, \\lambda)$ and $\\mathcal{N}(0, 1) \\implies (\\mu, \\sigma^2) = (0, 1)$ — marking **Option A** in $5$ seconds.',
        ],
        directShortcutUsed: 'Direct canonical moments of Poisson and Standard Normal',
      },
      {
        id: 'm3-c1-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.61',
        year: 2025,
        marks: 2,
        type: 'NAT',
        stem: 'An urn contains $5$ white balls and $10$ black balls. A ball is drawn uniformly at random and then **replaced** back into the urn. This experiment is repeated $100$ times independently. What is the expected number of black balls drawn? (Round to two decimal places)',
        natAnswer: { min: 66.5, max: 66.8, exactDisplay: '66.67' },
        triggerHint: 'With replacement means every draw is an identical $\\text{Bernoulli}(p)$ trial with $p = 10/15$.',
        intuitiveSolution: [
          '**Step 1 — Define the urn probability and indicator random variables:** The urn contains $5$ white balls and $10$ black balls, giving $5 + 10 = 15$ total balls. On any single draw $i \\in \\{1, 2, \\dots, 100\\}$, define the indicator random variable: $$I_i = \\begin{cases} 1, & \\text{if draw } i \\text{ is a black ball,} \\\\ 0, & \\text{if draw } i \\text{ is a white ball.} \\end{cases}$$ Because the ball is drawn uniformly at random and **replaced** after every draw, the urn composition is identical ($5$ white, $10$ black) on every single trial, so each $I_i$ has success probability $$p = P(I_i = 1) = \\frac{10}{5 + 10} = \\frac{10}{15} = \\frac{2}{3} \\qquad \\text{(Eq. 1)}$$ and $P(I_i = 0) = 1 - \\frac{2}{3} = \\frac{1}{3}$.',
          '**Step 2 — Express the total count $S_{100}$ and compute each single-draw expectation:** Let $S_{100}$ be the total number of black balls drawn across all $100$ trials. Then $$S_{100} = I_1 + I_2 + \\dots + I_{100}.$$ For any single indicator $I_i$, its expectation directly from the PMF definition is: $$E[I_i] = 1 \\cdot P(I_i = 1) + 0 \\cdot P(I_i = 0) = 1 \\cdot \\frac{2}{3} + 0 \\cdot \\frac{1}{3} = \\frac{2}{3} \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Apply Linearity of Expectation (and identify the Binomial distribution):** Because draws are independent with constant $p = \\frac{2}{3}$, $S_{100} \\sim \\text{Binomial}\\left(n = 100,\\; p = \\frac{2}{3}\\right)$. Using Linearity of Expectation with (Eq. 2): $$\\begin{aligned} E[S_{100}] &= E[I_1 + I_2 + \\dots + I_{100}] \\\\ &= E[I_1] + E[I_2] + \\dots + E[I_{100}] \\\\ &= \\sum_{i=1}^{100} \\frac{2}{3} = 100 \\times \\frac{2}{3} = \\frac{200}{3}. \\end{aligned}$$',
          '**Step 4 — Convert the exact fraction to 2 decimal places:** Dividing $200$ by $3$: $$\\frac{200}{3} = 66.\\overline{6} \\approx 66.67.$$',
        ],
        howToThink: [
          '**Visualize the $100$-trial sequence as $100$ binary switches:** Each draw either adds $+1$ (black, probability $2/3$) or $+0$ (white, probability $1/3$) to your running count $S_{100} = \\sum_{i=1}^{100} I_i$.',
          '**Spot the replacement & linearity cues:** "With replacement" guarantees $S_{100} \\sim \\text{Bin}(100, 2/3)$ (independent identical trials). Notice that Linearity of Expectation $E[\\sum I_i] = \\sum E[I_i]$ works even *without* replacement for the mean — only the *variance* changes!',
          '**Sanity-check the magnitude and denominator:** The fraction of black balls in the urn is $10/15 = 2/3 \\approx 66.7\\%$, so out of $100$ draws you MUST expect roughly two-thirds of $100$ (between $60$ and $70$, never $10/5 = 2$ or $5/15$).',
          '**Timed-Exam Shortcut:** Spot total balls $= 5 + 10 = 15 \\implies p = \\frac{10}{15} = \\frac{2}{3}$, and apply $E[\\text{Bin}(n, p)] = np = 100 \\times \\frac{2}{3} = 66.67$ immediately.',
        ],
        directShortcutUsed: 'Binomial expectation $E[S_n] = np$',
      },
      {
        id: 'm3-c1-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.54',
        year: 2026,
        marks: 2,
        type: 'MSQ',
        stem: 'Let $X$ be a discrete random variable taking finitely many values $x_1 < x_2 < \\dots < x_m$ with $P(X = x_i) > 0$ for each $i$, and let $F(x) = P(X \\le x)$ be its cumulative distribution function (CDF). Which of the following statements MUST be true?',
        options: [
          { id: 'A', text: '$F(x)$ is a non-decreasing function on $\\mathbb{R}$', whyTrueOrFalse: 'True: If $a < b$, the event $\\{X \\le a\\} \\subseteq \\{X \\le b\\}$, so $F(a) \\le F(b)$.' },
          { id: 'B', text: '$F(x)$ has a jump discontinuity at every $x_i$', whyTrueOrFalse: 'True: At each $x_i$, $F(x_i) - F(x_i^-) = P(X = x_i) > 0$.' },
          { id: 'C', text: '$F(x)$ is continuous on $\\mathbb{R}$', whyTrueOrFalse: 'False: Discrete CDFs are staircase functions with jumps at positive-mass points.' },
          { id: 'D', text: '$\\lim_{x \\to -\\infty} F(x) = 0$ and $\\lim_{x \\to +\\infty} F(x) = 1$', whyTrueOrFalse: 'True: Universal boundary property of every valid CDF.' },
        ],
        correctOptions: ['A', 'B', 'D'],
        triggerHint: 'Visualize the staircase graph of a finite discrete CDF.',
        intuitiveSolution: [
          '**Step 1 — Write the exact formula for $F(x)$ from first principles:** Let $p_i = P(X = x_i) > 0$ for $i = 1, 2, \\dots, m$, where $x_1 < x_2 < \\dots < x_m$ and $\\sum_{i=1}^{m} p_i = 1$. By definition, the Cumulative Distribution Function is $$F(x) = P(X \\le x) = \\sum_{i:\\; x_i \\le x} p_i \\qquad \\text{(Eq. 1)}$$ Thus $F(x)$ is a piecewise-constant **staircase function**: $F(x) = 0$ for $x < x_1$, $F(x) = p_1 + \\dots + p_k$ on each half-open step $[x_k, x_{k+1})$, and $F(x) = 1$ for $x \\ge x_m$.',
          '**Step 2 — Test Option A (monotonicity):** Take any two real numbers $a < b$. Every outcome with $X \\le a$ automatically satisfies $X \\le b$, so the events obey $\\{X \\le a\\} \\subseteq \\{X \\le b\\}$. Splitting $\\{X \\le b\\}$ into two disjoint events gives: $$F(b) = P(X \\le b) = P(X \\le a) + P(a < X \\le b) = F(a) + \\underbrace{P(a < X \\le b)}_{\\ge 0} \\ge F(a).$$ Hence $F(x)$ is **non-decreasing on $\\mathbb{R}$**, so **Option A is TRUE**.',
          '**Step 3 — Test Options B and C (jumps vs. continuity at every $x_i$):** Fix any support point $x_k$. For any $x$ slightly to the left of $x_k$ (specifically $x \\in (x_{k-1}, x_k)$, or $x < x_1$ if $k=1$), the sum in (Eq. 1) stops at $x_{k-1}$, so the left-hand limit is $F(x_k^-) = \\lim_{x \\to x_k^-} F(x) = \\sum_{i=1}^{k-1} p_i$. At $x = x_k$ itself, $p_k$ enters the sum, so $F(x_k) = \\sum_{i=1}^{k} p_i$. Subtracting gives the exact jump height: $$F(x_k) - F(x_k^-) = \\sum_{i=1}^{k} p_i - \\sum_{i=1}^{k-1} p_i = p_k = P(X = x_k) > 0 \\qquad \\text{(Eq. 2)}$$ Because $F(x_k^-) \\neq F(x_k)$ at every $x_k$, $F(x)$ has a **jump discontinuity at every $x_i$** (**Option B is TRUE**), and therefore $F(x)$ is **NOT continuous** on $\\mathbb{R}$ (**Option C is FALSE**).',
          '**Step 4 — Test Option D (asymptotic limits at $\\pm\\infty$):** Since $X$ takes only the finite values $x_1 < \\dots < x_m$: for every $x < x_1$, $\\{X \\le x\\} = \\emptyset \\implies F(x) = 0$, so $\\lim_{x \\to -\\infty} F(x) = 0$; and for every $x \\ge x_m$, $\\{X \\le x\\} = \\Omega \\implies F(x) = \\sum_{i=1}^{m} p_i = 1$, so $\\lim_{x \\to +\\infty} F(x) = 1$. Therefore **Option D is TRUE**, giving **A, B, D**.',
        ],
        howToThink: [
          '**Visualize the staircase graph of $F(x)$:** Picture a flat floor at height $0$ to the left of $x_1$, a sudden vertical step up of size $p_i > 0$ at each $x_i$ (with a filled dot on top, open circle below), and a flat ceiling at height $1$ from $x_m$ onward.',
          '**Spot the discrete vs. continuous CDF cue:** All CDFs share monotonicity and limits $0 \\to 1$ (A and D). The defining split is continuity: **continuous** RVs have continuous CDFs (zero jumps), whereas **discrete** RVs have jump height $F(x_i) - F(x_i^-) = P(X = x_i) > 0$ at every support point!',
          '**Sanity-check with a 2-point concrete example:** Test a single fair coin $X \\in \\{0, 1\\}$ with $p_0 = p_1 = 0.5$: $F(0^-) = 0$ while $F(0) = 0.5$ (jump at $0$), $F(1^-) = 0.5$ while $F(1) = 1$ (jump at $1$), immediately disproving C and confirming A, B, D.',
          '**Timed-Exam Shortcut:** Apply the 4 universal CDF axioms (non-decreasing, right-continuous, $F(-\\infty)=0$, $F(+\\infty)=1$) plus the discrete jump identity $F(x_i) - F(x_i^-) = P(X = x_i) > 0$ to lock in **A, B, D** cleanly.',
        ],
        directShortcutUsed: 'CDF axioms + discrete jump-discontinuity structure',
      },
      {
        id: 'm3-c1-q6',
        tier: 'tricky',
        sourceLabel: 'GATE DA 2024 · Q.36',
        year: 2024,
        marks: 2,
        type: 'MCQ',
        stem: 'A fair $6$-sided die is rolled repeatedly and independently until **two consecutive even numbers** appear. What is the expected number of throws needed?',
        options: [
          { id: 'A', text: '$4$', whyTrueOrFalse: 'Incorrect: $4$ would be the wait for $2$ non-consecutive even numbers ($2+2$), ignoring streak resets on odd rolls.' },
          { id: 'B', text: '$6$', whyTrueOrFalse: 'Correct: Two-state recurrence gives $E_0 = 1/p + 1/p^2 = 2 + 4 = 6$.' },
          { id: 'C', text: '$8$', whyTrueOrFalse: 'Incorrect: Overestimates the reset penalty.' },
          { id: 'D', text: '$12$', whyTrueOrFalse: 'Incorrect: Corresponds to $p = 1/3$, not $p = 1/2$.' },
        ],
        correctOptions: ['B'],
        triggerHint: 'Define $E_0$ (no streak) and $E_1$ (one even just rolled) and write a $2\\times 2$ first-step system.',
        intuitiveSolution: [
          'Each roll is even with probability $p = 3/6 = 1/2$.',
          'From scratch: $E_0 = 1 + \\frac{1}{2}E_1 + \\frac{1}{2}E_0 \\implies E_0 = 2 + E_1$.',
          'After one even roll: $E_1 = 1 + \\frac{1}{2}(0) + \\frac{1}{2}E_0$.',
          'Solving gives $E_0 = 2 + 1 + \\frac{1}{2}E_0 \\implies E_0 = 6$.',
        ],
        directShortcutUsed: 'Two-state streak formula $\\frac{1}{p} + \\frac{1}{p^2} = 2 + 4 = 6$',
      },
    ],
  },
  {
    id: 'prob2-ch2',
    number: 2,
    title: 'Continuous Random Variables, PDF, CDF, Uniform, Exponential & Memorylessness',
    shortTitle: 'Continuous PDF/CDF & Exp',
    estimatedHours: 4.5,
    dayLabel: 'Week 2 · Day 4–5 (Part B)',
    tagline:
      'Let’s step smoothly from discrete staircases to continuous densities: you will see why $f_X(x) > 1$ is completely legal while $P(X=c)=0$, how to invert continuous CDF quantiles cleanly, and how Exponential memorylessness dissolves tough integrals in seconds.',
    syllabusMapping: [
      'Continuous random variables: Probability Density Function (PDF) and CDF',
      'Continuous Uniform distribution $U(a, b)$',
      'Exponential distribution $\\text{Exp}(\\lambda)$ and memoryless property',
      'Discretization of Exponential RVs & simple CDF event transformations',
    ],
    whatIsImportant: [
      'PDF normalization $\\int f_X(x)\\,dx = 1$, $f_X(x) = F_X\'(x)$, and why $f_X(x)$ CAN exceed $1$',
      'Median & quantile inversion from piecewise CDFs ($F_X(\\text{median}) = 0.5$, GATE 2025 Q.19)',
      'Direct CDF interval evaluation $P(X^2 \\le c) = F_X(\\sqrt{c}) - F_X(-\\sqrt{c})$ without computing $f_Y$ (GATE 2025 Q.39)',
      'Exponential survival $P(X > t) = e^{-\\lambda t}$, moments $E[X]=1/\\lambda, \\text{Var}(X)=1/\\lambda^2$ (GATE 2024 Q.57), memorylessness (GATE 2026 Q.34), and $\\lfloor X \\rfloor \\sim \\text{Geom}$ (GATE 2025 Q.41)',
    ],
    whatIsNotImportant: [
      'Gamma, Beta, Weibull, or Pareto distribution formulas (unless explicitly defined inside the question)',
      'Measure-theoretic Lebesgue integration or singular Cantor distributions',
    ],
    inboundStream: 'Module 1 Integration & Module 3 Ch.1 Discrete CDFs and Geometric waiting times.',
    outboundStream: [
      'Week 2 Ch.3 Normal Bell Curve & Joint/Conditional Continuous Densities',
      'Week 3 Sampling Distributions ($\\chi^2$, $t$) & Confidence Intervals',
      'Week 7 Continuous Likelihoods in Gaussian Naive Bayes & MLE',
    ],
    glossary: [
      {
        term: 'Probability Density Function (PDF)',
        symbol: '$f_X(x)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Probability **per unit length** — just like mass density (kg per meter) along a rod. A PDF is never negative and its total area equals $1$, yet its height $f_X(x)$ can easily exceed $1$ on a narrow interval!',
        whyItExists:
          'A continuous interval contains uncountably many real numbers, so assigning positive point probabilities would blow up to $\\infty$. Density solves this by storing probability as **area** under a curve.',
        howItWorks: [
          '**Two Validity Rules:** $f_X(x) \\ge 0$ everywhere AND $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$ (NO upper cap of $1$ on $f_X(x)$ itself!).',
          '**Interval Probability = Area:** $P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx$.',
        ],
        tinyExample: 'For $X \\sim U(0, 0.5)$, width is $0.5$ so the constant density height must be $f_X(x) = 2 > 1$.',
        howItConnects:
          'Directly beats the #1 continuous-RV MSQ trap (**GATE DA 2025 Q.19 & Q.39**) and underpins Uniform, Exponential, and Normal models.',
        prerequisiteTerms: ['Random Variable', 'PDF (Probability Density Function)'],
      },
      {
        term: 'Continuous CDF',
        symbol: '$F_X(x) = \\int_{-\\infty}^x f_X(t)\\,dt$',
        category: 'Probability & Stats',
        plainEnglish:
          'The smooth, jump-free area accumulated under the PDF curve from $-\\infty$ up to $x$. Differentiating $F_X(x)$ recovers the density $f_X(x)$ right back.',
        whyItExists:
          'Once you integrate $f_X$ once to get $F_X$, every future interval probability $P(a \\le X \\le b)$, median, or quantile reduces to quick arithmetic with zero extra integration.',
        howItWorks: [
          '**Fundamental Theorem Bridge:** $f_X(x) = \\frac{d}{dx} F_X(x)$ wherever $F_X$ is differentiable, and $P(a \\le X \\le b) = F_X(b) - F_X(a)$.',
          '**Zero Jumps Everywhere:** Unlike discrete staircases, a continuous RV’s CDF never jumps vertically because every point has $0$ mass.',
        ],
        tinyExample: 'For $U(0, 0.5)$, $F_X(x) = 2x$ on $[0, 0.5]$, and $F_X\'(x) = 2 = f_X(x)$.',
        howItConnects:
          'Links Module 1 derivatives/integrals directly to continuous probability, medians, and event-inversion PYQs.',
        prerequisiteTerms: ['Probability Density Function (PDF)', 'CDF (Cumulative Distribution Function)'],
      },
      {
        term: 'Zero Point-Mass Property',
        symbol: '$P(X = c) = 0$',
        category: 'Probability & Stats',
        plainEnglish:
          'For any continuous RV, a single exact real number has **zero width** and therefore zero area. That means `$<$` and `$\\le$` give the exact same probability every time.',
        whyItExists:
          'Prevents wasted time worrying about strict vs. inclusive inequalities on continuous intervals — and clarifies why $P(X = c) = 0$ does NOT mean $X = c$ is impossible!',
        howItWorks: [
          '**Zero-Width Integral:** $P(X = c) = \\int_c^c f_X(x)\\,dx = 0$ for every individual point $c \\in \\mathbb{R}$.',
          '**Endpoint Freedom:** $P(a < X < b) = P(a \\le X < b) = P(a < X \\le b) = P(a \\le X \\le b) = F_X(b) - F_X(a)$.',
        ],
        tinyExample: 'For continuous $X$, $P(1 < X < 3) = P(1 \\le X \\le 3) = F_X(3) - F_X(1)$.',
        howItConnects:
          'Frequently tested in GATE DA conceptual MSQs contrasting discrete vs. continuous RVs (**GATE DA 2025 Q.19**).',
        prerequisiteTerms: ['Probability Density Function (PDF)', 'Continuous CDF'],
      },
      {
        term: 'Support',
        category: 'Probability & Stats',
        plainEnglish:
          'The region of real numbers where the density $f_X(x)$ is **strictly positive** (where the random variable can actually land). Always check the support limits before you integrate!',
        whyItExists:
          'Integrating over the wrong limits (like $-\\infty$ to $\\infty$ instead of $[0, \\infty)$ for Exponential, or forgetting a triangular boundary in 2D) is one of the easiest ways to lose marks on easy NATs.',
        howItWorks: [
          '**Zero Outside Support:** Outside the support, $f_X(x) = 0$ — so $F_X(x) = 0$ to the left of the support and $F_X(x) = 1$ to the right of it.',
          '**Boundary Check:** Every normalization $\\int_{\\text{support}} f_X(x)\\,dx = 1$ and expectation $\\int_{\\text{support}} x f_X(x)\\,dx$ integrates ONLY over the support.',
        ],
        tinyExample: 'The support of $\\text{Exp}(\\lambda)$ is $[0, \\infty)$, while the support of $U(a, b)$ is $[a, b]$.',
        howItConnects:
          'Critical first step in every PDF normalization, median, and Ch.3 2D joint-support independence test.',
        prerequisiteTerms: ['Probability Density Function (PDF)'],
      },
      {
        term: 'Median & Quantile',
        symbol: '$F_X(q_p) = p$',
        category: 'Probability & Stats',
        plainEnglish:
          'The **$p$-quantile** $q_p$ is the cutoff where exact fraction $p$ of the probability lies to the left. The **median** is simply the $50\\%$ balance mark where $F_X(m) = 0.5$.',
        whyItExists:
          'While the mean can be dragged wildly by extreme outliers or heavy tails, the median and quantiles cleanly pin down exact percentile cutoffs (and critical values for confidence intervals!).',
        howItWorks: [
          '**Median Equation:** Solve $F_X(m) = \\int_{-\\infty}^m f_X(x)\\,dx = 0.5$ for $m$.',
          '**General $p$-Quantile:** Solve $F_X(q_p) = p$ (e.g., $p = 0.25$ is Q1, $p = 0.75$ is Q3, and $p = 0.95$ is the $95$th percentile).',
        ],
        tinyExample: 'If $F_X(x) = \\frac{x-t}{4-t}$ on $[t, 4]$ has median $3$, setting $\\frac{3-t}{4-t} = 0.5$ gives $t = 2$.',
        howItConnects:
          'Directly solves GATE DA parameter-from-median NAT questions and z/t critical cutoffs in Module 5 Inference.',
        prerequisiteTerms: ['Continuous CDF'],
      },
      {
        term: 'Continuous Uniform Distribution',
        symbol: '$U(a, b)$',
        category: 'Probability & Stats',
        plainEnglish:
          'A completely **flat density** over $[a, b]$ where every sub-interval of equal length is equally likely. Its mean is the midpoint $\\frac{a+b}{2}$ and its variance is $\\frac{(b-a)^2}{12}$.',
        whyItExists:
          'Models total ignorance over a bounded range (random arrival minute, random hash coordinate, neural-net weight initialization) and turns integrals into simple length ratios!',
        howItWorks: [
          '**PDF & CDF:** $f_X(x) = \\frac{1}{b - a}$ and $F_X(x) = \\frac{x - a}{b - a}$ for $x \\in [a, b]$.',
          '**Moments (Memorize the `/12`!):** $E[X] = \\frac{a + b}{2}$ and $\\text{Var}(X) = \\frac{(b - a)^2}{12}$.',
        ],
        tinyExample: 'For $T \\sim U(0, 10)$, $P(2 \\le T \\le 5) = \\frac{5 - 2}{10} = 0.3$ with zero integration.',
        howItConnects:
          'Foundation for Ch.3 2D geometric area-ratio problems and order-statistic / uniform-random GATE PYQs.',
        prerequisiteTerms: ['Probability Density Function (PDF)', 'Support'],
      },
      {
        term: 'Exponential Distribution',
        symbol: '$\\text{Exp}(\\lambda)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Models the **continuous waiting time** until the next Poisson arrival at rate $\\lambda > 0$. Notice that its mean ($1/\\lambda$) and standard deviation ($1/\\lambda$) are identical, so its variance is $1/\\lambda^2$.',
        whyItExists:
          'If arrivals follow $\\text{Poisson}(\\lambda)$ per unit time, the gap between consecutive arrivals is automatically $\\text{Exp}(\\lambda)$ — making it the core model for server lifetimes, call gaps, and queuing.',
        howItWorks: [
          '**PDF & CDF ($x \\ge 0$):** $f_X(x) = \\lambda e^{-\\lambda x}$ and $F_X(x) = 1 - e^{-\\lambda x}$ (with survival $P(X > x) = e^{-\\lambda x}$).',
          '**Rate vs. Mean Caution:** Always check whether the question gives the **rate $\\lambda$** or the **mean $\\mu = 1/\\lambda$**! Here $E[X] = \\frac{1}{\\lambda}$ and $\\text{Var}(X) = \\frac{1}{\\lambda^2}$.',
        ],
        tinyExample: 'At rate $\\lambda = 0.5$/year, average lifetime is $E[X] = 2$ years and $\\text{Var}(X) = 4$.',
        howItConnects:
          'Heavily tested in GATE DA via memoryless conditional probabilities, survival ratios, and minimum-of-exponentials ($\\min \\sim \\text{Exp}(\\sum \\lambda_i)$).',
        prerequisiteTerms: ['Euler’s Number & Exponential Function', 'Poisson Distribution', 'Survival (Tail) Function'],
      },
      {
        term: 'Survival (Tail) Function',
        symbol: '$S(t) = P(X > t) = 1 - F_X(t)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The chance that a lifetime or waiting time lasts **strictly longer than $t$**. For $\\text{Exp}(\\lambda)$, survival is just $e^{-\\lambda t}$, which turns interval probabilities into $e^{-\\lambda a} - e^{-\\lambda b}$.',
        whyItExists:
          'Reliability and waiting-time questions almost always ask "what is the chance it lasts at least $t$?" — working directly with $S(t) = e^{-\\lambda t}$ avoids messy $(1 - e^{-\\lambda t})$ sign errors.',
        howItWorks: [
          '**Interval Shortcut:** $P(a < X \\le b) = S(a) - S(b)$ (cleanly drops the `1 -` terms!).',
          '**Minimum of Independent Lifetimes:** $\\min(X_1, \\dots, X_n) > t \\iff$ ALL $X_i > t$, so $S_{\\min}(t) = \\prod_{i=1}^n S_i(t)$!',
        ],
        tinyExample: 'For $\\text{Exp}(\\lambda)$, $P(X \\ge 2) = e^{-2\\lambda} = 0.25$ immediately gives $\\lambda = \\ln 2$.',
        howItConnects:
          'Streamlines every Exponential reliability and minimum-waiting-time GATE DA NAT question.',
        prerequisiteTerms: ['Continuous CDF'],
      },
      {
        term: 'Memoryless Property',
        symbol: '$P(X > s+t \\mid X > s) = P(X > t)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The **"ageless light bulb"** superpower unique to $\\text{Exp}(\\lambda)$ among continuous distributions: surviving $s$ hours already does not age the bulb — your remaining wait behaves brand new!',
        whyItExists:
          'Turns intimidating conditional-probability integrals $P(X > s + t \\mid X > s)$ into an instant 1-second rewrite $P(X > t) = e^{-\\lambda t}$ because the past history $s$ cancels out completely.',
        howItWorks: [
          '**One-Line Proof:** $\\frac{P(X > s + t)}{P(X > s)} = \\frac{e^{-\\lambda(s + t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(X > t)$.',
          '**Uniqueness Fact:** $\\text{Exp}(\\lambda)$ is the **ONLY** continuous memoryless distribution (and $\\text{Geom}(p)$ is the ONLY discrete one!).',
        ],
        tinyExample: 'If $P(X > 5) = 0.35$, then $P(X > 10 \\mid X > 5) = P(X > 5) = 0.35$ in one second.',
        howItConnects:
          'Signature GATE DA speed shortcut for Exponential conditional survival and residual-lifetime questions.',
        prerequisiteTerms: ['Exponential Distribution', 'Survival (Tail) Function', 'Conditional Probability & Bayes’ Rule'],
      },
      {
        term: 'CDF Event Inversion',
        symbol: '$P(g(X) \\le c)$',
        category: 'Probability & Stats',
        plainEnglish:
          'A time-saving trick: instead of finding the new PDF of $Y = g(X)$, **solve the inequality $g(X) \\le c$ directly for $X$** and plug the endpoints straight into $F_X$.',
        whyItExists:
          'Deriving a transformed PDF via Jacobians is slow and breaks easily on non-monotonic maps like $Y = X^2$. Inverting the inequality straight back to $X$ is faster and completely error-proof.',
        howItWorks: [
          '**Step 1 (Isolate $X$):** Rewrite the event $\\{g(X) \\le c\\}$ in terms of $X$ (watch for sign flips when dividing by negatives or taking square roots!).',
          '**Step 2 (Read Off $F_X$):** Express the resulting interval(s) using $F_X(b) - F_X(a)$ directly — differentiate wrt $c$ ONLY if the question asks for $f_Y(c)$.',
        ],
        tinyExample: '$P(X^2 \\le 0.25) = P(-0.5 \\le X \\le 0.5) = F_X(0.5) - F_X(-0.5)$.',
        howItConnects:
          'Fastest method for GATE DA transformed-RV questions (e.g., $Y = X^2$, $Y = e^X$, $Y = |X|$).',
        prerequisiteTerms: ['Continuous CDF', 'Zero Point-Mass Property'],
      },
    ],
    generatorId: 'exp-memoryless-gen',
    concepts: [
      {
        id: 'm3-c2-1',
        title: 'Continuous RVs: PDF vs. CDF, Point-Zero Mass & Event Inversion',
        subtitle: 'Why density is probability-per-unit-length (so $f_X(x)$ can beat $1$!) and how $F_X$ handles transforms cleanly',
        priority: 'core-pillar',
        buildsOn: 'Definite integrals, Fundamental Theorem of Calculus & discrete CDFs',
        whyStudy:
          'Discrete PMFs work for integer counts, yet real measurements — server latency, temperature, stock returns, or a model’s continuous weight — can take **uncountably many real values**! If you tried assigning even a tiny positive probability like $0.00001$ to every real number in $[0, 1]$, the total probability would blow up to $+\\infty$. Mathematicians solved this by switching from point mass to **density** $f_X(x)$ (probability *per unit length*, whose **area** under the curve gives probability). Understanding why a PDF height can legally be $5$ or $100$ while total area equals $1$, and why every single exact point has $P(X = c) = 0$, prevents the most frequent GATE DA MSQ traps (**2025 Q.19 & Q.39**).',
        groundRules: [
          '**$f_X(x)$ Is Density (Height), NOT Probability (Area):** Probability is always an **area** $\\int_a^b f_X(x)\\,dx$, NEVER a single curve height $f_X(x)$. Because $\\text{base} \\times \\text{height} = 1$, squeezing a distribution onto a narrow interval of width $0.2$ *forces* the PDF height to climb to $f_X(x) = 5 > 1$ — completely valid as long as $f_X(x) \\ge 0$ and $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$!',
          '**Single Points Always Carry Zero Probability ($P(X = c) = 0$):** A single point $c$ on the real line has width $0$, so $\\int_c^c f_X(x)\\,dx = 0$ automatically. Consequently, strict `$<$` and non-strict `$\\le$` give the exact same probability for continuous RVs: $P(a < X < b) = P(a \\le X \\le b) = F_X(b) - F_X(a)$.',
          '**Continuous CDF $F_X(x)$ Has Zero Jumps & Differentiates to $f_X(x)$:** Because no point has positive mass, $F_X(x) = P(X \\le x) = \\int_{-\\infty}^x f_X(t)\\,dt$ is a smooth, continuous, non-decreasing curve from $0$ to $1$. By the Fundamental Theorem of Calculus, differentiating $F_X(x)$ recovers the density: $f_X(x) = F_X\'(x)$.',
          '**Median & Quantiles Read Straight Off $F_X(x)$:** The median $m$ is simply the half-area cutoff where $F_X(m) = 0.5$ (and the $q$-th quantile solves $F_X(x_q) = q$). For transformed events like $P(X^2 \\le 0.25)$, isolate $X$ first ($-0.5 \\le X \\le 0.5$) and read $F_X(0.5) - F_X(-0.5)$ directly without even computing a new PDF!',
        ],
        toyExample: {
          title: 'Throwing a Dart at a Narrow $[0, 0.5]$ Meter Strip',
          scenario:
            'Suppose a dart lands uniformly at random somewhere inside the narrow interval $[0, 0.5]$ meters. What height $f_X(x)$ must the density curve have?',
          walkthroughSteps: [
            '1. **Area Must Equal 1:** The base of the rectangle has width $0.5$. For $\\text{width} \\times \\text{height} = 1$, the height MUST be $f_X(x) = \\frac{1}{0.5} = 2$!',
            '2. **$f_X(x) > 1$ Is Legal!** Even though $f_X(0.25) = 2 > 1$, nothing broke because $f_X(x)$ is **density** (probability per meter), NOT probability.',
            '3. **Single Points Have Zero Mass:** The probability of hitting $x = 0.250000\\dots$ has width $0$, so $P(X = 0.25) = 0$. Consequently, $P(X < 0.25) = P(X \\le 0.25) = 2 \\times 0.25 = 0.5$.',
            '4. **Smooth Ramp CDF:** $F_X(x) = \\int_0^x 2\\,dt = 2x$ on $[0, 0.5]$ — zero jumps, strictly $F_X\'(x) = f_X(x)$.',
          ],
          ahaMoment:
            'Here is the analogy that keeps PDF and CDF straight forever: think of $f_X(x)$ as **mass density (kg per meter)** along a rod and $F_X(x)$ as **total accumulated weight** up to point $x$. Density can easily exceed $1$ on a short rod, whereas accumulated probability $F_X(x)$ always stays inside $[0, 1]$.',
        },
        theoremAndFormula: {
          statement:
            'A continuous random variable $X$ is governed by a non-negative Probability Density Function (PDF) $f_X(x) \\ge 0$ whose total area over $\\mathbb{R}$ (all real numbers) equals $1$. Its Cumulative Distribution Function (CDF) $F_X(x) = P(X \\le x)$ is continuous everywhere on $\\mathbb{R}$, non-decreasing, and recovers the PDF via differentiation wherever $F_X$ is differentiable.',
          formulaLatex:
            '\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1, \\qquad P(a \\le X \\le b) = \\int_{a}^{b} f_X(x)\\,dx = F_X(b) - F_X(a), \\qquad f_X(x) = \\frac{d}{dx}F_X(x)',
          plainEnglishDecoding:
            'Read the three formulas as one tight loop: (1) total area under $f_X(x)$ equals $1$, (2) the probability of landing between $a$ and $b$ is the area under $f_X(x)$ from $a$ to $b$ — or simply the CDF difference $F_X(b) - F_X(a)$ if you already have $F_X$, and (3) slope of CDF = height of PDF ($F_X\'(x) = f_X(x)$). Notice how forgiving continuous endpoints are: because $P(X=c)=0$ at every single point, open, half-open, and closed intervals $(a,b)$, $[a,b)$, $(a,b]$, and $[a,b]$ all carry the exact same probability $F_X(b) - F_X(a)$.',
          workedMiniExamples: [
            {
              prompt: 'A continuous RV has CDF $F_X(x) = \\frac{x-t}{4-t}$ on $[t, 4]$ ($0$ below $t$, $1$ above $4$). If the median is $3$, find $t$.',
              solution:
                'By definition of median, $F_X(3) = 0.5 \\implies \\frac{3-t}{4-t} = \\frac{1}{2} \\implies 6 - 2t = 4 - t \\implies t = 2$ (GATE 2025 Q.19).',
            },
            {
              prompt: 'Given $F_X(x) = \\frac{1}{4}(x+1)^2$ on $[-1, 1]$, compute $P(X^2 \\le 0.25)$.',
              solution:
                'Rewrite the event directly on $X$: $X^2 \\le 0.25 \\iff -0.5 \\le X \\le 0.5$. Evaluate $F_X(0.5) - F_X(-0.5) = \\frac{1}{4}(1.5^2 - 0.5^2) = \\frac{1}{4}(2.25 - 0.25) = 0.5$ (GATE 2025 Q.39).',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'Every valid PDF satisfies $0 \\le f_X(x) \\le 1$ everywhere.',
            reality: '**FALSE!** Only $f_X(x) \\ge 0$ and $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$ are required. Whenever support width is $< 1$, the PDF MUST exceed $1$ somewhere!',
            counterExample: '$X \\sim U(0, 0.2)$ has constant PDF $f_X(x) = 5 > 1$ on $[0, 0.2]$.',
          },
          {
            myth: 'If $P(X = a) = 0$, then the outcome $X = a$ is impossible.',
            reality: 'In continuous probability, **every single point** has probability $0$ even though the dart must land *somewhere*! Probability $0$ does not mean empty/impossible set.',
            counterExample: 'Every real number $x \\in [0, 1]$ for $U(0,1)$ has $P(X=x)=0$, yet $P(X \\in [0,1]) = 1$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 (ML)',
            targetWeek: 7,
            topic: 'Continuous Likelihood & Positive Log-Likelihoods',
            whyItMatters: 'Because a PDF $f_X(x)$ can exceed $1$, a continuous log-likelihood $\\sum \\ln f_X(x_i)$ can legitimately be **positive**—unlike discrete log-probabilities which are always $\\le 0$!',
          },
        ],
      },
      {
        id: 'm3-c2-2',
        title: 'Continuous Uniform Distribution $U(a, b)$',
        subtitle: 'Flat density over $[a, b]$, why variance divides by $12$, and inverse-transform sampling',
        priority: 'high-yield',
        buildsOn: 'Definite integration of polynomials & affine variance scaling',
        whyStudy:
          'When you know a quantity lies between $a$ and $b$ and have zero reason to favor one spot over another — a random bus arrival time, rounding error in floating-point arithmetic, or initializing neural network weights — the **Continuous Uniform Distribution** $U(a, b)$ is the cleanest model of pure, unbiased uncertainty. Better still, Python’s `random.random()` ($U(0, 1)$) is the universal seed from which *every* other continuous distribution (Exponential, Normal, Cauchy) is generated via inverse-transform sampling, and 2D Uniform rectangles appear directly in GATE DA (**2024 Q.56**).',
        groundRules: [
          '**Equal Length = Equal Probability:** Because the PDF $f_X(x) = \\frac{1}{b-a}$ is completely flat across $[a, b]$ (and $0$ outside), probability is literally just the fraction of total length: $P(c \\le X \\le d) = \\frac{d - c}{b - a}$ for any $[c, d] \\subseteq [a, b]$.',
          '**Every $U(a, b)$ Is a Shifted, Stretched Copy of $U(0, 1)$:** Writing $X = a + (b - a)U$ where $U \\sim U(0, 1)$ proves both formulas instantly: $E[X] = a + (b-a)(\\frac{1}{2}) = \\frac{a+b}{2}$ and $\\text{Var}(X) = (b-a)^2 \\text{Var}(U) = \\frac{(b-a)^2}{12}$.',
          '**Why the Denominator Is Specifically $12$:** For unit $U(0, 1)$, $E[U] = \\frac{1}{2}$ and $E[U^2] = \\int_0^1 u^2\\,du = \\frac{1}{3}$, so $\\text{Var}(U) = \\frac{1}{3} - (\\frac{1}{2})^2 = \\frac{1}{3} - \\frac{1}{4} = \\frac{1}{12}$. Never confuse $12$ with $4$ or $6$!',
          '**Shift Invariance of Variance:** Sliding the entire interval $[a, b]$ to $[a+100, b+100]$ leaves the width $(b-a)$ untouched, so $\\text{Var}(X) = \\frac{(b-a)^2}{12}$ depends ONLY on the width $(b-a)$, never on $a$ or $b$ individually.',
        ],
        toyExample: {
          title: 'Bus Arriving Uniformly Between 8:00 and 8:10',
          scenario:
            'Your morning bus arrives at a uniformly random minute $T \\sim U(0, 10)$ after 8:00 AM.',
          walkthroughSteps: [
            '1. **Flat Height:** Total width is $10$, so $f_T(t) = \\frac{1}{10}$ for $0 \\le t \\le 10$.',
            '2. **Interval Probability = Length Fraction:** Probability you wait between $2$ and $5$ minutes is simply $\\frac{5-2}{10} = 0.3$.',
            '3. **Mean & Why $/12$ in Variance:** Center of symmetry is $E[T] = \\frac{0+10}{2} = 5$. For unit $U(0,1)$, $E[U] = \\frac{1}{2}$ and $E[U^2] = \\int_0^1 u^2\\,du = \\frac{1}{3}$, so $\\text{Var}(U) = \\frac{1}{3} - \\frac{1}{4} = \\frac{1}{12}$. Scaling width to $10$ multiplies variance by $10^2$: $\\text{Var}(T) = \\frac{100}{12} \\approx 8.33$.',
          ],
          ahaMoment:
            'Notice that every $U(a, b)$ is simply a shifted and stretched copy $a + (b-a)U$ of the unit $U(0,1)$—which explains right away why the center is $\\frac{a+b}{2}$ and the variance scales to $\\frac{(b-a)^2}{12}$.',
        },
        theoremAndFormula: {
          statement:
            'For $X \\sim U(a, b)$ with $a < b$, the PDF $f_X(x)$ is constant at height $\\frac{1}{b-a}$ on $[a, b]$ ($0$ outside) and the CDF $F_X(x) = \\frac{x-a}{b-a}$ climbs linearly from $0$ at $a$ to $1$ at $b$.',
          formulaLatex:
            'f_X(x) = \\frac{1}{b-a}\\; (a \\le x \\le b), \\qquad E[X] = \\frac{a+b}{2}, \\qquad \\text{Var}(X) = \\frac{(b-a)^2}{12}',
          plainEnglishDecoding:
            'Remember the notation $[a, b]$ means the closed interval from $a$ to $b$, and $(b-a)$ is simply its total width. You never need calculus for a Uniform sub-interval $[c, d] \\subseteq [a, b]$: just divide the sub-interval’s length by the total length to get $P(c \\le X \\le d) = \\frac{d - c}{b - a}$.',
          workedMiniExamples: [
            {
              prompt: 'For $X \\sim U[-2, 6]$, compute $E[X]$, $\\text{Var}(X)$, and $P(|X - 2| \\le 1)$.',
              solution:
                'Width $b-a = 8$. $E[X] = \\frac{-2+6}{2} = 2$, $\\text{Var}(X) = \\frac{8^2}{12} = \\frac{16}{3}$. Event $|X-2|\\le 1 \\iff X \\in [1, 3]$ has length $2$, so probability is $\\frac{2}{8} = 0.25$.',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'The variance of $U(a, b)$ is $\\frac{(b-a)^2}{4}$ or $\\frac{b^2-a^2}{12}$.',
            reality: 'The denominator is **$12$**, and the numerator uses **width squared** $(b-a)^2$, NOT $b^2-a^2$! Shifting $[a, b] \\to [a+c, b+c]$ never changes variance.',
            counterExample: 'For $U(10, 12)$, width is $2$, so $\\text{Var} = \\frac{2^2}{12} = \\frac{1}{3}$, identical to $U(0, 2)$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 1 & Sec 7 (Sampling)',
            targetWeek: 3,
            topic: 'Inverse Transform Sampling ($F^{-1}(U)$)',
            whyItMatters: 'Simulating $X \\sim \\text{Exp}(\\lambda)$ or any continuous distribution in Python starts from $U \\sim U(0,1)$ and sets $X = F_X^{-1}(U) = -\\frac{1}{\\lambda}\\ln(1 - U)$.',
          },
        ],
      },
      {
        id: 'm3-c2-3',
        title: 'Exponential Distribution, Memorylessness & Discretization',
        subtitle: 'Why $P(X > t) = e^{-\\lambda t}$ makes integrals vanish and turns $\\lfloor X \\rfloor$ into Geometric',
        priority: 'core-pillar',
        buildsOn: 'Poisson rate $\\lambda$ & improper integrals $\\int_0^\\infty e^{-\\lambda x}\\,dx$',
        whyStudy:
          'When customers arrive at a server or photons hit a sensor at a steady Poisson rate of $\\lambda$ events per hour, what is the distribution of the **continuous waiting time $X$ until the very next event**? It is the **Exponential($\\lambda$) distribution** — the continuous twin of the Geometric distribution! Because waiting longer than $t$ means "zero Poisson arrivals in $[0, t]$", its survival tail collapses to a single effortless formula $P(X > t) = e^{-\\lambda t}$. GATE DA tests Exponential properties almost every single year (**2024 Q.57**, **2025 Q.21**, **2025 Q.41**).',
        groundRules: [
          '**Always Work With the Survival Function $P(X > t) = e^{-\\lambda t}$:** Instead of integrating $\\lambda e^{-\\lambda x}$, memorize that the upper tail is exact $e^{-\\lambda t}$ (so CDF is $F_X(t) = 1 - e^{-\\lambda t}$). Any interval probability $P(a \\le X < b)$ drops out immediately as $e^{-\\lambda a} - e^{-\\lambda b}$.',
          '**Rate $\\lambda$ vs. Mean $1/\\lambda$ (Check Parameterization First!):** Faster arrival rate $\\lambda$ means *shorter* waiting time! So with rate $\\lambda$ in $f_X(x) = \\lambda e^{-\\lambda x}$, the mean is $E[X] = \\frac{1}{\\lambda}$, standard deviation is ALSO $\\frac{1}{\\lambda}$, and variance is $\\text{Var}(X) = \\frac{1}{\\lambda^2}$ (squared!).',
          '**Continuous Memorylessness Comes From the Exponent Law $e^{-\\lambda(s+t)} = e^{-\\lambda s}e^{-\\lambda t}$:** Dividing $P(X > s + t)$ by $P(X > s)$ cancels $e^{-\\lambda s}$ completely, leaving $P(X > t)$! An Exponential clock never ages and never accumulates "overdue" probability.',
          '**Flooring an Exponential Always Produces a Geometric RV:** Setting $Y = \\lfloor X \\rfloor$ (drop the decimal part of $X$) splits $[0, \\infty)$ into unit intervals $[\\ell, \\ell+1)$, giving $P(Y = \\ell) = e^{-\\lambda \\ell}(1 - e^{-\\lambda}) = q^\\ell(1 - q)$ with $q = e^{-\\lambda}$ — an exact Geometric distribution on $\\{0, 1, 2, \\dots\\}$!',
        ],
        toyExample: {
          title: 'The Ageless Light Bulb ($\\lambda = 0.5$ failures/year)',
          scenario:
            'Suppose a router chip has lifetime $X \\sim \\text{Exp}(\\lambda = 0.5)$ years, so its average lifetime is $E[X] = 1/0.5 = 2$ years and survival probability is $P(X > t) = e^{-0.5 t}$.',
          walkthroughSteps: [
            '1. **Survival at 5 Years:** $P(X > 5) = e^{-0.5(5)} = e^{-2.5} \\approx 0.0821$.',
            '2. **Now Condition on Surviving 5 Years:** Suppose the chip has already run cleanly for $5$ years ($X > 5$). What is $P(X > 10 \\mid X > 5)$?',
            '3. **Cancel the Exponentials:** $P(X > 10 \\mid X > 5) = \\frac{P(X > 10)}{P(X > 5)} = \\frac{e^{-5}}{e^{-2.5}} = e^{-2.5} = P(X > 5)$!',
            '4. **Ageless Meaning:** Surviving $5$ years didn’t wear out the chip at all—the probability of lasting *5 more years* is still $P(X > 5)$!',
          ],
          ahaMoment:
            'Here is the quick operational rule for memorylessness: whenever you see $P(X > s + t \\mid X > s)$ for an Exponential RV, just **subtract the already-survived time $s$ from both sides** and read off $P(X > t)$!',
        },
        theoremAndFormula: {
          statement:
            'An Exponential random variable $X \\sim \\text{Exp}(\\lambda)$ with positive rate $\\lambda > 0$ has PDF $f_X(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$ ($0$ for $x < 0$), survival tail $P(X > x) = e^{-\\lambda x}$, equal mean and standard deviation $1/\\lambda$, and is the **unique** continuous positive distribution satisfying memorylessness.',
          formulaLatex:
            'f_X(x) = \\lambda e^{-\\lambda x}\\; (x \\ge 0), \\quad P(X > x) = e^{-\\lambda x}, \\quad E[X] = \\frac{1}{\\lambda}, \\quad \\text{Var}(X) = \\frac{1}{\\lambda^2}, \\quad P(X > s+t \\mid X > s) = P(X > t)',
          plainEnglishDecoding:
            'Decode $\\lambda$ as "average events per unit time" and $1/\\lambda$ as "average time per event." Skip integrating $\\lambda e^{-\\lambda x}$ altogether in the exam: any interval probability $P(a \\le X < b)$ is simply the survival difference $P(X \\ge a) - P(X \\ge b) = e^{-\\lambda a} - e^{-\\lambda b}$.',
          workedMiniExamples: [
            {
              prompt: 'Let $X \\sim \\text{Exp}(\\ln 10)$ and define the integer floor $Y = \\lfloor X \\rfloor$. Find $q$ such that $P(Y = \\ell) = q^\\ell (1 - q)$ for $\\ell = 0, 1, 2, \\dots$.',
              solution:
                '$P(Y = \\ell) = P(\\ell \\le X < \\ell + 1) = e^{-\\ell\\ln 10} - e^{-(\\ell+1)\\ln 10} = (e^{-\\ln 10})^\\ell (1 - e^{-\\ln 10})$. Hence $q = e^{-\\ln 10} = 0.1$ (GATE 2025 Q.41)!',
            },
            {
              prompt: 'If $X \\sim \\text{Exp}(\\lambda)$ satisfies $5 E[X] = \\text{Var}(X)$, find $\\lambda$.',
              solution:
                'Plug in $E[X] = \\frac{1}{\\lambda}$ and $\\text{Var}(X) = \\frac{1}{\\lambda^2}$: $\\frac{5}{\\lambda} = \\frac{1}{\\lambda^2} \\implies \\lambda = \\frac{1}{5} = 0.2$ (GATE 2024 Q.57).',
            },
          ],
        },
        sandboxId: 'distribution-clt-lab',
        msqTraps: [
          {
            myth: 'In $\\text{Exp}(\\theta)$, $\\theta$ is always the mean $E[X]$.',
            reality: 'GATE DA uses **rate** parameterization $\\lambda$, where $f_X(x)=\\lambda e^{-\\lambda x}$ and $E[X]=1/\\lambda$. Always inspect the given formula or $P(X>t)$ to be 100% sure whether rate $\\lambda$ or scale $\\beta=1/\\lambda$ is used.',
            counterExample: 'If $P(X \\ge 2) = 0.25$, then $e^{-2\\lambda} = 0.25 \\implies \\lambda = \\ln 2$ (GATE 2025 Q.21), whereas the mean is $1/\\ln 2$.',
          },
          {
            myth: '$\\text{Var}(X) = \\frac{1}{\\lambda}$ for Exponential($\\lambda$).',
            reality: 'The **standard deviation** is $\\frac{1}{\\lambda}$ (equal to the mean!), so the **variance** is $(\\frac{1}{\\lambda})^2 = \\frac{1}{\\lambda^2}$.',
            counterExample: 'For $\\text{Exp}(\\lambda = 0.2)$, $E[X] = 5$ and $\\text{Var}(X) = 25 = 5 E[X]$, NOT $5$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 1 & Sec 7',
            targetWeek: 3,
            topic: 'Competing Exponential Clocks & Markov Chains',
            whyItMatters: 'For independent $X_1 \\sim \\text{Exp}(\\lambda_1)$ and $X_2 \\sim \\text{Exp}(\\lambda_2)$, $\\min(X_1, X_2) \\sim \\text{Exp}(\\lambda_1 + \\lambda_2)$ and $P(X_1 < X_2) = \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm3-c2-htt-1',
        title: 'Bypass Integrals with the Exponential Survival Identity',
        difficulty: 'Moderate',
        relatedPyqs: ['GATE DA 2025 · Q.21', 'GATE DA 2025 · Q.41', 'GATE DA 2026 · Q.34'],
        problemStatement:
          'Suppose $X \\sim \\text{Exp}(\\lambda)$ satisfies $P(X > 5) = 0.35$. Compute $P(X > 10 \\mid X > 5)$ and determine $P(1 \\le \\lfloor X \\rfloor \\le 2)$ in terms of $q = e^{-\\lambda}$.',
        triggerCue:
          'Seeing an **Exponential** RV with conditional inequalities $P(X > s+t \\mid X > s)$ or integer floor $\\lfloor X \\rfloor$.',
        bruteForceTrap:
          'First solving $\\lambda = -\\frac{1}{5}\\ln(0.35)$, then setting up $\\int_{10}^{\\infty} \\lambda e^{-\\lambda x}\\,dx$ divided by $\\int_5^\\infty \\lambda e^{-\\lambda x}\\,dx$.',
        mentalShift:
          'Never compute $\\lambda$ unless asked! Exponential problems live cleanly in **survival space** $S(x) = e^{-\\lambda x} = q^x$ where $q = e^{-\\lambda}$. Conditioning simply shifts the clock back to $0$.',
        steps: [
          {
            label: 'Step 1 — Memoryless shift',
            detail:
              '$P(X > 10 \\mid X > 5) = P(X > 5 + 5 \\mid X > 5) = P(X > 5) = 0.35$ directly—zero $\\ln$ or $\\exp$ calculations!',
          },
          {
            label: 'Step 2 — Integer floor interval via $q = e^{-\\lambda}$',
            detail:
              '$\\{1 \\le \\lfloor X \\rfloor \\le 2\\} \\iff \\{1 \\le X < 3\\}$, so $P(1 \\le \\lfloor X \\rfloor \\le 2) = S(1) - S(3) = q - q^3$.',
          },
        ],
        lockInTakeaway:
          'Translate every Exponential inequality immediately into $S(t) = P(X > t) = e^{-\\lambda t}$ and use $P(X > s+t \\mid X > s) = P(X > t)$.',
      },
      {
        id: 'm3-c2-htt-2',
        title: 'Stay in CDF Space for Event Transformations ($X^2 \\le c$)',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2025 · Q.39'],
        problemStatement:
          'Given the continuous CDF $F_X(x) = \\frac{1}{4}(x+1)^2$ on $[-1, 1]$ ($0$ below $-1$, $1$ above $1$), compute $P(X^2 \\le 0.25)$.',
        triggerCue:
          'Given $F_X(x)$ and asked for $P(g(X) \\le c)$ such as $P(X^2 \\le c)$ or $P(|X - a| \\le b)$.',
        bruteForceTrap:
          'Differentiating $F_X(x)$ to find $f_X(x)$, deriving the Jacobian PDF of $Y = X^2$ on $[0, 1]$, and integrating $f_Y(y)$ from $0$ to $0.25$.',
        mentalShift:
          'Skip the PDF of $Y$ entirely! Invert the inequality **inside the probability** to express $\\{g(X) \\le c\\}$ as an interval $[a, b]$ on $X$, then evaluate $F_X(b) - F_X(a)$ directly.',
        steps: [
          {
            label: 'Step 1 — Unpack the square inequality on $X$',
            detail:
              '$X^2 \\le 0.25 \\iff -0.5 \\le X \\le 0.5$. (Make sure to include BOTH negative and positive branches!)',
          },
          {
            label: 'Step 2 — Subtract the CDF at the endpoints',
            detail:
              'Since $X$ is continuous, $P(-0.5 \\le X \\le 0.5) = F_X(0.5) - F_X(-0.5) = \\frac{1}{4}(1.5^2 - 0.5^2) = \\frac{1}{4}(2.25 - 0.25) = 0.5$.',
          },
        ],
        lockInTakeaway:
          'Never differentiate a given CDF just to integrate it back again—solve the inequality for $X$ and subtract $F_X(\\text{upper}) - F_X(\\text{lower})$.',
      },
    ],
    arsenalCards: [
      {
        id: 'm3-c2-ars-1',
        badge: 'PDF vs CDF Core',
        whenYouSpot: 'Continuous PDF/CDF parameter solving, median, or $P(X^2 \\le c)$',
        directWeaponLatex: 'F_X(\\text{median}) = 0.5, \\qquad P(a \\le X \\le b) = F_X(b) - F_X(a)',
        instantRule: 'PDF $f_X(x) = F_X\'(x)$ can exceed $1$; point mass $P(X=c) = 0$; stay in CDF space whenever possible.',
        tenSecondExample: 'If $F_X(x) = \\frac{x-t}{4-t}$ has median $3$, solve $\\frac{3-t}{4-t} = 0.5 \\implies t = 2$.',
        oneFatalTrap: 'Rejecting a valid PDF just because $f_X(x) > 1$ on a narrow interval.',
      },
      {
        id: 'm3-c2-ars-2',
        badge: 'Exp Memoryless',
        whenYouSpot: '$X \\sim \\text{Exp}(\\lambda)$, $P(X > s+t \\mid X > s)$, or $\\lfloor X \\rfloor$',
        directWeaponLatex: 'P(X > t) = e^{-\\lambda t}, \\quad E[X]=\\frac{1}{\\lambda}, \\quad \\text{Var}(X)=\\frac{1}{\\lambda^2}',
        instantRule: 'Drop conditioning age $s$: $P(X > s+t \\mid X > s) = P(X > t)$; and $\\lfloor \\text{Exp}(\\lambda) \\rfloor \\sim \\text{Geom}$ with $q = e^{-\\lambda}$.',
        tenSecondExample: 'Given $P(X>5)=0.35$, $P(X>10\\mid X>5) = P(X>5) = 0.35$ immediately.',
        oneFatalTrap: 'Confusing $\\text{SD}[X] = 1/\\lambda$ with $\\text{Var}(X) = 1/\\lambda^2$.',
      },
      {
        id: 'm3-c2-ars-3',
        badge: 'Uniform $U(a,b)$',
        whenYouSpot: 'Continuous Uniform distribution on $[a, b]$',
        directWeaponLatex: 'E[X] = \\frac{a+b}{2}, \\qquad \\text{Var}(X) = \\frac{(b-a)^2}{12}',
        instantRule: 'Any sub-interval probability is pure length ratio $\\frac{d-c}{b-a}$; shifting $[a,b]$ leaves variance fixed.',
        tenSecondExample: 'For $X \\sim U[-1, 5]$, $E[X]=2$ and $\\text{Var}(X) = 36/12 = 3$.',
        oneFatalTrap: 'Using $(b^2-a^2)/12$ or dividing by $4$ instead of $12$.',
      },
    ],
    questions: [
      {
        id: 'm3-c2-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1',
        marks: 1,
        type: 'NAT',
        stem: 'A continuous random variable $X$ has PDF $f_X(x) = c x$ for $0 \\le x \\le 0.5$, and $0$ otherwise. Find the value of the normalizing constant $c$.',
        natAnswer: { min: 7.99, max: 8.01, exactDisplay: '8' },
        triggerHint: 'Set $\\int_0^{0.5} c x\\,dx = 1$ (and note why $f_X(0.5)=4 > 1$ is completely valid!).',
        intuitiveSolution: [
          'Integrate over the support $[0, 0.5]$: $\\int_0^{0.5} c x\\,dx = c \\left[\\frac{x^2}{2}\\right]_0^{0.5} = c \\cdot \\frac{0.25}{2} = \\frac{c}{8}$.',
          'Set $\\frac{c}{8} = 1 \\implies c = 8$. (Notice $f_X(0.5) = 8(0.5) = 4 > 1$, proving PDFs can exceed $1$!)',
        ],
        directShortcutUsed: 'PDF area normalization $\\int f_X(x)\\,dx = 1$',
      },
      {
        id: 'm3-c2-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.19',
        year: 2025,
        marks: 1,
        type: 'MCQ',
        stem: 'Let $X$ be a continuous random variable with CDF $F_X(x) = 0$ for $x < t$, $F_X(x) = \\frac{x - t}{4 - t}$ for $t \\le x \\le 4$, and $F_X(x) = 1$ for $x > 4$ (where $t < 4$). If the **median** of $X$ is $3$, what is the value of $t$?',
        options: [
          { id: 'A', text: '$2$', whyTrueOrFalse: 'Correct: $F_X(3) = \\frac{3-t}{4-t} = 0.5 \\implies 6 - 2t = 4 - t \\implies t = 2$.' },
          { id: 'B', text: '$1$', whyTrueOrFalse: 'Incorrect: Gives $F_X(3) = 2/3 \\neq 0.5$.' },
          { id: 'C', text: '$0$', whyTrueOrFalse: 'Incorrect: Gives $F_X(3) = 3/4 \\neq 0.5$.' },
          { id: 'D', text: '$-1$', whyTrueOrFalse: 'Incorrect: Gives $F_X(3) = 4/5 \\neq 0.5$.' },
        ],
        correctOptions: ['A'],
        triggerHint: 'The median $m$ of a continuous RV satisfies $F_X(m) = 0.5$.',
        intuitiveSolution: [
          '**Step 1 — State the definition of the median for a continuous random variable:** By definition, a median $m$ of a continuous random variable $X$ splits the total probability mass exactly in half: $$P(X \\le m) = 0.5 \\iff F_X(m) = \\frac{1}{2} \\qquad \\text{(Eq. 1)}$$ We are given that the median is $m = 3$, and the CDF is $$F_X(x) = \\begin{cases} 0, & x < t, \\\\ \\dfrac{x - t}{4 - t}, & t \\le x \\le 4, \\\\ 1, & x > 4, \\end{cases} \\qquad (t < 4).$$',
          '**Step 2 — Locate $m = 3$ inside the support $[t, 4]$:** Because $F_X(x) = 0$ for $x < t$ and $F_X(x) = 1$ for $x > 4$, the value $F_X(3) = \\frac{1}{2}$ can ONLY occur inside the active interval $t \\le 3 \\le 4$ (so $t < 3 < 4$). Substituting $x = 3$ into the middle branch of $F_X(x)$ and equating to $\\frac{1}{2}$ via (Eq. 1): $$\\frac{3 - t}{4 - t} = \\frac{1}{2} \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Solve (Eq. 2) step-by-step for $t$:** Since $t < 4$, $4 - t > 0$, so cross-multiplying preserves equivalence: $$\\begin{aligned} 2(3 - t) &= 1 \\cdot (4 - t) \\\\ 6 - 2t &= 4 - t \\\\ 6 - 4 &= 2t - t \\\\ 2 &= t. \\end{aligned}$$',
          '**Step 4 — Verify the domain and spot the Uniform geometry:** With $t = 2$, we confirm $t = 2 < 4$, $3 \\in [2, 4]$, and $F_X(3) = \\frac{3 - 2}{4 - 2} = \\frac{1}{2}$ (exact!). Moreover, differentiating $F_X(x)$ on $(2, 4)$ gives constant PDF $f_X(x) = \\frac{1}{4 - 2} = \\frac{1}{2}$, confirming $X \\sim \\text{Uniform}[2, 4]$ whose midpoint is $\\frac{2 + 4}{2} = 3$. This matches **Option A**.',
        ],
        howToThink: [
          '**Visualize the CDF ramp from $0$ to $1$:** $F_X(x) = \\frac{x-t}{4-t}$ is a straight line climbing linearly from $(t, 0)$ to $(4, 1)$; height $0.5$ sits right at the horizontal midpoint between $t$ and $4$.',
          '**Spot the quantile/median cue:** For ANY continuous RV, "median $= m$" immediately translates into the algebraic equation $F_X(m) = 0.5$ — you never need to differentiate into a PDF first!',
          '**Sanity-check your solved parameter:** Always plug $t = 2$ back into the domain constraint ($t < 3 < 4$) and into $F_X(3) = \\frac{3 - 2}{4 - 2} = 0.5$ to catch sign mistakes instantly.',
          '**Timed-Exam Shortcut:** Recognize linear CDF on $[t, 4]$ as $\\text{Uniform}[t, 4]$, whose median is the midpoint $\\frac{t + 4}{2} = 3 \\implies t + 4 = 6 \\implies t = 2$ in $5$ seconds.',
        ],
        directShortcutUsed: 'Continuous median $F_X(m) = 0.5$ / Uniform midpoint',
      },
      {
        id: 'm3-c2-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.21',
        year: 2025,
        marks: 1,
        type: 'MCQ',
        stem: 'Let $X \\sim \\text{Exp}(\\lambda)$ be an exponential random variable with rate parameter $\\lambda > 0$. If $P(X \\ge 2) = 0.25$, what is the value of $\\lambda$?',
        options: [
          { id: 'A', text: '$\\ln 2$', whyTrueOrFalse: 'Correct: $e^{-2\\lambda} = 0.25 = 2^{-2} \\implies \\lambda = \\ln 2$.' },
          { id: 'B', text: '$\\ln 4$', whyTrueOrFalse: 'Incorrect: Drops the factor of $2$ in $e^{-2\\lambda}$.' },
          { id: 'C', text: '$0.5$', whyTrueOrFalse: 'Incorrect: Confuses $e^{-2\\lambda}$ with $1 - 2\\lambda$.' },
          { id: 'D', text: '$\\frac{1}{\\ln 2}$', whyTrueOrFalse: 'Incorrect: $\\frac{1}{\\ln 2}$ is the mean $E[X]$, not the rate $\\lambda$.' },
        ],
        correctOptions: ['A'],
        triggerHint: 'Use the survival function $P(X \\ge t) = e^{-\\lambda t}$.',
        intuitiveSolution: [
          '**Step 1 — Write the PDF of $X \\sim \\text{Exp}(\\lambda)$ and derive the tail integral $P(X \\ge 2)$:** An exponential random variable with rate parameter $\\lambda > 0$ has probability density function $$f_X(x) = \\begin{cases} \\lambda e^{-\\lambda x}, & x \\ge 0, \\\\ 0, & x < 0. \\end{cases}$$ Because $X$ is continuous, $P(X \\ge 2) = P(X > 2) = \\int_2^{\\infty} f_X(x)\\,dx$. Evaluate this improper integral explicitly: $$\\begin{aligned} P(X \\ge 2) &= \\int_{2}^{\\infty} \\lambda e^{-\\lambda x}\\,dx \\\\ &= \\Big[-e^{-\\lambda x}\\Big]_{2}^{\\infty} \\\\ &= \\left(-\\lim_{b \\to \\infty} e^{-\\lambda b}\\right) - \\left(-e^{-2\\lambda}\\right) \\\\ &= 0 + e^{-2\\lambda} = e^{-2\\lambda}. \\qquad \\text{(Eq. 1)} \\end{aligned}$$',
          '**Step 2 — Equate (Eq. 1) to the given tail probability $0.25$:** We are given $P(X \\ge 2) = 0.25 = \\frac{1}{4}$, so $$e^{-2\\lambda} = \\frac{1}{4} = 2^{-2} \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Solve (Eq. 2) for $\\lambda$ line-by-line using natural logarithms:** Take $\\ln(\\cdot)$ on both sides of (Eq. 2): $$\\begin{aligned} \\ln\\left(e^{-2\\lambda}\\right) &= \\ln\\left(2^{-2}\\right) \\\\ -2\\lambda &= -2\\ln 2 \\\\ \\lambda &= \\frac{-2\\ln 2}{-2} = \\ln 2. \\end{aligned}$$',
          '**Step 4 — Verify and match the option:** Plugging $\\lambda = \\ln 2 \\approx 0.693 > 0$ back into (Eq. 1) gives $e^{-2\\ln 2} = (e^{\\ln 2})^{-2} = 2^{-2} = \\frac{1}{4} = 0.25$, confirming **Option A**. (Beware Option D: $\\frac{1}{\\ln 2}$ is the *mean* $E[X] = \\frac{1}{\\lambda}$, not the rate $\\lambda$!)',
        ],
        howToThink: [
          '**Visualize the decaying tail area:** Picture the $\\text{Exp}(\\lambda)$ density curve starting at height $\\lambda$ at $x=0$ and decaying smoothly; $P(X \\ge 2)$ is the right-tail area from $2$ to $\\infty$, which equals $e^{-2\\lambda}$.',
          '**Spot the rate vs. mean parameterization cue:** The stem explicitly calls $\\lambda$ the **rate parameter** ($f_X(x) = \\lambda e^{-\\lambda x}$, mean $1/\\lambda$), so the survival function is $e^{-\\lambda t}$ (NOT $e^{-t/\\lambda}$).',
          '**Sanity-check using half-life intuition:** Notice $P(X \\ge 2) = 0.25 = (0.5)^2$ means $2$ units is **two half-lives**, so one half-life is $t_{1/2} = 1$. Since $e^{-\\lambda t_{1/2}} = 0.5 \\implies \\lambda = \\frac{\\ln 2}{t_{1/2}} = \\ln 2$!',
          '**Timed-Exam Shortcut:** Jump straight to the survival identity $P(X \\ge t) = e^{-\\lambda t}$: $e^{-2\\lambda} = 2^{-2} \\implies \\lambda = \\ln 2$ in $10$ seconds.',
        ],
        directShortcutUsed: 'Exponential survival formula $P(X \\ge t) = e^{-\\lambda t}$',
      },
      {
        id: 'm3-c2-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.57',
        year: 2024,
        marks: 2,
        type: 'NAT',
        stem: 'Let $X$ be an exponential random variable with rate parameter $\\lambda > 0$ (PDF $f_X(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$). If $5 E[X] = \\text{Var}(X)$, find the value of $\\lambda$.',
        natAnswer: { min: 0.19, max: 0.21, exactDisplay: '0.2' },
        triggerHint: 'Substitute $E[X] = 1/\\lambda$ and $\\text{Var}(X) = 1/\\lambda^2$.',
        intuitiveSolution: [
          '**Step 1 — Derive $E[X]$ directly from the given PDF via integration by parts:** We are given $f_X(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$ ($\\lambda > 0$). By definition of continuous expectation, $$E[X] = \\int_{0}^{\\infty} x\\,\\lambda e^{-\\lambda x}\\,dx.$$ Choose $u = x$ ($du = dx$) and $dv = \\lambda e^{-\\lambda x}\\,dx$ ($v = -e^{-\\lambda x}$): $$\\begin{aligned} E[X] &= \\Big[-x e^{-\\lambda x}\\Big]_{0}^{\\infty} + \\int_{0}^{\\infty} e^{-\\lambda x}\\,dx \\\\ &= (0 - 0) + \\left[-\\frac{e^{-\\lambda x}}{\\lambda}\\right]_{0}^{\\infty} \\\\ &= 0 - \\left(-\\frac{1}{\\lambda}\\right) = \\frac{1}{\\lambda}. \\qquad \\text{(Eq. 1)} \\end{aligned}$$',
          '**Step 2 — Derive $E[X^2]$ and $\\text{Var}(X)$ directly from first principles:** Compute $E[X^2] = \\int_0^{\\infty} x^2 \\lambda e^{-\\lambda x}\\,dx$ using integration by parts with $u = x^2$ ($du = 2x\\,dx$) and $dv = \\lambda e^{-\\lambda x}\\,dx$ ($v = -e^{-\\lambda x}$): $$\\begin{aligned} E[X^2] &= \\Big[-x^2 e^{-\\lambda x}\\Big]_{0}^{\\infty} + \\int_{0}^{\\infty} 2x e^{-\\lambda x}\\,dx \\\\ &= 0 + \\frac{2}{\\lambda}\\underbrace{\\int_{0}^{\\infty} x\\,\\lambda e^{-\\lambda x}\\,dx}_{E[X] = 1/\\lambda} = \\frac{2}{\\lambda} \\cdot \\frac{1}{\\lambda} = \\frac{2}{\\lambda^2}. \\end{aligned}$$ Now apply $\\text{Var}(X) = E[X^2] - (E[X])^2$: $$\\text{Var}(X) = \\frac{2}{\\lambda^2} - \\left(\\frac{1}{\\lambda}\\right)^2 = \\frac{2 - 1}{\\lambda^2} = \\frac{1}{\\lambda^2} \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Substitute (Eq. 1) and (Eq. 2) into the given condition $5 E[X] = \\text{Var}(X)$:** $$5\\left(\\frac{1}{\\lambda}\\right) = \\frac{1}{\\lambda^2} \\qquad \\text{(Eq. 3)}$$ Because $\\lambda > 0$, we may safely multiply both sides of (Eq. 3) by $\\lambda^2$ without introducing an extraneous root: $$\\begin{aligned} 5\\lambda &= 1 \\\\ \\lambda &= \\frac{1}{5} = 0.2. \\end{aligned}$$',
          '**Step 4 — Sanity-check by plugging $\\lambda = 0.2$ back in:** With $\\lambda = 0.2$, $E[X] = \\frac{1}{0.2} = 5$ and $\\text{Var}(X) = \\frac{1}{(0.2)^2} = \\frac{1}{0.04} = 25$. Indeed $5 E[X] = 5(5) = 25 = \\text{Var}(X)$!',
        ],
        howToThink: [
          '**Visualize the units of $\\text{Exp}(\\lambda)$:** If $X$ is a waiting time in seconds, then $\\lambda$ has units of $\\text{s}^{-1}$, so the mean $E[X] = 1/\\lambda$ has units of $\\text{s}$ and the variance $\\text{Var}(X) = 1/\\lambda^2$ has units of $\\text{s}^2$ (meaning $\\text{SD}(X) = E[X] = 1/\\lambda$!).',
          '**Spot the rate vs. scale trap:** Always verify the PDF printed in the stem: here $f_X(x) = \\lambda e^{-\\lambda x}$ confirms $\\lambda$ is the **rate** ($E[X] = 1/\\lambda$), NOT the mean $\\beta$ ($E[X] = \\beta$).',
          '**Sanity-check your final number:** Plug $\\lambda = 0.2$ back into both sides: $E[X] = 5$ and $\\text{Var}(X) = 5^2 = 25$, so $5 E[X] = 25 = \\text{Var}(X)$ checks out effortlessly!',
          '**Timed-Exam Shortcut:** Use the $\\text{Exp}(\\lambda)$ identity $\\text{Var}(X) = (E[X])^2$: the condition $5 E[X] = (E[X])^2$ (with $E[X] > 0$) gives $E[X] = 5$ immediately, so $\\lambda = \\frac{1}{E[X]} = \\frac{1}{5} = 0.2$.',
        ],
        directShortcutUsed: 'Exponential moments $E[X] = 1/\\lambda, \\text{Var}(X) = 1/\\lambda^2$',
      },
      {
        id: 'm3-c2-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.39',
        year: 2025,
        marks: 2,
        type: 'MCQ',
        stem: 'A continuous random variable $X$ has CDF $F_X(x) = 0$ for $x < -1$, $F_X(x) = \\frac{1}{4}(x+1)^2$ for $-1 \\le x \\le 1$, and $F_X(x) = 1$ for $x > 1$. What is $P(X^2 \\le 0.25)$?',
        options: [
          { id: 'A', text: '$0.25$', whyTrueOrFalse: 'Incorrect: Evaluates only $F_X(0.25)$ instead of the symmetric interval $[-0.5, 0.5]$.' },
          { id: 'B', text: '$0.375$', whyTrueOrFalse: 'Incorrect: Drops the negative branch $X \\in [-0.5, 0)$. ' },
          { id: 'C', text: '$0.50$', whyTrueOrFalse: 'Correct: $F_X(0.5) - F_X(-0.5) = \\frac{1}{4}(2.25 - 0.25) = 0.50$.' },
          { id: 'D', text: '$0.75$', whyTrueOrFalse: 'Incorrect: Arithmetic error on $(x+1)^2$.' },
        ],
        correctOptions: ['C'],
        triggerHint: 'Rewrite $X^2 \\le 0.25$ as $-0.5 \\le X \\le 0.5$ and evaluate directly using $F_X$.',
        intuitiveSolution: [
          '**Step 1 — Rewrite the quadratic event $\\{X^2 \\le 0.25\\}$ as a linear interval for $X$:** Take square roots carefully on both sides of $X^2 \\le 0.25$ (remembering $\\sqrt{X^2} = |X|$ and $\\sqrt{0.25} = 0.5$): $$X^2 \\le 0.25 \\iff |X| \\le 0.5 \\iff -0.5 \\le X \\le 0.5 \\qquad \\text{(Eq. 1)}$$ Notice both endpoints $-0.5$ and $+0.5$ lie strictly inside the active support $[-1, 1]$ of $F_X(x)$.',
          '**Step 2 — Express $P(-0.5 \\le X \\le 0.5)$ in terms of the CDF $F_X$:** By definition, $F_X(x) = P(X \\le x)$. Splitting $\\{X \\le 0.5\\}$ into two disjoint events gives $P(-0.5 < X \\le 0.5) = F_X(0.5) - F_X(-0.5)$. Because $X$ is a **continuous** random variable, every single point carries zero probability mass ($P(X = -0.5) = 0$), so including the left endpoint changes nothing: $$P(-0.5 \\le X \\le 0.5) = P(-0.5 < X \\le 0.5) = F_X(0.5) - F_X(-0.5) \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Evaluate $F_X(0.5)$ and $F_X(-0.5)$ line-by-line:** Using the active branch $F_X(x) = \\frac{1}{4}(x + 1)^2$ for $x \\in [-1, 1]$: $$\\begin{aligned} F_X(0.5) &= \\frac{1}{4}(0.5 + 1)^2 = \\frac{1}{4}(1.5)^2 = \\frac{1}{4}\\left(\\frac{3}{2}\\right)^2 = \\frac{1}{4} \\cdot \\frac{9}{4} = \\frac{9}{16} = 0.5625, \\\\ F_X(-0.5) &= \\frac{1}{4}(-0.5 + 1)^2 = \\frac{1}{4}(0.5)^2 = \\frac{1}{4}\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} \\cdot \\frac{1}{4} = \\frac{1}{16} = 0.0625. \\end{aligned}$$',
          '**Step 4 — Subtract to obtain the final probability:** Substituting into (Eq. 2): $$P(X^2 \\le 0.25) = F_X(0.5) - F_X(-0.5) = \\frac{9}{16} - \\frac{1}{16} = \\frac{8}{16} = \\frac{1}{2} = 0.50,$$ which matches **Option C**.',
        ],
        howToThink: [
          '**Visualize the parabola $y = x^2$ sliced at height $0.25$:** The horizontal line $y = 0.25$ cuts $y = x^2$ at TWO points ($x = -0.5$ and $x = +0.5$), capturing the entire symmetric interval $[-0.5, +0.5]$ — never forget the negative half!',
          '**Spot the direct-CDF cue:** When the problem hands you the CDF $F_X(x)$ directly, NEVER waste time differentiating to find $f_X(x)$ and integrating back — invert the event onto $X$ and evaluate $F_X(b) - F_X(a)$ directly!',
          '**Sanity-check CDF validity and bounds:** Check $F_X(-1) = \\frac{1}{4}(0)^2 = 0$, $F_X(1) = \\frac{1}{4}(2)^2 = 1$, and $0 \\le F_X(-0.5) < F_X(0.5) \\le 1$ so the difference $0.50$ lies cleanly inside $[0, 1]$.',
          '**Timed-Exam Shortcut:** Apply $P(X^2 \\le c) = F_X(\\sqrt{c}) - F_X(-\\sqrt{c})$ directly with $\\sqrt{0.25} = 0.5$: $\\frac{1}{4}[(1.5)^2 - (0.5)^2] = \\frac{1}{4}(1.5 - 0.5)(1.5 + 0.5) = \\frac{1 \\times 2}{4} = 0.50$ using $a^2 - b^2 = (a-b)(a+b)$!',
        ],
        directShortcutUsed: 'CDF domain inversion $P(X^2 \\le c) = F_X(\\sqrt{c}) - F_X(-\\sqrt{c})$',
      },
      {
        id: 'm3-c2-q6',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.34',
        year: 2026,
        marks: 1,
        type: 'NAT',
        stem: 'Let $X$ be an exponential random variable satisfying $P(X > 5) = 0.35$. What is the conditional probability $P(X > 10 \\mid X > 5)$?',
        natAnswer: { min: 0.34, max: 0.36, exactDisplay: '0.35' },
        triggerHint: 'Apply the memoryless property of the exponential distribution: $P(X > s+t \\mid X > s) = P(X > t)$.',
        intuitiveSolution: [
          '**Step 1 — Write the conditional probability from first principles:** Let $A = \\{X > 10\\}$ and $B = \\{X > 5\\}$. By the definition of conditional probability, $$P(X > 10 \\mid X > 5) = \\frac{P(\\{X > 10\\} \\cap \\{X > 5\\})}{P(X > 5)} \\qquad \\text{(Eq. 1)}$$ Notice that every outcome satisfying $X > 10$ automatically satisfies $X > 5$ (i.e., $\\{X > 10\\} \\subseteq \\{X > 5\\}$), so the intersection simplifies cleanly to: $$\\{X > 10\\} \\cap \\{X > 5\\} = \\{X > 10\\}.$$',
          '**Step 2 — Substitute the exponential survival function $P(X > t) = e^{-\\lambda t}$:** For $X \\sim \\text{Exp}(\\lambda)$ with unknown rate $\\lambda > 0$, integrating the PDF $\\lambda e^{-\\lambda x}$ from $t$ to $\\infty$ gives $P(X > t) = e^{-\\lambda t}$. Applying this at $t = 10$ and $t = 5$ in (Eq. 1): $$\\begin{aligned} P(X > 10 \\mid X > 5) &= \\frac{P(X > 10)}{P(X > 5)} \\\\ &= \\frac{e^{-10\\lambda}}{e^{-5\\lambda}} \\\\ &= e^{-10\\lambda - (-5\\lambda)} = e^{-5\\lambda}. \\qquad \\text{(Eq. 2)} \\end{aligned}$$',
          '**Step 3 — Match (Eq. 2) to the given value without even solving for $\\lambda$:** We are given $P(X > 5) = e^{-5\\lambda} = 0.35$. Substituting directly into (Eq. 2) gives: $$P(X > 10 \\mid X > 5) = e^{-5\\lambda} = P(X > 5) = 0.35.$$ (This exact cancellation $\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t}$ is the **memoryless property** of the Exponential distribution: surviving the first $5$ units gives zero age penalty for surviving the next $5$ units!)',
        ],
        howToThink: [
          '**Visualize a fresh stopwatch resetting at $t = 5$:** Picture a light bulb with $\\text{Exp}(\\lambda)$ lifetime that has already lasted $5$ hours; its remaining lifetime distribution starts over brand-new as if $t = 5$ were $t = 0$.',
          '**Spot the memoryless structural cue:** Anytime a question gives you an **Exponential** (continuous) or **Geometric** (discrete) RV and asks for $P(X > s + t \\mid X > s)$, recognize that the shift $s$ cancels completely via $\\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(X > t)$!',
          '**Sanity-check the intersection and bounds:** Check that $P(X > 10 \\mid X > 5)$ is strictly larger than the unconditional $P(X > 10) = (0.35)^2 = 0.1225$ (conditioning on already clearing $5$ boosts the chance of clearing $10$), and lies in $[0, 1]$.',
          '**Timed-Exam Shortcut:** Apply Exponential memorylessness $P(X > 5 + 5 \\mid X > 5) = P(X > 5) = 0.35$ in $3$ seconds flat.',
        ],
        directShortcutUsed: 'Exponential memorylessness $P(X > 5+5 \\mid X > 5) = P(X > 5)$',
      },
    ],
  },
  {
    id: 'prob2-ch3',
    number: 3,
    title: 'Normal Distribution, Z-Table Symmetry & Joint/Marginal/Conditional Densities',
    shortTitle: 'Normal, Z-Symmetry & Joint PDFs',
    estimatedHours: 5.0,
    dayLabel: 'Week 2 · Day 5–6',
    tagline:
      'Let’s tame the Normal bell curve using Z-standardization and mirror symmetry, and then lift your 1D density intuition smoothly into 2D joint PDFs, marginals, conditionals, and fast geometric area shortcuts.',
    syllabusMapping: [
      'Normal and Standard Normal distributions ($Z$-score standardization & symmetry)',
      'Joint probability distributions (2D PDFs and joint uniform geometry)',
      'Marginal and Conditional probability densities ($f_X(x)$, $f_{Y|X}(y \\mid x)$) and conditional expectation',
      'Independence of continuous random variables & zero correlation under symmetry',
    ],
    whatIsImportant: [
      'Standardization $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$, symmetry $\\Phi(-z) = 1 - \\Phi(z)$, and affine Normal moments (GATE 2025 Q.20)',
      'Independent Normal combinations: variances ADD ($\\text{Var}(X - Y) = \\sigma_X^2 + \\sigma_Y^2$)',
      '2D Joint Uniform probability as pure geometric area ratio $P(X \\ge Y)$ (GATE 2024 Q.56)',
      'Marginal $f_X(x) = \\int f_{X,Y}(x,y)\\,dy$, Conditional $f_{Y|X}(y\\mid x) = f_{X,Y}/f_X$, and checking BOTH factorization AND rectangular support for independence',
    ],
    whatIsNotImportant: [
      'Memorizing multi-digit Z-table entries beyond $\\Phi(0)=0.5$ and the 68–95–99.7% rule (exam supplies $\\Phi(z)$ if exact decimals are needed)',
      'General $n$-dimensional Jacobian determinants or bivariate Normal correlation contour equations',
    ],
    inboundStream: 'Module 3 Ch.2 Continuous PDF/CDF & Uniform/Exponential densities.',
    outboundStream: [
      'Week 2 Ch.4 Covariance, Correlation, Iterated Expectation & Central Limit Theorem',
      'Week 3 Sampling Distributions ($\\chi^2$, $t$) & z/t Hypothesis Tests',
      'Week 7 Gaussian Naive Bayes & Linear Regression Gaussian MLE',
    ],
    glossary: [
      {
        term: 'Normal (Gaussian) Distribution',
        symbol: '$\\mathcal{N}(\\mu, \\sigma^2)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The iconic symmetric **bell curve** centered at mean $\\mu$ with variance $\\sigma^2$. Watch the second slot closely: in GATE DA, $\\mathcal{N}(\\mu, \\sigma^2)$ writes the **variance**, so $\\mathcal{N}(0, 100)$ has standard deviation $10$!',
        whyItExists:
          'Sums of independent random effects (measurement noise, test scores, sample averages) naturally converge to this exact bell curve via the Central Limit Theorem, making it the centerpiece of Statistics and Gaussian ML.',
        howItWorks: [
          '**PDF Shape:** $f(x) = \\frac{1}{\\sqrt{2\\pi}\\sigma}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$ — symmetric around $\\mu$, where Mean $=$ Median $=$ Mode $= \\mu$.',
          '**Second-Parameter Trap:** Always take the square root $\\sigma = \\sqrt{\\sigma^2}$ of the second slot before computing Z-scores!',
        ],
        tinyExample: 'Exam scores $X \\sim \\mathcal{N}(70, 100)$ have center $\\mu = 70$ and standard deviation $\\sigma = 10$.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.20** and **2026 Q.28, Q.44 & Q.45**, plus Gaussian Naive Bayes and Linear Regression MLE.',
        prerequisiteTerms: [
          'PDF (Probability Density Function)',
          'Normal (Gaussian) Bell Curve & Standard Normal Φ(z)',
          'Mean (Expected Value), Variance & Standard Deviation',
        ],
      },
      {
        term: 'Standard Normal Distribution',
        symbol: '$Z \\sim \\mathcal{N}(0, 1)$',
        category: 'Probability & Stats',
        plainEnglish:
          'The universal reference bell curve centered at $0$ with variance $1$. Its CDF is written $\\Phi(z) = P(Z \\le z)$ and satisfies $\\Phi(0) = 0.5$ and mirror symmetry $\\Phi(-z) = 1 - \\Phi(z)$.',
        whyItExists:
          'Because $e^{-z^2/2}$ has NO elementary antiderivative, you cannot integrate a Normal PDF by hand. Reducing every Normal curve to one master curve $\\mathcal{N}(0, 1)$ lets a single CDF $\\Phi(z)$ solve all of them!',
        howItWorks: [
          '**Lowercase $\\phi(z)$ vs. Uppercase $\\Phi(z)$:** $\\phi(z) = \\frac{1}{\\sqrt{2\\pi}}e^{-z^2/2}$ is the PDF (even function); $\\Phi(z) = P(Z \\le z)$ is the CDF.',
          '**Symmetry Toolkit:** $\\Phi(0) = 0.5$, $\\Phi(-z) = 1 - \\Phi(z)$, and $P(|Z| \\le z) = 2\\Phi(z) - 1$.',
        ],
        tinyExample: 'If $\\Phi(2) \\approx 0.977$, then $P(Z < -2) = \\Phi(-2) = 1 - 0.977 = 0.023$.',
        howItConnects:
          'Powers every Normal probability, CLT limit (**GATE DA 2026 Q.45**), and z-test p-value in Module 5.',
        prerequisiteTerms: ['Normal (Gaussian) Distribution', 'CDF (Cumulative Distribution Function)'],
      },
      {
        term: 'Z-Score (Standardization)',
        symbol: '$Z = \\frac{X - \\mu}{\\sigma}$',
        category: 'Probability & Stats',
        plainEnglish:
          'Measures **how many standard deviations** a value $X$ sits above or below the mean $\\mu$. Subtracting $\\mu$ recenters the bell at $0$ and dividing by $\\sigma$ rescales its spread to $1$.',
        whyItExists:
          'Lets you compare apples to oranges across different scales (e.g., height in cm vs. income in rupees) and converts ANY Normal probability into a Standard Normal $\\Phi(z)$ lookup.',
        howItWorks: [
          '**Two-Step Conversion:** For $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, $P(X \\le x) = P\\!\\left(Z \\le \\frac{x - \\mu}{\\sigma}\\right) = \\Phi\\!\\left(\\frac{x - \\mu}{\\sigma}\\right)$.',
          '**Feature Scaling Twin:** In ML preprocessing, Z-score standardization gives every feature mean $0$ and variance $1$ so Gradient Descent and PCA treat features fairly.',
        ],
        tinyExample: 'On $\\mathcal{N}(70, 10^2)$, a score of $90$ converts to $Z = \\frac{90 - 70}{10} = +2$.',
        howItConnects:
          'Core step of every GATE DA Normal/CLT numerical and feature scaling in Module 14 ML.',
        prerequisiteTerms: ['Normal (Gaussian) Distribution', 'Standard Normal Distribution'],
      },
      {
        term: '68–95–99.7 Empirical Rule',
        category: 'Probability & Stats',
        plainEnglish:
          'A handy mental ruler for any Normal bell curve: roughly **$68\\%$** of values fall within $\\pm 1\\sigma$, **$95\\%$** within $\\pm 2\\sigma$, and **$99.7\\%$** within $\\pm 3\\sigma$ of the mean.',
        whyItExists:
          'Gives instant sanity checks on Normal NAT answers and MCQ elimination without needing a calculator or full Z-table.',
        howItWorks: [
          '**Exact Anchors:** $P(|Z| \\le 1) \\approx 0.6827$, $P(|Z| \\le 2) \\approx 0.9545$ (note $95\\%$ exact cutoff is $z = 1.96$), and $P(|Z| \\le 3) \\approx 0.9973$.',
          '**One-Sided Tail Equivalents:** $\\Phi(1) \\approx 0.8413$ and $\\Phi(2) \\approx 0.9772$ (via $\\frac{1 + 0.6827}{2}$ and $\\frac{1 + 0.9545}{2}$).',
        ],
        tinyExample: 'For $\\mathcal{N}(70, 10^2)$, roughly $95\\%$ of scores lie between $50$ and $90$.',
        howItConnects:
          'Anchors $95\\%$ confidence intervals ($\\pm 1.96\\sigma/\\sqrt{n}$) and rapid Normal sanity checks across GATE DA.',
        prerequisiteTerms: ['Standard Normal Distribution', 'Z-Score (Standardization)'],
      },
      {
        term: 'Affine Combination of Normals',
        symbol: '$aX + bY \\sim \\mathcal{N}(a\\mu_X + b\\mu_Y, a^2\\sigma_X^2 + b^2\\sigma_Y^2)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Adding or subtracting independent Normal variables **always produces another Normal variable** — means combine with their signs, while **variances always ADD with squared weights**!',
        whyItExists:
          'Questions like $P(X > Y)$ or $P(2X - 3Y > 5)$ look like scary 2D double integrals. Moving everything to one side ($X - Y > 0$) collapses them into a single 1D Normal Z-score in 10 seconds!',
        howItWorks: [
          '**Difference Trap (`-1` Squares to `+1`!):** For independent $X, Y$, $\\text{Var}(X - Y) = \\sigma_X^2 + (-1)^2\\sigma_Y^2 = \\sigma_X^2 + \\sigma_Y^2$ — variances NEVER subtract!',
          '**Sample Mean Special Case:** For $n$ i.i.d. $\\mathcal{N}(\\mu, \\sigma^2)$ samples, $\\bar{X} = \\frac{1}{n}\\sum X_i \\sim \\mathcal{N}\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$.',
        ],
        tinyExample: 'For independent $X \\sim \\mathcal{N}(10, 9)$ and $Y \\sim \\mathcal{N}(4, 16)$, $X - Y \\sim \\mathcal{N}(6, 25)$.',
        howItConnects:
          'Directly solves **GATE DA 2025 Q.20** and **GATE DA 2026 Q.28** (comparing independent Normal RVs) and derives the sampling distribution of $\\bar{X}$.',
        prerequisiteTerms: ['Normal (Gaussian) Distribution', 'Independent & Identically Distributed (i.i.d.)'],
      },
      {
        term: 'Joint PDF',
        symbol: '$f_{X,Y}(x, y)$',
        category: 'Probability & Stats',
        plainEnglish:
          'A **2D probability surface** hovering above the $(x, y)$-plane. Its total volume equals $1$, and the probability that $(X, Y)$ lands in a 2D region $R$ is the volume directly above $R$.',
        whyItExists:
          'Real datasets track multiple continuous measurements at once (like height and weight, or two sensor readings). Joint PDFs capture both individual behavior and how the two variables depend on each other.',
        howItWorks: [
          '**Two Validity Checks:** $f_{X,Y}(x, y) \\ge 0$ everywhere AND $\\iint_{\\mathbb{R}^2} f_{X,Y}(x, y)\\,dx\\,dy = 1$.',
          '**Event Probability = Volume:** $P((X, Y) \\in R) = \\iint_R f_{X,Y}(x, y)\\,dx\\,dy$ — always sketch the 2D support region $R$ BEFORE setting integral limits!',
        ],
        tinyExample: 'Uniform on the triangle $0 < y < x < 2$ (area $2$) has constant joint PDF $f_{X,Y}(x,y) = \\frac{1}{2}$.',
        howItConnects:
          'Gateway to marginal/conditional PDFs, Covariance/Correlation (Module 4), and multivariate Gaussian ML models.',
        prerequisiteTerms: ['PDF (Probability Density Function)'],
      },
      {
        term: 'Marginal PDF',
        symbol: '$f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy$',
        category: 'Probability & Stats',
        plainEnglish:
          'What you get when you collapse a 2D joint surface onto **one axis** by integrating out the other variable — think of crushing a 3D hill sideways onto the $x$-wall to see $X$’s solo distribution.',
        whyItExists:
          'To recover $X$’s solo mean, solo probability, or denominator for $f_{Y|X}(y \\mid x)$, you must eliminate $Y$ cleanly by integrating across $Y$’s exact allowed slice at fixed $x$.',
        howItWorks: [
          '**Integrate Out the Unwanted Variable:** To get $f_X(x)$, hold $x$ fixed and integrate $f_{X,Y}(x, y)$ over $y$ (carefully using the $y$-bounds that depend on $x$!).',
          '**Sanity Check:** Your resulting $f_X(x)$ must NOT contain $y$ and must integrate to $1$ over $x$’s support.',
        ],
        tinyExample: 'For $f_{X,Y}(x,y) = \\frac{1}{2}$ on $0 < y < x < 2$, integrating $y$ from $0$ to $x$ gives $f_X(x) = \\frac{x}{2}$.',
        howItConnects:
          'Required first step for computing Conditional PDFs, testing independence, and marginalizing latent variables in ML.',
        prerequisiteTerms: ['Joint PDF'],
      },
      {
        term: 'Conditional PDF',
        symbol: '$f_{Y|X}(y \\mid x) = \\frac{f_{X,Y}(x,y)}{f_X(x)}$',
        category: 'Probability & Stats',
        plainEnglish:
          'A **vertical 1D slice** through the 2D joint surface at a fixed $X = x$, rescaled by dividing by $f_X(x)$ so that the slice’s own area equals $1$.',
        whyItExists:
          'Continuous twin of $P(A \\mid B)$: tells you how $Y$ is distributed once you observe an exact measurement $X = x$, powering continuous prediction and regression!',
        howItWorks: [
          '**Slice-and-Normalize:** Hold $x$ constant (where $f_X(x) > 0$) and divide $f_{X,Y}(x, y)$ by $f_X(x)$; as a function of $y$, $\\int f_{Y|X}(y \\mid x)\\,dy = 1$.',
          '**Uniform Slice Shortcut:** Whenever $(X, Y)$ is uniform over ANY 2D region, slicing at fixed $X = x$ automatically makes $Y \\mid X = x$ **Uniform** over that vertical line segment!',
        ],
        tinyExample: 'On the uniform triangle $0 < y < x < 2$, slicing at $X = 1.5$ makes $Y \\mid X=1.5 \\sim U(0, 1.5)$.',
        howItConnects:
          'Directly builds Conditional Expectation $E[Y \\mid X = x]$ and continuous Bayes’ rule in **GATE DA 2026** & ML regression.',
        prerequisiteTerms: ['Joint PDF', 'Marginal PDF', 'Conditional Probability & Bayes’ Rule'],
      },
      {
        term: 'Conditional Expectation',
        symbol: '$E[Y \\mid X = x]$',
        category: 'Probability & Stats',
        plainEnglish:
          'The **average value of $Y$ once you are told $X = x$** — computed by finding the balance point of the 1D slice $f_{Y|X}(y \\mid x)$.',
        whyItExists:
          'In Machine Learning, $E[Y \\mid X = x]$ is literally the **optimal MSE regression predictor** of $Y$ from input $x$ — and in Probability, it powers the Law of Total Expectation $E[E[Y \\mid X]] = E[Y]$!',
        howItWorks: [
          '**Integral Formula:** $E[Y \\mid X = x] = \\int_{-\\infty}^{\\infty} y\\,f_{Y|X}(y \\mid x)\\,dy$ (returns a deterministic function of $x$).',
          '**Tower Property Preview:** Replacing $x$ with random $X$ makes $E[Y \\mid X]$ a random variable whose overall average equals $E[Y]$!',
        ],
        tinyExample: 'If $Y \\mid X=x \\sim U(x^2 - 0.1, x^2 + 0.1)$, its conditional expectation is the midpoint $x^2$.',
        howItConnects:
          'Directly tested in GATE DA joint/conditional NATs (**GATE DA 2025/2026**) and defines the Bayes-optimal regression curve in Module 14.',
        prerequisiteTerms: ['Conditional PDF', 'Mean (Expected Value), Variance & Standard Deviation'],
      },
      {
        term: 'Rectangular Support Test (Independence)',
        symbol: '$f_{X,Y}(x,y) = f_X(x)f_Y(y)$',
        category: 'Probability & Stats',
        plainEnglish:
          'Two continuous RVs are **independent** ONLY if their joint PDF factors into a function of $x$ times a function of $y$ **AND** their support is a **rectangle** (Cartesian product) where $x$’s bounds never depend on $y$.',
        whyItExists:
          'A classic GATE trap gives a clean-looking product formula like $f(x, y) = \\frac{1}{2}xy$ on a **triangle** $0 < y < x < 2$. Checking the support shape first catches non-independence in 2 seconds!',
        howItWorks: [
          '**Check #1 (Geometry — Support Must Be a Rectangle):** If the inequality mixes $x$ and $y$ (like $y < x$ or $x^2 + y^2 \\le 1$), $X$ and $Y$ are **INSTANTLY DEPENDENT** — stop immediately!',
          '**Check #2 (Algebra — Formula Must Factor):** On a rectangular support, $X \\perp Y \\iff f_{X,Y}(x, y) = g(x)h(y)$ (equivalently $f_{X,Y} = f_X f_Y$).',
        ],
        tinyExample: '$f_{X,Y}(x,y) = \\frac{1}{2}xy$ on $0 < y < x < 2$ is NOT independent because the support is a triangle!',
        howItConnects:
          'Instant 5-second weapon for GATE DA joint-PDF independence MSQs and Module 4 Covariance problems.',
        prerequisiteTerms: ['Joint PDF', 'Marginal PDF'],
      },
      {
        term: 'Geometric Area Ratio (2D Uniform)',
        symbol: '$P((X,Y) \\in R) = \\frac{\\text{Area}(R)}{\\text{Area}(\\Omega)}$',
        category: 'Probability & Stats',
        plainEnglish:
          'When $(X, Y)$ is **uniform over a 2D box** (or region $\\Omega$), you can throw away double integrals completely — just sketch the box, shade the event, and divide the shaded area by the box area.',
        whyItExists:
          'Setting up piecewise double integrals for events like $|X - Y| < 1$ or $X \\ge Y$ is slow and prone to limit-swap errors. Geometry solves them with high-school triangle areas in 15 seconds!',
        howItWorks: [
          '**When Legal:** Whenever $X \\sim U(a, b)$ and $Y \\sim U(c, d)$ are independent (so $f_{X,Y}$ is constant over the rectangle), OR $(X, Y)$ is uniform on any 2D shape $\\Omega$.',
          '**3-Step Sketch Method:** Draw $\\Omega$, draw the boundary line (e.g., $y = x$), compute the shaded triangle/trapezoid area, and divide by $\\text{Area}(\\Omega)$.',
        ],
        tinyExample: 'For $U[1,3] \\times U[2,4]$ (area $4$), the corner triangle $X \\ge Y$ has area $0.5$, giving $0.5/4 = 0.125$.',
        howItConnects:
          'Crushes 2D Uniform meeting-time and order-inequality GATE DA NATs with zero double-integral errors.',
        prerequisiteTerms: ['Joint PDF', 'Rectangular Support Test (Independence)'],
      },
    ],
    generatorId: 'cdf-quantile-gen',
    concepts: [
      {
        id: 'm3-c3-1',
        title: 'Normal Distribution, Z-Standardization & Bell Symmetry',
        subtitle: 'Converting any bell curve to $\\mathcal{N}(0,1)$ and exploiting $\\Phi(-z) = 1 - \\Phi(z)$',
        priority: 'core-pillar',
        buildsOn: 'Continuous PDFs, affine scaling $aX+b$ & even function symmetry',
        whyStudy:
          'Human heights, sensor measurement noise, sample averages, and neural network initialization weights all mysteriously pile up into the exact same symmetric bell curve: the **Normal (Gaussian) distribution** $\\mathcal{N}(\\mu, \\sigma^2)$. There is one catch — the Normal PDF $\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-(x-\\mu)^2/(2\\sigma^2)}$ has **no elementary antiderivative**, so you cannot integrate it by hand! **Z-standardization** solves that problem completely: by converting every Normal curve into one universal master curve $\\mathcal{N}(0, 1)$, a single CDF function $\\Phi(z)$ and bell symmetry solve every Normal problem in seconds (**GATE DA 2025 Q.20**, **2026 Q.28, Q.44 & Q.45**).',
        groundRules: [
          '**Second Parameter Is VARIANCE $\\sigma^2$ (Not SD $\\sigma$!):** In GATE DA notation $\\mathcal{N}(\\mu, \\sigma^2)$, the first slot is mean $\\mu$ and the second slot is **variance** $\\sigma^2$ — so always take the square root $\\sigma = \\sqrt{\\sigma^2}$ before dividing in $Z = \\frac{X - \\mu}{\\sigma}$!',
          '**Z-Score Measures "How Many Standard Deviations From the Mean":** Subtracting $\\mu$ centers any Normal at $0$, and dividing by $\\sigma$ scales its spread to $1$, turning $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ into the universal Standard Normal $Z \\sim \\mathcal{N}(0, 1)$ whose CDF is written $\\Phi(z) = P(Z \\le z)$.',
          '**Mirror Symmetry Gives $\\Phi(-z) = 1 - \\Phi(z)$ & $\\Phi(0) = 0.5$:** Because the Standard Normal bell $\\phi(z)$ is perfectly mirror-symmetric across $0$, the area to the left of $-z$ equals the area to the right of $+z$ ($1 - \\Phi(z)$), and the area in $[-z, +z]$ equals $2\\Phi(z) - 1$.',
          '**Linear Combinations of Independent Normals Stay Normal — With Squared Variance Weights:** If $X \\perp Y$ are Normal, then $aX + bY$ is STILL Normal with mean $a\\mu_X + b\\mu_Y$ and variance $a^2\\sigma_X^2 + b^2\\sigma_Y^2$. Notice that for a difference $X - Y$, $b = -1$ squares to $+1$, so variances ALWAYS **ADD**: $\\text{Var}(X - Y) = \\sigma_X^2 + \\sigma_Y^2$!',
        ],
        toyExample: {
          title: 'Standardizing Test Scores on $\\mathcal{N}(70, 10^2)$',
          scenario:
            'Suppose exam scores follow $X \\sim \\mathcal{N}(\\mu = 70, \\sigma^2 = 100)$, so the standard deviation is $\\sigma = \\sqrt{100} = 10$.',
          walkthroughSteps: [
            '1. **Convert to Z-Score (SDs from Mean):** A score of $x = 90$ is $Z = \\frac{90 - 70}{10} = +2$ standard deviations above the mean; a score of $x = 50$ is $Z = \\frac{50 - 70}{10} = -2$.',
            '2. **Mirror Symmetry:** Because $\\phi(z) = \\frac{1}{\\sqrt{2\\pi}}e^{-z^2/2}$ is an **even** function ($\\phi(-z)=\\phi(z)$), the area above $+2$ equals the area below $-2$: $P(Z > 2) = P(Z < -2) = 1 - \\Phi(2)$.',
            '3. **68–95–99.7 Anchor:** Roughly $68.3\\%$ of scores fall in $[60, 80]$ ($|Z|\\le 1$), $95.4\\%$ in $[50, 90]$ ($|Z|\\le 2$), and $99.7\\%$ in $[40, 100]$ ($|Z|\\le 3$). At the center, $\\Phi(0) = 0.5$ exactly.',
          ],
          ahaMoment:
            'Take a deep breath: you will never have to integrate $e^{-z^2/2}$! Every Normal question boils down to **shifting and scaling** into $Z = (X - \\mu)/\\sigma$ and using the bell’s mirror symmetry $\\Phi(-z) = 1 - \\Phi(z)$.',
        },
        theoremAndFormula: {
          statement:
            'If $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, then standardizing gives $Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)$, whose PDF is denoted $\\phi(z)$ (lowercase phi) and CDF is denoted $\\Phi(z) = P(Z \\le z)$ (uppercase Phi). Any linear combination $aX + bY$ of independent Normals is again Normal, with means adding linearly and **variances adding with squared weights**.',
          formulaLatex:
            'Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1), \\quad \\Phi(-z) = 1 - \\Phi(z), \\quad X \\perp Y \\implies aX + bY \\sim \\mathcal{N}(a\\mu_X + b\\mu_Y,\\; a^2\\sigma_X^2 + b^2\\sigma_Y^2)',
          plainEnglishDecoding:
            'Read $\\Phi(z)$ out loud as "total area under the standard bell curve to the left of $z$." Watch out for a classic intuition trap on $X - Y$: here $a=1$ and $b=-1$, so $(-1)^2 = +1$ and $\\text{Var}(X - Y) = \\sigma_X^2 + \\sigma_Y^2$. Subtracting two independent noisy measurements always makes the combined uncertainty **wider**, never narrower!',
          workedMiniExamples: [
            {
              prompt: 'Let $Z \\sim \\mathcal{N}(0, 1)$ and $X = aZ + b$ satisfy $E[X] = 1$, $\\text{Var}(X) = 4$, and $E[(X - E[X])Z] = -2$. Find $(a, b)$.',
              solution:
                'Since $E[Z]=0$, $E[X] = b = 1$. Next $X - E[X] = aZ$, so $E[(X - E[X])Z] = a E[Z^2] = a(1) = -2 \\implies a = -2$. Check $\\text{Var}(X) = (-2)^2(1) = 4$ (GATE 2025 Q.20).',
            },
            {
              prompt: 'Evaluate $L = \\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!}$.',
              solution:
                'Recognize the sum as $P(K_n \\le n)$ where $K_n \\sim \\text{Poisson}(n)$ has mean $n$ and SD $\\sqrt{n}$. By the Central Limit Theorem, $\\frac{K_n - n}{\\sqrt{n}} \\to \\mathcal{N}(0,1)$, so $P(K_n \\le n) \\to \\Phi(0) = 0.5$ (GATE 2026 Q.45)!',
            },
          ],
        },
        sandboxId: 'distribution-clt-lab',
        msqTraps: [
          {
            myth: 'In $\\mathcal{N}(0, 100)$, the standard deviation is $100$.',
            reality: 'Standard convention puts **variance** $\\sigma^2$ in the second slot! So $\\mathcal{N}(0, 100)$ has $\\sigma^2 = 100$ and $\\sigma = 10$ (used in GATE 2026 Q.44!).',
            counterExample: 'For $Y \\sim \\mathcal{N}(0, 100)$, $E[Y^2] = \\text{Var}(Y) = 100$, not $100^2$.',
          },
          {
            myth: 'Since $Z \\sim \\mathcal{N}(0,1)$ and Student\'s $t_1$ (Cauchy) are both symmetric bell curves around $0$, they have the same tail decay and variance.',
            reality: 'Both satisfy $f(-x)=f(x)$ and $F(0)=0.5$, **but** $t_1$ has much **heavier tails** (infinite variance!) and a lower central peak than $\\mathcal{N}(0,1)$ (tested in GATE 2026 Q.28).',
            counterExample: 'At $x=0$, $\\phi(0) = \\frac{1}{\\sqrt{2\\pi}} \\approx 0.399 > f_{t_1}(0) = \\frac{1}{\\pi} \\approx 0.318$, whereas as $x \\to \\infty$, $f_{t_1}(x) \\sim \\frac{1}{\\pi x^2} \\gg \\phi(x)$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 (ML)',
            targetWeek: 7,
            topic: 'Gaussian Naive Bayes & Squared Error MLE',
            whyItMatters: 'Gaussian Naive Bayes models continuous features $x_j \\mid y=c$ as $\\mathcal{N}(\\mu_{jc}, \\sigma_{jc}^2)$, and Linear Regression with Gaussian noise $\\epsilon \\sim \\mathcal{N}(0, \\sigma^2)$ turns MLE directly into Ordinary Least Squares (OLS)!',
          },
        ],
      },
      {
        id: 'm3-c3-2',
        title: 'Joint, Marginal & Conditional Densities ($f_{X,Y}$, $f_X$, $f_{Y|X}$)',
        subtitle: 'Slicing 2D surfaces into marginals and conditionals, and why triangular support kills independence',
        priority: 'core-pillar',
        buildsOn: 'Single-variable PDFs & double integration regions',
        whyStudy:
          'Data Science is rarely about one variable living alone — you constantly study how **two variables move together**: house size $X$ and price $Y$, study hours $X$ and exam score $Y$, or two arrival times $X$ and $Y$ (**GATE DA 2024 Q.56 & Q.59**). A **Joint PDF** $f_{X,Y}(x, y)$ builds a 3D probability landscape over the $(x, y)$-plane whose total *volume* equals $1$. From that single landscape, you can collapse out one variable to get a 1D **Marginal PDF** $f_X(x)$, or take a razor-thin vertical slice at $X = x$ to predict $Y$ via the **Conditional PDF** $f_{Y|X}(y \\mid x)$ and regression curve $E[Y \\mid X = x]$!',
        groundRules: [
          '**Joint Probability Is Volume Under a 3D Surface:** For any 2D region $R$, $P((X, Y) \\in R) = \\iint_R f_{X,Y}(x, y)\\,dx\\,dy$, and the total volume over the entire support MUST equal $1$. (Always check total volume $= 1$ first — if a constant $c$ is missing, this finds it!)',
          '**Marginalizing Means Integrating Out the Unwanted Variable:** To get $f_X(x)$ alone, hold $x$ fixed and integrate $f_{X,Y}(x, y)$ across **all allowed values of $y$ at that $x$**! Always sketch the 2D support region first so your inner integration limits $y_{\\min}(x)$ and $y_{\\max}(x)$ are exact.',
          '**Conditioning Means Slicing and Re-Normalizing:** Fixing $X = x$ cuts a 1D vertical slice out of $f_{X,Y}(x, y)$. Because that slice’s area equals $f_X(x)$ (not $1$), dividing by $f_X(x)$ restores its area to $1$, yielding $f_{Y|X}(y \\mid x) = \\frac{f_{X,Y}(x, y)}{f_X(x)}$.',
          '**Independence Requires BOTH a Factored Formula AND a Rectangular Support:** Even if $f_{X,Y}(x, y) = c\\,g(x)h(y)$ factors neatly into an $x$-piece times a $y$-piece, $X$ and $Y$ are **NEVER independent** if the support has coupled boundaries like a triangle $0 < y < x < 2$ or a disk $x^2 + y^2 \\le 1$!',
        ],
        toyExample: {
          title: 'Uniform Dart on the Triangle $0 < y < x < 2$',
          scenario:
            'Pick a point $(X, Y)$ uniformly inside the triangle $0 < y < x < 2$ (vertices $(0,0)$, $(2,0)$, $(2,2)$).',
          walkthroughSteps: [
            '1. **Joint PDF from Area:** Triangle area is $\\frac{1}{2} \\times 2 \\times 2 = 2$, so $f_{X,Y}(x, y) = \\frac{1}{2}$ on $0 < y < x < 2$ (and $0$ outside).',
            '2. **Marginal $f_X(x)$ (Integrate out $y$):** Fix $x \\in (0, 2)$. Here $y$ runs from $0$ up to $x$: $f_X(x) = \\int_0^x \\frac{1}{2}\\,dy = \\frac{x}{2}$. Check: $\\int_0^2 \\frac{x}{2}\\,dx = 1$.',
            '3. **Conditional $f_{Y|X}(y \\mid x)$ (Slice at $x$):** $f_{Y|X}(y \\mid x) = \\frac{f_{X,Y}(x,y)}{f_X(x)} = \\frac{1/2}{x/2} = \\frac{1}{x}$ for $0 < y < x$.',
            '4. **Instant Insight:** Given $X = 1.5$, $Y$ is simply Uniform on $(0, 1.5)$! So $E[Y \\mid X = 1.5] = \\frac{0 + 1.5}{2} = 0.75$.',
          ],
          ahaMoment:
            'Picture what conditioning on $X = x$ physically does: you simply **take a vertical 1D knife-slice** straight through the 2D density at $x$ and divide by its total area $f_X(x)$ so the slice becomes a valid 1D PDF!',
        },
        theoremAndFormula: {
          statement:
            'For jointly continuous $(X, Y)$ with joint PDF $f_{X,Y}(x,y) \\ge 0$ integrating to $1$ over $\\mathbb{R}^2$ (the 2D real plane), marginals integrate out the other variable and conditionals divide the joint by the marginal. $X$ and $Y$ are **independent** iff $f_{X,Y}(x,y) = f_X(x)f_Y(y)$ everywhere (which requires a rectangular support!).',
          formulaLatex:
            'f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy, \\qquad f_{Y|X}(y \\mid x) = \\frac{f_{X,Y}(x,y)}{f_X(x)}, \\qquad E[Y \\mid X=x] = \\int_{-\\infty}^{\\infty} y\\,f_{Y|X}(y \\mid x)\\,dy',
          plainEnglishDecoding:
            'Unpack the three symbols cleanly: $f_{X,Y}(x, y)$ is the 2D height above $(x, y)$, $f_X(x)$ is the 1D shadow you get after crushing all $y$-values together, and $f_{Y|X}(y \\mid x)$ is the 1D curve for $Y$ once $X$ is frozen at $x$ (which lets you average $y$ to find the conditional mean $E[Y \\mid X = x]$). Before writing any integral limits for $f_X(x)$, always **sketch the 2D support region first**: drop a vertical line at $x$ and read off exactly where it enters ($y_{\\min}(x)$) and exits ($y_{\\max}(x)$) the region.',
          workedMiniExamples: [
            {
              prompt: 'Let $X \\sim U[1, 3]$ and $Y \\sim U[2, 4]$ be independent. Find $P(X \\ge Y)$.',
              solution:
                'The joint support is the $2 \\times 2$ square $[1, 3] \\times [2, 4]$ of area $4$. The region $X \\ge Y$ inside this square is the triangle $2 \\le y \\le x \\le 3$ (vertices $(2,2),(3,2),(3,3)$) with base $1$, height $1$, and area $\\frac{1}{2}$. Hence $P(X \\ge Y) = \\frac{1/2}{4} = \\frac{1}{8} = 0.125$ (GATE 2024 Q.56).',
            },
            {
              prompt: 'Let $f_{X,Y}(x,y) = \\frac{1}{2}xy$ on $0 < y < x < 2$. Find $f_X(x)$ and $E[Y \\mid X = 1.5]$.',
              solution:
                'First check total integral: $\\int_0^2 \\int_0^x \\frac{1}{2}xy\\,dy\\,dx = \\int_0^2 \\frac{x^3}{4}\\,dx = 1$. Marginal $f_X(x) = \\frac{x^3}{4}$ on $(0,2)$. Conditional $f_{Y|X}(y\\mid x) = \\frac{\\frac{1}{2}xy}{x^3/4} = \\frac{2y}{x^2}$ on $(0,x)$. Then $E[Y \\mid X=x] = \\int_0^x \\frac{2y^2}{x^2}\\,dy = \\frac{2x}{3}$, so at $x=1.5$, $E[Y \\mid X=1.5] = 1$.',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'If $f_{X,Y}(x,y) = c\\, g(x)h(y)$ on its support, then $X$ and $Y$ are independent.',
            reality: '**FALSE unless the support is a rectangle** (Cartesian product $A \\times B$)! On a triangle $0 < y < x < 2$, knowing $X = 0.5$ restricts $Y < 0.5$, so $X$ and $Y$ are strongly dependent.',
            counterExample: '$f_{X,Y}(x,y) = \\frac{1}{2}xy$ on $0 < y < x < 2$ factors algebraically, yet $P(Y > 1 \\mid X = 0.5) = 0 \\neq P(Y > 1)$.',
          },
          {
            myth: 'Any textbook formula printed as $f_{X,Y}(x,y)$ in a problem automatically integrates to $1$.',
            reality: 'Always verify $\\iint f_{X,Y}\\,dx\\,dy = 1$ in 10 seconds! In **GATE DA 2024 Q.59**, $f_{X,Y}(x,y)=2xy$ on $0<y<x<2$ actually integrated to $4 \\neq 1$, forcing IISc to award Marks to All (MTA)!',
            counterExample: '$\\int_0^2 \\int_0^x 2xy\\,dy\\,dx = \\int_0^2 x^3\\,dx = 4 \\neq 1$; the true normalizing constant is $1/2$, not $2$.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 1 & Sec 7 (Bayes Nets)',
            targetWeek: 2,
            topic: 'Covariance, Correlation & Generative Factorization',
            whyItMatters: 'Conditional densities $f_{Y|X}$ feed directly into Law of Iterated Expectation $E[XY] = E[X E[Y|X]]$ (used in GATE 2026 Q.63) and continuous Bayesian Networks.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm3-c3-htt-1',
        title: 'Geometric Area Ratios for Independent Uniform RVs',
        difficulty: 'Moderate',
        relatedPyqs: ['GATE DA 2024 · Q.56'],
        problemStatement:
          'Let $X \\sim U[1, 3]$ and $Y \\sim U[2, 4]$ be independent. Find $P(X \\ge Y)$.',
        triggerCue:
          'Two independent **Uniform** continuous RVs with a linear inequality like $X \\ge Y$, $X + Y \\le c$, or $|X - Y| \\le 1$.',
        bruteForceTrap:
          'Writing piecewise limits inside $\\int_1^3 \\int_2^{\\min(x,4)} \\frac{1}{4}\\,dy\\,dx$ and splitting at $x=2$.',
        mentalShift:
          'When $(X, Y)$ is uniform on a rectangle $R$, probability is literally **Shaded Area $\\div$ Rectangle Area**! Sketch the rectangle and the line $y=x$ in 5 seconds.',
        steps: [
          {
            label: 'Step 1 — Draw the support rectangle',
            detail:
              'Rectangle $[1, 3] \\times [2, 4]$ has width $2$ and height $2$, so total area $= 4$.',
          },
          {
            label: 'Step 2 — Shade $x \\ge y$ inside the rectangle',
            detail:
              'The line $y = x$ enters the bottom edge $y=2$ at $(2,2)$ and exits the right edge $x=3$ at $(3,3)$. That corner triangle has base $3-2=1$ and height $3-2=1$, so shaded area $= \\frac{1}{2}(1)(1) = 0.5$.',
          },
          {
            label: 'Step 3 — Divide areas',
            detail: '$P(X \\ge Y) = \\frac{0.5}{4} = \\frac{1}{8} = 0.125$.',
          },
        ],
        lockInTakeaway:
          'Never run a double integral on a joint Uniform problem—sketch the 2D box, clip with the boundary line, and divide triangle/trapezoid area by box area.',
      },
      {
        id: 'm3-c3-htt-2',
        title: 'Symmetry & Iterated Expectation Kill Correlation Integrals',
        difficulty: 'Rank-Decider',
        relatedPyqs: ['GATE DA 2026 · Q.45', 'GATE DA 2026 · Q.63'],
        problemStatement:
          'Let $X \\sim U(-1, 1)$, and conditional on $X=x$, let $Y \\mid X=x \\sim U(x^2 - 0.1, x^2 + 0.1)$. Find the correlation $\\rho(X, Y)$.',
        triggerCue:
          'A **symmetric** distribution around $0$ (like $U(-1,1)$ or $\\mathcal{N}(0, \\sigma^2)$) paired with an **even** conditional mean $E[Y \\mid X=x] = x^2$.',
        bruteForceTrap:
          'Deriving $f_{X,Y}(x,y) = \\frac{1}{2} \\cdot \\frac{1}{0.2} = 2.5$ on a curvy ribbon, integrating to get $f_Y(y)$, computing $\\text{Var}(Y)$, and integrating $xy$ over the curved band.',
        mentalShift:
          'To check if $\\rho(X,Y) = 0$, you ONLY need $\\text{Cov}(X,Y) = E[XY] - E[X]E[Y]$! Use iterated expectation $E[XY] = E[X \\cdot E[Y \\mid X]]$ and odd-function symmetry on $[-1, 1]$.',
        steps: [
          {
            label: 'Step 1 — Read off $E[X]$ and $E[Y \\mid X]$',
            detail:
              'By symmetry of $U(-1,1)$, $E[X] = 0$. Given $Y \\mid X=x \\sim U(x^2-0.1, x^2+0.1)$, its midpoint is $E[Y \\mid X=x] = x^2$.',
          },
          {
            label: 'Step 2 — Apply Iterated Expectation to $E[XY]$',
            detail:
              '$E[XY] = E[E[XY \\mid X]] = E[X \\cdot E[Y \\mid X]] = E[X \\cdot X^2] = E[X^3]$.',
          },
          {
            label: 'Step 3 — Kill $E[X^3]$ by odd symmetry',
            detail:
              '$E[X^3] = \\int_{-1}^1 \\frac{x^3}{2}\\,dx = 0$ because $x^3$ is odd on $[-1,1]$. Thus $\\text{Cov}(X,Y) = 0 - 0\\cdot E[Y] = 0 \\implies \\rho(X,Y) = 0$ (even though $Y$ strongly depends on $X$!).',
          },
        ],
        lockInTakeaway:
          'Whenever the prompt asks for correlation $\\rho(X,Y)$ of a symmetric variable $X$ around $0$ and an even function of $X$, check $\\text{Cov}(X,Y)=0$ via iterated expectation before touching $\\text{Var}(Y)$.',
      },
    ],
    arsenalCards: [
      {
        id: 'm3-c3-ars-1',
        badge: 'Z-Score & Affine',
        whenYouSpot: '$X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, Z-symmetry, or linear combinations of independent Normals',
        directWeaponLatex: 'Z = \\frac{X-\\mu}{\\sigma}, \\quad \\Phi(-z) = 1 - \\Phi(z), \\quad \\text{Var}(X \\pm Y) = \\sigma_X^2 + \\sigma_Y^2',
        instantRule: 'Second slot of $\\mathcal{N}(\\mu, \\sigma^2)$ is VARIANCE; subtracting independent Normals still ADDS variances.',
        tenSecondExample: 'For $X\\sim\\mathcal{N}(10, 9)$ and $Y\\sim\\mathcal{N}(4, 16)$ independent, $X-Y \\sim \\mathcal{N}(6, 25)$.',
        oneFatalTrap: 'Computing $\\text{Var}(X - Y) = \\sigma_X^2 - \\sigma_Y^2$ (variance can never subtract for independent variables!).',
      },
      {
        id: 'm3-c3-ars-2',
        badge: 'Joint Uniform Box',
        whenYouSpot: 'Independent $X \\sim U[a,b]$, $Y \\sim U[c,d]$ with $P(X \\ge Y)$ or $P(X+Y \\le k)$',
        directWeaponLatex: 'P((X,Y) \\in R) = \\frac{\\text{Area}(R \\cap [a,b]\\times[c,d])}{(b-a)(d-c)}',
        instantRule: 'Draw the rectangle and boundary line; compute triangle/trapezoid area geometrically in 10 seconds.',
        tenSecondExample: '$U[1,3] \\times U[2,4]$: triangle $X\\ge Y$ has area $0.5$, box area $4 \\implies 0.5/4 = 0.125$.',
        oneFatalTrap: 'Setting up wrong double-integral limits instead of drawing the 2D box.',
      },
      {
        id: 'm3-c3-ars-3',
        badge: 'Joint PDF Litmus',
        whenYouSpot: '2D PDF $f_{X,Y}(x,y)$ asking for marginals, conditionals, or independence',
        directWeaponLatex: 'f_X(x) = \\int f_{X,Y}(x,y)\\,dy, \\qquad f_{Y|X}(y\\mid x) = \\frac{f_{X,Y}(x,y)}{f_X(x)}',
        instantRule: 'Independence requires BOTH $f_{X,Y}(x,y) = f_X(x)f_Y(y)$ AND rectangular support (non-rectangular = dependent!).',
        tenSecondExample: 'Uniform on $0<y<x<2$: $f_{Y|X}(y\\mid x) = 1/x$ on $(0,x)$, so $E[Y\\mid X=x] = x/2$.',
        oneFatalTrap: 'Declaring independence just because $f_{X,Y}=cxy$ factors algebraically on a triangular domain.',
      },
    ],
    questions: [
      {
        id: 'm3-c3-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1',
        marks: 1,
        type: 'MCQ',
        stem: 'Let $X \\sim \\mathcal{N}(10, 9)$ and $Y \\sim \\mathcal{N}(4, 16)$ be independent Normal random variables. What is the distribution of $W = X - Y$?',
        options: [
          { id: 'A', text: '$\\mathcal{N}(6, 25)$', whyTrueOrFalse: 'Correct: Mean is $10 - 4 = 6$, and for independent RVs variances ADD: $9 + 16 = 25$.' },
          { id: 'B', text: '$\\mathcal{N}(6, 7)$', whyTrueOrFalse: 'Incorrect: Subtracted variances ($16 - 9$) or mixed up signs.' },
          { id: 'C', text: '$\\mathcal{N}(6, 5)$', whyTrueOrFalse: 'Incorrect: Put standard deviation $\\sigma = 5$ instead of variance $\\sigma^2 = 25$ in the second slot.' },
          { id: 'D', text: '$\\mathcal{N}(14, 25)$', whyTrueOrFalse: 'Incorrect: Added means instead of subtracting $E[X] - E[Y]$.' },
        ],
        correctOptions: ['A'],
        triggerHint: 'Means subtract ($E[X - Y] = E[X] - E[Y]$), while independent variances ADD ($\\text{Var}(X-Y) = \\text{Var}(X) + (-1)^2\\text{Var}(Y)$).',
        intuitiveSolution: [
          '$E[W] = E[X] - E[Y] = 10 - 4 = 6$.',
          'By independence, $\\text{Var}(W) = 1^2\\text{Var}(X) + (-1)^2\\text{Var}(Y) = 9 + 16 = 25$.',
          'A linear combination of independent Normals is Normal, so $W \\sim \\mathcal{N}(6, 25)$.',
        ],
        directShortcutUsed: 'Independent Normal affine rule: means subtract, variances add',
      },
      {
        id: 'm3-c3-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.20',
        year: 2025,
        marks: 1,
        type: 'MCQ',
        stem: 'Let $Z \\sim \\mathcal{N}(0, 1)$ be a standard normal random variable, and define $X = aZ + b$ for real constants $a, b$. If $E[X] = 1$, $E[(X - E[X])Z] = -2$, and $\\text{Var}(X) = 4$, what are the values of $(a, b)$?',
        options: [
          { id: 'A', text: '$(-2,\\; 1)$', whyTrueOrFalse: 'Correct: $b = E[X] = 1$, and $E[aZ^2] = a = -2$, giving $\\text{Var}(X) = (-2)^2 = 4$.' },
          { id: 'B', text: '$(2,\\; 1)$', whyTrueOrFalse: 'Incorrect: Gives $E[(X - E[X])Z] = +2 \\neq -2$.' },
          { id: 'C', text: '$(-2,\\; -1)$', whyTrueOrFalse: 'Incorrect: Gives $E[X] = -1 \\neq 1$.' },
          { id: 'D', text: '$(2,\\; -1)$', whyTrueOrFalse: 'Incorrect: Fails both $E[X]$ and covariance sign.' },
        ],
        correctOptions: ['A'],
        triggerHint: 'Expand $E[X]$ and $X - E[X] = aZ$ using $E[Z]=0$ and $E[Z^2]=1$.',
        intuitiveSolution: [
          '**Step 1 — State the fundamental moments of $Z \\sim \\mathcal{N}(0, 1)$:** By definition of the Standard Normal distribution: $$E[Z] = 0, \\qquad \\text{Var}(Z) = 1.$$ Using $\\text{Var}(Z) = E[Z^2] - (E[Z])^2$, we immediately obtain the second moment: $$E[Z^2] = \\text{Var}(Z) + (E[Z])^2 = 1 + 0^2 = 1 \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 — Use the mean condition $E[X] = 1$ to solve for $b$:** Since $X = aZ + b$, apply Linearity of Expectation: $$\\begin{aligned} E[X] &= E[aZ + b] = a E[Z] + b \\\\ &= a(0) + b = b. \\end{aligned}$$ Setting $E[X] = 1$ gives $$b = 1 \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Use the variance condition $\\text{Var}(X) = 4$ to find $|a|$:** Since shifting by constant $b$ does not alter variance and scaling by $a$ multiplies variance by $a^2$: $$\\text{Var}(X) = \\text{Var}(aZ + b) = a^2 \\text{Var}(Z) = a^2(1) = a^2.$$ Setting $a^2 = 4$ gives $a = +2$ or $a = -2$ — notice that variance alone CANNOT distinguish the sign of $a$!',
          '**Step 4 — Use the cross-moment $E[(X - E[X])Z] = -2$ to pin down the exact sign of $a$:** Compute the centered variable $X - E[X]$ using $X = aZ + b$ and $E[X] = b$: $$X - E[X] = (aZ + b) - b = aZ.$$ Substitute this into the cross-moment (which is $\\text{Cov}(X, Z)$ since $E[Z] = 0$) and apply (Eq. 1): $$\\begin{aligned} E[(X - E[X])Z] &= E[(aZ) \\cdot Z] = E[aZ^2] \\\\ &= a\\,E[Z^2] = a(1) = a. \\end{aligned}$$ Equating to $-2$ gives $$a = -2 \\qquad \\text{(Eq. 3)}$$ Checking $\\text{Var}(X) = (-2)^2 = 4$ confirms full consistency. Combining (Eq. 3) and (Eq. 2) yields $(a, b) = (-2,\\; 1)$, matching **Option A**.',
        ],
        howToThink: [
          '**Visualize the affine transformation $X = aZ + b$:** Multiplying $Z$ by $a$ stretches (and, if $a < 0$, **flips**!) the bell curve around $0$, and adding $b$ shifts its center to $b$ — so $b$ is ALWAYS the mean and $|a|$ is ALWAYS the standard deviation.',
          '**Spot why the cross-moment is given:** Because $\\text{Var}(aZ + b) = a^2 = 4$ loses the sign of $a$ ($\\pm 2$), the problem supplies the covariance $E[(X - E[X])Z] = \\text{Cov}(X, Z) = a = -2$ specifically to tell you $X$ moves **opposite** to $Z$ ($a < 0$)!',
          '**Sanity-check all 3 given equations with $(a, b) = (-2, 1)$:** $X = -2Z + 1 \\implies E[X] = 1$, $X - E[X] = -2Z \\implies E[(-2Z)Z] = -2E[Z^2] = -2$, and $\\text{Var}(X) = (-2)^2(1) = 4$. Every single condition checks out!',
          '**Timed-Exam Shortcut:** Read directly off $X = aZ + b$: $b = E[X] = 1$ and $a = \\text{Cov}(X, Z) = E[(X - E[X])Z] = -2 \\implies (-2, 1)$ in $10$ seconds.',
        ],
        directShortcutUsed: 'Standard Normal moments $E[Z]=0, E[Z^2]=1$',
      },
      {
        id: 'm3-c3-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.56',
        year: 2024,
        marks: 2,
        type: 'NAT',
        stem: 'Let $X$ and $Y$ be independent continuous random variables with $X \\sim \\text{Uniform}[1, 3]$ and $Y \\sim \\text{Uniform}[2, 4]$. Compute $P(X \\ge Y)$.',
        natAnswer: { min: 0.124, max: 0.126, exactDisplay: '0.125' },
        triggerHint: 'Sketch the $2 \\times 2$ support square $[1,3] \\times [2,4]$ and compute the area of the corner triangle $X \\ge Y$.',
        intuitiveSolution: [
          '**Step 1 — Write the marginal PDFs and construct the joint PDF $f_{X,Y}(x, y)$:** We are given $X \\sim \\text{Uniform}[1, 3]$ (interval length $3 - 1 = 2$) and $Y \\sim \\text{Uniform}[2, 4]$ (interval length $4 - 2 = 2$), so their marginal PDFs are: $$f_X(x) = \\frac{1}{2} \\quad (1 \\le x \\le 3), \\qquad f_Y(y) = \\frac{1}{2} \\quad (2 \\le y \\le 4).$$ Because $X$ and $Y$ are **independent**, the joint PDF equals the product of the marginals on the Cartesian square $R = [1, 3] \\times [2, 4]$: $$f_{X,Y}(x, y) = f_X(x)\\,f_Y(y) = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}, \\qquad (x, y) \\in [1, 3] \\times [2, 4] \\qquad \\text{(Eq. 1)}$$ (Total integral check: $\\text{Area}(R) \\times \\frac{1}{4} = (2 \\times 2) \\times \\frac{1}{4} = 1$.)',
          '**Step 2 — Determine the exact integration limits for the event $\\{X \\ge Y\\}$ inside $R$:** A point $(x, y) \\in R$ must simultaneously satisfy three inequalities: $1 \\le x \\le 3$, $2 \\le y \\le 4$, and $x \\ge y$ (equivalently $y \\le x$). Combining $2 \\le y$ with $y \\le x$ forces $x \\ge 2$! Since $x$ is capped at $3$, the valid region $D = \\{(x, y) \\in R : x \\ge y\\}$ is described cleanly by: $$2 \\le x \\le 3, \\qquad 2 \\le y \\le x \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Compute the double integral explicitly step-by-step:** Integrating the joint PDF (Eq. 1) over the limits in (Eq. 2): $$\\begin{aligned} P(X \\ge Y) &= \\iint_{D} f_{X,Y}(x, y)\\,dy\\,dx \\\\ &= \\int_{2}^{3} \\left(\\int_{2}^{x} \\frac{1}{4}\\,dy\\right) dx \\\\ &= \\frac{1}{4} \\int_{2}^{3} \\Big[y\\Big]_{2}^{x}\\,dx = \\frac{1}{4} \\int_{2}^{3} (x - 2)\\,dx \\\\ &= \\frac{1}{4} \\left[\\frac{(x - 2)^2}{2}\\right]_{2}^{3} = \\frac{1}{4} \\left(\\frac{(3 - 2)^2}{2} - \\frac{(2 - 2)^2}{2}\\right) \\\\ &= \\frac{1}{4} \\cdot \\frac{1}{2} = \\frac{1}{8} = 0.125. \\end{aligned}$$',
          '**Step 4 — Verify via geometric area ratio:** Because $f_{X,Y} = \\frac{1}{4}$ is constant over the $2 \\times 2$ square $R$ (area $= 4$), $P(X \\ge Y) = \\frac{\\text{Area}(D)}{\\text{Area}(R)}$. The line $y = x$ cuts the bottom-right corner of $[1, 3] \\times [2, 4]$ into a right triangle with vertices $(2, 2)$, $(3, 2)$, and $(3, 3)$, having base $3 - 2 = 1$ and height $3 - 2 = 1$: $$P(X \\ge Y) = \\frac{\\frac{1}{2} \\times 1 \\times 1}{2 \\times 2} = \\frac{0.5}{4} = 0.125.$$',
        ],
        howToThink: [
          '**Visualize the 2D support rectangle FIRST:** Draw the $2 \\times 2$ square $[1, 3] \\times [2, 4]$ in the $xy$-plane and draw the diagonal line $y = x$; notice the diagonal passes through $(2, 2)$ and $(3, 3)$, slicing off just a tiny $1 \\times 1$ bottom-right corner triangle where $x \\ge y$!',
          '**Spot the non-overlapping / shifted support trap:** $X$ starts at $1$ while $Y$ starts at $2$, so whenever $X \\in [1, 2)$, $X$ is **strictly less** than every possible value of $Y$ ($Y \\ge 2$)! That is why the outer integral starts at $x = 2$, NOT $x = 1$.',
          '**Sanity-check the probability size:** Since $Y$ lives mostly above $X$ ($E[Y] = 3 > E[X] = 2$), $P(X \\ge Y)$ MUST be well below $0.5$. In fact, $X \\ge Y$ requires BOTH $X \\in [2, 3]$ (prob $1/2$) AND $Y \\in [2, 3]$ (prob $1/2$), AND within that shared $[2, 3]^2$ sub-square, symmetry gives $P(X \\ge Y) = 1/2$!',
          '**Timed-Exam Shortcut:** Use the shared-overlap symmetry trick: $P(X \\ge Y) = P(X \\in [2,3]) \\cdot P(Y \\in [2,3]) \\cdot \\frac{1}{2} = \\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{8} = 0.125$ in $10$ seconds!',
        ],
        directShortcutUsed: 'Joint Uniform geometric area ratio',
      },
      {
        id: 'm3-c3-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.45',
        year: 2026,
        marks: 2,
        type: 'MCQ',
        stem: 'Evaluate the limit\n$$L = \\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!}$$',
        options: [
          { id: 'A', text: '$0$', whyTrueOrFalse: 'Incorrect: The sum captures the entire left half up to the mean $n$, not a vanishing tail.' },
          { id: 'B', text: '$0.5$', whyTrueOrFalse: 'Correct: The sum is $P(\\text{Poisson}(n) \\le n)$, which by CLT converges to $\\Phi(0) = 0.5$.' },
          { id: 'C', text: '$1$', whyTrueOrFalse: 'Incorrect: Only summing to $\\infty$ gives $1$; stopping at $k=n$ cuts right at the mean.' },
          { id: 'D', text: '$e^{-1}$', whyTrueOrFalse: 'Incorrect: $e^{-1}$ is $P(K=0)$ for $\\text{Poisson}(1)$, unrelated to the large-$n$ limit.' },
        ],
        correctOptions: ['B'],
        triggerHint: 'Recognize $\\frac{e^{-n} n^k}{k!}$ as the PMF of $K_n \\sim \\text{Poisson}(n)$!',
        intuitiveSolution: [
          '**Step 1 — Recognize the exact probability distribution hidden inside the sum:** Look closely at the summand $\\frac{e^{-n} n^k}{k!}$ for $k = 0, 1, 2, \\dots$. Comparing it term-by-term with the Poisson PMF $P(K = k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}$ shows it is the exact PMF of a Poisson random variable $K_n \\sim \\text{Poisson}(\\lambda = n)$! Therefore the finite sum up to $k = n$ is literally a cumulative probability: $$\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = \\sum_{k=0}^{n} P(K_n = k) = P(K_n \\le n) \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 — Decompose $K_n \\sim \\text{Poisson}(n)$ as an i.i.d. sum so the Central Limit Theorem applies:** A fundamental reproductive property of independent Poisson variables is that if $X_1, X_2, \\dots, X_n \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$, then their sum $S_n = X_1 + X_2 + \\dots + X_n$ has distribution $\\text{Poisson}(1 + 1 + \\dots + 1) = \\text{Poisson}(n)$ (matching $K_n$ in distribution!). Each term $X_i \\sim \\text{Poisson}(1)$ has mean and variance: $$\\mu = E[X_i] = 1, \\qquad \\sigma^2 = \\text{Var}(X_i) = 1.$$ Consequently, the sum $S_n$ has mean and standard deviation: $$E[S_n] = n\\mu = n, \\qquad \\text{Var}(S_n) = n\\sigma^2 = n \\implies \\text{SD}(S_n) = \\sqrt{n} \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Standardize the event $\\{S_n \\le n\\}$ into a Z-score:** Subtract the mean $n$ and divide by the standard deviation $\\sqrt{n} > 0$ on both sides of the inequality inside (Eq. 1): $$\\begin{aligned} P(K_n \\le n) = P(S_n \\le n) &= P\\left(\\frac{S_n - n}{\\sqrt{n}} \\le \\frac{n - n}{\\sqrt{n}}\\right) \\\\ &= P\\left(Z_n \\le 0\\right), \\qquad \\text{where } Z_n = \\frac{S_n - n}{\\sqrt{n}}. \\qquad \\text{(Eq. 3)} \\end{aligned}$$',
          '**Step 4 — Take the limit $n \\to \\infty$ via the Central Limit Theorem:** Because $X_1, \\dots, X_n$ are i.i.d. with finite mean $\\mu = 1$ and finite positive variance $\\sigma^2 = 1$, the Central Limit Theorem guarantees that $Z_n$ converges in distribution to $Z \\sim \\mathcal{N}(0, 1)$, meaning $P(Z_n \\le z) \\to \\Phi(z)$ for every $z \\in \\mathbb{R}$. Setting $z = 0$ in (Eq. 3): $$L = \\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = \\lim_{n \\to \\infty} P(Z_n \\le 0) = \\Phi(0) = P(Z \\le 0) = \\frac{1}{2} = 0.5,$$ matching **Option B**.',
        ],
        howToThink: [
          '**Visualize the expanding Poisson histogram turning into a bell curve:** As $n$ grows, $\\text{Poisson}(n)$ shifts right to center at $n$ and becomes increasingly symmetric around its mean $n$ — so summing from $0$ to $n$ captures the exact **left half** of the bell curve ($0.5$)!',
          '**Spot the disguised-PMF limit cue:** Whenever a scary Calculus limit contains $\\frac{e^{-n}n^k}{k!}$ or $\\binom{n}{k}p^k(1-p)^{n-k}$ summed up to $k = n$ (or $np$), stop doing real analysis and immediately translate the sum into $P(S_n \\le E[S_n])$ via the **Central Limit Theorem**!',
          '**Sanity-check on small values of $n$:** Plug in $n = 1$: $e^{-1}(1 + 1) = 2/e \\approx 0.736$; $n = 2$: $e^{-2}(1 + 2 + 2) = 5/e^2 \\approx 0.677$; $n = 3$: $e^{-3}(1 + 3 + 4.5 + 4.5) = 13/e^3 \\approx 0.647$ — monotonically approaching $0.5$ from above (ruling out $0$, $1$, and $e^{-1} \\approx 0.368$!).',
          '**Timed-Exam Shortcut:** Read $\\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!} = P(\\text{Poisson}(n) \\le \\text{mean}) \\xrightarrow{\\text{CLT}} \\Phi(0) = 0.5$ in $10$ seconds.',
        ],
        directShortcutUsed: 'Poisson($n$) CDF at its mean $\\to \\Phi(0) = 0.5$ via CLT',
      },
      {
        id: 'm3-c3-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.63',
        year: 2026,
        marks: 2,
        type: 'NAT',
        stem: 'Let $X \\sim \\text{Uniform}(-1, 1)$. Given $X = x$, the conditional distribution of $Y$ is $Y \\mid X = x \\sim \\text{Uniform}(x^2 - 0.1,\\; x^2 + 0.1)$. What is the Pearson correlation coefficient between $X$ and $Y$?',
        natAnswer: { min: -0.01, max: 0.01, exactDisplay: '0' },
        triggerHint: 'Compute $\\text{Cov}(X, Y) = E[XY] - E[X]E[Y]$ using iterated expectation $E[XY] = E[X \\cdot E[Y \\mid X]]$.',
        intuitiveSolution: [
          '**Step 1 — Write the definition of Pearson correlation $\\rho(X, Y)$ and check non-degeneracy:** By definition, $$\\rho(X, Y) = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}, \\qquad \\text{where } \\text{Cov}(X, Y) = E[XY] - E[X]\\,E[Y] \\qquad \\text{(Eq. 1)}$$ First verify both standard deviations are strictly positive so $\\rho$ is well-defined: $X \\sim \\text{Uniform}(-1, 1)$ has $\\text{Var}(X) = \\frac{(1 - (-1))^2}{12} = \\frac{4}{12} = \\frac{1}{3} > 0$, and $Y$ varies with both $X^2$ and Uniform noise of width $0.2$, so $\\text{Var}(Y) > 0$. Thus $\\rho(X, Y)$ is completely controlled by the numerator $\\text{Cov}(X, Y)$.',
          '**Step 2 — Compute the marginal PDF $f_X(x)$ and $E[X]$ explicitly:** Since $X \\sim \\text{Uniform}(-1, 1)$ has length $1 - (-1) = 2$, its PDF is $f_X(x) = \\frac{1}{2}$ for $x \\in (-1, 1)$ (and $0$ otherwise). Integrating directly: $$E[X] = \\int_{-1}^{1} x \\cdot \\frac{1}{2}\\,dx = \\frac{1}{2}\\left[\\frac{x^2}{2}\\right]_{-1}^{1} = \\frac{1}{4}\\left(1^2 - (-1)^2\\right) = \\frac{1 - 1}{4} = 0 \\qquad \\text{(Eq. 2)}$$',
          '**Step 3 — Compute the conditional expectation $E[Y \\mid X = x]$ directly from the conditional PDF:** Given $X = x$, $Y \\mid (X = x) \\sim \\text{Uniform}(x^2 - 0.1,\\; x^2 + 0.1)$, which has interval length $(x^2 + 0.1) - (x^2 - 0.1) = 0.2 = \\frac{1}{5}$ and constant conditional PDF $f_{Y|X}(y \\mid x) = \\frac{1}{0.2} = 5$. Integrating over $y$: $$\\begin{aligned} E[Y \\mid X = x] &= \\int_{x^2 - 0.1}^{x^2 + 0.1} y \\cdot 5\\,dy = \\frac{5}{2}\\Big[y^2\\Big]_{x^2 - 0.1}^{x^2 + 0.1} \\\\ &= \\frac{5}{2}\\Big((x^2 + 0.1)^2 - (x^2 - 0.1)^2\\Big) \\\\ &= \\frac{5}{2}\\Big((x^4 + 0.2x^2 + 0.01) - (x^4 - 0.2x^2 + 0.01)\\Big) \\\\ &= \\frac{5}{2}\\left(0.4x^2\\right) = x^2. \\qquad \\text{(Eq. 3)} \\end{aligned}$$ (Equivalently, the mean of $\\text{Uniform}(a, b)$ is its midpoint $\\frac{(x^2 - 0.1) + (x^2 + 0.1)}{2} = x^2$.)',
          '**Step 4 — Compute $E[XY]$ via the Law of Iterated Expectation and conclude:** Using $f_{X,Y}(x, y) = f_{Y|X}(y \\mid x)\\,f_X(x)$ and substituting (Eq. 3): $$\\begin{aligned} E[XY] &= \\int_{-1}^{1} x \\left(\\int_{x^2 - 0.1}^{x^2 + 0.1} y\\,f_{Y|X}(y \\mid x)\\,dy\\right) f_X(x)\\,dx \\\\ &= E\\big[X \\cdot E[Y \\mid X]\\big] = E[X \\cdot X^2] = E[X^3] \\\\ &= \\int_{-1}^{1} x^3 \\cdot \\frac{1}{2}\\,dx = \\frac{1}{2}\\left[\\frac{x^4}{4}\\right]_{-1}^{1} = \\frac{1}{8}\\left(1^4 - (-1)^4\\right) = \\frac{1 - 1}{8} = 0. \\qquad \\text{(Eq. 4)} \\end{aligned}$$ Substituting (Eq. 2) and (Eq. 4) into (Eq. 1): $$\\text{Cov}(X, Y) = 0 - 0 \\cdot E[Y] = 0 \\implies \\rho(X, Y) = \\frac{0}{\\sigma_X \\sigma_Y} = 0.$$ (Key takeaway: $Y$ depends *strongly* on $X$ via the parabola $Y \\approx X^2$, yet their **linear** correlation is $0$ — proving uncorrelated $\\neq$ independent!)',
        ],
        howToThink: [
          '**Visualize the 2D scatter cloud of $(X, Y)$ FIRST:** Picture a U-shaped parabolic ribbon $Y = X^2 \\pm 0.1$ symmetric across the $y$-axis for $X \\in (-1, 1)$; the best straight line fitting a symmetric U-shape is completely flat (slope $= 0 \\implies \\rho = 0$)!',
          '**Spot the conditional-distribution + odd-symmetry cue:** Whenever you are given $X$ marginally and $Y \\mid X = x$ conditionally, compute $E[XY]$ using the tower rule $E[XY] = E[X \\cdot E[Y \\mid X]]$ — never struggle to find the marginal PDF $f_Y(y)$ first!',
          '**Sanity-check the classic independence trap:** Here $X$ and $Y$ are strongly **dependent** ($Y$ is tightly concentrated around $X^2$), yet $\\text{Cov}(X, Y) = 0$ because Pearson correlation measures *only linear* association (positive slope on $x > 0$ cancels negative slope on $x < 0$).',
          '**Timed-Exam Shortcut:** Symmetric $X \\sim U(-1, 1)$ gives $E[X] = 0$ and $E[X^3] = 0$; conditional midpoint is $E[Y \\mid X] = X^2 \\implies E[XY] = E[X^3] = 0 \\implies \\rho(X, Y) = 0$ in $15$ seconds.',
        ],
        directShortcutUsed: 'Iterated expectation + odd symmetry $E[X^3] = 0$',
      },
      {
        id: 'm3-c3-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Caliber Joint PDF Drill (2024 Q.59 Corrected)',
        marks: 2,
        type: 'MSQ',
        stem: 'Consider two continuous random variables $(X, Y)$ with joint PDF\n$$f_{X,Y}(x, y) = \\begin{cases} \\frac{1}{2}xy, & 0 < y < x < 2 \\\\ 0, & \\text{otherwise} \\end{cases}$$\nWhich of the following statements are TRUE?',
        options: [
          { id: 'A', text: '$f_{X,Y}(x, y)$ is a valid normalized joint PDF', whyTrueOrFalse: 'True: $\\int_0^2 \\int_0^x \\frac{1}{2}xy\\,dy\\,dx = \\int_0^2 \\frac{x^3}{4}\\,dx = \\left[\\frac{x^4}{16}\\right]_0^2 = 1$.' },
          { id: 'B', text: '$X$ and $Y$ are independent because $f_{X,Y}(x,y)$ factors as $\\frac{1}{2}x \\cdot y$', whyTrueOrFalse: 'False: The support $0 < y < x < 2$ is triangular, not a Cartesian rectangle, so $X$ and $Y$ are dependent!' },
          { id: 'C', text: 'For $x \\in (0, 2)$, the marginal PDF is $f_X(x) = \\frac{x^3}{4}$', whyTrueOrFalse: 'True: Integrating $y$ from $0$ to $x$ yields $\\frac{1}{2}x \\cdot \\frac{x^2}{2} = \\frac{x^3}{4}$.' },
          { id: 'D', text: 'The conditional expectation $E[Y \\mid X = 1.5]$ equals $1$', whyTrueOrFalse: 'True: $f_{Y|X}(y\\mid x) = \\frac{2y}{x^2}$ on $(0,x)$, giving $E[Y\\mid X=x] = \\frac{2x}{3}$, which is $1$ at $x=1.5$.' },
        ],
        correctOptions: ['A', 'C', 'D'],
        triggerHint: 'Verify normalization first, check whether the support is rectangular, then compute $f_X(x)$ and $f_{Y|X}(y\\mid x)$.',
        intuitiveSolution: [
          'Check total integral: $\\int_0^2 \\left(\\int_0^x \\frac{1}{2}xy\\,dy\\right)dx = \\int_0^2 \\frac{x^3}{4}\\,dx = 1$, confirming (A) and giving marginal $f_X(x) = \\frac{x^3}{4}$ (C).',
          'Because $0 < y < x < 2$ couples $Y$ to $X$, $X$ and $Y$ are NOT independent despite the product form, making (B) false.',
          'Conditional density: $f_{Y|X}(y \\mid x) = \\frac{\\frac{1}{2}xy}{x^3/4} = \\frac{2y}{x^2}$ for $0 < y < x$, so $E[Y \\mid X=x] = \\int_0^x \\frac{2y^2}{x^2}\\,dy = \\frac{2x}{3}$. At $x=1.5$, $E[Y\\mid X=1.5] = 1$, making (D) true.',
        ],
        directShortcutUsed: 'Triangular support breaks independence + $f_{Y|X} = f_{X,Y}/f_X$',
      },
    ],
  },
]
