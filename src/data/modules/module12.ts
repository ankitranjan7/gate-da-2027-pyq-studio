import type { ChapterData } from '../../types/curriculum'

export const MODULE_12_CHAPTERS: ChapterData[] = [
  // ============================================================================
  // CHAPTER 1: ER Modeling, Weak Entities & Minimum Table Merging
  // ============================================================================
  {
    id: 'dbms-ch1',
    number: 1,
    title: 'ER Modeling, Weak Entities & Minimum Table Merging',
    shortTitle: 'ER Modeling & Table Merging',
    estimatedHours: 4,
    dayLabel: 'Week 5 · Day 1',
    tagline:
      'Let’s turn ER boxes, diamonds, and participation lines into the exact minimum number of 3NF relational tables—and lock down the 4-operation Foreign Key safety matrix that GATE DA tested in both 2025 and 2026.',
    syllabusMapping: [
      'Entity-Relationship (ER) model',
      'Relational model: Primary keys, Foreign keys & Referential integrity constraints',
      'ER-to-Relational table conversion & minimum relation counts in 3NF',
    ],
    whatIsImportant: [
      'Cardinality & participation merging rules: 1:1 (total both sides -> 1 table; partial -> 2), 1:N (always 2 tables, merge into N-side), M:N (always 3 tables, even with total participation!)',
      'Multi-valued attributes (add 1 extra table each) vs. Composite attributes (0 extra tables—just flatten columns)',
      'Weak entities: PK = Owner_PK + Discriminator; identifying relationship ALWAYS merges into the weak entity table (total 2 tables)',
      'Foreign key referential integrity (GATE DA 2025 Q.56 & 2026 Q.26): Insert into Parent & Delete from Child NEVER violate; child FK can be NULL unless NOT NULL is declared',
    ],
    whatIsNotImportant: [
      'Extended ER specialization/generalization subclasses (disjoint vs overlapping ISA hierarchies) — rarely numericalized in GATE DA',
      'Drawing notation trivia (Chen vs Crow’s Foot vs UML styling nuances)',
      'Transactions, ACID schedules, 2PL deadlocks & recovery logs — NOT in GATE DA syllabus (0 marks!)',
    ],
    inboundStream:
      'Set theory & mappings from Calculus Ch.1 + Propositional/Predicate structure from Logic (Module 11).',
    outboundStream: [
      'Ch.2 Functional Dependencies & 3NF/BCNF decomposition checks',
      'Ch.4 SQL DDL constraints (PRIMARY KEY, FOREIGN KEY, NOT NULL)',
      'Module 13 Data Warehousing Star & Snowflake schemas (Fact = M:N bridge + measures)',
    ],
    glossary: [
      {
        term: 'Entity & Strong Entity Set',
        category: 'DBMS & DW',
        plainEnglish:
          'A real-world object you want to store data about (like a Student or Doctor); a strong entity has its own unique primary key and stands on its own without borrowing another table’s key.',
        whyItExists:
          'Before writing a single line of SQL, database designers need a clean way to separate distinct real-world nouns (students, courses, hospitals) into standalone tables so unrelated facts never tangle together.',
        howItWorks: [
          '**Entity vs. Entity Set:** One specific person (`Ananya`) is an entity (a row), while the full collection of all students is the **entity set** (drawn as a single-border rectangle in an ER diagram).',
          '**Strong Entity Rule:** Every strong entity set owns its own unique Primary Key (underlined attribute) and always maps to its own table during ER-to-Relational conversion.',
        ],
        tinyExample: '`Student(SID, Name)` is a strong entity because `SID` uniquely identifies every student by itself.',
        howItConnects:
          'Serves as the base table count in every GATE DA ER-to-Relational minimum-table question before relationships and multi-valued attributes are added.',
      },
      {
        term: 'Simple, Composite & Multi-Valued Attributes',
        category: 'DBMS & DW',
        plainEnglish:
          'Simple attributes hold one atomic value (`Age`), composite attributes break into flat sub-columns (`Name` $\\to$ `First, Last`—0 extra tables!), while multi-valued attributes hold a set of values (`PhoneNumbers`) and require $+1$ extra table.',
        whyItExists:
          'Relational tables enforce First Normal Form (1NF: one atomic value per cell), so designers must know which attributes flatten peacefully into columns and which force a separate lookup table.',
        howItWorks: [
          '**Simple & Composite ($+0$ tables):** A simple attribute becomes $1$ column; a composite attribute simply flattens into its leaf sub-columns (`Street`, `City`, `Pin`) inside the same table.',
          '**Multi-Valued ($+1$ table each):** Drawn as a double-border oval, a multi-valued attribute spawns a new table `(Owner_PK, Attr_Value)` whose composite PK is both columns together.',
        ],
        tinyExample: '`Address(Street, City)` flattens into $2$ columns, whereas `PhoneNumbers` spawns `PersonPhone(Pid, Phone)`.',
        howItConnects:
          'Directly tested in ER table-counting traps where candidates mistakenly add extra tables for composite attributes or forget the $+1$ table per multi-valued attribute.',
        prerequisiteTerms: ['Entity & Strong Entity Set'],
      },
      {
        term: 'Derived Attribute',
        category: 'DBMS & DW',
        plainEnglish:
          'An attribute whose value can be computed on the fly from other stored attributes—so it adds $0$ extra tables (and usually isn’t stored as a physical column).',
        whyItExists:
          'Storing values that change automatically over time (like a person’s `Age` or a course’s `TotalEnrolled`) invites stale, contradictory data whenever the underlying source column updates.',
        howItWorks: [
          '**Diagram Notation:** Drawn as a **dashed oval** attached to an entity or relationship in Chen ER notation.',
          '**Mapping Cost ($+0$ tables):** Never creates a new table and is normally omitted from physical table schemas in favor of a SQL expression or view.',
        ],
        tinyExample: '`Age` derived from `DateOfBirth` needs $0$ extra tables.',
        howItConnects:
          'Classic distractor in GATE DA minimum-table ER counting problems—confirming you know derived attributes contribute $0$ tables.',
        prerequisiteTerms: ['Simple, Composite & Multi-Valued Attributes'],
      },
      {
        term: 'Relationship & Cardinality Ratio',
        symbol: '$1:1,\\; 1:N,\\; M:N$',
        category: 'DBMS & DW',
        plainEnglish:
          'A diamond linking entities that states the maximum number of links each row can have—deciding whether the diamond merges into an entity table ($1:1$ or $1:N$) or must become its own bridge table ($M:N$).',
        whyItExists:
          'Real-world tables rarely live in isolation; cardinality ratios tell you whether you can store a link as one compact Foreign Key column or must build a separate junction table to preserve 1NF/3NF.',
        howItWorks: [
          '**$1:N$ Mapping ($0$ extra tables):** Every $N$-side row links to at most one $1$-side row, so absorb the diamond into the **$N$-side** table by adding the $1$-side’s PK as a Foreign Key.',
          '**$1:1$ Mapping ($0$ extra tables):** Merge the diamond into either side (preferring the total-participation side if one exists).',
          '**$M:N$ Mapping ($+1$ bridge table):** Neither entity can hold a single FK without breaking 1NF, so create a separate bridge table with PK $= (\\text{PK}_1, \\text{PK}_2)$ plus any relationship attributes.',
        ],
        tinyExample: 'Faculty-to-Student advising is $1:N$ (merges into `Student`); Student-to-Course enrollment is $M:N$ (needs `Enrolls`).',
        howItConnects:
          'Core rule behind ER-to-Relational 3NF table minimization and Data Warehouse Fact tables (which are $M:N$ bridges linking dimensions in Module 13).',
        prerequisiteTerms: ['Entity & Strong Entity Set'],
      },
      {
        term: 'Total vs. Partial Participation',
        category: 'DBMS & DW',
        plainEnglish:
          'Total participation (double line) means every entity MUST take part in at least one link (`NOT NULL` constraint); partial participation (single line) means the link is optional. Only a $1:1$ link that is total on **both** sides collapses $2$ entities into $1$ table.',
        whyItExists:
          'Cardinality alone only sets the *maximum* links per row; participation sets the *minimum* ($0$ for partial, $1$ for total), controlling `NOT NULL` constraints and whether two $1:1$ tables can merge into one.',
        howItWorks: [
          '**Minimum Constraint:** Partial (single line) allows a row to participate $0$ times (FK can be `NULL`); total (double line) forces $\\ge 1$ link (`FK NOT NULL`).',
          '**The Only Entity-Collapse Rule:** Two strong entities collapse into **$1$ single table** ONLY when linked by a **$1:1$** relationship with total participation on **both** sides (a $1$-to-$1$ bijection).',
          '**$M:N$ Trap:** Even with total participation on both sides, an $M:N$ relationship STILL requires **$3$ tables**—it never merges!',
        ],
        tinyExample: 'Total participation on an $M:N$ relationship still requires a $3$rd bridge table—it never merges!',
        howItConnects:
          'Frequently tested in GATE ER-to-table counting questions where double lines tempt students into merging $1:N$ or $M:N$ tables illegally.',
        prerequisiteTerms: ['Relationship & Cardinality Ratio'],
      },
      {
        term: 'Weak Entity & Owner Entity',
        category: 'DBMS & DW',
        plainEnglish:
          'An entity that cannot be uniquely identified by its own attributes alone and depends on a parent (owner) entity for both identity and existence.',
        whyItExists:
          'Many real-world objects (like hotel room numbers, invoice line items, or employee dependents) reuse small local numbers inside each parent and would collide across rows unless anchored to an owner.',
        howItWorks: [
          '**Double-Box Notation:** Drawn as a double-bordered rectangle with total participation (double line) into its identifying double-diamond.',
          '**Existence Dependence:** Deleting an owner row cascades to delete its weak children because a weak entity has no standalone Primary Key.',
        ],
        tinyExample: '`Room(RoomNo)` is weak because `Room 101` repeats across buildings—it depends on owner `Building(BldgID)`.',
        howItConnects:
          'Directly drives composite Primary Key construction and minimum-table counts whenever weak entities appear in GATE DA ER schemas.',
        prerequisiteTerms: ['Entity & Strong Entity Set', 'Total vs. Partial Participation'],
      },
      {
        term: 'Discriminator (Partial Key)',
        symbol: '$D_W$',
        category: 'DBMS & DW',
        plainEnglish:
          'The dashed-underlined attribute inside a weak entity that distinguishes siblings sharing the same owner, forming the weak entity’s full primary key when combined with the owner’s PK.',
        whyItExists:
          'A weak entity cannot distinguish all rows across the entire database on its own, yet it still needs a local label to tell apart two siblings belonging to the exact same owner.',
        howItWorks: [
          '**Composite PK Formula:** $\\text{PK}(\\text{Weak}) = \\text{PK}(\\text{Owner}) \\cup D_W$, where $\\text{PK}(\\text{Owner})$ also serves as a `NOT NULL` Foreign Key to the owner table.',
          '**Locally Unique Only:** Two rows may share the same $D_W$ value (e.g., `RoomNo = 101`) as long as their owner keys (`BldgID`) differ.',
        ],
        tinyExample: '`RoomNo` is the discriminator of `Room`, giving full PK `(BldgID, RoomNo)`.',
        howItConnects:
          'Essential for writing valid SQL `PRIMARY KEY` clauses for weak entity tables in Ch.4 and spotting composite keys in ER diagrams.',
        prerequisiteTerms: ['Weak Entity & Owner Entity', 'Primary Key (PK)'],
      },
      {
        term: 'Identifying Relationship',
        symbol: '$R_I$',
        category: 'DBMS & DW',
        plainEnglish:
          'The double-diamond $N:1$ relationship tying a weak entity totally to its owner; it always merges directly into the weak entity’s table (adding $0$ extra tables).',
        whyItExists:
          'Without explicitly marking which relationship supplies the owner’s key, you could not tell which parent table lends its Primary Key to identify a weak entity.',
        howItWorks: [
          '**Always $N:1$ & Total on Weak Side:** Every weak row belongs to exactly one owner row, so the owner’s PK merges straight into the weak table as both part of the PK and an FK.',
          '**Zero Extra Tables:** Owner entity + Identifying Relationship + Weak entity ALWAYS map to exactly **$2$ tables** (never $3$ and never $1$).',
        ],
        tinyExample: 'Owner `Building`, `LocatedIn`, and weak `Room` always map to just $2$ tables total.',
        howItConnects:
          'Prevents the classic $+1$ overcounting mistake when converting ER diagrams containing weak entities into minimum 3NF tables.',
        prerequisiteTerms: ['Weak Entity & Owner Entity', 'Discriminator (Partial Key)'],
      },
      {
        term: 'Primary Key (PK)',
        symbol: '`PRIMARY KEY`',
        category: 'DBMS & DW',
        plainEnglish:
          'The chosen minimal identifier of a table whose values must be strictly **UNIQUE** and **NOT NULL** across every single row.',
        whyItExists:
          'Every relational table is a mathematical set of rows—without a guaranteed non-null unique identifier, you could neither unambiguously update one specific row nor point to it from another table.',
        howItWorks: [
          '**Entity Integrity Rule:** No attribute inside a Primary Key may ever contain `NULL`—even in a composite key `(A, B)`, neither `A` nor `B` can be `NULL`.',
          '**Uniqueness & Minimality:** No two rows can share the same PK value, and one table can declare at most one `PRIMARY KEY` (other candidate keys use `UNIQUE NOT NULL`).',
        ],
        tinyExample: 'In `Customer(email PK, aadhaar FK)`, `email` can never be duplicated or `NULL`.',
        howItConnects:
          'Foundation for Candidate Keys in Ch.2, SQL DDL constraints in Ch.4, and Primary Indexes in Module 13.',
        prerequisiteTerms: ['Entity & Strong Entity Set'],
      },
      {
        term: 'Foreign Key (FK)',
        symbol: '`FOREIGN KEY`',
        category: 'DBMS & DW',
        plainEnglish:
          'A column (or column set) in a child table pointing to a Primary or Candidate Key in a parent table; unless explicitly constrained, a child FK legally permits both duplicates and `NULL`s.',
        whyItExists:
          'Relational databases split data across normalized tables to kill redundancy, so they need a controlled cross-table pointer to re-link child rows back to their matching parent records.',
        howItWorks: [
          '**Parent Target:** An FK in child table $S$ must reference a `PRIMARY KEY` or `UNIQUE` candidate key in parent table $R$ (never an arbitrary non-unique column).',
          '**Duplicates & `NULL`s Allowed by Default:** Multiple child rows can point to the same parent row ($N:1$), and a child FK can hold `NULL` unless explicitly marked `NOT NULL`.',
        ],
        tinyExample: 'Two `Customer` accounts can share the same `aadhaar` FK, or hold `aadhaar = NULL` for a guest.',
        howItConnects:
          'Directly tested in GATE DA 2025 Q.56 and 2026 Q.26, and powers every `JOIN` in Ch.3–Ch.4 and Star schemas in Module 13.',
        prerequisiteTerms: ['Primary Key (PK)'],
      },
      {
        term: 'Referential Integrity Constraint',
        symbol: '$t[E] \\in \\Pi_A(R)$',
        category: 'DBMS & DW',
        plainEnglish:
          'The rule guaranteeing no dangling pointers: every non-`NULL` Foreign Key value in the child table $S$ must match an existing key in parent table $R$—so Insert into Parent and Delete from Child can never break it.',
        whyItExists:
          'If someone deletes a parent record while child rows still point to its ID—or inserts a child row with a made-up parent ID—joins silently break and database integrity collapses.',
        howItWorks: [
          '**Symbol Decoding:** For every tuple $t \\in S$, its FK value $t[E]$ must either be `NULL` or belong to $\\Pi_A(R)$ (the set of existing key values in parent column $A$ of table $R$).',
          '**4-Operation Safety Matrix:** **Insert into Parent** and **Delete from Child** NEVER violate FK integrity; **Insert into Child** (bad FK) and **Delete from Parent** (referenced row) CAN violate it.',
          '**Cascade / Restrict Policies:** On parent delete/update, SQL handles violations via `RESTRICT` (reject), `CASCADE` (propagate delete/update), or `SET NULL`.',
        ],
        tinyExample: 'Inserting a new row into parent `Person` or deleting a row from child `Customer` is always FK-safe.',
        howItConnects:
          'Explicitly tested in both **GATE DA 2025 Q.56** and **GATE DA 2026 Q.26** via the 4-operation insert/delete safety matrix.',
        prerequisiteTerms: ['Primary Key (PK)', 'Foreign Key (FK)'],
      },
    ],
    generatorId: 'er-tables-gen',
    concepts: [
      {
        id: 'm12-c1-1',
        title: 'ER-to-Relational Mapping: Cardinality & Minimum Table Merging',
        subtitle:
          'Why 1:N absorbs into the N-side, 1:1 total-total collapses to 1 table, and M:N NEVER merges—even under total participation',
        priority: 'core-pillar',
        buildsOn: 'Basic functions & many-to-one vs many-to-many relations',
        whyStudy:
          'Before creating a single SQL table, database architects map the real world as an Entity-Relationship (ER) diagram of objects and links. Converting that diagram into the exact minimum number of clean 3NF tables avoids two costly errors: cramming multiple values into one table (which causes duplicate bloat and update bugs) or spawning unnecessary extra tables (which forces slow joins on every query).',
        groundRules: [
          '**Relational tables enforce First Normal Form (1NF)—one atomic value per cell:** You can never store a list of phone numbers or multiple course IDs in a single cell, which is why every multi-valued attribute and every $M:N$ relationship needs its own separate table.',
          '**A relationship diamond merges into an entity ONLY when each row of that entity holds at most ONE link:** In a $1:N$ relationship, every $N$-side row links to at most one $1$-side row, so adding one Foreign Key column on the $N$-side absorbs the diamond with $0$ extra tables.',
          '**Total participation (double line) is a `NOT NULL` constraint, NOT an automatic table merger:** Only a **$1:1$** relationship with total participation on **both** sides forms a 1-to-1 bijection collapsing two entities into $1$ table; total participation on $M:N$ never merges!',
          '**Composite and derived attributes add $0$ extra tables:** Composite attributes (`Name(First, Last)`) flatten into ordinary scalar columns in the same table, and derived attributes (`Age`) are computed on demand.',
        ],
        toyExample: {
          title: '2 Students, 2 Faculty Advisors (1:N) vs. 2 Courses (M:N)',
          scenario:
            'Suppose Student `S1` (Ananya) and `S2` (Kabir) each have **at most 1** Faculty advisor (`1:N` from Faculty to Student), and each Student can enroll in **many** Courses (`M:N`).',
          walkthroughSteps: [
            '1. **1:N Advisor Rule:** Since Ananya has only 1 advisor (`F1`), we just add one single column `AdvisorID` inside the `Student` table: `(S1, Ananya, F1)`. No 3rd table needed—**2 tables** (`Faculty`, `Student`) suffice!',
            '2. **Why NOT merge into Faculty (the 1-side)?** Faculty `F1` might advise 50 students! Putting a comma-separated list `(S1, S2, ...)` in one cell breaks 1NF, and repeating `F1`’s name 50 times breaks 2NF/3NF.',
            '3. **M:N Enrollment Rule:** Ananya takes `{C1, C2}` AND Course `C1` has `{S1, S2}`. Neither `Student` nor `Course` can hold the other’s single ID without duplicating rows or breaking 1NF.',
            '4. **Bridge Table:** We MUST build a 3rd table `Enrolls(SID, CID)` with composite PK `(SID, CID)`—giving **3 tables** (`Student`, `Course`, `Enrolls`).',
          ],
          ahaMoment:
            'Here is the golden rule behind every ER-merging question: you can ONLY fold a relationship diamond into an entity table when **each row of that entity participates at most once**—which works on the **N-side of 1:N** or a **1:1** side, and NEVER in **M:N**!',
        },
        theoremAndFormula: {
          statement:
            'When converting an ER diagram to minimum 3NF relations (allowing nullable FKs on partial 1:1/1:N unless forbidden): every **1:N** relationship merges into the **N-side** entity; every **1:1** relationship merges into one entity (and if **total on both sides**, both entities and the relationship collapse into **1 table**); every **M:N** relationship and every **multi-valued attribute** requires its **own separate table**. **Composite** and **derived** attributes require **0** extra tables.',
          formulaLatex:
            'T_{\\min} = |E_{\\text{strong}}| + |E_{\\text{weak}}| + |R_{M:N}| + |A_{\\text{multi-valued}}| - |\\text{Total 1:1 Merges}|',
          plainEnglishDecoding:
            'Walk through this 4-step tally every time: give every entity (strong or weak) $1$ table, add $+1$ for every $M:N$ (or ternary) diamond, add $+1$ for every multi-valued attribute (with PK `{Entity_PK, MultiVal_Attr}`), and subtract $1$ ONLY when a $1:1$ relationship has **total participation on both sides** (forming an exact one-to-one pairing).',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2026 Q.61 Pattern: Two strong entities $E_1, E_2$ where $E_1$ has one multi-valued attribute $M$, linked by an $M:N$ relationship $R$ with **total participation on both sides**. What is the minimum number of 3NF tables?',
              solution:
                '$E_1 \\to 1$ table, $M \\to +1$ table `(E1_PK, M)` to preserve 1NF/3NF, $E_2 \\to 1$ table, and $R \\to +1$ bridge table `(E1_PK, E2_PK)`. Total $= 1 + 1 + 1 + 1 = 4$ tables! Total participation on an $M:N$ relationship is a pure constraint and NEVER lets you merge $R$ into $E_1$ or $E_2$.',
            },
            {
              prompt:
                'Suppose `Employee(Eid, Name(First, Last))` has a `1:1` relationship `Manages` with `Department(Did, Dname)`, where `Department` has **total** participation and `Employee` has **partial** participation.',
              solution:
                'Composite `Name` flattens into `First, Last` (0 extra tables). Because `Manages` is `1:1` and total on `Department`, merge `Manages` into `Department(Did, Dname, Manager_Eid NOT NULL)`. Since `Employee` is partial, we keep `Employee` separate to avoid NULLs for non-managers $\\implies \\mathbf{2}$ tables.',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: 'Total participation on an M:N relationship lets you merge the relationship into one of the entities.',
            reality:
              'FALSE! Total participation on M:N only means every entity participates in AT LEAST ONE link. Since it can still participate in multiple links, merging repeats all entity attributes and destroys 2NF/3NF.',
            counterExample:
              'Every student takes $\\ge 1$ course ($M:N$ total): merging `Student` into `Enrolls(SID, SName, CID)` repeats `SName` for every course a student takes (GATE DA 2026 Q.61).',
          },
          {
            myth: 'A composite attribute like `Address(Street, City, Pin)` needs a separate table just like a multi-valued attribute.',
            reality:
              'FALSE! Composite attributes have 1 value per entity and flatten directly into columns (`Street, City, Pin`) in the entity’s table. Only **multi-valued** attributes (`PhoneNumbers`) need a separate table.',
            counterExample:
              'A person has 1 address `(MG Road, BLR, 560001)` $\\to$ 3 scalar columns in `Person`; 3 phone numbers $\\to$ 3 rows in `PersonPhone(Pid, Phone)`.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Data Warehousing Star Schema & Fact Tables',
            whyItMatters:
              'A Star Schema Fact table is an $k$-ary M:N bridge table storing Foreign Keys to Dimension tables plus numeric measures (`Revenue, Units`), while Dimensions intentionally denormalize 3NF hierarchies into flat columns.',
            pyqProof: 'GATE DA 2025 Q.46 & 2026 Q.43 (OLAP Cuboids)',
          },
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines',
            whyItMatters:
              'Joining an entity table to a multi-valued attribute table (e.g., `Users` to `UserTags`) without aggregating first causes a 1-to-N row fan-out that silently duplicates training samples and skews loss weights.',
          },
        ],
      },
      {
        id: 'm12-c1-2',
        title: 'Weak Entities, Discriminators & Multi-Level Identifying Chains',
        subtitle:
          'Why a weak entity always absorbs its identifying diamond and inherits its owner’s primary key',
        priority: 'high-yield',
        buildsOn: 'Concept 1.1 (1:N total-participation merging)',
        whyStudy:
          'Many real-world objects cannot be uniquely named on their own—Room `101` repeats in every campus building, and Order Line `#1` repeats in every e-commerce order. Weak entities give databases a clean way to anchor dependent objects to an owner entity so every row stays uniquely identifiable without inventing disconnected global IDs.',
        groundRules: [
          '**A weak entity lacks a standalone key and relies on a local Discriminator ($D_W$):** The discriminator (dashed underline) distinguishes siblings under the same owner (`Room 101` vs `Room 102`), forming a full Primary Key only when combined with the owner’s PK: $\\text{PK}(W) = \\text{PK}(E) \\cup D_W$.',
          '**Every identifying relationship ($R_I$) is strictly $N:1$ (or $1:1$) and TOTAL on the weak entity:** Because a weak entity cannot exist without its owner, the inherited owner PK inside $W$ is simultaneously part of $W$’s Primary Key and a `NOT NULL` Foreign Key referencing the owner.',
          '**The identifying double-diamond ALWAYS merges into the weak entity’s table:** Owner $E$, identifying relationship $R_I$, and weak entity $W$ always produce exactly **$2$ tables**—any descriptive attributes on $R_I$ simply become columns in $W$.',
          '**Multi-level weak chains pass keys cumulatively down the hierarchy:** In a chain $E \\to W_1 \\to W_2$, each level inherits every ancestor’s PK plus its own discriminator ($\\text{PK}(W_2) = \\text{PK}(E) \\cup D_1 \\cup D_2$) across just $3$ tables.',
        ],
        toyExample: {
          title: 'Hotel Room 101 in Two Different Buildings',
          scenario:
            'A university has `Building(BldgID, BName)` and weak entity `Room(RoomNo, Capacity)` linked by identifying relationship `LocatedIn`. Both `Bldg A` and `Bldg B` have a `Room 101`.',
          walkthroughSteps: [
            '1. **Why Weak?** `RoomNo = 101` alone cannot tell two rooms apart across buildings—`RoomNo` is only a **partial key (discriminator)**.',
            '2. **Borrow Owner’s PK:** Combining `BldgID` (owner PK) + `RoomNo` (discriminator) uniquely identifies `(BldgA, 101)` vs `(BldgB, 101)`.',
            '3. **Cardinality of Identifying Relationship:** Each `Room` belongs to **exactly 1** `Building` (`N:1` from `Room` to `Building`, **total** on `Room`).',
            '4. **Auto-Merge:** Because it is `N:1` and total on `Room`, `LocatedIn` ALWAYS merges into `Room(BldgID, RoomNo, Capacity)` with PK `(BldgID, RoomNo)` $\\implies$ just **2 tables**!',
          ],
          ahaMoment:
            'Remember this whenever you see a double-rectangle weak entity: it NEVER adds an extra table for its identifying diamond—its own table is already the merged `(WeakEntity + IdentifyingRelationship)` table!',
        },
        theoremAndFormula: {
          statement:
            'A weak entity $W$ with partial key (discriminator) $D_W$ depending on owner entity $E$ (primary key $K_E$) via an identifying relationship $R_I$ has primary key $K_E \\cup D_W$, where $K_E$ is also a `NOT NULL` Foreign Key referencing $E$. Together, $(E, R_I, W)$ always map to **2 tables**.',
          formulaLatex:
            '\\text{PK}(W) = \\text{PK}(E) \\cup \\text{Discriminator}(W), \\qquad T_{\\min}(E, R_I, W) = 2',
          plainEnglishDecoding:
            'What if one weak entity owns *another* weak entity in a chain $E \\to W_1 \\to W_2$? No sweat—the primary key simply snowballs down the chain: $\\text{PK}(W_2) = \\text{PK}(E) \\cup D_1 \\cup D_2$, and all three entities still take just $3$ tables.',
          workedMiniExamples: [
            {
              prompt:
                'Suppose `Employee(Eid)` owns weak entity `Dependent(DepName)` which has a multi-valued attribute `Allergies`. Find the tables and their Primary Keys.',
              solution:
                '1) `Employee(Eid, ...)` PK: `Eid`.\n2) `Dependent(Eid, DepName, ...)` PK: `(Eid, DepName)` (absorbs identifying relationship).\n3) `DepAllergies(Eid, DepName, Allergy)` PK: `(Eid, DepName, Allergy)`.\nTotal = **3 tables**.',
            },
          ],
        },
        msqTraps: [
          {
            myth: 'An identifying relationship between an owner and weak entity can be M:N or partial on the weak entity.',
            reality:
              'FALSE! By definition, a weak entity’s participation in its identifying relationship is ALWAYS **total**, and the cardinality from weak entity to owner is ALWAYS **many-to-one** (or 1:1).',
            counterExample:
              'A `Dependent` cannot exist without its `Employee`, and in standard ER semantics each `Dependent` record belongs to one `Employee` owner.',
          },
          {
            myth: 'If an identifying relationship has a descriptive attribute (e.g., `SinceDate`), it forces a 3rd table.',
            reality:
              'FALSE! Since the identifying relationship merges into the weak entity table, any descriptive attributes on it simply become columns in the weak entity table!',
            counterExample:
              '`Room(BldgID, RoomNo, Capacity, PaintedDate)` keeps `PaintedDate` in `Room` without adding a 3rd table.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Granularity of Fact Tables in Data Warehouses',
            whyItMatters:
              'Order line-items `(OrderID, LineNo)` are classic weak entities of `Orders(OrderID)`—establishing the finest-grain transaction Fact table before rolling up to daily/monthly aggregates.',
          },
        ],
      },
      {
        id: 'm12-c1-3',
        title: 'Primary Keys, Foreign Keys & Referential Integrity Constraints',
        subtitle:
          'Which SQL table operations can NEVER break a Foreign Key, and why NULLs are legal in a child FK',
        priority: 'core-pillar',
        buildsOn: 'Concept 1.1 (FK placement on N-side)',
        whyStudy:
          'Once data is split across linked tables like `Person` and `Customer`, one careless `DELETE` or typo in an `INSERT` can leave orphan pointers referencing nonexistent records—silently corrupting reports and ML joins. Primary Keys and Foreign Keys let the DBMS enforce **referential integrity** automatically on every write.',
        groundRules: [
          '**A `PRIMARY KEY` enforces TWO strict guarantees—`UNIQUE` and `NOT NULL`:** Every row in a table must have a distinct, non-missing identifier; duplicating a PK or setting it to `NULL` is always rejected.',
          '**A bare `FOREIGN KEY` enforces valid targets—NOT uniqueness or non-nullability:** Unless `UNIQUE` or `NOT NULL` is explicitly added, a child FK column $S.E$ legally allows both repeated parent keys (needed for $1:N$ links!) and `NULL` values (optional links).',
          '**Referential integrity is a one-way check from Child ($S.E$) into Parent ($R.A$):** Every non-`NULL` value stored in $S.E$ must currently appear in the projected parent key set $\\Pi_A(R)$ (where $\\Pi_A$ extracts column $A$ from table $R$).',
          '**Only TWO operations can NEVER create a dangling pointer:** **Inserting into Parent $R$** (growing the set of valid targets) and **Deleting from Child $S$** (removing an outgoing pointer) are unconditionally FK-safe; inserting into $S$ or deleting from $R$ can break referential integrity.',
        ],
        toyExample: {
          title: 'Parent `Person(aadhaar PK, name)` & Child `Customer(email PK, aadhaar FK)`',
          scenario:
            'Suppose `Person` has `{(111, "Riya"), (222, "Dev")}` and `Customer` has `{("a@x.com", 111), ("b@x.com", 111), ("c@x.com", NULL)}`. Notice two customers share `aadhaar = 111` and one customer has `NULL`!',
          walkthroughSteps: [
            '1. **Parent PK (`Person.aadhaar`):** Must be **unique** and **NOT NULL**—every person has a unique non-null Aadhaar.',
            '2. **Child FK (`Customer.aadhaar`):** CAN be **duplicated** (two accounts for Riya) and CAN be **`NULL`** (unless `NOT NULL` is explicitly declared—like a guest customer!).',
            '3. **Test Insert into Parent `Person(333, "Ira")`:** Does any child row break? **NO!** Adding new valid targets can NEVER violate an existing FK.',
            '4. **Test Delete from Child `Customer("a@x.com")`:** Does deleting a child row break anything? **NO!** Removing a reference cannot orphan anyone.',
            '5. **Test Delete from Parent `Person(111)` or Insert into Child `Customer("d@x.com", 999)`:** Both **VIOLATE** referential integrity because `999` is missing in `Person`, and deleting `111` orphans `"a@x.com"` and `"b@x.com"`!',
          ],
          ahaMoment:
            'Picture a Foreign Key as a one-way arrow `Child.E ---> Parent.A`. You can ALWAYS **grow the target pool (Insert into Parent)** or **shrink the pointer list (Delete from Child)** without ever leaving a broken arrow behind!',
        },
        theoremAndFormula: {
          statement:
            'If attribute(s) $E$ in referencing (child) relation $S$ is a Foreign Key referencing Primary/Candidate Key $A$ in referenced (parent) relation $R$, then every tuple $t \\in S$ must satisfy the Referential Integrity constraint:',
          formulaLatex:
            '\\forall t \\in S: \\quad t[E] = \\text{NULL} \\;\\lor\\; t[E] \\in \\Pi_A(R)',
          plainEnglishDecoding:
            'Memorize this crisp split: just two operations **NEVER** violate a Foreign Key constraint (assuming PK uniqueness holds)—**(1) Insert into Parent $R$**, and **(2) Delete from Child $S$**. The other four—Insert into $S$, Update $S.E$, Delete from $R$, and Update $R.A$—can all create an orphan reference.',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2026 Q.26 Pattern: Given $R(\\underline{A}, B)$ and $S(E, C)$ where $S.E$ references $R.A$, which operations will NEVER violate the Foreign Key constraint?',
              solution:
                'Only **(A) Insert into $r$** and **(B) Delete from $s$**! Deleting from $r$ or inserting into $s$ can leave a value in $s.E$ that is missing from $r.A$.',
            },
            {
              prompt:
                'GATE DA 2025 Q.56 Pattern: In `Person(aadhaar PK, name)` and `Customer(name, email PK, phone, aadhaar FK)`, can `Customer.aadhaar` be NULL? Can `Customer.email` be NULL?',
              solution:
                '`Customer.aadhaar` **CAN** be `NULL` (and duplicated) because it is only an FK without `NOT NULL`/`UNIQUE`. `Customer.email` **CANNOT** be `NULL` because it is the `PRIMARY KEY` of `Customer`.',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: 'A Foreign Key column in the child table cannot contain NULL or duplicate values.',
            reality:
              'FALSE! Unless `NOT NULL` or `UNIQUE` is explicitly added, a child FK can legally hold both `NULL`s and repeated parent keys (that’s literally how 1:N relationships work!).',
            counterExample:
              'GATE DA 2025 Q.56 (`Customer.aadhaar` FK): multiple customer emails can share one `aadhaar`, or have `aadhaar = NULL`.',
          },
          {
            myth: 'Deleting a tuple from the referenced (parent) table is always safe if the child table uses ON DELETE RESTRICT, or deleting from child violates FK.',
            reality:
              'Deleting from the **parent** causes a violation (which `RESTRICT` rejects or `CASCADE` cascades), whereas deleting from the **child** is ALWAYS unconditionally safe!',
            counterExample:
              'In GATE DA 2026 Q.26, `Delete from s` (child) never violates FK; `Delete from r` (parent) does.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Star Schema Surrogate Keys & Referential Joins',
            whyItMatters:
              'Data warehouses enforce `NOT NULL` FKs on Fact tables using a dummy "Unknown" surrogate row in each Dimension so inner joins never silently drop revenue rows.',
          },
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines (Train/Serve Integrity)',
            whyItMatters:
              'Nullable child FKs mean an `INNER JOIN` between `Events` and `Users` silently discards anonymous events (`user_id IS NULL`)—use `LEFT JOIN` when building feature tables!',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm12-c1-ht1',
        title: 'Counting Minimum 3NF Tables in Complex ER Diagrams Without Over-Merging',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2026 · Q.61'],
        problemStatement:
          'Given an ER diagram with Strong entities, Weak entities, 1:1 / 1:N / M:N relationships (some marked with double-line Total participation), and multi-valued/composite attributes, find the exact minimum number of 3NF tables.',
        triggerCue:
          'You see phrases like "total participation", "M:N relationship", "multi-valued attribute", or "minimum number of tables in 3NF".',
        bruteForceTrap:
          'Blindly subtracting 1 table for EVERY double-line (total participation) edge—especially merging an entity with an M:N relationship—or creating extra tables for composite attributes.',
        mentalShift:
          'Treat total participation as a **NOT NULL constraint**, NOT a table-reduction ticket, EXCEPT in a **1:1** relationship total on **both** sides! Run a 4-item checklist: (1) Strong + Weak entities, (2) +1 per M:N diamond, (3) +1 per multi-valued attribute, (4) -1 per total-total 1:1.',
        steps: [
          {
            label: 'Step 1 · Count Entity Tables (Strong + Weak)',
            detail:
              'Give every Strong entity 1 table and every Weak entity 1 table. Weak entities automatically absorb their identifying relationship diamond—never add a table for an identifying relationship.',
          },
          {
            label: 'Step 2 · Check Every Relationship Diamond by Cardinality',
            detail:
              'M:N diamond $\\to +1$ table (regardless of total participation!). 1:N diamond $\\to +0$ tables (merges into N-side). 1:1 diamond $\\to +0$ tables if partial/one-sided total, and **$-1$ table** ONLY if **both** sides are total 1:1.',
          },
          {
            label: 'Step 3 · Scan Attribute Ovals',
            detail:
              'Composite or derived attributes $\\to +0$ tables. Multi-valued (double-oval) attributes $\\to +1$ table each (`(Owner_PK, Attr)`).',
          },
        ],
        lockInTakeaway:
          'In GATE DA 2026 Q.61, total participation on an M:N relationship did NOT save a table: 2 entities + 1 multi-valued attribute + 1 total M:N = `4` tables!',
      },
      {
        id: 'm12-c1-ht2',
        title: 'The 4-Operation Foreign Key Safety Matrix',
        difficulty: 'Moderate',
        relatedPyqs: ['GATE DA 2026 · Q.26', 'GATE DA 2025 · Q.56'],
        problemStatement:
          'Given two tables $R(\\underline{A}, B)$ and $S(E, C)$ where $S.E$ is a Foreign Key referencing $R.A$, determine which `INSERT`, `DELETE`, and `UPDATE` operations can NEVER violate referential integrity.',
        triggerCue:
          'Questions asking "which operation(s) will NEVER violate the foreign key constraint" or checking NULL/duplicate legality in parent vs child.',
        bruteForceTrap:
          'Testing concrete sample rows ad-hoc and forgetting that an adversarial row might exist in the other table (e.g., forgetting a child row might match the deleted parent row).',
        mentalShift:
          'Ask one directional question: **"Does this action create an orphan pointer in $S$?"** Only two actions can NEVER create an orphan: expanding the parent dictionary (**Insert into $R$**) and removing a child pointer (**Delete from $S$**).',
        steps: [
          {
            label: 'Step 1 · Label Parent ($R$) vs Child ($S$)',
            detail:
              '$R.A$ is the referenced target (PK/UNIQUE, NOT NULL). $S.E$ is the referencing pointer (duplicates & NULLs allowed unless restricted).',
          },
          {
            label: 'Step 2 · Test the 4 Basic Operations',
            detail:
              'Insert into $R$: Safe! Delete from $S$: Safe! Insert into $S$: Unsafe (new $E$ might not be in $R.A$). Delete from $R$: Unsafe (existing $S.E$ might point to it).',
          },
          {
            label: 'Step 3 · Check Update Sub-cases',
            detail:
              'Setting $S.E \\leftarrow \\text{NULL}$ (if nullable) is safe; updating $S.E$ to a new value or updating $R.A$ can break referential integrity.',
          },
        ],
        lockInTakeaway:
          'Remember the rhyme: **Grow the Parent, Shrink the Child**—those are the ONLY two unconditionally FK-safe operations!',
      },
    ],
    arsenalCards: [
      {
        id: 'm12-c1-ar1',
        badge: 'CARD 12.1 · ER MERGING',
        whenYouSpot: 'ER diagram asking for minimum number of tables in 3NF',
        directWeaponLatex: 'T_{\\min} = |E_{\\text{strong}}| + |E_{\\text{weak}}| + |R_{M:N}| + |A_{\\text{MV}}| - |R_{1:1\\text{ total-both}}|',
        instantRule:
          '1:N always merges into N-side (0 extra tables). M:N always needs its own table (+1), even if participation is total. Only multi-valued attributes add +1; composite attributes add 0.',
        tenSecondExample: '2 strong entities + 1 multi-valued attr + 1 total M:N = 2 + 1 + 1 = 4 tables (2026 Q.61).',
        oneFatalTrap: 'Never merge an entity into an M:N relationship just because of total participation.',
      },
      {
        id: 'm12-c1-ar2',
        badge: 'CARD 12.2 · WEAK ENTITY',
        whenYouSpot: 'Double-rectangle Weak Entity $W$ with partial key $D$ and owner $E$',
        directWeaponLatex: '\\text{PK}(W) = \\text{PK}(E) \\cup D, \\qquad \\text{Tables}(E, R_I, W) = 2',
        instantRule:
          'The identifying relationship $R_I$ is N:1 total on $W$, so it ALWAYS merges into $W$’s table along with any descriptive attributes of $R_I$.',
        tenSecondExample: 'Univ(Uid) -> Dept(Dname) -> Course(Cno) => PK(Course) = (Uid, Dname, Cno) in 3 tables.',
        oneFatalTrap: 'Do not count +1 table for the identifying double-diamond of a weak entity.',
      },
      {
        id: 'm12-c1-ar3',
        badge: 'CARD 12.3 · FOREIGN KEYS',
        whenYouSpot: 'Foreign Key $S.E \\to R.A$ asking which operations NEVER violate or allow NULLs',
        directWeaponLatex: '\\text{Safe Always: } \\text{Insert}(R) \\;\\&\\; \\text{Delete}(S); \\qquad S.E \\in \\{\\text{NULL}\\} \\cup \\Pi_A(R)',
        instantRule:
          'Child FK $S.E$ allows NULLs and duplicates unless constrained. Parent $R.A$ must be UNIQUE and NOT NULL (PK/CK).',
        tenSecondExample: 'In Person(aadhaar PK) & Customer(email PK, aadhaar FK), Customer.aadhaar CAN be NULL (2025 Q.56).',
        oneFatalTrap: 'Deleting from Parent $R$ or Inserting into Child $S$ CAN violate FK integrity.',
      },
    ],
    questions: [
      {
        id: 'm12-c1-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1 · Attributes & Cardinality',
        marks: 1,
        type: 'MCQ',
        stem: 'An ER schema has two strong entities `Doctor(DocID, Name(First, Last), Specialization)` and `Patient(PatID, Age, PhoneNumbers)` where `PhoneNumbers` is multi-valued and `Name` is composite. Every patient is treated by at most one doctor (`1:N` from `Doctor` to `Patient`), and `Patient` participation is partial. What is the minimum number of 3NF tables required?',
        options: [
          {
            id: 'A',
            text: '2 tables',
            whyTrueOrFalse: 'False: `PhoneNumbers` is multi-valued, so keeping it inside `Patient` violates 1NF.',
          },
          {
            id: 'B',
            text: '3 tables',
            whyTrueOrFalse: 'True: `Doctor`, `Patient` (absorbing `DocID` FK), and `PatientPhone(PatID, Phone)` = 3 tables. Composite `Name` flattens.',
          },
          {
            id: 'C',
            text: '4 tables',
            whyTrueOrFalse: 'False: neither the composite `Name` nor the `1:N` relationship needs its own table.',
          },
          {
            id: 'D',
            text: '5 tables',
            whyTrueOrFalse: 'False: over-counts both composite attributes and the 1:N diamond.',
          },
        ],
        correctOptions: ['B'],
        triggerHint: 'Composite = flatten (0 extra); Multi-valued = +1 table; 1:N = merge into N-side.',
        intuitiveSolution: [
          '`Doctor` gets 1 table; composite `Name` becomes columns `First, Last` (0 extra tables).',
          '`Patient` gets 1 table and absorbs `DocID` (nullable FK) for the `1:N` relationship (0 extra tables).',
          'Multi-valued `PhoneNumbers` gets 1 table `PatientPhone(PatID, Phone)` $\\implies 1 + 1 + 1 = 3$ tables.',
        ],
        directShortcutUsed: 'ER Table Formula: $2\\text{ strong} + 1\\text{ multi-valued} = 3$.',
      },
      {
        id: 'm12-c1-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.61 Pattern',
        year: 2026,
        marks: 2,
        type: 'NAT',
        stem: 'Consider an ER diagram with two strong entities $E_1$ and $E_2$ participating in an $M:N$ relationship $R$ with **total participation on both $E_1$ and $E_2$**. Entity $E_1$ has one simple key attribute, two single-valued attributes, and **one multi-valued attribute**. Entity $E_2$ has one simple key attribute and one composite attribute made of three sub-attributes. What is the minimum number of relational tables required so that all resulting tables are in 3NF?',
        natAnswer: { min: 4, max: 4, exactDisplay: '4' },
        triggerHint: 'Total participation on M:N does NOT merge tables; composite attributes do NOT add tables.',
        intuitiveSolution: [
          '**Step 1 · Map Strong Entity $E_1$ & Its Multi-Valued Attribute (1NF/3NF Check):**\nLet $E_1$ have simple key $k_1$, two single-valued attributes $a_1, a_2$, and multi-valued attribute $m$.\n- **Table 1:** $T_{E_1}(\\underline{k_1}, a_1, a_2)$ — since $k_1$ is a single-attribute key and there are no transitive FDs, $T_{E_1}$ is in 3NF.\n- **Why $m$ cannot live inside $T_{E_1}$:** Putting a list $\\{m_1, m_2\\}$ in one cell breaks 1NF. Expanding it into two rows $(k_1, a_1, a_2, m_1)$ and $(k_1, a_1, a_2, m_2)$ makes $(k_1, m)$ the key and introduces partial dependency $k_1 \\to a_1, a_2$ (breaking 2NF & 3NF!).\n- **Table 2:** Extract $m$ into $T_M(\\underline{k_1, m})$ with $k_1$ referencing $T_{E_1}.k_1$.',
          '**Step 2 · Map Strong Entity $E_2$ & Its Composite Attribute:**\nLet $E_2$ have simple key $k_2$ and composite attribute $C(c_1, c_2, c_3)$.\n- A composite attribute holds **one** structured value per entity (not a set of values), so its 3 sub-attributes flatten directly into ordinary scalar columns with **$0$ extra tables**.\n- **Table 3:** $T_{E_2}(\\underline{k_2}, c_1, c_2, c_3)$ — automatically in 3NF.',
          '**Step 3 · Map the $M:N$ Relationship $R$ (Why Total Participation CANNOT Merge $R$):**\nSuppose $E_1$ row $e_1$ connects to two $E_2$ rows $x, y$, and $x$ connects to two $E_1$ rows $e_1, e_1\'$.\n- Trying to merge $R$ into $T_{E_1}$ produces rows $(e_1, a_1, a_2, x)$ and $(e_1, a_1, a_2, y)$, making $(k_1, k_2)$ the key and creating the partial dependency $k_1 \\to a_1, a_2$ (violating 2NF/3NF!). Merging into $T_{E_2}$ fails identically.\n- **Total participation** only enforces a *minimum* of $\\ge 1$ link per entity — it does NOT cap the *maximum* at $1$, so it never removes the need for a bridge table.\n- **Table 4:** $T_R(\\underline{k_1, k_2})$ with FKs to $T_{E_1}$ and $T_{E_2}$.',
          '**Step 4 · Final Minimum 3NF Table Count:**\n$$T_{\\min} = |E_{\\text{strong}}| + |A_{\\text{multi-valued}}| + |R_{M:N}| = 2 + 1 + 1 = 4 \\qquad \\text{(Eq. 1)}$$\nAll $4$ tables ($T_{E_1}, T_M, T_{E_2}, T_R$) are in 3NF (and BCNF), and merging any two violates 1NF/2NF/3NF.',
        ],
        howToThink: [
          'Sketch the actual relational schemas ($T_{E_1}, T_{E_2}, T_M, T_R$) first — trying to force an attribute or diamond into an existing table immediately reveals whether 1NF or 2NF breaks.',
          'Apply the formal ER-to-3NF tally: $+1$ per strong/weak entity, $+1$ per $M:N$ diamond, $+1$ per multi-valued attribute, $+0$ for composite/derived/identifying/$1:N$, and $-1$ ONLY for a $1:1$ total-on-both-sides relationship.',
          'Guard against the classic GATE double-line trap: total participation on $M:N$ (or $1:N$) is a `NOT NULL` / minimum-1 constraint, NEVER a table-collapse permission.',
          '**Timed-Exam Shortcut:** Cross out composite attributes ($+0$) and double lines on $M:N$ ($+0$ savings), then add `Strong (2) + Multi-Valued (1) + M:N (1) = 4` in 10 seconds.',
        ],
        directShortcutUsed: '$T_{\\min} = 2\\text{ strong} + 1\\text{ M:N} + 1\\text{ multi-valued} = 4$.',
      },
      {
        id: 'm12-c1-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.26 Pattern',
        year: 2026,
        marks: 1,
        type: 'MSQ',
        stem: 'Consider two relations $R(\\underline{A}, B)$ and $S(E, C)$ where $A$ is the primary key of $R$, and $E$ in $S$ is a Foreign Key referencing $R.A$ (assume `ON DELETE RESTRICT`, no cascading actions, and any inserted tuple into $R$ has a fresh unique $A$). Which of the following database operations will **NEVER** violate the Foreign Key constraint?',
        options: [
          {
            id: 'A',
            text: 'Inserting a valid tuple into $R$',
            whyTrueOrFalse: 'True: adding a new referenced primary key in parent $R$ can never orphan any existing tuple in child $S$.',
          },
          {
            id: 'B',
            text: 'Deleting a tuple from $S$',
            whyTrueOrFalse: 'True: removing a child row from $S$ only removes a pointer; it can never create a dangling reference.',
          },
          {
            id: 'C',
            text: 'Deleting a tuple from $R$',
            whyTrueOrFalse: 'False: if any row in $S$ currently references that $R.A$ value, deleting it from $R$ violates referential integrity.',
          },
          {
            id: 'D',
            text: 'Inserting a tuple into $S$',
            whyTrueOrFalse: 'False: if the inserted non-NULL $E$ value does not exist in $R.A$, the FK constraint is violated.',
          },
        ],
        correctOptions: ['A', 'B'],
        triggerHint: 'Remember: Grow the Parent, Shrink the Child!',
        intuitiveSolution: [
          '**Step 1 · Write the Exact Referential Integrity Invariant:**\nLet $r$ be the current instance of parent (referenced) relation $R(\\underline{A}, B)$ and $s$ be the current instance of child (referencing) relation $S(E, C)$. Referential integrity requires:\n$$\\forall t \\in s: \\quad t[E] = \\text{NULL} \\;\\lor\\; t[E] \\in \\Pi_A(r) \\qquad \\text{(Eq. 1)}$$\nKeep a tiny valid sample instance in mind:\n- Parent $r = \\{(10, b_1), (20, b_2)\\} \\implies \\Pi_A(r) = \\{10, 20\\}$\n- Child $s = \\{(10, c_1), (\\text{NULL}, c_2)\\}$.',
          '**Step 2 · Prove Why (A) and (B) Can NEVER Violate (Eq. 1):**\n- **(A) Insert a valid tuple into $R$:** Inserting $(30, b_3)$ into $r$ expands the valid parent set to $\\Pi_A(r\') = \\{10, 20, 30\\} \\supseteq \\Pi_A(r)$. Every $t \\in s$ that already satisfied $t[E] \\in \\Pi_A(r)$ still satisfies $t[E] \\in \\Pi_A(r\')$. Hence **(A) is ALWAYS safe**.\n- **(B) Delete a tuple from $S$:** Deleting $(10, c_1)$ shrinks $s$ to $s\' \\subseteq s$. Because (Eq. 1) is a universal ($\\forall t \\in s$) invariant, removing rows from $s$ can never invalidate the remaining rows. Hence **(B) is ALWAYS safe**.',
          '**Step 3 · Construct Concrete Violation Counterexamples for (C) and (D):**\n- **(C) Delete a tuple from $R$:** Deleting $(10, b_1)$ shrinks $\\Pi_A(r\')$ to $\\{20\\}$. Now child tuple $(10, c_1) \\in s$ has $t[E] = 10 \\notin \\{20\\}$ — a dangling reference (rejected under `ON DELETE RESTRICT`) $\\implies$ **CAN violate**.\n- **(D) Insert a tuple into $S$:** Inserting $(99, c_3)$ into $s$ introduces $t[E] = 99 \\notin \\{10, 20\\}$ $\\implies$ **CAN violate**.',
          '**Step 4 · Final Selection:** Only **A** and **B** can never violate the Foreign Key constraint.',
        ],
        howToThink: [
          'Draw the directed arrow `Child S.E ---> Parent R.A` first so you never swap which table is referenced and which table holds the pointer.',
          'Write the formal subset invariant $\\Pi_{E,\\,\\text{non-null}}(s) \\subseteq \\Pi_A(r)$: an operation is unconditionally safe iff it either **enlarges the RHS** ($r$) or **shrinks the LHS** ($s$).',
          'Watch the wording trap: "NEVER violate" requires checking adversarial existing rows (e.g., a child row *could* point to the deleted parent row, so deleting from $R$ is unsafe even if some specific row is unreferenced).',
          '**Timed-Exam Shortcut:** Use the 4-word mantra **Grow Parent, Shrink Child** $\\implies$ `Insert(Parent)` and `Delete(Child)` are the only two unconditionally FK-safe writes.',
        ],
        directShortcutUsed: 'Safe FK matrix: Insert(Parent) & Delete(Child) = NEVER violate.',
      },
      {
        id: 'm12-c1-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.56 Pattern',
        year: 2025,
        marks: 2,
        type: 'MSQ',
        stem: 'Consider the SQL DDL schema:\n`Person(aadhaar VARCHAR(12) PRIMARY KEY, name VARCHAR(50))`\n`Customer(name VARCHAR(50), email VARCHAR(80) PRIMARY KEY, phone VARCHAR(15), aadhaar VARCHAR(12) REFERENCES Person(aadhaar))`\nWhich of the following statements are ALWAYS valid under standard SQL integrity rules?',
        options: [
          {
            id: 'A',
            text: 'Two distinct rows in `Customer` cannot share the same `aadhaar` value.',
            whyTrueOrFalse: 'False: `Customer.aadhaar` is only a Foreign Key (not `UNIQUE`), so one person can have multiple customer email accounts.',
          },
          {
            id: 'B',
            text: 'A row in `Customer` can have `aadhaar = NULL` even if `Person` has no `NULL` values.',
            whyTrueOrFalse: 'True: `Customer.aadhaar` has no `NOT NULL` constraint, and SQL Foreign Keys permit `NULL` by default.',
          },
          {
            id: 'C',
            text: 'Every non-NULL `aadhaar` in `Customer` must appear in `Person.aadhaar`, and `Customer.email` can never be `NULL`.',
            whyTrueOrFalse: 'True: `REFERENCES` enforces referential integrity for non-NULL values, and `PRIMARY KEY` forbids both `NULL` and duplicates on `email`.',
          },
          {
            id: 'D',
            text: '`Customer.phone` must be unique because `Customer` has a Foreign Key.',
            whyTrueOrFalse: 'False: `phone` has neither `UNIQUE` nor `PRIMARY KEY`.',
          },
        ],
        correctOptions: ['B', 'C'],
        triggerHint: 'PK = UNIQUE + NOT NULL; bare FK = neither UNIQUE nor NOT NULL.',
        intuitiveSolution: [
          '**Step 1 · Parse Every Declared (and Undeclared!) SQL DDL Constraint:**\nLay out the two tables with their exact column-level enforcement:\n```sql\nCREATE TABLE Person (\n  aadhaar VARCHAR(12) PRIMARY KEY, -- UNIQUE + NOT NULL\n  name    VARCHAR(50)              -- nullable, duplicates allowed\n);\n\nCREATE TABLE Customer (\n  name    VARCHAR(50),             -- nullable, duplicates allowed\n  email   VARCHAR(80) PRIMARY KEY, -- UNIQUE + NOT NULL\n  phone   VARCHAR(15),             -- nullable, duplicates allowed\n  aadhaar VARCHAR(12) REFERENCES Person(aadhaar) -- bare FK (nullable, duplicates allowed)\n);\n```\nFormally, every tuple $t \\in \\text{Customer}$ must satisfy:\n$$t[\\text{email}] \\neq \\text{NULL (unique)} \\quad \\land \\quad \\big(t[\\text{aadhaar}] = \\text{NULL} \\;\\lor\\; t[\\text{aadhaar}] \\in \\Pi_{\\text{aadhaar}}(\\text{Person})\\big) \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 · Trace Concrete Sample Rows to Test Options (A) & (B):**\nLet `Person` $= \\{(\\text{"111"}, \\text{"Riya"})\\}$. Consider inserting three rows into `Customer`:\n- `("Riya", "riya1@mail.com", "98765", "111")`\n- `("Riya", "riya2@mail.com", "98765", "111")`\n- `("Guest", "guest@mail.com", NULL, NULL)`\n- **Audit (A):** Both `riya1@mail.com` and `riya2@mail.com` share `aadhaar = "111"`. Because `Customer.aadhaar` is NOT marked `UNIQUE`, duplicate FK values are completely legal (this is how $1:N$ works!). Thus **(A) is FALSE**.\n- **Audit (B):** The third row sets `aadhaar = NULL`. Under standard SQL (`MATCH SIMPLE`), a `NULL` Foreign Key automatically satisfies referential integrity without needing `NULL` in `Person.aadhaar` (indeed `Person.aadhaar` is a `PRIMARY KEY` and can never be `NULL`). Thus **(B) is TRUE**.',
          '**Step 3 · Audit Options (C) & (D):**\n- **Audit (C):** Directly matches (Eq. 1): `REFERENCES Person(aadhaar)` requires every non-`NULL` `Customer.aadhaar` to exist in `Person.aadhaar`, and `PRIMARY KEY` on `Customer.email` enforces both `UNIQUE` and `NOT NULL`. Thus **(C) is TRUE**.\n- **Audit (D):** `Customer.phone` has no `UNIQUE` or `PRIMARY KEY` declaration; a Foreign Key on `aadhaar` never forces uniqueness on unrelated columns (both Riya rows legally share `"98765"`). Thus **(D) is FALSE**.',
          '**Step 4 · Final Selection:** Statements **B** and **C** are always valid.',
        ],
        howToThink: [
          'Annotate every column in the DDL with its exact two flags `[UNIQUE?, NOT NULL?]` before reading a single option.',
          'Apply SQL\'s formal key semantics: `PRIMARY KEY` $\\equiv$ `UNIQUE + NOT NULL`; a bare `FOREIGN KEY` enforces ONLY target membership for non-`NULL` values (neither `UNIQUE` nor `NOT NULL`).',
          'Watch the classic GATE NULL-FK trap: students often think "Person.aadhaar cannot be NULL, so Customer.aadhaar cannot be NULL either" — FALSE! Entity integrity restricts the parent PK, not a nullable child FK.',
          '**Timed-Exam Shortcut:** Bare FK allows BOTH `NULL`s and duplicates; PK forbids BOTH. Scan options against that 2-by-2 truth table in 15 seconds.',
        ],
        directShortcutUsed: 'Bare FK allows `NULL` and duplicates; PK bans both.',
      },
      {
        id: 'm12-c1-q5',
        tier: 'tricky',
        sourceLabel: 'IITM-Style Tricky · Weak Chain + 1:1 Total',
        marks: 2,
        type: 'NAT',
        stem: 'An organization models: (1) Strong entity `Company(Cid)` having one multi-valued attribute `Locations`; (2) Weak entity `Branch(Bno)` identifying on `Company`; (3) Weak entity `Desk(Dno)` identifying on `Branch`; and (4) Strong entity `Manager(Mid)` linked to `Branch` via a `1:1` relationship `Leads` that is **total** on `Branch` and **partial** on `Manager`. What is the minimum number of 3NF tables required?',
        natAnswer: { min: 5, max: 5, exactDisplay: '5' },
        triggerHint: 'Count strong + weak + multi-valued, absorb identifying diamonds, and check whether 1:1 is total on BOTH sides.',
        intuitiveSolution: [
          '`Company(Cid)` = 1 table; multi-valued `Locations(Cid, Loc)` = +1 table.',
          'Weak `Branch(Cid, Bno, Mid FK NOT NULL)` absorbs its identifying diamond with `Company` AND absorbs the `1:1` relationship `Leads` (total on `Branch`) = +1 table.',
          'Strong `Manager(Mid)` stays separate because `Leads` is partial on `Manager` = +1 table.',
          'Weak `Desk(Cid, Bno, Dno)` absorbs its identifying diamond with `Branch` = +1 table.',
          'Total minimum tables $= 1 + 1 + 1 + 1 + 1 = 5$.',
        ],
        directShortcutUsed: 'Strong(2) + Weak(2) + Multi-valued(1) - TotalBoth_1:1(0) = 5.',
      },
      {
        id: 'm12-c1-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Style Tricky · ER & Cardinality Invariants',
        marks: 2,
        type: 'MSQ',
        stem: 'Which of the following statements about ER-to-Relational conversion into 3NF are ALWAYS true?',
        options: [
          {
            id: 'A',
            text: 'If two strong entities $A$ and $B$ have a $1:1$ relationship with total participation on both sides, they can be merged into a single table without introducing NULLs or redundancy.',
            whyTrueOrFalse: 'True: total-total 1:1 is a bijection between $A$ and $B$, collapsing $(A, R, B)$ into 1 table.',
          },
          {
            id: 'B',
            text: 'In a $1:N$ relationship (1 on $A$, $N$ on $B$), merging the relationship into $A$ instead of $B$ preserves 1NF as long as $B$ has total participation.',
            whyTrueOrFalse: 'False: one $A$ still maps to many $B$s, so storing multiple $B$ keys in $A$ violates 1NF (or repeats $A$’s attributes, violating 2NF/3NF).',
          },
          {
            id: 'C',
            text: 'Every weak entity table contains the primary key of its owner entity as a Foreign Key inside its own Primary Key.',
            whyTrueOrFalse: 'True: $\\text{PK}(W) = \\text{PK}(\\text{Owner}) \\cup \\text{Discriminator}(W)$, and $\\text{PK}(\\text{Owner})$ is an FK referencing Owner.',
          },
          {
            id: 'D',
            text: 'If an identifying relationship $R_I$ of a weak entity has a descriptive attribute `Date`, `R_I` must be converted into a separate 3rd table.',
            whyTrueOrFalse: 'False: `Date` simply becomes a column inside the weak entity’s table when $R_I$ merges into $W$.',
          },
        ],
        correctOptions: ['A', 'C'],
        triggerHint: 'Test 1:1 bijection vs 1:N direction vs weak entity key inheritance.',
        intuitiveSolution: [
          'A: Total-total 1:1 creates a 1-to-1 pairing of every row in $A$ with one row in $B$ $\\to 1$ table.',
          'B: Merging $N$-side into $1$-side always violates 1NF or 3NF regardless of participation.',
          'C: Weak entities always inherit owner PK as both part of their PK and an FK.',
          'D: Descriptive attributes on $R_I$ merge directly into the weak entity table.',
        ],
        directShortcutUsed: '1:1 total-total $\\to 1$ table; Weak PK = Owner PK $\\cup$ Discriminator.',
      },
    ],
  },

  // ============================================================================
  // CHAPTER 2: Functional Dependencies, Candidate Keys & 2NF/3NF/BCNF
  // ============================================================================
  {
    id: 'dbms-ch2',
    number: 2,
    title: 'Functional Dependencies, Attribute Closure, Candidate Keys & 2NF/3NF/BCNF',
    shortTitle: 'FDs, Keys & Normalization',
    estimatedHours: 5,
    dayLabel: 'Week 5 · Day 2',
    tagline:
      'Let’s build a calm, 15-second L-M-R routine to find every single candidate key, diagnose exact Normal Form violations (2NF vs. 3NF vs. BCNF), and understand why BCNF can sacrifice dependency preservation—every pattern tested across GATE DA 2024, 2025, and 2026.',
    syllabusMapping: [
      'Relational database design: Functional dependencies & attribute closure',
      'Candidate keys & superkeys',
      'Normal forms: 1NF, 2NF, 3NF, BCNF; Lossless-join & Dependency-preserving decompositions',
    ],
    whatIsImportant: [
      'Attribute closure $X^+$ algorithm & Armstrong axioms (GATE DA 2024 Q.46) — NEVER split a composite LHS!',
      'L-M-R Shortcut for finding ALL Candidate Keys (GATE DA 2025 Q.57 & 2026 Q.17)',
      'Exact 2NF / 3NF / BCNF definitions: partial dependency vs transitive non-prime dependency vs non-superkey LHS',
      'Lossless join $(R_1 \\cap R_2)^+$ test & why BCNF guarantees lossless join but NOT dependency preservation (forcing extra JOINs, GATE DA 2025 Q.16)',
    ],
    whatIsNotImportant: [
      '4NF (Multi-Valued Dependencies) & 5NF (Join Dependencies) — zero GATE DA history',
      'Obscure Chase algorithm proofs on 4+ table decompositions (the binary lossless intersection check + 3NF synthesis covers 99% of questions)',
    ],
    inboundStream: 'Primary/Candidate Keys from Ch.1 + Graph reachability intuition (Module 10).',
    outboundStream: [
      'Ch.3 Joins recovering lossless decompositions',
      'Module 13 Star vs Snowflake schemas (deliberate 3NF violation for OLAP speed)',
      'Module 14 Feature collinearity & target leakage detection via FDs',
    ],
    glossary: [
      {
        term: 'Functional Dependency (FD)',
        symbol: '$X \\to Y$',
        category: 'DBMS & DW',
        plainEnglish:
          'A data rule saying that whenever two rows have the same values on column set $X$, they MUST also have the exact same values on column set $Y$ (knowing $X$ uniquely fixes $Y$).',
        whyItExists:
          'Dumping all attributes into one giant table repeats facts across rows and causes update anomalies; Functional Dependencies formally capture which columns depend on which so we can split tables scientifically.',
        howItWorks: [
          '**Formal Meaning of $X \\to Y$:** For any two tuples $t_1, t_2 \\in R$, if $t_1[X] = t_2[X]$, then necessarily $t_1[Y] = t_2[Y]$ (read “$X$ functionally determines $Y$”).',
          '**Trivial vs. Non-Trivial:** If $Y \\subseteq X$, $X \\to Y$ is **trivial** (always holds automatically, like `AB -> A`); normalization only checks **non-trivial** FDs where $Y \\not\\subseteq X$.',
          '**Schema Law, Not One Snapshot:** An FD must hold for *every* legal future state of the table—never assume $X \\to Y$ just because one sample snapshot happens to have no conflict.',
        ],
        tinyExample: '`Prof -> Dept` means knowing a professor’s name uniquely tells you which department they belong to.',
        howItConnects:
          'The mathematical bedrock for Attribute Closure, Candidate Keys, and 2NF/3NF/BCNF diagnosis across **GATE DA 2024 Q.46, 2025 Q.57, and 2026 Q.17**.',
      },
      {
        term: 'Armstrong’s Axioms & FD Closure',
        symbol: '$F^+$',
        category: 'DBMS & DW',
        plainEnglish:
          'The three core inference rules—Reflexivity, Augmentation, and Transitivity—that generate every FD logically implied by a given set $F$ (called the closure $F^+$). Remember: you can split an RHS, never a composite LHS!',
        whyItExists:
          'A schema usually lists only a compact starter set of rules $F$, yet dozens of hidden rules follow from chaining them together; Armstrong’s Axioms provide a sound and complete engine to derive all implied rules.',
        howItWorks: [
          '**The 3 Axioms:** Reflexivity ($Y \\subseteq X \\implies X \\to Y$), Augmentation ($X \\to Y \\implies XZ \\to YZ$), and Transitivity ($X \\to Y,\\; Y \\to Z \\implies X \\to Z$).',
          '**Safe RHS Split, Forbidden LHS Split:** $X \\to YZ$ splits legally into $X \\to Y$ and $X \\to Z$ (Decomposition), whereas $XY \\to Z$ NEVER implies $X \\to Z$ alone!',
        ],
        tinyExample: 'From $U \\to V$ and $V \\to X$, Transitivity implies $U \\to X \\in F^+$.',
        howItConnects:
          'Directly tested in **GATE DA 2024 Q.46** (testing which implied FDs hold or fail under Armstrong’s rules).',
        prerequisiteTerms: ['Functional Dependency (FD)'],
      },
      {
        term: 'Attribute Closure',
        symbol: '$X^+$',
        category: 'DBMS & DW',
        plainEnglish:
          'The complete bag of columns you can unlock starting from $X$ by repeatedly firing every FD whose entire left-hand side is already inside your bag.',
        whyItExists:
          'Generating the entire FD closure $F^+$ can take exponential time, whereas computing one attribute closure $X^+$ takes linear time and instantly answers whether $X \\to Y$ holds or whether $X$ is a superkey.',
        howItWorks: [
          '**Fixed-Point Loop:** Initialize `bag = X`; repeatedly scan $F$ and whenever an FD $A \\to B$ has $A \\subseteq \\text{bag}$, add $B$ to `bag`; stop when a full pass adds nothing new.',
          '**Instant Membership & Key Tests:** $X \\to Y \\in F^+ \\iff Y \\subseteq X^+$, and $X$ is a superkey of $R \\iff X^+ = R$.',
        ],
        tinyExample: 'With `Room, Time -> Prof` and `Prof -> Dept`, `{Room, Time}+ = {Room, Time, Prof, Dept}`.',
        howItConnects:
          'The workhorse algorithm behind every candidate key, normal form, and lossless-join calculation in GATE DA DBMS.',
        prerequisiteTerms: ['Functional Dependency (FD)', 'Armstrong’s Axioms & FD Closure'],
      },
      {
        term: 'Superkey',
        symbol: '$X^+ = R$',
        category: 'DBMS & DW',
        plainEnglish:
          'Any column set $X$ whose attribute closure unlocks every single column in the entire table $R$—it may contain extra redundant columns.',
        whyItExists:
          'Checking 3NF and BCNF depends directly on whether an FD’s left-hand side uniquely identifies every row of the table, which is the exact definition of a superkey (minimal or not).',
        howItWorks: [
          '**Closure Criterion:** $X \\subseteq R$ is a superkey iff $X^+ = R$.',
          '**Superset Property:** Adding any extra columns to a superkey always produces another valid superkey (so the full schema $R$ is always a superkey).',
        ],
        tinyExample: 'If `A` alone unlocks all of `R(A,B,C)`, then `A`, `AB`, `AC`, and `ABC` are all superkeys.',
        howItConnects:
          'Every 3NF and BCNF check starts by asking: “Is the LHS $X$ a superkey?”',
        prerequisiteTerms: ['Attribute Closure'],
      },
      {
        term: 'Candidate Key (CK)',
        category: 'DBMS & DW',
        plainEnglish:
          'A **minimal** superkey—meaning $K^+ = R$, and dropping even one single attribute from $K$ breaks its ability to unlock the whole table.',
        whyItExists:
          'Tables often have bloated superkeys with dead-weight columns; Candidate Keys strip away every unnecessary attribute to reveal the leanest legal Primary Key options and define which attributes are prime.',
        howItWorks: [
          '**Two Mandatory Tests:** (1) **Completeness:** $K^+ = R$, and (2) **Minimality:** for every $a \\in K$, $(K \\setminus \\{a\\})^+ \\neq R$.',
          '**No Subset Containment:** No candidate key can ever be a proper subset of another candidate key—once `A` is a CK, never list `AB` as a CK!',
        ],
        tinyExample: 'If $A^+ = R$ and $(BC)^+ = R$ (with $B^+ \\neq R, C^+ \\neq R$), the candidate keys are `A` and `BC`.',
        howItConnects:
          'Finding ALL candidate keys without missing one is mandatory before classifying prime attributes or diagnosing 2NF/3NF in **GATE DA 2025 Q.57 & 2026 Q.17**.',
        prerequisiteTerms: ['Superkey', 'Attribute Closure'],
      },
      {
        term: 'Prime vs. Non-Prime Attribute',
        category: 'DBMS & DW',
        plainEnglish:
          'An attribute is **prime** if it belongs to *at least one* candidate key of the table (taking the union of ALL candidate keys!), and **non-prime** if it appears in zero candidate keys.',
        whyItExists:
          '2NF and 3NF treat key-forming attributes differently from ordinary descriptive attributes—a dependency whose RHS is prime is forgiven by 2NF and 3NF, so mislabeling one prime attribute ruins the normal form verdict.',
        howItWorks: [
          '**Union Over ALL CKs:** First find **every** candidate key $K_1, K_2, \\dots, K_m$; then $\\text{Prime} = \\bigcup_{i=1}^m K_i$ and $\\text{Non-Prime} = R \\setminus \\text{Prime}$.',
          '**Common Trap:** Never assume only the chosen Primary Key’s columns are prime—attributes from *alternate* candidate keys are prime too!',
        ],
        tinyExample: 'When CKs are `{A, BC}` on `R(A..G)`, `{A, B, C}` are prime and `{D, E, F, G}` are non-prime.',
        howItConnects:
          'Controls the exact dividing line between 2NF, 3NF, and BCNF in every GATE DA normalization question.',
        prerequisiteTerms: ['Candidate Key (CK)'],
      },
      {
        term: 'L-M-R-N Essential Core',
        symbol: '$E_0 = L \\cup N$',
        category: 'DBMS & DW',
        plainEnglish:
          'The fast candidate-key shortcut: attributes that never appear on any RHS ($L \\cup N$) MUST sit in every candidate key, whereas attributes appearing ONLY on the RHS ($R$) never join a minimal key.',
        whyItExists:
          'Testing all $2^n - 1$ column subsets to find every candidate key is hopelessly slow on a 7-attribute exam table; partitioning columns into L, M, R, and N shrinks the search space to 1–3 closure checks.',
        howItWorks: [
          '**4 Buckets:** **$L$** = LHS-only, **$N$** = Neither side, **$R$** = RHS-only, **$M$** = Both sides (middle).',
          '**Start With $E_0 = L \\cup N$:** Since nothing can unlock $L \\cup N$, every CK must contain $E_0$. If $E_0^+ = R$, then $E_0$ is the **unique** candidate key—stop immediately!',
          '**Expand Only With $M$:** If $E_0^+ \\neq R$, try adding subsets of $M$ (smallest first) to $E_0$, skipping any superset of an already-found CK.',
        ],
        tinyExample: 'In `{A->BC, CD->E, E->A}`, `D` is $L$-only (mandatory) and `B` is $R$-only (excluded).',
        howItConnects:
          'Solves candidate-key counts and prime sets in under 20 seconds on **GATE DA 2025 Q.57 & 2026 Q.17**.',
        prerequisiteTerms: ['Candidate Key (CK)', 'Attribute Closure'],
      },
      {
        term: 'Partial Dependency & 2NF',
        category: 'DBMS & DW',
        plainEnglish:
          'A partial dependency happens when a **proper subset** of a candidate key determines a non-prime attribute; a 1NF table is in **2NF** when zero partial dependencies exist.',
        whyItExists:
          'When a table has a composite key like `(SID, CID)`, storing student-only facts (`SName`) inside it repeats that student’s name once per course they take—2NF catches and eliminates this partial-key bloat.',
        howItWorks: [
          '**Exact 2NF Violation:** There exists a candidate key $K$, a proper subset $X \\subsetneq K$, and a **non-prime** attribute $A$ such that $X \\to A$.',
          '**Free-Pass Shortcut:** If every candidate key has size $1$ (no composite CKs), the table has no non-empty proper subsets of a CK, so it is **automatically in 2NF**!',
        ],
        tinyExample: 'If CK is `(SID, CID)` and `SID -> SName` (`SName` non-prime), that partial dependency breaks 2NF.',
        howItConnects:
          'First normal-form rung checked in GATE “highest normal form” questions right before 3NF and BCNF.',
        prerequisiteTerms: ['Candidate Key (CK)', 'Prime vs. Non-Prime Attribute'],
      },
      {
        term: 'Transitive Dependency & 3NF',
        category: 'DBMS & DW',
        plainEnglish:
          'A table is in **3NF** if every non-trivial FD $X \\to A$ has either $X$ as a superkey OR $A$ as a prime attribute—blocking non-prime $\\to$ non-prime transitive chains.',
        whyItExists:
          'Even after removing partial dependencies, one non-key column can still determine another (like `EmpID -> DeptID -> DeptLocation`), repeating department locations on every employee row; 3NF eliminates those transitive chains while always preserving every FD.',
        howItWorks: [
          '**3NF Pass Rule (Check every non-trivial $X \\to A$):** Passes iff **$X$ is a superkey** OR **$A$ is a prime attribute**.',
          '**3NF Always Achievable Cleanly:** Every schema can be decomposed into 3NF that is **both** lossless-join AND dependency-preserving.',
        ],
        tinyExample: 'With CKs `{A, BC}`, `E -> DG` passes 2NF (not partial) but breaks 3NF because `E` isn’t a superkey and `D, G` are non-prime.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.57** and contrasted with deliberate 3NF denormalization in Module 13 Star Schemas.',
        prerequisiteTerms: ['Superkey', 'Prime vs. Non-Prime Attribute', 'Partial Dependency & 2NF'],
      },
      {
        term: 'Boyce-Codd Normal Form (BCNF)',
        category: 'DBMS & DW',
        plainEnglish:
          'The strictest FD-based normal form: for **every** non-trivial FD $X \\to A$, the left-hand side $X$ MUST be a superkey—zero exceptions even when $A$ is prime.',
        whyItExists:
          '3NF still permits subtle redundancy when a non-superkey determines a *prime* attribute across overlapping candidate keys; BCNF closes that last loophole so every single determinant is a full superkey.',
        howItWorks: [
          '**BCNF Pass Rule:** For every non-trivial $X \\to A$, $X^+ = R$ (no prime-RHS escape hatch!).',
          '**Hierarchy & Trade-off:** $\\text{BCNF} \\subset \\text{3NF} \\subset \\text{2NF} \\subset \\text{1NF}$. BCNF always guarantees a **lossless join**, but may sacrifice **dependency preservation**.',
        ],
        tinyExample: 'In `SCI(S, C, I)` with `SC -> I` and `I -> C`, `I -> C` passes 3NF (`C` is prime) but fails BCNF (`I` isn’t a superkey).',
        howItConnects:
          'Tested in **GATE DA 2025 Q.16** on the exact 3NF-vs-BCNF dependency-preservation trade-off.',
        prerequisiteTerms: ['Superkey', 'Transitive Dependency & 3NF'],
      },
      {
        term: 'Lossless-Join Decomposition',
        symbol: '$(R_1 \\cap R_2)^+$',
        category: 'DBMS & DW',
        plainEnglish:
          'Splitting table $R$ into $R_1$ and $R_2$ safely so that taking $R_1 \\bowtie R_2$ recovers the exact original rows with zero fake (spurious) tuples—guaranteed iff the shared columns $(R_1 \\cap R_2)$ form a superkey of $R_1$ or $R_2$.',
        whyItExists:
          'If you split a table along the wrong column, re-joining the two halves creates bogus phantom rows that never existed in the original table—making the split irreversible and corrupting every query.',
        howItWorks: [
          '**Binary Lossless Test:** Let $I = R_1 \\cap R_2$. The split $(R_1, R_2)$ is lossless iff $I \\to R_1 \\in F^+$ (i.e., $R_1 \\subseteq I^+$) **OR** $I \\to R_2 \\in F^+$ (i.e., $R_2 \\subseteq I^+$).',
          '**Meaning of “Lossy”:** Surprisingly, a lossy join produces **MORE** rows than the original table ($R \\subseteq R_1 \\bowtie R_2$)—you lose certainty about which rows were truly real!',
        ],
        tinyExample: 'Splitting `R(A,B,C)` (`A->B`) into `(A,B)` and `(B,C)` shares `B`, yet $B^+ = \\{B\\}$ covers neither $\\implies$ lossy!',
        howItConnects:
          'Mandatory safety condition for every normalization split and directly links back to Natural Joins in Ch.3.',
        prerequisiteTerms: ['Attribute Closure', 'Superkey'],
      },
      {
        term: 'Dependency Preservation',
        category: 'DBMS & DW',
        plainEnglish:
          'A decomposition preserves dependencies if every original FD in $F$ can be checked inside individual decomposed tables without running cross-table `JOIN`s—always achievable in 3NF, not always in BCNF.',
        whyItExists:
          'Validating business rules on every `INSERT` or `UPDATE` becomes painfully slow if the database must join multiple tables just to check one Functional Dependency.',
        howItWorks: [
          '**Formal Criterion:** Projecting $F$ onto each piece $R_i$ yields $F_i$; the split preserves dependencies iff $(F_1 \\cup F_2 \\cup \\dots \\cup F_k)^+ = F^+$.',
          '**3NF vs. BCNF Trade-off:** Every schema has a lossless, dependency-preserving **3NF** decomposition, whereas **BCNF** can break dependency preservation on overlapping keys (like `SCI`).',
        ],
        tinyExample: 'Splitting `SCI` into `(I, C)` and `(S, I)` loses local checking of `SC -> I`, forcing a `JOIN` on updates.',
        howItConnects:
          'Directly explains why **GATE DA 2025 Q.16** highlights extra `JOIN` overhead when forcing a schema from 3NF into BCNF.',
        prerequisiteTerms: ['Boyce-Codd Normal Form (BCNF)', 'Lossless-Join Decomposition'],
      },
    ],
    generatorId: 'fd-candidate-keys-gen',
    concepts: [
      {
        id: 'm12-c2-1',
        title: 'Functional Dependencies & The Attribute Closure Engine ($X^+$)',
        subtitle:
          'How $X \\to Y$ acts like a directed reachability rule—and why you can split RHSs, never LHSs',
        priority: 'core-pillar',
        buildsOn: 'Key uniqueness from Ch.1',
        whyStudy:
          'When you dump all business columns into one giant spreadsheet table, the same professor’s department or customer’s address gets copied hundreds of times—so updating one row leaves stale contradictions elsewhere. **Functional Dependencies ($X \\to Y$)** mathematically capture which columns uniquely determine which other columns, and **Attribute Closure ($X^+$)** gives you a mechanical algorithm to discover every hidden rule and superkey inside a schema.',
        groundRules: [
          '**An FD $X \\to Y$ (“$X$ functionally determines $Y$”) is a schema-wide law, not a lucky coincidence:** It means that in EVERY legal instance of table $R$, if two rows agree on all columns in $X$, they MUST agree on all columns in $Y$.',
          '**Armstrong’s 3 Axioms generate the entire implied rulebook $F^+$:** Reflexivity ($Y \\subseteq X \\implies X \\to Y$), Augmentation ($X \\to Y \\implies XZ \\to YZ$), and Transitivity ($X \\to Y, Y \\to Z \\implies X \\to Z$) are sound and complete—every logically implied FD follows from them.',
          '**Right-hand sides split freely; left-hand sides NEVER split:** $X \\to YZ$ is identical to $X \\to Y$ and $X \\to Z$ (Decomposition), whereas a composite LHS like $XY \\to Z$ requires BOTH $X$ and $Y$ to be known before firing—never assume $X \\to Z$!',
          '**Attribute Closure ($X^+$) is a greedy fixed-point unlock loop:** Start with `bag = X`, repeatedly fire any FD $A \\to B \\in F$ whose entire LHS $A$ is already inside `bag` to add $B$, and stop when nothing new unlocks. Then $X \\to Y \\in F^+ \\iff Y \\subseteq X^+$, and $X$ is a superkey iff $X^+ = R$.',
        ],
        toyExample: {
          title: '4-Column Schedule Table `Class(Prof, Dept, Room, Time)`',
          scenario:
            'Every professor belongs to one department (`Prof -> Dept`), and at a given `(Room, Time)` only one professor teaches (`Room, Time -> Prof`). Suppose someone only tells you `(Room = 101, Time = 9AM)`. What else is uniquely forced?',
          walkthroughSteps: [
            '1. Start with what we know: `Closure = {Room, Time}`.',
            '2. Fire `Room, Time -> Prof`: now we know `{Room, Time, Prof}`!',
            '3. Fire `Prof -> Dept`: since `Prof` is now in our known bag, we unlock `Dept` $\\implies$ `{Room, Time, Prof, Dept}`!',
            '4. All 4 columns are unlocked! Therefore `(Room, Time)` is a **Superkey** of `Class`.',
            '5. Check `Prof` alone: `Prof+ = {Prof, Dept}` (doesn’t tell us Room or Time). Check `Room` alone: `Room+ = {Room}` (cannot fire `Room, Time -> Prof` without `Time`!).',
          ],
          ahaMoment:
            'Think of computing $X^+$ like setting off dominoes: start with $X$ in your pocket, and keep adding the right-hand side of any FD whose **entire left-hand side** is already in your pocket until no new column can be unlocked!',
        },
        theoremAndFormula: {
          statement:
            'Under Armstrong’s Axioms (Reflexivity, Augmentation, Transitivity—which are sound and complete), an FD $X \\to Y$ is logically implied by $F$ (i.e., $X \\to Y \\in F^+$) **if and only if** $Y$ is contained in the attribute closure $X^+$ under $F$.',
          formulaLatex:
            'X \\to Y \\in F^+ \\iff Y \\subseteq X^+_F \\qquad\\text{and}\\qquad X \\text{ is a Superkey} \\iff X^+_F = R',
          plainEnglishDecoding:
            'Watch the one asymmetry that trips students up: you CAN freely split the right-hand side ($X \\to YZ$ gives both $X \\to Y$ and $X \\to Z$), but you can **NEVER** split a composite left-hand side ($XY \\to Z$ does NOT mean $X \\to Z$ or $Y \\to Z$)!',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2024 Q.46 Exact FDs: On $R(U,V,W,X,Y,Z)$ with $F = \\{U\\to V,\\; U\\to W,\\; WX\\to Y,\\; WX\\to Z,\\; V\\to X\\}$, compute $U^+$ and $(WX)^+$.',
              solution:
                '$U^+ = \\{U\\} \\xrightarrow{U\\to V,W} \\{U,V,W\\} \\xrightarrow{V\\to X} \\{U,V,W,X\\} \\xrightarrow{WX\\to Y,Z} \\{U,V,W,X,Y,Z\\} = R$. So $U \\to XYZ$ holds and $U$ is a Candidate Key! Meanwhile $(WX)^+ = \\{W,X,Y,Z\\}$, so $WX \\to U$ does NOT hold.',
            },
            {
              prompt: 'Check if $V \\to Y$ holds under the same $F$.',
              solution:
                '$V^+ = \\{V, X\\}$. Since $W \\notin V^+$, $WX \\to Y$ never fires, so $V \\to Y$ is **FALSE**.',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: 'If $AB \\to C$ holds in $F$, then either $A \\to C$ or $B \\to C$ must also hold.',
            reality:
              'FALSE! Only the **RHS** decomposes ($A \\to BC \\implies A \\to B$ and $A \\to C$). A composite LHS requires **both** $A$ and $B$ together!',
            counterExample:
              'In `(Room, Time) -> Prof`, knowing only `Room` does NOT determine `Prof` across different hours.',
          },
          {
            myth: 'Two FD sets $F$ and $G$ are equivalent if they have the same number of FDs and same LHS attributes.',
            reality:
              'FALSE! Equivalence ($F^+ = G^+$) requires checking that every FD $X \\to Y \\in F$ satisfies $Y \\subseteq X^+_G$ AND every FD $A \\to B \\in G$ satisfies $B \\subseteq A^+_F$.',
            counterExample:
              '$\\{A\\to B, B\\to C\\}$ and $\\{A\\to C, B\\to C\\}$ have the same LHSs `{A, B}`, yet are NOT equivalent ($A \\to B$ is lost in the second!).',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Data Warehousing Star Schema Concept Hierarchies',
            whyItMatters:
              'A concept hierarchy like `Day -> Month -> Quarter -> Year` inside a `Time` Dimension table is literally a transitive chain of Functional Dependencies!',
          },
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering & Multicollinearity',
            whyItMatters:
              'If `ZipCode -> City` holds in your SQL feature table, `City` carries zero incremental information beyond `ZipCode`—spotting FDs prevents redundant high-cardinality features.',
          },
        ],
      },
      {
        id: 'm12-c2-2',
        title: 'Finding ALL Candidate Keys via L-M-R Attribute Classification',
        subtitle:
          'Never test $2^n$ subsets by brute force—lock in the Essential Core first and expand only into M',
        priority: 'core-pillar',
        buildsOn: 'Concept 2.1 (Attribute closure $X^+$)',
        whyStudy:
          'Finding just *one* key is easy, but Normal Form tests (especially 2NF and 3NF) depend on knowing **every** Candidate Key so you know the exact set of Prime attributes! On a 6- or 7-attribute table, testing all $2^7 - 1 = 127$ subsets by hand is impossible under exam time pressure—the **L-M-R Classification** mathematically narrows your search down to 2–4 closure checks.',
        groundRules: [
          '**A Candidate Key (CK) is a MINIMAL superkey:** $K$ is a CK if and only if $K^+ = R$ (unlocks every column) AND removing any single attribute from $K$ breaks $K^+ = R$. No proper superset of a found CK can ever be another CK.',
          '**Columns absent from EVERY RHS ($L$-only and $N$-neither) are mandatory in every CK:** Because no non-trivial FD can ever produce an attribute that never appears on any right-hand side, the Essential Core $E_0 = L \\cup N$ MUST sit inside every single Candidate Key.',
          '**Columns appearing ONLY on RHSs ($R$-only) never join a minimal key:** Since an $R$-only column never sits on the left-hand side of any FD, adding it to a set can never trigger a single new rule—so you only ever expand $E_0$ using attributes from $M$ (appearing on both sides).',
          '**Prime attributes come from the UNION of ALL Candidate Keys:** Even if you pick one CK as the table’s `PRIMARY KEY`, every attribute belonging to *any* alternate Candidate Key is still **Prime** for 2NF and 3NF grading.',
        ],
        toyExample: {
          title: 'Unlocking GATE DA 2026 Q.17 (`R(A,B,C,D,E)`) in 10 Seconds',
          scenario:
            'Given $R(A,B,C,D,E)$ with $F = \\{A \\to BC,\\; CD \\to E,\\; E \\to A\\}$, find ALL candidate keys without checking all $2^5 - 1 = 31$ subsets.',
          walkthroughSteps: [
            '1. **Classify each attribute:** Look at RHSs: `{B, C, E, A}`. Notice **`D` NEVER appears on any RHS!** (`L`-only!). `B` appears ONLY on RHS (`R`-only). `{A, C, E}` appear on both (`M`).',
            '2. **Essential Core Rule:** Since no FD can ever generate `D`, **EVERY candidate key MUST contain `D`**!',
            '3. **Test Core $D^+$:** $D^+ = \\{D\\} \\neq R$ (so `D` alone is not enough).',
            '4. **Expand `D` using ONLY `M = {A, C, E}` (skip `R`-only `B`!):**\n   - $(AD)^+ = \\{A,D,B,C,E\\} = R \\checkmark$\n   - $(CD)^+ = \\{C,D,E,A,B\\} = R \\checkmark$\n   - $(ED)^+ = \\{E,D,A,B,C\\} = R \\checkmark$',
            '5. **Can any superset be a CK?** No—any larger set containing `AD`, `CD`, or `ED` is non-minimal, and `BD` only gives `{B,D}`! Done: **`{AD, CD, ED}`**!',
          ],
          ahaMoment:
            'Here is why L-M-R saves so much exam time: any column missing from ALL right-hand sides (`L` and `N`) can never be derived from anything else, so it is **mandatory** in every key—while any column missing from ALL left-hand sides (`R`) can never unlock anything new, so you never waste time expanding with it!',
        },
        theoremAndFormula: {
          statement:
            'Partition attributes of $R$ with respect to non-trivial FDs in $F$: **L** (LHS only), **R** (RHS only), **M** (both LHS and RHS), **N** (neither). Then the Essential Core $E_0 = L \\cup N$ is a subset of **every** candidate key of $R$. If $E_0^+ = R$, then $E_0$ is the **unique** candidate key.',
          formulaLatex:
            'E_0 = L \\cup N \\subseteq K \\quad (\\forall \\text{ Candidate Key } K), \\qquad K \\setminus E_0 \\subseteq M',
          plainEnglishDecoding:
            'Always test $E_0^+$ first—if it already unlocks all of $R$, celebrate and stop immediately! Otherwise, grow $E_0$ one layer at a time by trying $1$ attribute from $M$, then $2$ attributes from $M$ (skipping supersets of keys you already found), and ignore $R$ completely.',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2025 Q.57 Exact Schema: $R(A,B,C,D,E,F,G)$ with $F = \\{A \\to BCEF,\\; E \\to DG,\\; BC \\to A\\}$. Find all candidate keys.',
              solution:
                'RHSs cover `{B,C,E,F,D,G,A}` $\\implies E_0 = \\emptyset$. `R`-only = `{D,F,G}`. `M = {A,B,C,E}`.\n- Size 1 from `M`: $A^+ = \\{A,B,C,E,F,D,G\\} = R \\implies \\mathbf{A}$ is a CK! ($B^+=B, C^+=C, E^+=EDG$).\n- Size 2 from `{B,C,E}` (excluding `A`): $(BC)^+ = \\{B,C,A,E,F,D,G\\} = R \\implies \\mathbf{BC}$ is a CK! $(BE)^+ = \\{B,E,D,G\\}$, $(CE)^+ = \\{C,E,D,G\\}$.\nCandidate Keys = **`{A, BC}`**! Prime attributes = `{A, B, C}`, Non-prime = `{D, E, F, G}`.',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: 'An attribute appearing on the RHS of an FD can never be inside a candidate key.',
            reality:
              'FALSE! Only **R-only** attributes (which NEVER appear on the LHS of any non-trivial FD) are excluded from minimal candidate keys. Attributes in **M** (like `A, C, E` in 2026 Q.17 and `A, B, C` in 2025 Q.57) appear inside candidate keys all the time!',
            counterExample:
              'In $A \\to B,\\; B \\to A$ on $R(A,B)$, both `A` and `B` are on RHSs, and BOTH `{A}` and `{B}` are candidate keys!',
          },
          {
            myth: 'Every relation has a unique prime attribute set equal to a single primary key.',
            reality:
              'FALSE! A **prime attribute** is ANY attribute belonging to **at least one** candidate key! In `R(A,B,C,D,E)` with keys `AD, CD, ED`, `{A, C, D, E}` are ALL prime!',
            counterExample:
              'In GATE DA 2025 Q.57 (`CKs = {A, BC}`), `A, B, C` are all prime attributes, even though `A` and `BC` are separate keys.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Star Schema Dimension Surrogate Keys',
            whyItMatters:
              'Multi-attribute candidate keys like `(Region, StoreCode, DeptID)` slow down B+ tree index fanout; Star Schemas replace composite CKs with single integer surrogate PKs.',
          },
        ],
      },
      {
        id: 'm12-c2-3',
        title: '2NF, 3NF, BCNF & Lossless vs. Dependency-Preserving Splits',
        subtitle:
          'Spotting the exact highest normal form in seconds—and why BCNF sometimes forces expensive SQL JOINs',
        priority: 'core-pillar',
        buildsOn: 'Concept 2.2 (Prime vs Non-Prime attributes)',
        whyStudy:
          'Normalization systematically removes insertion, update, and deletion anomalies by splitting messy tables along offending Functional Dependencies. Yet splitting carelessly creates two fatal bugs—either generating fake rows when re-joined (**lossy join**) or scattering an FD across two tables so every write requires a costly `JOIN` (**lost dependency preservation**)—which is why knowing the exact 2NF/3NF/BCNF trade-off is essential.',
        groundRules: [
          '**Normal Forms form a strict inclusion ladder ($\\text{BCNF} \\subset \\text{3NF} \\subset \\text{2NF} \\subset \\text{1NF}$):** Every BCNF table is automatically in 3NF and 2NF, so grading top-down (BCNF $\\to$ 3NF $\\to$ 2NF $\\to$ 1NF) immediately finds the highest normal form.',
          '**Each level forbids a specific kind of non-trivial FD $X \\to A$ ($A \\notin X$):** **BCNF** requires $X$ to be a superkey with zero exceptions; **3NF** relaxes this to “$X$ is a superkey OR $A$ is prime”; **2NF** forbids only partial dependencies ($X$ is a proper subset of some CK and $A$ is non-prime).',
          '**Binary decomposition $(R_1, R_2)$ is Lossless iff the shared columns determine at least one side:** Simply sharing a column ($R_1 \\cap R_2 \\neq \\emptyset$) is NOT enough—rejoining $R_1 \\bowtie R_2$ avoids spurious rows if and only if $(R_1 \\cap R_2)^+$ contains all of $R_1$ OR all of $R_2$.',
          '**The 3NF vs. BCNF fundamental theorem:** Every relation can ALWAYS be decomposed into **3NF** with *both* lossless join AND dependency preservation; **BCNF** ALWAYS achieves lossless join, but may sacrifice dependency preservation (forcing cross-table `JOIN`s on updates).',
        ],
        toyExample: {
          title: 'The Classic 3NF-Yes, BCNF-No Triangle: `SCI(Student, Course, Instr)`',
          scenario:
            'Each student-course pair has one instructor: `(Student, Course) -> Instr`. And each instructor teaches only ONE course: `Instr -> Course`.',
          walkthroughSteps: [
            '1. **Candidate Keys:** `(Student, Course)+ = R` and `(Student, Instr)+ = R`. So ALL 3 attributes `{Student, Course, Instr}` are **Prime**!',
            '2. **Check 3NF on `Instr -> Course`:** Is `Instr` a superkey? No. Is `Course` **prime**? **YES!** So `SCI` IS in **3NF**!',
            '3. **Check BCNF on `Instr -> Course`:** Is `Instr` a superkey? **NO!** BCNF shows no mercy for prime RHSs $\\implies$ **NOT in BCNF!**',
            '4. **Try decomposing into BCNF:** Split on `Instr -> Course` into `R1(Instr, Course)` and `R2(Student, Instr)`. Both are in BCNF, and `R1 ∩ R2 = Instr -> R1`, so the join is **Lossless**.',
            '5. **Wait—where did `(Student, Course) -> Instr` go?** Neither `R1` nor `R2` holds all 3 attributes! To check that a student doesn’t get two instructors for the same course, the DBMS must run a **`JOIN`** (**GATE DA 2025 Q.16**)!',
          ],
          ahaMoment:
            'Now you see the real reason 3NF exists! 3NF adds that one gentle escape hatch (“or the RHS is prime”) **specifically** so every table can be split with **both** Lossless Join AND Dependency Preservation. BCNF removes every last trace of FD redundancy, but sometimes forces you to give up Dependency Preservation!',
        },
        theoremAndFormula: {
          statement:
            'For every non-trivial FD $X \\to A$ ($A \\notin X$) in $F^+$: (1) **2NF** forbids $X \\subsetneq K$ for some CK $K$ when $A$ is non-prime; (2) **3NF** requires **$X$ is a superkey OR $A$ is prime**; (3) **BCNF** requires **$X$ is a superkey**. A binary decomposition $R = R_1 \\cup R_2$ is **Lossless** iff $(R_1 \\cap R_2)$ is a superkey of $R_1$ or $R_2$:',
          formulaLatex:
            '\\text{Lossless}(R_1, R_2) \\iff (R_1 \\cap R_2) \\to R_1 \\;\\lor\\; (R_1 \\cap R_2) \\to R_2',
          plainEnglishDecoding:
            'Grade any table calmly from the top of the ladder downward: if every non-trivial FD has a superkey LHS, it is in **BCNF**; otherwise if every failing FD has a prime RHS, it is in **3NF**; otherwise if none of those failing FDs has a **proper subset of a candidate key** on its LHS, it is in **2NF**; else it stops at **1NF**.',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2025 Q.57 Highest NF Check: $R(A,B,C,D,E,F,G)$ with $F = \\{A \\to BCEF,\\; E \\to DG,\\; BC \\to A\\}$ and CKs $= \\{A, BC\\}$. What is the highest normal form of $R$?',
              solution:
                '1) `A -> BCEF`: `A` is a superkey (BCNF ok).\n2) `BC -> A`: `BC` is a superkey (BCNF ok).\n3) `E -> DG`: `E` is NOT a superkey, and `D, G` are NOT prime (`Prime = {A,B,C}`) $\\implies$ fails **3NF** & **BCNF**! Does `E -> DG` fail **2NF**? NO, because `E` is NOT a proper subset of `A` or `BC`! What about partial dependencies from `B` or `C`? $B^+=B, C^+=C$ (no non-trivial FDs!). Therefore $R$ is in **2NF** (and NOT 3NF/BCNF)!',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: 'Every relation schema admits a decomposition into BCNF that is BOTH lossless-join AND dependency-preserving.',
            reality:
              'FALSE! Every relation admits a **lossless** BCNF decomposition, and every relation admits a **lossless + dependency-preserving** 3NF decomposition—but BCNF cannot always preserve all FDs!',
            counterExample:
              '$R(A,B,C)$ with $\\{AB \\to C,\\; C \\to B\\}$ is in 3NF, has NO dependency-preserving BCNF decomposition.',
          },
          {
            myth: 'Any FD whose LHS is not a candidate key violates 2NF.',
            reality:
              'FALSE! 2NF ONLY forbids **partial dependencies** where a **proper subset** of a candidate key determines a non-prime attribute. Transitive dependencies (`NonPrime -> NonPrime` like `E -> DG` in GATE 2025 Q.57) satisfy 2NF and violate 3NF!',
            counterExample:
              'In `R(A,B,C)` with `A -> B` and `B -> C` (CK = `A`), `B -> C` satisfies 2NF because `B` is not a proper subset of `A`, and fails 3NF.',
          },
          {
            myth: 'If $R_1 \\cap R_2 \\neq \\emptyset$, then decomposing $R$ into $R_1$ and $R_2$ is lossless.',
            reality:
              'FALSE! Having a common attribute is NOT enough—the common attribute(s) must functionally determine all of $R_1$ OR all of $R_2$!',
            counterExample:
              'Splitting `R(A,B,C)` with `A -> B` into `R1(A,B)` and `R2(B,C)` shares `B`, yet `B+ = {B}` determines neither `R1` nor `R2` $\\implies$ **Lossy**!',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Star Schema vs Snowflake Schema Normalization',
            whyItMatters:
              'Snowflaking decomposes Dimension tables into 3NF/BCNF (removing transitive FDs like `City -> State -> Country`), whereas Star Schema intentionally stops at 2NF to avoid join overhead (remember GATE 2025 Q.16!).',
          },
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines (Lossless Re-Joins)',
            whyItMatters:
              'Joining split feature tables on a non-key attribute produces a Cartesian cross-join explosion (lossy join), silently inflating dataset row counts and corrupting train/validation splits.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm12-c2-ht1',
        title: 'The 15-Second L-M-R Engine for Finding ALL Candidate Keys',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2026 · Q.17', 'GATE DA 2025 · Q.57'],
        problemStatement:
          'Given a 5–7 attribute relation $R$ and 3–5 FDs, determine the exact set of all Candidate Keys without missing hidden alternate keys.',
        triggerCue:
          'You see `R(A,B,C,D,E...)` and are asked for "all candidate keys", "number of candidate keys", or "prime attributes".',
        bruteForceTrap:
          'Finding ONE key (like `AD` or `A`) and stopping early, or brute-forcing all $2^n - 1$ subsets.',
        mentalShift:
          'Classify attributes into **L** (LHS-only), **R** (RHS-only), **M** (both), **N** (neither). Lock in $E_0 = L \\cup N$, then grow ONLY along **M** via breadth-first levels while pruning supersets!',
        steps: [
          {
            label: 'Step 1 · Compute Essential Core $E_0 = L \\cup N$',
            detail:
              'Scan all RHSs of non-trivial FDs. Any attribute missing from every RHS belongs to $E_0$. If $E_0^+ = R$, stop immediately: $E_0$ is the unique key!',
          },
          {
            label: 'Step 2 · Identify Expandable Pool $M$',
            detail:
              'Discard all **R-only** attributes (they NEVER appear in any minimal candidate key). Only attributes in $M$ can join $E_0$.',
          },
          {
            label: 'Step 3 · Level-Order Closure Expansion',
            detail:
              'Test $E_0 \\cup \\{m\\}$ for each $m \\in M$; mark any hitting $R$ as a CK. Then test pairs from remaining $M$ attributes not yet forming a superset of a found CK, and so on.',
          },
        ],
        lockInTakeaway:
          'In GATE DA 2026 Q.17 (`A->BC, CD->E, E->A`), `D` is L-only and `B` is R-only, shrinking 31 subsets down to testing just `{AD, CD, ED}`!',
      },
      {
        id: 'm12-c2-ht2',
        title: 'Diagnosing Highest Normal Form & Lossless/DP Splits',
        difficulty: 'Rank-Decider',
        relatedPyqs: ['GATE DA 2025 · Q.57', 'GATE DA 2025 · Q.16', 'GATE DA 2024 · Q.46'],
        problemStatement:
          'Given $R$ and $F$, identify the highest normal form satisfied (1NF/2NF/3NF/BCNF), pinpoint violating FDs, and check whether a candidate decomposition is lossless and dependency-preserving.',
        triggerCue:
          'MSQs asking "highest normal form is X", "which FD violates BCNF/3NF", or "which operator runs more often when dependency preservation fails".',
        bruteForceTrap:
          'Confusing a transitive non-prime dependency (`E -> DG`) with a 2NF partial dependency, or forgetting to check if an RHS attribute is prime before failing 3NF.',
        mentalShift:
          'Find **all** CKs first so you know the exact **Prime** set. Then grade every non-trivial FD with 3 yes/no checks: (1) LHS superkey? (2) RHS prime? (3) LHS $\\subsetneq$ some CK?',
        steps: [
          {
            label: 'Step 1 · List CKs & Prime Attributes',
            detail:
              'Run the L-M-R engine to get the complete Prime set (union of all CKs).',
          },
          {
            label: 'Step 2 · Grade Every FD in F',
            detail:
              'Note: Check BOTH given FDs AND derived partial dependencies (e.g., if `AB` is a CK and `A -> C, C -> D`, then `A -> D` is also a partial dependency!).',
          },
          {
            label: 'Step 3 · Check Decomposition Losslessness',
            detail:
              'For binary split $(R_1, R_2)$, compute $(R_1 \\cap R_2)^+$. If it covers $R_1$ or $R_2$, it is lossless. For DP, check if FDs local to $R_1$ and $R_2$ imply all of $F$.',
          },
        ],
        lockInTakeaway:
          'Always test **all** CKs before grading 3NF—an alternate key can turn an attribute prime and rescue 3NF!',
      },
    ],
    arsenalCards: [
      {
        id: 'm12-c2-ar1',
        badge: 'CARD 12.4 · CANDIDATE KEYS',
        whenYouSpot: 'Schema $R$ + FD set $F$ asking for all candidate keys or count of keys',
        directWeaponLatex: 'E_0 = L \\cup N \\subseteq \\text{Every CK}, \\qquad \\text{Expand only with } M',
        instantRule:
          'Attributes never on any RHS ($L \\cup N$) are mandatory in EVERY key; attributes never on any LHS ($R$-only) are NEVER in any key.',
        tenSecondExample: 'R(A,B,C,D,E), {A->BC, CD->E, E->A}: D mandatory, B out, M={A,C,E} => AD, CD, ED (2026 Q.17).',
        oneFatalTrap: 'Never stop after finding 1 candidate key—always check swaps via M attributes.',
      },
      {
        id: 'm12-c2-ar2',
        badge: 'CARD 12.5 · NORMAL FORMS',
        whenYouSpot: 'Question asking highest NF (2NF / 3NF / BCNF) or which FD violates BCNF',
        directWeaponLatex: '\\text{BCNF}: X\\text{ superkey} \\quad|\\quad \\text{3NF}: X\\text{ superkey} \\lor A\\in\\text{Prime}',
        instantRule:
          '2NF bans ONLY proper-subset-of-CK -> non-prime. Transitive non-prime -> non-prime passes 2NF and fails 3NF/BCNF.',
        tenSecondExample: 'CKs={A, BC}, E->DG: E is not subset of A or BC => in 2NF! D,G non-prime => fails 3NF/BCNF (2025 Q.57).',
        oneFatalTrap: 'Checking 3NF using only ONE primary key instead of Prime = union of ALL candidate keys.',
      },
      {
        id: 'm12-c2-ar3',
        badge: 'CARD 12.6 · DECOMPOSITION',
        whenYouSpot: 'Lossless join vs Dependency preservation (3NF vs BCNF trade-off)',
        directWeaponLatex: '\\text{Lossless}(R_1, R_2) \\iff R_1 \\subseteq (R_1 \\cap R_2)^+ \\;\\lor\\; R_2 \\subseteq (R_1 \\cap R_2)^+',
        instantRule:
          '3NF ALWAYS achieves Lossless + Dependency Preserving. BCNF ALWAYS achieves Lossless, NOT always Dependency Preserving (forces JOINs to verify lost FDs, 2025 Q.16).',
        tenSecondExample: 'R(A,B,C), {AB->C, C->B}: BCNF split (C,B),(A,C) is lossless but loses AB->C.',
        oneFatalTrap: 'Assuming $R_1 \\cap R_2 \\neq \\emptyset$ alone guarantees a lossless join.',
      },
    ],
    questions: [
      {
        id: 'm12-c2-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1 · Attribute Closure',
        marks: 1,
        type: 'MCQ',
        stem: 'Consider $R(A, B, C, D)$ with functional dependencies $F = \\{AB \\to C,\\; C \\to D,\\; D \\to A\\}$. Which of the following is NOT a candidate key of $R$?',
        options: [
          {
            id: 'A',
            text: '$AB$',
            whyTrueOrFalse: 'False (it IS a CK): $(AB)^+ = \\{A,B,C,D\\}$, and $A^+=\\{A\\}, B^+=\\{B\\}$.',
          },
          {
            id: 'B',
            text: '$BC$',
            whyTrueOrFalse: 'False (it IS a CK): $(BC)^+ = \\{B,C,D,A\\}$, and $B^+=\\{B\\}, C^+=\\{C,D,A\\}$.',
          },
          {
            id: 'C',
            text: '$BD$',
            whyTrueOrFalse: 'False (it IS a CK): $(BD)^+ = \\{B,D,A,C\\}$, and $B^+=\\{B\\}, D^+=\\{D,A\\}$.',
          },
          {
            id: 'D',
            text: '$CD$',
            whyTrueOrFalse: 'True (NOT a CK): $(CD)^+ = \\{C,D,A\\}$, missing $B$ because $B$ is L-only!',
          },
        ],
        correctOptions: ['D'],
        triggerHint: 'Which attribute never appears on any RHS?',
        intuitiveSolution: [
          '$B$ never appears on any RHS, so $B$ MUST belong to every candidate key.',
          '$CD$ does not contain $B$, and $(CD)^+ = \\{C,D,A\\} \\neq R$.',
          'Expanding $B$ with $A, C, D$ gives candidate keys $AB, BC, BD$.',
        ],
        directShortcutUsed: 'L-only attribute $B$ must be in every key $\\implies CD$ is immediately disqualified.',
      },
      {
        id: 'm12-c2-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.17',
        year: 2026,
        marks: 1,
        type: 'MCQ',
        stem: 'Consider a relation $R(A, B, C, D, E)$ with the set of functional dependencies $F = \\{A \\to BC,\\; CD \\to E,\\; E \\to A\\}$. Which option lists **all** the candidate keys of $R$?',
        options: [
          {
            id: 'A',
            text: '$AD, ED$',
            whyTrueOrFalse: 'False: misses $CD$, since $(CD)^+ = \\{C,D,E,A,B\\} = R$.',
          },
          {
            id: 'B',
            text: '$AD, CD, ED$',
            whyTrueOrFalse: 'True: $D$ is L-only (mandatory), $B$ is R-only (excluded), and $AD, CD, ED$ all close to $R$.',
          },
          {
            id: 'C',
            text: '$A, CD, ED$',
            whyTrueOrFalse: 'False: $A^+ = \\{A,B,C\\}$ does not contain $D$ or $E$.',
          },
          {
            id: 'D',
            text: '$AD, BD, CD, ED$',
            whyTrueOrFalse: 'False: $(BD)^+ = \\{B,D\\} \\neq R$.',
          },
        ],
        correctOptions: ['B'],
        triggerHint: 'Check which attribute is missing from all RHSs.',
        intuitiveSolution: [
          '**Step 1 · Classify All 5 Attributes Using the L-M-R Engine:**\nInspect which side of the FDs $F = \\{A \\to BC,\\; CD \\to E,\\; E \\to A\\}$ each attribute of $R(A, B, C, D, E)$ appears on:\n- **LHS-only ($L$, never on any RHS):** $\\{D\\}$ — no FD can ever produce $D$, so $D$ **must** belong to every candidate key.\n- **RHS-only ($R_{\\text{only}}$, never on any LHS):** $\\{B\\}$ — $B$ never triggers any FD (and is automatically produced once $A$ is reached), so $B$ cannot help form a minimal key.\n- **Middle ($M$, on both LHS & RHS):** $\\{A, C, E\\}$.',
          '**Step 2 · Test the Mandatory Core $\\{D\\}$ First:**\n$$D^+ = \\{D\\} \\neq R$$\nNo FD has its LHS contained in $\\{D\\}$, so $D$ alone is not a superkey. We must expand $D$ by pairing it with 1 attribute at a time from $M = \\{A, C, E\\}$ (and we also check $BD$ explicitly to audit Option D).',
          '**Step 3 · Compute Every 2-Attribute Closure Step-by-Step:**\n- **Test $AD$:**\n$$\\{A, D\\} \\xrightarrow{A \\to BC} \\{A, B, C, D\\} \\xrightarrow{CD \\to E} \\{A, B, C, D, E\\} = R$$\nMinimality check: $A^+ = \\{A, B, C\\} \\neq R$ and $D^+ = \\{D\\} \\neq R \\implies \\mathbf{AD}$ is a Candidate Key.\n- **Test $CD$:**\n$$\\{C, D\\} \\xrightarrow{CD \\to E} \\{C, D, E\\} \\xrightarrow{E \\to A} \\{A, C, D, E\\} \\xrightarrow{A \\to BC} \\{A, B, C, D, E\\} = R$$\nMinimality check: $C^+ = \\{C\\} \\neq R$ and $D^+ = \\{D\\} \\neq R \\implies \\mathbf{CD}$ is a Candidate Key.\n- **Test $ED$:**\n$$\\{E, D\\} \\xrightarrow{E \\to A} \\{A, D, E\\} \\xrightarrow{A \\to BC} \\{A, B, C, D, E\\} = R$$\nMinimality check: $E^+ = \\{E, A, B, C\\} \\neq R$ and $D^+ = \\{D\\} \\neq R \\implies \\mathbf{ED}$ is a Candidate Key.\n- **Test $BD$ (eliminating Option D):**\n$$(BD)^+ = \\{B, D\\} \\neq R \\quad (\\text{no FD has LHS } \\subseteq \\{B, D\\})$$',
          '**Step 4 · Confirm Completeness (No Higher-Order Keys):**\nAny 3-attribute subset containing mandatory $D$ and avoiding useless $B$ must contain at least one of $A, C, E$, making it a non-minimal superset of $AD$, $CD$, or $ED$. Thus all candidate keys are **$\\{AD, CD, ED\\}$ (Option B)**.',
        ],
        howToThink: [
          'Always partition the schema into **L-only** (mandatory in every CK), **R-only** (excluded from minimal CKs whenever derivable from LHS attributes), and **Middle** ($M$) before computing any closures.',
          'Grow closures level-by-level starting from the mandatory core $L$: check $L^+$, then $(L \\cup \\{m\\})^+$ for each $m \\in M$, pruning supersets of discovered keys immediately.',
          'Watch the missing-key trap in MCQs: students find $AD$ and $ED$ via $E \\to A$ and stop early, forgetting to check $CD$ via the cycle $CD \\to E \\to A \\to BC$!',
          '**Timed-Exam Shortcut:** Spot $D$ missing from all RHSs (kills Option C immediately) and $B$ missing from all LHSs (kills Option D immediately); then verify $(CD)^+ = R$ to pick **Option B** in 20 seconds.',
        ],
        directShortcutUsed: 'L-M-R Engine: Core $= \\{D\\}$, expand with $M = \\{A,C,E\\} \\implies AD, CD, ED$.',
      },
      {
        id: 'm12-c2-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.57',
        year: 2025,
        marks: 2,
        type: 'MSQ',
        stem: 'Consider a relation schema $R(A, B, C, D, E, F, G)$ with functional dependencies $F = \\{A \\to BCEF,\\; E \\to DG,\\; BC \\to A\\}$. Which of the following statements are TRUE?',
        options: [
          {
            id: 'A',
            text: 'The relation has 3 candidate keys: $A$, $BC$, and $E$.',
            whyTrueOrFalse: 'False: $E^+ = \\{E, D, G\\} \\neq R$, so $E$ is not a superkey.',
          },
          {
            id: 'B',
            text: 'The set of all candidate keys of $R$ is $\\{A, BC\\}$.',
            whyTrueOrFalse: 'True: $A^+ = R$, $(BC)^+ = R$, while $B^+, C^+, E^+, (BE)^+, (CE)^+$ do not reach $R$.',
          },
          {
            id: 'C',
            text: '$R$ is in 3NF, and only $E \\to DG$ violates BCNF.',
            whyTrueOrFalse: 'False: $E \\to DG$ also violates 3NF because $E$ is not a superkey and $D, G$ are non-prime!',
          },
          {
            id: 'D',
            text: '$R$ is in 2NF (but not in 3NF), and $E \\to DG$ violates both 3NF and BCNF.',
            whyTrueOrFalse: 'True: No proper subset of $A$ or $BC$ determines a non-prime attribute (so 2NF holds), while $E \\to DG$ violates 3NF and BCNF.',
          },
        ],
        correctOptions: ['B', 'D'],
        triggerHint: 'Compute CKs first, then test whether `E` is a proper subset of any CK!',
        intuitiveSolution: [
          '**Step 1 · Partition Attributes (L-M-R Engine) Before Searching for Keys:**\nInspect all LHS and RHS attributes in $F = \\{A \\to BCEF,\\; E \\to DG,\\; BC \\to A\\}$ over $R(A, B, C, D, E, F, G)$:\n- **L-only (never on RHS):** $\\emptyset$ (every attribute appears on some RHS).\n- **R-only (never on LHS):** $\\{D, F, G\\}$ — these never trigger any FD and are all produced by other attributes, so no minimal candidate key can contain $D, F$, or $G$.\n- **Middle ($M$, on both LHS & RHS):** $\\{A, B, C, E\\}$ — every candidate key must be a subset of $M$.',
          '**Step 2 · Compute Closures Over $M = \\{A, B, C, E\\}$ Level-by-Level:**\n- **Size-1 subsets:**\n$$A^+ : \\{A\\} \\xrightarrow{A \\to BCEF} \\{A, B, C, E, F\\} \\xrightarrow{E \\to DG} \\{A, B, C, D, E, F, G\\} = R \\implies \\mathbf{A} \\text{ is a CK}$$\n$$B^+ = \\{B\\} \\neq R, \\qquad C^+ = \\{C\\} \\neq R, \\qquad E^+ : \\{E\\} \\xrightarrow{E \\to DG} \\{D, E, G\\} \\neq R$$\n(Since $E^+ \\neq R$, **Option A is FALSE**.)\n- **Size-2 subsets of $\\{B, C, E\\}$ (skipping supersets of CK $A$):**\n$$(BC)^+ : \\{B, C\\} \\xrightarrow{BC \\to A} \\{A, B, C\\} \\xrightarrow{A \\to BCEF} \\{A, B, C, E, F\\} \\xrightarrow{E \\to DG} R \\implies \\mathbf{BC} \\text{ is a CK}$$\n$$(BE)^+ = \\{B, D, E, G\\} \\neq R, \\qquad (CE)^+ = \\{C, D, E, G\\} \\neq R$$\n- **Size-3 subsets of $\\{B, C, E\\}$:** Only $\\{B, C, E\\}$, which is a non-minimal superset of $BC$.\nThus the complete set of candidate keys is **$\\{A, BC\\}$** (**Option B is TRUE**).',
          '**Step 3 · Label Prime vs. Non-Prime Attributes & Audit 2NF:**\n- **Prime attributes** (belong to at least one CK): $\\{A, B, C\\}$.\n- **Non-prime attributes**: $\\{D, E, F, G\\}$.\n- **2NF Condition:** No **proper subset** of any candidate key may determine a non-prime attribute.\n  - Proper non-empty subsets of $A$: none.\n  - Proper non-empty subsets of $BC$: $\\{B\\}$ and $\\{C\\}$, with $B^+ = \\{B\\}$ and $C^+ = \\{C\\}$ (neither determines any non-prime attribute).\n  - Does $E \\to DG$ violate 2NF? **NO!** $E$ is not a proper subset of any CK — it is a non-prime-to-non-prime (transitive) dependency. Therefore **$R$ IS in 2NF**.',
          '**Step 4 · Audit Every FD Against 3NF and BCNF Definitions:**\n- $A \\to BCEF$: LHS $A$ is a superkey $\\implies$ passes 3NF & BCNF.\n- $BC \\to A$: LHS $BC$ is a superkey $\\implies$ passes 3NF & BCNF.\n- $E \\to DG$: Is LHS $E$ a superkey? **No** ($E^+ = \\{D, E, G\\} \\neq R$). Are $D, G$ prime? **No** ($D, G \\notin \\{A, B, C\\}$).\n- Hence $E \\to DG$ violates **both 3NF and BCNF** $\\implies$ **Option C is FALSE** and **Option D is TRUE**. Final answer: **B, D**.',
        ],
        howToThink: [
          'Never guess normal forms by eyeballing FDs — ALWAYS find the **complete** set of candidate keys first, because a single missed key changes which attributes are prime!',
          'Run the exact normal-form ladder on each non-trivial FD $X \\to Y$: 2NF forbids (proper subset of CK) $\\to$ (non-prime); 3NF requires ($X$ is superkey OR $Y$ is prime); BCNF requires ($X$ is superkey).',
          'Check the classic GATE 2NF vs. 3NF trap: a non-prime-to-non-prime FD like $E \\to DG$ is a **transitive** dependency (breaks 3NF/BCNF), NOT a partial dependency (it still passes 2NF!).',
          '**Timed-Exam Shortcut:** Once $A \\leftrightarrow BC$ gives CKs $\\{A, BC\\}$, immediately flag $E \\to DG$ (non-prime $\\to$ non-prime): passes 2NF, fails 3NF & BCNF $\\implies$ lock **B, D**.',
        ],
        directShortcutUsed: 'CKs `{A, BC}` $\\implies$ `E -> DG` passes 2NF (not partial) and fails 3NF/BCNF.',
      },
      {
        id: 'm12-c2-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.46 Pattern',
        year: 2024,
        marks: 2,
        type: 'MSQ',
        stem: 'Consider a relation $R(U, V, W, X, Y, Z)$ with the set of functional dependencies $F = \\{U \\to V,\\; U \\to W,\\; WX \\to Y,\\; WX \\to Z,\\; V \\to X\\}$. Which of the following functional dependencies can be derived from $F$ (i.e., lie in $F^+$)?',
        options: [
          {
            id: 'A',
            text: '$U \\to YZ$',
            whyTrueOrFalse: 'True: $U^+ = \\{U, V, W, X, Y, Z\\}$ contains both $Y$ and $Z$.',
          },
          {
            id: 'B',
            text: '$V \\to Y$',
            whyTrueOrFalse: 'False: $V^+ = \\{V, X\\}$, which lacks $W$ needed to trigger $WX \\to Y$.',
          },
          {
            id: 'C',
            text: '$VW \\to Y$',
            whyTrueOrFalse: 'True: $(VW)^+ = \\{V, W, X, Y, Z\\}$ via $V \\to X$ then $WX \\to Y, Z$.',
          },
          {
            id: 'D',
            text: '$WX \\to U$',
            whyTrueOrFalse: 'False: $(WX)^+ = \\{W, X, Y, Z\\}$ cannot reach $U$.',
          },
        ],
        correctOptions: ['A', 'C'],
        triggerHint: 'Compute $X^+$ for each LHS (`U`, `V`, `VW`, `WX`) and check RHS containment.',
        intuitiveSolution: [
          '**Step 1 · Apply the Exact FD Membership Criterion:**\nTo decide whether any candidate dependency $\\alpha \\to \\beta$ belongs to the closure $F^+$, never guess Armstrong axiom chains blindly — use the exact equivalence:\n$$(\\alpha \\to \\beta) \\in F^+ \\iff \\beta \\subseteq \\alpha^+ \\qquad \\text{(Eq. 1)}$$\nWe compute $\\alpha^+$ step-by-step from $F = \\{U \\to V,\\; U \\to W,\\; WX \\to Y,\\; WX \\to Z,\\; V \\to X\\}$ for each option\'s LHS.',
          '**Step 2 · Test Option (A) $U \\to YZ$ and Option (B) $V \\to Y$:**\n- **Compute $U^+$:**\n$$\\{U\\} \\xrightarrow{U \\to V,\\; U \\to W} \\{U, V, W\\} \\xrightarrow{V \\to X} \\{U, V, W, X\\} \\xrightarrow{WX \\to Y,\\; WX \\to Z} \\{U, V, W, X, Y, Z\\}$$\nCheck RHS: $\\{Y, Z\\} \\subseteq U^+ \\implies \\mathbf{U \\to YZ \\in F^+}$ (**Option A is TRUE**).\n- **Compute $V^+$:**\n$$\\{V\\} \\xrightarrow{V \\to X} \\{V, X\\}$$\nStop: firing $WX \\to Y$ requires **both** $W$ and $X$, and $W$ is absent from $\\{V, X\\}$.\nCheck RHS: $Y \\notin \\{V, X\\} \\implies \\mathbf{V \\to Y \\notin F^+}$ (**Option B is FALSE**).',
          '**Step 3 · Test Option (C) $VW \\to Y$ and Option (D) $WX \\to U$:**\n- **Compute $(VW)^+$:**\n$$\\{V, W\\} \\xrightarrow{V \\to X} \\{V, W, X\\} \\xrightarrow{WX \\to Y,\\; WX \\to Z} \\{V, W, X, Y, Z\\}$$\nCheck RHS: $\\{Y\\} \\subseteq (VW)^+ \\implies \\mathbf{VW \\to Y \\in F^+}$ (**Option C is TRUE**).\n- **Compute $(WX)^+$:**\n$$\\{W, X\\} \\xrightarrow{WX \\to Y,\\; WX \\to Z} \\{W, X, Y, Z\\}$$\nNotice $U$ never appears on the RHS of ANY FD in $F$, so no set lacking $U$ can ever derive $U$.\nCheck RHS: $U \\notin \\{W, X, Y, Z\\} \\implies \\mathbf{WX \\to U \\notin F^+}$ (**Option D is FALSE**).',
          '**Step 4 · Final Selection:** Only **A** and **C** lie in $F^+$.',
        ],
        howToThink: [
          'Picture the FDs as directed unlocks: a composite LHS like $WX \\to Y$ is a 2-key lock that ONLY opens when BOTH $W$ and $X$ are already in your closure set.',
          'Always test FD entailment via the deterministic closure engine $\\beta \\subseteq \\alpha^+$ rather than trying to spot Armstrong axiom derivations by intuition.',
          'Watch two GATE traps: (1) partially satisfying a composite LHS ($V \\to X$ gives $X$ without $W$, so $WX \\to Y$ cannot fire!), and (2) reversing an FD arrow ($U \\to WX$ does NOT imply $WX \\to U$).',
          '**Timed-Exam Shortcut:** Spot that $U$ never appears on any RHS (instant kill on Option D) and $W$ is missing from $V^+$ (instant kill on Option B), then verify $U^+$ and $(VW)^+$ reach $Y, Z$ $\\implies$ **A, C**.',
        ],
        directShortcutUsed: '$X \\to Y \\in F^+ \\iff Y \\subseteq X^+$.',
      },
      {
        id: 'm12-c2-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.16 Pattern',
        year: 2025,
        marks: 1,
        type: 'MCQ',
        stem: 'Suppose a relation $R$ in 3NF is decomposed into BCNF relations $R_1, R_2$ in a **lossless** manner, but the decomposition is **not dependency-preserving** (an FD $X \\to Y$ spans across $R_1$ and $R_2$). Which relational operator will the DBMS have to execute more frequently during insertions/updates to enforce $X \\to Y$?',
        options: [
          {
            id: 'A',
            text: 'Selection ($\\sigma$)',
            whyTrueOrFalse: 'False: selection only scans rows inside a single relation.',
          },
          {
            id: 'B',
            text: 'Projection ($\\pi$)',
            whyTrueOrFalse: 'False: projection removes columns from one relation.',
          },
          {
            id: 'C',
            text: 'Join ($\\bowtie$)',
            whyTrueOrFalse: 'True: because $X$ and $Y$ sit in different decomposed tables, enforcing $X \\to Y$ requires joining $R_1 \\bowtie R_2$.',
          },
          {
            id: 'D',
            text: 'Set Difference ($-$)',
            whyTrueOrFalse: 'False: set difference requires union-compatible schemas, not cross-table FD checks.',
          },
        ],
        correctOptions: ['C'],
        triggerHint: 'If an FD’s attributes live in two separate tables, how do you bring them together to check uniqueness?',
        intuitiveSolution: [
          '**Step 1 · Ground the Question in the Classic 3NF $\\to$ BCNF Example:**\nConsider the textbook 3NF (non-BCNF) relation $R(A, B, C)$ with $F = \\{AB \\to C,\\; C \\to B\\}$ (Candidate Keys: $AB, AC$).\n- Because $C \\to B$ has non-superkey LHS $C$, BCNF decomposition splits $R$ into:\n$$R_1(\\underline{C}, B) \\qquad \\text{and} \\qquad R_2(\\underline{A, C}) \\qquad \\text{(Eq. 1)}$$\n- **Lossless check:** $R_1 \\cap R_2 = \\{C\\}$, and $C \\to B$ makes $C$ a superkey of $R_1$, so $R_1 \\bowtie R_2 = R$ is lossless.\n- **Dependency preservation check:** Projected FDs are $F_{R_1} = \\{C \\to B\\}$ and $F_{R_2} = \\emptyset$. The FD $AB \\to C$ is **not preserved** because $A$ sits only in $R_2$ while $B$ sits only in $R_1$.',
          '**Step 2 · Trace a Concrete Update That Breaks the Lost FD:**\nSuppose $R_1 = \\{(c_1, b_1), (c_2, b_1)\\}$ and $R_2 = \\{(a_1, c_1)\\}$. Now try inserting $(a_1, c_2)$ into $R_2$:\n- Checking $R_2$ alone sees no duplicate PK — the insert looks locally valid!\n- Yet recombining the tables via Natural Join yields:\n$$R_1 \\bowtie R_2 = \\{(a_1, b_1, c_1),\\; (a_1, b_1, c_2)\\}$$\nwhich **violates $AB \\to C$** because $(a_1, b_1)$ now maps to both $c_1$ and $c_2$!',
          '**Step 3 · Identify the Relational Operator & Rule Out Distractors:**\n- Whenever an FD $X \\to Y$ is split across $R_1$ and $R_2$, enforcing $X \\to Y$ on every insert/update forces the DBMS to execute a **Join ($R_1 \\bowtie R_2$)** (**Option C**) to assemble all attributes of $X \\cup Y$ into the same tuple.\n- **Why A, B, D fail:** Selection ($\\sigma$) and Projection ($\\pi$) are single-table unary operators that cannot bring attributes from $R_1$ and $R_2$ together; Set Difference ($-$) requires identical union-compatible schemas, which decomposed fragments $R_1, R_2$ do not share.',
        ],
        howToThink: [
          'Keep the minimal 3-attribute counterexample $R(A,B,C)$ with $\\{AB \\to C,\\; C \\to B\\} \\to R_1(C,B), R_2(A,C)$ in your pocket for every BCNF trade-off question.',
          'Connect dependency preservation directly to **write-time validation cost**: preserved FDs are checked locally inside one table (`UNIQUE` index), whereas a split FD forces cross-table reconstruction via $R_1 \\bowtie R_2$.',
          'Watch the lossless vs. dependency-preserving confusion: lossless guarantees $R_1 \\bowtie R_2 = R$ reconstructs the *right* rows, NOT that FDs can be checked without joining!',
          '**Timed-Exam Shortcut:** "FD spans across $R_1$ and $R_2$" $\\implies$ bringing attributes from two tables together ALWAYS means **Join ($\\bowtie$)** (**Option C**).',
        ],
        directShortcutUsed: 'Lost FD across tables $\\implies$ `Join` required on every update check.',
      },
      {
        id: 'm12-c2-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Style Tricky · Candidate Key Counting',
        marks: 2,
        type: 'NAT',
        stem: 'How many distinct **candidate keys** does relation $R(A, B, C, D, E)$ have under the functional dependencies $F = \\{A \\to B,\\; B \\to A,\\; C \\to D,\\; D \\to C,\\; AC \\to E\\}$?',
        natAnswer: { min: 4, max: 4, exactDisplay: '4' },
        triggerHint: 'Notice symmetric mutual pairs $A \\leftrightarrow B$ and $C \\leftrightarrow D$, plus $E$ only on RHS!',
        intuitiveSolution: [
          '$E$ appears ONLY on the RHS ($R$-only), so $E$ is never in any minimal candidate key.',
          '$A \\leftrightarrow B$ means $A$ and $B$ generate each other; similarly $C \\leftrightarrow D$ means $C$ and $D$ generate each other.',
          'Singletons $A^+=\\{A,B\\}$ and $C^+=\\{C,D\\}$ cannot reach the other pair or $E$.',
          'Choosing 1 attribute from $\\{A, B\\}$ and 1 attribute from $\\{C, D\\}$ gives $(AC)^+ = (AD)^+ = (BC)^+ = (BD)^+ = R$.',
          'Total minimal candidate keys $= 2 \\times 2 = 4$.',
        ],
        directShortcutUsed: 'Two independent 2-cycles $\\{A\\leftrightarrow B\\} \\times \\{C\\leftrightarrow D\\}$ give $2 \\times 2 = 4$ keys.',
      },
    ],
  },

  // ============================================================================
  // CHAPTER 3: Relational Algebra, Division, Outer Joins & TRC
  // ============================================================================
  {
    id: 'dbms-ch3',
    number: 3,
    title: 'Relational Algebra, Division, Outer Joins & Tuple Relational Calculus',
    shortTitle: 'Relational Algebra & TRC',
    estimatedHours: 4.5,
    dayLabel: 'Week 5 · Day 3',
    tagline:
      'Let’s trace multi-join Relational Algebra expressions inside-out without tripping on zero-row joins, crack Relational Division ($\\div$) via double negation, and write universally quantified Tuple Relational Calculus ($\\forall / \\exists$) without the classic $\\land$-vs-$\\implies$ bug.',
    syllabusMapping: [
      'Relational algebra: Selection, Projection, Set operations, Joins (Natural, Theta, Outer) & Division',
      'Tuple Relational Calculus (TRC): Safe queries & quantifiers',
      'Set semantics vs SQL multiset (bag) semantics',
    ],
    whatIsImportant: [
      'Subset inclusion via set difference: $A \\subseteq B \\iff A - B = \\emptyset$ (GATE DA 2024 Q.26)',
      'Nested Natural Join + Selection + Projection execution & empty-join detection (GATE DA 2025 Q.17 & 2026 Q.42)',
      'Relational Division ($R \\div S$): "For ALL" queries & exact execution on tables (GATE DA 2025 Q.62)',
      'Tuple Relational Calculus (TRC) with $\\exists$ / $\\forall$ + set duplicate elimination (GATE DA 2026 Q.59)',
    ],
    whatIsNotImportant: [
      'Domain Relational Calculus (DRC) obscure syntactic variations — TRC is the syllabus and PYQ focus',
      'Relational Algebra query-tree cost optimization formulas using disk seek latencies (covered via B+ Trees in Module 13)',
    ],
    inboundStream: 'First-Order Logic quantifiers ($\\forall \\implies$ vs $\\exists \\land$) from Module 11 + Foreign Key joins from Ch.1.',
    outboundStream: [
      'Ch.4 SQL translation (`NOT EXISTS`, `LEFT JOIN`, `DISTINCT` bag vs set)',
      'Module 13 Data Warehousing Star-Join filtering pushdowns',
      'Module 14 Cohort & funnel SQL feature pipelines',
    ],
    glossary: [
      {
        term: 'Set Semantics (Duplicate Elimination)',
        category: 'DBMS & DW',
        plainEnglish:
          'Both Relational Algebra and Tuple Relational Calculus treat every relation as a pure mathematical set—so duplicate rows are automatically merged into one copy after every projection or union (unlike default SQL!).',
        whyItExists:
          'Treating tables as strict mathematical sets gives query optimizers clean algebraic laws (commutativity, idempotence, exact set difference) without tracking duplicate row multiplicities.',
        howItWorks: [
          '**Automatic Deduplication:** Every RA operator ($\\pi, \\cup, \\bowtie, \\div$) and every TRC set comprehension $\\{ t \\mid P(t) \\}$ outputs **distinct** tuples only.',
          '**SQL Contrast:** Standard SQL uses multiset (bag) semantics by default—to match RA/TRC in SQL, you must explicitly add `DISTINCT`.',
        ],
        tinyExample: 'If `(1, 10)` and `(1, 30)` both match a query and you project `A`, RA/TRC returns `{(1)}`—just $1$ tuple.',
        howItConnects:
          'Crucial for getting exact tuple counts in **GATE DA 2026 Q.59** (TRC tuple counting) and avoiding off-by-duplicates errors vs. Ch.4 SQL.',
      },
      {
        term: 'Selection',
        symbol: '$\\sigma_P(R)$',
        category: 'DBMS & DW',
        plainEnglish:
          'A horizontal row filter that keeps only the tuples in table $R$ satisfying condition $P$, leaving all columns untouched.',
        whyItExists:
          'Databases store millions of rows, so queries need a clean primitive to discard irrelevant tuples before joining or aggregating.',
        howItWorks: [
          '**Symbol Decoding:** $\\sigma$ (sigma) filters rows; subscript $P$ is a boolean predicate using comparisons ($=, \\neq, <, >$) and connectives ($\\land, \\lor, \\neg$).',
          '**Row vs. Column Effect:** Output schema is identical to $R$, while output row count satisfies $0 \\le |\\sigma_P(R)| \\le |R|$; corresponds to SQL `WHERE`.',
        ],
        tinyExample: '$\\sigma_{\\text{color}=\\text{"red"}}(\\text{Car})$ keeps only red car rows.',
        howItConnects:
          'Paired with Natural Joins and Selection Pushdown in **GATE DA 2025 Q.17** and **2026 Q.42**.',
      },
      {
        term: 'Projection',
        symbol: '$\\pi_X(R)$',
        category: 'DBMS & DW',
        plainEnglish:
          'A vertical column picker that keeps only the listed attributes $X$ and automatically strips away any duplicate rows that result.',
        whyItExists:
          'Queries rarely need all 30 columns of a table; Projection trims away unneeded attributes and collapses repeated values into a clean set.',
        howItWorks: [
          '**Symbol Decoding:** $\\pi$ (pi) extracts column subset $X \\subseteq \\text{schema}(R)$ and deduplicates surviving tuples under set semantics.',
          '**Distributivity Trap:** $\\pi_X(R \\cup S) = \\pi_X(R) \\cup \\pi_X(S)$ holds, whereas $\\pi_X$ does **NOT** distribute over $-$ or $\\cap$!',
        ],
        tinyExample: '$\\pi_{\\text{branch}}(\\text{Loan})$ returns the set of distinct branches that issued loans.',
        howItConnects:
          'Directly corresponds to SQL `SELECT DISTINCT X` (Ch.4) and shrinks row counts in every GATE DA Relational Algebra trace.',
        prerequisiteTerms: ['Set Semantics (Duplicate Elimination)'],
      },
      {
        term: 'Set Difference & Subset Inclusion',
        symbol: '$R - S$',
        category: 'DBMS & DW',
        plainEnglish:
          'Keeps rows present in $R$ but absent from $S$ (requiring matching schemas). Testing $A - B = \\emptyset$ is the standard RA way to assert subset inclusion $A \\subseteq B$.',
        whyItExists:
          'Relational Algebra has no built-in “not in” or “subset $\\subseteq$” operator—Set Difference lets you subtract unwanted rows, encode universal constraints, and build Relational Division.',
        howItWorks: [
          '**Union Compatibility:** $R$ and $S$ must have the same number of columns with compatible domains, and note $R - S \\neq S - R$ (order matters!).',
          '**Subset Encoding:** “Every element of $A$ belongs to $B$” ($A \\subseteq B$) is logically identical to $A - B = \\emptyset$ (zero counterexamples in $A$ outside $B$).',
        ],
        tinyExample: '$\\pi_{\\text{name}}(\\text{Team}) - (\\pi_{\\text{name}}(\\text{Def}) \\cup \\pi_{\\text{name}}(\\text{Fwd})) = \\emptyset$ means every Team player is a Defender or Forward.',
        howItConnects:
          'Directly tested in **GATE DA 2024 Q.26** (encoding subset constraints via empty set difference) and inside Relational Division.',
        prerequisiteTerms: ['Set Semantics (Duplicate Elimination)'],
      },
      {
        term: 'Cartesian Product',
        symbol: '$R \\times S$',
        category: 'DBMS & DW',
        plainEnglish:
          'Pairs every single row of $R$ with every single row of $S$, yielding $|R| \\cdot |S|$ combined tuples—the raw building block for joins and division.',
        whyItExists:
          'When information is split across two normalized tables, you first need a formal way to combine rows from both tables before filtering down to matching pairs.',
        howItWorks: [
          '**Size & Schema:** Schema concatenates all columns of $R$ and $S$ ($\\text{cols}(R) + \\text{cols}(S)$), and tuple count is strictly $|R| \\times |S|$ (so if either table is empty, $R \\times S = \\emptyset$).',
          '**Link to Joins:** Every Theta Join $R \\bowtie_\\theta S$ is formally defined as $\\sigma_\\theta(R \\times S)$.',
        ],
        tinyExample: 'Crossing $3$ students with $2$ mandatory tests builds all $3 \\times 2 = 6$ ideal `(student, test)` pairs.',
        howItConnects:
          'Generates the “ideal all-pairs” grid inside Relational Division ($\\pi_A(R) \\times S$) and defines SQL `CROSS JOIN`.',
      },
      {
        term: 'Natural Join & Theta Join',
        symbol: '$R \\bowtie S$',
        category: 'DBMS & DW',
        plainEnglish:
          'Combines rows from $R$ and $S$ that match on all identically named attributes (Natural Join) or satisfy a custom condition $\\theta$ (Theta Join), silently dropping unmatched rows and `NULL`s.',
        whyItExists:
          'Normalization splits facts across separate tables (Ch.1–Ch.2); Joins stitch related parent and child rows back together cleanly without keeping irrelevant cross-product noise.',
        howItWorks: [
          '**Natural Join ($R \\bowtie S$):** Equates every column name shared by $R$ and $S$, keeps only one copy of each shared column, and turns into $R \\times S$ if no column names match.',
          '**Silent Drops & Empty Collapse:** Any row with no partner—or a `NULL` in a shared column—vanishes; joining any table with an empty intermediate result $\\emptyset$ instantly yields $\\emptyset$.',
        ],
        tinyExample: 'Joining `Emp(Eid, Did)` with `Dept(Did, Dname)` pairs only rows with equal non-`NULL` `Did` values.',
        howItConnects:
          'Tested in **GATE DA 2025 Q.17** and **2026 Q.42** via nested multi-join expressions and empty-join short-circuiting.',
        prerequisiteTerms: ['Selection', 'Cartesian Product'],
      },
      {
        term: 'Outer Joins (Left, Right, Full)',
        symbol: '$\\bowtie_L,\\; \\bowtie_R,\\; \\bowtie_F$',
        category: 'DBMS & DW',
        plainEnglish:
          'Join variants that refuse to lose unmatched rows: Left keeps all rows of $R$, Right keeps all rows of $S$, and Full keeps unmatched rows from both sides by padding missing columns with `NULL`.',
        whyItExists:
          'An Inner/Natural Join silently deletes customers with zero orders or employees with unassigned departments—Outer Joins preserve those unmatched records for reporting and missing-value audits.',
        howItWorks: [
          '**Directional Preservation:** $R \\bowtie_L S$ guarantees $|R \\bowtie_L S| \\ge |R|$ (padding unmatched $S$ attributes with `NULL`); $R \\bowtie_R S$ preserves all of $S$; $R \\bowtie_F S$ preserves both.',
          '**Not Associative:** Unlike Natural Join, changing parentheses in Outer Joins can change which `NULL`-padded rows survive!',
        ],
        tinyExample: 'An employee with `Did = NULL` vanishes in `Emp ⋈ Dept` but survives in `Emp ⟕ Dept` with `Dname = NULL`.',
        howItConnects:
          'Directly translates to SQL `LEFT / RIGHT / FULL OUTER JOIN` in Ch.4 and prevents row-loss bugs in ML feature joins.',
        prerequisiteTerms: ['Natural Join & Theta Join'],
      },
      {
        term: 'Relational Division',
        symbol: '$R \\div S$',
        category: 'DBMS & DW',
        plainEnglish:
          'The “for ALL” operator of Relational Algebra: $R(A,B) \\div S(B)$ finds every $A$-value that is paired in $R$ with **every single** $B$-value listed in $S$ (extra $B$-values outside $S$ are allowed!).',
        whyItExists:
          'Queries like “find students who completed ALL mandatory courses” cannot be answered with a single join—Division packages that universal “for every” check into one derived RA operator.',
        howItWorks: [
          '**Exact Derived Formula:** $R \\div S = \\pi_A(R) - \\pi_A\\big((\\pi_A(R) \\times S) - R\\big)$ — build all ideal pairs, subtract real pairs in $R$ to find disqualifiers, then subtract disqualifiers from all candidates.',
          '**Superset Allowed:** A candidate $a$ qualifies if its set of $B$-values is a **superset** of $S$ (having extra items outside $S$ never disqualifies $a$).',
        ],
        tinyExample: 'If Anu took `{T1, T2, T3}` and required tests are `{T1, T2}`, `Taken ÷ Req` keeps `{Anu}`.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.62** and translates to SQL double-negation (`NOT EXISTS ... NOT EXISTS`) in Ch.4.',
        prerequisiteTerms: ['Projection', 'Cartesian Product', 'Set Difference & Subset Inclusion'],
      },
      {
        term: 'Tuple Relational Calculus (TRC)',
        symbol: '$\\{ t \\mid P(t) \\}$',
        category: 'DBMS & DW',
        plainEnglish:
          'A declarative, logic-based query language (what to retrieve, not how) that describes the desired output tuples $t$ using First-Order Logic predicates and quantifiers $\\exists$ and $\\forall$.',
        whyItExists:
          'Relational Algebra forces you to specify a step-by-step execution sequence, whereas TRC lets you state the exact mathematical condition an answer row must satisfy—serving as the theoretical blueprint for SQL.',
        howItWorks: [
          '**Notation Decoding:** $t$ is the output tuple variable, $t[A]$ reads column $A$ of tuple $t$, and $P(t)$ is a First-Order Logic formula built with $\\exists, \\forall, \\land, \\lor, \\neg, \\implies$.',
          '**Quantifier Pairing Law:** Pair $\\exists x \\in R$ with $\\land$ (“there exists a row in $R$ AND it satisfies…”), and pair $\\forall x \\in R$ with $\\implies$ (“for all rows, IF $x \\in R$ THEN…”).',
        ],
        tinyExample: '$\\{ t \\mid \\exists x \\in X\\,(t[A] = x[A] \\land x[B] > 10) \\}$ describes all $A$-values with $B > 10$.',
        howItConnects:
          'Tested in **GATE DA 2026 Q.59** (evaluating nested $\\exists$/$\\forall$ TRC expressions and counting distinct output tuples).',
        prerequisiteTerms: ['Set Semantics (Duplicate Elimination)'],
      },
      {
        term: 'Safe TRC Expression',
        category: 'DBMS & DW',
        plainEnglish:
          'A TRC query guaranteed to return a finite answer using only values from the database’s active domain (constants + table entries), preventing infinite results like $\\{ t \\mid \\neg(t \\in R) \\}$.',
        whyItExists:
          'Pure logic lets you write valid-looking formulas that match infinitely many tuples outside your database, which no real database engine can ever finish printing.',
        howItWorks: [
          '**Active Domain Bound:** Every value in every output tuple $t$ must be forced to come from a finite table in the database or a constant written in the query.',
          '**Relational Completeness:** Safe TRC has the **exact same expressive power** as core Relational Algebra (every safe TRC query converts to RA and vice versa).',
        ],
        tinyExample: '$\\{ t \\mid t \\in R \\land \\neg(t \\in S) \\}$ is safe, whereas $\\{ t \\mid \\neg(t \\in S) \\}$ is unsafe.',
        howItConnects:
          'Explains why valid GATE TRC queries always anchor free variables to a positive table membership $t \\in R$ before negating.',
        prerequisiteTerms: ['Tuple Relational Calculus (TRC)'],
      },
      {
        term: 'Selection Pushdown',
        symbol: '$\\sigma_P(R \\bowtie T) = \\sigma_P(R) \\bowtie T$',
        category: 'DBMS & DW',
        plainEnglish:
          'A core query-optimization equivalence: whenever a filter condition $P$ mentions only columns of table $R$, you can filter $R$ *before* joining with $T$ to shrink intermediate rows dramatically.',
        whyItExists:
          'Joining two million-row tables first and discarding 99.9% of the output afterward wastes huge memory and time; pushing filters down executes the exact same result at a fraction of the cost.',
        howItWorks: [
          '**Safety Condition:** $\\sigma_P$ commutes past $\\bowtie$ whenever every column referenced inside predicate $P$ belongs strictly to $R$’s schema.',
          '**Exam Tracing Shortcut:** On hand-traced GATE RA questions, apply innermost $\\sigma$ filters FIRST—often shrinking a 5-row table to $1$ row (or $\\emptyset$) before touching the join!',
        ],
        tinyExample: 'Filtering `maker = "ABC"` on `Make` before joining with `Car` and `Own` avoids joining non-ABC cars.',
        howItConnects:
          'Speeds up multi-join traces in **GATE DA 2025 Q.17 & 2026 Q.42** and underlies query optimizers and Star-Join filtering in Module 13.',
        prerequisiteTerms: ['Selection', 'Natural Join & Theta Join'],
      },
    ],
    generatorId: 'fd-candidate-keys-gen',
    concepts: [
      {
        id: 'm12-c3-1',
        title: 'Joins, Outer Joins & Set-Difference Inclusion Tricks',
        subtitle:
          'Why Natural Join silently drops unmatched/NULL rows, why Outer Joins restore them, and how $A - B = \\emptyset$ encodes $\\subseteq$',
        priority: 'core-pillar',
        buildsOn: 'Set operations & Foreign Keys from Ch.1',
        whyStudy:
          'Every time you execute a SQL query, the database engine translates your English-like SQL into a procedural tree of **Relational Algebra** operators—filtering rows with Selection ($\\sigma$), picking columns with Projection ($\\pi$), combining tables with Joins ($\\bowtie$), and subtracting sets with Difference ($-$). Understanding how these operators really behave under the hood explains why Inner Joins silently vanish `NULL` rows, when filters can be pushed down early for $100\\times$ speedups, and how subset rules ($A \\subseteq B$) get encoded cleanly.',
        groundRules: [
          '**Relational Algebra obeys strict SET semantics (never bags):** Every relation is a mathematical set with zero duplicate tuples, so Projection ($\\pi_X$, picking columns $X$) and Union ($\\cup$) automatically collapse duplicate rows immediately.',
          '**Selection ($\\sigma_P$) filters rows horizontally; Projection ($\\pi_X$) slices columns vertically:** Selection keeps rows matching predicate $P$ and preserves all columns, whereas Projection keeps only columns $X$—and crucially, $\\pi$ distributes over $\\cup$ (`UNION`), NEVER over $-$ (`DIFFERENCE`) or $\\cap$ (`INTERSECT`).',
          '**Natural Join ($R \\bowtie S$) matches ONLY equal, non-`NULL` values across ALL shared column names:** Any row with a `NULL` in a common column or no match on the other side is silently discarded; Outer Joins ($\\bowtie_L, \\bowtie_R, \\bowtie_F$) rescue unmatched rows by padding missing attributes with `NULL` (and are **not** associative).',
          '**Set Difference ($A - B$) encodes subset inclusion cleanly:** Relational Algebra has no $\\subseteq$ symbol, so testing “every element of $A$ is in $B$” is always written as $A - B = \\emptyset$ (nothing in $A$ sits outside $B$).',
        ],
        toyExample: {
          title: '3 Employees & 2 Departments Under 4 Join Flavors',
          scenario:
            'Let `Emp(Eid, Did) = {(1, 10), (2, 20), (3, NULL)}` and `Dept(Did, Dname) = {(10, "AI"), (30, "ML")}`.',
          walkthroughSteps: [
            '1. **Natural Join (`Emp ⋈ Dept`):** Matches ONLY `Did = 10` $\\implies$ **`1` row** `(1, 10, "AI")`. `Emp 2`, `Emp 3` (`NULL`!), and `Dept 30` all vanish!',
            '2. **Left Outer Join (`Emp ⟕ Dept`):** Keeps all 3 rows of `Emp`, padding unmatched right columns with `NULL` $\\implies$ **`3` rows**.',
            '3. **Right Outer Join (`Emp ⟖ Dept`):** Keeps all 2 rows of `Dept` $\\implies$ **`2` rows** (`(1, 10, "AI")` and `(NULL, 30, "ML")`).',
            '4. **Full Outer Join (`Emp ⟗ Dept`):** Keeps all unmatched rows from BOTH sides $\\implies$ **`4` rows**!',
          ],
          ahaMoment:
            'Keep this contrast vivid: Inner and Natural Joins quietly **discard** both `NULL` keys and unmatched rows, whereas Outer Joins rescue every unmatched row by padding the missing side with `NULL`—and when join keys match uniquely, `Full = Left + Right - Inner`!',
        },
        theoremAndFormula: {
          statement:
            'Relational Algebra is **set-based** (duplicates are always eliminated after $\\pi$ or $\\cup$). Subset inclusion $A \\subseteq B$ is tested via Set Difference, and **Outer Joins** preserve unmatched tuples using `NULL` padding (note: Outer Joins are **not** associative!):',
          formulaLatex:
            'A \\subseteq B \\iff A - B = \\emptyset \\qquad\\text{and}\\qquad \\pi_X(R - S) \\not\\equiv \\pi_X(R) - \\pi_X(S)',
          plainEnglishDecoding:
            'Whenever an English sentence says “Every $X$ is either $Y$ or $Z$”, look immediately for `All_X - (Y U Z) = empty` (just like GATE DA 2024 Q.26). And guard against one favorite MSQ trap: projection $\\pi$ distributes over union ($\\cup$), NEVER over set difference ($-$) or intersection ($\\cap$)!',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2025 Q.17 Pattern: Interpret $\\pi_{\\text{owner}}(\\text{Own} \\bowtie \\sigma_{\\text{color}=\\text{"red"}}(\\text{Car} \\bowtie \\sigma_{\\text{maker}=\\text{"ABC"}}\\text{Make}))$.',
              solution:
                'Step inside-out: pick maker `"ABC"` $\\to$ join with `Car` & filter `"red"` $\\to$ join with `Own` $\\to$ project `owner`. Meaning: **Owners who own at least one red car made by ABC** (NOT "all red cars" or "only red cars"!).',
            },
            {
              prompt:
                'GATE DA 2026 Q.42 Pattern: Suppose $A = \\sigma_{Q=Q_3 \\lor R=R_2}(X \\bowtie Y)$ produces `{(P1, Q3, R1)}` and $B = \\sigma_{S>1}(Y \\bowtie Z)$ produces `{(Q1, R2, S4)}`. What does $\\Pi_{PRS}(A \\bowtie B)$ return?',
              solution:
                'Common attributes between $A(P,Q,R)$ and $B(Q,R,S)$ are $(Q, R)$. Since `(Q3, R1) != (Q1, R2)`, the natural join $A \\bowtie B$ finds zero matching pairs $\\implies$ **Zero rows**!',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: '$\\pi_X(R - S) = \\pi_X(R) - \\pi_X(S)$ always holds.',
            reality:
              'FALSE! $\\pi_X(R) - \\pi_X(S) \\subseteq \\pi_X(R - S)$, and can be strictly smaller when two rows agree on $X$ but differ on another column!',
            counterExample:
              '$R=\\{(1, a)\\}, S=\\{(1, b)\\}$: $\\pi_X(R-S)=\\{1\\}$, whereas $\\pi_X(R)-\\pi_X(S)=\\emptyset$.',
          },
          {
            myth: 'If $R$ has 4 rows and $S$ has 2 rows, `R ⟕ S` always has exactly 4 rows.',
            reality:
              'FALSE! If one row of $R$ matches **3 rows** in $S$, `R ⟕ S` expands to $3 + 3 = 6$ rows! Left Outer Join has **at least** $|R|$ rows, not at most $|R|$.',
            counterExample:
              '1 Department matched with 5 Employees via `Dept ⟕ Emp` produces 5 rows, even if `Dept` had 1 row!',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Star-Join Predicate Pushdown in OLAP Engines',
            whyItMatters:
              'Applying $\\sigma$ to small Dimension tables (`Make`, `Date`) BEFORE joining with large Fact tables (just like GATE DA 2025 Q.17) shrinks intermediate join sizes by $100\\times$.',
          },
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines (LEFT JOIN Safety)',
            whyItMatters:
              'Using Natural/Inner Join when attaching optional user features silently drops cold-start users with `NULL`s; always use `LEFT JOIN` from the master label cohort.',
          },
        ],
      },
      {
        id: 'm12-c3-2',
        title: 'Relational Division (`÷`) — The "For All" Operator',
        subtitle:
          'How double-negation turns "every required item" into a 10-second cancellation check',
        priority: 'core-pillar',
        buildsOn: 'Concept 3.1 (Set Difference & Cartesian Product)',
        whyStudy:
          'Ordinary Joins ($\\bowtie$) answer *existential* questions like “find students who took **at least one** required course,” but real analytics and database queries constantly need *universal* checks: “find customers who hold a loan at **EVERY** branch” or “find users who completed **ALL** onboarding steps.” **Relational Division ($R \\div S$)** is the exact algebraic operator built for these “for ALL” queries—and its double-negation formula directly reveals how to write them in SQL.',
        groundRules: [
          '**Division ($R(A, B) \\div S(B)$) requires $S$’s columns to be a subset of $R$’s columns:** The result has schema $A = \\text{Attr}(R) \\setminus \\text{Attr}(S)$, returning every candidate $a$ that is paired in $R$ with **all** required $b$ values in $S$.',
          '**Division checks superset coverage ($\\supseteq$), NOT exact equality:** Having extra bonus pairs $(a, b_{\\text{extra}})$ for values $b_{\\text{extra}} \\notin S$ never disqualifies $a$—as long as every required value in $S$ is covered, $a$ survives.',
          '**Division is derived from the 5 primitive operators via double negation:** Instead of testing “covered all of $S$” directly, the engine builds all ideal pairs ($\\Pi_A(R) \\times S$), subtracts actual pairs ($- R$) to find **disqualified** candidates who missed $\\ge 1$ item, and subtracts those disqualified candidates from $\\Pi_A(R)$.',
          '**One unmatchable requirement in $S$ empties the entire output:** If $S$ contains even a single value $b^*$ that appears with zero candidates in $R$, every candidate is disqualified and $R \\div S = \\emptyset$.',
        ],
        toyExample: {
          title: 'Who Completed ALL Mandatory Gate Mock Tests?',
          scenario:
            'Let `Req(Test) = {T1, T2}` and `Taken(Student, Test) = {(Anu, T1), (Anu, T2), (Anu, T3), (Raj, T1), (Dev, T2)}`. Find `Taken ÷ Req`.',
          walkthroughSteps: [
            '1. **List all candidates:** `Π_Student(Taken) = {Anu, Raj, Dev}`.',
            '2. **Ideal All-Pairs Grid:** `Candidates × Req` needs `(Anu,T1),(Anu,T2), (Raj,T1),(Raj,T2), (Dev,T1),(Dev,T2)`.',
            '3. **Subtract actual `Taken` (Disqualification List):** Missing pairs are `(Raj, T2)` and `(Dev, T1)`. So `Disqualified = {Raj, Dev}`.',
            '4. **Subtract Disqualified from Candidates:** `{Anu, Raj, Dev} - {Raj, Dev} = {Anu}`! Notice Anu’s extra test `T3` did NOT disqualify her!',
          ],
          ahaMoment:
            'Think of Relational Division as a checklist inspection: it asks **“Does candidate $a$ cover $\\supseteq$ every required item in $S$?”**—NOT exact equality! Completing extra bonus items outside $S$ never disqualifies you.',
        },
        theoremAndFormula: {
          statement:
            'Given $R(A, B)$ and $S(B)$ where $B \\subseteq \\text{Attr}(R)$ and $A = \\text{Attr}(R) \\setminus B$, the division $R \\div S$ returns all $A$-tuples paired in $R$ with **every** tuple of $S$, expressed in the 5 basic RA operators as:',
          formulaLatex:
            'R \\div S = \\Pi_A(R) - \\Pi_A\\big((\\Pi_A(R) \\times S) - R\\big)',
          plainEnglishDecoding:
            'Read that famous formula inside-out like a three-step story: first build every ideal `(candidate, requirement)` pair ($\\Pi_A(R) \\times S$), next subtract what actually happened ($- R$) to catch everyone who missed at least one requirement, and finally subtract those disqualified folks from all candidates $\\Pi_A(R)$!',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2025 Q.62 Pattern: Evaluate $\\pi_{\\text{branch, customer}}(\\text{Loan} \\bowtie \\text{Borrower}) \\div \\pi_{\\text{branch}}(\\text{Loan})$.',
              solution:
                'Divisor $S = \\pi_{\\text{branch}}(\\text{Loan})$ is the set of all branches that issued loans. The dividend pairs each customer with the branches where they hold a loan. Thus the division returns **customers who have a loan at EVERY branch in $S$**.',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: '$R(A,B) \\div S(B)$ drops $A$-values that are paired with extra $B$-values not present in $S$.',
            reality:
              'FALSE! Division checks subset inclusion ($\\{b : (a,b) \\in R\\} \\supseteq S$), NOT equality. Extra pairs do not hurt.',
            counterExample:
              'In the toy example above, Anu took `T3` outside `Req = {T1, T2}` and STILL remained in `Taken ÷ Req`.',
          },
          {
            myth: 'If $S$ contains a value $b^*$ that appears nowhere in $R$, then $R \\div S = \\Pi_A(R)$ by ignoring $b^*$.',
            reality:
              'FALSE! Every candidate $a \\in \\Pi_A(R)$ fails to pair with $b^*$, so $(\\Pi_A(R) \\times S) - R$ disqualifies EVERY candidate, making $R \\div S = \\emptyset$!',
            counterExample:
              'If `Req = {T1, T99}` and nobody took `T99`, zero students completed all required tests (`∅`).',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Cohort Selection in Feature Engineering SQL Pipelines',
            whyItMatters:
              'Finding users who completed ALL funnel steps (or sensors that reported at ALL timestamps) is literally Relational Division translated into SQL `GROUP BY ... HAVING COUNT(DISTINCT step) = (SELECT COUNT(*) FROM Steps)`.',
          },
        ],
      },
      {
        id: 'm12-c3-3',
        title: 'Tuple Relational Calculus (TRC), Safety & Quantifier Pitfalls',
        subtitle:
          'Evaluating $\\exists$ and $\\forall$ queries directly on tables—and fixing the FOL implication trap',
        priority: 'high-yield',
        buildsOn: 'First-Order Logic quantifiers (Module 11)',
        whyStudy:
          'Relational Algebra tells the engine *how* to compute an answer step-by-step (join here, filter there), whereas real SQL users want to declare *what* tuples they want and let the query optimizer choose the execution plan. **Tuple Relational Calculus (TRC)** bridges First-Order Logic and SQL: it expresses queries declaratively as $\\{ t \\mid P(t) \\}$ (“the set of all tuples $t$ making predicate $P(t)$ true”) and proves why safe TRC has the exact same expressive power as Relational Algebra.',
        groundRules: [
          '**TRC is declarative and strictly SET-based:** Writing $\\{ t \\mid P(t) \\}$ collects every distinct tuple $t$ satisfying formula $P(t)$—even if a value like $t[A] = 1$ has multiple matching witness rows under $\\exists$, it appears **only once** in the output set.',
          '**Free variables define the output; bound variables are scoped by $\\exists$ or $\\forall$:** The lone free tuple variable $t$ becomes the returned row, while internal variables bound by $\\exists x$ (“there exists a row $x$”) or $\\forall x$ (“for every row $x$”) act as search/verification helpers.',
          '**Safety prevents infinite answers:** A TRC query is **safe** only if every value in its result comes from the finite active domain (constants + values stored in the tables). Unbounded negations like $\\{ t \\mid \\neg(t \\in R) \\}$ are unsafe because infinitely many non-table tuples satisfy them.',
          '**Quantifier-connective pairing is identical to FOL:** Pair $\\exists x \\in R$ with $\\land$ (witness must satisfy both conditions), and pair $\\forall x \\in R$ with $\\implies$ (filtering to relevant rows)—and rewrite $\\forall x\\,(Q \\implies C)$ as $\\neg\\exists x\\,(Q \\land \\neg C)$ to translate straight into SQL `NOT EXISTS`.',
        ],
        toyExample: {
          title: 'Evaluating a 2-Table TRC Query (`X` & `Y`) with Set Deduplication',
          scenario:
            'Let $X(A,B) = \\{(1,10), (1,30), (2,20), (3,30)\\}$ and $Y(B,C) = \\{(10,15), (20,8), (30,12)\\}$. Evaluate:\n`{ t | exists x in X (t[A] = x[A] and exists y in Y (y[B] = x[B] and y[C] > 10)) }`.',
          walkthroughSteps: [
            '1. Scan $x = (1, 10)$: $y=(10, 15)$ has $15 > 10$ $\\checkmark \\implies$ outputs `t[A] = 1`.',
            '2. Scan $x = (1, 30)$: $y=(30, 12)$ has $12 > 10$ $\\checkmark \\implies$ outputs `t[A] = 1` (Wait: TRC is a **SET**, so `1` is NOT duplicated!).',
            '3. Scan $x = (2, 20)$: only $y=(20, 8)$ matches $B=20$, and $8 \\not> 10$ $\\implies$ fails.',
            '4. Scan $x = (3, 30)$: $y=(30, 12)$ has $12 > 10$ $\\checkmark \\implies$ outputs `t[A] = 3`.',
            '5. Final TRC set result = `{(1), (3)}` $\\implies$ **`2` tuples**!',
          ],
          ahaMoment:
            'Notice the subtle counting catch: even though `A = 1` succeeds through TWO different rows (`B = 10` and `B = 30`), TRC returns a pure mathematical **set**, so `t[A] = 1` is counted **only once**—the exact set-deduplication check tested in **GATE DA 2026 Q.59**!',
        },
        theoremAndFormula: {
          statement:
            'A Tuple Relational Calculus query $\\{ t \\mid P(t) \\}$ is **safe** only if every value in the result comes from the finite active domain of the database (constants + table values). Universal quantification over a filtered subset MUST use **implication** ($\\implies$), equivalently rewritten via negated existence:',
          formulaLatex:
            '\\forall x \\in R\\,\\big(Q(x) \\implies C(x)\\big) \\;\\equiv\\; \\neg\\exists x \\in R\\,\\big(Q(x) \\land \\neg C(x)\\big)',
          plainEnglishDecoding:
            'It is the exact same golden rule you mastered in First-Order Logic: pair $\\exists$ with $\\land$ (“there exists a row in $R$ matching $Q$ AND $C$”), and pair $\\forall$ with $\\implies$ (“for every row in $R$, IF it matches $Q$, THEN it satisfies $C$”).',
          workedMiniExamples: [
            {
              prompt:
                'Translate into safe TRC: "Find all departments $d$ where **every** employee in department $d$ earns $> 50000$."',
              solution:
                '$\\{ d \\mid d \\in \\text{Dept} \\land \\forall e \\in \\text{Emp}\\, (e.\\text{did} = d.\\text{did} \\implies e.\\text{sal} > 50000) \\}$. (If `Emp` has NO employees in $d$, the implication is vacuously true—add $\\exists e \\in \\text{Emp}(e.\\text{did}=d.\\text{did})$ if empty departments should be excluded!).',
            },
          ],
        },
        msqTraps: [
          {
            myth: '`{ t | forall e in Emp (e.did = t.did AND e.sal > 50000) }` finds departments whose employees all earn > 50000.',
            reality:
              'FALSE! Using $\\land$ instead of $\\implies$ asserts that **every employee in the entire company** works in department $t$! (Exact same FOL bug tested in GATE DA 2026 Q.14!).',
            counterExample:
              'As soon as any employee works in another department, $e.\\text{did} = t.\\text{did}$ is false, making the $\\land$ statement false for ALL departments!',
          },
          {
            myth: '`{ t | not (t in R) }` is a valid Relational Algebra equivalent TRC query.',
            reality:
              'FALSE! It is **unsafe** because infinitely many tuples outside the database satisfy $\\neg(t \\in R)$. Relational Algebra can only express **safe** TRC queries.',
            counterExample:
              'If $R$ has integers `{1, 2}`, `{t | t not in R}` includes `3, 4, 5, ...` ad infinitum.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Ch.4',
            targetWeek: 5,
            topic: 'SQL `NOT EXISTS` & `LEFT JOIN` Translation',
            whyItMatters:
              'SQL has NO `FOR ALL` keyword! Converting $\\forall x (Q(x) \\implies C(x))$ to $\\neg\\exists x(Q(x) \\land \\neg C(x))$ gives you the exact SQL `WHERE NOT EXISTS (...)` clause every time.',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm12-c3-ht1',
        title: 'Executing Nested Join-Filter-Division Chains on Small Tables',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2025 · Q.62', 'GATE DA 2026 · Q.42'],
        problemStatement:
          'Given 2–3 small relations (4–8 rows each) and a nested RA expression with $\\sigma$, $\\bowtie$, $\\pi$, and/or $\\div$, compute the exact output tuples or row count.',
        triggerCue:
          'Parenthesized multi-join expressions like `(σ(X ⋈ Y)) ⋈ (σ(Y ⋈ Z))` or `π(..., ...)(A ⋈ B) ÷ π(...)(A)`.',
        bruteForceTrap:
          'Writing out massive intermediate cross-products before filtering, or forgetting to eliminate duplicate tuples after $\\pi$ before running $\\div$.',
        mentalShift:
          'Work **inside-out** while eliminating duplicates immediately at every $\\pi$! In a chain `(branch1) ⋈ (branch2)`, compute each branch’s projected key set first—if their common-attribute sets are disjoint, return **0 rows** immediately!',
        steps: [
          {
            label: 'Step 1 · Simplify Each Leaf Filter ($\\sigma$) First',
            detail:
              'Cross out rows failing $\\sigma$ directly on the small input tables before doing any join.',
          },
          {
            label: 'Step 2 · Join & Deduplicate Projections ($\\pi$)',
            detail:
              'Whenever $\\pi$ runs, collapse duplicate tuples into a pure set (unlike SQL!).',
          },
          {
            label: 'Step 3 · For Division ($R(A,B) \\div S(B)$), Build a Checklist Matrix',
            detail:
              'List the unique elements of $S(B)$ as columns and unique $A$-candidates as rows; tick each $(a, b) \\in R$. Only rows with **all** ticks survive!',
          },
        ],
        lockInTakeaway:
          'Checklists beat algebra for small tables: in GATE DA 2025 Q.62 (`Loan ⋈ Borrower ÷ Branch`), ticking branches per customer takes 20 seconds flat!',
      },
      {
        id: 'm12-c3-ht2',
        title: 'Translating Between RA Division (÷), TRC (∀/∃), and Set Difference',
        difficulty: 'Rank-Decider',
        relatedPyqs: ['GATE DA 2026 · Q.59', 'GATE DA 2024 · Q.26'],
        problemStatement:
          'Verify whether an English query ("every", "only", "at least one", "none") matches a candidate Relational Algebra or TRC formula.',
        triggerCue:
          'Options mixing $\\forall$, $\\exists$, $\\implies$, $\\land$, $\\setminus$, and $\\div$ to express subset/universal conditions.',
        bruteForceTrap:
          'Reading $\\forall x (P(x) \\land Q(x))$ quickly as "for all $P$, $Q$ holds", or confusing "at least one red car" with "only red cars".',
        mentalShift:
          'Use the **3-Anchor Filter**: (1) $\\forall$ MUST pair with $\\implies$ (never $\\land$); (2) "All X are Y" = `X - Y = ∅` (or `¬∃` counterexample); (3) "At least one" = plain `⋈` + `π` (no `÷` or `-` needed).',
        steps: [
          {
            label: 'Step 1 · Spot the Quantifier Strength',
            detail:
              '"At least one" $\\implies \\exists$ (plain join/projection). "Every / All / Only" $\\implies \\forall$, `-`, or `÷`.',
          },
          {
            label: 'Step 2 · Audit TRC Connectives & Safety',
            detail:
              'Reject any $\\forall x (\\text{membership} \\land \\dots)$ on sight, and reject any free variable lacking a positive domain bound.',
          },
          {
            label: 'Step 3 · Test With a 2-Row Counterexample',
            detail:
              'Give one entity 1 good link + 1 bad link (e.g., an owner with 1 red car AND 1 blue car) to separate "at least one" from "only".',
          },
        ],
        lockInTakeaway:
          'A 2-row test entity (1 matching + 1 non-matching link) instantly separates `⋈` ("at least one") from `÷` / `-` ("every / only")!',
      },
    ],
    arsenalCards: [
      {
        id: 'm12-c3-ar1',
        badge: 'CARD 12.7 · DIVISION (÷)',
        whenYouSpot: 'Query asking for entities linked to ALL items in set $S$, or `R ÷ S`',
        directWeaponLatex: 'R(A,B) \\div S(B) = \\Pi_A(R) - \\Pi_A\\big((\\Pi_A(R) \\times S) - R\\big)',
        instantRule:
          'Division checks $\\supseteq$ ("at least all of $S$"), allowing extra items. If $S$ contains an item absent from $R$, result is $\\emptyset$.',
        tenSecondExample: 'Taken={(A,T1),(A,T2),(A,T3),(B,T1)} ÷ {T1,T2} = {A} (extra T3 allowed!).',
        oneFatalTrap: 'Thinking $R \\div S$ rejects $A$-tuples that have extra $B$-values outside $S$.',
      },
      {
        id: 'm12-c3-ar2',
        badge: 'CARD 12.8 · RA & OUTER JOINS',
        whenYouSpot: 'Set difference inclusion check or Outer Join (`⟕`, `⟖`, `⟗`) row count',
        directWeaponLatex: 'A \\subseteq B \\iff A - B = \\emptyset, \\qquad \\pi_X(R - S) \\neq \\pi_X(R) - \\pi_X(S)',
        instantRule:
          'Relational Algebra eliminates duplicates (SET semantics). Natural Join drops NULLs & unmatched rows; Outer Joins pad unmatched rows with NULL.',
        tenSecondExample: 'Team \\ (Defender U Forward) = ∅ means every Team player is Defender or Forward (2024 Q.26).',
        oneFatalTrap: 'Distributing $\\pi$ over $-$ or assuming Left Outer Join is associative.',
      },
      {
        id: 'm12-c3-ar3',
        badge: 'CARD 12.9 · TRC LOGIC',
        whenYouSpot: 'Tuple Relational Calculus `{ t | ∃/∀ ... }` query on tables',
        directWeaponLatex: '\\forall x\\,(Q(x) \\implies C(x)) \\equiv \\neg\\exists x\\,(Q(x) \\land \\neg C(x))',
        instantRule:
          'Pair $\\exists$ with $\\land$, and $\\forall$ with $\\implies$. TRC returns a **SET** (deduplicate final output tuples!).',
        tenSecondExample: 'If A=1 matches twice in X ⋈ Y under ∃, TRC still counts tuple `(1)` only ONCE (2026 Q.59).',
        oneFatalTrap: 'Using $\\forall x (\\text{member}(x) \\land C(x))$ instead of $\\implies$.',
      },
    ],
    questions: [
      {
        id: 'm12-c3-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1 · Natural vs Full Outer Join',
        marks: 1,
        type: 'NAT',
        stem: 'Let `Emp(Eid, Did) = {(1, 10), (2, 10), (3, 20), (4, NULL)}` and `Dept(Did, Dname) = {(10, "AI"), (30, "ML")}`. Let $n_{\\text{nat}}$ be the number of tuples returned by `Emp ⋈ Dept` (natural join), and $n_{\\text{full}}$ be the number of tuples returned by `Emp ⟗ Dept` (full outer join). Compute $n_{\\text{nat}} + n_{\\text{full}}$.',
        natAnswer: { min: 7, max: 7, exactDisplay: '7' },
        triggerHint: 'Natural join matches `Did = 10` (and drops `NULL`); Full Outer Join keeps all unmatched rows from BOTH sides.',
        intuitiveSolution: [
          'Natural join `Emp ⋈ Dept` matches `(1, 10)` and `(2, 10)` with `(10, "AI")` $\\implies n_{\\text{nat}} = 2$.',
          'Full outer join `Emp ⟗ Dept` keeps those 2 matched rows PLUS unmatched `Emp` rows `(3, 20, NULL)` and `(4, NULL, NULL)` PLUS unmatched `Dept` row `(NULL, 30, "ML")` $\\implies n_{\\text{full}} = 5$.',
          'Sum $= 2 + 5 = 7$.',
        ],
        directShortcutUsed: '`n_nat = 2` (Did=10 matches), `n_full = 2 + 2 + 1 = 5`.',
      },
      {
        id: 'm12-c3-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2024 · Q.26 Pattern',
        year: 2024,
        marks: 1,
        type: 'MCQ',
        stem: 'Consider relations `Team(name, age)`, `Defender(name, tackles)`, and `Forward(name, goals)`. What does the Relational Algebra condition $\\Pi_{\\text{name}}(\\text{Team}) - \\big(\\Pi_{\\text{name}}(\\text{Defender}) \\cup \\Pi_{\\text{name}}(\\text{Forward})\\big) = \\emptyset$ assert?',
        options: [
          {
            id: 'A',
            text: 'No player in `Team` is both a `Defender` and a `Forward`.',
            whyTrueOrFalse: 'False: disjointness would be $\\Pi_{\\text{name}}(\\text{Defender}) \\cap \\Pi_{\\text{name}}(\\text{Forward}) = \\emptyset$.',
          },
          {
            id: 'B',
            text: 'Every player in `Team` is listed in `Defender` or `Forward` (or both).',
            whyTrueOrFalse: 'True: $A - B = \\emptyset \\iff A \\subseteq B$, so every `Team` name lies in `Defender U Forward`.',
          },
          {
            id: 'C',
            text: 'Every `Defender` and every `Forward` is listed in `Team`.',
            whyTrueOrFalse: 'False: that would require $(\\Pi(\\text{Defender}) \\cup \\Pi(\\text{Forward})) - \\Pi(\\text{Team}) = \\emptyset$.',
          },
          {
            id: 'D',
            text: 'The `Team` relation is empty.',
            whyTrueOrFalse: 'False: if `Team` is a non-empty subset of `Defender U Forward`, the difference is still empty.',
          },
        ],
        correctOptions: ['B'],
        triggerHint: 'Recall $A - B = \\emptyset \\iff A \\subseteq B$.',
        intuitiveSolution: [
          '**Step 1 · Name Each Projected Set Cleanly:**\nDefine:\n$$A = \\Pi_{\\text{name}}(\\text{Team}), \\qquad D = \\Pi_{\\text{name}}(\\text{Defender}), \\qquad F = \\Pi_{\\text{name}}(\\text{Forward})$$\nThen the given Relational Algebra assertion becomes:\n$$A - (D \\cup F) = \\emptyset \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 · Derive the Exact Set-Inclusion Equivalence From First Principles:**\nBy definition of set difference, $x \\in A - B \\iff (x \\in A \\land x \\notin B)$. Saying $A - B = \\emptyset$ means there is **no element** in $A$ that is absent from $B$:\n$$A - B = \\emptyset \\iff \\forall x\\,(x \\in A \\implies x \\in B) \\iff A \\subseteq B \\qquad \\text{(Eq. 2)}$$\nSubstituting $B = D \\cup F$ gives:\n$$\\Pi_{\\text{name}}(\\text{Team}) \\subseteq \\Pi_{\\text{name}}(\\text{Defender}) \\cup \\Pi_{\\text{name}}(\\text{Forward})$$\nIn plain English: **every player in `Team` appears in `Defender`, or in `Forward`, or in both** (**Option B**).',
          '**Step 3 · Disprove Options (A), (C), and (D) Using One Concrete Instance:**\nLet `Team` $= \\{(\\text{"Raj"}, 21)\\}$, `Defender` $= \\{(\\text{"Raj"}, 5), (\\text{"Sam"}, 3)\\}$, `Forward` $= \\{(\\text{"Raj"}, 2)\\}$.\nHere $A = \\{\\text{"Raj"}\\}$ and $D \\cup F = \\{\\text{"Raj"}, \\text{"Sam"}\\}$, so $A - (D \\cup F) = \\emptyset$ **holds**! Yet:\n- **(A) Fails:** `"Raj"` is BOTH a `Defender` and a `Forward` (disjointness would be $D \\cap F = \\emptyset$).\n- **(C) Fails:** `"Sam"` is in `Defender` but NOT in `Team` (reverse inclusion would be $(D \\cup F) - A = \\emptyset$).\n- **(D) Fails:** `Team` is non-empty (it contains `"Raj"`).',
          '**Step 4 · Final Selection:** Only **Option B** is equivalent to the assertion.',
        ],
        howToThink: [
          'Draw a 3-circle Venn diagram for `Team` ($A$), `Defender` ($D$), and `Forward` ($F$), and shade the region $A - (D \\cup F)$ that is forced to be empty.',
          'Apply the foundational Relational Algebra constraint identity: $A - B = \\emptyset \\iff A \\subseteq B$ (used to express foreign keys, ISA covering constraints, and total participation in RA!).',
          'Guard against direction reversal (`A - B = ∅` means $A \\subseteq B$, NOT $B \\subseteq A$) and against reading `∪` as exclusive-OR (union allows overlap!).',
          '**Timed-Exam Shortcut:** Replace `X - Y = ∅` mentally with **"Every X is in Y"** $\\implies$ "Every `Team` player is in `Defender` or `Forward` (or both)" (**Option B**).',
        ],
        directShortcutUsed: '$A - B = \\emptyset \\iff A \\subseteq B$.',
      },
      {
        id: 'm12-c3-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.17 Pattern',
        year: 2025,
        marks: 1,
        type: 'MCQ',
        stem: 'Given relations `Make(car_id, maker)`, `Car(car_id, color)`, and `Own(owner, car_id)`, what does the Relational Algebra expression $\\pi_{\\text{owner}}\\big(\\text{Own} \\bowtie \\sigma_{\\text{color}=\\text{"red"}}(\\text{Car} \\bowtie \\sigma_{\\text{maker}=\\text{"ABC"}}\\text{Make})\\big)$ return?',
        options: [
          {
            id: 'A',
            text: 'Owners who own ONLY red cars made by ABC.',
            whyTrueOrFalse: 'False: owners who also own a blue car from XYZ still appear via their red ABC car.',
          },
          {
            id: 'B',
            text: 'Owners who own EVERY red car made by ABC.',
            whyTrueOrFalse: 'False: "every" requires Relational Division ($\\div$), not a plain Natural Join.',
          },
          {
            id: 'C',
            text: 'Owners who own at least one red car made by ABC.',
            whyTrueOrFalse: 'True: `Make` filters to ABC, `Car` filters to red, and joining with `Own` keeps any owner linked to at least one surviving `car_id`.',
          },
          {
            id: 'D',
            text: 'Owners who own at least one red car OR at least one car made by ABC.',
            whyTrueOrFalse: 'False: the join requires the SAME `car_id` to satisfy both `maker="ABC"` and `color="red"`.',
          },
        ],
        correctOptions: ['C'],
        triggerHint: 'Plain Natural Join + Projection is existential ("at least one"), never universal ("only" / "every").',
        intuitiveSolution: [
          '**Step 1 · Build a 4-Car Concrete Database Separating All 4 Options:**\nTo verify the exact semantics without guessing, set up:\n- `Make(car_id, maker)` $= \\{(c_1, \\text{"ABC"}), (c_2, \\text{"ABC"}), (c_3, \\text{"XYZ"}), (c_4, \\text{"ABC"})\\}$\n- `Car(car_id, color)` $= \\{(c_1, \\text{"red"}), (c_2, \\text{"red"}), (c_3, \\text{"red"}), (c_4, \\text{"blue"})\\}$\n- `Own(owner, car_id)` $= \\{(\\text{"Anil"}, c_1), (\\text{"Anil"}, c_3), (\\text{"Bina"}, c_1), (\\text{"Bina"}, c_2), (\\text{"Chetan"}, c_3), (\\text{"Dev"}, c_4)\\}$\nNotice that the red ABC cars are $\\{c_1, c_2\\}$: `Anil` owns $c_1$ plus a non-ABC car $c_3$; `Bina` owns **all** red ABC cars; `Chetan` owns only a red XYZ car; `Dev` owns only a blue ABC car.',
          '**Step 2 · Trace Every Relational Algebra Operator Inside-Out:**\n1. $T_1 = \\sigma_{\\text{maker}=\\text{"ABC"}}(\\text{Make}) = \\{(c_1, \\text{"ABC"}), (c_2, \\text{"ABC"}), (c_4, \\text{"ABC"})\\}$.\n2. $T_2 = \\text{Car} \\bowtie T_1$ (natural join on shared attribute `car_id`):\n$$T_2 = \\{(c_1, \\text{"red"}, \\text{"ABC"}),\\; (c_2, \\text{"red"}, \\text{"ABC"}),\\; (c_4, \\text{"blue"}, \\text{"ABC"})\\}$$\n3. $T_3 = \\sigma_{\\text{color}=\\text{"red"}}(T_2) = \\{(c_1, \\text{"red"}, \\text{"ABC"}),\\; (c_2, \\text{"red"}, \\text{"ABC"})\\}$ (all red cars made by ABC).\n4. $T_4 = \\text{Own} \\bowtie T_3$ (natural join on `car_id`):\n$$T_4 = \\{(\\text{"Anil"}, c_1, \\text{"red"}, \\text{"ABC"}),\\; (\\text{"Bina"}, c_1, \\text{"red"}, \\text{"ABC"}),\\; (\\text{"Bina"}, c_2, \\text{"red"}, \\text{"ABC"})\\}$$\n5. $\\pi_{\\text{owner}}(T_4) = \\{\\text{"Anil"}, \\text{"Bina"}\\}$ (set projection deduplicates `"Bina"`).',
          '**Step 3 · Match Output $\\{\\text{"Anil"}, \\text{"Bina"}\\}$ Against All 4 Options:**\n- **(A) "ONLY red ABC cars":** False — `"Anil"` is included even though he also owns red XYZ car $c_3$. ("Only" requires set difference `−` to subtract owners of non-qualifying cars.)\n- **(B) "EVERY red ABC car":** False — `"Anil"` is included even though he does not own $c_2$. ("Every" requires Relational Division `$\\div$`.)\n- **(C) "at least one red car made by ABC":** **TRUE!** Exactly `"Anil"` and `"Bina"` own $\\ge 1$ car in $\\{c_1, c_2\\}$.\n- **(D) "red OR made by ABC":** False — `"Chetan"` (red XYZ) and `"Dev"` (blue ABC) are absent because the natural join binds both filters to the **same** `car_id` (an `AND`, not an `OR`).',
        ],
        howToThink: [
          'Trace nested Relational Algebra strictly **inside-out** (`Make -> Car -> Own`) and write down the exact schema of each intermediate table.',
          'Translate operator signatures directly into quantifiers: pure **Selection + Join + Projection** ($\\sigma, \\bowtie, \\pi$) is strictly **existential** ($\\exists$, "at least one"); universal words like **"only"** require set difference (`-`), and **"every/all"** require division (`÷`).',
          'Watch the `AND` vs. `OR` join trap: joining `Car` and `Make` on `car_id` enforces BOTH predicates on the **same** car, whereas `OR` would require a union (`∪`) of two separate joins.',
          '**Timed-Exam Shortcut:** Zero `−` and zero `÷` in the expression immediately eliminates "ONLY" (A) and "EVERY" (B); single shared `car_id` join eliminates "OR" (D) $\\implies$ **Option C** in 10 seconds.',
        ],
        directShortcutUsed: 'Join + Filter + Project = "at least one" match.',
      },
      {
        id: 'm12-c3-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.62 Pattern',
        year: 2025,
        marks: 2,
        type: 'NAT',
        stem: 'Consider two tables:\n`Loan(lno, branch) = {(L1, B1), (L2, B2), (L3, B1), (L4, B2), (L5, B3)}`\n`Borrower(customer, lno) = {(Anil, L1), (Anil, L2), (Anil, L5), (Bina, L1), (Bina, L4), (Chetan, L3)}`\nHow many tuples are returned by the Relational Algebra query $\\pi_{\\text{branch, customer}}(\\text{Loan} \\bowtie \\text{Borrower}) \\div \\pi_{\\text{branch}}(\\text{Loan})$?',
        natAnswer: { min: 1, max: 1, exactDisplay: '1' },
        triggerHint: 'List all branches in `Loan`, then check which customer(s) appear with EVERY branch.',
        intuitiveSolution: [
          '**Step 1 · Compute the Divisor Table $S = \\pi_{\\text{branch}}(\\text{Loan})$:**\nProject column `branch` from `Loan` using Relational Algebra **set semantics** (automatically removing duplicate branches):\n$$S = \\pi_{\\text{branch}}(\\text{Loan}) = \\{B_1, B_2, B_3\\} \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 · Compute the Natural Join `Loan` $\\bowtie$ `Borrower` & Project the Dividend $R$:**\nJoin `Loan(lno, branch)` and `Borrower(customer, lno)` on their sole shared attribute `lno`:\n- `(Anil, L1)` $\\bowtie$ `(L1, B1)` $\\to$ `(Anil, L1, B1)`\n- `(Anil, L2)` $\\bowtie$ `(L2, B2)` $\\to$ `(Anil, L2, B2)`\n- `(Anil, L5)` $\\bowtie$ `(L5, B3)` $\\to$ `(Anil, L5, B3)`\n- `(Bina, L1)` $\\bowtie$ `(L1, B1)` $\\to$ `(Bina, L1, B1)`\n- `(Bina, L4)` $\\bowtie$ `(L4, B2)` $\\to$ `(Bina, L4, B2)`\n- `(Chetan, L3)` $\\bowtie$ `(L3, B1)` $\\to$ `(Chetan, L3, B1)`\nNow project onto `(branch, customer)` to form dividend $R$:\n$$R = \\pi_{\\text{branch, customer}}(\\text{Loan} \\bowtie \\text{Borrower}) = \\{(B_1, \\text{Anil}), (B_2, \\text{Anil}), (B_3, \\text{Anil}), (B_1, \\text{Bina}), (B_2, \\text{Bina}), (B_1, \\text{Chetan})\\}$$',
          '**Step 3 · Apply the Exact Relational Division Definition:**\nFor dividend $R(\\text{branch, customer})$ and divisor $S(\\text{branch})$, division keeps every `customer` paired with **every** `branch` in $S$:\n$$R \\div S = \\big\\{\\, c \\in \\pi_{\\text{customer}}(R) \\;\\big|\\; \\forall b \\in S,\\; (b, c) \\in R \\,\\big\\} \\qquad \\text{(Eq. 2)}$$\nGroup $R$ by `customer` and compare each customer\'s branch set against $S = \\{B_1, B_2, B_3\\}$:\n- **`Anil`:** $\\{B_1, B_2, B_3\\} \\supseteq \\{B_1, B_2, B_3\\}$ $\\implies$ **PASS** (all 3 branches present!)\n- **`Bina`:** $\\{B_1, B_2\\} \\nsupseteq \\{B_1, B_2, B_3\\}$ (missing $B_3$) $\\implies$ **FAIL**\n- **`Chetan`:** $\\{B_1\\} \\nsupseteq \\{B_1, B_2, B_3\\}$ (missing $B_2, B_3$) $\\implies$ **FAIL**\n*(Double-negation check: $\\pi_c(R) - \\pi_c\\big((\\pi_c(R) \\times S) - R\\big) = \\{\\text{Anil}, \\text{Bina}, \\text{Chetan}\\} - \\{\\text{Bina}, \\text{Chetan}\\} = \\{\\text{Anil}\\}$.)*',
          '**Step 4 · Final Tuple Count:** Only `(Anil)` survives $\\implies \\mathbf{1}$ tuple.',
        ],
        howToThink: [
          'Always compute the divisor set $S$ FIRST so you know the exact checklist of values (`{B1, B2, B3}`) every surviving candidate must cover.',
          'Execute the join cleanly on shared keys (`lno`), project onto the exact `(divisor_attr, result_attr)` pairs, and group rows by the result attribute (`customer`).',
          'Watch the classic division trap: having 3 loans is NOT enough if two loans are at the SAME branch! Always compare **distinct** divisor values per candidate against $S$.',
          '**Timed-Exam Shortcut:** Write a quick branch tally per customer (`Anil: B1,B2,B3`; `Bina: B1,B2`; `Chetan: B1`) and count how many rows hit all $|S| = 3$ branches $\\implies \\mathbf{1}$.',
        ],
        directShortcutUsed: 'Division checklist against `{B1, B2, B3}` $\\implies$ only `Anil` checks all 3.',
      },
      {
        id: 'm12-c3-q5',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.59 Pattern',
        year: 2026,
        marks: 2,
        type: 'NAT',
        stem: 'Consider two relations $X(A, B) = \\{(1, 10), (1, 30), (2, 20), (3, 30), (4, 20)\\}$ and $Y(B, C) = \\{(10, 15), (20, 8), (30, 12)\\}$. How many tuples are returned by the Tuple Relational Calculus (TRC) query:\n$\\{ t \\mid \\exists x \\in X\\, (t[A] = x[A] \\land \\exists y \\in Y\\, (y[B] = x[B] \\land y[C] > 10)) \\}$?',
        natAnswer: { min: 2, max: 2, exactDisplay: '2' },
        triggerHint: 'Watch out for duplicate `A` values: TRC returns a SET, not a multiset!',
        intuitiveSolution: [
          '**Step 1 · Translate the TRC Formula Into an Equivalent Relational Algebra Pipeline:**\nRead the query $\\{ t \\mid \\exists x \\in X\\,(t[A] = x[A] \\land \\exists y \\in Y\\,(y[B] = x[B] \\land y[C] > 10)) \\}$ inside-out:\n- Inner condition $\\exists y \\in Y\\,(y[B] = x[B] \\land y[C] > 10)$ filters $Y$ to rows with $C > 10$ and checks whether $x[B]$ matches one of those $y[B]$ values.\n- Outer condition $t[A] = x[A]$ outputs only the single attribute $A$.\nThus the query is formally equivalent to:\n$$\\pi_A\\Big(X \\bowtie \\sigma_{C > 10}(Y)\\Big) \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 · Filter $Y(B, C)$ by $y[C] > 10$:**\nEvaluate each tuple in $Y$:\n- $(10, 15)$: $15 > 10$ $\\implies$ **PASS** (admits $B = 10$)\n- $(20, 8)$: $8 \\not> 10$ $\\implies$ **FAIL**\n- $(30, 12)$: $12 > 10$ $\\implies$ **PASS** (admits $B = 30$)\nSo the qualifying $B$-values are $B_{\\text{valid}} = \\{10, 30\\}$.',
          '**Step 3 · Test Every Tuple $x \\in X(A, B)$ Against $B_{\\text{valid}} = \\{10, 30\\}$:**\n- $x = (1, 10)$: $x[B] = 10 \\in B_{\\text{valid}}$ (witness $y = (10, 15)$) $\\implies$ satisfies formula with $t = (1)$\n- $x = (1, 30)$: $x[B] = 30 \\in B_{\\text{valid}}$ (witness $y = (30, 12)$) $\\implies$ satisfies formula with $t = (1)$ *(same tuple $t$!)*\n- $x = (2, 20)$: $x[B] = 20 \\notin B_{\\text{valid}}$ $\\implies$ no witness\n- $x = (3, 30)$: $x[B] = 30 \\in B_{\\text{valid}}$ (witness $y = (30, 12)$) $\\implies$ satisfies formula with $t = (3)$\n- $x = (4, 20)$: $x[B] = 20 \\notin B_{\\text{valid}}$ $\\implies$ no witness',
          '**Step 4 · Apply TRC Set Semantics (Deduplicate!):**\nA TRC query $\\{ t \\mid P(t) \\}$ defines a **mathematical set** (never a SQL multiset/bag!). Therefore the duplicate $t = (1)$ collapses into a single element:\n$$\\text{Result} = \\{(1), (3)\\} \\implies \\mathbf{2} \\text{ tuples.}$$',
        ],
        howToThink: [
          'Always read a TRC formula from the **free variable $t$** outward-in: check which attributes of $t$ are bound (`t[A]` only!) so you know the output schema immediately.',
          'Convert nested $\\exists$ clauses into an exact bottom-up filter + join pipeline ($\\sigma_{C>10}(Y)$ first, then match $X.B = Y.B$, then project $A$).',
          'Never miss the #1 GATE TRC vs. SQL NAT trap: **TRC and Relational Algebra return SETS (duplicates removed)**, whereas SQL `SELECT A` without `DISTINCT` returns a **BAG (duplicates kept — which would wrongly give 3 here!)**.',
          '**Timed-Exam Shortcut:** Circle valid $B$s in $Y$ (`10, 30`), tick matching rows in $X$ (`(1,10), (1,30), (3,30)`), and count **distinct** $A$ values (`{1, 3}`) $\\implies \\mathbf{2}$.',
        ],
        directShortcutUsed: 'TRC = Set semantics (`{1, 3}`, deduplicating `1`).',
      },
      {
        id: 'm12-c3-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Style Tricky · RA Equivalence Audit',
        marks: 2,
        type: 'MSQ',
        stem: 'Let $R(A, B)$ and $S(A, B)$ be two relations with identical schemas, and $T(B, C)$ be a third relation. Which of the following Relational Algebra statements are ALWAYS true for all valid finite instances?',
        options: [
          {
            id: 'A',
            text: '$\\pi_A(R - S) = \\pi_A(R) - \\pi_A(S)$',
            whyTrueOrFalse: 'False: projection does NOT distribute over set difference (counterexample: $R=\\{(1,2)\\}, S=\\{(1,3)\\}$).',
          },
          {
            id: 'B',
            text: '$\\pi_A(R \\cup S) = \\pi_A(R) \\cup \\pi_A(S)$',
            whyTrueOrFalse: 'True: projection distributes cleanly over union ($\\cup$).',
          },
          {
            id: 'C',
            text: '$\\sigma_{A > 5}(R \\bowtie T) = \\sigma_{A > 5}(R) \\bowtie T$',
            whyTrueOrFalse: 'True: attribute $A$ belongs only to $R$, so selection $\\sigma_{A>5}$ pushes down cleanly into $R$ before the natural join.',
          },
          {
            id: 'D',
            text: '$(R \\bowtie_{\\text{L}} S) \\bowtie_{\\text{L}} T = R \\bowtie_{\\text{L}} (S \\bowtie_{\\text{L}} T)$ (where $\\bowtie_{\\text{L}}$ is Left Outer Join)',
            whyTrueOrFalse: 'False: Left Outer Join is NOT associative in general when unmatched NULLs interact.',
          },
        ],
        correctOptions: ['B', 'C'],
        triggerHint: 'Test projection distribution over `U` vs `-`, selection pushdown, and outer-join associativity.',
        intuitiveSolution: [
          'A fails on $R=\\{(1,2)\\}, S=\\{(1,3)\\}$ (`{1} != ∅`).',
          'B always holds: projecting a union is the union of projections.',
          'C always holds: pushing a single-table predicate ($A$ is only in $R$) past an inner/natural join is valid.',
          'D fails: outer joins are non-associative (padding `NULL`s early changes later join matches).',
        ],
        directShortcutUsed: '$\\pi$ distributes over $\\cup$ (not $-$ or $\\cap$); outer joins are NOT associative.',
      },
    ],
  },

  // ============================================================================
  // CHAPTER 4: SQL Execution Order, GROUP BY/HAVING, NULL 3VL & Subqueries
  // ============================================================================
  {
    id: 'dbms-ch4',
    number: 4,
    title: 'SQL Execution Order, GROUP BY/HAVING, NULL 3-Valued Logic & Correlated Subqueries',
    shortTitle: 'SQL Semantics, NULLs & Subqueries',
    estimatedHours: 5,
    dayLabel: 'Week 5 · Day 4',
    tagline:
      'Let’s trace SQL queries in their real 6-step logical order, dodge the silent `NOT IN (NULL)` empty-set trap, and solve nested aggregates and correlated rank subqueries like GATE DA 2025 Q.33 and 2026 Q.51 / Q.60 with zero guesswork.',
    syllabusMapping: [
      'SQL: DDL & DML querying, Joins, Aggregates, GROUP BY & HAVING',
      'Nested, aggregate & correlated subqueries (`IN`, `NOT IN`, `EXISTS`, `ANY`, `ALL`)',
      'Three-valued NULL logic & multiset (bag) semantics',
    ],
    whatIsImportant: [
      'True SQL execution pipeline: `FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY`',
      '`GROUP BY` legality rules & valid ways to fetch `(EmpID, TeamSize)` (GATE DA 2026 Q.51)',
      'Three-valued logic (`TRUE / FALSE / UNKNOWN`): why `NOT IN (SELECT ...)` returns **0 rows** if ANY `NULL` exists, while `NOT EXISTS` stays safe!',
      'Correlated subqueries & nested `MAX`/`MIN` aggregates (GATE DA 2025 Q.33 & 2026 Q.60), plus `> ALL(∅) = TRUE` vs `> ANY(∅) = FALSE`',
    ],
    whatIsNotImportant: [
      'Vendor-specific SQL dialects (`PL/SQL`, `T-SQL`, triggers, stored procedures, JSON functions)',
      'SQL `WINDOW` syntax quirks (`OVER (PARTITION BY ...)` frames) — GATE DA tests standard SQL-92 joins, aggregates & correlated subqueries',
    ],
    inboundStream: 'TRC quantifiers & RA joins from Ch.3 + DDL keys from Ch.1.',
    outboundStream: [
      'Module 13 OLAP `GROUP BY CUBE` & `ROLLUP` multi-dimensional aggregation',
      'Module 14 Feature Engineering SQL Pipelines (safe filtering, group aggregations, preventing NULL-induced data drops)',
    ],
    glossary: [
      {
        term: 'Multiset (Bag) Semantics',
        category: 'DBMS & DW',
        plainEnglish:
          'Unlike Relational Algebra and TRC, default SQL keeps duplicate rows unless you explicitly write `SELECT DISTINCT` or use `UNION` (instead of `UNION ALL`).',
        whyItExists:
          'Sorting or hashing millions of rows solely to delete duplicates on every query is expensive—and aggregates like `SUM(Salary)` or `AVG(Score)` would give wrong totals if duplicate salaries were silently dropped!',
        howItWorks: [
          '**Default Bag Preservation:** `SELECT col`, `UNION ALL`, `INTERSECT ALL`, and `EXCEPT ALL` retain exact duplicate counts.',
          '**Explicit Deduplication:** Adding `SELECT DISTINCT` or using `UNION` / `INTERSECT` / `EXCEPT` without `ALL` collapses duplicates to match Relational Algebra.',
        ],
        tinyExample: 'If two employees share `Balance = 300`, `SELECT Balance` outputs `300` twice unless `DISTINCT` is added.',
        howItConnects:
          'Prevents duplicate-count traps when counting SQL output rows vs. Relational Algebra / TRC output tuples across GATE DA papers.',
      },
      {
        term: 'SQL Logical Execution Order',
        symbol: '`FROM` $\\to$ `WHERE` $\\to$ `GROUP BY` $\\to$ `HAVING` $\\to$ `SELECT`',
        category: 'DBMS & DW',
        plainEnglish:
          'The true sequence in which a SQL engine evaluates clauses—explaining why `WHERE` cannot use `SELECT` aliases or aggregates, and why `HAVING` can.',
        whyItExists:
          'SQL was designed to read like an English sentence starting with `SELECT`, which misleads beginners into tracing top-to-bottom; knowing the engine’s real execution order makes every syntax error and row count predictable.',
        howItWorks: [
          '**Full 7-Stage Pipeline:** `FROM/JOIN` $\\to$ `WHERE` $\\to$ `GROUP BY` $\\to$ `HAVING` $\\to$ `SELECT` $\\to$ `DISTINCT` $\\to$ `ORDER BY`.',
          '**Scope Consequence:** Anything created in a later stage (like a `SELECT` alias or `GROUP BY` bucket) does not exist yet in earlier stages (`WHERE` cannot reference aggregates or `SELECT` aliases).',
        ],
        tinyExample: '`WHERE Salary IS NOT NULL` drops `NULL` rows *before* `GROUP BY TeamID` counts team sizes.',
        howItConnects:
          'Governs every SQL trace and syntax-legality MSQ, including **GATE DA 2026 Q.51** and **2025 Q.33**.',
      },
      {
        term: '`WHERE` vs. `HAVING`',
        category: 'DBMS & DW',
        plainEnglish:
          '`WHERE` acts early to filter individual raw rows before grouping begins, whereas `HAVING` acts afterward to filter whole summary buckets produced by `GROUP BY`.',
        whyItExists:
          'Many analytical questions need both a row-level filter (“only active employees”) and a group-level filter (“only teams with $\\ge 2$ members”)—putting both in one clause would be ambiguous.',
        howItWorks: [
          '**`WHERE` (Pre-Group):** Inspects one row at a time; forbids `COUNT`/`SUM`/`AVG` directly (unless inside a nested subquery).',
          '**`HAVING` (Post-Group):** Inspects one bucket at a time after `GROUP BY`; freely uses aggregates like `HAVING AVG(Salary) > 50000`.',
        ],
        tinyExample: '`WHERE Salary > 0` filters employees; `HAVING COUNT(*) >= 2` keeps only teams with at least $2$ surviving members.',
        howItConnects:
          'Core distinction tested in SQL grouping queries and OLAP aggregation pipelines in Module 13.',
        prerequisiteTerms: ['SQL Logical Execution Order'],
      },
      {
        term: '`GROUP BY` Legality Rule',
        category: 'DBMS & DW',
        plainEnglish:
          'Every column listed in `SELECT` or `HAVING` must either appear inside the `GROUP BY` list or be wrapped inside an aggregate function like `COUNT`, `SUM`, `AVG`, `MIN`, or `MAX`.',
        whyItExists:
          'When `GROUP BY TeamID` squashes $5$ employee rows into $1$ team summary row, asking for an unaggregated `EmpID` is ambiguous because the engine has $5$ different IDs and only $1$ output slot.',
        howItWorks: [
          '**Single-Value Requirement:** Every expression in `SELECT` / `HAVING` must resolve to exactly **one** value per group—either the shared grouping key or an aggregate summary.',
          '**Fix When You Need Both:** To output `(EmpID, TeamSize)` legally in standard SQL-92, join the table against a grouped derived table or use a self-join grouped by `E1.EmpID`.',
        ],
        tinyExample: '`SELECT EmpID, COUNT(*) FROM Employee GROUP BY TeamID` is illegal SQL because `EmpID` is neither grouped nor aggregated.',
        howItConnects:
          'Directly tested in **GATE DA 2026 Q.51** (distinguishing legal vs. illegal SQL queries for `(EmpID, TeamSize)`).',
        prerequisiteTerms: ['SQL Logical Execution Order', '`WHERE` vs. `HAVING`'],
      },
      {
        term: 'SQL Aggregate Functions & `NULL`s',
        symbol: '`COUNT(*)`, `COUNT(col)`, `AVG`, `MAX`',
        category: 'DBMS & DW',
        plainEnglish:
          '`COUNT(*)` counts every row (even all-`NULL` rows), while `COUNT(col)`, `SUM`, `AVG`, `MIN`, and `MAX` all ignore `NULL`s. On an all-`NULL` or empty input, `COUNT(col)` returns `0`, whereas `SUM/AVG/MIN/MAX` return `NULL`!',
        whyItExists:
          'Real datasets constantly have missing (`NULL`) entries; skipping `NULL`s prevents one missing salary from poisoning an entire department’s average, while `COUNT(*)` still reports true row volume.',
        howItWorks: [
          '**Denominator Trap in `AVG(col)`:** `AVG(col)` divides `SUM(col)` by `COUNT(col)` (non-`NULL` count), NOT by `COUNT(*)`!',
          '**Empty-Set Return Value:** `COUNT(*)` and `COUNT(col)` return integer `0` on $0$ rows, whereas `SUM`, `AVG`, `MIN`, and `MAX` return `NULL` (making `x > (SELECT MAX(b) FROM Empty)` evaluate to `UNKNOWN`!).',
        ],
        tinyExample: 'On `[10, NULL, 30]`, `COUNT(*) = 3`, `COUNT(col) = 2`, and `AVG(col) = 40 / 2 = 20`.',
        howItConnects:
          'Explains empty-subquery `MAX`/`MIN` edge cases and protects against silent denominator bugs in SQL & Data Warehousing.',
        prerequisiteTerms: ['Three-Valued Logic (3VL)'],
      },
      {
        term: 'Three-Valued Logic (3VL)',
        symbol: '`TRUE / FALSE / UNKNOWN`',
        category: 'DBMS & DW',
        plainEnglish:
          'SQL’s truth system when `NULL` (“unknown value”) appears: any comparison `=`, `<>`, `<`, or `>` against `NULL` yields `UNKNOWN`, and `WHERE` keeps ONLY rows that evaluate to `TRUE`.',
        whyItExists:
          'In databases, `NULL` means “value unknown,” not zero or empty string—so asking whether `Salary = NULL` cannot be answered `TRUE` or `FALSE` honestly without a third truth value `UNKNOWN`.',
        howItWorks: [
          '**Truth Table Rules:** `TRUE AND UNKNOWN = UNKNOWN`, `FALSE AND UNKNOWN = FALSE`, `TRUE OR UNKNOWN = TRUE`, `FALSE OR UNKNOWN = UNKNOWN`, and `NOT UNKNOWN = UNKNOWN`.',
          '**Checking for `NULL` Properly:** Always test with `col IS NULL` or `col IS NOT NULL` (which return strict `TRUE`/`FALSE`), never `col = NULL` or `col <> NULL`.',
        ],
        tinyExample: '`1 <> NULL` is `UNKNOWN`, and `TRUE AND UNKNOWN` stays `UNKNOWN` (dropped by `WHERE`!).',
        howItConnects:
          'The exact mechanism behind `NOT IN` poisoning, `NULL`-dropping joins, and empty-subquery comparisons across GATE DA SQL questions.',
      },
      {
        term: '`NOT IN` `NULL` Poisoning',
        symbol: '`x NOT IN (..., NULL)`',
        category: 'DBMS & DW',
        plainEnglish:
          'Because `x NOT IN S` expands into an `AND`-chain of `x <> y`, even a single `NULL` inside `S` turns the whole condition into `(...) AND UNKNOWN`, silently returning **0 rows**!',
        whyItExists:
          'Recognizing this silent SQL landmine explains why two queries that look identical on clean data suddenly diverge completely the moment one `NULL` enters a nullable column.',
        howItWorks: [
          '**Expansion Proof:** `x NOT IN (2, NULL)` means `(x <> 2) AND (x <> NULL)` $= (\\dots) \\text{ AND UNKNOWN}$, which can NEVER be `TRUE` (only `FALSE` or `UNKNOWN`).',
          '**Contrast With `IN`:** `x IN (2, NULL)` uses `OR`, so `x = 2` gives `TRUE OR UNKNOWN = TRUE` (matches!), while `x = 1` gives `FALSE OR UNKNOWN = UNKNOWN` (dropped).',
        ],
        tinyExample: 'For `P = {1, 2, 3}` and `Q = {2, NULL}`, `SELECT x FROM P WHERE x NOT IN (SELECT y FROM Q)` returns $0$ rows.',
        howItConnects:
          'One of the highest-yield GATE SQL MSQ traps comparing `NOT IN` vs. `NOT EXISTS` equivalence when columns allow `NULL`.',
        prerequisiteTerms: ['Three-Valued Logic (3VL)'],
      },
      {
        term: '`EXISTS` & `NOT EXISTS`',
        category: 'DBMS & DW',
        plainEnglish:
          'Boolean subquery predicates that only test whether the inner query produces at least one row (true/false only—never `UNKNOWN`!), making `NOT EXISTS` completely immune to `NULL` poisoning.',
        whyItExists:
          'Databases need a clean, `NULL`-safe way to express existential ($\\exists$) and universal (“for all” via double `NOT EXISTS`) checks directly in SQL.',
        howItWorks: [
          '**Strict Two-Valued Output:** `EXISTS(subquery)` returns `TRUE` if the inner query emits $\\ge 1$ row and `FALSE` if $0$ rows—regardless of what values or `NULL`s sit inside those rows.',
          '**Safe Anti-Join Pattern:** Rewriting `NOT IN` as `WHERE NOT EXISTS (SELECT 1 FROM Q WHERE Q.y = P.x)` ignores `NULL` rows in `Q` cleanly.',
        ],
        tinyExample: '`WHERE NOT EXISTS (SELECT * FROM Q WHERE Q.y = P.x)` safely returns `{1, 3}` even when `Q` contains `NULL`.',
        howItConnects:
          'Implements Relational Division (“for ALL”) in SQL and acts as the safe alternative to `NOT IN` on nullable columns.',
        prerequisiteTerms: ['Three-Valued Logic (3VL)', '`NOT IN` `NULL` Poisoning'],
      },
      {
        term: 'Uncorrelated vs. Correlated Subquery',
        category: 'DBMS & DW',
        plainEnglish:
          'An uncorrelated subquery is self-contained and runs once upfront, whereas a correlated subquery references an outer table alias and re-runs like a nested loop once for every candidate row of the outer table.',
        whyItExists:
          'Some questions compare a row against one global number (“above company average”—uncorrelated), while others compare each row against its own peers (“top-2 balances” or “above own department average”—correlated).',
        howItWorks: [
          '**Spotting Correlation:** Look inside the inner `WHERE` clause—if it references an alias declared in the outer `FROM` (like `A1.Balance`), it is correlated.',
          '**Mental Trace Rule:** Fix one outer row `A1`, plug its exact column values into the inner query, evaluate the inner result, decide keep/drop, then advance to the next outer row.',
        ],
        tinyExample: '`WHERE A2.Balance > A1.Balance` is correlated because inner `A2` compares against the current outer row `A1`.',
        howItConnects:
          'Directly tested in **GATE DA 2025 Q.33** and **2026 Q.60** (nested correlated rank and `MAX`/`MIN` traces).',
        prerequisiteTerms: ['SQL Logical Execution Order'],
      },
      {
        term: 'Quantified Comparisons (`ANY` vs. `ALL`)',
        symbol: '`> ALL`, `> ANY`',
        category: 'DBMS & DW',
        plainEnglish:
          'Compare a scalar against every row (`ALL`) or at least one row (`ANY`) of a subquery. Watch empty sets: `x > ALL(∅)` is vacuously `TRUE` (keeps all rows), while `x > ANY(∅)` is `FALSE` (keeps $0$ rows)!',
        whyItExists:
          'Provides concise SQL syntax for comparing a value against a whole set of thresholds—yet behaves subtly differently from `MAX`/`MIN` whenever the subquery returns zero rows.',
        howItWorks: [
          '**Non-Empty Equivalence:** When `S` is non-empty (and has no `NULL`s), `x > ALL(S)` matches `x > MAX(S)`, and `x > ANY(S)` matches `x > MIN(S)`.',
          '**Empty-Set Divergence:** When `S = ∅`, `x > ALL(∅)` is vacuously `TRUE`, `x > ANY(∅)` is `FALSE`, while `x > (SELECT MAX(b) FROM S)` becomes `x > NULL` = `UNKNOWN` ($0$ rows)!',
        ],
        tinyExample: 'When `S` is empty, `WHERE a > ALL (SELECT b FROM S)` returns all of `R`, whereas `> (SELECT MAX(b) FROM S)` returns $0$ rows.',
        howItConnects:
          'Classic GATE SQL equivalence trap testing whether `> ALL` and `> MAX` truly behave identically on empty or nullable tables.',
        prerequisiteTerms: ['SQL Aggregate Functions & `NULL`s', 'Three-Valued Logic (3VL)'],
      },
      {
        term: 'Self-Join & Derived Table',
        category: 'DBMS & DW',
        plainEnglish:
          'Joining a table to a second alias of itself (`Employee E1 JOIN Employee E2`) or joining against an inline subquery `(SELECT TeamID, COUNT(*) ...) T`—the standard legal ways to pair row-level columns with group-level aggregates.',
        whyItExists:
          'Because `GROUP BY` collapses rows and forbids ungrouped columns in `SELECT`, you need a way to attach team totals or compare peer rows within the same table without breaking standard SQL rules.',
        howItWorks: [
          '**Self-Join Pattern:** Give one table two aliases (`E1`, `E2`), join on a shared key (`E1.TeamID = E2.TeamID`), then `GROUP BY E1.EmpID` so `COUNT(*)` counts every teammate of `E1`.',
          '**Derived Table Pattern:** Compute `(TeamID, COUNT(*) AS sz)` inside a `FROM (...) T` subquery, then join `Employee E JOIN T ON E.TeamID = T.TeamID`.',
        ],
        tinyExample: '`E1 JOIN E2 ON E1.TeamID = E2.TeamID GROUP BY E1.EmpID` cleanly computes `(EmpID, TeamSize)`.',
        howItConnects:
          'Directly tested as the valid SQL solution pattern in **GATE DA 2026 Q.51** and widely used in ML SQL feature pipelines.',
        prerequisiteTerms: ['`GROUP BY` Legality Rule'],
      },
    ],
    generatorId: 'er-tables-gen',
    concepts: [
      {
        id: 'm12-c4-1',
        title: 'SQL Logical Execution Order, `GROUP BY` / `HAVING` & Bag Semantics',
        subtitle:
          'Why `WHERE` runs before grouping, why unaggregated columns fail `SELECT`, and how `COUNT(*)` differs from `COUNT(col)`',
        priority: 'core-pillar',
        buildsOn: 'Joins & Set vs Bag contrast from Ch.3',
        whyStudy:
          'Beginners read SQL top-to-bottom starting with `SELECT` and get baffled when `WHERE` rejects a column alias or aggregate function, or when selecting an ungrouped `EmpID` alongside `COUNT(*)` under `GROUP BY TeamID` throws a syntax error. Learning the **actual 6-stage logical order** in which the SQL engine evaluates clauses turns every `GROUP BY`, `HAVING`, and `COUNT(col)` behavior into a completely predictable consequence.',
        groundRules: [
          '**SQL evaluates clauses in a fixed logical pipeline—NOT the order you type them:** The engine runs `FROM / JOIN` $\\to$ `WHERE` $\\to$ `GROUP BY` $\\to$ `HAVING` $\\to$ `SELECT` $\\to$ `DISTINCT` $\\to$ `ORDER BY`. Because `WHERE` runs before `GROUP BY` and `SELECT`, it can never see aggregates or `SELECT` aliases.',
          '**SQL defaults to Multiset (Bag) semantics, unlike Relational Algebra:** Duplicate rows are preserved automatically unless you explicitly write `SELECT DISTINCT` or set operators like `UNION` (as opposed to `UNION ALL`).',
          '**`GROUP BY` collapses each bucket into ONE output row:** Therefore, every column appearing in `SELECT` or `HAVING` MUST either be listed in `GROUP BY` or wrapped inside an aggregate (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`)—otherwise the engine wouldn’t know which single row’s value to pick!',
          '**`COUNT(*)` counts rows, whereas column aggregates ignore `NULL`s:** `COUNT(*)` counts every row in a group (even all-`NULL` rows), while `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` skip `NULL` values. On an empty or all-`NULL` set, `COUNT(col)` returns `0`, while `SUM`/`AVG`/`MIN`/`MAX` return `NULL`.',
        ],
        toyExample: {
          title: '5-Row `Employee(EmpID, TeamID, Salary)` Trace',
          scenario:
            'Rows: `(1, T1, 50), (2, T1, 70), (3, T2, 40), (4, T2, NULL), (5, T3, 90)`. Run:\n```sql\nSELECT\n  TeamID,\n  COUNT(*) AS C1,\n  COUNT(Salary) AS C2,\n  AVG(Salary) AS AvgSal\nFROM Employee\nWHERE Salary IS NOT NULL\nGROUP BY TeamID\nHAVING COUNT(*) >= 2;\n```',
          walkthroughSteps: [
            '1. **`FROM`:** Loads all 5 rows.',
            '2. **`WHERE Salary IS NOT NULL`:** Drops row `4` (`T2` now has only 1 row left!) $\\implies 4$ rows remain.',
            '3. **`GROUP BY TeamID`:** Builds 3 buckets: `T1: {1, 2}`, `T2: {3}`, `T3: {5}`.',
            '4. **`HAVING COUNT(*) >= 2`:** Drops `T2` (size 1) and `T3` (size 1)! Only `T1` survives.',
            '5. **`SELECT`:** Computes `T1, 2, 2, (50+70)/2 = 60`! Notice if `WHERE` hadn’t dropped row 4, `T2` would have passed `HAVING COUNT(*) >= 2` with `COUNT(Salary) = 1` and `AVG(Salary) = 40`!',
          ],
          ahaMoment:
            'Keep this division of labor crystal clear: `WHERE` filters **individual raw rows before grouping begins** (so it never sees `COUNT`/`SUM` or `SELECT` aliases), while `HAVING` filters **entire grouped buckets after `GROUP BY`**!',
        },
        theoremAndFormula: {
          statement:
            'SQL evaluates clauses in a strict 6-stage logical order (NOT top-to-bottom!). Under `GROUP BY G`, every non-aggregated attribute appearing in `SELECT` or `HAVING` **must** be included in `G` (or functionally dependent on `G` under strict SQL-99 PK rules). All SQL aggregates except `COUNT(*)` ignore `NULL`s:',
          formulaLatex:
            '\\text{FROM} \\to \\text{WHERE} \\to \\text{GROUP BY} \\to \\text{HAVING} \\to \\text{SELECT} \\to \\text{DISTINCT} \\to \\text{ORDER BY}',
          plainEnglishDecoding:
            'Ever need a row-level column like `EmpID` right next to a group-level metric like `TeamSize`? The compiler rejects selecting an ungrouped `EmpID` under `GROUP BY TeamID`:\n```sql\n-- INVALID SQL: EmpID is neither in GROUP BY nor aggregated\nSELECT EmpID, COUNT(*)\nFROM Employee\nGROUP BY TeamID;\n```\nInstead, pair them cleanly with a **self-join**, a **derived-table join**, or a **correlated subquery** (just like **GATE DA 2026 Q.51**!).',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2026 Q.51 Pattern: Given `Employee(EmpID, TeamID)`, compare Query 1:\n```sql\nSELECT EmpID, COUNT(*)\nFROM Employee\nGROUP BY TeamID;\n```\nvs. Query 2:\n```sql\nSELECT E1.EmpID, COUNT(*)\nFROM Employee E1\nJOIN Employee E2\n  ON E1.TeamID = E2.TeamID\nGROUP BY E1.EmpID;\n```',
              solution:
                'Query 1 is **INVALID SQL** because `EmpID` is neither in `GROUP BY` nor aggregated. Query 2 is **VALID** and returns exact `(EmpID, TeamSize)`: joining `E1` to `E2` on `TeamID` replicates each `E1.EmpID` once per teammate, and grouping by `E1.EmpID` counts them!',
            },
            {
              prompt:
                'What does `AVG(col)` compute on `[10, NULL, 30]`?',
              solution:
                '`SUM(col) / COUNT(col) = (10 + 30) / 2 = 20`, NOT `40 / 3`! `AVG`, `SUM`, `MIN`, `MAX`, and `COUNT(col)` all skip `NULL`s.',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: '`COUNT(*)` and `COUNT(col)` return the same count inside `GROUP BY`, and `AVG(col)` divides by `COUNT(*)`.',
            reality:
              'FALSE! `COUNT(*)` counts **every row** (including all-NULL rows), whereas `COUNT(col)` counts only **non-NULL** values of `col`—and `AVG(col)` divides by `COUNT(col)`!',
            counterExample:
              'On `[10, NULL]`, `COUNT(*) = 2`, `COUNT(col) = 1`, and `AVG(col) = 10 / 1 = 10`.',
          },
          {
            myth: 'If all rows in a column are `NULL`, `SUM(col)` returns `0` and `COUNT(col)` returns `0`.',
            reality:
              'Half-true trap! `COUNT(col)` returns `0`, **but `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` return `NULL`** when the input set has zero non-NULL values!',
            counterExample:
              'When no rows match `"Ghost"`, the query below returns `NULL`, NOT `0`:\n```sql\nSELECT MAX(Amount)\nFROM Loan\nWHERE Branch = "Ghost";\n```',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 5 · Module 13',
            targetWeek: 6,
            topic: 'Data Warehousing OLAP (`GROUP BY CUBE` & `ROLLUP`)',
            whyItMatters:
              'Understanding `GROUP BY` buckets leads directly to `GROUP BY CUBE(D1, D2)` producing $\\prod(|D_i| + 1)$ rows with `NULL`s representing subtotals (GATE DA 2025 Q.46).',
          },
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines (Group Features + Join-Back)',
            whyItMatters:
              'Just like GATE DA 2026 Q.51, attaching group-level features (user average spend, team size) onto individual training rows requires a derived-table `JOIN` or correlated subquery.',
          },
        ],
      },
      {
        id: 'm12-c4-2',
        title: 'Three-Valued Logic (`UNKNOWN`) & The `NOT IN (NULL)` Catastrophe',
        subtitle:
          'Why a single `NULL` inside a subquery turns `NOT IN` into the empty set—and why `NOT EXISTS` is immune',
        priority: 'sleeping-giant',
        buildsOn: 'Boolean truth tables (Module 11) + Concept 4.1',
        whyStudy:
          'Real production tables are full of missing values (`NULL`), yet one innocent-looking `WHERE id NOT IN (SELECT id FROM ...)` query can silently return **zero rows** without throwing a single error—wiping out an entire analytics dashboard or ML training cohort. Knowing SQL’s **Three-Valued Logic** explains this notorious bug from first principles and shows why `NOT EXISTS` is bulletproof.',
        groundRules: [
          '**`NULL` means “unknown value”, NEVER zero or empty string:** Comparing anything with `NULL` via `=`, `<>`, `<`, or `>`—even `NULL = NULL`—returns the 3rd truth value **`UNKNOWN`**, never `TRUE` or `FALSE`. Use `IS NULL` / `IS NOT NULL` to test for `NULL`.',
          '**SQL `WHERE` and `HAVING` keep ONLY rows evaluating to `TRUE`:** Any row whose condition evaluates to `FALSE` **or** `UNKNOWN` is silently discarded. Under Kleene 3-valued logic, `TRUE AND UNKNOWN = UNKNOWN`, `FALSE AND UNKNOWN = FALSE`, and `TRUE OR UNKNOWN = TRUE`.',
          '**`IN` is an `OR`-chain while `NOT IN` is an `AND`-chain:** A stray `NULL` inside `S` doesn’t break `IN` for matching rows (`TRUE OR UNKNOWN = TRUE`), but it poisons `NOT IN` for EVERY row because `(x <> y) AND UNKNOWN` can NEVER become `TRUE`!',
          '**`EXISTS` / `NOT EXISTS` are strictly 2-valued, and `GROUP BY` / `DISTINCT` merge all `NULL`s:** `EXISTS` only asks “did the inner query produce $\\ge 1$ row?” (`TRUE` or `FALSE` only—never `UNKNOWN`!), and SQL explicitly groups all `NULL`s into one single bucket under `GROUP BY` and `SELECT DISTINCT`.',
        ],
        toyExample: {
          title: 'The Silent Wipeout: `Users = {1, 2, 3}` vs `Blocked = {2, NULL}`',
          scenario:
            'You want active users who are NOT blocked, but someone accidentally left one `NULL` inside `Blocked`:\n```sql\nSELECT uid\nFROM Users\nWHERE uid NOT IN (\n  SELECT uid\n  FROM Blocked\n);\n```',
          walkthroughSteps: [
            '1. SQL expands `uid NOT IN (2, NULL)` as **`(uid <> 2) AND (uid <> NULL)`**.',
            '2. Test `uid = 1`: `(1 <> 2)` is `TRUE`; `(1 <> NULL)` is **`UNKNOWN`**! `TRUE AND UNKNOWN = UNKNOWN`.',
            '3. Test `uid = 2`: `(2 <> 2)` is `FALSE`; `FALSE AND UNKNOWN = FALSE`.',
            '4. Test `uid = 3`: `(3 <> 2)` is `TRUE`; `TRUE AND UNKNOWN = UNKNOWN`.',
            '5. Since SQL `WHERE` keeps **ONLY `TRUE`** (discarding both `FALSE` and `UNKNOWN`), the query returns **`0` rows (EMPTY SET)**!',
          ],
          ahaMoment:
            'Never underestimate a stray `NULL`: just one single `NULL` hiding anywhere inside `S` turns **`x NOT IN S`** into `(...) AND UNKNOWN`, which can NEVER become `TRUE`—silently wiping out **100% of your query results** with zero error messages!',
        },
        theoremAndFormula: {
          statement:
            'SQL uses Kleene **Three-Valued Logic (`TRUE`, `FALSE`, `UNKNOWN`)**: any comparison `=`, `<>`, `<`, `>` with `NULL` yields `UNKNOWN`; `WHERE` retains ONLY `TRUE`. Because `IN` uses $\\bigvee$ (`OR`) while `NOT IN` uses $\\bigwedge$ (`AND`), a single `NULL` leaves `IN` functional (`TRUE OR UNKNOWN = TRUE`) while completely breaking `NOT IN`:',
          formulaLatex:
            'x \\in S \\equiv \\bigvee_{y \\in S}(x = y), \\qquad x \\notin S \\equiv \\bigwedge_{y \\in S}(x \\neq y) \\implies \\text{if } \\text{NULL} \\in S,\\; (x \\notin S) \\neq \\text{TRUE}',
          plainEnglishDecoding:
            'Build this rock-solid habit: whenever you want “not in another table,” reach for **`NOT EXISTS`** (or explicitly filter `WHERE y IS NOT NULL` inside `NOT IN`). And remember one helpful contrast: unlike `WHERE`, both `GROUP BY` and `DISTINCT` collect all `NULL`s together into one single `NULL` bucket!',
          workedMiniExamples: [
            {
              prompt:
                'Compare this `NOT EXISTS` query against `NOT IN` when `P = {1, 2, 3, 4}` and `Q = {2, NULL}`:\n```sql\nSELECT x\nFROM P\nWHERE NOT EXISTS (\n  SELECT *\n  FROM Q\n  WHERE Q.y = P.x\n);\n```',
              solution:
                'With `NOT IN`, **0 rows** return. With `NOT EXISTS`: for `x=1`, `Q.y = 1` evaluates to `FALSE` (on `2`) and `UNKNOWN` (on `NULL`), so the subquery returns 0 rows $\\implies$ `NOT EXISTS` is **`TRUE`**! Same for `3` and `4` $\\implies$ **`{1, 3, 4}` (3 rows)** survive!',
            },
          ],
        },
        sandboxId: 'dbms-fd-ra-lab',
        msqTraps: [
          {
            myth: 'If `R` has 10 rows and `IN (SELECT ...)` returns 3 rows, then `NOT IN (SELECT ...)` must return the other 7 rows.',
            reality:
              'FALSE! If the subquery contains even ONE `NULL` (or if `R`’s tested column has `NULL`s), `NOT IN` returns **0 rows** for all non-matching rows!',
            counterExample:
              '`1 NOT IN (2, NULL)` evaluates to `UNKNOWN`, NOT `TRUE`.',
          },
          {
            myth: 'Because `NULL = NULL` is `UNKNOWN`, `GROUP BY col` puts every `NULL` row into its own separate group.',
            reality:
              'FALSE! SQL explicitly defines `GROUP BY`, `SELECT DISTINCT`, and `UNION` to treat all `NULL`s as **equal for grouping/deduplication**, creating **one single `NULL` group**!',
            counterExample:
              'On `[(1, NULL), (2, NULL), (3, "A")]`, this query returns two counts (`2` for the single `NULL` group and `1` for `"A"`):\n```sql\nSELECT COUNT(*)\nFROM T\nGROUP BY col;\n```',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines (Bot/Outlier Exclusion)',
            whyItMatters:
              'A single `NULL` user_id in a `blacklist` table causes `WHERE user_id NOT IN (SELECT user_id FROM blacklist)` to silently output an empty ML training dataset with zero SQL errors!',
          },
        ],
      },
      {
        id: 'm12-c4-3',
        title: 'Nested Aggregate Subqueries, `ANY`/`ALL` & Correlated Loops',
        subtitle:
          'Tracing outer-to-inner correlated loops without mistakes—including rank comparisons and empty-set `ALL`',
        priority: 'high-yield',
        buildsOn: 'Concept 4.1 & Concept 4.2',
        whyStudy:
          'Many real analytical questions—finding accounts above the median, ranking employees inside their own department, or computing causal historical counts before a timestamp—cannot be answered in one flat `WHERE` scan. **Nested and correlated subqueries** let one SQL statement compare each row against dynamic aggregates of the rest of the table, and GATE DA repeatedly tests their exact tie, `NULL`, and empty-set semantics.',
        groundRules: [
          '**Uncorrelated subqueries run ONCE upfront; correlated subqueries act like a nested `for`-loop:** If the inner query never mentions an outer alias, the engine computes its scalar/set once and plugs it in; if it references an outer alias (like `A1.Balance`), the inner query re-evaluates fresh for every outer candidate row `A1`.',
          '**Quantified comparisons over an empty set follow formal logic ($\\forall$ vs. $\\exists$):** `x > ALL(∅)` is vacuously **`TRUE`** (there is no counterexample in `∅`), whereas `x > ANY(∅)` is **`FALSE`** (no witness exists in `∅`).',
          '**`> ALL(S)` and `> (SELECT MAX(y) FROM S)` diverge on BOTH empty sets and `NULL`s:** When `S` is empty, `> ALL(∅)` keeps every outer row while `MAX(∅) = NULL` drops every row (`x > NULL` is `UNKNOWN`); when `S` contains a `NULL`, `> ALL` turns `UNKNOWN` (drops all) while `MAX` ignores `NULL`!',
          '**Strict (`>`/`<`) tie comparisons skip equal rows on both sides:** In a correlated rank query comparing `# strictly larger` vs. `# strictly smaller`, sorting the column once with duplicates preserved lets you read off exact counts in seconds.',
        ],
        toyExample: {
          title: 'Finding Accounts At or Below the Median (GATE DA 2026 Q.60)',
          scenario:
            'Given `Account(AccID, Balance) = {(A1, 100), (A2, 300), (A3, 300), (A4, 500), (A5, 800)}`, trace:\n```sql\nSELECT AccID\nFROM Account A1\nWHERE (\n  SELECT COUNT(*)\n  FROM Account A2\n  WHERE A2.Balance > A1.Balance\n) >= (\n  SELECT COUNT(*)\n  FROM Account A3\n  WHERE A3.Balance < A1.Balance\n);\n```',
          walkthroughSteps: [
            '1. **Decode the Loop:** For each row `A1`, left subquery counts rows **strictly larger** than `A1.Balance`; right subquery counts rows **strictly smaller**.',
            '2. **Sort balances once (mental shortcut!):** `[100, 300, 300, 500, 800]`.',
            '3. **`A1 (100)`:** larger = `4`, smaller = `0` ($4 \\ge 0$ $\\checkmark$).',
            '4. **`A2 (300)` & `A3 (300)`:** larger = `2` (`500, 800`), smaller = `1` (`100`) ($2 \\ge 1$ $\\checkmark$ for BOTH!).',
            '5. **`A4 (500)`:** larger = `1`, smaller = `3` ($1 \\ge 3$ $\\times$). **`A5 (800)`:** larger = `0`, smaller = `4` ($0 \\ge 4$ $\\times$).',
            '6. Surviving rows: `A1, A2, A3` $\\implies$ **`3` rows**!',
          ],
          ahaMoment:
            'Here is the trick that turns a tedious nested-loop trace into a 20-second breeze: never scan an unsorted table $N$ times by hand! Just **sort the column once** on your scratch pad and read off `(# strictly above)` and `(# strictly below)` straight from each value’s position!',
        },
        theoremAndFormula: {
          statement:
            'An **uncorrelated** subquery runs once independently; a **correlated** subquery references an outer table alias and re-evaluates once per outer candidate row. For quantified comparisons against a subquery $S$, empty sets obey vacuous truth vs existential falsehood:',
          formulaLatex:
            'x > \\text{ALL}(\\emptyset) \\equiv \\text{TRUE} \\qquad\\text{whereas}\\qquad x > \\text{ANY}(\\emptyset) \\equiv \\text{FALSE}',
          plainEnglishDecoding:
            'Watch how `> ALL(S)` and `> (SELECT MAX(y) FROM S)` part ways on edge cases: `x > ALL(S)` checks every $y \\in S$ individually—so an empty $S$ passes vacuously (`TRUE`), while any `NULL` in $S$ poisons it to `UNKNOWN`. By contrast, `MAX(y)` skips `NULL`s peacefully, yet returns `NULL` on an empty $S$ (turning `x > NULL` into `UNKNOWN` and returning $0$ rows)!',
          workedMiniExamples: [
            {
              prompt:
                'GATE DA 2025 Q.33 Pattern: Trace this query—what happens if `"SR Nagar"` has $0$ rows?\n```sql\nSELECT COUNT(*)\nFROM Loan\nWHERE Amount > (\n  SELECT MAX(Amount)\n  FROM Loan\n  WHERE Branch = "SR Nagar"\n);\n```',
              solution:
                'If `"SR Nagar"` has rows, `MAX` returns their maximum and the outer `WHERE` counts loans strictly exceeding it. If `"SR Nagar"` has 0 rows, `MAX(...)` returns **`NULL`**, so `Amount > NULL` is `UNKNOWN` for every row and `COUNT(*)` returns **`0`**!',
            },
          ],
        },
        msqTraps: [
          {
            myth: '`WHERE x > ALL(SELECT y FROM S)` and `WHERE x > (SELECT MAX(y) FROM S)` always return the exact same rows.',
            reality:
              'FALSE on BOTH edge cases! (1) If `S` is empty, `> ALL(∅)` is **`TRUE`** (returns all `x`), while `> MAX(∅)` compares `x > NULL` (`UNKNOWN`, returns 0 rows)! (2) If `S = {10, NULL}`, `20 > ALL` is `UNKNOWN` (0 rows), while `MAX` skips `NULL` (`MAX=10`, returns `20`)!',
            counterExample:
              'Empty `S`: `x > ALL(∅)` keeps every row; `x > (SELECT MAX(y) FROM S)` drops every row!',
          },
          {
            myth: 'In a correlated tie-counting query like `Account A1`, duplicate balances don’t affect `>` vs `<` counts.',
            reality:
              'They DO affect whether ties are included! Because both inequalities are **strict** (`>` and `<`), a tied median value `300` has fewer smaller elements and can pass `larger >= smaller` for all tied rows!',
            counterExample:
              'In `[100, 300, 300, 500, 800]`, both `300` rows pass `2 >= 1`.',
          },
        ],
        forwardBridges: [
          {
            targetSection: 'Sec 6 · Module 14',
            targetWeek: 7,
            topic: 'Feature Engineering SQL Pipelines (Leakage-Free Lag & Rank Features)',
            whyItMatters:
              'Correlated subqueries like `WHERE e2.ts < e1.ts` compute causal historical aggregates (`past_30d_clicks`) without peeking at future timestamps!',
            pyqProof: 'GATE DA 2026 · Q.60 (Correlated Rank Subquery)',
          },
        ],
      },
    ],
    howToThinkPlaybook: [
      {
        id: 'm12-c4-ht1',
        title: 'Tracing Correlated Rank & Aggregate Subqueries in One Sorted Pass',
        difficulty: 'Tricky GATE 2-Mark',
        relatedPyqs: ['GATE DA 2026 · Q.60', 'GATE DA 2025 · Q.33'],
        problemStatement:
          'Given a 5–8 row table and a correlated subquery comparing counts or values across rows (e.g., `COUNT(*) > ...`, `EXISTS`, `MAX`), find the exact number of returned rows.',
        triggerCue:
          'Same table aliased twice (`Account A1` outer, `Account A2` inner) with `A2.col > A1.col` or nested `SELECT MAX/MIN`.',
        bruteForceTrap:
          'Scanning an unsorted table from scratch for every outer row ($O(N^2)$ hand tracing), leading to off-by-one tie errors.',
        mentalShift:
          'Sort the comparison column **once** in ascending order on scratch paper, keeping multiplicities! Then read off `#strictly greater` and `#strictly smaller` by index position.',
        steps: [
          {
            label: 'Step 1 · Write Values in Sorted Order',
            detail:
              'For `[500, 100, 800, 300, 300]`, write `[100, 300, 300, 500, 800]`. Ties stay adjacent!',
          },
          {
            label: 'Step 2 · Compute Inner Counts by Block',
            detail:
              'All identical values (e.g., both `300`s) share the exact same `(larger, smaller)` pair—compute it once per distinct value!',
          },
          {
            label: 'Step 3 · Multiply by Frequency (Bag Semantics!)',
            detail:
              'SQL `SELECT` without `DISTINCT` outputs **every** qualifying row, including duplicates.',
          },
        ],
        lockInTakeaway:
          'Sort once, evaluate per distinct value, and multiply by row multiplicity—cuts trace time by $3\\times$ with zero off-by-one errors.',
      },
      {
        id: 'm12-c4-ht2',
        title: 'Debugging `GROUP BY` + `NOT IN (NULL)` Multi-Query MSQs',
        difficulty: 'Rank-Decider',
        relatedPyqs: ['GATE DA 2026 · Q.51'],
        problemStatement:
          'Given 4 SQL query options for a task (like computing `(EmpID, TeamSize)` or excluding a subset), determine which queries are syntactically valid and semantically identical—even when `NULL`s exist.',
        triggerCue:
          'MSQ options contrasting `GROUP BY`, self-joins, derived tables, `NOT IN`, and `NOT EXISTS`.',
        bruteForceTrap:
          'Assuming a query works because its English phrasing looks reasonable, while missing an ungrouped `SELECT` column or a `NULL` poisoning `NOT IN`.',
        mentalShift:
          'Run a 3-gate compiler check on EVERY option: **Gate 1 (`GROUP BY` syntax)** $\\to$ **Gate 2 (Join multiplication / missing NULLs)** $\\to$ **Gate 3 (`NOT IN` vs `NOT EXISTS` on a 1-`NULL` test row)**.',
        steps: [
          {
            label: 'Step 1 · Gate 1 — `GROUP BY` Legality',
            detail:
              'Verify every column in `SELECT` and `HAVING` is either in `GROUP BY` or wrapped in an aggregate (`COUNT`, `MAX`, etc.).',
          },
          {
            label: 'Step 2 · Gate 2 — Execution Order & Aliases',
            detail:
              'Confirm `WHERE` never uses an aggregate or a `SELECT` alias, and check whether `WHERE` drops rows before `GROUP BY` sees them.',
          },
          {
            label: 'Step 3 · Gate 3 — Inject One `NULL` Poison Pill',
            detail:
              'Mentally add a `NULL` to any `NOT IN (...)` subquery or join key: if `NOT IN` collapses to empty while `NOT EXISTS` keeps rows, they are NOT equivalent!',
          },
        ],
        lockInTakeaway:
          'The 3-gate audit (GROUP BY syntax $\\to$ execution order $\\to$ 1-NULL poison test) catches 95% of GATE SQL MSQ traps.',
      },
    ],
    arsenalCards: [
      {
        id: 'm12-c4-ar1',
        badge: 'CARD 12.10 · SQL PIPELINE',
        whenYouSpot: 'SQL query combining `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`',
        directWeaponLatex: '\\text{FROM} \\to \\text{WHERE} \\to \\text{GROUP BY} \\to \\text{HAVING} \\to \\text{SELECT} \\to \\text{DISTINCT}',
        instantRule:
          'Unaggregated `SELECT`/`HAVING` columns MUST be in `GROUP BY`. `COUNT(col)` & `AVG(col)` skip `NULL`s; `COUNT(*)` counts all rows. `GROUP BY` merges all `NULL`s into 1 group.',
        tenSecondExample: 'To output (EmpID, TeamSize): self-join on TeamID + GROUP BY E1.EmpID, or correlated COUNT(*) (2026 Q.51).',
        oneFatalTrap: 'Using `WHERE` on aggregates or putting an ungrouped column in `SELECT`.',
      },
      {
        id: 'm12-c4-ar2',
        badge: 'CARD 12.11 · 3VL NULL TRAP',
        whenYouSpot: '`NOT IN (SELECT ...)` vs `NOT EXISTS` or `col = NULL` / `col <> 5`',
        directWeaponLatex: 'x \\notin (y, \\text{NULL}) \\equiv (x \\neq y) \\land \\text{UNKNOWN} \\neq \\text{TRUE}',
        instantRule:
          'A single `NULL` in `S` forces `x NOT IN S` to return **0 rows**! Always use `NOT EXISTS` (or filter `IS NOT NULL`). `IN` still works with `NULL`s because `TRUE OR UNKNOWN = TRUE`.',
        tenSecondExample: 'P={1,2}, Q={2, NULL}: `P NOT IN Q` gives 0 rows; `NOT EXISTS` gives {1}.',
        oneFatalTrap: 'Assuming `NOT IN` is the complement of `IN` when `NULL`s may exist.',
      },
      {
        id: 'm12-c4-ar3',
        badge: 'CARD 12.12 · SUBQUERY EDGE',
        whenYouSpot: '`> ALL`, `> ANY`, or `> (SELECT MAX(...))` on potentially empty/NULL sets',
        directWeaponLatex: 'x > \\text{ALL}(\\emptyset) = \\text{TRUE}, \\qquad x > \\text{ANY}(\\emptyset) = \\text{FALSE}, \\qquad \\text{MAX}(\\emptyset) = \\text{NULL}',
        instantRule:
          'Empty subquery makes `> ALL` TRUE (keeps all rows) but makes `> MAX` evaluate `x > NULL` = UNKNOWN (keeps 0 rows). `MAX` ignores `NULL`s; `> ALL` fails if a `NULL` is present.',
        tenSecondExample: 'Correlated `larger >= smaller` on sorted balances [100,300,300,500,800] returns 3 rows (2026 Q.60).',
        oneFatalTrap: 'Equating `> ALL(S)` with `> (SELECT MAX(...) FROM S)` when `S` can be empty or contain `NULL`.',
      },
    ],
    questions: [
      {
        id: 'm12-c4-q1',
        tier: 'warmup',
        sourceLabel: 'Warmup Drill #1 · WHERE, GROUP BY & COUNT(col)',
        marks: 1,
        type: 'NAT',
        stem: 'Consider `Sales(Sid, Region, Amt) = {(1, "N", 100), (2, "N", NULL), (3, "N", 200), (4, "S", 50), (5, "S", NULL)}`. What single integer is returned by:\n```sql\nSELECT SUM(x)\nFROM (\n  SELECT COUNT(Amt) AS x\n  FROM Sales\n  GROUP BY Region\n  HAVING COUNT(*) >= 3\n) T;\n```',
        natAnswer: { min: 2, max: 2, exactDisplay: '2' },
        triggerHint: '`COUNT(*)` checks total rows per region (including NULL `Amt`), while `COUNT(Amt)` skips NULLs.',
        intuitiveSolution: [
          '`GROUP BY Region` forms two groups: `"N"` (3 rows) and `"S"` (2 rows).',
          '`HAVING COUNT(*) >= 3` keeps ONLY `"N"` (`COUNT(*) = 3`).',
          'For `"N"`, `Amt` values are `{100, NULL, 200}`, so `COUNT(Amt) = 2` (skipping `NULL`).',
          'Outer `SUM(x)` returns `2`.',
        ],
        directShortcutUsed: '`HAVING` filters group `"N"` via `COUNT(*)=3`, then `COUNT(Amt)` skips `NULL` $\\to 2$.',
      },
      {
        id: 'm12-c4-q2',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2025 · Q.33 Pattern',
        year: 2025,
        marks: 1,
        type: 'NAT',
        stem: 'Consider a 7-row `Loan(LoanID, Branch, Amount)` table:\n`(L1, "SR Nagar", 250), (L2, "SR Nagar", 400), (L3, "Madhapur", 350), (L4, "Madhapur", 500), (L5, "Kukatpally", 400), (L6, "Kukatpally", 600), (L7, "Gachibowli", 450)`.\nHow many rows are returned by:\n```sql\nSELECT LoanID\nFROM Loan\nWHERE Amount > (\n  SELECT MAX(Amount)\n  FROM Loan\n  WHERE Branch = "SR Nagar"\n);\n```',
        natAnswer: { min: 3, max: 3, exactDisplay: '3' },
        triggerHint: 'Compute the inner scalar `MAX` for `"SR Nagar"`, then count strictly greater amounts across ALL branches.',
        intuitiveSolution: [
          '**Step 1 · Identify Subquery Type & Trace the Inner Pipeline (`FROM → WHERE → SELECT`):**\nInspect the inner query:\n```sql\nSELECT MAX(Amount)\nFROM Loan\nWHERE Branch = "SR Nagar";\n```\nBecause it does NOT reference any outer table alias, it is an **uncorrelated scalar subquery** evaluated **once** before the outer `WHERE` runs:\n- `FROM Loan` loads all $7$ rows.\n- `WHERE Branch = "SR Nagar"` retains only `(L1, "SR Nagar", 250)` and `(L2, "SR Nagar", 400)`.\n- `SELECT MAX(Amount)` computes the single scalar threshold:\n$$\\max(250, 400) = 400 \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 · Substitute the Scalar Threshold Into the Outer Query:**\nReplacing the subquery with `400` turns the outer query into:\n```sql\nSELECT LoanID\nFROM Loan\nWHERE Amount > 400;\n```\nNotice carefully: the outer query has **no** `Branch` filter — every row from **all** branches is tested against strict inequality `Amount > 400`.',
          '**Step 3 · Audit All 7 Rows of `Loan` Explicitly:**\n- `(L1, "SR Nagar", 250)`: $250 > 400$? **False**\n- `(L2, "SR Nagar", 400)`: $400 > 400$? **False** *(strict `>` excludes equality!)*\n- `(L3, "Madhapur", 350)`: $350 > 400$? **False**\n- `(L4, "Madhapur", 500)`: $500 > 400$? **TRUE** $\\checkmark$\n- `(L5, "Kukatpally", 400)`: $400 > 400$? **False** *(boundary trap: $400 \\not> 400$!)*\n- `(L6, "Kukatpally", 600)`: $600 > 400$? **TRUE** $\\checkmark$\n- `(L7, "Gachibowli", 450)`: $450 > 400$? **TRUE** $\\checkmark$',
          '**Step 4 · Final Row Count:** The returned `LoanID`s are `L4`, `L6`, and `L7` $\\implies \\mathbf{3}$ rows.',
        ],
        howToThink: [
          'Check first whether the inner query references an outer table alias — if not, it is **uncorrelated**: compute its single scalar output once and literally rewrite the outer query with that number.',
          'Walk SQL\'s exact evaluation pipeline (`FROM → WHERE → GROUP BY → HAVING → SELECT`) inside the subquery first, then again in the outer query.',
          'Double-check two classic GATE SQL NAT traps: (1) strict `>` vs. `>=` on boundary ties like `L5 (400)`, and (2) whether an empty inner set would make `MAX` return `NULL` (making `Amount > NULL` evaluate to `UNKNOWN` = 0 rows!).',
          '**Timed-Exam Shortcut:** Find `"SR Nagar"` max $= 400$, scan the 7 amounts and count strictly $> 400$ (`500, 600, 450`) $\\implies \\mathbf{3}$.',
        ],
        directShortcutUsed: '`MAX("SR Nagar") = 400` $\\implies$ strictly $> 400$ gives `{L4, L6, L7} = 3` rows.',
      },
      {
        id: 'm12-c4-q3',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.51 Pattern',
        year: 2026,
        marks: 2,
        type: 'MSQ',
        stem: 'Given `Employee(EmpID INT PRIMARY KEY, TeamID INT NOT NULL)`, which of the following SQL queries validly return `(EmpID, TeamSize)` for every employee (where `TeamSize` is the total number of employees sharing that employee’s `TeamID`)?',
        options: [
          {
            id: 'A',
            text: '```sql\nSELECT E1.EmpID, COUNT(*) AS TeamSize\nFROM Employee E1\nJOIN Employee E2\n  ON E1.TeamID = E2.TeamID\nGROUP BY E1.EmpID;\n```',
            whyTrueOrFalse: 'True: self-joining on `TeamID` pairs each `E1.EmpID` with every teammate in `E2`, and grouping by `E1.EmpID` counts the exact team size.',
          },
          {
            id: 'B',
            text: '```sql\nSELECT EmpID, COUNT(*) AS TeamSize\nFROM Employee\nGROUP BY TeamID;\n```',
            whyTrueOrFalse: 'False: `EmpID` is neither inside `GROUP BY` nor aggregated, making this invalid SQL.',
          },
          {
            id: 'C',
            text: '```sql\nSELECT\n  E1.EmpID,\n  (\n    SELECT COUNT(*)\n    FROM Employee E2\n    WHERE E2.TeamID = E1.TeamID\n  ) AS TeamSize\nFROM Employee E1;\n```',
            whyTrueOrFalse: 'True: a valid scalar correlated subquery counts teammates for each outer `E1` row.',
          },
          {
            id: 'D',
            text: '```sql\nSELECT E.EmpID, T.TeamSize\nFROM Employee E\nJOIN (\n  SELECT TeamID, COUNT(*) AS TeamSize\n  FROM Employee\n  GROUP BY TeamID\n) T\n  ON E.EmpID = T.TeamID;\n```',
            whyTrueOrFalse: 'False: the join condition wrongly equates `E.EmpID = T.TeamID` instead of `E.TeamID = T.TeamID`!',
          },
        ],
        correctOptions: ['A', 'C'],
        triggerHint: 'Audit `GROUP BY` legality first, then inspect the `JOIN ON` column names closely!',
        intuitiveSolution: [
          '**Step 1 · Build a 3-Row Test Table With Disjoint `EmpID` and `TeamID` Values:**\nPick `Employee(EmpID, TeamID) = {(101, 1), (102, 1), (103, 2)}` so `EmpID` and `TeamID` never accidentally overlap.\nThe exact target result `(EmpID, TeamSize)` is:\n$$\\{(101, 2),\\; (102, 2),\\; (103, 1)\\} \\qquad \\text{(Eq. 1)}$$',
          '**Step 2 · Trace Option (A) Through SQL Execution Order (`FROM/JOIN → GROUP BY → SELECT`):**\n```sql\nSELECT E1.EmpID, COUNT(*) AS TeamSize\nFROM Employee E1\nJOIN Employee E2\n  ON E1.TeamID = E2.TeamID\nGROUP BY E1.EmpID;\n```\n- **1. `FROM/JOIN` (`E1.TeamID = E2.TeamID`):** pairs every employee `E1` with every teammate `E2` (including themselves), yielding $5$ rows: `(101,1|101,1)`, `(101,1|102,1)`, `(102,1|101,1)`, `(102,1|102,1)`, `(103,2|103,2)`.\n- **2. `GROUP BY E1.EmpID`:** forms groups `101` ($2$ rows), `102` ($2$ rows), `103` ($1$ row).\n- **3. `SELECT E1.EmpID, COUNT(*)`:** `E1.EmpID` IS in `GROUP BY` (100% legal SQL!), producing `{(101, 2), (102, 2), (103, 1)}` $\\implies$ **Option A is TRUE**.',
          '**Step 3 · Audit Option (B) — `GROUP BY` Legality Violation:**\n```sql\nSELECT EmpID, COUNT(*) AS TeamSize\nFROM Employee\nGROUP BY TeamID;\n```\n- Under standard SQL, every unaggregated column in `SELECT` MUST appear in `GROUP BY` (or be functionally determined by it).\n- Grouping by `TeamID = 1` collapses both `EmpID = 101` and `EmpID = 102` into ONE single group, leaving `EmpID` ambiguous $\\implies$ **invalid SQL** (**Option B is FALSE**).',
          '**Step 4 · Trace Options (C) and (D) on Our Test Table:**\n- **Option (C) — Correlated Scalar Subquery:** For each outer row `E1`, SQL re-runs `SELECT COUNT(*) FROM Employee E2 WHERE E2.TeamID = E1.TeamID`:\n  - `E1 = (101, 1)` $\\to$ counts `{(101,1), (102,1)} = 2` $\\implies (101, 2)$\n  - `E1 = (102, 1)` $\\to$ counts `{(101,1), (102,1)} = 2` $\\implies (102, 2)$\n  - `E1 = (103, 2)` $\\to$ counts `{(103,2)} = 1` $\\implies (103, 1)$\n  Exact match! **Option C is TRUE**.\n- **Option (D) — Wrong Join Column Trap:** Derived table `T` correctly computes `{(TeamID=1, TeamSize=2), (TeamID=2, TeamSize=1)}`, **but** the outer join writes `ON E.EmpID = T.TeamID` instead of `ON E.TeamID = T.TeamID`! On our disjoint IDs (`101,102,103` vs `1,2`), it returns **0 rows**! **Option D is FALSE**.\nFinal selection: **A, C**.',
        ],
        howToThink: [
          'Always test multi-query SQL MSQs on a 3-row table whose `ID` columns live in **disjoint number ranges** (e.g., `EmpID = 101..103`, `TeamID = 1..2`) — that instantly exposes swapped join-key bugs like `E.EmpID = T.TeamID`!',
          'Audit `GROUP BY` legality BEFORE tracing values: every non-aggregated expression in `SELECT` must be in `GROUP BY` (or functionally determined by it).',
          'Remember the two valid SQL patterns to attach a group aggregate back onto every individual row: (1) self-join on the group key + `GROUP BY PK`, or (2) correlated scalar subquery (or derived-table join on the *matching* group key).',
          '**Timed-Exam Shortcut:** Spot ungrouped `EmpID` in (B) (instant kill) and `E.EmpID = T.TeamID` typo in (D) (instant kill); confirm self-join (A) and correlated count (C) $\\implies$ **A, C**.',
        ],
        directShortcutUsed: 'Self-join + `GROUP BY EmpID` (A) and correlated scalar subquery (C) are valid.',
      },
      {
        id: 'm12-c4-q4',
        tier: 'pyq',
        sourceLabel: 'GATE DA 2026 · Q.60 Pattern',
        year: 2026,
        marks: 2,
        type: 'NAT',
        stem: 'Consider `Account(AccID, Balance) = {(A1, 100), (A2, 300), (A3, 300), (A4, 500), (A5, 800)}`. How many rows are returned by:\n```sql\nSELECT A1.AccID\nFROM Account A1\nWHERE (\n  SELECT COUNT(*)\n  FROM Account A2\n  WHERE A2.Balance > A1.Balance\n) >= (\n  SELECT COUNT(*)\n  FROM Account A3\n  WHERE A3.Balance < A1.Balance\n);\n```',
        natAnswer: { min: 3, max: 3, exactDisplay: '3' },
        triggerHint: 'Compare `(strictly larger) >= (strictly smaller)` on the sorted list `[100, 300, 300, 500, 800]`.',
        intuitiveSolution: [
          '**Step 1 · Decode Both Correlated Subqueries Into Formal Rank Counts:**\nFor each outer tuple `A1` with balance $b = \\text{A1.Balance}$, SQL re-evaluates BOTH correlated subqueries across all $5$ rows of `Account`:\n- Left subquery count:\n$$G(b) = \\big|\\{r \\in \\text{Account} \\mid r.\\text{Balance} > b\\}\\big| \\quad (\\text{strictly greater than } b)$$\n- Right subquery count:\n$$L(b) = \\big|\\{r \\in \\text{Account} \\mid r.\\text{Balance} < b\\}\\big| \\quad (\\text{strictly smaller than } b)$$\nOuter row `A1` passes the `WHERE` predicate iff:\n$$G(b) \\ge L(b) \\qquad \\text{(Eq. 1)}$$\n*(Key detail: because both comparisons use strict `>` and `<`, tied rows equal to $b$ are counted in NEITHER $G(b)$ nor $L(b)$!)*',
          '**Step 2 · Sort the Balances & Trace Every Single Outer Row `A1`:**\nSorted balances: `[100, 300, 300, 500, 800]`.\n- **`A1 (b = 100)`:** strictly greater $= \\{300, 300, 500, 800\\} \\implies G(100) = 4$; strictly smaller $= \\emptyset \\implies L(100) = 0$. Check $4 \\ge 0$ $\\implies$ **TRUE** $\\checkmark$\n- **`A2 (b = 300)`:** strictly greater $= \\{500, 800\\} \\implies G(300) = 2$; strictly smaller $= \\{100\\} \\implies L(300) = 1$ *(tie `A3 = 300` is excluded from both!)*. Check $2 \\ge 1$ $\\implies$ **TRUE** $\\checkmark$\n- **`A3 (b = 300)`:** same balance $b = 300 \\implies G(300) = 2,\\; L(300) = 1$. Check $2 \\ge 1$ $\\implies$ **TRUE** $\\checkmark$\n- **`A4 (b = 500)`:** strictly greater $= \\{800\\} \\implies G(500) = 1$; strictly smaller $= \\{100, 300, 300\\} \\implies L(500) = 3$. Check $1 \\ge 3$ $\\implies$ **FALSE**\n- **`A5 (b = 800)`:** strictly greater $= \\emptyset \\implies G(800) = 0$; strictly smaller $= \\{100, 300, 300, 500\\} \\implies L(800) = 4$. Check $0 \\ge 4$ $\\implies$ **FALSE**',
          '**Step 3 · Final Row Count:**\nThe surviving rows are `A1`, `A2`, and `A3` (both tied `300` rows pass!) $\\implies \\mathbf{3}$ rows.',
        ],
        howToThink: [
          'Sort the target column (`[100, 300, 300, 500, 800]`) on scratch paper FIRST — every correlated `COUNT(*)` comparison on `<` or `>` becomes a simple left-vs-right visual count on the sorted list!',
          'Translate the correlated `WHERE` condition into an explicit per-row loop: fix outer row `A1`, scan all $n$ rows of `A2` and `A3`, and evaluate $G(b) \\ge L(b)$ row by row.',
          'Check two classic GATE traps on rank subqueries: (1) **ties** (`300` appears twice, so neither `>` nor `<` counts the sibling tie, and BOTH tied rows get tested independently), and (2) `COUNT(*)` vs. `COUNT(DISTINCT Balance)` (here `COUNT(*)` counts duplicate rows individually, so `A4` has $L(500) = 3$, not $2$!).',
          '**Timed-Exam Shortcut:** $G(b) \\ge L(b)$ selects every row at or below the median balance! On `[100, 300, 300, 500, 800]`, the median is `300`, and all $3$ rows $\\le 300$ (`A1, A2, A3`) survive $\\implies \\mathbf{3}$.',
        ],
        directShortcutUsed: 'Sorted rank check: `100` (4>=0), `300` x2 (2>=1) $\\implies 3$.',
      },
      {
        id: 'm12-c4-q5',
        tier: 'tricky',
        sourceLabel: 'IITM-Style Tricky · NOT IN (NULL) vs NOT EXISTS',
        marks: 2,
        type: 'NAT',
        stem: 'Consider single-column tables `P(x) = {(1), (2), (3), (4)}` and `Q(y) = {(2), (NULL)}`. Let $n_1$ be the row count returned by Query 1:\n```sql\nSELECT x\nFROM P\nWHERE x NOT IN (\n  SELECT y\n  FROM Q\n);\n```\nand $n_2$ be the row count returned by Query 2:\n```sql\nSELECT x\nFROM P\nWHERE NOT EXISTS (\n  SELECT *\n  FROM Q\n  WHERE Q.y = P.x\n);\n```\nCompute $n_1 + 10 \\cdot n_2$.',
        natAnswer: { min: 30, max: 30, exactDisplay: '30' },
        triggerHint: '`Q` contains `NULL`! Expand `x NOT IN (2, NULL)` using 3-valued logic.',
        intuitiveSolution: [
          'For $n_1$: `x NOT IN (2, NULL)` means `(x <> 2) AND (x <> NULL)`. Since `x <> NULL` is always `UNKNOWN`, the conjunction is either `FALSE` (at `x=2`) or `UNKNOWN` (at `x=1,3,4`). Zero rows evaluate to `TRUE` $\\implies n_1 = 0$.',
          'For $n_2$: `Q.y = P.x` matches a row ONLY when `P.x = 2` (since `NULL = P.x` is `UNKNOWN`, returning 0 rows from the inner query). Thus `NOT EXISTS` is `TRUE` for `1, 3, 4` $\\implies n_2 = 3$.',
          '$n_1 + 10 \\cdot n_2 = 0 + 10(3) = 30$.',
        ],
        directShortcutUsed: '`NOT IN (NULL)` $= 0$ rows; `NOT EXISTS` $= 3$ rows $\\implies 0 + 30 = 30$.',
      },
      {
        id: 'm12-c4-q6',
        tier: 'tricky',
        sourceLabel: 'IITM-Style Tricky · SQL 3VL & Subquery Edge Cases',
        marks: 2,
        type: 'MSQ',
        stem: 'Which of the following SQL statements are ALWAYS true in standard SQL?',
        options: [
          {
            id: 'A',
            text: 'If `S` is empty, the query below returns all rows of `R`:\n```sql\nSELECT *\nFROM R\nWHERE R.a > ALL (\n  SELECT S.b\n  FROM S\n);\n```',
            whyTrueOrFalse: 'True: `x > ALL(∅)` is vacuously `TRUE` for every row in `R`.',
          },
          {
            id: 'B',
            text: 'If `S` is empty, the query below returns all rows of `R`:\n```sql\nSELECT *\nFROM R\nWHERE R.a > (\n  SELECT MAX(S.b)\n  FROM S\n);\n```',
            whyTrueOrFalse: 'False: `MAX` on an empty set returns `NULL`, and `R.a > NULL` evaluates to `UNKNOWN`, returning **0 rows**!',
          },
          {
            id: 'C',
            text: 'In the query below, all rows with `dept IS NULL` are placed into a single `NULL` group:\n```sql\nSELECT dept, COUNT(*)\nFROM Emp\nGROUP BY dept;\n```',
            whyTrueOrFalse: 'True: SQL `GROUP BY` and `DISTINCT` treat all `NULL`s as equal for grouping.',
          },
          {
            id: 'D',
            text: '`SELECT COUNT(col) FROM T` returns `NULL` when every value of `col` in `T` is `NULL`.',
            whyTrueOrFalse: 'False: `SUM/AVG/MIN/MAX` return `NULL` on all-NULL input, whereas `COUNT(col)` returns `0`.',
          },
        ],
        correctOptions: ['A', 'C'],
        triggerHint: 'Test empty-set `ALL` vs `MAX`, `GROUP BY NULL`, and `COUNT(all-NULL)`.',
        intuitiveSolution: [
          'A is TRUE by vacuous truth of `> ALL(∅)`.',
          'B is FALSE because `MAX(∅) = NULL`, making `R.a > NULL` equal `UNKNOWN` (0 rows).',
          'C is TRUE: SQL groups all `NULL`s together in `GROUP BY` and `DISTINCT`.',
          'D is FALSE: `COUNT(col)` returns `0`, never `NULL`.',
        ],
        directShortcutUsed: '`> ALL(∅) = TRUE`, `MAX(∅) = NULL`, `COUNT(all-NULL) = 0`, `GROUP BY` merges `NULL`s.',
      },
    ],
  },
]
