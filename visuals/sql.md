# 🍳 SQL — Visual Memory Sheet
🏠 **Memory Palace: THE KITCHEN** — you are the cook. Tables = ingredient trays, query = recipe, DB = head chef who chooses *how* to cook. Walk: door → stove pipeline → wedding trays (joins) → blender (GROUP BY) → window counter → spice rack (indexes) → locked fridge (transactions).
> Legend: 🟣 metaphor scene | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line (say aloud) | 🔢 number hook | 🏠 memory-palace room

## 👁️ ONE GLANCE — whole SQL on one kitchen wall
```
┌──────────────────────────── THE KITCHEN ────────────────────────────┐
│ DOOR      STOVE PIPELINE        WEDDING TRAYS      BLENDER          │
│ trays →   FROM→WHERE→GROUP→     JOIN = match       GROUP BY: many   │
│ tables    HAVING→SELECT→        guests to chairs   rows → 1 scoop   │
│           ORDER→LIMIT           no match? NULL     HAVING = taste   │
│ WINDOW COUNTER   SPICE RACK        LOCKED FRIDGE    EMPTY PLATE    │
│ window fn:       index = sorted    transaction =    NULL = unknown │
│ rows stay,       labels, B-tree    all-or-nothing   ≠0 ≠'' ≠false  │
│ extra column     log steps         ACID             NOT IN = poison│
└──────────────────────────────────────────────────────────────────────┘
```
| Kitchen object | SQL | One-line truth |
|---|---|---|
| 🍳 Recipe order ≠ cooking order | Execution order | Written SELECT-first, runs FROM-first |
| 👰 Wedding guest↔chair | JOIN | Type = what happens to unmatched |
| 🥤 Blender | GROUP BY + aggregates | Many rows → 1 row per group |
| 🪟 Window counter | Window functions | Rows stay, neighbour info added |
| 📦 Nested tiffin box | Subquery / CTE | Query inside query / named steps |
| 🍽️ Empty plate | NULL | Unknown — comparisons never TRUE |
| 🔑 Labelled jar | PK / FK / constraints | DB refuses bad data forever |
| 🌶️ Spice rack index | B-tree index | Sorted → log steps; writes pay rent |
| 🔒 Locked fridge | Transaction + isolation | All-or-nothing, races controlled |
| 📄 Menu pages | Pagination | OFFSET counts & discards; keyset jumps |

## 🗺️ HERO MAP — one query's journey through the kitchen
```mermaid
flowchart LR
    A["FROM and JOIN<br/>bring trays"] --> B["WHERE<br/>throw bad pieces"]
    B --> C["GROUP BY<br/>one pot per branch"]
    C --> D["HAVING<br/>taste the pot"]
    D --> E["SELECT<br/>plate it, name alias"]
    E --> F["DISTINCT<br/>remove twin plates"]
    F --> G["ORDER BY<br/>line up plates"]
    G --> H["LIMIT<br/>serve first N"]
    I["Window functions<br/>peek at neighbours"] -.-> E
    J["Index<br/>spice rack shortcut"] -.-> A
    K["Transaction<br/>locked fridge"] -.-> A
```

## 1️⃣ 🚰 Execution pipeline — the stove line (memorize this picture)
```
WRITTEN:   SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT   ✍️ paper order
RUNS:  ①FROM/JOIN → ②WHERE → ③GROUP BY → ④HAVING → ⑤SELECT → ⑥DISTINCT → ⑦ORDER BY → ⑧LIMIT
       └ bring trays ┘ └raw filter┘ └make pots┘ └taste pot┘ └plate+alias born┘      └alias OK┘
```
🔢 **Hook: "F-W-G-H-S-D-O-L" = "Fridge → Wash → Group pots → Have a taste → Serve → Dedup → Order line → Limit servings"**
| Station | 🟣 Scene | Rule you can see |
|---|---|---|
| ① FROM/JOIN | 🛒 Bazaar bags dumped on counter | Rows exist from here |
| ② WHERE | 🧅 Throw rotten onions, one by one | Row filter, **before** grouping; no aggregates, no alias yet |
| ③ GROUP BY | 🍲 One pot per branch | Many rows → one pot |
| ④ HAVING | 👅 Taste whole pot: "salt > 5 lakh?" | Group filter; aggregates live here |
| ⑤ SELECT | 🍽️ Plating + nickname sticker `AS revenue` | **Alias is BORN here** → usable only after |
| ⑥ DISTINCT | 👯 Twin plates removed | Smell if hiding join duplicates |
| ⑦ ORDER BY | 📏 Plates lined by size | Alias works ✔ |
| ⑧ LIMIT | ✋ Serve first 5 only | Last step |

🔴 `WHERE revenue > 100000` → 💥 alias not born yet. 🔴 `WHERE SUM(total)>…` → 💥 no pot yet → use HAVING.
🟢 WHERE = everything non-aggregate (faster, fewer rows to group). HAVING = aggregate conditions only.
🔵 *"SQL executes FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT — aliases exist only from SELECT onwards."*
🔵 *"WHERE filters rows before grouping; HAVING filters groups after aggregation."*

## 2️⃣ 👰 JOINS — wedding guest list meets chair list (#1 topic)
🟣 Left tray = **guests**, right tray = **chairs with name-cards**. Join type = rule for a guest with **no chair** / chair with **no guest**.
```
customers (LEFT)            orders (RIGHT)
 id │ name                   id │ customer_id │ total
────┼──────                 ────┼─────────────┼──────
  1 │ Rahim                   10 │      1      │ 500
  2 │ Karim                   11 │      1      │ 300
  3 │ Selina   ← no order     12 │      9      │ 700  ← guest 9 not in list (orphan, if no FK)
```
```
        ╭───────────╮   ╭───────────╮
        │ customers │◐◑│  orders   │     ◐ = left-only   ● = matched   ◑ = right-only
        ╰───────────╯   ╰───────────╯
INNER      ░░░░  ●●  ░░░░   only matched pairs survive
LEFT       ◐◐◐   ●●  ░░░░   ALL guests; no chair → NULL chair
RIGHT      ░░░░  ●●  ◑◑◑   ALL chairs; swap sides → just use LEFT
FULL OUTER ◐◐◐   ●●  ◑◑◑   everybody; NULLs on the missing side
CROSS      every guest × every chair (3×3=9) — deliberate grid or disaster
ANTI       ◐◐◐   ░░  ░░░░   guests with NO chair (LEFT+IS NULL / NOT EXISTS)
SEMI       guests who HAVE ≥1 chair, shown ONCE (EXISTS)
```
**Actual result rows — see the NULLs:**
```
INNER JOIN →  Rahim│10│500    Rahim│11│300              (Selina GONE, order 12 GONE)
LEFT JOIN  →  Rahim│10│500    Rahim│11│300    Selina│NULL│NULL   ← empty chair kept
FULL OUTER →  Rahim│10│500    Rahim│11│300    Selina│NULL│NULL    NULL│12│700
ANTI       →  Selina                                      (never ordered → win-back campaign)
SEMI/EXISTS→  Rahim   (once! not twice)                   (has ≥1 order)
CROSS      →  Rahim│10  Rahim│11  Rahim│12  Karim│10 … Selina│12   (9 rows)
```
| Join | 🟣 Scene | 🟢 Use when | 🔴 Trap |
|---|---|---|---|
| INNER | 💍 Only couples dance | Matches only; FK guarantees match | Forgotten `ON` = CROSS 💥 10k×10k=100M |
| LEFT | 🪑 Every guest seated, empty chair = NULL | "All X, Y if exists"; zero-sales branch shows 0 | `COUNT(*)` counts NULL row =1 → use `COUNT(o.id)` |
| RIGHT | 🔄 Same wedding, mirrored | Almost never — swap + LEFT | Readability; MySQL has it, no FULL |
| FULL OUTER | 📋 Reconcile guest list vs chair list | ERP payments vs bank statement, orphans both sides | ≠ INNER+LEFT+RIGHT; matched rows once. MySQL: LEFT UNION RIGHT |
| CROSS | 🗓️ Every branch × 12 months grid | Fill missing months with 0; size×colour | One side must be tiny; comma-join `FROM a,b` hides it |
| SELF | 👔 Employee + manager, same tray twice | Hierarchy one level; earn-more-than-manager | Two aliases `e`,`m` or ambiguity 💥; CEO needs LEFT |
| ANTI | 🚪 Guests who never came | Never ordered / never sold / unpaid | `= NULL` never true → `IS NULL`; never `NOT IN` |
| SEMI (EXISTS) | ✅ Tick-mark, not photocopy | Has-any, each left row once | JOIN+DISTINCT = slower, hides intent |

### ⚠️ ON vs WHERE in LEFT JOIN — the branch that vanished
```
LEFT JOIN orders o ON o.branch_id=b.id AND o.status='paid'   ✔ filter chairs BEFORE seating
   → new branch, no paid orders → still seated, COUNT=0
LEFT JOIN orders o ON o.branch_id=b.id  WHERE o.status='paid' ✘ bouncer AFTER seating
   → NULL-status row thrown out → LEFT silently becomes INNER → branch GONE from report 😱
```
🔢 **Rule: right-table filter that must not kill left rows → ON. Left-table filter → WHERE.**
### 🐘 Row multiplication — one order, three photocopies
```
orders:  #10 total=1000 ──JOIN items──► #10│item A│1000   #10│item B│1000   #10│item C│1000
SUM(o.total) = 3000 💸 (real: 1000)   ← parent money counted per child row
FIX: pre-aggregate child in CTE/subquery → join 1:1 │ EXISTS │ SUM(i.qty*i.unit_price)
🔴 SUM(DISTINCT o.total) — two real orders of 1000 collapse to one. Subtler wrong.
🔴 items × payments (two 1:N children) multiply EACH OTHER — aggregate each separately first.
```
🟡 Multi-join: alias every table, qualify every column (`o.total`), check cardinality before SUM. 🟡 `A LEFT JOIN B JOIN C ON C.id=B.c_id` — INNER to C kills A rows where B was NULL.
🔵 *"LEFT JOIN keeps all left rows, NULLs where unmatched; right-table filters go in ON or it becomes INNER."*
🔵 *"Joining one-to-many multiplies parent rows, so I pre-aggregate the child or use EXISTS before summing parent amounts."*

## 3️⃣ 🥤 GROUP BY + aggregates — the blender
```
rows:  Dhaka 500 │ Dhaka 300 │ Khulna 700      GROUP BY branch ──►  Dhaka │ SUM=800 │ COUNT=2
       (3 raw rows)                                blender            Khulna│ SUM=700 │ COUNT=1
```
| Concept | 🟣 Scene | Rule |
|---|---|---|
| GROUP BY | 🍲 One pot per branch | Every SELECT col = grouped OR aggregated; group by **id** not name (two "Main Branch" merge!) |
| COUNT(*) | 🔢 Count plates incl. empty | Counts NULL-filled LEFT row → fake 1 |
| COUNT(col) | 🍽️ Count plates with food | Skips NULL → true 0 for zero-order customer ✔ |
| COUNT(DISTINCT col) | 👥 Unique faces | Unique customers; NOT a smell |
| SUM/AVG on empty | 🫙 Empty jar labelled NULL | COUNT→0 but SUM/AVG/MIN/MAX→**NULL**; wrap `COALESCE(SUM,0)` |
| AVG + NULL | 🧮 Missing ≠ zero | NULL excluded from numerator AND denominator; `AVG(COALESCE(x,0))` if missing=0 |
| SUM(CASE WHEN…) | 🧺 Sort bazaar into baskets in one pass | Pivot: paid/pending/cancelled columns; PG: `SUM(x) FILTER (WHERE…)`; ELSE 0 or COALESCE |
| DATE_TRUNC month | 📅 Tear calendar to month page | Never `EXTRACT(MONTH)` alone (Jan-25+Jan-26 merge); filter `>=start AND <next` (index-friendly) |
| Timezone | 🌙 1am Dhaka = yesterday UTC | Store UTC, report `AT TIME ZONE 'Asia/Dhaka'`; decide once |

🔵 *"COUNT(*) counts rows, COUNT(column) skips NULLs — that difference makes LEFT JOIN zeros real."*
🔵 *"Conditional aggregation pivots categories into columns in one pass."*

## 4️⃣ 🪟 Window functions — window counter (rows DON'T collapse)
```
GROUP BY:      5 rows ──blender──► 1 row        (faces lost)
WINDOW:        5 rows ──counter──► 5 rows + extra column each   (everyone stays, sees neighbours)
OVER (PARTITION BY branch   ORDER BY salary DESC)
       └─ separate counters per branch ─┘ └─ queue order inside ─┘
```
```
salary:        100      100      90       80        ← tie at top!
ROW_NUMBER:     1        2        3        4        unique, tie order arbitrary → add id tiebreaker
RANK:           1        1        3        4        🥇🥇🥉 competition: skips 2
DENSE_RANK:     1        1        2        3        no skip
🔢 Hook: ROW=serial number │ RANK=Olympic podium │ DENSE=class position list
```
| Pattern | 🟣 Scene | Code shape |
|---|---|---|
| Latest per group | 🏆 Newest order per customer | `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC)` in CTE → `WHERE rn=1`; PG `DISTINCT ON` |
| Top-N per group | 🥇 Top 3 products per branch | Same, `WHERE rn<=3` (RANK if ties both win bonus) |
| Running total | 🏃 Rickshaw fare meter climbing | `SUM(x) OVER (ORDER BY day)`; strict row-by-row: `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` |
| Moving average | 🌊 Smooth the waves, 7 days | `AVG(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` |
| LAG / LEAD | 👀 Look at previous/next rickshaw | Month-over-month change; first row LAG=NULL |
| 2nd highest salary | 🥈 | `MAX WHERE salary < (SELECT MAX…)` or DENSE_RANK=2; 🔴 `LIMIT 1 OFFSET 1` wrong with top tie |

🔴 Filter window in WHERE 💥 (WHERE runs before windows) → wrap in CTE, filter outside.
🔴 Default frame `RANGE…CURRENT ROW`: same-day peers share running total. 🔴 LAG without PARTITION BY leaks previous customer's row.
🔵 *"ROW_NUMBER is unique, RANK skips after ties, DENSE_RANK doesn't — I choose by tie behaviour."*

## 5️⃣ 📦 Subqueries, CTEs, set ops — tiffin boxes & stacked trays
| Tool | 🟣 Scene | 🟢 Use | 🔴 Trap |
|---|---|---|---|
| Scalar subquery | 🥄 One spoonful: `salary > (SELECT AVG…)` | Compare vs single value | >1 row returned = 💥 error |
| IN (list) | 📝 Name on guest list | Small explicit lists `'paid','shipped'` | NOT IN + one NULL = empty result ☠️ |
| EXISTS | 🚪 Knock, stop at first answer | Has-any / anti / semi; short-circuits | Correlated in SELECT per row = slow at scale |
| CTE `WITH` | 🏷️ Labelled prep bowls, top-down | Multi-step logic; debug one bowl alone | PG12+ inlines (not auto faster/slower); `MATERIALIZED` = compute-once on purpose |
| Recursive CTE | 🌳 Family tree, level by level | Org tree, categories, BOM unknown depth | Anchor `UNION ALL` step + cycle/depth guard; fixed 2 levels → self-join |
| UNION | 🧺 Two baskets merged, twins removed | True dedupe needed | Dedupe costs sort/hash |
| UNION ALL | 🧺 Baskets poured together, twins stay | **Default** — faster; payments+refunds feed | ORDER BY only at very end |
| INTERSECT / EXCEPT | 🎯 Both years / last year not this | Bought both / churned | MySQL 8.0.31+ only |

```
RECURSIVE:  anchor (director) ─► children ─► grandchildren ─► … until no new rows
            WITH RECURSIVE org AS (SELECT … WHERE id=10 UNION ALL SELECT … JOIN org …)
```
🔵 *"EXISTS tests existence and short-circuits; CTEs name each step so the query reads and debugs top-down."*

## 6️⃣ 🍽️ NULL — the empty plate (three-valued logic)
```
NULL = UNKNOWN (plate may or may not have food — nobody looked)
NULL = NULL → UNKNOWN │ 5 <> NULL → UNKNOWN │ WHERE keeps only TRUE → UNKNOWN rows VANISH silently 👻
```
🔢 **NULL 6 rules — "I-U-A-N-U-C":** **I**S NULL never `=NULL` · **U**nknown comparisons · **A**ggregates ignore (except COUNT(*)) · **N**OT IN + NULL = ∅ ☠️ · **U**NIQUE allows many NULLs · **C**OALESCE first non-NULL / NULLIF avoid ÷0.
```
☠️ THE famous trap:  WHERE id NOT IN (SELECT customer_id FROM orders)
   one guest order with customer_id=NULL → every id <> NULL is UNKNOWN → result EMPTY, no error.
   ✔ NOT EXISTS  (or NOT IN … WHERE customer_id IS NOT NULL)
🔴 WHERE status <> 'paid'  → NULL-status rows also excluded. Want them? IS DISTINCT FROM 'paid'.
🟢 CASE WHEN…THEN…ELSE…END = if/else: buckets (small/medium/large), labels, custom ORDER BY. Types must match.
```
🔵 *"NULL means unknown, comparisons with it are never true, and NOT IN with a NULL returns nothing — I use IS NULL and NOT EXISTS."*

## 7️⃣ 🔑 Keys & constraints — labelled jars, DB as bouncer
| Concept | 🟣 Scene | Rule |
|---|---|---|
| Surrogate PK (bigint identity) | 🏷️ Serial sticker on jar, never changes | Internal default; small, sequential, B-tree-friendly; guessable in URL |
| Natural key (email/SKU) | ✍️ Handwritten name — people change names | Keep as UNIQUE, not PK |
| UUID v4 / v7 | 🎲 Random / time-ordered lottery ticket | Public/merged ids; v4 fragments indexes, v7 compromise; never rely on unguessability alone |
| FK + RESTRICT | 🚫 Can't throw jar while recipes use it | Money/history: block delete + soft-delete parent |
| FK + CASCADE | 🗑️ Order dies → its items die | ONLY true composition (order→items) |
| FK + SET NULL | 🔗 Untie manager link | Only genuinely optional links |
| UNIQUE / partial unique | 👯 No twin SKUs among live rows | `UNIQUE(sku) WHERE deleted_at IS NULL`; composite `UNIQUE(employee_id, work_date)` |
| CHECK / NOT NULL / DEFAULT | 📏 Jar rules: price≥0, qty>0 | Enforced under concurrency; app validation = UX, constraints = truth, need both |
| DELETE / TRUNCATE / DROP | 🥄 Spoon out rows / 🪣 empty bucket fast / 💣 smash bucket | TRUNCATE staging only; DELETE: WHERE first, SELECT first, txn, check count |

🔴 Postgres does NOT auto-index FK columns (MySQL InnoDB does) → index every FK or joins/deletes crawl.
🔴 No PK ("ORM didn't make one") → ambiguous updates, broken replication/dedupe.
🔵 *"Surrogate bigint keys internally, unique constraints on natural values, UUIDs where ids are public."*
🔵 *"CASCADE only for owned children, RESTRICT for anything with history."*

## 8️⃣ 🌶️ Indexes — the sorted spice rack
```
B-TREE (balanced tree, keys sorted — like a dictionary, not reading page 1..1000):
                    ┌──────────────┐
                    │  ROOT: 500   │          1M rows ≈ 3–4 page reads (log steps)
                    └──┬────────┬──┘
                ┌──────┴─┐   ┌──┴─────┐
                │ 100│300│   │700│900 │      branch nodes: signposts
                └──┬──┬──┘   └─┬───┬──┘
              leaves (sorted, linked →): [10][42][87]→[100][150]→…→ row pointers
              equality ✔ range ✔ ORDER BY…LIMIT ✔ LIKE 'abc%' ✔   LIKE '%abc' ✘
COST: disk + every INSERT/UPDATE/DELETE maintains the rack. Index ≠ free speed.
```
| Index idea | 🟣 Scene | Rule |
|---|---|---|
| Composite (a,b,c) | 📚 Dictionary sorted surname→first name | Leftmost prefix: a, a+b, a+b+c ✔; b alone ✘ |
| Equality → range | 🎯 Exact shelf first, then scan along it | `(branch_id =, status =, created_at range/order)`; 2nd range only filters |
| Covering / INCLUDE | 🎒 Answer in the rack, no trip to pantry | Index-only scan; add payload cols via INCLUDE |
| Partial | 🔦 Index only hot subset | `WHERE status='pending'` — small, fast |
| Expression | 🏷️ Label by lowercase name | Index `lower(email)` ⇔ query must use `lower(email)` |
| GIN | 🗂️ Every word in book indexed | JSONB containment, full-text |
| Clustered (InnoDB) | 📦 Trays physically in PK order; secondary index stores PK → extra hop | Random UUID PK fragments the table itself |
| Heap (Postgres) | 🧺 Unordered pile; ALL indexes point in via ctid | Updates = new row versions (MVCC), vacuum cleans |

🔴 **Index ignored when:** tiny table · low selectivity (`status='paid'` = 90% of rows) · function/cast on column `DATE(created_at)=…` · `LIKE '%abc'` · stale stats · not leftmost prefix · `OR` across columns.
🟢 Rewrite sargable: `created_at >= '2026-01-01' AND created_at < '2026-02-01'` (bare column, range) ✔
### 🔍 EXPLAIN method + N+1
```
EXPLAIN (ANALYZE, BUFFERS) → read inside-out: Seq/Index/Index-Only/Bitmap scan · Nested/Hash/Merge join
   · Sort nodes · estimated vs actual rows (big gap = stale stats / bad estimate)
🔢 Method: REPRODUCE → find EXPENSIVE node → fix ONE thing → RE-MEASURE. (Dev table 100 rows lies.)
N+1: 1 query for 100 orders + 100 queries for customers = 101 🐌 → eager load / JOIN; verify in query log.
🔴 Caching an N+1 endpoint hides it until expiry stampede. Fix queries first.
```
🔵 *"Composite indexes follow leftmost-prefix: equality columns first, then the range or sort column."*
🔵 *"I reproduce, read EXPLAIN ANALYZE for the expensive node and estimate-vs-actual gaps, fix one thing, re-measure."*

## 9️⃣ 🔒 Transactions — the locked fridge
🔢 **ACID = "All-or-nothing, Correct rules, Isolated cooks, Durable after door shuts"**
| Letter | 🟣 Scene |
|---|---|
| **A**tomic | 🍳 Whole biryani or none — crash mid-way = ROLLBACK, no half-cooked |
| **C**onsistent | 📏 Constraints/FKs still true after commit |
| **I**solated | 👨‍🍳 Cooks don't see each other's half-done plates (level decides how much) |
| **D**urable | 💾 Committed = survives power cut |
```
ISOLATION LADDER (weak → strong; stronger = fewer surprises, more blocking/aborts):
 ④ SERIALIZABLE     │ no dirty │ no non-repeatable │ no phantom │ + write-skew caught (PG SSI) │ retries!
 ③ REPEATABLE READ  │ no dirty │ no non-repeatable │ PG snapshot: phantoms prevented in practice
 ② READ COMMITTED   │ no dirty │ row can change between reads │ new rows can appear   ← PG/MySQL-ish default zone
 ① READ UNCOMMITTED │ 👻 dirty read: taste uncommitted food that may be thrown away
Anomalies: dirty = uncommitted │ non-repeatable = same row changed │ phantom = new matching rows appear
```
### 🏁 Oversell race — last piece of chicken, two buyers
```
stock=1:  Buyer A reads 1 ✔     Buyer B reads 1 ✔     A buys → 0     B buys → -1 💥 OVERSOLD
FIX ① atomic: UPDATE stock SET qty=qty-1 WHERE id=? AND qty>=1 → check affected rows (0 = sold out) ✔✔
FIX ② pessimistic: SELECT … FOR UPDATE (lock row, others queue) — hot rows, short section
FIX ③ optimistic: version column, loser retries — cold rows (article edit), low contention
BACKSTOP: CHECK (qty>=0).   🔴 if(stock>=qty) in PHP/JS then UPDATE = race window. Never read-then-write.
🟢 SKIP LOCKED = queue workers grab different jobs without waiting.
```
| Danger | 🟣 Scene | Defence |
|---|---|---|
| Deadlock | 🚗 Two rickshaws nose-to-nose in alley: A holds row1 wants row2, B reverse | DB kills one victim; lock in consistent order, short txns, **retry whole txn from BEGIN** |
| Long lock | 🔒 Fridge held during phone call (external API) | Lock late, commit early; never FOR UPDATE across API call |
| Double charge | 👆👆 Double-click / network retry | Idempotency key (client-supplied, stable) + UNIQUE → return original result |
| Autocommit surprise | 🚪 Every statement own txn unless BEGIN | Explicit `DB::transaction(...)` / BEGIN…COMMIT |

🔵 *"I prevent oversell with an atomic conditional update and check affected rows, backed by CHECK — never read-then-write."*
🔵 *"Pessimistic for short hot sections, optimistic versioning for low-contention edits, SKIP LOCKED for queues."*

## 🔟 🧹 Normalization, pagination, ERP reports
```
1NF atomic        │ no comma-list in a cell '3,5,9' → junction rows
2NF full-key      │ non-key col depends on WHOLE key (qty on order_item, not product)
3NF no transitive │ city→branch→order: store branch_id, not branch city copied on every order
🔢 "Atomic, Whole-key, Nothing-but-the-key" — each fact stored ONCE.
🟢 Denormalize deliberately: cached orders.total, summary tables, materialized views — measured read pain + refresh strategy.
🔴 Snapshot ≠ denormalization sin: unit_price at sale MUST NOT change when product price changes. History is correct.
🔴 Denormalized copy with no sync = two revenues, finance finds both.
```
```
PAGINATION:  OFFSET 100000 LIMIT 20 → DB counts & throws away 100,000 plates 🐌 + rows shift under inserts
             KEYSET: WHERE (created_at,id) < (last_seen) ORDER BY created_at DESC,id DESC LIMIT 20 → jump ✔
             🟢 OFFSET ok: admin grids, page numbers, shallow. Keyset: feeds, deep scroll, APIs.
ERP COMBOS:  branch×month zeros = CROSS JOIN months + LEFT JOIN orders + COALESCE(SUM,0)
             stock now = SUM(qty_delta) from movements ledger GROUP BY product,branch
             due + ageing = invoice total − SUM(allocations), CASE buckets 0-30/31-90/90+
             top-3/branch = ROW_NUMBER PARTITION BY branch → rn<=3
```

## 🔴 TRAP WALL — red stickers on the fridge
| # | ☠️ Trap | ✔ Antidote |
|---|---|---|
| 1 | Alias / SUM in WHERE | HAVING / repeat expression |
| 2 | LEFT JOIN + WHERE on right table | Move filter to ON |
| 3 | COUNT(*) after LEFT JOIN = fake 1 | COUNT(right.id) |
| 4 | SUM parent after 1:N join doubles | Pre-aggregate / EXISTS |
| 5 | NOT IN with NULL → empty | NOT EXISTS |
| 6 | `= NULL`, `<>` drops NULLs | IS NULL / IS DISTINCT FROM |
| 7 | DISTINCT hiding join duplicates | Ask why rows repeated; EXISTS |
| 8 | Forgotten ON / comma join | Explicit JOIN…ON always |
| 9 | GROUP BY name, SELECT * … GROUP BY | Group by id; grouped-or-aggregated |
| 10 | SUM of nothing = 0 (assumed) | It's NULL → COALESCE |
| 11 | Window filter in WHERE; no tiebreaker | CTE outside; ORDER BY …, id DESC |
| 12 | Function on column kills index | Sargable half-open range |
| 13 | Read-then-write stock check | Atomic conditional UPDATE |
| 14 | FK unindexed in Postgres | Index every FK |
| 15 | SUM(DISTINCT total) "fix" | Pre-aggregate child |

## 🔵 INTERVIEW LINES — say aloud, in kitchen order
1. *"Execution: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT; aliases born at SELECT."*
2. *"WHERE filters rows before grouping; HAVING filters groups after aggregation."*
3. *"LEFT JOIN keeps all left rows with NULLs; right-table filters go in ON, else it becomes INNER."*
4. *"Anti-join is LEFT JOIN…IS NULL or NOT EXISTS — never NOT IN, one NULL empties it."*
5. *"EXISTS is a semi-join: each left row once, no duplicates."*
6. *"One-to-many joins multiply parent rows — pre-aggregate before summing parent money."*
7. *"COUNT(*) counts rows, COUNT(col) skips NULLs; SUM/AVG of empty is NULL, so COALESCE totals."*
8. *"ROW_NUMBER unique, RANK skips, DENSE_RANK doesn't; latest-per-group is rn=1 in an outer query."*
9. *"Recursive CTE: anchor UNION ALL self-joining step, with a cycle guard."*
10. *"B-tree: sorted balanced tree, log page reads; composite = equality first, then range/sort."*
11. *"EXPLAIN ANALYZE: expensive node + estimate-vs-actual gap, fix one thing, re-measure."*
12. *"ACID all-or-nothing; Read Committed stops dirty reads, Repeatable Read non-repeatable, Serializable phantoms too, at retry cost."*
13. *"Oversell: atomic conditional update + affected-row check + CHECK backstop."*
14. *"1NF atomic, 2NF whole-key, 3NF nothing-but-the-key; denormalize only for measured pain with a refresh plan."*
15. *"Keyset pagination jumps by last-seen key; OFFSET counts and discards."*

## ⏱️ 60-SECOND RECALL DRILL — close eyes, walk the kitchen
```
0–10s  DOOR→STOVE: chant F-W-G-H-S-D-O-L. Where is alias born? WHERE vs HAVING?
10–25s WEDDING TRAYS: picture Rahim/Karim/Selina + NULL chair. INNER/LEFT/FULL/ANTI/SEMI rows?
       ON-vs-WHERE bouncer? COUNT(o.id)? SUM-doubling photocopies?
25–35s BLENDER + WINDOW: COUNT(*) vs COUNT(col)? SUM-empty=NULL? 100,100,90 → RN/RANK/DENSE?
       LAG, running total, latest-per-group rn=1.
35–45s EMPTY PLATE + SPICE RACK: NOT IN ☠️ why empty? B-tree log steps, equality→range,
       index ignored: function/low-selectivity/%abc. EXPLAIN method 4 steps.
45–60s LOCKED FRIDGE: ACID 4 words, isolation ladder 4 rungs, oversell atomic UPDATE,
       deadlock alley + retry-from-BEGIN, idempotency key+UNIQUE. Open eyes. Say 3 🔵 lines aloud.
```
🏠 Next rooms: Schema = Land Registry Office · Laravel = Restaurant Brigade · Node = Cha Stall · React = Theatre Stage
