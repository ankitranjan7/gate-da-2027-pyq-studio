import type { LeanPrereqNode } from '../types'

/**
 * Graphs, AI Search & Logic recursive prerequisite graph (bottom-up down to Level 0).
 * Every node is concise (exact definition + rules/formula + 1 tiny example, zero fluff)
 * and links to deeper nodes until Level 0 (needs nothing prior).
 */
export const AI_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'ai-graph-basic': {
    id: 'ai-graph-basic',
    level: 0,
    title: 'Graph G = (V, E), Paths & Adjacency List',
    symbol: '$G = (V, E),\\; \\text{Adj}[u]$',
    definition:
      'A **graph** $G = (V, E)$ is a collection of dots called **vertices** ($V$) joined by links called **edges** ($E$). In an **undirected** graph, edge $(u, v)$ works both ways; in a **directed** graph, arrow $(u, v)$ goes strictly from $u$ to $v$. Each vertex $u$ stores its outgoing neighbors in a list $\\text{Adj}[u]$.',
    formulaOrRules: [
      '**Unweighted path length** = number of edges (hops) along the path. **Weighted path cost** = sum of edge weights along the path.',
      '**Adjacency list order matters for DFS:** If $\\text{Adj}[u] = [w_1, w_2, \\dots]$, traversal tries $w_1$ before $w_2$.',
      'Counting vertices: $V = \\{0, 1, \\dots, n\\}$ has **$n + 1$** vertices (do not forget vertex $0$!).',
    ],
    miniExample:
      'For $V = \\{0, 1, 2\\}$ with undirected edges $(0,1), (0,2)$ and decreasing adjacency lists: $\\text{Adj}[0] = [2, 1]$, so node $0$ tries neighbor $2$ first.',
    dependsOn: [],
  },

  'ai-state-space': {
    id: 'ai-state-space',
    level: 0,
    title: 'Search State Space, Frontier (OPEN) & Goal',
    symbol: '$S,\\; G,\\; c(n, n\'),\\; g(n)$',
    definition:
      'A **search problem** models finding a path from a **start state** $S$ to a **goal state** $G$ by expanding nodes step by step. The **frontier (OPEN)** holds discovered nodes waiting to be expanded; the **explored set (CLOSED)** tracks nodes already popped and expanded.',
    formulaOrRules: [
      '**Step cost $c(n, n\') \\ge 0$:** cost of taking one directed edge from parent $n$ to child $n\'$.',
      '**Path cost $g(n)$:** exact accumulated cost from $S$ to $n$ along the current best path ($g(S) = 0$, $g(n\') = g(n) + c(n, n\')$).',
      '**Expand (Pop) vs. Generate (Push):** Putting $n\'$ into OPEN only *discovers* it; popping $n\'$ from OPEN *expands* it and checks its children.',
    ],
    miniExample:
      'With $S \\to A\\;(1)$ and $A \\to C\\;(3)$, $g(S) = 0$, $g(A) = 1$, and $g(C) = 1 + 3 = 4$.',
    dependsOn: [],
  },

  'ai-game-tree': {
    id: 'ai-game-tree',
    level: 0,
    title: 'Two-Player Zero-Sum Game Tree & Ply',
    symbol: '$\\text{MAX},\\; \\text{MIN},\\; \\text{Ply}$',
    definition:
      'A **two-player zero-sum game tree** models deterministic turn-taking games between **MAX** (who tries to make the final score as **high** as possible) and **MIN** (who tries to make the exact same score as **low** as possible). One **ply** is a single move by one player.',
    formulaOrRules: [
      '**Alternating levels:** A $2$-ply tree has $2$ moves total — e.g., Root = MAX (Ply $0$) $\\to$ MIN (Ply $1$) $\\to$ terminal leaf scores.',
      '**Leaf (terminal) utilities** are always written from **MAX’s perspective**: big numbers favor MAX; small numbers favor MIN.',
      '**Optimal adversary:** MAX always assumes MIN will pick the smallest value available in any subtree MAX hands over.',
    ],
    miniExample:
      'If MAX chooses an action leading to a MIN node with leaves $[6, 2, 9]$, MIN will pick $2$ — NOT $9$!',
    dependsOn: [],
  },

  'ai-prop-logic': {
    id: 'ai-prop-logic',
    level: 0,
    title: 'Propositions, Truth Worlds & Connectives',
    symbol: '$p, q,\\; \\neg,\\; \\land,\\; \\lor$',
    definition:
      'A **proposition** ($p, q, \\dots$) is a declarative statement that is strictly either **TRUE ($T$)** or **FALSE ($F$)**. A **truth assignment (world)** picks $T$ or $F$ for every atom ($n$ atoms give $2^n$ possible worlds).',
    formulaOrRules: [
      '$\\neg p$ (NOT): flips $T \\leftrightarrow F$.',
      '$p \\land q$ (AND): TRUE **only** when BOTH $p = T$ and $q = T$.',
      '$p \\lor q$ (OR): FALSE **only** when BOTH $p = F$ and $q = F$.',
      '**De Morgan’s Laws:** $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$ and $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$.',
    ],
    miniExample:
      'Over $2$ atoms $(p, q)$, there are $2^2 = 4$ worlds: $(T,T), (T,F), (F,T), (F,F)$. At $(F, T)$, $p \\land q = F$ while $p \\lor q = T$.',
    dependsOn: [],
  },

  'ai-fol-predicates': {
    id: 'ai-fol-predicates',
    level: 0,
    title: 'FOL Domain, Predicates P(x) & Interpretations',
    symbol: '$D \\neq \\emptyset,\\; P(x),\\; Q(x)$',
    definition:
      'First-Order Logic (FOL) talks about **objects** living inside a **non-empty domain** $D$ ($D \\neq \\emptyset$). A **predicate** $P(x)$ is a property that returns TRUE or FALSE when you plug in a concrete object $x \\in D$.',
    formulaOrRules: [
      '**Non-empty domain rule:** Every standard FOL interpretation MUST have at least one object in $D$ ($|D| \\ge 1$).',
      '**Interpretation (Model):** Picks a concrete set $D$ and specifies for every element $a \\in D$ whether $P(a)$ is $T$ or $F$.',
      'Think of a predicate $P(x)$ simply as the subset of objects in $D$ that have property $P$.',
    ],
    miniExample:
      'On domain $D = \\{\\text{football},\\; \\text{rugby ball},\\; \\text{table}\\}$ with $B(x)$ = "ball", $B(\\text{football}) = T$, $B(\\text{rugby ball}) = T$, and $B(\\text{table}) = F$.',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
  'ai-bfs-dfs': {
    id: 'ai-bfs-dfs',
    level: 1,
    title: 'BFS (Queue) vs. DFS (Recursion Stack)',
    symbol: '$\\text{BFS}(G, s),\\; \\text{DFS}(G, s)$',
    definition:
      '**BFS** uses a FIFO queue to explore nodes **layer by layer** in increasing hop count from $s$. **DFS** uses recursion (a LIFO stack) to dive immediately into the **first unvisited neighbor** in $\\text{Adj}[u]$ until hitting a dead end, then backtracks.',
    formulaOrRules: [
      '**Identical reachable set:** Starting from $u$, $\\text{DFS}(G, u)$ and $\\text{BFS}(G, u)$ ALWAYS visit the **exact same set of reachable vertices** — only their *visit order* differs.',
      '**DFS commitment rule:** At node $u$, DFS recurses into the *first* unvisited vertex in $\\text{Adj}[u]$ and does not look at the next entry of $\\text{Adj}[u]$ until that entire branch finishes.',
      '**Runtime:** Both run in $\\Theta(|V| + |E|)$ on adjacency lists ($\\Theta(|V|^2)$ on an adjacency matrix).',
    ],
    miniExample:
      'With $u \\to a \\to v$ and $u \\to w$ ($\\text{Adj}[u] = [a, w]$), DFS visits $u, a, v, w$ ($v$ before $w$), while BFS visits $u, a, w, v$ ($w$ before $v$).',
    dependsOn: ['ai-graph-basic'],
  },

  'ai-unweighted-shortest': {
    id: 'ai-unweighted-shortest',
    level: 1,
    title: 'Unweighted Shortest Path δ(u, v) & Shortcut Rule',
    symbol: '$\\delta(s, t),\\; \\delta(s, v) \\le \\delta(s, u) + 1$',
    definition:
      'In an unweighted graph, the shortest-path distance $\\delta(s, t)$ is the **minimum number of edges** on any path from $s$ to $t$ (computed exactly by BFS layers from $s$).',
    formulaOrRules: [
      '**Triangle / Shortcut Inequality:** Every edge $(u, v) \\in E$ must obey $\\delta(s, v) \\le \\delta(s, u) + 1$ (no edge can jump $2$ or more BFS layers ahead!).',
      '**Forbidden Edge Test:** If $\\delta(s, t) = 3$ is locked in, any edge $(x, y)$ that creates a $2$-hop walk $s\\!-\\!x\\!-\\!t$ or $s\\!-\\!y\\!-\\!t$ (length $2 < 3$) **CANNOT exist** in $G$.',
      '**Witness Rule:** To confirm an edge IS allowed, add it to the known edges and verify via BFS that all required shortest-path distances remain exact.',
    ],
    miniExample:
      'If $a\\!-\\!b\\!-\\!c\\!-\\!d$ is a shortest path ($\\delta(a, d) = 3$), edge $(b, d)$ is forbidden because $a\\!-\\!b\\!-\\!d$ would have length $2 < 3$.',
    dependsOn: ['ai-graph-basic', 'ai-bfs-dfs'],
  },

  'ai-reversed-graph': {
    id: 'ai-reversed-graph',
    level: 1,
    title: 'Reversed Directed Graph Gᴿ & Reachability Duality',
    symbol: '$G^R = (V, E^R),\\; (y, x) \\in E^R \\iff (x, y) \\in E$',
    definition:
      'The **reversed (transpose) graph** $G^R$ keeps the exact same vertices $V$ as a directed graph $G$ but **flips every directed arrow backward**.',
    formulaOrRules: [
      '**Path-Reversal Bijection:** A directed path $u = w_0 \\to w_1 \\to \\dots \\to w_k = v$ exists in $G$ **if and only if** the reversed path $v = w_k \\to \\dots \\to w_1 \\to w_0 = u$ exists in $G^R$.',
      '**Source–Target Swap:** Asking "can $u$ reach $v$ in $G$?" ($u \\leadsto_G v$) is 100% equivalent to asking "can $v$ reach $u$ in $G^R$?" ($v \\leadsto_{G^R} u$).',
      '**DFS/BFS Interchangeability:** $v \\in \\text{DFS}(G, u) \\iff u \\leadsto_G v \\iff v \\leadsto_{G^R} u \\iff u \\in \\text{BFS}(G^R, v)$.',
    ],
    miniExample:
      'For the single edge $G: u \\to v$, we have $G^R: v \\to u$. So $\\text{DFS}(G, u) = \\{u, v\\}$ reaches $v$, and $\\text{BFS}(G^R, v) = \\{v, u\\}$ reaches $u$ (whereas $\\text{BFS}(G^R, u) = \\{u\\}$ does NOT reach $v$!).',
    dependsOn: ['ai-graph-basic', 'ai-bfs-dfs'],
  },

  'ai-uninformed-vs-informed': {
    id: 'ai-uninformed-vs-informed',
    level: 1,
    title: 'Uninformed (Blind) vs. Informed (Heuristic) Search',
    symbol: '$g(n),\\; d(n) \\text{ vs. } h(n)$',
    definition:
      '**Uninformed (blind) search** explores using only generic graph structure — depth $d(n)$, queue/stack order, or actual cost $g(n)$ — with **no** hint about how close a node is to the goal. **Informed (heuristic) search** uses a domain-specific estimate $h(n)$ of remaining distance to the goal.',
    formulaOrRules: [
      '**Uninformed (Blind) family:** BFS, DFS, Depth-Limited Search (DLS), Iterative Deepening DFS (IDDFS), Uniform Cost Search (UCS, uses $g(n)$ only), Bidirectional Search.',
      '**Informed (Heuristic) family:** Greedy Best-First Search ($f = h$), **$A^*$ Search ($f = g + h$)**, $\\text{IDA}^*$, RBFS.',
      '**Classic trap:** A fixed depth cutoff $\\ell$ in DLS and exact path cost $g(n)$ in UCS are **NOT** heuristics — both DLS and UCS are uninformed!',
    ],
    miniExample:
      'BFS expands by hop depth $d(n)$ (blind); DLS cuts off DFS at depth $\\ell$ (blind); $A^*$ ranks nodes by $f(n) = g(n) + h(n)$ (**informed**).',
    dependsOn: ['ai-state-space', 'ai-bfs-dfs'],
  },

  'ai-heuristic-admissible': {
    id: 'ai-heuristic-admissible',
    level: 1,
    title: 'Admissible Heuristic (0 ≤ h(n) ≤ h*(n))',
    symbol: '$0 \\le h(n) \\le h^*(n)$',
    definition:
      'Let $h^*(n)$ be the **true optimal (cheapest) remaining cost** from state $n$ to a goal. A heuristic $h(n)$ is **admissible** if it is non-negative and **never overestimates** $h^*(n)$ for any state $n$.',
    formulaOrRules: [
      '**Exact condition:** $0 \\le h(n) \\le h^*(n)$ for EVERY state $n$ (forcing $h(G) = 0$ at any goal $G$, since $h^*(G) = 0$).',
      '**Always-admissible combinators** of admissible $h_1, h_2$: $\\min(h_1, h_2)$, $\\max(h_1, h_2)$, any convex average $\\lambda h_1 + (1-\\lambda) h_2$, and **$|h_1 - h_2|$** (since $0 \\le |a - b| \\le \\max(a, b) \\le h^*$).',
      '**Unsafe combinators:** $h_1 + h_2$, $h_1 \\cdot h_2$, and $2h_1 - h_2$ can exceed $h^*$ (or go negative) — test with $h^* = 3$!',
    ],
    miniExample:
      'If $h^*(n) = 3$, and $h_1(n) = 2, h_2(n) = 2$: $|h_1 - h_2| = 0 \\le 3$ (safe!), whereas $h_1 + h_2 = 4 > 3$ and $h_1 \\cdot h_2 = 4 > 3$ (both overestimate!).',
    dependsOn: ['ai-state-space', 'ai-uninformed-vs-informed'],
  },

  'ai-minimax': {
    id: 'ai-minimax',
    level: 1,
    title: 'Minimax Value & Optimal Action (argmax min)',
    symbol: '$V(\\text{MAX}) = \\max,\\; V(\\text{MIN}) = \\min$',
    definition:
      '**Minimax** evaluates a game tree bottom-up assuming both players play optimally: every **MIN** node takes the **minimum** of its children’s values, and every **MAX** node takes the **maximum** of its children’s values.',
    formulaOrRules: [
      '**2-ply recurrence:** Under each MAX action $a$, MIN forces score $V(\\text{MIN}_a) = \\min_{s \\in \\text{leaves}(a)} s$, so Root MAX achieves $V(\\text{Root}) = \\max_a V(\\text{MIN}_a)$.',
      '**Value vs. Action trap:** $V(\\text{Root}) = \\max_a V(\\text{MIN}_a)$ is the **backed-up score**; the optimal move is the **action label** $a^* = \\arg\\max_a V(\\text{MIN}_a)$!',
      'Minimax never averages leaves (averaging is Expectiminimax for random chance nodes).',
    ],
    miniExample:
      'Action 1 gives $[6, 2, 9] \\to \\min = 2$; Action 2 gives $[5, 8, 4] \\to \\min = 4$. MAX’s optimal utility is $4$, achieved by **Action 2**.',
    dependsOn: ['ai-game-tree'],
  },

  'ai-implication': {
    id: 'ai-implication',
    level: 1,
    title: 'Material Implication (p → q), Contrapositive & Exportation',
    symbol: '$p \\to q \\equiv \\neg p \\lor q \\equiv \\neg q \\to \\neg p$',
    definition:
      'The **material implication** $p \\to q$ ("if $p$, then $q$") is a one-way promise that is **FALSE in only ONE row**: when $p = T$ and $q = F$. Whenever $p = F$, $p \\to q$ is **vacuously TRUE**.',
    formulaOrRules: [
      '**Universal Rewrite:** $p \\to q \\equiv \\neg p \\lor q$ (also $\\neg(p \\to q) \\equiv p \\land \\neg q$).',
      '**Contrapositive (EQUIVALENT):** $p \\to q \\equiv \\neg q \\to \\neg p$. **Converse (NOT equivalent!):** $q \\to p$ fails at $(p=F, q=T)$ where $p \\to q$ is TRUE!',
      '**Exportation Law:** $(A \\land B) \\to C \\equiv A \\to (B \\to C)$, and $(A \\to B_1) \\land (A \\to B_2) \\equiv A \\to (B_1 \\land B_2)$.',
    ],
    miniExample:
      'At $(p = F, q = T)$: $p \\to q = (F \\to T) = T$, while its converse $q \\to p = (T \\to F) = F$ — proving $(p \\to q) \\not\\equiv (q \\to p)$.',
    dependsOn: ['ai-prop-logic'],
  },

  'ai-tautology-sat': {
    id: 'ai-tautology-sat',
    level: 1,
    title: 'Tautology (Valid), Satisfiable & Unsatisfiable',
    symbol: '$\\models \\Phi,\\; \\top,\\; \\bot$',
    definition:
      'Every propositional formula falls into one of three truth-table buckets: **Tautology / Valid** (TRUE in ALL $2^n$ rows), **Satisfiable** (TRUE in at least $1$ row), or **Unsatisfiable / Contradiction** (FALSE in ALL $2^n$ rows, written $\\bot$).',
    formulaOrRules: [
      '**1-Row Falsification Attack for $A \\to B$:** To test if $A \\to B$ is a tautology, try to make the **right side $B = F$** and check whether the **left side $A$ can still be $T$**.',
      'If $A = T, B = F$ is impossible $\\implies$ **tautology**! If even ONE assignment gives $A = T, B = F \\implies$ **NOT a tautology**!',
      '**Duality:** $\\Phi$ is a tautology $\\iff \\neg\\Phi$ is unsatisfiable.',
    ],
    miniExample:
      'Check $((p \\to q) \\land \\neg q) \\to \\neg p$: forcing $\\neg p = F$ gives $p = T$; forcing $\\neg q = T$ gives $q = F$; then $p \\to q = (T \\to F) = F$, so $T \\to F$ is impossible $\\implies$ tautology!',
    dependsOn: ['ai-prop-logic', 'ai-implication'],
  },

  'ai-fol-quantifiers': {
    id: 'ai-fol-quantifiers',
    level: 1,
    title: 'Universal (∀) & Existential (∃) Quantifiers',
    symbol: '$\\forall x\\, \\Phi(x),\\; \\exists x\\, \\Phi(x)$',
    definition:
      '$\\forall x\\, \\Phi(x)$ ("for **ALL** $x$ in $D$") requires $\\Phi(x)$ to be TRUE for **every single object** in $D$. $\\exists x\\, \\Phi(x)$ ("there **EXISTS** an $x$ in $D$") requires $\\Phi(x)$ to be TRUE for **at least one object** in $D$.',
    formulaOrRules: [
      '**Golden Guard Rule ("All $B$ are $R$"):** ALWAYS pair $\\forall x$ with **$B(x) \\to R(x)$** — NEVER $\\forall x\\,(B(x) \\land R(x))$ (which wrongly forces every non-$B$ object in the universe to be a $B$!).',
      '**Distribution Laws:** $\\forall x$ distributes over **$\\land$** ($\\forall x\\,(P \\land Q) \\equiv (\\forall x\\,P) \\land (\\forall x\\,Q)$), NOT over $\\lor$! Symmetrically, $\\exists x$ distributes over **$\\lor$**, NOT over $\\land$.',
      '**Quantifier Negation:** $\\neg\\forall x\\,P(x) \\equiv \\exists x\\,\\neg P(x)$ and $\\neg\\exists x\\,P(x) \\equiv \\forall x\\,\\neg P(x)$.',
    ],
    miniExample:
      'On $D = \\{\\text{apple},\\; \\text{car}\\}$, "All apples are red" is $\\forall x\\,(A(x) \\to R(x))$ (vacuously TRUE for `car` since $A(\\text{car}) = F$), NOT $\\forall x\\,(A(x) \\land R(x))$ (FALSE because `car` is not an apple!).',
    dependsOn: ['ai-fol-predicates', 'ai-implication'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED EXAM ENGINES
  // =========================================================================
  'ai-astar': {
    id: 'ai-astar',
    level: 2,
    title: 'A* Search: f(n) = g(n) + h(n) & Goal-on-Pop',
    symbol: '$f(n) = g(n) + h(n)$',
    definition:
      '**$A^*$ Search** is an informed best-first search that pops from the min-priority queue OPEN the node minimizing $f(n) = g(n) + h(n)$ — the exact path cost so far $g(n)$ plus the heuristic estimate $h(n)$ to the goal.',
    formulaOrRules: [
      '**Child score update:** When expanding $u \\to v$ with edge weight $w$, set $g_{\\text{new}}(v) = g(u) + w$ and $f_{\\text{new}}(v) = g_{\\text{new}}(v) + h(v)$ (NEVER carry $h(u)$ into $g(v)$!). If $v$ is already in OPEN with a higher $g$, relax (update) it to the lower $f$.',
      '**Goal-on-POP Rule (Critical!):** NEVER stop when goal $G$ is first *pushed* into OPEN! Keep popping until $G$ wins the minimum $f$-value and is **popped** from OPEN — otherwise you miss cheaper routes discovered later.',
      '**Optimality:** With an admissible heuristic ($0 \\le h \\le h^*$), stopping on goal-pop guarantees an optimal solution path.',
    ],
    miniExample:
      'If $A$ pushes $G$ at $f(G) = 9$ and $C$ at $f(C) = 6$, $A^*$ pops $C(6)$ next, finds $C \\to G$ updating $G$ down to $f(G) = 6$, and only then pops $G(6)$.',
    dependsOn: ['ai-heuristic-admissible', 'ai-state-space'],
  },

  'ai-alphabeta': {
    id: 'ai-alphabeta',
    level: 2,
    title: 'Alpha-Beta Pruning (α Floor, β Ceiling & Cutoffs)',
    symbol: '$\\alpha \\text{ (MAX best)},\\; \\beta \\text{ (MIN best)},\\; v \\le \\alpha,\\; v \\ge \\beta$',
    definition:
      '**Alpha-Beta pruning** speeds up left-to-right Minimax DFS without changing the root value by passing a live window $[\\alpha, \\beta]$ down the tree: **$\\alpha$** is MAX’s **highest-value** guaranteed choice found so far ($-\\infty$ initially), and **$\\beta$** is MIN’s **lowest-value** guaranteed choice found so far ($+\\infty$ initially).',
    formulaOrRules: [
      '**At a MAX node:** update $v = \\max(v, \\text{child})$, raise $\\alpha = \\max(\\alpha, v)$, and **prune remaining children iff $v \\ge \\beta$** ($\\beta$-cutoff).',
      '**At a MIN node:** update $v = \\min(v, \\text{child})$, lower $\\beta = \\min(\\beta, v)$, and **prune remaining children iff $v \\le \\alpha$** ($\\alpha$-cutoff).',
      '**Equality ALWAYS prunes:** Standard Alpha-Beta uses inclusive $\\le$ and $\\ge$ (closed brackets $(-\\infty, \\alpha]$ and $[\\beta, \\infty)$), because tying an already-guaranteed value cannot strictly improve the parent’s choice!',
    ],
    miniExample:
      'Root MAX finishes Left MIN $= 2$ (setting $\\alpha = 2$) and enters Right MIN $[x, 9]$. Seeing $x \\le 2$ means Right MIN will return $\\le 2 \\le \\alpha$, so leaf $9$ is pruned for all $x \\in (-\\infty, 2]$.',
    dependsOn: ['ai-minimax', 'ai-game-tree'],
  },

  'ai-entailment': {
    id: 'ai-entailment',
    level: 2,
    title: 'Semantic Entailment (X ⊨ Y) & 3-Way Equivalence',
    symbol: '$X \\models Y \\iff \\mathcal{M}(X) \\subseteq \\mathcal{M}(Y)$',
    definition:
      '$X$ **entails** $Y$ ($X \\models Y$) means that in **every single truth assignment (world)** where $X$ is TRUE, $Y$ is also guaranteed to be TRUE — i.e., the model set of $X$ is a subset of the model set of $Y$: $\\mathcal{M}(X) \\subseteq \\mathcal{M}(Y)$.',
    formulaOrRules: [
      '**Golden 3-Way Equivalence:** $X \\models Y \\iff \\models (X \\to Y)$ (tautology) $\\iff (X \\land \\neg Y)$ is **unsatisfiable** ($0$ models).',
      '**Why $(X = T, Y = F)$ is forbidden:** Every surviving world produces only $(T, T)$, $(F, T)$, or $(F, F)$, making $X \\to Y$ always $T$ and $X \\land \\neg Y$ always $F$.',
      '**One-way only:** $X \\models Y$ does **NOT** imply $Y \\models X$ (nor that $Y \\to X$ is valid, nor that $Y$ alone is a tautology!).',
    ],
    miniExample:
      'Take $X = (P \\land Q)$ and $Y = P$: whenever $P \\land Q$ is TRUE, $P$ is TRUE, so $X \\models Y$ — yet $Y \\to X$ fails at $(P = T, Q = F)$.',
    dependsOn: ['ai-tautology-sat', 'ai-implication', 'set-notation'],
  },

  'ai-fol-validity': {
    id: 'ai-fol-validity',
    level: 2,
    title: 'FOL Validity, Non-Empty Domains & Countermodels',
    symbol: '$\\models \\Phi \\text{ vs. } D = \\{a, b\\}$',
    definition:
      'An FOL formula $\\Phi$ is **valid** if it evaluates to TRUE under **every** non-empty domain $D \\neq \\emptyset$ and every predicate interpretation. It is **NOT valid** if **even ONE** concrete non-empty countermodel makes it FALSE.',
    formulaOrRules: [
      '**2-Element Countermodel Trick:** Always test candidate invalid formulas on **$D = \\{a, b\\}$** with $P(a)=T, P(b)=F$ and $Q(a)=F, Q(b)=T$ (never use $|D|=1$, where $\\forall$ and $\\exists$ collapse to the same thing!).',
      '**Non-empty domain consequence:** $(\\forall x\\,P(x)) \\to (\\exists x\\,P(x))$ is ALWAYS **valid**, because $D \\neq \\emptyset$ guarantees at least one witness $d_0 \\in D$.',
      '**Scope Trap (Drinker’s Paradox):** $(\\exists x\\,P(x)) \\to (\\forall x\\,P(x))$ is **NOT valid**, whereas $\\exists x\\,(P(x) \\to \\forall y\\,P(y))$ IS **valid** (if $\\forall y\\,P(y) = F$, pick an $x_0$ with $P(x_0) = F$, giving $F \\to F = T$!).',
    ],
    miniExample:
      'On $D = \\{a, b\\}$ with $P = \\{a\\}, Q = \\{b\\}$: $\\forall x\\,(P(x) \\lor Q(x)) = T$, yet $(\\forall x\\,P(x)) \\lor (\\forall x\\,Q(x)) = F \\lor F = F$ — instantly proving $\\forall$ does NOT distribute over $\\lor$!',
    dependsOn: ['ai-fol-quantifiers', 'ai-tautology-sat'],
  },
}
