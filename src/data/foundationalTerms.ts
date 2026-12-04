import type { GlossaryTerm } from '../types/curriculum'

/**
 * Rock-bottom, zero-assumed-knowledge foundational concepts that underpin
 * Calculus, Probability & Statistics, Linear Algebra, Python/DSA, DBMS, AI, and ML.
 * Every term links to simpler prerequisites so a student never hits an unexplained word.
 */
export const FOUNDATIONAL_TERMS: GlossaryTerm[] = [
  // ===========================================================================
  // MATH & CALCULUS FOUNDATIONS
  // ===========================================================================
  {
    id: 'f-summation',
    term: 'Summation Notation (Sigma)',
    symbol: '$\\sum_{k=0}^{n} a_k$',
    category: 'Foundations',
    plainEnglish:
      'The giant Greek letter $\\Sigma$ ("Sigma") is simply a compact shorthand for a `for`-loop that adds numbers together: start at the bottom index ($k = 0$), plug each integer into the formula up to the top index ($k = n$), and add every result.',
    whyItExists:
      'Writing out $a_0 + a_1 + a_2 + \\dots + a_{100}$ by hand is slow, error-prone, and impossible when the stopping point is a variable $n$ or $\\infty$. Sigma notation lets us write a sum of millions of terms in one inch of paper.',
    howItWorks: [
      '**Bottom ($k = 0$):** Where the counter starts. Here $k$ begins at $0$.',
      '**Top ($n$ or $\\infty$):** Where the counter stops. If it says $n$, you stop after plugging in $k = n$ (giving $n + 1$ terms total: $0, 1, 2, \\dots, n$). If it says $\\infty$, you keep adding forever.',
      '**Inside ($a_k$):** The recipe to compute each term using the current value of $k$.',
      '**Constant Pull-Out Rule:** Any factor that does **not** contain the loop counter $k$ (for example $e^{-n}$ inside a sum over $k$) stays identical in every term, so you can pull it straight outside the $\\Sigma$!',
    ],
    tinyExample:
      'Evaluate $\\sum_{k=0}^{3} \\frac{2^k}{k!}$:\n• $k=0$: $\\frac{2^0}{0!} = \\frac{1}{1} = 1$\n• $k=1$: $\\frac{2^1}{1!} = \\frac{2}{1} = 2$\n• $k=2$: $\\frac{2^2}{2!} = \\frac{4}{2} = 2$\n• $k=3$: $\\frac{2^3}{3!} = \\frac{8}{6} = 1.333$\nAdd them all: $1 + 2 + 2 + 1.333 = 6.333$.',
    howItConnects:
      'Appears in almost every single GATE DA subject: Calculus series, Probability expectations & PMFs, Matrix multiplication, and Machine Learning loss functions.',
    prerequisiteTerms: ['Factorial'],
  },
  {
    id: 'f-factorial',
    term: 'Factorial',
    symbol: '$k!$',
    category: 'Foundations',
    plainEnglish:
      'A factorial $k!$ means "multiply every positive whole number from $k$ all the way down to $1$." It counts how many different ways you can line up $k$ distinct objects in a row.',
    whyItExists:
      'Whenever you count arrangements, permutations, Taylor series denominators, or Poisson/Binomial probabilities, you need to know how many orderings exist — factorial is the universal shorthand for that count.',
    howItWorks: [
      '**Ordinary rule:** $k! = k \\times (k-1) \\times (k-2) \\times \\dots \\times 2 \\times 1$. For example, $4! = 4 \\times 3 \\times 2 \\times 1 = 24$.',
      '**Special Convention ($0! = 1$):** There is exactly **1** way to arrange zero objects (do nothing), and defining $0! = 1$ keeps the recursive rule $k! = k \\cdot (k-1)!$ consistent at $k = 1$ ($1! = 1 \\cdot 0!$).',
      '**Cancellation Trick:** Because $k! = k \\cdot (k-1)!$, ratios like $\\frac{k!}{(k-1)!}$ instantly collapse to just $k$ — never multiply giant factorials out!',
    ],
    tinyExample:
      'How many ways can 3 books (A, B, C) sit on a shelf? $3! = 3 \\times 2 \\times 1 = 6$ ways (ABC, ACB, BAC, BCA, CAB, CBA). And $\\frac{100!}{99!} = \\frac{100 \\times 99!}{99!} = 100$ in one second!',
    howItConnects:
      'Used inside $e^x = \\sum_{k=0}^\\infty \\frac{x^k}{k!}$, Poisson probabilities $\\frac{e^{-\\lambda}\\lambda^k}{k!}$, and every Counting / Combinatorics PYQ.',
  },
  {
    id: 'f-euler-exp',
    term: 'Euler’s Number & Exponential Function',
    symbol: '$e \\approx 2.71828,\\; e^x = \\sum_{k=0}^\\infty \\frac{x^k}{k!}$',
    category: 'Foundations',
    plainEnglish:
      '$e \\approx 2.71828$ is nature’s special growth base — the exact factor you get after 1 year of $100\\%$ continuous compounding. The function $e^x$ (also written $\\exp(x)$) is the unique curve whose slope at every single point equals its own height.',
    whyItExists:
      'Continuous growth, decay, probability curves (Normal bell curve, Exponential waiting times, Poisson counts), and ML activation functions (Sigmoid, Softmax) all depend on $e^x$ because its derivative and infinite series are extraordinarily clean.',
    howItWorks: [
      '**Always Positive:** $e^x > 0$ for *every* real number $x$ (even negative $x$: $e^{-3} = \\frac{1}{e^3} \\approx 0.0498 > 0$).',
      '**Exponent Laws:** $e^a \\cdot e^b = e^{a+b}$, and $e^{-a} \\cdot e^{a} = e^0 = 1$.',
      '**Taylor Series Identity (Must-Know):** For *every* real number $x$, $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots = \\sum_{k=0}^\\infty \\frac{x^k}{k!}$. Multiplying both sides by $e^{-x}$ gives $\\sum_{k=0}^\\infty \\frac{e^{-x} x^k}{k!} = 1$!',
      '**Natural Log ($\\ln x$) is the Undo Button:** $\\ln(e^x) = x$ and $e^{\\ln y} = y$ (for $y > 0$).',
    ],
    tinyExample:
      'Check $e^1$ using the first 5 series terms: $1 + 1 + \\frac{1}{2} + \\frac{1}{6} + \\frac{1}{24} = 2.7083$ — already within $0.01$ of $e \\approx 2.7183$!',
    howItConnects:
      'Directly explains why $\\sum_{k=0}^\\infty \\frac{e^{-n} n^k}{k!} = e^{-n} \\cdot e^n = 1$ in Calculus Ch.2 (GATE DA 2026 Q.45) and drives $1^\\infty$ limits, Poisson PMF, and Softmax.',
    prerequisiteTerms: ['Summation Notation (Sigma)', 'Factorial'],
  },

  // ===========================================================================
  // PROBABILITY & STATISTICS FOUNDATIONS (THE EXACT GAP THE USER FLAGGED!)
  // ===========================================================================
  {
    id: 'f-random-variable',
    term: 'Random Variable',
    symbol: '$X$',
    category: 'Foundations',
    plainEnglish:
      'A **Random Variable** (usually a capital letter like $X$ or $Y$) is simply a **number produced by a random experiment** — like the number you get when you roll a die, the number of customers who walk into a shop in an hour, or a person’s height.',
    whyItExists:
      'Real-world random outcomes can be messy words ("Heads", "Rainy", "Customer clicked"). Turning every outcome into a clean number $X$ lets us add them, average them, and run Calculus and Algebra on uncertainty.',
    howItWorks: [
      '**Capital $X$ vs. lowercase $k$ or $x$:** Capital $X$ is the *unknown future result* (like "how many customers will arrive next hour?"). Lowercase $k$ or $x$ is a *specific concrete number* you are asking about (like "what is the chance $X = 5$?").',
      '**Two Flavors — Discrete vs. Continuous:**',
      '• **Discrete Random Variable:** Can only land on countable, separate values with gaps between them (e.g., $0, 1, 2, 3, \\dots$ customers, or die rolls $1$–$6$). You can NEVER have $2.37$ customers!',
      '• **Continuous Random Variable:** Can take *any* decimal value on an interval (e.g., waiting time $3.14159$ minutes, or temperature $24.62^\\circ\\text{C}$).',
    ],
    tinyExample:
      'Flip 2 fair coins and let $X =$ "number of Heads." The possible values of $X$ are $0, 1,$ or $2$. Writing $P(X = 1) = 0.5$ simply asks: "What is the chance the random count $X$ turns out to be $1$?" (HT or TH out of 4 outcomes $= 2/4 = 0.5$.)',
    howItConnects:
      'Every single Probability, Statistics, and Machine Learning formula writes $X$ or $S_n$ to represent a random number — you must understand $X$ before PMF, PDF, Distribution, or CLT make sense.',
  },
  {
    id: 'f-distribution',
    term: 'Probability Distribution',
    symbol: '$X \\sim \\text{Dist}(\\text{params})$',
    category: 'Foundations',
    plainEnglish:
      'A **Probability Distribution** is the complete "chance recipe" (or bar chart / curve) that tells you **every possible value** a random variable $X$ can take and **how likely** each value is. The squiggle symbol $\\sim$ is read aloud as "follows the distribution."',
    whyItExists:
      'Knowing just the average of a random quantity isn’t enough — two games can both average ₹100 while one always pays ₹100 and the other pays ₹0 or ₹200. A distribution shows the *entire landscape* of probabilities so you can compute any chance you care about.',
    howItWorks: [
      '**Rule 1 (No Negative Chances):** Every probability must be $\\ge 0$.',
      '**Rule 2 (Total Probability Always Equals 1 / 100%):** When you add up (or integrate) the probabilities of ALL possible outcomes, the total MUST equal exact **$1$** — because *something* has to happen!',
      '**Named Families:** Mathematicians noticed the same probability shapes show up over and over in nature, so they gave them names: **Binomial** (counting successes in $n$ coin flips), **Poisson** (counting random arrivals in an hour), **Normal** (the symmetric bell curve from adding many small random effects).',
      '**Parameters:** Numbers inside parentheses like $\\text{Poisson}(\\lambda = 5)$ simply dial the knob of that shape (here, setting the average arrival rate to $5$).',
    ],
    tinyExample:
      'For a fair 6-sided die ($X$), its entire Probability Distribution is just a flat table:\n• $P(X=1) = 1/6, P(X=2) = 1/6, \\dots, P(X=6) = 1/6$.\nNotice every bar is $\\ge 0$ and all 6 bars add up to $6 \\times (1/6) = 1$!',
    howItConnects:
      'Whenever a solution says "$X \\sim \\text{Poisson}(n)$," it is simply telling you which named bar-chart recipe governs $X$ — specifically the Poisson bar chart whose average is dialed to $n$.',
    prerequisiteTerms: ['Random Variable'],
  },
  {
    id: 'f-pmf',
    term: 'PMF (Probability Mass Function)',
    symbol: '$p_X(k) = P(X = k)$',
    category: 'Foundations',
    plainEnglish:
      'A **PMF (Probability Mass Function)** is the exact formula for a **discrete** random variable that plugs in a specific whole number $k$ and hands back the exact probability $P(X = k)$ of hitting that exact value.',
    whyItExists:
      'When a discrete random variable can take hundreds or infinitely many values ($k = 0, 1, 2, \\dots$), you cannot print an infinite table. A PMF is one compact formula that generates the height of bar $k$ on demand.',
    howItWorks: [
      '**Why the word "Mass"?** Imagine placing chunks of clay ("mass") onto the integers $0, 1, 2, \\dots$ on a number line, where the total clay weighs exactly $1\\text{ kg}$. The PMF tells you the exact weight sitting right on top of integer $k$.',
      '**Two Legal Requirements for ANY valid PMF:**\n1. $p_X(k) \\ge 0$ for every $k$.\n2. $\\sum_{\\text{all } k} p_X(k) = 1$ (all bar heights sum to exact $1$).',
      '**Finding a Range ($P(X \\le n)$):** To get the probability that $X$ lands anywhere from $0$ to $n$, you simply **add the PMF bars** from $k = 0$ up to $k = n$: $P(X \\le n) = \\sum_{k=0}^{n} P(X = k)$.',
    ],
    tinyExample:
      'Toss 2 fair coins and let $X =$ number of Heads. Its PMF is:\n• $P(X = 0) = 0.25$ (TT)\n• $P(X = 1) = 0.50$ (HT, TH)\n• $P(X = 2) = 0.25$ (HH)\nCheck total: $0.25 + 0.50 + 0.25 = 1$. Want $P(X \\le 1)$? Add the first two bars: $0.25 + 0.50 = 0.75$!',
    howItConnects:
      'In GATE DA 2026 Q.45, the expression $\\frac{e^{-n} n^k}{k!}$ is literally the **Poisson PMF** at integer $k$, so $\\sum_{k=0}^n \\frac{e^{-n}n^k}{k!}$ is literally adding the bars from $k=0$ to $n$ to compute $P(X \\le n)$!',
    prerequisiteTerms: ['Random Variable', 'Probability Distribution', 'Summation Notation (Sigma)'],
  },
  {
    id: 'f-pdf',
    term: 'PDF (Probability Density Function)',
    symbol: '$f_X(x),\\; P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx$',
    category: 'Foundations',
    plainEnglish:
      'A **PDF (Probability Density Function)** is the smooth-curve cousin of a PMF, used for **continuous** random variables (like height or waiting time). Instead of bar heights giving probabilities directly, **the AREA under the curve between $a$ and $b$** is the probability $P(a \\le X \\le b)$.',
    whyItExists:
      'For a continuous variable (like exact arrival time to infinite decimal places), the chance of hitting *one exact infinite-decimal point* like $3.000000\\dots$ is $0$. So we measure probability over intervals using area under a smooth density curve $f_X(x)$.',
    howItWorks: [
      '**Probability = Area, NOT Height:** $f_X(x)$ is density (probability per unit width), so $f_X(x)$ CAN be bigger than $1$ on a narrow interval — as long as the **total area** $\\int_{-\\infty}^{\\infty} f_X(x)\\,dx = 1$!',
      '**Single Point Has Zero Area:** For any continuous $X$, $P(X = c) = 0$ always, which means $P(X \\le c) = P(X < c)$ (strict vs. non-strict inequalities make zero difference!).',
      '**Bell Curve Example:** The famous Normal bell curve is a PDF — its total area is $1$, and because it is mirror-symmetric around its center $\\mu$, the area to the left of $\\mu$ is exact $0.5$.',
    ],
    tinyExample:
      'Suppose a bus arrives uniformly anywhere between $0$ and $10$ minutes. Its PDF is a flat rectangle of height $f(x) = 1/10 = 0.1$ on $[0, 10]$ (total area $= 10 \\times 0.1 = 1$). The probability of waiting between $2$ and $5$ minutes is the area $(5 - 2) \\times 0.1 = 0.3$ (30%).',
    howItConnects:
      'Every continuous distribution (Uniform, Exponential, Normal/Gaussian) is defined by a PDF, and the Central Limit Theorem says discrete bar charts morph into the continuous Normal PDF bell curve as $n \\to \\infty$.',
    prerequisiteTerms: ['Random Variable', 'Probability Distribution', 'PMF (Probability Mass Function)'],
  },
  {
    id: 'f-cdf',
    term: 'CDF (Cumulative Distribution Function)',
    symbol: '$F_X(t) = P(X \\le t)$',
    category: 'Foundations',
    plainEnglish:
      'The **CDF (Cumulative Distribution Function)** $F_X(t)$ answers one universal question for *any* random variable (discrete OR continuous): **"What is the total accumulated probability of landing AT OR BELOW the cutoff $t$?"**',
    whyItExists:
      'You almost always want "at most $t$" probabilities (like "will the server receive $\\le 100$ requests?", or "will my test statistic fall below $z$?"). The CDF packages that running total into one clean curve that climbs smoothly from $0$ to $1$.',
    howItWorks: [
      '**For Discrete RVs (sum the PMF bars up to $t$):** $F_X(t) = \\sum_{k \\le t} P(X = k)$.',
      '**For Continuous RVs (area under the PDF to the left of $t$):** $F_X(t) = \\int_{-\\infty}^{t} f_X(x)\\,dx$.',
      '**Universal Shape Rules:** Every CDF starts at $0$ on the far left ($t \\to -\\infty$), never decreases as $t$ increases, and reaches $1$ on the far right ($t \\to +\\infty$).',
      '**Range Shortcut:** $P(a < X \\le b) = F_X(b) - F_X(a)$ ("everything up to $b$, minus everything up to $a$").',
    ],
    tinyExample:
      'Roll a fair 6-sided die ($X$). What is the CDF at $t = 3$? $F_X(3) = P(X \\le 3) = P(1) + P(2) + P(3) = \\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} = 0.5$.',
    howItConnects:
      'In GATE DA 2026 Q.45, $\\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!}$ is literally the **CDF** $F_X(n) = P(X \\le n)$ of a $\\text{Poisson}(n)$ variable evaluated right at its mean $n$!',
    prerequisiteTerms: ['PMF (Probability Mass Function)', 'PDF (Probability Density Function)'],
  },
  {
    id: 'f-mean-var-std',
    term: 'Mean (Expected Value), Variance & Standard Deviation',
    symbol: '$\\mu = E[X],\\; \\sigma^2 = \\text{Var}(X),\\; \\sigma = \\sqrt{\\text{Var}(X)}$',
    category: 'Foundations',
    plainEnglish:
      '**Mean ($\\mu$)** is the balance point (long-run average) of a random variable. **Variance ($\\sigma^2$)** measures how wildly the values scatter away from that average (in squared units), and **Standard Deviation ($\\sigma$)** takes the square root to put that typical spread back into normal units.',
    whyItExists:
      'Two distributions can share the exact same center $\\mu = 50$ while one hugs $49$–$51$ tightly and the other swings wildly between $0$ and $100$. Together, $(\\mu, \\sigma)$ tell you both **where the center is** and **how wide one typical step away from center is**.',
    howItWorks: [
      '**Mean (Balance Point):** Weighted average of every value times its probability: $\\mu = E[X] = \\sum_k k \\cdot P(X = k)$.',
      '**Variance (Average Squared Distance from Center):** $\\sigma^2 = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$. Always $\\ge 0$!',
      '**Standard Deviation ($\\sigma = \\sqrt{\\sigma^2}$):** The natural "ruler" for measuring distance from the mean. Saying "1 standard deviation above the mean" means $\\mu + 1\\sigma$.',
      '**Adding $n$ Independent Copies:** If you add $n$ independent copies $S_n = Y_1 + \\dots + Y_n$ (each with mean $\\mu$ and variance $\\sigma^2$), means add linearly ($E[S_n] = n\\mu$) and **variances** add linearly ($\\text{Var}(S_n) = n\\sigma^2$), so the standard deviation grows like $\\sigma\\sqrt{n}$!',
    ],
    tinyExample:
      'Fair coin pays ₹0 (Tails) or ₹2 (Heads), each with probability $0.5$:\n• Mean $\\mu = 0(0.5) + 2(0.5) = ₹1$.\n• Distances from mean are $-1$ and $+1$; squared distances are both $1$, so $\\sigma^2 = 1$, and $\\sigma = \\sqrt{1} = ₹1$.',
    howItConnects:
      'Knowing why $\\text{Var}(S_n) = n\\sigma^2$ and $\\text{SD}(S_n) = \\sigma\\sqrt{n}$ directly explains why the Central Limit Theorem divides by $\\sqrt{n}$ — e.g., $Z_n = \\frac{S_n - n}{\\sqrt{n}}$ for $\\text{Poisson}(n)$!',
    prerequisiteTerms: ['Random Variable', 'PMF (Probability Mass Function)'],
  },
  {
    id: 'f-iid',
    term: 'Independent & Identically Distributed (i.i.d.)',
    symbol: '$Y_1, Y_2, \\dots, Y_n \\stackrel{\\text{iid}}{\\sim} D$',
    category: 'Foundations',
    plainEnglish:
      '**i.i.d.** is a 3-letter shorthand meaning two simple things about a list of random numbers $Y_1, Y_2, \\dots, Y_n$: **(1) Independent** — knowing what happened in one trial gives zero clue about any other trial; **(2) Identically Distributed** — every trial uses the exact same chance recipe.',
    whyItExists:
      'Almost every powerful theorem in Statistics and Machine Learning (Law of Large Numbers, Central Limit Theorem, Maximum Likelihood Estimation) requires clean, uncontaminated repeated samples — "i.i.d." is the precise name for that clean setup.',
    howItWorks: [
      '**Independent:** Coin flip #2 does not remember coin flip #1. Mathematically, joint probabilities multiply: $P(A \\text{ and } B) = P(A) \\cdot P(B)$, and variances simply add: $\\text{Var}(Y_1 + Y_2) = \\text{Var}(Y_1) + \\text{Var}(Y_2)$.',
      '**Identically Distributed:** Every $Y_i$ has the exact same distribution, same mean $\\mu$, and same variance $\\sigma^2$.',
      '**When it breaks:** Drawing cards *without* replacement is NOT independent; mixing measurements from two different sensors is NOT identically distributed.',
    ],
    tinyExample:
      'Rolling the same fair die 100 times produces 100 i.i.d. random variables $Y_1, \\dots, Y_{100}$. Watching customer arrivals across $n$ separate, non-overlapping 1-hour blocks gives $n$ i.i.d. $\\text{Poisson}(1)$ counts!',
    howItConnects:
      'This is the exact bridge that lets us split a single $\\text{Poisson}(n)$ variable into the sum of $n$ i.i.d. $\\text{Poisson}(1)$ variables so the Central Limit Theorem applies.',
    prerequisiteTerms: ['Random Variable', 'Probability Distribution'],
  },
  {
    id: 'f-poisson',
    term: 'Poisson Distribution',
    symbol: '$X \\sim \\text{Poisson}(\\lambda),\\; P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$',
    category: 'Foundations',
    plainEnglish:
      'The **Poisson Distribution** counts **how many random, independent events occur in a fixed window of time or space** (like customers walking into a café in 1 hour, emails arriving in 10 minutes, or typos on a page) when you know only the **average rate $\\lambda$**.',
    whyItExists:
      'Real-world arrivals don’t happen on a rigid schedule — even if a café averages $\\lambda = 5$ customers/hour, some hours get $2$, some get $5$, and some get $9$. Poisson gives the exact probability of seeing *any* count $k = 0, 1, 2, \\dots$ using just one single number $\\lambda$.',
    howItWorks: [
      '**Where the Formula Comes From:** Imagine splitting 1 hour into $m = 1{,}000{,}000$ tiny milliseconds, each having a tiny independent chance $p = \\lambda / m$ of an arrival. Taking the Binomial limit as $m \\to \\infty$ produces the exact formula $P(X = k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$.',
      '**Why All Bars Sum to 1:** $\\sum_{k=0}^\\infty \\frac{e^{-\\lambda}\\lambda^k}{k!} = e^{-\\lambda} \\sum_{k=0}^\\infty \\frac{\\lambda^k}{k!} = e^{-\\lambda} \\cdot e^{\\lambda} = 1$!',
      '**Signature Property (Mean = Variance = $\\lambda$):** For $\\text{Poisson}(\\lambda)$, the average is $\\mu = \\lambda$ AND the variance is also $\\sigma^2 = \\lambda$ (so standard deviation is $\\sigma = \\sqrt{\\lambda}$).',
      '**Additivity (Superpower for CLT):** Adding $n$ independent 1-hour counts $Y_1, \\dots, Y_n \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$ gives a total $n$-hour count $S_n = Y_1 + \\dots + Y_n \\sim \\text{Poisson}(n)$!',
    ],
    tinyExample:
      'Suppose a helpdesk averages $\\lambda = 2$ calls per hour:\n• Chance of $0$ calls: $P(X=0) = \\frac{e^{-2} 2^0}{0!} = e^{-2} \\approx 0.135$ (13.5%).\n• Chance of $2$ calls: $P(X=2) = \\frac{e^{-2} 2^2}{2!} = 2e^{-2} \\approx 0.271$ (27.1%).',
    howItConnects:
      'In Calculus Ch.2 (GATE DA 2026 Q.45), $\\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!}$ is literally $P(X \\le n)$ for $X \\sim \\text{Poisson}(n)$! Spotting this identity turns an impossible Calculus limit into a 10-second Central Limit Theorem answer ($0.5$).',
    prerequisiteTerms: [
      'PMF (Probability Mass Function)',
      'Mean (Expected Value), Variance & Standard Deviation',
      'Euler’s Number & Exponential Function',
      'Independent & Identically Distributed (i.i.d.)',
    ],
  },
  {
    id: 'f-normal-bell',
    term: 'Normal (Gaussian) Bell Curve & Standard Normal Φ(z)',
    symbol: '$Z \\sim \\mathcal{N}(0, 1),\\; \\Phi(z) = P(Z \\le z)$',
    category: 'Foundations',
    plainEnglish:
      'The **Normal Distribution** $\\mathcal{N}(\\mu, \\sigma^2)$ is the iconic, perfectly mirror-symmetric **bell curve** centered at mean $\\mu$ with width controlled by standard deviation $\\sigma$. The **Standard Normal** $Z \\sim \\mathcal{N}(0, 1)$ is the universal reference bell curve centered at **$0$** with width **$1$**, and $\\Phi(z)$ ("Phi of $z$") simply means the total area under it to the left of $z$.',
    whyItExists:
      'Whenever you add together many independent small random effects (heights, measurement errors, sums of coin flips, sums of Poisson arrivals), the result always converges to this exact bell shape. Standardizing every bell curve into $\\mathcal{N}(0, 1)$ lets us use ONE single lookup function $\\Phi(z)$ for everything.',
    howItWorks: [
      '**How to Standardize ANY Bell Curve ($Z$-score):** Subtract the mean $\\mu$ (slides the center to $0$) and divide by the standard deviation $\\sigma$ (rescales width to $1$): $Z = \\frac{X - \\mu}{\\sigma}$.',
      '**Exact Half-Area Symmetry ($\\Phi(0) = 0.5$):** The total area under the bell curve is $1$. Because $\\mathcal{N}(0, 1)$ is perfectly mirror-symmetric around $0$, **exact half ($0.5$)** of the area sits to the left of $0$ ($Z \\le 0$) and **exact half ($0.5$)** sits to the right ($Z > 0$)!',
      '**Mirror Rule:** $\\Phi(-z) = 1 - \\Phi(z)$ (left tail beyond $-z$ equals right tail beyond $+z$).',
      '**Three Anchor Areas to Know:** $\\Phi(0) = 0.50$, $\\Phi(1) \\approx 0.8413$ (68% lies within $\\pm 1\\sigma$), $\\Phi(2) \\approx 0.9772$ (95% lies within $\\pm 2\\sigma$).',
    ],
    tinyExample:
      'Suppose test scores follow a bell curve with mean $\\mu = 60$ and std dev $\\sigma = 10$. What fraction score $\\le 60$? Standardize: $z = \\frac{60 - 60}{10} = 0$, so $P(X \\le 60) = \\Phi(0) = 0.5$ (exact 50%)!',
    howItConnects:
      'Every Central Limit Theorem problem ends by converting a messy sum into $P(Z \\le z) = \\Phi(z)$. Whenever the cutoff sits right at the mean, $z = 0$ and the answer is instantly $\\Phi(0) = 0.5$!',
    prerequisiteTerms: [
      'PDF (Probability Density Function)',
      'CDF (Cumulative Distribution Function)',
      'Mean (Expected Value), Variance & Standard Deviation',
    ],
  },
  {
    id: 'f-clt',
    term: 'Central Limit Theorem (CLT)',
    symbol: '$Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$',
    category: 'Foundations',
    plainEnglish:
      'The **Central Limit Theorem** is the magic law of probability: take **ANY** random process (even a wildly lopsided, skewed, or discrete one), add together **$n$ independent copies** of it ($S_n = Y_1 + Y_2 + \\dots + Y_n$), and as $n$ grows large, the total $S_n$ **loses all its lopsidedness** and turns into a **perfectly symmetric Normal bell curve** centered at $n\\mu$ with standard deviation $\\sigma\\sqrt{n}$!',
    whyItExists:
      'Computing exact probabilities of sums of thousands of random variables (like 10,000 coin flips or a $\\text{Poisson}(10000)$ sum) by adding thousands of factorial terms is brutal. CLT lets us replace the giant messy sum with the clean, symmetric Normal bell curve in one step.',
    howItWorks: [
      '**Step 1 (Write the total as a sum of $n$ i.i.d. pieces):** $S_n = Y_1 + Y_2 + \\dots + Y_n$, where each piece $Y_i$ has finite mean $\\mu$ and finite variance $\\sigma^2$.',
      '**Step 2 (Find center & width of the sum):** Total mean $= n\\mu$; total variance $= n\\sigma^2$; total standard deviation $= \\sigma\\sqrt{n}$.',
      '**Step 3 (Standardize to center 0, width 1):** Subtract the total mean and divide by the total standard deviation: $Z_n = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}}$.',
      '**Step 4 (Take $n \\to \\infty$):** Regardless of how skewed $Y_i$ originally was, $P(Z_n \\le z) \\to \\Phi(z)$! In particular, asking for the probability at or below the mean ($S_n \\le n\\mu$) gives $z = 0 \\implies \\Phi(0) = \\mathbf{0.5}$!',
    ],
    tinyExample:
      'Let $Y_1, \\dots, Y_n \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$ (each has $\\mu = 1, \\sigma^2 = 1$). Their sum $S_n \\sim \\text{Poisson}(n)$ has mean $n$ and std dev $\\sqrt{n}$. So as $n \\to \\infty$:\n$$P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) \\to \\Phi(0) = 0.5$$',
    howItConnects:
      'Directly cracks GATE DA 2026 Q.45 ($\\lim_{n\\to\\infty} \\sum_{k=0}^n \\frac{e^{-n}n^k}{k!} = 0.5$) in Calculus Ch.2, plus Sampling Distributions and Hypothesis Testing in Probability & Stats!',
    prerequisiteTerms: [
      'Independent & Identically Distributed (i.i.d.)',
      'Mean (Expected Value), Variance & Standard Deviation',
      'Poisson Distribution',
      'Normal (Gaussian) Bell Curve & Standard Normal Φ(z)',
    ],
  },
  {
    id: 'f-binomial',
    term: 'Binomial Distribution',
    symbol: '$X \\sim \\text{Binomial}(n, p),\\; P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}$',
    category: 'Foundations',
    plainEnglish:
      'The **Binomial Distribution** counts **how many successes you get out of $n$ independent yes/no trials** (like flipping a coin $n$ times), where every single trial has the exact same success probability $p$.',
    whyItExists:
      'Countless problems are repeated yes/no trials: spam vs. not-spam, defective vs. working chips, heads vs. tails. Binomial gives the exact probability of hitting $k$ successes out of $n$.',
    howItWorks: [
      '**Three Pieces of the Formula:** (1) $p^k$ = chance of $k$ successes; (2) $(1-p)^{n-k}$ = chance of the remaining $n-k$ failures; (3) $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ = how many different positions those $k$ successes can sit in.',
      '**Sum of $n$ i.i.d. Bernoulli(p) Trials:** Each single yes/no trial ($0$ or $1$) has mean $p$ and variance $p(1-p)$. Adding $n$ independent trials gives mean $\\mu = np$ and variance $\\sigma^2 = np(1-p)$.',
      '**Bridge to Poisson & Normal:** When $n$ is huge and $p$ is tiny ($np = \\lambda$), Binomial turns into **Poisson($\\lambda$)**. When $n$ is huge and $p$ is fixed, CLT turns Binomial into a **Normal bell curve**!',
    ],
    tinyExample:
      'Flip a fair coin $n = 4$ times ($p = 0.5$). Probability of getting $k = 2$ Heads: $\\binom{4}{2}(0.5)^2(0.5)^2 = 6 \\times \\frac{1}{16} = \\frac{6}{16} = 0.375$.',
    howItConnects:
      'Explains both where the Poisson formula comes from and how sums like $\\frac{1}{2^n}\\sum_{k=0}^{\\lfloor n/2 \\rfloor}\\binom{n}{k} \\to 0.5$ work via CLT.',
    prerequisiteTerms: [
      'PMF (Probability Mass Function)',
      'Factorial',
      'Independent & Identically Distributed (i.i.d.)',
    ],
  },
  {
    id: 'f-conditional-prob',
    term: 'Conditional Probability & Bayes’ Rule',
    symbol: '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$',
    category: 'Foundations',
    plainEnglish:
      '**Conditional Probability** $P(A \\mid B)$ ("probability of $A$ *given* $B$") means: **shrink your entire universe down to ONLY the cases where $B$ happened**, and ask what fraction of *that smaller universe* also has $A$.',
    whyItExists:
      'New evidence changes odds. Knowing a patient tested positive ($B$) dramatically changes the probability they have a disease ($A$). Bayes’ Rule simply flips $P(B \\mid A)$ (test accuracy) into $P(A \\mid B)$ (actual disease risk).',
    howItWorks: [
      '**Universe-Shrinking Rule:** You throw away every outcome where $B$ didn’t happen, so $P(B)$ becomes your new denominator (100% of the shrunk world), and the overlap $P(A \\cap B)$ is the numerator.',
      '**Multiplication Rule:** Rearranging gives $P(A \\cap B) = P(A \\mid B) \\cdot P(B) = P(B \\mid A) \\cdot P(A)$.',
      '**Bayes’ Flip Formula:** $P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$. Always remember: $P(A \\mid B)$ is NOT the same as $P(B \\mid A)$!',
    ],
    tinyExample:
      'Roll a fair 6-sided die. Given that the roll is EVEN ($B = \\{2, 4, 6\\}$, shrunk universe of 3 numbers), what is the probability it is greater than $3$ ($A = \\{4, 6\\}$ inside $B$)? Answer: $2/3$!',
    howItConnects:
      'Backbone of Probability Ch.2, Naive Bayes classifiers, Bayesian Networks, and avoiding the $p$-value trap in Hypothesis Testing.',
    prerequisiteTerms: ['Random Variable', 'Probability Distribution'],
  },

  // ===========================================================================
  // LINEAR ALGEBRA FOUNDATIONS
  // ===========================================================================
  {
    id: 'f-vector-dot',
    term: 'Vector, Norm & Dot Product',
    symbol: '$\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u}^T \\mathbf{v} = \\sum u_i v_i = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$',
    category: 'Foundations',
    plainEnglish:
      'A **Vector** is an ordered list of numbers representing an arrow in space (or a data point’s features like `[age, salary, score]`). Its **Norm** $\\|\\mathbf{u}\\|$ is its length, and the **Dot Product** $\\mathbf{u}^T\\mathbf{v}$ measures how strongly two arrows point in the same direction.',
    whyItExists:
      'Every dataset row in Machine Learning is a vector, every weight set is a vector, and measuring similarity, angles, or perpendicularity between data points boils down to one fast operation: the dot product.',
    howItWorks: [
      '**Algebraic Recipe:** Multiply matching slots and add: $[1, 2, 3] \\cdot [4, 5, 6] = 1(4) + 2(5) + 3(6) = 32$.',
      '**Geometric Meaning:** $\\mathbf{u}^T\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$. Positive = acute angle (same general direction); Negative = obtuse angle (opposite direction); **Zero ($\\mathbf{u}^T\\mathbf{v} = 0$) = Perpendicular (Orthogonal, $90^\\circ$)!**',
      '**Euclidean ($L_2$) Length:** $\\|\\mathbf{u}\\| = \\sqrt{\\mathbf{u}^T\\mathbf{u}} = \\sqrt{u_1^2 + u_2^2 + \\dots + u_n^2}$ (just Pythagoras in $n$ dimensions!).',
    ],
    tinyExample:
      'Check $\\mathbf{u} = [1, -1]^T$ and $\\mathbf{v} = [1, 1]^T$: $\\mathbf{u}^T\\mathbf{v} = 1(1) + (-1)(1) = 0$. Instant proof they meet at an exact $90^\\circ$ angle!',
    howItConnects:
      'Drives Linear Algebra projections, Orthogonal eigenvectors, SVM decision boundaries ($\\mathbf{w}^T\\mathbf{x} + b = 0$), and PCA.',
  },
  {
    id: 'f-matrix-transform',
    term: 'Matrix as a Linear Transformation',
    symbol: '$\\mathbf{y} = A\\mathbf{x}$',
    category: 'Foundations',
    plainEnglish:
      'Instead of thinking of a **Matrix** $A$ as a dead grid of numbers, think of it as a **machine that grabs an input vector $\\mathbf{x}$ and stretches, rotates, reflects, or squashes it into an output vector $A\\mathbf{x}$** — while keeping grid lines straight and the origin fixed.',
    whyItExists:
      'Almost every equation in Linear Algebra and ML — solving $A\\mathbf{x} = \\mathbf{b}$, neural network layers, PCA rotations, SVD compression — becomes 10× easier to see visually once you view $A$ as a geometric mover of space.',
    howItWorks: [
      '**Column Picture (Golden Rule of $A\\mathbf{x}$):** Multiplying $A\\mathbf{x}$ simply mixes the **columns** of $A$ using the entries of $\\mathbf{x}$ as weights: $A\\mathbf{x} = x_1(\\text{col}_1) + x_2(\\text{col}_2) + \\dots + x_n(\\text{col}_n)$.',
      '**What Rank Means:** The **rank** of $A$ is how many truly independent output directions survive after $A$ squashes space (e.g., a $3\\times 3$ matrix of rank $2$ flattens 3D space onto a 2D plane).',
      '**What Null Space Means:** Every input vector $\\mathbf{x}$ that $A$ crushes straight to the zero vector ($A\\mathbf{x} = \\mathbf{0}$).',
    ],
    tinyExample:
      'The matrix $A = \\begin{bmatrix}2 & 0 \\\\ 0 & 3\\end{bmatrix}$ stretches any vector $[x, y]^T$ to $[2x, 3y]^T$ ($2\\times$ wider horizontally, $3\\times$ taller vertically).',
    howItConnects:
      'Unlocks Rank-Nullity, Eigenvalues, Determinants (volume scaling factor!), Projections, and SVD across Track 3 and Machine Learning.',
    prerequisiteTerms: ['Vector, Norm & Dot Product'],
  },
  {
    id: 'f-eigen',
    term: 'Eigenvalue & Eigenvector',
    symbol: '$A\\mathbf{v} = \\lambda\\mathbf{v}\\quad (\\mathbf{v} \\neq \\mathbf{0})$',
    category: 'Foundations',
    plainEnglish:
      'When a matrix $A$ twists and stretches space, almost every arrow gets knocked off its original line — EXCEPT a few special directions called **eigenvectors** ($\\mathbf{v}$) that stay on their exact same line and only get scaled by a pure number called their **eigenvalue** ($\\lambda$).',
    whyItExists:
      'Along an eigenvector, complicated matrix multiplication $A\\mathbf{v}$ collapses into trivial scalar multiplication $\\lambda\\mathbf{v}$. That makes computing $A^{100}$, finding PCA principal axes, and checking convexity via Hessians effortless.',
    howItWorks: [
      '**Zero Vector Excluded:** $\\mathbf{v} = \\mathbf{0}$ is NEVER allowed to be an eigenvector (since $A\\mathbf{0} = \\lambda\\mathbf{0}$ holds trivially for every $\\lambda$). Note: $\\lambda = 0$ IS allowed (it simply means $A$ is singular / non-invertible!).',
      '**Characteristic Equation:** Rewrite $A\\mathbf{v} = \\lambda\\mathbf{v}$ as $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. A nonzero $\\mathbf{v}$ exists iff $\\det(A - \\lambda I) = 0$.',
      '**Two Free Exam Shortcuts:** Sum of eigenvalues $= \\text{trace}(A)$ (diagonal sum); Product of eigenvalues $= \\det(A)$.',
    ],
    tinyExample:
      'If $A$ stretches east-west arrows by $3\\times$ and flips north-south arrows by $-1\\times$, then $[1,0]^T$ is an eigenvector with $\\lambda_1 = 3$ and $[0,1]^T$ is an eigenvector with $\\lambda_2 = -1$.',
    howItConnects:
      'Appears in 3/3 GATE DA years in Linear Algebra, PCA variance maximization, SVD singular values ($\\sigma_i = \\sqrt{\\lambda_i(A^TA)}$), and Hessian convexity tests.',
    prerequisiteTerms: ['Matrix as a Linear Transformation', 'Vector, Norm & Dot Product'],
  },

  // ===========================================================================
  // PYTHON, DSA, DBMS & ML FOUNDATIONS
  // ===========================================================================
  {
    id: 'f-python-ref',
    term: 'Variable Name vs. Object in Memory (Python)',
    symbol: '`a = [1, 2]; b = a`',
    category: 'Foundations',
    plainEnglish:
      'In Python, a variable name is NOT a box that holds data — it is a **sticky-note label tied by a string to an object living in memory**. Writing `b = a` does NOT copy the list; it just sticks a second label `b` onto the exact same list!',
    whyItExists:
      'Understanding this single ground truth of Python’s runtime explains 90% of "weird" Python output questions (aliasing bugs, `is` vs `==`, mutable default arguments, and why `bag.append(x)` doesn’t need `nonlocal` while `count = count + 1` does).',
    howItWorks: [
      '**Mutable Objects (`list`, `dict`, `set`):** You can change their contents in place (`a.append(3)`), and EVERY label pointing to that same object immediately sees the change!',
      '**Immutable Objects (`int`, `float`, `str`, `tuple`):** Cannot be modified in place. Writing `x = x + 1` creates a *brand-new* integer object and moves the sticky-note `x` onto it.',
      '**Rebinding (`x = ...`) vs. Mutating (`x.append(...)`):** Rebinding moves the sticky-note to a new object (which triggers Local scope tagging inside functions); mutating edits the existing object without moving the sticky-note!',
    ],
    tinyExample:
      '```python\na = [10, 20]\nb = a          # Both labels point to the SAME list\nb.append(30)\nprint(a)       # [10, 20, 30] — NOT [10, 20]!\n```',
    howItConnects:
      'Directly underpins Python Semantics, Closures/LEGB, Shallow vs. Deep Copy, and Recursion tracing PYQs in Track 4.',
  },
  {
    id: 'f-big-o',
    term: 'Asymptotic Complexity (Big-O, Ω, Θ)',
    symbol: '$O(f(n)),\\; \\Omega(f(n)),\\; \\Theta(f(n))$',
    category: 'Foundations',
    plainEnglish:
      '**Big-O ($O$)** gives a **worst-case speed limit (upper bound)** on how fast an algorithm’s step count grows as input size $n$ becomes huge — ignoring constant multipliers (like $3n$ vs $n$) and tiny lower-order terms (like $+100$).',
    whyItExists:
      'Measuring runtime in milliseconds depends on your laptop CPU. Big-O measures the *scaling shape* of an algorithm so you know whether doubling input size $n$ doubles work ($O(n)$), quadruples work ($O(n^2)$), or adds just 1 step ($O(\\log n)$).',
    howItWorks: [
      '**$O(g(n))$ (Upper Bound, $\\le$):** Grows *at most* as fast as $g(n)$ (up to a constant factor for large $n$).',
      '**$\\Omega(g(n))$ (Lower Bound, $\\ge$):** Grows *at least* as fast as $g(n)$.',
      '**$\\Theta(g(n))$ (Tight Bound, $=$):** Both $O(g(n))$ and $\\Omega(g(n))$ — exact growth rate!',
      '**The Speed Ladder (Fastest → Slowest):** $O(1) < O(\\log n) < O(n) < O(n\\log n) < O(n^2) < O(2^n) < O(n!)$.',
    ],
    tinyExample:
      'An algorithm doing $5n^2 + 120n + 900$ steps is simply $\\Theta(n^2)$: when $n = 10{,}000$, $5n^2 = 500{,}000{,}000$ completely dwarfs $120n = 1{,}200{,}000$.',
    howItConnects:
      'Tested every year across Recursion recurrences, Sorting, Trees/Heaps, Hashing, and Graph algorithms.',
  },
  {
    id: 'f-gradient-descent',
    term: 'Derivative, Gradient & Gradient Descent',
    symbol: '$\\mathbf{w}_{t+1} = \\mathbf{w}_t - \\eta \\nabla L(\\mathbf{w}_t)$',
    category: 'Foundations',
    plainEnglish:
      'A **Derivative** $f\'(x)$ is the uphill slope of a 1D curve; a **Gradient** $\\nabla L(\\mathbf{w})$ is the arrow pointing straight **uphill** on a multi-dimensional mountain. **Gradient Descent** simply takes small steps in the **opposite (downhill)** direction to reach the lowest valley of error!',
    whyItExists:
      'Training almost every modern Machine Learning model (Logistic Regression, Neural Networks, Ridge Regression) means finding weights $\\mathbf{w}$ that minimize a Loss Function $L(\\mathbf{w})$. When you cannot solve $\\nabla L = 0$ by hand, you walk downhill step-by-step.',
    howItWorks: [
      '**Why the Minus Sign?** $\\nabla L$ always points steepest **uphill**, so subtracting $\\eta \\nabla L$ moves you **downhill** toward lower loss.',
      '**Learning Rate ($\\eta > 0$):** Your step size. Too tiny → painfully slow; too huge → you overshoot the valley and bounce out to infinity!',
      '**Convex Bowl Guarantee:** If the loss surface is a single smooth bowl (convex), every downhill path lands at the exact global minimum (zero bad local traps!).',
    ],
    tinyExample:
      'Minimize $L(w) = (w - 3)^2$ starting at $w_0 = 1$ with $\\eta = 0.2$: slope $L\'(1) = 2(1 - 3) = -4$ (downhill is to the right). Update: $w_1 = 1 - 0.2(-4) = 1.8$ — closer to the true minimum $w = 3$!',
    howItConnects:
      'Connects Calculus Optimization (Ch.4 & Ch.6) directly to Linear/Logistic Regression and Neural Network Backpropagation in Track 7.',
    prerequisiteTerms: ['Vector, Norm & Dot Product'],
  },
]
