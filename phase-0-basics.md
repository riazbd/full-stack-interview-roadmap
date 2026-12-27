# Phase 0 — Basics Repair (Days 1–14)

Goal: pass the MCQ/written gate and stop blanking on fundamentals. Everything here is **P0**. Drill daily, timed, spoken aloud. Deep material: [sql-and-schema.md](sql-and-schema.md), [question-bank.md](question-bank.md).

## SQL fluency (daily, heaviest weight)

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

- [ ] 4 pillars with own-code example each; composition > inheritance
- [ ] SOLID: each principle + a violation example (Square/Rectangle for LSP)
- [ ] Patterns: Strategy, Observer, Factory, Singleton (+critique), Decorator, Adapter, Repository, Dependency Injection — name problem → pattern → trade-off

## JavaScript output prediction (MCQ + live)

- [ ] var/let/const + TDZ, closures (loop capture 3,3,3), scope/hoisting
- [ ] `this` 4 rules + arrow lexical; prototypes/class sugar; == vs ===, coercion traps
- [ ] Event loop: micro vs macro task order prediction (classic 1,4,3,2)
- [ ] Promises/async-await error handling; Promise.all/allSettled/race
- [ ] Implement from scratch: debounce, throttle, deepClone, curry, Promise.all, EventEmitter

## DSA basics

- [ ] Big-O fluency (say it for every solution)
- [ ] Arrays/hashing, two pointers, sliding window, prefix sum, binary search, stack
- [ ] Hash map internals: collisions, resizing; array vs linked list
- [ ] 2 problems/day, pattern-first (Blind 75 / NeetCode 150 / Grind 75 lists)

## OS / networking / HTTP

- [ ] Process vs thread, concurrency vs parallelism, race/deadlock, stack vs heap
- [ ] TCP vs UDP; HTTP/1.1 vs 2 vs 3; HTTPS/TLS handshake outline; DNS
- [ ] "What happens when you type a URL" — full walkthrough aloud
- [ ] Ports, load balancer L4 vs L7, reverse proxy
- [ ] Git: merge vs rebase, conflict resolution, cherry-pick, revert vs reset

## Project dossier v1

- [ ] 2-minute pitch for each flagship project, recorded (see [project-defence.md](project-defence.md))
- [ ] Architecture diagram drawn from memory in <2 min
- [ ] Metrics blanks listed — fill with real numbers only

## Systems to start

- [ ] Anki deck started (own cards; SQL + JS output cards first)
- [ ] Mistake notebook started — every miss gets an entry + Anki card
- [ ] 1 mock interview done (peer, friend, or recorded solo with question bank)

## Exit test (all timed, no reference)

- [ ] 20 mixed MCQ (OOP/SQL/OS/JS output) ≥80%
- [ ] 10 SQL queries written cold: join, anti-join, self-join, GROUP BY+HAVING, window nth-per-group, running total, latest-per-group, duplicates, conditional aggregation, recursive CTE
- [ ] 2-minute project pitch recorded and reviewed
- [ ] Small build done: SQL report pack on an ERP-like schema, explainable aloud
