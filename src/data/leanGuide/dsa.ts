import type { LeanQuestionGuide } from './types'

/**
 * Python & DSA Lean Guides — covering ALL 22 `tier: 'pyq'` questions across
 * `module8.ts` (13 PYQs) and `module9.ts` (9 PYQs), keyed by exact PracticeQuestion.id.
 */
export const DSA_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // MODULE 8 · CH 1 (4 PYQs): Python Semantics, Defaults, Closures & Sets
  // =========================================================================

  // 1. GATE DA 2025 · Q.23 (m8-c1-q2)
  'm8-c1-q2': {
    questionId: 'm8-c1-q2',
    questionBreakdown: [
      {
        piece: '`A = [1, 2, 3]` and `B = [4, 5, 6]`',
        meaning:
          'Two separate **mutable** Python list objects in memory: sticky note `A` points to `[1, 2, 3]` and sticky note `B` points to `[4, 5, 6]`.',
        unpackNodeIds: ['dsa-py-ref', 'dsa-mutability'],
      },
      {
        piece: 'mutates `A` in-place',
        meaning:
          'Edits the **existing** list object at `id(A)` directly — NOT creating a temporary new list that leaves `A` untouched.',
        unpackNodeIds: ['dsa-mutability', 'dsa-py-ref'],
      },
      {
        piece: 'so that `A` becomes `[1, 2, 3, 4, 5, 6]`',
        meaning:
          'A **flat** 6-element list — each item of `B` (`4, 5, 6`) must be added individually, NOT nested as `[1, 2, 3, [4, 5, 6]]`.',
        unpackNodeIds: ['dsa-mutability'],
      },
    ],
    whatWeAreSolvingFor:
      'Pick the single Python statement that modifies list `A` **in-place** (keeping `id(A)` unchanged) while unpacking every element of `B` into `A` as flat items.',
    requirements: [
      {
        id: 'm8-c1-q2-req-1',
        label: '1. Separate In-Place Mutators from New-Object Expressions',
        whatYouNeed:
          'List methods (`.extend()`, `.append()`, `.insert()`) and `A += B` modify `A` **in-place** (and methods return `None`). Bare `A + B` constructs a **brand-new** list and leaves `A` completely unchanged!',
        tinyExample:
          '```python\nA = [1, 2, 3]; B = [4, 5, 6]\nA + B          # creates [1, 2, 3, 4, 5, 6] and throws it away -> A is STILL [1, 2, 3]\nA.extend(B)    # mutates A in-place -> A is now [1, 2, 3, 4, 5, 6]\n```',
        prereqNodeIds: ['dsa-mutability', 'dsa-py-ref'],
      },
      {
        id: 'm8-c1-q2-req-2',
        label: '2. Flat Unpacking (`extend`) vs. Single-Item Nesting (`append` / `insert`)',
        whatYouNeed:
          '`A.extend(B)` iterates through `B` and appends `4`, `5`, `6` one by one (`len(A)` grows by `+len(B) = +3`). Both `A.append(B)` and `A.insert(3, B)` drop the entire list `B` into one slot (`len(A)` grows by `+1`), producing `[1, 2, 3, [4, 5, 6]]`.',
        formulaLatex:
          '\\text{len}(\\texttt{A.extend(B)}) = |A| + |B|, \\qquad \\text{len}(\\texttt{A.append(B)}) = |A| + 1',
        tinyExample:
          '```python\nA = [1, 2, 3]\nA.append([4, 5, 6])   # [1, 2, 3, [4, 5, 6]]  (len 4 — nested!)\n```',
        prereqNodeIds: ['dsa-mutability'],
      },
    ],
    takeaways: [
      'Need **in-place flat** concatenation of two lists? Use `A.extend(B)` (or `A += B`) — never bare `A + B` (leaves `A` untouched).',
      '`append(x)` and `insert(i, x)` ALWAYS grow list length by **+1**, nesting a list argument as a single sublist.',
      'In-place list methods (`.extend`, `.append`, `.sort`, `.reverse`) return **`None`** — never write `A = A.extend(B)`!',
    ],
  },

  // 2. GATE DA 2026 · Q.16 (m8-c1-q3)
  'm8-c1-q3': {
    questionId: 'm8-c1-q3',
    questionBreakdown: [
      {
        piece: '`def append_to_lst(val, lst=[]):`',
        meaning:
          'Defines a function with a **mutable default argument** `lst=[]`. Python evaluates `[]` **ONCE at `def` time** and stores that single list object inside the function itself.',
        unpackNodeIds: ['dsa-default-args', 'dsa-mutability'],
      },
      {
        piece: '`lst.append(val)` then `return lst`',
        meaning:
          'Appends `val` to whatever list object `lst` currently references **in-place**, then returns a reference to that same list.',
        unpackNodeIds: ['dsa-mutability', 'dsa-py-ref'],
      },
      {
        piece: '`append_to_lst(1)` and `append_to_lst(2)`',
        meaning:
          'Both calls **omit** the 2nd argument, so BOTH calls grab and mutate the **exact same** stored default list `D` created at `def` time.',
        unpackNodeIds: ['dsa-default-args'],
      },
      {
        piece: '`append_to_lst(3, [])`',
        meaning:
          'Explicitly passes a **brand-new** empty list `[]` as `lst` for Call 3 only — bypassing the stored default `D` (without resetting `D`).',
        unpackNodeIds: ['dsa-default-args', 'dsa-py-ref'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace which list object `lst` binds to across the three calls and predict the exact three lists printed in order.',
    requirements: [
      {
        id: 'm8-c1-q3-req-1',
        label: '1. Default Arguments Bind ONCE at `def` Time (Not Per Call)',
        whatYouNeed:
          'When Python executes `def append_to_lst(val, lst=[]):`, it creates **one** persistent list `D = []` inside `append_to_lst.__defaults__`. Call 1 (`(1)`) mutates `D` to `[1]`; Call 2 (`(2)`) reuses that exact `D` and mutates it to `[1, 2]`.',
        tinyExample:
          '```python\n# Stored default D starts as []\nappend_to_lst(1)      # D -> [1]       prints [1]\nappend_to_lst(2)      # D -> [1, 2]    prints [1, 2]\n```',
        prereqNodeIds: ['dsa-default-args', 'dsa-mutability'],
      },
      {
        id: 'm8-c1-q3-req-2',
        label: '2. Explicit Argument Overrides That Call Only (Leaves Default Intact)',
        whatYouNeed:
          'Calling `append_to_lst(3, [])` constructs a fresh list `#E1 = []`, appends `3` to `#E1`, and prints `[3]`. Crucially, it neither sees `D = [1, 2]` nor resets `D` (a hypothetical 4th call `append_to_lst(4)` would print `[1, 2, 4]`!).',
        tinyExample:
          '```python\nappend_to_lst(3, [])  # fresh #E1 -> [3]  (stored D is STILL [1, 2]!)\n```',
        prereqNodeIds: ['dsa-default-args', 'dsa-py-ref'],
      },
    ],
    takeaways: [
      'The instant you spot `lst=[]` or `d={}` in a `def` signature, draw **one persistent heap box `D`** glued to the function.',
      'Tag every call as **Omitted** (accumulates on `D`) vs. **Explicit** (uses its own fresh list, leaving `D` untouched).',
      'Safe production idiom: use immutable `lst=None` and `if lst is None: lst = []` inside the function body.',
    ],
  },

  // 3. GATE DA 2026 · Q.50 (m8-c1-q4)
  'm8-c1-q4': {
    questionId: 'm8-c1-q4',
    questionBreakdown: [
      {
        piece: '`def outer(): data = []; def inner(x): ... return inner`',
        meaning:
          'A **closure factory**: each call to `outer()` allocates a fresh local list `data = []` and returns `inner` carrying a private **closure cell** pointing to that list.',
        unpackNodeIds: ['dsa-closure', 'dsa-legb'],
      },
      {
        piece: '`data.append(x)` inside `inner(x)`',
        meaning:
          'Mutates the enclosing (`E`) list `data` **in-place** without rebinding `data = ...`, so LEGB finds `data` cleanly with no `nonlocal` needed and no `UnboundLocalError`.',
        unpackNodeIds: ['dsa-legb', 'dsa-mutability'],
      },
      {
        piece: '`f1 = outer()` and `f2 = outer()`',
        meaning:
          'Calling `outer()` **twice** mints **two completely independent** closure lists: `#L1` owned by `f1`, and `#L2` owned by `f2`.',
        unpackNodeIds: ['dsa-closure'],
      },
      {
        piece: '`a = f1(10)`, `b = f2(20)`, `c = f1(30)`',
        meaning:
          '`return data` hands back a **live reference** to the closure list — NOT a copy! So `a` and `c` both point to `#L1`, while `b` points to `#L2`.',
        unpackNodeIds: ['dsa-closure', 'dsa-py-ref'],
      },
    ],
    whatWeAreSolvingFor:
      'Map `a`, `b`, and `c` to their exact heap list objects (`#L1` vs `#L2`) after all three calls and determine which MSQ statements about identity (`is`) and contents (`==`) are TRUE.',
    requirements: [
      {
        id: 'm8-c1-q4-req-1',
        label: '1. Each `outer()` Call Creates an Isolated Closure Cell',
        whatYouNeed:
          'Every invocation of `outer()` runs `data = []` in a fresh call frame, so `f1` owns `#L1` and `f2` owns a distinct `#L2` (`#L1 is not #L2`). Calling `f1(10)` and `f1(30)` never affects `f2`’s list `b == [20]`.',
        tinyExample:
          '```python\nf1 = outer()   # cell #L1 = []\nf2 = outer()   # cell #L2 = []  (completely separate!)\nb = f2(20)     # #L2 = [20], len(b) == 1\n```',
        prereqNodeIds: ['dsa-closure', 'dsa-legb'],
      },
      {
        id: 'm8-c1-q4-req-2',
        label: '2. Returning `data` Returns a Live Alias (Not a Snapshot Copy)',
        whatYouNeed:
          '`a = f1(10)` binds `a` directly to `#L1` (then `[10]`). Later, `c = f1(30)` mutates `#L1` **in-place** to `[10, 30]` and binds `c` to `#L1`. Therefore `a is c` is **`True`**, and `a` is now `[10, 30]` (killing Option C!).',
        tinyExample:
          '```python\na = f1(10)     # a -> #L1 = [10]\nc = f1(30)     # #L1 becomes [10, 30]; c -> #L1\n# Now a is c -> True, and a == [10, 30] (NOT [10]!)\n```',
        prereqNodeIds: ['dsa-closure', 'dsa-py-ref', 'dsa-mutability'],
      },
    ],
    takeaways: [
      'Count calls to `outer()` = exact number of **independent** closure cells (`f1` and `f2` NEVER share `data`).',
      'Returning a mutable container from a closure returns a **live alias** — later calls through the same closure mutate earlier variables pointing to it (`a is c` is `True`).',
      'Remember why `data.append(x)` works without `nonlocal`: only rebinding (`data = ...`) triggers Python’s local-variable pre-scan.',
    ],
  },

  // 4. GATE DA 2025 · Q.47 (m8-c1-q5)
  'm8-c1-q5': {
    questionId: 'm8-c1-q5',
    questionBreakdown: [
      {
        piece: '`A = {"this", "is", "gate"}`, `B = {"gate", "da"}`, `C = {"is", "test"}`',
        meaning:
          'Three initial Python **sets** of strings. Notice `"this"` starts **only in `A`** (not in `B`, not in `C`).',
        unpackNodeIds: ['dsa-py-sets'],
      },
      {
        piece: '`while k < 2:` with `k = 0`, `k += 1`',
        meaning:
          'Runs the update line **exactly twice**: Iteration 1 (`k = 0`) and Iteration 2 (`k = 1`), then stops when `k == 2`.',
        unpackNodeIds: ['dsa-py-sets'],
      },
      {
        piece: '`A, B, C = (A - C) | (B & C), (B | A) - C, (C - B) | (A & C)`',
        meaning:
          '**Simultaneous tuple unpacking** using set difference (`-`), union (`|`), and intersection (`&`): all 3 RHS expressions read the **old** `(A, B, C)` BEFORE any variable is rebound.',
        unpackNodeIds: ['dsa-py-sets'],
      },
      {
        piece: 'which set(s) contain `"this"`?',
        meaning:
          'You only need the final membership of the single string `"this"` across `A`, `B`, and `C` after 2 iterations.',
        unpackNodeIds: ['dsa-py-sets'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace the 2 simultaneous set-update iterations (freezing old `(A, B, C)` on each step) to determine which of `A`, `B`, `C` contain `"this"` at the end.',
    requirements: [
      {
        id: 'm8-c1-q5-req-1',
        label: '1. Freeze Old `(A, B, C)` Before Evaluating Any RHS Expression',
        whatYouNeed:
          'In Python `A, B, C = e1, e2, e3`, all three expressions `e1`, `e2`, `e3` read the **previous** iteration’s `(A_t, B_t, C_t)` into a temporary tuple before updating `A, B, C`. Never plug the newly computed `A_{t+1}` into `B_{t+1}` during the same iteration!',
        tinyExample:
          '```python\n# Iter 1 reads A0={"this","is","gate"}, B0={"gate","da"}, C0={"is","test"}:\n# A1 = {"this","gate"}, B1 = {"gate","da","this"}, C1 = {"is","test"}\n```',
        prereqNodeIds: ['dsa-py-sets'],
      },
      {
        id: 'm8-c1-q5-req-2',
        label: '2. Track Only `"this"` as a 3-Bit Membership Vector `(inA, inB, inC)`',
        whatYouNeed:
          'Because set operations `-`, `|`, `&` act **independently on each element**, track `"this"` via 3 booleans `(inA, inB, inC)` starting at `(1, 0, 0)`. Notice `inC_new = (inC and not inB) or (inA and inC)` is ALWAYS `0` whenever `inC == 0`! So `"this"` never enters `C`, stays in `A` via `A - C`, and enters `B` via `(B | A) - C`.',
        formulaLatex:
          '(1, 0, 0) \\xrightarrow{k=0} (1, 1, 0) \\xrightarrow{k=1} (1, 1, 0) \\implies \\text{Both } A \\text{ and } B',
        tinyExample:
          'At `k=0` from `(1,0,0)`: `A1=(1-0)|(0&0)=1`, `B1=(0|1)-0=1`, `C1=(0-0)|(1&0)=0`. At `k=1` from `(1,1,0)`: stays `(1,1,0)`!',
        prereqNodeIds: ['dsa-py-sets'],
      },
    ],
    takeaways: [
      'In `A, B, C = e1, e2, e3`, **always freeze** the previous iteration’s row `(A_t, B_t, C_t)` before computing any of the 3 new values.',
      'When a question asks about **one** element across pure set algebra (`-`, `|`, `&`), replace entire sets with a 3-bit tuple `(inA, inB, inC)` — 5× faster and error-proof!',
      'Double-check loop bounds (`k = 0; while k < 2:`) so you run the exact iteration count (`2`, not `3`).',
    ],
  },

  // =========================================================================
  // MODULE 8 · CH 2 (5 PYQs): Recursion, Call Stack & Recurrences
  // =========================================================================

  // 5. GATE DA 2026 · Q.31 (m8-c2-q1)
  'm8-c2-q1': {
    questionId: 'm8-c2-q1',
    questionBreakdown: [
      {
        piece: 'recursive binary search on a sorted array of $n = 1000$ distinct integers',
        meaning:
          'Starts with an active contiguous window of $n = 1000$ sorted elements; each recursive call checks the middle element `A[mid]` in $O(1)$ time.',
        unpackNodeIds: ['dsa-bsearch', 'dsa-array-vs-list'],
      },
      {
        piece: 'a single 3-way comparison (`<, ==, >`) between target and `mid`',
        meaning:
          'Each recursive invocation costs **exactly 1** comparison to decide whether to stop (`==`), go left (`<`), or go right (`>`).',
        unpackNodeIds: ['dsa-bsearch'],
      },
      {
        piece: '**maximum** number of 3-way comparisons when target is **not** present',
        meaning:
          'Because the target is absent, `==` never triggers — in the worst case, every call removes `mid` and recurses into the **larger** remaining half until size hits `0`.',
        unpackNodeIds: ['dsa-bsearch', 'dsa-binary-bits'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the worst-case number of recursive 3-way comparisons $F(1000)$ made by binary search on $1000$ elements before reaching an empty subarray.',
    requirements: [
      {
        id: 'm8-c2-q1-req-1',
        label: '1. Exact Halving Recurrence for 3-Way Binary Search',
        whatYouNeed:
          'Checking `A[mid]` uses `1` comparison and removes `mid`, leaving $n - 1$ elements split into two sides whose **larger** side has exact size $\\lfloor n/2 \\rfloor$ (for both odd and even $n$). Thus $F(n) = F(\\lfloor n/2 \\rfloor) + 1$ with $F(0) = 0$.',
        formulaLatex: 'F(n) = F(\\lfloor n/2 \\rfloor) + 1, \\qquad F(0) = 0',
        tinyExample:
          'Trace from $n = 1000$: `1000 -> 500 -> 250 -> 125 -> 62 -> 31 -> 15 -> 7 -> 3 -> 1 -> 0` = **10** non-empty calls.',
        prereqNodeIds: ['dsa-bsearch', 'dsa-recurrence-solve'],
      },
      {
        id: 'm8-c2-q1-req-2',
        label: '2. Power-of-2 Bracket Closed Form: $F(n) = \\lfloor \\log_2 n \\rfloor + 1$',
        whatYouNeed:
          'Every floor-halving removes 1 binary bit from $n$, so $F(n)$ equals the binary bit-length $\\lfloor \\log_2 n \\rfloor + 1$. Bracket $n$ between consecutive powers of $2$: $2^9 = 512 \\le 1000 < 1024 = 2^{10}$, giving $9 + 1 = 10$.',
        formulaLatex:
          '2^9 = 512 \\le 1000 < 1024 = 2^{10} \\implies F(1000) = \\lfloor \\log_2 1000 \\rfloor + 1 = 9 + 1 = 10',
        tinyExample:
          'Sanity check on small $n$: $n = 1 \\implies \\lfloor \\log_2 1 \\rfloor + 1 = 1$; $n = 2 \\implies \\lfloor \\log_2 2 \\rfloor + 1 = 2$ (NOT $\\lceil \\log_2 2 \\rceil = 1$!).',
        prereqNodeIds: ['dsa-binary-bits', 'dsa-bsearch'],
      },
    ],
    takeaways: [
      'For 3-way binary search, the exact worst-case comparison count is ALWAYS **$\\lfloor \\log_2 n \\rfloor + 1$** — never $\\lceil \\log_2 n \\rceil$ (test $n = 1$ or $n = 2$ to verify!).',
      'Instant exam bracket: find $2^k \\le n < 2^{k+1}$ and output **$k + 1$** ($512 \\le 1000 < 1024 \\implies 10$).',
      'Watch powers of $2$: $n = 1024 = 2^{10}$ needs $10 + 1 = 11$ comparisons, NOT $10$!',
    ],
  },

  // 6. GATE DA 2026 · Q.39 (m8-c2-q2)
  'm8-c2-q2': {
    questionId: 'm8-c2-q2',
    questionBreakdown: [
      {
        piece: '`if n <= 0: return 1`',
        meaning:
          'Base case triggers ONLY when $n \\le 0$ (`0` or `-1`). Crucial trap: **`n = 1` does NOT stop** — it still recurses into `mystery(0)` and `mystery(-1)`!',
        unpackNodeIds: ['dsa-recursion-stack'],
      },
      {
        piece: '`return mystery(n - 1) + mystery(n - 2)`',
        meaning:
          'Every call with $n \\ge 1$ spawns **two** child stack frames (`n - 1` and `n - 2`), forming a **full binary recursion tree** (every non-leaf has 2 children).',
        unpackNodeIds: ['dsa-recursion-stack', 'dsa-tree-bounds'],
      },
      {
        piece: 'total runtime stack activations (including initial `mystery(4)`)',
        meaning:
          'Count **EVERY node** in the recursion tree (root + internal calls + base-case leaves) — NOT the returned sum (`8`) and NOT peak simultaneous depth (`5`).',
        unpackNodeIds: ['dsa-recursion-stack', 'dsa-rooted-tree'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the total number of function calls (stack activations) $C(4)$ triggered by executing `mystery(4)` with base guard `n <= 0`.',
    requirements: [
      {
        id: 'm8-c2-q2-req-1',
        label: '1. Activation-Count Recurrence (Always Include `+ 1` for the Parent Call!)',
        whatYouNeed:
          'Let $C(n)$ be total activations for `mystery(n)`. Each base call ($n \\le 0$) contributes $C(n) = 1$; each recursive call ($n \\ge 1$) contributes **1** for itself plus its two children: $C(n) = 1 + C(n - 1) + C(n - 2)$.',
        formulaLatex:
          'C(n) = \\begin{cases} 1 & n \\le 0 \\\\ 1 + C(n-1) + C(n-2) & n \\ge 1 \\end{cases}',
        tinyExample:
          'Bottom-up table: $C(-1)=1$, $C(0)=1 \\implies C(1)=1+1+1=3 \\implies C(2)=1+3+1=5 \\implies C(3)=1+5+3=9 \\implies C(4)=1+9+5=\\mathbf{15}$.',
        prereqNodeIds: ['dsa-recursion-stack'],
      },
      {
        id: 'm8-c2-q2-req-2',
        label: '2. Full Binary Tree Cross-Check ($N = 2L - 1$)',
        whatYouNeed:
          'Because every base leaf returns `1` and internal nodes add their two children, the **return value** $R(4)$ equals the number of leaves $L$. Since every internal node has 2 children ($n_1 = 0$), total nodes (activations) $= 2L - 1$!',
        formulaLatex: 'R(4) = L = 8 \\implies C(4) = 2L - 1 = 2(8) - 1 = 15',
        tinyExample:
          'Return values: $R(-1)=1, R(0)=1, R(1)=2, R(2)=3, R(3)=5, R(4)=8 \\implies 2(8) - 1 = 15$ activations!',
        prereqNodeIds: ['dsa-tree-bounds', 'dsa-recursion-stack'],
      },
    ],
    takeaways: [
      'ALWAYS check the exact base guard (`n <= 0` vs `n <= 1`) before building your table — shifting by 1 drops `15` to distractor `9`!',
      'Never confuse **return value** (`8`, the leaf count) with **total activations** (`15`, all nodes in the recursion tree).',
      'For any 2-branch recursion returning `1` at every base leaf, use the instant sanity check: **total activations $= 2(\\text{return value}) - 1$**!',
    ],
  },

  // 7. GATE DA 2025 · Q.63 (m8-c2-q3)
  'm8-c2-q3': {
    questionId: 'm8-c2-q3',
    questionBreakdown: [
      {
        piece: '`if a == 0: return b`',
        meaning:
          'Base case: `b` travels untouched down the entire call chain and is handed back once `a` reaches `0`.',
        unpackNodeIds: ['dsa-recursion-stack'],
      },
      {
        piece: '`if a % 2 == 1: return 2 * f((a - 1) // 2, b)`',
        meaning:
          'Whenever `a` is **odd** (rightmost binary bit is `1`), drop that bit (`(a - 1) // 2`) and multiply the returning result by **`2`** on the way back up.',
        unpackNodeIds: ['dsa-binary-bits', 'dsa-recursion-stack'],
      },
      {
        piece: '`return f(a // 2, b)`',
        meaning:
          'Whenever `a` is **even** (rightmost binary bit is `0`), halve `a` via integer floor division and pass the returning result up **unchanged** ($\\times 1$).',
        unpackNodeIds: ['dsa-binary-bits'],
      },
      {
        piece: 'calling `f(15, 10)`',
        meaning:
          'Start with $a = 15$ and $b = 10$, push frames until `a == 0`, then unwind all pending `2 *` multiplications.',
        unpackNodeIds: ['dsa-recursion-stack', 'dsa-binary-bits'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace the call stack of `f(15, 10)` down to `a == 0` and unwind the multiplications by `2` to compute the returned integer.',
    requirements: [
      {
        id: 'm8-c2-q3-req-1',
        label: '1. Single-Chain Stack Trace (Push Down to `a == 0`, Multiply on Pop)',
        whatYouNeed:
          'Each frame calls `f` once with `a` halved until `a == 0`. Never stop early at `a == 1` — `a = 1` is STILL odd and multiplies by one more factor of `2` before hitting `f(0, 10) = 10`!',
        tinyExample:
          '```python\n# f(15,10) = 2 * f(7,10) = 2 * 2 * f(3,10) = 2 * 2 * 2 * f(1,10)\n#          = 2 * 2 * 2 * 2 * f(0,10) = 16 * 10 = 160\n```',
        prereqNodeIds: ['dsa-recursion-stack', 'dsa-binary-bits'],
      },
      {
        id: 'm8-c2-q3-req-2',
        label: '2. Binary Bit-Peeling Invariant: $f(a, b) = 2^{\\text{popcount}(a)} \\cdot b$',
        whatYouNeed:
          '`a % 2` inspects the least-significant bit and `a // 2` shifts right by 1 bit. Each `1`-bit multiplies `b` by `2`, while each `0`-bit multiplies by `1`. Since $15_{10} = 1111_2$ has **4** ones, $f(15, 10) = 2^4 \\times 10 = 160$.',
        formulaLatex: 'f(a, b) = 2^{\\text{popcount}(a)} \\cdot b \\implies f(15, 10) = 2^4 \\cdot 10 = 160',
        tinyExample:
          'Check $a = 6 = 110_2$ (two `1`-bits): `f(6, 5) = f(3, 5) = 2*f(1, 5) = 4*f(0, 5) = 20 = 2^2 * 5`.',
        prereqNodeIds: ['dsa-binary-bits'],
      },
    ],
    takeaways: [
      'Whenever recursion tests `a % 2` and recurses on `a // 2` (or `(a - 1) // 2`), immediately convert `a` to **binary** — it is peeling off bits from LSB to MSB!',
      'Always trace all the way to **`a == 0`**; stopping at `a = 1` drops a factor of `2` and gives `80` instead of `160`.',
      'Distinguish `2 * f(...)` (exponential $2^k \\cdot b$) from `2 + f(...)` (linear $2k + b$) before computing.',
    ],
  },

  // 8. GATE DA 2026 · Q.15 (m8-c2-q4)
  'm8-c2-q4': {
    questionId: 'm8-c2-q4',
    questionBreakdown: [
      {
        piece: 'Randomized Quicksort on $n$ distinct elements (pivot picked uniformly at random)',
        meaning:
          'Each of the $n$ distinct keys is equally likely to be chosen as pivot — so every sorted rank occurs with exact probability **$1/n$**.',
        unpackNodeIds: ['dsa-quicksort-rand'],
      },
      {
        piece: 'leaving $k$ elements strictly smaller and $n - k - 1$ strictly larger',
        meaning:
          'After partitioning in $\\Theta(n)$ time, the pivot sits in its final slot and is **excluded**, leaving two subarrays of sizes $k$ and $n - k - 1$ (summing to $n - 1$).',
        unpackNodeIds: ['dsa-quicksort-rand', 'dsa-quicksort-lomuto'],
      },
      {
        piece: 'models its **expected** running time $T(n)$',
        meaning:
          'Take the probability-weighted **average** of the total cost across all $n$ possible split ranks $k = 0, 1, \\dots, n - 1$, plus the $\\Theta(n)$ partition scan.',
        unpackNodeIds: ['dsa-quicksort-rand', 'dsa-big-o'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify the exact expectation recurrence for Randomized Quicksort by averaging `[T(k) + T(n - k - 1)]` with probability `1/n` over $k = 0..n-1$ and adding $\\Theta(n)$ partition work.',
    requirements: [
      {
        id: 'm8-c2-q4-req-1',
        label: '1. Law of Total Expectation Over $n$ Uniform Pivot Ranks',
        whatYouNeed:
          'Partitioning scans $n - 1$ elements in $\\Theta(n)$ time. Conditioned on pivot rank $k \\in \\{0, \\dots, n-1\\}$ (probability $1/n$), the recursive cost is $T(k) + T(n - k - 1)$. Summing $P(k) \\cdot \\text{Cost}(k)$ yields $\\frac{1}{n}\\sum_{k=0}^{n-1}[T(k) + T(n - k - 1)] + \\Theta(n)$.',
        formulaLatex:
          'T(n) = \\frac{1}{n}\\sum_{k=0}^{n-1}\\big[T(k) + T(n - k - 1)\\big] + \\Theta(n)',
        tinyExample:
          'For $n = 3$: $T(3) = \\frac{1}{3}\\big([T(0)+T(2)] + [T(1)+T(1)] + [T(2)+T(0)]\\big) + \\Theta(3)$.',
        prereqNodeIds: ['dsa-quicksort-rand', 'dsa-recurrence-solve'],
      },
      {
        id: 'm8-c2-q4-req-2',
        label: '2. Spot the 3 Classic Recurrence Distractors',
        whatYouNeed:
          'Reject `2T(n/2) + \\Theta(n)` (deterministic always-median split like Mergesort), reject missing `1/n` (sums all $n$ worlds instead of averaging!), and reject `T(n - 1) + \\Theta(n)` (worst-case always-extreme pivot, $\\Theta(n^2)$).',
        tinyExample:
          'Without `1/n`, $n = 3$ would charge $2T(2) + 2T(1) + 2T(0)$ — blowing up exponentially instead of $\\Theta(n \\log n)$!',
        prereqNodeIds: ['dsa-quicksort-rand', 'dsa-big-o'],
      },
    ],
    takeaways: [
      'Check three exact signatures for Randomized Quicksort: (1) **`1/n`** averaging factor, (2) **both** `T(k)` and `T(n - k - 1)`, (3) **`+ \\Theta(n)`** partition work.',
      'The pivot is placed in its final sorted slot, so subproblem sizes ALWAYS sum to **$n - 1$** (never $n$).',
      'Distinguish the three Quicksort recurrences: **Best** $2T(n/2)+\\Theta(n)$, **Worst** $T(n-1)+\\Theta(n)$, **Expected** $\\frac{1}{n}\\sum_{k=0}^{n-1}[T(k)+T(n-k-1)]+\\Theta(n)$.',
    ],
  },

  // 9. GATE DA 2026 · Q.58 (m8-c2-q5)
  'm8-c2-q5': {
    questionId: 'm8-c2-q5',
    questionBreakdown: [
      {
        piece: '`if A[i] > A[i + 1]: A[i], A[i + 1] = A[i + 1], A[i]; swaps = 1`',
        meaning:
          'Mutates list `A` **in-place** by swapping adjacent out-of-order elements and counts `1` whenever a swap happens.',
        unpackNodeIds: ['dsa-mutability', 'dsa-inversions'],
      },
      {
        piece: '`bubble_pass(A, i, n)` recursing `i + 1` until `i >= n - 1`',
        meaning:
          'Performs one full Bubble Sort pass over `A[0..n-1]`, bubbling the maximum of the active prefix into `A[n - 1]` and returning swaps made in that pass.',
        unpackNodeIds: ['dsa-insertion-bubble', 'dsa-recursion-stack'],
      },
      {
        piece: '`sort_count(A, n)` summing `bubble_pass(A, 0, n) + sort_count(A, n - 1)`',
        meaning:
          'Runs recursive in-place **Bubble Sort** for `n = 5, 4, 3, 2` (mutations persist because `A` is passed by object reference, NOT sliced!) and returns the **total swaps**.',
        unpackNodeIds: ['dsa-insertion-bubble', 'dsa-py-ref'],
      },
      {
        piece: '`sort_count([5, 3, 4, 1, 2], 5)`',
        meaning:
          'Compute the exact total number of adjacent swaps needed to sort `[5, 3, 4, 1, 2]` into `[1, 2, 3, 4, 5]`.',
        unpackNodeIds: ['dsa-inversions'],
      },
    ],
    whatWeAreSolvingFor:
      'Recognize `sort_count` as recursive in-place Bubble Sort and find the exact total number of adjacent swaps performed on `[5, 3, 4, 1, 2]`.',
    requirements: [
      {
        id: 'm8-c2-q5-req-1',
        label: '1. Adjacent-Swap Theorem: Total Bubble Sort Swaps = Exact Inversion Count',
        whatYouNeed:
          'Every swap in `bubble_pass` fixes two adjacent out-of-order elements (`A[i] > A[i + 1]`), decreasing total **inversions** $(p < q,\\; A[p] > A[q])$ by **strictly 1**. Sorting reaches $0$ inversions, so total swaps ALWAYS equals initial inversion count!',
        formulaLatex:
          '\\text{Total Swaps} = \\text{Inv}([5, 3, 4, 1, 2]) = 4 + 2 + 2 + 0 + 0 = 8',
        tinyExample:
          'Count right-smaller items in `[5, 3, 4, 1, 2]`: `5` beats `(3,4,1,2)` $\\to 4$; `3` beats `(1,2)` $\\to 2$; `4` beats `(1,2)` $\\to 2$; `1, 2` beat $0$. Sum $= 8$!',
        prereqNodeIds: ['dsa-inversions', 'dsa-insertion-bubble'],
      },
      {
        id: 'm8-c2-q5-req-2',
        label: '2. Pass-by-Pass Verification (In-Place List Reference Persists)',
        whatYouNeed:
          'Because `A` is mutated in-place (no `A[:]`), each shrinking call `sort_count(A, n - 1)` continues from the updated array: Pass 1 (`n=5`) bubbles `5` right (`4` swaps $\\to$ `[3,4,1,2,5]`), Pass 2 (`n=4`) bubbles `4` (`2` swaps $\\to$ `[3,1,2,4,5]`), Pass 3 (`n=3`) bubbles `3` (`2` swaps $\\to$ `[1,2,3,4,5]`), Pass 4 (`n=2`) does `0` swaps.',
        tinyExample:
          'Pass totals: $4 + 2 + 2 + 0 = 8$, matching the inversion count with 100% certainty!',
        prereqNodeIds: ['dsa-mutability', 'dsa-recursion-stack'],
      },
    ],
    takeaways: [
      'Before grinding through 15 recursive calls, identify the algorithm: adjacent `A[i] > A[i+1]` swaps + shrinking `n - 1` is recursive **Bubble Sort**.',
      'Any algorithm that ONLY swaps adjacent out-of-order pairs (Bubble Sort, Insertion Sort) performs **exact inversion count** swaps.',
      'Verify Python does NOT slice (`A[:]`) when recursing — passing `A` directly means every pass builds on the previous pass’s in-place mutations.',
    ],
  },

  // =========================================================================
  // MODULE 8 · CH 3 (4 PYQs): Hash Tables, Stacks & Deques
  // =========================================================================

  // 10. GATE DA 2025 · Q.18 (m8-c3-q2)
  'm8-c3-q2': {
    questionId: 'm8-c3-q2',
    questionBreakdown: [
      {
        piece: 'Keys `1, 4, 5, 6, 14, 15` inserted in that exact order',
        meaning:
          'Arrival order matters! Insert `1`, `4`, `5`, `6` first so their occupied slots are fixed before `14` and `15` arrive.',
        unpackNodeIds: ['dsa-hash-probe'],
      },
      {
        piece: 'hash table of size $10$ (indices `0` to `9`)',
        meaning:
          'An array of $m = 10$ contiguous slots numbered `0, 1, 2, 3, 4, 5, 6, 7, 8, 9` (0-indexed).',
        unpackNodeIds: ['dsa-modulo-hash', 'dsa-array-vs-list'],
      },
      {
        piece: 'hash function $h(x) = (3x) \\bmod 10$ and **linear probing**',
        meaning:
          'Compute home slot `h(x) = (3x) mod 10`; if occupied, step `+1 mod 10` (`h(x)+1, h(x)+2, ...`) until landing on the first empty slot.',
        unpackNodeIds: ['dsa-hash-probe', 'dsa-modulo-hash'],
      },
      {
        piece: 'final indices of keys `14` and `15`, respectively',
        meaning:
          'Report the exact slot index where `14` lands, followed by the exact slot index where `15` lands.',
        unpackNodeIds: ['dsa-hash-probe'],
      },
    ],
    whatWeAreSolvingFor:
      'Simulate sequential insertion of `1, 4, 5, 6, 14, 15` into a 10-slot linear-probing table under $h(x) = (3x) \\bmod 10$ and read off the final slot indices of `14` and `15`.',
    requirements: [
      {
        id: 'm8-c3-q2-req-1',
        label: '1. Linear Probing Sequence Formula',
        whatYouNeed:
          'For each key $x$, try probes $i = 0, 1, 2, \\dots$ at $H(x, i) = ((3x) \\bmod 10 + i) \\bmod 10$ and place $x$ into the **first empty slot**. First four keys have zero collisions: `1 -> 3`, `4 -> 2`, `5 -> 5`, `6 -> 8`.',
        formulaLatex: 'H(x, i) = \\big((3x) \\bmod 10 + i\\big) \\bmod 10, \\qquad i = 0, 1, 2, \\dots',
        tinyExample:
          'After inserting `1, 4, 5, 6`: occupied slots are `2:4`, `3:1`, `5:5`, `8:6` (slots `0,1,4,6,7,9` are empty).',
        prereqNodeIds: ['dsa-hash-probe', 'dsa-modulo-hash'],
      },
      {
        id: 'm8-c3-q2-req-2',
        label: '2. Resolve Collisions for `14` and `15` on the 10-Slot Strip',
        whatYouNeed:
          'Key `14`: $h(14) = 42 \\bmod 10 = 2$ $\\to$ slot `2` has `4`, slot `3` has `1`, slot `4` is EMPTY $\\implies$ **`14` lands at `4`**. Key `15`: $h(15) = 45 \\bmod 10 = 5$ $\\to$ slot `5` has `5`, slot `6` is EMPTY $\\implies$ **`15` lands at `6`**.',
        tinyExample:
          'Notice `(3x) mod 10` depends only on the last digit of `x`, so `14` collides directly with `4` (at `2`, sliding past `1` at `3` to `4`) and `15` collides directly with `5` (at `5`, sliding to `6`).',
        prereqNodeIds: ['dsa-hash-probe', 'dsa-modulo-hash'],
      },
    ],
    takeaways: [
      'Always sketch the `0..m-1` slot strip on scratch paper before inserting — never track collisions purely in your head.',
      'Insert keys in **strict arrival order**; earlier keys can block the immediate neighbor of a later collision (here `1` at slot `3` pushed `14` all the way to `4`).',
      'Watch wrap-around (`(m - 1 + 1) mod m = 0`) and keep track of **"respectively"** ordering in the answer choices.',
    ],
  },

  // 11. GATE DA 2024 · Q.21 (m8-c3-q3)
  'm8-c3-q3': {
    questionId: 'm8-c3-q3',
    questionBreakdown: [
      {
        piece: 'open-addressing hash table with load factor $\\alpha = n / m < 1$',
        meaning:
          'All $n$ keys live directly inside the $m$-slot array (no linked-list buckets), so $n < m$ and fraction $1 - \\alpha$ of slots are empty.',
        unpackNodeIds: ['dsa-hash-probe'],
      },
      {
        piece: 'Under the uniform hashing assumption',
        meaning:
          'Each key’s probe sequence is equally likely to be any of the $m!$ permutations of slots $\\{0, \\dots, m-1\\}$ (sampling slots without replacement).',
        unpackNodeIds: ['dsa-hash-expected'],
      },
      {
        piece: 'tight standard upper bound on expected probes to **insert** a new element',
        meaning:
          'Insertion probes slots until hitting the **first empty slot** — identical in probe count to an **unsuccessful search** (NOT a successful search!).',
        unpackNodeIds: ['dsa-hash-expected', 'dsa-recurrence-solve'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify the standard upper bound $\\frac{1}{1 - \\alpha}$ on expected probes for inserting a key into an open-addressing hash table under uniform hashing.',
    requirements: [
      {
        id: 'm8-c3-q3-req-1',
        label: '1. Geometric Tail-Sum Bound for Insertion / Unsuccessful Search',
        whatYouNeed:
          'Let $X \\ge 1$ be probes until the first empty slot. Requiring the first $i - 1$ probes to all hit occupied slots has probability $P(X \\ge i) = \\frac{n}{m}\\cdot\\frac{n-1}{m-1}\\cdots \\le \\alpha^{i-1}$. Summing $E[X] = \\sum_{i=1}^m P(X \\ge i) \\le \\sum_{i=0}^\\infty \\alpha^i = \\frac{1}{1 - \\alpha}$.',
        formulaLatex:
          'E[X] = \\sum_{i=1}^{m} P(X \\ge i) \\le \\sum_{i=0}^{\\infty} \\alpha^i = \\frac{1}{1 - \\alpha}',
        tinyExample:
          'If $\\alpha = 0.5$ (half full), hitting an empty slot takes at most $\\frac{1}{1 - 0.5} = 2$ expected probes.',
        prereqNodeIds: ['dsa-hash-expected', 'dsa-recurrence-solve'],
      },
      {
        id: 'm8-c3-q3-req-2',
        label: '2. 2-Second Boundary Sanity Test ($\\alpha \\to 0$ and $\\alpha \\to 1^-$)',
        whatYouNeed:
          'On an empty table ($\\alpha \\to 0$), insert MUST take **$1$ probe** (kills $1/\\alpha \\to \\infty$). On a nearly full table ($\\alpha \\to 1^-$), probes MUST blow up to **$\\infty$** (kills $1 + \\alpha \\to 2$, which is **separate chaining**!). Meanwhile $\\frac{1}{\\alpha}\\ln\\frac{1}{1-\\alpha}$ is **successful search**, not insert.',
        formulaLatex:
          '\\alpha \\to 0 \\implies 1 \\text{ probe}, \\qquad \\alpha \\to 1^- \\implies \\infty \\text{ probes}',
        tinyExample:
          'At $\\alpha = 0.01$: $\\frac{1}{1-0.01} \\approx 1.01$ (makes sense!) vs $1/\\alpha = 100$ (absurd for an almost empty table!).',
        prereqNodeIds: ['dsa-hash-expected', 'dsa-hash-probe'],
      },
    ],
    takeaways: [
      'Memorize the 3-way hash-table split: Open Addressing **Insert / Unsuccessful** $\\le \\frac{1}{1-\\alpha}$; Open Addressing **Successful** $\\le \\frac{1}{\\alpha}\\ln\\frac{1}{1-\\alpha}$; **Separate Chaining** Unsuccessful $= 1 + \\alpha$.',
      'Always plug **$\\alpha \\to 0$** (must equal $1$) and **$\\alpha \\to 1^-$** (must diverge for open addressing) to eliminate wrong options in 5 seconds.',
      'Inserting a brand-new key stops at the first empty slot — so **Insert cost = Unsuccessful Search cost**.',
    ],
  },

  // 12. GATE DA 2025 · Q.64 (m8-c3-q4)
  'm8-c3-q4': {
    questionId: 'm8-c3-q4',
    questionBreakdown: [
      {
        piece: 'pushed `0, 1, 2, 3, 4, 5, 6, 7, 8` onto stack `S` (`0` first, `8` last)',
        meaning:
          'Because a stack is **LIFO (Last-In, First-Out)**, `0` sits at the **bottom** and `8` sits on **TOP**: `bottom [0, 1, 2, 3, 4, 5, 6, 7, 8] top`.',
        unpackNodeIds: ['dsa-stack-queue'],
      },
      {
        piece: '`x = Pop(S); sum = sum + x`',
        meaning:
          'Each `while` iteration pops the current TOP element `x` and adds `x` into `sum`.',
        unpackNodeIds: ['dsa-stack-queue'],
      },
      {
        piece: '`if x is odd and S is not empty: Pop(S) // discarded`',
        meaning:
          'Whenever the popped `x` is **odd** (and `S` isn’t empty), one **extra** element directly underneath `x` is popped and thrown away (NOT added to `sum`).',
        unpackNodeIds: ['dsa-stack-queue', 'dsa-binary-bits'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace every `Pop(S)` from TOP (`8`) down to bottom (`0`) under the odd-discard rule and compute the final integer value of `sum`.',
    requirements: [
      {
        id: 'm8-c3-q4-req-1',
        label: '1. Lock In LIFO Orientation Before Popping',
        whatYouNeed:
          'Pushing `0` through `8` in order puts **`8` on TOP** and **`0` at the bottom**. Every `Pop(S)` removes from the right end of `[0, 1, 2, 3, 4, 5, 6, 7, 8]`.',
        tinyExample:
          'First pop returns `8` (NOT `0` — popping `0` first would be a FIFO Queue, not a LIFO Stack!).',
        prereqNodeIds: ['dsa-stack-queue'],
      },
      {
        id: 'm8-c3-q4-req-2',
        label: '2. Trace Both Pops per Odd Iteration (`8` Alone, Then Every Odd Eats the Even Below It)',
        whatYouNeed:
          'Iter 1 pops `8` (even $\\to$ add `8`, no discard). Iter 2 pops `7` (odd $\\to$ add `7`, discard `6`). Iter 3 pops `5` (add `5`, discard `4`). Iter 4 pops `3` (add `3`, discard `2`). Iter 5 pops `1` (add `1`, discard `0`). Stack is now empty!',
        formulaLatex: '\\text{sum} = 8 + 7 + 5 + 3 + 1 = 24',
        tinyExample:
          'Added: `{8, 7, 5, 3, 1}` ($= 24$). Discarded: `{6, 4, 2, 0}`. Total popped $= 5 + 4 = 9$ elements (all of `0..8`).',
        prereqNodeIds: ['dsa-stack-queue', 'dsa-binary-bits'],
      },
    ],
    takeaways: [
      'Always mark **`TOP`** explicitly on your stack sketch (`bottom [0..8] TOP`) so you never accidentally pop FIFO from `0`.',
      'When a loop body contains a conditional **second `Pop(S)`**, count total elements popped (`5 added + 4 discarded = 9`) to verify you didn’t skip or double-count any item.',
      'Check the `0` at the bottom: `1` is odd and `S = [0]` is non-empty, so `0` is cleanly discarded without underflow.',
    ],
  },

  // 13. GATE DA 2024 · Q.32 (m8-c3-q5)
  'm8-c3-q5': {
    questionId: 'm8-c3-q5',
    questionBreakdown: [
      {
        piece: 'double-ended queue (Deque) `D`',
        meaning:
          'A linear sequence `[First ... Last]` supporting $O(1)$ insertion and removal at **both** the left (`First`) end and the right (`Last`) end.',
        unpackNodeIds: ['dsa-stack-queue'],
      },
      {
        piece: '`insertFirst` vs. `insertLast`',
        meaning:
          '`insertFirst(x)` prepends `x` onto the **left** end; `insertLast(x)` appends `x` onto the **right** end.',
        unpackNodeIds: ['dsa-stack-queue'],
      },
      {
        piece: '`removeFirst()`, `removeLast()`, `a = removeLast()`',
        meaning:
          'Op 5 drops the leftmost item, Op 6 drops the rightmost item (discarded), and **Op 7** drops the NEW rightmost item and assigns it to `a`.',
        unpackNodeIds: ['dsa-stack-queue'],
      },
    ],
    whatWeAreSolvingFor:
      'Maintain `[First ... Last]` step-by-step across all 7 Deque operations and read off the value returned by the 7th operation (`a = removeLast()`).',
    requirements: [
      {
        id: 'm8-c3-q5-req-1',
        label: '1. Fix One Left/Right Convention (`First = Left`, `Last = Right`)',
        whatYouNeed:
          'Write `[First ... Last]` on paper and never flip sides. Trace the 4 insertions first: `[] -> [10] -> [10, 17] -> [5, 10, 17] -> [5, 10, 17, 22]`.',
        tinyExample:
          'Op 1 `insertFirst(10)` $\\to$ `[10]`; Op 2 `insertLast(17)` $\\to$ `[10, 17]`; Op 3 `insertFirst(5)` $\\to$ `[5, 10, 17]`; Op 4 `insertLast(22)` $\\to$ `[5, 10, 17, 22]`.',
        prereqNodeIds: ['dsa-stack-queue'],
      },
      {
        id: 'm8-c3-q5-req-2',
        label: '2. Execute All Three Removals in Order (Watch the Two Consecutive `removeLast()` Calls!)',
        whatYouNeed:
          'Starting from `[5, 10, 17, 22]`: Op 5 `removeFirst()` removes `5` $\\to$ `[10, 17, 22]`; Op 6 `removeLast()` removes `22` $\\to$ `[10, 17]`; Op 7 `a = removeLast()` removes **`17`** $\\to$ `[10]`.',
        formulaLatex: '[5, 10, 17, 22] \\xrightarrow{\\text{remFirst}} [10, 17, 22] \\xrightarrow{\\text{remLast}} [10, 17] \\xrightarrow{a=\\text{remLast}} a = 17',
        tinyExample:
          'Remaining deque after Op 7 is `[10]`; the 3 removed items in order are `5`, `22`, and **`17`**.',
        prereqNodeIds: ['dsa-stack-queue'],
      },
    ],
    takeaways: [
      'Always lock `First = left` and `Last = right` in bracket notation `[First ... Last]` before tracing a Deque.',
      'Watch consecutive removals carefully — Op 6 discards `22` so **Op 7 returns `17`**, NOT `22`!',
      'Write all 7 lines explicitly — takes 15 seconds and guarantees a 100% free NAT mark.',
    ],
  },

  // =========================================================================
  // MODULE 9 · CH 1 (3 PYQs): Binary Trees, Bounds & Traversals
  // =========================================================================

  // 14. GATE DA 2024 · Q.28 (m9-c1-q2)
  'm9-c1-q2': {
    questionId: 'm9-c1-q2',
    questionBreakdown: [
      {
        piece: '**full binary tree** (every node has either $0$ or $2$ children)',
        meaning:
          'Strict binary tree with **zero 1-child nodes ($n_1 = 0$)** — every non-leaf MUST have BOTH a non-empty left subtree and a non-empty right subtree!',
        unpackNodeIds: ['dsa-tree-bounds', 'dsa-rooted-tree'],
      },
      {
        piece: 'with $n \\ge 3$ **distinct** node keys',
        meaning:
          'All node labels are unique, so searching for a key inside any traversal locates **one** exact index (no duplicate-key ambiguity).',
        unpackNodeIds: ['dsa-tree-reconstruct'],
      },
      {
        piece: 'traversal combinations sufficient to **uniquely reconstruct** the tree',
        meaning:
          'MSQ: test each traversal pair (Pre+In, In+Post, Pre+Post, Level-order alone) to see whether it pins down BOTH the **root** and the **Left/Right split** at every node.',
        unpackNodeIds: ['dsa-tree-reconstruct', 'dsa-traversals'],
      },
    ],
    whatWeAreSolvingFor:
      'Determine which traversal combinations uniquely determine a **full** binary tree ($n_1 = 0$) with distinct keys — paying special attention to Preorder + Postorder and Level-order alone.',
    requirements: [
      {
        id: 'm9-c1-q2-req-1',
        label: '1. Pre+In and In+Post ALWAYS Reconstruct Any Binary Tree (Distinct Keys)',
        whatYouNeed:
          '`Pre[0]` (or `Post[-1]`) names the root $r$, and locating $r$ inside `In` uniquely splits Left (size $k$) from Right (size $n - 1 - k$). Both Option A and Option B are ALWAYS True.',
        formulaLatex:
          '\\text{Pre}=[r, L, R], \\qquad \\text{In}=[L, r, R], \\qquad \\text{Post}=[L, R, r]',
        tinyExample:
          'Root `Pre[0]=A` found at index `3` of `In` $\\implies$ Left has `3` nodes (`Pre[1:4]`), Right has the rest.',
        prereqNodeIds: ['dsa-traversals', 'dsa-tree-reconstruct'],
      },
      {
        id: 'm9-c1-q2-req-2',
        label: '2. Why **Full** ($n_1 = 0$) Unlocks Preorder + Postorder (Option C = True!)',
        whatYouNeed:
          'On a *general* tree, a 1-child node creates left-vs-right ambiguity (`Pre=[1,2], Post=[2,1]`). On a **full** tree ($n_1 = 0$), any non-leaf has **both** children, so `Pre[1]` MUST be the left child’s root — locating `Pre[1]` in `Post` uniquely marks the end of the left subtree!',
        tinyExample:
          'Full tree `Pre=[1, 2, 4, 5, 3]`, `Post=[4, 5, 2, 3, 1]`: root `1`, left root `Pre[1]=2` $\\implies$ split `Post` right after `2`: Left `{4,5,2}`, Right `{3}`.',
        prereqNodeIds: ['dsa-tree-reconstruct', 'dsa-tree-bounds'],
      },
      {
        id: 'm9-c1-q2-req-3',
        label: '3. Level-Order Alone Fails Even for Full Binary Trees (Option D = False)',
        whatYouNeed:
          'Without null markers, Level-order cannot tell which node on level $d$ owns the children on level $d+1$. For $n = 5$, root `1` with `(2, 3)` where `4, 5` hang under `2` OR hang under `3` are TWO distinct full trees with identical Level-order `[1, 2, 3, 4, 5]`.',
        tinyExample:
          '`1 -> (2, 3)` with `2 -> (4, 5)` vs `3 -> (4, 5)`: both are full trees ($n_1 = 0$) with Level-order `[1, 2, 3, 4, 5]`!',
        prereqNodeIds: ['dsa-tree-reconstruct', 'dsa-traversals'],
      },
    ],
    takeaways: [
      'Distinct keys + **general** binary tree $\\implies$ ONLY pairs containing **Inorder** (`Pre+In`, `In+Post`) are unique.',
      'Spot the magic keyword **full / strict binary tree** ($n_1 = 0$) $\\implies$ **`Pre + Post` ALSO becomes unique!** (And for a **BST**, Pre or Post *alone* suffices.)',
      'A single traversal without null markers (like Level-order alone) NEVER uniquely reconstructs a binary tree for $n \\ge 5$.',
    ],
  },

  // 15. GATE DA 2024 · Q.52 (m9-c1-q3)
  'm9-c1-q3': {
    questionId: 'm9-c1-q3',
    questionBreakdown: [
      {
        piece: 'any non-empty rooted binary tree of height $H \\ge 1$ (single node has $H = 0$)',
        meaning:
          'An **arbitrary** binary tree (can be skewed, lopsided, or packed!) where height $H$ counts **edges** along the longest root-to-leaf path (levels $0, 1, \\dots, H$).',
        unpackNodeIds: ['dsa-rooted-tree'],
      },
      {
        piece: '$N$ total nodes, $I$ internal nodes ($\\ge 1$ child), $L$ leaf nodes ($0$ children)',
        meaning:
          'Split nodes by degree $0, 1, 2$: $L = n_0$, $I = n_1 + n_2$, and $N = I + L = n_0 + n_1 + n_2$.',
        unpackNodeIds: ['dsa-rooted-tree', 'dsa-tree-bounds'],
      },
      {
        piece: 'Which of the following inequalities **ALWAYS** hold?',
        meaning:
          'MSQ: an inequality is True only if it holds for **EVERY** binary tree of height $H$ — a single counterexample (like a skewed chain!) instantly kills an option.',
        unpackNodeIds: ['dsa-tree-bounds'],
      },
    ],
    whatWeAreSolvingFor:
      'Prove the universal binary tree bounds on $L, I, N, H$ via edge counting and level capacities, and kill any false claim using the skewed 1-leaf chain extreme.',
    requirements: [
      {
        id: 'm9-c1-q3-req-1',
        label: '1. Edge-Counting Proof of $L \\le I + 1$ (Option A = True)',
        whatYouNeed:
          'Every $N$-node tree has $N - 1$ edges. Counting edges downward from parents gives $N - 1 = n_1 + 2n_2$. Plugging $N = n_0 + n_1 + n_2$ cancels $n_1$ and proves $n_0 = n_2 + 1 \\le (n_1 + n_2) + 1 = I + 1$.',
        formulaLatex:
          'N - 1 = n_1 + 2n_2 \\;\\land\\; N = n_0 + n_1 + n_2 \\implies L = n_0 = n_2 + 1 \\le I + 1',
        tinyExample:
          'Chain `1->2->3->4`: $I=3, L=1 \\le 4$ ✓. Perfect height-2 tree: $I=3, L=4 \\le 4$ (hits equality when $n_1=0$) ✓.',
        prereqNodeIds: ['dsa-tree-bounds', 'dsa-rooted-tree'],
      },
      {
        id: 'm9-c1-q3-req-2',
        label: '2. Level-Capacity Bounds on $N$ and $I$ (Options B & C = True)',
        whatYouNeed:
          'A longest path of $H$ edges has $H + 1$ nodes, of which the first $H$ MUST have a child ($N \\ge H + 1$, $I \\ge H$). Level $d$ holds at most $2^d$ nodes, and **no node at level $H$ can be internal**, so $N \\le \\sum_{d=0}^{H} 2^d = 2^{H+1} - 1$ and $I \\le \\sum_{d=0}^{H-1} 2^d = 2^H - 1$.',
        formulaLatex: 'H + 1 \\le N \\le 2^{H+1} - 1, \\qquad H \\le I \\le 2^H - 1',
        tinyExample:
          'At $H = 3$: $4 \\le N \\le 15$ and $3 \\le I \\le 7$ (all internal nodes live on levels $0, 1, 2$ holding $1+2+4=7$ slots).',
        prereqNodeIds: ['dsa-tree-bounds', 'dsa-recurrence-solve'],
      },
      {
        id: 'm9-c1-q3-req-3',
        label: '3. Skewed-Chain Killer Kills $L \\ge H + 1$ (Option D = False)',
        whatYouNeed:
          'Always test "for any binary tree" claims on a **skewed 1-leaf chain** of height $H$: it has $N = H + 1$ nodes, $I = H$ internal nodes, and ONLY **$L = 1$** leaf! For $H = 3$, $L = 1 < 4 = H + 1$, refuting Option D instantly.',
        tinyExample:
          'Chain `1 -> 2 -> 3 -> 4`: $H = 3, N = 4, I = 3, L = 1 \\implies$ A, B, C pass; D ($1 \\ge 4$) FAILS!',
        prereqNodeIds: ['dsa-tree-bounds'],
      },
    ],
    takeaways: [
      'Keep two pocket trees for every binary-tree MSQ of height $H$: **Skewed Chain** ($N=H+1, I=H, L=1$) and **Perfect Tree** ($N=2^{H+1}-1, I=2^H-1, L=2^H$).',
      'Always check the stem’s height convention first — here single node $\\implies H = 0$, so levels run $0..H$ ($H + 1$ levels).',
      'Remember the two-line universal proof: $N - 1 = n_1 + 2n_2 \\implies L = n_2 + 1 \\le I + 1$ (always true, equality iff full!).',
    ],
  },

  // 16. GATE DA 2026 · Q.25 (m9-c1-q4)
  'm9-c1-q4': {
    questionId: 'm9-c1-q4',
    questionBreakdown: [
      {
        piece: '**Preorder** `[A, B, D, G, C, E, F]`',
        meaning:
          'Visits `Root -> Left -> Right`, so the **first** item of any Preorder slice is guaranteed to be that subtree’s **root** (whole tree root = `A`).',
        unpackNodeIds: ['dsa-traversals'],
      },
      {
        piece: '**Inorder** `[B, G, D, A, E, C, F]`',
        meaning:
          'Visits `Left -> Root -> Right`, so finding the root splits the slice into exact **Left** subtree (`[B, G, D]`) and **Right** subtree (`[E, C, F]`).',
        unpackNodeIds: ['dsa-traversals', 'dsa-tree-reconstruct'],
      },
      {
        piece: 'MSQ statements on children, **Postorder**, and **full binary tree**',
        meaning:
          'Rebuild the exact 7-node tree recursively, then read Postorder (`Left -> Right -> Root`) and check if any node has exactly **1 child** ($n_1 > 0 \\implies$ NOT full).',
        unpackNodeIds: ['dsa-tree-reconstruct', 'dsa-tree-bounds'],
      },
    ],
    whatWeAreSolvingFor:
      'Reconstruct the unique 7-node binary tree from its Preorder and Inorder lists, then verify its child links, Postorder traversal, and whether it is a full binary tree.',
    requirements: [
      {
        id: 'm9-c1-q4-req-1',
        label: '1. Recursive Pre + In Split Loop (Peel Root, Measure Left Size $k$)',
        whatYouNeed:
          'Take `r = Pre[0]`, find `r` in `In` to count $k$ elements to its left, slice `Pre_L = Pre[1 : 1+k]` and `Pre_R = Pre[1+k :]`, and repeat: Root `A` splits `L = (Pre [B,D,G], In [B,G,D])` and `R = (Pre [C,E,F], In [E,C,F])`.',
        formulaLatex:
          'r = \\text{Pre}[0], \\quad k = \\text{idx}_{\\text{In}}(r) \\implies \\text{Pre}_L = \\text{Pre}[1..k],\\; \\text{Pre}_R = \\text{Pre}[k+1..]',
        tinyExample:
          'In Left `(Pre [B,D,G], In [B,G,D])`: root `B` sits at index `0` of `In` $\\implies$ `B` has **no left child**! Right of `B` is `(Pre [D,G], In [G,D])` $\\implies$ `D` is root with **left** child `G`. Right of `A` is `C` with left `E`, right `F`.',
        prereqNodeIds: ['dsa-tree-reconstruct', 'dsa-traversals'],
      },
      {
        id: 'm9-c1-q4-req-2',
        label: '2. Read Postorder (`L -> R -> Root`) & Check Full-Tree Condition ($n_1 = 0$)',
        whatYouNeed:
          'From the reconstructed tree: `Post(left of A) = [G, D, B]`, `Post(right of A) = [E, F, C]`, so full Postorder = **`[G, D, B, E, F, C, A]`** (C True). Since `B` has only 1 child (`D`) and `D` has only 1 child (`G`), $n_1 = 2 \\neq 0$ $\\implies$ **NOT full** (D False).',
        tinyExample:
          'Quick checksum on your drawn tree: does `A -> (B -> right D -> left G, C -> (E, F))` regenerate Pre `[A,B,D,G,C,E,F]` and In `[B,G,D,A,E,C,F]`? YES!',
        prereqNodeIds: ['dsa-traversals', 'dsa-tree-bounds'],
      },
    ],
    takeaways: [
      'Always **sketch the tree on paper** as you peel roots from `Pre` — never compute Postorder purely in your head.',
      'Watch 1-child left/right orientation: in `(Pre [D, G], In [G, D])`, `G` is LEFT of `D` in Inorder $\\implies$ `G` is the **left** child of `D`.',
      'Before locking your Postorder option, run a 5-second Preorder + Inorder readback on your drawn tree to confirm 100% accuracy.',
    ],
  },

  // =========================================================================
  // MODULE 9 · CH 2 (4 PYQs): Binary Search & Insertion Sort
  // =========================================================================

  // 17. GATE DA 2024 · Q.40 (m9-c2-q2)
  'm9-c2-q2': {
    questionId: 'm9-c2-q2',
    questionBreakdown: [
      {
        piece: 'worst-case number of comparisons $F(n)$ made by binary search',
        meaning:
          'Count the **maximum** comparisons needed when the target keeps landing in the **larger** surviving half at every step (until the subarray becomes empty).',
        unpackNodeIds: ['dsa-bsearch'],
      },
      {
        piece: 'on a sorted array of $n$ elements',
        meaning:
          'A contiguous sorted array `A[0..n-1]`: checking `A[mid]` costs **1 comparison** ($O(1)$ work) and immediately excludes `A[mid]` plus one entire side.',
        unpackNodeIds: ['dsa-bsearch', 'dsa-array-vs-list'],
      },
      {
        piece: 'Which recurrence correctly represents $F(n)$?',
        meaning:
          'Identify the exact triple: **(a)** number of recursive calls (`1`), **(b)** worst-case surviving subarray size (`floor(n/2)`), and **(c)** per-call comparison cost (`+ 1`).',
        unpackNodeIds: ['dsa-bsearch', 'dsa-recurrence-solve'],
      },
    ],
    whatWeAreSolvingFor:
      'Derive the exact worst-case comparison recurrence $F(n) = F(\\lfloor n/2 \\rfloor) + 1$ for binary search on an $n$-element sorted array.',
    requirements: [
      {
        id: 'm9-c2-q2-req-1',
        label: '1. Odd vs. Even Split Size After Removing `A[mid]`',
        whatYouNeed:
          'Comparing `target` against `A[mid]` costs **1** comparison and **removes `A[mid]`**, leaving $n - 1$ elements in two halves. If $n = 2k+1$ (odd), both halves have size $k = \\lfloor n/2 \\rfloor$; if $n = 2k$ (even), the halves have sizes $k-1$ and $k = \\lfloor n/2 \\rfloor$. Either way, the larger half is **$\\lfloor n/2 \\rfloor$**!',
        formulaLatex: 'F(n) = F(\\lfloor n/2 \\rfloor) + 1, \\qquad F(0) = 0',
        tinyExample:
          'Test $n = 6$ (`0..5`, `mid=2`): Left `0..1` (size `2`), Right `3..5` (size `3 = floor(6/2)`). Test $n = 1$: `F(1) = F(0) + 1 = 1` ✓.',
        prereqNodeIds: ['dsa-bsearch', 'dsa-binary-bits'],
      },
      {
        id: 'm9-c2-q2-req-2',
        label: '2. Eliminate the Three Distractors (`2F`, `n - 1`, and `ceil(n/2) + n`)',
        whatYouNeed:
          'Binary search recurses on ONLY **1** half (kills `2F(floor(n/2)) + 1`), halves rather than shrinking by 1 (kills linear search `F(n-1) + 1`), and does `1` comparison per call with `floor`, NOT `ceil` (at $n = 1$, `ceil(1/2) = 1` infinite-loops!).',
        tinyExample:
          'Plug $n = 1$ into Option D: $F(1) = F(\\lceil 1/2 \\rceil) + 1 = F(1) + 1$ $\\implies$ impossible!',
        prereqNodeIds: ['dsa-recurrence-solve', 'dsa-bsearch'],
      },
    ],
    takeaways: [
      'Binary search makes **1** recursive call (not `2`) and **1** comparison per call (not `n`), discarding `mid` every step.',
      'Always test a candidate recurrence at **$n = 1$** and **$n = 2$** — `ceil(1/2) = 1` immediately exposes infinite-loop distractors!',
      'Excluding `mid` locks the larger surviving half to **$\\lfloor n/2 \\rfloor$** for BOTH odd and even $n$.',
    ],
  },

  // 18. GATE DA 2025 · Q.27 (m9-c2-q3)
  'm9-c2-q3': {
    questionId: 'm9-c2-q3',
    questionBreakdown: [
      {
        piece: 'standard Binary Search determine whether a key exists',
        meaning:
          'Repeatedly jumps to the midpoint `mid` and discards the half that cannot contain the target — which requires BOTH **sorted order** AND **$O(1)$ direct indexing**.',
        unpackNodeIds: ['dsa-bsearch', 'dsa-array-vs-list'],
      },
      {
        piece: 'in $O(\\log n)$ worst-case time',
        meaning:
          'Total runtime (comparisons PLUS the time to reach `mid`!) must stay $O(\\log n)$ — if finding `mid` costs $\\Theta(n)$ pointer hops, total time degrades to $\\Theta(n)$!',
        unpackNodeIds: ['dsa-bsearch', 'dsa-recurrence-solve', 'dsa-big-o'],
      },
      {
        piece: 'unsorted array vs. sorted singly/doubly linked list vs. sorted contiguous array',
        meaning:
          'Test all 4 structures against BOTH requirements (Remember: a GATE MSQ is legally allowed to have **only 1** correct option!).',
        unpackNodeIds: ['dsa-array-vs-list'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify every data structure among the 4 choices that satisfies BOTH sorted order and $O(1)$ random access so standard Binary Search runs in $O(\\log n)$ worst-case time.',
    requirements: [
      {
        id: 'm9-c2-q3-req-1',
        label: '1. The Two Mandatory Conditions for $O(\\log n)$ Binary Search',
        whatYouNeed:
          'Binary search needs (1) **Sorted order** (kills Option A: unsorted array gives wrong answers!) AND (2) **$O(1)$ random access** to `mid` via `base + mid * size` (satisfied by Option C: sorted contiguous array, giving $T(n) = T(n/2) + O(1) = O(\\log n)$).',
        formulaLatex: 'T_{\\text{array}}(n) = T_{\\text{array}}(\\lfloor n/2 \\rfloor) + O(1) = O(\\log n)',
        tinyExample:
          'On a sorted array of $1000$ integers, jumping directly to index `500`, `250`, `125`, ... takes $O(1)$ per step $\\implies O(\\log n)$ total.',
        prereqNodeIds: ['dsa-bsearch', 'dsa-array-vs-list'],
      },
      {
        id: 'm9-c2-q3-req-2',
        label: '2. Why BOTH Singly and Doubly Linked Lists Degrade to $\\Theta(n)$',
        whatYouNeed:
          'Without contiguous indexing, finding the midpoint of a length-$n$ linked list takes $n/2$ pointer hops — EVEN in a **doubly** linked list (walking backward from `mid` to `mid/2` still takes $n/4$ hops!). Summing across halvings gives $\\frac{n}{2} + \\frac{n}{4} + \\frac{n}{8} + \\dots = \\Theta(n)$, killing Options B and D!',
        formulaLatex:
          'T_{\\text{list}}(n) = T_{\\text{list}}(n/2) + \\Theta(n) \\implies \\frac{n}{2} + \\frac{n}{4} + \\frac{n}{8} + \\dots = \\Theta(n)',
        tinyExample:
          'On a 1024-node sorted doubly linked list, binary search still hops $512 + 256 + 128 + \\dots \\approx 1023$ pointers — no faster than linear scan!',
        prereqNodeIds: ['dsa-array-vs-list', 'dsa-recurrence-solve'],
      },
    ],
    takeaways: [
      '$O(\\log n)$ Binary Search = **Sorted Order** + **$O(1)$ Random Access** — break either one and $O(\\log n)$ fails!',
      'A **doubly linked list** does NOT give $O(1)$ midpoint access; its binary search still satisfies $T(n) = T(n/2) + \\Theta(n) = \\Theta(n)$.',
      'Never force a second option in a GATE MSQ — **single-option MSQs** (here ONLY Option C) appear regularly in GATE DA!',
    ],
  },

  // 19. GATE DA 2026 · Q.31 (m9-c2-q4)
  'm9-c2-q4': {
    questionId: 'm9-c2-q4',
    questionBreakdown: [
      {
        piece: 'recursive binary search on a sorted array of $1000$ distinct integers',
        meaning:
          'Contiguous sorted array of size $n = 1000$ supporting $O(1)$ midpoint probes `A[mid]`.',
        unpackNodeIds: ['dsa-bsearch', 'dsa-array-vs-list'],
      },
      {
        piece: 'a single 3-way comparison (`<, ==, >`) per recursive call',
        meaning:
          'Each call executes **1** comparison against `A[mid]` and immediately discards `A[mid]` along with the ruled-out half.',
        unpackNodeIds: ['dsa-bsearch'],
      },
      {
        piece: 'target is **not** in the array, **maximum** number of 3-way comparisons',
        meaning:
          'Every call misses (`!=`) and recurses into the larger surviving half $\\lfloor n/2 \\rfloor$ until hitting an empty slice (`n = 0`).',
        unpackNodeIds: ['dsa-bsearch', 'dsa-binary-bits'],
      },
    ],
    whatWeAreSolvingFor:
      'Evaluate the worst-case number of 3-way binary search comparisons $F(1000)$ for an absent target in a 1000-element sorted array.',
    requirements: [
      {
        id: 'm9-c2-q4-req-1',
        label: '1. Apply the Exact 3-Way Comparison Closed Form $F(n) = \\lfloor \\log_2 n \\rfloor + 1$',
        whatYouNeed:
          'From $F(n) = F(\\lfloor n/2 \\rfloor) + 1$ with $F(0) = 0$, each call drops 1 bit of $n$, so $F(n) = \\lfloor \\log_2 n \\rfloor + 1$. Bracket $1000$ between powers of $2$: $2^9 = 512 \\le 1000 < 1024 = 2^{10}$, giving $9 + 1 = 10$.',
        formulaLatex:
          '2^9 = 512 \\le 1000 < 2^{10} = 1024 \\implies F(1000) = \\lfloor \\log_2 1000 \\rfloor + 1 = 10',
        tinyExample:
          'Notice the power-of-2 boundary: $F(511) = 9$, $F(512) = 10$, $F(1000) = 10$, $F(1023) = 10$, and $F(1024) = 11$!',
        prereqNodeIds: ['dsa-bsearch', 'dsa-binary-bits'],
      },
      {
        id: 'm9-c2-q4-req-2',
        label: '2. 10-Second Floor-Halving Trace Check',
        whatYouNeed:
          'Verify directly by halving with floor until reaching `0` — count every positive subarray size visited before `0`.',
        tinyExample:
          '`1000 (1) -> 500 (2) -> 250 (3) -> 125 (4) -> 62 (5) -> 31 (6) -> 15 (7) -> 7 (8) -> 3 (9) -> 1 (10) -> 0` $\\implies$ exact answer **`10`**.',
        prereqNodeIds: ['dsa-binary-bits', 'dsa-recurrence-solve'],
      },
    ],
    takeaways: [
      'Bracket $n$ as **$2^k \\le n < 2^{k+1}$** and answer **$k + 1$** — works for every single integer $n \\ge 1$ with zero off-by-one errors.',
      'For $n = 2^k$ (like $1024 = 2^{10}$), worst-case 3-way comparisons is **$k + 1 = 11$**, NOT $10$!',
      'When $n$ is around $1000$, a 10-step `n -> floor(n/2)` trace takes 10 seconds and double-checks your NAT answer.',
    ],
  },

  // 20. GATE DA 2025 · Q.29 (m9-c2-q5)
  'm9-c2-q5': {
    questionId: 'm9-c2-q5',
    questionBreakdown: [
      {
        piece: 'standard Insertion Sort (swapping adjacent out-of-order elements)',
        meaning:
          'Moves each element `A[i]` leftward via adjacent swaps while `A[j - 1] > A[j]`. Because every swap removes **1 inversion**, total swaps = **exact inversion count**!',
        unpackNodeIds: ['dsa-insertion-bubble', 'dsa-inversions'],
      },
      {
        piece: 'array `[1, 3, 5, 7, 9, 11, x, 15, 13]`',
        meaning:
          'Notice the prefix `[1, 3, 5, 7, 9, 11]` is already strictly sorted (0 swaps), and `(15, 13)` at the end ALREADY contributes **1 inversion** regardless of `x`!',
        unpackNodeIds: ['dsa-inversions'],
      },
      {
        piece: 'For which values of $x$ does Insertion Sort perform **exactly 2 swaps**?',
        meaning:
          'MSQ: since `(15, 13)` already costs `1` swap, find EVERY candidate $x \\in \\{10, 12, 14, 16\\}$ that adds **exactly 1** additional inversion (with elements to its left OR its right!).',
        unpackNodeIds: ['dsa-inversions', 'dsa-insertion-bubble'],
      },
    ],
    whatWeAreSolvingFor:
      'Find all values of $x$ among `{10, 12, 14, 16}` that make the total inversion count (total Insertion Sort swaps) of `[1, 3, 5, 7, 9, 11, x, 15, 13]` equal to **exact 2**.',
    requirements: [
      {
        id: 'm9-c2-q5-req-1',
        label: '1. Insertion Sort Swaps = Total Inversions (Baseline `(15, 13)` = 1)',
        whatYouNeed:
          'Every adjacent swap in Insertion Sort eliminates strictly 1 inversion $(p < q,\\; A[p] > A[q])$. Without `x`, `[1, 3, 5, 7, 9, 11, _, 15, 13]` already has **1** inversion: `(15, 13)`. So `x` must create **exact 1** new inversion!',
        formulaLatex:
          '\\text{Swaps}(x) = 1 + \\underbrace{|\\{a \\in \\{1,3,5,7,9,11\\} : a > x\\}|}_{\\text{inversions on LEFT}} + \\underbrace{|\\{b \\in \\{15, 13\\} : x > b\\}|}_{\\text{inversions on RIGHT}}',
        tinyExample:
          'We need `(left inversions of x) + (right inversions of x) == 1` so total swaps $= 1 + 1 = 2$.',
        prereqNodeIds: ['dsa-inversions', 'dsa-insertion-bubble'],
      },
      {
        id: 'm9-c2-q5-req-2',
        label: '2. Test All 4 Candidates (Check BOTH Left and Right Neighbors of `x`!)',
        whatYouNeed:
          '• **$x = 10$ (A):** beats nothing on right, loses to `11` on left $\\to$ `+1` inversion `(11, 10)` $\\implies$ **2 swaps ✓**.\n• **$x = 12$ (B):** fits cleanly between `11` and `13` $\\to$ `+0` $\\implies$ 1 swap ✗.\n• **$x = 14$ (C):** `0` swaps on insertion, YET beats `13` on right $\\to$ `+1` inversion `(14, 13)` (later `13` swaps past `15` and `14`) $\\implies$ **2 swaps ✓**.\n• **$x = 16$ (D):** beats BOTH `15` and `13` $\\to$ `+2` $\\implies$ 3 swaps ✗.',
        tinyExample:
          'For `x = 14`: `14` stays put (`0` swaps), `15` stays put (`0` swaps), then `13` swaps past `15` and `14` (`+2` swaps) $\\implies$ total = `2`!',
        prereqNodeIds: ['dsa-insertion-bubble', 'dsa-inversions'],
      },
    ],
    takeaways: [
      'Standard Insertion Sort total swaps ALWAYS equals the initial array’s **exact inversion count**.',
      'Never check only how far `x` moves left when inserted — an item like `x = 14` does `0` swaps itself yet forces smaller elements to its **right** (`13`) to swap past it later!',
      'Split inversions into **baseline (ignoring `x`) + left-of-`x` + right-of-`x`** to crush MSQs in 15 seconds.',
    ],
  },

  // =========================================================================
  // MODULE 9 · CH 3 (2 PYQs): Quicksort Partition & Randomized Recurrence
  // =========================================================================

  // 21. GATE DA 2024 · Q.30 (m9-c3-q2)
  'm9-c3-q2': {
    questionId: 'm9-c3-q2',
    questionBreakdown: [
      {
        piece: 'in-place Quicksort that always selects the **last element** as pivot (Lomuto partition)',
        meaning:
          'Sets `pivot = A[hi]`, initializes `i = lo - 1`, scans `j = lo..hi-1`; whenever `A[j] <= pivot`, increments `i` and swaps `A[i]` with `A[j]`, finishing with `A[i+1]` and `A[hi]`.',
        unpackNodeIds: ['dsa-quicksort-lomuto'],
      },
      {
        piece: 'skipping redundant self-swaps when `i == j`',
        meaning:
          'Only executes `swap(A[i], A[j])` when `i != j` (and final pivot swap only when `i + 1 != hi`). If `i` stays equal to `j`, **0 swaps** are counted!',
        unpackNodeIds: ['dsa-quicksort-lomuto'],
      },
      {
        piece: 'number of **swaps** performed on already-sorted `[60, 70, 80, 90, 100]`',
        meaning:
          'Asks specifically for **swaps** (NOT comparisons!) on a strictly increasing 5-element array.',
        unpackNodeIds: ['dsa-quicksort-lomuto', 'dsa-array-vs-list'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace Lomuto partition (skipping `i == j` self-swaps) across all recursive calls on the already-sorted array `[60, 70, 80, 90, 100]` to count the exact total swaps.',
    requirements: [
      {
        id: 'm9-c3-q2-req-1',
        label: '1. Lomuto Pointer Lockstep on Already-Sorted Input (`i == j` Always!)',
        whatYouNeed:
          'In `[60, 70, 80, 90, 100]` with `pivot = 100`, EVERY scanned element `A[j]` satisfies `A[j] <= 100`. So `i` increments on every single iteration (`j = 0,1,2,3 -> i = 0,1,2,3`), staying locked to `i == j`, and at the end `i + 1 = 4 == hi`! With self-swaps skipped, Pass 1 performs **0 swaps**.',
        tinyExample:
          '```python\n# A = [60, 70, 80, 90, 100], lo = 0, hi = 4, pivot = 100, i = -1\n# j=0: 60<=100 -> i=0 (i==j skip) | j=1: i=1 (skip) | j=2: i=2 (skip) | j=3: i=3 (skip)\n# Final pivot: i+1 = 4 == hi (skip) -> 0 swaps! Left = [60,70,80,90], Right = []\n```',
        prereqNodeIds: ['dsa-quicksort-lomuto'],
      },
      {
        id: 'm9-c3-q2-req-2',
        label: '2. Separate Swaps (`0`) from Comparisons ($\\binom{5}{2} = 10 = \\Theta(n^2)$)',
        whatYouNeed:
          'Every remaining recursive call (`[60,70,80,90]`, `[60,70,80]`, `[60,70]`) is ALSO already sorted with its maximum at `hi`, so EVERY call does **0 swaps** (total $= 0$). Even though comparisons hit worst-case $4 + 3 + 2 + 1 = 10$, actual swaps are strictly **`0`**!',
        formulaLatex:
          '\\text{Comparisons} = 4 + 3 + 2 + 1 = 10 = \\Theta(n^2), \\qquad \\text{Swaps (skipping } i=j\\text{)} = 0',
        tinyExample:
          'Total swaps across all 4 partition calls: $0 + 0 + 0 + 0 = \\mathbf{0}$.',
        prereqNodeIds: ['dsa-quicksort-lomuto', 'dsa-recursion-stack'],
      },
    ],
    takeaways: [
      'On an **already-sorted** array with last-element Lomuto pivot, Quicksort hits **worst-case $\\Theta(n^2)$ comparisons** yet performs **0 actual swaps** (when `i == j` self-swaps are skipped)!',
      'Always read whether the stem skips `i == j` self-swaps — naive unconditional `swap(A[i], A[j])` would count $n$ self-swaps per call instead of $0$.',
      'Never answer `10` (comparisons) when the question asks for **swaps**!',
    ],
  },

  // 22. GATE DA 2026 · Q.15 (m9-c3-q3)
  'm9-c3-q3': {
    questionId: 'm9-c3-q3',
    questionBreakdown: [
      {
        piece: 'randomized Quicksort on $n$ distinct elements (pivot chosen uniformly at random)',
        meaning:
          'Each of the $n$ sorted ranks $k \\in \\{0, 1, \\dots, n-1\\}$ is equally likely to be picked as pivot, with exact probability **$1/n$**.',
        unpackNodeIds: ['dsa-quicksort-rand'],
      },
      {
        piece: 'recurrence describes the expected running time $T(n)$',
        meaning:
          'Average the cost of recursing on **both** left and right subproblems (excluding the placed pivot!) over all $n$ equiprobable ranks, plus $O(n)$ partition overhead.',
        unpackNodeIds: ['dsa-quicksort-rand', 'dsa-recurrence-solve'],
      },
      {
        piece: 'Options contrasting `T(n-k-1)` vs `T(n-k)`, `1/n` vs no `1/n`, and 2 calls vs 1 call',
        meaning:
          'Each distractor breaks ONE exact invariant of Randomized Quicksort: pivot exclusion (`-1`), probability averaging (`1/n`), or recursing on both sides (Quicksort vs Quickselect).',
        unpackNodeIds: ['dsa-quicksort-rand'],
      },
    ],
    whatWeAreSolvingFor:
      'Select the exact expected-time recurrence for Randomized Quicksort by enforcing uniform probability `1/n`, pivot exclusion (`k` and `n - k - 1`), and two-sided recursion plus $O(n)$ partition work.',
    requirements: [
      {
        id: 'm9-c3-q3-req-1',
        label: '1. Exact 3-Block Partition + Law of Total Expectation',
        whatYouNeed:
          'When the uniform random pivot has rank $k + 1$ ($k \\in \\{0, \\dots, n-1\\}$, probability $1/n$), partitioning in $O(n)$ splits the array into `[ k smaller | 1 pivot | n - k - 1 larger ]`. Averaging `T(k) + T(n - k - 1)` over all $n$ ranks gives $\\frac{1}{n}\\sum_{k=0}^{n-1}[T(k) + T(n - k - 1)] + O(n)$.',
        formulaLatex:
          'T(n) = \\frac{1}{n}\\sum_{k=0}^{n-1}\\big[T(k) + T(n - k - 1)\\big] + O(n)',
        tinyExample:
          'Check $k = 0$ (pivot is the minimum): subproblems are $T(0)$ and $T(n - 1)$ — sizes sum to $n - 1$, never putting $T(n)$ on the RHS!',
        prereqNodeIds: ['dsa-quicksort-rand', 'dsa-recurrence-solve'],
      },
      {
        id: 'm9-c3-q3-req-2',
        label: '2. Spot and Kill All Three Precision Distractors (B, C, D)',
        whatYouNeed:
          '• **Option B (`T(k) + T(n - k)`):** forgets to exclude the pivot — at $k = 0$ illegally puts $T(n)$ on the RHS!\n• **Option C (no `1/n`):** sums all $n$ outcomes instead of taking their expectation.\n• **Option D (`T(k)` only):** recurses on ONLY ONE side — that is **Randomized Quickselect** ($O(n)$), NOT Quicksort!',
        tinyExample:
          'Quickselect ($O(n)$) discards one side; Quicksort ($O(n \\log n)$) MUST sort BOTH `T(k)` and `T(n - k - 1)`.',
        prereqNodeIds: ['dsa-quicksort-rand', 'dsa-big-o'],
      },
    ],
    takeaways: [
      'Always plug **$k = 0$** into a Quicksort recurrence: `T(0) + T(n - 1)` is valid, whereas `T(0) + T(n)` immediately catches the missing `- 1` pivot exclusion!',
      'Verify **both** recursive calls are present — dropping `T(n - k - 1)` turns Quicksort into **Quickselect**.',
      'Check the **`1/n`** probability multiplier outside $\\sum_{k=0}^{n-1}$ for any uniform-random-pivot expectation.',
    ],
  },
}
