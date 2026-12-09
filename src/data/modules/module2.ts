import type { ChapterData } from '../../types/curriculum'

const chapter1: ChapterData = {
  id: 'prob1-ch1',
  number: 1,
  title: 'Counting, Stars-and-Bars & Inclusion-Exclusion',
  shortTitle: 'Counting & Stars-and-Bars',
  estimatedHours: 3.5,
  dayLabel: 'Week 2 · Day 1',
  tagline:
    'Before we calculate a single probability, let’s make sure you can count finite outcomes cleanly without ever double-counting: you will learn complement flips, Stars-and-Bars dividers, Inclusion-Exclusion overlaps, and permutation cycle structure.',
  syllabusMapping: [
    'Counting (permutations and combinations)',
    'Finite sample spaces and equally likely outcomes',
  ],
  whatIsImportant: [
    'Complement counting ($|A| = |\\Omega| - |A^c|$) for "at least one", non-empty subsets, and even-product parity (GATE 2026 Q.19)',
    'Stars-and-Bars for non-negative ($n_i \\ge 0$) vs. strictly positive ($n_i \\ge 1$) integer solutions (GATE 2026 Q.20)',
    'Permutation cycle types & involutions $f(f(n)) = n$ using fixed points and 2-cycles (GATE 2026 Q.33)',
    'Inclusion-Exclusion for 2–3 overlapping sets, digit divisibility (GATE 2024 Q.3), and upper-bounded Stars-and-Bars',
  ],
  whatIsNotImportant: [
    'Burnside’s lemma, Polya enumeration, and Stirling numbers of the second kind (0 GATE DA marks)',
    'Heavy generating-function coefficient extraction for 6+ constraints',
  ],
  inboundStream:
    'Module 1 (Functions, Bijections, Involutions & Basic Set Cardinality)',
  outboundStream: [
    'Ch.2 Finite Sample Space Probabilities & Conditioning',
    'Ch.3 Binomial Trials & Independent Events',
    'Week 4–5 DSA Combinatorial Complexity & Hash Collisions',
    'Week 7 Naive Bayes Word Counts & Model Parameter Counting (GATE 2024 Q.20)',
  ],
  glossary: [
    {
      term: 'Sample Space',
      symbol: '$\\Omega$',
      category: 'Probability & Stats',
      plainEnglish:
        'Think of the **sample space** $\\Omega$ as the complete menu of every single outcome an experiment could possibly produce. Before you count a subset of outcomes, you always want to know the exact size $|\\Omega|$ of your whole universe.',
      whyItExists:
        'Every finite probability is a fraction $\\frac{\\text{favorable}}{\\text{total}}$. Without pinning down the exact denominator $|\\Omega|$ — and checking whether outcomes are equally likely — every probability calculation is guesswork.',
      howItWorks: [
        '**Symbol Decoding:** Capital Omega $\\Omega$ is the set of all possible outcomes; vertical bars $|\\Omega|$ count how many elements sit inside $\\Omega$.',
        '**Equally Likely Shortcut:** Whenever every outcome in $\\Omega$ has identical probability, $P(A) = \\frac{|A|}{|\\Omega|}$ directly.',
      ],
      tinyExample: 'Rolling one fair die gives $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$, so $|\\Omega| = 6$.',
      howItConnects:
        'Ground floor of every counting and probability question in Module 2 and discrete/continuous distributions in Module 3.',
    },
    {
      term: 'Multiplication Rule',
      category: 'Probability & Stats',
      plainEnglish:
        'When a choice happens in independent stages — pick A, then pick B — you **multiply** the number of options at each stage instead of adding them.',
      whyItExists:
        'Listing combinations by hand becomes impossible as soon as there are more than a dozen paths. Multiplying stage counts lets you count millions of arrangements or feature combinations in one line.',
      howItWorks: [
        '**Sequential Stages:** If Stage 1 has $a$ options and (for every Stage-1 choice) Stage 2 has $b$ options, total complete paths $= a \\times b$.',
        '**Multiply vs. Add:** Multiply for "Stage 1 **AND** Stage 2"; add for mutually exclusive "Case 1 **OR** Case 2".',
      ],
      tinyExample: 'Picking $1$ of $3$ shirts and $1$ of $4$ trousers gives $3 \\times 4 = 12$ outfits.',
      howItConnects:
        'Builds permutations, power sets ($2^n$), and multi-step probability trees across Module 2 and DSA combinatorics.',
      prerequisiteTerms: ['Sample Space'],
    },
    {
      term: 'Permutation',
      symbol: '$P(n, r)$',
      category: 'Probability & Stats',
      plainEnglish:
        'An **ordered arrangement** of $r$ items chosen from $n$ distinct items. Use permutations whenever swapping two people or labels creates a genuinely different outcome (like President vs. Vice-President).',
      whyItExists:
        'Many counting problems care about rank, seating order, or password character positions — where `AB` and `BA` are two distinct outcomes that must both be counted.',
      howItWorks: [
        '**Formula:** $P(n, r) = \\frac{n!}{(n - r)!} = n(n - 1)\\cdots(n - r + 1)$ (multiplying $r$ shrinking choices via the Multiplication Rule).',
        '**Full Arrangement ($r = n$):** Arranging all $n$ distinct items in a line gives exact $n!$ permutations.',
      ],
      tinyExample: 'Awarding Gold and Silver medals among $5$ runners gives $P(5,2) = 5 \\times 4 = 20$ ways.',
      howItConnects:
        'Directly powers ordered sample spaces, bijection counting ($n!$), and cycle/involution counting (**GATE DA 2026 Q.33**).',
      prerequisiteTerms: ['Factorial', 'Multiplication Rule'],
    },
    {
      term: 'Combination',
      symbol: '$\\binom{n}{r}$',
      category: 'Probability & Stats',
      plainEnglish:
        'An **unordered team** of $r$ items picked from $n$ distinct items. Because the internal order does not matter, you take the ordered count $P(n,r)$ and divide out the $r!$ ways the same team can be shuffled.',
      whyItExists:
        'When selecting committees, subsets, card hands, or choosing which $k$ of $n$ coin tosses land Heads, reordering the chosen items does NOT create a new outcome — so dividing by $r!$ removes duplicate shuffles.',
      howItWorks: [
        '**Formula ("$n$ choose $r$"):** $\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$, with symmetry $\\binom{n}{r} = \\binom{n}{n - r}$ and boundary values $\\binom{n}{0} = \\binom{n}{n} = 1$.',
        '**Order Check:** Ask "if I swap two chosen items, is it a different outcome?" — if **No**, use $\\binom{n}{r}$; if **Yes**, use $P(n, r)$.',
      ],
      tinyExample: 'Picking a $2$-person study pair from $5$ students gives $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$ teams.',
      howItConnects:
        'Core coefficient inside the Binomial PMF $\\binom{n}{k}p^k(1-p)^{n-k}$, Stars-and-Bars, and involution pair-counting (**GATE DA 2026 Q.33**).',
      prerequisiteTerms: ['Factorial', 'Permutation'],
    },
    {
      term: 'Power Set & Subset Count',
      symbol: '$|\\mathcal{P}(S)| = 2^{|S|}$',
      category: 'Probability & Stats',
      plainEnglish:
        'Every element in a set $S$ faces a simple binary toggle: either it is **IN** your subset or it is **OUT**. Multiplying $2$ choices per element gives $2^{|S|}$ subsets total — and subtracting $1$ removes the empty set $\\emptyset$.',
      whyItExists:
        'Counting feature subsets in Machine Learning, boolean functions, or random subsets of $\\{1, \\dots, n\\}$ instantly becomes a clean power of $2$ instead of summing $\\sum_{k=0}^n \\binom{n}{k}$.',
      howItWorks: [
        '**Symbol Decoding:** $\\mathcal{P}(S)$ is the set of ALL subsets of $S$ (including $\\emptyset$ and $S$ itself); $|S| = n$ is the size of $S$.',
        '**Non-Empty Subset Rule:** Always check whether $\\emptyset$ is excluded — if the problem says "non-empty subset", subtract $1$ to get $2^n - 1$!',
      ],
      tinyExample: 'For $S = \\{1, 2, 3\\}$, there are $2^3 = 8$ subsets and $2^3 - 1 = 7$ non-empty subsets.',
      howItConnects:
        'Directly solves **GATE DA 2026 Q.19** (non-empty subsets of $\\{1, \\dots, 2026\\}$ with even product).',
      prerequisiteTerms: ['Multiplication Rule', 'Combination'],
    },
    {
      term: 'Complement Counting',
      symbol: '$|A| = |\\Omega| - |A^c|$',
      category: 'Probability & Stats',
      plainEnglish:
        'Instead of painfully counting all the messy ways an event can happen, you count the tiny **opposite world** where it completely fails, then subtract from the total.',
      whyItExists:
        'Phrases like "at least one", "even product", or "not all same" explode into dozens of overlapping cases if counted directly. Flipping to the opposite ("none at all" / "all odd") collapses the problem to one term.',
      howItWorks: [
        '**Symbol Decoding:** $A^c$ (read "$A$ complement") is every outcome in $\\Omega$ that is NOT in $A$, so $A$ and $A^c$ partition $\\Omega$ with zero overlap.',
        '**Exam Trigger Phrases:** Spot "at least one", "even product" (opposite: all odd!), or "at least one collision" (opposite: all distinct!) and flip immediately.',
      ],
      tinyExample: 'Among $7$ non-empty subsets of $\\{1,2,3\\}$, $3$ use only odd numbers, so $7 - 3 = 4$ have an even product.',
      howItConnects:
        'Crushes **GATE DA 2026 Q.19** (even subset products) and generalizes to the Complement Product Rule $1 - (1-p)^n$ in Ch.3.',
      prerequisiteTerms: ['Sample Space', 'Power Set & Subset Count'],
    },
    {
      term: 'Stars-and-Bars',
      symbol: '$\\binom{n+k-1}{k-1}$',
      category: 'Probability & Stats',
      plainEnglish:
        'A visual trick for distributing $n$ **identical** units (stars) into $k$ **distinct** bins by placing $k-1$ vertical divider bars between them. Notice you always use $k-1$ bars — one fewer than the number of bins!',
      whyItExists:
        'Counts non-negative integer solutions to $x_1 + x_2 + \\dots + x_k = n$ (like word-count vectors, identical balls in distinct boxes, or polynomial monomials) in a single binomial coefficient.',
      howItWorks: [
        '**Non-Negative ($x_i \\ge 0$, empty bins allowed):** Arrange $n$ stars and $k - 1$ bars in $\\binom{n + k - 1}{k - 1}$ ways.',
        '**Strictly Positive ($x_i \\ge 1$, every bin gets $\\ge 1$):** Pre-drop $1$ star into each of the $k$ bins first, leaving $n - k$ stars to distribute freely: $\\binom{(n - k) + k - 1}{k - 1} = \\binom{n - 1}{k - 1}$.',
        '**Custom Lower Bounds ($x_i \\ge c_i$):** Substitute $y_i = x_i - c_i \\ge 0$ to reduce the target sum to $n - \\sum c_i$ and apply the standard formula!',
      ],
      tinyExample: 'Non-negative integer solutions to $x_1 + x_2 + x_3 = 5$: $\\binom{5+3-1}{3-1} = \\binom{7}{2} = 21$.',
      howItConnects:
        'Classic GATE DA combinatorics staple for integer-equation counts and distributing identical resources across labeled buckets.',
      prerequisiteTerms: ['Combination'],
    },
    {
      term: 'Inclusion-Exclusion Principle',
      symbol: '$|A \\cup B| = |A| + |B| - |A \\cap B|$',
      category: 'Probability & Stats',
      plainEnglish:
        'A bookkeeping correction for **overlapping sets**: if you simply add $|A| + |B|$, everyone sitting in the overlap gets counted twice, so you subtract pairwise overlaps, add back triple overlaps, and alternate.',
      whyItExists:
        'Naive addition overcounts elements belonging to multiple categories (like numbers divisible by both $3$ and $5$, or events that are not mutually exclusive). Inclusion-Exclusion fixes the overlap exactly.',
      howItWorks: [
        '**Symbol Decoding:** $\\cup$ means "union (OR)" and $\\cap$ means "intersection (AND / overlap)".',
        '**3-Set Alternating Pattern:** $|A \\cup B \\cup C| = \\sum |A_i| - \\sum |A_i \\cap A_j| + |A \\cap B \\cap C|$ (add singles, subtract pairs, add triples).',
      ],
      tinyExample: 'In $\\{1,\\dots,60\\}$, multiples of $3$ or $5$ equal $20 + 12 - 4 = 28$.',
      howItConnects:
        'Directly transfers to Probability’s union law $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ in Ch.2 and derangement/onto counting.',
      prerequisiteTerms: ['Sample Space', 'Complement Counting'],
    },
    {
      term: 'Bijection',
      symbol: '$f: A \\to B$',
      category: 'Probability & Stats',
      plainEnglish:
        'A perfect one-to-one pairing between two sets where every input gets its own unique partner and nothing in $B$ is left out. On $\\{1,\\dots,n\\}$, a bijection is simply a rearrangement (permutation) of the $n$ elements.',
      whyItExists:
        'If two finite sets have a bijection between them, they MUST have the exact same size — letting you count a hard set by pairing it 1-to-1 with an easy set (like binary strings or stars-and-bars)!',
      howItWorks: [
        '**On a Finite Set of Size $n$:** A bijection $f: \\{1,\\dots,n\\} \\to \\{1,\\dots,n\\}$ is literally one of the $n!$ permutations.',
        '**Invertible Guarantee:** Every bijection has a unique inverse $f^{-1}$ that reverses every arrow cleanly.',
      ],
      tinyExample: 'Swapping $1 \\leftrightarrow 2$ and keeping $3$ fixed is a bijection on $\\{1, 2, 3\\}$.',
      howItConnects:
        'Links Module 1 functions straight into permutation/involution counting (**GATE DA 2026 Q.33**).',
      prerequisiteTerms: ['Permutation'],
    },
    {
      term: 'Fixed Point & 2-Cycle',
      category: 'Probability & Stats',
      plainEnglish:
        'In a permutation, a **fixed point** stays right where it started ($f(a)=a$), while a **2-cycle** is a mutual buddy swap ($f(a)=b$ and $f(b)=a$). Breaking a permutation into cycles makes counting self-inverse maps effortless.',
      whyItExists:
        'Every permutation splits cleanly into non-overlapping loops (cycles). Recognizing which cycle lengths are allowed (only length $1$ and length $2$ for involutions!) turns abstract function conditions into elementary pairing counts.',
      howItWorks: [
        '**Fixed Point (1-Cycle):** $f(a) = a$ — element maps directly to itself.',
        '**Transposition (2-Cycle):** $f(a) = b$ and $f(b) = a$ ($a \\neq b$) — applying $f$ twice returns both $a$ and $b$ home.',
        '**Counting $k$ Disjoint 2-Cycles:** Choose $2k$ elements in $\\binom{n}{2k}$ ways and pair them up in $\\frac{(2k)!}{2^k k!}$ ways (dividing by $2^k$ for swap order and $k!$ for pair order).',
      ],
      tinyExample: 'In $f(1)=2, f(2)=1, f(3)=3$, element $3$ is a fixed point and $(1\\,2)$ is a $2$-cycle.',
      howItConnects:
        'Essential building block for counting involutions in **GATE DA 2026 Q.33**.',
      prerequisiteTerms: ['Bijection', 'Combination'],
    },
    {
      term: 'Involution',
      symbol: '$f(f(n)) = n$',
      category: 'Probability & Stats',
      plainEnglish:
        'A bijection that undoes itself when you apply it twice — just like toggling a light switch twice brings you back to where you started. It can only contain **fixed points** and disjoint **$2$-cycles**.',
      whyItExists:
        'Counting how many self-inverse permutations exist on $n$ elements is a classic recurrence and pairing problem directly tested in GATE DA.',
      howItWorks: [
        '**Cycle Restriction:** Because $f^2(x) = x$, every cycle length must divide $2$ — so ONLY $1$-cycles (fixed points) and $2$-cycles (mutual swaps) are allowed!',
        '**Fast Recurrence ($I_n$):** Element $n$ either stays fixed ($I_{n-1}$ ways for the rest) OR swaps with one of the other $n - 1$ elements ($(n - 1)I_{n-2}$ ways), giving $I_n = I_{n-1} + (n - 1)I_{n-2}$ with $I_0 = 1, I_1 = 1$.',
      ],
      tinyExample: 'On $\\{1, 2, 3, 4\\}$, there are $I_4 = 1 + 6 + 3 = 10$ involutions.',
      howItConnects:
        'Directly solves **GATE DA 2026 Q.33** (counting involutions via $I_n = I_{n-1} + (n-1)I_{n-2}$).',
      prerequisiteTerms: ['Bijection', 'Fixed Point & 2-Cycle'],
    },
  ],
  generatorId: 'stars-bars-gen',
  concepts: [
    {
      id: 'm2-c1-1',
      title: 'Multiplication Rule, Subsets & Complement Counting',
      subtitle: 'Flipping hard "at least one" counts into trivial "none at all" complements',
      priority: 'core-pillar',
      buildsOn: 'Basic arithmetic & Module 1 bijections',
      whyStudy:
        'Before you can compute a single finite probability ($\\text{favorable} / \\text{total}$), you have to know how to count huge collections of outcomes accurately without listing them one by one. In Machine Learning and Data Science, counting shows up constantly — from measuring how many binary feature combinations exist ($2^K$ subsets) to calculating the chance that a random sample contains **at least one** target item (like **GATE DA 2026 Q.19** on subsets of $\\{1, \\dots, 2026\\}$). Trying to list "at least one" cases directly explodes into thousands of overlapping cases; learning to count via **independent choices** and the **complement shortcut** turns impossible-looking problems into 2-line arithmetic.',
      groundRules: [
        '**The Independent-Stage Product Rule:** If a decision happens in sequential stages where stage 1 has $a$ choices and, *no matter which choice you made*, stage 2 always has $b$ choices, the total number of complete paths is $a \\times b$ (never $a + b$).',
        '**Order-Matters ($P$) vs. Order-Ignored ($\\binom{n}{r}$):** Choosing $r$ items from $n$ distinct items *in ranked order* gives $P(n,r) = n(n-1)\\cdots(n-r+1)$. If order does NOT matter (a committee or set), every chosen group of $r$ items has been counted $r!$ times in different orders, so dividing by $r!$ (where $r! = r \\times (r-1) \\times \\dots \\times 1$) removes the duplicate shuffles to give $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$.',
        '**Binary Switch Rule for Subsets:** Building any subset of an $n$-item set is equivalent to walking down the $n$ items and flipping an independent **IN / OUT** switch ($2$ choices) for each item — forcing exactly $2^n$ total subsets (which ALWAYS includes the empty set $\\emptyset$, so **non-empty** subsets equal $2^n - 1$).',
        '**The Complement Flip Law:** Every outcome in the full universe $\\Omega$ either satisfies condition $A$ or fails it (belongs to the complement $A^c$, with zero overlap). Therefore $|A| = |\\Omega| - |A^c|$ (where $|S|$ simply means the count of items inside set $S$) — whenever "at least one" is messy, count "zero of them" and subtract from the total!',
      ],
      toyExample: {
        title: '3-Item Subset Toggle & Product Parity',
        scenario:
          'Take the small set $S = \\{1, 2, 3\\}$. You pick a non-empty subset $T \\subseteq S$ (where $\\subseteq$ means "contained inside") and multiply all numbers inside $T$. How many non-empty subsets have an **even** product?',
        walkthroughSteps: [
          '1. **Count all subsets:** Each of the $3$ numbers says either **IN** or **OUT** ($2 \\times 2 \\times 2 = 8$ subsets). Drop the empty set $\\emptyset$ to get $2^3 - 1 = 7$ non-empty subsets.',
          '2. **Direct attempt gets messy:** A product is even if $T$ contains $2$ alone, or $2$ with $1$, or $2$ with $3$, etc. With $2026$ numbers, listing cases directly is hopeless!',
          '3. **Flip to the complement:** When is a product of integers **ODD**? Only when **every single chosen element is odd**!',
          '4. **Count the complement in 1 line:** The odd elements are $\\{1, 3\\}$ ($2$ elements), giving $2^2 - 1 = 3$ non-empty all-odd subsets: $\\{1\\}, \\{3\\}, \\{1,3\\}$.',
          '5. **Subtract:** Even-product subsets $= 7 - 3 = 4$. (Check: $\\{2\\}, \\{1,2\\}, \\{2,3\\}, \\{1,2,3\\}$ — exact match!)',
        ],
        ahaMoment:
          'Notice the pattern here: whenever a counting condition says **"at least one..."** (at least one even number, at least one head, at least one defect), flipping to the complement **"zero of them"** almost always collapses the whole mess into one clean product!',
      },
      theoremAndFormula: {
        statement:
          'For $n$ distinct items, the number of ordered $r$-permutations is $P(n,r) = \\frac{n!}{(n-r)!}$, the number of unordered $r$-combinations is $\\binom{n}{r}$ (read "$n$ choose $r$"), the total number of subsets in the power set $\\mathcal{P}(S)$ is $2^{|S|}$, and for any event $A \\subseteq \\Omega$, $|A| = |\\Omega| - |A^c|$.',
        formulaLatex:
          '\\binom{n}{r} = \\frac{n!}{r!(n-r)!}, \\qquad |\\mathcal{P}(S)| = 2^{|S|}, \\qquad |A| = |\\Omega| - |A^c|',
        plainEnglishDecoding:
          'Unpack every symbol right away: $n!$ ("$n$ factorial") multiplies all whole numbers from $n$ down to $1$ (with $0! = 1$ by convention), $|S|$ counts the elements in set $S$, and $A^c$ is everything in the universe $\\Omega$ outside $A$. Ask yourself one quick question first: does order matter? If yes, multiply your choices stage by stage to get $P(n,r)$. If no, divide out the $r!$ internal shuffles to get $\\binom{n}{r}$. And whenever each element gets an independent yes/no switch, you immediately get $2^n$.',
        workedMiniExamples: [
          {
            prompt:
              'How many 4-digit integers without repeated digits can be formed from $\\{1, 3, 4, 6, 7\\}$ that are divisible by $3$? (GATE DA 2024 Q.3)',
            solution:
              'Sum of all 5 digits is $1+3+4+6+7 = 21$, which is divisible by $3$. Choosing 4 digits means excluding 1 digit. The remaining 4-digit sum is divisible by $3$ iff the **excluded** digit is divisible by $3$, namely $3$ or $6$. Each valid 4-digit pool arranges in $4! = 24$ ways. Total $= 2 \\times 24 = 48$.',
          },
          {
            prompt:
              'How many non-empty subsets of $\\{1, 2, \\dots, 10\\}$ have an even product?',
            solution:
              'Total non-empty subsets $= 2^{10} - 1 = 1023$. Odd numbers are $\\{1, 3, 5, 7, 9\\}$ ($5$ numbers), giving $2^5 - 1 = 31$ non-empty all-odd subsets. Even-product subsets $= (2^{10}-1) - (2^5-1) = 2^{10} - 2^5 = 2^5(2^5 - 1) = 992$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'The number of subsets of $\\{1,\\dots,n\\}$ with an odd product is $2^{n/2}$ (when $n$ is even).',
          reality: 'If "non-empty subset" is required, you MUST subtract $1$ for $\\emptyset$, giving $2^{n/2} - 1$!',
          counterExample: 'For $S=\\{1,2\\}$, odd-product non-empty subsets is just $\\{1\\}$ ($2^1 - 1 = 1$, not $2$).',
        },
        {
          myth: 'Choosing a President and Vice-President from $10$ students is $\\binom{10}{2} = 45$.',
          reality: 'The roles are distinct (order matters!), so it is $P(10, 2) = 10 \\times 9 = 90$.',
          counterExample: '(Alice = Pres, Bob = VP) $\\neq$ (Bob = Pres, Alice = VP).',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 2,
          topic: 'Finite Equally Likely Probability (GATE 2026 Q.19)',
          whyItMatters:
            'GATE 2026 Q.19 scaled the exact toy example above to $\\{1, \\dots, 2026\\}$, dividing $2^{1013}(2^{1013}-1)$ by $2^{2026}-1$.',
          pyqProof: 'GATE DA 2026 · Q.19 (1M MCQ)',
        },
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'Feature Subsets & Naive Bayes Parameter Counting',
          whyItMatters:
            'Counting binary feature configurations ($2^K$) vs. conditional independence factorization ($2K+1$ parameters) uses the exact subset exponent $2^K$.',
          pyqProof: 'GATE DA 2024 · Q.20 (1M MCQ)',
        },
      ],
    },
    {
      id: 'm2-c1-2',
      title: 'Stars and Bars: Non-Negative vs. Positive Integer Solutions',
      subtitle: 'Turning integer equations into arranging identical stars and divider bars',
      priority: 'high-yield',
      buildsOn: 'Combinations $\\binom{n}{r}$',
      whyStudy:
        'Suppose you want to know how many different Bag-of-Words histograms a $20$-word email can form over $4$ keywords, or how many ways $20$ identical compute credits can be split across $4$ servers ($n_1 + n_2 + n_3 + n_4 = 20$, tested directly in **GATE DA 2026 Q.20**). Standard power counting ($k^n$) fails completely because the $20$ units are **identical** — only the *count* inside each bin matters, not which specific unit landed where. **Stars and Bars** solves this cleanly by converting every integer sum into a simple line of identical stars (`*`) separated by divider walls (`|`), reducing the whole problem to a single binomial coefficient $\\binom{\\cdot}{\\cdot}$.',
      groundRules: [
        '**Identical Items vs. Distinct Bins Only:** Stars-and-Bars applies ONLY when the $n$ objects being distributed are **indistinguishable** (identical laddoos, coins, or unit counts) and the $k$ bins/variables ($x_1, \\dots, x_k$) are **distinct** (order of the tuple matters: $(2, 0)$ differs from $(0, 2)$).',
        '**$k$ Bins Always Need Exactly $k - 1$ Divider Bars:** Think of slicing a single loaf of bread into $k$ pieces — you make **$k - 1$** cuts, never $k$. Putting $k - 1$ bars among $n$ stars creates $n + k - 1$ total slots; choosing where the $k - 1$ bars sit automatically fixes every bin’s count.',
        '**Adjacent Bars Mean an Empty Bin ($x_i = 0$):** Because two bars are allowed to sit right next to each other (`||`) or at the very start/end, any bin can naturally receive $0$ stars — that is why the unconstrained formula $\\binom{n+k-1}{k-1}$ counts **non-negative** ($x_i \\ge 0$) solutions.',
        '**Lower Bounds Are Just Pre-Paid Stars:** Whenever a bin requires at least $L_i$ items ($x_i \\ge L_i$), simply hand $L_i$ stars to bin $i$ *before* the game starts! Define the leftover variable $x_i\' = x_i - L_i \\ge 0$; your total pool shrinks to $n\' = n - \\sum L_i$ and drops straight back into the $\\ge 0$ formula.',
      ],
      toyExample: {
        title: '5 Identical Laddoos Shared Among 3 Children',
        scenario:
          'You have $5$ identical laddoos (`* * * * *`) to give to $3$ distinct children ($n_1 + n_2 + n_3 = 5$, $n_i \\ge 0$). How many distributions exist?',
        walkthroughSteps: [
          '1. **Encode distributions as pictures:** Write $5$ stars and $2$ vertical divider bars (`|`). Everything left of bar 1 goes to Child 1, between bars goes to Child 2, right of bar 2 goes to Child 3.',
          '2. **Check concrete codes:** `** | ** | *` means $(2, 2, 1)$. `| *** | **` means $(0, 3, 2)$. `***** | |` means $(5, 0, 0)$.',
          '3. **Count the codes:** Every picture has $5 + 2 = 7$ slots total, and you just choose which $2$ slots hold the bars (the remaining $5$ hold stars). That is $\\binom{7}{2} = \\frac{7 \\times 6}{2} = 21$!',
          '4. **Now require every child to get at least 1 ($n_i \\ge 1$):** Pre-give $1$ laddoo to each of the $3$ children first! Only $5 - 3 = 2$ laddoos remain to distribute freely ($n_i\' \\ge 0$), giving $\\binom{2 + 2}{2} = \\binom{4}{2} = 6$ (equivalently, place $2$ bars in the $4$ gaps strictly between the $5$ stars: $\\binom{5-1}{3-1} = 6$).',
        ],
        ahaMoment:
          'Here is the key habit to lock in: with $k$ variables, you always draw **$k - 1$ divider bars** (never $k$). And if every bin must get at least $1$ ($n_i \\ge 1$), simply pre-pay $1$ star to each bin first—shrinking your remaining pile from $n$ down to $n - k$!',
      },
      theoremAndFormula: {
        statement:
          'The count (written $\\#\\{\\dots\\}$) of integer tuples $(x_1, \\dots, x_k)$ summing to $n$ equals $\\binom{n+k-1}{k-1}$ when every $x_i \\ge 0$, and $\\binom{n-1}{k-1}$ when every $x_i \\ge 1$ (for $n \\ge k$). Arbitrary lower bounds $x_i \\ge L_i$ reduce to the $x_i\' \\ge 0$ case by substituting $x_i\' = x_i - L_i$ with reduced sum $n\' = n - \\sum_{i=1}^k L_i$.',
        formulaLatex:
          '\\#\\{x_1+\\dots+x_k = n,\\; x_i \\ge 0\\} = \\binom{n+k-1}{k-1}, \\qquad \\#\\{x_1+\\dots+x_k = n,\\; x_i \\ge 1\\} = \\binom{n-1}{k-1}',
        plainEnglishDecoding:
          'Read $\\binom{n+k-1}{k-1}$ out loud as: "Out of $n$ identical stars plus $k - 1$ divider walls, choose which $k - 1$ positions hold the walls." (By combination symmetry $\\binom{N}{r} = \\binom{N}{N-r}$, choosing the $k-1$ bar slots gives the exact same number as choosing the $n$ star slots.) Once you pre-fill each bin with its minimum quota $L_i$, whatever is left over ($n\' = n - \\sum L_i$) drops straight into the base formula $\\binom{n\'+k-1}{k-1}$.',
        workedMiniExamples: [
          {
            prompt:
              'Find the number of integer solutions to $x_1 + x_2 + x_3 = 8$ with $x_1 \\ge 2,\\; x_2 \\ge 1,\\; x_3 \\ge 0$.',
            solution:
              'Set $x_1\' = x_1 - 2 \\ge 0$, $x_2\' = x_2 - 1 \\ge 0$, $x_3\' = x_3 \\ge 0$. Then $x_1\' + x_2\' + x_3\' = 8 - 2 - 1 = 5$. With $n\' = 5$ and $k = 3$: $\\binom{5 + 3 - 1}{3 - 1} = \\binom{7}{2} = 21$.',
          },
          {
            prompt:
              'A random non-negative integer solution to $n_1 + n_2 + n_3 + n_4 = 20$ is chosen uniformly. What is the probability that all $n_i > 0$? (GATE DA 2026 Q.20)',
            solution:
              'Total non-negative solutions ($n=20, k=4$): $\\binom{20+4-1}{4-1} = \\binom{23}{3}$. Positive solutions ($n_i \\ge 1$): $\\binom{20-1}{4-1} = \\binom{19}{3}$. Probability $= \\frac{\\binom{19}{3}}{\\binom{23}{3}} = \\frac{969}{1771} \\approx 0.547$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'For $x_1 + x_2 + x_3 + x_4 = 20$ ($x_i \\ge 0$), the answer is $\\binom{23}{4}$.',
          reality: 'There are $k-1 = 3$ bars, not $4$, so the bottom index is $k-1 = 3$, giving $\\binom{23}{3}$ (or equivalently $\\binom{23}{20}$, NOT $\\binom{23}{4}$)!',
          counterExample: 'For $k=2$ bins and $n=1$ star ($x_1+x_2=1$), there are $2$ solutions $(1,0),(0,1)$: $\\binom{1+2-1}{2-1} = \\binom{2}{1} = 2$, whereas $\\binom{2}{2} = 1$ (wrong!).',
        },
        {
          myth: 'Stars-and-Bars counts the ways to place $5$ **distinct** balls into $3$ distinct boxes.',
          reality: 'Distinct balls into distinct boxes gives $3^5 = 243$ ways (each ball independently picks a box). Stars-and-Bars ONLY applies when the balls/units are **identical**!',
          counterExample: '$n=2$ distinct balls $\\{a,b\\}$ in $k=2$ boxes has $2^2 = 4$ ways, while Stars-and-Bars gives $\\binom{3}{1} = 3$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'Multinomial Naive Bayes & Bag-of-Words Histograms',
          whyItMatters:
            'A document of length $N$ over a vocabulary of size $V$ produces a word-count vector $(c_1,\\dots,c_V)$ with $\\sum c_i = N$ — exactly a Stars-and-Bars lattice point!',
        },
      ],
    },
    {
      id: 'm2-c1-3',
      title: 'Inclusion-Exclusion Principle & Upper-Bounded Counting',
      subtitle: 'Correcting double-counts cleanly across overlapping conditions',
      priority: 'high-yield',
      buildsOn: 'Basic sets & Stars-and-Bars',
      whyStudy:
        'Real counting and probability problems almost never hand you cleanly separated groups — numbers can be divisible by *both* $3$ and $5$, students can know *both* Python and SQL, and in Stars-and-Bars a bin can have an **upper cap** like $x_i \\le 5$ (so two bins might both overflow at once!). If you naively add group sizes together, every overlapping item gets double- or triple-counted. The **Inclusion-Exclusion Principle (IEP)** gives an exact algebraic bookkeeping rule to cancel every overcount and undercount automatically, and it scales seamlessly from finite sets to probability unions ($P(A \\cup B)$) and ML generalization bounds.',
      groundRules: [
        '**Every Valid Element Must Have Net Tally = $+1$:** The whole goal of Inclusion-Exclusion is to make sure every element belonging to *at least one* set ends up counted a net total of $+1$, and every element outside all sets stays at $0$.',
        '**Alternating Sign Rhythm ($+\\; -\\; +\\; -$):** Adding all single sets overcounts pairwise overlaps (counted twice instead of once), so you **subtract** all pairwise intersections ($A \\cap B$, where $\\cap$ means "AND / overlap"). That accidentally wipes out triple overlaps ($+3 - 3 = 0$), so you **add back** all triple intersections, and keep alternating signs by intersection size.',
        '**Upper Bounds Flip Into "Bad" Lower Bounds:** Stars-and-Bars cannot directly enforce an upper cap like $x_i \\le U_i$. Instead, define the **bad event** $B_i$ as violating the cap: $x_i \\ge U_i + 1$ (a lower bound!), count the union of all bad events via IEP, and subtract from the unconstrained total.',
        '**Floor Shortcut for Multiples:** The count of positive integers in $\\{1, 2, \\dots, N\\}$ divisible by $d$ is always the floor $\\lfloor N / d \\rfloor$ (divide and drop the decimal remainder). For divisibility by *both* $a$ and $b$, use their least common multiple $\\text{lcm}(a, b)$ — never blindly multiply $a \\times b$ if they share a common factor!',
      ],
      toyExample: {
        title: 'Two-Skill Survey in a 10-Student Lab',
        scenario:
          'In a $10$-student lab, $6$ students know Python and $5$ know SQL, while $2$ know both Python and SQL. How many students know at least one of the two?',
        walkthroughSteps: [
          '1. **Naive sum fails:** $6 + 5 = 11 > 10$ — impossible in a $10$-student room!',
          '2. **Spot the overcount:** The $2$ bilingual students sit inside the Python group AND inside the SQL group, so they were counted **twice**.',
          '3. **Subtract the overlap once:** $6 + 5 - 2 = 9$ students know Python or SQL (and $10 - 9 = 1$ knows neither).',
          '4. **Why 3 sets flip sign again:** In $|A|+|B|+|C| - |A\\cap B|-|B\\cap C|-|A\\cap C|$, an element in all three $A\\cap B\\cap C$ was added $3$ times and subtracted $3$ times ($3-3=0$), so we **add back** $+|A\\cap B\\cap C|$!',
        ],
        ahaMoment:
          'Think of Inclusion-Exclusion as a gentle overcount-and-repair rhythm: **Add singles, Subtract pairs, Add triples, Subtract quadruples**—so every valid element ends up counted a net total of exactly $+1$.',
      },
      theoremAndFormula: {
        statement:
          'For finite sets $A_1, \\dots, A_m$, the size (cardinality $|\\cdot|$) of their union $\\bigcup_{i=1}^m A_i$ (elements in *at least one* set) alternates signs by the number $k$ of sets intersected together.',
        formulaLatex:
          '|A \\cup B| = |A| + |B| - |A \\cap B|, \\qquad \\left|\\bigcup_{i=1}^m A_i\\right| = \\sum_{k=1}^m (-1)^{k-1} \\sum_{1\\le i_1<\\dots<i_k\\le m} |A_{i_1} \\cap \\dots \\cap A_{i_k}|',
        plainEnglishDecoding:
          'Unpack the big formula piece by piece: $\\cup$ means "OR (union)", $\\cap$ means "AND (overlap)", and $(-1)^{k-1}$ simply generates the alternating sign ($+1$ for $k=1$ singles, $-1$ for $k=2$ pairs, $+1$ for $k=3$ triples). Start by adding each individual set, subtract every pairwise overlap you double-counted, and add back any triple overlap you just removed too many times. Paired with Stars-and-Bars, defining a "bad violation $B_i$" as $x_i \\ge U_i + 1$ lets you handle upper bounds without tedious case-listing.',
        workedMiniExamples: [
          {
            prompt:
              'How many integers in $\\{1, 2, \\dots, 100\\}$ are divisible by $2$ or $5$?',
            solution:
              '$|A_2| = \\lfloor 100/2 \\rfloor = 50$, $|A_5| = \\lfloor 100/5 \\rfloor = 20$, $|A_2 \\cap A_5| = |A_{10}| = \\lfloor 100/10 \\rfloor = 10$. Union $= 50 + 20 - 10 = 60$.',
          },
          {
            prompt:
              'Count integer solutions to $x_1 + x_2 + x_3 = 10$ with $0 \\le x_i \\le 5$ for all $i$.',
            solution:
              'Unrestricted non-negative solutions: $\\binom{10+3-1}{2} = \\binom{12}{2} = 66$. Let $B_i$ be the bad event $x_i \\ge 6$. For one bad bin (3 choices), pre-assign $6$: $\\binom{(10-6)+3-1}{2} = \\binom{6}{2} = 15$, so $3 \\times 15 = 45$. Two bad bins require $6+6=12 > 10$, impossible ($0$). Valid $= 66 - 45 + 0 = 21$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'For 3 sets, $|A \\cup B \\cup C| = |A| + |B| + |C| - |A\\cap B| - |B\\cap C| - |A\\cap C| - |A\\cap B\\cap C|$.',
          reality: 'The triple intersection sign is **PLUS** ($+ |A\\cap B\\cap C|$), not minus!',
          counterExample: 'If $A=B=C=\\{1\\}$, $1+1+1-1-1-1+1 = 1$, whereas subtracting gives $-1$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 2,
          topic: 'Probability Union & Boole’s Inequality',
          whyItMatters:
            'Replacing $|\\cdot|$ with $P(\\cdot)$ gives $P(\\bigcup A_i) \\le \\sum P(A_i)$, used directly in PAC learning generalization proofs.',
        },
      ],
    },
    {
      id: 'm2-c1-4',
      title: 'Permutation Cycles, Fixed Points & Involutions',
      subtitle: 'Counting self-inverse bijections via disjoint fixed points and 2-cycles',
      priority: 'sleeping-giant',
      buildsOn: 'Module 1 Bijections & Involutions',
      whyStudy:
        'A permutation is simply a reversible shuffle of $n$ items, and looking at how items jump around reveals hidden **cycles** (closed loops). In **GATE DA 2026 Q.33**, the exam asked directly for the number of bijections on $\\{1, 2, 3, 4\\}$ that undo themselves in two steps ($f(f(n)) = n$, called **involutions**). Trying to inspect all $4! = 24$ (or $5! = 120$) permutations by hand under exam stress is slow and error-prone. Decomposing a permutation into disjoint cycles reduces the entire question to counting simple **fixed points** and **swap pairs** — turning a brute-force slog into a 15-second exact count.',
      groundRules: [
        '**Every Permutation Splits Into Disjoint Cycles:** Follow any item under $f$ ($a \\to f(a) \\to f(f(a)) \\to \\dots$); because the set is finite and $f$ is one-to-one, every item MUST eventually loop back to itself, partitioning all $n$ elements into non-overlapping closed loops.',
        '**The $f(f(x)) = x$ Cycle Ceiling:** Applying a cycle of length $L$ twice advances every element by $2$ steps around the loop. It lands back on the start ONLY if $L$ divides $2$ — meaning every cycle has length **$1$** (stays fixed) or **$2$** (swaps with one buddy). Any cycle of length $3$ or more breaks $f(f(x)) = x$!',
        '**Order of Forming Disjoint Pairs Does Not Matter:** When selecting $k$ disjoint swap pairs one after another (e.g., $\\binom{4}{2}\\binom{2}{2}$), picking $\\{1,2\\}$ first and $\\{3,4\\}$ second creates the exact same function as picking $\\{3,4\\}$ first and $\\{1,2\\}$ second — so you MUST divide by $k!$ to avoid overcounting.',
        '**The Two-Choice Recurrence Split:** Focus on the last element $n$: either $n$ stays fixed ($1$ choice, leaving $I_{n-1}$ valid ways for the remaining $n-1$ items) OR $n$ swaps with one of the other $n-1$ elements ($n-1$ choices, leaving $I_{n-2}$ valid ways for the remaining $n-2$ items).',
      ],
      toyExample: {
        title: 'Counting Self-Reversing Locker Swaps on 4 Lockers',
        scenario:
          'A permutation $f$ on $\\{1, 2, 3, 4\\}$ satisfies $f(f(n)) = n$ for all $n$. How many such bijections exist?',
        walkthroughSteps: [
          '1. **Cycle constraint:** Applying $f$ twice returns every element to itself. Thus every element either stays **fixed** ($f(a)=a$, a 1-cycle) or belongs to a **mutual swap pair** ($f(a)=b, f(b)=a$, a 2-cycle). Longer cycles ($3$-cycles or $4$-cycles) fail $f(f(n))=n$!',
          '2. **Case 0 swaps (4 fixed):** Just the identity map $\\to 1$ way.',
          '3. **Case 1 swap (2 fixed, 1 pair):** Choose which $2$ elements swap: $\\binom{4}{2} = 6$ ways.',
          '4. **Case 2 swaps (0 fixed, 2 pairs):** Pair up $4$ elements into two unlabeled buddies: pick a partner for `1` ($3$ choices), and the remaining two must pair ($1$ choice) $\\to 3$ ways: $(1\\,2)(3\\,4),\\; (1\\,3)(2\\,4),\\; (1\\,4)(2\\,3)$.',
          '5. **Sum:** $1 + 6 + 3 = 10$ involutions!',
        ],
        ahaMoment:
          'Look closely at just element $n$: either it stays fixed ($f(n)=n$, leaving $I_{n-1}$ ways for everyone else), OR it pairs up with one of the other $(n-1)$ elements (leaving $I_{n-2}$ ways for the rest). That single observation hands you the recurrence $I_n = I_{n-1} + (n-1)I_{n-2}$!',
      },
      theoremAndFormula: {
        statement:
          'The number $I_n$ of involutions — bijections $f: \\{1,\\dots,n\\} \\to \\{1,\\dots,n\\}$ satisfying $f \\circ f = \\text{id}$ (meaning $f(f(x)) = x$ for every $x$) — equals the sum over choosing $k$ disjoint swap pairs, and obeys a fast 2-term recurrence.',
        formulaLatex:
          'I_n = I_{n-1} + (n-1)I_{n-2} \\quad (I_0=1,\\; I_1=1), \\qquad I_n = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\binom{n}{2k}(2k-1)!!',
        plainEnglishDecoding:
          'Unpack the unfamiliar double-factorial symbol right away: $(2k-1)!!$ simply multiplies all odd integers from $1$ up to $2k-1$ (for example, $3!! = 3 \\times 1 = 3$ and $5!! = 5 \\times 3 \\times 1 = 15$, which counts the ways to pair up $2k$ items into $k$ unlabeled pairs, while $\\lfloor n/2 \\rfloor$ is the maximum number of pairs that fit inside $n$ items). In practice, the recurrence is even faster — you can step up to $n=6$ in five seconds flat: $I_1=1,\\; I_2=2,\\; I_3=4,\\; I_4=10,\\; I_5=26,\\; I_6=76$. Just remember: if you count $k$ swap pairs by choosing them one after another, divide by $k!$ because the order in which you formed the pairs does not matter.',
        workedMiniExamples: [
          {
            prompt: 'Compute $I_5$ (involutions on $\\{1,2,3,4,5\\}$).',
            solution:
              'Using $I_n = I_{n-1} + (n-1)I_{n-2}$: $I_4 = 10$, $I_3 = 4$, so $I_5 = I_4 + 4 I_3 = 10 + 4(4) = 26$.',
          },
          {
            prompt: 'Why does $\\binom{4}{2}\\binom{2}{2} = 6$ overcount 2-pair involutions on 4 elements?',
            solution:
              'Picking $\\{1,2\\}$ first and $\\{3,4\\}$ second produces the exact same bijection as picking $\\{3,4\\}$ first and $\\{1,2\\}$ second. Divide by $2! = 2$ to get $6/2 = 3$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'For $f(f(n)) = n$, $f$ must be the identity $f(n) = n$, or a derangement with no fixed points.',
          reality: 'An involution can mix fixed points and 2-cycles freely — ONLY cycles of length $\\ge 3$ are forbidden!',
          counterExample: '$f(1)=2, f(2)=1, f(3)=3, f(4)=4$ has two fixed points and one 2-cycle, and satisfies $f(f(n))=n$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 2,
          topic: 'Direct PYQ Match (GATE 2026 Q.33)',
          whyItMatters:
            'GATE DA 2026 Q.33 asked directly for the count of bijections $f:\\{1,2,3,4\\}\\to\\{1,2,3,4\\}$ with $f(f(n))=n$ (`10`).',
          pyqProof: 'GATE DA 2026 · Q.33 (1M NAT)',
        },
      ],
    },
  ],
  howToThinkPlaybook: [
    {
      id: 'm2-c1-ht1',
      title: 'The 2026-Element Subset Trap: Flipping Parity to the Complement',
      difficulty: 'Tricky GATE 2-Mark',
      relatedPyqs: ['GATE DA 2026 · Q.19'],
      problemStatement:
        'A non-empty subset $T$ is chosen uniformly at random from $S = \\{1, 2, \\dots, 2026\\}$. What is the probability that the product of all elements in $T$ is even?',
      triggerCue:
        'Huge set size ($2026$) + **"product is even"** (which secretly means **"at least one element is even"**).',
      bruteForceTrap:
        'Trying to count subsets with exactly 1 even number, 2 even numbers, ..., 1013 even numbers forces a huge binomial sum $\\sum_{k=1}^{1013}\\binom{1013}{k} 2^{1013}$.',
      mentalShift:
        'Ask the opposite: **When is an integer product ODD?** Only when **zero** even numbers are chosen! Every element of $T$ must come from the odd half $\\{1, 3, \\dots, 2025\\}$.',
      steps: [
        {
          label: '1. Count total sample space $|\\Omega|$',
          detail:
            'There are $2^{2026}$ subsets of $S$. Excluding the empty set $\\emptyset$ gives $|\\Omega| = 2^{2026} - 1$.',
        },
        {
          label: '2. Count the bad event (odd product)',
          detail:
            'Half of $1..2026$ are odd ($1013$ elements). Non-empty subsets using only odd elements: $2^{1013} - 1$.',
        },
        {
          label: '3. Subtract and factor',
          detail:
            'Even-product subsets $= (2^{2026} - 1) - (2^{1013} - 1) = 2^{2026} - 2^{1013} = 2^{1013}(2^{1013} - 1)$.',
        },
        {
          label: '4. Divide by $|\\Omega|$',
          detail:
            '$P(\\text{even product}) = \\frac{2^{1013}(2^{1013}-1)}{2^{2026}-1}$. Notice how $2^{2026}-1 = (2^{1013}-1)(2^{1013}+1)$ even simplifies this further to $\\frac{2^{1013}}{2^{1013}+1}$!',
        },
      ],
      lockInTakeaway:
        'Whenever a product constraint says "even" or "divisible by $p$ (prime)", count the complement where NO factor of $2$ or $p$ appears.',
    },
    {
      id: 'm2-c1-ht2',
      title: 'Upper-Bounded Stars-and-Bars Without Case-Listing',
      difficulty: 'Moderate',
      relatedPyqs: ['GATE DA 2026 · Q.20'],
      problemStatement:
        'How many integer solutions satisfy $x_1 + x_2 + x_3 = 11$ with $1 \\le x_i \\le 5$ for every $i \\in \\{1, 2, 3\\}$?',
      triggerCue:
        'Linear integer sum with **both** lower bounds ($x_i \\ge 1$) **and** upper bounds ($x_i \\le 5$).',
      bruteForceTrap:
        'Enumerating ordered triples $(x_1, x_2, x_3)$ by hand risks missing permutations like $(5,5,1), (5,1,5), (1,5,5)$.',
      mentalShift:
        'First clear the lower bounds ($y_i = x_i - 1 \\ge 0$), then either apply Inclusion-Exclusion on bad violations ($y_i \\ge 5$) OR reflect $z_i = 5 - x_i \\ge 0$ when all upper bounds are identical!',
      steps: [
        {
          label: '1. Shift away the lower bounds',
          detail:
            'Set $y_i = x_i - 1$. Now $y_1 + y_2 + y_3 = 11 - 3 = 8$ with $0 \\le y_i \\le 4$.',
        },
        {
          label: '2. Count unrestricted non-negative solutions',
          detail:
            'With $n=8$ and $k=3$: $\\binom{8+3-1}{2} = \\binom{10}{2} = 45$.',
        },
        {
          label: '3. Subtract single-bin violations ($y_i \\ge 5$)',
          detail:
            'Pick 1 violating variable ($\\binom{3}{1}=3$ choices) and pre-assign $5$ to it: remaining sum $8-5=3$, giving $3 \\times \\binom{3+3-1}{2} = 3 \\times \\binom{5}{2} = 30$.',
        },
        {
          label: '4. Check 2-bin violations ($y_i, y_j \\ge 5$)',
          detail:
            '$5 + 5 = 10 > 8$, so two variables cannot simultaneously exceed $4$ ($0$ ways). Valid count $= 45 - 30 = 15$.',
        },
      ],
      lockInTakeaway:
        'Lower bounds shrink the target sum directly; upper bounds are killed by Inclusion-Exclusion on "violating bins".',
    },
  ],
  arsenalCards: [
    {
      id: 'm2-c1-a1',
      badge: 'Weapon 1 · Stars & Bars',
      whenYouSpot: 'Integer sum $x_1 + \\dots + x_k = n$ with $x_i \\ge 0$ or $x_i \\ge 1$',
      directWeaponLatex:
        '\\binom{n + k - 1}{k - 1} \\quad (x_i \\ge 0) \\qquad \\longleftrightarrow \\qquad \\binom{n - 1}{k - 1} \\quad (x_i \\ge 1)',
      instantRule:
        'The bottom number is ALWAYS (variables $- 1$). Pre-subtract any lower bounds $L_i$ from $n$ first.',
      tenSecondExample:
        '$n_1+n_2+n_3+n_4 = 20$: ratio of positive to non-negative is $\\binom{19}{3}/\\binom{23}{3}$ (GATE 2026 Q.20).',
      oneFatalTrap:
        'Writing $\\binom{n+k-1}{k}$ instead of $k-1$ at the bottom, or applying it to distinct balls.',
    },
    {
      id: 'm2-c1-a2',
      badge: 'Weapon 2 · Complement Flip',
      whenYouSpot: '"At least one", "even product", or "non-empty subset"',
      directWeaponLatex:
        '|A| = |\\Omega| - |A^c|, \\qquad \\text{non-empty subsets} = 2^{|S|} - 1',
      instantRule:
        'Count the world where NONE of the desired elements appear, then subtract from total outcomes.',
      tenSecondExample:
        'Non-empty even-product subsets of $\\{1..2026\\}$: $(2^{2026}-1) - (2^{1013}-1) = 2^{1013}(2^{1013}-1)$.',
      oneFatalTrap:
        'Forgetting to subtract $1$ for $\\emptyset$ in both the total and the complement when "non-empty" is stated.',
    },
    {
      id: 'm2-c1-a3',
      badge: 'Weapon 3 · Involutions',
      whenYouSpot: 'Bijection $f$ on $\\{1,\\dots,n\\}$ with $f(f(x)) = x$ or $f = f^{-1}$',
      directWeaponLatex:
        'I_n = I_{n-1} + (n-1)I_{n-2}, \\qquad (I_1, I_2, I_3, I_4, I_5) = (1, 2, 4, 10, 26)',
      instantRule:
        'Every element is either a 1-cycle (fixed) or in a 2-cycle (swap pair); no cycles of length $\\ge 3$ allowed.',
      tenSecondExample:
        'For $n=4$: $I_4 = I_3 + 3I_2 = 4 + 3(2) = 10$ (GATE 2026 Q.33).',
      oneFatalTrap:
        'Double-counting two disjoint swap pairs like $(1\\,2)(3\\,4)$ and $(3\\,4)(1\\,2)$ by forgetting to divide by $2!$.',
    },
  ],
  questions: [
    {
      id: 'm2-c1-q1',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #1 · Stars-and-Bars',
      marks: 1,
      type: 'NAT',
      stem: 'How many positive integer tuples $(x_1, x_2, x_3, x_4)$ satisfy $x_1 + x_2 + x_3 + x_4 = 10$ with $x_i \\ge 1$ for all $i$?',
      natAnswer: { min: 84, max: 84, exactDisplay: '84' },
      triggerHint: 'Pre-give $1$ to each of the $4$ variables, or use $\\binom{n-1}{k-1}$ directly.',
      intuitiveSolution: [
        'With $n = 10$ and $k = 4$ positive integers ($x_i \\ge 1$), set $x_i\' = x_i - 1 \\ge 0$.',
        'Then $x_1\' + x_2\' + x_3\' + x_4\' = 10 - 4 = 6$.',
        'Number of solutions $= \\binom{6 + 4 - 1}{4 - 1} = \\binom{9}{3} = \\frac{9 \\times 8 \\times 7}{6} = 84$.',
      ],
      directShortcutUsed: 'Positive Stars-and-Bars $\\binom{n-1}{k-1} = \\binom{9}{3} = 84$.',
    },
    {
      id: 'm2-c1-q2',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #2 · Inclusion-Exclusion',
      marks: 1,
      type: 'MCQ',
      stem: 'An integer is picked uniformly at random from $\\{1, 2, \\dots, 60\\}$. How many choices are divisible by $3$ or $5$?',
      options: [
        { id: 'A', text: '24', whyTrueOrFalse: 'False: subtracts multiples of 15 twice ($20+12-8$).' },
        { id: 'B', text: '28', whyTrueOrFalse: 'True: $\\lfloor 60/3 \\rfloor + \\lfloor 60/5 \\rfloor - \\lfloor 60/15 \\rfloor = 20 + 12 - 4 = 28$.' },
        { id: 'C', text: '32', whyTrueOrFalse: 'False: forgets to subtract the 4 multiples of $15$ ($15, 30, 45, 60$).' },
        { id: 'D', text: '36', whyTrueOrFalse: 'False: adds the intersection instead of subtracting it.' },
      ],
      correctOptions: ['B'],
      triggerHint: 'Apply $|A_3 \\cup A_5| = |A_3| + |A_5| - |A_{15}|$.',
      intuitiveSolution: [
        'Multiples of $3$ in $1..60$: $60/3 = 20$.',
        'Multiples of $5$ in $1..60$: $60/5 = 12$.',
        'Multiples of $\\text{lcm}(3,5) = 15$: $60/15 = 4$.',
        'By Inclusion-Exclusion: $20 + 12 - 4 = 28$.',
      ],
      directShortcutUsed: '2-set Inclusion-Exclusion $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
    },
    {
      id: 'm2-c1-q3',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.19',
      year: 2026,
      marks: 1,
      type: 'MCQ',
      stem: 'A non-empty subset is chosen uniformly at random from the set $\\{1, 2, \\dots, 2026\\}$. What is the probability that the product of the elements in the chosen subset is even?',
      options: [
        {
          id: 'A',
          text: '$\\frac{2^{1013}(2^{1013}-1)}{2^{2026}-1}$',
          whyTrueOrFalse: 'True: total non-empty subsets $= 2^{2026}-1$; subtracting $2^{1013}-1$ non-empty all-odd subsets yields $2^{1013}(2^{1013}-1)$.',
        },
        {
          id: 'B',
          text: '$\\frac{2^{1013}-1}{2^{2026}-1}$',
          whyTrueOrFalse: 'False: this is the probability of an ODD product (all elements odd).',
        },
        {
          id: 'C',
          text: '$\\frac{2^{2026}-2^{1013}}{2^{2026}}$',
          whyTrueOrFalse: 'False: denominator includes the empty set $\\emptyset$, violating "non-empty subset".',
        },
        {
          id: 'D',
          text: '$\\frac{1}{2}$',
          whyTrueOrFalse: 'False: having at least one even element among 1013 evens is vastly more likely than $1/2$ (actually $> 1 - 2^{-1013}$).',
        },
      ],
      correctOptions: ['A'],
      triggerHint: 'A product of integers is even iff it does NOT consist solely of odd numbers.',
      intuitiveSolution: [
        '**Step 1 — Define the sample space $\\Omega$ and target event $E$:** Let $S = \\{1, 2, \\dots, 2026\\}$. Each element in $S$ has $2$ independent choices when forming a subset (either **included** or **excluded**), giving $2^{2026}$ total subsets of $S$. Because the question specifies a **non-empty** subset, we remove the single empty set $\\emptyset$: $$|\\Omega| = 2^{2026} - 1 \\qquad \\text{(Eq. 1)}$$ Since every non-empty subset is chosen uniformly at random, $P(E) = \\frac{|E|}{|\\Omega|}$, where $E$ is the event that the product of elements in the chosen subset $T$ is **even**.',
        '**Step 2 — Translate "even product" into a clean set condition:** A product of integers is **even** if and only if **at least one** chosen integer is even. Directly counting subsets with $1$ even number, $2$ even numbers, $\\dots$, up to $1013$ even numbers requires summing $1013$ terms. Instead, examine the complement event $E^c$ (the product is **odd**): a product of integers is odd if and only if **every single element** in $T$ is odd.',
        '**Step 3 — Count the odd-product complement $|E^c|$:** In $S = \\{1, 2, \\dots, 2026\\}$, half of the integers are odd and half are even, so the subset of odd integers is $S_{\\text{odd}} = \\{1, 3, 5, \\dots, 2025\\}$ with size $$|S_{\\text{odd}}| = \\frac{2026}{2} = 1013.$$ Any non-empty subset $T \\subseteq S_{\\text{odd}}$ has an odd product. Removing $\\emptyset$ from the $2^{1013}$ subsets of $S_{\\text{odd}}$ gives: $$|E^c| = 2^{1013} - 1 \\qquad \\text{(Eq. 2)}$$',
        '**Step 4 — Subtract using complement counting and factor:** Because $E$ and $E^c$ partition $\\Omega$ with zero overlap, subtract (Eq. 2) from (Eq. 1) line-by-line: $$\\begin{aligned} |E| &= |\\Omega| - |E^c| \\\\ &= (2^{2026} - 1) - (2^{1013} - 1) \\\\ &= 2^{2026} - 1 - 2^{1013} + 1 \\\\ &= 2^{2026} - 2^{1013} \\\\ &= 2^{1013}\\left(2^{1013} - 1\\right). \\end{aligned}$$',
        '**Step 5 — Form the exact probability and verify:** Dividing $|E|$ by $|\\Omega|$ yields $$P(E) = \\frac{|E|}{|\\Omega|} = \\frac{2^{1013}(2^{1013} - 1)}{2^{2026} - 1},$$ which matches **Option A**. (Notice that for $n=2$ on $\\{1,2\\}$, this gives $\\frac{2^1(2^1-1)}{2^2-1} = \\frac{2}{3}$, matching $\\{2\\}, \\{1,2\\}$ out of $\\{1\\}, \\{2\\}, \\{1,2\\}$!)',
      ],
      howToThink: [
        '**Visualize the subset space first:** Picture every number from $1$ to $2026$ as an ON/OFF toggle switch; "non-empty" simply forbids the all-OFF state, leaving $2^{2026}-1$ equally likely outcomes.',
        '**Spot the parity trigger cue:** Whenever a problem asks for an **even product** (or "at least one..."), immediately flip to the complement — an **odd product** forces *every* selected element to be odd.',
        '**Sanity-check on a tiny $n$ and bounds:** Test your closed-form formula on $S = \\{1, 2\\}$ ($n = 2$): non-empty subsets are $\\{1\\}, \\{2\\}, \\{1,2\\}$, so $P(\\text{even}) = 2/3$. Also confirm $0 < P(E) < 1$ and that the $-1$ cancels in the numerator but stays in the denominator!',
        '**Timed-Exam Shortcut:** For any even $n$, $P(\\text{even product in non-empty subset}) = \\frac{(2^n - 1) - (2^{n/2} - 1)}{2^n - 1} = \\frac{2^{n/2}(2^{n/2}-1)}{2^n - 1}$; plug in $n/2 = 1013$ directly.',
      ],
      directShortcutUsed: 'Complement counting on non-empty subsets: $(2^n - 1) - (2^{n/2} - 1)$.',
    },
    {
      id: 'm2-c1-q4',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.20',
      year: 2026,
      marks: 1,
      type: 'MCQ',
      stem: 'A non-negative integer solution $(n_1, n_2, n_3, n_4)$ to $n_1 + n_2 + n_3 + n_4 = 20$ is selected uniformly at random. What is the probability that $n_i > 0$ for every $i \\in \\{1, 2, 3, 4\\}$?',
      options: [
        {
          id: 'A',
          text: '$\\frac{\\binom{20}{3}}{\\binom{24}{3}}$',
          whyTrueOrFalse: 'False: off by $+1$ in both Stars-and-Bars counts.',
        },
        {
          id: 'B',
          text: '$\\frac{\\binom{19}{3}}{\\binom{23}{3}}$',
          whyTrueOrFalse: 'True: positive solutions $= \\binom{20-1}{4-1} = \\binom{19}{3}$, total non-negative solutions $= \\binom{20+4-1}{4-1} = \\binom{23}{3}$.',
        },
        {
          id: 'C',
          text: '$\\frac{\\binom{19}{4}}{\\binom{23}{4}}$',
          whyTrueOrFalse: 'False: uses $k=4$ bars instead of $k-1=3$ bars.',
        },
        {
          id: 'D',
          text: '$\\frac{1}{16}$',
          whyTrueOrFalse: 'False: treats continuous/coin-flip reasoning rather than Stars-and-Bars lattice counts.',
        },
      ],
      correctOptions: ['B'],
      triggerHint: 'Both numerator and denominator are direct Stars-and-Bars formulas with $k-1 = 3$.',
      intuitiveSolution: [
        '**Step 1 — Define the sample space $\\Omega$ and favorable event $A$:** Our sample space $\\Omega$ consists of all ordered $4$-tuples of **non-negative** integers $(n_1, n_2, n_3, n_4)$ satisfying $$n_1 + n_2 + n_3 + n_4 = 20, \\qquad n_1, n_2, n_3, n_4 \\ge 0.$$ The favorable event $A$ consists of all tuples in $\\Omega$ where every coordinate is **strictly positive** ($n_i > 0$, i.e., $n_i \\ge 1$ for $i = 1, 2, 3, 4$). Because the tuple is picked uniformly at random, $P(A) = \\frac{|A|}{|\\Omega|}$.',
        '**Step 2 — Count $|\\Omega|$ from first principles (Stars-and-Bars):** Think of $20$ identical unit stars (`*`) to be divided among $k = 4$ distinct bins $(n_1, n_2, n_3, n_4)$. Separating a line of stars into $4$ bins requires exactly $k - 1 = 4 - 1 = 3$ vertical divider bars (`|`). Any string of $20$ stars and $3$ bars has $20 + 3 = 23$ total positions, and choosing which $3$ positions hold the bars uniquely determines $(n_1, n_2, n_3, n_4)$ (adjacent bars naturally allow $n_i = 0$): $$|\\Omega| = \\binom{20 + 4 - 1}{4 - 1} = \\binom{23}{3} \\qquad \\text{(Eq. 1)}$$',
        '**Step 3 — Count $|A|$ using a lower-bound shift:** To guarantee $n_i \\ge 1$ for every $i \\in \\{1, 2, 3, 4\\}$, pre-assign $1$ unit to each of the $4$ variables by defining shifted variables $m_i = n_i - 1$. Then every $m_i \\ge 0$ is a non-negative integer, and substituting $n_i = m_i + 1$ into the sum gives: $$(m_1 + 1) + (m_2 + 1) + (m_3 + 1) + (m_4 + 1) = 20 \\implies m_1 + m_2 + m_3 + m_4 = 20 - 4 = 16.$$ Applying the same Stars-and-Bars bijection to $16$ remaining stars and $4 - 1 = 3$ divider bars gives: $$|A| = \\binom{16 + 4 - 1}{4 - 1} = \\binom{19}{3} \\qquad \\text{(Eq. 2)}$$',
        '**Step 4 — Compute the probability ratio:** Dividing (Eq. 2) by (Eq. 1) gives $$P(A) = \\frac{|A|}{|\\Omega|} = \\frac{\\binom{19}{3}}{\\binom{23}{3}},$$ which matches **Option B**. (Numerically, $\\binom{19}{3} = \\frac{19 \\times 18 \\times 17}{6} = 969$ and $\\binom{23}{3} = \\frac{23 \\times 22 \\times 21}{6} = 1771$, so $P(A) = \\frac{969}{1771} \\approx 0.5471 \\in (0, 1)$.)',
      ],
      howToThink: [
        '**Visualize identical stars and divider walls:** Picture $20$ identical coins split across $4$ labeled jars; $k = 4$ jars ALWAYS require $k - 1 = 3$ divider walls (never $4$!).',
        '**Spot the lower-bound constraint cue:** Non-negative ($n_i \\ge 0$) goes straight to $\\binom{n+k-1}{k-1}$; strictly positive ($n_i > 0 \\iff n_i \\ge 1$) means pre-paying $1$ star to each of the $k$ bins via $m_i = n_i - 1$, reducing the total from $n$ to $n - k$.',
        '**Sanity-check on a tiny sum:** Check $n = 2, k = 2$ ($n_1 + n_2 = 2$): non-negative tuples are $(2,0), (1,1), (0,2)$ ($\\binom{3}{1} = 3$); positive tuple is $(1,1)$ ($\\binom{1}{1} = 1$); probability $= 1/3$ — confirming $k - 1$ at the bottom and $n - 1$ vs $n + k - 1$ at the top!',
        '**Timed-Exam Shortcut:** For any $n \\ge k$, the uniform probability that a non-negative solution to $\\sum_{i=1}^k n_i = n$ is strictly positive is immediately $\\frac{\\binom{n-1}{k-1}}{\\binom{n+k-1}{k-1}}$; plug in $n = 20, k = 4$ to get $\\frac{\\binom{19}{3}}{\\binom{23}{3}}$.',
      ],
      directShortcutUsed: 'Stars-and-Bars ratio $\\binom{n-1}{k-1} / \\binom{n+k-1}{k-1}$.',
    },
    {
      id: 'm2-c1-q5',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.33',
      year: 2026,
      marks: 1,
      type: 'NAT',
      stem: 'How many bijections $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4\\}$ satisfy $f(f(n)) = n$ for every $n \\in \\{1, 2, 3, 4\\}$?',
      natAnswer: { min: 10, max: 10, exactDisplay: '10' },
      triggerHint: 'Count permutations composed strictly of 1-cycles (fixed points) and 2-cycles (swaps).',
      intuitiveSolution: [
        '**Step 1 — Understand what $f(f(n)) = n$ forces on the mapping:** A bijection $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4\\}$ is a permutation of the $4$ elements (there are $4! = 24$ permutations total). Pick any element $a \\in \\{1, 2, 3, 4\\}$ and let $b = f(a)$. The condition $f(f(a)) = a$ says $f(b) = a$. Therefore only **two local behaviors** are allowed: either $b = a$ (a **fixed point** / $1$-cycle, $a \\to a$) OR $b \\neq a$ with $a \\leftrightarrow b$ (a **mutual swap** / $2$-cycle). Any cycle of length $3$ or $4$ fails $f(f(a)) = a$ because applying $f$ twice moves $a$ two steps around the loop, not back to $a$.',
        '**Step 2 — Partition all valid bijections by the number of disjoint $2$-cycles ($k$):** Since there are $4$ elements total, the number of disjoint swap pairs $k$ can only be $k = 0$, $k = 1$, or $k = 2$. These three cases are mutually exclusive and exhaustive.',
        '**Step 3 — Count each case explicitly with zero skipped steps:**\n- **Case $k = 0$ (0 swaps, 4 fixed points):** Every element maps to itself ($f(n) = n$ for all $n$). There is exactly $$C_0 = 1 \\quad \\text{bijection.} \\qquad \\text{(Eq. 1)}$$\n- **Case $k = 1$ (1 swap pair, 2 fixed points):** Choose which $2$ of the $4$ elements swap with each other; the other $2$ elements must stay fixed: $$C_1 = \\binom{4}{2} = \\frac{4 \\times 3}{2 \\times 1} = 6 \\quad \\text{bijections.} \\qquad \\text{(Eq. 2)}$$\n- **Case $k = 2$ (2 disjoint swap pairs, 0 fixed points):** Choose the first pair in $\\binom{4}{2} = 6$ ways and the remaining pair in $\\binom{2}{2} = 1$ way. Because picking $\\{1,2\\}$ then $\\{3,4\\}$ creates the exact same function as picking $\\{3,4\\}$ then $\\{1,2\\}$, divide by $2! = 2$ to remove the pair-ordering double-count: $$C_2 = \\frac{1}{2!}\\binom{4}{2}\\binom{2}{2} = \\frac{6 \\times 1}{2} = 3 \\quad \\text{bijections:} \\quad (1\\,2)(3\\,4),\\; (1\\,3)(2\\,4),\\; (1\\,4)(2\\,3). \\qquad \\text{(Eq. 3)}$$',
        '**Step 4 — Sum the disjoint cases and cross-check via the recurrence:** Adding (Eq. 1), (Eq. 2), and (Eq. 3) gives $$I_4 = C_0 + C_1 + C_2 = 1 + 6 + 3 = 10.$$ Cross-check via the involution recurrence $I_n = I_{n-1} + (n-1)I_{n-2}$ (element $n$ is either fixed or swaps with one of $n-1$ others), starting from $I_0 = 1, I_1 = 1$: $$\\begin{aligned} I_2 &= I_1 + 1 \\cdot I_0 = 1 + 1 = 2, \\\\ I_3 &= I_2 + 2 \\cdot I_1 = 2 + 2 = 4, \\\\ I_4 &= I_3 + 3 \\cdot I_2 = 4 + 3(2) = 4 + 6 = 10. \\end{aligned}$$',
      ],
      howToThink: [
        '**Visualize the directed arrow graph:** Draw $4$ dots $\\{1, 2, 3, 4\\}$ with one outgoing and one incoming arrow at each dot; $f(f(n)) = n$ means every arrow is either a self-loop ($1$-cycle) or a two-way buddy arrow ($2$-cycle).',
        '**Spot the overcount trap in multi-pair counting:** When counting $k$ disjoint $2$-cycles sequentially via $\\binom{4}{2}\\binom{2}{2}$, ALWAYS divide by $k!$ because the order in which you form the pairs does not change the function.',
        '**Sanity-check against $4! = 24$:** The remaining $24 - 10 = 14$ permutations must be $3$-cycles ($\\binom{4}{3} \\times 2! = 8$) and $4$-cycles ($3! = 6$), and $10 + 8 + 6 = 24$ checks out to the exact integer!',
        '**Timed-Exam Shortcut:** Use the $2$-term involution recurrence $I_n = I_{n-1} + (n-1)I_{n-2}$ with $I_1 = 1, I_2 = 2$: $I_3 = 2 + 2(1) = 4$, then $I_4 = 4 + 3(2) = 10$ in $10$ seconds.',
      ],
      directShortcutUsed: 'Involution recurrence $I_4 = I_3 + 3I_2 = 10$.',
    },
    {
      id: 'm2-c1-q6',
      tier: 'tricky',
      sourceLabel: 'IITM-Caliber Trap · Counting MSQ',
      marks: 2,
      type: 'MSQ',
      stem: 'Which of the following counting statements are TRUE?',
      options: [
        {
          id: 'A',
          text: 'The number of 4-digit integers without repeated digits formed from $\\{1, 3, 4, 6, 7\\}$ that are divisible by $3$ is $48$.',
          whyTrueOrFalse: 'True (GATE 2024 Q.3): total digit sum is $21$, so only $3$ or $6$ may be excluded, yielding $2 \\times 4! = 48$.',
        },
        {
          id: 'B',
          text: 'The number of integer solutions to $x_1 + x_2 + x_3 = 10$ with $0 \\le x_i \\le 5$ is $21$.',
          whyTrueOrFalse: 'True: $\\binom{12}{2} - 3\\binom{6}{2} = 66 - 45 = 21$ (equivalently $y_i = 5-x_i \\implies \\sum y_i = 5 \\implies \\binom{7}{2} = 21$).',
        },
        {
          id: 'C',
          text: 'The number of ways to distribute $5$ distinct balls into $3$ distinct boxes is $\\binom{5+3-1}{3-1} = 21$.',
          whyTrueOrFalse: 'False: distinct balls into distinct boxes is $3^5 = 243$, not Stars-and-Bars.',
        },
        {
          id: 'D',
          text: 'Every bijection $f$ on $\\{1,2,3,4,5\\}$ satisfying $f(f(n)) = n$ has an odd number of fixed points.',
          whyTrueOrFalse: 'True: 2-cycles use an even number of elements ($0, 2,$ or $4$), so among $5$ elements, the remaining fixed points must be $5, 3,$ or $1$ — always odd!',
        },
      ],
      correctOptions: ['A', 'B', 'D'],
      triggerHint: 'Test distinct-vs-identical carefully in C, and parity of 2-cycles in D.',
      intuitiveSolution: [
        'Option A is GATE 2024 Q.3: excluding $3$ or $6$ leaves a 4-digit set summing to $18$ or $15$, giving $2 \\times 24 = 48$.',
        'Option B: substituting $y_i = 5 - x_i \\ge 0$ turns $x_1+x_2+x_3=10$ into $y_1+y_2+y_3=5$, giving $\\binom{7}{2} = 21$.',
        'Option C confuses identical vs. distinct balls: $5$ distinct balls in $3$ distinct boxes have $3^5 = 243$ assignments.',
        'Option D: each 2-cycle consumes $2$ elements, so fixed points $= 5 - 2k$ is always odd.',
      ],
      directShortcutUsed: 'Parity of 2-cycles + upper-bound reflection $y_i = U - x_i$.',
    },
  ],
}

const chapter2: ChapterData = {
  id: 'prob1-ch2',
  number: 2,
  title: 'Probability Axioms, Conditional Probability & Bayes’ Theorem',
  shortTitle: 'Axioms & Bayes Theorem',
  estimatedHours: 3.5,
  dayLabel: 'Week 2 · Day 2',
  tagline:
    'Let’s build probability from Kolmogorov’s three clean rules, see conditional probability as zooming into a smaller universe, and turn Bayes’ Theorem into an intuitive 1,000-person frequency table that powers Naive Bayes and medical diagnosis.',
  syllabusMapping: [
    'Probability space, axioms of probability',
    'Conditional probability and Bayes’ theorem',
  ],
  whatIsImportant: [
    'Mutually exclusive ($P(A \\cap B)=0$, GATE 2024 Q.12) vs. non-empty zero-probability sets',
    'Conditional probability algebra: $P(A^c \\mid B) = 1 - P(A \\mid B)$ and $P(A \\cap B) = P(A\\mid B)P(B)$',
    'Bayes’ Theorem with prior + sensitivity + FPR (GATE 2026 Q.57, GATE 2024 Q.58) and unequal priors across 3 boxes (GATE 2025 Q.31)',
    'MAP classification & posterior misclassification probability (GATE 2025 Q.35)',
  ],
  whatIsNotImportant: [
    'Measure-theoretic $\\sigma$-algebras, Borel sets, and Vitali non-measurable sets (0 marks in GATE DA)',
    'Continuous conjugate prior integrals (Beta-Binomial / Normal-Normal posterior derivations)',
  ],
  inboundStream: 'Ch.1 Counting & Complement Sets',
  outboundStream: [
    'Ch.3 Independence & Total Probability Trees',
    'Module 3 Discrete/Continuous Conditional Distributions',
    'Module 14 Naive Bayes, Logistic Regression & MAP Risk',
    'Module 15 Bayesian Networks CPT Inference',
  ],
  glossary: [
    {
      term: 'Probability Space',
      symbol: '$(\\Omega, \\mathcal{F}, P)$',
      category: 'Probability & Stats',
      plainEnglish:
        'The formal three-piece home of any random experiment: the sample space $\\Omega$ of all outcomes, the family $\\mathcal{F}$ of valid events, and the probability rule $P$ that pours $1.0$ total weight across them.',
      whyItExists:
        'Replaces vague guesses like "pretty likely" with three exact Kolmogorov accounting axioms ($P \\ge 0$, $P(\\Omega) = 1$, disjoint additivity) from which every probability identity follows logically.',
      howItWorks: [
        '**The 3 Kolmogorov Axioms:** (1) $P(A) \\ge 0$ for every event $A$, (2) $P(\\Omega) = 1$, and (3) for pairwise disjoint events, $P(\\bigcup A_i) = \\sum P(A_i)$.',
        '**Immediate Consequences:** $0 \\le P(A) \\le 1$, $P(\\emptyset) = 0$, and $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
      ],
      tinyExample: 'A fair coin flip uses $\\Omega = \\{H, T\\}$ with $P(\\{H\\}) = P(\\{T\\}) = 0.5$.',
      howItConnects:
        'Foundation of every probability theorem in Modules 2–5 and probabilistic Machine Learning classifiers.',
    },
    {
      term: 'Event & Complement',
      symbol: '$A, \\; A^c$',
      category: 'Probability & Stats',
      plainEnglish:
        'An **event** $A$ is any subset of outcomes you care about, and its **complement** $A^c$ is everything else in $\\Omega$ where $A$ does not happen. Since $A$ and $A^c$ split the $1.0$ budget cleanly, $P(A^c) = 1 - P(A)$.',
      whyItExists:
        'Splitting the universe cleanly into "happens" ($A$) vs. "fails" ($A^c$) lets you compute hard probabilities by subtracting the much simpler opposite event from $1$.',
      howItWorks: [
        '**Exact Partition:** $A \\cap A^c = \\emptyset$ and $A \\cup A^c = \\Omega$, forcing $P(A) + P(A^c) = 1$.',
        '**De Morgan’s Flip Laws:** $(A \\cup B)^c = A^c \\cap B^c$ ("neither A nor B") and $(A \\cap B)^c = A^c \\cup B^c$ ("not both").',
      ],
      tinyExample: 'If $P(\\text{rain}) = 0.35$, then $P(\\text{no rain}) = 1 - 0.35 = 0.65$.',
      howItConnects:
        'Used constantly in union/intersection probability puzzles and "at least one" complement products in Ch.3.',
      prerequisiteTerms: ['Probability Space'],
    },
    {
      term: 'Mutually Exclusive (Disjoint) Events',
      symbol: '$A \\cap B = \\emptyset$',
      category: 'Probability & Stats',
      plainEnglish:
        'Two events that can **never happen at the same time** — there is zero overlap between them. Because they share no outcomes, you can add their probabilities directly: $P(A \\cup B) = P(A) + P(B)$.',
      whyItExists:
        'Knowing when events have zero overlap tells you when plain addition is legal — and prevents the #1 GATE probability confusion between "mutually exclusive" and "independent"!',
      howItWorks: [
        '**Zero Overlap:** $A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$.',
        '**Disjoint $\\neq$ Independent!** If $P(A) > 0$ and $P(B) > 0$ are disjoint, knowing $A$ occurred *guarantees* $B$ did NOT ($P(B \\mid A) = 0 \\neq P(B)$), so they are strongly *dependent*!',
      ],
      tinyExample: 'In $3$ coin tosses, "at least $2$ heads" and "at least $2$ tails" cannot both happen, so $P(T \\cap S) = 0$.',
      howItConnects:
        'Frequently tested in GATE DA probability MSQs distinguishing disjointness from independence.',
      prerequisiteTerms: ['Probability Space'],
    },
    {
      term: 'Exhaustive Partition',
      symbol: '$\\{H_1, \\dots, H_k\\}$',
      category: 'Probability & Stats',
      plainEnglish:
        'A set of hypotheses that do not overlap at all and together cover $100\\%$ of the sample space ($\\sum P(H_i) = 1$). Every single outcome falls into one and only one slice.',
      whyItExists:
        'Lets you slice a complicated probability problem into clean, non-overlapping scenarios (like Disease vs. Healthy, or Box 1 / Box 2 / Box 3) so you can apply Total Probability and Bayes’ Theorem.',
      howItWorks: [
        '**Two Conditions:** Pairwise disjoint ($H_i \\cap H_j = \\emptyset$ for $i \\neq j$) AND exhaustive ($\\bigcup_{i=1}^k H_i = \\Omega$).',
        '**Budget Check:** The prior weights MUST satisfy $\\sum_{i=1}^k P(H_i) = 1$.',
      ],
      tinyExample: 'Every patient is either sick ($D$) or healthy ($\\bar{D}$): $P(D) + P(\\bar{D}) = 1$.',
      howItConnects:
        'Mandatory setup for every Law of Total Probability and Bayes’ Theorem question in GATE DA.',
      prerequisiteTerms: ['Mutually Exclusive (Disjoint) Events', 'Summation Notation (Sigma)'],
    },
    {
      term: 'Conditional Probability',
      symbol: '$P(A \\mid B)$',
      category: 'Probability & Stats',
      plainEnglish:
        'The updated probability of $A$ once you know for sure that $B$ occurred. Think of it as crossing out everything outside $B$ and rescaling what survives inside $B$ so the new total equals $1$.',
      whyItExists:
        'New evidence shrinks the set of possible worlds. Conditional probability tells you the exact mathematical rule for updating probabilities as soon as partial information arrives.',
      howItWorks: [
        '**Exact Ratio Formula:** $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ (defined whenever $P(B) > 0$).',
        '**Direction Matters!** $P(A \\mid B)$ ("$A$ given $B$") and $P(B \\mid A)$ ("$B$ given $A$") are almost never equal — flipping them requires Bayes’ Theorem!',
      ],
      tinyExample: 'On a fair die, $P(X=6 \\mid \\text{even}) = \\frac{1/6}{3/6} = \\frac{1}{3}$.',
      howItConnects:
        'Directly drives Bayes’ Theorem, Markov chains, Naive Bayes, and Bayesian Networks across GATE DA.',
      prerequisiteTerms: ['Probability Space', 'Conditional Probability & Bayes’ Rule'],
    },
    {
      term: 'Multiplication (Chain) Rule',
      symbol: '$P(A \\cap B) = P(A \\mid B)P(B)$',
      category: 'Probability & Stats',
      plainEnglish:
        'A step-by-step recipe for finding the chance that two events **both** happen: first land inside $B$, then multiply by the chance of landing in $A$ given you are already in $B$.',
      whyItExists:
        'Computing joint probabilities directly is often hard when draws happen without replacement or in sequential stages. Multiplying along tree branches computes $P(A \\cap B \\cap C)$ cleanly step by step.',
      howItWorks: [
        '**Two-Event Form:** $P(A \\cap B) = P(B)\\,P(A \\mid B) = P(A)\\,P(B \\mid A)$ (valid even when $A$ and $B$ are dependent!).',
        '**$n$-Event Chain:** $P(A_1 \\cap A_2 \\cap A_3) = P(A_1)\\,P(A_2 \\mid A_1)\\,P(A_3 \\mid A_1 \\cap A_2)$.',
      ],
      tinyExample: 'Drawing $2$ Aces without replacement: $\\frac{4}{52} \\times \\frac{3}{51} = \\frac{1}{221}$.',
      howItConnects:
        'Forms the numerator of Bayes’ Theorem and builds full joint probability factorizations in Bayesian Networks (Module 15).',
      prerequisiteTerms: ['Conditional Probability'],
    },
    {
      term: 'Prior Probability',
      symbol: '$P(H_i)$',
      category: 'Probability & Stats',
      plainEnglish:
        'Your **baseline belief** (or population prevalence) in hypothesis $H_i$ *before* you look at any new test result or clue.',
      whyItExists:
        'Ignoring the base rate (prior) causes the famous base-rate fallacy: even a $99\\%$ accurate test produces mostly false alarms if the disease itself is super rare ($0.1\\%$ prior)!',
      howItWorks: [
        '**Before Evidence:** Depends purely on background class frequency or domain knowledge, never on the observed evidence $E$.',
        '**Role in Bayes:** Multiplies the likelihood $P(E \\mid H_i)$ to form the unnormalized joint weight $P(E \\cap H_i)$.',
      ],
      tinyExample: 'If $30\\%$ of a clinic’s visitors have disease $D$, the prior is $P(D) = 0.30$.',
      howItConnects:
        'Class priors $P(C_k)$ appear in every Bayes medical-test PYQ, Naive Bayes, and MAP classification.',
      prerequisiteTerms: ['Exhaustive Partition', 'Conditional Probability & Bayes’ Rule'],
    },
    {
      term: 'Likelihood',
      symbol: '$P(E \\mid H_i)$',
      category: 'Probability & Stats',
      plainEnglish:
        'The **forward chance** of observing evidence $E$ assuming hypothesis $H_i$ is actually true. Be careful not to confuse this with the reversed posterior $P(H_i \\mid E)$!',
      whyItExists:
        'In science and Machine Learning, it is easy to model how a true cause generates data (e.g., how likely a spam email is to contain `"FREE"`). Likelihood captures that forward data-generating probability.',
      howItWorks: [
        '**Forward Direction:** Conditioned on the hypothesis $H_i$ (the cause), measuring the probability of the observed data $E$ (the effect).',
        '**Need Not Sum to 1 Across $i$:** $P(E \\mid H_1) + P(E \\mid H_2)$ does NOT have to equal $1$ — each is a separate conditional world!',
      ],
      tinyExample: 'If a test flags $80\\%$ of sick patients, the likelihood is $P(+ \\mid D) = 0.80$.',
      howItConnects:
        'Pairs with Priors inside Bayes’ Theorem and becomes the objective maximized in Maximum Likelihood Estimation (MLE).',
      prerequisiteTerms: ['Conditional Probability', 'Prior Probability'],
    },
    {
      term: 'Posterior Probability',
      symbol: '$P(H_i \\mid E)$',
      category: 'Probability & Stats',
      plainEnglish:
        'Your **revised belief** in hypothesis $H_i$ *after* combining your prior with the observed evidence $E$ via Bayes’ Theorem.',
      whyItExists:
        'Doctors, spam filters, and classifiers rarely want $P(\\text{symptom} \\mid \\text{disease})$ — they need the reversed diagnosis $P(\\text{disease} \\mid \\text{symptom})$, which is the posterior.',
      howItWorks: [
        '**Bayes’ Formula:** $P(H_i \\mid E) = \\frac{P(E \\mid H_i)\\,P(H_i)}{\\sum_j P(E \\mid H_j)\\,P(H_j)} = \\frac{\\text{Prior} \\times \\text{Likelihood}}{\\text{Total Evidence } P(E)}$.',
        '**Proportionality Shortcut:** Across competing hypotheses $H_i$, the denominator $P(E)$ is identical, so $\\text{Posterior} \\propto \\text{Prior} \\times \\text{Likelihood}$!',
      ],
      tinyExample: 'With $240$ true positives and $70$ false positives, the posterior is $P(D \\mid +) = \\frac{240}{310} \\approx 0.774$.',
      howItConnects:
        'Directly tested in GATE DA Bayes NAT problems and decides the winning class in MAP and Naive Bayes classifiers.',
      prerequisiteTerms: ['Prior Probability', 'Likelihood', 'Conditional Probability & Bayes’ Rule'],
    },
    {
      term: 'Sensitivity & False Positive Rate (FPR)',
      symbol: '$P(+\\mid D), \\; P(+\\mid \\bar{D})$',
      category: 'Probability & Stats',
      plainEnglish:
        '**Sensitivity** is how reliably a test catches a true case (true positive rate / recall), while **FPR** is how often it raises a false alarm on a healthy person.',
      whyItExists:
        'Real diagnostic tests and binary ML classifiers make two distinct kinds of errors (misses vs. false alarms). Separating Sensitivity from FPR lets you plug exact test specs into Bayes’ Theorem and ROC curves.',
      howItWorks: [
        '**Sensitivity (TPR / Recall):** $P(+ \\mid D) = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}$ (missed rate is $1 - \\text{Sensitivity}$).',
        '**False Positive Rate (FPR):** $P(+ \\mid \\bar{D}) = \\frac{\\text{FP}}{\\text{FP} + \\text{TN}} = 1 - \\text{Specificity}$ (where Specificity $= P(- \\mid \\bar{D})$).',
      ],
      tinyExample: 'Sensitivity $80\\%$ and FPR $10\\%$ mean $240/300$ sick and $70/700$ healthy people test positive.',
      howItConnects:
        'Directly translates word-problem wording in GATE DA Bayes questions and confusion-matrix metrics in Module 14 ML.',
      prerequisiteTerms: ['Likelihood', 'Posterior Probability'],
    },
    {
      term: 'MAP Classifier & Misclassification Risk',
      symbol: '$\\hat{y}(x) = \\arg\\max_c P(C_c \\mid x)$',
      category: 'Probability & Stats',
      plainEnglish:
        'The **Bayes-optimal (MAP) decision rule** always predicts whichever class has the highest posterior probability at $x$; its exact error rate at $x$ is simply the leftover probability of the losing class(es).',
      whyItExists:
        'Proves the theoretical best accuracy any classifier can ever achieve on a data distribution (the Bayes error floor) — no ML model can beat picking the highest posterior class!',
      howItWorks: [
        '**Decision Rule:** Pick class $\\hat{y}(x) = \\arg\\max_c P(C_c \\mid x) = \\arg\\max_c [P(x \\mid C_c)\\,P(C_c)]$ (dropping the shared $P(x)$ denominator!).',
        '**Pointwise Error Rate:** $\\text{Error}(x) = 1 - \\max_c P(C_c \\mid x)$; integrating $\\text{Error}(x)\\,p(x)$ over all $x$ gives total Bayes risk.',
      ],
      tinyExample: 'If $P(C_1 \\mid x) = 0.60$ and $P(C_2 \\mid x) = 0.40$, MAP picks $C_1$ with error probability $0.40$.',
      howItConnects:
        'Directly bridges Module 2 Bayes’ Theorem to Naive Bayes, LDA/QDA, and Bayes-optimal risk questions in Module 14 ML.',
      prerequisiteTerms: ['Posterior Probability'],
    },
  ],
  generatorId: 'bayes-posterior-gen',
  concepts: [
    {
      id: 'm2-c2-1',
      title: 'Probability Space & Kolmogorov’s Three Axioms',
      subtitle: 'Probability as a normalized 1-liter budget shared across disjoint outcomes',
      priority: 'core-pillar',
      buildsOn: 'Ch.1 Sample spaces & set operations',
      whyStudy:
        'Everyday words like "likely" or "maybe" are too vague to build medical tests, spam filters, or neural network softmax layers. Mathematician Andrey Kolmogorov solved this by defining probability with just **three ironclad accounting rules** (just like distributing exactly $1$ liter of water across buckets). Every formula in the rest of this course — complements, union bounds, Bayes’ Theorem, and machine learning loss functions — is not a separate rule to memorize; it is a direct logical consequence of those three axioms.',
      groundRules: [
        '**Probability Is a Fixed 1-Liter Budget:** Every valid probability $P(A)$ is a number between $0$ and $1$ ($0 \\le P(A) \\le 1$), and the entire sample space $\\Omega$ (the set of all possible outcomes) ALWAYS totals exact $P(\\Omega) = 1$.',
        '**Additivity Only Holds Free of Charge for Disjoint Events:** You may write $P(A \\cup B) = P(A) + P(B)$ (where $\\cup$ means "A OR B") ONLY when $A$ and $B$ cannot happen together ($A \\cap B = \\emptyset$, mutually exclusive). If they overlap, you MUST subtract the double-counted overlap: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
        '**Mutually Exclusive $\\neq$ Independent:** Saying two events are **mutually exclusive** means knowing $A$ happened *guarantees* $B$ did NOT happen ($P(A \\cap B) = 0$) — they are maximally *dependent*! By contrast, **independent** events satisfy $P(A \\cap B) = P(A)P(B)$, which is strictly $> 0$ whenever both events have positive probability.',
        '**Zero Probability Does Not Always Mean Impossible:** On a finite discrete space where every outcome has positive weight, $P(E) = 0$ means $E = \\emptyset$. On a continuous line (like picking a real number in $[0,1]$), a single exact point has $0$ width so $P(X = 0.5) = 0$, even though $0.5$ is a perfectly valid outcome!',
      ],
      toyExample: {
        title: 'The 1-Liter Probability Jug on a Weighted 4-Sided Die',
        scenario:
          'Imagine a loaded 4-sided die with faces $\\Omega = \\{1, 2, 3, 4\\}$ assigned probabilities $0.1, 0.2, 0.3, 0.4$. Think of $1.0$ total probability as $1.0$ liter of water poured into 4 cups.',
        walkthroughSteps: [
          '1. **Non-negativity:** No cup can hold negative water ($P(A) \\ge 0$).',
          '2. **Normalization:** All 4 cups together hold $0.1 + 0.2 + 0.3 + 0.4 = 1.0$ liter ($P(\\Omega) = 1$).',
          '3. **Disjoint Additivity:** Let $E = \\{1, 2\\}$ and $O = \\{3, 4\\}$. Because they share no faces ($E \\cap O = \\emptyset$, meaning their overlap is the empty set), $P(E \\cup O) = 0.3 + 0.7 = 1.0$.',
          '4. **Overlapping Additivity (Inclusion-Exclusion):** Let $A = \\{1, 2\\}$ ($0.3$) and $B = \\{2, 3\\}$ ($0.5$). Face $2$ is in both, so $P(A \\cup B) = 0.3 + 0.5 - 0.2 = 0.6$.',
        ],
        ahaMoment:
          'Notice how natural this is: every probability rule you will ever use—complement $P(A^c)=1-P(A)$, union bound $P(A\\cup B)\\le P(A)+P(B)$, and monotonicity $A\\subseteq B \\implies P(A)\\le P(B)$—just reflects common-sense accounting of a fixed $1$-liter water budget!',
      },
      theoremAndFormula: {
        statement:
          'A probability space $(\\Omega, \\mathcal{F}, P)$ consists of all outcomes $\\Omega$, the collection of measurable events $\\mathcal{F}$, and a probability function $P$ obeying Kolmogorov’s 3 axioms: non-negativity, unit normalization, and additivity over pairwise disjoint (non-overlapping) events.',
        formulaLatex:
          'P(A) \\ge 0, \\quad P(\\Omega) = 1, \\quad A\\cap B=\\emptyset \\implies P(A\\cup B)=P(A)+P(B), \\quad P(A\\cup B)=P(A)+P(B)-P(A\\cap B)',
        plainEnglishDecoding:
          'Read the set symbols cleanly: $A \\cap B$ means "$A$ AND $B$ both happen", $A \\cup B$ means "$A$ OR $B$ (or both) happen", $\\emptyset$ is the empty (impossible) set, and $\\implies$ means "forces / therefore". If two events can never happen together ($A \\cap B = \\emptyset$), their overlap is automatically $0$. On the flip side, if $P(A) + P(B) > 1$, the two events are forced to overlap by at least $P(A)+P(B)-1$ because their union can never exceed $1$.',
        workedMiniExamples: [
          {
            prompt:
              'Three fair coins are tossed. $T$ is the event of getting at least $2$ heads, and $S$ is the event of getting at least $2$ tails. Find $P(T \\cap S)$. (GATE DA 2024 Q.12)',
            solution:
              'In $3$ tosses, $\\ge 2$ heads means $2$ or $3$ heads (at most $1$ tail), whereas $\\ge 2$ tails means $2$ or $3$ tails (at most $1$ head). No outcome can have both! Thus $T \\cap S = \\emptyset \\implies P(T \\cap S) = 0$.',
          },
          {
            prompt:
              'If $P(A) = 0.7$ and $P(B) = 0.6$, find the minimum and maximum possible values of $P(A \\cap B)$.',
            solution:
              '$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 1.3 - P(A \\cup B)$. Since $\\max(0.7, 0.6) \\le P(A \\cup B) \\le 1$, we get $1.3 - 1 = 0.3 \\le P(A \\cap B) \\le 0.6$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $P(E) = 0$, then the event $E$ must be impossible ($E = \\emptyset$).',
          reality: 'True on discrete uniform spaces, **FALSE** on continuous spaces! A continuous variable like $X \\sim U[0,1]$ has $P(X = 0.5) = 0$ even though $0.5$ can occur.',
          counterExample: '$X \\sim \\mathcal{N}(0,1)$: $P(X = 0) = 0$, yet $0$ is in the support $\\mathbb{R}$.',
        },
        {
          myth: 'Mutually exclusive events with $P(A) > 0, P(B) > 0$ can still be independent.',
          reality: 'Never! Mutually exclusive forces $P(A \\cap B) = 0$, whereas independence requires $P(A \\cap B) = P(A)P(B) > 0$.',
          counterExample: '$P(A)=0.5, P(B)=0.5, A \\cap B = \\emptyset$: $0 \\neq 0.25$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'Softmax Multi-Class Probabilities',
          whyItMatters:
            'Every neural network classifier outputs class probabilities via $\\text{softmax}(z)_k = e^{z_k}/\\sum_j e^{z_j}$ specifically to enforce Kolmogorov’s axioms ($\\ge 0$ and sum $= 1$).',
        },
      ],
    },
    {
      id: 'm2-c2-2',
      title: 'Conditional Probability: Shrinking the Sample Space',
      subtitle: 'Conditioning on B simply deletes everything outside B and re-normalizes',
      priority: 'core-pillar',
      buildsOn: 'Kolmogorov’s axioms',
      whyStudy:
        'In the real world, probabilities are never static — the moment new evidence arrives (a patient develops a fever, an email contains the word `"URGENT"`, or the first card drawn is an Ace), our old odds become outdated! **Conditional probability** $P(A \\mid B)$ (read "the probability of $A$ **given** that $B$ has already happened") is the mathematical mechanism for updating beliefs when you receive partial information. It is also the engine behind every sequential probability tree, Markov chain, Naive Bayes model, and LLM next-token prediction $P(w_t \\mid w_1, \\dots, w_{t-1})$.',
      groundRules: [
        '**The Vertical Bar `|` Means "Restrict the Universe":** In $P(A \\mid B)$, whatever sits to the **right** of the bar ($B$) becomes your brand-new $100\\%$ sample space. Everything outside $B$ is thrown away, so you divide the surviving overlap $P(A \\cap B)$ by $P(B)$ to restore the total budget back to $1$.',
        '**$P(\\cdot \\mid B)$ Obeys Every Axiom as Long as $B$ Stays Fixed:** Inside the shrunk world $B$, complements and unions work identically: $P(A^c \\mid B) = 1 - P(A \\mid B)$ and $P(A_1 \\cup A_2 \\mid B) = P(A_1 \\mid B) + P(A_2 \\mid B) - P(A_1 \\cap A_2 \\mid B)$.',
        '**Never Flip the Event on the Right Side of `|`:** While $P(A^c \\mid B) = 1 - P(A \\mid B)$ is ALWAYS true, $P(A \\mid B^c)$ is **NOT** equal to $1 - P(A \\mid B)$! Changing $B$ to $B^c$ swaps the entire denominator universe.',
        '**Direction Matters ($P(A \\mid B) \\neq P(B \\mid A)$):** Both share the exact same numerator $P(A \\cap B)$, but they divide by **different** denominators ($P(B)$ vs. $P(A)$). Confusing the two is the famous Prosecutor’s Fallacy.',
      ],
      toyExample: {
        title: 'Peeking at a Fair Die Roll',
        scenario:
          'You roll a fair 6-sided die $\\Omega = \\{1,2,3,4,5,6\\}$. Normally $P(X = 6) = 1/6$. Now a friend peeks and whispers: *"The number is even!"* ($B = \\{2, 4, 6\\}$).',
        walkthroughSteps: [
          '1. **Cross out impossible outcomes:** Since $B = \\{2, 4, 6\\}$ occurred, $\\{1, 3, 5\\}$ are dead.',
          '2. **Re-scale the remaining world:** Only $3$ equally likely outcomes remain ($P(B) = 3/6 = 1/2$).',
          '3. **Measure $A = \\{6\\}$ inside $B$:** Out of the surviving $3$ faces, $6$ is $1$ of them, so $P(A \\mid B) = \\frac{1/6}{3/6} = \\frac{1}{3}$.',
          '4. **Notice complement symmetry inside $B$:** $P(\\text{not } 6 \\mid B) = P(\\{2,4\\} \\mid \\{2,4,6\\}) = 2/3 = 1 - P(6 \\mid B)$!',
        ],
        ahaMoment:
          'Here is the liberating insight: conditional probability $P(\\cdot \\mid B)$ is a **brand-new valid probability measure** living inside the smaller universe $B$—so every single axiom ($P(A^c\\mid B) = 1-P(A\\mid B)$, inclusion-exclusion) works identically as long as you keep the condition $B$ fixed!',
      },
      theoremAndFormula: {
        statement:
          'For any conditioning event $B$ with $P(B) > 0$, the conditional probability $P(A \\mid B)$ ("probability of $A$ given $B$") rescales the joint overlap $P(A \\cap B)$ by $1/P(B)$. Rearranging gives the Multiplication (Chain) Rule for joint events.',
        formulaLatex:
          'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cap B) = P(A \\mid B)\\,P(B) = P(B \\mid A)\\,P(A)',
        plainEnglishDecoding:
          'Read $P(A \\mid B)$ out loud as "out of the times $B$ happens, what fraction ALSO have $A$?" When you want the chance that both $A$ and $B$ happen sequentially ($P(A \\cap B)$), first ask for the chance that $B$ happens ($P(B)$), and then multiply by the chance that $A$ follows inside that smaller $B$ world ($P(A \\mid B)$). Notice the right-hand equality $P(A \\mid B)P(B) = P(B \\mid A)P(A)$ — that one-line identity is the entire seed of Bayes’ Theorem!',
        workedMiniExamples: [
          {
            prompt:
              'Given $P(A) = 0.5,\\; P(B) = 0.4,\\; P(A \\cup B) = 0.7$, compute $P(A \\mid B)$ and $P(A^c \\mid B)$.',
            solution:
              '$P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2$. Thus $P(A \\mid B) = 0.2 / 0.4 = 0.5$, and $P(A^c \\mid B) = 1 - 0.5 = 0.5$.',
          },
          {
            prompt:
              'Two cards are drawn without replacement from a standard 52-card deck. What is the probability both are Aces?',
            solution:
              '$P(A_1 \\cap A_2) = P(A_1)\\,P(A_2 \\mid A_1) = \\frac{4}{52} \\times \\frac{3}{51} = \\frac{1}{13} \\times \\frac{1}{17} = \\frac{1}{221}$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: '$P(A \\mid B^c) = 1 - P(A \\mid B)$.',
          reality: 'FALSE! Flipping the **condition** ($B \\to B^c$) changes the denominator universe completely; only flipping the **target** ($A \\to A^c$) satisfies $P(A^c \\mid B) = 1 - P(A \\mid B)$.',
          counterExample: 'If a rare disease affects $1\\%$ of people and a test is $99\\%$ accurate: $P(+\\mid D) = 0.99$, while $P(+\\mid D^c) = 0.01$ ONLY by coincidence of symmetric error rates; if FPR is $10\\%$, $0.10 \\neq 1 - 0.99$.',
        },
        {
          myth: 'If $P(A \\mid B) = 0.9$, then $P(B \\mid A)$ must also be near $0.9$ (Prosecutor’s Fallacy).',
          reality: '$P(A \\mid B)$ and $P(B \\mid A)$ can differ wildly when base rates $P(A)$ and $P(B)$ differ!',
          counterExample: '$P(\\text{4 legs} \\mid \\text{Dog}) = 1$, yet $P(\\text{Dog} \\mid \\text{4 legs}) \\ll 1$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 3,
          topic: 'Chain Rule & Sequential Joint Distributions',
          whyItMatters:
            'Chaining $P(X_1, X_2, X_3) = P(X_1)P(X_2\\mid X_1)P(X_3\\mid X_1, X_2)$ is how Bayesian Networks and autoregressive models factorize joint probabilities.',
        },
      ],
    },
    {
      id: 'm2-c2-3',
      title: 'Bayes’ Theorem & The 1,000-Person Frequency Table',
      subtitle: 'Inverting P(Symptom | Disease) into P(Disease | Symptom) without base-rate blindness',
      priority: 'core-pillar',
      buildsOn: 'Conditional probability & partition of sample space',
      whyStudy:
        'Lab trials easily measure the **forward** direction: *"Given a patient has Disease $D$, how often does our test beep positive?"* — $P(+ \\mid D)$. Yet a doctor sitting with a patient who just tested positive needs the exact **opposite** direction: *"Given the test beeped positive, what is the chance this patient actually has Disease $D$?"* — $P(D \\mid +)$. Humans routinely confuse those two numbers and fall into the Base-Rate Fallacy (assuming a $99\\%$ accurate test means a $99\\%$ chance of being sick). **Bayes’ Theorem** flips the conditional arrow mathematically accurately, and it shows up on virtually every GATE DA paper (**2024 Q.58**, **2025 Q.31**, **2026 Q.57**)!',
      groundRules: [
        '**Bayes Only Flips the Direction Using the Joint Overlap:** Because $P(H_i \\cap E)$ equals BOTH $P(H_i \\mid E)P(E)$ AND $P(E \\mid H_i)P(H_i)$, dividing both sides by $P(E)$ immediately reverses the conditioning arrow from $P(E \\mid H_i)$ to $P(H_i \\mid E)$.',
        '**Hypotheses Must Form a Clean Partition:** The competing causes $H_1, \\dots, H_k$ (e.g., Sick $D$ vs. Healthy $\\bar{D}$, or Box 1 / Box 2 / Box 3) must be mutually exclusive (no overlap) and exhaustive (their priors add to $100\\%$), so every way evidence $E$ can occur belongs to *exactly one* branch.',
        '**The Denominator $P(E)$ Is Just the Sum of All Branch Weights:** Every branch contributes a joint weight $\\text{Prior} \\times \\text{Likelihood} = P(H_j)P(E \\mid H_j)$. Adding those weights across all $k$ branches automatically produces $P(E)$ (the Law of Total Probability).',
        '**Rare Priors Can Swamp Accurate Tests (Base-Rate Rule):** A tiny false-positive rate applied to a massive healthy group ($99.9\\%$ of the population) can easily generate MORE false alarms than a high sensitivity applied to a tiny sick group ($0.1\\%$) — always multiply by the prior first!',
      ],
      sandboxId: 'bayes-posterior-lab',
      toyExample: {
        title: '1,000 Patients Screened for Disease D (GATE 2026 Q.57 Numbers)',
        scenario:
          'Disease $D$ has prevalence (prior rate) $30\\%$. A diagnostic test has sensitivity $P(+ \\mid D) = 80\\%$ and false-positive rate $P(+ \\mid \\bar{D}) = 10\\%$ (where $\\bar{D}$ means "not $D$ / healthy"). If you test positive, what is $P(D \\mid +)$?',
        walkthroughSteps: [
          '1. **Imagine $1,000$ people** instead of abstract fractions:',
          '2. **Split by prior ($30\\%$ vs $70\\%$):** $300$ people have $D$, and $700$ are healthy ($\\bar{D}$).',
          '3. **Apply test rates to each group:** Among the $300$ sick people, $80\\% \\times 300 = 240$ test $+$. Among the $700$ healthy people, $10\\% \\times 700 = 70$ test $+$.',
          '4. **Zoom into the positive-test universe:** Total $+$ tests $= 240 + 70 = 310$.',
          '5. **Read off the posterior:** $P(D \\mid +) = \\frac{240}{310} = \\frac{24}{31} \\approx 0.7742$!',
        ],
        ahaMoment:
          'See how transparent Bayes’ Theorem really is? There is no magic formula to memorize—you are just dividing **True Positives by All Positives**: $\\frac{\\text{Prior}\\times\\text{Sens}}{\\text{Prior}\\times\\text{Sens} + (1-\\text{Prior})\\times\\text{FPR}}$.',
      },
      theoremAndFormula: {
        statement:
          'Given mutually exclusive, exhaustive hypotheses $H_1, \\dots, H_k$ ($\\sum_{j=1}^k P(H_j)=1$) and observed evidence $E$ with $P(E) > 0$, Bayes’ Theorem updates each **prior** belief $P(H_i)$ into its updated **posterior** belief $P(H_i \\mid E)$.',
        formulaLatex:
          'P(H_i \\mid E) = \\frac{P(E \\mid H_i)\\,P(H_i)}{\\sum_{j=1}^k P(E \\mid H_j)\\,P(H_j)}',
        plainEnglishDecoding:
          'Unpack the three Bayes vocabulary words: $P(H_i)$ is the **prior** (how common hypothesis $H_i$ was before seeing evidence), $P(E \\mid H_i)$ is the **likelihood** (how well $H_i$ explains evidence $E$), and $P(H_i \\mid E)$ is the **posterior** (your updated belief after seeing $E$). Think of Bayes’ rule as a two-step update: first multiply each hypothesis’s prior weight by its likelihood of producing $E$; then divide by the total sum of those weights so your updated probabilities add back up to $1$.',
        workedMiniExamples: [
          {
            prompt:
              'Given $P(\\bar{T}) = 0.6$, $P(S \\mid T) = 0.3$, and $P(S \\mid \\bar{T}) = 0.6$, find $P(T \\mid S)$. (GATE DA 2024 Q.58)',
            solution:
              '$P(T) = 1 - 0.6 = 0.4$. True branch: $0.4 \\times 0.3 = 0.12$. False branch: $0.6 \\times 0.6 = 0.36$. Total $P(S) = 0.12 + 0.36 = 0.48$. Thus $P(T \\mid S) = 0.12 / 0.48 = 0.25$.',
          },
          {
            prompt:
              'Three boxes have unequal selection priors $1/2, 1/6, 1/3$ (like GATE DA 2025 Q.31). If white-ball fractions in the 3 boxes are $1/2, 1/2, 1/4$, find $P(\\text{Box 2} \\mid \\text{White})$.',
            solution:
              'Joint weights: Box 1 $= \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}$, Box 2 $= \\frac{1}{6}\\cdot\\frac{1}{2} = \\frac{1}{12}$, Box 3 $= \\frac{1}{3}\\cdot\\frac{1}{4} = \\frac{1}{12}$. Sum $= \\frac{3+1+1}{12} = \\frac{5}{12}$. Posterior $P(\\text{Box 2}\\mid W) = \\frac{1/12}{5/12} = 0.20$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If a test is $99\\%$ accurate ($P(+\\mid D)=0.99,\\; P(-\\mid \\bar{D})=0.99$), anyone testing positive has a $99\\%$ chance of having the disease.',
          reality: 'When prevalence $P(D)$ is tiny (e.g. $0.1\\%$), false positives from the $99.9\\%$ healthy population swamp true positives (Base-Rate Fallacy)!',
          counterExample: 'In $10,000$ people ($10$ sick): $9.9$ true $+$ vs. $99.9$ false $+ \\implies P(D\\mid +) \\approx 9\\%$, nowhere near $99\\%$!',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 7',
          targetWeek: 7,
          topic: 'Bayesian Networks & Reasoning Under Uncertainty',
          whyItMatters:
            'In GATE DA 2026, Bayes’ Theorem Q.57 was literally placed inside the AI Reasoning-Under-Uncertainty slot.',
          pyqProof: 'GATE DA 2026 · Q.57 (2M NAT)',
        },
      ],
    },
    {
      id: 'm2-c2-4',
      title: 'Bayes Classification & MAP Misclassification Probability',
      subtitle: 'How Bayes’ rule chooses the winning class and measures its exact error rate',
      priority: 'high-yield',
      buildsOn: 'Bayes’ Theorem',
      whyStudy:
        'Once Bayes’ Theorem hands you posterior probabilities like $P(\\text{Spam} \\mid x) = 0.60$ and $P(\\text{Ham} \\mid x) = 0.40$, a real Machine Learning classifier still has to commit to **one final decision** (Spam or Ham?) — and quantify how often that decision will be wrong! The **Bayes Optimal (MAP) Classifier** proves the theoretically best possible decision boundary for minimum error rate, and GATE DA loves testing the subtle step of computing its exact pointwise misclassification error (e.g., **GATE DA 2025 Q.35**).',
      groundRules: [
        '**Pick the Highest Posterior to Minimize Error:** At any fixed input $x$, predicting class $C_k$ is right with probability $P(C_k \\mid x)$ and wrong with probability $1 - P(C_k \\mid x)$. Therefore, choosing the class with the **largest** posterior automatically forces the **smallest** possible error probability!',
        '**Why $P(x)$ Cancels When Picking the Winner:** Every class’s posterior $P(C_c \\mid x) = \\frac{P(x \\mid C_c)P(C_c)}{P(x)}$ divides by the exact same positive number $P(x)$. So to decide *which class wins*, comparing the raw numerators $P(x \\mid C_c)P(C_c)$ is 100% sufficient.',
        '**Why You MUST Divide by $P(x)$ to Report the Error Rate:** The raw losing weight $P(x \\mid C_{\\text{loser}})P(C_{\\text{loser}})$ is a *joint* probability $P(x \\cap C_{\\text{loser}})$, NOT a conditional error probability! To report $P(\\text{misclassify} \\mid x)$, you MUST normalize by $P(x) = \\sum_c P(x \\mid C_c)P(C_c)$ so the posteriors sum to $1$.',
        '**MAP Equals MLE Only Under Uniform Priors:** Maximum A Posteriori (MAP) maximizes $P(x \\mid C_c)P(C_c)$, while Maximum Likelihood (MLE) maximizes $P(x \\mid C_c)$ alone. When all classes have equal prior probabilities ($P(C_1) = P(C_2) = \\dots$), the constant prior cancels and MAP reduces directly to MLE.',
      ],
      toyExample: {
        title: 'Two-Class Email Filter on the Word "FREE" (GATE 2025 Q.35)',
        scenario:
          'Class $C_1$ (Spam) has prior $1/3$ and likelihood $P(x \\mid C_1) = 3/4$. Class $C_2$ (Ham) has prior $2/3$ and likelihood $P(x \\mid C_2) = 1/4$. A Bayes classifier predicts the higher posterior class. What is the probability of misclassifying $x$?',
        walkthroughSteps: [
          '1. **Compute unnormalized joint weights:**',
          '   - Weight for $C_1$: $\\frac{1}{3} \\times \\frac{3}{4} = \\frac{1}{4} = \\frac{3}{12}$.',
          '   - Weight for $C_2$: $\\frac{2}{3} \\times \\frac{1}{4} = \\frac{1}{6} = \\frac{2}{12}$.',
          '2. **Normalize to get posteriors:** Total evidence $P(x) = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$. So $P(C_1 \\mid x) = \\frac{3}{5} = 0.60$ and $P(C_2 \\mid x) = \\frac{2}{5} = 0.40$.',
          '3. **Make the MAP decision:** Since $0.60 > 0.40$, predict $C_1$.',
          '4. **Error probability:** Predicting $C_1$ is wrong whenever the true label is $C_2$, which occurs with posterior probability $P(C_2 \\mid x) = 0.40$!',
        ],
        ahaMoment:
          'Notice how clean this is: for any input $x$, the Bayes Optimal Classifier always bets on the larger posterior $\\max_c P(C_c \\mid x)$—which means its exact chance of being wrong at $x$ is simply the **smaller** posterior $1 - \\max_c P(C_c \\mid x)$!',
      },
      theoremAndFormula: {
        statement:
          'The Maximum A Posteriori (MAP) decision rule $\\hat{y}(x)$ selects the class $c$ maximizing $P(C_c \\mid x) \\propto P(x \\mid C_c)P(C_c)$ (where $\\propto$ means "proportional to", dropping the shared constant $1/P(x)$), which achieves the minimum possible misclassification probability at every point $x$.',
        formulaLatex:
          '\\hat{y}(x) = \\arg\\max_c P(x \\mid C_c)\\,P(C_c), \\qquad P(\\text{misclassify } x) = 1 - \\max_c P(C_c \\mid x) = \\min\\{P(C_1\\mid x), P(C_2\\mid x)\\}',
        plainEnglishDecoding:
          'Unpack $\\arg\\max_c$: it simply means "return the **class label $c$** that achieves the largest value" (not the largest value itself!). If a question only asks which class wins, you can compare the unnormalized joint weights $P(x \\mid C_c)P(C_c)$ directly and skip dividing by $P(x)$. If it asks for the exact error probability at $x$, normalize those weights and report the losing class’s share.',
        workedMiniExamples: [
          {
            prompt:
              'If $P(C_1)=P(C_2)=0.5$, $P(x\\mid C_1)=0.8$, $P(x\\mid C_2)=0.2$, find the MAP class and error probability.',
            solution:
              'Equal priors mean MAP = MLE: $C_1$ wins ($0.4$ vs $0.1$). Posterior $P(C_2\\mid x) = 0.1 / (0.4+0.1) = 0.20$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'Misclassification probability at $x$ equals the losing class’s likelihood $P(x \\mid C_2)$ or prior $P(C_2)$.',
          reality: 'Misclassification given $x$ is ALWAYS a **posterior** probability $P(C_2 \\mid x)$, properly normalized by $P(x)$!',
          counterExample: 'In GATE 2025 Q.35, prior $P(C_2) = 2/3$ and likelihood $P(x\\mid C_2) = 0.25$, yet the true error rate is $0.40$!',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'Generative (Naive Bayes) vs Discriminative (Logistic Regression)',
          whyItMatters:
            'Naive Bayes estimates $P(x\\mid C_c)P(C_c)$ via Bayes’ theorem; Logistic Regression models $P(C_c \\mid x)$ directly via sigmoid (GATE 2024 Q.18 & 2025 Q.35).',
          pyqProof: 'GATE DA 2025 · Q.35 (1M NAT)',
        },
      ],
    },
  ],
  howToThinkPlaybook: [
    {
      id: 'm2-c2-ht1',
      title: 'The 1,000-Item Frequency Grid for Multi-Hypothesis Bayes',
      difficulty: 'Tricky GATE 2-Mark',
      relatedPyqs: ['GATE DA 2025 · Q.31', 'GATE DA 2026 · Q.57'],
      problemStatement:
        'A disease affects $30\\%$ of a population. A test gives positive results for $80\\%$ of sick patients and $10\\%$ of healthy people. Compute $P(\\text{Disease} \\mid +)$.',
      triggerCue:
        'A base-rate prior ($P(D)$ or box weights) paired with forward conditional rates ($P(+\\mid D)$ and $P(+\\mid \\bar{D})$), asking for the **reversed** probability $P(D \\mid +)$.',
      bruteForceTrap:
        'Trying to memorize which term goes in $P(A\\mid B)P(B)$ vs $P(B\\mid A)P(A)$ under time pressure often leads to flipping sensitivity and false-positive rate.',
      mentalShift:
        'Draw a 2-branch frequency tree starting from $1000$ (or $1.00$) individuals: split by the prior first, multiply each branch by its test rate, and divide your target leaf by the sum of all matching leaves.',
      steps: [
        {
          label: '1. Split $1000$ people by prior',
          detail: 'Sick ($D$): $300$. Healthy ($\\bar{D}$): $700$.',
        },
        {
          label: '2. Multiply each group by its positive-test rate',
          detail:
            'True positives: $300 \\times 0.80 = 240$. False positives: $700 \\times 0.10 = 70$.',
        },
        {
          label: '3. Sum all positive leaves',
          detail: 'Total positive tests $= 240 + 70 = 310$.',
        },
        {
          label: '4. Divide target leaf by total',
          detail: '$P(D \\mid +) = 240 / 310 = 24/31 \\approx 0.7742$.',
        },
      ],
      lockInTakeaway:
        'Never invert Bayes algebraically in your head—write down the joint branch weights $w_i = P(H_i)P(E\\mid H_i)$ and compute $w_{\\text{target}} / \\sum w_i$.',
    },
    {
      id: 'm2-c2-ht2',
      title: 'MAP Misclassification Error in Two Lines',
      difficulty: 'Moderate',
      relatedPyqs: ['GATE DA 2025 · Q.35', 'GATE DA 2024 · Q.58'],
      problemStatement:
        'Two classes have priors $1/3, 2/3$ and class-conditional likelihoods $3/4, 1/4$ at feature $x$. Find the Bayes-optimal misclassification probability given $x$.',
      triggerCue:
        'Asks for **"probability of misclassifying $x$"** in a Bayes / Naive Bayes classifier given priors and feature likelihoods.',
      bruteForceTrap:
        'Computing only $P(x \\mid C_2) = 1/4$ or picking the wrong class because $P(C_2) = 2/3$ is larger than $P(C_1) = 1/3$.',
      mentalShift:
        'Joint probability = Prior $\\times$ Likelihood. The Bayes classifier predicts whichever joint weight is **bigger**, so the error probability at $x$ is simply the **smaller** joint weight divided by their sum!',
      steps: [
        {
          label: '1. Compute joint weights $w_c = P(C_c)P(x\\mid C_c)$',
          detail: '$w_1 = \\frac{1}{3} \\cdot \\frac{3}{4} = \\frac{1}{4} = 0.25$; $w_2 = \\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{6} \\approx 0.1667$.',
        },
        {
          label: '2. Identify the smaller weight',
          detail:
            'Since $w_1 > w_2$, the classifier picks $C_1$. Errors occur when the true class is $C_2$ (weight $w_2$).',
        },
        {
          label: '3. Normalize by $w_1 + w_2$',
          detail:
            '$P(\\text{error} \\mid x) = \\frac{w_2}{w_1 + w_2} = \\frac{1/6}{1/4 + 1/6} = \\frac{2}{3+2} = 0.40$.',
        },
      ],
      lockInTakeaway:
        'In 2-class MAP classification at point $x$, error probability is always $\\frac{\\min(w_1, w_2)}{w_1 + w_2}$.',
    },
  ],
  arsenalCards: [
    {
      id: 'm2-c2-a1',
      badge: 'Weapon 1 · Bayes Ratio',
      whenYouSpot: 'Prior $P(H_i)$ + forward likelihoods $P(E \\mid H_i)$ $\\to$ find $P(H_i \\mid E)$',
      directWeaponLatex:
        'w_i = P(H_i)\\,P(E\\mid H_i), \\qquad P(H_i \\mid E) = \\frac{w_i}{\\sum_j w_j}',
      instantRule:
        'Compute the unnormalized joint weights $w_i$ first; you only divide by $\\sum w_j$ at the very end.',
      tenSecondExample:
        '$w_1 = 0.3\\times 0.8 = 0.24,\\; w_2 = 0.7\\times 0.1 = 0.07 \\implies P(D\\mid +) = 24/31 \\approx 0.774$.',
      oneFatalTrap:
        'Ignoring the prior $P(H_i)$ (Base-Rate Fallacy) or mixing up $P(+\\mid D)$ with $P(D\\mid +)$.',
    },
    {
      id: 'm2-c2-a2',
      badge: 'Weapon 2 · Conditional Axioms',
      whenYouSpot: 'Identities involving $P(A \\mid B)$ and complements $A^c$ or $B^c$',
      directWeaponLatex:
        'P(A^c \\mid B) = 1 - P(A \\mid B), \\qquad P(A \\cup C \\mid B) = P(A\\mid B)+P(C\\mid B)-P(A\\cap C\\mid B)',
      instantRule:
        'Fixing the right-hand condition $B$ creates a normal probability law on the left-hand side.',
      tenSecondExample:
        'If $P(T \\mid S) = 0.25$, then $P(\\bar{T} \\mid S) = 0.75$ immediately—no extra data needed!',
      oneFatalTrap:
        'Writing $P(A \\mid B^c) = 1 - P(A \\mid B)$ (WRONG: you cannot complement the conditioning event!).',
    },
    {
      id: 'm2-c2-a3',
      badge: 'Weapon 3 · Disjoint vs Indep.',
      whenYouSpot: '"Mutually exclusive" events or bounds on $P(A \\cap B)$',
      directWeaponLatex:
        'A\\cap B=\\emptyset \\implies P(A\\cap B)=0, \\qquad \\max(0,\\, P(A)+P(B)-1) \\le P(A\\cap B) \\le \\min(P(A),P(B))',
      instantRule:
        'Mutually exclusive = can never occur together ($P(A\\cap B)=0$). Never use $P(A)P(B)$ for disjoint events!',
      tenSecondExample:
        '$3$ coin tosses: $\\ge 2$ heads and $\\ge 2$ tails cannot coexist $\\implies P(T\\cap S) = 0$ (GATE 2024 Q.12).',
      oneFatalTrap:
        'Thinking disjoint positive-probability events can be independent ($0 \\neq P(A)P(B) > 0$).',
    },
  ],
  questions: [
    {
      id: 'm2-c2-q1',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #1 · Probability Bounds',
      marks: 1,
      type: 'NAT',
      stem: 'Suppose $P(A) = 0.65$ and $P(B) = 0.55$ in a probability space. What is the minimum possible value of $P(A \\cap B)$? (Answer to 2 decimal places)',
      natAnswer: { min: 0.2, max: 0.2, exactDisplay: '0.20' },
      triggerHint: 'Use $P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$ and $P(A \\cup B) \\le 1$.',
      intuitiveSolution: [
        'By Inclusion-Exclusion, $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.65 + 0.55 - P(A \\cup B) = 1.20 - P(A \\cup B)$.',
        'Since $P(A \\cup B) \\le 1$, the smallest possible value is $1.20 - 1 = 0.20$.',
      ],
      directShortcutUsed: 'Bonferroni lower bound $\\max(0, P(A)+P(B)-1) = 0.20$.',
    },
    {
      id: 'm2-c2-q2',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2024 · Q.12',
      year: 2024,
      marks: 1,
      type: 'MCQ',
      stem: 'Suppose a fair coin is tossed $3$ times independently. Let $T$ be the event of getting at least $2$ heads, and $S$ be the event of getting at least $2$ tails. What is $P(T \\cap S)$?',
      options: [
        { id: 'A', text: '$0$', whyTrueOrFalse: 'True: in 3 tosses you cannot simultaneously have $\\ge 2$ heads and $\\ge 2$ tails, so $T \\cap S = \\emptyset$.' },
        { id: 'B', text: '$1/4$', whyTrueOrFalse: 'False: mistakenly computes $P(T) \\times P(S) = \\frac{1}{2} \\times \\frac{1}{2}$ assuming independence.' },
        { id: 'C', text: '$1/2$', whyTrueOrFalse: 'False: $1/2$ is $P(T)$ or $P(S)$ individually.' },
        { id: 'D', text: '$1/8$', whyTrueOrFalse: 'False: no single outcome out of 8 lies in $T \\cap S$.' },
      ],
      correctOptions: ['A'],
      triggerHint: 'Can $3$ coins show at least $2$ heads AND at least $2$ tails at the same time?',
      intuitiveSolution: [
        '**Step 1 — Write out the exact sample space $\\Omega$:** Tossing a fair coin $3$ times independently produces $2^3 = 8$ equally likely ordered outcomes, each with probability $\\frac{1}{8}$: $$\\Omega = \\{\\text{HHH},\\; \\text{HHT},\\; \\text{HTH},\\; \\text{THH},\\; \\text{HTT},\\; \\text{THT},\\; \\text{TTH},\\; \\text{TTT}\\}.$$ Let $H$ denote the number of heads and $L$ denote the number of tails in a given outcome. Since every toss is either Head or Tail, $$H + L = 3 \\qquad \\text{(Eq. 1)}$$',
        '**Step 2 — List events $T$ and $S$ explicitly as subsets of $\\Omega$:**\n- Event $T$ ("at least $2$ heads", i.e., $H \\ge 2$): $$T = \\{\\text{HHH},\\; \\text{HHT},\\; \\text{HTH},\\; \\text{THH}\\}, \\qquad |T| = 4, \\quad P(T) = \\frac{4}{8} = \\frac{1}{2}.$$\n- Event $S$ ("at least $2$ tails", i.e., $L \\ge 2$): $$S = \\{\\text{HTT},\\; \\text{THT},\\; \\text{TTH},\\; \\text{TTT}\\}, \\qquad |S| = 4, \\quad P(S) = \\frac{4}{8} = \\frac{1}{2}.$$',
        '**Step 3 — Compute the intersection $T \\cap S$ both algebraically and by set inspection:** An outcome in $T \\cap S$ would have to satisfy $H \\ge 2$ AND $L \\ge 2$ simultaneously, forcing $$H + L \\ge 2 + 2 = 4,$$ which directly contradicts (Eq. 1) ($H + L = 3$). Checking the two lists confirms zero common elements: $$T \\cap S = \\emptyset \\implies |T \\cap S| = 0.$$',
        '**Step 4 — Evaluate $P(T \\cap S)$ and guard against the independence trap:** By the probability axioms, $$P(T \\cap S) = P(\\emptyset) = \\frac{0}{8} = 0,$$ matching **Option A**. Note why Option B ($\\frac{1}{4}$) is a classic trap: even though the *coin tosses* are independent, the *events* $T$ and $S$ are mutually exclusive ($S = T^c$), hence maximally **dependent** — never multiply $P(T)P(S)$ without first verifying independence!',
      ],
      howToThink: [
        '**Visualize the count conservation line:** With $3$ coins total, $H + L = 3$ splits the $4$ possible head-counts $\\{0, 1, 2, 3\\}$ cleanly into two disjoint halves: $S = \\{0, 1\\text{ heads}\\}$ and $T = \\{2, 3\\text{ heads}\\}$.',
        '**Spot the independence vs. mutual exclusivity trap:** "Independent tosses" does NOT make arbitrary events built from those tosses independent! Check whether two events can even occur together before touching $P(T)P(S)$.',
        '**Sanity-check with $P(T) + P(S)$:** Here $P(T) = 1/2$ and $P(S) = 1/2$ with $T \\cup S = \\Omega$, so $P(T \\cap S) = P(T) + P(S) - P(T \\cup S) = \\frac{1}{2} + \\frac{1}{2} - 1 = 0$.',
        '**Timed-Exam Shortcut:** Ask "can $H \\ge 2$ and $L \\ge 2$ both hold when $H + L = 3$?" Since $2 + 2 = 4 > 3$, $T \\cap S = \\emptyset \\implies P(T \\cap S) = 0$ immediately.',
      ],
      directShortcutUsed: 'Mutually exclusive structural zero: $T \\cap S = \\emptyset \\implies P = 0$.',
    },
    {
      id: 'm2-c2-q3',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2024 · Q.58',
      year: 2024,
      marks: 2,
      type: 'NAT',
      stem: 'Consider two events $T$ and $S$. Given $P(\\bar{T}) = 0.6$, $P(S \\mid T) = 0.3$, and $P(S \\mid \\bar{T}) = 0.6$, compute $P(T \\mid S)$. (Answer to 2 decimal places)',
      natAnswer: { min: 0.25, max: 0.25, exactDisplay: '0.25' },
      triggerHint: 'Find $P(T) = 1 - P(\\bar{T})$, compute the two joint branch weights for $S$, and divide.',
      intuitiveSolution: [
        '**Step 1 — List every given probability and complete the prior partition:** The events $T$ and $\\bar{T}$ (the complement of $T$) partition the sample space $\\Omega$ with zero overlap. We are given: $$P(\\bar{T}) = 0.6, \\qquad P(S \\mid T) = 0.3, \\qquad P(S \\mid \\bar{T}) = 0.6.$$ By the complement rule, the missing prior $P(T)$ is: $$P(T) = 1 - P(\\bar{T}) = 1 - 0.6 = 0.4 \\qquad \\text{(Eq. 1)}$$',
        '**Step 2 — Write Bayes’ Theorem from the definition of conditional probability:** By definition, $P(T \\mid S) = \\frac{P(T \\cap S)}{P(S)}$. Using the multiplication rule for the numerator and the Law of Total Probability across the partition $\\{T, \\bar{T}\\}$ for the denominator: $$P(T \\mid S) = \\frac{P(S \\mid T)\\,P(T)}{P(S \\mid T)\\,P(T) + P(S \\mid \\bar{T})\\,P(\\bar{T})} \\qquad \\text{(Eq. 2)}$$',
        '**Step 3 — Compute each joint branch probability explicitly:**\n- Branch 1 ($T$ occurs AND $S$ occurs): $$P(T \\cap S) = P(S \\mid T)\\,P(T) = 0.3 \\times 0.4 = 0.12.$$\n- Branch 2 ($\\bar{T}$ occurs AND $S$ occurs): $$P(\\bar{T} \\cap S) = P(S \\mid \\bar{T})\\,P(\\bar{T}) = 0.6 \\times 0.6 = 0.36.$$\nSumming both disjoint ways for $S$ to occur gives the total probability of $S$: $$P(S) = P(T \\cap S) + P(\\bar{T} \\cap S) = 0.12 + 0.36 = 0.48.$$',
        '**Step 4 — Substitute into (Eq. 2) and simplify the fraction:** $$P(T \\mid S) = \\frac{0.12}{0.48} = \\frac{12}{48} = \\frac{1}{4} = 0.25.$$',
      ],
      howToThink: [
        '**Visualize the 2-branch probability tree first:** Root splits into $T$ ($0.4$) and $\\bar{T}$ ($0.6$), and each branch splits into $S$ vs. $\\bar{S}$; conditioning on $S$ simply keeps the two $S$-leaves ($0.12$ and $0.36$) and asks what fraction came from $T$.',
        '**Spot the conditioning direction flip:** We are given $P(S \\mid T)$ and $P(S \\mid \\bar{T})$ (forward likelihoods) but asked for $P(T \\mid S)$ (reverse posterior) — that direction reversal is the unmistakable Bayes’ Theorem cue.',
        '**Sanity-check direction of Bayesian update:** Before seeing $S$, $P(T) = 0.4$. Since $S$ is *half* as likely under $T$ ($0.3$) as under $\\bar{T}$ ($0.6$), observing $S$ MUST pull the probability of $T$ *down* below $0.4$ — and indeed $0.25 < 0.4$!',
        '**Timed-Exam Shortcut:** Multiply each prior by its $S$-likelihood to get two unnormalized weights $(w_T, w_{\\bar{T}}) = (0.4 \\times 0.3,\\; 0.6 \\times 0.6) = (0.12,\\; 0.36)$, then take $\\frac{0.12}{0.12 + 0.36} = \\frac{1}{4} = 0.25$.',
      ],
      directShortcutUsed: 'Bayes’ 2-branch ratio $0.12 / (0.12 + 0.36) = 0.25$.',
    },
    {
      id: 'm2-c2-q4',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.35',
      year: 2025,
      marks: 1,
      type: 'NAT',
      stem: 'A two-class Naive Bayes classifier has class priors $P(C_1) = 1/3$ and $P(C_2) = 2/3$. For an observation $x$, the class-conditional likelihoods are $P(x \\mid C_1) = 3/4$ and $P(x \\mid C_2) = 1/4$. What is the posterior probability of misclassifying $x$? (Answer to 2 decimal places)',
      natAnswer: { min: 0.4, max: 0.4, exactDisplay: '0.40' },
      triggerHint: 'Compute joint weights $w_1, w_2$; the classifier chooses the larger weight, so error is $\\frac{\\min(w_1,w_2)}{w_1+w_2}$.',
      intuitiveSolution: [
        '**Step 1 — State the probabilistic model and Bayes decision rule:** We have two mutually exclusive, exhaustive classes $C_1, C_2$ with priors and likelihoods: $$P(C_1) = \\frac{1}{3}, \\quad P(C_2) = \\frac{2}{3}, \\qquad P(x \\mid C_1) = \\frac{3}{4}, \\quad P(x \\mid C_2) = \\frac{1}{4}.$$ Given observation $x$, a Bayes / Naive Bayes classifier predicts the class $\\hat{y}$ with the **larger posterior probability** $P(C_i \\mid x)$ (the MAP rule). If the classifier predicts $\\hat{y}$, it makes an error precisely when the true class is the *other* class — so the posterior probability of misclassification is $1 - \\max(P(C_1 \\mid x),\\, P(C_2 \\mid x)) = \\min(P(C_1 \\mid x),\\, P(C_2 \\mid x))$.',
        '**Step 2 — Compute the joint probabilities $P(C_1, x)$ and $P(C_2, x)$:** Using the product rule $P(C_i, x) = P(C_i)\\,P(x \\mid C_i)$: $$\\begin{aligned} P(C_1, x) &= P(C_1)\\,P(x \\mid C_1) = \\frac{1}{3} \\times \\frac{3}{4} = \\frac{3}{12} = \\frac{1}{4} \\qquad \\text{(Eq. 1)} \\\\ P(C_2, x) &= P(C_2)\\,P(x \\mid C_2) = \\frac{2}{3} \\times \\frac{1}{4} = \\frac{2}{12} = \\frac{1}{6} \\qquad \\text{(Eq. 2)} \\end{aligned}$$',
        '**Step 3 — Compute the evidence $P(x)$ via the Law of Total Probability:** Adding the two disjoint joint probabilities (Eq. 1) and (Eq. 2) with common denominator $12$: $$P(x) = P(C_1, x) + P(C_2, x) = \\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12} \\qquad \\text{(Eq. 3)}$$',
        '**Step 4 — Compute both posteriors via Bayes’ Theorem:** Dividing (Eq. 1) and (Eq. 2) by (Eq. 3): $$\\begin{aligned} P(C_1 \\mid x) &= \\frac{P(C_1, x)}{P(x)} = \\frac{3/12}{5/12} = \\frac{3}{5} = 0.60, \\\\ P(C_2 \\mid x) &= \\frac{P(C_2, x)}{P(x)} = \\frac{2/12}{5/12} = \\frac{2}{5} = 0.40. \\end{aligned}$$ Check normalization: $0.60 + 0.40 = 1.00$.',
        '**Step 5 — Identify the MAP prediction and its misclassification probability:** Since $P(C_1 \\mid x) = 0.60 > 0.40 = P(C_2 \\mid x)$, the classifier predicts **$C_1$**. Misclassification happens when the true class is actually $C_2$, which occurs with posterior probability $$P(\\text{error} \\mid x) = P(C_2 \\mid x) = 0.40.$$',
      ],
      howToThink: [
        '**Visualize the posterior split at $x$:** Once $x$ is observed, $100\\%$ of the posterior mass splits between $C_1$ and $C_2$ ($0.60$ vs. $0.40$); the Bayes classifier picks the bigger slice, leaving the *smaller* slice as the error probability!',
        '**Spot the "probability of misclassifying $x$" cue:** Don’t stop at computing the winning posterior $0.60$! A Bayes/MAP classifier outputs $\\arg\\max_i P(C_i \\mid x)$, so the error at $x$ is always $1 - \\max_i P(C_i \\mid x) = \\min(P(C_1 \\mid x), P(C_2 \\mid x))$.',
        '**Sanity-check bounds for 2-class Bayes error:** For any $2$-class problem, the posterior error $\\min(p, 1-p)$ MUST satisfy $0 \\le P(\\text{error} \\mid x) \\le 0.50$. If you ever get $> 0.50$, you accidentally reported the *winning* posterior instead of the error!',
        '**Timed-Exam Shortcut:** Compute unnormalized joint weights $w_1 = \\frac{1}{3}\\cdot\\frac{3}{4} = \\frac{3}{12}$ and $w_2 = \\frac{2}{3}\\cdot\\frac{1}{4} = \\frac{2}{12}$; drop the common denominator $12$ to get ratio $3 : 2$, so error $= \\frac{\\min(3,2)}{3+2} = \\frac{2}{5} = 0.40$.',
      ],
      directShortcutUsed: '2-class MAP error $= \\frac{\\min(w_1, w_2)}{w_1 + w_2} = 0.40$.',
    },
    {
      id: 'm2-c2-q5',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.57',
      year: 2026,
      marks: 2,
      type: 'NAT',
      stem: 'In a population, the prevalence of Disease $D$ is $30\\%$. A diagnostic test for $D$ has a sensitivity (true positive rate) of $80\\%$ and a false positive rate of $10\\%$. If a randomly selected person tests positive, what is the probability that they actually have Disease $D$? (Round to 2 decimal places)',
      natAnswer: { min: 0.76, max: 0.78, exactDisplay: '0.77' },
      triggerHint: 'Test out of $100$ or $1000$ people: how many of the $30\\%$ sick and $70\\%$ healthy test positive?',
      intuitiveSolution: [
        '**Step 1 — Define the events and translate every medical term into exact probabilities:** Let $D$ be the event that the randomly chosen person **has Disease $D$**, $\\bar{D}$ be the complement event (**does not have Disease $D$**), and $+$ be the event that the diagnostic test returns **positive**. Translating the problem statement word-for-word:\n- Prevalence (prior): $P(D) = 0.30$, so $P(\\bar{D}) = 1 - P(D) = 1 - 0.30 = 0.70$.\n- Sensitivity (true positive rate): $P(+ \\mid D) = 0.80$.\n- False positive rate (positive given healthy): $P(+ \\mid \\bar{D}) = 0.10$.\nWe want the **positive predictive value** $P(D \\mid +)$.',
        '**Step 2 — Write Bayes’ Theorem explicitly:** Conditioning on the observed positive test ($+$) reverses the conditioning direction via $$P(D \\mid +) = \\frac{P(D \\cap +)}{P(+)} = \\frac{P(+ \\mid D)\\,P(D)}{P(+ \\mid D)\\,P(D) + P(+ \\mid \\bar{D})\\,P(\\bar{D})} \\qquad \\text{(Eq. 1)}$$',
        '**Step 3 — Evaluate the true-positive and false-positive joint probabilities line-by-line:**\n- True positives (diseased AND tests positive): $$P(D \\cap +) = P(+ \\mid D)\\,P(D) = 0.80 \\times 0.30 = 0.24 \\qquad \\text{(Eq. 2)}$$\n- False positives (healthy AND tests positive): $$P(\\bar{D} \\cap +) = P(+ \\mid \\bar{D})\\,P(\\bar{D}) = 0.10 \\times 0.70 = 0.07 \\qquad \\text{(Eq. 3)}$$\n- Total probability of testing positive (Law of Total Probability): $$P(+) = P(D \\cap +) + P(\\bar{D} \\cap +) = 0.24 + 0.07 = 0.31 \\qquad \\text{(Eq. 4)}$$',
        '**Step 4 — Divide and round to 2 decimal places:** Substituting (Eq. 2) and (Eq. 4) into (Eq. 1): $$P(D \\mid +) = \\frac{0.24}{0.31} = \\frac{24}{31} \\approx 0.77419 \\approx 0.77.$$',
      ],
      howToThink: [
        '**Visualize a concrete $1{,}000$-person population grid:** Out of $1{,}000$ people, $300$ are sick ($240$ test $+$) and $700$ are healthy ($70$ test $+$); out of all $240 + 70 = 310$ positive tests, $\\frac{240}{310} \\approx 0.77$ are truly sick!',
        '**Spot the medical vocabulary mapping:** Always decode **prevalence** $= P(D)$, **sensitivity (TPR)** $= P(+ \\mid D)$, **false positive rate (FPR)** $= P(+ \\mid \\bar{D}) = 1 - \\text{specificity}$, and **PPV** $= P(D \\mid +)$.',
        '**Sanity-check against the base-rate fallacy:** Never guess $0.80$ (the sensitivity) or $1 - 0.10 = 0.90$! Because the test is strongly informative ($\\text{TPR} = 0.80 \\gg \\text{FPR} = 0.10$), $P(D \\mid +)$ must jump well above the prior $0.30$, while remaining strictly below $1$ due to false positives.',
        '**Timed-Exam Shortcut:** Use the $100$-person mental count: $30 \\times 0.8 = 24$ true positives, $70 \\times 0.1 = 7$ false positives $\\implies \\frac{24}{24 + 7} = \\frac{24}{31} \\approx 0.77$.',
      ],
      directShortcutUsed: '1,000-person Bayes grid: $240 / (240 + 70) \\approx 0.77$.',
    },
    {
      id: 'm2-c2-q6',
      tier: 'tricky',
      sourceLabel: 'IITM-Caliber Trap · Conditioning MSQ',
      marks: 2,
      type: 'MSQ',
      stem: 'Let $A$ and $B$ be events in a probability space $(\\Omega, \\mathcal{F}, P)$ with $0 < P(B) < 1$. Which of the following statements MUST hold?',
      options: [
        {
          id: 'A',
          text: '$P(A^c \\mid B) = 1 - P(A \\mid B)$.',
          whyTrueOrFalse: 'True: conditioning on a fixed $B$ gives a valid probability measure on $B$, so complement rule holds.',
        },
        {
          id: 'B',
          text: '$P(A \\mid B^c) = 1 - P(A \\mid B)$.',
          whyTrueOrFalse: 'False: if $A$ is independent of $B$ with $P(A)=0.3$, then $P(A \\mid B^c) = 0.3 \\neq 1 - P(A \\mid B) = 0.7$.',
        },
        {
          id: 'C',
          text: '$P(A) = P(A \\mid B)P(B) + P(A \\mid B^c)P(B^c)$.',
          whyTrueOrFalse: 'True: this is the Law of Total Probability for the 2-part partition $\\{B, B^c\\}$.',
        },
        {
          id: 'D',
          text: 'If $P(A \\cap B) = 0$ and $P(A) > 0$, then $A$ and $B$ cannot be independent.',
          whyTrueOrFalse: 'True: independence requires $P(A \\cap B) = P(A)P(B) > 0$, contradicting $0$.',
        },
      ],
      correctOptions: ['A', 'C', 'D'],
      triggerHint: 'Test B with any event $A$ independent of $B$ having $P(A) = 0.3$.',
      intuitiveSolution: [
        'A is always true because $P(\\cdot \\mid B)$ satisfies all Kolmogorov axioms.',
        'B is false: if $A \\perp B$ with $P(A) = 0.3$, then $P(A \\mid B^c) = 0.3$ whereas $1 - P(A \\mid B) = 0.7$.',
        'C is the Law of Total Probability since $0 < P(B) < 1$ ensures both $P(B)>0$ and $P(B^c)>0$.',
        'D is true because $P(A)P(B) > 0 \\neq 0 = P(A \\cap B)$.',
      ],
      directShortcutUsed: 'Check conditioning universe invariance + independent counter-example for B.',
    },
  ],
}

const chapter3: ChapterData = {
  id: 'prob1-ch3',
  number: 3,
  title: 'Independence, Pairwise vs Mutual Independence & Probability Trees',
  shortTitle: 'Independence & Trees',
  estimatedHours: 3.0,
  dayLabel: 'Week 2 · Day 3',
  tagline:
    'Let’s learn how to tell true independence apart from pairwise coincidences, untangle hidden overlaps cleanly using Total Probability Hinge Trees (GATE 2026 Q.64), and sidestep the collider "explaining-away" trap in Bayesian Networks (GATE 2024 Q.24).',
  syllabusMapping: [
    'Independent events (pairwise vs. mutual independence)',
    'Law of Total Probability & conditional independence',
  ],
  whatIsImportant: [
    'Complement product rule for $n$ independent trials: $P(\\text{at least one}) = 1 - \\prod(1 - p_i)$ (GATE 2025 Q.45)',
    'Pairwise vs. Mutual Independence: Bernstein’s 4-outcome / 2-coin-parity counter-examples',
    'Conditioning on a shared overlap cell / hinge in Total Probability Trees (GATE 2026 Q.64 Bernoulli matrix)',
    'Conditional independence $A \\perp B \\mid C$ vs. marginal independence $A \\perp B$ — fork vs. collider (GATE 2024 Q.24)',
  ],
  whatIsNotImportant: [
    'Infinite-sequence Borel-Cantelli lemmas and Kolmogorov 0-1 tail $\\sigma$-algebras',
    'Full $d$-separation trace algorithms on large 10+ node DAGs (covered in Module 15 AI Bayes Nets)',
  ],
  inboundStream: 'Ch.1 Counting & Ch.2 Conditional Probability / Bayes',
  outboundStream: [
    'Module 3 Discrete RVs (Binomial, Geometric & Memoryless Exponential)',
    'Module 4 Joint Distributions & Correlation vs. Independence',
    'Module 14 Machine Learning (i.i.d. Likelihood & Naive Bayes Conditional Independence)',
    'Module 15 AI Bayesian Networks (d-Separation & Exact CPTs, GATE 2024 Q.24 & Q.64)',
  ],
  glossary: [
    {
      term: 'Independent Events',
      symbol: '$A \\perp B$',
      category: 'Probability & Stats',
      plainEnglish:
        'Two events where learning that $B$ happened gives you **zero new information** about $A$: your odds of $A$ stay untouched ($P(A \\mid B) = P(A)$), which means their joint chance simply multiplies: $P(A \\cap B) = P(A)P(B)$.',
      whyItExists:
        'Without independence, tracking $100$ coin flips or $100$ training samples requires exponentially many joint probabilities. Independence collapses joint probabilities into simple products.',
      howItWorks: [
        '**Algebraic Definition:** $A \\perp B \\iff P(A \\cap B) = P(A)\\,P(B)$ (always verify algebraically rather than trusting gut feeling!).',
        '**Automatic Complement Transfer:** If $A \\perp B$, then $A \\perp B^c$, $A^c \\perp B$, and $A^c \\perp B^c$ all hold automatically.',
      ],
      tinyExample: 'Two fair coin tosses: $P(H_1 \\cap H_2) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.',
      howItConnects:
        'Powers i.i.d. datasets, **GATE DA 2025 Q.45** (100 dice rolls), and every multi-trial distribution in Module 3.',
      prerequisiteTerms: ['Conditional Probability & Bayes’ Rule', 'Independent & Identically Distributed (i.i.d.)'],
    },
    {
      term: 'Pairwise Independence',
      symbol: '$P(A_i \\cap A_j) = P(A_i)P(A_j)$',
      category: 'Probability & Stats',
      plainEnglish:
        'Every pair of events looks independent when checked **two at a time** — yet groups of three or more can still be secretly linked!',
      whyItExists:
        'Exposes a classic GATE DA MSQ trap: checking only pairs is NOT enough to prove full mutual independence for $3$ or more events.',
      howItWorks: [
        '**Pair Check Only:** Requires $P(A_i \\cap A_j) = P(A_i)P(A_j)$ for every $i \\neq j$, which gives $\\binom{n}{2}$ equations.',
        '**Why It Still Matters:** Pairwise independence is *already* enough to make variances add cleanly ($\\text{Var}(\\sum X_i) = \\sum \\text{Var}(X_i)$)!',
      ],
      tinyExample: 'In $2$ fair coins, $A=H_1$, $B=H_2$, and $C=\\text{match}$ are pairwise independent, even though $A$ and $B$ together force $C$.',
      howItConnects:
        'Directly tested in GATE DA independence MSQs and pairwise-uncorrelated variance problems in Module 4.',
      prerequisiteTerms: ['Independent Events'],
    },
    {
      term: 'Mutual Independence',
      symbol: '$P(\\bigcap_{i \\in S} A_i) = \\prod_{i \\in S} P(A_i)$',
      category: 'Probability & Stats',
      plainEnglish:
        'The gold standard of **full independence**: not only must every pair multiply cleanly, but every triple, quadruple, and larger subset must factor into a product too.',
      whyItExists:
        'Multiplying $n$ event probabilities together (such as $P(A_1^c \\cap \\dots \\cap A_n^c) = \\prod(1 - p_i)$) is only guaranteed legal under full mutual independence.',
      howItWorks: [
        '**Symbol Decoding:** Big cap $\\bigcap_{i \\in S}$ means "intersection of all events in subset $S$"; big pi $\\prod_{i \\in S}$ means "multiply all factors in $S$".',
        '**Equation Count:** For $n$ events, mutual independence checks all $2^n - n - 1$ subsets of size $\\ge 2$ (for $n = 3$: $3$ pairs $+$ $1$ triple $= 4$ checks).',
      ],
      tinyExample: 'For $3$ events, mutual independence requires $4$ equations: all $3$ pairs PLUS $P(A \\cap B \\cap C) = P(A)P(B)P(C)$.',
      howItConnects:
        'Required for i.i.d. likelihood factorization in MLE, Binomial trials, and "at least one" product formulas (**GATE DA 2025 Q.45**).',
      prerequisiteTerms: ['Independent Events', 'Pairwise Independence'],
    },
    {
      term: 'Complement Product Rule',
      symbol: '$1 - \\prod_{i=1}^n (1 - p_i)$',
      category: 'Probability & Stats',
      plainEnglish:
        'Because independence passes right over to complements, the cleanest way to find **"at least one success"** across independent trials is to multiply the failure probabilities and subtract from $1$.',
      whyItExists:
        'Applying Inclusion-Exclusion to a union of $100$ events requires $2^{100}$ terms. Flipping to "all $100$ fail" solves it in one multiplication.',
      howItWorks: [
        '**Step 1 (Flip Event):** $\\text{At least one succeeds} = (\\text{All } n \\text{ fail})^c$.',
        '**Step 2 (Multiply Failures):** By mutual independence of complements, $P(\\text{all fail}) = \\prod_{i=1}^n (1 - p_i)$, so $P(\\text{at least one}) = 1 - \\prod_{i=1}^n (1 - p_i)$.',
      ],
      tinyExample: 'Rolling a fair die $100$ times gives $P(\\text{at least one } 1) = 1 - (5/6)^{100}$.',
      howItConnects:
        'Directly solves **GATE DA 2025 Q.45** and server-reliability / hash-collision probability questions.',
      prerequisiteTerms: ['Mutual Independence'],
    },
    {
      term: 'Law of Total Probability',
      symbol: '$P(E) = \\sum_{i=1}^k P(E \\mid H_i)P(H_i)$',
      category: 'Probability & Stats',
      plainEnglish:
        'When an event $E$ is awkward to compute directly, slice the universe into clean non-overlapping scenarios $H_i$, find $E$’s chance inside each slice, and take their **weighted average**.',
      whyItExists:
        'Two-stage experiments (draw from Urn 1, transfer to Urn 2, then draw) cannot be solved in one flat formula. Conditioning on the intermediate stage turns a messy problem into simple branch arithmetic.',
      howItWorks: [
        '**Partition Prerequisite:** The scenarios $\\{H_1, \\dots, H_k\\}$ must be mutually exclusive and exhaustive ($\\sum P(H_i) = 1$).',
        '**Tree-Diagram Reading:** Multiply down each root-to-leaf path ($P(H_i) \\cdot P(E \\mid H_i)$), then add across all paths that end in $E$.',
      ],
      tinyExample: 'Drawing from Urn 2 after transferring a random ball from Urn 1 splits cleanly into Red-transferred and Blue-transferred branches.',
      howItConnects:
        'Forms the exact denominator of Bayes’ Theorem and solves every multi-stage urn/grid conditioning PYQ.',
      prerequisiteTerms: ['Summation Notation (Sigma)', 'Conditional Probability & Bayes’ Rule'],
    },
    {
      term: 'Hinge Variable (Shared Bottleneck)',
      symbol: '$H$',
      category: 'Probability & Stats',
      plainEnglish:
        'A single overlapping cell, draw, or latent piece connecting two events that would otherwise be independent. **Condition on the hinge’s value first**, and the two sides immediately decouple!',
      whyItExists:
        'In grid, graph, or overlapping-subset probability problems, two events share one common random element that ruins direct multiplication. Conditioning on that single bottleneck breaks the dependency cleanly.',
      howItWorks: [
        '**Spot the Overlap:** Identify the single random variable $H$ that appears in both events $A$ and $B$.',
        '**Condition & Multiply:** Write $P(A \\cap B) = \\sum_h P(A \\mid H=h)\\,P(B \\mid H=h)\\,P(H=h)$ via Total Probability + conditional independence.',
      ],
      tinyExample: 'In a $5\\times 5$ random binary grid, fixing the shared entry $A_{2,3}$ makes the rest of Row 2 and Column 3 independent.',
      howItConnects:
        'Directly cracks coupled matrix/graph GATE probability problems and anticipates d-separation in Bayesian Networks.',
      prerequisiteTerms: ['Law of Total Probability', 'Conditional Independence'],
    },
    {
      term: 'Conditional Independence',
      symbol: '$A \\perp B \\mid C$',
      category: 'Probability & Stats',
      plainEnglish:
        'Two events that become **independent once you already know $C$**: after observing $C$, learning $B$ adds nothing extra to your prediction of $A$.',
      whyItExists:
        'Real-world features are almost never completely independent, yet they often become independent once you know the hidden class label (like Spam vs. Ham). That single assumption makes Naive Bayes and Bayesian Networks tractable!',
      howItWorks: [
        '**Algebraic Definition:** $P(A \\cap B \\mid C) = P(A \\mid C)\\,P(B \\mid C)$, or equivalently $P(A \\mid B, C) = P(A \\mid C)$.',
        '**Two-Way Caution:** Conditional independence ($A \\perp B \\mid C$) does NOT imply marginal independence ($A \\perp B$), and marginal independence does NOT imply conditional independence!',
      ],
      tinyExample: 'In Naive Bayes, email words `"FREE"` and `"WIN"` are treated as conditionally independent given the Spam/Ham label $Y$.',
      howItConnects:
        'Core assumption of Naive Bayes (Module 14) and d-separation in Bayesian Networks (**GATE DA 2024 Q.24 & Q.64**).',
      prerequisiteTerms: ['Independent Events', 'Conditional Probability & Bayes’ Rule'],
    },
    {
      term: 'Marginal Independence',
      symbol: '$A \\perp B$',
      category: 'Probability & Stats',
      plainEnglish:
        'Independence between $A$ and $B$ **before** conditioning on any third variable — found after summing out all other variables in the joint distribution.',
      whyItExists:
        'Distinguishing unconditional (marginal) independence from conditional independence prevents fatal errors on graphical-model forks and colliders.',
      howItWorks: [
        '**How to Check:** Sum out every other variable $C$ to obtain $P(A, B) = \\sum_c P(A, B, C)$, then test whether $P(A, B) = P(A)P(B)$.',
        '**Watch Out for Colliders:** Two variables can be marginally independent ($U \\perp V$) yet become tightly dependent as soon as you observe their shared effect $W$!',
      ],
      tinyExample: 'Two independent fair coins $U$ and $V$ satisfy $U \\perp V$ marginally before you inspect their sum.',
      howItConnects:
        'Paired with Conditional Independence in Bayesian Network MSQs (**GATE DA 2024 Q.24 & Q.64**).',
      prerequisiteTerms: ['Independent Events', 'Conditional Independence'],
    },
    {
      term: 'Fork (Common Cause)',
      symbol: '$X \\leftarrow W \\to Y$',
      category: 'Probability & Stats',
      plainEnglish:
        'A single cause $W$ drives two separate effects $X$ and $Y$. Marginally $X$ and $Y$ move together, but once you **observe the common cause $W$**, the link breaks and $X \\perp Y \\mid W$!',
      whyItExists:
        'Explains why spurious correlations vanish when you control for a confounding common cause — and is one of the three canonical triplets in Bayesian Network d-separation.',
      howItWorks: [
        '**Unobserved Center ($W$ hidden):** Information flows freely through $W$, so $X$ and $Y$ are generally **dependent** marginally.',
        '**Observed Center ($W$ given):** Conditioning on $W$ **blocks** the path, making $X \\perp Y \\mid W$ conditionally independent!',
      ],
      tinyExample: 'Knowing the true weather $W$ separates umbrella sightings $X$ from wet-sidewalk sightings $Y$.',
      howItConnects:
        'Directly governs Naive Bayes ($X_1 \\leftarrow Y \\to X_2$) and Bayesian Network independence queries in Module 15.',
      prerequisiteTerms: ['Conditional Independence', 'Marginal Independence'],
    },
    {
      term: 'Collider (Common Effect)',
      symbol: '$U \\to W \\leftarrow V$',
      category: 'Probability & Stats',
      plainEnglish:
        'Two independent causes $U$ and $V$ both feed into a shared outcome $W$. Before seeing $W$ they are unrelated ($U \\perp V$), yet **observing $W$ couples them** ("explaining away") so $U \\not\\perp V \\mid W$!',
      whyItExists:
        'The exact opposite of a fork — and the #1 surprise in probabilistic reasoning! Conditioning on a common effect creates dependence between previously independent causes.',
      howItWorks: [
        '**Unobserved Center ($W$ hidden):** Path is naturally **blocked**, so $U \\perp V$ marginally.',
        '**Observed Center ($W$ or its descendant given):** Observing $W$ **opens** the collider path ("explaining away"), making $U$ and $V$ dependent given $W$!',
      ],
      tinyExample: 'If a buzzer $W$ rings when two independent coins satisfy $U + V = 1$, hearing $W$ and seeing $U=1$ forces $V=0$.',
      howItConnects:
        'High-yield favorite in GATE DA Bayesian Network d-separation questions (**GATE DA 2024 Q.24 & Q.64**).',
      prerequisiteTerms: ['Conditional Independence', 'Marginal Independence', 'Fork (Common Cause)'],
    },
  ],
  generatorId: 'stars-bars-gen',
  concepts: [
    {
      id: 'm2-c3-1',
      title: 'Independent Events, Complements & The "At Least One" Product',
      subtitle: 'When knowing B leaves the odds of A completely untouched',
      priority: 'core-pillar',
      buildsOn: 'Ch.2 Conditional Probability',
      whyStudy:
        'Without independence, tracking the joint probability of $100$ coin flips or $100$ independent servers requires $2^{100}$ separate conditional probabilities — completely intractable! **Independence** is the superpower that lets you multiply individual probabilities directly ($P(A \\cap B) = P(A)P(B)$) and turns massive "at least one success" questions (like **GATE DA 2025 Q.45** rolling $100$ dice, or calculating server cluster uptime) into a single $1 - (1-p)^n$ expression. It is also the core assumption behind i.i.d. datasets and Maximum Likelihood Estimation in Machine Learning.',
      groundRules: [
        '**Algebraic Definition Beats Gut Feeling:** Two events $A$ and $B$ are independent (written $A \\perp B$) if and only if $P(A \\cap B) = P(A)\\,P(B)$. When $P(B) > 0$, this means $P(A \\mid B) = P(A)$ — learning $B$ occurred does not nudge $A$’s probability up or down by even a tiny bit.',
        '**Independence Automatically Transfers to Complements:** If knowing $B$ gives zero information about $A$, then knowing $B$ did *not* happen ($B^c$) also gives zero information about $A$ (or $A^c$). Thus $A \\perp B$ automatically gives $A \\perp B^c$, $A^c \\perp B$, and $A^c \\perp B^c$.',
        '**Independent $\\neq$ Disjoint (Mutually Exclusive):** Disjoint events have $P(A \\cap B) = 0$ and add for unions ($P(A \\cup B) = P(A) + P(B)$). Independent events with positive probabilities MUST overlap ($P(A \\cap B) = P(A)P(B) > 0$), so their union is $P(A) + P(B) - P(A)P(B)$, NOT $P(A) + P(B)$!',
        '**The "At Least One" Complement Product:** For mutually independent events $A_1, \\dots, A_n$, the complement of "at least one happens" ($\\bigcup_{i=1}^n A_i$) is "ALL of them fail" ($\\bigcap_{i=1}^n A_i^c$). By complement independence, the failure probabilities multiply cleanly: $P(\\text{at least one}) = 1 - \\prod_{i=1}^n (1 - P(A_i))$.',
      ],
      toyExample: {
        title: 'Rolling 100 Dice vs. 2 Dice for "At Least One 1"',
        scenario:
          'Roll a fair 6-sided die $100$ times independently (GATE 2025 Q.45). What is the chance that **at least one** die shows a `1`?',
        walkthroughSteps: [
          '1. **Start with 2 dice first:** Out of $36$ equally likely pairs, $11$ contain at least one `1`. Notice $1 - (5/6)^2 = 1 - 25/36 = 11/36$.',
          '2. **Why complements multiply:** Let $F_i$ be the event "die $i$ fails to show `1`" ($P(F_i) = 5/6$). Because the rolls are independent, knowing die 1 failed doesn’t help or hurt die 2.',
          '3. **All 100 fail simultaneously:** By independence of complements, $P(F_1 \\cap \\dots \\cap F_{100}) = (5/6)^{100}$.',
          '4. **Flip back:** $P(\\text{at least one } 1) = 1 - (5/6)^{100}$.',
        ],
        ahaMoment:
          'Notice how cleanly independence carries over to complements: if $A \\perp B$, then $A^c \\perp B$, $A \\perp B^c$, and $A^c \\perp B^c$ all hold automatically. That turns any messy "at least one" union $P(\\bigcup A_i)$ into a single effortless product $1 - \\prod(1-P(A_i))$!',
      },
      theoremAndFormula: {
        statement:
          'Events $A$ and $B$ are independent ($A \\perp B$) if and only if (iff) $P(A \\cap B) = P(A)P(B)$ (equivalently $P(A \\mid B) = P(A)$ whenever $P(B)>0$). Independence automatically extends to complements ($A^c \\perp B^c$).',
        formulaLatex:
          'A \\perp B \\iff P(A \\cap B) = P(A)\\,P(B), \\qquad P\\!\\left(\\bigcup_{i=1}^n A_i\\right) = 1 - \\prod_{i=1}^n \\bigl(1 - P(A_i)\\bigr) \\;\\text{ (mutually indep.)}',
        plainEnglishDecoding:
          'Unpack the symbols: $\\perp$ reads "is independent of", $\\iff$ reads "means the exact same thing as", and big pi $\\prod_{i=1}^n$ is the multiplication cousin of $\\sum$ (multiply all factors from $i=1$ to $n$). Make this a strict habit: always verify independence algebraically with $P(A\\cap B) = P(A)P(B)$ rather than guessing whether two events "feel unrelated"—and never mix up mutually exclusive (disjoint) with independent!',
        workedMiniExamples: [
          {
            prompt:
              'Prove that if $A$ and $B$ are independent, then $A$ and $B^c$ are also independent.',
            solution:
              '$P(A \\cap B^c) = P(A) - P(A \\cap B) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(B^c)$. Done in one line!',
          },
          {
            prompt:
              'Three independent backups fail with probabilities $0.1, 0.2, 0.5$. What is the probability the system works (at least one backup succeeds)?',
            solution:
              'System fails only if all three fail: $P(\\text{all fail}) = 0.1 \\times 0.2 \\times 0.5 = 0.01$. So $P(\\text{works}) = 1 - 0.01 = 0.99$.',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $A$ and $B$ are independent, then $P(A \\cup B) = P(A) + P(B)$.',
          reality: 'Adding probabilities without subtracting $P(A\\cap B) = P(A)P(B)$ only works for **disjoint** events, NOT independent ones!',
          counterExample: 'Two fair coin tosses: $P(H_1)=0.5, P(H_2)=0.5$, yet $P(H_1 \\cup H_2) = 0.75 \\neq 1.0$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 6',
          targetWeek: 7,
          topic: 'i.i.d. Log-Likelihood & Bagging Ensembles',
          whyItMatters:
            'Because independent probabilities multiply, taking $\\ln$ turns the MLE objective $\\prod_i P(x_i\\mid \\theta)$ into a tractable sum $\\sum_i \\ln P(x_i\\mid \\theta)$.',
        },
      ],
    },
    {
      id: 'm2-c3-2',
      title: 'Pairwise vs. Mutual Independence (The 2-Coin Parity Trap)',
      subtitle: 'Why checking every pair is NOT enough to guarantee full independence',
      priority: 'high-yield',
      buildsOn: 'Independent events definition',
      whyStudy:
        'When dealing with $3$ or more events, our intuition tells us: *"If $A$ is independent of $B$, $B$ is independent of $C$, and $A$ is independent of $C$, then all three must be completely independent!"* That intuition is **dead wrong** — and it is one of the highest-yield MSQ traps in GATE Probability! Understanding the gap between **pairwise independence** and **mutual independence** protects you on theoretical MSQs and also explains a superpower in Computer Science: why hash tables and sum-of-variances only need cheap pairwise independence instead of full mutual independence.',
      groundRules: [
        '**Pairwise Only Checks Subsets of Size 2:** Pairwise independence only verifies that every individual pair factors: $P(A \\cap B) = P(A)P(B)$, $P(B \\cap C) = P(B)P(C)$, and $P(A \\cap C) = P(A)P(C)$ — it says NOTHING about what happens when you combine $2$ events to predict the $3$rd!',
        '**Mutual Independence Must Hold for EVERY Subset of Size $\\ge 2$:** For $n$ events, full mutual independence requires $2^n - n - 1$ separate equations (every pair, every triple, every quadruple, all the way up to all $n$ together). For $n = 3$, that means **all $4$ equations** ($3$ pairs $+$ $1$ triple).',
        '**Triple Product Alone Is Also NOT Enough:** Even if $P(A \\cap B \\cap C) = P(A)P(B)P(C)$ happens to match, the events are STILL NOT mutually independent unless all $3$ pairwise equations hold too!',
        '**Hidden Parity / XOR Coupling:** Knowing $1$ bit of a 2-coin XOR/parity bit reveals nothing (pairwise independent), yet knowing *both* coins determines their XOR with $100\\%$ certainty — the canonical counterexample to memorize.',
      ],
      toyExample: {
        title: 'Two Fair Coin Tosses + The "Do They Match?" Event',
        scenario:
          'Toss $2$ fair coins: $\\Omega = \\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$. Define three events: $A = \\text{1st is H}$, $B = \\text{2nd is H}$, and $C = \\text{both tosses match}$ ($\\{\\text{HH}, \\text{TT}\\}$).',
        walkthroughSteps: [
          '1. **Individual probabilities:** $P(A) = 1/2$, $P(B) = 1/2$, $P(C) = 2/4 = 1/2$.',
          '2. **Check every pair:**',
          '   - $P(A \\cap B) = P(\\{\\text{HH}\\}) = 1/4 = P(A)P(B)$ ($A \\perp B$).',
          '   - $P(A \\cap C) = P(\\{\\text{HH}\\}) = 1/4 = P(A)P(C)$ ($A \\perp C$).',
          '   - $P(B \\cap C) = P(\\{\\text{HH}\\}) = 1/4 = P(B)P(C)$ ($B \\perp C$).',
          '3. **Now check the triple:** What is $P(A \\cap B \\cap C)$? If 1st is H AND 2nd is H, they ALREADY match ($\\{\\text{HH}\\}$)! So $P(A \\cap B \\cap C) = 1/4 \\neq (1/2)^3 = 1/8$!',
        ],
        ahaMoment:
          'Pause and admire how sneaky this is: every single **pair** among $A, B, C$ is completely independent, yet knowing BOTH $A$ and $B$ reveals $C$ with $100\\%$ certainty ($P(C \\mid A \\cap B) = 1$)! That is why pairwise independence never guarantees mutual independence.',
      },
      theoremAndFormula: {
        statement:
          'Events $A_1, \\dots, A_n$ are **mutually independent** iff the intersection probability factors into a product for **every** subset $S \\subseteq \\{1,\\dots,n\\}$ of size $|S| \\ge 2$ ($2^n - n - 1$ equations total, where $\\forall$ means "for every"). Checking only subsets of size $2$ gives **pairwise independence**.',
        formulaLatex:
          '\\text{Mutual Indep.: } \\forall S\\subseteq\\{1,\\dots,n\\}\\;(|S|\\ge 2), \\quad P\\!\\left(\\bigcap_{i\\in S} A_i\\right) = \\prod_{i\\in S} P(A_i)',
        plainEnglishDecoding:
          'Read the symbols cleanly: $\\forall S$ means "for every possible subgroup $S$ of at least two events", $\\bigcap_{i \\in S} A_i$ is the event that every member of that subgroup occurs together, and $\\prod_{i \\in S} P(A_i)$ multiplies their individual probabilities. For $3$ events, mutual independence asks you to verify **4 separate equations**: the $3$ pairwise products PLUS the triple product $P(A\\cap B\\cap C) = P(A)P(B)P(C)$. If even a single one fails, mutual independence is broken.',
        workedMiniExamples: [
          {
            prompt:
              'Can $P(A \\cap B \\cap C) = P(A)P(B)P(C)$ hold WITHOUT $A, B, C$ being mutually independent?',
            solution:
              'YES! Take $\\Omega = \\{1,\\dots,8\\}$ uniform, $A=\\{1,2,3,4\\}, B=\\{1,2,3,5\\}, C=\\{1,6,7,8\\}$. Then $P(A)=P(B)=P(C)=1/2$ and $P(A\\cap B\\cap C) = 1/8 = P(A)P(B)P(C)$, yet $P(A\\cap B) = 3/8 \\neq 1/4$!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $A\\perp B$, $B\\perp C$, and $A\\perp C$, then $A, B, C$ are mutually independent.',
          reality: 'False! Pairwise independence is strictly weaker than mutual independence.',
          counterExample: '2 fair coins: $A=\\text{1st H}$, $B=\\text{2nd H}$, $C=\\text{match}$. Pairwise independent, NOT mutually independent.',
        },
        {
          myth: 'If $P(A\\cap B\\cap C) = P(A)P(B)P(C)$, then $A, B, C$ are mutually independent.',
          reality: 'False! You must ALSO check all $3$ pairwise equations $P(A\\cap B) = P(A)P(B)$, etc.',
          counterExample: '$\\Omega=\\{1..8\\}$ example above has triple product $= 1/8$ while $P(A\\cap B) = 3/8 \\neq 1/4$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 4',
          targetWeek: 4,
          topic: 'Universal / Pairwise-Independent Hashing & Sum Variance',
          whyItMatters:
            'In Module 4 & DSA, $\\text{Var}(\\sum X_i) = \\sum \\text{Var}(X_i)$ only requires **pairwise** independence — mutual independence is overkill!',
        },
      ],
    },
    {
      id: 'm2-c3-3',
      title: 'Law of Total Probability & Hinge-Splitting Trees',
      subtitle: 'Breaking overlapping dependence by conditioning on the shared bottleneck',
      priority: 'core-pillar',
      buildsOn: 'Ch.2 Conditional probability & partition rule',
      whyStudy:
        'Many real GATE problems hand you two events that look *almost* independent — such as Row 2 and Column 3 of a random binary matrix (**GATE DA 2026 Q.64**), or drawing two balls without replacement from an urn. Because the two events share one overlapping piece (a single corner cell $A_{2,3}$, or the outcome of draw 1), naively multiplying $P(A) \\times P(B)$ gives the **wrong** answer! The **Law of Total Probability** gives you a surgical scalpel: freeze that shared hinge into clean cases ($H_1, H_2, \\dots$), watch the remaining pieces immediately decouple into independent subproblems, and add the weighted branch results back together.',
      groundRules: [
        '**A Valid Partition Covers $100\\%$ With Zero Overlap:** Your splitting cases $H_1, \\dots, H_k$ must be mutually exclusive ($H_i \\cap H_j = \\emptyset$) and exhaustive ($\\sum P(H_i) = 1$) — every possible scenario in the universe falls into *exactly one* branch.',
        '**Freezing a Shared Hinge Unlocks Independence:** Two overlapping events $A$ and $B$ are dependent *solely because* they share a hidden variable $H$. The moment you condition on a fixed value $H = h$, the remaining parts of $A$ and $B$ live on disjoint variables, so $P(A \\cap B \\mid H=h) = P(A \\mid H=h)\\,P(B \\mid H=h)$!',
        '**Multiply Along a Branch, Add Across Branches:** On a probability tree, moving down one sequential path uses the Chain Rule (multiply edge probabilities); collecting all distinct leaf paths that satisfy your target event uses Disjoint Additivity (add leaf probabilities).',
        '**Weighted Average Sanity Check:** Because $P(E) = \\sum P(E \\mid H_i)P(H_i)$ is a weighted average of the branch probabilities, your final answer $P(E)$ MUST sit strictly between the smallest and largest branch probabilities $\\min_i P(E\\mid H_i) \\le P(E) \\le \\max_i P(E\\mid H_i)$!',
      ],
      toyExample: {
        title: 'Why Row 2 & Column 3 of a Binary Grid Are NOT Independent (GATE 2026 Q.64)',
        scenario:
          'Fill a $5 \\times 5$ grid independently with $\\text{Bernoulli}(0.5)$ coins ($0$ or $1$, each with probability $1/2$). What is the probability that **Row 2 sums to $3$** AND **Column 3 sums to $3$**?',
        walkthroughSteps: [
          '1. **Spot the trap:** Row 2 has $5$ cells, Column 3 has $5$ cells, and they collide at ONE shared cell $A_{2,3}$! So you CANNOT just multiply $P(R_2=3) \\times P(C_3=3)$.',
          '2. **Split a 2-branch tree on the hinge $A_{2,3}$:**',
          '   - **Branch 1 ($A_{2,3} = 1$, prob $1/2$):** Now Row 2 needs $2$ more ones in its other $4$ cells (prob $\\binom{4}{2}/2^4 = 6/16 = 3/8$), and Column 3 needs $2$ more ones in its other $4$ cells (prob $3/8$). Crucially, those $4+4=8$ remaining cells are **disjoint and independent**! Branch 1 prob $= \\frac{1}{2} \\times \\frac{3}{8} \\times \\frac{3}{8} = \\frac{9}{128}$.',
          '   - **Branch 2 ($A_{2,3} = 0$, prob $1/2$):** Now Row 2 needs $3$ ones in its other $4$ cells (prob $\\binom{4}{3}/2^4 = 4/16 = 1/4$), and Column 3 independently needs $3$ ones in its other $4$ cells (prob $1/4$). Branch 2 prob $= \\frac{1}{2} \\times \\frac{1}{4} \\times \\frac{1}{4} = \\frac{1}{32} = \\frac{4}{128}$.',
          '3. **Add the tree leaves:** $\\frac{9}{128} + \\frac{4}{128} = \\frac{13}{128} \\approx 0.1016$.',
        ],
        ahaMoment:
          'Keep this mental move in your pocket: whenever two events share a single overlapping piece (a corner cell, a first draw, or a hidden switch), **condition on that hinge**. The instant you freeze the hinge, the remaining pieces stop touching and become **independent**!',
      },
      theoremAndFormula: {
        statement:
          'If $\\{H_1, \\dots, H_k\\}$ partitions $\\Omega$ (disjoint, exhaustive cases with $P(H_i) > 0$), then any event $E$ — or any joint event $A \\cap B$ whose pieces become independent once $H_i$ is fixed — decomposes cleanly across the partition.',
        formulaLatex:
          'P(E) = \\sum_{i=1}^k P(E \\mid H_i)\\,P(H_i), \\qquad P(A \\cap B) = \\sum_{i=1}^k P(A \\mid H_i)\\,P(B \\mid H_i)\\,P(H_i) \\;\\text{ (if } A \\perp B \\mid H_i\\text{)}',
        plainEnglishDecoding:
          'Read the condition $A \\perp B \\mid H_i$ as "$A$ and $B$ are independent *once you know* case $H_i$ occurred." Sketch a quick tree branching out from the shared hinge $H_i$, multiply the probabilities along each branch, and add up the leaves that match your target event.',
        workedMiniExamples: [
          {
            prompt:
              'An urn has $3$ Red and $2$ Blue balls. One ball is drawn and discarded without looking. Find the probability the $2$nd ball drawn is Red.',
            solution:
              'Tree on 1st ball: $P(R_2) = P(R_1)P(R_2\\mid R_1) + P(B_1)P(R_2\\mid B_1) = \\frac{3}{5}\\cdot\\frac{2}{4} + \\frac{2}{5}\\cdot\\frac{3}{4} = \\frac{6+6}{20} = \\frac{3}{5}$ (symmetry preserved!).',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'For a $5\\times 5$ i.i.d. Bernoulli($0.5$) matrix, $P(\\text{Row } 2 = 3 \\text{ and Col } 3 = 3) = \\left(\\binom{5}{3}/32\\right)^2 = (10/32)^2 \\approx 0.0977$.',
          reality: 'Close numerically, yet mathematically WRONG! Because Row 2 and Col 3 share $A_{2,3}$, they are positively correlated: exact value is $13/128 \\approx 0.1016$.',
          counterExample: 'In a $1\\times 1$ matrix, Row 1 = Col 1, so $P(R_1=1, C_1=1) = 0.5 \\neq 0.5^2 = 0.25$!',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 1',
          targetWeek: 2,
          topic: 'Direct PYQ Match (GATE 2026 Q.64)',
          whyItMatters:
            'GATE DA 2026 Q.64 asked this exact $5\\times 5$ matrix problem for 2 NAT marks.',
          pyqProof: 'GATE DA 2026 · Q.64 (2M NAT)',
        },
      ],
    },
    {
      id: 'm2-c3-4',
      title: 'Conditional Independence vs. Marginal Independence (Collider Trap)',
      subtitle: 'Why observing a common effect couples two independent causes',
      priority: 'sleeping-giant',
      buildsOn: 'Bayes’ Theorem & Total Probability',
      whyStudy:
        'Suppose Rain ($U$) and a Sprinkler ($V$) operate completely independently, and either one makes the Lawn wet ($W$). Before looking at the lawn, knowing it didn’t rain tells you nothing about the sprinkler. Yet the instant you **see the lawn is wet** ($W = \\text{ON}$) and learn it did *not* rain, you suddenly know the sprinkler MUST have turned on! This dramatic reversal — where observing a shared effect creates dependence between independent causes, while observing a shared cause *breaks* dependence — is the backbone of **Naive Bayes**, **Causal Inference**, and **Bayesian Networks** (directly tested in **GATE DA 2024 Q.24**).',
      groundRules: [
        '**Marginal and Conditional Independence Are Two Separate Worlds:** Knowing $A \\perp B$ (marginally, averaging over everything) does **NOT** guarantee $A \\perp B \\mid C$, and knowing $A \\perp B \\mid C$ does **NOT** guarantee $A \\perp B$!',
        '**Common Cause (Fork: $X \\leftarrow W \\to Y$) Breaks Dependence When Observed:** Two symptoms $X, Y$ caused by the same disease $W$ look strongly correlated in the general population ($X \\not\\perp Y$), yet once you know whether the patient has disease $W$, the two symptoms become independent ($X \\perp Y \\mid W$). This is the exact structure of **Naive Bayes**!',
        '**Common Effect (Collider: $U \\to W \\leftarrow V$) Creates Dependence When Observed:** Two independent causes $U, V$ start out uncorrelated ($U \\perp V$), yet the moment you observe their shared downstream effect $W$, they become coupled ($U \\not\\perp V \\mid W$) through **"explaining away"** — one cause explains the effect, shifting the odds of the other.',
        '**Algebraic Factoring Test:** In a joint formula like $P(U)P(V)P(W\\mid U,V)$, summing out $W$ eliminates the coupling term $P(W\\mid U,V)$ (since $\\sum_w P(w\\mid U,V) = 1$), leaving $P(U)P(V)$ (independent). Conditioning on a fixed $W = w$ freezes $P(w\\mid U,V)$ inside the formula, locking $U$ and $V$ together!',
      ],
      toyExample: {
        title: 'Two Independent Coins & a "Sum Buzzer" (Collider)',
        scenario:
          'Flip two independent fair coins $U, V \\in \\{0, 1\\}$. A light $W$ turns ON iff $U + V = 1$ (one Head, one Tail). Are $U$ and $V$ independent before vs. after you look at $W$?',
        walkthroughSteps: [
          '1. **Before looking at $W$ (Marginal):** $U$ and $V$ were separate coin flips, so $P(U, V) = P(U)P(V)$. Knowing $U=1$ tells you nothing about $V$ ($U \\perp V$).',
          '2. **Now observe $W = \\text{ON}$ (Conditioning on the Collider):** You know one coin is $1$ and the other is $0$.',
          '3. **Check independence given $W = \\text{ON}$:** If someone now tells you $U = 1$, then $V$ MUST be $0$ with $100\\%$ certainty! Thus $P(V=1 \\mid U=1, W=\\text{ON}) = 0 \\neq P(V=1 \\mid W=\\text{ON}) = 0.5$.',
          '4. **Contrast with a Fork ($X \\leftarrow W \\to Y$):** If $W$ causes $X$ and $Y$ independently, $X$ and $Y$ are correlated marginally, yet become **independent** once you observe $W$ ($X \\perp Y \\mid W$)!',
        ],
        ahaMoment:
          'Look at the two opposite effects of conditioning: observing a **common cause (Fork)** *breaks* dependence ($X \\perp Y \\mid W$), whereas observing a **common effect (Collider)** *creates* dependence ($U \\not\\perp V \\mid W$ — often called "explaining away")!',
      },
      theoremAndFormula: {
        statement:
          'Events $A$ and $B$ are **conditionally independent given $C$** (written $A \\perp B \\mid C$) iff $P(A \\cap B \\mid C) = P(A \\mid C)P(B \\mid C)$ — meaning once $C$ is already known, learning $B$ adds zero new information about $A$. Neither marginal independence nor conditional independence implies the other.',
        formulaLatex:
          'A \\perp B \\mid C \\iff P(A \\cap B \\mid C) = P(A \\mid C)\\,P(B \\mid C) \\iff P(A \\mid B, C) = P(A \\mid C)',
        plainEnglishDecoding:
          'Read the notation $\\not\\perp$ as "is NOT independent of (is dependent on)." Read a factored joint distribution like $P(U)P(V)P(W\\mid U,V)P(X\\mid W)P(Y\\mid W)$ (GATE 2024 Q.24) as a mini causal diagram where each term $P(\\text{child} \\mid \\text{parents})$ draws arrows from parents to child: $U$ and $V$ meet head-to-head at $W$ (a collider), so $U \\perp V$ marginally yet $U \\not\\perp V \\mid W$. Meanwhile $X$ and $Y$ branch out from $W$ (a fork), so knowing $W$ makes $X \\perp Y \\mid W$.',
        workedMiniExamples: [
          {
            prompt:
              'In the Bayesian network $P(U,V,W,X,Y) = P(U)P(V)P(W\\mid U,V)P(X\\mid W)P(Y\\mid W)$ (GATE DA 2024 Q.24), verify why $U \\perp V$ holds yet $U \\perp V \\mid W$ fails.',
            solution:
              'Summing over $X,Y$ removes $P(X\\mid W), P(Y\\mid W)$ (each sums to $1$), and summing over $W$ removes $P(W\\mid U,V)$ (sums to $1$), leaving $P(U,V) = P(U)P(V) \\implies U \\perp V$. Conditioning on $W$ locks $P(W\\mid U,V)$ in place, coupling $U$ and $V$!',
          },
        ],
      },
      msqTraps: [
        {
          myth: 'If $A$ and $B$ are marginally independent ($A \\perp B$), they remain independent given any third event $C$ ($A \\perp B \\mid C$).',
          reality: 'FALSE whenever $C$ is a **collider** (common effect of $A$ and $B$)!',
          counterExample: 'GATE 2024 Q.24: $U \\perp V$ holds, while $U \\perp V \\mid W$ is FALSE.',
        },
        {
          myth: 'In a Naive Bayes model ($X_1 \\leftarrow Y \\to X_2$), features $X_1$ and $X_2$ are marginally independent ($X_1 \\perp X_2$).',
          reality: 'FALSE! Naive Bayes assumes **conditional** independence $X_1 \\perp X_2 \\mid Y$ given class $Y$. Marginally (averaging over Spam & Ham), words like `"FREE"` and `"WIN"` are strongly correlated!',
          counterExample: 'If $Y\\in\\{0,1\\}$ sets both $X_1, X_2$ to match $Y$ with prob $0.9$, $X_1 \\perp X_2 \\mid Y$ holds while $P(X_1=1, X_2=1) \\gg P(X_1=1)P(X_2=1)$.',
        },
      ],
      forwardBridges: [
        {
          targetSection: 'Sec 7',
          targetWeek: 7,
          topic: 'Naive Bayes & Bayesian Network d-Separation',
          whyItMatters:
            'Understanding the 3-node Fork ($X\\perp Y\\mid W$) vs. Collider ($U\\not\\perp V\\mid W$) explains both Naive Bayes and GATE DA 2024 Q.24.',
          pyqProof: 'GATE DA 2024 · Q.24 (1M MCQ)',
        },
      ],
    },
  ],
  howToThinkPlaybook: [
    {
      id: 'm2-c3-ht1',
      title: 'Split-the-Hinge Method for Overlapping Substructures',
      difficulty: 'Rank-Decider',
      relatedPyqs: ['GATE DA 2026 · Q.64'],
      problemStatement:
        'Each entry of a $5\\times 5$ matrix $A$ is independently $\\text{Bernoulli}(0.5)$. Find the probability that Row 2 sums to $3$ AND Column 3 sums to $3$.',
      triggerCue:
        'Two otherwise independent collections (a row and a column, two overlapping paths) that collide at **one shared element** ($A_{2,3}$).',
      bruteForceTrap:
        'Listing valid $5\\times 5$ grids or trying Inclusion-Exclusion across $2^9 = 512$ configurations of the 9 cells in Row 2 $\\cup$ Col 3.',
      mentalShift:
        'Condition on the exact value of the shared cell $A_{2,3} \\in \\{0, 1\\}$. The moment $A_{2,3}$ is fixed, the remaining $4$ cells of Row 2 and $4$ cells of Column 3 do NOT touch each other—so they multiply cleanly!',
      steps: [
        {
          label: '1. Identify the hinge cell',
          detail: 'Row 2 and Column 3 intersect solely at $A_{2,3}$, with $P(A_{2,3}=1) = P(A_{2,3}=0) = 1/2$.',
        },
        {
          label: '2. Evaluate Case $A_{2,3} = 1$',
          detail:
            'Remaining 4 row cells need sum $2$: $\\binom{4}{2}/16 = 6/16 = 3/8$. Remaining 4 col cells independently need sum $2$: $3/8$. Contribution $= \\frac{1}{2}\\cdot\\frac{3}{8}\\cdot\\frac{3}{8} = \\frac{9}{128}$.',
        },
        {
          label: '3. Evaluate Case $A_{2,3} = 0$',
          detail:
            'Remaining 4 row cells need sum $3$: $\\binom{4}{3}/16 = 4/16 = 1/4$. Remaining 4 col cells independently need sum $3$: $1/4$. Contribution $= \\frac{1}{2}\\cdot\\frac{1}{4}\\cdot\\frac{1}{4} = \\frac{4}{128}$.',
        },
        {
          label: '4. Sum the disjoint branches',
          detail: '$\\frac{9}{128} + \\frac{4}{128} = \\frac{13}{128} \\approx 0.1016$.',
        },
      ],
      lockInTakeaway:
        'Never multiply overlapping events directly—condition on the shared intersection first so the left and right halves decouple.',
    },
    {
      id: 'm2-c3-ht2',
      title: '20-Second X-Ray for Pairwise Independence & Colliders',
      difficulty: 'Tricky GATE 2-Mark',
      relatedPyqs: ['GATE DA 2024 · Q.24'],
      problemStatement:
        'Given a joint distribution $P(U,V,W,X,Y) = P(U)P(V)P(W\\mid U,V)P(X\\mid W)P(Y\\mid W)$, decide instantly which independence statements hold.',
      triggerCue:
        'Factored Bayesian Network product $P(A)P(B)P(C\\mid A,B)\\dots$ OR 3-event coin/ticket independence MSQ.',
      bruteForceTrap:
        'Constructing a giant 32-row joint truth table for $(U,V,W,X,Y)$ from scratch.',
      mentalShift:
        'Read the arrows directly from the conditional factors: $P(W\\mid U,V)$ means $U \\to W \\leftarrow V$ (**collider** at $W$), while $P(X\\mid W)P(Y\\mid W)$ means $X \\leftarrow W \\to Y$ (**fork** at $W$).',
      steps: [
        {
          label: '1. Check marginal parents $U, V$',
          detail:
            'Marginalizing out leaves $W, X, Y$ kills $P(X\\mid W), P(Y\\mid W), P(W\\mid U,V)$ via $\\sum = 1$, leaving $P(U)P(V)$: so $U \\perp V$ is TRUE.',
        },
        {
          label: '2. Check conditioning on collider $W$',
          detail:
            'Fixing $W$ pins $P(W\\mid U,V)$ inside the joint density, so $U$ and $V$ CANNOT factor apart: $U \\perp V \\mid W$ is FALSE.',
        },
        {
          label: '3. Check conditioning on fork/hub $W$ for descendants',
          detail:
            'Given $W$, $P(X,Y,U \\mid W)$ splits into separate factors $P(X\\mid W)P(Y\\mid W)P(U\\mid W)$, so $X \\perp Y \\mid W$ and $X \\perp U \\mid W$ are TRUE.',
        },
      ],
      lockInTakeaway:
        'Observing a **fork** ($\\leftarrow W \\to$) makes branches independent; observing a **collider** ($\\to W \\leftarrow$) makes parents dependent!',
    },
  ],
  arsenalCards: [
    {
      id: 'm2-c3-a1',
      badge: 'Weapon 1 · Hinge Split',
      whenYouSpot: 'Two events sharing one overlapping cell / draw / bottleneck $H$',
      directWeaponLatex:
        'P(A \\cap B) = \\sum_{h} P(H = h)\\,P(A \\mid H=h)\\,P(B \\mid H=h)',
      instantRule:
        'Condition on the shared piece $H$ so the remaining parts of $A$ and $B$ decouple and multiply.',
      tenSecondExample:
        '$5\\times 5$ matrix $P(R_2=3, C_3=3) = \\frac{1}{2}(3/8)^2 + \\frac{1}{2}(1/4)^2 = 13/128$ (GATE 2026 Q.64).',
      oneFatalTrap:
        'Multiplying $P(A)P(B)$ directly while ignoring the shared overlap cell $A_{2,3}$.',
    },
    {
      id: 'm2-c3-a2',
      badge: 'Weapon 2 · At Least One',
      whenYouSpot: '"At least one success" across $n$ independent trials',
      directWeaponLatex:
        'P(\\text{at least one}) = 1 - \\prod_{i=1}^n (1 - p_i) = 1 - (1-p)^n',
      instantRule:
        'Compute the chance every trial fails and subtract from $1$.',
      tenSecondExample:
        '$100$ fair dice, at least one `1`: $1 - (5/6)^{100}$ (GATE 2025 Q.45).',
      oneFatalTrap:
        'Summing $n \\cdot p$ directly (gives $> 1$ probabilities!) instead of multiplying complements.',
    },
    {
      id: 'm2-c3-a3',
      badge: 'Weapon 3 · Pairwise vs Collider',
      whenYouSpot: '3-event pairwise independence MSQ OR collider $P(W\\mid U,V)$',
      directWeaponLatex:
        '\\text{Pairwise Indep.} \\not\\implies \\text{Mutual Indep.}, \\qquad A\\perp B \\not\\iff A\\perp B \\mid C',
      instantRule:
        '2-coin parity ($H_1, H_2, H_1=H_2$) breaks mutual independence; observing a collider $W$ breaks $U\\perp V$.',
      tenSecondExample:
        'In $P(U)P(V)P(W\\mid U,V)P(X\\mid W)P(Y\\mid W)$ (GATE 2024 Q.24), $U \\perp V \\mid W$ is FALSE.',
      oneFatalTrap:
        'Assuming marginal independence $U \\perp V$ survives conditioning on a shared child $W$.',
    },
  ],
  questions: [
    {
      id: 'm2-c3-q1',
      tier: 'warmup',
      sourceLabel: 'Warmup Drill #1 · Parallel Reliability',
      marks: 1,
      type: 'NAT',
      stem: 'A server relies on two independent backup disks that work with probabilities $0.8$ and $0.9$, respectively. What is the probability that at least one disk works? (Answer to 2 decimal places)',
      natAnswer: { min: 0.98, max: 0.98, exactDisplay: '0.98' },
      triggerHint: 'Both fail only with probability $(1 - 0.8)(1 - 0.9)$.',
      intuitiveSolution: [
        'Disk 1 fails with probability $0.2$; Disk 2 fails with probability $0.1$.',
        'By independence, both fail with probability $0.2 \\times 0.1 = 0.02$.',
        '$P(\\text{at least one works}) = 1 - 0.02 = 0.98$.',
      ],
      directShortcutUsed: 'Complement product $1 - (0.2)(0.1) = 0.98$.',
    },
    {
      id: 'm2-c3-q2',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2025 · Q.45',
      year: 2025,
      marks: 2,
      type: 'MCQ',
      stem: 'A fair $6$-sided die is rolled $100$ times independently. What is the probability that at least one roll shows the face $1$?',
      options: [
        { id: 'A', text: '$\\left(\\frac{5}{6}\\right)^{100}$', whyTrueOrFalse: 'False: this is the probability that NO roll shows a $1$.' },
        { id: 'B', text: '$1 - \\left(\\frac{1}{6}\\right)^{100}$', whyTrueOrFalse: 'False: $(1/6)^{100}$ is the probability ALL 100 rolls show $1$.' },
        { id: 'C', text: '$1 - \\left(\\frac{5}{6}\\right)^{100}$', whyTrueOrFalse: 'True: complement of all 100 independent rolls showing $\\{2,3,4,5,6\\}$.' },
        { id: 'D', text: '$\\frac{100}{6}$', whyTrueOrFalse: 'False: exceeds $1$! Naive union sum ignores overlaps.' },
      ],
      correctOptions: ['C'],
      triggerHint: 'Invert "at least one $1$" to "all $100$ rolls avoid $1$".',
      intuitiveSolution: [
        '**Step 1 — Define the random experiment, individual events, and target event:** For each roll $i \\in \\{1, 2, \\dots, 100\\}$, let $A_i$ be the event that roll $i$ shows face $1$, and let $A_i^c$ be the complement event that roll $i$ does **not** show face $1$ (i.e., shows one of $\\{2, 3, 4, 5, 6\\}$). Because the die is fair, for every roll $i$: $$P(A_i) = \\frac{1}{6}, \\qquad P(A_i^c) = 1 - \\frac{1}{6} = \\frac{5}{6} \\qquad \\text{(Eq. 1)}$$ We want $P(E)$ where $E = \\bigcup_{i=1}^{100} A_i$ is the event that **at least one** roll shows face $1$.',
        '**Step 2 — Flip to the complement via De Morgan’s Law:** Directly computing $P(\\bigcup_{i=1}^{100} A_i)$ requires either $100$ Binomial terms $\\sum_{k=1}^{100} \\binom{100}{k}(\\frac{1}{6})^k(\\frac{5}{6})^{100-k}$ or $2^{100}-1$ Inclusion-Exclusion terms. Instead, negate $E$: "NOT (at least one roll shows $1$)" means "**every single roll** avoids $1$": $$E^c = \\left(\\bigcup_{i=1}^{100} A_i\\right)^c = \\bigcap_{i=1}^{100} A_i^c \\qquad \\text{(Eq. 2)}$$',
        '**Step 3 — Multiply across the $100$ independent rolls:** Because the $100$ die rolls are mutually independent, their complements $A_1^c, A_2^c, \\dots, A_{100}^c$ are also mutually independent, so the probability of their intersection equals the product of their individual probabilities: $$P(E^c) = P\\left(\\bigcap_{i=1}^{100} A_i^c\\right) = \\prod_{i=1}^{100} P(A_i^c) = \\underbrace{\\frac{5}{6} \\times \\frac{5}{6} \\times \\cdots \\times \\frac{5}{6}}_{100\\text{ times}} = \\left(\\frac{5}{6}\\right)^{100} \\qquad \\text{(Eq. 3)}$$',
        '**Step 4 — Subtract from $1$ to recover $P(E)$:** Using $P(E) = 1 - P(E^c)$ with (Eq. 3): $$P(E) = 1 - \\left(\\frac{5}{6}\\right)^{100},$$ which matches **Option C**. (Check Option D: $\\frac{100}{6} \\approx 16.67 > 1$ is immediately impossible because it ignores overlaps between rolls!)',
      ],
      howToThink: [
        '**Visualize the $100$-stage outcome sequence:** Out of $6^{100}$ equally likely sequences, only the single all-failure block $\\{2,3,4,5,6\\}^{100}$ fails to produce a $1$ — everything else wins.',
        '**Spot the "at least one" + "independent trials" cue:** Immediately invoke De Morgan’s complement flip ("at least one hit" $\\leftrightarrow$ "zero hits") so a messy union becomes a clean intersection product.',
        '**Sanity-check on $n = 1$ and $n = 2$ and bounds:** Plug $n = 1$ into each option: Option C gives $1 - 5/6 = 1/6$ (exact!), Option A gives $5/6$ (wrong), Option B gives $1 - 1/6 = 5/6$ (wrong). Also confirm $0 < 1 - (5/6)^{100} < 1$.',
        '**Timed-Exam Shortcut:** For $n$ independent trials with single-trial hit probability $p$, $P(\\text{at least one hit}) = 1 - (1 - p)^n$; plug in $p = 1/6, n = 100$ to get $1 - (5/6)^{100}$.',
      ],
      directShortcutUsed: 'Independent complement rule $1 - (1-p)^n$.',
    },
    {
      id: 'm2-c3-q3',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2026 · Q.64',
      year: 2026,
      marks: 2,
      type: 'NAT',
      stem: 'Every entry of a $5 \\times 5$ matrix is filled independently with a $\\text{Bernoulli}(0.5)$ random variable (taking values $0$ or $1$ with equal probability $0.5$). What is the probability that the sum of entries in Row $2$ equals $3$ AND the sum of entries in Column $3$ simultaneously equals $3$? (Round to 2 decimal places)',
      natAnswer: { min: 0.095, max: 0.105, exactDisplay: '0.10 (exact: 13/128 ≈ 0.1016)' },
      triggerHint: 'Split into two cases based on the shared intersection entry $A_{2,3} \\in \\{0, 1\\}$.',
      intuitiveSolution: [
        '**Step 1 — Define the random variables and identify the structural dependence:** Let $A = [A_{i,j}]$ be the $5 \\times 5$ matrix of i.i.d. $\\text{Bernoulli}(0.5)$ entries. Define the Row $2$ sum and Column $3$ sum: $$R_2 = \\sum_{j=1}^{5} A_{2,j}, \\qquad C_3 = \\sum_{i=1}^{5} A_{i,3}.$$ Notice that $R_2$ and $C_3$ are **NOT independent** because they share the single intersection entry $A_{2,3}$! Therefore we CANNOT multiply $P(R_2 = 3) \\cdot P(C_3 = 3)$. Instead, isolate the shared cell by writing $$R_2 = A_{2,3} + R_2\', \\qquad C_3 = A_{2,3} + C_3\' \\qquad \\text{(Eq. 1)}$$ where $R_2\' = \\sum_{j \\neq 3} A_{2,j}$ sums the **other $4$ entries** in Row $2$ and $C_3\' = \\sum_{i \\neq 2} A_{i,3}$ sums the **other $4$ entries** in Column $3$. Because $R_2\'$, $C_3\'$, and $A_{2,3}$ use completely disjoint cells, they are **mutually independent**, with $R_2\' \\sim \\text{Bin}(4, 0.5)$ and $C_3\' \\sim \\text{Bin}(4, 0.5)$.',
        '**Step 2 — Apply the Law of Total Probability by conditioning on the hinge $A_{2,3} \\in \\{0, 1\\}$:** $$P(R_2 = 3,\\; C_3 = 3) = P(R_2 = 3, C_3 = 3 \\mid A_{2,3} = 1)P(A_{2,3} = 1) + P(R_2 = 3, C_3 = 3 \\mid A_{2,3} = 0)P(A_{2,3} = 0) \\qquad \\text{(Eq. 2)}$$',
        '**Step 3 — Evaluate Case 1 ($A_{2,3} = 1$, which occurs with probability $1/2$):** From (Eq. 1), $R_2 = 3$ and $C_3 = 3$ become $R_2\' = 3 - 1 = 2$ and $C_3\' = 3 - 1 = 2$. Since $R_2\'$ and $C_3\'$ are independent $\\text{Bin}(4, 0.5)$ variables: $$P(R_2\' = 2) = P(C_3\' = 2) = \\binom{4}{2}\\left(\\frac{1}{2}\\right)^4 = \\frac{6}{16} = \\frac{3}{8}.$$ Multiplying the independent conditional probabilities and the prior $P(A_{2,3}=1) = \\frac{1}{2}$: $$\\text{Term 1} = \\frac{1}{2} \\times \\frac{3}{8} \\times \\frac{3}{8} = \\frac{9}{128} \\qquad \\text{(Eq. 3)}$$',
        '**Step 4 — Evaluate Case 2 ($A_{2,3} = 0$, which occurs with probability $1/2$):** From (Eq. 1), we now need $R_2\' = 3 - 0 = 3$ and $C_3\' = 3 - 0 = 3$: $$P(R_2\' = 3) = P(C_3\' = 3) = \\binom{4}{3}\\left(\\frac{1}{2}\\right)^4 = \\frac{4}{16} = \\frac{1}{4}.$$ Multiplying by $P(A_{2,3} = 0) = \\frac{1}{2}$: $$\\text{Term 2} = \\frac{1}{2} \\times \\frac{1}{4} \\times \\frac{1}{4} = \\frac{1}{32} = \\frac{4}{128} \\qquad \\text{(Eq. 4)}$$',
        '**Step 5 — Sum both branches and convert to decimal:** Adding (Eq. 3) and (Eq. 4): $$P(R_2 = 3,\\; C_3 = 3) = \\frac{9}{128} + \\frac{4}{128} = \\frac{13}{128} = 0.1015625 \\approx 0.10.$$',
      ],
      howToThink: [
        '**Visualize the cross shape inside the $5 \\times 5$ grid:** Row $2$ and Column $3$ form a `+` with $4$ free arms left/right, $4$ free arms up/down, and **one single overlapping hinge cell** $A_{2,3}$ right at the center.',
        '**Spot the conditional-independence hinge cue:** Whenever two sums share $1$ (or $2$) overlapping variables, NEVER multiply their marginal probabilities — condition on the shared overlap so the remaining disjoint parts instantly become independent Binomials!',
        '**Sanity-check against the naive wrong product:** Notice the wrong independence guess gives $\\left(\\frac{\\binom{5}{3}}{32}\\right)^2 = \\left(\\frac{10}{32}\\right)^2 = \\frac{100}{1024} \\approx 0.0977$, slightly *below* the true $\\frac{13}{128} = \\frac{104}{1024} \\approx 0.1016$ because sharing $A_{2,3}$ positively correlates $R_2$ and $C_3$!',
        '**Timed-Exam Shortcut:** Split on $A_{2,3} \\in \\{1, 0\\}$ directly: $\\frac{1}{2}\\left(\\frac{\\binom{4}{2}}{16}\\right)^2 + \\frac{1}{2}\\left(\\frac{\\binom{4}{3}}{16}\\right)^2 = \\frac{36 + 16}{512} = \\frac{52}{512} = \\frac{13}{128} \\approx 0.10$.',
      ],
      directShortcutUsed: 'Hinge split on $A_{2,3}$: $\\frac{1}{2}(3/8)^2 + \\frac{1}{2}(1/4)^2 = 13/128$.',
    },
    {
      id: 'm2-c3-q4',
      tier: 'pyq',
      sourceLabel: 'GATE DA 2024 · Q.24',
      year: 2024,
      marks: 1,
      type: 'MCQ',
      stem: 'A joint probability distribution over five variables factorizes as $P(U, V, W, X, Y) = P(U)\\,P(V)\\,P(W \\mid U, V)\\,P(X \\mid W)\\,P(Y \\mid W)$. Which of the following conditional independence statements is FALSE?',
      options: [
        { id: 'A', text: '$U \\perp V$', whyTrueOrFalse: 'False to pick: $U \\perp V$ is TRUE after summing out $W, X, Y$.' },
        { id: 'B', text: '$X \\perp Y \\mid W$', whyTrueOrFalse: 'False to pick: $X \\leftarrow W \\to Y$ is a fork, so $X \\perp Y \\mid W$ is TRUE.' },
        { id: 'C', text: '$U \\perp V \\mid W$', whyTrueOrFalse: 'True (this statement is FALSE!): $W$ is a collider $U \\to W \\leftarrow V$; conditioning on $W$ induces dependence between $U$ and $V$.' },
        { id: 'D', text: '$X \\perp U \\mid W$', whyTrueOrFalse: 'False to pick: $W$ blocks the path $U \\to W \\to X$, so $X \\perp U \\mid W$ is TRUE.' },
      ],
      correctOptions: ['C'],
      triggerHint: 'Spot the collider $P(W \\mid U, V)$: conditioning on a common child couples its parents.',
      intuitiveSolution: [
        '**Step 1 — Read the joint factorization and check Option A ($U \\perp V$) by explicit marginalization:** We are given $$P(U, V, W, X, Y) = P(U)\\,P(V)\\,P(W \\mid U, V)\\,P(X \\mid W)\\,P(Y \\mid W) \\qquad \\text{(Eq. 1)}$$ To test whether $U$ and $V$ are marginally independent, sum (Eq. 1) over all values of $X$, $Y$, and $W$ in turn (using $\\sum_x P(x \\mid W) = 1$, $\\sum_y P(y \\mid W) = 1$, and $\\sum_w P(w \\mid U, V) = 1$): $$\\begin{aligned} P(U, V) &= \\sum_w \\sum_x \\sum_y P(U)\\,P(V)\\,P(w \\mid U, V)\\,P(x \\mid w)\\,P(y \\mid w) \\\\ &= P(U)\\,P(V)\\sum_w P(w \\mid U, V)\\underbrace{\\left(\\sum_x P(x \\mid w)\\right)}_{1}\\underbrace{\\left(\\sum_y P(y \\mid w)\\right)}_{1} \\\\ &= P(U)\\,P(V)\\underbrace{\\sum_w P(w \\mid U, V)}_{1} = P(U)\\,P(V). \\end{aligned}$$ Thus $U \\perp V$ is **TRUE** (so Option A is NOT the false statement).',
        '**Step 2 — Check Option B ($X \\perp Y \\mid W$) and Option D ($X \\perp U \\mid W$) by explicit conditioning on $W$:** First sum (Eq. 1) over $U$ and $V$ to find $P(W, X, Y)$: $$P(W, X, Y) = \\left(\\sum_{u,v} P(u)P(v)P(W \\mid u,v)\\right) P(X \\mid W)P(Y \\mid W) = P(W)\\,P(X \\mid W)\\,P(Y \\mid W).$$ Dividing by $P(W)$ yields $$P(X, Y \\mid W) = \\frac{P(W, X, Y)}{P(W)} = P(X \\mid W)\\,P(Y \\mid W) \\implies X \\perp Y \\mid W \\text{ is TRUE (Option B)}.$$ Similarly, summing (Eq. 1) over $V$ and $Y$ gives $P(U, W, X) = P(U, W)\\,P(X \\mid W)$, so dividing by $P(W)$ yields $$P(X, U \\mid W) = \\frac{P(U, W)}{P(W)}\\,P(X \\mid W) = P(U \\mid W)\\,P(X \\mid W) \\implies X \\perp U \\mid W \\text{ is TRUE (Option D)}.$$',
        '**Step 3 — Test Option C ($U \\perp V \\mid W$) explicitly and build a concrete counter-example:** Summing (Eq. 1) over $X$ and $Y$ leaves $P(U, V, W) = P(U)\\,P(V)\\,P(W \\mid U, V)$. Dividing by $P(W)$ gives: $$P(U, V \\mid W) = \\frac{P(U)\\,P(V)\\,P(W \\mid U, V)}{P(W)} \\qquad \\text{(Eq. 2)}$$ Because $P(W \\mid U, V)$ couples $U$ and $V$ together, (Eq. 2) does **NOT** factor into $P(U \\mid W)P(V \\mid W)$ in general! Concrete counter-example: let $U, V \\stackrel{\\text{iid}}{\\sim} \\text{Bernoulli}(0.5)$ and $W = U + V$. Given $W = 1$, knowing $U = 1$ forces $V = 0$ with probability $1$ (whereas $P(V = 0 \\mid W = 1) = 0.5$). Hence $U \\perp V \\mid W$ is **FALSE** — matching **Option C**.',
      ],
      howToThink: [
        '**Visualize the Directed Acyclic Graph (DAG) directly from the factors:** Each factor $P(\\text{child} \\mid \\text{parents})$ draws arrows $\\text{parents} \\to \\text{child}$: here $U \\to W \\leftarrow V$ (a V-structure / **collider** at $W$) feeding into $X \\leftarrow W \\to Y$ (a **fork** at $W$).',
        '**Spot the 3 d-separation structural cues:** Conditioning on the middle node $W$ **blocks** chains ($U \\to W \\to X$) and forks ($X \\leftarrow W \\to Y$), making them conditionally independent — but **opens** a collider ($U \\to W \\leftarrow V$), creating "explaining-away" dependence!',
        '**Sanity-check with the $W = U + V$ counter-example:** Whenever you suspect two independent causes $U, V$ become dependent given a common effect $W$, plug in $U, V \\in \\{0, 1\\}$ and $W = U + V$ (or $W = U \\oplus V$): fixing $W = 1$ instantly determines $V$ from $U$.',
        '**Timed-Exam Shortcut:** Spot the unique multi-parent factor $P(W \\mid U, V)$: parents of a collider are marginally independent ($U \\perp V$) yet **dependent** given their child $W$, so $U \\perp V \\mid W$ is immediately FALSE.',
      ],
      directShortcutUsed: 'Collider rule: $U \\to W \\leftarrow V$ becomes dependent when $W$ is conditioned on.',
    },
    {
      id: 'm2-c3-q5',
      tier: 'tricky',
      sourceLabel: 'IITM-Caliber Trap · Pairwise vs Mutual MSQ',
      marks: 2,
      type: 'MSQ',
      stem: 'A fair coin is tossed twice independently. Let $A$ be "1st toss is Head", $B$ be "2nd toss is Head", and $C$ be "both tosses give the same outcome". Which of the following are TRUE?',
      options: [
        { id: 'A', text: '$A$ and $B$ are independent, and $A$ and $C$ are independent.', whyTrueOrFalse: 'True: $P(A\\cap B) = 1/4 = P(A)P(B)$ and $P(A\\cap C) = P(\\{\\text{HH}\\}) = 1/4 = P(A)P(C)$.' },
        { id: 'B', text: '$B$ and $C$ are independent.', whyTrueOrFalse: 'True: $P(B\\cap C) = P(\\{\\text{HH}\\}) = 1/4 = (1/2)(1/2)$.' },
        { id: 'C', text: '$A, B,$ and $C$ are mutually independent.', whyTrueOrFalse: 'False: $P(A\\cap B\\cap C) = P(\\{\\text{HH}\\}) = 1/4 \\neq (1/2)^3 = 1/8$.' },
        { id: 'D', text: '$P(C \\mid A \\cap B) = 1$.', whyTrueOrFalse: 'True: if both tosses are Head, they necessarily give the same outcome.' },
      ],
      correctOptions: ['A', 'B', 'D'],
      triggerHint: 'Compute $P(A\\cap B\\cap C)$ on $\\{\\text{HH}, \\text{HT}, \\text{TH}, \\text{TT}\\}$.',
      intuitiveSolution: [
        '$P(A)=P(B)=P(C)=1/2$, and each pairwise intersection is just $\\{\\text{HH}\\}$ with probability $1/4 = (1/2)(1/2)$, proving A and B.',
        'The triple intersection $A\\cap B\\cap C$ is ALSO $\\{\\text{HH}\\}$ with probability $1/4 \\neq 1/8$, so C is false.',
        'Given $A\\cap B$ ($\\text{HH}$), $C$ holds with certainty, making D true.',
      ],
      directShortcutUsed: '2-coin parity counter-example: pairwise independent $\\neq$ mutually independent.',
    },
    {
      id: 'm2-c3-q6',
      tier: 'tricky',
      sourceLabel: 'IITM-Style Total Probability Tree',
      marks: 2,
      type: 'NAT',
      stem: 'Urn 1 contains $3$ Red and $2$ Blue balls. Urn 2 contains $1$ Red and $4$ Blue balls. One ball is drawn at random from Urn 1 and placed into Urn 2 without looking. Then one ball is drawn at random from Urn 2. What is the probability that the ball drawn from Urn 2 is Red? (Round to 3 decimal places)',
      natAnswer: { min: 0.265, max: 0.268, exactDisplay: '4/15 ≈ 0.267' },
      triggerHint: 'Draw a 2-branch tree conditioned on the transferred ball being Red ($3/5$) or Blue ($2/5$).',
      intuitiveSolution: [
        'Branch 1 (transferred ball is Red, prob $3/5$): Urn 2 now has $2$ Red and $4$ Blue ($6$ balls total), so $P(\\text{Red}_2 \\mid \\text{Red}_1) = 2/6$.',
        'Branch 2 (transferred ball is Blue, prob $2/5$): Urn 2 now has $1$ Red and $5$ Blue ($6$ balls total), so $P(\\text{Red}_2 \\mid \\text{Blue}_1) = 1/6$.',
        'Total probability $= \\frac{3}{5}\\cdot\\frac{2}{6} + \\frac{2}{5}\\cdot\\frac{1}{6} = \\frac{6+2}{30} = \\frac{8}{30} = \\frac{4}{15} \\approx 0.267$.',
      ],
      directShortcutUsed: '2-step Total Probability tree across transferred ball color.',
    },
  ],
}

export const MODULE_2_CHAPTERS: ChapterData[] = [chapter1, chapter2, chapter3]
