import type { LeanPrereqNode } from '../types'

/**
 * DBMS & Data Warehousing recursive prerequisite graph (bottom-up down to Level 0).
 * Every node is concise (exact definition + rules/formula + 1 tiny example, zero fluff)
 * and links to deeper nodes until Level 0 (needs nothing prior).
 */
export const DBMS_PREREQ_NODES: Record<string, LeanPrereqNode> = {
  // =========================================================================
  // LEVEL 0 — ROCK-BOTTOM BASICS (ZERO PRIOR KNOWLEDGE NEEDED)
  // =========================================================================
  'db-relation-tuple': {
    id: 'db-relation-tuple',
    level: 0,
    title: 'Relation (Table), Schema & Tuple (Row)',
    symbol: '$R(A_1, A_2, \\dots, A_k),\\; t \\in R,\\; t[A]$',
    definition:
      'A **relation** $R(A_1, \\dots, A_k)$ is simply a flat database table: the **schema** names the columns (attributes) $A_1, \\dots, A_k$, and each row is a **tuple** $t \\in R$. Writing $t[A]$ means "read the value stored in column $A$ of row $t$."',
    formulaOrRules: [
      '**Schema vs. Instance:** $R(A, B)$ is the fixed blueprint (columns); $r$ is the actual set of rows currently stored in $R$.',
      '**First Normal Form (1NF) Atomicity:** Every cell $t[A]$ must hold ONE single indivisible value — never a comma-separated list like `{98111, 98222}`.',
      '**Mathematical Set Rule:** In Relational Algebra and Calculus, a relation is a strict **set** of tuples (no duplicate rows, row order does not matter).',
    ],
    miniExample:
      'In `Loan(lno, branch)` with tuple $t = (\\text{"L1"}, \\text{"B1"})$, $t[\\text{lno}] = \\text{"L1"}$ and $t[\\text{branch}] = \\text{"B1"}$.',
    dependsOn: [],
  },

  'db-er-basics': {
    id: 'db-er-basics',
    level: 0,
    title: 'ER Entities, Attributes (Composite vs. Multi-Valued) & Relationships',
    symbol: '$E_1 \\text{ --- } \\langle R \\rangle \\text{ --- } E_2$',
    definition:
      'An **Entity-Relationship (ER) diagram** sketches real-world objects (**entities**, rectangles), their properties (**attributes**, ovals), and links between objects (**relationships**, diamonds) before turning them into relational tables.',
    formulaOrRules: [
      '**Strong Entity:** Has its own unique key attribute (underlined) and always gets its own table ($+1$ table).',
      '**Simple & Composite Attributes ($+0$ extra tables):** A simple attribute (`Age`) is 1 column; a **composite** attribute (`Address(Street, City, Pin)`) holds ONE structured value per entity and flattens directly into scalar columns in the same table.',
      '**Multi-Valued Attribute ($+1$ extra table):** Drawn as a double oval (e.g., `PhoneNumbers`); because one entity can hold a *set* of values, 1NF/3NF forces a separate table `(Entity_PK, AttrValue)`.',
    ],
    miniExample:
      '`Student(SID, Name(First, Last), Phones)` flattens `First, Last` into `Student` ($+0$ tables) but extracts `Phones` into `StudentPhone(SID, Phone)` ($+1$ table).',
    dependsOn: [],
  },

  'db-sql-basics': {
    id: 'db-sql-basics',
    level: 0,
    title: 'SQL DDL Tables & Basic SELECT–FROM–WHERE',
    symbol: '`SELECT ... FROM ... WHERE ...`',
    definition:
      '**SQL** defines tables via Data Definition Language (`CREATE TABLE` with column types and constraints) and queries them via `SELECT` (columns to output), `FROM` (source tables), and `WHERE` (row filter condition).',
    formulaOrRules: [
      '**Bag (Multiset) Default:** Unlike Relational Algebra, SQL `SELECT col` keeps duplicate rows unless you explicitly write `SELECT DISTINCT col`.',
      '**Table Aliases:** Writing `FROM Account A1` gives `Account` a local nickname `A1` so you can compare two rows of the same table (`A1.Balance` vs `A2.Balance`).',
      '**Column Constraints:** Constraints like `PRIMARY KEY`, `UNIQUE`, `NOT NULL`, and `REFERENCES` apply ONLY to the exact columns where they are declared.',
    ],
    miniExample:
      '```sql\nSELECT LoanID\nFROM Loan\nWHERE Amount > 400;\n```\nScans every row of `Loan`, keeps rows with `Amount > 400`, and outputs their `LoanID` values.',
    dependsOn: [],
  },

  'db-disk-block': {
    id: 'db-disk-block',
    level: 0,
    title: 'Disk Block Size (B), Search Key (K) & Pointers (P_node, P_rec)',
    symbol: '$B,\\; K,\\; P_{\\text{node}},\\; P_{\\text{rec}}$',
    definition:
      'Databases read and write disk in fixed-size pages called **blocks** of $B$ bytes. Tree indexes pack search keys ($K$ bytes) and two distinct pointer types into each block — **node (block) pointers** ($P_{\\text{node}}$) and **data record pointers** ($P_{\\text{rec}}$).',
    formulaOrRules: [
      '**$P_{\\text{node}}$ (Tree/Block Pointer):** Points from one index node to another index node (a child block or the next sibling leaf block).',
      '**$P_{\\text{rec}}$ (Data Record Pointer):** Points straight to the actual table row (tuple) on disk.',
      '**Floor Capacity Rule:** Because partial keys or partial pointers cannot fit in a block, maximum capacity is always rounded **down** with floor ($\\lfloor \\cdot \\rfloor$).',
    ],
    miniExample:
      'If a block holds $B = 4096\\text{ bytes}$ and each entry takes $21\\text{ bytes}$, you can pack at most $\\lfloor 4096 / 21 \\rfloor = 195$ entries (never $196$).',
    dependsOn: [],
  },

  'db-mean-sd': {
    id: 'db-mean-sd',
    level: 0,
    title: 'Mean (μ), Standard Deviation (σ) & Min/Max Range',
    symbol: '$\\mu,\\; \\sigma,\\; [\\min, \\max]$',
    definition:
      'Every numerical column in a dataset has two common summary pairs: its **center and typical spread** (mean $\\mu$ and standard deviation $\\sigma$), and its **extreme endpoints** (minimum and maximum values).',
    formulaOrRules: [
      '**Mean ($\\mu$):** The arithmetic average — the center balance point of the column.',
      '**Standard Deviation ($\\sigma$):** The typical distance of values from $\\mu$ (measured in the same units as the column).',
      '**Sign Intuition:** Any value $v > \\mu$ lies *above* the mean ($v - \\mu > 0$); any value $v < \\mu$ lies *below* the mean ($v - \\mu < 0$).',
    ],
    miniExample:
      'For `income` with $\\mu = 96{,}000$ and $\\sigma = 21{,}000$, an income of $106{,}000$ sits $10{,}000$ above the mean — just under half a standard deviation ($+0.476\\sigma$).',
    dependsOn: [],
  },

  'db-olap-cube': {
    id: 'db-olap-cube',
    level: 0,
    title: 'OLAP Data Cube, Dimensions & Concept Hierarchies',
    symbol: '$\\text{City} \\prec \\text{State} \\prec \\text{Country} \\prec \\text{ALL}$',
    definition:
      'An **OLAP Data Cube** organizes historical business facts (like `SUM(Amount)`) along categorical axes called **dimensions** (e.g., `Product`, `Time`, `Location`), where each dimension can climb a **concept hierarchy** from fine detail up to the grand summary **`ALL`**.',
    formulaOrRules: [
      '**Dimension vs. Measure:** Dimensions (`Product`, `Month`, `Country`) are the grouping axes; measures (`Sales`, `Units`) are the numbers aggregated inside each cell.',
      '**Concept Hierarchy Ordering:** Finer granularity sits at the bottom (`City`) and coarser summaries sit higher (`State` $\\to$ `Country` $\\to$ `ALL`).',
      '**The Implicit `ALL` Apex:** Every dimension can also be completely collapsed/omitted into a grand total (`ALL`, represented as `NULL` in SQL `CUBE`).',
    ],
    miniExample:
      'In a 2D `Sales(D1, D2, Amount)` cube, `(D1="A", D2="X")` is one base cell, `(D1="A", D2=ALL)` is a row subtotal, and `(ALL, ALL)` is the grand total.',
    dependsOn: [],
  },

  // =========================================================================
  // LEVEL 1 — CORE BUILDING BLOCKS
  // =========================================================================
  'db-er-card': {
    id: 'db-er-card',
    level: 1,
    title: 'ER Cardinality (1:1, 1:N, M:N), Participation & Minimum 3NF Tables',
    symbol: '$T_{\\min} = |E_{\\text{strong}}| + |E_{\\text{weak}}| + |R_{M:N}| + |A_{\\text{MV}}| - |R_{1:1\\text{ total-both}}|$',
    definition:
      '**Cardinality** ($1:1, 1:N, M:N$) states the *maximum* links per entity, while **participation** (partial = single line $\\ge 0$; total = double line $\\ge 1$) states the *minimum*. Together they determine the exact minimum number of 3NF tables.',
    formulaOrRules: [
      '**$1:N$ Relationship ($+0$ tables):** Always merges into the **$N$-side** entity table by adding the $1$-side PK as a Foreign Key.',
      '**$M:N$ Relationship ($+1$ bridge table — ALWAYS!):** Even with **total participation on both sides**, an $M:N$ relationship NEVER merges into either entity (merging repeats attributes and breaks 2NF/3NF!).',
      '**$1:1$ Collapse Rule ($-1$ table ONLY here):** Two strong entities merge into 1 single table ONLY when linked by a $1:1$ relationship with **total participation on BOTH sides**.',
      '**Multi-Valued ($+1$) vs. Composite ($+0$):** Add $+1$ table per multi-valued attribute; composite and derived attributes add $0$ tables.',
    ],
    miniExample:
      '2 strong entities + 1 multi-valued attribute + 1 composite attribute + 1 total-both $M:N$ relationship $= 2 + 1 + 0 + 1 = \\mathbf{4}$ tables in 3NF.',
    dependsOn: ['db-er-basics', 'db-relation-tuple'],
  },

  'db-relation-key': {
    id: 'db-relation-key',
    level: 1,
    title: 'Primary Key, Foreign Key & Referential Integrity Matrix',
    symbol: '$\\forall t \\in S:\\; t[E] = \\text{NULL} \\;\\lor\\; t[E] \\in \\Pi_A(R)$',
    definition:
      'A **Primary Key (PK)** uniquely and non-nullably identifies every row (`UNIQUE + NOT NULL`). A **Foreign Key (FK)** in child table $S.E$ references a PK/UNIQUE key in parent table $R.A$, forbidding dangling pointers.',
    formulaOrRules: [
      '**PK vs. Bare FK Rules:** A `PRIMARY KEY` forbids BOTH `NULL` and duplicates. A bare `FOREIGN KEY` (without `UNIQUE` or `NOT NULL`) **allows BOTH `NULL` and duplicate values**!',
      '**Referential Integrity Invariant:** Every non-`NULL` value in child column $S.E$ must currently exist in parent column $\\Pi_A(R)$.',
      '**4-Operation Safety Matrix ("Grow Parent, Shrink Child"):** **Insert into Parent $R$** and **Delete from Child $S$** NEVER violate FK integrity. **Delete from Parent $R$** and **Insert into Child $S$** CAN violate it!',
    ],
    miniExample:
      'Parent `Person(aadhaar PK)` $= \\{111\\}$; Child `Customer(email PK, aadhaar FK)` legally holds `("a@x", 111)`, `("b@x", 111)` (duplicate FK!), and `("c@x", NULL)` (NULL FK!), while `email` can never be `NULL`.',
    dependsOn: ['db-relation-tuple', 'db-sql-basics', 'set-notation'],
  },

  'db-fd-closure': {
    id: 'db-fd-closure',
    level: 1,
    title: 'Functional Dependency (X → Y) & Attribute Closure (X⁺)',
    symbol: '$X \\to Y,\\quad (X \\to Y) \\in F^+ \\iff Y \\subseteq X^+$',
    definition:
      'A **Functional Dependency (FD)** $X \\to Y$ means "knowing the values of column set $X$ uniquely fixes the values of column set $Y$." The **attribute closure** $X^+$ is the set of ALL attributes reachable from $X$ by repeatedly firing FDs in $F$.',
    formulaOrRules: [
      '**Closure Algorithm:** Start with `res = X`. Loop: whenever an FD $\\alpha \\to \\beta \\in F$ has its **ENTIRE** left-hand side $\\alpha \\subseteq \\text{res}$, add $\\beta$ to `res`. Stop when nothing new can be added.',
      '**Composite LHS Lock Rule:** An FD like $WX \\to Y$ ONLY fires if **BOTH** $W$ and $X$ are already inside `res` — having $X$ alone is never enough!',
      '**Exact $F^+$ Membership Test:** A candidate FD $\\alpha \\to \\beta$ is derivable from $F$ ($\\in F^+$) if and only if $\\beta \\subseteq \\alpha^+$. Never guess Armstrong axioms by hand when closure is 100% deterministic!',
    ],
    miniExample:
      'With $F = \\{U \\to V,\\; V \\to X,\\; WX \\to Y\\}$: $V^+ = \\{V, X\\}$ (cannot fire $WX \\to Y$ without $W$), whereas $(VW)^+ = \\{V, W, X, Y\\}$.',
    dependsOn: ['db-relation-tuple', 'set-notation'],
  },

  'db-cand-key': {
    id: 'db-cand-key',
    level: 1,
    title: 'Superkey, Candidate Key, Prime Attributes & L-M-R Engine',
    symbol: '$K^+ = R \\text{ (minimal)},\\quad L \\subseteq \\text{every CK}$',
    definition:
      'A **Superkey** is any attribute set $S$ whose closure covers the entire table ($S^+ = R$). A **Candidate Key (CK)** is a **minimal** superkey (removing any single attribute drops its closure below $R$). Any attribute inside at least one CK is **prime**; all others are **non-prime**.',
    formulaOrRules: [
      '**L-only (never on any RHS):** Must belong to **EVERY** candidate key (no FD can ever produce these attributes!).',
      '**R-only (never on any LHS):** Can **NEVER** belong to a minimal candidate key (if derivable from other attributes, adding an R-only attribute triggers zero new FDs).',
      '**Middle ($M$, on both LHS & RHS):** Start from core $L$; if $L^+ \\neq R$, expand by adding attributes from $M$ one level at a time, pruning any superset of an already-found CK.',
    ],
    miniExample:
      'On $R(A,B,C,D,E)$ with $\\{A \\to BC,\\; CD \\to E,\\; E \\to A\\}$: $L = \\{D\\}$ (mandatory), $R_{\\text{only}} = \\{B\\}$ (excluded), $M = \\{A,C,E\\}$ $\\implies$ CKs are $AD, CD, ED$.',
    dependsOn: ['db-fd-closure'],
  },

  'db-ra-ops': {
    id: 'db-ra-ops',
    level: 1,
    title: 'Relational Algebra Operators (σ, π, ⋈, ∪, −) & Set Identities',
    symbol: '$\\sigma_p,\\; \\pi_A,\\; R \\bowtie S,\\; A - B = \\emptyset \\iff A \\subseteq B$',
    definition:
      '**Relational Algebra (RA)** builds queries step-by-step using procedural operators over **sets** of tuples: Selection ($\\sigma$) filters rows, Projection ($\\pi$) picks columns (deduplicating automatically), Natural Join ($\\bowtie$) matches rows on shared column names, and Set operators ($\\cup, \\cap, -$) combine same-schema sets.',
    formulaOrRules: [
      '**Read Nested RA Inside-Out:** Evaluate the innermost $\\sigma$ / $\\bowtie$ first, tracking the exact columns surviving each step.',
      '**Existential Nature of $\\sigma, \\bowtie, \\pi$:** A pipeline using ONLY Selection, Join, and Projection expresses **"at least one"** ($\\exists$). You need Set Difference ($-$) for **"only"** and Division ($\\div$) for **"every/all."**',
      '**Empty-Difference Subset Identity:** $A - B = \\emptyset \\iff A \\subseteq B$ ("every element of $A$ lies inside $B$"). Note that union $D \\cup F$ is inclusive ("$D$ or $F$, or both").',
    ],
    miniExample:
      '$\\Pi_{\\text{name}}(\\text{Team}) - (\\Pi_{\\text{name}}(\\text{Defender}) \\cup \\Pi_{\\text{name}}(\\text{Forward})) = \\emptyset$ translates cleanly to: every `Team` player is in `Defender` or `Forward` (or both).',
    dependsOn: ['db-relation-tuple', 'set-notation'],
  },

  'db-trc': {
    id: 'db-trc',
    level: 1,
    title: 'Tuple Relational Calculus (TRC) & Set Semantics',
    symbol: '$\\{ t \\mid \\exists x \\in X\\,(t[A] = x[A] \\land \\dots) \\}$',
    definition:
      '**Tuple Relational Calculus (TRC)** writes a query declaratively as a set-builder expression $\\{ t \\mid P(t) \\}$ describing *what* tuples $t$ belong to the output rather than *how* to compute them.',
    formulaOrRules: [
      '**Free Variable $t$ Defines Output Schema:** Inspect every `t[col]` constraint to see which columns $t$ has (e.g., only `t[A]` means 1-column output `(A)`).',
      '**Existential Quantifier ($\\exists x \\in X$):** Means "there exists **at least one** row $x$ in table $X$ making the inner formula true" (equivalent to joining/filtering in RA).',
      '**Strict Set Deduplication (Top GATE Trap!):** Because $\\{ t \\mid P(t) \\}$ is a mathematical **set**, identical output tuples collapse into ONE row — unlike SQL `SELECT A` without `DISTINCT`!',
    ],
    miniExample:
      'If $x = (1, 10)$ and $x = (1, 30)$ both produce witness matches for $t[A] = 1$, TRC outputs `(1)` **once**, not twice!',
    dependsOn: ['db-relation-tuple', 'set-notation'],
  },

  'db-sql-order': {
    id: 'db-sql-order',
    level: 1,
    title: 'SQL Execution Order, Self-Joins & GROUP BY Legality',
    symbol: '`FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT`',
    definition:
      'Although SQL is written `SELECT ... FROM ...`, the engine ALWAYS evaluates clauses in a fixed logical pipeline — and `GROUP BY` strictly restricts which columns may appear unaggregated in `SELECT`.',
    formulaOrRules: [
      '**Exact Logical Order:** `1. FROM / JOIN` $\\to$ `2. WHERE` (row filter) $\\to$ `3. GROUP BY` (bucket rows) $\\to$ `4. HAVING` (group filter) $\\to$ `5. SELECT` (project & aggregates) $\\to$ `6. ORDER BY`.',
      '**`GROUP BY` Legality Rule:** Every column in `SELECT` MUST either appear in `GROUP BY` (or be functionally determined by it) OR sit inside an aggregate (`COUNT`, `SUM`, `MAX`). Writing `SELECT EmpID, COUNT(*) FROM Employee GROUP BY TeamID` is **illegal SQL**!',
      '**Self-Join Pattern:** Joining `Employee E1 JOIN Employee E2 ON E1.TeamID = E2.TeamID` pairs every employee with every teammate; then `GROUP BY E1.EmpID` legally counts `COUNT(*)` per employee.',
    ],
    miniExample:
      'With `{(101, 1), (102, 1)}`, self-joining on `TeamID` gives 4 pairs (`101` paired with `101,102`; `102` paired with `101,102`), so `GROUP BY E1.EmpID` returns `(101, 2)` and `(102, 2)`.',
    dependsOn: ['db-sql-basics'],
  },

  'db-sql-null': {
    id: 'db-sql-null',
    level: 1,
    title: 'SQL NULL, 3-Valued Logic & Aggregate Behavior (COUNT / MAX)',
    symbol: '`x > NULL → UNKNOWN`, `COUNT(*)` vs `MAX(col)`',
    definition:
      'In SQL, `NULL` means "unknown/missing" and triggers **3-valued logic** (`TRUE`, `FALSE`, `UNKNOWN`). Meanwhile, aggregate functions like `COUNT(*)` and `MAX(col)` treat rows, ties, and `NULL`s by exact fixed rules.',
    formulaOrRules: [
      '**`WHERE` Keeps ONLY `TRUE`:** Any comparison against `NULL` (like `Amount > NULL`) yields `UNKNOWN`, which `WHERE` discards just like `FALSE`.',
      '**`COUNT(*)` Counts Every Row (Including Duplicates & Ties):** If two rows both have `Balance = 300`, `COUNT(*)` counts them as **2 rows**, NOT 1 distinct value.',
      '**`MAX(col)` on Non-Empty vs. Empty Sets:** Returns the single largest non-`NULL` value; if zero rows pass `WHERE`, `MAX(col)` returns `NULL` (whereas `COUNT(*)` returns `0`).',
    ],
    miniExample:
      'On balances `[100, 300, 300, 500, 800]`, rows strictly `< 500` are `{100, 300, 300}` $\\implies$ `COUNT(*)` returns **3** (both `300` rows count!).',
    dependsOn: ['db-sql-basics'],
  },

  'db-subquery': {
    id: 'db-subquery',
    level: 1,
    title: 'Uncorrelated vs. Correlated Scalar Subqueries',
    symbol: '`WHERE A1.val > (SELECT agg FROM ...)`',
    definition:
      'A **scalar subquery** returns a single value (1 row, 1 column) used inside a `SELECT` or `WHERE` expression. It is **uncorrelated** if it stands alone (runs once) and **correlated** if it references an outer table alias (re-runs once per outer row).',
    formulaOrRules: [
      '**Uncorrelated Scalar Subquery:** References NO outer alias $\\implies$ evaluate it **once** into a plain number (e.g., `400`), substitute that constant into the outer `WHERE`, and filter!',
      '**Correlated Scalar Subquery:** References an outer alias like `E1.TeamID` or `A1.Balance` $\\implies$ run a mental `for`-loop over every outer row, plugging its value into the inner query each time.',
      '**Strict `>` vs. `>=` Tie Rule:** In correlated rank comparisons (`A2.Balance > A1.Balance` vs `A3.Balance < A1.Balance`), rows tied equal to `A1.Balance` satisfy NEITHER strict `>` nor strict `<`!',
    ],
    miniExample:
      '```sql\nSELECT E1.EmpID, (\n  SELECT COUNT(*)\n  FROM Employee E2\n  WHERE E2.TeamID = E1.TeamID\n) AS TeamSize\nFROM Employee E1;\n```\nRuns the inner `COUNT(*)` once for each `E1` row using that row’s `E1.TeamID`.',
    dependsOn: ['db-sql-order', 'db-sql-null'],
  },

  'db-btree': {
    id: 'db-btree',
    level: 1,
    title: 'B-Tree vs. B+ Tree & Hash vs. Ordered Index Selection',
    symbol: '`Range (>, <, BETWEEN): B+ Tree ONLY` | `Equality (=): B+ Tree OR Hash`',
    definition:
      'A **B+ Tree** moves ALL data record pointers ($P_{\\text{rec}}$) down to horizontally linked leaves (leaving internal nodes as lean routing signposts), while a **Hash Index** maps exact keys directly to random buckets via a hash function $h(k)$.',
    formulaOrRules: [
      '**B-Tree vs. B+ Tree Internal Node:** B-Tree internal nodes carry $P_{\\text{rec}}$ beside every key; **B+ Tree internal nodes carry ZERO $P_{\\text{rec}}$** (boosting branching fanout $p$!).',
      '**Ordered Range Queries (`>`, `<`, `BETWEEN`, `ORDER BY`):** Accelerated **ONLY by a B+ Tree** (descend to start key in $O(\\log_p N)$, then walk linked leaves). A Hash index scrambles sort order and is **useless** for ranges!',
      '**Equality (`=`) & Equijoins (`M.GenreID = G.ID`):** Accelerated by **BOTH** Hash indexes ($O(1)$ expected) AND B+ Tree indexes ($O(\\log_p N)$) — never reject a B+ Tree on an `=` predicate!',
    ],
    miniExample:
      'For `WHERE G.Name = "Comedy" AND M.Rating > 3.4`: `Rating > 3.4` REQUIRES a B+ Tree; `G.Name = "Comedy"` works with either Hash or B+ Tree.',
    dependsOn: ['db-disk-block'],
  },

  'db-normalization-scale': {
    id: 'db-normalization-scale',
    level: 1,
    title: 'Data Normalization: Z-Score vs. Min-Max Scaling',
    symbol: '$z = \\frac{v - \\mu}{\\sigma} \\quad \\text{vs.} \\quad v\' = \\frac{v - \\min}{\\max - \\min}$',
    definition:
      'Feature normalization rescales numeric attributes before ML or warehouse analysis. **Z-score normalization** measures how many standard deviations $v$ sits from the mean $\\mu$, whereas **Min-Max normalization** linearly squashes $[\\min, \\max]$ into $[0, 1]$ (or $[\\text{new\\_min}, \\text{new\\_max}]$).',
    formulaOrRules: [
      '**Z-Score Formula:** $$z = \\frac{v - \\mu}{\\sigma}$$ Uses **ONLY** $\\mu$ and $\\sigma$ — cross out $\\min$ and $\\max$ immediately if the problem gives them as decoys!',
      '**Min-Max Formula:** $$v\' = \\frac{v - \\min}{\\max - \\min}(\\text{new\\_max} - \\text{new\\_min}) + \\text{new\\_min}$$ Uses **ONLY** $\\min$ and $\\max$ (ignores $\\mu, \\sigma$).',
      '**Quick Sign Check for Z-Score:** $v > \\mu \\implies z > 0$; $v = \\mu \\implies z = 0$; $v < \\mu \\implies z < 0$.',
    ],
    miniExample:
      'With $\\mu = 96{,}000$, $\\sigma = 21{,}000$, $\\min = 12{,}000$, $\\max = 180{,}000$: z-score of $v = 106{,}000$ is $(106 - 96)/21 = 10/21 \\approx 0.476$ (ignoring $\\min, \\max$!).',
    dependsOn: ['db-mean-sd'],
  },

  'db-olap-ops': {
    id: 'db-olap-ops',
    level: 1,
    title: 'OLAP Operations: Roll-up, Drill-down, Slice, Dice & Pivot',
    symbol: '`Roll-up (↑ coarser)` | `Drill-down (↓ finer)` | `Slice (fix 1 dim)`',
    definition:
      'OLAP queries navigate a multidimensional cube by changing aggregation granularity along a concept hierarchy (**Roll-up / Drill-down**), filtering dimensions (**Slice / Dice**), or rotating display axes (**Pivot**).',
    formulaOrRules: [
      '**Roll-up (Climb UP hierarchy):** Aggregates from finer to coarser granularity (e.g., `State` $\\to$ `Country`, or dropping a dimension into `ALL`) $\\implies$ fewer, more summarized rows.',
      '**Drill-down (Dig DOWN hierarchy):** Disaggregates from coarser to finer detail (e.g., `Country` $\\to$ `State`, or adding a new dimension) $\\implies$ more detailed rows.',
      '**Slice vs. Dice vs. Pivot:** **Slice** fixes 1 dimension to a single value (reduces 3D $\\to$ 2D); **Dice** selects a sub-range on $\\ge 2$ dimensions; **Pivot** only rotates existing axes.',
    ],
    miniExample:
      'Changing `(Product Type, Month, Country)` $\\to$ `(Product Type, Month, State)` keeps 3 dimensions and steps *down* to finer geography $\\implies$ **Drill-down**.',
    dependsOn: ['db-olap-cube'],
  },

  // =========================================================================
  // LEVEL 2 — DERIVED & SPECIALIZED TOOLS
  // =========================================================================
  'db-normal-forms': {
    id: 'db-normal-forms',
    level: 2,
    title: 'Normal Forms Ladder: 2NF, 3NF & BCNF Exact Tests',
    symbol: '`2NF` $\\supset$ `3NF` $\\supset$ `BCNF`',
    definition:
      'Higher normal forms eliminate redundancy anomalies by testing every non-trivial FD $X \\to Y$ ($Y \\nsubseteq X$) against the table’s **complete** set of Candidate Keys.',
    formulaOrRules: [
      '**2NF (No Partial Dependency):** Fails iff a **proper subset** of some CK determines a **non-prime** attribute. Note: a *non-prime $\\to$ non-prime* FD (like $E \\to DG$) is transitive, NOT partial — so it **passes 2NF**!',
      '**3NF (Superkey OR Prime RHS):** Passes iff for every non-trivial $X \\to Y$, either **$X$ is a superkey** OR **every attribute in $Y$ is prime**.',
      '**BCNF (Strict Superkey LHS):** Passes iff for every non-trivial $X \\to Y$, **$X$ is a superkey** (no prime-RHS loophole!).',
    ],
    miniExample:
      'With CKs $\\{A, BC\\}$ (primes $\\{A,B,C\\}$), FD $E \\to DG$ has non-prime $E$ (not a proper subset of any CK, not a superkey) and non-prime $D, G$ $\\implies$ **passes 2NF**, **fails 3NF & BCNF**.',
    dependsOn: ['db-cand-key', 'db-fd-closure'],
  },

  'db-lossless': {
    id: 'db-lossless',
    level: 2,
    title: 'Lossless Join vs. Dependency-Preserving Decomposition',
    symbol: '$R_1 \\bowtie R_2 = R \\quad \\text{vs.} \\quad (F_{R_1} \\cup F_{R_2})^+ = F^+$',
    definition:
      'Splitting $R$ into $R_1, R_2$ is **lossless** if joining them back recovers the exact original tuples without spurious rows, and **dependency-preserving** if every original FD can be enforced locally inside a single fragment table without joining.',
    formulaOrRules: [
      '**Binary Lossless Test:** $R_1 \\cap R_2 \\to R_1$ OR $R_1 \\cap R_2 \\to R_2$ (the common column set must be a superkey of at least one fragment).',
      '**Dependency Preservation:** Every FD in $F$ must follow from the FDs wholly contained inside $R_1$ and $R_2$ individually: $(F_{R_1} \\cup F_{R_2})^+ = F^+$.',
      '**3NF vs. BCNF Trade-off:** 3NF ALWAYS achieves both lossless join AND dependency preservation. BCNF ALWAYS achieves lossless join, but may **lose an FD** across $R_1, R_2$ — forcing the DBMS to run expensive **Joins ($R_1 \\bowtie R_2$)** on inserts/updates to validate that FD!',
    ],
    miniExample:
      'Splitting $R(A,B,C)$ with $\\{AB \\to C,\\; C \\to B\\}$ into BCNF $R_1(C,B)$ and $R_2(A,C)$ is lossless ($C \\to B$), but loses $AB \\to C$ — checking $AB \\to C$ on insert requires $R_1 \\bowtie R_2$.',
    dependsOn: ['db-normal-forms', 'db-ra-ops'],
  },

  'db-ra-division': {
    id: 'db-ra-division',
    level: 2,
    title: 'Relational Division (R ÷ S) for "EVERY / ALL" Queries',
    symbol: '$R(X, Y) \\div S(Y) = \\{ x \\in \\pi_X(R) \\mid \\forall y \\in S,\\; (x, y) \\in R \\}$',
    definition:
      '**Relational Division** $R(X, Y) \\div S(Y)$ answers universal ("for EVERY") queries: it returns every $X$-value in dividend $R$ that appears paired with **EVERY** distinct $Y$-value present in divisor $S$.',
    formulaOrRules: [
      '**Schema Rule:** Divisor columns $Y$ must be a subset of dividend columns $(X, Y)$; the result has only the remaining columns $X$.',
      '**Fast Checklist Method:** (1) List all distinct values in $S$ (deduplicated!). (2) Group $R$ by each $x$-candidate and list its distinct $y$-values. (3) Keep $x$ iff its $y$-set is a superset of $S$.',
      '**Double-Negation Equivalence:** $R \\div S = \\pi_X(R) - \\pi_X\\big((\\pi_X(R) \\times S) - R\\big)$ (all candidates minus candidates missing at least one $y \\in S$).',
    ],
    miniExample:
      'If $S = \\{B_1, B_2, B_3\\}$ and `Anil` has $\\{B_1, B_2, B_3\\}$ while `Bina` has $\\{B_1, B_2\\}$, then $R \\div S = \\{\\text{Anil}\\}$ ($1$ tuple).',
    dependsOn: ['db-ra-ops'],
  },

  'db-bplustree': {
    id: 'db-bplustree',
    level: 2,
    title: 'B+ Tree Non-Leaf Fanout Formula & Copy-Up / Push-Up Splits',
    symbol: '$p \\cdot P_{\\text{node}} + (p - 1)K \\le B \\implies p = \\left\\lfloor \\frac{B + K}{P_{\\text{node}} + K} \\right\\rfloor$',
    definition:
      'A B+ Tree non-leaf (internal) node of order $p$ packs $p$ child node pointers and $(p - 1)$ routing keys inside one disk block of size $B$ (with **ZERO** data record pointers!). During insertion overflows, leaves **copy up** while internal nodes **push up**.',
    formulaOrRules: [
      '**Non-Leaf Byte Budget (Drop $P_{\\text{rec}}$!):** $p \\cdot P_{\\text{node}} + (p - 1)K \\le B \\implies p = \\lfloor (B + K)/(P_{\\text{node}} + K) \\rfloor$. Never include $P_{\\text{rec}}$ in a B+ Tree internal node!',
      '**Leaf Split = COPY UP:** When a leaf overflows, split its keys across two leaves and **copy** the first key of the right leaf into the parent (every data key MUST remain at the leaf level!).',
      '**Internal Split = PUSH UP:** When an internal node overflows, split around its exact middle key and **move (push)** that middle key up into the parent — do NOT leave a duplicate behind in either split child!',
    ],
    miniExample:
      'With $B=4096, P_{\\text{node}}=10, K=11, P_{\\text{rec}}=12$: ignore $12$, solve $10p + 11(p-1) \\le 4096 \\implies 21p \\le 4107 \\implies p = 195$. On splits: leaf `[1,2,3]` copies `2` up; internal `[2,10,20]` pushes `10` up.',
    dependsOn: ['db-btree', 'db-disk-block'],
  },

  'db-olap-cuboids': {
    id: 'db-olap-cuboids',
    level: 2,
    title: 'Data Cuboid Lattice Counting & SQL GROUP BY CUBE Tuples',
    symbol: '$N_{\\text{cuboids}} = \\prod_{i=1}^k (L_i + 1), \\quad N_{\\text{CUBE}} = \\prod_{i=1}^k (|D_i| + 1)$',
    definition:
      'Both OLAP cuboid lattice counts and dense SQL `GROUP BY CUBE` row counts follow the exact same **+1 for `ALL`/`NULL` multiplication rule** across independent dimensions.',
    formulaOrRules: [
      '**Total Cuboids With Concept Hierarchies:** If dimension $i$ has $L_i$ hierarchy levels (excluding `ALL`), it offers $(L_i + 1)$ choices (each level plus `ALL`), giving $\\prod_{i=1}^k (L_i + 1)$ distinct cuboids (collapses to $2^k$ when $L_i = 1$).',
      '**Dense SQL `GROUP BY CUBE(D1, ..., Dk)` Row Count:** `CUBE` runs all $2^k$ grouping sets (base cells + all subtotals + grand total `()`). Each column independently takes its $|D_i|$ distinct values **plus `NULL`**, yielding $\\prod_{i=1}^k (|D_i| + 1)$ tuples.',
      '**Contrast With `ROLLUP`:** `ROLLUP(D1, D2)` only builds ordered prefixes `(D1,D2), (D1), ()` — skipping `(D2)` subtotals!',
    ],
    miniExample:
      '3 dimensions each with a 3-level hierarchy $\\implies (3+1)^3 = 64$ cuboids. Dense `CUBE(D1, D2)` with $|D_1|=3, |D_2|=2$ $\\implies (3+1)(2+1) = 12$ output tuples.',
    dependsOn: ['db-olap-cube', 'db-sql-order'],
  },
}
