import type { LeanQuestionGuide } from './types'

/**
 * Graphs, AI Search & Logic Lean Guides — covering all 13 real PYQs
 * across module10.ts (9 PYQs) and module11.ts (4 PYQs), keyed by exact PracticeQuestion.id.
 */
export const AI_LOGIC_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // MODULE 10 · CH 1 — BFS, DFS & GRAPH REACHABILITY
  // =========================================================================

  // Q1: GATE DA 2025 · Q.65 (m10-c1-q2)
  'm10-c1-q2': {
    questionId: 'm10-c1-q2',
    questionBreakdown: [
      {
        piece: '$V = \\{0, 1, 2, \\dots, 100\\}$',
        meaning:
          'There are **$101$** vertices labeled $0$ through $100$ (watch out: including $0$ means $|V| = 101$, NOT $100$!).',
        unpackNodeIds: ['ai-graph-basic', 'set-notation'],
      },
      {
        piece: 'edge between $i$ and $j$ whenever $0 < |j - i| \\le 2$',
        meaning:
          'Every vertex $u$ is linked (undirected) to neighbors at distance $1$ or $2$ away: $u - 2,\\; u - 1,\\; u + 1,\\; u + 2$ (ignoring self-loops since $|j - i| > 0$, and staying inside $[0, 100]$).',
        unpackNodeIds: ['ai-graph-basic'],
      },
      {
        piece: 'adjacency list ... ordered in **decreasing** order',
        meaning:
          'Each vertex lists its neighbors from **largest label to smallest**: $\\text{Adj}[u] = [u+2,\\; u+1,\\; u-1,\\; u-2]$. So at any node, DFS always tries $+2$ before $+1$!',
        unpackNodeIds: ['ai-graph-basic', 'ai-bfs-dfs'],
      },
      {
        piece: 'DFS is run starting from vertex $0$, how many vertices are discovered **after** vertex $50$?',
        meaning:
          'Trace the exact discovery order of recursive DFS from $0$, locate where $50$ appears in that list, and count all vertices that appear strictly to the right of $50$.',
        unpackNodeIds: ['ai-bfs-dfs'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the exact DFS discovery sequence starting at $0$ when every node tries its largest neighbor ($+2$, then $+1$, then $-1$, then $-2$) first, and count how many of the $101$ vertices are visited strictly after $50$.',
    requirements: [
      {
        id: 'm10-c1-q2-req-1',
        label: '1. Recursive DFS Commits Immediately to the First Unvisited Neighbor in Adj[u]',
        whatYouNeed:
          'At vertex $u$, DFS scans $\\text{Adj}[u] = [u+2, u+1, u-1, u-2]$ left-to-right and immediately dives into the **very first** unvisited vertex. From $0$, it jumps $+2$ repeatedly through all even numbers $0 \\to 2 \\to 4 \\to \\dots \\to 100$ without touching ANY odd number yet!',
        formulaLatex: '0 \\to 2 \\to 4 \\to \\dots \\to 50 \\to 52 \\to \\dots \\to 98 \\to 100',
        tinyExample:
          'At $u = 0$, $\\text{Adj}[0] = [2, 1] \\implies$ jumps to $2$. At $u = 2$, $\\text{Adj}[2] = [4, 3, 1, 0] \\implies$ jumps to $4$.',
        prereqNodeIds: ['ai-bfs-dfs', 'ai-graph-basic'],
      },
      {
        id: 'm10-c1-q2-req-2',
        label: '2. Boundary Turnaround at 100 Sweeps All Odds Back Down (99 → 97 → … → 1)',
        whatYouNeed:
          'At $u = 100$, $\\text{Adj}[100] = [99, 98]$; $99$ is unvisited, so DFS steps to $99$. At $u = 99$, $\\text{Adj}[99] = [100, 98, 97]$; both $100$ and $98$ are already visited, so DFS steps to $97$ — and by induction walks down every odd vertex $99 \\to 97 \\to \\dots \\to 1$!',
        formulaLatex: '100 \\to 99 \\to 97 \\to 95 \\to \\dots \\to 3 \\to 1',
        tinyExample:
          'On a tiny strip $V = \\{0, 1, 2, 3, 4\\}$, DFS visits $0 \\to 2 \\to 4 \\to 3 \\to 1$ — evens up, then odds down!',
        prereqNodeIds: ['ai-bfs-dfs'],
      },
      {
        id: 'm10-c1-q2-req-3',
        label: '3. Exact Off-by-One Counting on |V| = 101 Vertices',
        whatYouNeed:
          'Before $50$ lie the $25$ even vertices $\\{0, 2, \\dots, 48\\}$. Strictly after $50$ lie the remaining $25$ even vertices $\\{52, 54, \\dots, 100\\}$ PLUS all $50$ odd vertices $\\{99, 97, \\dots, 1\\}$, giving $25 + 50 = 75$ (check: $25 + 1 + 75 = 101 = |V|$).',
        formulaLatex: '\\text{After } 50 = |\\{52, 54, \\dots, 100\\}| + |\\{99, 97, \\dots, 1\\}| = 25 + 50 = 75',
        tinyExample:
          'On $V = \\{0..4\\}$ ($5$ vertices), discovery order is $0, 2, 4, 3, 1$: vertices after $2$ are $\\{4, 3, 1\\} = 3$ ($1$ even $+ 2$ odds).',
        prereqNodeIds: ['ai-graph-basic'],
      },
    ],
    takeaways: [
      'For huge regular graphs ($V = \\{0..100\\}$), trace the first $3$ steps and the boundary turnaround on a tiny $n = 4$ strip to spot the **exact parity invariant** instead of tracing $101$ frames.',
      'Decreasing adjacency lists with $|j - i| \\le 2$ force DFS into two clean phases: **evens ascending ($0 \\to 100$)**, then **odds descending ($99 \\to 1$)**.',
      'Always sanity-check `before + 1 + after = |V|` — here $V = \\{0, \\dots, 100\\}$ has **$101$** vertices, preventing any off-by-one NAT slip.',
    ],
  },

  // Q2: GATE DA 2025 · Q.58 (m10-c1-q3)
  'm10-c1-q3': {
    questionId: 'm10-c1-q3',
    questionBreakdown: [
      {
        piece: 'unweighted, undirected graph $G$',
        meaning:
          'Every edge works in **both** directions and has cost **$1$ hop** — so the length of a path is simply its number of edges.',
        unpackNodeIds: ['ai-graph-basic'],
      },
      {
        piece: '$a\\!-\\!b\\!-\\!c\\!-\\!d$, $e\\!-\\!f\\!-\\!g\\!-\\!h$, and $a\\!-\\!f\\!-\\!c\\!-\\!h$ are all shortest paths of length $3$',
        meaning:
          'All $9$ edges shown MUST exist in $G$, AND the exact shortest hop distances between the three endpoint pairs are locked at $\\delta(a, d) = 3$, $\\delta(e, h) = 3$, and $\\delta(a, h) = 3$.',
        unpackNodeIds: ['ai-unweighted-shortest', 'ai-graph-basic'],
      },
      {
        piece: 'Which of the following edges **CANNOT** be present in $G$?',
        meaning:
          'MSQ asking for **forbidden** edges — select every candidate edge whose presence would create a **$2$-hop (or $1$-hop) shortcut** between $(a, d)$, $(e, h)$, or $(a, h)$, breaking one of the locked length-$3$ distances!',
        unpackNodeIds: ['ai-unweighted-shortest'],
      },
    ],
    whatWeAreSolvingFor:
      'Test each of the $4$ candidate undirected edges to find every edge that would create a path of length $\\le 2$ between $(a, d)$, $(e, h)$, or $(a, h)$, contradicting the given length-$3$ shortest paths.',
    requirements: [
      {
        id: 'm10-c1-q3-req-1',
        label: '1. Shortcut Contradiction Rule Across ALL Three Locked Pairs',
        whatYouNeed:
          'Because $G$ is undirected, all $9$ edges of the three paths exist simultaneously. Any candidate edge $(u, v)$ is **FORBIDDEN** if combining $(u, v)$ with known edges produces a walk of length $2 < 3$ between **ANY** of the three locked pairs $(a, d)$, $(e, h)$, or $(a, h)$ — even across two different paths!',
        formulaLatex: '\\delta(a, d) = 3,\\; \\delta(e, h) = 3,\\; \\delta(a, h) = 3 \\implies \\text{no } 2\\text{-hop walk allowed!}',
        tinyExample:
          'Known edge $(a, b)$ + candidate $(b, h)$ creates $a\\!-\\!b\\!-\\!h$ (length $2 < 3 = \\delta(a, h)$) — so $(b, h)$ is forbidden even though $b$ and $h$ came from different paths!',
        prereqNodeIds: ['ai-unweighted-shortest', 'ai-graph-basic'],
      },
      {
        id: 'm10-c1-q3-req-2',
        label: '2. Witness Verification via BFS for Any Edge You Leave Unselected',
        whatYouNeed:
          'To be $100\\%$ sure an edge like $(b, g)$ IS allowed (not forbidden), add $(b, g)$ to the $9$ known edges and run quick BFS layers from $a$ and from $e$: if $d, h$ stay at layer $3$ from $a$, and $h$ stays at layer $3$ from $e$, a valid graph containing $(b, g)$ exists!',
        formulaLatex: '\\text{BFS}(a): L_0=\\{a\\},\\; L_1=\\{b,f\\},\\; L_2=\\{c,e,g\\},\\; L_3=\\{d,h\\} \\implies \\delta(a,d)=\\delta(a,h)=3',
        tinyExample:
          'With $(b, g)$ added, BFS from $e$ gives $L_0=\\{e\\}, L_1=\\{f\\}, L_2=\\{a,c,g\\}, L_3=\\{b,d,h\\}$, so $\\delta(e, h) = 3$ still holds — $(b, g)$ is legal!',
        prereqNodeIds: ['ai-unweighted-shortest', 'ai-bfs-dfs'],
      },
    ],
    takeaways: [
      'Always collect ALL known edges from ALL given shortest paths into one combined graph — GATE loves **cross-path shortcuts** like $a\\!-\\!b\\!-\\!h$ using $(a,b)$ from path 1 to break path 3!',
      'Instant $2$-hop filter for $\\delta(s, t) = 3$: any edge linking a $1$-hop neighbor of $s$ directly to $t$ (or $s$ directly to a $1$-hop neighbor of $t$) is immediately illegal.',
      'For any option you do **not** select in an MSQ, run a $10$-second BFS witness check on $E_{\\text{known}} \\cup \\{e\\}$ to confirm none of the shortest distances dropped below $3$.',
    ],
  },

  // Q3: GATE DA 2026 · Q.40 (m10-c1-q4)
  'm10-c1-q4': {
    questionId: 'm10-c1-q4',
    questionBreakdown: [
      {
        piece: '$G = (V, E)$ be a directed graph',
        meaning:
          'A graph whose edges $(x, y)$ are **one-way arrows** from $x$ to $y$ (having $x \\to y$ does NOT give $y \\to x$).',
        unpackNodeIds: ['ai-graph-basic'],
      },
      {
        piece: '$G^R = (V, E^R)$ ... where $(y, x) \\in E^R \\iff (x, y) \\in E$',
        meaning:
          '$G^R$ is the **reversed (transpose) graph** obtained by flipping every one-way arrow in $G$ backward while keeping the exact same vertices $V$.',
        unpackNodeIds: ['ai-reversed-graph', 'ai-graph-basic'],
      },
      {
        piece: '$v$ is visited during $\\text{DFS}(G, u)$ iff $u$ is visited during $\\text{BFS}(G^R, v)$',
        meaning:
          'Starting a traversal at $u$ in $G$ reaches $v$ **if and only if** starting a traversal at $v$ in the arrow-flipped graph $G^R$ reaches $u$ (and it does not matter whether we use BFS or DFS!).',
        unpackNodeIds: ['ai-reversed-graph', 'ai-bfs-dfs'],
      },
      {
        piece: 'which statement is **ALWAYS** true?',
        meaning:
          'An option must hold for **EVERY** directed graph $G$ and every pair $u, v$ — a single $2$-node arrow counterexample $u \\to v$ kills any false option immediately!',
        unpackNodeIds: ['ai-graph-basic'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify the single reachability law linking BFS/DFS on a directed graph $G$ and its arrow-reversed graph $G^R$ that holds for every directed graph without exception.',
    requirements: [
      {
        id: 'm10-c1-q4-req-1',
        label: '1. From the Same Start Node, BFS and DFS Visit the Exact Same Reachable Set',
        whatYouNeed:
          'Whether you explore using a queue (BFS) or a recursion stack (DFS) starting from $s$, both visit every vertex reachable via a directed path $s \\leadsto x$ and nothing else. Only the **visit order** differs — NEVER the set of visited vertices!',
        formulaLatex: 'x \\in \\text{DFS}(G, s) \\iff x \\in \\text{BFS}(G, s) \\iff s \\leadsto_G x',
        tinyExample:
          'On $u \\to a \\to v$ and $u \\to w$, DFS visits $\\{u, a, v, w\\}$ and BFS visits $\\{u, a, w, v\\}$ — same set, different order (killing Option C!).',
        prereqNodeIds: ['ai-bfs-dfs', 'ai-graph-basic'],
      },
      {
        id: 'm10-c1-q4-req-2',
        label: '2. Reversing All Edges Swaps Source and Target (u ⇝ v in G ⇔ v ⇝ u in Gᴿ)',
        whatYouNeed:
          'Flipping every arrow along a directed path $u = w_0 \\to w_1 \\to \\dots \\to w_k = v$ in $G$ gives the exact reversed directed path $v = w_k \\to \\dots \\to w_1 \\to w_0 = u$ in $G^R$. Therefore reachability from $u$ to $v$ in $G$ equals reachability from $v$ to $u$ in $G^R$.',
        formulaLatex: 'v \\in \\text{DFS}(G, u) \\iff u \\leadsto_G v \\iff v \\leadsto_{G^R} u \\iff u \\in \\text{BFS}(G^R, v)',
        tinyExample:
          'For $G: u \\to v$, $G^R$ is $v \\to u$: $\\text{DFS}(G, u)$ reaches $v$ AND $\\text{BFS}(G^R, v)$ reaches $u$.',
        prereqNodeIds: ['ai-reversed-graph', 'ai-bfs-dfs'],
      },
      {
        id: 'm10-c1-q4-req-3',
        label: '3. The 2-Vertex Arrow Counterexample Kills Every Non-Swapped Option',
        whatYouNeed:
          'Take $V = \\{u, v\\}$ with one edge $u \\to v$ (so $G^R$ has $v \\to u$). Then $\\text{DFS}(G, u)$ visits $\\{u, v\\}$ ($1$ tree edge), while $\\text{BFS}(G^R, u)$ is trapped at $\\{u\\}$ ($0$ tree edges) — killing both Option B and Option D in 3 seconds!',
        formulaLatex: 'G: u \\to v \\implies \\text{DFS}(G, u) = \\{u, v\\}, \\quad \\text{BFS}(G^R, u) = \\{u\\}',
        tinyExample:
          'Starting at $u$ in $G^R$ finds *who can reach $u$* (ancestors), NOT *who $u$ can reach* (descendants)!',
        prereqNodeIds: ['ai-reversed-graph'],
      },
    ],
    takeaways: [
      'Translate "visited by $\\text{DFS}(G, s)$" or "$\\text{BFS}(G, s)$" straight into the reachability arrow **$s \\leadsto_G x$** — BFS and DFS always reach the exact same vertex set.',
      'Reversing edges ($G \\to G^R$) ALWAYS swaps source and destination: $u \\leadsto_G v \\iff v \\leadsto_{G^R} u$ (never keep $u$ as the start vertex in $G^R$!).',
      'Keep the $2$-vertex directed graph $u \\to v$ in your pocket — it instantly tests and refutes false statements about $G^R$ reachability and tree sizes.',
    ],
  },

  // =========================================================================
  // MODULE 10 · CH 2 — HEURISTICS, UNINFORMED VS. INFORMED & A* SEARCH
  // =========================================================================

  // Q4: GATE DA 2024 · Q.23 (m10-c2-q2)
  'm10-c2-q2': {
    questionId: 'm10-c2-q2',
    questionBreakdown: [
      {
        piece: '$h_1(n)$ and $h_2(n)$ are two admissible heuristics',
        meaning:
          'You are handed two goal-distance estimates that are guaranteed to sit inside the closed interval $[0, h^*(n)]$ at every state $n$: neither ever goes negative and neither ever overestimates the true cost.',
        unpackNodeIds: ['ai-heuristic-admissible', 'ai-state-space'],
      },
      {
        piece: '$0 \\le h_1(n) \\le h^*(n)$ and $0 \\le h_2(n) \\le h^*(n)$',
        meaning:
          'Here $h^*(n)$ is the **true cheapest remaining cost** from state $n$ to a goal. Both $h_1(n)$ and $h_2(n)$ can be **any** two numbers anywhere inside $[0, h^*(n)]$ — including the extremes $0$ and $h^*(n)$!',
        unpackNodeIds: ['ai-heuristic-admissible'],
      },
      {
        piece: 'Which of the following heuristic functions is **ALWAYS** admissible?',
        meaning:
          'We need the formula $h(n)$ that stays inside $[0, h^*(n)]$ (both $\\ge 0$ AND $\\le h^*(n)$) for **EVERY** possible choice of $h^*(n) \\ge 0$ and $h_1(n), h_2(n) \\in [0, h^*(n)]$.',
        unpackNodeIds: ['ai-heuristic-admissible'],
      },
    ],
    whatWeAreSolvingFor:
      'Check which algebraic combination of two numbers $a, b \\in [0, h^*]$ is ALWAYS guaranteed to satisfy $0 \\le h \\le h^*$ for every $h^* \\ge 0$.',
    requirements: [
      {
        id: 'm10-c2-q2-req-1',
        label: '1. Exact Interval Proof for |h₁(n) − h₂(n)|',
        whatYouNeed:
          'Write $a = h_1(n)$ and $b = h_2(n)$ with $0 \\le a, b \\le h^*$. Clearly $|a - b| \\ge 0$. Moreover, subtracting a non-negative number can never make the larger one bigger: if $a \\ge b$, $a - b \\le a \\le h^*$; if $b > a$, $b - a \\le b \\le h^*$. So $|a - b| \\le \\max(a, b) \\le h^*$ ALWAYS holds!',
        formulaLatex: '0 \\le a, b \\le h^* \\implies 0 \\le |a - b| \\le \\max(a, b) \\le h^*',
        tinyExample:
          'If $h^* = 3$ and $a, b \\in [0, 3]$, the largest possible gap $|a - b|$ is $|3 - 0| = 3 \\le h^*$, and the smallest is $0 \\ge 0$.',
        prereqNodeIds: ['ai-heuristic-admissible'],
      },
      {
        id: 'm10-c2-q2-req-2',
        label: '2. Corner Counterexamples With h* ≥ 2 Kill Sum, Product & 2h₁ − h₂',
        whatYouNeed:
          'Always test with $h^* = 3$ (NOT $h^* = 1$, where $1 \\cdot 1 = 1$ hides the product bug!) at corners $(3, 3)$ and $(3, 0)$: $h_1 + h_2 = 6 > 3$, $h_1 \\cdot h_2 = 9 > 3$, and $2h_1 - h_2 = 6 > 3$ (and at $(0, 3)$, $2(0) - 3 = -3 < 0$!).',
        formulaLatex: 'h^* = 3,\\; (h_1, h_2) = (3, 3) \\implies h_1+h_2 = 6 > 3,\\; h_1 h_2 = 9 > 3',
        tinyExample:
          'At $h^* = 3, h_1 = 3, h_2 = 0$: $2h_1 - h_2 = 6 > 3$ (fails upper bound!), while $|3 - 0| = 3 \\le 3$ (passes!).',
        prereqNodeIds: ['ai-heuristic-admissible'],
      },
    ],
    takeaways: [
      'Treat admissibility combinator questions as a pure box check on $(a, b) \\in [0, h^*] \\times [0, h^*]$: check all $4$ corners $(0,0), (h^*,0), (0,h^*), (h^*,h^*)$ with **$h^* = 3$**.',
      'Never test only $h^* = 1$ — products like $h_1 \\cdot h_2$ stay $\\le 1$ when $h^* = 1$ yet blow past $h^*$ as soon as $h^* \\ge 2$!',
      'Memorize the safe admissible combinators: $\\min(h_1, h_2)$, $\\max(h_1, h_2)$ (strictly dominates both!), convex averages $\\lambda h_1 + (1-\\lambda)h_2$, and $|h_1 - h_2|$.',
    ],
  },

  // Q5: GATE DA 2026 · Q.13 (m10-c2-q3)
  'm10-c2-q3': {
    questionId: 'm10-c2-q3',
    questionBreakdown: [
      {
        piece: 'uninformed (blind) search strategy',
        meaning:
          'A search algorithm that explores using **only** generic tree/graph info (depth $d(n)$, FIFO/LIFO order, or actual path cost $g(n)$) — with **zero** heuristic estimate $h(n)$ of remaining distance to the goal.',
        unpackNodeIds: ['ai-uninformed-vs-informed', 'ai-state-space'],
      },
      {
        piece: '**NOT** an uninformed (blind) search strategy',
        meaning:
          'Watch the negative word **NOT**! "NOT uninformed" means we are hunting for the lone **informed (heuristic)** search algorithm among the four options.',
        unpackNodeIds: ['ai-uninformed-vs-informed'],
      },
      {
        piece: 'BFS / DFS / $A^*$ Search / Depth-Limited Search (DLS)',
        meaning:
          'Compare each option’s expansion rule: BFS uses depth (queue), DFS uses stack, DLS adds only a fixed depth cutoff $\\ell$, while **$A^*$** ranks frontier nodes using a domain heuristic $h(n)$ inside $f(n) = g(n) + h(n)$.',
        unpackNodeIds: ['ai-astar', 'ai-bfs-dfs', 'ai-uninformed-vs-informed'],
      },
    ],
    whatWeAreSolvingFor:
      'Pick the single search algorithm among the four choices that uses a problem-specific goal-distance heuristic $h(n)$ (making it informed rather than blind/uninformed).',
    requirements: [
      {
        id: 'm10-c2-q3-req-1',
        label: '1. The Exact Line Separating Blind (Uninformed) vs. Heuristic (Informed) Search',
        whatYouNeed:
          'Ask one yes/no question: **"Does the algorithm evaluate a heuristic $h(n)$ estimating remaining cost to the goal?"** If NO $\\implies$ Uninformed (BFS, DFS, DLS, IDDFS, UCS). If YES $\\implies$ Informed (Greedy Best-First, $A^*$, $\\text{IDA}^*$).',
        formulaLatex: '\\text{Uninformed: uses } d(n) \\text{ or } g(n) \\text{ only} \\qquad | \\qquad \\text{Informed } (A^*): f(n) = g(n) + h(n)',
        tinyExample:
          'DLS limits DFS to depth $\\ell = 5$ — that cutoff $\\ell$ knows nothing about where the goal sits, so DLS is still **uninformed**!',
        prereqNodeIds: ['ai-uninformed-vs-informed', 'ai-astar'],
      },
      {
        id: 'm10-c2-q3-req-2',
        label: '2. Why A* Is Informed (Uses h(n)) While BFS, DFS, and DLS Are Blind',
        whatYouNeed:
          'BFS orders by FIFO layer depth; DFS orders by LIFO recursion; DLS runs DFS with a fixed depth limit $\\ell$. Only **$A^*$ Search** adds a domain heuristic $h(n)$ to $g(n)$ to steer toward the goal — so $A^*$ is **NOT** uninformed.',
        tinyExample:
          'On a road map, BFS/DFS/DLS explore outward blindly; $A^*$ uses straight-line distance $h(n)$ to aim straight toward the destination city.',
        prereqNodeIds: ['ai-astar', 'ai-bfs-dfs'],
      },
    ],
    takeaways: [
      'Underline **NOT** in classification stems before touching options — "NOT uninformed" = "Informed" (uses $h(n)$).',
      'Do not get tricked by **DLS** (uses depth limit $\\ell$) or **UCS** (uses exact cost $g(n)$): neither uses a goal-distance heuristic $h(n)$, so BOTH are uninformed!',
      'Quick family split: Uninformed = $\\{\\text{BFS, DFS, DLS, IDDFS, UCS}\\}$; Informed = $\\{\\text{Greedy Best-First, } A^*, \\text{IDA}^*, \\text{RBFS}\\}$.',
    ],
  },

  // Q6: GATE DA 2025 · Q.44 (m10-c2-q4)
  'm10-c2-q4': {
    questionId: 'm10-c2-q4',
    questionBreakdown: [
      {
        piece: '$A^*$ search from start node $S$ to goal $G$ ... edges $S\\!\\to\\!A\\;(1),\\; \\dots$',
        meaning:
          'Directed weighted graph starting at $S$ ($g(S) = 0$): each arrow $u \\to v\\;(w)$ adds exact step cost $w$ onto the parent’s $g(u)$ to give $g(v) = g(u) + w$.',
        unpackNodeIds: ['ai-astar', 'ai-graph-basic', 'ai-state-space'],
      },
      {
        piece: 'Heuristic values $h(S)=6,\\; h(A)=4,\\; h(B)=5,\\; h(C)=2,\\; h(D)=1,\\; h(G)=0$',
        meaning:
          'Each node’s estimated remaining cost $h(n)$ to $G$. Every time a node enters the priority queue, its score is $f(n) = g(n) + h(n)$ (and $h(n)$ is NEVER accumulated into its children’s $g$!).',
        unpackNodeIds: ['ai-astar', 'ai-heuristic-admissible'],
      },
      {
        piece: 'Ties in $f(n) = g(n) + h(n)$ are broken alphabetically',
        meaning:
          'If two nodes in OPEN share the exact same smallest $f$-value, pop the one whose letter comes earlier in the alphabet.',
        unpackNodeIds: ['ai-astar'],
      },
      {
        piece: 'search stops only when $G$ is **popped** from the priority queue',
        meaning:
          'Crucial $A^*$ optimality rule: discovering $G$ and pushing it into OPEN (e.g., at $f = 9$) does **NOT** stop the search! Keep popping the minimum-$f$ node until $G$ itself is popped.',
        unpackNodeIds: ['ai-astar', 'ai-state-space'],
      },
    ],
    whatWeAreSolvingFor:
      'Simulate $A^*$’s min-priority queue step by step using $f(n) = g(n) + h(n)$ until goal $G$ is **popped**, and record the exact order of popped nodes.',
    requirements: [
      {
        id: 'm10-c2-q4-req-1',
        label: '1. Exact Child Scoring Rule: g(child) = g(parent) + w, then f = g + h',
        whatYouNeed:
          'Never add the parent’s $f(u)$ or $h(u)$ to the edge weight! Always track $(node, g, f)$ in OPEN: compute $g(v) = g(u) + w(u, v)$ first, then add $h(v)$ once to get $f(v)$.',
        formulaLatex: 'g(v) = g(u) + w(u, v), \\qquad f(v) = g(v) + h(v)',
        tinyExample:
          'When expanding $A$ ($g(A)=1, f(A)=5$) along $A \\to C\\;(3)$: $g(C) = 1 + 3 = 4$ (NOT $5 + 3$!), so $f(C) = 4 + h(C) = 4 + 2 = 6$.',
        prereqNodeIds: ['ai-astar', 'ai-state-space'],
      },
      {
        id: 'm10-c2-q4-req-2',
        label: '2. Goal-on-POP & Relaxation When a Cheaper Path to G Appears',
        whatYouNeed:
          'Popping $A(5)$ pushes $C(f=6)$ and $G(f=9)$ into OPEN alongside $B(f=7)$. Do NOT stop at $G(9)$! Pop the minimum-$f$ node $C(6)$, which expands $C \\to G\\;(2)$ and **relaxes** $G$ from $g=9, f=9$ down to $g=4+2=6, f=6+0=6$. Next pop is $G(6) < B(7)$ $\\implies$ stop!',
        formulaLatex: '\\text{Pop } S(6) \\to \\text{Pop } A(5) \\to \\text{Pop } C(6) \\;\\big[G: 9 \\downarrow 6\\big] \\to \\text{Pop } G(6)',
        tinyExample:
          'Because $f(B) = 2 + 5 = 7 > 6$, node $B$ stays sitting in OPEN while $C(6)$ and $G(6)$ both pop ahead of it — exact sequence $S, A, C, G$!',
        prereqNodeIds: ['ai-astar', 'ai-heuristic-admissible'],
      },
    ],
    takeaways: [
      'Always write a clean 3-tuple `(node, g, f)` for every item in OPEN so you never accidentally add an edge weight onto $f(u)$ instead of $g(u)$.',
      'Never stop $A^*$ when $G$ is first *generated/pushed* — stopping at $G(9)$ is the exact trap behind Option A (`S, A, G`)!',
      'Speed check: once you find the $S \\to A \\to C \\to G$ route of cost $6$ (with every node on it having $f \\le 6$), any node with $f(n) > 6$ (like $B$ at $f=7$) can NEVER pop before $G$.',
    ],
  },

  // =========================================================================
  // MODULE 10 · CH 3 — MINIMAX & ALPHA-BETA PRUNING
  // =========================================================================

  // Q7: GATE DA 2024 · Q.25 (m10-c3-q2)
  'm10-c3-q2': {
    questionId: 'm10-c3-q2',
    questionBreakdown: [
      {
        piece: 'Alpha-Beta pruning algorithm for adversarial game trees',
        meaning:
          'An exact speed-up of Minimax DFS on a two-player zero-sum game tree between MAX (wants highest score) and MIN (wants lowest score).',
        unpackNodeIds: ['ai-alphabeta', 'ai-minimax', 'ai-game-tree'],
      },
      {
        piece: '$\\alpha$ is the value of the ______ choice found so far ... for MAX',
        meaning:
          'Along the current path from the root, MAX remembers the **best score MAX has already locked in** on an earlier branch — for MAX, "best" means **highest-value**!',
        unpackNodeIds: ['ai-alphabeta', 'ai-game-tree'],
      },
      {
        piece: '$\\beta$ is the value of the ______ choice found so far ... for MIN',
        meaning:
          'Along the current path from the root, MIN remembers the **best score MIN has already locked in** on an earlier branch — for MIN, "best" means **lowest-value**!',
        unpackNodeIds: ['ai-alphabeta', 'ai-game-tree'],
      },
    ],
    whatWeAreSolvingFor:
      'Match $\\alpha$ and $\\beta$ to the exact optimization direction of MAX (**highest-value**) and MIN (**lowest-value**) in Alpha-Beta pruning.',
    requirements: [
      {
        id: 'm10-c3-q2-req-1',
        label: '1. Exact Roles & Updates of α (MAX’s Floor) and β (MIN’s Ceiling)',
        whatYouNeed:
          'Leaf utilities are always scored from MAX’s point of view. MAX maximizes, so $\\alpha$ starts at $-\\infty$ and climbs via $\\alpha \\leftarrow \\max(\\alpha, v)$ (**highest-value** choice found so far for MAX). MIN minimizes, so $\\beta$ starts at $+\\infty$ and drops via $\\beta \\leftarrow \\min(\\beta, v)$ (**lowest-value** choice found so far for MIN).',
        formulaLatex: '\\alpha \\leftarrow \\max(\\alpha, v) \\;(\\text{highest for MAX}), \\qquad \\beta \\leftarrow \\min(\\beta, v) \\;(\\text{lowest for MIN})',
        tinyExample:
          'Think of $[\\alpha, \\beta]$ as a shrinking score window: MAX pushes the lower floor $\\alpha$ UP; MIN pushes the upper ceiling $\\beta$ DOWN; when $\\alpha \\ge \\beta$, the window collapses and pruning triggers!',
        prereqNodeIds: ['ai-alphabeta', 'ai-minimax', 'ai-game-tree'],
      },
      {
        id: 'm10-c3-q2-req-2',
        label: '2. Why Deterministic Alpha-Beta Never Averages Values',
        whatYouNeed:
          'Standard Minimax and Alpha-Beta assume deterministic optimal play (pure $\\max$ and $\\min$, never averaging — averaging only occurs at random chance nodes in Expectiminimax). That eliminates Option D instantly.',
        tinyExample:
          'With leaves $[2, 10]$, a MIN node always picks $\\min(2, 10) = 2$, never the average $6$.',
        prereqNodeIds: ['ai-minimax', 'ai-game-tree'],
      },
    ],
    takeaways: [
      'Anchor both letters permanently: **$\\alpha$ = MAX’s highest-value guarantee** (starts $-\\infty$); **$\\beta$ = MIN’s lowest-value guarantee** (starts $+\\infty$).',
      'Watch the English trap: "best choice for MIN" means **lowest-value**, NOT highest-value!',
      'Deterministic Minimax/Alpha-Beta uses only $\\max$ and $\\min$ — immediately reject any option mentioning "average-value".',
    ],
  },

  // Q8: GATE DA 2026 · Q.30 (m10-c3-q3)
  'm10-c3-q3': {
    questionId: 'm10-c3-q3',
    questionBreakdown: [
      {
        piece: '$2$-ply game tree, MAX at the root chooses among three actions: `1`, `2`, or `3`',
        meaning:
          'Two half-moves total: first MAX picks one of three branches (`1`, `2`, or `3`), and then MIN makes one reply inside that branch.',
        unpackNodeIds: ['ai-game-tree', 'ai-minimax'],
      },
      {
        piece: 'Action `1` $\\to [6, 2, 9]$, Action `2` $\\to [5, 8, 4]$, Action `3` $\\to [3, 7, 3]$',
        meaning:
          'Under each MAX action sits a MIN node with $3$ leaf scores — MIN will ruthlessly choose the **smallest** number inside whichever bracket MAX picks!',
        unpackNodeIds: ['ai-minimax', 'ai-game-tree'],
      },
      {
        piece: 'Which optimal action (`1`, `2`, or `3`) should MAX choose at the root?',
        meaning:
          'Warning — read the exact NAT target! It asks for the **action number** (`1`, `2`, or `3`), **NOT** the backed-up utility score ($4$)!',
        unpackNodeIds: ['ai-minimax'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the worst-case (minimum) score MIN will force under each of the $3$ actions, pick the action giving the largest guaranteed score, and output its **action number** (`1`, `2`, or `3`).',
    requirements: [
      {
        id: 'm10-c3-q3-req-1',
        label: '1. Bottom-Up 2-Ply Minimax Evaluation (MIN at Ply 1, MAX at Root)',
        whatYouNeed:
          'Evaluate every Ply-$1$ MIN node first by taking the minimum of its leaves, then let Root MAX pick the maximum of those $3$ MIN values.',
        formulaLatex: 'V(\\text{MIN}_1) = \\min(6,2,9) = 2,\\quad V(\\text{MIN}_2) = \\min(5,8,4) = 4,\\quad V(\\text{MIN}_3) = \\min(3,7,3) = 3',
        tinyExample:
          'Even though Action `1` contains the biggest leaf $9$, MIN will never let MAX have $9$ — MIN picks $2$!',
        prereqNodeIds: ['ai-minimax', 'ai-game-tree'],
      },
      {
        id: 'm10-c3-q3-req-2',
        label: '2. Return the Action Label (argmax), NOT the Utility Value (max)',
        whatYouNeed:
          'Root MAX achieves $V(\\text{Root}) = \\max(2, 4, 3) = 4$, which comes from **Action `2`**. Because the prompt asks *"Which optimal action (`1`, `2`, or `3`)"*, the NAT answer is **`2`**, NOT `4`!',
        formulaLatex: 'a^* = \\arg\\max_{a \\in \\{1, 2, 3\\}} V(\\text{MIN}_a) = 2 \\qquad (\\text{utility } V = 4)',
        tinyExample:
          'Always re-read the final sentence of a Minimax NAT: "value at root?" $\\to 4$; "optimal action?" $\\to 2$.',
        prereqNodeIds: ['ai-minimax'],
      },
    ],
    takeaways: [
      'In a $2$-ply MAX-MIN tree, circle the **smallest** leaf in each action’s bracket first, then pick the bracket with the **largest** circled value.',
      'Never get lured by a huge leaf (like $9$ in `[6, 2, 9]`): an optimal MIN opponent always drags you down to the minimum of that branch ($2$).',
      'Check the final NAT question word before typing: **action label (`2`)** vs. **backed-up utility (`4`)** is a classic $1$-mark trap!',
    ],
  },

  // Q9: GATE DA 2025 · Q.43 (m10-c3-q4)
  'm10-c3-q4': {
    questionId: 'm10-c3-q4',
    questionBreakdown: [
      {
        piece: 'evaluated left-to-right using standard Alpha-Beta pruning ($v \\le \\alpha$ at MIN or $v \\ge \\beta$ at MAX)',
        meaning:
          'DFS finishes the **entire left child first** to lock in the root’s bound ($\\alpha$ or $\\beta$), then enters the right child and prunes its second leaf as soon as the first leaf meets or crosses that bound — **including equality**!',
        unpackNodeIds: ['ai-alphabeta', 'ai-minimax'],
      },
      {
        piece: '**Tree 1:** Root is MAX ... left MIN $[2, 5]$, right MIN $[x, 9]$',
        meaning:
          'Left MIN returns $\\min(2, 5) = 2$, locking Root MAX’s floor at $\\alpha = 2$. Right MIN receives $\\alpha = 2$, sees first leaf $x$, and prunes leaf $9$ iff $x \\le \\alpha$.',
        unpackNodeIds: ['ai-alphabeta', 'ai-game-tree'],
      },
      {
        piece: '**Tree 2:** Root is MIN ... left MAX $[2, 1]$, right MAX $[y, 0]$',
        meaning:
          'Left MAX returns $\\max(2, 1) = 2$, locking Root MIN’s ceiling at $\\beta = 2$. Right MAX receives $\\beta = 2$, sees first leaf $y$, and prunes leaf $0$ iff $y \\ge \\beta$.',
        unpackNodeIds: ['ai-alphabeta', 'ai-game-tree'],
      },
      {
        piece: 'For which intervals of $x$ and $y$ are leaf $9$ and leaf $0$ pruned?',
        meaning:
          'Watch open `(` vs. closed `[` brackets at the boundary $2$: standard Alpha-Beta prunes on **ties** ($x = 2$ and $y = 2$) too, so both intervals MUST be **closed** at $2$!',
        unpackNodeIds: ['ai-alphabeta'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the exact left-subtree bound passed to each right child ($\\alpha = 2$ in Tree 1, $\\beta = 2$ in Tree 2) and write the inclusive intervals of $x$ and $y$ that trigger immediate pruning of the second leaf.',
    requirements: [
      {
        id: 'm10-c3-q4-req-1',
        label: '1. Tree 1 (MAX Root → MIN Children): α-Cutoff Triggers for x ≤ 2',
        whatYouNeed:
          'Left MIN computes $\\min(2, 5) = 2$, setting Root MAX’s floor $\\alpha = 2$. When Right MIN sees $x$, its value is $v = x$. Since Right MIN can only shrink $v$ further (never raise it above $x$), whenever $x \\le 2$ Right MIN can never strictly beat MAX’s guaranteed $2$, so leaf $9$ is pruned!',
        formulaLatex: '\\alpha = \\min(2, 5) = 2 \\implies \\text{Right MIN prunes } 9 \\iff x \\le 2 \\iff x \\in (-\\infty, 2]',
        tinyExample:
          'Test boundary $x = 2$: Right MIN returns $\\min(2, 9) = 2$, which ties MAX’s already-secured $2$ — inspecting $9$ was completely unnecessary, so $x = 2$ DOES prune!',
        prereqNodeIds: ['ai-alphabeta', 'ai-minimax'],
      },
      {
        id: 'm10-c3-q4-req-2',
        label: '2. Tree 2 (MIN Root → MAX Children): β-Cutoff Triggers for y ≥ 2',
        whatYouNeed:
          'Left MAX computes $\\max(2, 1) = 2$, setting Root MIN’s ceiling $\\beta = 2$. When Right MAX sees $y$, its value is $v = y$. Since Right MAX can only push $v$ higher, whenever $y \\ge 2$ Right MAX can never strictly beat MIN’s guaranteed $2$, so leaf $0$ is pruned!',
        formulaLatex: '\\beta = \\max(2, 1) = 2 \\implies \\text{Right MAX prunes } 0 \\iff y \\ge 2 \\iff y \\in [2, \\infty)',
        tinyExample:
          'Test boundary $y = 2$: Right MAX returns $\\max(2, 0) = 2$, tying MIN’s already-secured $2$ — so leaf $0$ IS pruned at $y = 2$!',
        prereqNodeIds: ['ai-alphabeta', 'ai-minimax'],
      },
    ],
    takeaways: [
      'Always finish the **left subtree** first to freeze the parent bound ($\\alpha$ at a MAX root, $\\beta$ at a MIN root) before analyzing the right subtree.',
      'Standard Alpha-Beta cutoff inequalities are **INCLUSIVE** ($v \\le \\alpha$ at MIN, $v \\ge \\beta$ at MAX) — always choose **closed brackets** `]` / `[` at the boundary value!',
      'Direction sanity check: MIN prunes **small** values ($x \\le \\alpha$); MAX prunes **large** values ($y \\ge \\beta$).',
    ],
  },

  // =========================================================================
  // MODULE 11 · CH 1 — PROPOSITIONAL LOGIC (TAUTOLOGIES & ENTAILMENT)
  // =========================================================================

  // Q10: GATE DA 2024 · Q.29 Style (m11-c1-q3)
  'm11-c1-q3': {
    questionId: 'm11-c1-q3',
    questionBreakdown: [
      {
        piece: 'propositional logic formulas ... **tautologies**',
        meaning:
          'A formula over atoms $(p, q)$ is a **tautology** if it evaluates to **TRUE** in ALL $2^2 = 4$ possible truth assignments $(T,T), (T,F), (F,T), (F,F)$ — even ONE FALSE row disqualifies it!',
        unpackNodeIds: ['ai-tautology-sat', 'ai-prop-logic'],
      },
      {
        piece: '$A \\to B$ (outer implication in all 4 options)',
        meaning:
          'Every option has the form "if $A$, then $B$". An implication $A \\to B$ is **FALSE ONLY** when $A = T$ and $B = F$ — so testing tautology means trying to make $B = F$ and $A = T$ at the same time!',
        unpackNodeIds: ['ai-implication', 'ai-tautology-sat'],
      },
      {
        piece: '$(p \\to q) \\to (\\neg q \\to \\neg p)$ vs. $(p \\to q) \\to (q \\to p)$',
        meaning:
          'Option B links $p \\to q$ to its **Contrapositive** $\\neg q \\to \\neg p$ (100% equivalent!), whereas Option D links $p \\to q$ to its **Converse** $q \\to p$ (NOT equivalent — breaks when $p = F, q = T$!).',
        unpackNodeIds: ['ai-implication'],
      },
      {
        piece: '$((p \\to q) \\land \\neg q) \\to \\neg p$',
        meaning:
          '**Modus Tollens**: "if $p$ implies $q$, and $q$ is false, then $p$ must be false." Try to break it by setting $\\neg p = F$ ($p = T$) and $\\neg q = T$ ($q = F$).',
        unpackNodeIds: ['ai-implication', 'ai-prop-logic'],
      },
    ],
    whatWeAreSolvingFor:
      'Test all $4$ implication formulas to find EVERY one where no truth assignment of $(p, q)$ can make the left side TRUE and the right side FALSE simultaneously.',
    requirements: [
      {
        id: 'm11-c1-q3-req-1',
        label: '1. The 1-Row Consequent-Falsification Attack (Force B = F, Check A = T)',
        whatYouNeed:
          'Skip drawing four $4$-row tables! For each $A \\to B$, force the right-hand side $B = F$ first, propagate those values of $p, q$ into $A$, and see if $A$ can evaluate to $T$. If impossible $\\implies$ **tautology**; if $A = T$ succeeds $\\implies$ **NOT a tautology**!',
        formulaLatex: 'A \\to B \\text{ is a tautology} \\iff \\text{NO row has } (A = T \\text{ and } B = F)',
        tinyExample:
          'Option A $(p \\land q) \\to (p \\lor q)$: forcing $p \\lor q = F$ forces $p = F, q = F$, which makes $p \\land q = F$ (never $T \\to F$) $\\implies$ tautology!',
        prereqNodeIds: ['ai-tautology-sat', 'ai-implication'],
      },
      {
        id: 'm11-c1-q3-req-2',
        label: '2. Contrapositive (Valid) & Modus Tollens (Valid) vs. Converse Trap (Invalid)',
        whatYouNeed:
          'Using $X \\to Y \\equiv \\neg X \\lor Y$: Option B has $\\neg q \\to \\neg p \\equiv q \\lor \\neg p \\equiv p \\to q$ ($X \\to X \\equiv \\top$, valid!). Option C forcing $\\neg p = F$ ($p=T$) and $\\neg q = T$ ($q=F$) makes $p \\to q = F$ (valid!). Option D forcing $q \\to p = F$ picks $(p = F, q = T)$, where $(p \\to q) = (F \\to T) = T$, giving $T \\to F = F$ (**NOT a tautology**)!',
        formulaLatex: 'p \\to q \\equiv \\neg q \\to \\neg p \\qquad | \\qquad (p=F, q=T) \\implies (F \\to T) \\to (T \\to F) = F',
        tinyExample:
          'Vacuous truth $F \\to T = T$ is what catches Option D: at $(p = F, q = T)$, $p \\to q$ is TRUE while its converse $q \\to p$ is FALSE!',
        prereqNodeIds: ['ai-implication', 'ai-prop-logic'],
      },
    ],
    takeaways: [
      'Attack every implication tautology $A \\to B$ **backward**: force $B = F$ first, then test whether $A$ can still stay $T$.',
      'Lock in the big three tautology templates: **Weakening** $(p \\land q) \\to (p \\lor q)$, **Contrapositive** $(p \\to q) \\to (\\neg q \\to \\neg p)$, and **Modus Tollens** $((p \\to q) \\land \\neg q) \\to \\neg p$.',
      'Never confuse Contrapositive with Converse — the single row $(p = F, q = T)$ immediately kills $(p \\to q) \\to (q \\to p)$ because $F \\to T = T$.',
    ],
  },

  // Q11: GATE DA 2026 · Q.24 Style (m11-c1-q4)
  'm11-c1-q4': {
    questionId: 'm11-c1-q4',
    questionBreakdown: [
      {
        piece: '$X$ and $Y$ be two propositional logic sentences',
        meaning:
          'Two arbitrary compound formulas built from propositional atoms — each evaluates to $T$ or $F$ in every truth assignment (world).',
        unpackNodeIds: ['ai-prop-logic'],
      },
      {
        piece: '$X$ **entails** $Y$ ($X \\models Y$)',
        meaning:
          'The turnstile $\\models$ means **every single truth assignment making $X$ TRUE must also make $Y$ TRUE** — in set notation, $\\mathcal{M}(X) \\subseteq \\mathcal{M}(Y)$, so the bad pair $(X = T, Y = F)$ can **NEVER** happen!',
        unpackNodeIds: ['ai-entailment', 'set-notation'],
      },
      {
        piece: '$X \\to Y$ is valid / $X \\land \\neg Y$ is unsatisfiable / $Y \\to X$ is valid',
        meaning:
          'Compare all $4$ statements against the three surviving truth pairs $(X, Y) \\in \\{(T,T), (F,T), (F,F)\\}$ — and check whether entailment can be reversed ($Y \\to X$).',
        unpackNodeIds: ['ai-entailment', 'ai-tautology-sat', 'ai-implication'],
      },
    ],
    whatWeAreSolvingFor:
      'Use the exact definition of semantic entailment ($X \\models Y$, meaning $(X=T, Y=F)$ is impossible) to identify EVERY logically equivalent statement among the four options.',
    requirements: [
      {
        id: 'm11-c1-q4-req-1',
        label: '1. The Golden 3-Way Equivalence of Semantic Entailment',
        whatYouNeed:
          'Since $X \\models Y$ forbids $(X = T, Y = F)$ across all worlds, the only possible pairs $(X, Y)$ are $(T, T)$, $(F, T)$, and $(F, F)$. In all three cases, $X \\to Y$ is ALWAYS $T$ (**Option A: tautology**), $X \\land \\neg Y$ is ALWAYS $F$ (**Option B: unsatisfiable**), and every model of $X$ is a model of $Y$ (**Option C**)!',
        formulaLatex: 'X \\models Y \\iff \\mathcal{M}(X) \\subseteq \\mathcal{M}(Y) \\iff \\models (X \\to Y) \\iff (X \\land \\neg Y) \\equiv \\bot',
        tinyExample:
          'Check all $3$ surviving pairs for $X \\land \\neg Y$: $(T,T) \\to T \\land F = F$; $(F,T) \\to F \\land F = F$; $(F,F) \\to F \\land T = F$ — $0$ models!',
        prereqNodeIds: ['ai-entailment', 'ai-tautology-sat', 'ai-implication'],
      },
      {
        id: 'm11-c1-q4-req-2',
        label: '2. Entailment Is One-Way: Instant 2-Atom Counterexample Kills Y → X',
        whatYouNeed:
          'Subset containment $\\mathcal{M}(X) \\subseteq \\mathcal{M}(Y)$ does NOT force $\\mathcal{M}(Y) \\subseteq \\mathcal{M}(X)$. Pick $X = (P \\land Q)$ and $Y = P$: clearly $X \\models Y$, yet at $(P = T, Q = F)$, $Y \\to X$ evaluates to $T \\to F = F$ — immediately eliminating Option D!',
        formulaLatex: 'X = P \\land Q,\\; Y = P \\implies X \\models Y, \\text{ but at } (T, F):\\; Y \\to X = (T \\to F) = F',
        tinyExample:
          '"It is a square" entails "It is a rectangle", NOT the reverse ("rectangle $\\to$ square" fails!).',
        prereqNodeIds: ['ai-entailment', 'ai-implication'],
      },
    ],
    takeaways: [
      'Memorize the **Golden 3-Way Equivalence**: $X \\models Y \\iff \\mathcal{M}(X) \\subseteq \\mathcal{M}(Y) \\iff \\models (X \\to Y) \\iff (X \\land \\neg Y)$ is unsatisfiable.',
      'Whenever a question gives $X \\models Y$, plug the pocket test pair **$X = P \\land Q,\\; Y = P$** to verify every option in $5$ seconds!',
      'Do not assume $Y$ must be a tautology or that $Y \\to X$ holds — $Y$ only has to be TRUE inside the models of $X$.',
    ],
  },

  // =========================================================================
  // MODULE 11 · CH 2 — FIRST-ORDER LOGIC (TRANSLATION & VALIDITY)
  // =========================================================================

  // Q12: GATE DA 2024 · Q.54 Style (m11-c2-q3)
  'm11-c2-q3': {
    questionId: 'm11-c2-q3',
    questionBreakdown: [
      {
        piece: '$B(x)$ = "$x$ is a ball", $R(x)$ = "$x$ is round", $U(x)$ = "$x$ is used in rugby"',
        meaning:
          'Three predicates over a universe of all objects (balls AND non-balls like tables!). For any object $x$, each predicate is $T$ or $F$.',
        unpackNodeIds: ['ai-fol-predicates'],
      },
      {
        piece: '*"All balls are round except balls used in rugby"*',
        meaning:
          '"All ... except ..." enforces **TWO** rules on balls simultaneously: (1) non-rugby balls ($B \\land \\neg U$) MUST be round ($R$), AND (2) rugby balls ($B \\land U$) MUST NOT be round ($\\neg R$), while non-balls ($\\neg B$) stay completely unconstrained!',
        unpackNodeIds: ['ai-fol-quantifiers', 'ai-implication'],
      },
      {
        piece: '$\\forall x\\,\\big((B(x) \\land \\neg U(x)) \\to R(x)\\big) \\land \\forall x\\,\\big((B(x) \\land U(x)) \\to \\neg R(x)\\big)$',
        meaning:
          'Option A writes those exact two rules with universal quantifiers guarded by $\\to$. Option B merges them under one $\\forall x$ and pulls $B(x)$ out front via Exportation!',
        unpackNodeIds: ['ai-fol-quantifiers', 'ai-implication'],
      },
      {
        piece: '$\\forall x\\,(B(x) \\land \\neg U(x) \\land R(x))$ vs. $\\forall x\\,((B(x) \\land R(x)) \\to \\neg U(x))$',
        meaning:
          'Option C wrongly uses $\\land$ instead of $\\to$ after $\\forall x$ (breaking on any non-ball!), while Option D only says "no round ball is a rugby ball" — forgetting to force non-rugby balls to be round!',
        unpackNodeIds: ['ai-fol-quantifiers', 'ai-implication'],
      },
    ],
    whatWeAreSolvingFor:
      'Find EVERY FOL formula that enforces BOTH halves of "except" on balls (non-rugby balls are round AND rugby balls are not round) while staying vacuously TRUE on non-balls.',
    requirements: [
      {
        id: 'm11-c2-q3-req-1',
        label: '1. Two-Sided "Except" Rule + Universal Guard (∀x Uses →, Never ∧)',
        whatYouNeed:
          'Splitting all objects $x$ into three buckets: non-rugby balls require $(B(x) \\land \\neg U(x)) \\to R(x)$, rugby balls require $(B(x) \\land U(x)) \\to \\neg R(x)$, and non-balls ($B(x)=F$) make both implications vacuously TRUE. Conjoining both gives **Option A**.',
        formulaLatex: '\\forall x\\,\\big((B(x) \\land \\neg U(x)) \\to R(x)\\big) \\;\\land\\; \\forall x\\,\\big((B(x) \\land U(x)) \\to \\neg R(x)\\big)',
        tinyExample:
          'A wooden table has $B(t) = F$: Option A gives $(F \\to R) \\land (F \\to \\neg R) = T$, while Option C gives $F \\land \\dots = F$ (kills C!).',
        prereqNodeIds: ['ai-fol-quantifiers', 'ai-implication', 'ai-fol-predicates'],
      },
      {
        id: 'm11-c2-q3-req-2',
        label: '2. Prove Option B ≡ Option A via ∀-Distribution & Exportation',
        whatYouNeed:
          'Because $\\forall x$ distributes over $\\land$, merge the two quantifiers; then apply **Exportation** $(P \\land Q) \\to S \\equiv P \\to (Q \\to S)$ to pull $B(x)$ out, and factor $(B \\to X) \\land (B \\to Y) \\equiv B \\to (X \\land Y)$ — producing **Option B** identically!',
        formulaLatex: '((B \\land \\neg U) \\to R) \\land ((B \\land U) \\to \\neg R) \\;\\equiv\\; B \\to \\big((\\neg U \\to R) \\land (U \\to \\neg R)\\big)',
        tinyExample:
          'Notice $(\\neg U \\to R) \\land (U \\to \\neg R) \\equiv (R \\leftrightarrow \\neg U)$: for every ball, being round is the exact opposite of being a rugby ball!',
        prereqNodeIds: ['ai-implication', 'ai-fol-quantifiers'],
      },
      {
        id: 'm11-c2-q3-req-3',
        label: '3. The 1-Object "Square Football" Countermodel Kills Option D',
        whatYouNeed:
          'In Option D, $(B \\land R) \\to \\neg U \\equiv \\neg B \\lor \\neg R \\lor \\neg U \\equiv (B \\land U) \\to \\neg R$ — it only encodes the rugby-ball half! Test a **square football** ($B = T, U = F, R = F$): the English sentence is **FALSE**, yet Option D evaluates $(T \\land F) \\to T = T$!',
        formulaLatex: '(B \\land R) \\to \\neg U \\;\\equiv\\; (B \\land U) \\to \\neg R \\qquad (\\text{drops } (B \\land \\neg U) \\to R!)',
        tinyExample:
          'Check $3$ probe objects on every option: table ($B=F \\to T$), square football ($B=T, U=F, R=F \\to F$), round rugby ball ($B=T, U=T, R=T \\to F$). Only A and B match all $3$!',
        prereqNodeIds: ['ai-implication', 'ai-fol-predicates'],
      },
    ],
    takeaways: [
      'In FOL, *"All $B$ are $R$"* ALWAYS uses **$\\forall x\\,(B(x) \\to \\dots)$** — any option writing $\\forall x\\,(B(x) \\land \\dots)$ is instantly killed by a single non-$B$ object!',
      '*"All $B$ are $R$ except $U$"* is **two-sided**: non-$U$ balls MUST be $R$ AND $U$ balls MUST be $\\neg R$ (i.e., $B(x) \\to (R(x) \\leftrightarrow \\neg U(x))$).',
      'Remember **Exportation** $(A \\land B) \\to C \\equiv A \\to (B \\to C)$ and $\\forall$-distribution over $\\land$ — GATE MSQs routinely put two algebraically equivalent forms in A and B!',
    ],
  },

  // Q13: GATE DA 2026 · Q.48 Style (m11-c2-q4)
  'm11-c2-q4': {
    questionId: 'm11-c2-q4',
    questionBreakdown: [
      {
        piece: 'Which of the following FOL formulas are **NOT valid**',
        meaning:
          'Watch the negative polarity! A formula is **NOT valid** if you can build **at least ONE** non-empty domain $D \\neq \\emptyset$ and predicate interpretation where it evaluates to **FALSE**.',
        unpackNodeIds: ['ai-fol-validity', 'ai-fol-predicates'],
      },
      {
        piece: '$(\\exists x\\, P(x)) \\to (\\forall x\\, P(x))$ vs. $\\exists x\\,(P(x) \\to \\forall y\\, P(y))$',
        meaning:
          'Compare the parentheses carefully! Option A says "if SOME element has $P$, then ALL elements have $P$" (clearly false when $D = \\{a, b\\}$!). Option B wraps $\\exists x$ around the **entire** arrow — the famous **Drinker’s Paradox**, which IS valid!',
        unpackNodeIds: ['ai-fol-validity', 'ai-fol-quantifiers', 'ai-implication'],
      },
      {
        piece: '$\\big(\\forall x\\,(P(x) \\lor Q(x))\\big) \\to \\big((\\forall x\\, P(x)) \\lor (\\forall x\\, Q(x))\\big)$',
        meaning:
          'Tests whether $\\forall x$ distributes over $\\lor$: "if every object is $P$ or $Q$, must either ALL objects be $P$ or ALL objects be $Q$?" (NO — one can be $P$ and another can be $Q$!).',
        unpackNodeIds: ['ai-fol-quantifiers', 'ai-fol-validity'],
      },
      {
        piece: '$(\\forall x\\, P(x)) \\to (\\exists x\\, P(x))$',
        meaning:
          '"If EVERY element in $D$ satisfies $P$, then AT LEAST ONE element in $D$ satisfies $P$." Because standard FOL domains are **non-empty** ($D \\neq \\emptyset$), this is ALWAYS valid!',
        unpackNodeIds: ['ai-fol-validity', 'ai-fol-predicates'],
      },
    ],
    whatWeAreSolvingFor:
      'Build a tiny $2$-element non-empty countermodel $D = \\{a, b\\}$ to catch every **NOT valid** formula, while verifying which formulas hold across ALL non-empty domains.',
    requirements: [
      {
        id: 'm11-c2-q4-req-1',
        label: '1. One 2-Element Countermodel D = {a, b} Proves Options A and C Are NOT Valid',
        whatYouNeed:
          'Set $D = \\{a, b\\}$ with $P(a) = T, P(b) = F$ and $Q(a) = F, Q(b) = T$. In **Option A**, $\\exists x\\,P(x) = T$ (via $a$) while $\\forall x\\,P(x) = F$ (via $b$) $\\implies T \\to F = F$ (**NOT valid**). In **Option C**, $P(x) \\lor Q(x) = T$ for both $a$ and $b$, yet $\\forall x\\,P(x) = F$ and $\\forall x\\,Q(x) = F \\implies T \\to F = F$ (**NOT valid**)!',
        formulaLatex: 'D = \\{a, b\\},\\; P = \\{a\\},\\; Q = \\{b\\} \\implies \\text{Option A} = F \\;\\text{ and }\\; \\text{Option C} = F',
        tinyExample:
          'Think of $D = \\{\\text{cat},\\; \\text{dog}\\}$ with $P$ = cat, $Q$ = dog: every pet is a cat or dog, yet NOT all pets are cats and NOT all pets are dogs!',
        prereqNodeIds: ['ai-fol-validity', 'ai-fol-quantifiers', 'ai-fol-predicates'],
      },
      {
        id: 'm11-c2-q4-req-2',
        label: '2. Why Option D Is Valid (Non-Empty Domain) & Option B Is Valid (Drinker’s Paradox)',
        whatYouNeed:
          'For **Option D**: since $D \\neq \\emptyset$, pick any $d_0 \\in D$; if $\\forall x\\,P(x) = T$ then $P(d_0) = T$, witnessing $\\exists x\\,P(x) = T$ (**valid**). For **Option B**: rewrite $\\exists x\\,(\\neg P(x) \\lor \\forall y\\,P(y)) \\equiv (\\exists x\\,\\neg P(x)) \\lor (\\forall y\\,P(y)) \\equiv \\neg(\\forall x\\,P(x)) \\lor (\\forall x\\,P(x)) \\equiv \\top$ (**valid** — if not everyone has $P$, pick an $x_0$ with $P(x_0) = F$ so $F \\to F = T$!).',
        formulaLatex: '\\exists x\\,(P(x) \\to \\forall y\\, P(y)) \\;\\equiv\\; (\\exists x\\,\\neg P(x)) \\lor (\\forall y\\, P(y)) \\;\\equiv\\; \\neg(\\forall x\\,P(x)) \\lor (\\forall x\\,P(x)) \\;\\equiv\\; \\top',
        tinyExample:
          'On $D = \\{a, b\\}$ with $P(a)=T, P(b)=F$: pick $x = b$! Then $P(b) \\to \\forall y\\,P(y)$ becomes $F \\to F = T$ — Option B survives every countermodel!',
        prereqNodeIds: ['ai-fol-validity', 'ai-fol-quantifiers', 'ai-implication'],
      },
    ],
    takeaways: [
      'Never test FOL validity on a $1$-element domain (where $\\forall$ and $\\exists$ collapse!). Always reach for **$D = \\{a, b\\}$ with $P = \\{a\\}, Q = \\{b\\}$** first.',
      'Check quantifier parentheses and scope: $(\\exists x\\,P(x)) \\to \\forall x\\,P(x)$ is **invalid**, whereas $\\exists x\\,(P(x) \\to \\forall y\\,P(y))$ is **valid** (Drinker’s Paradox via vacuous truth $F \\to F = T$).',
      'Lock in distribution + non-emptiness: $\\forall$ distributes over $\\land$ (NOT $\\lor$), $\\exists$ distributes over $\\lor$ (NOT $\\land$), and $D \\neq \\emptyset$ always makes $(\\forall x\\,P(x)) \\to (\\exists x\\,P(x))$ valid.',
    ],
  },
}
