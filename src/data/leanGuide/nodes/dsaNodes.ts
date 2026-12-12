import type { LeanPrereqNode } from '../types'

/**
 * Python & DSA Recursive Prerequisite Graph (Modules 8 & 9).
 * Every node is prefixed `dsa-`, concise (exact definition + rules + tiny example),
 * and every `dependsOn` chain is strictly acyclic and terminates at Level 0.
 */
export const DSA_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'dsa-py-ref': {
    id: 'dsa-py-ref',
    level: 0,
    title: 'Python Object References & Identity (id and is)',
    symbol: '$\\texttt{a is b} \\iff \\text{id}(a) = \\text{id}(b)$',
    definition:
      'In Python, every value lives as an **object** at a unique memory address `id(obj)`. A variable name is just a **sticky note** attached to an object — never a box that copies data on `=`.',
    formulaOrRules: [
      '`b = a` attaches a second sticky note `b` to the **exact same object** as `a` (zero copying).',
      '`a is b` checks **same memory address** (`id(a) == id(b)`); `a == b` checks **equal contents**.',
      'Function calls pass object references: the parameter name inside `def fn(x):` points to the caller’s exact object.',
    ],
    miniExample:
      '```python\na = [1, 2]\nb = a          # b points to the SAME list object\na is b         # True  (same address)\na == [1, 2]    # True  (same contents)\na is [1, 2]    # False (brand-new list object)\n```',
    dependsOn: [],
  },

  'dsa-array-vs-list': {
    id: 'dsa-array-vs-list',
    level: 0,
    title: 'Contiguous Arrays vs. Linked Lists (Memory & Access)',
    symbol: '$\\text{addr}(A[i]) = \\text{base} + i \\cdot s$',
    definition:
      'A **contiguous array** stores elements back-to-back in one memory block so index `A[i]` jumps directly in $O(1)$ time. A **linked list** scatters nodes across memory connected only by pointers (`next`, and `prev` in a doubly linked list), forcing step-by-step traversal.',
    formulaOrRules: [
      '**Contiguous Array:** Random access `A[mid]` takes **$O(1)$** via address arithmetic $\\text{base} + \\text{mid} \\cdot \\text{size}$.',
      '**Singly / Doubly Linked List:** Reaching the `mid`-th node requires walking $\\lfloor n/2 \\rfloor$ pointers — **$\\Theta(n)$** time, even with backward `prev` pointers!',
      'Arrays excel at indexed lookup ($O(1)$); linked lists excel at pointer splice once positioned ($O(1)$), never at jumping to `mid`.',
    ],
    miniExample:
      'To inspect element `500` of a `1000`-item list: an array jumps directly in **1** calculation; a linked list (singly or doubly) must hop **500** pointers.',
    dependsOn: [],
  },

  'dsa-modulo-hash': {
    id: 'dsa-modulo-hash',
    level: 0,
    title: 'Modulo Arithmetic & Hash Functions (mod m)',
    symbol: '$h(x) = f(x) \\bmod m \\in \\{0, 1, \\dots, m-1\\}$',
    definition:
      'The **modulo** operator $a \\bmod m$ returns the non-negative remainder when $a$ is divided by $m$, mapping any integer into the valid $0$-based table slots $\\{0, 1, \\dots, m - 1\\}$. A **hash function** $h(x)$ deterministically maps a key $x$ to its home slot.',
    formulaOrRules: [
      'Valid indices of a size-$m$ hash table are always **$0$ through $m - 1$** (never $1$ through $m$).',
      'Wrap-around rule: after index $m - 1$, stepping $+1 \\bmod m$ wraps straight back to index $0$.',
      '**Collision:** Occurs when two distinct keys $x \\neq y$ produce the same home slot $h(x) = h(y)$ (or when a key’s home slot is already occupied).',
    ],
    miniExample:
      'With $m = 10$ and $h(x) = (3x) \\bmod 10$: $h(4) = 12 \\bmod 10 = 2$ and $h(14) = 42 \\bmod 10 = 2$ — a collision at slot `2`!',
    dependsOn: [],
  },

  'dsa-binary-bits': {
    id: 'dsa-binary-bits',
    level: 0,
    title: 'Floor Division (//), Parity (% 2) & Binary Bits',
    symbol: '$a \\bmod 2,\\; \\lfloor a/2 \\rfloor,\\; \\lfloor \\log_2 n \\rfloor + 1$',
    definition:
      'Repeatedly checking `a % 2` and halving with integer floor division `a // 2` peels off the **binary digits** of a non-negative integer $a$ from right (least-significant bit) to left until $a = 0$.',
    formulaOrRules: [
      '`a % 2 == 1` $\\iff$ `a` is **odd** (rightmost bit is `1`); `a % 2 == 0` $\\iff$ `a` is **even** (rightmost bit is `0`).',
      'For odd `a`, `(a - 1) // 2` equals `a // 2` — both drop the rightmost `1`-bit and shift right by 1.',
      'The number of floor-halvings (`n -> floor(n/2)`) needed to turn $n \\ge 1$ into $0$ is the exact **bit-length** of $n$: $$\\lfloor \\log_2 n \\rfloor + 1$$',
    ],
    miniExample:
      '$15_{10} = 1111_2$ has 4 bits (all `1`s): `15 -> 7 -> 3 -> 1 -> 0` takes $\\lfloor \\log_2 15 \\rfloor + 1 = 3 + 1 = 4$ halvings.',
    dependsOn: [],
  },

  'dsa-big-o': {
    id: 'dsa-big-o',
    level: 0,
    title: 'Asymptotic Notation (O, Ω, Θ)',
    symbol: '$O(g),\\; \\Omega(g),\\; \\Theta(g)$',
    definition:
      'Asymptotic notation describes how an algorithm’s cost grows as input size $n \\to \\infty$, ignoring constant multipliers and smaller lower-order terms.',
    formulaOrRules: [
      '**$O(g(n))$ (Upper bound):** grows **at most** as fast as $c \\cdot g(n)$ for large $n$.',
      '**$\\Omega(g(n))$ (Lower bound):** grows **at least** as fast as $c \\cdot g(n)$ for large $n$.',
      '**$\\Theta(g(n))$ (Tight bound):** both $O(g(n))$ and $\\Omega(g(n))$ — exact growth rate up to constants.',
    ],
    miniExample:
      'A partition pass scanning $n - 1$ elements takes $c_1(n - 1) + c_2 = \\Theta(n)$ time (also $O(n)$).',
    dependsOn: [],
  },

  'dsa-rooted-tree': {
    id: 'dsa-rooted-tree',
    level: 0,
    title: 'Rooted Binary Trees (Nodes, Edges, Height & Leaves)',
    symbol: '$N = I + L,\\; E = N - 1,\\; H \\ge 0$',
    definition:
      'A **rooted binary tree** starts from one top **root** where every node has at most two ordered children — a distinct **left** child and **right** child. Every node except the root has exactly one parent.',
    formulaOrRules: [
      '**Universal Edge Law:** Any tree on $N$ nodes has exactly **$E = N - 1$** edges.',
      '**Node Partition:** Every node is either a **leaf** ($0$ children, count $L = n_0$) or an **internal node** ($\\ge 1$ child, count $I = n_1 + n_2$), so $N = I + L$.',
      '**Height Convention (GATE / CLRS):** Height $H$ = number of **edges** on the longest root-to-leaf path. A single root node has **$H = 0$** (levels $0, 1, \\dots, H$).',
    ],
    miniExample:
      'A root `A` with left child `B` and right child `C` has $N = 3$ nodes, $E = 2$ edges, $I = 1$ internal node (`A`), $L = 2$ leaves (`B, C`), and height $H = 1$.',
    dependsOn: [],
  },

  'dsa-stack-queue': {
    id: 'dsa-stack-queue',
    level: 0,
    title: 'Stack (LIFO), Queue (FIFO) & Deque',
    symbol: '$\\text{Stack: LIFO},\\; \\text{Queue: FIFO},\\; \\text{Deque: Both Ends}$',
    definition:
      'Linear containers differ only by which end(s) allow insertion and deletion: a **Stack** operates at one end (TOP), a **Queue** inserts at the rear and removes from the front, and a **Deque** (Double-Ended Queue) inserts and removes at **both** ends in $O(1)$.',
    formulaOrRules: [
      '**Stack (LIFO — Last-In, First-Out):** `Push(x)` places `x` on TOP; `Pop()` removes and returns the most recently pushed item.',
      '**Queue (FIFO — First-In, First-Out):** `Enqueue(x)` adds at Rear; `Dequeue()` removes from Front.',
      '**Deque `[First ... Last]`:** `insertFirst`/`removeFirst` act on the **left** end; `insertLast`/`removeLast` act on the **right** end.',
    ],
    miniExample:
      'Push `1, 2, 3` onto a Stack $\\to$ `[1, 2, 3]` (TOP = `3`) $\\to$ first `Pop()` returns `3`. On a Deque `[10, 17]`: `removeFirst()` gives `10`; `removeLast()` gives `17`.',
    dependsOn: [],
  },

  'dsa-py-sets': {
    id: 'dsa-py-sets',
    level: 0,
    title: 'Python Sets (-, |, &) & Simultaneous Unpacking',
    symbol: '$A - B,\\; A \\mid B,\\; A \\& B,\\; \\texttt{A, B = e1, e2}$',
    definition:
      'A Python `set` holds unordered unique elements and supports math set operators directly. In a **simultaneous assignment** `A, B, C = e1, e2, e3`, Python evaluates **every** right-hand expression using the **old** values before rebinding any variable on the left.',
    formulaOrRules: [
      '**Difference (`A - B`):** items in `A` that are **NOT** in `B`.',
      '**Union (`A | B`):** items in `A` **OR** `B` (or both); **Intersection (`A & B`):** items in **BOTH** `A` and `B`.',
      '**Simultaneous Unpacking Rule:** Never feed the newly computed `A` into `B`’s expression on the same line — freeze the old `(A, B, C)` row first!',
    ],
    miniExample:
      '```python\nA, B = {1, 2}, {2, 3}\nA, B = A - B, A | B   # both RHS use OLD A={1,2}, B={2,3}\n# Result: A = {1}, B = {1, 2, 3}\n```',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
  'dsa-mutability': {
    id: 'dsa-mutability',
    level: 1,
    title: 'Mutability, Aliasing & In-Place vs. New Object',
    symbol: '$\\texttt{extend/append/+=}$ vs. $\\texttt{A + B}$',
    definition:
      '**Mutable** containers (`list`, `dict`, `set`) can be modified **in-place** (keeping the same `id`, so every alias sees the change). **Immutable** values (`int`, `str`, `tuple`) cannot change in-place; operations return a brand-new object.',
    formulaOrRules: [
      '**`A.extend(B)` (and `A += B`):** Mutates `A` **in-place**, unpacking each element of iterable `B` individually (`len` grows by `+len(B)`). Returns `None`.',
      '**`A.append(B)` / `A.insert(i, B)`:** Mutates `A` **in-place**, but inserts `B` as **ONE nested sublist** (`len` grows by `+1`).',
      '**`A + B`:** Allocates a **brand-new** list and leaves `A` completely untouched unless you rebind `A = A + B`.',
    ],
    miniExample:
      '```python\nA = [1, 2]; B = [3, 4]\nA + B          # builds [1, 2, 3, 4] and discards it; A is STILL [1, 2]\nA.append(B)    # A becomes [1, 2, [3, 4]]  (nested!)\n# vs A.extend(B) on fresh [1, 2] -> A becomes [1, 2, 3, 4] (flat, in-place!)\n```',
    dependsOn: ['dsa-py-ref'],
  },

  'dsa-default-args': {
    id: 'dsa-default-args',
    level: 1,
    title: 'Mutable Default Arguments (def f(x, lst=[]):)',
    symbol: '$\\texttt{f.\\_\\_defaults\\_\\_}$',
    definition:
      'Python evaluates default parameter expressions **ONCE when `def` executes** — NOT on every function call. A mutable default like `lst=[]` therefore creates **one persistent list** reused by every call that omits `lst`.',
    formulaOrRules: [
      '**At `def` time:** Python creates ONE list object `D = []` and stores it inside `f.__defaults__`.',
      '**Omitting the 2nd arg (`f(1)`, `f(2)`):** Both calls bind `lst` to that **same** stored list `D`, accumulating mutations.',
      '**Passing an explicit arg (`f(3, [])`):** Uses the caller’s fresh list for *that call only* — it does NOT read or reset the stored default `D`!',
    ],
    miniExample:
      '```python\ndef add(x, lst=[]):\n    lst.append(x)\n    return lst\nadd(1)       # [1]      (mutates stored default D)\nadd(2)       # [1, 2]   (reuses SAME default D)\nadd(3, [])   # [3]      (fresh list; D is STILL [1, 2])\n```',
    dependsOn: ['dsa-mutability', 'dsa-py-ref'],
  },

  'dsa-legb': {
    id: 'dsa-legb',
    level: 1,
    title: 'Lexical Scope & LEGB Name Lookup',
    symbol: '$L \\to E \\to G \\to B$',
    definition:
      'Python resolves variable names strictly by code indentation from inside out: **L**ocal $\\to$ **E**nclosing (outer function) $\\to$ **G**lobal (module) $\\to$ **B**uilt-in.',
    formulaOrRules: [
      '**Read / In-Place Method Call (`data.append(x)`):** Has no `=` on `data`, so `data` is NOT marked Local; Python cleanly finds `data` in the Enclosing (`E`) scope and mutates it.',
      '**Assignment (`x = ...` or `x += 1`):** Marks `x` as Local for the entire function — reading it before assignment raises `UnboundLocalError` unless `nonlocal x` (or `global x`) is declared.',
      'Returning an inner function **without parentheses** (`return inner`) returns the function object itself so it can be called later.',
    ],
    miniExample:
      '```python\ndef outer():\n    data = []\n    def inner(x):\n        data.append(x)  # reads E-scope data (no `=` -> no nonlocal needed!)\n        return data\n    return inner\n```',
    dependsOn: ['dsa-py-ref'],
  },

  'dsa-recursion-stack': {
    id: 'dsa-recursion-stack',
    level: 1,
    title: 'Recursion & Runtime Call Stack Activations',
    symbol: '$C(n) = 1 + \\sum C(\\text{child})$',
    definition:
      'Every call to a recursive function pushes a new **activation frame** onto the runtime call stack (LIFO) until hitting a base case, then unwinds return values back up to the caller.',
    formulaOrRules: [
      '**Total Activations $\\neq$ Return Value:** Every node in the recursion tree (including the initial root call and every base-case leaf) is **1 activation**. Don’t forget the `+ 1` for the parent call itself!',
      '**Exact Base-Case Guard:** Check `<`, `<=`, or `==` carefully (`n <= 0` means `n = 1` STILL recurses into `0` and `-1`!).',
      '**Unwinding Order:** Pending operations like `2 * f(...)` execute as frames **pop** back up from the base case.',
    ],
    miniExample:
      'For `if n <= 0: return 1; return m(n-1) + m(n-2)`: `C(0)=1`, `C(-1)=1`, so `C(1) = 1 + C(0) + C(-1) = 3` activations (even though return value is `2`).',
    dependsOn: ['dsa-stack-queue'],
  },

  'dsa-recurrence-solve': {
    id: 'dsa-recurrence-solve',
    level: 1,
    title: 'Recurrence Relations & Geometric Series Sums',
    symbol: '$\\sum_{i=0}^{k} 2^i = 2^{k+1}-1,\\; \\sum_{i=0}^{\\infty} \\alpha^i = \\frac{1}{1-\\alpha}$',
    definition:
      'A **recurrence** expresses total cost $T(n)$ in terms of smaller subproblem costs plus per-call work. Expanding it level-by-level turns most DSA bounds into a simple geometric sum.',
    formulaOrRules: [
      '**Halving + $O(1)$ work:** $F(n) = F(\\lfloor n/2 \\rfloor) + 1$ with $F(0)=0 \\implies F(n) = \\lfloor \\log_2 n \\rfloor + 1 = \\Theta(\\log n)$.',
      '**Halving + $\\Theta(n)$ work:** $T(n) = T(n/2) + \\Theta(n) \\implies n + \\frac{n}{2} + \\frac{n}{4} + \\dots = \\Theta(n)$ (root dominates!).',
      '**Power-of-2 & Infinite Geometric Sums:** $\\sum_{d=0}^{H} 2^d = 2^{H+1} - 1$, and for $0 \\le \\alpha < 1$, $\\sum_{i=0}^{\\infty} \\alpha^i = \\frac{1}{1 - \\alpha}$.',
    ],
    miniExample:
      'If $H = 3$: $1 + 2 + 4 + 8 = 2^{3+1} - 1 = 15$. If $\\alpha = 0.5$: $1 + 0.5 + 0.25 + \\dots = \\frac{1}{1 - 0.5} = 2$.',
    dependsOn: ['dsa-big-o', 'dsa-binary-bits'],
  },

  'dsa-hash-probe': {
    id: 'dsa-hash-probe',
    level: 1,
    title: 'Open Addressing & Linear Probing',
    symbol: '$H(x, i) = (h(x) + i) \\bmod m,\\; \\alpha = n/m$',
    definition:
      'In **open addressing**, every key is stored directly inside the $m$-slot array (no linked-list buckets), so $n < m$ and load factor $\\alpha = n/m < 1$. **Linear probing** resolves collisions by scanning consecutive slots $+1 \\bmod m$ until an empty slot is found.',
    formulaOrRules: [
      '**Probe Sequence:** Try $i = 0, 1, 2, \\dots$ at index $H(x, i) = (h(x) + i) \\bmod m$; place $x$ in the **first empty slot**.',
      '**Strict Arrival Order:** Always insert keys one-by-one in the exact order given — earlier keys occupy slots that deflect later keys.',
      '**Load Factor:** $\\alpha = n / m$ is the fraction of filled slots ($0 \\le \\alpha < 1$ for open addressing; chaining allows $\\alpha \\ge 1$).',
    ],
    miniExample:
      'Table size $m = 5$, slots `2` and `3` occupied. Inserting key $x$ with $h(x) = 2$ probes `2` (full) $\\to$ `3` (full) $\\to$ `4` (empty) and lands at index `4`.',
    dependsOn: ['dsa-modulo-hash', 'dsa-array-vs-list'],
  },

  'dsa-tree-bounds': {
    id: 'dsa-tree-bounds',
    level: 1,
    title: 'Binary Tree Structural Inequalities & Extreme Shapes',
    symbol: '$L = n_2 + 1 \\le I + 1,\\; H \\le I \\le 2^H - 1$',
    definition:
      'Counting nodes ($N = n_0 + n_1 + n_2$) and edges ($N - 1 = n_1 + 2n_2$) links leaves $L$, internal nodes $I$, total nodes $N$, and height $H$ for **every** binary tree. Two boundary shapes — **skewed chain** and **perfect tree** — bracket every valid count.',
    formulaOrRules: [
      '**Universal Leaf Law:** Equating $N - 1 = n_1 + 2n_2$ gives $n_0 = n_2 + 1 \\implies L \\le I + 1$ (equality iff **full binary tree**, $n_1 = 0$, where $N = 2L - 1$).',
      '**Skewed Chain (Min width for height $H$):** $1$ node per level $\\implies N = H + 1$, $I = H$, $L = 1$ (instantly kills claims like $L \\ge H + 1$!).',
      '**Perfect Tree (Max width for height $H$):** $2^d$ nodes at level $d \\implies N = 2^{H+1} - 1$, $I = 2^H - 1$ (levels $0..H-1$), $L = 2^H$.',
    ],
    miniExample:
      'At height $H = 3$: skewed chain has $N = 4, I = 3, L = 1$; perfect tree has $N = 15, I = 7, L = 8$. Both obey $L \\le I + 1$ and $H \\le I \\le 2^H - 1$.',
    dependsOn: ['dsa-rooted-tree', 'dsa-recurrence-solve'],
  },

  'dsa-traversals': {
    id: 'dsa-traversals',
    level: 1,
    title: 'Binary Tree Traversals (Pre, In, Post, Level-Order)',
    symbol: '$\\text{Pre: } [r, L, R],\\; \\text{In: } [L, r, R],\\; \\text{Post: } [L, R, r]$',
    definition:
      'A **traversal** flattens a 2D binary tree into a 1D list of node keys. All three recursive traversals visit `Left` before `Right` — only the timing of `Root` changes.',
    formulaOrRules: [
      '**Preorder (`Root -> Left -> Right`):** Subtree root is ALWAYS the **first** item (`Pre[0]`).',
      '**Inorder (`Left -> Root -> Right`):** Locating the root splits all other keys into exact **Left** subtree and **Right** subtree.',
      '**Postorder (`Left -> Right -> Root`):** Subtree root is ALWAYS the **last** item (`Post[-1]`); **Level-Order** sweeps floor-by-floor using a FIFO queue.',
    ],
    miniExample:
      'Root `A`, left child `B`, right child `C`: Preorder = `[A, B, C]`, Inorder = `[B, A, C]`, Postorder = `[B, C, A]`, Level-Order = `[A, B, C]`.',
    dependsOn: ['dsa-rooted-tree', 'dsa-recursion-stack'],
  },

  'dsa-bsearch': {
    id: 'dsa-bsearch',
    level: 1,
    title: 'Binary Search & Worst-Case Halving Recurrence',
    symbol: '$F(n) = F(\\lfloor n/2 \\rfloor) + 1 = \\lfloor \\log_2 n \\rfloor + 1$',
    definition:
      'Binary search checks the middle element `A[mid]` of a **sorted** array with one 3-way comparison (`<, ==, >`), discarding `A[mid]` and the half that cannot contain the target.',
    formulaOrRules: [
      '**Two Mandatory Prerequisites for $O(\\log n)$:** (1) **Sorted order** AND (2) **$O(1)$ random access** to `mid` (contiguous array — NOT linked lists!).',
      '**Worst-Case Remaining Half:** Removing `mid` leaves $n - 1$ items; the larger side has exact size $\\lfloor n/2 \\rfloor$ (for both odd and even $n$!), giving $F(n) = F(\\lfloor n/2 \\rfloor) + 1$, $F(0) = 0$.',
      '**Exact Closed Form:** $F(n) = \\lfloor \\log_2 n \\rfloor + 1$ — bracket $2^k \\le n < 2^{k+1}$ and answer $k + 1$!',
    ],
    miniExample:
      'For $n = 10$: `10 -> 5 -> 2 -> 1 -> 0` takes $4$ comparisons. Check bracket: $2^3 = 8 \\le 10 < 16 = 2^4 \\implies 3 + 1 = 4$.',
    dependsOn: ['dsa-array-vs-list', 'dsa-binary-bits'],
  },

  'dsa-inversions': {
    id: 'dsa-inversions',
    level: 1,
    title: 'Inversions & Adjacent-Swap Sorting Invariant',
    symbol: '$\\text{Inv}(A) = |\\{(p, q) : p < q \\text{ and } A[p] > A[q]\\}|$',
    definition:
      'An **inversion** in array `A` is any out-of-order pair `(A[p], A[q])` where an earlier element is strictly larger than a later element ($p < q$ and $A[p] > A[q]$).',
    formulaOrRules: [
      '**Exact Swap Theorem:** Swapping two **adjacent** elements `A[i] > A[i + 1]` decreases total inversions by **strictly 1** (and never changes any other pair’s relative order).',
      '**Sorted Array = 0 Inversions:** Therefore, ANY sorting algorithm that only swaps adjacent out-of-order pairs (Bubble Sort, Insertion Sort) performs **exact total inversion count** swaps!',
      '**Fast Counting Method:** For each element `A[p]`, count how many elements to its **right** are strictly smaller, then sum.',
    ],
    miniExample:
      'In `[3, 1, 2]`: `3` beats `1, 2` (2 inversions); `1` beats none (0). Total = `2` inversions $\\implies$ Bubble Sort and Insertion Sort both do **2** swaps.',
    dependsOn: ['dsa-array-vs-list'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED / SPECIALIZED TOOLS
  // =========================================================================
  'dsa-closure': {
    id: 'dsa-closure',
    level: 2,
    title: 'Closures & Independent Enclosing Cells',
    symbol: '$\\texttt{f1 = outer(),\\; f2 = outer()}$',
    definition:
      'A **closure** is a returned inner function that keeps its enclosing variables alive inside a private **closure cell** even after `outer()` finishes. Calling `outer()` twice allocates **two separate cells**.',
    formulaOrRules: [
      '**Independent Per-Call State:** `f1 = outer()` creates cell `#L1`; `f2 = outer()` creates a completely separate cell `#L2`. Calls to `f1` never touch `f2`.',
      '**Live Reference Return Trap:** If `inner` executes `return data` on a mutable list `data`, the caller receives an **alias** to `#L1` — NOT a frozen snapshot! Later calls to `f1` mutate the exact list earlier variables still point to.',
      'Calling `a = f1(10)` then `c = f1(30)` leaves `a is c == True` and BOTH equal `[10, 30]`.',
    ],
    miniExample:
      '```python\nf1 = outer(); f2 = outer()\na = f1(10)     # a -> #L1 = [10]\nb = f2(20)     # b -> #L2 = [20]\nc = f1(30)     # #L1 becomes [10, 30]; c -> #L1, so a is c is True!\n```',
    dependsOn: ['dsa-legb', 'dsa-mutability'],
  },

  'dsa-hash-expected': {
    id: 'dsa-hash-expected',
    level: 2,
    title: 'Uniform Hashing & Open-Addressing Probe Bounds',
    symbol: '$E[X_{\\text{insert}}] \\le \\frac{1}{1 - \\alpha}$',
    definition:
      'Under **uniform hashing** (every probe sequence is equally likely to be any permutation of slots $0..m-1$), inserting a new key probes slots until hitting the **first empty slot** — identical to an **unsuccessful search**.',
    formulaOrRules: [
      '**Tail-Sum Proof:** Event $\\{X \\ge i\\}$ requires the first $i - 1$ probed slots to be occupied: $P(X \\ge i) = \\frac{n}{m} \\cdot \\frac{n-1}{m-1} \\cdots \\le \\alpha^{i-1}$.',
      '**Insert / Unsuccessful Search Bound:** $E[X] = \\sum_{i=1}^{m} P(X \\ge i) \\le \\sum_{i=0}^{\\infty} \\alpha^i = \\frac{1}{1 - \\alpha}$ (check $\\alpha \\to 0 \\implies 1$ probe, $\\alpha \\to 1^- \\implies \\infty$).',
      '**Don’t Mix Formulas:** Open-addressing **successful** search $\\le \\frac{1}{\\alpha}\\ln\\frac{1}{1-\\alpha}$; **separate chaining** unsuccessful search $= 1 + \\alpha$.',
    ],
    miniExample:
      'At load factor $\\alpha = 0.5$ (half full), expected insertion probes $\\le \\frac{1}{1 - 0.5} = 2$. At $\\alpha = 0.9$, $\\le \\frac{1}{0.1} = 10$ probes.',
    dependsOn: ['dsa-hash-probe', 'dsa-recurrence-solve'],
  },

  'dsa-tree-reconstruct': {
    id: 'dsa-tree-reconstruct',
    level: 2,
    title: 'Unique Binary Tree Reconstruction from Traversals',
    symbol: '$\\text{Pre+In},\\; \\text{In+Post},\\; \\text{Pre+Post (Full only)}$',
    definition:
      'With **distinct** keys, uniquely rebuilding a binary tree requires knowing at each recursive step (1) **who the root is** and (2) **where Left ends and Right begins**.',
    formulaOrRules: [
      '**Pre + In** or **Post + In:** ALWAYS reconstructs **ANY** binary tree (`Pre[0]` / `Post[-1]` gives root; `In` splits Left size $k$ and Right size $n-1-k$).',
      '**Pre + Post:** FAILS on general binary trees (1-child mirror ambiguity: left child vs right child share Pre `[1, 2]` & Post `[2, 1]`), **BUT SUCCEEDS on a FULL binary tree ($n_1 = 0$)** because `Pre[1]` MUST be the left child’s root!',
      '**Level-Order Alone (without `None` markers):** NEVER unique — even full trees of $5$ nodes can share `[1, 2, 3, 4, 5]`.',
    ],
    miniExample:
      'Full tree `Pre = [1, 2, 4, 5, 3]`, `Post = [4, 5, 2, 3, 1]`: root is `1`; `Pre[1] = 2` is left root; finding `2` in Post splits Left `{4, 5, 2}` and Right `{3}`.',
    dependsOn: ['dsa-traversals', 'dsa-tree-bounds'],
  },

  'dsa-insertion-bubble': {
    id: 'dsa-insertion-bubble',
    level: 2,
    title: 'Insertion Sort & Recursive Bubble Sort Mechanics',
    symbol: '$\\text{Total Swaps} = \\text{Inv}(A)$',
    definition:
      'Both **Insertion Sort** (sliding `A[i]` left while `A[j-1] > A[j]`) and **Bubble Sort** (sweeping adjacent pairs `A[i] > A[i+1]` on shrinking prefixes `n, n-1, ...`) mutate the array in-place strictly via adjacent swaps.',
    formulaOrRules: [
      '**Same Exact Swap Count:** Both perform **exactly $\\text{Inv}(A)$ swaps** on any array `A`.',
      '**Insertion Sort Left + Right Trap:** An inserted value `x` causes swaps **twice**: (a) moving left past larger elements before it, AND (b) forcing smaller elements **after** `x` to swap past `x` later!',
      '**Recursive Python List Reference:** Passing `A` directly (no `A[:]`) mutates the same list across all recursive passes.',
    ],
    miniExample:
      'In `[11, x, 15, 13]`: `(15, 13)` is already 1 inversion. Picking `x = 14` does `0` swaps when `14` is inserted, yet causes `13` to swap past BOTH `15` and `14` (2 swaps total!).',
    dependsOn: ['dsa-inversions', 'dsa-mutability', 'dsa-recursion-stack'],
  },

  'dsa-quicksort-lomuto': {
    id: 'dsa-quicksort-lomuto',
    level: 2,
    title: 'Quicksort Lomuto Partition & Self-Swap Rule',
    symbol: '$\\texttt{pivot = A[hi]},\\; i \\text{ tracks } \\le \\text{pivot}$',
    definition:
      'Lomuto partition picks `pivot = A[hi]`, maintains `A[lo..i] <= pivot`, and scans `j = lo..hi-1`. Whenever `A[j] <= pivot`, it increments `i` and swaps `A[i]` with `A[j]`, finishing by placing `pivot` at `i + 1`.',
    formulaOrRules: [
      '**Already-Sorted Input + Last-Element Pivot:** Every scanned item satisfies `A[j] <= pivot`, so `i` increments on every step and stays locked to `i == j` (`i + 1 == hi` at the end)!',
      '**Skipping Self-Swaps (`i != j`):** When redundant `i == j` swaps are skipped, an already-sorted array performs **0 swaps** across all calls.',
      '**Worst-Case Comparisons Still Happen:** Splits are maximally skewed $(n-1, 0)$, costing $\\binom{n}{2} = \\Theta(n^2)$ comparisons despite $0$ swaps!',
    ],
    miniExample:
      'On `[60, 70, 80]` with `pivot = 80`: `j=0 -> i=0 (skip)`, `j=1 -> i=1 (skip)`, final `i+1=2 == hi (skip)` $\\implies$ **0 swaps**, $2$ comparisons.',
    dependsOn: ['dsa-array-vs-list', 'dsa-recursion-stack'],
  },

  'dsa-quicksort-rand': {
    id: 'dsa-quicksort-rand',
    level: 2,
    title: 'Randomized Quicksort & Expected-Time Recurrence',
    symbol: '$T(n) = \\frac{1}{n}\\sum_{k=0}^{n-1}[T(k) + T(n-k-1)] + \\Theta(n)$',
    definition:
      'Randomized Quicksort picks a pivot **uniformly at random** among $n$ distinct elements, partitions in $\\Theta(n)$ time, excludes the placed pivot, and recurses on **both** left and right subarrays.',
    formulaOrRules: [
      '**Uniform Rank Probability:** Each pivot rank $k \\in \\{0, 1, \\dots, n-1\\}$ (leaving $k$ smaller items) occurs with exact probability **$1/n$**.',
      '**Pivot Excluded from Recursion:** The two subproblem sizes are **$k$** and **$n - k - 1$** (sum $= n - 1$, NEVER $n$!).',
      '**Quicksort vs. Quickselect:** Quicksort recurses on **both** halves (`T(k) + T(n - k - 1)` $\\implies \\Theta(n \\log n)$); Quickselect recurses on only **one** half (`T(k)` $\\implies \\Theta(n)$).',
    ],
    miniExample:
      'For $n = 3$ distinct items, the random pivot gives splits `(0, 2)`, `(1, 1)`, or `(2, 0)` each with probability $1/3$, plus $\\Theta(3)$ partition work.',
    dependsOn: ['dsa-quicksort-lomuto', 'dsa-recurrence-solve'],
  },
}
