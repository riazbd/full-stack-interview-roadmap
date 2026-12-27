# SQL: Visual Cockpit

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/sql.md) · [Glossary](../glossary-bangla.md) · Next: [Schema Design](schema-design.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে ONE GLANCE আর HERO MAP দেখো, পুরো SQL-এর ছবিটা মাথায় বসবে।
> তারপর একটা করে section পড়ো: table (টেবিল) থেকে query (ডেটা চাওয়ার প্রশ্ন) কীভাবে row (সারি) বাছে, জোড়ে আর হিসাব করে।
> 🔴 মানে trap (ফাঁদ, ইন্টারভিউতে এখানেই আটকায়), 🔵 মানে মুখে বলার লাইন। শেষে drills নিজে লিখে যাচাই করো।
> সব table cell মুখস্থ না করে নিয়মটা বোঝো: কোন ধাপে কোন row থাকে, কোনটা বাদ যায়।

**Memory Palace: THE KITCHEN** - tables=trays · query=recipe · DB=head chef choosing *how*.
> Legend: 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say aloud | Q# = coverage map at end
> Dialect: PostgreSQL first, MySQL noted. Running schema: `branches(id,name,city) customers(id,name,email,branch_id,created_at) products(id,sku,name,price,stock_qty) orders(id,customer_id,branch_id,status,total,created_at) order_items(id,order_id,product_id,qty,unit_price) payments(id,order_id,amount,method,paid_at) employees(id,name,manager_id,department,salary,hired_at)` · status ∈ pending/paid/shipped/cancelled · `$1`/`?` = bound parameter, NEVER paste user input (SQL injection).

**সূচি (Contents):**

- [ONE GLANCE: whole SQL in one wall](#one-glance-whole-sql-in-one-wall)
- [HERO MAP: one query's journey](#hero-map-one-querys-journey)
- [1 PIPELINE / WHERE / HAVING / DISTINCT (Q1–Q3)](#1-pipeline--where--having--distinct-q1q3)
- [2 JOINS: FULL MATRIX (Q4–Q13) guest=LEFT, chair=RIGHT](#2-joins-full-matrix-q4q13-guestleft-chairright)
- [3 GROUP BY + AGGREGATES (Q14–Q18)](#3-group-by--aggregates-q14q18)
- [4 WINDOW FUNCTIONS: FULL GRID (Q19–Q22) rows stay](#4-window-functions-full-grid-q19q22-rows-stay)
- [5 SUBQUERIES / CTE / SET OPS (Q23–Q26)](#5-subqueries--cte--set-ops-q23q26)
- [6 NULL + CASE (Q27–Q28) three-valued logic](#6-null--case-q27q28-three-valued-logic)
- [7 KEYS / CONSTRAINTS / DELETE (Q29–Q32) DB as bouncer](#7-keys--constraints--delete-q29q32-db-as-bouncer)
- [7b DATA TYPES + SIZES (reference grid)](#7b-data-types--sizes-reference-grid)
- [8 INDEXES: FULL MATRIX (Q33–Q37)](#8-indexes-full-matrix-q33q37)
- [9 TRANSACTIONS / ISOLATION / LOCKING (Q40–Q45)](#9-transactions--isolation--locking-q40q45)
- [10 NORMALIZATION / DENORMALIZATION (Q46–Q47)](#10-normalization--denormalization-q46q47)
- [11 PAGINATION (Q48)](#11-pagination-q48)
- [12 ERP REPORTS: canonical builds (Q49–Q52)](#12-erp-reports-canonical-builds-q49q52)
- [13 OPTIMIZATION DECISION TREE + NUMBERS](#13-optimization-decision-tree--numbers)
- [🔴 TRAP WALL + MCQ RAPID FIRE (15)](#-trap-wall--mcq-rapid-fire-15)
- [DRILLS: write <3 min each, answers in one line](#drills-write-3-min-each-answers-in-one-line)
- [🔵 INTERVIEW LINES (say aloud)](#-interview-lines-say-aloud)
- [60-SECOND DRILL](#60-second-drill)
- [OPERATOR / FUNCTION QUICK GRID (supporting density)](#operator--function-quick-grid-supporting-density)
- [COVERAGE CHECKLIST: every topic Q → where encoded (52/52)](#coverage-checklist-every-topic-q--where-encoded-5252)
- [LOCKING CHOICE TREE (Q42–Q44 visual)](#locking-choice-tree-q42q44-visual)

## ONE GLANCE: whole SQL in one wall
> 🇧🇩 সহজ বাংলায়: পুরো SQL এক নজরে: query কোন ক্রমে চলে, join/group/window/index/transaction-এর মূল নিয়ম এক দেয়ালে।

```
┌────────────────────────────── THE KITCHEN COCKPIT ──────────────────────────────┐
│ PIPELINE  FROM/JOIN→WHERE→GROUP→HAVING→SELECT→DISTINCT→ORDER→LIMIT (alias@SELECT)│
│ JOINS     type = fate of UNMATCHED rows · 1:N multiplies parent · ON≠WHERE(LEFT) │
│ AGG       many→1/group · COUNT(*)rows COUNT(col)non-NULL · SUM/AVG empty=NULL     │
│ WINDOW    rows STAY + neighbour col · RN unique/RANK skip/DENSE no-skip · rn=1    │
│ NULL      unknown · cmp→UNKNOWN · NOT IN+NULL=∅ · IS NULL · COALESCE/NULLIF       │
│ KEYS      bigint surrogate PK · natural=UNIQUE · FK CASCADE owned/RESTRICT hist.  │
│ INDEX     B-tree sorted log · equality→range · covering/partial/expr/GIN · writes pay│
│ TXN       ACID · RC/RR/SER ladder · atomic UPDATE+CHECK · FOR UPDATE/SKIP LOCKED   │
│ REPORTS   grid CROSS+LEFT+COALESCE · ledger SUM(delta) · due=total−alloc · topN rn│
│ PAGE      OFFSET discard+drift · KEYSET seek (created_at,id) stable any depth     │
└──────────────────────────────────────────────────────────────────────────────────┘
```
| Anchor | SQL | One-line truth |
|---|---|---|
| Recipe≠cooking order | Execution order | Written SELECT-first, runs FROM-first |
| Guest↔chair | JOIN | Type = what happens to unmatched |
| Blender | GROUP BY | Many rows → 1 scoop/group |
| Window counter | Window fn | Rows stay, neighbour info added |
| Empty plate | NULL | Unknown ≠0 ≠'' ≠false |
| Spice rack | Index | Sorted labels, log steps, writes pay rent |
| Locked fridge | Transaction | All-or-nothing, races controlled |

## HERO MAP: one query's journey
> 🇧🇩 সহজ বাংলায়: একটা query-র যাত্রা: table থেকে row বাছাই, জোড়া, হিসাব, সাজানো, শেষে limit পর্যন্ত ধাপে ধাপে।

```mermaid
flowchart LR
    A["1 FROM and JOIN<br/>bring trays, match rows"] --> B["2 WHERE<br/>row filter, no agg, no alias"]
    B --> C["3 GROUP BY<br/>one pot per group"]
    C --> D["4 HAVING<br/>group filter, aggregates"]
    D --> E["5 SELECT<br/>project, alias born"]
    E --> F["6 DISTINCT<br/>dedupe final rows"]
    F --> G["7 ORDER BY<br/>alias OK, unique tiebreak"]
    G --> H["8 LIMIT<br/>serve first N"]
    I["Window functions<br/>evaluated around SELECT"] -.-> E
    J["Indexes and planner<br/>choose scan and join method"] -.-> A
    K["Transaction and locks<br/>visibility and races"] -.-> A
```

## 1 PIPELINE / WHERE / HAVING / DISTINCT (Q1–Q3)
> 🇧🇩 সহজ বাংলায়: Pipeline (ধাপের সারি) মানে লেখার ক্রম আর চলার ক্রম আলাদা: WHERE row বাছে group-এর আগে, HAVING group বাছে হিসাবের পরে।

```
WRITTEN: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT
RUNS:  ①FROM/JOIN → ②WHERE → ③GROUP BY → ④HAVING → ⑤SELECT → ⑥DISTINCT → ⑦ORDER BY → ⑧LIMIT
🔢 Hook F-W-G-H-S-D-O-L. Declarative: you say WHAT, planner chooses HOW (scan/join/order of joins).
```
| Step | Input→output | Can use | Cannot use 🔴 | Cost note |
|---|---|---|---|---|
| ① FROM/JOIN | tables→joined rows | ON conditions | alias, aggregates | cardinality decided here; wrong join=explosion |
| ② WHERE | rows→fewer rows | raw columns, subqueries | alias, SUM/COUNT, window | filter EARLY = fewer rows downstream 🟢 |
| ③ GROUP BY | rows→groups | grouping keys | - | hash/sort aggregate |
| ④ HAVING | groups→fewer groups | aggregates, group keys | non-grouped raw col (PG rejects; loose MySQL picks random row ) | only aggregate conditions here |
| ⑤ SELECT | groups/rows→columns | alias AS born, CASE, window, scalar subq | - | projection; SELECT * = over-fetch |
| ⑥ DISTINCT | rows→unique rows | selected cols | ORDER BY non-selected col (PG error) | sort/hash dedupe cost |
| ⑦ ORDER BY | rows→sorted | alias , position, CASE | - | sort unless index provides order |
| ⑧ LIMIT/OFFSET | sorted→page | - | meaningful without ORDER BY 🔴 | LIMIT w/o ORDER BY = arbitrary rows |
```sql
SELECT branch_id, SUM(total) AS revenue FROM orders   -- alias born step 5
WHERE status='paid' GROUP BY branch_id                 -- WHERE revenue>… 💥 alias not born
HAVING SUM(total)>100000 ORDER BY revenue DESC LIMIT 5;-- WHERE SUM(total)>… 💥 no group yet
-- WHERE: status/date/branch (row facts) · HAVING: COUNT(*)>3, SUM>5 lakh (group facts)
-- HAVING w/o GROUP BY = whole table is ONE group (valid aggregate filter, MCQ)
```
| DISTINCT verdict | Example | Action |
|---|---|---|
| 🟢 Legit unique list | `SELECT DISTINCT city FROM branches` | keep |
| 🔴 Smell after JOIN | `DISTINCT c.id,c.name … JOIN orders` (customer ×40) | ask WHY dupes → EXISTS semi-join; same bug later inflates SUM |
| 🟢 Not a smell | `COUNT(DISTINCT customer_id)` unique customers | keep, different thing |
🔵 *"FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT - aliases exist only from SELECT onwards."* 🔵 *"WHERE filters rows before grouping; HAVING filters groups after aggregation."*

## 2 JOINS: FULL MATRIX (Q4–Q13) guest=LEFT, chair=RIGHT
> 🇧🇩 সহজ বাংলায়: Join মানে দুই table জোড়া দেওয়া; কোন ধরনের join-এ মিল না পাওয়া row থাকে আর কোনটায় বাদ যায়, সেটাই আসল কথা।

```
customers: 1 Rahim · 2 Karim · 3 Selina(no order)     orders: 10/cust1/500 · 11/cust1/300 · 12/cust9/700(orphan if no FK)
INNER→ Rahim10, Rahim11 │ LEFT→ +Selina,NULL,NULL │ FULL→ +Selina,NULL +NULL,12,700 │ ANTI→ Selina │ SEMI→ Rahim(once) │ CROSS→ 3×3=9
```
| Join | Rows kept (L=left,R=right) | Unmatched→ | Dupes? | NULLs introduced | 🟢 Use when | 🔴 Trap / cost | MySQL |
|---|---|---|---|---|---|---|---|
| INNER `JOIN` | matched pairs only | both dropped | 1 per match (1:N→N rows) | no | matches only; FK guarantees match; invoice+customer name | forgotten/wrong ON=CROSS: 10k×10k=100M rows | |
| LEFT [OUTER] | ALL L + matches | L kept, R cols NULL | 1 per match, ≥1 per L | yes, right side | "all X, Y if exists"; zero-sales branch=0; never-sold | `COUNT(*)`=1 fake → `COUNT(o.id)`=0; WHERE on R→INNER | |
| RIGHT [OUTER] | ALL R + matches | R kept, L cols NULL | 1 per match | yes, left side | almost never: swap sides + LEFT (readability) | reader confusion | |
| FULL OUTER | ALL L + ALL R, matched once | both kept, other side NULL | matched once (≠INNER+LEFT+RIGHT) | both sides | reconciliation: ERP payments vs bank lines, orphans both sides, `WHERE p.id IS NULL OR b.id IS NULL` | claiming 3× rows | simulate LEFT UNION RIGHT |
| CROSS | every L×R, no ON | n/a (all pair) | \|L\|×\|R\| | no | branch×12 months grid, size×colour variants; one side tiny (12, 5) | two big tables; comma `FROM a,b` hides it | |
| SELF | same table, 2 aliases e/m | per INNER/LEFT chosen | per match | if LEFT (CEO manager NULL) | employee↔manager, earn>manager, 1 hierarchy level | no alias=ambiguous ; qualify e.name/m.name; all levels→recursive CTE | |
| ANTI | L with ZERO matches | matched L dropped | no | test `r.id IS NULL` | never ordered/sold, unpaid, win-back | `=NULL` never true; `NOT IN`+NULL=∅ | pattern |
| SEMI | L with ≥1 match, ONCE | unmatched dropped | NO (key point) | no | has-any: ordered in 2026, has admin role; no R cols needed | JOIN+DISTINCT slower, hides intent | EXISTS/IN |
```sql
-- SELF: earn more than manager          -- ANTI (2 spellings)              -- SEMI
SELECT e.name,e.salary,m.name,m.salary   SELECT c.* FROM customers c        SELECT c.* FROM customers c
FROM employees e JOIN employees m        LEFT JOIN orders o                 WHERE EXISTS (SELECT 1 FROM orders o
  ON m.id=e.manager_id                   ON o.customer_id=c.id                WHERE o.customer_id=c.id
WHERE e.salary>m.salary; -- LEFT for CEO WHERE o.id IS NULL;                  AND o.created_at>='2026-01-01');
-- or NOT EXISTS (SELECT 1 …) — prefer when R big/complex
```
### ON vs WHERE in LEFT JOIN (Q11): branch that vanished
```
LEFT JOIN orders o ON o.branch_id=b.id AND o.status='paid'  ✔ filter R BEFORE seating → new branch kept, COUNT(o.id)=0
LEFT JOIN orders o ON o.branch_id=b.id WHERE o.status='paid' ✘ bouncer AFTER: NULL-status row deleted → LEFT≡INNER, branch GONE
🔢 RULE: R-table filter that must not kill L rows → ON · L-table filter → WHERE · want matches only → write INNER honestly
🔴 Fragile fix WHERE status='paid' OR status IS NULL → move to ON. (INNER join: ON vs WHERE equivalent for filtering.)
```
### Row multiplication (Q12) + multi-join rules (Q13)
```
order#10 total=1000 ─JOIN items(3)─► 3 rows each total=1000 → SUM(o.total)=3000 💸 real 1000 (~2.7× dashboard bug)
items × payments (two 1:N children of order) multiply EACH OTHER: 3×2=6 rows → both sums wrong
FIXES: ① pre-aggregate child in CTE/subq → join 1:1 ② EXISTS (no R cols) ③ SUM child measure SUM(qty*unit_price)
🔴 SUM(DISTINCT o.total): two real 1000-orders collapse→1000. Subtler wrong. 🔴 DISTINCT hides, doesn't fix.
BEFORE any SUM/COUNT post-join ask: can 1 L match many R? whose measure am I summing?
```
| Multi-join rule | Detail |
|---|---|
| Alias + qualify | every table short alias, every column `o.total`; composite join `ON x.tenant_id=y.tenant_id AND x.id=y.ref_id` |
| Cardinality per hop | 1:1 safe · 1:N multiplies · N:1 (items→product) safe for item measures |
| Mixed LEFT+INNER 🔴 | `A LEFT JOIN B JOIN C ON C.id=B.c_id` INNER to C kills A rows where B NULL → make C LEFT too or reorder |
| Non-equi join | `ON t.created_at BETWEEN a.start AND a.end` valid, check plan (no hash join; nested loop/range) |
| Join order written | planner reorders INNER joins freely; OUTER join order is semantic |
| 4–6 table ERP shape | items→orders(status in ON/WHERE)→products→branches, filter date in WHERE, GROUP BY ids |
```mermaid
flowchart TD
    A["Need columns from right table?"] -->|"No, only has-any or has-none"| B["EXISTS semi-join or NOT EXISTS anti-join<br/>each left row once, no dupes"]
    A -->|"Yes"| C["Must every left row survive?"]
    C -->|"Yes, zero counts matter"| D["LEFT JOIN<br/>right filters in ON<br/>COUNT right id, COALESCE sums"]
    C -->|"No, matches only"| E["INNER JOIN with explicit ON"]
    C -->|"Both sides orphans matter"| F["FULL OUTER JOIN<br/>reconciliation, IS NULL either side"]
    D --> G["Can one left match many right<br/>and am I summing left money?"]
    E --> G
    G -->|"Yes"| H["Pre-aggregate child first<br/>or sum child measure"]
    G -->|"No"| I["Aggregate directly<br/>group by id not name"]
```
🔵 *"LEFT keeps all left rows with NULLs; right filters go in ON or it becomes INNER."* 🔵 *"1:N multiplies parent rows - pre-aggregate child or EXISTS before summing parent money."*

## 3 GROUP BY + AGGREGATES (Q14–Q18)
> 🇧🇩 সহজ বাংলায়: Group by মানে একই মানের row-গুলোকে এক দলে ফেলা, তারপর প্রতি দলে count/sum/average হিসাব করা।

| Rule | Detail |
|---|---|
| Output | 1 row/group; every SELECT col grouped OR aggregated (PG; MySQL ONLY_FULL_GROUP_BY same; loose MySQL random row ) |
| Group by ID not name | two "Main Branch" (Dhaka/Chattogram) merge if GROUP BY name 🔴 |
| PG PK bonus | `GROUP BY c.id` allows selecting c.name (functional dependency on PK) |
| `SELECT * … GROUP BY branch_id` | PG error, loose-MySQL garbage 🔴 |
| No GROUP BY + aggregate | whole filtered table = 1 group; `SELECT COUNT(*) FROM t` always 1 row even if empty |
| GROUP BY + NULL | all NULL keys = ONE group together (duplicate-email drill: NULLs group) |
| GROUPING SETS/ROLLUP/CUBE | subtotals in one pass: `GROUP BY ROLLUP(branch_id, month)` (PG/MySQL rollup syntax differs) |
| Aggregate list | COUNT SUM AVG MIN MAX · STRING_AGG/GROUP_CONCAT · BOOL_AND/OR · ARRAY_AGG · STDDEV · PERCENTILE_CONT (PG ordered-set) |
| COUNT matrix (Q15) | Counts | NULLs | Empty set | Use |
|---|---|---|---|---|
| `COUNT(*)` ≡ `COUNT(1)` (no speed diff) | rows | counted | 0 | row count default |
| `COUNT(col)` | non-NULL col | skipped | 0 | LEFT JOIN true zero; "how many have X filled" |
| `COUNT(DISTINCT col)` | unique non-NULL | skipped | 0 | unique customers/branch |
| `COUNT(CASE WHEN c THEN 1 END)` | rows matching c | CASE→NULL skipped | 0 | conditional count pivot |
| Aggregate | NULL inputs | Empty/no-match set | 🔴 Trap |
|---|---|---|---|
| SUM | ignored | **NULL** not 0 | report blank/API null.toFixed crash → `COALESCE(SUM(x),0)` |
| AVG | ignored num AND denom | NULL | missing≠zero: `AVG(COALESCE(x,0))` only if business says missing=0 |
| MIN/MAX | ignored | NULL | MAX(created_at) join-back ties duplicate rows (latest-per-group) |
| COUNT | see matrix | 0 | assuming SUM-empty=0 is classic MCQ |
```sql
-- Conditional aggregation / pivot (Q16): categories→columns, ONE pass, fixed known categories only
SELECT branch_id,
  SUM(CASE WHEN status='paid' THEN total ELSE 0 END) AS paid_amt,     -- ELSE 0 or COALESCE outside
  SUM(CASE WHEN status='pending' THEN total ELSE 0 END) AS pending_amt,
  COUNT(CASE WHEN status='cancelled' THEN 1 END) AS cancelled_n
FROM orders GROUP BY branch_id;
-- PG shorthand: SUM(total) FILTER (WHERE status='paid') · dynamic categories→pivot in app (cols known at write time)
-- Daily cash/card/bKash per branch = same shape on payments.method
```
| Date grouping (Q18) | | 🔴 |
|---|---|---|
| Month bucket | `DATE_TRUNC('month',created_at)` PG · `DATE_FORMAT(created_at,'%Y-%m-01')` MySQL | `EXTRACT(MONTH…)` alone merges Jan-25+Jan-26 (YoY Jan doubles) |
| Filter | half-open `>= '2026-01-01' AND < '2027-01-01'` index-friendly | `EXTRACT(YEAR FROM created_at)=2026` function kills index |
| Grain | raw timestamp groups by second (useless) → truncate first | `DATE(created_at)=day` in WHERE (rewrite range) |
| Timezone | store UTC timestamptz, report `DATE_TRUNC('month', created_at AT TIME ZONE 'Asia/Dhaka')` | 01:00 Dhaka = prev UTC day; decide once, document |
| Week/quarter | `DATE_TRUNC('week'/'quarter',…)`; ISO week starts Monday | mixing week definitions across reports |
🔵 *"COUNT(*) rows, COUNT(col) skips NULLs - LEFT JOIN zeros are real only with COUNT(right.id)."* 🔵 *"SUM(CASE…) pivots in one pass; SUM/AVG of empty is NULL, COALESCE totals."*

## 4 WINDOW FUNCTIONS: FULL GRID (Q19–Q22) rows stay
> 🇧🇩 সহজ বাংলায়: Window function-এ row বাদ যায় না; প্রতিটা row-এর পাশে তার দলের বা আগের-পরের row-এর তথ্য যোগ হয়।

```
GROUP BY: 5 rows→1 row (faces lost) · WINDOW: 5 rows→5 rows+extra col · OVER (PARTITION BY branch ORDER BY salary DESC [frame])
salary 100,100,90,80 → ROW_NUMBER 1,2,3,4 (unique, tie arbitrary) · RANK 1,1,3,4 (Olympic skip) · DENSE_RANK 1,1,2,3 (no skip)
🔴 Filter window in WHERE 💥 (WHERE before windows) → CTE/subq, filter outside · 🔴 no tiebreaker → nondeterministic rn=1
```
| Function | Syntax shape | Returns | 🟢 Pattern | 🔴 Trap |
|---|---|---|---|---|
| ROW_NUMBER | `ROW_NUMBER() OVER (PARTITION BY g ORDER BY t DESC, id DESC)` | 1,2,3 unique | latest-per-group rn=1, top-N rn<=3, dedupe | tie order arbitrary w/o id tiebreak |
| RANK | same OVER | 1,1,3 | competition, tied top salesperson both paid (rnk=1) | top-3 may return >3 rows - say so |
| DENSE_RANK | same OVER | 1,1,2 | 2nd-highest distinct salary dr=2 | `LIMIT 1 OFFSET 1` wrong under top tie 🔴 |
| NTILE(n) | `NTILE(4) OVER (ORDER BY total)` | bucket 1..n | quartiles/deciles of customers | bucket sizes differ ≤1 |
| LAG/LEAD | `LAG(x,1,0) OVER (PARTITION BY g ORDER BY t)` | prev/next row val, offset, default | MoM change, salary-change detect, days since prev order | forget PARTITION → leaks prev customer 🔴; first row NULL (honest "no previous") |
| SUM/AVG/COUNT OVER | `SUM(x) OVER (PARTITION BY g)` | group total on every row | share-of-branch %: `x*100.0/SUM(x) OVER (PARTITION BY branch)` | integer division → cast numeric |
| Running total | `SUM(x) OVER (ORDER BY day)` | cumulative | cash-flow balance `PARTITION BY account ORDER BY posted_at,id` | default frame RANGE: peer same-day rows share total incl. each other |
| Moving avg | `AVG(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` | 7-row avg | smooth daily sales | ROWS=physical rows vs RANGE=value peers; gaps in dates ≠ calendar window |
| FIRST/LAST_VALUE | `FIRST_VALUE(x) OVER (PARTITION BY g ORDER BY t)` | first in frame | first order amount per customer | LAST_VALUE default frame ends CURRENT ROW → usually need `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` 🔴 |
| NTH_VALUE | `NTH_VALUE(x,2) OVER (…)` | nth in frame | 2nd order per customer | same frame trap |
| PERCENT_RANK/CUME_DIST | `PERCENT_RANK() OVER (ORDER BY x)` | 0..1 relative rank | percentile position | PERCENT_RANK first row=0 |
| Frame clauses | `ROWS/RANGE/GROUPS BETWEEN a AND b` · UNBOUNDED/n PRECEDING/CURRENT ROW/n FOLLOWING | window slice | strict row-by-row: `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` | ORDER BY w/o frame = RANGE UNBOUNDED PRECEDING..CURRENT ROW |
| Named WINDOW | `WINDOW w AS (PARTITION BY g ORDER BY t)` reuse | - | many windows same partition | readability only |
```sql
-- Latest per group (Q20)                         -- Top-N / running / LAG canonical shapes
WITH ranked AS (SELECT o.*, ROW_NUMBER() OVER    -- aggregate grain FIRST (daily/monthly), then window
  (PARTITION BY customer_id ORDER BY created_at DESC, id DESC) AS rn FROM orders o)
SELECT * FROM ranked WHERE rn=1;
-- PG DISTINCT ON: SELECT DISTINCT ON (customer_id) * FROM orders ORDER BY customer_id, created_at DESC, id DESC;
-- 🔴 GROUP BY customer + MAX(created_at) join-back: timestamp ties duplicate. MySQL 8+ windows ✔ (5.7 ✘)
WITH monthly AS (SELECT DATE_TRUNC('month',created_at) AS month, SUM(total) AS revenue
  FROM orders WHERE status='paid' GROUP BY 1)
SELECT month, revenue, LAG(revenue) OVER (ORDER BY month) AS prev,
  revenue-LAG(revenue) OVER (ORDER BY month) AS change_amt,
  SUM(revenue) OVER (ORDER BY month) AS running FROM monthly;
-- 2nd highest: SELECT MAX(salary) FROM employees WHERE salary<(SELECT MAX(salary) FROM employees);
```
🔵 *"ROW_NUMBER unique, RANK skips, DENSE_RANK doesn't - choose by tie behaviour; latest-per-group is rn=1 outside."*

## 5 SUBQUERIES / CTE / SET OPS (Q23–Q26)
> 🇧🇩 সহজ বাংলায়: Subquery মানে query-র ভিতরে আরেকটা query; CTE দিয়ে জটিল query ধাপে ধাপে নাম দিয়ে লেখা যায়।

| Tool | Shape | Returns | 🟢 Use | 🔴 Trap / cost |
|---|---|---|---|---|
| Scalar subq | `salary > (SELECT AVG(salary) FROM employees)` | exactly ≤1 row, 1 col | vs single value; above-average earners | >1 row = runtime error ; 0 rows = NULL → comparison UNKNOWN |
| IN (list/subq) | `id IN (SELECT product_id FROM order_items)` · `status IN ('paid','shipped')` | membership bool | small explicit lists; list membership | NOT IN + NULL = ∅ ; huge lists → JOIN/EXISTS |
| EXISTS | `EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id AND o.total>50000)` | bool, short-circuits at 1st match | has-any, semi/anti, NULL-safe | correlated in SELECT per row slow at scale → LEFT JOIN+GROUP BY, measure |
| Correlated | inner refs outer row `c.id` | per outer row | EXISTS patterns | SELECT-list correlated COUNT per row = hidden N+1-ish |
| Derived table | `FROM (SELECT … GROUP BY …) t` | named-by-alias rows | pre-aggregate then join 1:1 | nesting 4 deep unreadable → CTE |
| CTE `WITH` | `WITH paid AS (…), totals AS (… FROM paid) SELECT …` | named steps, reuse, debug one alone | multi-step reports (due: paid→invoice→diff) | PG12+ inlines (not fence, not auto faster/slower); `AS MATERIALIZED` compute-once deliberately; MySQL 8 |
| Recursive CTE | anchor UNION ALL self-join step | level-by-level tree | org under director, categories, BOM unknown depth; headcount+salary rollup | cycle→infinite: path array `NOT (e.id=ANY(path))` or `level<20`; UNION dedupes/masks cycles, standard UNION ALL+guard; fixed 2 levels→self-join; hot deep trees→closure/materialized path |
| UNION | stack + dedupe | unique rows | true dedupe needed | sort/hash cost |
| UNION ALL | stack, keep dupes | all rows | **default**: payments+refunds feed + literal `'payment' AS kind` | ORDER BY only at very end; branch ORDER BY w/o LIMIT/parens error |
| INTERSECT | rows in both | common | bought both years | MySQL 8.0.31+ only |
| EXCEPT | first minus second | difference | churned: last year not this | cols match count+compatible types; first SELECT names win |
```sql
WITH RECURSIVE org AS (
  SELECT id,name,manager_id,1 AS level FROM employees WHERE id=10          -- anchor: director
  UNION ALL
  SELECT e.id,e.name,e.manager_id,o.level+1 FROM employees e
  JOIN org o ON e.manager_id=o.id)                                          -- children of last level
SELECT * FROM org ORDER BY level,name;  -- stop: no new rows; add cycle/depth guard in real code
```
🔵 *"EXISTS short-circuits; CTEs name steps top-down; recursive = anchor UNION ALL self-joining step + guard."*

## 6 NULL + CASE (Q27–Q28) three-valued logic
> 🇧🇩 সহজ বাংলায়: NULL মানে অজানা মান, শূন্য বা খালি লেখা না; NULL-এর সাথে তুলনা করলে উত্তরও অজানা হয়।

```
NULL=UNKNOWN/missing ≠0 ≠'' ≠false · any cmp (=,<,<> ,!=) with NULL → UNKNOWN · WHERE/HAVING/ON keep only TRUE → UNKNOWN rows vanish silently 👻
Truth: TRUE AND UNKNOWN=UNKNOWN · FALSE AND UNKNOWN=FALSE · TRUE OR UNKNOWN=TRUE · NOT UNKNOWN=UNKNOWN
```
| # | Rule | | 🔴 |
|---|---|---|---|
| 1 | test | `IS NULL` / `IS NOT NULL` | `=NULL`,`<>NULL` always UNKNOWN (COUNT=0 MCQ) |
| 2 | equality | `IS DISTINCT FROM 'paid'` (NULL counts different) / `IS NOT DISTINCT FROM` null-safe eq | `col<>'paid'` drops NULL-status rows too |
| 3 | aggregates | ignore NULL except COUNT(*) | AVG denominator excludes NULL |
| 4 | NOT IN | `NOT EXISTS` or `NOT IN (… WHERE x IS NOT NULL)` | one NULL in list → every `id<>NULL` UNKNOWN → EMPTY, no error (guest order NULL customer_id; win-back sent to nobody) |
| 5 | UNIQUE | many NULLs allowed (PG/MySQL default, NULLs distinct); PG15+ `NULLS NOT DISTINCT` option | assuming one NULL max |
| 6 | functions | `COALESCE(a,b,0)` first non-NULL · `NULLIF(a,b)` NULL if a=b → `x/NULLIF(y,0)` no div0 · `GREATEST/LEAST` PG ignore NULLs? (PG: return NULL only if all NULL; MySQL: any NULL→NULL 🟡) | arithmetic `x+NULL=NULL` propagates |
| 7 | design | NOT NULL default; nullable FK = "optionally linked" deliberate | nullable everything |
| 8 | ordering | PG NULLS LAST on ASC default? PG: NULLS LAST for ASC? Actually PG treats NULL larger: ASC→NULLS LAST, DESC→NULLS FIRST; MySQL NULL smallest: ASC first 🟡 explicit `NULLS LAST` PG | assuming same across DBs |
| CASE form | Shape | 🟢 Use | 🔴 |
|---|---|---|---|
| Searched | `CASE WHEN total>=100000 THEN 'large' WHEN total>=10000 THEN 'medium' ELSE 'small' END` | buckets, ageing 0-30/31-90/90+, labels | branch types must match (cast); first match wins, order conditions |
| Simple | `CASE status WHEN 'pending' THEN 0 WHEN 'paid' THEN 1 ELSE 2 END` | custom ORDER BY | NULL status never matches WHEN |
| In aggregate | `SUM(CASE WHEN…THEN x ELSE 0 END)` | pivot Q16 | missing ELSE→NULL groups |
| Elsewhere | WHERE/ORDER BY/GROUP BY CASE | conditional logic | giant duplicated CASE domain logic → app/lookup table |
🔵 *"NULL is unknown, comparisons never true, NOT IN with NULL returns nothing - IS NULL and NOT EXISTS."*

## 7 KEYS / CONSTRAINTS / DELETE (Q29–Q32) DB as bouncer
> 🇧🇩 সহজ বাংলায়: Key আর constraint (বাধা/নিয়ম) দিয়ে ডেটাবেস নিজেই ভুল ডেটা ঢুকতে দেয় না, app ভুল করলেও।

| Key choice | Size | Insert pattern | 🟢 Use | 🔴 Cost |
|---|---|---|---|---|
| BIGINT identity/AUTO_INCREMENT | 8 B | sequential, append-right B-tree | internal PK default, ERP tables, InnoDB clustered | guessable/enumerable `/orders/1042` leaks volume → public UUID ref + authz (never unguessability alone) |
| INT identity | 4 B, max 2,147,483,647 | sequential | small bounded tables only | overflow on orders/logs 🔴 default BIGINT |
| UUID v4 `gen_random_uuid()` | 16 B | random → page splits, fragmented index/table (InnoDB) | public/merged/offline multi-writer ids | 2× bigint, slower joins/indexes, unreadable |
| UUID v7 (time-ordered) | 16 B | roughly sequential | modern compromise public+locality | DB support varies (PG18 native uuidv7; else app/ext) 🟡 |
| Natural (email/SKU/NID) | varies | changes in real life | UNIQUE constraint, business key | as PK: email change poisons FKs; leaks meaning |
| Composite PK | sum cols | - | junction `(order_id,product_id)`, tenant `(tenant_id,id)`, balances `(product_id,branch_id)` | wider FKs; NULL not allowed in PK cols |
| No PK 🔴 | - | - | never | ambiguous update/delete, replication/dedupe break ("ORM didn't make one") |
```sql
CREATE TABLE customers (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,  -- MySQL BIGINT AUTO_INCREMENT
  email TEXT NOT NULL UNIQUE, name TEXT NOT NULL);
-- business key beside surrogate: order_no TEXT NOT NULL UNIQUE  -- 'ORD-2026-000123'
```
| FK ON DELETE | Effect | 🟢 Use | 🔴 |
|---|---|---|---|
| RESTRICT / NO ACTION | block parent delete while children exist (NO ACTION check deferrable) | money/history: product sold, customer with orders → soft-delete parent | test-customer CASCADE wiped real orders in bad design |
| CASCADE | children deleted with parent | ONLY true composition: order→items, invoice→lines, payslip→items | CASCADE everywhere = history gone |
| SET NULL | child FK→NULL (col must be nullable) | genuinely optional: employee.manager_id | on NOT NULL col impossible; loses link silently |
| SET DEFAULT | child FK→default row | rare | surprising reassignment |
| ON UPDATE CASCADE | PK change propagates | natural-key PKs (avoid) | surrogate PK never changes → moot |
🔴 **PG does NOT auto-index FK columns; MySQL InnoDB does.** Unindexed FK = slow joins + slow parent delete (child scan per delete) + wider locks/deadlocks. Index every FK in PG.
| Constraint | Enforces | Example | Notes |
|---|---|---|---|
| PRIMARY KEY | unique + NOT NULL, 1/table | `id … PRIMARY KEY` | clustered in InnoDB, plain unique B-tree in PG |
| UNIQUE (composite) | no duplicate combo; NULLs distinct default | `UNIQUE(employee_id,work_date)` attendance · `UNIQUE(tenant_id,email)` | race-proof vs app check-then-insert (two admins same SKU → 2nd fails cleanly) |
| Partial unique (PG) | unique only where predicate | `CREATE UNIQUE INDEX … ON products(sku) WHERE deleted_at IS NULL` live-only; `lower(email) WHERE deleted_at IS NULL` | soft-delete reuse answer; MySQL no partial index → generated-col trick 🟡 |
| CHECK | per-row boolean (UNKNOWN passes! 🟡 `CHECK(price>=0)` allows NULL price → add NOT NULL) | `price>=0, qty>0, check_out>check_in, total=subtotal-discount+tax, (debit>0)<>(credit>0)` | cross-row (Dr=Cr, stock across ledger) plain CHECK → txn/trigger/balance+CHECK |
| NOT NULL | value required | default posture | nullable only if unknown is real state |
| DEFAULT | omitted→value | `status DEFAULT 'pending', created_at DEFAULT now(), qty DEFAULT 0` | explicit NULL insert still NULL unless NOT NULL |
| EXCLUDE (PG GiST) | no overlapping ranges | booking `EXCLUDE USING gist (resource WITH =, during WITH &&) WHERE status<>'cancelled'` | needs btree_gist for = on bigint |
| DEFERRABLE | check at COMMIT | circular FKs, bulk load | `DEFERRABLE INITIALLY DEFERRED` |
🟢 App validation (Laravel/Zod) = UX; constraints = truth under concurrency. Need BOTH.
| Op | Rows | WHERE | Triggers | Txn | Space/identity | 🟢 Use |
|---|---|---|---|---|---|---|
| DELETE | selected | | fires | rollback | reclaimed later (vacuum); identity continues | one bad row; habits: WHERE first, SELECT first, txn, check count, COMMIT |
| TRUNCATE | ALL, fast minimal logging | | PG statement triggers only; MySQL DDL implicit commit 🟡 | PG transactional; MySQL | optional RESTART IDENTITY; FK refs block (PG CASCADE truncates those too ) | staging import empty + COPY (millions rows, minutes faster) |
| DROP | table+data+indexes gone | - | - | PG / MySQL DDL | - | remove table entirely |
🔵 *"Surrogate bigint internally, UNIQUE on natural values, UUID where public/merged."* 🔵 *"CASCADE owned children only, RESTRICT history; constraints beat app checks under races."*

## 7b DATA TYPES + SIZES (reference grid)
> 🇧🇩 সহজ বাংলায়: কোন তথ্যের জন্য কোন data type (ডেটার ধরন) আর কত জায়গা লাগে, তার হিসাব এই grid-এ।

| Type PG / MySQL | Bytes | Range / precision | 🟢 Use | 🔴 Trap |
|---|---|---|---|---|
| SMALLINT | 2 | −32,768..32,767 | small codes | status/qty overflow |
| INT / INTEGER | 4 | ±2,147,483,647 | counts, qty | ids/logs overflow → BIGINT |
| BIGINT | 8 | ±9.22×10¹⁸ | PKs, paisa minor units, counters | - |
| NUMERIC(p,s)/DECIMAL(p,s) | variable (~2 B per 4 digits + overhead) | exact decimal, p total digits s after point | money `NUMERIC(12,2)` max 9,999,999,999.99; `(14,2)` max 999,999,999,999.99 | MySQL bare DECIMAL=(10,0) eats paisa 🔴; slower than int, exactness worth it |
| REAL/FLOAT | 4 | ~6 decimal digits | measurements | money drift 0.1+0.2≠0.3 🔴 |
| DOUBLE PRECISION | 8 | ~15 decimal digits | geo/science | money 🔴 phantom dues 0.000002 |
| BOOLEAN PG / TINYINT(1) MySQL | 1 | true/false/NULL | flags (one flag, not status soup) | 3-state NULL logic |
| TEXT PG / VARCHAR(n) | variable +1–4 B header | PG text/varchar same perf, no length penalty | names, email, status+CHECK | MySQL VARCHAR row limit 65,535 B/row; TEXT index needs prefix length MySQL |
| CHAR(n) | n padded | fixed codes | currency CHAR(3) 'BDT', country CHAR(2) | padding surprises |
| DATE | 4 PG | calendar day, no zone | birth/due/work_date | datetime for pure date → zone bugs |
| TIMESTAMPTZ PG | 8 | instant, stored UTC, shown session zone | created_at/paid_at events | TIMESTAMP w/o tz = naive wall clock 🟡 |
| DATETIME MySQL | 5–8 (fsp) | naive, store UTC by convention | events (app converts Dhaka) | TIMESTAMP MySQL 4 B, 1970–2038 range 🔴 |
| INTERVAL PG | 16 | duration | `+ INTERVAL '1 month'` | - |
| UUID PG / BINARY(16) MySQL | 16 | 128-bit | public ids | CHAR(36) uuid = 36 B + slow 🔴 |
| JSONB PG / JSON MySQL | variable binary | queryable, GIN-indexable PG | sparse/variable attrs, audit old/new | JSON (text) PG no ops/index like JSONB; everything-JSONB loses FK/types |
| BYTEA/BLOB | variable | binary | tiny special cases only | files in txn DB bloat backup/replication → object storage |
| INET PG | 7/19 | IP addr | audit ip_address | text IP sorting/validation |
| Array PG `TEXT[]` | variable | list in cell | tags w/ GIN, path in recursive CTE | FK-able relations → junction |
| ENUM PG/MySQL | 4 PG | fixed label set | truly fixed sets | adding value awkward, removing near-impossible → TEXT+CHECK / lookup table |
| Row/page numbers | PG page 8 KB · InnoDB page 16 KB · PG index tuple max ≈2,704 B (⅓ page) · InnoDB index key max 3,072 B (DYNAMIC) · PG max columns 1,600 · MySQL max columns 1,016 | | | |

## 8 INDEXES: FULL MATRIX (Q33–Q37)
> 🇧🇩 সহজ বাংলায়: Index মানে বইয়ের সূচির মতো সাজানো তালিকা: খোঁজা দ্রুত হয়, কিন্তু লেখার সময় বাড়তি খরচ পড়ে।

```
B-TREE sorted balanced tree: ROOT[500] → branch[100|300][700|900] → leaves sorted+linked [10][42][87]→[100][150]→…→row ptr
1M rows ≈ 3–4 page reads (fanout ~100s/page) · equality ✔ range ✔ ORDER BY…LIMIT ✔ LIKE 'abc%' ✔ (prefix; PG needs text_pattern_ops or C collation) · LIKE '%abc' ✘
COST always: disk + every INSERT/UPDATE/DELETE maintains each index. Index ≠ free speed; don't index tiny tables/every column.
```
| Index type | Structure | Best 🟢 | Worst 🔴 | Example |
|---|---|---|---|---|
| B-tree (default) | sorted balanced tree, linked leaves | =, <, >, BETWEEN, ORDER BY+LIMIT, prefix LIKE, IN | %leading wildcard, function on col, low selectivity alone | `(customer_id, created_at DESC)` history page: 2M scan→4-page dive |
| Composite B-tree | sorted a, then b in a, then c | equality cols → one range/sort col last | b alone (no leftmost prefix; PG18+/MySQL8+ may skip-scan if a has few values); 2nd range only filters | `(branch_id=, status=, created_at range/order)` |
| Covering / INCLUDE (PG) | key cols + payload cols in leaf | index-only scan, no table visit | wide index write cost; stale visibility map → heap fetches | `(customer_id,created_at DESC) INCLUDE (total,status)` |
| Partial (PG) | B-tree on predicate subset | hot subset: pending queue, live rows | query predicate must imply index predicate | `(created_at) WHERE status='pending'` tiny |
| Expression (PG/MySQL8 functional) | B-tree on computed value | `lower(email)` login + case-insensitive unique | query must use SAME expression `lower(email)=lower($1)` | `UNIQUE(lower(email))` |
| Unique B-tree | B-tree + uniqueness | business keys, idempotency_key, composite rules | many NULLs allowed default | `UNIQUE(tenant_id,sku)` |
| Hash | hash buckets, equality only | huge equality-only lookups (rare win) | no range/order/prefix; PG hash WAL-logged since PG10 | almost always B-tree instead |
| GIN (PG) | inverted: term→row list | JSONB `@>` containment, arrays, full-text tsvector, trigram `%abc%` ILIKE | write-heavy (pending list), bigger | `USING GIN(attrs)`, `gin_trgm_ops` |
| GiST (PG) | generalized search tree | ranges overlap `&&`, geo, exclusion constraints, nearest-neighbour | exact equality less efficient than B-tree | booking EXCLUDE, tstzrange |
| BRIN (PG) | block-range min/max summary | huge append-only time-ordered tables, tiny index | randomly ordered data = useless | audit/movements by created_at, 100M+ rows |
| Full-text (PG tsvector+GIN / MySQL FULLTEXT) | inverted word index | word search, ranking | substring/fuzzy (→trigram) | product name search |
| Spatial R-tree (MySQL SPATIAL/GiST) | bounding boxes | geo contains/near | non-geo | branch/store locator |
| Clustered (InnoDB PK) | table rows physically in PK order; secondary index stores PK → extra hop to row | sequential PK range scans | random UUIDv4 PK fragments table itself; one clustered order only | bigint/UUIDv7 PK |
| PG heap + indexes | unordered heap; ALL indexes separate via ctid; MVCC updates=new row versions, vacuum cleans, visibility map→index-only | flexible indexes | update-heavy → bloat if vacuum lags; HOT updates mitigate | covering index high value |
### Composite order + sargability (Q35, Q37)
```
(leftmost prefix) index (a,b,c) serves a · a+b · a+b+c · a+c (c filters) — NOT b or c alone reliably (skip scan is a bonus, not a design)
ORDER: equality cols first (any order among them; selective-first tiebreak) → range OR sort col LAST (only one gets seek+order)
🔴 single-col indexes a,b,c hoping combine: PG may BitmapAnd, still worse than one composite esp. ORDER BY/LIMIT
SARGABLE = bare column vs constant: created_at>='2026-12-27' AND <'2026-12-28' ✔
🔴 DATE(created_at)='2026-12-27' · EXTRACT(YEAR…)=2026 · id::text='42' cast · amount+0>100 · LIKE '%abc' · lower(email) w/o expr index
```
| Index ignored / seq scan chosen | Why planner is right or fix |
|---|---|
| Tiny table (100s rows) | scan cheaper than dive; dev conclusions don't transfer to prod volume |
| Low selectivity: `status='paid'` = 90% rows | index+random heap fetches > seq scan; status valuable inside composite `(branch,status,created_at)`, not alone. Rule-of-thumb: index wins when matching ≲5–10% (depends cache/order) |
| Function/cast on column | rewrite sargable range / fix types / expression index |
| Leading wildcard | trigram GIN or full-text |
| Stale statistics after bulk import | `ANALYZE orders;` PG / `ANALYZE TABLE` MySQL; plan flip index→seq explained |
| Not leftmost prefix | reorder composite or add index for that pattern |
| OR across columns `a=? OR b=?` | may BitmapOr (PG) or seq; sometimes UNION of two indexed queries wins (UNION ALL returns a both-match row twice 🔴) - check plan |
| ORDER BY + LIMIT with matching index | no Sort node; without → sort all matches then limit |
| `!=` / `NOT IN` / `IS NOT NULL` | usually large fraction → seq scan legit |
| Type mismatch: MySQL string col = number | implicit cast → full scan; bind correct type (PG: error for text = int) |
### EXPLAIN node types (Q38 vocabulary)
| Node | Meaning | 🟢/🔴 read |
|---|---|---|
| Seq Scan | read whole table | 🔴 big table + selective filter · 🟢 small/most-rows |
| Index Scan | B-tree dive + heap fetch per row | selective ; many rows→random I/O |
| Index Only Scan | answer in index (visibility map) | fastest; Heap Fetches>0 → vacuum |
| Bitmap Index+Heap Scan | collect row ptrs, fetch in page order | medium selectivity, OR conditions |
| Nested Loop join | for each outer, probe inner (index) | 🟢 small outer + indexed inner · 🔴 huge loops= count |
| Hash Join | build hash of smaller, probe with larger | 🟢 large equi-join, no order · memory spill→batches |
| Merge Join | both inputs sorted, zip | 🟢 sorted/index order, large |
| HashAggregate / GroupAggregate | hash groups / sorted groups | spill to disk if work_mem small |
| Sort / Incremental Sort | explicit sort (+disk merge if big) | before LIMIT = index could give order |
| Limit | stop early | with index order = huge win |
| Materialize / Memoize | cache inner side | repeated probes |
| Gather / Parallel Seq Scan | parallel workers | big scans/reports; not OLTP point query |
| rows= est vs actual, loops=, actual time | estimate quality; total = time×loops | big gap → stale stats/correlated cols → ANALYZE, extended stats |
| Buffers shared hit vs read | cache vs disk pages | cold-cache first run lies; run twice |
| Filter: … Rows Removed by Filter | fetched then discarded | index not covering predicate |
```sql
EXPLAIN (ANALYZE, BUFFERS) SELECT … FROM orders
WHERE branch_id=3 AND status='paid' ORDER BY created_at DESC LIMIT 20;
-- METHOD: 1 reproduce prod-like data/params 2 EXPLAIN ANALYZE 3 expensive node (time×loops) + est-vs-actual gap
-- 4 fix ONE: index/rewrite sargable/pre-aggregate/EXISTS/fewer cols/ANALYZE/kill N+1 5 re-measure, keep before/after
-- 🔴 EXPLAIN ANALYZE EXECUTES: writes inside txn + ROLLBACK. Params matter: tiny branch vs huge branch plans differ.
-- Prod culprits: pg_stat_statements (PG) / slow-query log (MySQL); PgBouncer pooling vs connection exhaustion.
```
### N+1 (Q39)
```
1 query 100 orders + 100 lazy customer queries = 101 🐌 (invoice list 4s/501 queries → with() <100ms)
Laravel: Order::with('customer','branch')->get() (2–3 queries) · Prisma include:{customer:true} · TypeORM relations:['customer'] · flat shape→one JOIN
🔴 cache slow endpoint hides N+1 till expiry stampede · 🟡 don't eager-load everything: over-fetch wide relations; select needed cols for lists
Verify in query log / debugbar / pg_stat_statements — count queries per request, target O(1) not O(N).
```
🔵 *"B-tree log page reads; equality first, range/sort last; covering avoids table visit, partial hot subset, expression matches function, GIN containment."* 🔵 *"Reproduce → EXPLAIN ANALYZE expensive node + est/actual gap → one fix → re-measure."*

## 9 TRANSACTIONS / ISOLATION / LOCKING (Q40–Q45)
> 🇧🇩 সহজ বাংলায়: Transaction মানে কয়েকটা কাজ একসাথে হয় পুরোপুরি হবে, নয়তো একটাও না; একই ডেটা নিয়ে দুজন লড়লে কে জিতবে তাও এখানে।

| ACID | Meaning | Example | Mechanism |
|---|---|---|---|
| Atomicity | all-or-nothing | debit+credit transfer; order+items+stock+payment | BEGIN…COMMIT/ROLLBACK; crash mid-way undoes |
| Consistency | constraints true before+after | balance≥0 CHECK, FKs, Dr=Cr | constraints + app invariants in txn |
| Isolation | concurrent txns don't see half-done work (degree=level) | two cashiers, last item | MVCC snapshots + locks |
| Durability | committed survives crash/power | COMMIT returned = permanent | write-ahead log (WAL) fsync |
🔴 Autocommit: each statement own txn unless explicit `BEGIN`/`DB::transaction(...)`. Keep txn SHORT: no HTTP/user think-time inside (locks held, MVCC bloat, vacuum blocked).
### Isolation × anomalies matrix (Q41)
| Anomaly | Dirty read (uncommitted seen, may rollback) | Non-repeatable (same row changes) | Phantom (new matching rows) | Lost update | Write skew |
|---|---|---|---|---|---|
| READ UNCOMMITTED | possible | possible | possible | possible | possible |
| READ COMMITTED | prevented | possible | possible | possible w/o lock/atomic | possible |
| REPEATABLE READ (standard) | | prevented | possible (standard) | mostly prevented | possible |
| SERIALIZABLE | | | prevented | | prevented |
| Level | PG behaviour | MySQL InnoDB behaviour | Default? | Cost |
|---|---|---|---|---|
| READ UNCOMMITTED | = READ COMMITTED (never dirty, MVCC) | dirty reads possible | - | - |
| READ COMMITTED | each STATEMENT sees latest committed snapshot; row locks re-check updated row | statement snapshot-ish, locks rows read FOR UPDATE | **PG default** | least blocking/aborts |
| REPEATABLE READ | snapshot at first statement, stable whole txn; phantoms prevented in practice (snapshot isolation); serialization error 40001 on write conflict | snapshot at first read; gap/next-key locks prevent phantoms in locking reads | **MySQL InnoDB default** | stale reads long txn; retries |
| SERIALIZABLE | SSI: detects dangerous rw-dependencies incl. write-skew, aborts 40001 → **retry mandatory** | strict 2PL-ish, shared locks on reads, more blocking/deadlocks | - | most aborts/blocking |
```
MVCC one-liner: readers don't block writers, writers don't block readers; each txn sees snapshot row versions; vacuum reclaims dead versions.
🟢 Default for CRUD. RR/SER for multi-step aggregate invariants ("discount budget not exceeded") + retry loop. 🔴 blanket SER instead of atomic decrement.
Textbook trap: PG RR ≠ textbook RR (phantoms prevented); PG SER adds write-skew detection. Know YOUR DB.
```
### Oversell race + locking choice (Q42–Q43)
```
stock=1: A reads 1✔ B reads 1✔ A buys→0 B buys→−1 💥   🔴 if(stock>=qty) in PHP/JS then UPDATE = race window. Never read-then-write.
```
| Fix | Code shape | 🟢 When | Cost/failure mode |
|---|---|---|---|
| ① Atomic conditional UPDATE | `UPDATE products SET stock_qty=stock_qty-$qty WHERE id=$id AND stock_qty>=$qty` + check affected rows (1=sold,0=sold out→rollback) | simple decrement, hot rows, flash sale 200 buyers/10 units → exactly 10 succeed | must check rowcount 🔴 forgetting = silent oversell |
| ② Pessimistic `FOR UPDATE` | `BEGIN; SELECT … FOR UPDATE; decide; UPDATE; INSERT order; COMMIT;` others queue | decision needs multiple rows/reads, short hot section | blocking, deadlock risk, 🔴 hold across API call = timeout cascade; lock late commit early |
| ③ Optimistic version | `UPDATE docs SET body=$b, version=version+1 WHERE id=$id AND version=$seen` 0 rows→reload/retry | cold rows, user think-time (article/profile edit), low contention | retry UX; hot row → retry storms |
| Backstop CHECK | `CHECK(stock_qty>=0)` | always | catches forgotten code path, error not graceful alone |
| `FOR SHARE` | shared lock, others read not write | parent must not change during child insert | blocks writers |
| `FOR UPDATE NOWAIT` | fail immediately if locked | fail-fast UX, avoid queues | error handling |
| `FOR UPDATE SKIP LOCKED` | skip locked rows | **DB job queue**: workers grab different jobs `WHERE status='queued' ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED` no double-process | not for consistent reads/reports |
| Advisory lock PG | `pg_advisory_xact_lock(key)` | serialize app-level critical section (cron singleton, per-tenant job) | app must cooperate; xact variant auto-release |
| Table lock | `LOCK TABLE … IN EXCLUSIVE MODE` | rare DDL/maintenance | blocks everyone 🔴 |
| Deadlock (Q44) | Detail |
|---|---|
| Shape | A locks row1 wants row2; B locks row2 wants row1 → cycle; DB kills victim (PG 40P01, MySQL 1213) |
| Normal? | yes under concurrency, not broken DB |
| Prevent | consistent global lock order (ascending id: transfer 5↔9 lock 5 then 9 either direction), short txns, index FK/WHERE cols (missing index→wider/gap locks esp. MySQL), lock late |
| Handle | catch → retry WHOLE txn from BEGIN (few times, small backoff+jitter); 🔴 retry only failed statement (txn aborted) |
| Diagnose | PG log_lock_waits/deadlock log, pg_locks+pg_stat_activity; MySQL SHOW ENGINE INNODB STATUS |
### Idempotency (Q45)
```sql
CREATE TABLE payments (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  idempotency_key TEXT NOT NULL UNIQUE, order_id BIGINT NOT NULL REFERENCES orders(id),
  amount NUMERIC(12,2) NOT NULL);
INSERT INTO payments(idempotency_key,order_id,amount) VALUES ($key,$order,$amt)
ON CONFLICT (idempotency_key) DO NOTHING RETURNING id;  -- empty→already done, fetch+return original
-- Key: client/caller-supplied, STABLE per logical op (UUID per checkout attempt) 🔴 server-per-request key = no protection
-- Covers double-click, network retry, webhook redelivery (gateway sent twice→2nd conflict, ack, no double-credit)
-- App check-first races; UNIQUE constraint is mechanism. Same pattern: booking creation, stock movement ref, job dedupe.
```
🔵 *"Atomic conditional update + affected-rows + CHECK; never read-then-write."* 🔵 *"Pessimistic short hot, optimistic cold edits, SKIP LOCKED queues; deadlock retry from BEGIN."*

## 10 NORMALIZATION / DENORMALIZATION (Q46–Q47)
> 🇧🇩 সহজ বাংলায়: Normalization মানে একই তথ্য বারবার না রেখে ঠিক জায়গায় একবার রাখা, যাতে বদলালে সব জায়গায় মিল থাকে।

| Form | Rule | Violation example | Fix |
|---|---|---|---|
| 1NF atomic | no repeating groups/comma lists | `items_csv='3,5,9'`, phone1/phone2/phone3 | junction/child rows |
| 2NF whole-key | non-key depends on WHOLE composite key | qty on products (depends order+product pair) | qty on order_items |
| 3NF nothing-but-key | no transitive dependency | branch_city copied on every order; customer_phone on every order | store branch_id/customer_id, join |
| BCNF (mention) | every determinant is candidate key | overlapping candidate keys | design 3NF, mention BCNF |
```
Anomalies killed: update (branch rename 10k orders, miss some) · insert (can't add branch w/o order) · delete (last order deleted→branch info lost)
BAD orders(id,customer_name,customer_phone,items_csv,branch_city) → customers/branches/orders/order_items/products, each fact ONCE
🟢 Snapshot ≠ sin: order_items.unit_price at sale, invoice customer name — historical fact MUST NOT change when master changes.
```
| Denormalize 🟢 measured only | Shape | Refresh owner required |
|---|---|---|
| Cached total | orders.total maintained from items in same txn | txn code + reconcile job |
| Summary table | daily_branch_sales aggregates | schedule + staleness label "updated 12:00" (8M orders 3s→20ms) |
| Materialized view | `CREATE MATERIALIZED VIEW …; REFRESH MATERIALIZED VIEW CONCURRENTLY …` (unique index needed) | cron; concurrent=no read block |
| Search index / JSONB snapshot | denormalized read model | sync pipeline, rebuild path |
| 🔴 Day-one "for performance" | no measurement, indexes untried | copy drifts → two revenues, finance finds both |
🔵 *"1NF atomic, 2NF whole-key, 3NF nothing-but-the-key; denormalize only measured pain + refresh plan."*

## 11 PAGINATION (Q48)
> 🇧🇩 সহজ বাংলায়: Pagination মানে পাতা ধরে ডেটা দেখানো; OFFSET গভীরে গেলে ধীর আর সরে যায়, keyset শেষ দেখা মান থেকে শুরু করে।

| | OFFSET `LIMIT 20 OFFSET 100000` | KEYSET/cursor `WHERE (created_at,id)<($last_ts,$last_id) ORDER BY created_at DESC,id DESC LIMIT 20` |
|---|---|---|
| DB work | scans+discards 100,000 rows, linearly slower deep (export page ~5000 timeout) | index seek to cursor, ~equal ms any depth |
| Stability | inserts between pages → dupes/skips drift | stable under inserts |
| Page numbers | "page 7 of 42", jump anywhere | next/prev only (cursor opaque to client) |
| 🟢 Use | admin grids, shallow depth | feeds, infinite scroll, APIs, big tables, exports |
| Needs | ORDER BY unique tiebreak | index `(created_at DESC,id DESC)`, tuple comparison PG; MySQL expand `(created_at<$ts OR (created_at=$ts AND id<$id))` |
🔴 LIMIT w/o ORDER BY undefined · ORDER BY created_at alone nondeterministic ties → add id · `COUNT(*)` total per page on huge filter → cache/approximate/`EXPLAIN` estimate when acceptable.
🔵 *"OFFSET discards and drifts; keyset seeks by last sort key, fast and stable at any depth."*

## 12 ERP REPORTS: canonical builds (Q49–Q52)
> 🇧🇩 সহজ বাংলায়: ERP report-এর তৈরি নকশা: খালি মাসে শূন্য দেখানো, stock-এর খাতা, বকেয়া আর প্রতি দলে সেরা N বের করা।

```sql
-- Q49 Branch×month zeros: grid CROSS + LEFT + filter in ON + COALESCE (empty month=0 not missing; averages honest)
WITH months AS (SELECT generate_series(DATE '2026-01-01',DATE '2026-12-01',INTERVAL '1 month')::date AS month)
SELECT b.name,m.month,COUNT(o.id) AS orders,COALESCE(SUM(o.total),0) AS revenue
FROM branches b CROSS JOIN months m
LEFT JOIN orders o ON o.branch_id=b.id AND o.status='paid'
  AND o.created_at>=m.month AND o.created_at<m.month+INTERVAL '1 month'   -- 🔴 status in WHERE collapses grid
GROUP BY b.id,b.name,m.month ORDER BY b.name,m.month;
-- MySQL: numbers/calendar table instead of generate_series
```
```sql
-- Q50 Stock from ledger: SUM signed deltas; low-stock HAVING; cached balance same-txn when POS-hot (schema sheet)
SELECT p.sku,p.name,sm.branch_id,SUM(sm.qty_delta) AS stock_on_hand
FROM stock_movements sm JOIN products p ON p.id=sm.product_id
GROUP BY p.id,p.sku,p.name,sm.branch_id HAVING SUM(sm.qty_delta)<p.reorder_level;
-- 🔴 stock_qty column only: first mismatch unexplainable. Ledger found duplicate sale-out from retry.
```
```sql
-- Q51 Due + ageing: pre-aggregate payments (no multiplication), due>0, CASE buckets, NUMERIC money
WITH paid AS (SELECT invoice_id,SUM(amount) AS paid_amount FROM payments GROUP BY invoice_id)
SELECT i.id,c.name,i.total,COALESCE(p.paid_amount,0) AS paid,
  i.total-COALESCE(p.paid_amount,0) AS due,
  CASE WHEN i.due_date>=CURRENT_DATE THEN 'not due'
       WHEN CURRENT_DATE-i.due_date<=30 THEN '1-30 days'
       WHEN CURRENT_DATE-i.due_date<=90 THEN '31-90 days' ELSE '90+ days' END AS ageing
FROM invoices i JOIN customers c ON c.id=i.customer_id
LEFT JOIN paid p ON p.invoice_id=i.id
WHERE i.status<>'cancelled' AND i.total-COALESCE(p.paid_amount,0)>0 ORDER BY i.due_date;
-- collection priority: 90+ first. 🔴 join payments direct + SUM(i.total) = multiplication.
```
```sql
-- Q52 Top-3 per branch: aggregate FIRST, ROW_NUMBER partition, filter outside (LIMIT 3 = top overall 🔴)
WITH product_sales AS (
  SELECT o.branch_id,i.product_id,SUM(i.qty) AS qty_sold,SUM(i.qty*i.unit_price) AS revenue
  FROM order_items i JOIN orders o ON o.id=i.order_id AND o.status='paid'
  GROUP BY o.branch_id,i.product_id),
ranked AS (SELECT *,ROW_NUMBER() OVER (PARTITION BY branch_id ORDER BY revenue DESC) AS rn FROM product_sales)
SELECT b.name AS branch,p.name AS product,r.qty_sold,r.revenue
FROM ranked r JOIN branches b ON b.id=r.branch_id JOIN products p ON p.id=r.product_id
WHERE r.rn<=3 ORDER BY b.name,r.rn;  -- RANK instead if ties both appear (>3 rows, say so)
```
| Report combo | Ingredients |
|---|---|
| Branch dashboard zero-sales | LEFT JOIN + COUNT(o.id) + COALESCE(SUM,0) + status in ON |
| Unique customers + orders + revenue/branch | COUNT(*) + COUNT(DISTINCT customer_id) + SUM(total) WHERE paid |
| Cash/card/bKash daily | SUM(CASE WHEN method=… ) conditional agg |
| Churn: bought last yr not this | EXCEPT / NOT EXISTS anti-join with date ranges |
| Duplicate emails | GROUP BY email HAVING COUNT(*)>1 → clean → UNIQUE (NULLs one group) |
| Never-sold products qty 0 | LEFT JOIN items + COALESCE(SUM(qty),0) |
| Salary > manager / 2nd highest | self-join / MAX<MAX or DENSE_RANK=2 |

## 13 OPTIMIZATION DECISION TREE + NUMBERS
> 🇧🇩 সহজ বাংলায়: Query ধীর হলে কোন ধাপে দেখবা আর কোন সংখ্যা দেখে সিদ্ধান্ত নিবা, তার গাছ-ছবি (decision tree)।

```mermaid
flowchart TD
    A["Slow query reported"] --> B["Reproduce with prod-like volume and params<br/>pg stat statements or slow log"]
    B --> C["EXPLAIN ANALYZE BUFFERS<br/>find expensive node time times loops"]
    C --> D{"Seq scan on big table<br/>with selective filter?"}
    D -->|"Yes"| E{"Predicate sargable<br/>bare column vs constant?"}
    E -->|"No"| F["Rewrite range, fix cast,<br/>or expression index"]
    E -->|"Yes"| G["Add or reorder composite index<br/>equality then range, INCLUDE payload"]
    D -->|"No"| H{"Estimate vs actual<br/>far apart?"}
    H -->|"Yes"| I["ANALYZE for stats<br/>check correlated columns"]
    H -->|"No"| J{"Many queries per request<br/>N plus 1?"}
    J -->|"Yes"| K["Eager load or JOIN<br/>verify query count in log"]
    J -->|"No"| L{"Sort before LIMIT<br/>or huge aggregation?"}
    L -->|"Yes"| M["Index provides order<br/>pre-aggregate, summary, materialized view"]
    L -->|"No"| N["Select fewer columns<br/>keyset pagination, pooling, replica for reports"]
    F --> O["Re-measure one change<br/>keep before and after numbers"]
    G --> O
    I --> O
    K --> O
    M --> O
    N --> O
```
| Number hook | Value |
|---|---|
| B-tree depth | 1M rows ≈3–4 page reads; 100M ≈4–5 (fanout 100s) |
| CROSS accident | 10k×10k=100M rows |
| N+1 | 100 orders=101 queries; real 501 queries 4s→<100ms eager |
| Index selectivity | wins ≲5–10% matched (rule of thumb, cache/order dependent) |
| OFFSET depth | page 5000×20 discards ~100k rows/page; keyset O(page) |
| Page sizes | PG 8 KB, InnoDB 16 KB |
| Money | NUMERIC(12,2) ≤9,999,999,999.99 |
| Latency feel (typical, not promise) | index point lookup sub-ms–few ms cached · seq scan 5M rows 100ms–seconds · network round trip per query adds ms × N+1 |
| Connection math | each PG connection ~MBs RAM; pool (PgBouncer txn mode) before raising max_connections |

## 🔴 TRAP WALL + MCQ RAPID FIRE (15)
> 🇧🇩 সহজ বাংলায়: সবচেয়ে বেশি ধরা খাওয়ার জায়গাগুলো আর ছোট MCQ: উত্তর দেখার আগে নিজে বলো।

| # | | |
|---|---|---|
| 1 | alias/SUM/window in WHERE | HAVING / outer query |
| 2 | LEFT+WHERE on right | filter in ON |
| 3 | COUNT(*) after LEFT = fake 1 | COUNT(right.id) |
| 4 | SUM parent after 1:N join | pre-aggregate/EXISTS |
| 5 | NOT IN + NULL = ∅ | NOT EXISTS |
| 6 | `=NULL`, `<>` drops NULLs | IS NULL / IS DISTINCT FROM |
| 7 | DISTINCT hiding dupes | EXISTS, find cardinality |
| 8 | forgotten ON/comma join | explicit JOIN…ON |
| 9 | GROUP BY name; SELECT * GROUP BY | group by id; grouped-or-aggregated |
| 10 | SUM empty assumed 0 | NULL → COALESCE |
| 11 | LIMIT 1 OFFSET 1 2nd salary | MAX<MAX / DENSE_RANK=2 |
| 12 | DATE(col)=day, LIKE '%x', cast | sargable range, trigram, fix type |
| 13 | read-then-write stock | atomic UPDATE+rowcount+CHECK |
| 14 | FK unindexed PG; index (a,b) for b alone | index FKs; leftmost prefix |
| 15 | SUM(DISTINCT total) fix; HAVING row filter; DISTINCT+ORDER BY non-selected | pre-agg; WHERE; select it or drop DISTINCT |
MCQ: COUNT WHERE col=NULL→0 · defaults PG RC/MySQL RR · UNION dedupe vs ALL keep · DELETE row/WHERE/txn vs TRUNCATE whole/fast · money NUMERIC never FLOAT.

## DRILLS: write <3 min each, answers in one line
> 🇧🇩 সহজ বাংলায়: নিজে হাতে query লেখার অনুশীলনী; প্রতিটা ৩ মিনিটের মধ্যে, উত্তর এক লাইনে মিলিয়ে নাও।

| # | Drill | Answer shape |
|---|---|---|
| 1 | never ordered | NOT EXISTS anti-join |
| 2 | earn > manager | self-join e/m salary compare |
| 3 | 2nd salary; Nth/dept | MAX<MAX; DENSE_RANK partition dr=2 |
| 4 | duplicate emails | GROUP BY email HAVING COUNT(*)>1 |
| 5 | branch revenue >100000 in 2026 | JOIN branches, WHERE paid+half-open year, GROUP BY b.id,b.name, HAVING SUM>100000, ORDER BY revenue |
| 6 | latest order/customer | ROW_NUMBER partition customer ORDER BY created_at DESC,id DESC rn=1 |
| 7 | running daily sales | daily CTE + SUM(sales) OVER (ORDER BY day) |
| 8 | all products qty sold incl 0 | LEFT JOIN items COALESCE(SUM(qty),0) |
| 9 | MoM change 2026 | monthly CTE + revenue−LAG(revenue) |
| 10 | sell 2 of product 7 | atomic UPDATE qty>=2 + affected-rows in order txn |
| 11 | NOT IN zero rows why | NULL in subq → UNKNOWN; NOT EXISTS |
| 12 | index branch/status/created+total | `(branch_id,status,created_at DESC) INCLUDE(total)` equality→range+covering |

## 🔵 INTERVIEW LINES (say aloud)
> 🇧🇩 সহজ বাংলায়: ইন্টারভিউতে মুখে বলার তৈরি লাইন; প্রতিটার শেষে বাংলায় মানে দেওয়া আছে।

1. *"FROM/JOIN→WHERE→GROUP→HAVING→SELECT→ORDER→LIMIT; alias born at SELECT."* 🇧🇩 মানে: চলার ক্রম FROM থেকে LIMIT; alias (ডাকনাম) SELECT-এ জন্ম নেয়, তার আগে ব্যবহার করা যায় না।
2. *"WHERE rows before grouping, HAVING groups after aggregation."* 🇧🇩 মানে: WHERE group করার আগে row বাছে, HAVING হিসাবের পরে group বাছে।
3. *"LEFT keeps left+NULLs; right filters in ON else INNER; anti NOT EXISTS never NOT IN."* 🇧🇩 মানে: LEFT join বাঁ দিকের সব row রাখে; ডান দিকের শর্ত ON-এ না দিলে সেটা INNER হয়ে যায়; মিল নেই খুঁজতে NOT EXISTS।
4. *"EXISTS semi-join once per left row; 1:N multiplies parent - pre-aggregate before summing money."* 🇧🇩 মানে: EXISTS প্রতি বাঁ row একবারই দেখে; এক-অনেক join টাকার হিসাব ফুলিয়ে দেয়, আগে যোগ করে নাও।
5. *"COUNT(*) rows, COUNT(col) non-NULL; SUM/AVG empty NULL, COALESCE; SUM(CASE) pivots one pass."* 🇧🇩 মানে: COUNT(*) সব row গোনে, COUNT(column) NULL বাদে; খালি হলে SUM/AVG NULL দেয়, COALESCE দিয়ে শূন্য বসাও।
6. *"ROW_NUMBER unique, RANK skips, DENSE doesn't; latest/top-N rn filter outside; LAG neighbours."* 🇧🇩 মানে: ROW_NUMBER প্রতিটা আলাদা নম্বর, RANK নম্বর লাফ দেয়, DENSE দেয় না; সেরা বা সর্বশেষ বাছতে বাইরে filter করো।
7. *"Recursive CTE anchor UNION ALL step + cycle guard; UNION ALL default over UNION."* 🇧🇩 মানে: Recursive CTE ধাপে ধাপে গাছ বেয়ে ওঠে, চক্রে আটকানোর পাহারা রাখো; সাধারণত UNION ALL-ই ঠিক।
8. *"NULL unknown, cmp never true, NOT IN+NULL empty - IS NULL, COALESCE, NULLIF."* 🇧🇩 মানে: NULL অজানা, তুলনায় সত্য হয় না, NOT IN-এ NULL থাকলে ফল খালি; IS NULL আর COALESCE ব্যবহার করো।
9. *"Bigint surrogate, natural UNIQUE, UUID public; CASCADE owned, RESTRICT history, index PG FKs."* 🇧🇩 মানে: ভিতরে bigint পরিচয়, ব্যবসার মান UNIQUE, বাইরে UUID; নিজের জিনিস CASCADE, ইতিহাস RESTRICT দিয়ে বাঁচাও।
10. *"B-tree log reads, equality→range, covering/partial/expression/GIN; ignored: function, cast, %wildcard, low selectivity, stale stats."* 🇧🇩 মানে: Index সাজানো তালিকা বলে খোঁজা দ্রুত; column-এ function বা শুরুতেই % থাকলে index কাজ করে না।
11. *"EXPLAIN ANALYZE: expensive node + est/actual gap, one fix, re-measure; N+1 eager load."* 🇧🇩 মানে: EXPLAIN ANALYZE দিয়ে দেখো কোন ধাপ সবচেয়ে দামি, একটা ঠিক করে আবার মাপো; N+1 eager load-এ সারাও।
12. *"ACID; RC no dirty, RR no non-repeatable, SER no phantom/write-skew at retry cost; PG RC default, MySQL RR."* 🇧🇩 মানে: Isolation যত কড়া, ভুল তত কম, কিন্তু আবার চেষ্টার খরচ তত বেশি; PostgreSQL-এ RC, MySQL-এ RR সাধারণ।
13. *"Oversell atomic UPDATE+rowcount+CHECK; pessimistic hot, optimistic cold, SKIP LOCKED queue, deadlock consistent order+retry BEGIN, idempotency key+UNIQUE."* 🇧🇩 মানে: Stock কমানো এক atomic UPDATE-এ করো; গরম row-তে lock, ঠান্ডায় version, queue-তে SKIP LOCKED, retry-তে idempotency key।
14. *"1NF atomic, 2NF whole-key, 3NF nothing-but-key; snapshot history correct; denormalize measured+refresh."* 🇧🇩 মানে: তথ্য এক জায়গায় একবার রাখো; ইতিহাসের snapshot ঠিক আছে; denormalize শুধু মেপে, হালনাগাদের ব্যবস্থাসহ।
15. *"Keyset seeks last key stable any depth; OFFSET discards+drifts; grid CROSS+LEFT+COALESCE zeros."* 🇧🇩 মানে: Keyset শেষ দেখা মান থেকে শুরু করে বলে গভীর পাতাতেও স্থির; OFFSET বাদ দেয় আর সরে যায়; খালি ঘরে শূন্য বসাও।

## 60-SECOND DRILL
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে পুরো বিষয়টা মুখে বলার অনুশীলনী: থামা যাবে না, ধাপ বাদ দেওয়া যাবে না।

```
0-10 pipeline F-W-G-H-S-D-O-L alias@SELECT WHERE/HAVING · 10-25 joins matrix+ON/WHERE+multiplication
25-35 COUNT/SUM-NULL/pivot · RN/RANK/DENSE 100,100,90 · LAG/running/rn=1 · 35-45 NULL 6 rules, B-tree equality→range, ignored list, EXPLAIN 4 steps
45-60 ACID, isolation ladder+defaults, atomic oversell, deadlock/idempotency, keyset vs OFFSET. Say 3 🔵 lines.
```

## OPERATOR / FUNCTION QUICK GRID (supporting density)
> 🇧🇩 সহজ বাংলায়: Operator আর function-এর ছোট তালিকা: কোনটা কী করে, দ্রুত দেখে নেওয়ার জন্য।

| Area | Forms | 🔴 |
|---|---|---|
| Compare | `= <> != < <= > >=` · `BETWEEN a AND b` inclusive both ends · `IN (…)` · `IS NULL` · `IS DISTINCT FROM` | BETWEEN timestamps end-day misses 23:59:59.999 → half-open range |
| Logic | AND binds tighter than OR → parenthesize `(a OR b) AND c` · NOT | precedence bugs in WHERE |
| Pattern | `LIKE 'abc%'` prefix index (PG: text_pattern_ops) · `ILIKE` PG case-insens · `%` any run, `_` one char, ESCAPE | `'%abc'` no B-tree → trigram GIN |
| String | `lower/upper/trim/length/substring/concat ||` PG · MySQL CONCAT | function on col in WHERE kills index unless expr index |
| Numeric | `ROUND(x,2)` half-away PG numeric · `ABS/CEIL/FLOOR` · `x/NULLIF(y,0)` · int/int = int division PG/MySQL DIV | `1/2=0` PG int → `1.0/2` or cast for % |
| Date | `now()/CURRENT_DATE` · `created_at + INTERVAL '30 days'` · `AGE/EXTRACT(epoch…)` · `DATE_TRUNC` | EXTRACT in WHERE filter; naive vs tz |
| Conditional | CASE · COALESCE · NULLIF · GREATEST/LEAST (NULL semantics differ PG/MySQL) | type mismatch branches |
| Aggregate extra | `STRING_AGG(name,', ' ORDER BY name)` PG / GROUP_CONCAT MySQL (length cap) · `BOOL_OR` | unbounded string agg memory |
| Upsert | PG `INSERT … ON CONFLICT (key) DO UPDATE SET … RETURNING` · MySQL `ON DUPLICATE KEY UPDATE` | conflict target must match unique index; race-safe vs check-then-insert |
| Returning | PG `RETURNING id` insert/update/delete · MySQL last_insert_id | assuming MySQL RETURNING (MariaDB only) |
| CTE write | PG data-modifying CTE `WITH moved AS (DELETE … RETURNING *) INSERT … SELECT FROM moved` | side-effect ordering surprises |

## COVERAGE CHECKLIST: every topic Q → where encoded (52/52)
> 🇧🇩 সহজ বাংলায়: কোন প্রশ্নের উত্তর কোথায় আছে তার তালিকা; বাদ পড়ল কিনা এখানে যাচাই করো।

| Q# | Topic question | Encoded in |
|---|---|---|
| Q1 | Execution order | §1 pipeline table+code, hero map |
| Q2 | WHERE vs HAVING | §1 table, code, 🔵 |
| Q3 | DISTINCT smell | §1 verdict table |
| Q4 | INNER JOIN | §2 matrix row+example rows |
| Q5 | LEFT JOIN | §2 matrix, COUNT trap |
| Q6 | RIGHT/FULL OUTER | §2 matrix, reconciliation, MySQL sim |
| Q7 | CROSS JOIN | §2 matrix, grid Q49 |
| Q8 | SELF JOIN | §2 matrix+code earn>manager |
| Q9 | Anti-join | §2 matrix+code, NOT IN warning |
| Q10 | Semi-join EXISTS | §2 matrix+code |
| Q11 | ON vs WHERE LEFT | §2 dedicated block+rule |
| Q12 | Row multiplication | §2 block, fixes, SUM DISTINCT trap |
| Q13 | Multi-condition/3+ tables | §2 multi-join table |
| Q14 | GROUP BY rules | §3 rule table |
| Q15 | COUNT variants | §3 COUNT matrix |
| Q16 | Conditional aggregation | §3 pivot code |
| Q17 | Aggregates NULL/empty | §3 aggregate table |
| Q18 | GROUP BY dates/tz | §3 date table |
| Q19 | ROW_NUMBER/RANK/DENSE | §4 grid+tie picture |
| Q20 | Latest per group | §4 code, DISTINCT ON, tiebreak |
| Q21 | Running total/moving avg | §4 grid rows, frame traps |
| Q22 | LAG/LEAD | §4 grid+monthly code |
| Q23 | Scalar/IN/EXISTS | §5 table |
| Q24 | CTEs | §5 table, PG12 inline/MATERIALIZED |
| Q25 | Recursive CTE | §5 table+org code+cycle guard |
| Q26 | UNION/ALL/INTERSECT/EXCEPT | §5 table |
| Q27 | NULL rules | §6 8-rule table, NOT IN |
| Q28 | CASE | §6 CASE table |
| Q29 | PK surrogate/natural/UUID | §7 key table |
| Q30 | FK ON DELETE | §7 FK table, PG FK index |
| Q31 | UNIQUE/CHECK/NOT NULL/DEFAULT | §7 constraint table |
| Q32 | DELETE/TRUNCATE/DROP | §7 op table |
| Q33 | B-tree how | §8 diagram+cost |
| Q34 | Clustered/heap/InnoDB | §8 index matrix last rows |
| Q35 | Composite order | §8 composite block |
| Q36 | Covering/partial/expression/GIN | §8 index matrix |
| Q37 | Index ignored | §8 ignored table+sargable |
| Q38 | EXPLAIN method | §8 node table+method code, §13 tree |
| Q39 | N+1 | §8 N+1 block |
| Q40 | ACID | §9 ACID table |
| Q41 | Isolation anomalies | §9 anomaly+level matrices, defaults |
| Q42 | Oversell race | §9 race+fix table |
| Q43 | Optimistic vs pessimistic | §9 locking table incl SKIP LOCKED |
| Q44 | Deadlocks | §9 deadlock table |
| Q45 | Idempotency | §9 code+key rules |
| Q46 | 1NF/2NF/3NF | §10 table+anomalies |
| Q47 | Denormalize when | §10 denorm table |
| Q48 | OFFSET vs keyset | §11 matrix |
| Q49 | Branch×month zeros | §12 code |
| Q50 | Stock ledger query | §12 code |
| Q51 | Due ageing | §12 code |
| Q52 | Top N per group | §12 code |
| + | 12 drills + 15 MCQ + exit checklist | drills table, trap wall/MCQ, 🔵 lines |

## LOCKING CHOICE TREE (Q42–Q44 visual)
> 🇧🇩 সহজ বাংলায়: একই ডেটা দুজন একসাথে বদলাতে চাইলে কোন lock (তালা) ব্যবহার করবা, তার সিদ্ধান্তের ছবি।

```mermaid
flowchart TD
    A["Concurrent write conflict possible?"] -->|"No"| B["Plain update with constraints"]
    A -->|"Yes, simple decrement or balance"| C["Atomic conditional UPDATE<br/>check affected rows plus CHECK"]
    A -->|"Yes, multi-row decision, short"| D["SELECT FOR UPDATE<br/>consistent lock order, commit early"]
    A -->|"Yes, user think-time, cold row"| E["Optimistic version column<br/>0 rows means reload and retry"]
    A -->|"Queue workers claim jobs"| F["FOR UPDATE SKIP LOCKED<br/>each worker different row"]
    A -->|"Retry or double-click"| G["Idempotency key plus UNIQUE<br/>return original result"]
    C --> H["Deadlock or serialization error<br/>retry whole txn from BEGIN with backoff"]
    D --> H
    E --> H
```

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/sql.md) · [Glossary](../glossary-bangla.md) · Next: [Schema Design](schema-design.md)
