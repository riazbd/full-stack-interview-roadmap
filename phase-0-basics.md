# Phase 0 — Basics Repair (Days 1–14)

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

Goal: pass the MCQ/written gate. Everything here is **P0**. Drill daily, timed, spoken aloud. Deep material: [sql-and-schema.md](sql-and-schema.md), [question-bank.md](question-bank.md).

## SQL fluency (daily, heaviest weight)

> 🇧🇩 সহজ বাংলায়: প্রতিদিন SQL, সবচেয়ে বেশি ওজন এখানেই। Join, GROUP BY, window function না দেখে লিখতে পারা পর্যন্ত অনুশীলন। ঢাকার MCQ gate আর technical round দুটোতেই এটা আসে।

- [ ] Query execution order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT; WHERE vs HAVING; DISTINCT
- [ ] NULL semantics: IS NULL, COUNT(*) vs COUNT(col), NOT IN + NULL trap, COALESCE/NULLIF
- [ ] Joins with Venn + row-multiplication awareness: INNER, LEFT, RIGHT, FULL OUTER, CROSS, SELF (manager hierarchy)
- [ ] Anti-join (LEFT JOIN … IS NULL / NOT EXISTS), semi-join (EXISTS vs IN), multi-condition joins
- [ ] Filtering in ON vs WHERE for LEFT JOIN (classic trap)
- [ ] Aggregates/GROUP BY, conditional aggregation SUM(CASE…), sales-by-month/branch report
- [ ] Subqueries: scalar, correlated, EXISTS; CTEs, recursive CTE (org tree / category tree)
- [ ] Window basics: ROW_NUMBER/RANK/DENSE_RANK, PARTITION BY, LAG/LEAD, running total, nth-highest-per-group, latest row per group
- [ ] UNION vs UNION ALL, CASE, string/date functions, LIMIT/OFFSET vs keyset pagination
- [ ] Keys/constraints: PK (UUID vs bigint), FK + ON DELETE/UPDATE, UNIQUE (composite, partial), CHECK, NOT NULL; DELETE vs TRUNCATE vs DROP
- [ ] Normalization 1NF–3NF + anomalies; when to denormalize (measured read pain only)

Drills: SQLZoo → PgExercises → LeetCode SQL 50 style sets (see [resources.md](resources.md)). 10 queries/day timed, no reference, then check.

## OOP / SOLID / patterns (MCQ gate)

> 🇧🇩 সহজ বাংলায়: সংজ্ঞা মুখস্থ নয়, নিজের কোডের উদাহরণসহ বলতে পারা। SOLID-এর প্রতিটা নিয়ম আর তার ভাঙা উদাহরণ, চেনা pattern গুলো কোন সমস্যায় লাগে।

- [ ] 4 pillars with own-code example each; composition > inheritance
- [ ] SOLID: each principle + a violation example (Square/Rectangle for LSP)
- [ ] Patterns: Strategy, Observer, Factory, Singleton (+critique), Decorator, Adapter, Repository, Dependency Injection — name problem → pattern → trade-off

## JavaScript output prediction (MCQ + live)

> 🇧🇩 সহজ বাংলায়: কোড চালালে কী ছাপবে, না চালিয়ে বলতে পারা। Closure, event loop, this, Promise: এই চার জায়গা থেকেই বেশিরভাগ প্রশ্ন আসে।

- [ ] var/let/const + TDZ, closures (loop capture 3,3,3), scope/hoisting
- [ ] `this` 4 rules + arrow lexical; prototypes/class sugar; == vs ===, coercion traps
- [ ] Event loop: micro vs macro task order prediction (classic 1,4,3,2)
- [ ] Promises/async-await error handling; Promise.all/allSettled/race
- [ ] Implement from scratch: debounce, throttle, deepClone, curry, Promise.all, EventEmitter

## DSA basics

> 🇧🇩 সহজ বাংলায়: আগে pattern চেনা, তারপর কোড। প্রতিটা সমাধানে Big-O মুখে বলবে। দিনে ২টা problem, তালিকা ধরে।

- [ ] Big-O fluency (say it for every solution)
- [ ] Arrays/hashing, two pointers, sliding window, prefix sum, binary search, stack
- [ ] Hash map internals: collisions, resizing; array vs linked list
- [ ] 2 problems/day, pattern-first (Blind 75 / NeetCode 150 / Grind 75 lists)

## OS / networking / HTTP

> 🇧🇩 সহজ বাংলায়: কম্পিউটার আর নেটওয়ার্কের ভিত্তি: process/thread, TCP/UDP, DNS, HTTPS। 'URL লিখলে কী হয়' পুরোটা মুখে বলতে পারা চাই।

- [ ] Process vs thread, concurrency vs parallelism, race/deadlock, stack vs heap
- [ ] TCP vs UDP; HTTP/1.1 vs 2 vs 3; HTTPS/TLS handshake outline; DNS
- [ ] "What happens when you type a URL" — full walkthrough aloud
- [ ] Ports, load balancer L4 vs L7, reverse proxy
- [ ] Git: merge vs rebase, conflict resolution, cherry-pick, revert vs reset

## Project dossier v1

> 🇧🇩 সহজ বাংলায়: নিজের দুটো প্রধান project-এর ২ মিনিটের বর্ণনা রেকর্ড করে শোনো। Architecture-এর ছবি না দেখে ২ মিনিটে আঁকতে পারা। সংখ্যা শুধু আসলগুলো।

- [ ] 2-minute pitch for each flagship project, recorded (see [project-defence.md](project-defence.md))
- [ ] Architecture diagram drawn from memory in <2 min
- [ ] Metrics blanks listed — fill with real numbers only

## Systems to start

> 🇧🇩 সহজ বাংলায়: Anki deck আর mistake notebook আজই শুরু। ভুল হলেই notebook-এ লেখা আর card বানানো। একটা mock interview এই phase-এই।

- [ ] Anki deck started (own cards; SQL + JS output cards first)
- [ ] Mistake notebook started — every miss gets an entry + Anki card
- [ ] 1 mock interview done (peer, friend, or recorded solo with question bank)

## Exit test (all timed, no reference)

> 🇧🇩 সহজ বাংলায়: Timer দিয়ে, না দেখে। ২০টা MCQ-তে ৮০%+, ১০টা SQL query খালি হাতে, ২ মিনিটের pitch রেকর্ড করা। এটা পাশ না হলে পরের phase নয়।

- [ ] 20 mixed MCQ (OOP/SQL/OS/JS output) ≥80%
- [ ] 10 SQL queries written cold: join, anti-join, self-join, GROUP BY+HAVING, window nth-per-group, running total, latest-per-group, duplicates, conditional aggregation, recursive CTE
- [ ] 2-minute project pitch recorded and reviewed
- [ ] Small build done: SQL report pack on an ERP-like schema, explainable aloud

---

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
