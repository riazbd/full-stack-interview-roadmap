# SQL Masterclass — From Zero to Senior Interview Level

> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/sql.md) · 🏠 Memory palace room: **Kitchen** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["Tables and joins"] --> B["Indexes and EXPLAIN"] --> C["Transactions and races"] --> D["Say the interview line"]
```


> For a full-stack engineer (TypeScript/Node, Laravel, React, PostgreSQL/MySQL) preparing for Dhaka ERP/business-software firms and remote senior roles.
> Simple, clear English. Every hard word is explained when it first appears.
> **How to use:** Read in order. For each question, first try to say the answer aloud in your own words. Then read. Then type the SQL yourself — do not copy-paste. Do the drills at the end without looking, then check answers. Repeat until you can write every query in under 3 minutes.
> **Dialect:** Examples are PostgreSQL first (your main DB), with MySQL differences noted. `SERIAL`/`BIGSERIAL` in Postgres ≈ `AUTO_INCREMENT` in MySQL. Placeholders like `$1` (Postgres) / `?` (MySQL) mean "value sent safely by the app" — never paste user input into SQL text (that is SQL injection, an attacker tricking your query).

## The one mental model that makes SQL easy

A table is like a spreadsheet: rows (records) and columns (fields). A query is a **pipeline** (assembly line): data flows step by step, each step can filter, combine, group, or sort it. Almost every SQL confusion disappears when you know the order the steps *actually* run — which is not the order you write them.

**Running example schema** (used through this whole file — an ERP/shop system):

```sql
branches(id, name, city)
customers(id, name, email, branch_id, created_at)
products(id, sku, name, price, stock_qty)
orders(id, customer_id, branch_id, status, total, created_at)        -- status: 'pending','paid','shipped','cancelled'
order_items(id, order_id, product_id, qty, unit_price)
payments(id, order_id, amount, method, paid_at)
employees(id, name, manager_id, department, salary, hired_at)
```

---

## Part 1 — How a query really runs

### Q: In what order does SQL execute my query, and why does it matter?

**What (ki):** You write `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT`, but the database runs it in this order:
`FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`.

**Why (keno):** This explains classic errors: you cannot use a `SELECT` alias (nickname) in `WHERE`, because `WHERE` runs before `SELECT` creates the alias. You *can* use it in `ORDER BY`, because that runs after.

**How (kivabe):**
```sql
SELECT branch_id, SUM(total) AS revenue   -- alias "revenue" born here (step 5)
FROM orders                                -- step 1: get rows
WHERE status = 'paid'                      -- step 2: filter rows
GROUP BY branch_id                         -- step 3: make groups
HAVING SUM(total) > 100000                 -- step 4: filter groups
ORDER BY revenue DESC                      -- step 6: alias works here
LIMIT 5;                                   -- step 7
-- WHERE revenue > 100000  → ERROR: column "revenue" does not exist
```

**When / When NOT (kokhon):** Always keep this order in mind when debugging "column does not exist" or when deciding WHERE vs HAVING.

**Real-world scenario:** A sales report filters `WHERE total > 0` but groups by branch — a junior writes `WHERE SUM(total) > 100000` and gets an error, because aggregates (SUM etc.) do not exist yet at WHERE time. The fix is `HAVING`.

**Interview line:** "SQL executes FROM and JOIN first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY, and LIMIT — so aliases exist only from SELECT onwards."

**Trap:** Thinking SQL runs top-to-bottom like normal code. It does not; it is declarative — you say *what* you want, the database chooses *how*.

### Q: WHERE vs HAVING — what is the real difference?

**What (ki):** `WHERE` filters individual rows *before* grouping. `HAVING` filters whole groups *after* `GROUP BY` and aggregation.

**Why (keno):** Filtering early in `WHERE` is faster (fewer rows to group) and is the only place row conditions belong. `HAVING` exists for conditions on aggregates like `COUNT(*) > 5`.

**How (kivabe):**
```sql
-- Customers with more than 3 paid orders in 2026
SELECT customer_id, COUNT(*) AS order_count
FROM orders
WHERE status = 'paid' AND created_at >= '2026-01-01'   -- row filter, before grouping
GROUP BY customer_id
HAVING COUNT(*) > 3;                                    -- group filter, after grouping
```

**When / When NOT (kokhon):** Use WHERE for everything that does not need an aggregate. Use HAVING only for aggregate conditions. Never put a plain row condition in HAVING just because it "works" — it is slower and confuses readers.

**Real-world scenario:** ERP due-payment report: "branches whose total unpaid amount is over 5 lakh" — unpaid filter goes in WHERE, the 5-lakh total test goes in HAVING.

**Interview line:** "WHERE filters rows before grouping; HAVING filters groups after aggregation."

**Trap:** `HAVING status = 'paid'` without grouping on it — Postgres rejects it; MySQL in loose mode may silently pick a random row's value. Both are bugs.

### Q: What does DISTINCT do, and when is it a smell (warning sign)?

**What (ki):** `SELECT DISTINCT` removes duplicate rows from the final result.

**Why (keno):** Sometimes duplicates are real (list cities we have branches in). Often duplicates mean your JOIN multiplied rows (see Part 2) and DISTINCT is hiding the bug.

**How (kivabe):**
```sql
SELECT DISTINCT city FROM branches;                 -- legit use
SELECT DISTINCT c.id, c.name                        -- smell: why were there dupes?
FROM customers c JOIN orders o ON o.customer_id = c.id;
-- Better: EXISTS (semi-join, Part 2) — "customers who have any order"
```

**When / When NOT (kokhon):** Use for true "unique values" lists. Do NOT use to fix a JOIN you don't understand — first ask *why* rows repeated.

**Real-world scenario:** A customer dropdown showed the same customer 40 times after joining orders. DISTINCT "fixed" the UI but the same bug later inflated a revenue SUM. Root cause was row multiplication.

**Interview line:** "DISTINCT is for genuinely unique lists; if I need it after a join, I first check whether the join is multiplying rows."

**Trap:** `COUNT(DISTINCT customer_id)` is different and very useful (count unique customers) — that one is not a smell.

---

## Part 2 — Joins (the #1 interview topic)

Think of a join as: "For each row on the left, find matching rows on the right; combine them into wider rows." The join *type* decides what happens when there is **no match**.

### Q: INNER JOIN — what, why, how?

**What (ki):** Keeps only rows that match on **both** sides. No match → row disappears.

**Why (keno):** Most reports want only real matches: orders *with* their customer names.

**How (kivabe):**
```sql
SELECT o.id, c.name, o.total
FROM orders o
INNER JOIN customers c ON c.id = o.customer_id
WHERE o.status = 'paid';
-- "JOIN" alone means INNER JOIN. Always write the ON condition.
```

**When / When NOT (kokhon):** Use when unmatched rows are meaningless. Do NOT use when you must show parents with zero children (branch with no sales must still appear with 0) — that needs LEFT JOIN.

**Real-world scenario:** Invoice list showing customer name: every order has a customer (foreign key guarantees it), so INNER JOIN is correct and simple.

**Interview line:** "INNER JOIN returns only rows with a match on both sides."

**Trap:** Forgetting `ON` (or writing a wrong ON) creates a CROSS JOIN explosion — every left row paired with every right row. 10,000 × 10,000 = 100 million rows. The query "hangs" and the database suffers.

### Q: LEFT JOIN — what, why, how?

**What (ki):** Keeps **every** left row. If no right match, right-side columns become `NULL` (empty/unknown).

**Why (keno):** "Show all X, and their Y if it exists" — all customers with order count including zero; all products even if never sold.

**How (kivabe):**
```sql
SELECT c.name, COUNT(o.id) AS order_count   -- COUNT(o.id), not COUNT(*)!
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;
-- Customer with no orders: one row, o.* all NULL, COUNT(o.id)=0. 
```

**When / When NOT (kokhon):** Use when the left list must be complete. Do NOT use when you only want matches — INNER is clearer and lets the optimizer (the DB's planner) work better.

**Real-world scenario:** Branch sales dashboard: a new branch with zero sales must show 0, not vanish — management would think the branch was deleted.

**Interview line:** "LEFT JOIN keeps all left rows and fills unmatched right columns with NULL."

**Trap:** `COUNT(*)` counts the NULL-filled row as 1, so zero-order customers show count 1. Always `COUNT(right_table.id)` with LEFT JOIN.

### Q: RIGHT JOIN and FULL OUTER JOIN — do I need them?

**What (ki):** RIGHT JOIN = LEFT JOIN with sides swapped (keep all right rows). FULL OUTER JOIN = keep all rows from both sides, NULLs where unmatched.

**Why (keno):** RIGHT is almost never needed — just swap tables and use LEFT, which everyone reads faster. FULL OUTER is genuinely useful for reconciliation (matching two lists and seeing orphans on both sides).

**How (kivabe):**
```sql
-- Reconciliation: payments in our DB vs bank statement lines
SELECT p.id, b.id, COALESCE(p.amount, b.amount) AS amount
FROM payments p
FULL OUTER JOIN bank_lines b ON b.reference = p.reference
WHERE p.id IS NULL OR b.id IS NULL;   -- only the mismatches
```

**When / When NOT (kokhon):** FULL OUTER for reconciliation/audit diff reports. Avoid RIGHT JOIN in team code — readability. Note: MySQL supports RIGHT but **not** FULL OUTER (simulate with LEFT JOIN UNION RIGHT JOIN).

**Real-world scenario:** Month-end: which payments exist in ERP but not in bank, and vice versa — one FULL OUTER query answers both.

**Interview line:** "I use LEFT JOIN instead of RIGHT for readability, and FULL OUTER JOIN for reconciliation where I need unmatched rows from both sides."

**Trap:** Saying FULL JOIN is "INNER + LEFT + RIGHT" — it is LEFT ∪ RIGHT (matched rows appear once, not three times).

### Q: CROSS JOIN — when is pairing everything with everything correct?

**What (ki):** Every left row × every right row (Cartesian product). No ON condition.

**Why (keno):** Generating combinations: every branch × every month for a report grid (so missing months show 0), or size × color variants.

**How (kivabe):**
```sql
SELECT b.name, m.month, COALESCE(SUM(o.total),0) AS sales
FROM branches b
CROSS JOIN (SELECT generate_series(1,12) AS month) m   -- Postgres; MySQL: use a numbers table
LEFT JOIN orders o ON o.branch_id = b.id
  AND EXTRACT(MONTH FROM o.created_at) = m.month AND o.status='paid'
GROUP BY b.name, m.month;
```

**When / When NOT (kokhon):** Only with at least one small side (12 months, 5 statuses). Never between two big tables.

**Real-world scenario:** Sales-by-month chart had gaps where a branch sold nothing in March; the chart library connected Feb→Apr and lied. CROSS JOIN with months + LEFT JOIN fills March with 0.

**Interview line:** "CROSS JOIN is for deliberate combinations like branch × month grids; accidentally, it's the worst join bug."

**Trap:** A comma join `FROM a, b` with a forgotten WHERE condition is a hidden CROSS JOIN. Always use explicit JOIN ... ON.

### Q: SELF JOIN — joining a table to itself?

**What (ki):** Same table twice with two aliases (nicknames), e.g. employee and their manager both live in `employees`.

**Why (keno):** Hierarchies stored in one table: manager_id points to another row's id.

**How (kivabe):**
```sql
-- Employees earning more than their manager (classic interview query)
SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;
-- Use LEFT JOIN if you want everyone incl. the CEO (manager_id NULL).
```

**When / When NOT (kokhon):** One level of hierarchy. For *all* levels (whole org tree under a director) use a recursive CTE (Part 5).

**Real-world scenario:** HR report "each employee with manager name" for payroll approval chain.

**Interview line:** "A self-join uses two aliases of the same table, like employee and manager."

**Trap:** Forgetting aliases — `FROM employees JOIN employees` is ambiguous and errors. Alias every copy and qualify every column (`e.name`, `m.name`).

### Q: Anti-join — "rows with NO match" (customers who never ordered)?

**What (ki):** Left rows that have zero matching right rows. Two correct spellings: `LEFT JOIN ... WHERE right.id IS NULL`, or `NOT EXISTS`.

**Why (keno):** Extremely common business question: products never sold, customers inactive, invoices unpaid (no payment row).

**How (kivabe):**
```sql
SELECT c.* FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;                       -- anti-join pattern

SELECT c.* FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);  -- same, often clearer
```

**When / When NOT (kokhon):** Prefer `NOT EXISTS` when the right table is big or the condition is complex. NEVER use `NOT IN (SELECT ...)` if the subquery can contain NULL — it returns zero rows silently (Part 6, the most famous SQL trap).

**Real-world scenario:** Marketing wants customers who registered but never bought, for a win-back campaign.

**Interview line:** "For 'no match' I use LEFT JOIN with IS NULL or NOT EXISTS — never NOT IN, because one NULL in the list makes NOT IN return nothing."

**Trap:** `WHERE o.id = NULL` — comparison with NULL is never true; must be `IS NULL`.

### Q: Semi-join — "rows that HAVE at least one match", without duplicates?

**What (ki):** Left rows where a match exists, each left row returned **once** no matter how many matches. Spelled with `EXISTS` or `IN`.

**Why (keno):** "Customers who ordered in 2026" — a customer with 50 orders should appear once. A plain JOIN returns them 50 times (row multiplication).

**How (kivabe):**
```sql
SELECT c.* FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o
              WHERE o.customer_id = c.id AND o.created_at >= '2026-01-01');
```

**When / When NOT (kokhon):** Use EXISTS when you don't need columns from the right table. Use JOIN when you do need right-side columns (then duplicates may be intended — one row per order).

**Real-world scenario:** Permission check "users who have at least one admin role" — EXISTS avoids duplicate users in the admin list.

**Interview line:** "EXISTS is a semi-join: it tests existence and returns each left row once, so no duplicates."

**Trap:** Reaching for `JOIN + DISTINCT` instead — works, but slower and hides intent.

### Q: ON vs WHERE in a LEFT JOIN — the classic trap. Explain it.

**What (ki):** In a LEFT JOIN, a condition in `ON` decides *which right rows may match*; unmatched left rows still appear with NULLs. The same condition in `WHERE` runs *after* the join and **deletes** the NULL rows — silently turning your LEFT JOIN into an INNER JOIN.

**Why (keno):** This is probably the single most-tested join detail in senior interviews, because it causes real production bugs: "branch disappeared from report."

**How (kivabe):**
```sql
-- A) All branches, with their PAID orders only (branch with none still shows)
SELECT b.name, COUNT(o.id) AS paid_orders
FROM branches b
LEFT JOIN orders o ON o.branch_id = b.id AND o.status = 'paid'   -- filter in ON ✔
GROUP BY b.id, b.name;

-- B) BUG: WHERE o.status='paid' deletes NULL rows → only branches WITH paid orders
SELECT b.name, COUNT(o.id)
FROM branches b
LEFT JOIN orders o ON o.branch_id = b.id
WHERE o.status = 'paid'                                            -- ✘ LEFT JOIN defeated
GROUP BY b.id, b.name;
```

**When / When NOT (kokhon):** Rule: conditions on the *right* table of a LEFT JOIN that should not remove left rows → ON. Conditions on the *left* table → WHERE (they filter the list itself). If you truly want only matches, write INNER JOIN honestly.

**Real-world scenario:** Monthly branch report lost a new branch because status filter was in WHERE. Finance thought data was missing; it was this trap.

**Interview line:** "With LEFT JOIN, right-table filters go in ON to keep unmatched left rows; putting them in WHERE turns it into an INNER JOIN."

**Trap:** The "fix" `WHERE o.status='paid' OR o.status IS NULL` — fragile (breaks with more conditions). Move the condition to ON instead.

### Q: Row multiplication — why did my SUM double after adding a join?

**What (ki):** Joining one-to-many multiplies parent rows: an order with 3 items becomes 3 rows, each carrying `orders.total`. `SUM(o.total)` then counts the total 3 times.

**Why (keno):** This is the #1 cause of wrong money numbers in reports. Interviewers test it because seniors must smell it.

**How (kivabe):**
```sql
-- BUG: order total counted once per item
SELECT SUM(o.total) FROM orders o JOIN order_items i ON i.order_id = o.id;

-- FIX 1: aggregate the child first, then join (pre-aggregation)
SELECT SUM(o.total) FROM orders o
WHERE EXISTS (SELECT 1 FROM order_items i WHERE i.order_id = o.id);

-- FIX 2: sum the child measure instead: SUM(i.qty * i.unit_price)
-- FIX 3: aggregate in a subquery/CTE per order, then join 1:1
```

**When / When NOT (kokhon):** Before any SUM/COUNT after a join, ask: "Can one left row match many right rows? Then which side's numbers am I summing?" Joining two one-to-many children of the same parent (items × payments) multiplies both — aggregate each separately first.

**Real-world scenario:** Revenue dashboard showed ~2.7× real revenue after someone joined order_items to show "items sold" beside revenue. Pre-aggregating items per order fixed it.

**Interview line:** "Joining one-to-many multiplies parent rows, so I pre-aggregate the child side or use EXISTS before summing parent amounts."

**Trap:** `SUM(DISTINCT o.total)` as a fix — two different orders with the same total collapse into one. Wrong in a subtler way.

### Q: Joining on multiple conditions, and joining 3+ tables — any rules?

**What (ki):** ON can hold several conditions (`AND`). Multi-table joins chain: each new table joins to any previous one. Parenthesize mentally: read left to right.

**Why (keno):** Real ERP queries join 4–6 tables (order → customer → branch, order → items → product).

**How (kivabe):**
```sql
SELECT b.name AS branch, p.name AS product, SUM(i.qty) AS qty_sold
FROM order_items i
JOIN orders   o ON o.id = i.order_id AND o.status = 'paid'
JOIN products p ON p.id = i.product_id
JOIN branches b ON b.id = o.branch_id
WHERE o.created_at >= '2026-01-01'
GROUP BY b.name, p.name;
-- Composite-key join example: ON x.tenant_id = y.tenant_id AND x.id = y.ref_id
```

**When / When NOT (kokhon):** Alias every table with a short meaningful letter; qualify every column. If a join needs a range (`ON t.created_at BETWEEN a.start AND a.end`) it's a non-equi join — valid, but check performance (Part 8).

**Real-world scenario:** "Top products per branch this year" — exactly the query above.

**Interview line:** "I alias every table, qualify every column, and check each join's cardinality before aggregating."

**Trap:** Mixing LEFT and INNER joins carelessly: `A LEFT JOIN B ... JOIN C ON C.id = B.c_id` — the INNER JOIN to C deletes A rows where B was NULL. Order and type of each join matter.

---

## Part 3 — Aggregates and GROUP BY

An **aggregate** collapses many rows into one value: `COUNT, SUM, AVG, MIN, MAX`. `GROUP BY` says "collapse per group" (per branch, per month).

### Q: GROUP BY rules — what must be in SELECT?

**What (ki):** Every non-aggregated SELECT column must appear in GROUP BY (Postgres rule). One output row per group.

**Why (keno):** If you group by branch but select customer name, which customer's name? Undefined — Postgres refuses; old MySQL picked a random row (silent bug). Modern MySQL with ONLY_FULL_GROUP_BY also refuses.

**How (kivabe):**
```sql
SELECT branch_id, COUNT(*) AS orders, SUM(total) AS revenue,
       AVG(total) AS avg_order, MIN(created_at) AS first_order
FROM orders WHERE status='paid'
GROUP BY branch_id;
-- Postgres bonus: GROUP BY primary key lets you select other columns of that table:
SELECT c.id, c.name, COUNT(o.id) FROM customers c
LEFT JOIN orders o ON o.customer_id=c.id GROUP BY c.id;  -- c.name allowed (depends on PK)
```

**When / When NOT (kokhon):** Group by the *id*, not the name — two branches can share a name; ids cannot collide.

**Real-world scenario:** Sales-by-branch merged two "Main Branch" locations (Dhaka + Chattogram) into one row because grouping was by name.

**Interview line:** "I group by the primary key, and every selected column is either grouped or aggregated."

**Trap:** `SELECT * ... GROUP BY branch_id` — error in Postgres, garbage in loose MySQL.

### Q: COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)?

**What (ki):** `COUNT(*)` counts rows. `COUNT(col)` counts rows where col is NOT NULL. `COUNT(DISTINCT col)` counts unique non-NULL values.

**Why (keno):** With LEFT JOIN, `COUNT(right.id)` gives true zero; `COUNT(*)` gives 1 (Part 2). Unique customers per branch needs DISTINCT.

**How (kivabe):**
```sql
SELECT branch_id,
       COUNT(*)                    AS paid_orders,
       COUNT(DISTINCT customer_id) AS unique_customers,
       COUNT(paid_at)              AS orders_with_payment_time  -- skips NULLs
FROM orders WHERE status='paid' GROUP BY branch_id;
```

**When / When NOT (kokhon):** Default `COUNT(*)` for row counts; `COUNT(col)` deliberately for LEFT JOIN zeros or "how many have X filled".

**Real-world scenario:** "Orders per customer" report showed every new customer with 1 order they never placed — COUNT(*) after LEFT JOIN.

**Interview line:** "COUNT(*) counts rows, COUNT(column) skips NULLs — that difference is how LEFT JOIN reports show real zeros."

**Trap:** `COUNT(1)` = `COUNT(*)`; no speed difference in modern DBs. Don't cargo-cult it.

### Q: Conditional aggregation — pivot-style reports with SUM(CASE...)?

**What (ki):** `SUM(CASE WHEN condition THEN value ELSE 0 END)` sums only matching rows — turning row categories into columns (a pivot).

**Why (keno):** ERP reports constantly ask: paid vs pending vs cancelled side by side, month columns Jan–Dec, cash vs card vs mobile banking.

**How (kivabe):**
```sql
SELECT branch_id,
  SUM(CASE WHEN status='paid'      THEN total ELSE 0 END) AS paid_amount,
  SUM(CASE WHEN status='pending'   THEN total ELSE 0 END) AS pending_amount,
  COUNT(CASE WHEN status='cancelled' THEN 1 END)          AS cancelled_count
FROM orders GROUP BY branch_id;
-- Postgres shorthand: SUM(total) FILTER (WHERE status='paid') AS paid_amount
```

**When / When NOT (kokhon):** Great for fixed, known categories. If categories are dynamic (unknown product names as columns), pivot in app code instead — SQL columns must be known when writing the query.

**Real-world scenario:** Daily collection report: cash / card / bKash columns per branch from one payments table scan.

**Interview line:** "Conditional aggregation with SUM(CASE WHEN...) pivots categories into columns in one pass over the table."

**Trap:** `SUM(CASE WHEN ... THEN total END)` without ELSE gives NULL for groups with no match; wrap in `COALESCE(...,0)` for reports, or use ELSE 0.

### Q: Aggregates and NULL/empty sets — what do SUM/AVG return on no rows?

**What (ki):** `COUNT` → 0. `SUM/AVG/MIN/MAX` → NULL (not 0), and they ignore NULL inputs. `AVG` divides by non-NULL count only.

**Why (keno):** Reports showing blank instead of 0; averages quietly excluding missing values.

**How (kivabe):**
```sql
SELECT COALESCE(SUM(total), 0) AS revenue FROM orders WHERE branch_id = 999; -- 0, not NULL
SELECT AVG(discount) FROM orders;  -- NULL discounts excluded from numerator AND denominator
-- If missing discount should count as 0: AVG(COALESCE(discount,0))
```

**When / When NOT (kokhon):** COALESCE money sums in reports/APIs. Decide explicitly whether NULL means "zero" or "unknown" for AVG — they give different business answers.

**Real-world scenario:** New branch revenue API returned `null`; frontend crashed on `null.toFixed(2)`. COALESCE at SQL layer fixed every consumer at once.

**Interview line:** "SUM and AVG return NULL on empty input and ignore NULLs, so I COALESCE report totals to zero."

**Trap:** Assuming `SUM` of nothing is 0 — in SQL it is NULL. Classic MCQ question.

### Q: GROUP BY with dates — sales by month correctly?

**What (ki):** Truncate timestamps to month (`DATE_TRUNC('month', created_at)` in Postgres; `DATE_FORMAT(created_at,'%Y-%m-01')` in MySQL), group by that.

**Why (keno):** Grouping by raw timestamp groups by exact second — useless. Grouping by `EXTRACT(MONTH ...)` alone merges Jan 2025 with Jan 2026.

**How (kivabe):**
```sql
SELECT DATE_TRUNC('month', created_at) AS month,
       branch_id, SUM(total) AS revenue, COUNT(*) AS orders
FROM orders
WHERE status='paid' AND created_at >= '2026-01-01' AND created_at < '2027-01-01'
GROUP BY month, branch_id ORDER BY month, branch_id;
```

**When / When NOT (kokhon):** Filter with a half-open range (`>= start AND < next`) — index-friendly. Never `WHERE EXTRACT(YEAR FROM created_at)=2026` on a big table: function on column kills index use (Part 8).

**Real-world scenario:** Year-over-year chart doubled January because month numbers merged two years.

**Interview line:** "I group by DATE_TRUNC month and filter with a half-open date range so the index stays usable."

**Trap:** Timezone: `created_at` stored UTC, business day is Asia/Dhaka. A sale at 01:00 Dhaka = previous day UTC. Convert for reporting: `DATE_TRUNC('month', created_at AT TIME ZONE 'Asia/Dhaka')` (for timestamptz). Decide once, document it.

---

## Part 4 — Window functions (the senior separator)

A **window function** computes across related rows *without collapsing them* — every row stays, with an extra computed column. `OVER (PARTITION BY ... ORDER BY ...)` defines the window: PARTITION = group, ORDER = sequence inside group.

### Q: ROW_NUMBER vs RANK vs DENSE_RANK?

**What (ki):** All number rows within a partition. Ties: ROW_NUMBER gives unique 1,2,3 (arbitrary among ties); RANK gives 1,1,3 (skips); DENSE_RANK gives 1,1,2 (no skip).

**Why (keno):** "Top 3 products per branch", "2nd highest salary", "latest order per customer" — all ranking problems. Choosing wrong rank = wrong answer when ties exist.

**How (kivabe):**
```sql
SELECT name, department, salary,
  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn,
  RANK()       OVER (PARTITION BY department ORDER BY salary DESC) AS rnk,
  DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS drnk
FROM employees;
-- 2nd highest salary overall (handles ties correctly):
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
-- or DENSE_RANK()=2 in a subquery. LIMIT 1 OFFSET 1 is WRONG with ties at top.
```

**When / When NOT (kokhon):** Dedupe/latest-row → ROW_NUMBER. Competition ranking with ties → RANK/DENSE_RANK. Always add a tiebreaker (`ORDER BY created_at DESC, id DESC`) for deterministic ROW_NUMBER.

**Real-world scenario:** "Top salesperson per branch" bonus: two people tied. RANK correctly paid both; ROW_NUMBER would have randomly picked one — HR dispute avoided.

**Interview line:** "ROW_NUMBER is unique, RANK skips after ties, DENSE_RANK doesn't — I pick based on how ties should be treated."

**Trap:** Filtering window results in WHERE — impossible (WHERE runs before windows). Wrap in subquery/CTE, filter outside.

### Q: Latest row per group (latest order per customer)?

**What (ki):** Rank rows inside each group newest-first, keep rank 1.

**Why (keno):** One of the most asked practical queries: latest status, latest price, last login, current stock snapshot.

**How (kivabe):**
```sql
WITH ranked AS (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id
                                 ORDER BY created_at DESC, id DESC) AS rn
  FROM orders o
)
SELECT * FROM ranked WHERE rn = 1;
-- Postgres alternative: SELECT DISTINCT ON (customer_id) * FROM orders
-- ORDER BY customer_id, created_at DESC, id DESC;  (fast with matching index)
```

**When / When NOT (kokhon):** ROW_NUMBER version works everywhere (MySQL 8+ too). DISTINCT ON is Postgres-only but elegant. Avoid `GROUP BY customer_id` + `MAX(created_at)` then joining back — ties on timestamp duplicate rows.

**Real-world scenario:** CRM "last order date + amount per customer" for churn analysis.

**Interview line:** "Latest-per-group is ROW_NUMBER partitioned by the group, ordered newest first, filtered to one in an outer query."

**Trap:** No tiebreaker: two orders same timestamp → random "latest" each run. Add `id DESC`.

### Q: Running total and moving average?

**What (ki):** `SUM(x) OVER (ORDER BY date)` accumulates row by row. Adding a frame `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` gives a 7-row moving average.

**Why (keno):** Cash-flow running balance, cumulative sales vs target, smoothed daily sales trend.

**How (kivabe):**
```sql
WITH daily AS (
  SELECT DATE(created_at) AS day, SUM(total) AS sales
  FROM orders WHERE status='paid' GROUP BY DATE(created_at)
)
SELECT day, sales,
  SUM(sales) OVER (ORDER BY day) AS running_total,
  AVG(sales) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d
FROM daily ORDER BY day;
```

**When / When NOT (kokhon):** Aggregate to the grain first (daily), then window over it. For running balance per account: `PARTITION BY account_id ORDER BY posted_at, id`.

**Real-world scenario:** Ledger page showing balance after each transaction — running SUM over debit−credit.

**Interview line:** "A running total is SUM() OVER (ORDER BY date); a frame like ROWS BETWEEN gives moving averages."

**Trap:** Default frame with ORDER BY is `RANGE ... CURRENT ROW`, which groups peer rows with equal ORDER BY values together — same-day rows get the same running total including each other. Use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for strict row-by-row.

### Q: LAG/LEAD — compare with previous/next row?

**What (ki):** `LAG(col)` = previous row's value in the window order; `LEAD(col)` = next row's. Optional offset and default: `LAG(sales, 1, 0)`.

**Why (keno):** Month-over-month growth, price change detection, gap between logins, "days since previous order".

**How (kivabe):**
```sql
WITH monthly AS (
  SELECT DATE_TRUNC('month', created_at) AS month, SUM(total) AS revenue
  FROM orders WHERE status='paid' GROUP BY 1
)
SELECT month, revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
  revenue - LAG(revenue) OVER (ORDER BY month) AS change_amount
FROM monthly;
```

**When / When NOT (kokhon):** Perfect for sequential comparisons. First row's LAG is NULL — COALESCE if report needs 0, but NULL honestly means "no previous".

**Real-world scenario:** Detecting salary changes in payroll history: LAG(salary) per employee, flag where different.

**Interview line:** "LAG and LEAD read neighbouring rows in window order — ideal for period-over-period change."

**Trap:** Forgetting PARTITION BY in per-entity sequences: LAG then leaks the previous *customer's* row into this customer. `PARTITION BY customer_id ORDER BY created_at`.

---

## Part 5 — Subqueries and CTEs

A **subquery** is a query inside a query. A **CTE** (Common Table Expression, `WITH name AS (...)`) is a named subquery you can read top-down and reuse.

### Q: Scalar, IN, EXISTS subqueries — which when?

**What (ki):** Scalar = returns one value (`WHERE salary > (SELECT AVG(salary) FROM employees)`). `IN (SELECT ...)` = value in a list. `EXISTS (SELECT 1 ...)` = at least one matching row (correlated: inner query references outer row).

**Why (keno):** Each expresses a different question; EXISTS stops at first match (fast for existence), IN materializes/compares a list.

**How (kivabe):**
```sql
SELECT name, salary FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);          -- scalar

SELECT * FROM products
WHERE id IN (SELECT product_id FROM order_items);            -- list membership

SELECT * FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o                          -- correlated existence
              WHERE o.customer_id = c.id AND o.total > 50000);
```

**When / When NOT (kokhon):** EXISTS for "has any", especially anti/semi-joins and when subquery may contain NULL. IN is fine for small explicit lists `IN ('paid','shipped')`. Scalar subquery must return exactly ≤1 row or it errors.

**Real-world scenario:** "Employees above company average salary" for a compensation review — scalar subquery, one line.

**Interview line:** "EXISTS tests existence and short-circuits; IN compares against a list; a scalar subquery must return a single value."

**Trap:** Correlated subquery in SELECT executed per row (`SELECT (SELECT COUNT(*) FROM orders o WHERE o.customer_id=c.id) FROM customers c`) — fine for small data, slow at scale; a LEFT JOIN + GROUP BY usually wins. Measure with EXPLAIN.

### Q: CTEs (WITH) — why are they better than nested subqueries?

**What (ki):** Named, readable steps: `WITH paid AS (...), totals AS (...) SELECT ... FROM totals`. Each CTE can use earlier ones.

**Why (keno):** Readability and debugging: you can run one CTE alone to check it. Senior code reviews expect CTEs over 4-level nesting.

**How (kivabe):**
```sql
WITH paid_orders AS (
  SELECT * FROM orders WHERE status='paid' AND created_at >= '2026-01-01'
),
branch_totals AS (
  SELECT branch_id, SUM(total) AS revenue FROM paid_orders GROUP BY branch_id
)
SELECT b.name, t.revenue
FROM branch_totals t JOIN branches b ON b.id = t.branch_id
ORDER BY t.revenue DESC;
```

**When / When NOT (kokhon):** Use for multi-step logic. Note: Postgres 12+ inlines CTEs by default (not a performance fence); add `AS MATERIALIZED` only when you deliberately want compute-once. MySQL 8 supports CTEs.

**Real-world scenario:** Due-payment report needed paid totals, then invoice totals, then difference — three CTEs, each testable, instead of one unreadable nest.

**Interview line:** "CTEs name each step of a complex query so it reads and debugs top-down."

**Trap:** Believing CTEs are always faster or always slower — they are primarily readability; check the plan.

### Q: Recursive CTE — org tree, category tree, BOM?

**What (ki):** A CTE that references itself: an **anchor** (starting rows) `UNION ALL` a **recursive step** (children of previous level), until no new rows. Needs a stop condition or it loops forever on cyclic data.

**Why (keno):** Hierarchies of unknown depth: employees under a director (all levels), product categories, bill of materials (BOM: product made of parts made of parts).

**How (kivabe):**
```sql
WITH RECURSIVE org AS (
  SELECT id, name, manager_id, 1 AS level FROM employees WHERE id = 10   -- anchor: the director
  UNION ALL
  SELECT e.id, e.name, e.manager_id, o.level + 1
  FROM employees e JOIN org o ON e.manager_id = o.id                    -- children of last level
)
SELECT * FROM org ORDER BY level, name;
-- Cycle guard: carry a path array and stop if id already in path:
-- ... , path || e.id ... WHERE NOT (e.id = ANY(o.path))
```

**When / When NOT (kokhon):** Unknown/variable depth. Fixed 2 levels → plain self-join is simpler. Very deep/wide trees queried constantly → consider materialized path or closure table (schema file).

**Real-world scenario:** "Total headcount and salary cost under each director" — recursive CTE down the manager chain, then aggregate.

**Interview line:** "A recursive CTE is an anchor plus a self-joining step with UNION ALL, walking a hierarchy level by level."

**Trap:** `UNION` vs `UNION ALL`: UNION deduplicates each level (slower, can mask cycles); standard is UNION ALL plus an explicit cycle/depth guard (`level < 20`).

### Q: UNION vs UNION ALL, INTERSECT, EXCEPT?

**What (ki):** UNION stacks two result sets and removes duplicates. UNION ALL stacks and keeps duplicates (faster). INTERSECT = rows in both. EXCEPT = rows in first not in second.

**Why (keno):** Combining sources: cash + card payments into one list; customers who bought in both years (INTERSECT); bought last year not this year (EXCEPT).

**How (kivabe):**
```sql
SELECT customer_id FROM orders WHERE created_at >= '2026-01-01'
EXCEPT
SELECT customer_id FROM orders WHERE created_at >= '2025-01-01' AND created_at < '2026-01-01';
-- columns must match in count and compatible types; ORDER BY goes at the very end.
```

**When / When NOT (kokhon):** Default UNION ALL unless duplicates truly must go — dedupe costs a sort/hash. MySQL: UNION/UNION ALL yes; INTERSECT/EXCEPT from MySQL 8.0.31+.

**Real-world scenario:** Unified transaction feed from `payments` and `refunds` with a literal type column: `SELECT ..., 'payment' AS kind ... UNION ALL SELECT ..., 'refund' ...`.

**Interview line:** "UNION removes duplicates, UNION ALL keeps them and is faster — I default to UNION ALL."

**Trap:** `ORDER BY` inside a branch of UNION without parentheses/LIMIT — syntax error; order only the final combined result.

---

## Part 6 — NULL: the three-valued logic trap zone

`NULL` means **unknown / missing** — not zero, not empty string. Any comparison with NULL (`=`, `<`, `<>`) returns UNKNOWN, and WHERE keeps only TRUE rows. So UNKNOWN rows vanish silently.

### Q: The NULL rules every senior must recite?

**What (ki):** (1) Test with `IS NULL` / `IS NOT NULL`, never `= NULL`. (2) `NULL = NULL` is UNKNOWN, not true. (3) Aggregates ignore NULLs except COUNT(*). (4) `NOT IN` with a NULL in the list returns no rows. (5) UNIQUE allows many NULLs (Postgres/MySQL default) — NULLs are considered distinct. (6) `COALESCE(a,b)` = first non-NULL; `NULLIF(a,b)` = NULL if a=b (avoid divide-by-zero: `x / NULLIF(y,0)`).

**Why (keno):** NULL bugs are silent: no error, just missing rows or wrong totals. Interviews probe them deliberately.

**How (kivabe):**
```sql
SELECT * FROM customers WHERE email IS NULL;                    -- ✔
SELECT COALESCE(phone, 'no phone') FROM customers;
SELECT total / NULLIF(qty, 0) AS unit_price FROM order_items;   -- NULL instead of crash

-- THE NOT IN TRAP:
SELECT * FROM customers WHERE id NOT IN (SELECT customer_id FROM orders);
-- If ANY orders.customer_id is NULL → result is EMPTY. Why? id <> NULL is UNKNOWN
-- for every row, so nothing is provably "not in list".
-- Safe: NOT EXISTS, or NOT IN (SELECT customer_id FROM orders WHERE customer_id IS NOT NULL)
```

**When / When NOT (kokhon):** Make columns NOT NULL unless "unknown" is a real business state. A nullable foreign key means "optionally linked" — decide if that's truly intended.

**Real-world scenario:** "Customers who never ordered" campaign sent to nobody — NOT IN + one guest order with NULL customer_id. Switched to NOT EXISTS.

**Interview line:** "NULL means unknown, comparisons with it are never true, and NOT IN with a NULL returns nothing — so I use IS NULL and NOT EXISTS."

**Trap:** `WHERE col <> 'paid'` also excludes rows where col IS NULL. If NULLs should be included: `WHERE col IS DISTINCT FROM 'paid'` (Postgres) or `WHERE (col <> 'paid' OR col IS NULL)`.

### Q: CASE expressions — SQL's if/else?

**What (ki):** `CASE WHEN cond THEN val WHEN cond2 THEN val2 ELSE val3 END` — returns first matching branch.

**Why (keno):** Bucketing (age groups, order size bands), status labels, conditional aggregation (Part 3), custom sort order.

**How (kivabe):**
```sql
SELECT id, total,
  CASE WHEN total >= 100000 THEN 'large'
       WHEN total >= 10000  THEN 'medium'
       ELSE 'small' END AS size_band
FROM orders
ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'paid' THEN 1 ELSE 2 END; -- custom order
```

**When / When NOT (kokhon):** Business rules that belong in the query/report. Don't bury core domain logic in giant CASE chains duplicated across queries — that's app code or a lookup table.

**Real-world scenario:** Inventory ageing report: stock buckets 0–30 / 31–90 / 90+ days via CASE on purchase date.

**Interview line:** "CASE is SQL's if-else, used for bucketing, labels, conditional sums, and custom ordering."

**Trap:** CASE branches must return compatible types; mixing text and numbers errors in Postgres. Cast deliberately.

---

## Part 7 — Keys and constraints (the database as last line of defence)

### Q: Primary key, surrogate vs natural, UUID vs bigint?

**What (ki):** Primary key (PK) = unique, non-NULL identity of a row. **Surrogate** key = meaningless generated id (bigint identity / UUID). **Natural** key = real-world value (email, SKU, NID).

**Why (keno):** Natural values change (email changes, SKU re-coded) and leak business meaning; surrogate ids never change, so foreign keys stay stable. Keep natural values as UNIQUE constraints instead.

**How (kivabe):**
```sql
CREATE TABLE customers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,  -- Postgres; MySQL: BIGINT AUTO_INCREMENT
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL
);
-- UUID alternative: id UUID PRIMARY KEY DEFAULT gen_random_uuid()
```

**When / When NOT (kokhon):** Bigint identity: small, fast, sequential (great for B-tree inserts), but guessable/enumerable in URLs and awkward for offline/multi-writer merging. UUIDv4: unguessable, merge-friendly, but 16 bytes, random insert order fragments indexes. UUIDv7 (time-ordered) is the modern compromise. For ERP internal tables: bigint. For public-facing ids: UUID (or expose bigint + authorization checks — never rely on unguessability alone).

**Real-world scenario:** Orders exposed as `/orders/1042` let a competitor enumerate order volume; switching public reference to UUID (keeping bigint PK internally) fixed leakage without schema surgery.

**Interview line:** "I use surrogate bigint keys internally, unique constraints on natural values, and UUIDs where ids are public or merged across systems."

**Trap:** No PK at all ("the ORM didn't make one") — updates/deletes become ambiguous, replication and dedupe break. Every table gets a PK.

### Q: Foreign keys and ON DELETE actions?

**What (ki):** FK = column that must reference an existing PK in another table; the database rejects orphans. `ON DELETE`: RESTRICT/NO ACTION (block delete), CASCADE (delete children too), SET NULL (unlink children).

**Why (keno):** App code has bugs and race conditions; FKs make invalid data *impossible*, not just unlikely.

**How (kivabe):**
```sql
CREATE TABLE order_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,   -- items die with order
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT -- can't delete sold product
);
CREATE TABLE employees (
  id BIGINT PRIMARY KEY, manager_id BIGINT REFERENCES employees(id) ON DELETE SET NULL
);
```

**When / When NOT (kokhon):** CASCADE only for true composition (order→items, invoice→lines). Money/history (orders→customer) = RESTRICT + soft-delete the customer. SET NULL only when the link is genuinely optional.

**Real-world scenario:** Deleting a test customer cascaded into real orders in a system with CASCADE everywhere — financial history gone. RESTRICT would have blocked it.

**Interview line:** "Foreign keys make orphan data impossible; CASCADE only for owned children, RESTRICT for anything with history."

**Trap:** Postgres does **not** auto-index FK columns (MySQL InnoDB does). Unindexed FK = slow joins and slow parent deletes (full child scan per delete). Index every FK in Postgres.

### Q: UNIQUE, CHECK, NOT NULL, DEFAULT — designing constraints?

**What (ki):** UNIQUE = no duplicates (composite = combination unique; partial = unique only where condition holds). CHECK = boolean rule per row. NOT NULL = value required. DEFAULT = value when omitted.

**Why (keno):** Constraints are documentation that enforces itself — under concurrency too, where app-level checks race.

**How (kivabe):**
```sql
CREATE TABLE products (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku TEXT NOT NULL,
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  stock_qty INT NOT NULL DEFAULT 0 CHECK (stock_qty >= 0),
  deleted_at TIMESTAMPTZ
);
CREATE UNIQUE INDEX uq_products_sku_live ON products(sku) WHERE deleted_at IS NULL; -- partial unique
-- composite unique: one attendance row per employee per day
-- UNIQUE(employee_id, work_date)
```

**When / When NOT (kokhon):** Partial unique is the answer to "unique among non-deleted rows" (soft delete). CHECK for single-row rules; cross-row rules (debit=credit across lines) need triggers/deferred checks or app transaction logic (schema file).

**Real-world scenario:** Two admins created the same SKU simultaneously; app check-then-insert raced and both passed. UNIQUE constraint made the second insert fail cleanly.

**Interview line:** "Constraints enforce rules under concurrency where application checks race — unique, check, and not-null belong in the schema."

**Trap:** Validating only in the app (Laravel validation / Zod) and calling it done. Validation is UX; constraints are truth. You need both.

### Q: DELETE vs TRUNCATE vs DROP?

**What (ki):** DELETE removes rows (can have WHERE, fires triggers, transactional, slower, space reclaimed later). TRUNCATE empties the whole table fast (minimal logging, resets identity optionally, can't WHERE; Postgres TRUNCATE is transactional, MySQL's is DDL with implicit commit). DROP removes the table itself.

**Why (keno):** MCQ favourite; also real ops: clearing a staging import table vs deleting one bad row.

**How (kivabe):**
```sql
DELETE FROM orders WHERE id = 42;              -- one row, FK rules apply
TRUNCATE TABLE import_staging RESTART IDENTITY; -- Postgres: empty + reset ids
DROP TABLE import_staging;                      -- table gone entirely
```

**When / When NOT (kokhon):** TRUNCATE only for disposable/staging data. Never TRUNCATE anything with FK references from real tables (Postgres blocks unless CASCADE — which truncates those too; danger).

**Real-world scenario:** Nightly CSV import staging table: TRUNCATE + bulk COPY is minutes faster than DELETE of millions of rows.

**Interview line:** "DELETE removes selected rows transactionally; TRUNCATE empties a table fast; DROP removes the table."

**Trap:** DELETE without WHERE in production. Habits: write WHERE first, run as SELECT first, wrap in transaction, check row count before COMMIT.

---

## Part 8 — Indexes and query optimization

An **index** is a sorted lookup structure (like a book's index) that lets the DB find rows without scanning the whole table. Cost: disk space + slower writes (every insert/update maintains indexes).

### Q: How does a B-tree index work, in simple words?

**What (ki):** A balanced tree of sorted keys: root → branch nodes → leaf nodes holding row pointers. Finding a value takes ~log steps (a million rows ≈ 3–4 page reads). Because leaves are sorted and linked, range queries (`>`, `BETWEEN`, `ORDER BY ... LIMIT`) are fast too.

**Why (keno):** B-tree is the default index in Postgres/MySQL and serves equality, range, sorting, and prefix matching (`LIKE 'abc%'`).

**How (kivabe):**
```sql
CREATE INDEX idx_orders_customer_created ON orders(customer_id, created_at DESC);
-- Serves: WHERE customer_id = ? ORDER BY created_at DESC LIMIT 20  (no sort step)
```

**When / When NOT (kokhon):** Index columns used in WHERE/JOIN/ORDER BY on big tables. Don't index tiny tables (scan is fine) or every column "just in case" (write cost).

**Real-world scenario:** Customer order-history page went from scanning 2M orders to a 4-page B-tree dive after adding (customer_id, created_at).

**Interview line:** "A B-tree keeps keys sorted in a balanced tree, so equality, range, and ordered-limit queries take logarithmic page reads."

**Trap:** "Index makes everything faster" — indexes slow INSERT/UPDATE/DELETE and take space. Index for measured access patterns, not fear.

### Q: Clustered vs non-clustered; Postgres heap vs MySQL InnoDB?

**What (ki):** Clustered index = table rows physically stored in index order (MySQL InnoDB: the PK *is* the table; secondary indexes store PK value and look up the row). Non-clustered = separate structure pointing at rows. Postgres: table is a **heap** (unordered pile); all indexes (including PK) are separate and point to heap rows via tuple id.

**Why (keno):** Explains real behaviour: in InnoDB, random UUID PKs fragment the table itself; in Postgres, updates create new row versions (MVCC) and indexes may need vacuum cleanup; covering indexes help both.

**How (kivabe):**
```sql
-- InnoDB secondary index on (customer_id) implicitly contains PK id → lookups hop via PK.
-- Postgres: CREATE INDEX ... ; row fetch via ctid; visibility map enables index-only scans.
```

**When / When NOT (kokhon):** You don't choose this per query — you choose PK type wisely (sequential bigint good for InnoDB clustering) and design covering indexes knowing the hop exists.

**Real-world scenario:** MySQL table with UUIDv4 PK ballooned and inserts slowed as data grew; UUIDv7 (time-ordered) or bigint fixed insert locality.

**Interview line:** "InnoDB clusters rows by primary key; Postgres stores a heap with separate indexes — that shapes PK choice and covering-index value."

**Trap:** Repeating "clustered = faster" without the trade-off: one clustered order only, secondary lookups pay an extra hop.

### Q: Composite index column order — the equality → range rule?

**What (ki):** In `(a, b, c)`, the index is sorted by a, then b within a, then c. It can be used for `a`, `a+b`, `a+b+c` (leftmost prefix), not for `b` alone efficiently. Put **equality columns first, then range/sort column last**.

**Why (keno):** Wrong order = index exists but query still scans. This is a top senior-interview discriminator.

**How (kivabe):**
```sql
-- Query: WHERE branch_id=? AND status='paid' AND created_at >= ? ORDER BY created_at
CREATE INDEX idx_orders_branch_status_created
  ON orders(branch_id, status, created_at DESC);
-- branch =, status =, created_at range+order → perfect. 
-- (created_at, branch_id, status) would be far worse for this query.
```

**When / When NOT (kokhon):** Design from the query: equality cols (any order among themselves, most selective first is a fine tiebreak), then one range/order col. A second range column can't also be range-seeked — it only filters.

**Real-world scenario:** ERP report index existed on (created_at, branch_id) but query filtered branch first; reordering to (branch_id, status, created_at) cut it from seconds to milliseconds.

**Interview line:** "Composite indexes follow leftmost-prefix: equality columns first, then the range or sort column."

**Trap:** Adding single-column indexes on a, b, c hoping they combine — DB may bitmap-AND them (Postgres) but one correct composite is better, especially with ORDER BY/LIMIT.

### Q: Covering index / INCLUDE, partial index, expression index, GIN?

**What (ki):** Covering = index contains every column the query needs → index-only scan, no table visit. Postgres `INCLUDE (col)` adds payload columns without affecting sort order. Partial = index only rows matching a WHERE (`WHERE status='pending'`). Expression = index on a computed value (`lower(email)`). GIN = index for "contains" searches: JSONB keys, arrays, full-text, trigram similarity.

**Why (keno):** Each solves a specific expensive pattern with a smaller/faster index.

**How (kivabe):**
```sql
CREATE INDEX idx_orders_cust_cover ON orders(customer_id, created_at DESC) INCLUDE (total, status);
CREATE INDEX idx_orders_pending ON orders(created_at) WHERE status = 'pending';  -- tiny, hot subset
CREATE UNIQUE INDEX uq_users_email_lower ON users(lower(email));                  -- case-insensitive unique
CREATE INDEX idx_products_attrs ON products USING GIN (attrs);                    -- attrs JSONB
-- then: WHERE lower(email) = lower($1)  /  WHERE attrs @> '{"color":"red"}'
```

**When / When NOT (kokhon):** Covering for proven hot queries (extra width costs writes). Partial when queries always filter a small subset (pending queue, non-deleted). Expression when queries always apply that function. GIN for JSONB/full-text/trgm `ILIKE '%...%'` search.

**Real-world scenario:** Login lookup `WHERE lower(email)=...` seq-scanned users until the expression index; also enforced case-insensitive uniqueness.

**Interview line:** "Covering indexes avoid table visits, partial indexes index only the hot subset, expression indexes match function filters, and GIN serves JSONB and full-text containment."

**Trap:** Creating the expression index but querying `WHERE email = ...` (no lower()) — index won't match. Query and index expression must agree.

### Q: When is an index ignored (not used)?

**What (ki):** The optimizer estimates cost and may choose a sequential scan when: table is small; condition matches a large fraction of rows (low selectivity, e.g. `status='paid'` = 90% of table); function/cast wraps the column (`WHERE DATE(created_at)=...`, `WHERE id::text = ...`); leading-wildcard `LIKE '%abc'`; stale statistics; or the column is not a leftmost prefix.

**Why (keno):** "I added an index but it's still slow" is a daily production sentence. Seniors diagnose, not guess.

**How (kivabe):**
```sql
-- Bad: function on column
WHERE DATE(created_at) = '2026-12-27'
-- Good: sargable range (sargable = index can be used)
WHERE created_at >= '2026-12-27' AND created_at < '2026-12-28'
-- Bad: implicit cast (id is bigint, comparing to text) — fix types in app/query.
-- Check stats: ANALYZE orders;  (Postgres)  / ANALYZE TABLE orders; (MySQL)
```

**When / When NOT (kokhon):** Low-selectivity column alone (boolean, status) rarely deserves its own index — but as part of a composite `(branch_id, status, created_at)` it's valuable. Seq scan is sometimes genuinely the fastest plan; don't force indexes.

**Real-world scenario:** Daily sales query used `DATE(created_at)=CURRENT_DATE` over 5M rows — full scan every dashboard load. Range rewrite used the existing index instantly.

**Interview line:** "Indexes get ignored for low selectivity, functions on the column, type casts, and stale statistics — I rewrite to sargable ranges and check the plan."

**Trap:** `OR` conditions across different columns (`WHERE a=? OR b=?`) often prevent single-index use; sometimes `UNION ALL` of two indexed queries wins. Check EXPLAIN, don't assume.

### Q: EXPLAIN — your slow-query optimization method, step by step?

**What (ki):** `EXPLAIN` shows the planned steps; `EXPLAIN (ANALYZE, BUFFERS)` actually runs it and shows real times/rows. Read it inside-out: scan types (Seq Scan, Index Scan, Index Only Scan, Bitmap), join types (Nested Loop, Hash Join, Merge Join), Sort nodes, and estimated vs actual rows.

**Why (keno):** Optimization without a plan is superstition. Interviewers want a method, not "add index".

**How (kivabe):**
```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT ... FROM orders WHERE branch_id=3 AND status='paid'
ORDER BY created_at DESC LIMIT 20;
-- Look for: Seq Scan on big table? rows= estimate vs actual far apart?
-- Sort node before LIMIT (index could provide order)? Nested loop with huge loops=?
-- Buffers: shared hit (cache) vs read (disk).
```
**The method:** 1) Reproduce with realistic data/params. 2) EXPLAIN ANALYZE. 3) Find the expensive node (highest actual time × loops). 4) Fix one thing: index, rewrite (sargable, pre-aggregate, EXISTS), select fewer columns, ANALYZE for stats, kill N+1 in app. 5) Re-measure; keep before/after numbers. 6) In prod, find culprits via `pg_stat_statements` (Postgres) / slow-query log (MySQL), and watch connection pooling (PgBouncer) so connections don't exhaust.

**When / When NOT (kokhon):** Never EXPLAIN ANALYZE a destructive statement casually — it *executes* it. Wrap writes in a transaction and roll back. Beware: plans differ with different parameter values (one branch tiny, one huge).

**Real-world scenario:** Report "suddenly slow" after data grew: plan flipped from index to seq scan because stats were stale after a bulk import; ANALYZE + composite index restored it. Method found it in minutes.

**Interview line:** "I reproduce, read EXPLAIN ANALYZE for the expensive node and estimate-versus-actual gaps, fix one thing, and re-measure."

**Trap:** Optimizing on a dev table with 100 rows — planner rightly seq-scans; conclusions don't transfer. Test with production-like volume.

### Q: N+1 queries — the ORM performance killer?

**What (ki):** 1 query for a list + N queries (one per row) for related data. 100 orders → 101 queries. Latency adds up; DB connection churn explodes.

**Why (keno):** The most common real-world slowness in Laravel/Node apps. Seniors must spot it in code review and logs.

**How (kivabe):**
```php
// Laravel BAD: lazy loading in loop
$orders = Order::all();
foreach ($orders as $o) { echo $o->customer->name; }   // N queries
// GOOD: eager load
$orders = Order::with('customer')->get();              // 2 queries total
```
```ts
// Node/Prisma: include: { customer: true }  |  TypeORM: relations: ['customer']
// Or one JOIN query when shape is flat.
```

**When / When NOT (kokhon):** Eager load relations you will touch. But don't eager-load everything "just in case" — over-fetching wide relations also costs. Select only needed columns for list endpoints.

**Real-world scenario:** Invoice list API took 4s; query log showed 501 queries. `with('customer','branch')` brought it under 100ms.

**Interview line:** "N+1 is one list query plus a query per row; I fix it with eager loading or a join and verify in the query log."

**Trap:** Fixing N+1 by caching the slow endpoint — cache hides it until expiry stampede. Fix the queries first.

---

## Part 9 — Transactions, isolation, locking

A **transaction** groups statements into all-or-nothing: `BEGIN; ... COMMIT;` or `ROLLBACK`. If the app crashes mid-way, the DB undoes partial work.

### Q: ACID — explain each letter with an example?

**What (ki):** **Atomicity** — all or nothing (transfer: debit+credit both or neither). **Consistency** — rules/constraints hold before and after (balance never negative if CHECK says so). **Isolation** — concurrent transactions don't see each other's half-done work (degree = isolation level). **Durability** — once COMMIT returns, data survives crash/power loss (write-ahead log).

**Why (keno):** The vocabulary every backend interview assumes; ERP money movement is meaningless without it.

**How (kivabe):**
```sql
BEGIN;
UPDATE accounts SET balance = balance - 5000 WHERE id = 1;
UPDATE accounts SET balance = balance + 5000 WHERE id = 2;
COMMIT;   -- if second UPDATE fails → ROLLBACK, first is undone
```

**When / When NOT (kokhon):** Wrap multi-statement business operations (order + items + stock + payment) in one transaction. Keep transactions **short** — no HTTP calls, no user think-time inside; long transactions hold locks and bloat MVCC.

**Real-world scenario:** Order created, stock decremented, then payment insert failed — without a transaction, stock was lost with no order. With one, all rolled back.

**Interview line:** "ACID means atomic all-or-nothing, constraint-consistent, isolated from concurrent work, and durable after commit."

**Trap:** Thinking Laravel/Node "just handles it" — autocommit means each statement is its own transaction unless you explicitly open one (`DB::transaction(...)`).

### Q: Isolation levels and the anomalies they prevent?

**What (ki):** Anomalies: **dirty read** (see uncommitted data that may roll back), **non-repeatable read** (same row changes between two reads in one transaction), **phantom read** (new rows appear matching your condition). Levels, weakest→strongest: Read Uncommitted → Read Committed → Repeatable Read → Serializable.

**Why (keno):** Stronger isolation = fewer surprises, more blocking/aborts. Choosing is a trade-off you must articulate.

**How (kivabe):**
```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;  -- Postgres; MySQL: SET TRANSACTION ISOLATION LEVEL ...
-- Postgres default: READ COMMITTED (each statement sees latest committed data)
-- MySQL InnoDB default: REPEATABLE READ (snapshot at first read; gap locks vs phantoms)
-- Postgres MVCC: readers don't block writers, writers don't block readers;
-- each transaction sees a snapshot version of rows.
COMMIT;
```

**When / When NOT (kokhon):** Default level for most CRUD. Repeatable Read/Serializable for multi-step invariants (check-then-act on aggregates, e.g. "total discount budget not exceeded") — and be ready to **retry** on serialization failures. Serializable in Postgres can abort with error 40001; retry logic is mandatory, not optional.

**Real-world scenario:** Two cashiers read stock=1 at Read Committed and both sold the last item. Fix was atomic decrement (next Q), not blanket Serializable everywhere.

**Interview line:** "Read Committed prevents dirty reads; Repeatable Read also fixes non-repeatable reads; Serializable prevents phantoms too, at the cost of retries."

**Trap:** Claiming Postgres Repeatable Read allows phantoms like the textbook — Postgres RR (snapshot isolation) actually prevents phantoms in practice; its Serializable (SSI) additionally catches write-skew. Know your actual database, not just the chart.

### Q: Oversell race — how do you decrement stock safely?

**What (ki):** Classic race: read stock=1 → both buyers pass check → both decrement → stock=-1, oversold. Fixes, best first: (1) **atomic conditional UPDATE**, (2) pessimistic lock `SELECT ... FOR UPDATE`, (3) optimistic version column, (4) CHECK constraint as backstop.

**Why (keno):** THE concurrency question for ERP/e-commerce interviews. "Check then update" in app code is always racy.

**How (kivabe):**
```sql
-- 1) Atomic: check and decrement in ONE statement; check affected rows in app
UPDATE products SET stock_qty = stock_qty - $qty
WHERE id = $id AND stock_qty >= $qty;
-- 0 rows affected → insufficient stock → rollback / error to user

-- 2) Pessimistic lock inside transaction (when you must read then decide):
BEGIN;
SELECT stock_qty FROM products WHERE id = $id FOR UPDATE;  -- others wait
-- decide, update, insert order...
COMMIT;

-- 3) Optimistic: UPDATE products SET stock_qty=$new, version=version+1
--    WHERE id=$id AND version=$seen_version;  -- 0 rows → someone changed it → retry
-- Backstop always: CHECK (stock_qty >= 0)
```

**When / When NOT (kokhon):** Atomic UPDATE for simple decrement (fastest, no long lock). FOR UPDATE when decision needs multiple rows/reads. Optimistic for low-contention edits (profile, settings) where holding locks is wasteful. Never read-check-write without one of these.

**Real-world scenario:** Flash sale, last 10 units, 200 buyers: atomic UPDATE let exactly 10 succeed; the rest got clean "out of stock". CHECK constraint guaranteed no negative even if a code path forgot.

**Interview line:** "I prevent oversell with an atomic conditional update and check affected rows, backed by a CHECK constraint — never read-then-write."

**Trap:** Doing the stock check in PHP/JS (`if stock >= qty`) then updating — two requests interleave between check and update. Also: forgetting to check affected-row count after atomic UPDATE.

### Q: Optimistic vs pessimistic locking — choose?

**What (ki):** Pessimistic = lock rows first (`FOR UPDATE`), others wait. Optimistic = no lock; version column detects conflicts at write time; loser retries.

**Why (keno):** Contention profile decides: hot rows (stock, balance) vs cold rows (article edit).

**How (kivabe):**
```sql
-- Pessimistic variants worth knowing:
SELECT ... FROM orders WHERE id=$id FOR UPDATE;          -- lock for update
SELECT ... FROM jobs WHERE status='queued'
  ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED;    -- queue workers: skip locked rows
-- Optimistic:
UPDATE documents SET body=$body, version=version+1 WHERE id=$id AND version=$v;
```

**When / When NOT (kokhon):** `SKIP LOCKED` is the senior pattern for DB-backed job queues (multiple workers, no double-processing). Optimistic for user-edited records with think-time (can't hold a DB lock while user types). Pessimistic for short, hot, must-not-conflict sections.

**Real-world scenario:** Two warehouse staff editing same stock adjustment: optimistic version stopped silent overwrite; second saver got "changed by someone else, reload".

**Interview line:** "Pessimistic locking for short hot sections, optimistic versioning for low-contention edits, SKIP LOCKED for queue workers."

**Trap:** Holding `FOR UPDATE` across an external API call — locks held for seconds, queue of waiters, timeouts cascade. Lock late, commit early.

### Q: Deadlocks — what, why, prevention, handling?

**What (ki):** Transaction A locks row 1, wants row 2; B locks row 2, wants row 1. Neither can proceed. DB detects the cycle and kills one (victim) with an error.

**Why (keno):** Deadlocks are normal under concurrency, not a sign of broken DB. Seniors prevent by ordering and handle by retrying.

**How (kivabe):**
```sql
-- Prevention: always lock in the SAME global order (e.g. ascending id)
-- Transfer between accounts 5 and 9: lock 5 first, then 9 — regardless of direction.
BEGIN;
SELECT id FROM accounts WHERE id IN (5,9) ORDER BY id FOR UPDATE;
-- ... updates ...
COMMIT;
-- Handling: catch deadlock/serialization error → retry whole transaction (few times, small backoff)
```

**When / When NOT (kokhon):** Short transactions, consistent lock order, indexes on FK/WHERE columns (missing index → wider locks → more deadlocks, esp. MySQL gap locks). Retry only idempotent transaction units.

**Real-world scenario:** Money transfers deadlocked when A→B and B→A ran together; locking accounts in id order eliminated them.

**Interview line:** "Deadlocks come from opposite lock ordering; I lock in a consistent order, keep transactions short, and retry the victim."

**Trap:** Retrying only the failed statement — after deadlock the whole transaction is aborted; retry from BEGIN.

### Q: Idempotency — safe retries for payments/orders?

**What (ki):** Idempotent = doing it twice has the same effect as once. Achieved with a client-generated idempotency key + UNIQUE constraint: duplicate request hits the constraint and returns the original result instead of double-charging.

**Why (keno):** Networks retry, users double-click, queues redeliver. Without idempotency: double orders, double charges.

**How (kivabe):**
```sql
CREATE TABLE payments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  idempotency_key TEXT NOT NULL UNIQUE,
  order_id BIGINT NOT NULL REFERENCES orders(id),
  amount NUMERIC(12,2) NOT NULL
);
INSERT INTO payments(idempotency_key, order_id, amount) VALUES ($key,$order,$amt)
ON CONFLICT (idempotency_key) DO NOTHING
RETURNING id;  -- empty → already processed; fetch and return existing payment
```

**When / When NOT (kokhon):** Every POST that creates money/orders and can be retried. The UNIQUE constraint is the mechanism; app-level "check first" races.

**Real-world scenario:** Payment gateway webhook delivered twice; second insert conflicted on idempotency key and was acknowledged without double-crediting the invoice.

**Interview line:** "Idempotency keys with a unique constraint make retries safe — the database, not app checks, prevents duplicates."

**Trap:** Generating the key on the server per request (each retry gets a new key = no protection). Key must be stable per logical operation, supplied by client/caller.

---

## Part 10 — Normalization and denormalization

**Normalization** = organizing tables so each fact is stored once, removing update anomalies (change in one place, stale copies elsewhere).

### Q: 1NF, 2NF, 3NF in plain words with examples?

**What (ki):** **1NF:** atomic values, no repeating groups (no `phone1, phone2, phone3`, no comma lists in a cell). **2NF:** 1NF + every non-key column depends on the *whole* key (matters with composite keys). **3NF:** 2NF + non-key columns depend only on the key, not on other non-key columns (no transitive dependency: store `branch_id`, not branch name+city copied into every order).

**Why (keno):** Prevents anomalies: update (branch renamed in 10k orders, miss some), insert (can't add branch without an order), delete (deleting last order loses branch info).

**How (kivabe):**
```sql
-- BAD (violates 1NF/3NF): orders(id, customer_name, customer_phone, items_csv, branch_city)
-- GOOD:
customers(id, name, phone)          branches(id, name, city)
orders(id, customer_id, branch_id, status, total, created_at)
order_items(id, order_id, product_id, qty, unit_price)  -- qty depends on whole (order,product) pair
products(id, sku, name, price)
-- Note: order_items.unit_price is NOT a violation — it's the price AT SALE TIME, a historical fact.
```

**When / When NOT (kokhon):** Default to 3NF for transactional (OLTP) systems. BCNF awareness: every determinant is a candidate key — mention it, design to 3NF, you're fine.

**Real-world scenario:** Customer changed phone; old design had phone copied on every order — invoices printed three different numbers. Normalized: one customers row, join at read.

**Interview line:** "1NF atomic values, 2NF full-key dependence, 3NF no transitive dependence — each fact stored once."

**Trap:** Calling snapshot columns (unit_price at sale, customer name on printed invoice) "denormalization mistakes" — historical facts must NOT change when master data changes. That's correct design.

### Q: When do you deliberately denormalize?

**What (ki):** Copying/aggregating data for read speed: cached totals (`orders.total` maintained from items), summary/reporting tables, materialized views, search indexes, JSONB snapshots.

**Why (keno):** Joins/aggregations over millions of rows on every dashboard load can be too slow; trading storage + write complexity for read speed is sometimes right.

**How (kivabe):**
```sql
CREATE MATERIALIZED VIEW daily_branch_sales AS
SELECT branch_id, DATE(created_at) AS day, SUM(total) AS revenue
FROM orders WHERE status='paid' GROUP BY branch_id, DATE(created_at);
-- refresh on schedule: REFRESH MATERIALIZED VIEW CONCURRENTLY daily_branch_sales;
-- (needs unique index for CONCURRENTLY)
```

**When / When NOT (kokhon):** Only after measuring read pain and trying indexes first. Every denormalized copy needs an owner: how/when it refreshes, and what staleness users accept. Never denormalize "for performance" on day one with no measurements.

**Real-world scenario:** Dashboard aggregated 8M orders per load (3s). Nightly + hourly materialized summary made it 20ms; UI labelled "updated 12:00" so staleness was explicit.

**Interview line:** "I normalize by default and denormalize selectively for measured read pain, with a clear refresh strategy."

**Trap:** Denormalized copy with no sync mechanism — silently drifts from truth and finance finds two different revenues.

---

## Part 11 — Pagination

### Q: OFFSET pagination vs keyset (cursor) pagination?

**What (ki):** OFFSET: `LIMIT 20 OFFSET 10000` — DB scans and discards 10,000 rows; also unstable if rows are inserted between pages (duplicates/skips). Keyset: remember last seen sort key, ask for rows *after* it using an index seek.

**Why (keno):** Deep OFFSET gets linearly slower and page drift breaks feeds. Admin grids with page numbers still need OFFSET sometimes.

**How (kivabe):**
```sql
-- OFFSET (fine for shallow admin pages)
SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 40;

-- Keyset (fast at any depth, stable)
SELECT * FROM orders
WHERE (created_at, id) < ($last_created_at, $last_id)   -- tuple comparison, Postgres
ORDER BY created_at DESC, id DESC LIMIT 20;
-- Index: (created_at DESC, id DESC). Cursor = last row's (created_at,id), sent opaque to client.
```

**When / When NOT (kokhon):** Keyset for feeds, infinite scroll, APIs, big tables. OFFSET when UI needs "page 7 of 42" and depth is small. Always ORDER BY a unique tiebreaker (id) — sorting by created_at alone is non-deterministic for equal timestamps.

**Real-world scenario:** Order export API with OFFSET timed out at page ~5000 and duplicated rows during inserts; keyset made every page ~equal milliseconds.

**Interview line:** "OFFSET scans and discards rows and drifts under inserts; keyset pagination seeks by the last sort key and stays fast and stable."

**Trap:** `LIMIT` without `ORDER BY` — row order is undefined; "first 20" means nothing. Also counting total with `COUNT(*)` on huge filtered sets per page — cache or approximate when acceptable.

---

## Part 12 — ERP reporting queries (putting it all together)

### Q: Sales by branch by month, with zeros for empty months?

**What (ki):** CROSS JOIN branch×month grid, LEFT JOIN paid orders with filter in ON, COALESCE sums.

**Why (keno):** Combines grid generation, ON-vs-WHERE, conditional sums — a favourite ERP interview build.

**How (kivabe):**
```sql
WITH months AS (
  SELECT generate_series(DATE '2026-01-01', DATE '2026-12-01', INTERVAL '1 month')::date AS month
)
SELECT b.name, m.month,
       COUNT(o.id) AS orders,
       COALESCE(SUM(o.total),0) AS revenue
FROM branches b
CROSS JOIN months m
LEFT JOIN orders o
  ON o.branch_id = b.id AND o.status='paid'
 AND o.created_at >= m.month AND o.created_at < m.month + INTERVAL '1 month'
GROUP BY b.id, b.name, m.month
ORDER BY b.name, m.month;
```

**When / When NOT (kokhon):** Management reports/charts. For a single branch or month, simpler GROUP BY without grid is fine.

**Real-world scenario:** Annual branch performance review — empty months must show 0, not disappear, or averages lie.

**Interview line:** "I generate the branch-month grid with a cross join and left-join sales into it so empty periods show zero."

**Trap:** Putting `o.status='paid'` in WHERE — grid collapses (Part 2 trap in real clothing).

### Q: Current stock per product per branch from a movements ledger?

**What (ki):** Stock = SUM of signed movements (in positive, out negative) grouped by product/branch. Ledger design itself is in the schema file; here is the read query.

**Why (keno):** Auditable inventory: every change is a row with reason/reference; current stock is derived, never a mystery number.

**How (kivabe):**
```sql
SELECT p.sku, p.name, sm.branch_id,
       SUM(sm.qty_delta) AS stock_on_hand
FROM stock_movements sm
JOIN products p ON p.id = sm.product_id
GROUP BY p.id, p.sku, p.name, sm.branch_id
HAVING SUM(sm.qty_delta) < p.reorder_level;   -- low-stock alert list (reorder_level on products)
```

**When / When NOT (kokhon):** Ledger sum for correctness/audit; maintain a cached balance table updated in the same transaction when reads must be instant at scale (schema file).

**Real-world scenario:** Stock mismatch investigation: ledger showed a duplicate "sale out" movement from a retried request — findable only because history existed.

**Interview line:** "Current stock is the sum of signed ledger movements, which makes every unit auditable."

**Trap:** Updating a `stock_qty` column with no history — first mismatch is unexplainable and unfixable.

### Q: Due payments — invoices not fully paid, with ageing?

**What (ki):** Invoice total minus SUM(payments) per invoice; filter where due > 0; bucket by days overdue with CASE.

**Why (keno):** "Baki" (due) tracking is core ERP accounting; pre-aggregate payments to avoid row multiplication.

**How (kivabe):**
```sql
WITH paid AS (
  SELECT invoice_id, SUM(amount) AS paid_amount FROM payments GROUP BY invoice_id
)
SELECT i.id, c.name, i.total,
       COALESCE(p.paid_amount,0) AS paid,
       i.total - COALESCE(p.paid_amount,0) AS due,
       CASE WHEN i.due_date >= CURRENT_DATE THEN 'not due'
            WHEN CURRENT_DATE - i.due_date <= 30 THEN '1-30 days'
            WHEN CURRENT_DATE - i.due_date <= 90 THEN '31-90 days'
            ELSE '90+ days' END AS ageing
FROM invoices i
JOIN customers c ON c.id = i.customer_id
LEFT JOIN paid p ON p.invoice_id = i.id
WHERE i.status <> 'cancelled'
  AND i.total - COALESCE(p.paid_amount,0) > 0
ORDER BY i.due_date;
```

**When / When NOT (kokhon):** Receivables/collection lists. Money columns NUMERIC, never float (schema file).

**Real-world scenario:** Collection team calls 90+ day dues first — ageing bucket drives priority.

**Interview line:** "Due is invoice total minus pre-aggregated payments, filtered positive, bucketed by ageing."

**Trap:** Joining payments directly and summing `i.total` — multiplication again. Pre-aggregate child, then join 1:1.

### Q: Top N per group (top 3 products per branch)?

**What (ki):** Aggregate per group+item, ROW_NUMBER partitioned by group, filter rn<=3 outside.

**Why (keno):** The canonical window-function interview build; combines Parts 3+4.

**How (kivabe):**
```sql
WITH product_sales AS (
  SELECT o.branch_id, i.product_id, SUM(i.qty) AS qty_sold,
         SUM(i.qty*i.unit_price) AS revenue
  FROM order_items i JOIN orders o ON o.id=i.order_id AND o.status='paid'
  GROUP BY o.branch_id, i.product_id
),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY branch_id ORDER BY revenue DESC) AS rn
  FROM product_sales
)
SELECT b.name AS branch, p.name AS product, r.qty_sold, r.revenue
FROM ranked r
JOIN branches b ON b.id=r.branch_id
JOIN products p ON p.id=r.product_id
WHERE r.rn <= 3 ORDER BY b.name, r.rn;
```

**When / When NOT (kokhon):** Use RANK instead of ROW_NUMBER if ties should both appear (may return >3 rows — say so in interview).

**Real-world scenario:** Branch managers get their top-3 products monthly for stock planning.

**Interview line:** "Top-N per group is aggregate first, then ROW_NUMBER partitioned by group, filtered in an outer query."

**Trap:** Trying `GROUP BY branch_id ... ORDER BY revenue DESC LIMIT 3` — that gives top 3 overall, not per branch.

---

## Part 13 — Drills (write before looking; answers below each)

Use the running schema. Time yourself: target < 3 minutes each.

**Drill 1.** Customers who never placed an order.
<details><summary>Answer</summary>

```sql
SELECT c.* FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
```
</details>

**Drill 2.** Employees earning more than their manager.
<details><summary>Answer</summary>

```sql
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;
```
</details>

**Drill 3.** Second-highest distinct salary; then Nth per department.
<details><summary>Answer</summary>

```sql
SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);
WITH r AS (SELECT *, DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dr
           FROM employees)
SELECT * FROM r WHERE dr = 2;
```
</details>

**Drill 4.** Duplicate emails in customers (find them).
<details><summary>Answer</summary>

```sql
SELECT email, COUNT(*) AS n FROM customers
GROUP BY email HAVING COUNT(*) > 1;
-- Then add UNIQUE(email) after cleaning. NULL emails group together in GROUP BY.
```
</details>

**Drill 5.** Branches with paid revenue over 1,00,000 in 2026, highest first, including branch name.
<details><summary>Answer</summary>

```sql
SELECT b.name, SUM(o.total) AS revenue
FROM orders o JOIN branches b ON b.id = o.branch_id
WHERE o.status='paid' AND o.created_at >= '2026-01-01' AND o.created_at < '2027-01-01'
GROUP BY b.id, b.name
HAVING SUM(o.total) > 100000
ORDER BY revenue DESC;
```
</details>

**Drill 6.** Latest order (id, total, date) per customer.
<details><summary>Answer</summary>

```sql
WITH r AS (SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id
             ORDER BY created_at DESC, id DESC) AS rn FROM orders o)
SELECT customer_id, id, total, created_at FROM r WHERE rn = 1;
```
</details>

**Drill 7.** Running total of daily paid sales.
<details><summary>Answer</summary>

```sql
WITH daily AS (SELECT DATE(created_at) AS day, SUM(total) AS sales
               FROM orders WHERE status='paid' GROUP BY DATE(created_at))
SELECT day, sales, SUM(sales) OVER (ORDER BY day) AS running_total
FROM daily ORDER BY day;
```
</details>

**Drill 8.** All products with total qty sold, including never-sold (0).
<details><summary>Answer</summary>

```sql
SELECT p.name, COALESCE(SUM(i.qty),0) AS qty_sold
FROM products p LEFT JOIN order_items i ON i.product_id = p.id
GROUP BY p.id, p.name ORDER BY qty_sold DESC;
```
</details>

**Drill 9.** Month-over-month revenue change for 2026.
<details><summary>Answer</summary>

```sql
WITH monthly AS (SELECT DATE_TRUNC('month',created_at) AS month, SUM(total) AS revenue
  FROM orders WHERE status='paid' AND created_at>='2026-01-01' AND created_at<'2027-01-01'
  GROUP BY 1)
SELECT month, revenue,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change_amount
FROM monthly ORDER BY month;
```
</details>

**Drill 10.** Safely sell 2 units of product 7; explain affected-rows check.
<details><summary>Answer</summary>

```sql
UPDATE products SET stock_qty = stock_qty - 2
WHERE id = 7 AND stock_qty >= 2;
-- App checks affected rows: 1 = sold; 0 = insufficient stock (or no product).
-- Inside order transaction; on 0, roll back and tell user. CHECK(stock_qty>=0) backstops.
```
</details>

**Drill 11.** Why does this return zero rows, and fix it?
`SELECT * FROM customers WHERE id NOT IN (SELECT customer_id FROM orders);`
<details><summary>Answer</summary>

If any `orders.customer_id` is NULL, every `id <> NULL` is UNKNOWN, so no row qualifies. Fix with `NOT EXISTS` anti-join, or add `WHERE customer_id IS NOT NULL` inside.
</details>

**Drill 12.** Design an index for: `WHERE branch_id=? AND status='paid' AND created_at>=? ORDER BY created_at DESC LIMIT 20`, also selecting `total`. Justify column order.
<details><summary>Answer</summary>

```sql
CREATE INDEX idx ON orders(branch_id, status, created_at DESC) INCLUDE (total);
```
Equality columns (branch_id, status) first, range/order column (created_at) last; INCLUDE(total) makes it covering for index-only scans.
</details>

## Part 14 — Rapid-fire MCQ traps (Dhaka screening style)

1. `SELECT COUNT(*) FROM t WHERE col = NULL;` → Always 0. Use `IS NULL`.
2. SUM over empty set → NULL, not 0. COUNT → 0.
3. `WHERE` can reference SELECT alias? → No (runs before SELECT). ORDER BY can.
4. LEFT JOIN + WHERE on right column → behaves as INNER JOIN.
5. `UNION` vs `UNION ALL` → dedupe vs keep; ALL is faster.
6. Second-highest salary with `LIMIT 1 OFFSET 1` → wrong under ties.
7. Index on `(a,b)` helps `WHERE b=?` alone? → Not efficiently (leftmost prefix).
8. Postgres auto-indexes FK columns? → No. MySQL InnoDB does.
9. Default isolation: Postgres → Read Committed. MySQL InnoDB → Repeatable Read.
10. `DELETE` vs `TRUNCATE` → row-wise/WHERE/transactional vs whole-table fast empty.
11. `COUNT(col)` vs `COUNT(*)` → skips NULLs vs counts rows.
12. Function on indexed column in WHERE → index usually unusable; rewrite as range.
13. `HAVING` without `GROUP BY` → whole table is one group; valid for aggregate filter.
14. `DISTINCT` + `ORDER BY` a non-selected column → Postgres error.
15. Money column type → `NUMERIC(12,2)` / `DECIMAL`, never FLOAT.

## Exit checklist — SQL (all must be true without notes)

- [ ] I can state query execution order and explain WHERE vs HAVING with an example.
- [ ] I can write INNER/LEFT/RIGHT/FULL/CROSS/SELF/anti/semi joins from memory and say when each is used.
- [ ] I can explain the ON-vs-WHERE LEFT JOIN trap and row multiplication, with fixes.
- [ ] I can write GROUP BY + HAVING, conditional aggregation, and sales-by-month correctly (half-open range, DATE_TRUNC).
- [ ] I can write ROW_NUMBER/RANK/DENSE_RANK, latest-per-group, running total, LAG growth — filtering windows in an outer query.
- [ ] I can write scalar/IN/EXISTS subqueries, CTEs, and a recursive CTE for an org tree with a cycle/depth guard.
- [ ] I can recite the NULL rules including the NOT IN trap and UNIQUE-allows-many-NULLs.
- [ ] I can explain B-tree, composite order (equality→range), covering/partial/expression/GIN, and when indexes are ignored.
- [ ] I have a spoken EXPLAIN optimization method: reproduce → plan → expensive node → one fix → re-measure.
- [ ] I can explain ACID, isolation levels/anomalies, Postgres vs MySQL defaults, MVCC in one sentence.
- [ ] I can prevent oversell three ways and say when each fits; I know SKIP LOCKED and idempotency keys.
- [ ] I can explain deadlock cause/prevention/retry.
- [ ] I can define 1NF/2NF/3NF with an ERP example and say when to denormalize.
- [ ] I can implement keyset pagination and explain OFFSET's two problems.
- [ ] I can write the ERP reports: branch×month grid, stock from ledger, due ageing, top-3 per branch.
- [ ] All 12 drills written correctly under time, twice, on different days.
