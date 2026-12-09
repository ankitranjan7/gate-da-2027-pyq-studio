import type { ChapterData } from '../../types/curriculum'

export const chapter2: ChapterData = {
  id: 'calc-ch2',
  number: 2,
  title: 'Limits — From Intuition to Indeterminate Forms',
  shortTitle: 'Limits & Indeterminate Forms',
  estimatedHours: 3.5,
  dayLabel: 'Week 1 · Day 1 (Part B)',
  tagline:
    'Let’s demystify what a limit actually asks — approaching a point is not the same as landing on it! Together we will tame $\\infty - \\infty$ radical tug-of-wars in 5 seconds, see when L’Hôpital helps versus when it tricks you, and spot Probability CLT sums hiding inside Calculus limits.',
  syllabusMapping: ['Limit of functions of a single variable'],
  whatIsImportant: [
    'Left-Hand Limit (LHL) $=$ Right-Hand Limit (RHL) existence condition (especially around $|x|$, $\\lfloor x \\rfloor$, $e^{1/x}$)',
    'Algebraic conjugate shortcut $\\lim_{t\\to\\infty}(\\sqrt{t^2+at+b}-t) = a/2$ (GATE DA 2025 Q.32)',
    'Standard limits ($\\frac{\\sin x}{x}, \\frac{e^x-1}{x}, \\frac{\\ln(1+x)}{x}, (1+a/n)^n \\to e^a$) & $1^\\infty$ exponential trick',
    'Recognizing Poisson/Binomial sums disguised as $n \\to \\infty$ limits via CLT (GATE DA 2026 Q.45)',
  ],
  whatIsNotImportant: [
    'Writing formal $\\epsilon$–$\\delta$ proofs by hand',
    'Exotic Stolz–Cesàro olympiad sequence recurrences',
  ],
  inboundStream: 'Ch.1 Functions, Exponents, Logs & Infinite Series',
  outboundStream: [
    'Ch.3 Continuity ($\\lim_{x\\to c} f(x) = f(c)$)',
    'Ch.4 Derivatives (limit of secant slopes)',
    'Week 2 Poisson limit of Binomial & Central Limit Theorem',
  ],
  glossary: [
    {
      term: 'Limit of a Function',
      symbol: '$\\lim_{x \\to c} f(x) = L$',
      category: 'Calculus',
      plainEnglish:
        'A **limit** asks where the curve $f(x)$ is *heading* as the input $x$ sneaks arbitrarily close to $c$ — while deliberately **ignoring** whatever happens right at $x = c$ itself.',
      whyItExists:
        'Ordinary plug-in arithmetic crashes whenever a formula hits $0/0$ (like instantaneous speed over zero elapsed time). Limits let us inspect the exact height a curve approaches right next to a hole without ever dividing by zero.',
      howItWorks: [
        '**Approaching $\\neq$ Arriving:** Inside $\\lim_{x \\to c}$, $x$ is ALWAYS strictly different from $c$ ($x \\neq c$), so canceling $(x-c)/(x-c)$ is 100% legal.',
        '**Two-Sided Agreement:** The limit $L$ exists only if walking toward $c$ from the left and from the right settle on the **exact same finite number**.',
      ],
      tinyExample:
        'For $f(x) = \\frac{x^2-4}{x-2}$, plugging in $x = 2$ crashes with $0/0$. For any $x \\neq 2$, $\\frac{(x-2)(x+2)}{x-2} = x + 2$: at $x = 1.999$ you get $3.999$, at $x = 2.001$ you get $4.001$, so $\\lim_{x\\to 2} f(x) = 4$.',
      howItConnects:
        'Foundation for Continuity (Ch.3), Derivatives (Ch.4), and every Limit PYQ in GATE DA.',
    },
    {
      term: 'Left-Hand & Right-Hand Limits (LHL & RHL)',
      symbol: '$x \\to c^-,\\; x \\to c^+$',
      category: 'Calculus',
      plainEnglish:
        '**LHL** ($x \\to c^-$) watches where $f(x)$ heads as you approach $c$ from slightly **smaller** numbers ($x < c$). **RHL** ($x \\to c^+$) watches from slightly **larger** numbers ($x > c$).',
      whyItExists:
        'Many GATE functions ($|x|$, $\\lfloor x \\rfloor$, $2^{1/x}$, piecewise functions) suddenly jump or switch formulas at a boundary point $c$. Splitting into left and right approaches catches every jump immediately.',
      howItWorks: [
        '**Test-Number Trick for LHL ($c^-$):** Plug in $c - 0.001$ (slightly to the left of $c$).',
        '**Test-Number Trick for RHL ($c^+$):** Plug in $c + 0.001$ (slightly to the right of $c$).',
        '**Existence Rule:** $\\lim_{x\\to c} f(x)$ exists iff $\\text{LHL} = \\text{RHL} = \\text{finite number}$.',
      ],
      tinyExample:
        'For $f(x) = \\frac{|x|}{x}$ at $c = 0$: at $x = -0.001$, $\\frac{0.001}{-0.001} = -1$ ($\\text{LHL} = -1$); at $x = +0.001$, $\\frac{0.001}{0.001} = +1$ ($\\text{RHL} = +1$). Since $-1 \\neq +1$, the two-sided limit does not exist.',
      howItConnects:
        'Directly tested in piecewise continuity/differentiability and one-sided exponential jump problems like $\\lim_{x\\to 0^-} \\frac{1}{1+2^{1/x}}$.',
      prerequisiteTerms: ['Limit of a Function'],
    },
    {
      term: 'Indeterminate Form',
      symbol: '$\\frac{0}{0},\\; \\frac{\\infty}{\\infty},\\; \\infty - \\infty,\\; 1^{\\infty}$',
      category: 'Calculus',
      plainEnglish:
        'An **Indeterminate Form** is a mathematical tug-of-war where plugging in the limit gives two opposing forces whose winner you **cannot** tell at a glance — you must rewrite, simplify, or zoom in to see who wins.',
      whyItExists:
        'Beginners often guess "$\\infty - \\infty = 0$" or "$1^\\infty = 1$," which is almost always WRONG! Naming the 7 indeterminate forms flags the exact spots where naive plug-in fails.',
      howItWorks: [
        '**The 7 Indeterminate Forms:** $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $0 \\cdot \\infty$, $\\infty - \\infty$, $1^\\infty$, $0^0$, $\\infty^0$.',
        '**NOT Indeterminate (Decided Immediately!):** $\\frac{5}{0^+} = +\\infty$, $0^\\infty = 0$, $\\infty + \\infty = +\\infty$, and $0.5^\\infty = 0$. Never waste L’Hôpital on these!',
      ],
      tinyExample:
        '$\\lim_{t\\to\\infty}(\\sqrt{t^2+t} - t)$ looks like $\\infty - \\infty$, yet multiplying by the conjugate reveals it settles at **$0.5$** — NOT $0$!',
      howItConnects:
        'Every GATE DA limit PYQ (2025 Q.32 $\\infty - \\infty$, $1^\\infty$ exponentials, $0/0$ ratios) starts by diagnosing the indeterminate form.',
      prerequisiteTerms: ['Limit of a Function'],
    },
    {
      term: 'Algebraic Conjugate (Rationalization)',
      symbol: '$\\sqrt{A} + \\sqrt{B}$',
      category: 'Calculus',
      plainEnglish:
        'Multiplying and dividing by the **conjugate** simply flips the minus sign between two square-root terms into a plus sign so the difference-of-squares rule $(a - b)(a + b) = a^2 - b^2$ erases the square roots cleanly.',
      whyItExists:
        'A difference like $\\sqrt{t^2+t} - t$ has no denominator and hides a tiny $+0.5$ inside an $\\infty - \\infty$ clash. The conjugate turns subtraction into a clean fraction you can divide by $t$.',
      howItWorks: [
        '**Identity Used:** $(\\sqrt{A} - B)(\\sqrt{A} + B) = A - B^2$.',
        '**Multiply by 1:** Always multiply **both** top and bottom by $\\sqrt{A} + B$ so you never change the value of the expression.',
        '**Exam Speed Shortcut:** For $k > 0$, $\\lim_{t\\to+\\infty}(\\sqrt{k^2t^2 + at + b} - kt) = \\frac{a}{2k}$.',
      ],
      tinyExample:
        '$(\\sqrt{t^2+t} - t) \\cdot \\frac{\\sqrt{t^2+t}+t}{\\sqrt{t^2+t}+t} = \\frac{(t^2+t) - t^2}{\\sqrt{t^2+t}+t} = \\frac{t}{\\sqrt{t^2+t}+t} = \\frac{1}{\\sqrt{1 + 1/t} + 1} \\to \\frac{1}{2} = 0.5$.',
      howItConnects:
        'Directly solves **GATE DA 2025 · Q.32** ($\\lim_{t\\to+\\infty}(\\sqrt{t^2+t}-t) = 0.5$) in 10 seconds.',
      prerequisiteTerms: ['Indeterminate Form'],
    },
    {
      term: 'Squeeze (Sandwich) Theorem',
      symbol: '$g(x) \\le f(x) \\le h(x)$',
      category: 'Calculus',
      plainEnglish:
        'If a wild oscillating function $f(x)$ stays trapped between a lower floor $g(x)$ and an upper ceiling $h(x)$, and both walls pinch together at the exact same number $L$, then $f(x)$ is squeezed straight to $L$ too.',
      whyItExists:
        'Functions like $x^2 \\cos(1/x^2)$ oscillate infinitely fast near $0$, so L’Hôpital and direct factoring fail. Trapping the oscillating piece between $-1$ and $+1$ solves them effortlessly.',
      howItWorks: [
        '**Step 1 (Bound the wild part):** Use $-1 \\le \\sin(\\text{anything}) \\le 1$ or $-1 \\le \\cos(\\text{anything}) \\le 1$.',
        '**Step 2 (Multiply by the shrinking factor):** Multiply all three sides by $|x|$ or $x^2$ (note: multiplying by a positive number preserves inequalities).',
        '**Step 3 (Check both walls):** If both outer walls approach $0$, the middle function MUST approach $0$.',
      ],
      tinyExample:
        'Since $-1 \\le \\sin(1/x) \\le 1$, multiplying by $|x|$ gives $-|x| \\le x\\sin(1/x) \\le |x|$. As $x \\to 0$, both $-|x|$ and $+|x|$ hit $0$, so $\\lim_{x\\to 0} x\\sin(1/x) = 0$.',
      howItConnects:
        'Classic GATE MSQ favorite for testing whether oscillating functions have finite limits or derivatives at $x = 0$.',
      prerequisiteTerms: ['Limit of a Function'],
    },
    {
      term: 'Floor (Greatest Integer) Function',
      symbol: '$\\lfloor x \\rfloor$',
      category: 'Calculus',
      plainEnglish:
        'The **floor function** $\\lfloor x \\rfloor$ rounds $x$ **down** (toward $-\\infty$) to the largest whole number that is $\\le x$, creating a staircase that jumps upward by $1$ at every integer.',
      whyItExists:
        'Used constantly in discrete math, binary search midpoints, and GATE continuity/limit traps because it breaks cleanly at every single integer.',
      howItWorks: [
        '**Positive numbers:** Simply chop off the decimal ($\\lfloor 2.99 \\rfloor = 2$).',
        '**Negative numbers (Careful!):** Rounding *down* toward $-\\infty$ makes negative decimals more negative ($\\lfloor -0.1 \\rfloor = -1$, NOT $0$!).',
        '**Jump at every integer $m$:** $\\lim_{x\\to m^-} \\lfloor x \\rfloor = m - 1$, while $\\lim_{x\\to m^+} \\lfloor x \\rfloor = m$.',
      ],
      tinyExample:
        'At $x = 1$: just left ($x = 0.999$) gives $\\lfloor 0.999 \\rfloor = 0$; just right ($x = 1.001$) gives $\\lfloor 1.001 \\rfloor = 1$. Since $0 \\neq 1$, $\\lim_{x\\to 1}\\lfloor x \\rfloor$ does not exist!',
      howItConnects:
        'Shows up in Limit/Continuity MSQ traps and in array/tree indexing formulas across DSA.',
      prerequisiteTerms: ['Left-Hand & Right-Hand Limits (LHL & RHL)'],
    },
    {
      term: 'L’Hôpital’s Rule',
      symbol: '$\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$',
      category: 'Calculus',
      plainEnglish:
        'When a fraction genuinely approaches $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, comparing **how fast the top and bottom are changing** (their derivatives) gives the exact same limit — provided the new derivative ratio actually settles to a limit.',
      whyItExists:
        'Near a $0/0$ clash, both curves behave like tiny straight lines whose heights are proportional to their slopes ($f\'(c)$ and $g\'(c)$). Taking derivatives instantly cancels the common zero.',
      howItWorks: [
        '**Safety Check #1:** Confirm the fraction is genuinely $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ BEFORE differentiating! Differentiating a non-indeterminate fraction like $\\frac{x+2}{x+1}$ at $x=0$ gives a completely wrong answer.',
        '**Safety Check #2 (One-Way Rule):** If $\\lim \\frac{f\'(x)}{g\'(x)}$ oscillates or fails to exist, that does **NOT** mean the original limit fails to exist — try algebraic division instead!',
        '**Differentiate top and bottom SEPARATELY** — do NOT use the quotient rule!',
      ],
      tinyExample:
        'For $\\lim_{x\\to 0} \\frac{e^{3x}-1}{x}$: plugging $0$ gives $\\frac{1-1}{0} = \\frac{0}{0}$ (valid!). Differentiate top ($3e^{3x}$) and bottom ($1$): $\\lim_{x\\to 0} \\frac{3e^{3x}}{1} = 3$.',
      howItConnects:
        'Core tool for $0/0$ and $\\infty/\\infty$ limits, and a classic GATE MSQ trap when tested on oscillating ratios like $\\frac{x + \\cos x}{x - \\sin x}$.',
      prerequisiteTerms: ['Indeterminate Form', 'Derivative, Gradient & Gradient Descent'],
    },
    {
      term: 'Asymptotic Growth Order',
      symbol: '$\\ln x \\ll x^p \\ll e^x \\ll n!$',
      category: 'Calculus',
      plainEnglish:
        'Think of functions racing to $+\\infty$: logarithms crawl, powers/polynomials jog, exponentials sprint, and factorials fly — so any slower family divided by a faster family **always collapses to $0$**.',
      whyItExists:
        'Applying L’Hôpital 50 times to $\\lim_{x\\to\\infty} \\frac{x^{50}}{e^x}$ is insane. Knowing the growth ladder solves it in 1 second — and is the exact same ladder behind Big-O algorithm complexity!',
      howItWorks: [
        '**The Universal Ladder ($x, n \\to +\\infty$):** $(\\ln x)^a \\ll x^b \\ll c^x \\ll n! \\ll n^n$ (for any $a, b > 0$ and $c > 1$).',
        '**Slower / Faster $\\to 0$**; **Faster / Slower $\\to +\\infty$**.',
      ],
      tinyExample:
        '$\\lim_{x\\to\\infty} \\frac{x^{50}}{e^x} = 0$ immediately because any exponential $e^x$ eventually crushes any polynomial $x^{50}$.',
      howItConnects:
        'Saves huge time on $\\infty/\\infty$ limits in Calculus and directly mirrors Big-O runtime hierarchy in Python & DSA.',
      prerequisiteTerms: ['Asymptotic Complexity (Big-O, Ω, Θ)', 'Euler’s Number & Exponential Function'],
    },
    {
      term: 'Euler’s Constant & 1^∞ Exponential Limit',
      symbol: '$e = \\lim_{n\\to\\infty}\\left(1 + \\frac{1}{n}\\right)^n$',
      category: 'Calculus',
      plainEnglish:
        '$e \\approx 2.71828$ is the exact limit of $(1 + 1/n)^n$ as $n \\to \\infty$. More generally, whenever a base $u$ approaches $1$ while an exponent $v$ shoots to $\\infty$, the tug-of-war collapses to $e^{\\lim v(u-1)}$.',
      whyItExists:
        'Handles every $1^\\infty$ limit in one line — and explains why Binomial probabilities with huge $n$ and tiny $p = \\lambda/n$ turn into $e^{-\\lambda}$ in the Poisson distribution!',
      howItWorks: [
        '**Core Formula:** If $u(x) \\to 1$ and $v(x) \\to \\pm\\infty$, then $\\lim u(x)^{v(x)} = e^{\\lim v(x)(u(x) - 1)}$.',
        '**Why It Works:** Taking $\\ln$ gives $v \\ln(u)$; since $u$ is very close to $1$, $\\ln(u) \\approx u - 1$, so the log approaches $\\lim v(u - 1)$, and undoing $\\ln$ puts it on top of $e$!',
      ],
      tinyExample:
        '$\\lim_{n\\to\\infty}\\left(1 - \\frac{\\lambda}{n}\\right)^n$: base $u = 1 - \\lambda/n \\to 1$, exponent $v = n \\to \\infty$. Compute $v(u - 1) = n(-\\lambda/n) = -\\lambda$, so the limit is $e^{-\\lambda}$!',
      howItConnects:
        'Links $1^\\infty$ Calculus limits directly to the derivation of the Poisson distribution in Probability.',
      prerequisiteTerms: ['Euler’s Number & Exponential Function', 'Indeterminate Form'],
    },
    {
      term: 'Poisson PMF (Inside Calculus Limits)',
      symbol: '$P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$',
      category: 'Probability & Stats',
      plainEnglish:
        'The **Poisson PMF** is a discrete probability formula that gives the exact chance of seeing **$k$ random, independent arrivals** (like café customers in an hour) when the average arrival count is **$\\lambda$**. When $\\lambda = n$, it looks like $\\frac{e^{-n}n^k}{k!}$ — which is why it hides inside Calculus factorial limits!',
      whyItExists:
        'Pure Calculus cannot easily evaluate $\\lim_{n\\to\\infty} \\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!}$ because $n$ appears both inside the formula and as the upper stopping bound. Recognizing this exact expression as a Poisson probability turns an impossible limit into a 10-second symmetry argument.',
      howItWorks: [
        '**Why All Terms Sum to 1:** From the Taylor series $e^n = \\sum_{k=0}^\\infty \\frac{n^k}{k!}$, multiplying by $e^{-n}$ gives $\\sum_{k=0}^\\infty \\frac{e^{-n}n^k}{k!} = 1$ — so these terms form a 100% valid probability bar chart (PMF)!',
        '**Where the Peak Sits:** Comparing term $k$ to term $k-1$ gives ratio $\\frac{n}{k}$, which is $> 1$ for $k < n$ (climbing up) and $< 1$ for $k > n$ (going down). So the hill peaks right at $k = n$!',
        '**Why Stopping at $k = n$ Gives $P(X \\le n)$:** Adding the PMF bars from $k = 0$ up to $k = n$ literally computes the cumulative probability (CDF) that a $\\text{Poisson}(n)$ count lands at or below its own mean $n$.',
      ],
      tinyExample:
        'Check $n = 2$: the sum $\\sum_{k=0}^2 \\frac{e^{-2}2^k}{k!} = e^{-2}(1 + 2 + 2) = 5e^{-2} \\approx 0.677$ (not $1$!). As $n$ grows ($n = 10 \\to 0.583$, $n = 1000 \\to 0.504$), it settles onto exact **$0.5$**.',
      howItConnects:
        'This is the exact disguise used in **GATE DA 2026 · Q.45** ($\\lim_{n\\to\\infty}\\sum_{k=0}^n \\frac{e^{-n}n^k}{k!} = 0.5$). Click the prerequisite chips below if "Random Variable", "Distribution", or "PMF" are new to you!',
      prerequisiteTerms: [
        'Random Variable',
        'Probability Distribution',
        'PMF (Probability Mass Function)',
        'CDF (Cumulative Distribution Function)',
        'Poisson Distribution',
        'Summation Notation (Sigma)',
        'Euler’s Number & Exponential Function',
      ],
    },
    {
      term: 'Central Limit Theorem (CLT)',
      symbol: '$\\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\to \\mathcal{N}(0, 1)$',
      category: 'Probability & Stats',
      plainEnglish:
        'Add together **$n$ independent copies** of *any* random process ($S_n = Y_1 + \\dots + Y_n$). Even if one single copy is lopsided, as $n \\to \\infty$ the total $S_n$ **magically smooths into a perfectly mirror-symmetric bell curve** centered at its total mean $n\\mu$.',
      whyItExists:
        'Explains why the truncated Poisson sum $\\sum_{k=0}^n \\frac{e^{-n}n^k}{k!}$ converges to **exact $0.5$** instead of some messy irrational number — because a symmetric bell curve has exact $50\\%$ of its area on each side of its center!',
      howItWorks: [
        '**Split $\\text{Poisson}(n)$ into $n$ Pieces:** Watching an $n$-hour window at rate $1$/hour is identical to adding $n$ separate, independent 1-hour $\\text{Poisson}(1)$ counts: $S_n = Y_1 + Y_2 + \\dots + Y_n$ (each has mean $\\mu = 1$ and variance $\\sigma^2 = 1$).',
        '**Total Center & Spread:** $S_n$ has total mean $n\\mu = n$ and total standard deviation $\\sigma\\sqrt{n} = \\sqrt{n}$.',
        '**Standardize & Take $n \\to \\infty$:** Subtract the mean $n$ and divide by $\\sqrt{n}$: $P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) \\to P(Z \\le 0) = \\Phi(0) = 0.5$!',
      ],
      tinyExample:
        '1 single $\\text{Poisson}(1)$ hour is skewed (peaks at $0,1$ with a long right tail). Add $n = 1000$ independent $\\text{Poisson}(1)$ hours and the histogram around $1000$ becomes an almost perfect mirror-symmetric bell curve — so $P(S_{1000} \\le 1000) \\approx 0.504 \\to 0.5$!',
      howItConnects:
        'Completes the proof of **GATE DA 2026 · Q.45** in Calculus Ch.2 and returns as a core pillar of Sampling & Inference in Track 2.',
      prerequisiteTerms: [
        'Independent & Identically Distributed (i.i.d.)',
        'Mean (Expected Value), Variance & Standard Deviation',
        'Poisson Distribution',
        'Normal (Gaussian) Bell Curve & Standard Normal Φ(z)',
      ],
    },
    {
      term: 'Standard Normal CDF Φ(z)',
      symbol: '$\\Phi(z) = P(Z \\le z)$',
      category: 'Probability & Stats',
      plainEnglish:
        '$\\Phi(z)$ ("Phi of $z$") is simply the **total area under the Standard Normal bell curve $\\mathcal{N}(0, 1)$ to the left of $z$**. Because the bell curve has total area $1$ and is perfectly mirror-symmetric around $0$, $\\Phi(0)$ is always exact **$0.5$**.',
      whyItExists:
        'After the Central Limit Theorem converts a scary sum into a Standard Normal $Z$, $\\Phi(z)$ is the final one-line lookup that hands you the numeric probability.',
      howItWorks: [
        '**Mirror Symmetry at $0$:** Total area $= 1$, left half $=$ right half $\\implies \\Phi(0) = 0.5$.',
        '**Flip Rule:** $\\Phi(-z) = 1 - \\Phi(z)$.',
        '**One Standard Deviation Above Mean:** $\\Phi(1) \\approx 0.8413$.',
      ],
      tinyExample:
        'When we standardize $S_n \\le n$ to $\\frac{S_n - n}{\\sqrt{n}} \\le 0$, the cutoff is $z = 0$, so the probability converges directly to $\\Phi(0) = 0.5$!',
      howItConnects:
        'Final step of GATE DA 2026 Q.45 and every Normal/CLT/z-test calculation in GATE DA.',
      prerequisiteTerms: [
        'CDF (Cumulative Distribution Function)',
        'Normal (Gaussian) Bell Curve & Standard Normal Φ(z)',
      ],
    },
  ],
  generatorId: 'rationalize-limit-gen',
  concepts: [
    {
      id: 'c2-1',
      title: 'What a Limit Really Asks (Approaching $\\neq$ Arriving) & One-Sided Limits',
      subtitle: 'Zooming in from both sides of a point — even if a hole sits right at the point',
      priority: 'core-pillar',
      buildsOn: 'Ch.1 Function input-output tables',
      whyStudy:
        'Calculus was invented to answer questions where ordinary plug-in arithmetic crashes — like finding instantaneous speed over zero elapsed time ($\\frac{0}{0}$), checking whether a curve has a sudden jump or missing hole (Continuity in Ch.3), or asking what happens to a Machine Learning model’s error as the number of training samples $n$ grows to infinity ($n \\to \\infty$). **Limits** give us a rock-solid magnifying glass to inspect where a function is heading *right next to* a point, even when plugging that point in directly is illegal.',
      groundRules: [
        '**Approaching Completely Ignores Arriving (The Open-Neighborhood Rule):** The limit $\\lim_{x \\to c} f(x)$ ONLY inspects inputs $x$ arbitrarily close to $c$ with $x \\neq c$. (In formal $\\epsilon$–$\\delta$ language: for any tiny target closeness $\\epsilon > 0$ around height $L$, there is a small input window $\\delta > 0$ around $c$, excluding $c$ itself via $0 < |x - c| < \\delta$, that keeps $|f(x) - L| < \\epsilon$.) Whatever sits right AT $x = c$ — a missing dot, a $0/0$ hole, or a misplaced point — is completely invisible to the limit!',
        '**Two-Sided Agreement Rule (LHL = RHL):** On the real number line $\\mathbb{R}$, there are only two directions to walk toward a number $c$: from slightly smaller numbers ($x \\to c^-$, the **Left-Hand Limit / LHL**) and from slightly larger numbers ($x \\to c^+$, the **Right-Hand Limit / RHL**). The two-sided limit exists if and only if both travelers settle onto the **exact same finite real number** $L \\in \\mathbb{R}$ ($\\in$ means "belongs to").',
        '**Why Canceling $(x - c)/(x - c)$ Is Legal Inside a Limit:** At $x = 2$, $\\frac{x - 2}{x - 2} = \\frac{0}{0}$ is illegal. Inside $\\lim_{x \\to 2}$, however, Ground Rule 1 guarantees $x \\neq 2$, so $x - 2$ is a tiny **nonzero** number! Dividing a nonzero number by itself equals $1$, which is why factoring and canceling $(x - 2)$ is 100% legal inside a limit.',
        '**The Pinching (Squeeze) Principle:** If a wild oscillating function $f(x)$ stays trapped between a lower fence $g(x)$ and an upper fence $h(x)$ (meaning $g(x) \\le f(x) \\le h(x)$), and both fences pinch together at the exact same finite height $L$, then $f(x)$ has zero room to wiggle away and MUST land at $L$ too.',
      ],
      toyExample: {
        title: 'A Broken Speedometer Formula With a Hole at $x = 2$',
        scenario:
          'Take a look at $f(x) = \\frac{x^2 - 4}{x - 2}$. If you plug $x = 2$ straight in, you hit $\\frac{4 - 4}{2 - 2} = \\frac{0}{0}$ (undefined!). Instead of giving up at $x = 2$, notice that for any $x \\neq 2$, factoring $x^2 - 4 = (x - 2)(x + 2)$ lets us cancel $(x - 2)$, leaving $f(x) = x + 2$. Let’s walk gently toward $2$ from both the left and the right and see where the values are heading:',
        walkthroughSteps: [
          '1. **Walk from the Left ($x \\to 2^-$, meaning $x < 2$):** Plug numbers just below $2$: $f(1.9) = 3.9$, $f(1.99) = 3.99$, $f(1.999) = 3.999$. As $x$ creeps up to $2$ from the left, the output heads smoothly to **$\\mathbf{4}$** ($\\text{LHL} = 4$).',
          '2. **Walk from the Right ($x \\to 2^+$, meaning $x > 2$):** Plug numbers just above $2$: $f(2.1) = 4.1$, $f(2.01) = 4.01$, $f(2.001) = 4.001$. From the right side too, the output heads smoothly to **$\\mathbf{4}$** ($\\text{RHL} = 4$). Since $\\text{LHL} = \\text{RHL} = 4$, the limit equals **$4$** even though $f(2)$ does not exist!',
          '3. **Now contrast a broken jump $g(x) = \\frac{|x|}{x}$ near $x = 0$:** Recall $|x|$ flips negative numbers positive ($|x| = -x$ for $x < 0$) and leaves positive numbers alone ($|x| = x$ for $x > 0$). So for ANY $x < 0$ (even $-0.0001$), $g(x) = \\frac{-x}{x} = -1$; for ANY $x > 0$ (even $+0.0001$), $g(x) = \\frac{x}{x} = +1$. Left says $-1$, Right says $+1$ — they disagree, so $\\lim_{x \\to 0} \\frac{|x|}{x}$ **does NOT exist**!',
        ],
        ahaMoment:
          'Think of it this way: a limit $\\lim_{x\\to c} f(x)$ **completely ignores** what happens *at* $x = c$. It ONLY asks whether a traveler approaching from the left ($x \\to c^-$) and a traveler approaching from the right ($x \\to c^+$) agree on the exact same finite destination $L$!',
      },
      theoremAndFormula: {
        statement:
          'The two-sided limit $\\lim_{x \\to c} f(x) = L$ exists (as a finite real number) if and only if ($\\iff$ means "means the exact same thing as") both one-sided limits exist, are finite, and equal each other:',
        formulaLatex:
          '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L \\in \\mathbb{R}',
        plainEnglishDecoding:
          'Read that equation out loud: "Heading toward $c$ gives limit $L$ **means the exact same thing as** arriving from the left ($c^-$) and arriving from the right ($c^+$) both land on the same finite real number $L$ (not $+\\infty$ or $-\\infty$)." As a practical rule of thumb, pause and check LHL and RHL separately whenever you spot one of the **4 Sign-Sensitive Triggers**: $|x - c|$ (flips sign at $c$), the floor function $\\lfloor x \\rfloor$ (jumps at every integer), an exponential reciprocal $e^{1/(x-c)}$ (drops to $0$ from the left and explodes to $+\\infty$ from the right!), or a piecewise boundary.',
        workedMiniExamples: [
          {
            prompt: 'Does $\\lim_{x \\to 0} \\frac{1}{1 + e^{1/x}}$ exist?',
            solution:
              '**Step 1 (Spot the trigger):** $e^{1/x}$ flips completely depending on whether $x$ is tiny positive or tiny negative, so check RHL and LHL separately.\n**Step 2 (Right-Hand Limit, $x \\to 0^+$):** Pick a tiny positive number like $x = +0.01$. Then $1/x = +100 \\to +\\infty$, so $e^{1/x} \\to +\\infty$, and $\\frac{1}{1 + \\infty} = \\mathbf{0}$.\n**Step 3 (Left-Hand Limit, $x \\to 0^-$):** Pick a tiny negative number like $x = -0.01$. Then $1/x = -100 \\to -\\infty$, so $e^{1/x} = \\frac{1}{e^{100}} \\to 0$, and $\\frac{1}{1 + 0} = \\mathbf{1}$.\n**Step 4 (Compare):** Since $\\text{RHL} = 0 \\neq 1 = \\text{LHL}$, the two-sided limit **does NOT exist**!',
          },
          {
            prompt: 'Does $\\lim_{x \\to 0} x \\sin(1/x)$ exist?',
            solution:
              '**Step 1 (Spot the oscillation):** As $x \\to 0$, $1/x \\to \\pm\\infty$, so $\\sin(1/x)$ oscillates wildly back and forth between $-1$ and $+1$ forever.\n**Step 2 (Build the two Squeeze fences):** Because $-1 \\le \\sin(1/x) \\le +1$ always, multiplying by the non-negative distance $|x|$ traps $x\\sin(1/x)$ inside:\n$-|x| \\le x\\sin(1/x) \\le +|x|$.\n**Step 3 (Pinch both fences as $x \\to 0$):** Both the lower fence $-|x|$ and the upper fence $+|x|$ shrink to $0$. By the **Squeeze Theorem**, the trapped function has no choice — $\\lim_{x \\to 0} x\\sin(1/x) = \\mathbf{0}$!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $\\lim_{x\\to c} f(x)$ and $\\lim_{x\\to c} g(x)$ both fail to exist, then $\\lim_{x\\to c} [f(x) + g(x)]$ and $\\lim_{x\\to c} [f(x)g(x)]$ cannot exist.',
          reality: 'Jumps can cancel or multiply to a constant!',
          counterExample: 'Let $f(x) = \\frac{|x|}{x}$ ($\\pm 1$ jump at $0$) and $g(x) = -\\frac{|x|}{x}$. Neither has a limit at $0$, yet $f(x)+g(x) = 0$ and $f(x)\\cdot f(x) = 1$ (for $x\\neq 0$) BOTH have clean limits at $0$!',
        },
      ],
    },
    {
      id: 'c2-2',
      title: 'Indeterminate Tug-of-Wars & Algebraic Conjugate Rationalization',
      subtitle: 'Turning $\\infty - \\infty$ radical differences into 5-second mental math',
      priority: 'core-pillar',
      buildsOn: 'Step 2.1 Limits & $(A-B)(A+B) = A^2 - B^2$',
      sandboxId: 'limit-xray-lab',
      whyStudy:
        'In real calculations — from numerical distance formulas to variance differences and asymptotic runtime analysis — we constantly subtract two huge quantities (like $\\sqrt{t^2 + t} - t$) or divide two vanishing changes ($0/0$). Blindly guessing "$\\infty - \\infty = 0$" or "$0/0 = 1$" is one of the costliest mistakes on exams like **GATE DA 2025 Q.32**. Understanding *why* indeterminate forms are undecided tug-of-wars — and knowing the clean conjugate trick to unmask the winner — turns tricky radical limits into effortless 5-second arithmetic.',
      groundRules: [
        '**Infinity Is a Growth Behavior, Not an Ordinary Number:** Writing $\\infty - \\infty$ does NOT mean "the same number minus itself $= 0$." One growing expression can quietly stay $0.5$ ahead of the other forever (like $\\sqrt{t^2 + t}$ staying $0.5$ above $t$), or one can outgrow the other to $+\\infty$!',
        '**Only 7 Forms Are True Tug-of-Wars (Know the Fake Ones!):** The **7 Indeterminate Forms** are $\\frac{0}{0},\\; \\frac{\\infty}{\\infty},\\; 0 \\cdot \\infty,\\; \\infty - \\infty,\\; 1^{\\infty},\\; 0^0,$ and $\\infty^0$. By contrast, $\\infty + \\infty = +\\infty$, $0^{\\infty} = 0$ (multiplying a tiny fraction by itself endlessly collapses to $0$), and $\\frac{\\text{nonzero}}{0} \\to \\pm\\infty$ are **NOT** indeterminate — their answers are already settled!',
        '**Multiplying by the Conjugate Erases Square Roots Safely:** Multiplying and dividing by the matching plus-version $\\frac{\\sqrt{A} + \\sqrt{B}}{\\sqrt{A} + \\sqrt{B}} = 1$ never changes the expression’s value, yet triggers $(p - q)(p + q) = p^2 - q^2$ on top — cleanly destroying the square root and converting an $\\infty - \\infty$ clash into a friendly $\\frac{\\infty}{\\infty}$ ratio!',
        '**The Square-Root Sign Law ($\\sqrt{t^2} = |t|$):** By definition, the principal square root symbol $\\sqrt{\\cdot}$ ALWAYS outputs a **non-negative** number ($\\ge 0$). Therefore $\\sqrt{t^2} = |t|$: it equals $+t$ when $t > 0$ ($t \\to +\\infty$), but equals **$-t$** when $t < 0$ ($t \\to -\\infty$). Forgetting that absolute value flips the sign of every $t \\to -\\infty$ radical limit!',
      ],
      toyExample: {
        title: 'Plugging $t = 100$ Into GATE DA 2025 Q.32 ($\\sqrt{t^2 + t} - t$)',
        scenario:
          'At first glance, as $t \\to +\\infty$, both $\\sqrt{t^2 + t}$ and $t$ grow huge, so it is tempting to guess "$\\infty - \\infty = 0$". Before trusting that guess, let’s test a real number like $t = 100$ together:',
        walkthroughSteps: [
          '1. **Compute inside the square root at $t = 100$:** $t^2 + t = 100^2 + 100 = 10{,}000 + 100 = 10{,}100$.',
          '2. **Compare with $(100.5)^2$:** Expand $(100 + 0.5)^2 = 100^2 + 2(100)(0.5) + (0.5)^2 = 10{,}000 + 100 + 0.25 = 10{,}100.25$ — almost identical to $10{,}100$!',
          '3. **Subtract $t = 100$:** Because $\\sqrt{10{,}100} \\approx 100.49875\\dots$ is almost identically $100.5$, subtracting $t = 100$ leaves **$0.5$**, NOT $0$! Even at $t = 1{,}000{,}000$, the extra $+t$ inside the root keeps pushing the root $0.5$ units above $t$ forever!',
        ],
        ahaMoment:
          'Notice why that happened! Completing the square inside the root reveals the whole secret: $t^2 + at = (t + \\frac{a}{2})^2 - \\frac{a^2}{4}$, so for huge $t$, $\\sqrt{t^2 + at}$ behaves just like $t + \\frac{a}{2}$. Subtracting $t$ leaves **$\\frac{a}{2}$** every time!',
      },
      theoremAndFormula: {
        statement:
          'The **7 Indeterminate Forms** are $\\frac{0}{0},\\; \\frac{\\infty}{\\infty},\\; 0 \\cdot \\infty,\\; \\infty - \\infty,\\; 1^{\\infty},\\; 0^0,\\; \\infty^0$ (remember $0^\\infty = 0$ is **NOT** indeterminate!). For radical $\\infty - \\infty$ forms with $k > 0$, multiply and divide by the conjugate $\\sqrt{k^2 t^2 + at + b} + kt$:',
        formulaLatex:
          '\\lim_{t \\to +\\infty} \\left(\\sqrt{k^2 t^2 + at + b} - kt\\right) = \\lim_{t \\to +\\infty} \\frac{at + b}{\\sqrt{k^2 t^2 + at + b} + kt} = \\frac{a}{2k} \\quad (k > 0)',
        plainEnglishDecoding:
          'Walk through that last equals sign in slow motion: after rationalizing, divide both top and bottom by $t$ (since $t > 0$, pushing $1/t$ inside the square root divides by $t^2$). The numerator becomes $a + \\frac{b}{t} \\to a$, and the denominator becomes $\\sqrt{k^2 + \\frac{a}{t} + \\frac{b}{t^2}} + k \\to \\sqrt{k^2} + k = 2k$. Every $\\frac{\\text{constant}}{t}$ piece shrinks to $0$, leaving the clean shortcut $\\frac{a}{2k}$ — notice the trailing constant $b$ disappears completely!',
        workedMiniExamples: [
          {
            prompt: 'Evaluate $\\lim_{t \\to +\\infty} (\\sqrt{t^2 + t} - t)$ (GATE DA 2025 Q.32).',
            solution:
              '**Step 1 (Read coefficients):** Match $\\sqrt{k^2 t^2 + at + b} - kt$ with $\\sqrt{1\\cdot t^2 + 1\\cdot t + 0} - 1\\cdot t$, giving $k = 1$, $a = 1$, and $b = 0$.\n**Step 2 (Apply $\\frac{a}{2k}$):** $\\frac{a}{2k} = \\frac{1}{2(1)} = \\mathbf{0.5}$.',
          },
          {
            prompt: 'Watch the minus-infinity trap! Evaluate $\\lim_{t \\to -\\infty} (\\sqrt{t^2 + t} + t)$.',
            solution:
              '**Step 1 (Flip the variable to $+\\infty$ so signs stay safe!):** Let $u = -t$. As $t \\to -\\infty$, $u \\to +\\infty$, and replacing $t$ with $-u$ turns $\\sqrt{(-u)^2 + (-u)} + (-u)$ into $\\sqrt{u^2 - u} - u$.\n**Step 2 (Read coefficients for positive $u \\to +\\infty$):** Now $k = 1$ and $a = -1$, so $\\frac{a}{2k} = \\frac{-1}{2(1)} = \\mathbf{-0.5}$! (Doing $u = -t$ first guarantees you never accidentally write $\\sqrt{t^2} = t$ when $t < 0$!)',
          },
        ],
      },
      msqTraps: [
        {
          myth: '$\\sqrt{t^2} = t$ when dividing by $t$ in limits.',
          reality: '$\\sqrt{t^2} = |t|$! For $t \\to -\\infty$, $|t| = -t$, which flips the sign of the denominator.',
          counterExample: '$\\lim_{t \\to -\\infty} \\frac{\\sqrt{t^2 + 1}}{t} = \\lim_{t \\to -\\infty} \\frac{|t|\\sqrt{1+1/t^2}}{t} = -1$ (NOT $+1$!).',
        },
      ],
    },
    {
      id: 'c2-3',
      title: 'Standard Limits, $1^{\\infty}$ Exponential Trick & L’Hôpital’s Rule',
      subtitle: 'Fast $0/0$ and $1^\\infty$ resolution — plus the exact traps where L’Hôpital fails',
      priority: 'core-pillar',
      buildsOn: 'Step 2.2 Indeterminate forms & Ch.1 $\\ln / e^x$',
      whyStudy:
        'When you derive the Poisson distribution from Binomial trials in Week 2 ($(1 - \\lambda/n)^n \\to e^{-\\lambda}$), analyze continuous compounding, or compare algorithm runtimes ($\\ln n$ vs. $n^p$ vs. $2^n$), you constantly hit $0/0$, $\\infty/\\infty$, and $1^\\infty$ limits. A tiny toolkit — three local tangent limits near $0$, the one-line $1^\\infty$ formula, the growth-rate ladder, and L’Hôpital’s Rule — solves 95% of GATE limit questions in seconds, while knowing L’Hôpital’s exact limitations protects you from IITM’s favorite MSQ traps.',
      groundRules: [
        '**Near Zero, Smooth Curves Copy Their Straight Tangent Line:** Right at $u = 0$, all three curves $\\sin u$, $e^u - 1$, and $\\ln(1 + u)$ pass through $(0, 0)$ with exact slope $1$. That is why dividing any of them by $u$ approaches $1$: for tiny $u$, $\\sin u \\approx u$, $e^u - 1 \\approx u$, and $\\ln(1 + u) \\approx u$!',
        '**Why $1^\\infty$ Collapses to $e^{\\lim v(u - 1)}$:** Take $\\ln$ of $u^v$ to bring the exponent down: $\\ln(u^v) = v \\cdot \\ln(u)$. Because $u$ is creeping toward $1$, rewrite $u = 1 + (u - 1)$ where $(u - 1)$ is tiny, so Ground Rule 1 gives $\\ln(1 + (u - 1)) \\approx u - 1$! Exponentiating back instantly gives $e^{\\lim v(u - 1)}$.',
        '**L’Hôpital’s Rule Has Two Strict Gatekeepers (and Works One-Way Only!):** You may differentiate top and bottom separately ONLY when (1) plugging in genuinely produces $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ (NEVER use it when the denominator isn’t $0$ or $\\infty$!), AND (2) $\\lim \\frac{f\'(x)}{g\'(x)}$ actually exists. If $\\lim \\frac{f\'(x)}{g\'(x)}$ oscillates forever, L’Hôpital is simply **inconclusive** — the original limit $\\lim \\frac{f(x)}{g(x)}$ can still exist cleanly!',
        '**The Asymptotic Growth Ladder Beats Repeated L’Hôpital:** As $x \\to +\\infty$, logs crawl slowest, powers $x^p$ ($p > 0$) beat every log, exponentials $c^x$ ($c > 1$) beat every power, and factorials beat every exponential: $(\\ln x)^a \\ll x^b \\ll c^x \\ll n!$ (where $\\ll$ reads "grows infinitely slower than"). Any slower family divided by a faster family drops straight to $0$ immediately!',
      ],
      toyExample: {
        title: 'Compound Interest Compounded Every Millisecond ($1^\\infty$)',
        scenario:
          'Imagine a bank paying $100\\%$ annual interest on ₹1. Paid once a year, ₹1 grows to $(1 + 1)^1 = ₹2$. Paid monthly ($n=12$), it reaches $(1 + \\frac{1}{12})^{12} \\approx ₹2.613$. If you compound $n = 1{,}000{,}000$ times a year, $(1 + \\frac{1}{n})^n$ looks like a $1^{\\infty}$ tug-of-war (the base creeps down to $1$ while the exponent explodes to $\\infty$) — does your rupee blow up to $\\infty$ or stay stuck at ₹1?',
        walkthroughSteps: [
          '1. **Bring the exponent down with $\\ln$:** $\\ln\\!\\left((1 + \\frac{1}{n})^n\\right) = n \\cdot \\ln\\!\\left(1 + \\frac{1}{n}\\right)$.',
          '2. **Use Ground Rule 1 for tiny $u = \\frac{1}{n}$:** Since $\\frac{1}{n} \\to 0$, $\\ln\\!\\left(1 + \\frac{1}{n}\\right) \\approx \\frac{1}{n}$. Multiplying by $n$ gives $n \\times \\frac{1}{n} = 1$.',
          '3. **Undo $\\ln$ with $e^{(\\cdot)}$:** Exponentiating back gives $e^1 = e \\approx ₹2.71828$! And if the interest rate is any constant $a$ instead of $1$, $(1 + \\frac{a}{n})^n \\to e^a$ (for $a = -\\lambda$, $(1 - \\frac{\\lambda}{n})^n \\to e^{-\\lambda}$, which births the Poisson distribution in Week 2!).',
        ],
        ahaMoment:
          'Here is the universal shortcut you can carry into every exam: whenever you meet a $1^\\infty$ limit $\\lim u(x)^{v(x)}$ (with base $u \\to 1$ and exponent $v \\to \\pm\\infty$), you don’t need messy logs — it collapses in one step to **$e^{\\lim v(x) \\cdot (u(x) - 1)}$**!',
      },
      theoremAndFormula: {
        statement:
          'Core standard limits as $u \\to 0$, the universal $1^\\infty$ formula (where $\\exp(A)$ is just a cleaner way to write $e^A$), and **L’Hôpital’s Rule** (valid ONLY when $\\frac{f(x)}{g(x)}$ is $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ AND $\\lim \\frac{f\'(x)}{g\'(x)}$ exists):',
        formulaLatex:
          '\\lim_{u \\to 0} \\frac{\\sin u}{u} = \\lim_{u \\to 0} \\frac{e^u - 1}{u} = \\lim_{u \\to 0} \\frac{\\ln(1+u)}{u} = 1, \\qquad \\lim_{u \\to 1,\\, v \\to \\infty} u^v = \\exp\\!\\Big(\\lim v(u - 1)\\Big)',
        plainEnglishDecoding:
          'Remember that $\\exp(A)$ simply means $e^A$ — we write $\\exp(\\dots)$ when the exponent is tall so it stays easy to read! Before reaching for L’Hôpital’s rule, pause for two quick safety checks: **(1) verify it is genuinely $0/0$ or $\\infty/\\infty$** (if the denominator isn’t $0$, just plug in directly!), and **(2) pull out any nonzero multiplying factors first** so you save yourself from messy product-rule derivatives.',
        workedMiniExamples: [
          {
            prompt: 'Evaluate $\\lim_{x \\to 0} (\\cos x)^{1/x^2}$.',
            solution:
              '**Step 1 (Check the form):** As $x \\to 0$, the base $u(x) = \\cos x \\to \\cos(0) = 1$, while the exponent $v(x) = \\frac{1}{x^2} \\to +\\infty$. Genuine **$1^\\infty$ form**!\n**Step 2 (Compute exponent $\\lim v(u - 1)$):** $\\lim_{x \\to 0} \\frac{\\cos x - 1}{x^2}$. Using L’Hôpital once (since it is $\\frac{0}{0}$): $\\lim_{x \\to 0} \\frac{-\\sin x}{2x} = -\\frac{1}{2} \\cdot 1 = -\\frac{1}{2}$.\n**Step 3 (Put on top of $e$):** Answer $= e^{-1/2}$!',
          },
          {
            prompt: 'Evaluate $\\lim_{x \\to \\infty} \\frac{x^{50}}{e^x}$.',
            solution:
              '**Step 1 (Check the Growth Ladder):** As $x \\to +\\infty$, polynomials $x^{50}$ sit strictly below exponentials $e^x$ ($\\ln x \\ll x^p \\ll e^{ax} \\ll x^x$).\n**Step 2 (Conclude immediately):** Any slower family divided by a faster family shrinks straight to **$0$** — zero need to apply L’Hôpital $50$ times!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $\\lim_{x\\to\\infty} \\frac{f\'(x)}{g\'(x)}$ fails to exist, then $\\lim_{x\\to\\infty} \\frac{f(x)}{g(x)}$ also fails to exist.',
          reality: 'L’Hôpital is a **one-way implication** ($\\lim f\'/g\' = L \\implies \\lim f/g = L$), NOT an if-and-only-if!',
          counterExample: 'Let $f(x) = x + \\sin x$ and $g(x) = x$. Directly, $\\frac{x + \\sin x}{x} = 1 + \\frac{\\sin x}{x} \\to 1$ as $x \\to \\infty$, even though $\\frac{f\'(x)}{g\'(x)} = 1 + \\cos x$ oscillates forever and has NO limit!',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 2,
          topic: 'Poisson Limit of Binomial Trials',
          whyItMatters: 'For $X \\sim \\text{Binomial}(n, \\lambda/n)$, $P(X=0) = (1 - \\lambda/n)^n \\to e^{-\\lambda}$ via the $1^\\infty$ rule!',
        },
      ],
    },
    {
      id: 'c2-4',
      title: 'Probability Sums Disguised as Calculus Limits',
      subtitle: 'How GATE DA 2026 hid a 10-second Central Limit Theorem answer inside a terrifying factorial limit',
      priority: 'high-yield',
      buildsOn: 'Step 2.3 $e^{-n}$ & Symmetry',
      whyStudy:
        'GATE DA deliberately tests whether you can connect Calculus with Probability rather than keeping subjects in separate silos. **GATE DA 2026 Q.45** handed candidates the daunting limit $\\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!}$ — pure Calculus methods stall out or walk straight into the deadly "answer $= 1$" trap! Learning to recognize a probability sum hiding inside a limit turns a 2-mark rank-decider into a calm 10-second visual answer.',
      groundRules: [
        '**Never Send One $n \\to \\infty$ While Freezing Another $n$:** In $\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!}$, the number $n$ appears BOTH as the upper stopping index ($k = 0$ up to $n$) AND inside the summand ($e^{-n}n^k$). Replacing the upper bound $n$ with $\\infty$ while pretending the inner $n$ stays fixed is strictly illegal — both $n$’s grow together in lockstep!',
        '**Why Stopping at $k = n$ Slices the Sum Right Down the Middle:** Compare any term to the previous one: $\\frac{n^k / k!}{n^{k-1} / (k-1)!} = \\frac{n}{k}$. That ratio is $> 1$ when $k < n$ (terms grow bigger) and $< 1$ when $k > n$ (terms shrink smaller). So the bulk of the sum peaks right around $k = n$ — cutting off at $k = n$ captures only the left half, NEVER the whole $e^n$!',
        '**Adding Many Independent Random Pieces Forms a Symmetric Bell Curve (CLT):** A $\\text{Poisson}(n)$ random count $S_n$ behaves identically to the sum of $n$ independent $\\text{Poisson}(1)$ counts (each having average $\\mu = 1$ and variance $\\sigma^2 = 1$). By the **Central Limit Theorem**, as $n \\to \\infty$, standardizing $Z_n = \\frac{S_n - \\text{mean}}{\\text{std dev}} = \\frac{S_n - n}{\\sqrt{n}}$ smooths out into the symmetric Standard Normal bell curve $\\mathcal{N}(0, 1)$ centered at $0$.',
        '**Exact Half-Area Rule ($\\Phi(0) = 0.5$):** The symbol $\\Phi(z) = P(Z \\le z)$ denotes the total area under the Standard Normal bell curve to the left of $z$. Because the bell curve is mirror-symmetric around $0$ and has total area $1$, the area to the left of $0$ is always exact $\\Phi(0) = \\mathbf{0.5}$!',
      ],
      toyExample: {
        title: 'Counting the First Half of a Fair Coin-Toss Bell Curve',
        scenario:
          'Before we touch a single factorial, let’s answer a wonderfully simple question: if you draw a symmetric bell curve centered right at mean $\\mu = 100$, what fraction of its total area lies to the left of $100$?',
        walkthroughSteps: [
          '1. **Total probability equals $1$:** The entire area under any probability bell curve adds up to $1$.',
          '2. **Mirror symmetry splits the area $50/50$:** Because a bell curve is perfectly mirror-symmetric around its mean $\\mu = 100$, exactly **half ($0.5$)** of the probability sits at $\\le \\mu$ and **half ($0.5$)** sits at $> \\mu$!',
          '3. **Spot the disguise in $\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!}$:** Recall that $\\sum_{k=0}^{n}$ means "add the terms for $k = 0, 1, 2, \\dots, n$." Each term $\\frac{e^{-n} n^k}{k!}$ is literally the exact Poisson($n$) probability of seeing $k$ random arrivals when the average arrival count is $\\mu = n$ — so summing from $k = 0$ to $n$ simply asks for $P(\\text{Poisson}(n) \\le n)$!',
        ],
        ahaMoment:
          'See how beautifully Calculus and Probability shake hands here? For large $n$, $\\text{Poisson}(n)$ behaves like the sum of $n$ independent $\\text{Poisson}(1)$ variables, so by the Central Limit Theorem it morphs into a symmetric Normal bell curve centered at $n$ — which means $P(X \\le n)$ glides straight to **$\\mathbf{0.5}$**!',
      },
      theoremAndFormula: {
        statement:
          'Whenever a limit as $n \\to \\infty$ sums terms involving $\\frac{e^{-n} n^k}{k!}$ (Poisson) or $\\binom{n}{k} p^k (1-p)^{n-k}$ (Binomial, where $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$) up to $n$ or $np$, rewrite the sum as $P(S_n \\le \\text{threshold})$ where $S_n = \\sum_{i=1}^n Y_i$ has mean $n\\mu$ and standard deviation $\\sigma\\sqrt{n}$:',
        formulaLatex:
          '\\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = \\lim_{n \\to \\infty} P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le 0\\right) = \\Phi(0) = \\frac{1}{2}',
        plainEnglishDecoding:
          'Read the middle step out loud: $S_n \\sim \\text{Poisson}(n)$ (where $\\sim$ means "follows the distribution") has mean $n$ and standard deviation $\\sqrt{n}$. To standardize $S_n \\le n$, subtract the mean $n$ from both sides (giving $S_n - n \\le 0$) and divide both sides by $\\sqrt{n}$ (giving $\\frac{S_n - n}{\\sqrt{n}} \\le 0$). As $n \\to \\infty$, the left side becomes a Standard Normal $Z \\sim \\mathcal{N}(0, 1)$, so the probability becomes $P(Z \\le 0) = \\Phi(0) = 0.5$!',
        workedMiniExamples: [
          {
            prompt: 'What would $\\lim_{n \\to \\infty} \\sum_{k=0}^{n + \\sqrt{n}} \\frac{e^{-n} n^k}{k!}$ converge to?',
            solution:
              '**Step 1 (Read the upper cutoff):** Instead of stopping at $n$, the sum now runs up to $n + 1 \\cdot \\sqrt{n}$ (one full standard deviation above the mean $n$!).\n**Step 2 (Standardize):** Subtract the mean $n$ and divide by $\\sqrt{n}$: $\\frac{(n + \\sqrt{n}) - n}{\\sqrt{n}} = +1$.\n**Step 3 (Read the Normal CDF):** As $n \\to \\infty$, this converges to $P(Z \\le 1) = \\Phi(1) \\approx \\mathbf{0.8413}$!',
          },
          {
            prompt: 'Evaluate $\\lim_{n \\to \\infty} \\frac{1}{2^n} \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\binom{n}{k}$.',
            solution:
              '**Step 1 (Spot the Binomial distribution):** Rewrite $\\frac{1}{2^n} \\binom{n}{k} = \\binom{n}{k}(0.5)^k(0.5)^{n-k}$, which is the exact probability of getting $k$ Heads in $n$ fair coin tosses ($S_n \\sim \\text{Binomial}(n, 0.5)$ with mean $np = n/2$).\n**Step 2 (Apply CLT at the mean):** Summing up to $\\lfloor n/2 \\rfloor$ asks for $P(S_n \\le \\text{mean})$, which standardizes to $P(Z \\le 0) = \\Phi(0) = \\mathbf{0.5}$! (In fact, by coin-flip symmetry it is *exact* $0.5$ for every odd $n$ too!)',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'Since $\\sum_{k=0}^{\\infty} \\frac{n^k}{k!} = e^n$, taking $k$ up to $n$ as $n\\to\\infty$ captures almost all of $e^n$, so the ratio is $1$.',
          reality: 'FATAL TRAP! The terms $\\frac{n^k}{k!}$ peak right around $k = n$! Half the total mass of $e^n$ sits at $k \\le n$ and the other half sits at $k > n$!',
          counterExample: 'Check $n=1$: $e^{-1}(1 + 1) = 2/e \\approx 0.736$; $n=10$: $\\approx 0.583$; $n=1000$: $\\approx 0.504 \\to 0.5$, NEVER $1$!',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 2,
          topic: 'Central Limit Theorem (CLT) & Poisson Distribution',
          whyItMatters: 'You will meet this exact standardization $Z = \\frac{S_n - n\\mu}{\\sigma\\sqrt{n}}$ again in Week 2 Module 5!',
          pyqProof: 'GATE DA 2026 · Q.45 (2M MCQ) & GATE DA 2025 · Q.40 (2M MCQ)',
        },
      ],
    },
  ],
  howToThinkPlaybook: [
    {
      id: 'pb-2-1',
      title: 'Instant Radical Difference $\\infty - \\infty$ Resolution',
      difficulty: 'Moderate',
      relatedPyqs: ['GATE DA 2025 · Q.32 (1M NAT)'],
      problemStatement:
        'Compute $\\lim_{t \\to +\\infty} \\left(\\sqrt{t^2 + t} - t\\right)$.',
      triggerCue:
        'Difference of a square root $\\sqrt{k^2 t^2 + at + b}$ and linear term $kt$ as $t \\to +\\infty$ where leading coefficients match ($\\sqrt{k^2 t^2} = kt$).',
      bruteForceTrap:
        'Trying L’Hôpital directly on $\\sqrt{t^2+t}-t$ (there isn’t even a denominator!) or guessing $\\infty - \\infty = 0$.',
      mentalShift:
        'Give the expression a friendly denominator by multiplying top and bottom by the conjugate $\\sqrt{t^2+t} + t$ — or even faster, complete the square mentally so you see $\\sqrt{(t + 1/2)^2 - 1/4} \\approx t + 1/2$ right away!',
      steps: [
        {
          label: 'Multiply & divide by the conjugate',
          detail:
            '$$\\sqrt{t^2 + t} - t = \\frac{(t^2 + t) - t^2}{\\sqrt{t^2 + t} + t} = \\frac{t}{\\sqrt{t^2 + t} + t}$$',
        },
        {
          label: 'Divide top and bottom by $t$ (since $t > 0$, $t = \\sqrt{t^2}$)',
          detail:
            '$$\\frac{1}{\\sqrt{1 + 1/t} + 1} \\xrightarrow{t \\to +\\infty} \\frac{1}{\\sqrt{1 + 0} + 1} = \\frac{1}{2} = 0.5$$',
        },
      ],
      lockInTakeaway:
        'Memorize for exam speed: $\\lim_{t\\to+\\infty}(\\sqrt{k^2 t^2 + at + b} - kt) = \\frac{a}{2k}$!',
    },
    {
      id: 'pb-2-2',
      title: 'Spotting CLT Inside Scary Factorial Summations',
      difficulty: 'Rank-Decider',
      relatedPyqs: ['GATE DA 2026 · Q.45 (2M MCQ)'],
      problemStatement:
        'Evaluate $L = \\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!}$.',
      triggerCue:
        'Summand $\\frac{e^{-n} n^k}{k!}$ has the exact shape of a **Poisson PMF** with parameter $\\lambda = n$, summed from $k = 0$ up to $n = \\lambda$.',
      bruteForceTrap:
        'Saying "as $n \\to \\infty$ the upper limit becomes $\\infty$, and $\\sum_{k=0}^\\infty \\frac{n^k}{k!} = e^n$, so $e^{-n} e^n = 1$" — the classic false-interchange-of-limits trap that cost thousands of candidates $-0.67$ marks in 2026!',
      mentalShift:
        'Remember you can never send the upper summation bound $n \\to \\infty$ while freezing the $n$ inside $n^k$! Instead, put on your Probability glasses: view $X_n \\sim \\text{Poisson}(n)$ as the sum of $n$ independent $\\text{Poisson}(1)$ variables, so by CLT it becomes symmetric around its mean $n$, making $P(X_n \\le n) \\to 0.5$.',
      steps: [
        {
          label: 'Rewrite the finite sum as a CDF at the mean',
          detail:
            'Let $Y_1, \\dots, Y_n \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$ ($\\mu = 1, \\sigma^2 = 1$). Then $S_n = \\sum_{i=1}^n Y_i \\sim \\text{Poisson}(n)$, and $$\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = P(S_n \\le n)$$',
        },
        {
          label: 'Standardize via Central Limit Theorem',
          detail:
            '$$P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le \\frac{n - n}{\\sqrt{n}}\\right) = P(Z_n \\le 0) \\xrightarrow{n\\to\\infty} \\Phi(0) = 0.5$$',
        },
      ],
      lockInTakeaway:
        'Never swap $\\lim_{n\\to\\infty}$ across a sum whose summand also depends on $n$! Check if it’s a Poisson or Binomial probability up to the mean ($= 0.5$).',
    },
    {
      id: 'pb-2-3',
      title: 'Crushing Any $1^\\infty$ Limit in One Line',
      difficulty: 'Moderate',
      relatedPyqs: ['Core GATE Limit Archetype'],
      problemStatement:
        'Evaluate $\\lim_{x \\to 0} \\left(\\frac{e^x + e^{2x}}{2}\\right)^{1/x}$.',
      triggerCue:
        'Base approaches $1$ ($\\frac{1+1}{2} = 1$) while exponent approaches $\\pm\\infty$ ($1/x \\to \\infty$).',
      bruteForceTrap:
        'Writing $y = (\\dots)^{1/x}$, taking $\\ln y$, differentiating messy quotients inside $\\ln$ with L’Hôpital.',
      mentalShift:
        'Whenever a base $u$ approaches $1$, remember the tiny-step approximation $\\ln(u) \\approx u - 1$! That lets you skip logarithms altogether and jump straight to $e^{\\lim \\text{exponent} \\times (\\text{base} - 1)}$.',
      steps: [
        {
          label: 'Compute (Base - 1) × Exponent',
          detail:
            '$$\\frac{1}{x}\\left(\\frac{e^x + e^{2x}}{2} - 1\\right) = \\frac{(e^x - 1) + (e^{2x} - 1)}{2x}$$',
        },
        {
          label: 'Apply standard limit (e^{kx} - 1)/x -> k',
          detail:
            '$$\\lim_{x\\to 0} \\left(\\frac{e^x - 1}{2x} + \\frac{e^{2x} - 1}{2x}\\right) = \\frac{1}{2} + \\frac{2}{2} = \\frac{3}{2}$$',
        },
        {
          label: 'Exponentiate',
          detail: 'Answer $= e^{3/2}$. Notice this generalizes: $\\lim_{x\\to 0}\\big(\\frac{a^x + b^x}{2}\\big)^{1/x} = \\sqrt{ab}$!',
        },
      ],
      lockInTakeaway:
        'For $1^\\infty$: $\\lim u^v = e^{\\lim v(u-1)}$ — memorize it cold!',
    },
  ],
  arsenalCards: [
    {
      id: 'ac-2-1',
      badge: 'Square-Root Difference Shortcut',
      whenYouSpot: '$\\lim_{t \\to +\\infty} \\left(\\sqrt{k^2 t^2 + at + b} - kt\\right)$ with $k > 0$',
      directWeaponLatex: '\\lim_{t \\to +\\infty} \\left(\\sqrt{k^2 t^2 + at + b} - kt\\right) = \\frac{a}{2k}',
      instantRule: 'Linear coeff $a$ divided by $2k$; ignore constant $b$ completely!',
      tenSecondExample: '$\\lim_{t\\to\\infty}(\\sqrt{4t^2 + 6t - 9} - 2t) = \\frac{6}{2(2)} = 1.5$.',
      oneFatalTrap: 'If $t \\to -\\infty$, substitute $u = -t > 0$ first so $\\sqrt{t^2} = |t|$ doesn’t flip your sign!',
    },
    {
      id: 'ac-2-2',
      badge: 'Cube-Root / n-th Root Generalization',
      whenYouSpot: '$\\lim_{t \\to +\\infty} \\left(\\sqrt[n]{t^n + a t^{n-1} + \\dots} - t\\right)$',
      directWeaponLatex: '\\lim_{t \\to +\\infty} \\left((t^n + a t^{n-1})^{1/n} - t\\right) = \\frac{a}{n}',
      instantRule: 'Factor out $t$ and use $(1 + \\frac{a}{t})^{1/n} \\approx 1 + \\frac{a}{nt}$: coefficient of $t^{n-1}$ divided by $n$!',
      tenSecondExample: '$\\lim_{t\\to\\infty}(\\sqrt[3]{t^3 + 9t^2} - t) = 9/3 = 3$.',
      oneFatalTrap: 'Notice $a$ must be the coefficient of $t^{n-1}$ (one degree below $t^n$); if $t^{n-1}$ is missing, $a = 0$!',
    },
    {
      id: 'ac-2-3',
      badge: 'Universal 1^∞ Killer',
      whenYouSpot: '$\\lim u(x)^{v(x)}$ where $u(x) \\to 1$ and $v(x) \\to \\pm\\infty$',
      directWeaponLatex: '\\lim u(x)^{v(x)} = \\exp\\!\\Big(\\lim v(x)\\big(u(x) - 1\\big)\\Big)',
      instantRule: 'Subtract $1$ from the base, multiply by the exponent, take the limit, and put on top of $e$.',
      tenSecondExample: '$\\lim_{n\\to\\infty}(1 - \\frac{3}{n})^{2n} = e^{\\lim 2n(-3/n)} = e^{-6}$.',
      oneFatalTrap: 'ONLY use when the base genuinely approaches $1$! Notice $(0.5)^n \\to 0$ directly (NOT $1^\\infty$).',
    },
    {
      id: 'ac-2-4',
      badge: 'Asymptotic Growth Pecking Order',
      whenYouSpot: 'Ratios as $x \\to +\\infty$ mixing logs, polynomials, exponentials, or factorials',
      directWeaponLatex: '(\\ln x)^a \\ll x^b \\ll c^x \\ll n! \\ll n^n \\quad (a,b > 0,\\; c > 1)',
      instantRule: 'Smaller / Larger $\\to 0$; Larger / Smaller $\\to +\\infty$.',
      tenSecondExample: '$\\lim_{x\\to\\infty} \\frac{(\\ln x)^{100}}{\\sqrt{x}} = 0$.',
      oneFatalTrap: 'Requires $x \\to +\\infty$ and $b > 0, c > 1$; as $x \\to -\\infty$, $e^x \\to 0$ instead!',
    },
    {
      id: 'ac-2-5',
      badge: 'Disguised Poisson / Binomial Mean Cutoff',
      whenYouSpot: '$\\lim_{n\\to\\infty} \\sum_{k=0}^{n} \\frac{e^{-n}n^k}{k!}$ or $\\lim_{n\\to\\infty} \\sum_{k=0}^{n/2} \\binom{n}{k} 2^{-n}$',
      directWeaponLatex: 'P(S_n \\le E[S_n]) \\xrightarrow{n \\to \\infty} \\Phi(0) = 0.5',
      instantRule: 'Summing a CLT-normal distribution up to its exact mean always converges to $1/2$.',
      tenSecondExample: 'GATE DA 2026 Q.45 $= 0.5$.',
      oneFatalTrap: 'Never pass $n \\to \\infty$ into the upper summation index while freezing $n$ inside the summand!',
    },
  ],
  questions: [
    {
      id: 'q-2-1',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #1',
      marks: 1,
      type: 'NAT',
      stem: 'Evaluate $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\sin(2x)}$ (round to 2 decimal places).',
      natAnswer: { min: 1.49, max: 1.51, exactDisplay: '1.5' },
      triggerHint: 'Think of our small-angle approximations near $x = 0$: $e^{3x} - 1$ behaves like $3x$ and $\\sin(2x)$ behaves like $2x$ — take their ratio!',
      intuitiveSolution: [
        '1. Divide numerator and denominator by $x$: $\\frac{(e^{3x}-1)/x}{\\sin(2x)/x} = \\frac{3 \\cdot \\frac{e^{3x}-1}{3x}}{2 \\cdot \\frac{\\sin(2x)}{2x}}$.',
        '2. Both standard limits equal $1$, leaving $\\frac{3}{2} = 1.5$.',
      ],
      directShortcutUsed: 'Small-$u$ replacements $e^u - 1 \\sim u$ and $\\sin u \\sim u$.',
    },
    {
      id: 'q-2-2',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #2',
      marks: 1,
      type: 'MCQ',
      stem: 'What is the value of $\\lim_{x \\to 0^-} \\frac{1}{1 + 2^{1/x}}$?',
      options: [
        { id: 'A', text: '$0$', whyTrueOrFalse: 'That is the Right-Hand Limit ($x \\to 0^+ \\implies 2^{1/x} \\to \\infty \\implies 0$), NOT $x \\to 0^-$!' },
        { id: 'B', text: '$\\frac{1}{2}$', whyTrueOrFalse: 'Occurs at $1/x = 0$, not $x \\to 0^-$.' },
        { id: 'C', text: '$1$', whyTrueOrFalse: 'As $x \\to 0^-$, $1/x \\to -\\infty$, so $2^{1/x} \\to 0$ and $\\frac{1}{1+0} = 1$!' },
        { id: 'D', text: 'Limit does not exist', whyTrueOrFalse: 'The two-sided limit does not exist, but the question specifically asks for the Left-Hand Limit $x \\to 0^-$!' },
      ],
      correctOptions: ['C'],
      triggerHint: 'Don’t rush past the superscript $0^-$! Try plugging a tiny negative test value like $x = -0.01$: then $1/x = -100$, so $2^{-100}$ is practically $0$.',
      intuitiveSolution: [
        '1. Read the superscript carefully: $x \\to 0^-$ means $x < 0$ approaching $0$.',
        '2. Thus $1/x \\to -\\infty \\implies 2^{1/x} \\to 0 \\implies \\frac{1}{1 + 0} = 1$.',
      ],
      directShortcutUsed: 'Concrete test value $x = -0.01$ on one-sided exponential jumps.',
    },
    {
      id: 'q-2-3',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.32',
      year: 2025,
      marks: 1,
      type: 'NAT',
      stem: 'Evaluate the following limit (round off to one decimal place): $$\\lim_{t \\to +\\infty} \\left(\\sqrt{t^2 + t} - t\\right)$$',
      natAnswer: { min: 0.49, max: 0.51, exactDisplay: '0.5' },
      triggerHint: 'Spot the $\\sqrt{k^2 t^2 + at + b} - kt$ pattern with $k = 1$ and $a = 1$ — either rationalize with the conjugate or use our quick $\\frac{a}{2k}$ rule!',
      intuitiveSolution: [
        '1. **Diagnose the Indeterminate Form:** As $t \\to +\\infty$, both $\\sqrt{t^2 + t} \\to +\\infty$ and $t \\to +\\infty$, creating an $\\infty - \\infty$ indeterminate form (never assume $\\infty - \\infty = 0$!). Quick numerical sanity check at $t = 100$: $\\sqrt{100^2 + 100} - 100 = \\sqrt{10100} - 100 \\approx 100.499 - 100 \\approx 0.5$, confirming a nonzero finite limit.',
        '2. **Rationalize by Multiplying & Dividing by the Conjugate:** For $t > 0$, $\\sqrt{t^2 + t} + t > 0$, so multiplying by $\\frac{\\sqrt{t^2+t}+t}{\\sqrt{t^2+t}+t} = 1$ and applying $(A - B)(A + B) = A^2 - B^2$ removes the radical in the numerator cleanly: $$\\sqrt{t^2 + t} - t = (\\sqrt{t^2 + t} - t) \\cdot \\frac{\\sqrt{t^2 + t} + t}{\\sqrt{t^2 + t} + t} = \\frac{(t^2 + t) - t^2}{\\sqrt{t^2 + t} + t} = \\frac{t}{\\sqrt{t^2 + t} + t} \\quad \\text{(Eq. 1)}$$',
        '3. **Divide Top & Bottom by Dominant Term $t > 0$:** Because $t \\to +\\infty$, we have $t > 0$, so $t = \\sqrt{t^2}$ cleanly (no sign flip). Dividing numerator and denominator of (Eq. 1) by $t$: $$\\lim_{t \\to +\\infty} \\frac{t/t}{\\frac{\\sqrt{t^2 + t}}{\\sqrt{t^2}} + \\frac{t}{t}} = \\lim_{t \\to +\\infty} \\frac{1}{\\sqrt{1 + \\frac{1}{t}} + 1}$$ Since $\\frac{1}{t} \\to 0$ as $t \\to +\\infty$, substituting gives: $$\\frac{1}{\\sqrt{1 + 0} + 1} = \\frac{1}{1 + 1} = \\frac{1}{2} = 0.5$$',
      ],
      howToThink: [
        '**Visualize by Completing the Square:** Inside the square root, $t^2 + t = (t + 0.5)^2 - 0.25$, so for large $t$ the curve $\\sqrt{t^2 + t}$ hugs the line $t + 0.5$ — subtracting $t$ leaves $0.5$!',
        '**Spot the $\\infty - \\infty$ Radical Hook:** A difference of two growing terms with no denominator cannot use L’Hôpital directly; multiplying by the conjugate creates a clean $\\frac{\\infty}{\\infty}$ fraction instantly.',
        '**Guard the $\\sqrt{t^2} = |t|$ Sign Trap:** Always check whether $t \\to +\\infty$ ($\\sqrt{t^2} = +t$) or $t \\to -\\infty$ ($\\sqrt{t^2} = -t$); if $t \\to -\\infty$, substitute $u = -t > 0$ first.',
        '**Timed-Exam Shortcut:** For $k > 0$, $\\lim_{t\\to+\\infty}(\\sqrt{k^2 t^2 + at + b} - kt) = \\frac{a}{2k}$; here $k = 1, a = 1 \\implies \\frac{1}{2(1)} = 0.5$ in 3 seconds.',
      ],
      directShortcutUsed: '$\\lim_{t\\to+\\infty}(\\sqrt{k^2 t^2 + at + b} - kt) = \\frac{a}{2k} = \\frac{1}{2} = 0.5$.',
    },
    {
      id: 'q-2-4',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.45',
      year: 2026,
      marks: 2,
      type: 'MCQ',
      stem: 'Consider the limit $$L = \\lim_{n \\to \\infty} \\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!}$$ What is the value of $L$?',
      options: [
        { id: 'A', text: '$0$', whyTrueOrFalse: 'Each term shrinks like $O(1/\\sqrt{n})$, yet you are summing $n+1$ non-negative terms capturing half the Poisson distribution!' },
        { id: 'B', text: '$0.5$', whyTrueOrFalse: 'Exact! For $X_n \\sim \\text{Poisson}(n)$, $P(X_n \\le n) = P(\\frac{X_n - n}{\\sqrt{n}} \\le 0) \\to \\Phi(0) = 0.5$ by CLT.' },
        { id: 'C', text: '$1$', whyTrueOrFalse: 'Classic trap from illegally replacing the upper bound $n$ with $\\infty$ while holding $n$ fixed inside $n^k$!' },
        { id: 'D', text: '$e^{-1}$', whyTrueOrFalse: '$e^{-1}$ is only the $k=0$ term when $n=1$.' },
      ],
      correctOptions: ['B'],
      triggerHint: 'Look closely at each term $\\frac{e^{-n}n^k}{k!}$ — you are looking at the Poisson($n$) PMF summed from $0$ right up to its own mean $\\mu = n$! What does the Central Limit Theorem say about half of a bell curve?',
      intuitiveSolution: [
        '1. **See Why Naive Limit Interchange Fails & Locate the Peak:** From the Maclaurin series $e^n = \\sum_{k=0}^{\\infty} \\frac{n^k}{k!}$, multiplying by $e^{-n}$ gives: $$\\sum_{k=0}^{\\infty} \\frac{e^{-n} n^k}{k!} = e^{-n} \\cdot e^n = 1 \\quad \\text{(Eq. 1)}$$ You **cannot** send the upper bound $n \\to \\infty$ while holding $n$ fixed inside $e^{-n}n^k$! Instead, check consecutive term ratios $T_k / T_{k-1} = \\frac{e^{-n}n^k/k!}{e^{-n}n^{k-1}/(k-1)!} = \\frac{n}{k}$: terms grow for $k < n$ and shrink for $k > n$, so the mass forms a hill peaking right at $k = n$. Truncating the sum at $k = n$ keeps only the left half of the total mass $1$!',
        '2. **Rewrite the Finite Sum as a Poisson CDF:** Recall that a random variable $S_n \\sim \\text{Poisson}(\\lambda)$ has PMF $P(S_n = k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$ ($k = 0, 1, 2, \\dots$). Setting $\\lambda = n$, our sum is literally the cumulative probability up to the mean: $$\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = \\sum_{k=0}^{n} P(S_n = k) = P(S_n \\le n) \\quad \\text{(Eq. 2)}$$',
        '3. **Decompose Into $n$ i.i.d. Pieces & Apply the Central Limit Theorem (CLT):** By additivity of independent Poissons, write $S_n = Y_1 + Y_2 + \\dots + Y_n$ where $Y_1, \\dots, Y_n \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$, each with mean $\\mu = 1$ and variance $\\sigma^2 = 1$. Hence $E[S_n] = n\\mu = n$ and $\\text{SD}(S_n) = \\sigma\\sqrt{n} = \\sqrt{n}$. Standardizing inside (Eq. 2): $$P(S_n \\le n) = P\\!\\left(\\frac{S_n - n}{\\sqrt{n}} \\le \\frac{n - n}{\\sqrt{n}}\\right) = P(Z_n \\le 0)$$ By the Central Limit Theorem, $Z_n = \\frac{S_n - n}{\\sqrt{n}} \\xrightarrow{d} Z \\sim \\mathcal{N}(0, 1)$ as $n \\to \\infty$, so: $$L = \\lim_{n \\to \\infty} P(Z_n \\le 0) = P(Z \\le 0) = \\Phi(0) = 0.5$$ Matching **Option B**. *(Open the **Deep-Dive Glossary & Prerequisites** panel below to unpack Poisson or CLT from scratch!)*',
      ],
      howToThink: [
        '**Visualize the Bar Chart of Terms:** Think of $\\frac{e^{-n}n^k}{k!}$ as non-negative bars summing to $1$ with their peak right at $k = n$; cutting off at $k = n$ slices the bell-shaped histogram right down the middle.',
        '**Spot the Structural Disguise:** Whenever $n$ appears simultaneously in the upper limit $\\sum_{k=0}^n$ AND inside a factorial/exponential summand $\\frac{e^{-n}n^k}{k!}$ (or $\\binom{n}{k}2^{-n}$), translate it into a probability $P(S_n \\le E[S_n])$.',
        '**Sanity-Check With Small $n$:** Plug $n = 2$: $e^{-2}(1 + 2 + 2) = 5e^{-2} \\approx 0.677$, and for $n = 10$ it drops to $\\approx 0.583$ — clearly descending toward $0.5$ and immediately killing distractors $0$ and $1$!',
        '**Timed-Exam Shortcut:** Any i.i.d. sum $S_n$ (like $\\text{Poisson}(n)$ or $\\text{Binomial}(n, p)$) summed up to its exact mean converges by CLT to $\\Phi(0) = 0.5$.',
      ],
      directShortcutUsed: 'Poisson($n$) CDF at its mean $\\to \\Phi(0) = 0.5$ via CLT.',
    },
    {
      id: 'q-2-5',
      tier: 'tricky',
      sourceLabel: 'IITM-Style Tricky MSQ',
      marks: 2,
      type: 'MSQ',
      stem: 'Which of the following limits exist as finite real numbers?',
      options: [
        {
          id: 'A',
          text: '$\\lim_{x \\to 0} x^2 \\cos\\!\\left(\\frac{1}{x^2}\\right)$',
          whyTrueOrFalse: 'Since $-1 \\le \\cos(1/x^2) \\le 1$, $-x^2 \\le x^2\\cos(1/x^2) \\le x^2 \\to 0$ by Squeeze Theorem. Exists ($= 0$)!',
        },
        {
          id: 'B',
          text: '$\\lim_{x \\to \\infty} \\frac{x + \\cos x}{x - \\sin x}$',
          whyTrueOrFalse: 'Divide top and bottom by $x$: $\\frac{1 + (\\cos x)/x}{1 - (\\sin x)/x} \\to \\frac{1+0}{1-0} = 1$! (Notice L’Hôpital would fail/oscillate here, which is the MSQ trap!)',
        },
        {
          id: 'C',
          text: '$\\lim_{x \\to 0} \\frac{|x|}{x}$',
          whyTrueOrFalse: 'LHL $= -1 \\neq$ RHL $= +1$. Does NOT exist!',
        },
        {
          id: 'D',
          text: '$\\lim_{x \\to 1} \\lfloor x \\rfloor$, where $\\lfloor x \\rfloor$ denotes the greatest integer $\\le x$',
          whyTrueOrFalse: 'For $x = 0.999$, $\\lfloor x \\rfloor = 0$ (LHL $= 0$), whereas for $x = 1.001$, $\\lfloor x \\rfloor = 1$ (RHL $= 1$). Jump at every integer — does NOT exist!',
        },
      ],
      correctOptions: ['A', 'B'],
      triggerHint: 'Take your time with Option B — resist L’Hôpital and simply divide top and bottom by $x$ instead! For Option D, compare $x = 0.999$ against $x = 1.001$ inside $\\lfloor x \\rfloor$.',
      intuitiveSolution: [
        '1. **Option A:** Bounded oscillation $\\times$ vanishing $x^2 \\to 0$ by Squeeze Theorem.',
        '2. **Option B:** Dividing numerator & denominator by $x$ gives $\\frac{1 + \\cos(x)/x}{1 - \\sin(x)/x} \\to 1$ cleanly (whereas L’Hôpital gives $\\frac{1 - \\sin x}{1 - \\cos x}$, which blows up infinitely often!).',
        '3. **Options C & D:** Both suffer jump discontinuities where LHL $\\neq$ RHL.',
      ],
      directShortcutUsed: 'Squeeze theorem + dominant-term division (avoiding L’Hôpital oscillation trap).',
    },
    {
      id: 'q-2-6',
      tier: 'tricky',
      sourceLabel: 'IITM-Style 1^∞ NAT',
      marks: 2,
      type: 'NAT',
      stem: 'Compute $\\ln(L)$, where $$L = \\lim_{x \\to 0} \\left(1 + 3x + 5x^2\\right)^{2/x}$$',
      natAnswer: { min: 5.99, max: 6.01, exactDisplay: '6' },
      triggerHint: 'Read the question carefully — it asks for $\\ln(L)$, not $L$! By our $1^\\infty$ shortcut, $\\ln(L)$ is simply $\\lim_{x\\to 0} v(x)(u(x) - 1)$.',
      intuitiveSolution: [
        '1. Base $u(x) = 1 + 3x + 5x^2 \\to 1$ and exponent $v(x) = 2/x \\to \\infty$ ($1^\\infty$ form).',
        '2. $\\ln(L) = \\lim_{x \\to 0} \\frac{2}{x} \\cdot (3x + 5x^2) = \\lim_{x \\to 0} (6 + 10x) = 6$. (Higher-order $5x^2$ vanishes completely!)',
      ],
      directShortcutUsed: '$\\ln(\\lim u^v) = \\lim v(u - 1) = 6$.',
    },
    {
      id: 'q-2-7',
      tier: 'tricky',
      sourceLabel: 'IITM-Style Cube-Root NAT',
      marks: 2,
      type: 'NAT',
      stem: 'Evaluate the limit: $$\\lim_{t \\to +\\infty} \\left(\\sqrt[3]{t^3 + 6t^2 + 10t} - t\\right)$$',
      natAnswer: { min: 1.99, max: 2.01, exactDisplay: '2' },
      triggerHint: 'Try factoring $t$ out of the cube root to see $t(1 + \\frac{6}{t} + \\frac{10}{t^2})^{1/3} - t$, or jump straight to our $n$-th root rule $\\frac{a}{n}$ with $a = 6$ and $n = 3$!',
      intuitiveSolution: [
        '1. Factor out $t$: $t\\left[\\left(1 + \\frac{6}{t} + \\frac{10}{t^2}\\right)^{1/3} - 1\\right]$.',
        '2. For small $u = \\frac{6}{t} + \\frac{10}{t^2}$, $(1 + u)^{1/3} \\approx 1 + \\frac{1}{3}u = 1 + \\frac{2}{t} + O(t^{-2})$.',
        '3. Multiply by $t$: $t \\cdot \\frac{2}{t} + O(t^{-1}) \\to 2$.',
      ],
      directShortcutUsed: '$\\lim_{t\\to+\\infty}(\\sqrt[n]{t^n + a t^{n-1} + \\dots} - t) = \\frac{a}{n} = \\frac{6}{3} = 2$.',
    },
  ],
}
