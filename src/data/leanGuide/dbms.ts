import type { LeanQuestionGuide } from './types'

/**
 * DBMS & Data Warehousing Lean Guides — covering all 21 GATE DA PYQs across
 * Module 12 (14 PYQs) and Module 13 (7 PYQs), keyed by exact PracticeQuestion.id.
 */
export const DBMS_LEAN_GUIDES: Record<string, LeanQuestionGuide> = {
  // =========================================================================
  // M12-C1-Q2: GATE DA 2026 · Q.61 Pattern (ER Minimum 3NF Tables)
  // =========================================================================
  'm12-c1-q2': {
    questionId: 'm12-c1-q2',
    questionBreakdown: [
      {
        piece: 'two strong entities $E_1$ and $E_2$',
        meaning:
          'Two independent real-world object types (rectangles in an ER diagram), each with its own unique Primary Key ($k_1$ and $k_2$) — starting us at **$2$ base tables**.',
        unpackNodeIds: ['db-er-basics', 'db-relation-tuple'],
      },
      {
        piece: '$M:N$ relationship $R$ with total participation on both $E_1$ and $E_2$',
        meaning:
          'Each $E_1$ row can connect to **many** $E_2$ rows AND each $E_2$ row can connect to **many** $E_1$ rows ($M:N$), with double lines forcing every entity to have **at least 1** link (minimum $\\ge 1$, NOT maximum $= 1$).',
        unpackNodeIds: ['db-er-card'],
      },
      {
        piece: 'one multi-valued attribute (on $E_1$)',
        meaning:
          'A double-oval property (like `PhoneNumbers`) where a single $E_1$ row can hold a **set** of multiple values simultaneously — forbidden inside one table cell by 1NF.',
        unpackNodeIds: ['db-er-basics', 'db-relation-tuple'],
      },
      {
        piece: 'one composite attribute made of three sub-attributes (on $E_2$)',
        meaning:
          'A single structured property like `Address(Street, City, Pin)` holding **one** value per $E_2$ row — its 3 sub-attributes simply flatten into 3 normal columns in $E_2$’s table.',
        unpackNodeIds: ['db-er-basics'],
      },
      {
        piece: 'minimum number of relational tables required ... in 3NF',
        meaning:
          'The smallest count of tables that stores all entities, links, and attributes without violating 1NF (atomic cells), 2NF (no partial dependencies), or 3NF (no transitive dependencies).',
        unpackNodeIds: ['db-er-card', 'db-normal-forms'],
      },
    ],
    whatWeAreSolvingFor:
      'Convert this ER diagram (2 strong entities, 1 total-both $M:N$ relationship, 1 multi-valued attribute, 1 composite attribute) into the exact **minimum number of 3NF tables** without falling for the double-line or composite-attribute traps.',
    requirements: [
      {
        id: 'm12-c1-q2-req-1',
        label: '1. Apply the Exact ER-to-3NF Minimum Table Tally Formula',
        whatYouNeed:
          'Every strong entity gets $1$ table, every multi-valued attribute adds $+1$ table `(Owner_PK, MultiVal)`, every $M:N$ relationship adds $+1$ bridge table `(PK1, PK2)`, and composite/simple attributes add **$0$** extra tables.',
        formulaLatex:
          'T_{\\min} = |E_{\\text{strong}}| + |A_{\\text{multi-valued}}| + |R_{M:N}| = 2 + 1 + 1 = 4',
        tinyExample:
          '$T_{E_1}(\\underline{k_1}, a_1, a_2)$, $T_M(\\underline{k_1, m})$, $T_{E_2}(\\underline{k_2}, c_1, c_2, c_3)$, and $T_R(\\underline{k_1, k_2})$ = $4$ clean 3NF tables.',
        prereqNodeIds: ['db-er-card', 'db-er-basics'],
      },
      {
        id: 'm12-c1-q2-req-2',
        label: '2. Why Total Participation on $M:N$ NEVER Merges Tables',
        whatYouNeed:
          'Double lines on $M:N$ only require $\\ge 1$ link per row — an entity can still have $5$ links! Folding $R$ into $T_{E_1}$ repeats $E_1$’s single-valued attributes $a_1, a_2$ across rows, turning $(k_1, k_2)$ into the key and creating the partial dependency $k_1 \\to a_1, a_2$ (breaking 2NF & 3NF!). Only a **$1:1$ total-on-both-sides** link collapses two entities into $1$ table.',
        formulaLatex:
          '\\text{Merging } R_{M:N} \\text{ into } E_1 \\implies \\text{PK}=(k_1, k_2) \\text{ with } k_1 \\to a_1, a_2 \\text{ (fails 2NF/3NF!)}',
        tinyExample:
          'Every student takes $\\ge 1$ course ($M:N$ total): storing `(SID, SName, CID)` repeats `SName` for every course taken.',
        prereqNodeIds: ['db-er-card', 'db-normal-forms'],
      },
      {
        id: 'm12-c1-q2-req-3',
        label: '3. Composite ($+0$ Tables) vs. Multi-Valued ($+1$ Table)',
        whatYouNeed:
          'A composite attribute with $3$ sub-attributes holds only ONE value per entity, so it flattens into $3$ scalar columns inside $T_{E_2}$ ($+0$ tables). A multi-valued attribute holds MULTIPLE values per entity, so storing it in $T_{E_1}$ breaks 1NF (or 2NF if exploded into rows) — forcing its own table $T_M(\\underline{k_1, m})$ ($+1$ table).',
        tinyExample:
          '`Name(First, Middle, Last)` adds $0$ tables; `Phones` adds $+1$ table `PersonPhone(Pid, Phone)`.',
        prereqNodeIds: ['db-er-basics', 'db-relation-tuple'],
      },
    ],
    takeaways: [
      'Total participation (double line) on **$M:N$** or **$1:N$** NEVER saves a table — ONLY a **$1:1$** relationship with total participation on **BOTH** sides reduces the table count by $1$.',
      'Always cross out **composite** and **derived** attributes immediately ($+0$ tables); count **multi-valued** attributes carefully ($+1$ table each).',
      'Sanity-check any proposed merge by asking: *"Would merging make the Primary Key composite and create a partial dependency $k_1 \\to a_1$?"* If yes, merging breaks 2NF/3NF!',
    ],
  },

  // =========================================================================
  // M12-C1-Q3: GATE DA 2026 · Q.26 Pattern (Foreign Key Safety Matrix)
  // =========================================================================
  'm12-c1-q3': {
    questionId: 'm12-c1-q3',
    questionBreakdown: [
      {
        piece: '$R(\\underline{A}, B)$ where $A$ is the primary key of $R$',
        meaning:
          '$R$ is the **parent (referenced)** table whose underlined column $A$ is its unique, non-null Primary Key — the master dictionary of valid target IDs.',
        unpackNodeIds: ['db-relation-tuple', 'db-relation-key'],
      },
      {
        piece: '$S(E, C)$ where $E$ in $S$ is a Foreign Key referencing $R.A$',
        meaning:
          '$S$ is the **child (referencing)** table carrying outgoing pointer arrow `S.E ---> R.A`: every non-`NULL` value of $S.E$ must currently exist inside $R.A$.',
        unpackNodeIds: ['db-relation-key'],
      },
      {
        piece: '`ON DELETE RESTRICT`, no cascading actions',
        meaning:
          'The DBMS will **reject** (throw an FK violation error on) any delete that would leave an orphan pointer in $S$, rather than automatically deleting or nulling child rows.',
        unpackNodeIds: ['db-relation-key'],
      },
      {
        piece: 'Which ... operations will NEVER violate the Foreign Key constraint?',
        meaning:
          'MSQ asking which writes are **unconditionally safe** for ALL possible existing rows in $R$ and $S$ — even under adversarial data where child rows already point to parent rows.',
        unpackNodeIds: ['db-relation-key', 'set-notation'],
      },
    ],
    whatWeAreSolvingFor:
      'Given pointer arrow `Child S.E ---> Parent R.A`, identify every `INSERT`/`DELETE` operation that can **never** leave a dangling reference in $S$ regardless of what rows exist.',
    requirements: [
      {
        id: 'm12-c1-q3-req-1',
        label: '1. Write the Exact Referential Integrity Subset Invariant',
        whatYouNeed:
          'Foreign key integrity requires every non-`NULL` value of $E$ in child $s$ to belong to the set of existing primary key values $\\Pi_A(r)$ in parent $r$. Any write that only **enlarges the RHS** ($r$) or **shrinks the LHS** ($s$) can NEVER break this subset invariant.',
        formulaLatex:
          '\\forall t \\in s:\\quad t[E] = \\text{NULL} \\;\\lor\\; t[E] \\in \\Pi_A(r)',
        tinyExample:
          'If parent $r.A = \\{10, 20\\}$ and child $s.E = \\{10, \\text{NULL}\\}$, growing $r.A$ to $\\{10, 20, 30\\}$ or shrinking $s.E$ to $\\{\\text{NULL}\\}$ always preserves the subset.',
        prereqNodeIds: ['db-relation-key', 'set-notation'],
      },
      {
        id: 'm12-c1-q3-req-2',
        label: '2. Apply the 4-Operation Safety Matrix ("Grow Parent, Shrink Child")',
        whatYouNeed:
          'Test all 4 basic writes: (A) **Insert into Parent $R$** $\\to$ ALWAYS safe (adds a new valid target); (B) **Delete from Child $S$** $\\to$ ALWAYS safe (removes an outgoing pointer); (C) **Delete from Parent $R$** $\\to$ UNSAFE if a child row points to that $R.A$; (D) **Insert into Child $S$** $\\to$ UNSAFE if the inserted $E$ is missing from $R.A$.',
        formulaLatex:
          '\\text{ALWAYS Safe: } \\text{Insert}(R_{\\text{parent}}),\\; \\text{Delete}(S_{\\text{child}}) \\quad|\\quad \\text{CAN Violate: } \\text{Delete}(R_{\\text{parent}}),\\; \\text{Insert}(S_{\\text{child}})',
        tinyExample:
          'Deleting `(10, b1)` from $R$ orphans child `(10, c1)` in $S$ (C fails); inserting `(99, c3)` into $S$ points to nonexistent `99` in $R$ (D fails).',
        prereqNodeIds: ['db-relation-key'],
      },
    ],
    takeaways: [
      'Always sketch the arrow `Child.FK ---> Parent.PK` first so you never flip which table is parent and which is child.',
      'Memorize the 4-word mantra: **Grow Parent, Shrink Child** (`Insert into Parent` and `Delete from Child` are the ONLY two unconditionally FK-safe writes).',
      'For **"NEVER violate"** MSQs, test with an adversarial child row already referencing the target parent key — if ANY single database state can fail, that option is FALSE.',
    ],
  },

  // =========================================================================
  // M12-C1-Q4: GATE DA 2025 · Q.56 Pattern (SQL DDL PK vs. Bare FK)
  // =========================================================================
  'm12-c1-q4': {
    questionId: 'm12-c1-q4',
    questionBreakdown: [
      {
        piece: '`Person(aadhaar VARCHAR(12) PRIMARY KEY, name VARCHAR(50))`',
        meaning:
          'Parent table `Person` where `aadhaar` is declared `PRIMARY KEY` (strictly **UNIQUE** and **NOT NULL**), while `name` has no constraints (nullable, duplicates allowed).',
        unpackNodeIds: ['db-sql-basics', 'db-relation-key'],
      },
      {
        piece: '`email VARCHAR(80) PRIMARY KEY` (in `Customer`)',
        meaning:
          'In child table `Customer`, `email` is the table’s own `PRIMARY KEY` — so every row must have a distinct, non-`NULL` `email`.',
        unpackNodeIds: ['db-relation-key'],
      },
      {
        piece: '`aadhaar VARCHAR(12) REFERENCES Person(aadhaar)`',
        meaning:
          'A **bare Foreign Key** (notice NO `UNIQUE` and NO `NOT NULL` keywords attached!): every non-`NULL` `Customer.aadhaar` must exist in `Person.aadhaar`, yet duplicates and `NULL`s remain completely legal.',
        unpackNodeIds: ['db-relation-key', 'db-sql-basics'],
      },
      {
        piece: '`phone VARCHAR(15)` (no constraint keywords)',
        meaning:
          'An ordinary unconstrained column in `Customer` — having a Foreign Key elsewhere in the table does NOT impose `UNIQUE` or `NOT NULL` on `phone`.',
        unpackNodeIds: ['db-sql-basics'],
      },
    ],
    whatWeAreSolvingFor:
      'Audit all four claims about `NULL`s, duplicates, and referential integrity across `Person` and `Customer` using the exact SQL rules for `PRIMARY KEY` versus a bare `FOREIGN KEY`.',
    requirements: [
      {
        id: 'm12-c1-q4-req-1',
        label: '1. Contrast `PRIMARY KEY` vs. Bare `FOREIGN KEY` Flags',
        whatYouNeed:
          'Annotate every column with `[UNIQUE?, NOT NULL?]`: `PRIMARY KEY` enforces **BOTH** `UNIQUE` and `NOT NULL` (so `Customer.email` can never be `NULL` or duplicated). A bare `FOREIGN KEY` enforces **NEITHER** — it allows BOTH duplicate values (how $1:N$ relationships work!) AND `NULL` values (optional links).',
        formulaLatex:
          '\\text{PK} \\equiv \\text{UNIQUE} + \\text{NOT NULL} \\qquad|\\qquad \\text{Bare FK} \\implies \\text{duplicates OK, } \\text{NULL OK}',
        tinyExample:
          '```sql\n-- Both rows below are 100% legal in Customer for Person("111", "Riya"):\n("Riya", "r1@x.com", "98765", "111")  -- duplicate aadhaar + phone OK\n("Riya", "r2@x.com", "98765", "111")  -- same aadhaar, distinct email PK\n("Guest", "g@x.com", NULL, NULL)      -- NULL child FK is legal!\n```',
        prereqNodeIds: ['db-relation-key', 'db-sql-basics'],
      },
      {
        id: 'm12-c1-q4-req-2',
        label: '2. Child FK `NULL` Legality Despite Parent PK Being `NOT NULL`',
        whatYouNeed:
          'Under standard SQL referential integrity, `t[aadhaar] = NULL` in `Customer` automatically passes the `REFERENCES Person(aadhaar)` check — it does NOT need a `NULL` row in `Person`! Only **non-`NULL`** values of `Customer.aadhaar` must appear in `Person.aadhaar`.',
        formulaLatex:
          't[\\text{aadhaar}] = \\text{NULL} \\;\\lor\\; t[\\text{aadhaar}] \\in \\Pi_{\\text{aadhaar}}(\\text{Person})',
        tinyExample:
          'Option B is TRUE (guest customer with `aadhaar = NULL` is valid); Option C is TRUE (non-NULL `aadhaar` must exist in `Person`, and `email` PK cannot be `NULL`).',
        prereqNodeIds: ['db-relation-key'],
      },
    ],
    takeaways: [
      'Never assume a child `FOREIGN KEY` inherits `NOT NULL` or `UNIQUE` from the parent `PRIMARY KEY` — unless explicitly declared, a bare FK permits **both** `NULL`s and duplicates.',
      'Before reading MSQ options on SQL DDL, tag every column with `[PK / FK / Plain]` so you never misattribute uniqueness to an unrelated column like `phone`.',
      'Standard SQL `REFERENCES` rule in one line: **non-`NULL` child FK values must match a parent key; `NULL` child FK values always pass automatically.**',
    ],
  },

  // =========================================================================
  // M12-C2-Q2: GATE DA 2026 · Q.17 (All Candidate Keys via L-M-R Engine)
  // =========================================================================
  'm12-c2-q2': {
    questionId: 'm12-c2-q2',
    questionBreakdown: [
      {
        piece: '$R(A, B, C, D, E)$',
        meaning:
          'A relational table schema with $5$ columns (`A, B, C, D, E`); a superkey must reach ALL $5$ attributes in its closure.',
        unpackNodeIds: ['db-relation-tuple'],
      },
      {
        piece: '$F = \\{A \\to BC,\\; CD \\to E,\\; E \\to A\\}$',
        meaning:
          'Three functional dependencies: knowing $A$ gives $B, C$; knowing **both** $C$ and $D$ gives $E$; knowing $E$ gives $A$.',
        unpackNodeIds: ['db-fd-closure'],
      },
      {
        piece: 'Which option lists **all** the candidate keys of $R$?',
        meaning:
          'Find EVERY **minimal** subset $K \\subseteq \\{A, B, C, D, E\\}$ whose attribute closure $K^+$ equals all $5$ attributes $R$ (neither missing a key nor including a non-key/superset).',
        unpackNodeIds: ['db-cand-key', 'db-fd-closure'],
      },
    ],
    whatWeAreSolvingFor:
      'Partition $\\{A, B, C, D, E\\}$ using the L-M-R rule and compute closures to find the **complete, exact set of all minimal candidate keys** of $R$.',
    requirements: [
      {
        id: 'm12-c2-q2-req-1',
        label: '1. Partition Attributes With the L-M-R Classification Engine',
        whatYouNeed:
          'Scan which side of the FDs each attribute appears on: **$D$ never appears on any RHS ($L$-only)** $\\implies D$ MUST be in every CK (kills Option C immediately!). **$B$ never appears on any LHS ($R$-only)** $\\implies B$ never triggers any FD and cannot help build a minimal CK (kills Option D immediately!). Middle attributes are $M = \\{A, C, E\\}$.',
        formulaLatex:
          'L = \\{D\\} \\text{ (mandatory)}, \\quad R_{\\text{only}} = \\{B\\} \\text{ (excluded)}, \\quad M = \\{A, C, E\\}',
        tinyExample:
          'Since $D^+ = \\{D\\} \\neq R$, every candidate key must be $D$ combined with attributes from $M = \\{A, C, E\\}$.',
        prereqNodeIds: ['db-cand-key', 'db-fd-closure'],
      },
      {
        id: 'm12-c2-q2-req-2',
        label: '2. Compute All 2-Attribute Closures From Core $D$ Plus $M$',
        whatYouNeed:
          'Test $(AD)^+$, $(CD)^+$, and $(ED)^+$ by firing FDs iteratively — don’t forget $CD$ via the cycle $CD \\to E \\to A \\to BC$! Also confirm singletons $A^+, C^+, D^+, E^+$ don’t reach $R$ (minimality) and prune all 3-attribute supersets.',
        formulaLatex:
          '(AD)^+ = R, \\quad (CD)^+: \\{C,D\\} \\to \\{C,D,E\\} \\to \\{A,C,D,E\\} \\to R, \\quad (ED)^+ = R',
        tinyExample:
          'Verify Option D fails: $(BD)^+ = \\{B, D\\} \\neq R$ because no FD has LHS inside $\\{B, D\\}$. All CKs $= \\{AD, CD, ED\\}$ (Option B).',
        prereqNodeIds: ['db-fd-closure', 'db-cand-key'],
      },
    ],
    takeaways: [
      'Always start candidate-key questions with **L-M-R**: any attribute missing from ALL RHSs is mandatory in every key; any attribute missing from ALL LHSs (and reachable via other attributes) is excluded.',
      'Check **every** attribute in the Middle set $M$ — examiners love hiding one extra key inside a cycle like $CD \\to E \\to A \\to BC$ so students stop early at $\\{AD, ED\\}$ (Option A).',
      'Once every 2-attribute combination $\\{AD, CD, ED\\}$ closes to $R$, NO 3-attribute subset of $\\{A, C, D, E\\}$ can be minimal — you are 100% done!',
    ],
  },

  // =========================================================================
  // M12-C2-Q3: GATE DA 2025 · Q.57 (Candidate Keys + 2NF/3NF/BCNF Audit)
  // =========================================================================
  'm12-c2-q3': {
    questionId: 'm12-c2-q3',
    questionBreakdown: [
      {
        piece: '$R(A, B, C, D, E, F, G)$',
        meaning:
          'A $7$-attribute table schema; we must first find ALL candidate keys so we know exactly which attributes are **prime** vs. **non-prime**.',
        unpackNodeIds: ['db-relation-tuple', 'db-cand-key'],
      },
      {
        piece: '$F = \\{A \\to BCEF,\\; E \\to DG,\\; BC \\to A\\}$',
        meaning:
          'Notice the mutual link $A \\leftrightarrow BC$ ($A$ determines $BC$ and $BC$ determines $A$), while $E$ only determines $D, G$ (never reaching $A, B, C, F$).',
        unpackNodeIds: ['db-fd-closure'],
      },
      {
        piece: '2NF ... 3NF ... BCNF (in Options C & D)',
        meaning:
          'The three normal form tests applied to every non-trivial FD $X \\to Y$: 2NF forbids partial dependencies, 3NF allows superkey LHS or prime RHS, and BCNF requires strict superkey LHS.',
        unpackNodeIds: ['db-normal-forms'],
      },
    ],
    whatWeAreSolvingFor:
      'Find the exact set of all candidate keys of $R(A\\dots G)$, classify prime vs. non-prime attributes, and determine whether $R$ satisfies 2NF, 3NF, and BCNF.',
    requirements: [
      {
        id: 'm12-c2-q3-req-1',
        label: '1. Find ALL Candidate Keys Using L-M-R + Level-by-Level Closures',
        whatYouNeed:
          'R-only attributes $\\{D, F, G\\}$ never appear on any LHS and are excluded; search subsets of $M = \\{A, B, C, E\\}$. Check size-1: $A^+ = R$ (CK!), while $B^+ = \\{B\\}$, $C^+ = \\{C\\}$, $E^+ = \\{D, E, G\\} \\neq R$ (kills Option A!). Check size-2 without $A$: $(BC)^+ = R$ (CK!), while $(BE)^+, (CE)^+ \\neq R$. Exact CKs $= \\{A, BC\\}$ (Option B!).',
        formulaLatex:
          '\\text{CKs} = \\{A, BC\\} \\implies \\text{Prime} = \\{A, B, C\\}, \\quad \\text{Non-Prime} = \\{D, E, F, G\\}',
        tinyExample:
          '$E^+ = \\{E, D, G\\}$ never reaches $A, B, C, F$, so $E$ is NOT a superkey.',
        prereqNodeIds: ['db-cand-key', 'db-fd-closure'],
      },
      {
        id: 'm12-c2-q3-req-2',
        label: '2. Audit 2NF: Proper Subset of a CK $\\to$ Non-Prime?',
        whatYouNeed:
          'Proper non-empty subsets of CKs $\\{A, BC\\}$ are ONLY $\\{B\\}$ and $\\{C\\}$. Since $B^+ = \\{B\\}$ and $C^+ = \\{C\\}$, neither determines any non-prime attribute. Crucially, $E \\to DG$ is **NOT** a partial dependency because $E$ is non-prime (not a proper subset of any CK) — so **$R$ IS in 2NF**!',
        formulaLatex:
          'B^+ = \\{B\\},\\; C^+ = \\{C\\} \\text{ (no partial FD)} \\implies R \\in \\text{2NF}',
        tinyExample:
          'A transitive dependency `Non-Prime -> Non-Prime` (`E -> DG`) passes 2NF and only breaks 3NF/BCNF.',
        prereqNodeIds: ['db-normal-forms', 'db-cand-key'],
      },
      {
        id: 'm12-c2-q3-req-3',
        label: '3. Audit 3NF & BCNF on Every FD (Especially $E \\to DG$)',
        whatYouNeed:
          '$A \\to BCEF$ and $BC \\to A$ both have superkey LHS $\\implies$ pass 3NF & BCNF. For $E \\to DG$: LHS $E$ is **NOT** a superkey AND RHS attributes $D, G$ are **NOT** prime $\\implies E \\to DG$ violates **BOTH 3NF and BCNF** (kills Option C, confirms Option D!).',
        formulaLatex:
          'E \\to DG: \\quad E^+ \\neq R \\;\\land\\; D, G \\notin \\text{Prime} \\implies \\text{fails 3NF AND BCNF}',
        tinyExample:
          'Only if $D$ and $G$ were prime would $E \\to DG$ pass 3NF while failing BCNF — here $D, G$ are non-prime, so BOTH fail.',
        prereqNodeIds: ['db-normal-forms'],
      },
    ],
    takeaways: [
      'ALWAYS compute the **complete** set of candidate keys before checking 2NF/3NF/BCNF — missing even one key misclassifies prime attributes.',
      'Keep the #1 GATE Normal Form distinction sharp: **2NF** forbids `(proper subset of CK) -> non-prime`, whereas `(non-prime) -> (non-prime)` is **transitive** (passes 2NF, fails 3NF & BCNF).',
      'Whenever an FD has a non-superkey LHS AND a non-prime RHS, it automatically fails **both** 3NF and BCNF — never pick "in 3NF but not BCNF" unless every RHS attribute is prime!',
    ],
  },

  // =========================================================================
  // M12-C2-Q4: GATE DA 2024 · Q.46 Pattern (FD Derivation / F+ Membership)
  // =========================================================================
  'm12-c2-q4': {
    questionId: 'm12-c2-q4',
    questionBreakdown: [
      {
        piece: '$R(U, V, W, X, Y, Z)$',
        meaning:
          'A $6$-attribute relation schema over columns $U, V, W, X, Y, Z$.',
        unpackNodeIds: ['db-relation-tuple'],
      },
      {
        piece: '$F = \\{U \\to V,\\; U \\to W,\\; WX \\to Y,\\; WX \\to Z,\\; V \\to X\\}$',
        meaning:
          'Given functional dependency rules — notice $WX \\to Y$ and $WX \\to Z$ have a **composite 2-key LHS** requiring **both** $W$ and $X$ to fire.',
        unpackNodeIds: ['db-fd-closure'],
      },
      {
        piece: 'can be derived from $F$ (i.e., lie in $F^+$)',
        meaning:
          '$F^+$ is the set of ALL functional dependencies logically implied by $F$. We test each candidate $\\alpha \\to \\beta$ deterministically using attribute closure $\\alpha^+$.',
        unpackNodeIds: ['db-fd-closure', 'set-notation'],
      },
    ],
    whatWeAreSolvingFor:
      'For each of the 4 candidate FDs ($U \\to YZ$, $V \\to Y$, $VW \\to Y$, $WX \\to U$), compute the closure of its LHS to check which ones belong to $F^+$.',
    requirements: [
      {
        id: 'm12-c2-q4-req-1',
        label: '1. Use the Exact Closure Membership Criterion ($\\beta \\subseteq \\alpha^+$)',
        whatYouNeed:
          'Never guess Armstrong axiom proofs by trial and error. A dependency $\\alpha \\to \\beta$ lies in $F^+$ if and only if every attribute of $\\beta$ lands inside the attribute closure $\\alpha^+$.',
        formulaLatex: '(\\alpha \\to \\beta) \\in F^+ \\iff \\beta \\subseteq \\alpha^+',
        tinyExample:
          'To test $U \\to YZ$: compute $U^+ = \\{U, V, W, X, Y, Z\\}$. Since $\\{Y, Z\\} \\subseteq U^+$, Option A is TRUE.',
        prereqNodeIds: ['db-fd-closure', 'set-notation'],
      },
      {
        id: 'm12-c2-q4-req-2',
        label: '2. Respect the Composite-LHS Lock ($WX$ Needs BOTH $W$ and $X$) & Arrow Direction',
        whatYouNeed:
          'Test the remaining 3 options carefully: (B) $V^+ = \\{V, X\\}$ — missing $W$, so $WX \\to Y$ CANNOT fire ($Y \\notin V^+$ $\\implies$ FALSE); (C) $(VW)^+ = \\{V, W, X, Y, Z\\}$ via $V \\to X$ then $WX \\to Y, Z$ ($Y \\in (VW)^+$ $\\implies$ TRUE); (D) $(WX)^+ = \\{W, X, Y, Z\\}$ — $U$ never appears on any RHS, so $U$ is unreachable (FALSE).',
        formulaLatex:
          'V^+ = \\{V, X\\} \\;(\\text{no } W!), \\qquad (VW)^+ = \\{V,W,X,Y,Z\\}, \\qquad (WX)^+ = \\{W,X,Y,Z\\}',
        tinyExample:
          'FDs are one-way arrows: $U \\to WX$ NEVER implies $WX \\to U$!',
        prereqNodeIds: ['db-fd-closure'],
      },
    ],
    takeaways: [
      'Always test $(\\alpha \\to \\beta) \\in F^+$ via $\\beta \\subseteq \\alpha^+$ — it is 100% mechanical and error-proof.',
      'Treat a composite LHS like $WX \\to Y$ as a **2-key lock**: having $X$ alone inside $V^+ = \\{V, X\\}$ does NOT open $WX \\to Y$ without $W$!',
      'Instant elimination shortcut: if an RHS attribute (like $U$ in Option D) **never appears on the RHS of any FD in $F$**, no set missing $U$ can ever derive it.',
    ],
  },

  // =========================================================================
  // M12-C2-Q5: GATE DA 2025 · Q.16 Pattern (BCNF Non-Dependency-Preserving Cost)
  // =========================================================================
  'm12-c2-q5': {
    questionId: 'm12-c2-q5',
    questionBreakdown: [
      {
        piece: '$R$ in 3NF is decomposed into BCNF relations $R_1, R_2$',
        meaning:
          'We split a 3NF table into two stricter BCNF tables $R_1$ and $R_2$ to remove every non-superkey determinant.',
        unpackNodeIds: ['db-normal-forms'],
      },
      {
        piece: 'lossless manner, but not dependency-preserving (an FD $X \\to Y$ spans across $R_1$ and $R_2$)',
        meaning:
          'Joining $R_1 \\bowtie R_2$ reconstructs $R$ with zero spurious rows (lossless), YET the columns of $X \\cup Y$ are now split across $R_1$ and $R_2$, so neither table can enforce $X \\to Y$ alone.',
        unpackNodeIds: ['db-lossless', 'db-fd-closure'],
      },
      {
        piece: 'Which relational operator ... during insertions/updates to enforce $X \\to Y$?',
        meaning:
          'Each time a row is inserted or updated in $R_1$ or $R_2$, which Relational Algebra operator ($\\sigma, \\pi, \\bowtie, -$) must the DBMS execute to reunite $X$ and $Y$ and check $X \\to Y$?',
        unpackNodeIds: ['db-ra-ops', 'db-lossless'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify the relational operator the DBMS must repeatedly execute on writes when a BCNF decomposition splits a functional dependency $X \\to Y$ across two separate tables $R_1$ and $R_2$.',
    requirements: [
      {
        id: 'm12-c2-q5-req-1',
        label: '1. Connect Lost Dependency Preservation to Cross-Table Join ($\\bowtie$)',
        whatYouNeed:
          'When an FD $X \\to Y$ is preserved inside one table, the DBMS checks it cheaply via a local key/unique index. When BCNF splits $X$ and $Y$ across $R_1$ and $R_2$, every insert/update must reunite the attributes from both tables via a **Join ($R_1 \\bowtie R_2$)** to verify that no two rows share the same $X$ with conflicting $Y$ values.',
        formulaLatex:
          'X \\cup Y \\nsubseteq R_1 \\;\\land\\; X \\cup Y \\nsubseteq R_2 \\implies \\text{enforcing } X \\to Y \\text{ requires } R_1 \\bowtie R_2',
        tinyExample:
          'Classic $R(A,B,C)$ with $\\{AB \\to C,\\; C \\to B\\} \\to R_1(\\underline{C}, B)$ and $R_2(\\underline{A,C})$: inserting $(a_1, c_2)$ into $R_2$ looks valid locally, until $R_1 \\bowtie R_2$ exposes duplicate $(a_1, b_1) \\to c_1, c_2$!',
        prereqNodeIds: ['db-lossless', 'db-normal-forms'],
      },
      {
        id: 'm12-c2-q5-req-2',
        label: '2. Rule Out Unary & Union-Compatible Distractors ($\\sigma, \\pi, -$)',
        whatYouNeed:
          'Selection ($\\sigma$) and Projection ($\\pi$) are single-table unary operators — they can never combine columns from $R_1$ and $R_2$. Set Difference ($-$) requires two tables with identical schemas, which decomposed fragments $R_1, R_2$ do not have. Only **Join ($\\bowtie$)** (Option C) merges attributes across tables.',
        tinyExample:
          '$R_1(C, B)$ and $R_2(A, C)$ have different schemas, so $R_1 - R_2$ is undefined, while $R_1 \\bowtie R_2$ reassembles $(A, B, C)$.',
        prereqNodeIds: ['db-ra-ops'],
      },
    ],
    takeaways: [
      'Memorize the canonical 3NF-vs-BCNF example: $R(A,B,C)$ with $\\{AB \\to C,\\; C \\to B\\}$ splits losslessly into BCNF $R_1(C,B), R_2(A,C)$ while losing $AB \\to C$.',
      'Lossless join guarantees $R_1 \\bowtie R_2 = R$ gives the right rows — it does **NOT** prevent lost dependencies!',
      'Non-dependency-preserving decomposition = **extra Join ($\\bowtie$) overhead** on insertions/updates to enforce cross-table FDs (the main practical reason databases often stop at 3NF!).',
    ],
  },

  // =========================================================================
  // M12-C3-Q2: GATE DA 2024 · Q.26 Pattern (RA Empty Set Difference = Subset)
  // =========================================================================
  'm12-c3-q2': {
    questionId: 'm12-c3-q2',
    questionBreakdown: [
      {
        piece: '$\\Pi_{\\text{name}}(\\text{Team}),\\; \\Pi_{\\text{name}}(\\text{Defender}),\\; \\Pi_{\\text{name}}(\\text{Forward})$',
        meaning:
          'Projection ($\\Pi_{\\text{name}}$) extracts the mathematical **set** of player names from each of the three tables — call these sets $A$, $D$, and $F$.',
        unpackNodeIds: ['db-ra-ops', 'set-notation'],
      },
      {
        piece: '$\\Pi_{\\text{name}}(\\text{Defender}) \\cup \\Pi_{\\text{name}}(\\text{Forward})$',
        meaning:
          'Set union ($\\cup$) collects every player who appears in `Defender`, OR in `Forward`, **or in BOTH** (union is always inclusive, never exclusive-OR!).',
        unpackNodeIds: ['db-ra-ops', 'set-notation'],
      },
      {
        piece: '$A - (D \\cup F) = \\emptyset$',
        meaning:
          'Set difference ($-$) removes all elements of $D \\cup F$ from $A$. Saying the result is the empty set ($\\emptyset$) means **zero** elements of $A$ are left outside $D \\cup F$.',
        unpackNodeIds: ['db-ra-ops', 'set-notation'],
      },
    ],
    whatWeAreSolvingFor:
      'Translate the Relational Algebra integrity assertion $\\Pi_{\\text{name}}(\\text{Team}) - (\\Pi_{\\text{name}}(\\text{Defender}) \\cup \\Pi_{\\text{name}}(\\text{Forward})) = \\emptyset$ into its exact plain-English set-inclusion statement.',
    requirements: [
      {
        id: 'm12-c3-q2-req-1',
        label: '1. Apply the Empty-Difference Subset Equivalence ($A - B = \\emptyset \\iff A \\subseteq B$)',
        whatYouNeed:
          'By set-difference definition, $A - B$ holds all elements in $A$ that are NOT in $B$. If $A - B = \\emptyset$, no element of $A$ escapes $B$ — meaning **$A \\subseteq B$** ("Every element of $A$ lies in $B$"). Substituting $A = \\Pi_{\\text{name}}(\\text{Team})$ and $B = D \\cup F$ gives: every player in `Team` is in `Defender` or `Forward` (or both) (**Option B**).',
        formulaLatex:
          'A - (D \\cup F) = \\emptyset \\iff A \\subseteq (D \\cup F) \\iff \\forall x \\in A:\\; (x \\in D \\lor x \\in F)',
        tinyExample:
          'If `Team = {Raj}`, `Defender = {Raj, Sam}`, `Forward = {Raj}`: `Team - (Def ∪ Fwd) = {Raj} - {Raj, Sam} = ∅` holds cleanly.',
        prereqNodeIds: ['db-ra-ops', 'set-notation'],
      },
      {
        id: 'm12-c3-q2-req-2',
        label: '2. Disprove Disjointness (A), Reversed Subset (C), and Emptiness (D)',
        whatYouNeed:
          'Use the single tiny instance `Team = {Raj}`, `Defender = {Raj, Sam}`, `Forward = {Raj}` where the condition holds: (A) fails because `Raj` is in BOTH `Defender` and `Forward` (disjointness would be $D \\cap F = \\emptyset$); (C) fails because `Sam` is in `Defender` but NOT in `Team` (reversed subset would be $(D \\cup F) - A = \\emptyset$); (D) fails because `Team` is non-empty.',
        formulaLatex:
          '\\text{Disjoint: } D \\cap F = \\emptyset \\quad|\\quad \\text{Reverse: } (D \\cup F) - A = \\emptyset',
        tinyExample:
          'Always watch direction: `X - Y = ∅` means "Every **X** is in **Y**", NEVER "Every Y is in X"!',
        prereqNodeIds: ['db-ra-ops', 'set-notation'],
      },
    ],
    takeaways: [
      'Instantly translate **$X - Y = \\emptyset$** in Relational Algebra as **"Every $X$ is in $Y$"** ($X \\subseteq Y$).',
      'Watch direction reversal carefully: $A - B = \\emptyset$ means $A \\subseteq B$, whereas $B - A = \\emptyset$ means $B \\subseteq A$.',
      'Remember set union ($\\cup$) is always **inclusive** ("in $D$, or in $F$, or in both") — disjointness is written with intersection ($D \\cap F = \\emptyset$).',
    ],
  },

  // =========================================================================
  // M12-C3-Q3: GATE DA 2025 · Q.17 Pattern (Nested RA Join = Existential "At Least One")
  // =========================================================================
  'm12-c3-q3': {
    questionId: 'm12-c3-q3',
    questionBreakdown: [
      {
        piece: '$\\sigma_{\\text{maker}=\\text{"ABC"}}\\text{Make}$',
        meaning:
          'Innermost **Selection ($\\sigma$)** filters `Make(car_id, maker)` down to only rows whose `maker` is `"ABC"`.',
        unpackNodeIds: ['db-ra-ops'],
      },
      {
        piece: '$\\sigma_{\\text{color}=\\text{"red"}}(\\text{Car} \\bowtie \\dots)$',
        meaning:
          '**Natural Join ($\\bowtie$)** links `Car(car_id, color)` to the `"ABC"` rows on their shared column `car_id`, then filters to `color = "red"` — keeping only cars that are **BOTH** red **AND** made by `"ABC"` (the same `car_id`!).',
        unpackNodeIds: ['db-ra-ops'],
      },
      {
        piece: '$\\pi_{\\text{owner}}(\\text{Own} \\bowtie \\dots)$',
        meaning:
          'Joins `Own(owner, car_id)` with those red-ABC cars on `car_id` and **Projects ($\\pi_{\\text{owner}}$)** the deduplicated set of owners matched to **at least one** qualifying car.',
        unpackNodeIds: ['db-ra-ops', 'db-relation-tuple'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace this nested Relational Algebra expression inside-out and distinguish its exact quantifier meaning (**"at least one"** with **AND**) from the universal (**"only" / "every"**) and **OR** distractors.',
    requirements: [
      {
        id: 'm12-c3-q3-req-1',
        label: '1. Map Operator Signatures Directly to Quantifiers ($\\exists$ vs. "Only" vs. "Every")',
        whatYouNeed:
          'An RA expression built purely from Selection ($\\sigma$), Natural Join ($\\bowtie$), and Projection ($\\pi$) — with **zero Set Difference ($-$)** and **zero Division ($\\div$)** — is strictly **existential ("at least one")**. It can NEVER enforce **"ONLY"** (requires `−` to subtract bad rows) or **"EVERY"** (requires `$\\div$`).',
        formulaLatex:
          '\\pi(\\dots \\bowtie \\sigma(\\dots)) \\equiv \\text{"at least one"} \\quad|\\quad \\text{"only"} \\to (-),\\; \\text{"every"} \\to (\\div)',
        tinyExample:
          'If `Anil` owns red-ABC car $c_1$ AND red-XYZ car $c_3$, $c_1$ still matches the join, so `Anil` survives — instantly killing Option A ("ONLY") and Option B ("EVERY")!',
        prereqNodeIds: ['db-ra-ops', 'db-ra-division'],
      },
      {
        id: 'm12-c3-q3-req-2',
        label: '2. Natural Join on Shared `car_id` Enforces Logical `AND` (Not `OR`)',
        whatYouNeed:
          'Joining `Car(car_id, color)` and `Make(car_id, maker)` on `car_id` forces the **exact same `car_id`** to have `color = "red"` AND `maker = "ABC"`. An `OR` condition (Option D) would require a set union ($\\cup$) of two separate branches. Hence only **Option C** ("at least one red car made by ABC") matches.',
        formulaLatex:
          '\\sigma_{\\text{color}=\\text{"red"}}(\\text{Car} \\bowtie \\sigma_{\\text{maker}=\\text{"ABC"}}\\text{Make}) \\equiv \\text{same } \\texttt{car\\_id} \\text{ has BOTH}',
        tinyExample:
          'Owner `Chetan` (red XYZ car) fails `maker="ABC"`; `Dev` (blue ABC car) fails `color="red"` — neither appears, killing Option D.',
        prereqNodeIds: ['db-ra-ops'],
      },
    ],
    takeaways: [
      'Use the **10-Second Quantifier Scanner** on RA translation MCQs: no `−` eliminates **"ONLY"**; no `÷` eliminates **"EVERY/ALL"**; pure `σ + ⋈ + π` always means **"at least one."**',
      'Always read nested Relational Algebra **inside-out**, tracking which shared key (`car_id`) each Natural Join (`⋈`) locks together.',
      'Natural Join combines predicates on the same key with **`AND`**; expressing **`OR`** across two tables requires Union (`∪`).',
    ],
  },

  // =========================================================================
  // M12-C3-Q4: GATE DA 2025 · Q.62 Pattern (Relational Division NAT)
  // =========================================================================
  'm12-c3-q4': {
    questionId: 'm12-c3-q4',
    questionBreakdown: [
      {
        piece: '$\\pi_{\\text{branch}}(\\text{Loan})$ (the right-hand divisor $S$)',
        meaning:
          'Extracts the deduplicated **set** of all distinct branch names appearing in `Loan`: $S = \\{B_1, B_2, B_3\\}$ ($3$ branches total).',
        unpackNodeIds: ['db-ra-ops'],
      },
      {
        piece: '$\\pi_{\\text{branch, customer}}(\\text{Loan} \\bowtie \\text{Borrower})$ (the left-hand dividend $R$)',
        meaning:
          'Natural-joins `Loan(lno, branch)` and `Borrower(customer, lno)` on their shared key `lno`, then projects unique `(branch, customer)` pairs showing which customer borrowed at which branch.',
        unpackNodeIds: ['db-ra-ops', 'db-relation-tuple'],
      },
      {
        piece: '$R \\div S$',
        meaning:
          '**Relational Division**: keeps ONLY those `customer` values from $R$ that appear paired with **EVERY** branch in the divisor set $S = \\{B_1, B_2, B_3\\}$.',
        unpackNodeIds: ['db-ra-division'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the divisor branch set $S$, join `Loan` with `Borrower` to see each customer’s distinct branches, and count how many customers have loans at **every** branch in $S$.',
    requirements: [
      {
        id: 'm12-c3-q4-req-1',
        label: '1. Compute Divisor Set $S$ & Dividend Pairs $R$ With Set Semantics',
        whatYouNeed:
          'First deduplicate `Loan.branch` to get $S = \\{B_1, B_2, B_3\\}$. Next match `Borrower.lno = Loan.lno`: `Anil` has `L1(B1), L2(B2), L5(B3)`; `Bina` has `L1(B1), L4(B2)`; `Chetan` has `L3(B1)`.',
        formulaLatex:
          'S = \\{B_1, B_2, B_3\\}, \\qquad R = \\{(B_1,\\text{Anil}), (B_2,\\text{Anil}), (B_3,\\text{Anil}), (B_1,\\text{Bina}), (B_2,\\text{Bina}), (B_1,\\text{Chetan})\\}',
        tinyExample:
          'Notice `Loan` has $5$ rows, yet $\\pi_{\\text{branch}}(\\text{Loan})$ has only $3$ distinct branches because RA projection removes duplicates.',
        prereqNodeIds: ['db-ra-ops'],
      },
      {
        id: 'm12-c3-q4-req-2',
        label: '2. Run the Relational Division Checklist Against $S = \\{B_1, B_2, B_3\\}$',
        whatYouNeed:
          'Group $R$ by `customer` and check whose distinct branch set covers ALL of $S$: `Anil` $\\to \\{B_1, B_2, B_3\\} \\supseteq S$ (**PASS**); `Bina` $\\to \\{B_1, B_2\\}$ (missing $B_3$, **FAIL**); `Chetan` $\\to \\{B_1\\}$ (missing $B_2, B_3$, **FAIL**). Result $= \\{\\text{Anil}\\} \\implies \\mathbf{1}$ tuple.',
        formulaLatex:
          'R \\div S = \\big\\{ c \\in \\pi_{\\text{customer}}(R) \\mid \\forall b \\in S,\\; (b, c) \\in R \\big\\} = \\{\\text{Anil}\\}',
        tinyExample:
          'Even if `Bina` had two different loans at `B1` (`L1, L3`) plus `L4(B2)`, her distinct branch set would still be `{B1, B2}` (size 2 < 3) — still FAIL!',
        prereqNodeIds: ['db-ra-division'],
      },
    ],
    takeaways: [
      'Always compute the **divisor set $S$ FIRST** so you have an explicit checklist (`{B1, B2, B3}`) to test every candidate against.',
      'Never count total rows per customer — count **distinct divisor values** (two loans at the same branch only check off that branch once!).',
      'Remember the output schema of $R(X, Y) \\div S(Y)$ is purely $X$ (`customer`) — the divisor columns $Y$ (`branch`) disappear.',
    ],
  },

  // =========================================================================
  // M12-C3-Q5: GATE DA 2026 · Q.59 Pattern (TRC Query & Set Semantics NAT)
  // =========================================================================
  'm12-c3-q5': {
    questionId: 'm12-c3-q5',
    questionBreakdown: [
      {
        piece: '$\\{ t \\mid \\dots \\}$',
        meaning:
          'Tuple Relational Calculus **set-builder** query: returns the mathematical **SET** (duplicates automatically removed!) of all output tuples $t$ making the condition after $\\mid$ true.',
        unpackNodeIds: ['db-trc', 'set-notation'],
      },
      {
        piece: '$\\exists x \\in X\\, (t[A] = x[A] \\land \\dots)$',
        meaning:
          '"There exists at least one row $x$ in table $X(A, B)$ whose $A$-value equals our output tuple’s $t[A]$" — notice only $t[A]$ is constrained, so each output tuple has just **1 column `(A)`**.',
        unpackNodeIds: ['db-trc', 'db-relation-tuple'],
      },
      {
        piece: '$\\exists y \\in Y\\, (y[B] = x[B] \\land y[C] > 10)$',
        meaning:
          '"And there exists at least one row $y$ in table $Y(B, C)$ matching $x$’s $B$-value ($y[B] = x[B]$) with strictly $y[C] > 10$."',
        unpackNodeIds: ['db-trc', 'db-ra-ops'],
      },
    ],
    whatWeAreSolvingFor:
      'Find all distinct $A$-values in $X(A, B)$ whose $B$-value matches some row in $Y(B, C)$ having $C > 10$, and count the **unique** tuples in the resulting TRC set.',
    requirements: [
      {
        id: 'm12-c3-q5-req-1',
        label: '1. Translate Nested $\\exists$ TRC Into an Equivalent RA Pipeline',
        whatYouNeed:
          'Reading inside-out, the inner $\\exists y \\in Y$ filters $Y$ by $C > 10$ and joins with $X$ on $B$, while $t[A] = x[A]$ projects column $A$. Filter $Y$ first: $(10, 15)$ passes ($15 > 10$), $(20, 8)$ fails ($8 \\not> 10$), $(30, 12)$ passes ($12 > 10$) $\\implies B_{\\text{valid}} = \\{10, 30\\}$.',
        formulaLatex:
          '\\{ t \\mid \\exists x \\in X\\,(t[A]=x[A] \\land \\exists y \\in Y\\,(y[B]=x[B] \\land y[C]>10)) \\} \\equiv \\pi_A\\big(X \\bowtie \\sigma_{C > 10}(Y)\\big)',
        tinyExample:
          'Rows in $X$ with $B \\in \\{10, 30\\}$ are `(1, 10)`, `(1, 30)`, and `(3, 30)` — giving witness matches for $t[A] = 1, 1, 3$.',
        prereqNodeIds: ['db-trc', 'db-ra-ops'],
      },
      {
        id: 'm12-c3-q5-req-2',
        label: '2. Apply Strict TRC Set Semantics (Deduplicate Duplicate Witness Rows!)',
        whatYouNeed:
          'Both `(1, 10)` and `(1, 30)` in $X$ satisfy the TRC predicate for the **exact same** output tuple $t = (1)$. Because TRC defines a mathematical **set** (NOT a SQL bag!), duplicate `(1)` collapses into a single tuple: $\\{(1), (3)\\} \\implies \\mathbf{2}$ tuples!',
        formulaLatex:
          '\\text{Witnesses: } (1), (1), (3) \\xrightarrow{\\text{TRC Set Semantics}} \\{(1), (3)\\} \\implies |\\text{Result}| = 2',
        tinyExample:
          'SQL `SELECT X.A FROM X JOIN Y ...` without `DISTINCT` would return $3$ rows (`1, 1, 3`), whereas TRC and RA $\\pi_A$ ALWAYS return $2$ rows (`1, 3`).',
        prereqNodeIds: ['db-trc', 'db-relation-tuple'],
      },
    ],
    takeaways: [
      'Always inspect the free variable $t$ first (`t[A]` only) — knowing the exact output columns immediately alerts you when multiple input rows can collapse onto the same $t$!',
      'TRC and Relational Algebra ALWAYS use **set semantics** (duplicates removed); only SQL defaults to **bag/multiset semantics** (duplicates kept unless `DISTINCT` is written).',
      'Fastest execution order for nested $\\exists$ TRC: filter the inner table ($Y$) first to find valid join keys (`{10, 30}`), then scan $X$ and count **distinct** output values.',
    ],
  },

  // =========================================================================
  // M12-C4-Q2: GATE DA 2025 · Q.33 Pattern (SQL Uncorrelated Scalar MAX Subquery)
  // =========================================================================
  'm12-c4-q2': {
    questionId: 'm12-c4-q2',
    questionBreakdown: [
      {
        piece: '`Loan(LoanID, Branch, Amount)` (7-row table)',
        meaning:
          'A 7-row table holding loans across 4 branches (`"SR Nagar"`, `"Madhapur"`, `"Kukatpally"`, `"Gachibowli"`) — notice two rows tie at `Amount = 400` (`L2` and `L5`).',
        unpackNodeIds: ['db-sql-basics', 'db-relation-tuple'],
      },
      {
        piece: '`(SELECT MAX(Amount) FROM Loan WHERE Branch = "SR Nagar")`',
        meaning:
          'An **uncorrelated scalar subquery** (references NO outer alias): evaluates ONCE by filtering `Branch = "SR Nagar"` (`250, 400`) and returning the single maximum number `400`.',
        unpackNodeIds: ['db-subquery', 'db-sql-null'],
      },
      {
        piece: '`SELECT LoanID FROM Loan WHERE Amount > (...)`',
        meaning:
          'Outer query scans ALL 7 rows of `Loan` (across EVERY branch — not just `"SR Nagar"`!) and keeps only rows whose `Amount` is **strictly greater (`>`)** than the subquery’s scalar threshold `400`.',
        unpackNodeIds: ['db-sql-order', 'db-subquery'],
      },
    ],
    whatWeAreSolvingFor:
      'Compute the maximum loan amount in `"SR Nagar"` once (`400`), substitute it into the outer `WHERE Amount > 400`, and count how many rows across the entire `Loan` table satisfy the strict inequality.',
    requirements: [
      {
        id: 'm12-c4-q2-req-1',
        label: '1. Collapse Uncorrelated Scalar Subqueries Into a Single Constant First',
        whatYouNeed:
          'Because the inner query references no outer table alias, execute it once in logical order (`FROM Loan` $\\to$ `WHERE Branch = "SR Nagar"` $\\to$ `SELECT MAX(Amount)`). The `"SR Nagar"` rows are `(L1, 250)` and `(L2, 400)`, yielding constant `400`. Rewrite the outer query directly with `400`:',
        formulaLatex:
          '\\max\\{250, 400\\} = 400',
        tinyExample:
          '```sql\n-- Outer query after substituting scalar 400:\nSELECT LoanID\nFROM Loan\nWHERE Amount > 400;\n```',
        prereqNodeIds: ['db-subquery', 'db-sql-order'],
      },
      {
        id: 'm12-c4-q2-req-2',
        label: '2. Respect Strict Inequality (`>` vs. `>=`) Across ALL Branches',
        whatYouNeed:
          'Check every one of the 7 rows against strict `Amount > 400`: `L1 (250)` NO, `L2 (400)` NO (tie!), `L3 (350)` NO, **`L4 (500)` YES**, `L5 (400)` NO (boundary trap: $400 \\not> 400$!), **`L6 (600)` YES**, **`L7 (450)` YES**. Surviving rows: `{L4, L6, L7}` $\\implies \\mathbf{3}$ rows.',
        tinyExample:
          'Watch edge case: if `"SR Nagar"` had ZERO rows, `MAX(Amount)` would return `NULL` and `Amount > NULL` would be `UNKNOWN` ($0$ rows), unlike `> ALL(∅)`!',
        prereqNodeIds: ['db-sql-null', 'db-sql-basics'],
      },
    ],
    takeaways: [
      'Always check if an inner query references an outer alias — if not, evaluate it **once** into a plain number and mentally substitute that number into the outer `WHERE`.',
      'Watch strict `>` vs. `>=` on exact ties (`L2 = 400`, `L5 = 400` both fail `> 400`), and verify the outer `WHERE` has no extra `Branch` filter.',
      'Know the empty-subquery trap: `MAX(∅)` returns `NULL` (making `Amount > NULL` return **0 rows**), whereas `Amount > ALL(∅)` is vacuously TRUE (returns **all rows**).',
    ],
  },

  // =========================================================================
  // M12-C4-Q3: GATE DA 2026 · Q.51 Pattern (SQL GROUP BY Legality, Self-Join & Correlated Count)
  // =========================================================================
  'm12-c4-q3': {
    questionId: 'm12-c4-q3',
    questionBreakdown: [
      {
        piece: '`Employee(EmpID INT PRIMARY KEY, TeamID INT NOT NULL)`',
        meaning:
          'Every row has a unique `EmpID` and a non-null `TeamID`; multiple employees can share the same `TeamID` (so `TeamID` does NOT uniquely determine `EmpID`).',
        unpackNodeIds: ['db-relation-key', 'db-sql-basics'],
      },
      {
        piece: 'validly return `(EmpID, TeamSize)` for every employee',
        meaning:
          'We need ONE output row per employee showing their `EmpID` paired with the total count of employees (including themselves) who share their `TeamID` — and the query must be **legal standard SQL**.',
        unpackNodeIds: ['db-sql-order'],
      },
      {
        piece: 'Self-join `JOIN Employee E2 ON E1.TeamID = E2.TeamID GROUP BY E1.EmpID` (Option A)',
        meaning:
          'Pairs each employee `E1` with every teammate `E2` on the same team, then groups legally by `E1.EmpID` (which IS in `SELECT`) to count matching rows.',
        unpackNodeIds: ['db-sql-order'],
      },
      {
        piece: 'Correlated `SELECT COUNT(*) FROM Employee E2 WHERE E2.TeamID = E1.TeamID` (Option C)',
        meaning:
          'Scalar subquery inside `SELECT` referencing outer alias `E1.TeamID` — re-runs once per employee row `E1` to count teammates directly.',
        unpackNodeIds: ['db-subquery'],
      },
    ],
    whatWeAreSolvingFor:
      'Audit all four SQL queries on `(EmpID, TeamID)` to separate valid standard-SQL patterns for attaching a team aggregate to each individual employee from illegal `GROUP BY` and broken `JOIN ON` traps.',
    requirements: [
      {
        id: 'm12-c4-q3-req-1',
        label: '1. Audit `GROUP BY` Legality Before Tracing Data (Kills Option B Immediately)',
        whatYouNeed:
          'In standard SQL, every non-aggregated column in `SELECT` MUST appear in `GROUP BY` (or be functionally determined by it). In Option B (`SELECT EmpID, COUNT(*) FROM Employee GROUP BY TeamID`), one `TeamID` group contains multiple distinct `EmpID`s, so `EmpID` is ambiguous $\\implies$ **invalid SQL**!',
        tinyExample:
          '```sql\n-- INVALID SQL (Option B): EmpID is neither grouped nor aggregated!\nSELECT EmpID, COUNT(*) AS TeamSize\nFROM Employee\nGROUP BY TeamID;\n```',
        prereqNodeIds: ['db-sql-order'],
      },
      {
        id: 'm12-c4-q3-req-2',
        label: '2. Verify the Two Valid Per-Row Group-Count Patterns (Options A & C)',
        whatYouNeed:
          'Test on a 3-row table with **disjoint ID ranges** (`EmpID = 101, 102, 103`; `TeamID = 1, 1, 2`): **(A)** self-joining `E1.TeamID = E2.TeamID` creates 2 pairs for `101`, 2 pairs for `102`, and 1 pair for `103`, so `GROUP BY E1.EmpID` legally returns `{(101,2), (102,2), (103,1)}` $\\checkmark$; **(C)** correlated scalar subquery counts `E2.TeamID = E1.TeamID` for each outer `E1` row, returning the exact same 3 rows $\\checkmark$.',
        tinyExample:
          '```sql\n-- Both Option A (self-join + GROUP BY PK) and Option C (correlated count) work:\nSELECT E1.EmpID, COUNT(*) AS TeamSize\nFROM Employee E1\nJOIN Employee E2 ON E1.TeamID = E2.TeamID\nGROUP BY E1.EmpID;\n```',
        prereqNodeIds: ['db-sql-order', 'db-subquery'],
      },
      {
        id: 'm12-c4-q3-req-3',
        label: '3. Inspect `JOIN ON` Column Names Line-by-Line (Kills Option D)',
        whatYouNeed:
          'Option D builds the right derived table `T(TeamID, TeamSize)`, **but** joins on `ON E.EmpID = T.TeamID` instead of `ON E.TeamID = T.TeamID`! Testing with disjoint IDs (`EmpID = 101..103` vs `TeamID = 1..2`) immediately produces **0 rows** — exposing the column-swap bug!',
        tinyExample:
          '```sql\n-- BUG in Option D: equates EmpID to TeamID!\nJOIN (...) T ON E.EmpID = T.TeamID;  -- should have been E.TeamID = T.TeamID\n```',
        prereqNodeIds: ['db-sql-order', 'db-sql-basics'],
      },
    ],
    takeaways: [
      'Always build your test table with **disjoint number ranges** for different ID columns (`EmpID = 101..103`, `TeamID = 1..2`) — swapped join keys like `E.EmpID = T.TeamID` instantly return 0 rows instead of accidentally matching `1 = 1`!',
      'Run the **2-second `GROUP BY` legality scan** on every SQL MSQ option: any unaggregated `SELECT` column missing from `GROUP BY` (and not functionally determined by it) is instantly illegal.',
      'To attach a group aggregate onto every individual row without window functions, use either **(1) self-join on group key + `GROUP BY PK`**, **(2) correlated scalar subquery**, or **(3) derived-table join on the matching group key**.',
    ],
  },

  // =========================================================================
  // M12-C4-Q4: GATE DA 2026 · Q.60 Pattern (Dual Correlated Rank Subqueries With Ties)
  // =========================================================================
  'm12-c4-q4': {
    questionId: 'm12-c4-q4',
    questionBreakdown: [
      {
        piece: '`Account(AccID, Balance) = {(A1, 100), (A2, 300), (A3, 300), (A4, 500), (A5, 800)}`',
        meaning:
          'Five account rows already sorted by `Balance` (`[100, 300, 300, 500, 800]`) — pay close attention to the **tied pair** `A2 = 300` and `A3 = 300`!',
        unpackNodeIds: ['db-sql-basics'],
      },
      {
        piece: '`(SELECT COUNT(*) FROM Account A2 WHERE A2.Balance > A1.Balance)`',
        meaning:
          'First **correlated subquery** (depends on outer row `A1`): counts $G(b)$, the number of rows in `Account` whose balance is **strictly greater (`>`)** than `A1.Balance`.',
        unpackNodeIds: ['db-subquery', 'db-sql-null'],
      },
      {
        piece: '`>= (SELECT COUNT(*) FROM Account A3 WHERE A3.Balance < A1.Balance)`',
        meaning:
          'Compares $G(b)$ against $L(b)$, the number of rows whose balance is **strictly smaller (`<`)** than `A1.Balance` — keeping outer row `A1` iff $G(b) \\ge L(b)$.',
        unpackNodeIds: ['db-subquery', 'db-sql-null'],
      },
    ],
    whatWeAreSolvingFor:
      'For each of the 5 rows in `Account`, compare the count of rows strictly larger than its balance ($G(b)$) against the count strictly smaller ($L(b)$) — handling the `300` tie cleanly — and count how many rows pass $G(b) \\ge L(b)$.',
    requirements: [
      {
        id: 'm12-c4-q4-req-1',
        label: '1. Translate Dual Correlated Subqueries Into Sorted Left/Right Rank Counts',
        whatYouNeed:
          'Sort the balances as `[100, 300, 300, 500, 800]`. For each outer row `A1` with balance $b$, the left subquery counts rows strictly to the **right** ($G(b)$) and the right subquery counts rows strictly to the **left** ($L(b)$). Keep `A1` iff $G(b) \\ge L(b)$.',
        formulaLatex:
          'G(b) = |\\{r \\mid r.\\text{Balance} > b\\}| \\;\\ge\\; L(b) = |\\{r \\mid r.\\text{Balance} < b\\}|',
        tinyExample:
          '```sql\n-- Outer row A1 = (A2, 300):\n-- A2.Balance > 300 matches {500, 800} -> G(300) = 2\n-- A3.Balance < 300 matches {100}      -> L(300) = 1\n-- Check: 2 >= 1 is TRUE!\n```',
        prereqNodeIds: ['db-subquery', 'db-sql-null'],
      },
      {
        id: 'm12-c4-q4-req-2',
        label: '2. Handle Ties & `COUNT(*)` Duplicates Accurately Across All 5 Rows',
        whatYouNeed:
          'Two crucial tie rules: (1) Because both inner filters are strict (`>` and `<`), sibling tie `300` is counted in **neither** $G(300)$ nor $L(300)$, yet **both** `A2` and `A3` are tested as outer rows! (2) `COUNT(*)` counts duplicate rows individually, so for `A4 (500)`, $L(500) = |\\{100, 300, 300\\}| = 3$ (not $2$!). Trace all 5: `A1(100): 4>=0` YES; `A2(300): 2>=1` YES; `A3(300): 2>=1` YES; `A4(500): 1>=3` NO; `A5(800): 0>=4` NO $\\implies \\mathbf{3}$ rows.',
        formulaLatex:
          '\\text{Pass: } A_1\\,(4\\ge 0),\\; A_2\\,(2\\ge 1),\\; A_3\\,(2\\ge 1) \\qquad|\\qquad \\text{Fail: } A_4\\,(1<3),\\; A_5\\,(0<4)',
        tinyExample:
          'Geometrically, $G(b) \\ge L(b)$ selects every row at or below the median (`300`): `{A1, A2, A3}` $= 3$ rows!',
        prereqNodeIds: ['db-sql-null', 'db-subquery'],
      },
    ],
    takeaways: [
      'Sort the column values on scratch paper FIRST — every correlated `COUNT(*)` inequality (`>` or `<`) becomes instant left-vs-right counting on the sorted array.',
      'With ties (`300, 300`), remember TWO things: strict `>` / `<` excludes the tied rows themselves, AND `COUNT(*)` (unlike `COUNT(DISTINCT ...)`) counts duplicate rows individually for every other value!',
      'Correlated `WHERE` subqueries test **every outer row independently** — if `300` passes, BOTH tied rows `A2` and `A3` appear in the output.',
    ],
  },

  // =========================================================================
  // M13-C1-Q2: GATE DA 2026 · Q.32 (B+ Tree Non-Leaf Order NAT — Decoy P_rec!)
  // =========================================================================
  'm13-c1-q2': {
    questionId: 'm13-c1-q2',
    questionBreakdown: [
      {
        piece: 'block size $B = 4096\\text{ bytes}$',
        meaning:
          'Total byte budget available inside ONE single disk block (one B+ Tree node).',
        unpackNodeIds: ['db-disk-block'],
      },
      {
        piece: 'tree node pointer size $P_{\\text{node}} = 10\\text{ bytes}$, search key size $K = 11\\text{ bytes}$',
        meaning:
          'Each child block pointer takes $10\\text{ B}$ and each routing search key takes $11\\text{ B}$ inside a tree node.',
        unpackNodeIds: ['db-disk-block'],
      },
      {
        piece: 'data record pointer size $P_{\\text{rec}} = 12\\text{ bytes}$',
        meaning:
          'Pointer to an actual table row on disk — **INTENTIONAL DECOY** here because B+ Tree non-leaf (internal) nodes store ZERO data record pointers!',
        unpackNodeIds: ['db-btree', 'db-bplustree'],
      },
      {
        piece: 'maximum number of node pointers ... in a non-leaf node of this B+ Tree',
        meaning:
          'Asks for the exact **order $p$** (maximum child pointers, NOT maximum keys $p - 1$!) packed into one **internal** B+ Tree block.',
        unpackNodeIds: ['db-bplustree'],
      },
    ],
    whatWeAreSolvingFor:
      'Drop the decoy data record pointer ($P_{\\text{rec}} = 12\\text{ B}$) for a B+ Tree internal node and solve $p\\,P_{\\text{node}} + (p - 1)K \\le B$ for the largest integer number of child node pointers $p$.',
    requirements: [
      {
        id: 'm13-c1-q2-req-1',
        label: '1. Cross Out $P_{\\text{rec}}$ Immediately for a B+ Tree Non-Leaf Node',
        whatYouNeed:
          'In a **B+ Tree**, ALL data record pointers ($P_{\\text{rec}}$) live strictly down at the **leaf level**; internal (non-leaf) nodes contain ONLY $p$ child pointers ($P_{\\text{node}}$) alternating with $(p - 1)$ routing keys ($K$). Including $P_{\\text{rec}} = 12\\text{ B}$ accidentally computes the **B-Tree** order ($124$), NOT the B+ Tree order ($195$)!',
        formulaLatex:
          '\\text{B+ Tree Non-Leaf: } p \\cdot P_{\\text{node}} + (p - 1)K \\le B \\qquad (P_{\\text{rec}} \\text{ NOT included!})',
        tinyExample:
          'Layout of order-$p$ non-leaf node: $[P_1 \\mid K_1 \\mid P_2 \\mid K_2 \\mid \\dots \\mid K_{p-1} \\mid P_p]$ $\\implies p$ pointers and $p-1$ keys.',
        prereqNodeIds: ['db-bplustree', 'db-btree'],
      },
      {
        id: 'm13-c1-q2-req-2',
        label: '2. Solve the Byte-Budget Inequality & Take the Floor',
        whatYouNeed:
          'Plug $P_{\\text{node}} = 10$, $K = 11$, $B = 4096$: $10p + 11(p - 1) \\le 4096 \\implies 21p - 11 \\le 4096 \\implies 21p \\le 4107$. Divide carefully: $21 \\times 195 = 4095$ (remainder $12$), so $p = \\lfloor 4107 / 21 \\rfloor = \\mathbf{195}$ node pointers (and $194$ keys).',
        formulaLatex:
          'p = \\left\\lfloor \\frac{B + K}{P_{\\text{node}} + K} \\right\\rfloor = \\left\\lfloor \\frac{4096 + 11}{10 + 11} \\right\\rfloor = \\left\\lfloor \\frac{4107}{21} \\right\\rfloor = 195',
        tinyExample:
          'Verify boundary: $p = 195$ uses $195(10) + 194(11) = 4084\\text{ B} \\le 4096\\text{ B}$ $\\checkmark$; $p = 196$ uses $4105\\text{ B} > 4096\\text{ B}$ (overflow!).',
        prereqNodeIds: ['db-bplustree', 'db-disk-block'],
      },
    ],
    takeaways: [
      'Always identify the exact node type FIRST: **B+ Tree internal** drops $P_{\\text{rec}}$; **B-Tree internal** includes $P_{\\text{rec}}$; **B+ Tree leaf** uses $p_{\\text{leaf}}(K + P_{\\text{rec}}) + P_{\\text{node}} \\le B$.',
      'Read the target noun twice: maximum **node pointers** $= p$ (`195`), whereas maximum **search keys** $= p - 1$ (`194`)!',
      'Always take the **floor** ($\\lfloor \\cdot \\rfloor$) and plug both $p$ and $p + 1$ back into $p\\,P_{\\text{node}} + (p-1)K \\le B$ as a 5-second arithmetic check.',
    ],
  },

  // =========================================================================
  // M13-C1-Q3: GATE DA 2026 · Q.41 (B+ Tree Cascading Leaf Copy-Up -> Internal Push-Up)
  // =========================================================================
  'm13-c1-q3': {
    questionId: 'm13-c1-q3',
    questionBreakdown: [
      {
        piece: 'each leaf holds at most $2$ keys and each internal node holds at most $3$ child pointers (max $2$ keys)',
        meaning:
          'Both leaves and internal nodes overflow the moment they receive a **$3$rd key** — triggering an immediate split.',
        unpackNodeIds: ['db-bplustree'],
      },
      {
        piece: 'root `[10, 20]` pointing to three leaves: `[1, 2]`, `[10, 15]`, and `[20, 25]`',
        meaning:
          'Routing intervals from the root are: left pointer ($k < 10$) $\\to [1, 2]$; middle pointer ($10 \\le k < 20$) $\\to [10, 15]$; right pointer ($k \\ge 20$) $\\to [20, 25]$.',
        unpackNodeIds: ['db-btree', 'db-bplustree'],
      },
      {
        piece: 'leaf splits into $1$ left and $2$ right (copying first key of right leaf up); internal pushes exact middle key up',
        meaning:
          'Exact B+ Tree split contract: **Leaf Split = COPY UP** (all 3 keys stay in the leaves AND the right leaf’s first key copies to parent); **Internal Split = PUSH UP** (middle key moves up and leaves both split internal nodes).',
        unpackNodeIds: ['db-bplustree'],
      },
      {
        piece: 'What key(s) sit in the root node immediately after inserting `3`?',
        meaning:
          'Trace `3` all the way down to its leaf, split the overflowing leaf, propagate the copied-up separator into the full root, and split the root too!',
        unpackNodeIds: ['db-bplustree'],
      },
    ],
    whatWeAreSolvingFor:
      'Trace inserting `3` into the B+ Tree through its cascading **leaf split (copy-up)** and **root internal split (push-up)** to find the exact key(s) inside the new root node.',
    requirements: [
      {
        id: 'm13-c1-q3-req-1',
        label: '1. Route Key `3` to Its Leaf & Execute the Leaf Split (COPY UP)',
        whatYouNeed:
          'At root `[10, 20]`, $3 < 10$ routes to leftmost leaf `[1, 2]`. Inserting `3` overflows it to `[1, 2, 3]` ($3 > 2$ keys). Split $1$ key left (`[1]`) and $2$ keys right (`[2, 3]`), keeping ALL $3$ keys in the leaf layer and **COPYING UP `2`** (first key of right leaf) into parent `[10, 20]`.',
        formulaLatex:
          '[1, 2] + 3 \\to [1, 2, 3] \\xrightarrow{\\text{Leaf Copy-Up}} [1] \\;\\&\\; [2, 3],\\quad \\text{copy } \\mathbf{2} \\text{ up}',
        tinyExample:
          'All leaf keys stay intact in sorted order: `[1] -> [2, 3] -> [10, 15] -> [20, 25]`.',
        prereqNodeIds: ['db-bplustree', 'db-btree'],
      },
      {
        id: 'm13-c1-q3-req-2',
        label: '2. Propagate `2` Into Root `[10, 20]` & Execute Internal Split (PUSH UP)',
        whatYouNeed:
          'Inserting copied-up `2` into root `[10, 20]` creates temporary overflow `[2, 10, 20]` ($3 > \\max 2$ keys). Apply the **Internal Push-Up** rule: split around exact median **`10`**, leaving left internal `[2]` and right internal `[20]`, and **PUSHING UP `10`** into a brand-new root **`[10]`** (**Option B**)! Notice `10` does NOT stay duplicated inside `[2]` or `[20]`.',
        formulaLatex:
          '[10, 20] + 2 \\to [2, 10, 20] \\xrightarrow{\\text{Internal Push-Up}} \\text{New Root } \\mathbf{[10]} \\text{ with children } [2],\\; [20]',
        tinyExample:
          'Check routing under new root `[10]`: left `[2]` routes `< 2` (`[1]`) and `[2, 10)` (`[2, 3]`); right `[20]` routes `[10, 20)` (`[10, 15]`) and `>= 20` (`[20, 25]`) $\\checkmark$.',
        prereqNodeIds: ['db-bplustree'],
      },
    ],
    takeaways: [
      'Lock in the two-word B+ Tree insertion mantra: **Leaf Split = COPY UP** (preserve every key in the linked leaves); **Internal Split = PUSH UP** (move median up with zero duplicate left behind).',
      'Always check for **cascading splits** — inserting the copied-up separator into an already-full parent/root triggers a second split and increases tree height by $+1$.',
      'Sanity-check your final tree: every single original key plus the inserted key must appear in sorted order across the leaf layer.',
    ],
  },

  // =========================================================================
  // M13-C1-Q4: GATE DA 2024 · Q.55 (B+ Tree vs. Hash Index Selection MSQ)
  // =========================================================================
  'm13-c1-q4': {
    questionId: 'm13-c1-q4',
    questionBreakdown: [
      {
        piece: '`JOIN Genre G ON M.GenreID = G.ID`',
        meaning:
          'An **equijoin (`=`)** linking `Movie` and `Genre`: indexing `Movie.GenreID` and/or `Genre.ID` with **either** a B+ Tree or a Hash index accelerates join probes (Index Nested-Loop Join).',
        unpackNodeIds: ['db-btree', 'db-sql-order'],
      },
      {
        piece: '`WHERE G.Name = "Comedy"`',
        meaning:
          'An **exact equality (`=`)** filter on `Genre.Name` — accelerated by **BOTH** Hash indexes ($O(1)$ expected) AND B+ Tree indexes ($O(\\log_p N)$).',
        unpackNodeIds: ['db-btree'],
      },
      {
        piece: '`AND M.CustomerRating > 3.4`',
        meaning:
          'An **open range (`>`)** filter on `Movie.CustomerRating` — requires sorted order, so **ONLY a B+ Tree** helps (a Hash index is completely useless!).',
        unpackNodeIds: ['db-btree'],
      },
      {
        piece: 'Which of the following index configurations will help speed up execution?',
        meaning:
          'MSQ: accept EVERY option whose indexes genuinely match the query’s predicates/join — reject any option placing a **Hash** index on the range column `CustomerRating`.',
        unpackNodeIds: ['db-btree'],
      },
    ],
    whatWeAreSolvingFor:
      'Classify every column in the SQL `ON` and `WHERE` clauses into **Range (`>`)** vs. **Equality/Equijoin (`=`)**, and select EVERY index configuration that legitimately accelerates the query.',
    requirements: [
      {
        id: 'm13-c1-q4-req-1',
        label: '1. Tag Every SQL Predicate Column by Index Capability',
        whatYouNeed:
          'Classify all 3 predicates before reading options: `M.GenreID = G.ID` is an **Equijoin (`=`)**, `G.Name = "Comedy"` is **Equality (`=`)**, and `M.CustomerRating > 3.4` is **Range (`>`)**.',
        tinyExample:
          '```sql\nSELECT M.Title\nFROM Movie M\nJOIN Genre G ON M.GenreID = G.ID  -- Equijoin (=): B+ Tree OR Hash\nWHERE G.Name = "Comedy"           -- Equality (=): B+ Tree OR Hash\n  AND M.CustomerRating > 3.4;     -- Range (>):    B+ Tree ONLY!\n```',
        prereqNodeIds: ['db-btree', 'db-sql-basics'],
      },
      {
        id: 'm13-c1-q4-req-2',
        label: '2. Apply the Exact B+ Tree vs. Hash Compatibility Matrix Across Options A–D',
        whatYouNeed:
          '**B+ Tree** accelerates BOTH `=` and `>` (ordered linked leaves); **Hash** accelerates ONLY `=` (scrambles order!). Audit options: **(A)** B+ Tree on `Rating` ($\\checkmark$) + Hash on `G.Name` ($\\checkmark$) $\\to$ **TRUE**; **(B)** Hash on `Rating` ($\\times$, useless for `> 3.4`!) $\\to$ **FALSE**; **(C)** B+ Tree on `Rating` ($\\checkmark$) + B+ Tree on `G.Name` ($\\checkmark$, never reject B+ Tree on `=`!) $\\to$ **TRUE**; **(D)** B+ Tree on `M.GenreID` + Hash on `G.ID` ($\\checkmark$, speeds up equijoin!) $\\to$ **TRUE**. Select **A, C, D**.',
        formulaLatex:
          '\\text{Range } (>, <, \\text{BETWEEN}) \\implies \\text{B+ Tree ONLY} \\qquad|\\qquad \\text{Equality / Join } (=) \\implies \\text{B+ Tree OR Hash}',
        tinyExample:
          'Why Option B fails: `h(3.41)` and `h(3.50)` land in random hash buckets, so Hash cannot sweep `> 3.4` without scanning the whole table.',
        prereqNodeIds: ['db-btree'],
      },
    ],
    takeaways: [
      'Never reject a **B+ Tree** on an equality (`=`) predicate — B+ Trees handle **both** exact equality ($O(\\log_p N)$) and ranges (`>`, `<`, `BETWEEN`, `ORDER BY`).',
      'Instantly eliminate any option placing a **Hash index** on a range-filtered column (`>`, `<`, `>=`, `<=`, `BETWEEN`).',
      'Don’t overlook `ON` join columns in MSQs: indexing `M.GenreID` and `G.ID` (Option D) speeds up equijoins just as validly as indexing `WHERE` columns!',
    ],
  },

  // =========================================================================
  // M13-C2-Q2: GATE DA 2024 · Q.27 (Z-Score Normalization With Min/Max Decoys)
  // =========================================================================
  'm13-c2-q2': {
    questionId: 'm13-c2-q2',
    questionBreakdown: [
      {
        piece: 'minimum $12{,}000$, maximum $180{,}000$',
        meaning:
          'Extreme endpoints of `income` — used ONLY for **Min-Max normalization**, NOT z-score! Treat both numbers as **intentional decoys** here.',
        unpackNodeIds: ['db-mean-sd', 'db-normalization-scale'],
      },
      {
        piece: 'mean $96{,}000$, and standard deviation $21{,}000$',
        meaning:
          'The two exact parameters needed for z-score standardization: $\\mu = 96{,}000$ and $\\sigma = 21{,}000$.',
        unpackNodeIds: ['db-mean-sd'],
      },
      {
        piece: 'z-score normalization ... for an income of $106{,}000$',
        meaning:
          'Convert raw value $v = 106{,}000$ into standard units measuring how many standard deviations above or below $\\mu$ it sits.',
        unpackNodeIds: ['db-normalization-scale'],
      },
    ],
    whatWeAreSolvingFor:
      'Ignore the decoy minimum and maximum values and plug $v = 106{,}000$, $\\mu = 96{,}000$, $\\sigma = 21{,}000$ directly into the z-score formula $z = (v - \\mu)/\\sigma$.',
    requirements: [
      {
        id: 'm13-c2-q2-req-1',
        label: '1. Select Z-Score Formula & Cross Out Min/Max Decoys',
        whatYouNeed:
          'Z-score normalization uses **only** mean $\\mu$ and standard deviation $\\sigma$: $z = (v - \\mu)/\\sigma$. Ignore `minimum = 12,000` and `maximum = 180,000` immediately — those belong to Min-Max scaling, not z-score! Dropping the shared `000` suffix gives $(106 - 96)/21 = 10/21 \\approx \\mathbf{0.476}$ (**Option A**).',
        formulaLatex:
          'z = \\frac{v - \\mu}{\\sigma} = \\frac{106{,}000 - 96{,}000}{21{,}000} = \\frac{10}{21} \\approx 0.476',
        tinyExample:
          'Using Min-Max $(106 - 12)/(180 - 12) = 94/168 \\approx 0.560$ lands directly on trap Option B!',
        prereqNodeIds: ['db-normalization-scale', 'db-mean-sd'],
      },
      {
        id: 'm13-c2-q2-req-2',
        label: '2. Run the Sign & Magnitude Sanity Check Against Distractors (C & D)',
        whatYouNeed:
          'Because $v = 106{,}000 > \\mu = 96{,}000$, $z$ MUST be **positive** (instantly killing Option C, $-0.476$). Because the numerator $10{,}000$ is just under half of $\\sigma = 21{,}000$ ($10{,}500$), $z$ must sit just below $+0.5$ — instantly rejecting Option D ($0.104$, which mistakenly divides by $\\mu = 96{,}000$ instead of $\\sigma = 21{,}000$).',
        formulaLatex:
          'v > \\mu \\implies z > 0, \\qquad 0 < v - \\mu < \\tfrac{1}{2}\\sigma \\implies 0 < z < 0.5',
        tinyExample:
          'Divide by $\\sigma$ ($21k$), NEVER by $\\mu$ ($96k$): $10/21 \\approx 0.476$, whereas $10/96 \\approx 0.104$ (Option D trap).',
        prereqNodeIds: ['db-mean-sd', 'db-normalization-scale'],
      },
    ],
    takeaways: [
      'GATE examiners routinely give ALL four statistics ($\\min, \\max, \\mu, \\sigma$) in one sentence so mixing up **Z-score** and **Min-Max** lands straight on a wrong distractor (`0.560`).',
      'Always do a 2-second **sign check**: $v > \\mu$ guarantees $z > 0$; $v < \\mu$ guarantees $z < 0$.',
      'Cancel shared trailing zeros (`000`) immediately before dividing — $(106 - 96)/21 = 10/21$ is effortless mental math!',
    ],
  },

  // =========================================================================
  // M13-C2-Q3: GATE DA 2025 · Q.46 (SQL GROUP BY CUBE Tuple Count)
  // =========================================================================
  'm13-c2-q3': {
    questionId: 'm13-c2-q3',
    questionBreakdown: [
      {
        piece: '$3$ distinct values for `D1` and $2$ distinct values for `D2`, and every `(D1, D2)` combination appears',
        meaning:
          'The table is **dense** across $|D_1| = 3$ values of `D1` and $|D_2| = 2$ values of `D2` — so all $3 \\times 2 = 6$ base cells exist.',
        unpackNodeIds: ['db-olap-cube', 'db-sql-basics'],
      },
      {
        piece: '`GROUP BY CUBE(D1, D2)`',
        meaning:
          'Computes `SUM(Amount)` for **every subset** of $\\{D_1, D_2\\}$ ($2^2 = 4$ grouping sets): base `(D1, D2)`, `D1` subtotals `(D1, NULL)`, `D2` subtotals `(NULL, D2)`, and grand total `(NULL, NULL)`.',
        unpackNodeIds: ['db-olap-cuboids', 'db-sql-order'],
      },
      {
        piece: 'How many tuples are returned?',
        meaning:
          'Asks for the total **number of output rows** across all $4$ grouping sets — NOT the number of cuboids ($2^2 = 4$)!',
        unpackNodeIds: ['db-olap-cuboids'],
      },
    ],
    whatWeAreSolvingFor:
      'Count the total output rows produced by a dense `GROUP BY CUBE(D1, D2)` query over $|D_1| = 3$ and $|D_2| = 2$, including base cells, both sets of 1D subtotals, and the grand total.',
    requirements: [
      {
        id: 'm13-c2-q3-req-1',
        label: '1. Expand `CUBE(D1, D2)` Into All $2^2 = 4$ Grouping Sets',
        whatYouNeed:
          '`GROUP BY CUBE(D1, D2)` is exact shorthand for running all $4$ grouping sets and unioning their rows: `(D1, D2)` gives $3 \\times 2 = 6$ rows; `(D1)` gives $3$ rows; `(D2)` gives $2$ rows; and `()` grand total gives $1$ row. Total $= 6 + 3 + 2 + 1 = \\mathbf{12}$ rows (**Option D**).',
        tinyExample:
          '```sql\n-- Exact equivalent of GROUP BY CUBE(D1, D2):\nSELECT D1, D2, SUM(Amount)\nFROM Sales\nGROUP BY GROUPING SETS ((D1, D2), (D1), (D2), ());\n```',
        prereqNodeIds: ['db-olap-cuboids', 'db-sql-order'],
      },
      {
        id: 'm13-c2-q3-req-2',
        label: '2. Apply the Dense `CUBE` Product Formula $\\prod (|D_i| + 1)$',
        whatYouNeed:
          'In a dense cube, each column $D_i$ independently takes any of its $|D_i|$ distinct values **PLUS** the rollup sentinel `NULL` (`ALL`), giving $(|D_i| + 1)$ choices per column: $(3 + 1)(2 + 1) = 4 \\times 3 = \\mathbf{12}$. (Compare: `ROLLUP(D1, D2)` drops `(D2)` subtotals, giving $6 + 3 + 1 = 10$ rows.)',
        formulaLatex:
          'N_{\\text{CUBE}} = \\prod_{i=1}^{k} (|D_i| + 1) = (3 + 1)(2 + 1) = 12',
        tinyExample:
          'Visualize a $3 \\times 2$ spreadsheet pivot table plus 1 extra "Row Totals" column and 1 extra "Column Totals" row (with Grand Total in the corner) $= 4 \\times 3 = 12$ cells!',
        prereqNodeIds: ['db-olap-cuboids', 'db-olap-cube'],
      },
    ],
    takeaways: [
      'For any **dense** `GROUP BY CUBE(D1, ..., Dk)`, add $+1$ (for `NULL`/`ALL`) to every dimension’s distinct count and multiply: $\\prod (|D_i| + 1)$.',
      'Never forget the **`()` grand-total `(NULL, NULL)` row** — dropping it produces the classic off-by-one trap (`11` instead of `12`)!',
      'Keep **`CUBE`** (all $2^k$ subsets $\\to$ $(3+1)(2+1) = 12$) strictly separate from **`ROLLUP`** (ordered prefixes only: `(D1,D2), (D1), ()` $\\to 6+3+1 = 10$).',
    ],
  },

  // =========================================================================
  // M13-C2-Q4: GATE DA 2026 · Q.18 (OLAP Operation: Country -> State = Drill-Down)
  // =========================================================================
  'm13-c2-q4': {
    questionId: 'm13-c2-q4',
    questionBreakdown: [
      {
        piece: 'originally summarized by `(Product Type, Month, Country)`',
        meaning:
          'Starting 3D cube whose 3rd dimension sits at the **coarser** Geography hierarchy level `Country`.',
        unpackNodeIds: ['db-olap-cube'],
      },
      {
        piece: 'transformed into `(Product Type, Month, State)`',
        meaning:
          'Ending 3D cube: `Product Type` and `Month` are untouched and dimensionality stays 3D — ONLY Geography moved from `Country` to the **finer** level `State`.',
        unpackNodeIds: ['db-olap-cube', 'db-olap-ops'],
      },
      {
        piece: 'Which OLAP operation was performed?',
        meaning:
          'Match this exact transformation against the 4 core OLAP operations: **Roll-up**, **Drill-down**, **Slice**, or **Pivot**.',
        unpackNodeIds: ['db-olap-ops'],
      },
    ],
    whatWeAreSolvingFor:
      'Identify the OLAP operation that steps a single dimension downward along its concept hierarchy from coarser `Country` to finer `State` while keeping all other dimensions unchanged.',
    requirements: [
      {
        id: 'm13-c2-q4-req-1',
        label: '1. Trace Direction Along the Geography Concept Hierarchy',
        whatYouNeed:
          'Order the Geography hierarchy from finest (bottom) to coarsest (top): `City` $\\prec$ `State` $\\prec$ `Country` $\\prec$ `ALL`. Moving from `Country` (coarse) **down** to `State` (fine) breaks each country into more detailed state rows — which by definition is **Drill-down** (**Option B**).',
        formulaLatex:
          '\\text{Country (coarse)} \\xrightarrow{\\text{Drill-down } (\\downarrow)} \\text{State (fine)} \\qquad|\\qquad \\text{State} \\xrightarrow{\\text{Roll-up } (\\uparrow)} \\text{Country}',
        tinyExample:
          'Splitting `India` total sales into `Maharashtra`, `Karnataka`, `Tamil Nadu`, ... digs deeper into finer detail = **Drill-down**.',
        prereqNodeIds: ['db-olap-ops', 'db-olap-cube'],
      },
      {
        id: 'm13-c2-q4-req-2',
        label: '2. Rule Out Roll-up, Slice, and Pivot',
        whatYouNeed:
          '**Roll-up (A)** goes the *opposite* way (`State` $\\to$ `Country`, coarser summary). **Slice (C)** pins one dimension to a single constant value (e.g., `Country = "India"`), shrinking 3D to 2D. **Pivot (D)** only rotates display axes without changing granularity.',
        tinyExample:
          '3D $\\to$ 3D with finer hierarchy level = Drill-down; 3D $\\to$ 2D via `dim = value` filter = Slice.',
        prereqNodeIds: ['db-olap-ops'],
      },
    ],
    takeaways: [
      'Compare before/after dimension tuples column by column: unchanged dimensionality + changed hierarchy level is ALWAYS **Roll-up** or **Drill-down**.',
      'Memory hook that never flips under pressure: **Drill** = dig **down** deeper into finer detail (`Country -> State`); **Roll-up** = roll small pieces **up** into a bigger summary (`State -> Country`).',
      '**Slice** fixes 1 dimension to a single value (drops 1 axis), **Dice** selects a sub-range on $\\ge 2$ dimensions, and **Pivot** just rotates visual axes.',
    ],
  },

  // =========================================================================
  // M13-C2-Q5: GATE DA 2026 · Q.43 (Total Data Cuboids With Concept Hierarchies)
  // =========================================================================
  'm13-c2-q5': {
    questionId: 'm13-c2-q5',
    questionBreakdown: [
      {
        piece: '$3$ dimensions',
        meaning:
          'The cube has $k = 3$ independent grouping axes (say `Product`, `Time`, `Location`); choosing a granularity level on each axis multiplies choices across all 3 axes.',
        unpackNodeIds: ['db-olap-cube'],
      },
      {
        piece: 'each dimension has a $3$-level concept hierarchy',
        meaning:
          'Each axis has $L_i = 3$ explicit hierarchy levels (e.g., `City < State < Country`) — PLUS the implicit top apex level **`ALL`** (completely rolling up/omitting that dimension), giving $3 + 1 = 4$ choices per axis!',
        unpackNodeIds: ['db-olap-cube', 'db-olap-cuboids'],
      },
      {
        piece: 'total number of data cuboids that can be formed',
        meaning:
          'Count every distinct aggregate view (from the finest base cuboid down to the apex `(ALL, ALL, ALL)` cuboid) in the full cuboid lattice.',
        unpackNodeIds: ['db-olap-cuboids'],
      },
    ],
    whatWeAreSolvingFor:
      'Multiply the number of hierarchy choices (including the implicit `ALL` apex level) across all $3$ independent dimensions to find the total number of cuboids in the data cube.',
    requirements: [
      {
        id: 'm13-c2-q5-req-1',
        label: '1. Add $+1$ for `ALL` on Every Dimension & Multiply Across Dimensions',
        whatYouNeed:
          'With $L_i$ hierarchy levels (excluding `ALL`), dimension $i$ can be grouped at Level 1, Level 2, ..., Level $L_i$, **OR** aggregated away into **`ALL`** — giving $(L_i + 1)$ choices. Because dimensions are independent, multiply across all $k = 3$ axes: $(3 + 1)^3 = 4^3 = \\mathbf{64}$ cuboids (**Option C**).',
        formulaLatex:
          'N_{\\text{cuboids}} = \\prod_{i=1}^{k} (L_i + 1) = (3 + 1) \\times (3 + 1) \\times (3 + 1) = 4^3 = 64',
        tinyExample:
          'Sanity check at $L_i = 1$ (no multi-level hierarchies): $(1 + 1)^3 = 2^3 = 8$ cuboids (the classic 3D cube lattice)!',
        prereqNodeIds: ['db-olap-cuboids', 'db-olap-cube'],
      },
      {
        id: 'm13-c2-q5-req-2',
        label: '2. Avoid the Three Classic Cuboid-Counting Distractors',
        whatYouNeed:
          'Spot why the other options fail: **(A) $2^3 = 8$** ignores the 3-level hierarchies (assumes $L_i = 1$); **(B) $3^3 = 27$** forgets the implicit **`ALL`** level on every axis (omitting the apex and all 1D/2D rollups!); **(D) $3 \\times 4 = 12$** multiplies $k$ by $(L+1)$ instead of raising $(L+1)^k$.',
        tinyExample:
          'Wording check: standard GATE phrasing ("$L$-level concept hierarchy") excludes `ALL` $\\implies$ use $(L + 1)$; ONLY if a question explicitly says "$L$ levels **including** `ALL`" do you use $L$ directly.',
        prereqNodeIds: ['db-olap-cuboids'],
      },
    ],
    takeaways: [
      'Always use $N_{\\text{cuboids}} = \\prod_{i=1}^{k} (L_i + 1)$ — never forget the **`+ 1` for `ALL`** on every dimension!',
      'Check wording carefully: "$L$-level hierarchy" (standard GATE) excludes `ALL` ($\\to L + 1$); only drop the `+ 1` if the prompt explicitly says *"including ALL."*',
      'Distinguish **number of cuboids** ($\\prod (L_i + 1)$, counts distinct group-by views) from **number of `CUBE` tuples** ($\\prod (|D_i| + 1)$, counts output rows).',
    ],
  },
}
