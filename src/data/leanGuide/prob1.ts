import type { LeanQuestionGuide } from './types'

/**
 * Probability Part 1 & 2 (Modules 2 & 3) Lean Guides — covers all 22 `tier: 'pyq'`
 * questions across `src/data/modules/module2.ts` (10) and `module3.ts` (12).
 */
export const PROB1_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // MODULE 2 — CHAPTER 1 (Counting, Stars-and-Bars, Involutions)
  // =========================================================================

  // 1. GATE DA 2026 · Q.19 (m2-c1-q3)
  'm2-c1-q3': {
    questionId: 'm2-c1-q3',
    questionBreakdown: [
      {
        piece: 'the set $\\{1, 2, \\dots, 2026\\}$',
        meaning:
          'A pool of $n = 2026$ consecutive integers — split evenly into **$1013$ odd** numbers ($1, 3, \\dots, 2025$) and **$1013$ even** numbers ($2, 4, \\dots, 2026$).',
        unpackNodeIds: ['set-notation'],
      },
      {
        piece: 'A non-empty subset is chosen uniformly at random',
        meaning:
          'Every subset of $S$ EXCEPT the empty set $\\emptyset$ has the exact same chance of being picked — so the sample space has size $|\\Omega| = 2^{2026} - 1$ (NOT $2^{2026}$!).',
        unpackNodeIds: ['p1-sample-space', 'p1-subsets'],
      },
      {
        piece: 'product of the elements in the chosen subset is even',
        meaning:
          'Multiply every number inside your picked subset together. The result is **even** if and only if **at least one** picked number is even — equivalently, it is **NOT** made purely of odd numbers!',
        unpackNodeIds: ['p1-complement'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the fraction of all $2^{2026} - 1$ non-empty subsets of $\\{1, 2, \\dots, 2026\\}$ that contain **at least one even number** (making their product even).',
    requirements: [
      {
        id: 'm2-c1-q3-req-1',
        label: '1. Non-Empty Subset Count ($2^n - 1$, Never $2^n$)',
        whatYouNeed:
          'Each of the $2026$ numbers independently toggles IN or OUT ($2^{2026}$ subsets total). Dropping the forbidden empty set $\\emptyset$ gives $|\\Omega| = 2^{2026} - 1$ equally likely outcomes.',
        formulaLatex: '|\\Omega| = 2^{2026} - 1',
        tinyExample:
          'On $\\{1, 2\\}$ ($n=2$): total subsets $= 4$, non-empty subsets $= 2^2 - 1 = 3$ ($\\{1\\}, \\{2\\}, \\{1,2\\}$).',
        prereqNodeIds: ['p1-subsets', 'p1-sample-space', 'p1-counting'],
      },
      {
        id: 'm2-c1-q3-req-2',
        label: '2. Flip "Even Product" to the All-Odd Complement',
        whatYouNeed:
          'A product of integers is **odd** if and only if **every single chosen element is odd**. There are $2026/2 = 1013$ odd numbers, giving $2^{1013} - 1$ non-empty all-odd subsets ($|E^c|$).',
        formulaLatex: '|E^c| = 2^{1013} - 1',
        tinyExample:
          'On $\\{1, 2, 3, 4\\}$, odd pool $= \\{1, 3\\}$ ($2$ items) $\\implies 2^2 - 1 = 3$ non-empty odd-product subsets.',
        prereqNodeIds: ['p1-complement', 'p1-subsets'],
      },
      {
        id: 'm2-c1-q3-req-3',
        label: '3. Subtract and Factor the Numerator Cleanly',
        whatYouNeed:
          'Subtract $|E^c|$ from $|\\Omega|$: the two $-1$ terms cancel in the numerator (while $-1$ stays in the denominator!), then factor out $2^{1013}$.',
        formulaLatex:
          'P(E) = \\frac{(2^{2026}-1) - (2^{1013}-1)}{2^{2026}-1} = \\frac{2^{2026} - 2^{1013}}{2^{2026}-1} = \\frac{2^{1013}(2^{1013}-1)}{2^{2026}-1}',
        tinyExample:
          'Plug $n=2$ ($n/2=1$) into the formula: $\\frac{2^1(2^1 - 1)}{2^2 - 1} = \\frac{2}{3}$, matching $\\{2\\}, \\{1,2\\}$ out of $3$ non-empty subsets!',
        prereqNodeIds: ['p1-sample-space', 'p1-complement'],
      },
    ],
    takeaways: [
      'Spot **"even product"** (or **"at least one..."**) and immediately flip to the complement **"all odd"** — direct counting would take $1013$ separate terms.',
      'Watch the **$-1$ trap**: "non-empty" subtracts $1$ from BOTH $|\\Omega|$ and $|E^c|$, so $-1$ cancels in the numerator yet **stays** in the denominator ($2^{2026}-1$, killing Option C!).',
      'Always sanity-check closed-form $n$-formulas on $n = 2$: $\\{1,2\\}$ must give $2/3$ instantly.',
    ],
  },

  // 2. GATE DA 2026 · Q.20 (m2-c1-q4)
  'm2-c1-q4': {
    questionId: 'm2-c1-q4',
    questionBreakdown: [
      {
        piece: 'non-negative integer solution $(n_1, n_2, n_3, n_4)$',
        meaning:
          'An ordered $4$-tuple of whole numbers where **zeros are allowed**: $n_1, n_2, n_3, n_4 \\in \\{0, 1, 2, \\dots\\}$ (so $n_i \\ge 0$).',
        unpackNodeIds: ['p1-stars-bars'],
      },
      {
        piece: '$n_1 + n_2 + n_3 + n_4 = 20$',
        meaning:
          'The $4$ numbers must add up to $20$ — just like distributing $n = 20$ identical stars into $k = 4$ distinct jars.',
        unpackNodeIds: ['p1-stars-bars', 'p1-combinations'],
      },
      {
        piece: 'selected uniformly at random',
        meaning:
          'Every valid non-negative $4$-tuple has equal chance, so $P(A) = \\dfrac{\\#\\text{strictly positive tuples}}{\\#\\text{non-negative tuples}}$.',
        unpackNodeIds: ['p1-sample-space'],
      },
      {
        piece: '$n_i > 0$ for every $i \\in \\{1, 2, 3, 4\\}$',
        meaning:
          'Since $n_i$ are integers, $n_i > 0$ means **$n_i \\ge 1$** — every single one of the $4$ variables must receive at least $1$ unit (no empty bins!).',
        unpackNodeIds: ['p1-stars-bars', 'set-notation'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the ratio of **strictly positive** integer solutions ($n_i \\ge 1$) to **all non-negative** integer solutions ($n_i \\ge 0$) of $n_1 + n_2 + n_3 + n_4 = 20$.',
    requirements: [
      {
        id: 'm2-c1-q4-req-1',
        label: '1. Stars-and-Bars for Non-Negative Solutions ($n_i \\ge 0$)',
        whatYouNeed:
          'Splitting $n = 20$ identical stars across $k = 4$ bins uses **$k - 1 = 3$ divider bars** (never $4$!). Placing $3$ bars among $20 + 3 = 23$ total slots gives the denominator $|\\Omega|$.',
        formulaLatex: '|\\Omega| = \\binom{n + k - 1}{k - 1} = \\binom{20 + 4 - 1}{4 - 1} = \\binom{23}{3}',
        tinyExample:
          'For $n_1 + n_2 = 2$ ($n=2, k=2$): $\\binom{2+2-1}{2-1} = \\binom{3}{1} = 3$ tuples: $(2,0), (1,1), (0,2)$.',
        prereqNodeIds: ['p1-stars-bars', 'p1-combinations'],
      },
      {
        id: 'm2-c1-q4-req-2',
        label: '2. Pre-Pay Shift for Strictly Positive Solutions ($n_i \\ge 1$)',
        whatYouNeed:
          'Substitute $m_i = n_i - 1 \\ge 0$ (hand $1$ star to each of the $4$ bins up front). The leftover sum is $m_1 + m_2 + m_3 + m_4 = 20 - 4 = 16$, which drops back into Stars-and-Bars with $k - 1 = 3$ bars.',
        formulaLatex: '|A| = \\binom{(20 - 4) + 4 - 1}{4 - 1} = \\binom{n - 1}{k - 1} = \\binom{19}{3}',
        tinyExample:
          'For $n_1 + n_2 = 2$ with $n_i \\ge 1$: $\\binom{2-1}{2-1} = \\binom{1}{1} = 1$ tuple: $(1,1)$.',
        prereqNodeIds: ['p1-stars-bars', 'p1-combinations'],
      },
      {
        id: 'm2-c1-q4-req-3',
        label: '3. Form the Uniform Probability Ratio',
        whatYouNeed:
          'Divide the favorable count $|A|$ by the sample space size $|\\Omega|$ — leave it in binomial-coefficient form to match the options directly.',
        formulaLatex: 'P(A) = \\frac{|A|}{|\\Omega|} = \\frac{\\binom{19}{3}}{\\binom{23}{3}}',
        tinyExample:
          'Check $n=2, k=2$: $\\frac{\\binom{1}{1}}{\\binom{3}{1}} = \\frac{1}{3}$, confirming $n-1$ vs. $n+k-1$ on top and $k-1$ on the bottom!',
        prereqNodeIds: ['p1-sample-space', 'p1-stars-bars'],
      },
    ],
    takeaways: [
      '$k$ bins ALWAYS need **$k - 1$** divider bars — for $4$ variables the bottom index MUST be **$3$**, instantly killing Option C ($\\binom{19}{4}/\\binom{23}{4}$).',
      'Memorize the instant uniform positive-tuple ratio: $\\dfrac{\\binom{n-1}{k-1}}{\\binom{n+k-1}{k-1}}$ for $\\sum_{i=1}^k n_i = n$.',
      'Any custom lower bound $n_i \\ge c_i$ just subtracts $\\sum c_i$ from $n$ before applying $\\binom{n\' + k - 1}{k - 1}$.',
    ],
  },

  // 3. GATE DA 2026 · Q.33 (m2-c1-q5)
  'm2-c1-q5': {
    questionId: 'm2-c1-q5',
    questionBreakdown: [
      {
        piece: 'How many bijections',
        meaning:
          'A **bijection** is a one-to-one, onto mapping — on a finite set of $4$ elements, it is simply a rearrangement (**permutation**), out of $4! = 24$ total.',
        unpackNodeIds: ['p1-bijection-cycles', 'p1-counting'],
      },
      {
        piece: '$f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4\\}$',
        meaning:
          'Every element in $\\{1, 2, 3, 4\\}$ gets sent to a unique partner in the exact same set $\\{1, 2, 3, 4\\}$, splitting all $4$ elements into non-overlapping closed loops (**disjoint cycles**).',
        unpackNodeIds: ['p1-bijection-cycles', 'set-notation'],
      },
      {
        piece: 'satisfy $f(f(n)) = n$ for every $n \\in \\{1, 2, 3, 4\\}$',
        meaning:
          'Applying $f$ **twice** sends every single number back to itself (an **involution**, $f = f^{-1}$): if $f(a) = b$, then $f(b)$ MUST equal $a$.',
        unpackNodeIds: ['p1-involutions', 'p1-bijection-cycles'],
      },
    ],
    whatWeAreSolvingFor:
      'Count how many permutations of $\\{1, 2, 3, 4\\}$ undo themselves in two steps (i.e., consist strictly of fixed points and mutual swap pairs).',
    requirements: [
      {
        id: 'm2-c1-q5-req-1',
        label: '1. Cycle Restriction: Only 1-Cycles (Fixed) and 2-Cycles (Swaps)',
        whatYouNeed:
          'If $f(f(a)) = a$, then either $f(a) = a$ (a fixed point, length $1$) or $a \\leftrightarrow b$ (a mutual swap, length $2$). Any $3$-cycle or $4$-cycle fails because two steps around a loop of length $\\ge 3$ never return to the start.',
        formulaLatex: 'f(f(n)) = n \\iff \\text{every cycle has length } 1 \\text{ or } 2',
        tinyExample:
          '$1 \\to 2 \\to 3 \\to 1$ fails since $f(f(1)) = 3 \\neq 1$; whereas $1 \\leftrightarrow 2,\\; 3 \\to 3,\\; 4 \\to 4$ passes!',
        prereqNodeIds: ['p1-bijection-cycles', 'p1-involutions'],
      },
      {
        id: 'm2-c1-q5-req-2',
        label: '2. Partition by Number of Swap Pairs ($k = 0, 1, 2$) — Divide by $k!$',
        whatYouNeed:
          'Count $k = 0$ swaps ($1$ identity), $k = 1$ swap ($\\binom{4}{2} = 6$), and $k = 2$ disjoint swaps: picking two pairs sequentially $\\binom{4}{2}\\binom{2}{2} = 6$ double-counts pair order, so **divide by $2!$** to get $3$.',
        formulaLatex: 'I_4 = 1 + \\binom{4}{2} + \\frac{1}{2!}\\binom{4}{2}\\binom{2}{2} = 1 + 6 + 3 = 10',
        tinyExample:
          'The $3$ two-pair swaps on $\\{1,2,3,4\\}$ are literally $(1\\,2)(3\\,4),\\; (1\\,3)(2\\,4),\\; (1\\,4)(2\\,3)$.',
        prereqNodeIds: ['p1-combinations', 'p1-involutions'],
      },
      {
        id: 'm2-c1-q5-req-3',
        label: '3. Cross-Check with the Fast Involution Recurrence',
        whatYouNeed:
          'Element $n$ either stays fixed ($I_{n-1}$ ways) or swaps with one of $n-1$ others ($(n-1)I_{n-2}$ ways). Stepping from $I_0 = 1, I_1 = 1$ verifies $I_4 = 10$ in 5 seconds.',
        formulaLatex: 'I_n = I_{n-1} + (n-1)I_{n-2} \\implies I_2 = 2,\\; I_3 = 4,\\; I_4 = 4 + 3(2) = 10',
        tinyExample:
          'Bonus check for $n = 5$: $I_5 = I_4 + 4I_3 = 10 + 16 = 26$.',
        prereqNodeIds: ['p1-involutions'],
      },
    ],
    takeaways: [
      '$f(f(n)) = n$ means **only fixed points and disjoint $2$-cycles** — never forget to include the identity ($0$ swaps) AND mixed fixed+swap maps!',
      'When forming $k$ unlabeled disjoint pairs via $\\binom{n}{2}\\binom{n-2}{2}\\cdots$, ALWAYS **divide by $k!$** to remove pair-selection order.',
      'Memorize the 1-line recurrence $I_n = I_{n-1} + (n-1)I_{n-2}$ ($1, 1, 2, 4, 10, 26$) — it checks your case count in 5 seconds.',
    ],
  },

  // =========================================================================
  // MODULE 2 — CHAPTER 2 (Axioms, Conditional Probability & Bayes' Theorem)
  // =========================================================================

  // 4. GATE DA 2024 · Q.12 (m2-c2-q2)
  'm2-c2-q2': {
    questionId: 'm2-c2-q2',
    questionBreakdown: [
      {
        piece: 'fair coin is tossed $3$ times independently',
        meaning:
          'There are $2^3 = 8$ equally likely $3$-toss outcomes ($\\text{HHH}, \\dots, \\text{TTT}$). Every outcome has total count $(\\text{Heads}) + (\\text{Tails}) = 3$.',
        unpackNodeIds: ['p1-sample-space', 'p1-indep'],
      },
      {
        piece: '$T$: at least $2$ heads; $S$: at least $2$ tails',
        meaning:
          '$T$ means $H \\in \\{2, 3\\}$ ($4$ outcomes, $P(T) = 1/2$). $S$ means $L \\in \\{2, 3\\}$ (equivalently $H \\in \\{0, 1\\}$, $4$ outcomes, $P(S) = 1/2$).',
        unpackNodeIds: ['p1-sample-space', 'set-notation'],
      },
      {
        piece: 'What is $P(T \\cap S)$?',
        meaning:
          '$\\cap$ means **BOTH happen at the same time**: find the probability that $3$ coin tosses simultaneously show $\\ge 2$ heads **AND** $\\ge 2$ tails.',
        unpackNodeIds: ['p1-mutually-exclusive', 'set-notation'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the probability that $3$ coin tosses produce at least $2$ heads AND at least $2$ tails at the same time.',
    requirements: [
      {
        id: 'm2-c2-q2-req-1',
        label: '1. Conservation of Tosses Forces $T \\cap S = \\emptyset$',
        whatYouNeed:
          'With only $3$ tosses, $H + L = 3$. Requiring BOTH $H \\ge 2$ and $L \\ge 2$ would demand $H + L \\ge 4$ — structurally impossible! So $T$ and $S$ are **mutually exclusive** ($T \\cap S = \\emptyset$).',
        formulaLatex: 'H \\ge 2 \\text{ and } L \\ge 2 \\implies H + L \\ge 4 > 3 \\implies T \\cap S = \\emptyset \\implies P(T \\cap S) = 0',
        tinyExample:
          'Explicit list: $T = \\{\\text{HHH, HHT, HTH, THH}\\}$ and $S = \\{\\text{HTT, THT, TTH, TTT}\\}$ share zero strings!',
        prereqNodeIds: ['p1-mutually-exclusive', 'p1-sample-space'],
      },
      {
        id: 'm2-c2-q2-req-2',
        label: '2. Dodge the "Independent Tosses $\\neq$ Independent Events" Trap',
        whatYouNeed:
          'Even though the **individual coin tosses** are independent, two **events** built from those tosses can be completely dependent! Never blindly multiply $P(T)P(S) = \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}$ (Option B trap).',
        formulaLatex: 'P(T \\cap S) = 0 \\neq \\frac{1}{4} = P(T)\\,P(S)',
        tinyExample:
          'Here $S = T^c$: knowing $T$ happened guarantees $S$ did NOT happen ($P(S \\mid T) = 0 \\neq 1/2$).',
        prereqNodeIds: ['p1-indep', 'p1-mutually-exclusive'],
      },
    ],
    takeaways: [
      'Always check whether two events can **physically co-occur** ($A \\cap B = \\emptyset$?) before touching any multiplication formula.',
      '**"Independent trials"** does NOT mean arbitrary events built on those trials are independent — $T$ and $S$ here are exact complements ($S = T^c$).',
      'Two positive-probability mutually exclusive events are ALWAYS **dependent** (never independent!).',
    ],
  },

  // 5. GATE DA 2024 · Q.58 (m2-c2-q3)
  'm2-c2-q3': {
    questionId: 'm2-c2-q3',
    questionBreakdown: [
      {
        piece: '$P(\\bar{T}) = 0.6$',
        meaning:
          '$\\bar{T}$ is the complement ("NOT $T$"). Since $T$ and $\\bar{T}$ cover $100\\%$ of outcomes, this immediately hands you the missing prior $P(T) = 1 - 0.6 = 0.4$.',
        unpackNodeIds: ['p1-complement'],
      },
      {
        piece: '$P(S \\mid T) = 0.3$ and $P(S \\mid \\bar{T}) = 0.6$',
        meaning:
          'These are the **forward conditional probabilities** of observing $S$ in each of the two mutually exclusive worlds ($T$ vs. $\\bar{T}$).',
        unpackNodeIds: ['p1-cond-prob'],
      },
      {
        piece: 'compute $P(T \\mid S)$',
        meaning:
          'We need the **reversed** conditional probability: given that $S$ actually happened, what is the probability we came from branch $T$?',
        unpackNodeIds: ['p1-bayes', 'p1-total-prob'],
      },
    ],
    whatWeAreSolvingFor:
      'Reverse the conditioning direction using Bayes’ Theorem to compute the posterior $P(T \\mid S)$ from the prior $P(\\bar{T})$ and forward likelihoods $P(S \\mid T), P(S \\mid \\bar{T})$.',
    requirements: [
      {
        id: 'm2-c2-q3-req-1',
        label: '1. Recover the Missing Prior via the Complement Rule',
        whatYouNeed:
          'Before writing Bayes’ formula, compute $P(T) = 1 - P(\\bar{T}) = 1 - 0.6 = 0.4$ so both halves of the partition $\\{T, \\bar{T}\\}$ have known priors.',
        formulaLatex: 'P(T) = 1 - P(\\bar{T}) = 1 - 0.6 = 0.4',
        tinyExample:
          'Quick check: $P(T) + P(\\bar{T}) = 0.4 + 0.6 = 1.0$.',
        prereqNodeIds: ['p1-complement'],
      },
      {
        id: 'm2-c2-q3-req-2',
        label: '2. Compute Both Joint Branch Weights & Total Probability $P(S)$',
        whatYouNeed:
          'Multiply each prior by its $S$-likelihood to get the two disjoint ways $S$ can occur, then sum them via the Law of Total Probability.',
        formulaLatex: 'P(S) = P(S\\mid T)P(T) + P(S\\mid \\bar{T})P(\\bar{T}) = (0.3)(0.4) + (0.6)(0.6) = 0.12 + 0.36 = 0.48',
        tinyExample:
          'Out of $100$ trials: $40$ land in $T$ ($12$ give $S$) and $60$ land in $\\bar{T}$ ($36$ give $S$), so $48$ give $S$ total.',
        prereqNodeIds: ['p1-total-prob', 'p1-cond-prob'],
      },
      {
        id: 'm2-c2-q3-req-3',
        label: '3. Divide Target Branch by Total $P(S)$ (Bayes’ Theorem)',
        whatYouNeed:
          'Divide the $T$-branch joint weight $P(T \\cap S) = 0.12$ by the total probability $P(S) = 0.48$.',
        formulaLatex: 'P(T \\mid S) = \\frac{P(T \\cap S)}{P(S)} = \\frac{0.12}{0.48} = \\frac{1}{4} = 0.25',
        tinyExample:
          'Sanity direction check: $S$ is half as likely under $T$ ($0.3$) as under $\\bar{T}$ ($0.6$), so $P(T \\mid S) = 0.25$ must drop below prior $0.4$!',
        prereqNodeIds: ['p1-bayes', 'p1-cond-prob'],
      },
    ],
    takeaways: [
      'Given $P(S \\mid T)$ and asked for $P(T \\mid S)$ is the unmistakable **Bayes’ Theorem** direction-flip cue.',
      'Fastest exam workflow: compute unnormalized branch weights $(w_1, w_2) = (0.12, 0.36)$, then take $\\dfrac{w_1}{w_1 + w_2} = \\dfrac{12}{48} = 0.25$.',
      'Always sanity-check the update direction: if $S$ favors $\\bar{T}$ over $T$, then $P(T \\mid S)$ MUST be smaller than the prior $P(T)$.',
    ],
  },

  // 6. GATE DA 2025 · Q.35 (m2-c2-q4)
  'm2-c2-q4': {
    questionId: 'm2-c2-q4',
    questionBreakdown: [
      {
        piece: 'two-class Naive Bayes classifier',
        meaning:
          'A Bayes / MAP classifier that computes posterior probabilities $P(C_1 \\mid x)$ and $P(C_2 \\mid x)$ and **predicts whichever class has the larger posterior**.',
        unpackNodeIds: ['p1-map-error', 'p1-bayes'],
      },
      {
        piece: 'class priors $P(C_1) = 1/3,\\; P(C_2) = 2/3$',
        meaning:
          'Before seeing $x$, the baseline chances of the two classes are $1/3$ and $2/3$ (summing to $1$).',
        unpackNodeIds: ['p1-sample-space'],
      },
      {
        piece: 'class-conditional likelihoods $P(x \\mid C_1) = 3/4,\\; P(x \\mid C_2) = 1/4$',
        meaning:
          'How likely observation $x$ is to appear if the true class is $C_1$ ($3/4$) versus if the true class is $C_2$ ($1/4$).',
        unpackNodeIds: ['p1-cond-prob'],
      },
      {
        piece: 'posterior probability of misclassifying $x$',
        meaning:
          'Once the classifier predicts the winning class, an **error** happens if the true class is the *other* class — so we want the **SMALLER** of the two posteriors, $\\min(P(C_1 \\mid x),\\, P(C_2 \\mid x))$!',
        unpackNodeIds: ['p1-map-error', 'p1-complement'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute both class posteriors $P(C_1 \\mid x)$ and $P(C_2 \\mid x)$ via Bayes’ Theorem, and report the **smaller** posterior as the Bayes misclassification error at $x$.',
    requirements: [
      {
        id: 'm2-c2-q4-req-1',
        label: '1. Compute Joint Weights $w_i = P(C_i)\\,P(x \\mid C_i)$ & Normalize',
        whatYouNeed:
          'Multiply each prior by its class-conditional likelihood, then divide by their sum $P(x) = w_1 + w_2$ to obtain exact posteriors.',
        formulaLatex:
          'w_1 = \\frac{1}{3}\\cdot\\frac{3}{4} = \\frac{3}{12}, \\quad w_2 = \\frac{2}{3}\\cdot\\frac{1}{4} = \\frac{2}{12} \\implies P(C_1\\mid x) = \\frac{3}{5} = 0.60,\\; P(C_2\\mid x) = \\frac{2}{5} = 0.40',
        tinyExample:
          'Drop the shared denominator $12$ to see ratio $3 : 2$ immediately: posteriors are $\\frac{3}{3+2} = 0.60$ and $\\frac{2}{3+2} = 0.40$!',
        prereqNodeIds: ['p1-bayes', 'p1-total-prob', 'p1-cond-prob'],
      },
      {
        id: 'm2-c2-q4-req-2',
        label: '2. 2-Class MAP Error Formula: Pick $\\min$, Not $\\max$!',
        whatYouNeed:
          'Since $P(C_1 \\mid x) = 0.60 > 0.40$, the classifier predicts $C_1$. It misclassifies $x$ exactly when the true class is $C_2$, giving $P(\\text{error} \\mid x) = 1 - 0.60 = 0.40$.',
        formulaLatex:
          'P(\\text{error} \\mid x) = 1 - \\max\\big(P(C_1\\mid x), P(C_2\\mid x)\\big) = \\min\\big(P(C_1\\mid x), P(C_2\\mid x)\\big) = 0.40',
        tinyExample:
          'If posteriors were $(0.85, 0.15)$, the classifier predicts class 1 and is wrong $15\\%$ of the time ($0.15$).',
        prereqNodeIds: ['p1-map-error', 'p1-complement'],
      },
    ],
    takeaways: [
      'For any 2-class Bayes/Naive Bayes classifier, **posterior misclassification error** $= \\dfrac{\\min(w_1, w_2)}{w_1 + w_2}$ where $w_i = P(C_i)P(x \\mid C_i)$.',
      'Sanity bound: 2-class Bayes error at $x$ MUST be **$\\le 0.50$** — if you get $0.60$, you accidentally reported the winning posterior instead of the error!',
      'Drop common denominators in $w_1 : w_2$ ($\\frac{3}{12} : \\frac{2}{12} = 3 : 2$) to finish the arithmetic cleanly without messy fractions.',
    ],
  },

  // 7. GATE DA 2026 · Q.57 (m2-c2-q5)
  'm2-c2-q5': {
    questionId: 'm2-c2-q5',
    questionBreakdown: [
      {
        piece: 'prevalence of Disease $D$ is $30\\%$',
        meaning:
          'Prior probability of having the disease: $P(D) = 0.30$ — which immediately fixes the healthy prior $P(\\bar{D}) = 1 - 0.30 = 0.70$.',
        unpackNodeIds: ['p1-complement', 'p1-sample-space'],
      },
      {
        piece: 'sensitivity (true positive rate) of $80\\%$',
        meaning:
          'Given a person **has** $D$, the test returns positive ($+$) $80\\%$ of the time: $P(+ \\mid D) = 0.80$.',
        unpackNodeIds: ['p1-cond-prob'],
      },
      {
        piece: 'false positive rate of $10\\%$',
        meaning:
          'Given a person is **healthy** ($\\bar{D}$), the test wrongly returns positive ($+$) $10\\%$ of the time: $P(+ \\mid \\bar{D}) = 0.10$.',
        unpackNodeIds: ['p1-cond-prob', 'p1-complement'],
      },
      {
        piece: 'tests positive, probability they actually have $D$',
        meaning:
          'Reverse conditional probability (**Positive Predictive Value**): find $P(D \\mid +)$.',
        unpackNodeIds: ['p1-bayes', 'p1-total-prob'],
      },
    ],
    whatWeAreSolvingFor:
      'Translate medical test rates (prevalence, sensitivity, FPR) into probabilities and apply Bayes’ Theorem to find $P(D \\mid +)$.',
    requirements: [
      {
        id: 'm2-c2-q5-req-1',
        label: '1. Decode Medical Rates Into Exact Conditional Probabilities',
        whatYouNeed:
          'Map the 3 numbers cleanly: $P(D) = 0.30$ ($\\implies P(\\bar{D}) = 0.70$), Sensitivity $= P(+ \\mid D) = 0.80$, and FPR $= P(+ \\mid \\bar{D}) = 0.10$. (Note: FPR is ALREADY $P(+ \\mid \\bar{D})$; do NOT subtract it from $1$!)',
        formulaLatex: 'P(D) = 0.30,\\; P(\\bar{D}) = 0.70,\\; P(+ \\mid D) = 0.80,\\; P(+ \\mid \\bar{D}) = 0.10',
        tinyExample:
          'Watch out: if a question instead gives **specificity** $= 90\\%$, THEN $P(+ \\mid \\bar{D}) = 1 - 0.90 = 0.10$. Here FPR is given directly!',
        prereqNodeIds: ['p1-cond-prob', 'p1-complement'],
      },
      {
        id: 'm2-c2-q5-req-2',
        label: '2. Compute True-Positive & False-Positive Shares and Apply Bayes’ Theorem',
        whatYouNeed:
          'Compute $P(D \\cap +) = 0.30 \\times 0.80 = 0.24$ and $P(\\bar{D} \\cap +) = 0.70 \\times 0.10 = 0.07$. Total positives $P(+) = 0.24 + 0.07 = 0.31$; divide to get $P(D \\mid +)$.',
        formulaLatex:
          'P(D \\mid +) = \\frac{P(+\\mid D)P(D)}{P(+\\mid D)P(D) + P(+\\mid \\bar{D})P(\\bar{D})} = \\frac{0.24}{0.24 + 0.07} = \\frac{24}{31} \\approx 0.77',
        tinyExample:
          '100-person mental grid: $30$ sick ($24$ test $+$) and $70$ healthy ($7$ test $+$) $\\implies \\frac{24}{24 + 7} = \\frac{24}{31} \\approx 0.774$.',
        prereqNodeIds: ['p1-bayes', 'p1-total-prob'],
      },
    ],
    takeaways: [
      'Lock in the medical dictionary: **Prevalence** $= P(D)$, **Sensitivity (TPR)** $= P(+ \\mid D)$, **FPR** $= P(+ \\mid \\bar{D}) = 1 - \\text{Specificity}$, **PPV** $= P(D \\mid +)$.',
      'Use a **100-person (or 1,000-person) population grid** to dodge decimal errors: $24$ true positives vs. $7$ false positives $\\implies 24/31 \\approx 0.77$.',
      'Check against the base-rate fallacy: $P(D \\mid +)$ is NOT equal to sensitivity ($0.80$) — false positives among the large healthy group pull it down to $0.77$.',
    ],
  },

  // =========================================================================
  // MODULE 2 — CHAPTER 3 (Independence, Conditional Independence & Bay Nets)
  // =========================================================================

  // 8. GATE DA 2025 · Q.45 (m2-c3-q2)
  'm2-c3-q2': {
    questionId: 'm2-c3-q2',
    questionBreakdown: [
      {
        piece: 'A fair $6$-sided die',
        meaning:
          'All $6$ faces $\\{1, 2, 3, 4, 5, 6\\}$ are equally likely: on any single roll, $P(\\text{face } 1) = 1/6$ and $P(\\text{not } 1) = 5/6$.',
        unpackNodeIds: ['p1-sample-space', 'p1-complement'],
      },
      {
        piece: 'rolled $100$ times independently',
        meaning:
          'Outcomes on different rolls do not affect each other, so the joint probability of $100$ roll events simply **multiplies** across all $100$ rolls.',
        unpackNodeIds: ['p1-indep'],
      },
      {
        piece: 'probability that at least one roll shows the face $1$',
        meaning:
          'We want $P\\left(\\bigcup_{i=1}^{100} A_i\\right)$ where $A_i = \\{\\text{roll } i \\text{ is } 1\\}$ — a huge union that collapses to one term when flipped to its complement!',
        unpackNodeIds: ['p1-complement', 'p1-demorgan'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the probability of getting **at least one** face $1$ across $100$ independent fair die rolls by subtracting the all-failure probability from $1$.',
    requirements: [
      {
        id: 'm2-c3-q2-req-1',
        label: '1. Flip "At Least One" to "None at All" via De Morgan’s Law',
        whatYouNeed:
          'The opposite of "at least one roll is $1$" is "**every single one** of the $100$ rolls is NOT $1$" (lands in $\\{2,3,4,5,6\\}$).',
        formulaLatex: 'E = \\bigcup_{i=1}^{100} A_i \\implies E^c = \\bigcap_{i=1}^{100} A_i^c',
        tinyExample:
          'For $n = 2$ rolls: "at least one $1$" is the exact complement of "roll 1 $\\neq 1$ AND roll 2 $\\neq 1$."',
        prereqNodeIds: ['p1-demorgan', 'p1-complement'],
      },
      {
        id: 'm2-c3-q2-req-2',
        label: '2. Multiply Independent Complements and Subtract from $1$',
        whatYouNeed:
          'Since the $100$ rolls are mutually independent, their complements $A_1^c, \\dots, A_{100}^c$ (each with probability $5/6$) multiply directly; subtract from $1$.',
        formulaLatex:
          'P(E) = 1 - P(E^c) = 1 - \\prod_{i=1}^{100} P(A_i^c) = 1 - \\left(\\frac{5}{6}\\right)^{100}',
        tinyExample:
          'Plug $n = 1$ to test all options: $1 - (5/6)^1 = 1/6$ (exact!), instantly killing $(5/6)^1$ and $1 - (1/6)^1$!',
        prereqNodeIds: ['p1-indep', 'p1-complement'],
      },
    ],
    takeaways: [
      'Memorize the golden independent-trials identity: $P(\\text{at least one hit in } n \\text{ trials}) = 1 - (1 - p)^n$.',
      'Beware the $1 - p^n$ distractor (Option B): $1 - (1/6)^{100}$ is the chance that **NOT ALL** $100$ rolls are $1$s, NOT "at least one $1$."',
      'Always plug $n = 1$ into multiple-choice expressions — it filters wrong options in 3 seconds!',
    ],
  },

  // 9. GATE DA 2026 · Q.64 (m2-c3-q3)
  'm2-c3-q3': {
    questionId: 'm2-c3-q3',
    questionBreakdown: [
      {
        piece: 'Every entry of a $5 \\times 5$ matrix is filled independently',
        meaning:
          'All $25$ cells $A_{i,j}$ are mutually independent — so any two **disjoint** collections of cells are completely independent of each other.',
        unpackNodeIds: ['p1-indep'],
      },
      {
        piece: 'with a $\\text{Bernoulli}(0.5)$ random variable',
        meaning:
          'Each cell takes value $1$ with probability $0.5$ or $0$ with probability $0.5$, so the sum of any $m$ disjoint cells follows $\\text{Binomial}(m, 0.5)$.',
        unpackNodeIds: ['p1-bernoulli', 'p1-binomial'],
      },
      {
        piece: 'sum of entries in Row $2$ equals $3$ AND sum of entries in Column $3$ equals $3$',
        meaning:
          'Row $2$ ($5$ cells) and Column $3$ ($5$ cells) **cross at one shared cell $A_{2,3}$**! Because they overlap at $A_{2,3}$, their sums $R_2$ and $C_3$ are **NOT independent**.',
        unpackNodeIds: ['p1-cond-indep', 'p1-total-prob'],
      },
    ],
    whatWeAreSolvingFor:
      'Find $P(R_2 = 3 \\text{ AND } C_3 = 3)$ by conditioning on the single shared intersection cell $A_{2,3} \\in \\{0, 1\\}$ so the remaining $4$ row cells and $4$ column cells become independent Binomials.',
    requirements: [
      {
        id: 'm2-c3-q3-req-1',
        label: '1. Condition on the Overlapping Hinge Cell $A_{2,3} \\in \\{0, 1\\}$',
        whatYouNeed:
          'Write $R_2 = A_{2,3} + R_2\'$ and $C_3 = A_{2,3} + C_3\'$, where $R_2\'$ and $C_3\'$ sum the **other $4$ cells** of Row 2 and Col 3. Once $A_{2,3}$ is fixed, $R_2\'$ and $C_3\'$ touch disjoint cells and are **independent $\\text{Bin}(4, 0.5)$**!',
        formulaLatex:
          'P(R_2=3, C_3=3) = \\frac{1}{2}P(R_2\'=2)P(C_3\'=2) + \\frac{1}{2}P(R_2\'=3)P(C_3\'=3)',
        tinyExample:
          'If $A_{2,3} = 1$, both Row 2 and Col 3 already have $1$, so each needs $3 - 1 = 2$ more ones in its $4$ remaining cells!',
        prereqNodeIds: ['p1-total-prob', 'p1-cond-indep'],
      },
      {
        id: 'm2-c3-q3-req-2',
        label: '2. Compute the Two $\\text{Bin}(4, 0.5)$ Probabilities and Combine',
        whatYouNeed:
          'For $\\text{Bin}(4, 0.5)$: $P(X = 2) = \\binom{4}{2}/2^4 = 6/16 = 3/8$ and $P(X = 3) = \\binom{4}{3}/2^4 = 4/16 = 1/4$. Plug both into the two-case Total Probability sum.',
        formulaLatex:
          'P = \\frac{1}{2}\\left(\\frac{3}{8}\\right)^2 + \\frac{1}{2}\\left(\\frac{1}{4}\\right)^2 = \\frac{9}{128} + \\frac{4}{128} = \\frac{13}{128} = 0.1015625 \\approx 0.10',
        tinyExample:
          'Compare against the naive wrong independent product $\\left(\\frac{10}{32}\\right)^2 = \\frac{100}{1024} \\approx 0.0977$ vs. exact $\\frac{104}{1024} \\approx 0.1016$!',
        prereqNodeIds: ['p1-binomial', 'p1-total-prob'],
      },
    ],
    takeaways: [
      'Never multiply $P(R_2 = 3)P(C_3 = 3)$ directly — any two sums sharing a cell are **correlated** (here positively, pushing $0.0977$ up to $0.1016$).',
      'Whenever two counts share $1$ overlapping variable, **condition on that hinge variable** via Total Probability — conditional independence returns immediately!',
      'Double-check your remaining trial count: removing the hinge cell reduces each $\\text{Bin}(5, 0.5)$ to $\\text{Bin}(4, 0.5)$ with target reduced by $1$ when $A_{2,3} = 1$.',
    ],
  },

  // 10. GATE DA 2024 · Q.24 (m2-c3-q4)
  'm2-c3-q4': {
    questionId: 'm2-c3-q4',
    questionBreakdown: [
      {
        piece: '$P(U,V,W,X,Y) = P(U)P(V)P(W \\mid U,V)P(X \\mid W)P(Y \\mid W)$',
        meaning:
          'A Bayesian Network factorization! Read each factor $P(\\text{child} \\mid \\text{parents})$ as directed arrows: $U \\to W \\leftarrow V$ (two independent roots feeding into $W$), and $X \\leftarrow W \\to Y$ ($W$ branching out to $X$ and $Y$).',
        unpackNodeIds: ['p1-bayes-net-collider', 'p1-cond-prob'],
      },
      {
        piece: '$U \\perp V$, $X \\perp Y \\mid W$, $U \\perp V \\mid W$, $X \\perp U \\mid W$',
        meaning:
          '$A \\perp B$ means marginally independent; $A \\perp B \\mid W$ means conditionally independent **once $W$ is observed**.',
        unpackNodeIds: ['p1-indep', 'p1-cond-indep'],
      },
      {
        piece: 'Which ... is FALSE?',
        meaning:
          'Careful — **three** of the four statements are guaranteed TRUE by the factorization; we must pick the **one** statement that fails!',
        unpackNodeIds: ['p1-bayes-net-collider'],
      },
    ],
    whatWeAreSolvingFor:
      'Draw the DAG from the given joint factorization and identify which of the 4 independence claims is **FALSE** (specifically, conditioning on the collider $W$ opens dependence between its parents $U$ and $V$).',
    requirements: [
      {
        id: 'm2-c3-q4-req-1',
        label: '1. Verify Marginal Independence $U \\perp V$ and Blocked Paths Given $W$',
        whatYouNeed:
          'Summing out $X, Y, W$ leaves $P(U, V) = P(U)P(V)$ ($U \\perp V$ is TRUE). Conditioning on $W$ blocks both the fork $X \\leftarrow W \\to Y$ ($X \\perp Y \\mid W$ TRUE) and the chain $U \\to W \\to X$ ($X \\perp U \\mid W$ TRUE).',
        formulaLatex:
          'P(X, Y \\mid W) = P(X \\mid W)P(Y \\mid W), \\qquad P(X, U \\mid W) = P(U \\mid W)P(X \\mid W)',
        tinyExample:
          'Once $W$ is fixed, $P(X \\mid W)$ and $P(Y \\mid W)$ depend ONLY on $W$, so $X$ and $Y$ cannot talk to each other or to $U$!',
        prereqNodeIds: ['p1-bayes-net-collider', 'p1-cond-indep', 'p1-total-prob'],
      },
      {
        id: 'm2-c3-q4-req-2',
        label: '2. Collider Rule: Conditioning on Common Child $W$ Breaks $U \\perp V \\mid W$',
        whatYouNeed:
          'In $P(U, V \\mid W) = \\dfrac{P(U)P(V)P(W \\mid U, V)}{P(W)}$, the factor $P(W \\mid U, V)$ couples $U$ and $V$ together whenever $W$ is observed — so $U \\perp V \\mid W$ is **FALSE**!',
        formulaLatex: 'U \\to W \\leftarrow V \\quad\\text{(collider)} \\implies U \\perp V \\text{ TRUE, but } U \\perp V \\mid W \\text{ FALSE!}',
        tinyExample:
          'Counterexample: $U, V \\stackrel{\\text{iid}}{\\sim} \\text{Bernoulli}(0.5)$ and $W = U + V$. Given $W = 1$, learning $U = 1$ forces $V = 0$ (100% dependent!).',
        prereqNodeIds: ['p1-bayes-net-collider', 'p1-indep', 'p1-cond-indep'],
      },
    ],
    takeaways: [
      'Always convert $P(\\text{child} \\mid \\text{parents})$ straight into a quick DAG sketch — the **collider** ($U \\to W \\leftarrow V$) jumps out immediately!',
      'Memorize the 3-triple flip rule when conditioning on middle node $W$: **Chains** and **Forks** become **BLOCKED** (independent), while **Colliders** become **OPEN** (dependent!).',
      'Keep the 5-second counterexample $W = U + V$ ready to prove collider dependence on any Bayes-net question.',
    ],
  },

  // =========================================================================
  // MODULE 3 — CHAPTER 1 (Discrete RVs, PMF, Discrete CDF, Binomial, Poisson)
  // =========================================================================

  // 11. GATE DA 2024 · Q.11 (m3-c1-q3)
  'm3-c1-q3': {
    questionId: 'm3-c1-q3',
    questionBreakdown: [
      {
        piece: 'S1: Poisson random variable $X$ with parameter $\\lambda > 0$, mean equals variance',
        meaning:
          'Check whether $E[X] = \\text{Var}(X)$ always holds for $X \\sim \\text{Poisson}(\\lambda)$ with PMF $\\frac{e^{-\\lambda}\\lambda^k}{k!}$.',
        unpackNodeIds: ['p1-poisson', 'p1-expectation', 'p1-variance'],
      },
      {
        piece: 'S2: Standard Normal $Z \\sim \\mathcal{N}(0, 1)$, mean is $0$ and variance is $1$',
        meaning:
          'Check the defining parameters $(\\mu, \\sigma^2)$ of the Standard Normal distribution $\\mathcal{N}(0, 1)$.',
        unpackNodeIds: ['p1-normal', 'p1-expectation', 'p1-variance'],
      },
      {
        piece: 'Which of the following is TRUE?',
        meaning:
          'Evaluate S1 and S2 independently and pick the option matching their exact truth values.',
        unpackNodeIds: [],
      },
    ],
    whatWeAreSolvingFor:
      'Verify two foundational distribution moment facts: (S1) whether $\\text{Poisson}(\\lambda)$ has $E[X] = \\text{Var}(X) = \\lambda$, and (S2) whether $\\mathcal{N}(0, 1)$ has mean $0$ and variance $1$.',
    requirements: [
      {
        id: 'm3-c1-q3-req-1',
        label: '1. Poisson($\\lambda$) Canonical Moments: $E[X] = \\text{Var}(X) = \\lambda$',
        whatYouNeed:
          'From $P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$, $E[X] = \\lambda$ and $E[X(X-1)] = \\lambda^2 \\implies E[X^2] = \\lambda^2 + \\lambda \\implies \\text{Var}(X) = (\\lambda^2 + \\lambda) - \\lambda^2 = \\lambda$. Thus **S1 is TRUE**.',
        formulaLatex: 'X \\sim \\text{Poisson}(\\lambda) \\implies E[X] = \\lambda, \\quad \\text{Var}(X) = \\lambda',
        tinyExample:
          'If $\\lambda = 3$, then $E[X] = 3$, $\\text{Var}(X) = 3$, and $E[X^2] = 3 + 3^2 = 12$.',
        prereqNodeIds: ['p1-poisson', 'p1-expectation', 'p1-variance'],
      },
      {
        id: 'm3-c1-q3-req-2',
        label: '2. Standard Normal $\\mathcal{N}(0, 1)$ Canonical Moments: $\\mu = 0,\\; \\sigma^2 = 1$',
        whatYouNeed:
          'In $\\mathcal{N}(\\mu, \\sigma^2)$, the two parameters literally specify mean $\\mu$ and variance $\\sigma^2$. For $Z \\sim \\mathcal{N}(0, 1)$, odd symmetry gives $E[Z] = 0$ and integration by parts gives $\\text{Var}(Z) = E[Z^2] = 1$. Thus **S2 is TRUE**.',
        formulaLatex: 'Z \\sim \\mathcal{N}(0, 1) \\implies E[Z] = 0, \\quad \\text{Var}(Z) = 1',
        tinyExample:
          'Wait for the notation check: $\\mathcal{N}(0, 4)$ has variance $4$ (so standard deviation $\\sigma = 2$), while $\\mathcal{N}(0, 1)$ has variance $1$ and $\\sigma = 1$.',
        prereqNodeIds: ['p1-normal', 'p1-expectation', 'p1-variance'],
      },
    ],
    takeaways: [
      'Lock in the signature fingerprint of $\\text{Poisson}(\\lambda)$: **mean $=$ variance $= \\lambda$** (coming directly from $\\text{Bin}(n, p)$ as $p \\to 0$ so $np(1-p) \\to np = \\lambda$).',
      'Watch the converse MSQ trap: every Poisson has $E[X] = \\text{Var}(X)$, **yet** $E[X] = \\text{Var}(X)$ alone does NOT force $X$ to be Poisson!',
      'In GATE DA, $\\mathcal{N}(\\mu, \\sigma^2)$ always writes **variance $\\sigma^2$** as the second parameter — so Standard Normal $\\mathcal{N}(0, 1)$ has $\\mu = 0, \\sigma^2 = 1$.',
    ],
  },

  // 12. GATE DA 2025 · Q.61 (m3-c1-q4)
  'm3-c1-q4': {
    questionId: 'm3-c1-q4',
    questionBreakdown: [
      {
        piece: 'urn contains $5$ white balls and $10$ black balls',
        meaning:
          'Total balls $= 5 + 10 = 15$ (don’t forget to add both colors for the denominator!). Single-draw chance of black is $p = \\frac{10}{15} = \\frac{2}{3}$.',
        unpackNodeIds: ['p1-sample-space', 'p1-bernoulli'],
      },
      {
        piece: 'drawn uniformly at random and then **replaced** ... repeated $100$ times independently',
        meaning:
          '"With replacement" resets the urn after every draw, giving $n = 100$ i.i.d. $\\text{Bernoulli}(2/3)$ trials — so the total black count $S_{100} \\sim \\text{Binomial}(100,\\; 2/3)$.',
        unpackNodeIds: ['p1-binomial', 'p1-bernoulli'],
      },
      {
        piece: 'expected number of black balls drawn',
        meaning:
          'Compute the mean $E[S_{100}]$ and round to 2 decimal places.',
        unpackNodeIds: ['p1-expectation', 'p1-linearity-exp'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the expected number of black balls drawn in $100$ independent draws with replacement from an urn of $5$ white and $10$ black balls.',
    requirements: [
      {
        id: 'm3-c1-q4-req-1',
        label: '1. Single-Draw Success Probability ($p = 10/15 = 2/3$)',
        whatYouNeed:
          'For each draw $i$, let indicator $I_i = 1$ if black and $0$ if white. Since there are $5 + 10 = 15$ balls total, $p = P(I_i = 1) = \\frac{10}{15} = \\frac{2}{3}$, so $E[I_i] = \\frac{2}{3}$.',
        formulaLatex: 'p = \\frac{10}{5 + 10} = \\frac{10}{15} = \\frac{2}{3}',
        tinyExample:
          'Out of $3$ draws on average, $2$ are black and $1$ is white.',
        prereqNodeIds: ['p1-bernoulli', 'p1-sample-space'],
      },
      {
        id: 'm3-c1-q4-req-2',
        label: '2. Binomial Mean $E[S_n] = np$ via Linearity of Expectation',
        whatYouNeed:
          'Write $S_{100} = I_1 + \\dots + I_{100} \\sim \\text{Bin}(100, 2/3)$. By Linearity of Expectation, $E[S_{100}] = np = 100 \\times \\frac{2}{3} = \\frac{200}{3} \\approx 66.67$.',
        formulaLatex: 'E[S_{100}] = \\sum_{i=1}^{100} E[I_i] = n p = 100 \\times \\frac{2}{3} = \\frac{200}{3} \\approx 66.67',
        tinyExample:
          'For $n = 15$ draws with $p = 2/3$: $E[S_{15}] = 15 \\times \\frac{2}{3} = 10$ black balls.',
        prereqNodeIds: ['p1-binomial', 'p1-linearity-exp', 'p1-expectation'],
      },
    ],
    takeaways: [
      'Always add BOTH colors to get total urn size ($5 + 10 = 15$, NOT $10/5$!) before forming $p = \\frac{10}{15} = \\frac{2}{3}$.',
      '**"With replacement"** guarantees $S_n \\sim \\text{Bin}(n, p)$ with $E[S_n] = np$ and $\\text{Var}(S_n) = np(1-p)$.',
      'Bonus GATE insight: by Linearity of Expectation, $E[S_n] = np$ STILL holds even **without** replacement — only the *variance* shrinks!',
    ],
  },

  // 13. GATE DA 2026 · Q.54 (m3-c1-q5)
  'm3-c1-q5': {
    questionId: 'm3-c1-q5',
    questionBreakdown: [
      {
        piece: 'discrete RV taking finitely many values $x_1 < x_2 < \\dots < x_m$ with $P(X = x_i) > 0$',
        meaning:
          'All probability mass ($\\sum_{i=1}^m p_i = 1$) sits strictly on $m$ isolated points $x_1, \\dots, x_m$, with strictly positive weight $p_i > 0$ at every single $x_i$.',
        unpackNodeIds: ['p1-rv', 'p1-pmf'],
      },
      {
        piece: '$F(x) = P(X \\le x)$ be its CDF',
        meaning:
          'The running cumulative sum $F(x) = \\sum_{x_i \\le x} p_i$ — its graph is a right-continuous **staircase** that stays flat between support points and leaps upward at each $x_i$.',
        unpackNodeIds: ['p1-cdf', 'p1-discrete-cdf-jump'],
      },
      {
        piece: 'Which of the following statements MUST be true? (MSQ)',
        meaning:
          'Multiple-Select Question! Test all 4 properties: monotonicity (A), jump discontinuities at every $x_i$ (B), global continuity (C), and limits at $\\pm\\infty$ (D).',
        unpackNodeIds: ['p1-cdf', 'p1-discrete-cdf-jump'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify EVERY true property of a finite discrete random variable’s CDF $F(x) = P(X \\le x)$ among monotonicity, jump discontinuities, continuity, and limits at $\\pm\\infty$.',
    requirements: [
      {
        id: 'm3-c1-q5-req-1',
        label: '1. Universal CDF Axioms Lock In Options A and D',
        whatYouNeed:
          'For ANY random variable, $a < b \\implies \\{X \\le a\\} \\subseteq \\{X \\le b\\} \\implies F(a) \\le F(b)$ (non-decreasing: **A is TRUE**). Because $X \\in [x_1, x_m]$, $F(x) = 0$ for all $x < x_1$ and $F(x) = 1$ for all $x \\ge x_m$, so $\\lim_{x \\to -\\infty} F(x) = 0$ and $\\lim_{x \\to +\\infty} F(x) = 1$ (**D is TRUE**).',
        formulaLatex: 'a < b \\implies F(a) \\le F(b), \\qquad \\lim_{x \\to -\\infty} F(x) = 0, \\qquad \\lim_{x \\to +\\infty} F(x) = 1',
        tinyExample:
          'For $X \\in \\{0, 1\\}$ ($p_0 = p_1 = 0.5$): $F(x) = 0$ for $x < 0$, $0.5$ on $[0, 1)$, and $1$ for $x \\ge 1$ — non-decreasing from $0$ to $1$.',
        prereqNodeIds: ['p1-cdf', 'p1-rv'],
      },
      {
        id: 'm3-c1-q5-req-2',
        label: '2. Discrete Jump Formula Locks In Option B and Kills Option C',
        whatYouNeed:
          'Just to the left of $x_k$, $p_k$ is excluded ($F(x_k^-) = \\sum_{i<k} p_i$); right at $x_k$, $p_k$ is included ($F(x_k) = \\sum_{i \\le k} p_i$). The gap $F(x_k) - F(x_k^-) = P(X = x_k) > 0$ creates a **jump discontinuity** at every $x_k$ (**B is TRUE**, so $F$ is NOT continuous: **C is FALSE**).',
        formulaLatex: 'F(x_k) - F(x_k^-) = P(X = x_k) > 0 \\implies \\text{jump discontinuity at every } x_k',
        tinyExample:
          'Fair coin $X \\in \\{0, 1\\}$: $F(0^-) = 0 \\neq 0.5 = F(0)$ (jump at $0$) and $F(1^-) = 0.5 \\neq 1 = F(1)$ (jump at $1$).',
        prereqNodeIds: ['p1-discrete-cdf-jump', 'p1-cdf', 'p1-pmf'],
      },
    ],
    takeaways: [
      'Every CDF on Earth obeys 4 axioms: **non-decreasing**, **right-continuous**, $F(-\\infty) = 0$, and $F(+\\infty) = 1$.',
      'The discrete vs. continuous divider: **continuous** RVs have continuous CDFs (zero jumps), while **discrete** RVs have a vertical jump of height $P(X = x_i) > 0$ at every support point!',
      'When testing MSQ options on discrete RVs, sketch the $2$-point fair coin $X \\in \\{0, 1\\}$ — it verifies A, B, D and kills C in 5 seconds.',
    ],
  },

  // =========================================================================
  // MODULE 3 — CHAPTER 2 (Continuous PDF/CDF, Uniform, Exponential, Memoryless)
  // =========================================================================

  // 14. GATE DA 2025 · Q.19 (m3-c2-q2)
  'm3-c2-q2': {
    questionId: 'm3-c2-q2',
    questionBreakdown: [
      {
        piece: 'continuous RV with CDF $F_X(x) = \\frac{x - t}{4 - t}$ for $t \\le x \\le 4$ ($t < 4$)',
        meaning:
          '$F_X(x)$ climbs in a straight line from $0$ at $x = t$ to $1$ at $x = 4$ — that is literally the CDF of $\\text{Uniform}[t, 4]$!',
        unpackNodeIds: ['p1-cdf', 'p1-uniform'],
      },
      {
        piece: 'If the **median** of $X$ is $3$',
        meaning:
          'For any continuous RV, the median $m = 3$ is the exact point where the cumulative probability hits **$0.5$**: $F_X(3) = 0.5$.',
        unpackNodeIds: ['p1-median-quantile', 'p1-cdf'],
      },
      {
        piece: 'what is the value of $t$?',
        meaning:
          'Plug $x = 3$ into the active CDF branch and solve the resulting linear equation for the left endpoint $t < 4$.',
        unpackNodeIds: ['p1-median-quantile'],
      },
    ],
    whatWeAreSolvingFor:
      'Solve $F_X(3) = 0.5$ on the active support $[t, 4]$ to find the unknown left endpoint $t$.',
    requirements: [
      {
        id: 'm3-c2-q2-req-1',
        label: '1. Continuous Median Equation $F_X(m) = 0.5$',
        whatYouNeed:
          'Since $F_X(x) = 0$ left of $t$ and $1$ right of $4$, $F_X(3) = 0.5$ MUST fall in the middle branch $t \\le 3 \\le 4$. Substitute $x = 3$ directly — never differentiate into a PDF first!',
        formulaLatex: 'F_X(3) = \\frac{3 - t}{4 - t} = \\frac{1}{2}',
        tinyExample:
          'If $F_X(x) = x^2$ on $[0, 1]$, median satisfies $m^2 = 0.5 \\implies m = 1/\\sqrt{2}$ in one line!',
        prereqNodeIds: ['p1-median-quantile', 'p1-cdf'],
      },
      {
        id: 'm3-c2-q2-req-2',
        label: '2. Cross-Multiply (or Use Uniform Midpoint Shortcut)',
        whatYouNeed:
          'Cross-multiply $\\frac{3 - t}{4 - t} = \\frac{1}{2}$ (valid since $4 - t > 0$) to get $6 - 2t = 4 - t \\implies t = 2$. Equivalently, $\\text{Uniform}[t, 4]$ has midpoint $\\frac{t + 4}{2} = 3 \\implies t = 2$.',
        formulaLatex: '2(3 - t) = 4 - t \\implies 6 - 2t = 4 - t \\implies t = 2',
        tinyExample:
          'Plug $t = 2$ back in: $X \\sim \\text{Uniform}[2, 4]$, $t < 3 < 4$ holds, and $F_X(3) = \\frac{3 - 2}{4 - 2} = \\frac{1}{2}$!',
        prereqNodeIds: ['p1-uniform', 'p1-pdf'],
      },
    ],
    takeaways: [
      'Spot **"median $= m$"** for a continuous RV and immediately write **$F_X(m) = 0.5$** — if the CDF is already given, never waste time differentiating to a PDF!',
      'A linear CDF $F_X(x) = \\frac{x - a}{b - a}$ on $[a, b]$ is ALWAYS **$\\text{Uniform}[a, b]$**, whose mean AND median are both the midpoint $\\frac{a + b}{2}$.',
      'Always plug your solved parameter back into the support constraint ($t < 3 < 4$) to verify domain validity.',
    ],
  },

  // 15. GATE DA 2025 · Q.21 (m3-c2-q3)
  'm3-c2-q3': {
    questionId: 'm3-c2-q3',
    questionBreakdown: [
      {
        piece: '$X \\sim \\text{Exp}(\\lambda)$ ... rate parameter $\\lambda > 0$',
        meaning:
          '$X \\ge 0$ has exponential density $f_X(x) = \\lambda e^{-\\lambda x}$, CDF $F_X(x) = 1 - e^{-\\lambda x}$, and right-tail survival function $P(X \\ge t) = e^{-\\lambda t}$.',
        unpackNodeIds: ['p1-exp-dist', 'p1-pdf', 'p1-cdf'],
      },
      {
        piece: 'If $P(X \\ge 2) = 0.25$',
        meaning:
          'The right-tail area from $2$ to $\\infty$ equals $0.25 = \\frac{1}{4} = 2^{-2}$, giving the direct equation $e^{-2\\lambda} = 2^{-2}$.',
        unpackNodeIds: ['p1-exp-dist', 'p1-cdf'],
      },
      {
        piece: 'what is the value of $\\lambda$?',
        meaning:
          'Take natural log ($\\ln$) on both sides to isolate the **rate** $\\lambda$ (be careful NOT to report the mean $1/\\lambda$!).',
        unpackNodeIds: ['p1-exp-dist'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the exponential survival formula $P(X \\ge t) = e^{-\\lambda t}$ at $t = 2$ to solve $e^{-2\\lambda} = 0.25$ for the rate parameter $\\lambda$.',
    requirements: [
      {
        id: 'm3-c2-q3-req-1',
        label: '1. Exponential Survival (Right-Tail) Identity $P(X \\ge t) = e^{-\\lambda t}$',
        whatYouNeed:
          'Integrating $f_X(x) = \\lambda e^{-\\lambda x}$ from $t$ to $\\infty$ gives $P(X \\ge t) = P(X > t) = e^{-\\lambda t}$. Setting $t = 2$ gives $e^{-2\\lambda} = 0.25 = \\frac{1}{4}$.',
        formulaLatex: 'P(X \\ge 2) = \\int_2^{\\infty} \\lambda e^{-\\lambda x}\\,dx = e^{-2\\lambda} = \\frac{1}{4} = 2^{-2}',
        tinyExample:
          'At $t = 0$, $e^{-\\lambda(0)} = 1$; as $t$ grows, tail probability shrinks exponentially as $e^{-\\lambda t}$.',
        prereqNodeIds: ['p1-exp-dist', 'p1-pdf', 'p1-cdf'],
      },
      {
        id: 'm3-c2-q3-req-2',
        label: '2. Solve via Natural Logarithm and Watch the Rate vs. Mean Trap',
        whatYouNeed:
          'Take $\\ln$ on both sides of $e^{-2\\lambda} = 2^{-2}$: $-2\\lambda = -2\\ln 2 \\implies \\lambda = \\ln 2$. Verify: $e^{-2\\ln 2} = (e^{\\ln 2})^{-2} = 2^{-2} = 0.25$.',
        formulaLatex: '\\ln(e^{-2\\lambda}) = \\ln(2^{-2}) \\implies -2\\lambda = -2\\ln 2 \\implies \\lambda = \\ln 2',
        tinyExample:
          'Half-life check: $0.25 = (0.5)^2$ means $t = 2$ is TWO half-lives, so one half-life is $t_{1/2} = 1 \\implies \\lambda = \\frac{\\ln 2}{1} = \\ln 2$!',
        prereqNodeIds: ['p1-exp-dist'],
      },
    ],
    takeaways: [
      'Memorize $P(X \\ge t) = e^{-\\lambda t}$ for $\\text{Exp}(\\lambda)$ — it skips integration and turns tail problems into a 1-line $\\ln$ solve.',
      'Beware Option D ($1/\\ln 2$): that is the **mean** $E[X] = 1/\\lambda$, NOT the **rate** $\\lambda$!',
      'Spot powers of $1/2$: $P(X \\ge 2) = (1/2)^2$ instantly tells you the half-life is $1$, so $\\lambda = \\ln 2$.',
    ],
  },

  // 16. GATE DA 2024 · Q.57 (m3-c2-q4)
  'm3-c2-q4': {
    questionId: 'm3-c2-q4',
    questionBreakdown: [
      {
        piece: 'exponential random variable with rate parameter $\\lambda > 0$',
        meaning:
          '$X \\ge 0$ is a continuous waiting-time RV parameterized by its **rate** $\\lambda > 0$ (not its mean!).',
        unpackNodeIds: ['p1-exp-dist', 'p1-rv'],
      },
      {
        piece: 'PDF $f_X(x) = \\lambda e^{-\\lambda x}$ for $x \\ge 0$',
        meaning:
          'Explicitly confirms the rate parameterization, which fixes the canonical moments $E[X] = \\dfrac{1}{\\lambda}$ and $\\text{Var}(X) = \\dfrac{1}{\\lambda^2}$.',
        unpackNodeIds: ['p1-exp-dist', 'p1-pdf', 'p1-expectation', 'p1-variance'],
      },
      {
        piece: 'If $5 E[X] = \\text{Var}(X)$, find the value of $\\lambda$',
        meaning:
          'Plug $E[X] = 1/\\lambda$ and $\\text{Var}(X) = 1/\\lambda^2$ into $5 E[X] = \\text{Var}(X)$ and solve the simple equation for $\\lambda > 0$.',
        unpackNodeIds: ['p1-exp-dist'],
      },
    ],
    whatWeAreSolvingFor:
      'Substitute the exact Exponential($\\lambda$) mean ($1/\\lambda$) and variance ($1/\\lambda^2$) into $5 E[X] = \\text{Var}(X)$ to solve for $\\lambda$.',
    requirements: [
      {
        id: 'm3-c2-q4-req-1',
        label: '1. Exponential($\\lambda$) Moments: $E[X] = 1/\\lambda$ and $\\text{Var}(X) = 1/\\lambda^2$',
        whatYouNeed:
          'For $f_X(x) = \\lambda e^{-\\lambda x}$ ($x \\ge 0$), integration by parts gives $E[X] = \\frac{1}{\\lambda}$ and $E[X^2] = \\frac{2}{\\lambda^2}$, so $\\text{Var}(X) = \\frac{2}{\\lambda^2} - \\frac{1}{\\lambda^2} = \\frac{1}{\\lambda^2}$.',
        formulaLatex: 'E[X] = \\frac{1}{\\lambda}, \\qquad \\text{Var}(X) = \\frac{1}{\\lambda^2} = (E[X])^2',
        tinyExample:
          'If $\\lambda = 0.5$, then $E[X] = 2$ and $\\text{Var}(X) = 2^2 = 4$.',
        prereqNodeIds: ['p1-exp-dist', 'p1-expectation', 'p1-variance'],
      },
      {
        id: 'm3-c2-q4-req-2',
        label: '2. Substitute Into $5 E[X] = \\text{Var}(X)$ and Solve for $\\lambda > 0$',
        whatYouNeed:
          'Plugging in gives $\\frac{5}{\\lambda} = \\frac{1}{\\lambda^2}$. Multiply both sides by $\\lambda^2 > 0$ (safe since $\\lambda > 0$) to get $5\\lambda = 1 \\implies \\lambda = 0.2$.',
        formulaLatex: '5\\left(\\frac{1}{\\lambda}\\right) = \\frac{1}{\\lambda^2} \\implies 5\\lambda = 1 \\implies \\lambda = \\frac{1}{5} = 0.2',
        tinyExample:
          'Back-check $\\lambda = 0.2$: $E[X] = 5$ and $\\text{Var}(X) = 25$, so $5 E[X] = 5(5) = 25 = \\text{Var}(X)$!',
        prereqNodeIds: ['p1-exp-dist'],
      },
    ],
    takeaways: [
      'Remember the sleek Exponential identity **$\\text{Var}(X) = (E[X])^2$** (i.e., $\\text{SD}(X) = E[X] = 1/\\lambda$): $5E[X] = (E[X])^2$ gives $E[X] = 5 \\implies \\lambda = 1/5 = 0.2$ in 3 seconds!',
      'Always check the printed PDF $f_X(x) = \\lambda e^{-\\lambda x}$ to confirm whether the parameter is the **rate** ($1/\\text{mean}$) or the **scale/mean**.',
      'On NAT problems, plug your answer ($0.2$) back into BOTH sides of the equation to catch reciprocal mistakes ($0.2$ vs. $5$).',
    ],
  },

  // 17. GATE DA 2025 · Q.39 (m3-c2-q5)
  'm3-c2-q5': {
    questionId: 'm3-c2-q5',
    questionBreakdown: [
      {
        piece: 'A continuous random variable $X$',
        meaning:
          'Because $X$ is **continuous**, single points carry zero probability ($P(X = a) = 0$), so $<$ and $\\le$ give identical interval probabilities: $P(a \\le X \\le b) = F_X(b) - F_X(a)$.',
        unpackNodeIds: ['p1-rv', 'p1-pdf'],
      },
      {
        piece: 'CDF $F_X(x) = \\frac{1}{4}(x + 1)^2$ for $-1 \\le x \\le 1$ ($0$ left, $1$ right)',
        meaning:
          'All probability lives inside $[-1, 1]$ (confirm $F_X(-1) = 0$ and $F_X(1) = 1$), and $F_X(x) = P(X \\le x)$ lets you evaluate any interval probability by direct subtraction!',
        unpackNodeIds: ['p1-cdf'],
      },
      {
        piece: 'What is $P(X^2 \\le 0.25)$?',
        meaning:
          'Square-rooting an inequality produces **BOTH** negative and positive halves: $X^2 \\le 0.25 \\iff |X| \\le 0.5 \\iff -0.5 \\le X \\le 0.5$!',
        unpackNodeIds: ['p1-cdf'],
      },
    ],
    whatWeAreSolvingFor:
      'Invert the quadratic event $\\{X^2 \\le 0.25\\}$ into the symmetric interval $[-0.5, 0.5]$ and evaluate $F_X(0.5) - F_X(-0.5)$ directly from the given CDF.',
    requirements: [
      {
        id: 'm3-c2-q5-req-1',
        label: '1. Domain Inversion: $X^2 \\le c$ Means $-\\sqrt{c} \\le X \\le +\\sqrt{c}$',
        whatYouNeed:
          'Taking square roots gives $\\sqrt{X^2} = |X| \\le \\sqrt{0.25} = 0.5$, which is the two-sided interval $-0.5 \\le X \\le 0.5$. Both $-0.5$ and $+0.5$ sit inside the active support $[-1, 1]$.',
        formulaLatex: 'X^2 \\le 0.25 \\iff |X| \\le 0.5 \\iff -0.5 \\le X \\le 0.5',
        tinyExample:
          'Don’t drop the negative half: $x = -0.4$ has $(-0.4)^2 = 0.16 \\le 0.25$, so it MUST be included!',
        prereqNodeIds: ['p1-rv'],
      },
      {
        id: 'm3-c2-q5-req-2',
        label: '2. Evaluate $F_X(0.5) - F_X(-0.5)$ Directly (Zero Integration Needed!)',
        whatYouNeed:
          'Since $X$ is continuous ($P(X = -0.5) = 0$), plug $0.5$ and $-0.5$ straight into $F_X(x) = \\frac{1}{4}(x + 1)^2$ and subtract.',
        formulaLatex:
          'P(-0.5 \\le X \\le 0.5) = F_X(0.5) - F_X(-0.5) = \\frac{1}{4}(1.5)^2 - \\frac{1}{4}(0.5)^2 = \\frac{9}{16} - \\frac{1}{16} = \\frac{8}{16} = 0.50',
        tinyExample:
          'Difference-of-squares shortcut: $\\frac{1}{4}(1.5^2 - 0.5^2) = \\frac{1}{4}(1.5 - 0.5)(1.5 + 0.5) = \\frac{1 \\times 2}{4} = 0.50$!',
        prereqNodeIds: ['p1-cdf', 'p1-pdf'],
      },
    ],
    takeaways: [
      'Always rewrite **$X^2 \\le c$** as **$-\\sqrt{c} \\le X \\le +\\sqrt{c}$** — forgetting the negative side ($[-0.5, 0)$) is the exact trap behind Option B ($0.375$)!',
      'When handed the CDF $F_X(x)$, NEVER differentiate to $f_X(x)$ and integrate back — evaluate **$F_X(b) - F_X(a)$** directly.',
      'Check that both endpoints $a, b$ lie inside the active support ($[-1, 1]$); if one sticks out, clamp it to $0$ or $1$ using the piecewise CDF.',
    ],
  },

  // 18. GATE DA 2026 · Q.34 (m3-c2-q6)
  'm3-c2-q6': {
    questionId: 'm3-c2-q6',
    questionBreakdown: [
      {
        piece: '$X$ be an exponential random variable',
        meaning:
          '$X \\sim \\text{Exp}(\\lambda)$ for some rate $\\lambda > 0$, so its right-tail survival function is $P(X > t) = e^{-\\lambda t}$ and it obeys the **memoryless property**.',
        unpackNodeIds: ['p1-exp-dist', 'p1-exp-memoryless'],
      },
      {
        piece: 'satisfying $P(X > 5) = 0.35$',
        meaning:
          'Tells you $e^{-5\\lambda} = 0.35$ — you do **NOT** even need to solve for $\\lambda$!',
        unpackNodeIds: ['p1-exp-dist'],
      },
      {
        piece: 'conditional probability $P(X > 10 \\mid X > 5)$',
        meaning:
          'Given $X$ has already survived past $5$, find the probability it survives an *additional* $5$ units (past $5 + 5 = 10$).',
        unpackNodeIds: ['p1-cond-prob', 'p1-exp-memoryless'],
      },
    ],
    whatWeAreSolvingFor:
      'Apply the Exponential memoryless property (or ratio of survival probabilities) to find $P(X > 10 \\mid X > 5)$ directly from $P(X > 5) = 0.35$.',
    requirements: [
      {
        id: 'm3-c2-q6-req-1',
        label: '1. Simplify the Conditional Probability via Nested Events',
        whatYouNeed:
          'Every outcome with $X > 10$ already satisfies $X > 5$ ($\\{X > 10\\} \\subseteq \\{X > 5\\}$), so their intersection is simply $\\{X > 10\\}$.',
        formulaLatex: 'P(X > 10 \\mid X > 5) = \\frac{P(\\{X > 10\\} \\cap \\{X > 5\\})}{P(X > 5)} = \\frac{P(X > 10)}{P(X > 5)}',
        tinyExample:
          'If a person is taller than $6$ ft, they are automatically taller than $5$ ft, so "taller than $6$ AND taller than $5$" is just "taller than $6$."',
        prereqNodeIds: ['p1-cond-prob'],
      },
      {
        id: 'm3-c2-q6-req-2',
        label: '2. Cancel $e^{-5\\lambda}$ via Exponential Memorylessness',
        whatYouNeed:
          'Substitute $P(X > t) = e^{-\\lambda t}$: $\\frac{e^{-10\\lambda}}{e^{-5\\lambda}} = e^{-5\\lambda} = P(X > 5) = 0.35$ — no logarithm or $\\lambda$ computation needed!',
        formulaLatex: 'P(X > 5 + 5 \\mid X > 5) = \\frac{e^{-10\\lambda}}{e^{-5\\lambda}} = e^{-5\\lambda} = P(X > 5) = 0.35',
        tinyExample:
          'Same rule for any shift: $P(X > 12 \\mid X > 7) = P(X > 5) = 0.35$ because $12 - 7 = 5$!',
        prereqNodeIds: ['p1-exp-memoryless', 'p1-exp-dist'],
      },
    ],
    takeaways: [
      'Spot **Exponential + $P(X > s + t \\mid X > s)$** and fire memorylessness immediately: the elapsed time $s$ drops out completely, leaving $P(X > t)$.',
      'Never waste time taking $\\ln(0.35)$ to solve for $\\lambda$ — work symbolically with $e^{-\\lambda t}$ and watch $e^{-5\\lambda}$ match the given number directly!',
      'Sanity check: $P(X > 10 \\mid X > 5) = 0.35$ is strictly larger than the unconditional $P(X > 10) = (0.35)^2 = 0.1225$.',
    ],
  },

  // =========================================================================
  // MODULE 3 — CHAPTER 3 (Normal, Joint Uniform, CLT, Correlation & Tower Rule)
  // =========================================================================

  // 19. GATE DA 2025 · Q.20 (m3-c3-q2)
  'm3-c3-q2': {
    questionId: 'm3-c3-q2',
    questionBreakdown: [
      {
        piece: '$Z \\sim \\mathcal{N}(0, 1)$ and $X = aZ + b$',
        meaning:
          '$Z$ is Standard Normal ($E[Z] = 0,\\; \\text{Var}(Z) = 1,\\; E[Z^2] = 1$), and $X$ is a scaled-and-shifted copy of $Z$ with unknown real constants $a, b$.',
        unpackNodeIds: ['p1-normal', 'p1-linearity-exp'],
      },
      {
        piece: '$E[X] = 1$ and $\\text{Var}(X) = 4$',
        meaning:
          'The mean fixes the shift $b$, while variance fixes $a^2 = 4$ (meaning $a = +2$ OR $a = -2$ — variance alone **loses the sign** of $a$!).',
        unpackNodeIds: ['p1-linearity-exp', 'p1-variance'],
      },
      {
        piece: '$E[(X - E[X])Z] = -2$',
        meaning:
          'Since $E[Z] = 0$, this expression is literally $\\text{Cov}(X, Z)$ — it pins down the **exact value AND sign** of $a$!',
        unpackNodeIds: ['p1-covariance', 'p1-expectation'],
      },
    ],
    whatWeAreSolvingFor:
      'Use Standard Normal moments ($E[Z] = 0, E[Z^2] = 1$) inside $X = aZ + b$ to solve for $b$ from $E[X]$ and for both the magnitude and sign of $a$ from $E[(X - E[X])Z]$.',
    requirements: [
      {
        id: 'm3-c3-q2-req-1',
        label: '1. Find $b$ Directly from Linearity of Expectation',
        whatYouNeed:
          'Apply $E[X] = E[aZ + b] = aE[Z] + b$. Because $E[Z] = 0$, the $a$-term vanishes and gives $b = E[X] = 1$ immediately.',
        formulaLatex: 'E[X] = a\\underbrace{E[Z]}_{0} + b = b \\implies b = 1',
        tinyExample:
          'Regardless of whether $a = 2$ or $a = -2$, $E[aZ + 1] = a(0) + 1 = 1$.',
        prereqNodeIds: ['p1-linearity-exp', 'p1-normal'],
      },
      {
        id: 'm3-c3-q2-req-2',
        label: '2. Pin Down the Sign of $a$ Using $X - E[X] = aZ$ and $E[Z^2] = 1$',
        whatYouNeed:
          'Notice $\\text{Var}(X) = a^2\\text{Var}(Z) = a^2 = 4$ only says $a = \\pm 2$. Substitute $X - E[X] = (aZ + b) - b = aZ$ into the cross-moment: $E[(aZ)Z] = aE[Z^2] = a(1) = a = -2$!',
        formulaLatex:
          'E[(X - E[X])Z] = E[(aZ)Z] = a\\underbrace{E[Z^2]}_{1} = a \\implies a = -2',
        tinyExample:
          'Consistency check with $(a, b) = (-2, 1)$: $\\text{Var}(-2Z + 1) = (-2)^2(1) = 4$ ✓ and $E[-2Z^2] = -2$ ✓!',
        prereqNodeIds: ['p1-variance', 'p1-covariance', 'p1-normal'],
      },
    ],
    takeaways: [
      'Remember $\\text{Var}(aZ + b) = a^2\\text{Var}(Z)$ **destroys the sign of $a$** — NEVER assume $a = +\\sqrt{\\text{Var}(X)}$ without checking covariance!',
      'For $X = aZ + b$ with $E[Z] = 0, \\text{Var}(Z) = 1$: read $b = E[X]$ and $a = \\text{Cov}(X, Z) = E[(X - E[X])Z]$ in 5 seconds flat.',
      'Always plug your final $(a, b)$ back into ALL three given equations ($E[X]$, cross-moment, $\\text{Var}(X)$) to eliminate sign traps.',
    ],
  },

  // 20. GATE DA 2024 · Q.56 (m3-c3-q3)
  'm3-c3-q3': {
    questionId: 'm3-c3-q3',
    questionBreakdown: [
      {
        piece: 'independent continuous random variables',
        meaning:
          'Independence means the 2D joint PDF is simply the product of the two 1D marginals: $f_{X,Y}(x, y) = f_X(x)\\,f_Y(y)$.',
        unpackNodeIds: ['p1-indep', 'p1-joint-pdf'],
      },
      {
        piece: '$X \\sim \\text{Uniform}[1, 3]$ and $Y \\sim \\text{Uniform}[2, 4]$',
        meaning:
          'Both intervals have width $2$ ($f_X = 1/2$, $f_Y = 1/2$), so $f_{X,Y}(x, y) = \\frac{1}{4}$ is **completely flat** across the $2 \\times 2$ square $[1, 3] \\times [2, 4]$!',
        unpackNodeIds: ['p1-uniform', 'p1-joint-pdf'],
      },
      {
        piece: 'Compute $P(X \\ge Y)$',
        meaning:
          'Find the fraction of the $2 \\times 2$ support square lying on or **below** the diagonal line $y = x$ (where $x \\ge y$).',
        unpackNodeIds: ['p1-joint-pdf'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the area fraction of the $2 \\times 2$ square $[1, 3] \\times [2, 4]$ where $x \\ge y$ (which is just the bottom-right $1 \\times 1$ corner triangle).',
    requirements: [
      {
        id: 'm3-c3-q3-req-1',
        label: '1. Joint PDF on $[1, 3] \\times [2, 4]$ Is Flat $\\implies$ Pure Area Ratio',
        whatYouNeed:
          'Because $X \\perp Y$ are Uniform, $f_{X,Y}(x, y) = \\frac{1}{4}$ everywhere on $R = [1, 3] \\times [2, 4]$ (total area $= 2 \\times 2 = 4$). So $P(X \\ge Y) = \\dfrac{\\text{Area}(D)}{4}$.',
        formulaLatex: 'f_{X,Y}(x, y) = f_X(x)f_Y(y) = \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4} \\implies P(X \\ge Y) = \\frac{\\text{Area}(\\{x \\ge y\\} \\cap R)}{\\text{Area}(R)}',
        tinyExample:
          'On the unit square $[0, 1]^2$, $P(X \\ge Y) = \\frac{1/2}{1} = 0.5$; here the boxes are shifted so the overlap is smaller!',
        prereqNodeIds: ['p1-joint-pdf', 'p1-uniform', 'p1-indep'],
      },
      {
        id: 'm3-c3-q3-req-2',
        label: '2. Catch the Shifted Support ($x \\ge 2$) and Measure the Corner Triangle',
        whatYouNeed:
          'Since $Y \\ge 2$ always, $X \\ge Y$ is impossible when $X \\in [1, 2)$! The valid region $D = \\{2 \\le x \\le 3,\\; 2 \\le y \\le x\\}$ is a right triangle with vertices $(2,2), (3,2), (3,3)$ (base $= 1$, height $= 1$, area $= 0.5$).',
        formulaLatex:
          'P(X \\ge Y) = \\frac{\\frac{1}{2}(1)(1)}{2 \\times 2} = \\frac{0.5}{4} = \\frac{1}{8} = 0.125',
        tinyExample:
          'Symmetry cross-check: $X \\ge Y$ requires $X \\in [2,3]$ (prob $1/2$) AND $Y \\in [2,3]$ (prob $1/2$) AND $X \\ge Y$ inside $[2,3]^2$ (prob $1/2$) $\\implies \\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{1}{2} = 0.125$!',
        prereqNodeIds: ['p1-joint-pdf', 'p1-uniform'],
      },
    ],
    takeaways: [
      'For **independent Uniform** $(X, Y)$, NEVER fight messy double integrals before sketching the support rectangle and slicing it with $y = x$ — area ratios solve it in 10 seconds!',
      'Watch for **shifted supports**: here $X \\in [1, 2)$ can NEVER beat $Y \\in [2, 4]$, so the integral/triangle starts at $x = 2$, NOT $x = 1$.',
      'Sanity-check the size: since $E[Y] = 3 > E[X] = 2$, $P(X \\ge Y)$ MUST be well below $0.5$ — and $0.125$ fits perfectly.',
    ],
  },

  // 21. GATE DA 2026 · Q.45 (m3-c3-q4)
  'm3-c3-q4': {
    questionId: 'm3-c3-q4',
    questionBreakdown: [
      {
        piece: '$\\dfrac{e^{-n} n^k}{k!}$',
        meaning:
          'Recognize this disguised formula! Compare it with $\\frac{e^{-\\lambda}\\lambda^k}{k!}$: it is the exact PMF $P(K_n = k)$ of a **$\\text{Poisson}(\\lambda = n)$** random variable!',
        unpackNodeIds: ['p1-poisson', 'p1-pmf'],
      },
      {
        piece: '$\\sum_{k=0}^{n} \\dfrac{e^{-n} n^k}{k!}$',
        meaning:
          'Summing the PMF from $k = 0$ up to $k = n$ is literally the cumulative probability **$P(K_n \\le n)$** — stopping right at the mean $E[K_n] = n$!',
        unpackNodeIds: ['p1-poisson', 'p1-cdf'],
      },
      {
        piece: '$L = \\lim_{n \\to \\infty} \\dots$',
        meaning:
          'As $n \\to \\infty$, rewrite $K_n$ as a sum of $n$ i.i.d. $\\text{Poisson}(1)$ RVs and let the **Central Limit Theorem** turn $P(K_n \\le \\text{mean})$ into $\\Phi(0)$!',
        unpackNodeIds: ['p1-clt', 'p1-normal'],
      },
    ],
    whatWeAreSolvingFor:
      'Recognize the finite sum as $P(\\text{Poisson}(n) \\le n)$ and evaluate its $n \\to \\infty$ limit using the Central Limit Theorem.',
    requirements: [
      {
        id: 'm3-c3-q4-req-1',
        label: '1. Translate the Sum Into a Poisson($n$) Cumulative Probability',
        whatYouNeed:
          'Match $\\frac{e^{-n} n^k}{k!}$ to $\\text{Poisson}(\\lambda = n)$. Moreover, by Poisson additivity, $K_n$ has the exact same distribution as $S_n = X_1 + \\dots + X_n$ where $X_i \\stackrel{\\text{iid}}{\\sim} \\text{Poisson}(1)$ (each with $\\mu = 1, \\sigma^2 = 1$).',
        formulaLatex: '\\sum_{k=0}^{n} \\frac{e^{-n} n^k}{k!} = P(K_n \\le n) = P(S_n \\le n), \\qquad S_n = \\sum_{i=1}^n X_i \\;(\\mu=1, \\sigma^2=1)',
        tinyExample:
          'Check $n = 1$: $e^{-1}(1 + 1) = 2/e \\approx 0.736$; check $n = 2$: $e^{-2}(1 + 2 + 2) = 5/e^2 \\approx 0.677$ — heading down toward $0.5$!',
        prereqNodeIds: ['p1-poisson', 'p1-cdf'],
      },
      {
        id: 'm3-c3-q4-req-2',
        label: '2. Standardize at the Mean ($z = 0$) and Apply CLT',
        whatYouNeed:
          'Since $E[S_n] = n$ and $\\text{SD}(S_n) = \\sqrt{n}$, standardizing turns $\\{S_n \\le n\\}$ into $\\{Z_n \\le 0\\}$. By CLT, $Z_n \\xrightarrow{d} \\mathcal{N}(0, 1)$, so $P(Z_n \\le 0) \\to \\Phi(0) = 0.5$.',
        formulaLatex:
          '\\lim_{n \\to \\infty} P\\left(\\frac{S_n - n}{\\sqrt{n}} \\le \\frac{n - n}{\\sqrt{n}}\\right) = \\lim_{n \\to \\infty} P(Z_n \\le 0) = \\Phi(0) = 0.5',
        tinyExample:
          'A symmetric bell curve centered at $0$ holds exactly $50\\%$ of its area to the left of $0$: $\\Phi(0) = 0.5$.',
        prereqNodeIds: ['p1-clt', 'p1-normal'],
      },
    ],
    takeaways: [
      'Spot a scary Calculus limit containing $\\frac{e^{-n} n^k}{k!}$ or $\\binom{n}{k}p^k(1-p)^{n-k}$ summed up to its mean — it is ALWAYS a disguised **CLT problem** giving $\\Phi(0) = 0.5$!',
      'The key bridge to CLT is **Poisson additivity**: $\\text{Poisson}(n) \\stackrel{d}{=} \\sum_{i=1}^n \\text{Poisson}(1)$ turns a single RV into an i.i.d. sum.',
      'Even if you momentarily forget CLT, testing $n = 1, 2, 3$ ($0.74 \\to 0.68 \\to 0.65$) immediately rules out $0$, $1$, and $e^{-1} \\approx 0.37$!',
    ],
  },

  // 22. GATE DA 2026 · Q.63 (m3-c3-q5)
  'm3-c3-q5': {
    questionId: 'm3-c3-q5',
    questionBreakdown: [
      {
        piece: '$X \\sim \\text{Uniform}(-1, 1)$',
        meaning:
          '$X$ has flat PDF $f_X(x) = \\frac{1}{2}$ on $(-1, 1)$ — **completely symmetric around $0$**, so EVERY odd power has zero expectation: $E[X] = 0$ and $E[X^3] = 0$!',
        unpackNodeIds: ['p1-uniform', 'p1-expectation'],
      },
      {
        piece: '$Y \\mid X = x \\sim \\text{Uniform}(x^2 - 0.1,\\; x^2 + 0.1)$',
        meaning:
          'Once $X$ is frozen at $x$, $Y$ is flat on an interval centered right at **$x^2$** — so its conditional mean (midpoint) is immediately $E[Y \\mid X = x] = x^2$!',
        unpackNodeIds: ['p1-uniform', 'p1-iterated-exp'],
      },
      {
        piece: 'Pearson correlation coefficient between $X$ and $Y$',
        meaning:
          'Compute $\\rho(X, Y) = \\dfrac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}$ where $\\text{Cov}(X, Y) = E[XY] - E[X]E[Y]$ (first confirm $\\sigma_X, \\sigma_Y > 0$, then check if the numerator is $0$!).',
        unpackNodeIds: ['p1-covariance'],
      },
    ],
    whatWeAreSolvingFor:
      'Use conditional Uniform midpoints ($E[Y \\mid X] = X^2$), the Tower Rule ($E[XY] = E[X^3]$), and odd symmetry of $\\text{Uniform}(-1, 1)$ to compute Pearson correlation $\\rho(X, Y)$.',
    requirements: [
      {
        id: 'm3-c3-q5-req-1',
        label: '1. Conditional Mean $E[Y \\mid X] = X^2$ from Uniform Midpoint',
        whatYouNeed:
          'Given $X = x$, $Y \\sim \\text{Uniform}(x^2 - 0.1,\\; x^2 + 0.1)$ has mean equal to the midpoint of its endpoints: $\\frac{(x^2 - 0.1) + (x^2 + 0.1)}{2} = x^2$.',
        formulaLatex: 'E[Y \\mid X = x] = \\frac{(x^2 - 0.1) + (x^2 + 0.1)}{2} = x^2 \\implies E[Y \\mid X] = X^2',
        tinyExample:
          'If $x = -0.5$, $Y \\mid (X=-0.5) \\sim \\text{Uniform}(0.15, 0.35)$, whose midpoint is $0.25 = (-0.5)^2$.',
        prereqNodeIds: ['p1-uniform', 'p1-iterated-exp'],
      },
      {
        id: 'm3-c3-q5-req-2',
        label: '2. Compute $E[XY]$ via the Tower Rule (Skip Finding $f_Y(y)$!)',
        whatYouNeed:
          'Apply the Law of Iterated Expectation $E[XY] = E[X \\cdot E[Y \\mid X]] = E[X \\cdot X^2] = E[X^3]$. Never struggle to integrate out the marginal PDF of $Y$!',
        formulaLatex: 'E[XY] = E\\big[X \\cdot E[Y \\mid X]\\big] = E[X \\cdot X^2] = E[X^3]',
        tinyExample:
          'Whenever $Y \\mid X$ is centered at $g(X)$, you immediately get $E[XY] = E[X\\,g(X)]$.',
        prereqNodeIds: ['p1-iterated-exp', 'p1-expectation'],
      },
      {
        id: 'm3-c3-q5-req-3',
        label: '3. Odd Symmetry Kills Both $E[X]$ and $E[X^3]$ $\\implies \\rho = 0$',
        whatYouNeed:
          'Since $X \\sim \\text{Uniform}(-1, 1)$ is symmetric around $0$, $E[X] = 0$ and $E[X^3] = \\int_{-1}^{1} \\frac{x^3}{2}\\,dx = 0$. With $\\sigma_X > 0, \\sigma_Y > 0$, $\\text{Cov}(X, Y) = 0 - 0 \\cdot E[Y] = 0 \\implies \\rho(X, Y) = 0$.',
        formulaLatex:
          '\\text{Cov}(X, Y) = E[X^3] - E[X]E[Y] = 0 - 0 = 0 \\implies \\rho(X, Y) = \\frac{0}{\\sigma_X \\sigma_Y} = 0',
        tinyExample:
          'Geometrically, $(X, Y)$ forms a symmetric U-shaped parabola $Y \\approx X^2$ on $(-1, 1)$: the best straight line through a symmetric U is completely flat (slope $= 0$)!',
        prereqNodeIds: ['p1-covariance', 'p1-expectation', 'p1-uniform'],
      },
    ],
    takeaways: [
      'When handed $X$ marginally and $Y \\mid X = x$ conditionally, compute $E[XY]$ via the **Tower Rule** $E[X \\cdot E[Y \\mid X]]$ — never waste time finding $f_Y(y)$!',
      'Any symmetric zero-centered distribution (like $\\text{Uniform}(-1, 1)$ or $\\mathcal{N}(0, \\sigma^2)$) instantly zeros out ALL odd moments: $E[X] = E[X^3] = E[X^5] = 0$.',
      'Classic GATE DA conceptual lesson: here $Y$ is tightly **dependent** on $X$ ($Y \\approx X^2$), yet $\\rho(X, Y) = 0$ because Pearson correlation measures **only linear** trend!',
    ],
  },
}
