# SQL and schema: the 3-days-before sheet

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

**Contents:** [Must-know checklist](#must-know-checklist) · [Schema design method (memorize the ritual)](#schema-design-method-memorize-the-ritual) · [ERP drills (30 min each, timed, defended aloud)](#erp-drills-30-min-each-timed-defended-aloud) · [Multi-tenancy](#multi-tenancy) · [P1 / P2](#p1--p2) · [Daily drill format](#daily-drill-format)

> 🇧🇩 **সহজ বাংলায়:** এটা শেখার file নয়, ঝালাইয়ের পাতা। শেখার জন্য [topics/sql.md](topics/sql.md) আর [topics/schema-design.md](topics/schema-design.md)। Interview-এর ৩ দিন আগে এই তালিকা ধরে মুখে বলো, যেটা আটকায় শুধু সেটা খুলে দেখো।

**Use this sheet 3 days before an interview.** Say each line aloud. Open the topic file only for a line you cannot say. To learn the material the first time, use [SQL](topics/sql.md) and [schema design](topics/schema-design.md).

## Must-know checklist

> 🇧🇩 সহজ বাংলায়: SQL-এর যা যা না জানলেই নয়, এক তালিকায়। প্রতিটা না দেখে লিখতে/বলতে পারলে টিক।

### Querying
- [ ] Execution order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
- [ ] WHERE (row filter, pre-aggregation) vs HAVING (group filter, post-aggregation)
- [ ] NULL semantics: `IS NULL` (never `= NULL`), COUNT(*) vs COUNT(col), `NOT IN` + NULL trap (returns no rows: use NOT EXISTS), COALESCE/NULLIF
- [ ] DISTINCT cost; conditional aggregation `SUM(CASE WHEN … THEN amount ELSE 0 END)` for pivot-style ERP reports
- [ ] UNION (dedupes; output order not guaranteed, add ORDER BY) vs UNION ALL (keeps duplicates, faster); INTERSECT/EXCEPT
- [ ] Pagination: LIMIT/OFFSET degrades on deep pages; keyset/cursor (`WHERE (created_at, id) < (?, ?) ORDER BY … LIMIT n`) stays fast

### Joins (say the Venn, watch row multiplication)
- [ ] INNER: matches only. LEFT: all left rows, NULLs where no match. RIGHT: mirror. FULL OUTER: all both sides. CROSS: cartesian. SELF: same table twice (employee→manager).
- [ ] Anti-join: "customers with no orders" = LEFT JOIN … WHERE o.id IS NULL, or NOT EXISTS
- [ ] Semi-join: EXISTS vs IN (EXISTS stops at first match; IN + NULL trap)
- [ ] ON vs WHERE trap: filtering the right table in WHERE turns LEFT JOIN into INNER JOIN; put the condition in ON to keep unmatched left rows
- [ ] Row multiplication: joining orders→items multiplies order totals; aggregate in a subquery/CTE first, then join

### Aggregation, subqueries, CTEs, windows
- [ ] GROUP BY with aggregates; every non-aggregated SELECT column must be grouped (or functionally dependent on PK)
- [ ] Scalar / correlated subqueries; EXISTS subqueries
- [ ] CTEs for readability; recursive CTE for org tree / category tree / BOM
- [ ] Window functions (senior separator): ROW_NUMBER vs RANK vs DENSE_RANK, PARTITION BY, LAG/LEAD, running total `SUM(x) OVER (ORDER BY d)`, moving average, nth-highest-per-group, latest-row-per-group dedupe

### Keys, constraints, normalization
- [ ] PK: surrogate vs natural; UUID (distributed-friendly, index-unfriendly if random) vs bigint identity (compact, sequential)
- [ ] FK + ON DELETE/UPDATE actions (RESTRICT/CASCADE/SET NULL): choose deliberately
- [ ] UNIQUE incl. composite and partial (`WHERE deleted_at IS NULL`); CHECK; NOT NULL; defaults
- [ ] DELETE (row-wise, triggers fire) vs TRUNCATE (fast; MySQL resets auto-increment, PostgreSQL only with RESTART IDENTITY) vs DROP (schema gone)
- [ ] 1NF atomic values → 2NF no partial-key dependency → 3NF no transitive dependency; anomalies each prevents
- [ ] Denormalize only for measured read pain: reporting tables, materialized views, cached counters with a reconciliation job. Default 3NF.

### Indexes
- [ ] B-tree: balanced, O(log n) lookup, range scans in order; every index taxes writes + storage
- [ ] Clustered (MySQL InnoDB: PK = row storage) vs Postgres heap + index pointers
- [ ] Composite order: equality columns first, then range/order column; leftmost-prefix rule
- [ ] Covering index / INCLUDE: answer from index alone (index-only scan)
- [ ] Partial index (hot subset), expression index (`lower(email)`), GIN for JSONB/full-text/trigram
- [ ] Index ignored when: function on column, low selectivity, implicit type cast, leading-wildcard LIKE
- [ ] Postgres does **not** auto-index FK columns: add them; MySQL InnoDB does

### Optimization method (recite this)
1. Reproduce with realistic data volume.
2. `EXPLAIN (ANALYZE, BUFFERS)`: seq vs index/bitmap scan, estimated vs actual rows (big gap = stale stats → ANALYZE), sort/hash nodes, heap fetches.
3. Fix in order: missing index → rewrite (avoid N+1, select only needed columns, sargable predicates) → stats → cache/pool.
4. Re-measure. Never guess-fix.
- [ ] pg_stat_statements / slow-query log to find the real top offenders; PgBouncer for connection pooling

### Transactions & concurrency
- [ ] ACID; isolation levels: Read Uncommitted → Read Committed (Postgres default, MVCC) → Repeatable Read (MySQL InnoDB default) → Serializable
- [ ] Dirty read / non-repeatable read / phantom: which level prevents which
- [ ] Optimistic locking (version column, retry on conflict) vs pessimistic (`SELECT … FOR UPDATE`)
- [ ] Deadlocks: consistent lock order, short transactions, retry with backoff
- [ ] Oversell prevention: atomic `UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?` + check affected rows; or FOR UPDATE; or version column
- [ ] Idempotency: unique constraint on (tenant, idempotency_key) beats application-level checks; database constraints are the last line of defence (double-booking, double-charge)

## Schema design method (memorize the ritual)

> 🇧🇩 সহজ বাংলায়: Schema বানানোর নির্দিষ্ট order: আগে access pattern, তারপর entity, সম্পর্ক, key/index, constraint। এই order মুখস্থ রাখো, live design-এ এটাই বাঁচাবে।

1. **Access patterns first**: top 3–5 reads/writes, frequency, latency need, who runs them.
2. **Entities**: identity, lifecycle (created → approved → posted → cancelled), ownership.
3. **Relationships/cardinality**: 1:1, 1:N, N:N via junction table; attributes on the relationship live on the junction (quantity/price on order_item, not on order or product).
4. **Keys/constraints**: PKs, FKs, unique rules that encode business invariants, CHECKs (money as DECIMAL, never float; debit = credit).
5. **Indexes per access pattern**: tenant/branch/company scoping first where relevant.
6. **Audit/history**: created_by/at, updated_by/at, soft delete, status history table, audit log for money/permission changes.
7. **Migration/evolution**: expand-contract, concurrent index creation, backfill in batches.

Interview line: *"Access patterns first, then entities and relationships, keys and constraints to encode invariants, indexes per query pattern, audit trail, then migration safety."*

## ERP drills (30 min each, timed, defended aloud)

> 🇧🇩 সহজ বাংলায়: ERP-র schema ৩০ মিনিটে, timer দিয়ে, মুখে যুক্তি বলতে বলতে। RBAC, inventory, accounting, payroll, approval।

- [ ] RBAC: users, roles, permissions, role_permissions, user_roles (+ branch scoping)
- [ ] Tenant/company/branch hierarchy with data isolation on every table
- [ ] Products/SKU, categories (recursive), units, price lists
- [ ] Inventory: stock **movements ledger** (in/out/adjustment with reference) beats a quantity column: audit + reconciliation; current stock = derived/cached
- [ ] Purchase/sales orders + items, status workflow + history, partial delivery/invoicing
- [ ] Invoices/payments, partial payments, due tracking, payment allocation
- [ ] Double-entry accounting: accounts (chart), journal entries + lines, debit = credit constraint, period closing
- [ ] HR: employees, attendance, leave, payroll runs + payslip lines, salary components
- [ ] Approval workflow: request, approver chain, status + history, delegation
- [ ] Audit log, document attachments, Excel/CSV import staging + validation errors

## Multi-tenancy

> 🇧🇩 সহজ বাংলায়: এক সিস্টেমে অনেক কোম্পানি, ডেটা মিশবে না। tenant_id, RLS, আর এক tenant অন্যের ডেটা দেখে ফেললে কী হবে।

- [ ] Shared schema + tenant_id: default for many small tenants; cheapest, needs discipline
- [ ] Schema-per-tenant / DB-per-tenant: stronger isolation, costlier ops, for few large/regulated tenants
- [ ] tenant_id leads PKs/indexes; composite FKs (tenant_id, id) so cross-tenant references are impossible at DB level
- [ ] Postgres RLS: ENABLE + FORCE, policy on current_setting, app role NOBYPASSRLS, SET LOCAL per transaction, PgBouncer transaction-mode caution
- [ ] Tenant identity comes from the auth token/session: never from request body
- [ ] Cross-tenant admin path, noisy-neighbour limits, per-tenant backup/restore/export
- [ ] Tests: cross-tenant access must fail: write them explicitly

## P1 / P2

> 🇧🇩 সহজ বাংলায়: জানা উচিত আর জানলে ভালো বিষয়গুলো। P0 শেষ না হলে এখানে সময় নয়।

- [ ] P1: partitioning, read replicas + replication lag (read-your-writes problem), sharding keys, JSONB vs columns, full-text search, large-table migrations, backup/PITR, MySQL vs Postgres differences
- [ ] P2: CDC, materialized view refresh strategies, pgvector HNSW/IVFFlat for RAG

## Daily drill format

> 🇧🇩 সহজ বাংলায়: প্রতিদিনের SQL drill-এর ধরন: timer, না দেখে লেখা, তারপর মেলানো, ভুল notebook-এ।

10 queries, timer on, no reference: 2 joins (one anti-join), 1 self-join, 2 GROUP BY/HAVING reports, 2 window (nth-per-group, running total), 1 recursive CTE, 1 dedupe, 1 conditional-aggregation pivot. Then check, log misses, Anki the pattern: not the answer.

---

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
