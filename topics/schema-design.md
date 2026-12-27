# Schema Design Masterclass — From Zero to Senior Interview Level

⬅ [README](../README.md) · [Visual poster](../visuals/schema-design.md) · [Glossary](../glossary-bangla.md) · Prev: [SQL](sql.md) · Next: [Laravel + PHP](laravel-php.md) ➡

**Contents**

- [The one idea behind all schema design](#the-one-idea-behind-all-schema-design)
- [Part 1 — The schema ritual (memorize this order)](#part-1--the-schema-ritual-memorize-this-order)
- [Part 2 — RBAC (users, roles, permissions)](#part-2--rbac-users-roles-permissions)
- [Part 3 — Inventory: ledger vs quantity column](#part-3--inventory-ledger-vs-quantity-column)
- [Part 4 — Orders, invoices, payments (the money flow)](#part-4--orders-invoices-payments-the-money-flow)
- [Part 5 — Double-entry accounting](#part-5--double-entry-accounting)
- [Part 6 — HR, attendance, payroll](#part-6--hr-attendance-payroll)
- [Part 7 — Approval workflow and audit log](#part-7--approval-workflow-and-audit-log)
- [Part 8 — Multi-tenancy (SaaS schema design)](#part-8--multi-tenancy-saas-schema-design)
- [Part 9 — Safe migrations on large tables](#part-9--safe-migrations-on-large-tables)
- [Part 10 — Design drills (30 minutes each, aloud, paper first)](#part-10--design-drills-30-minutes-each-aloud-paper-first)
- [Rapid-fire traps](#rapid-fire-traps)
- [Exit checklist — Schema design (all true, without notes)](#exit-checklist--schema-design-all-true-without-notes)


> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/schema-design.md) · 🏠 Memory palace room: **Land Registry Office** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["Entities and keys"] --> B["Ledger and RBAC"] --> C["Tenancy and migrations"] --> D["Say the interview line"]
```


> For a full-stack engineer (TypeScript/Node, Laravel, React, PostgreSQL/MySQL) targeting Dhaka ERP/business-software firms and remote senior roles.
> Short sentences, plain English. Hard words are defined at first use.
> **How to use:** Read in order. For each question, say the answer aloud first, then read. Redraw every schema on paper from memory. Do the design drills at the end in 30 minutes each, speaking your reasoning as if the interviewer is listening, in schema interviews, thinking aloud earns marks even when a table choice is debatable.
> Companion file: `sql.md` (queries, indexes, transactions). This file is about *designing the tables themselves*.

## The one idea behind all schema design

> 🇧🇩 **সহজ বাংলায়:** Schema মানে table-এর নকশা, আর ভালো নকশা মানে ভুল data ঢোকাই অসম্ভব, সঠিক তথ্য এক জায়গায়, আর সবচেয়ে বেশি চলা query দ্রুত। App-এর code ভুল করলেও database যেন সত্যিটা ধরে রাখে।

A schema (table design) is a set of **promises the database enforces forever**, even when app code is buggy, rushed, or bypassed. Good design: each fact stored once, invalid states impossible, top queries fast by construction. Bad design: each new feature needs a workaround query.

---

## Part 1 — The schema ritual (memorize this order)

> 🇧🇩 **সহজ বাংলায়:** Interview-তে সরাসরি table আঁকতে যাবেন না, আগে এই ক্রমে ভাবুন: কী কী query চলবে, জিনিসগুলো কী, সম্পর্ক কী, নিয়ম কী, index কোথায়। এই ক্রমে বললেই বোঝা যায় আপনি senior-এর মতো ভাবছেন।

Interviewers watch your *process*. Never jump straight to tables. Run this ritual aloud every time:

1. **Access patterns first**, top 3–5 reads/writes: who queries what, how often, how fast must it be, how big will it grow?
2. **Entities**, the nouns (customer, order, product). Identity (how is one uniquely known?) and lifecycle (states it passes through).
3. **Relationships & cardinality**, 1:1, 1:N, N:N; attributes that belong to the *relationship* (quantity lives on order_item, not on order or product).
4. **Keys & constraints**, PKs, FKs with delete actions, UNIQUE, CHECK, NOT NULL. Make invalid states impossible.
5. **Indexes per access pattern**, one index design per top query (equality → range/order).
6. **Audit / history / soft-delete**, who changed what, when; can we recover; can we prove it?
7. **Migration & evolution**, how will this change in 6 months without downtime or data loss?

### Q: Why access patterns before entities? Isn't that backwards?

> 🇧🇩 **সহজ বাংলায়:** Access pattern মানে কোন screen থেকে কী data, কতবার, কত দ্রুত লাগবে। আগে এটা না জানলে table দেখতে সুন্দর হবে, কিন্তু প্রতিটা আসল query-ই ধীর আর জটিল হয়ে যাবে।

**What (ki):** Access pattern = a concrete query shape: "list a branch's pending orders newest-first, 20 per page, 500 times/day". Designing from patterns means indexes and table shapes serve real queries.

**Why (keno):** Entity-first design produces "correct" tables that are slow or awkward for every actual screen. Interviewers score this order; entity-first answers read as junior.

**How (kivabe):**
```text
Feature: branch order list.
Patterns: (a) orders by branch+status, newest first, paginated  [hot]
          (b) order detail with items+customer                   [hot]
          (c) daily revenue by branch                            [report]
→ orders(branch_id, status, created_at) index for (a);
  order_items(order_id) FK index for (b); (c) can aggregate or use summary.
```

**When / When NOT (kokhon):** Always ask first: "What are the main screens/queries, expected volume, growth?" In an interview, asking 3 clarifying questions before drawing is a *positive* senior signal, not delay.

**Real-world scenario:** A booking-style system designed entity-first had no index path for "available rooms by date range", the one query that mattered. Pattern-first would have shaped it from minute one.

**Interview line:** "I start from access patterns — the top reads and writes with frequency and latency — then derive entities, keys, and indexes." (বাংলা মানে: কোন query কতবার, কত দ্রুত চলবে সেখান থেকে table, key আর index ঠিক করি।)

**Trap:** Drawing 15 tables in silence for 10 minutes. Narrate: patterns → entities → relationships → constraints → indexes → audit → migration.

### Q: Entities, identity, lifecycle — what do you decide per entity?

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা জিনিসের (order, customer) জন্য ঠিক করুন: তাকে চেনা যাবে কী দিয়ে, সে কোন কোন অবস্থার (pending, paid, shipped) মধ্য দিয়ে যাবে, আর কোন অবস্থা থেকে কোনটায় যাওয়া বৈধ। এই সিদ্ধান্ত থেকেই status column আর constraint আসে।

**What (ki):** For each noun: Is it a real entity with its own identity/lifecycle (order), or just an attribute of another (order's delivery address snapshot)? What identifies it (surrogate id + unique business key)? What states does it move through (pending→paid→shipped→delivered / cancelled), and which transitions are legal?

**Why (keno):** Lifecycle drives status columns, history tables, and constraints. Identity mistakes (using mutable email as PK) poison every FK.

**How (kivabe):**
```sql
CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_no TEXT NOT NULL UNIQUE,               -- human-facing business key, e.g. 'ORD-2026-000123'
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','paid','shipped','delivered','cancelled')),
  total NUMERIC(12,2) NOT NULL CHECK (total >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**When / When NOT (kokhon):** Status as TEXT+CHECK (Postgres) is flexible; native ENUM is rigid to change (adding values is awkward, removing near-impossible). MySQL ENUM has similar rigidity. Prefer CHECK or a lookup table when statuses are admin-editable.

**Real-world scenario:** Order status stored as free text accumulated 'Paid', 'paid ', 'PAID', reports split into three buckets. CHECK constraint ended it permanently.

**Interview line:** "For each entity I decide identity, lifecycle states, and which transitions are legal, then encode them as constraints." (বাংলা মানে: প্রতিটা জিনিসের পরিচয়, অবস্থা আর বৈধ বদল ঠিক করে constraint-এ বসাই।)

**Trap:** Boolean soup: `is_paid, is_shipped, is_cancelled`, allows impossible combos (cancelled AND shipped). One status column + transition rules in app (and history table) is cleaner.

### Q: Relationships and cardinality — 1:1, 1:N, N:N, and junction tables?

> 🇧🇩 **সহজ বাংলায়:** এক customer-এর অনেক order হলে orders table-এ customer_id বসে। দুই দিকেই অনেক হলে, যেমন order-এ অনেক product আর product অনেক order-এ, মাঝখানে junction table (মাঝের খাতা) লাগে, আর পরিমাণ-দামের মতো তথ্য ওই মাঝের খাতাতেই থাকে।

**What (ki):** 1:N, FK on the many side (orders.customer_id). N:N, junction/bridge table with two FKs (order_items links orders↔products; user_roles links users↔roles). 1:1, FK + UNIQUE, or same PK (user_profiles.user_id PK/FK). Attributes of the relationship live on the junction (qty, unit_price on order_items; assigned_at, assigned_by on user_roles).

**Why (keno):** Cardinality is where beginners put comma-lists (`product_ids = '3,5,9'`), unqueryable, unjoinable, no FK integrity.

**How (kivabe):**
```sql
CREATE TABLE order_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id   BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INT NOT NULL CHECK (qty > 0),
  unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),  -- price at sale time (snapshot)
  UNIQUE (order_id, product_id)   -- one line per product per order (merge qty instead)
);
CREATE INDEX idx_order_items_product ON order_items(product_id); -- Postgres: index FKs manually
```

**When / When NOT (kokhon):** Junction gets its own surrogate PK when other tables reference the link itself, or when duplicates of the pair are allowed (then no UNIQUE pair). Otherwise composite PK `(order_id, product_id)` is fine and self-documenting.

**Real-world scenario:** "Which orders contain product X?" with comma-list storage needed LIKE '%X%' scans and matched product 1 inside 10, 21… Junction table made it an indexed join.

**Interview line:** "Many-to-many becomes a junction table, and relationship attributes like quantity live on that junction." (বাংলা মানে: দুই দিকেই অনেক হলে মাঝে junction table, সম্পর্কের তথ্য ওখানেই থাকে।)

**Trap:** Putting `qty` on products or orders. Quantity is neither, it belongs to the pairing. Interviewers plant this exact test.

### Q: Keys and constraints as design, not decoration?

> 🇧🇩 **সহজ বাংলায়:** Constraint সাজসজ্জা না, এটাই নকশার আসল অংশ: কোন মান দুবার চলবে না, কোন ঘর খালি থাকবে না, মুছলে কী হবে। এগুলো database-এ বসালে কোনো bug-ই ভুল data ঢোকাতে পারে না।

**What (ki):** PK (surrogate bigint default), UNIQUE on business keys, FKs with deliberate ON DELETE, CHECK for row rules, NOT NULL by default (nullable only when "unknown" is real), DEFAULTs for status/timestamps.

**Why (keno):** See sql.md Part 7. In design interviews, constraints are how you prove seniority: anyone can draw boxes; seniors make bad data impossible.

**How (kivabe):**
```sql
-- Attendance: one row per employee per day, sane times
CREATE TABLE attendance (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES employees(id),
  work_date DATE NOT NULL,
  check_in TIMESTAMPTZ, check_out TIMESTAMPTZ,
  UNIQUE (employee_id, work_date),
  CHECK (check_out IS NULL OR check_in IS NULL OR check_out > check_in)
);
```

**When / When NOT (kokhon):** Cross-row/cross-table invariants (debit=credit, stock never negative across ledger) can't be plain CHECKs, use transactions + atomic updates, deferred constraint triggers, or maintained balances with CHECK backstops (later parts).

**Real-world scenario:** Duplicate attendance rows from double-tapped check-in broke payroll counts; UNIQUE(employee_id, work_date) + upsert fixed it at the root.

**Interview line:** "Constraints are the design: unique business keys, deliberate foreign-key actions, checks, and not-null by default." (বাংলা মানে: Unique, foreign key-এর মোছার নিয়ম, check আর not-null, এগুলোই নকশা।)

**Trap:** "The app validates it" as the only defence. Two concurrent requests both pass app validation; only the constraint decides.

### Q: Money — why DECIMAL/NUMERIC, never float?

> 🇧🇩 **সহজ বাংলায়:** Float টাকার হিসাব গোল করে ফেলে: 0.1 + 0.2 কম্পিউটারে হুবহু 0.3 হয় না। তাই টাকার জন্য NUMERIC(12,2) অথবা পয়সা হিসেবে পূর্ণসংখ্যা, সাথে কোন মুদ্রা আর গোল করার নিয়মটাও ঠিক করে রাখুন।

**What (ki):** Store money as `NUMERIC(12,2)` (Postgres) / `DECIMAL(12,2)` (MySQL), exact decimal arithmetic. FLOAT/DOUBLE are binary approximations: 0.1+0.2 ≠ 0.3 exactly; sums drift by paisa/cents and reconciliation fails.

**Why (keno):** Finance notices 1-paisa mismatches; auditors definitely do. Also decide: currency column if multi-currency (`currency CHAR(3)`), and rounding rule (round half-up at invoice line vs total, pick one, document it).

**How (kivabe):**
```sql
amount NUMERIC(14,2) NOT NULL CHECK (amount >= 0),  -- up to 999,999,999,999.99
currency CHAR(3) NOT NULL DEFAULT 'BDT'
-- Alternative: integer minor units (paisa): amount_paisa BIGINT. Exact, fast;
-- app formats. Common in payment systems. Either is defensible; float is not.
```

**When / When NOT (kokhon):** NUMERIC for ERP/accounting (readable in SQL, exact). Integer minor units when doing heavy arithmetic in app code across currencies with different exponents. Never float, never store formatted strings ('1,000.00').

**Real-world scenario:** Invoice totals stored as float summed to 99999.999998; due report showed 0.000002 outstanding forever. NUMERIC migration ended phantom dues.

**Interview line:** "Money is NUMERIC or integer minor units, never float, with an explicit currency and rounding rule." (বাংলা মানে: টাকা NUMERIC বা পয়সার পূর্ণসংখ্যায়, float-এ নয়, সাথে মুদ্রা আর গোলের নিয়ম।)

**Trap:** `DECIMAL` without precision in MySQL defaults to DECIMAL(10,0), silently rounds away paisa. Always write (precision, scale).

### Q: Timestamps, dates, and timezones in schema design?

> 🇧🇩 **সহজ বাংলায়:** ঘটনা কখন ঘটল সেটা UTC-তে TIMESTAMPTZ রাখুন, report দেখানোর সময় Asia/Dhaka-তে বদলে নিন। জন্মতারিখ বা বেতনের তারিখের মতো শুধু দিনের হিসাব DATE রাখুন, ওখানে timezone ঢোকালে এক দিন এদিক-ওদিক হয়ে যায়।

**What (ki):** Store instants as `TIMESTAMPTZ` (Postgres, stored UTC, displayed in session zone) / `DATETIME` UTC (MySQL) with `created_at/updated_at` on every table. Pure dates (birth date, due date, work_date) as `DATE`, no timezone games.

**Why (keno):** Dhaka business day ≠ UTC day. Mixing naive local timestamps makes reports and ordering wrong around midnight and impossible to fix later (you don't know which zone old rows used).

**How (kivabe):**
```sql
created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
updated_at TIMESTAMPTZ NOT NULL DEFAULT now()  -- app or trigger maintains
-- Reporting in Dhaka time: (created_at AT TIME ZONE 'Asia/Dhaka')::date
```

**When / When NOT (kokhon):** TIMESTAMPTZ for events; DATE for calendar facts; never store epoch integers unless interoperating. `updated_at` auto-update: trigger in Postgres, `ON UPDATE CURRENT_TIMESTAMP` in MySQL, or ORM timestamps, pick one owner.

**Real-world scenario:** Sales after 18:00 UTC (midnight Dhaka) landed in next day's report; UTC storage + Dhaka conversion at report time fixed day boundaries.

**Interview line:** "Instants are timestamptz in UTC, calendar facts are DATE, and reports convert to Asia/Dhaka explicitly." (বাংলা মানে: মুহূর্ত UTC-তে, শুধু দিন DATE-এ, report-এ Asia/Dhaka-তে বদলে দেখাই।)

**Trap:** Storing local time strings and sorting them, breaks across DST (other countries), formats, and zones forever.

---

## Part 2 — RBAC (users, roles, permissions)

> 🇧🇩 **সহজ বাংলায়:** RBAC মানে কে কী করতে পারবে তার ব্যবস্থা: user-কে role (পদ) দিন, role-কে permission (অনুমতি) দিন, code-এ role-এর নাম নয়, permission যাচাই করুন। তাহলে অনুমতি বদলাতে code বদলাতে হয় না, data বদলালেই হয়।

**RBAC** = Role-Based Access Control: users get roles (admin, cashier, manager); roles get permissions (invoice.create, invoice.approve). Check permissions in code, not role names, roles are bundles you can reconfigure.

### Q: Design RBAC schema for an ERP.

> 🇧🇩 **সহজ বাংলায়:** চারটা table: users, roles, permissions, আর মাঝে জোড়া দেওয়ার table দুটো। 'invoice.approve' জাতীয় permission code server-এ যাচাই করুন, শুধু button লুকিয়ে রাখা নিরাপত্তা নয়।

**What (ki):** users, roles, permissions, user_roles (N:N), role_permissions (N:N). Optionally direct user_permissions for exceptions (use sparingly), and scoping: role assignment may be per branch/tenant (`user_roles(user_id, role_id, branch_id)`).

**Why (keno):** Hard-coding `if user.role == 'admin'` everywhere means every permission change is a deploy. RBAC tables make it data.

**How (kivabe):**
```sql
CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL,
  name TEXT NOT NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE roles (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE, description TEXT);
CREATE TABLE permissions (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE);            -- 'invoice.create', 'invoice.approve', 'stock.adjust'
CREATE TABLE user_roles (
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  branch_id BIGINT REFERENCES branches(id),   -- NULL = all branches; scope when needed
  PRIMARY KEY (user_id, role_id, branch_id)   -- careful: NULL in PK not allowed → use separate id + unique index, or branch_id NOT NULL with a sentinel; in practice: surrogate id + partial uniques
);
CREATE TABLE role_permissions (
  role_id BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission_id BIGINT NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);
-- Effective permissions query:
SELECT DISTINCT p.code FROM user_roles ur
JOIN role_permissions rp ON rp.role_id = ur.role_id
JOIN permissions p ON p.id = rp.permission_id
WHERE ur.user_id = $1;
```

**When / When NOT (kokhon):** Permission check on every request server-side (never trust frontend hiding buttons). Cache effective permissions in session/token with short TTL or version stamp; invalidate on role change. Small single-admin app: a simple role column may suffice, say so honestly instead of over-building.

**Real-world scenario:** Cashier could approve own discount because UI hid the button but API didn't check permission. Server-side `invoice.approve` check + audit log fixed the hole.

**Interview line:** "Users get roles, roles get permissions, code checks permission codes server-side, and assignments can be scoped per branch." (বাংলা মানে: User পায় role, role পায় permission, code যাচাই করে permission code।)

**Trap:** Role hierarchy explosion ('admin', 'super_admin', 'branch_admin2') instead of permissions. Also: checking roles in code (`role=='manager'`), check capabilities (`can('invoice.approve')`).

### Q: Branch/company scoping — "manager sees only own branch"?

> 🇧🇩 **সহজ বাংলায়:** Manager শুধু নিজের branch দেখবে, এই শর্তটা login করা user থেকে নিয়ে সব query-তে বসাতে হবে, তালিকাতেও, একটা invoice খুললেও। শুধু তালিকায় ছাঁকনি দিলে id আন্দাজ করে অন্য branch-এর invoice খুলে ফেলা যাবে।

**What (ki):** Data scoping = every query filters by the user's allowed branch(es). Schema supports it via branch_id on transactional tables + user_branches or scoped user_roles; enforcement in a shared query layer/policy, not per-controller memory.

**Why (keno):** Forgetting one filter leaks another branch's sales, a confidentiality bug class (IDOR: guessing ids to see others' data).

**How (kivabe):**
```sql
CREATE TABLE user_branches (
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  branch_id BIGINT NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, branch_id)
);
-- Every list/detail query: WHERE branch_id IN (user's branches) -- from auth, never from request body
-- Detail by id: WHERE id=$1 AND branch_id IN (...) → 404 if outside scope (don't confirm existence)
```

**When / When NOT (kokhon):** Head-office roles get all branches (explicit flag/permission like `branch.view_all`). Test scoping with automated tests per endpoint, it's security, not cosmetics.

**Real-world scenario:** Branch manager changed order id in URL and saw another branch's invoice. Scoped query returned 404 after fix.

**Interview line:** "Branch scope comes from the authenticated user and is applied in the shared query layer, so detail endpoints can't leak across branches." (বাংলা মানে: Branch login থেকে নিয়ে সব query-তে বসাই, তাই অন্য branch-এর detail-ও খোলে না।)

**Trap:** Filtering lists but not detail/update/delete endpoints. Attackers use the detail endpoint.

---

## Part 3 — Inventory: ledger vs quantity column

> 🇧🇩 **সহজ বাংলায়:** Stock শুধু একটা সংখ্যা রাখলে গরমিল হলে কারণ খুঁজে পাওয়া যায় না। প্রতিটা আসা-যাওয়া খাতায় লিখে রাখলে (ledger) বর্তমান stock যোগ করে পাওয়া যায়, আর প্রতিটা এককের হিসাব মেলানো যায়।

### Q: Stock as a movements ledger vs a quantity column — which and why?

> 🇧🇩 **সহজ বাংলায়:** Ledger-এ প্রতি লেনদেন একটা row: কেনা +১০০, বিক্রি −৩০, ফেরত +৫। দ্রুত দেখানোর জন্য পাশে cached balance (আগেভাগে হিসাব করা মোট) রাখুন, কিন্তু দুটোই একই transaction-এ বদলাতে হবে, নাহলে দুই হিসাব আলাদা হয়ে যাবে।

**What (ki):** Quantity column: `products.stock_qty` updated in place, current value only, no history. Ledger: append-only `stock_movements` rows (product, branch, qty_delta signed, type, reference, actor, time); current stock = SUM(qty_delta). Ledger wins for audit; combine with a cached balance for speed.

**Why (keno):** ERP stock disputes are guaranteed: "system says 40, shelf has 37, why?" Ledger answers with every in/out, who, when, which document. A bare column cannot answer anything.

**How (kivabe):**
```sql
CREATE TABLE stock_movements (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id),
  branch_id BIGINT NOT NULL REFERENCES branches(id),
  qty_delta INT NOT NULL CHECK (qty_delta <> 0),     -- +in / -out
  movement_type TEXT NOT NULL CHECK (movement_type IN
    ('purchase','sale','return_in','return_out','adjustment','transfer_in','transfer_out','damage')),
  ref_type TEXT, ref_id BIGINT,                       -- source document: ('order', 123)
  note TEXT, created_by BIGINT REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_sm_product_branch ON stock_movements(product_id, branch_id, created_at);

-- Cached balance, updated in SAME transaction as movement insert:
CREATE TABLE stock_balances (
  product_id BIGINT NOT NULL REFERENCES products(id),
  branch_id BIGINT NOT NULL REFERENCES branches(id),
  qty INT NOT NULL DEFAULT 0 CHECK (qty >= 0),
  PRIMARY KEY (product_id, branch_id)
);
-- Sell: atomic UPDATE stock_balances SET qty=qty-$n WHERE ... AND qty>=$n (sql.md oversell)
--       + INSERT movement. Both in one transaction. Ledger = truth/history, balance = fast read.
```

**When / When NOT (kokhon):** Ledger always in ERP. Balance cache when stock reads are hot (POS screen). Periodic reconciliation job: SUM(ledger) vs balance, alert on drift. Transfers = two movements (out of A, into B) in one transaction, same transfer reference.

**Real-world scenario:** Duplicate movement from a retried sale explained a −2 discrepancy in minutes; correction was a compensating adjustment movement with note, preserving history, never editing/deleting the original row.

**Interview line:** "Inventory is an append-only movements ledger with a cached balance updated in the same transaction — auditable and fast." (বাংলা মানে: আসা-যাওয়ার খাতা আর একই transaction-এ হালনাগাদ করা মোট, হিসাব মেলে আর দ্রুতও হয়।)

**Trap:** Allowing UPDATE/DELETE on ledger rows. Corrections are new compensating entries. Also: forgetting branch dimension, stock is per location, not global.

### Q: Products, SKU, variants, units?

> 🇧🇩 **সহজ বাংলায়:** 'টি-শার্ট' হলো product, কিন্তু লাল-বড় আর নীল-ছোট আলাদা SKU (বিক্রির একক), stock আর দাম এই SKU-র গায়েই থাকে। উপরের product-এ থাকে সবার জন্য একই বর্ণনা, যাতে একই লেখা বারবার কপি না হয়।

**What (ki):** products (name, category, brand), variants/SKUs when size/color matter (product → variants, stock tracked per variant), units (piece, kg, litre) with conversion if selling in different unit than stocking. Barcode/SKU UNIQUE.

**Why (keno):** Stock, price, and barcode live at variant level in retail; modelling them on parent product breaks the first size/color requirement.

**How (kivabe):**
```sql
CREATE TABLE products (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL, category_id BIGINT REFERENCES categories(id),
  unit TEXT NOT NULL DEFAULT 'pcs', is_active BOOLEAN NOT NULL DEFAULT TRUE);
CREATE TABLE product_variants (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id),
  sku TEXT NOT NULL UNIQUE, barcode TEXT UNIQUE,
  attributes JSONB NOT NULL DEFAULT '{}',   -- {"size":"L","color":"black"} flexible
  sale_price NUMERIC(12,2) NOT NULL CHECK (sale_price >= 0));
-- stock_movements then reference variant_id (the sellable unit)
```

**When / When NOT (kokhon):** No variants in business → keep single products table with sku/price; don't build variant machinery speculatively. JSONB attributes for sparse variant traits; real columns for traits you filter/report on constantly.

**Real-world scenario:** Garments shop: stock per size/color was impossible on parent product; variant-level ledger fixed availability answers at POS.

**Interview line:** "Stock and price live on the sellable variant; the parent product holds shared description." (বাংলা মানে: Stock আর দাম বিক্রির একক variant-এর গায়ে, সাধারণ বর্ণনা উপরের product-এ।)

**Trap:** JSONB for everything ("schemaless inside SQL"), you lose constraints, FK integrity, and easy reporting. JSONB for genuinely variable attributes only.

---

## Part 4 — Orders, invoices, payments (the money flow)

> 🇧🇩 **সহজ বাংলায়:** Order মানে ক্রেতা কী চায়, invoice মানে কত টাকা পাওনা হলো, payment মানে সত্যিই কত টাকা হাতে এলো। এই তিনটাকে এক table-এ গুলিয়ে ফেললেই বাকি আর আংশিক পরিশোধের হিসাব ভেঙে পড়ে।

### Q: Order vs invoice vs payment — why three documents?

> 🇧🇩 **সহজ বাংলায়:** একটা order থেকে দুটো invoice হতে পারে, একটা payment দিয়ে তিনটা invoice-এর বাকি মেটানো যেতে পারে। তাই payment কোন invoice-এ কতটা লাগল, সেটা allocation (ভাগ করে বসানো) table-এ আলাদা করে লিখতে হয়।

**What (ki):** Order = intent/commitment (what customer wants, stock reserved). Invoice = legal demand for money (what they must pay, tax/VAT, due date). Payment = money received (method, reference). One order → one or many invoices (partial delivery); one invoice → many payments (installments); one payment can settle many invoices (allocation table).

**Why (keno):** Collapsing them into one "sales" table breaks partial payments, dues, returns, and accounting. ERP interviews test this separation.

**How (kivabe):**
```sql
CREATE TABLE invoices (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_no TEXT NOT NULL UNIQUE,
  order_id BIGINT REFERENCES orders(id),
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  branch_id BIGINT NOT NULL REFERENCES branches(id),
  status TEXT NOT NULL DEFAULT 'issued'
    CHECK (status IN ('draft','issued','partially_paid','paid','cancelled')),
  subtotal NUMERIC(12,2) NOT NULL, discount NUMERIC(12,2) NOT NULL DEFAULT 0,
  tax NUMERIC(12,2) NOT NULL DEFAULT 0, total NUMERIC(12,2) NOT NULL,
  issued_at TIMESTAMPTZ, due_date DATE,
  CHECK (total = subtotal - discount + tax)
);
CREATE TABLE invoice_items (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  product_id BIGINT REFERENCES products(id), description TEXT NOT NULL,
  qty NUMERIC(12,3) NOT NULL, unit_price NUMERIC(12,2) NOT NULL,
  line_total NUMERIC(12,2) NOT NULL);
CREATE TABLE payments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  method TEXT NOT NULL CHECK (method IN ('cash','card','bank','mobile_banking')),
  reference TEXT, idempotency_key TEXT UNIQUE,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(), received_by BIGINT REFERENCES users(id));
CREATE TABLE payment_allocations (   -- which payment settled which invoice, how much
  payment_id BIGINT NOT NULL REFERENCES payments(id),
  invoice_id BIGINT NOT NULL REFERENCES invoices(id),
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  PRIMARY KEY (payment_id, invoice_id));
```

**When / When NOT (kokhon):** Simple POS cash sale: order+invoice+payment can be created together in one transaction, but still as separate records. Invoice status derived from allocations (paid when SUM=total), maintain it transactionally or compute; never let users edit it freely. Cancelled invoice: status change + reversal entries, never DELETE.

**Real-world scenario:** Customer paid 60% now, 40% next month against two invoices with one bank transfer. Allocation table represented it exactly; a single `invoice.paid_amount` column could not explain the split.

**Interview line:** "Order is intent, invoice is the legal receivable, payment is cash received, and allocations connect payments to invoices." (বাংলা মানে: Order ইচ্ছা, invoice পাওনা, payment হাতে পাওয়া টাকা, allocation দুটোকে জোড়ে।)

**Trap:** Storing `paid_amount`/`due` as editable columns with no payment rows behind them, first dispute, no evidence. Derive from payments/allocations; cache only transactionally.

### Q: Document numbering (invoice_no) without gaps/duplicates?

> 🇧🇩 **সহজ বাংলায়:** Invoice নম্বরে ফাঁক চলবে না এমন নিয়ম থাকলে branch আর বছর অনুযায়ী একটা counter row তালা মেরে বাড়াতে হয়। ফাঁক চললে সাধারণ sequence-ই সহজ আর দ্রুত, অকারণে তালা মারলে সবাই লাইনে আটকে যাবে।

**What (ki):** Human numbers like INV-2026-000123 need per-branch/per-year sequences. DB sequences (Postgres SEQUENCE) give unique numbers but gaps on rollback. Gapless legal numbering needs a counter row locked in the transaction, serializes invoice creation (acceptable at ERP scale), or assign number only at issue time.

**Why (keno):** Duplicate invoice numbers = accounting chaos; gaps may violate tax/audit expectations in some jurisdictions.

**How (kivabe):**
```sql
CREATE TABLE document_counters (
  branch_id BIGINT NOT NULL, doc_type TEXT NOT NULL, year INT NOT NULL,
  last_no INT NOT NULL DEFAULT 0,
  PRIMARY KEY (branch_id, doc_type, year));
-- In invoice-issue transaction:
UPDATE document_counters SET last_no = last_no + 1
WHERE branch_id=$1 AND doc_type='invoice' AND year=$2 RETURNING last_no;
-- format in app: 'INV-'||year||'-'||lpad(last_no::text,6,'0'); UNIQUE(invoice_no) backstops.
```

**When / When NOT (kokhon):** If gaps are acceptable (internal orders), plain sequence/identity is simpler and faster. Decide per document type; state the trade-off aloud.

**Real-world scenario:** `MAX(invoice_no)+1` in app code duplicated numbers under two simultaneous cashiers. Counter-row update inside transaction serialized correctly.

**Interview line:** "Gapless numbering uses a locked counter row per branch and year; otherwise a sequence is simpler and gaps are acceptable." (বাংলা মানে: ফাঁক না চললে তালা মারা counter, চললে সাধারণ sequence-ই সহজ।)

**Trap:** MAX+1 without locking, the classic duplicate-number race.

---

## Part 5 — Double-entry accounting

> 🇧🇩 **সহজ বাংলায়:** Double-entry মানে প্রতিটা লেনদেন দুই দিকে লেখা: এক খাতায় জমা, আরেক খাতায় খরচ, দুই দিকের যোগফল সবসময় সমান। এই সমান থাকার নিয়মটাই হিসাবের ভুল ধরিয়ে দেয়।

### Q: Design double-entry accounting tables. Why double-entry at all?

> 🇧🇩 **সহজ বাংলায়:** Accounts (খাতার নাম), journal entry (একটা লেনদেন), আর তার লাইনগুলোতে debit/credit। পোস্ট হয়ে যাওয়া entry আর বদলানো যায় না, ভুল হলে উল্টো entry দিয়ে শোধরাতে হয়, যাতে পুরনো হিসাবের ছাপ থেকে যায়।

**What (ki):** Every financial event = journal entry with ≥2 lines; total debits = total credits, always. Accounts have types: asset, liability, equity, income, expense (chart of accounts, often a tree). Reports (trial balance, P&L, balance sheet) are SUMs over lines by account type/period.

**Why (keno):** Single-entry "amount + type" tables can't prove books balance; errors hide. Double-entry makes the accounting equation (Assets = Liabilities + Equity) self-checking.

**How (kivabe):**
```sql
CREATE TABLE accounts (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('asset','liability','equity','income','expense')),
  parent_id BIGINT REFERENCES accounts(id), is_active BOOLEAN NOT NULL DEFAULT TRUE);
CREATE TABLE journal_entries (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entry_no TEXT NOT NULL UNIQUE, entry_date DATE NOT NULL,
  description TEXT, ref_type TEXT, ref_id BIGINT,   -- source: ('invoice', 55)
  status TEXT NOT NULL DEFAULT 'posted' CHECK (status IN ('draft','posted','reversed')),
  created_by BIGINT REFERENCES users(id), created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE journal_lines (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entry_id BIGINT NOT NULL REFERENCES journal_entries(id) ON DELETE CASCADE,
  account_id BIGINT NOT NULL REFERENCES accounts(id),
  debit NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (debit >= 0),
  credit NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (credit >= 0),
  CHECK ((debit > 0) <> (credit > 0)));        -- exactly one side positive
CREATE INDEX idx_jl_account ON journal_lines(account_id);
CREATE INDEX idx_je_date ON journal_entries(entry_date);
-- Invariant SUM(debit)=SUM(credit) per entry: enforce in posting transaction
-- (validate before COMMIT) or deferred constraint trigger. Plain CHECK can't see other rows.
-- Example sale on credit: Dr Accounts Receivable 10,000 / Cr Sales Income 10,000
-- Payment received:      Dr Cash/Bank 10,000          / Cr Accounts Receivable 10,000
```

**When / When NOT (kokhon):** Full double-entry when the ERP must produce real financial statements. Simple shop due-tracking may use invoices/payments only, but say explicitly that accounting then lives elsewhere (e.g. exported to accounting software). Posted entries are immutable: fix by reversal entry (mirror debits/credits), never edit/delete. Period closing: lock entries before a date (status/period table + check in posting path).

**Real-world scenario:** Month-end trial balance didn't balance by exactly one invoice amount, a single-entry design would have hidden it; double-entry localized it to one unbalanced posting attempt that the transaction check then prevented.

**Interview line:** "Double-entry means every journal entry's debits equal its credits across typed accounts, posted entries are immutable, and corrections are reversals." (বাংলা মানে: প্রতি entry-তে debit আর credit সমান, পোস্ট হলে বদল নয়, উল্টো entry দিয়ে শোধরানো।)

**Trap:** Storing signed amount + account only (single-entry in disguise), or allowing edits to posted entries. Also floating-point money here, unforgivable (NUMERIC).

---

## Part 6 — HR, attendance, payroll

> 🇧🇩 **সহজ বাংলায়:** কর্মচারী, হাজিরা, ছুটি, বেতন: এখানে সবচেয়ে বড় ফাঁদ হলো আজকের বেতন বদলালে গত মাসের payslip-ও বদলে যাওয়া। তাই বেতনের কাঠামো তারিখসহ রাখুন, আর payslip-এ সেই মাসের সংখ্যাগুলো ছবির মতো জমিয়ে (snapshot) রাখুন।

### Q: Design employees, attendance, leave, payroll.

> 🇧🇩 **সহজ বাংলায়:** Attendance প্রতি দিনের একটা row, ছুটির আবেদনে status আর অনুমোদনের ইতিহাস, বেতন প্রতি মাসে একটা run যার ভিতরে প্রতি কর্মচারীর payslip। বেতন বাড়লে নতুন তারিখ থেকে নতুন কাঠামো, পুরনো মাসের হিসাব আগেরটাই থাকবে।

**What (ki):** employees (identity, department, designation, manager self-FK, joining date, status), attendance (one row/employee/day, UNIQUE), leave_types + leave_requests (approval flow), salary_structures (components), payroll_runs (monthly batch) + payslips (per employee per run, snapshot amounts) + payslip_items (earning/deduction lines).

**Why (keno):** Payroll must be reproducible: payslip amounts are snapshots, because salary structure changes later must not rewrite history.

**How (kivabe):**
```sql
CREATE TABLE departments (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE employees (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  employee_code TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
  department_id BIGINT REFERENCES departments(id),
  manager_id BIGINT REFERENCES employees(id),
  joined_on DATE NOT NULL, left_on DATE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','on_leave','resigned','terminated')),
  CHECK (left_on IS NULL OR left_on >= joined_on));
CREATE TABLE attendance (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES employees(id),
  work_date DATE NOT NULL, check_in TIMESTAMPTZ, check_out TIMESTAMPTZ,
  status TEXT NOT NULL CHECK (status IN ('present','absent','late','half_day','leave','holiday')),
  UNIQUE (employee_id, work_date));
CREATE TABLE salary_structures (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES employees(id),
  effective_from DATE NOT NULL,                 -- history: new row per revision, never overwrite
  basic NUMERIC(12,2) NOT NULL, house_rent NUMERIC(12,2) NOT NULL DEFAULT 0,
  medical NUMERIC(12,2) NOT NULL DEFAULT 0, transport NUMERIC(12,2) NOT NULL DEFAULT 0,
  UNIQUE (employee_id, effective_from));
CREATE TABLE payroll_runs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  period_year INT NOT NULL, period_month INT NOT NULL CHECK (period_month BETWEEN 1 AND 12),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','approved','paid')),
  UNIQUE (period_year, period_month));
CREATE TABLE payslips (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  payroll_run_id BIGINT NOT NULL REFERENCES payroll_runs(id),
  employee_id BIGINT NOT NULL REFERENCES employees(id),
  gross NUMERIC(12,2) NOT NULL, total_deduction NUMERIC(12,2) NOT NULL,
  net_pay NUMERIC(12,2) NOT NULL CHECK (net_pay = gross - total_deduction),
  UNIQUE (payroll_run_id, employee_id));
CREATE TABLE payslip_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  payslip_id BIGINT NOT NULL REFERENCES payslips(id) ON DELETE CASCADE,
  label TEXT NOT NULL, kind TEXT NOT NULL CHECK (kind IN ('earning','deduction')),
  amount NUMERIC(12,2) NOT NULL CHECK (amount >= 0));
```

**When / When NOT (kokhon):** Salary structure effective-dated (history rows). Payroll run lifecycle draft→approved→paid; after paid, immutable, corrections via adjustment in next run. Attendance raw punches (many/day from device) separate from daily summary if biometric devices involved: `attendance_punches(employee_id, punched_at, device_id)` → daily rollup.

**Real-world scenario:** Increment applied in June silently changed April payslips because they referenced current salary. Snapshot payslip_items fixed historical truth.

**Interview line:** "Payroll is a monthly run of snapshot payslips; salary structures are effective-dated so history never rewrites itself." (বাংলা মানে: বেতন তারিখসহ কাঠামোয়, payslip সেই মাসের সংখ্যার জমানো ছবি।)

**Trap:** One `employees.salary` column overwritten on increment, all history lost, arrears uncomputable.

---

## Part 7 — Approval workflow and audit log

> 🇧🇩 **সহজ বাংলায়:** কে অনুমোদন দিল, কে কী বদলাল, আগের মান কী ছিল: এই ইতিহাস পরে প্রমাণ হিসেবে লাগে। তাই বর্তমান অবস্থার পাশাপাশি প্রতিটা ঘটনা আলাদা row হিসেবে জমিয়ে রাখুন, পুরনোটা মুছে ফেলবেন না।

### Q: Design an approval workflow (leave, purchase, discount)?

> 🇧🇩 **সহজ বাংলায়:** আবেদনের গায়ে বর্তমান status, আর পাশে approval history table-এ কে, কখন, কী সিদ্ধান্ত দিল। দুজন একসাথে অনুমোদন দিতে এলে শর্তসহ UPDATE করুন, যাতে দ্বিতীয়জনেরটা আর কাজ না করে।

**What (ki):** Document has status; an approvals/history table records each step: who, action (submitted/approved/rejected/returned), comment, time, step level. Multi-level: define steps (manager → finance) in config table or code; current step on document.

**Why (keno):** Status column alone can't answer "who approved this, when, after whose rejection?", the first audit question.

**How (kivabe):**
```sql
-- On the document: status + current_step + submitted_by/at
CREATE TABLE approval_history (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entity_type TEXT NOT NULL, entity_id BIGINT NOT NULL,   -- ('leave_request', 42)
  step INT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('submitted','approved','rejected','returned','cancelled')),
  actor_id BIGINT NOT NULL REFERENCES users(id),
  comment TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX idx_approval_entity ON approval_history(entity_type, entity_id, created_at);
-- Transition guard in app transaction: only if status/step matches expected (optimistic check):
UPDATE leave_requests SET status='approved'
WHERE id=$1 AND status='pending' AND current_step=$2;  -- 0 rows → already acted on
```

**When / When NOT (kokhon):** Generic polymorphic history (entity_type+id) vs per-entity history tables: generic is flexible but no FK integrity on entity_id; per-entity (leave_approvals with FK) is stricter. For core ERP documents, prefer per-entity or accept generic consciously. State machine rules (legal transitions, who may act) live in app code + permission checks; DB stores state + history.

**Real-world scenario:** Discount approved "by manager", history showed it was self-approved at 2am by the requester. Segregation rule (approver ≠ submitter) added after.

**Interview line:** "Workflow is a status plus an append-only approval history; transitions are guarded updates so double-approval is impossible." (বাংলা মানে: বর্তমান status আর অনুমোদনের ইতিহাস আলাদা, শর্তসহ update-এ দুবার অনুমোদন আটকায়।)

**Trap:** Overwriting `approved_by/approved_at` columns each step, loses the chain. Also allowing approver = submitter for money documents.

### Q: Audit log design — who changed what, when, old vs new?

> 🇧🇩 **সহজ বাংলায়:** Audit log-এ লিখুন কে বদলাল, কোন জিনিস, আগের মান আর নতুন মান, কখন। আসল বদলের সাথেই একই transaction-এ লিখুন, নাহলে data বদলে যাবে কিন্তু প্রমাণ থাকবে না, অথবা উল্টোটা হবে।

**What (ki):** Append-only `audit_logs`: actor, action, entity_type/id, old_values JSONB, new_values JSONB, IP, timestamp. Written in the same transaction as the change (app-level) or by DB triggers (catches even direct SQL).

**Why (keno):** ERP trust: price changed, stock adjusted, invoice cancelled, by whom? Without audit, every dispute is opinion.

**How (kivabe):**
```sql
CREATE TABLE audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id BIGINT REFERENCES users(id),          -- NULL = system/job
  action TEXT NOT NULL,                          -- 'invoice.cancel', 'product.price_update'
  entity_type TEXT NOT NULL, entity_id BIGINT NOT NULL,
  old_values JSONB, new_values JSONB,
  ip_address INET, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id, created_at DESC);
CREATE INDEX idx_audit_actor ON audit_logs(actor_id, created_at DESC);
```

**When / When NOT (kokhon):** Audit business-meaningful changes, not every read (volume). Never store passwords/secrets in old/new values. Audit table: no UPDATE/DELETE permissions for app role; partition/archive by month at scale. App-level audit knows business context; triggers catch everything but lack actor context (pass via session variable). Choose consciously.

**Real-world scenario:** Product price dropped 40% before a big sale, restored after. Audit log identified account and time; process fix followed.

**Interview line:** "Audit is an append-only log with actor, action, entity, and old/new JSONB, written in the same transaction as the change." (বাংলা মানে: কে, কী, আগের আর নতুন মান, আসল বদলের একই transaction-এ লেখা।)

**Trap:** Audit written after commit in a separate request, crash between = change without audit. Same transaction or it didn't happen.

### Q: Soft delete — when, how, and its costs?

> 🇧🇩 **সহজ বাংলায়:** Soft delete মানে row না মুছে deleted_at-এ সময় বসিয়ে লুকিয়ে রাখা, যাতে পুরনো invoice-এর ইতিহাস না ভাঙে। খরচ হলো প্রতিটা query-তে 'মোছা নয়' শর্ত মনে রাখা, আর একই email আবার ব্যবহার করতে চাইলে partial unique index লাগে।

**What (ki):** `deleted_at TIMESTAMPTZ NULL` marks deleted; queries filter `deleted_at IS NULL`. Row remains for history/FK integrity/recovery.

**Why (keno):** Hard-deleting a customer breaks invoice history (FK RESTRICT blocks anyway) and destroys evidence. Soft delete = hide + retain.

**How (kivabe):**
```sql
ALTER TABLE customers ADD COLUMN deleted_at TIMESTAMPTZ;
CREATE UNIQUE INDEX uq_customers_email_live ON customers(lower(email)) WHERE deleted_at IS NULL;
-- Every query must remember: WHERE deleted_at IS NULL  (ORM global scope: Laravel SoftDeletes)
-- Partial index for hot lists: CREATE INDEX ... ON customers(branch_id) WHERE deleted_at IS NULL;
```

**When / When NOT (kokhon):** Soft-delete master data (customers, products, users). Do NOT soft-delete ledger/audit/journal rows (append-only; corrections are reversals). Costs: every query/index must account for it; unique constraints need partial indexes; tables grow; GDPR/privacy erasure may require true deletion/anonymization path. Alternative for some entities: status='archived'/'inactive', clearer than deleted_at when "inactive" is the real meaning.

**Real-world scenario:** Deleted product vanished from old invoice printouts (join found nothing). Soft delete + join including deleted for historical documents fixed prints while hiding from POS.

**Interview line:** "Soft delete hides master data while preserving history, with partial unique indexes so emails can be reused after deletion." (বাংলা মানে: ইতিহাস বাঁচাতে লুকিয়ে রাখা, মোছার পর email আবার চলতে partial unique index।)

**Trap:** Forgetting the filter in one report → deleted customers reappear in totals. Centralize via ORM scope / view / RLS policy, and test it.

---

## Part 8 — Multi-tenancy (SaaS schema design)

> 🇧🇩 **সহজ বাংলায়:** Multi-tenancy মানে একই app-এ অনেক কোম্পানি (tenant), একজনের data আরেকজন দেখতে পাবে না। ছোট অনেক কোম্পানি হলে এক table-এ tenant_id দিয়ে ভাগ করুন, বড় বা কড়া নিয়মের কোম্পানি হলে আলাদা database ভাবুন।

A **tenant** = one customer company whose data must never mix with another's. (Example shape: a resort/hotel SaaS serving many properties, the pattern applies to any multi-company ERP/SaaS.)

### Q: Shared schema + tenant_id vs schema-per-tenant vs database-per-tenant?

> 🇧🇩 **সহজ বাংলায়:** Shared schema চালানো সস্তা, কিন্তু একটা query-তে tenant_id ভুললেই অন্য কোম্পানির data ফাঁস। Database আলাদা করলে সেই ঝুঁকি কমে, কিন্তু ৫০০ কোম্পানির ৫০০ database সামলানো আর migration চালানো ভারী হয়ে যায়।

**What (ki):** (1) **Shared schema:** one set of tables, every row has tenant_id. (2) **Schema-per-tenant:** same DB, separate schema (namespace) per tenant, tables duplicated. (3) **DB-per-tenant:** separate database (even server) per tenant.

**Why (keno):** Trade-off: cost/simplicity vs isolation/customization. Many small tenants → shared. Few large/regulated tenants → DB-per-tenant. Schema-per-tenant is the middle that often inherits both pains (migrations × N schemas).

**How (kivabe):**
```text
Shared:      1 migration, cheap, easy cross-tenant analytics;
             isolation is app's/RLS's job; noisy neighbour; per-tenant restore hard.
Schema/DB:   strong isolation, per-tenant backup/restore/customization;
             migrations and connections multiply; cross-tenant reporting painful; cost per tenant high.
Decision:    tenant count & size, compliance, customization, ops maturity.
Default answer for many-small-tenants SaaS: shared schema + tenant_id + RLS.
```

**When / When NOT (kokhon):** Hybrid exists: shared for small tenants, dedicated DB for enterprise tenants (same codebase, tenant→connection routing). Mention it as evolution path.

**Real-world scenario:** 500 small shops on shared schema run on one modest DB; one bank client requiring isolated backup got DB-per-tenant on the same code.

**Interview line:** "Many small tenants get shared schema with tenant_id and row-level security; few large or regulated tenants justify database-per-tenant." (বাংলা মানে: অনেক ছোট tenant হলে shared schema আর RLS, বড় বা কড়া নিয়ম হলে আলাদা database।)

**Trap:** Choosing DB-per-tenant for a 10,000-tenant consumer SaaS (ops nightmare) or shared schema for a compliance-heavy enterprise without RLS/isolation story.

### Q: Shared-schema design rules — tenant_id everywhere, composite keys?

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা table-এ tenant_id রাখুন, unique আর index-এর শুরুতেও tenant_id বসান। Foreign key-তেও tenant_id মিলিয়ে দিলে এক কোম্পানির order অন্য কোম্পানির customer-কে নির্দেশ করতেই পারবে না, আর tenant কে তা login থেকে নিন, request-এর পাঠানো মান থেকে নয়।

**What (ki):** tenant_id on every tenant-owned table (NOT NULL, FK to tenants). tenant_id leads indexes and unique constraints: `UNIQUE(tenant_id, sku)`, index `(tenant_id, status, created_at)`. Composite FKs prevent cross-tenant references: child references `(tenant_id, parent_id)` matching parent's `(tenant_id, id)` unique key.

**Why (keno):** Without composite FKs, a bug can attach tenant A's order to tenant B's customer, data corruption across the isolation boundary, undetectable by simple FKs.

**How (kivabe):**
```sql
CREATE TABLE tenants (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active');
CREATE TABLE customers (
  tenant_id BIGINT NOT NULL REFERENCES tenants(id),
  id BIGINT GENERATED ALWAYS AS IDENTITY,
  email TEXT NOT NULL, name TEXT NOT NULL,
  PRIMARY KEY (tenant_id, id),                    -- or PK(id) + UNIQUE(tenant_id,id)
  UNIQUE (tenant_id, email));
CREATE TABLE orders (
  tenant_id BIGINT NOT NULL,
  id BIGINT GENERATED ALWAYS AS IDENTITY,
  customer_id BIGINT NOT NULL,
  PRIMARY KEY (tenant_id, id),
  FOREIGN KEY (tenant_id, customer_id) REFERENCES customers(tenant_id, id)); -- same-tenant guaranteed
CREATE INDEX idx_orders_tenant_status_created ON orders(tenant_id, status, created_at DESC);
```

**When / When NOT (kokhon):** Tenant context comes from auth token/session, **never** from request body/query param (attacker changes it). Every query scoped; RLS as safety net (next Q). Global/reference tables (countries, currencies) have no tenant_id, identify them explicitly.

**Real-world scenario:** Support script updated by customer email without tenant filter and touched same-email customers in 3 tenants. Composite uniqueness + scoped queries prevented recurrence.

**Interview line:** "Tenant_id leads keys, uniques, and indexes, composite foreign keys make cross-tenant references impossible, and tenant comes from auth, never the request." (বাংলা মানে: Tenant_id সব key-র শুরুতে, যৌগিক foreign key-তে অন্য tenant-এর দিকে নির্দেশ অসম্ভব।)

**Trap:** `UNIQUE(email)` globally in multi-tenant users/customers, second tenant can't register same email. Uniqueness is per-tenant unless truly global.

### Q: Postgres Row Level Security (RLS) — the safety net?

> 🇧🇩 **সহজ বাংলায়:** RLS মানে database নিজেই প্রতি row দেখার আগে যাচাই করে এটা এই tenant-এর কিনা। Code-এ WHERE tenant_id লিখতে ভুলে গেলেও data ফাঁস হবে না, এটা শেষ রক্ষাকবচ, তবে প্রতি transaction-এ tenant সেট করতে ভুললে উল্টো সব আটকে যাবে।

**What (ki):** DB policies filter rows per session setting: app sets `app.tenant_id` per transaction; policy `USING (tenant_id = current_setting('app.tenant_id')::bigint)` applies to every query automatically, even if app code forgets WHERE tenant_id.

**Why (keno):** Defence in depth: one forgotten filter shouldn't leak another company's data. RLS makes isolation a database guarantee.

**How (kivabe):**
```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders FORCE ROW LEVEL SECURITY;   -- even table owner subject to policy
CREATE POLICY tenant_isolation ON orders
  USING (tenant_id = current_setting('app.tenant_id')::bigint)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint);
-- App role must NOT have BYPASSRLS / superuser.
-- Per request/transaction:  SET LOCAL app.tenant_id = '42';  (inside BEGIN...COMMIT)
-- PgBouncer transaction pooling: SET LOCAL is safe (dies with transaction);
-- plain SET leaks to next user of the pooled connection — dangerous.
```

**When / When NOT (kokhon):** RLS + app scoping together (belt and suspenders). Cross-tenant admin/support path: separate role/policy, heavily audited, never the default app role. Test isolation: as tenant A, try reading tenant B ids, expect empty/404.

**Real-world scenario:** New report endpoint forgot tenant filter in code review; RLS returned only own-tenant rows anyway. Bug became harmless instead of a breach.

**Interview line:** "RLS enforces tenant isolation in the database via a per-transaction setting, so a forgotten WHERE clause can't leak data." (বাংলা মানে: Database নিজে tenant যাচাই করে, WHERE ভুললেও data ফাঁস হয় না।)

**Trap:** App connecting as table owner/superuser (bypasses RLS silently without FORCE), or `SET` instead of `SET LOCAL` behind PgBouncer, tenant context leaks across requests.

### Q: Noisy neighbour, per-tenant backup/restore, tenant deletion?

> 🇧🇩 **সহজ বাংলায়:** এক বড় কোম্পানির ভারী report যেন বাকি সবার app ধীর না করে, সেই ব্যবস্থা আগে থেকেই ভাবুন। আর একজন tenant-এর data আলাদা করে backup নেওয়া, ফেরত আনা, পুরোপুরি মোছা, এগুলো shared table-এ কঠিন বলেই শুরু থেকে পরিকল্পনা লাগে।

**What (ki):** Shared schema pains: one tenant's huge report slows all; restoring one tenant means extracting their rows from backup; deleting a tenant = delete across all tables in FK order (or status + purge job).

**Why (keno):** Seniors name operational consequences, not just table shapes.

**How (kivabe):**
```text
Mitigations: statement timeouts, per-tenant rate limits, read replica for reports,
indexes leading with tenant_id, partition by tenant/list for very large tables,
export-tenant tooling (dump WHERE tenant_id=? per table) tested before needed,
offboard: export → soft-disable → scheduled hard purge with audit record.
```

**When / When NOT (kokhon):** If per-tenant restore/compliance is a hard requirement from day one, that's an argument for DB-per-tenant, say so during design, not after incident.

**Real-world scenario:** One tenant's year-end export saturated the shared DB during others' peak sales; report replica + timeout + export queue fixed fairness.

**Interview line:** "Shared schema needs noisy-neighbour controls and a tested per-tenant export/restore path from the start." (বাংলা মানে: এক tenant-এর ভার যেন সবার গতি না কমায়, আর আলাদা backup-এর পথ শুরু থেকেই পরীক্ষিত।)

**Trap:** Promising per-tenant point-in-time restore on shared schema without tooling, it's row extraction, slow and fiddly.

---

## Part 9 — Safe migrations on large tables

> 🇧🇩 **সহজ বাংলায়:** বড় table-এ schema বদলাতে গিয়ে পুরো table তালা মেরে রাখলে app থেমে যাবে। তাই ধাপে ধাপে বদলান, যাতে পুরনো আর নতুন code দুটোই মাঝখানের সময়টায় চলতে পারে।

A **migration** = versioned schema change (Laravel migrations, Prisma migrate, raw SQL). On small tables anything works; on million-row production tables, careless DDL locks the table and takes the app down.

### Q: Expand–contract pattern — changing schema with zero downtime?

> 🇧🇩 **সহজ বাংলায়:** প্রথমে নতুন column যোগ করুন (expand), পুরনো-নতুন দুই জায়গাতেই লিখুন, পুরনো data ধীরে ধীরে ভরুন, তারপর code নতুনটায় সরিয়ে শেষে পুরনোটা ফেলুন (contract)। কোনো এক ধাপেই app থামাতে হয় না।

**What (ki):** Three phases: **Expand** (add new column/table, backward-compatible), **Migrate/backfill + dual-write** (app writes both, backfill old rows in batches), **Contract** (app reads new only, drop old in a later deploy).

**Why (keno):** Old and new app versions run simultaneously during deploys; schema must satisfy both at every moment.

**How (kivabe):**
```text
Rename customers.phone → mobile (the dangerous way: ALTER RENAME breaks running old code).
Safe way:
1. ADD COLUMN mobile TEXT;                      -- expand, old code ignores it
2. Deploy app writing BOTH phone and mobile; backfill mobile=phone in batches of 5k.
3. Deploy app reading mobile only.
4. Later deploy: DROP COLUMN phone.             -- contract
```

**When / When NOT (kokhon):** Adding nullable column / new table: safe directly. Renames, type changes, NOT NULL on existing column, dropping columns: expand–contract. Adding NOT NULL: add nullable → backfill → add CHECK NOT VALID → validate → set NOT NULL (Postgres) to avoid long lock/scan.

**Real-world scenario:** Direct column rename during deploy caused 500s from old instances still querying old name. Expand–contract made the next rename invisible.

**Interview line:** "Zero-downtime schema change is expand, backfill with dual-write, then contract — old and new code both work at every step." (বাংলা মানে: আগে বাড়ানো, data ভরা, code সরানো, শেষে পুরনোটা ফেলা; প্রতি ধাপে পুরনো-নতুন দুটোই চলে।)

**Trap:** One mega-migration + deploy hoping downtime is short. Also backfilling millions of rows in one UPDATE, huge transaction, lock + replication lag. Batch it.

### Q: Creating indexes without locking; other large-table DDL rules?

> 🇧🇩 **সহজ বাংলায়:** বড় table-এ index বানাতে CREATE INDEX CONCURRENTLY ব্যবহার করুন, নাহলে লেখা বন্ধ হয়ে যাবে। সাথে lock_timeout বেঁধে দিন, যাতে তালার অপেক্ষায় query জমে পুরো app আটকে না যায়।

**What (ki):** Postgres `CREATE INDEX CONCURRENTLY` builds without blocking writes (takes longer; can't run inside transaction block; can leave INVALID index on failure, drop and retry). MySQL InnoDB online DDL (`ALGORITHM=INPLACE, LOCK=NONE`) for many operations.

**Why (keno):** Plain CREATE INDEX on a big hot table blocks writes for minutes, an outage you scheduled yourself.

**How (kivabe):**
```sql
CREATE INDEX CONCURRENTLY idx_orders_branch_status_created
  ON orders(branch_id, status, created_at DESC);
-- Laravel: DB::statement('CREATE INDEX CONCURRENTLY ...') outside transaction;
-- migration must disable transaction wrapping for this.
-- FK addition on big table: ADD CONSTRAINT ... NOT VALID, then VALIDATE CONSTRAINT
-- (scans without blocking writes).
```

**When / When NOT (kokhon):** Concurrently for production big tables; plain in dev/small tables. Always have rollback plan and check lock waits (`pg_stat_activity`) during DDL. Set `lock_timeout` so DDL fails fast instead of queueing behind a long transaction and blocking everyone behind it.

**Real-world scenario:** Index creation on orders blocked checkout writes for 4 minutes at peak. Concurrent build + lock_timeout became the team rule.

**Interview line:** "On large tables I create indexes concurrently, validate constraints separately, batch backfills, and set a lock timeout." (বাংলা মানে: Index বানাই concurrently, constraint আলাদা যাচাই করি, backfill ভাগে ভাগে, lock timeout বাঁধা।)

**Trap:** DDL waiting for a lock while holding a queue: every new query piles behind the waiting DDL, the table is effectively down even though DDL hasn't started.

### Q: JSONB vs columns; document attachments; EAV warning?

> 🇧🇩 **সহজ বাংলায়:** যে তথ্য জানা আছে, খোঁজা হয়, নিয়ম বাঁধা যায়, সেটা আলাদা column-এ রাখুন। যার আকার প্রতি কোম্পানিতে আলাদা, সেটা JSONB-তে রাখা যায়; file নিজে object storage-এ রেখে database-এ শুধু তার ঠিকানা আর তথ্য রাখুন।

**What (ki):** Columns for known, queried, constrained attributes. JSONB for genuinely variable/sparse attributes (variant traits, integration payloads, settings), indexable with GIN, but no FK/type enforcement inside. Attachments: file in object storage (S3/disk), row holds metadata (path, mime, size, owner entity, uploader). EAV (entity-attribute-value: one row per attribute), flexible but queries become self-join hell; last resort.

**Why (keno):** Every schema interview has a "flexible fields" moment; the senior answer is a boundary, not a religion.

**How (kivabe):**
```sql
CREATE TABLE attachments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entity_type TEXT NOT NULL, entity_id BIGINT NOT NULL,  -- ('invoice',55) ('employee',9)
  file_name TEXT NOT NULL, storage_path TEXT NOT NULL,   -- object storage key, not BLOB
  mime_type TEXT NOT NULL, size_bytes BIGINT NOT NULL,
  uploaded_by BIGINT REFERENCES users(id), created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX idx_attach_entity ON attachments(entity_type, entity_id);
-- JSONB example with GIN: attrs JSONB; CREATE INDEX ... USING GIN(attrs);
```

**When / When NOT (kokhon):** Promote JSONB keys to real columns when they become filtered/reported/constrained regularly. Never store files as BLOBs in the transactional DB (backup bloat, slow replication) except tiny special cases. Validate mime/size server-side; serve via signed URLs; virus-scan where required.

**Real-world scenario:** "Custom fields" as EAV made a simple customer filter a 6-way self-join and 10s report. JSONB + GIN, with two hot keys promoted to columns, fixed it.

**Interview line:** "Known attributes get columns, variable ones get JSONB with GIN, files live in object storage with metadata rows, and EAV is a last resort." (বাংলা মানে: জানা তথ্য column-এ, বদলানো আকারের তথ্য JSONB-তে, file বাইরে রেখে ঠিকানা database-এ।)

**Trap:** Polymorphic entity_type/entity_id has no FK integrity, orphan attachments accumulate. Mitigate with cleanup jobs and delete hooks; or per-entity attachment tables for core documents.

### Q: Partitioning, read replicas, archiving — when schema outgrows one table?

> 🇧🇩 **সহজ বাংলায়:** Table কোটি কোটি row হয়ে গেলে তারিখ ধরে ভাগ করা (partitioning) যায়, যাতে পুরনো মাসের data আলাদা সরিয়ে রাখা যায়। Report-এর ভারী পড়া replica-তে (কপি database-এ) পাঠালে আসল app-এর গতি বাঁচে, তবে কপি একটু পিছিয়ে থাকতে পারে।

**What (ki):** Partitioning splits one logical table into physical pieces (by month, by tenant), queries pruning to one partition stay fast; old partitions detach/archive cheaply. Read replica = copy serving reads (with replication lag). Archiving = moving cold rows to archive tables/storage.

**Why (keno):** Audit logs, movements, orders grow forever; design should name the growth path even if not built day one.

**How (kivabe):**
```sql
-- Postgres declarative partitioning sketch:
CREATE TABLE audit_logs (...) PARTITION BY RANGE (created_at);
CREATE TABLE audit_logs_2026_12 PARTITION OF audit_logs
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
-- PK/unique must include partition key. Queries filtering created_at prune partitions.
```

**When / When NOT (kokhon):** Partition when table is huge (tens of millions+) and access/archival follows the partition key. Not for small tables, complexity tax. Replicas for read scaling/reports; beware lag: read-your-own-write must hit primary.

**Real-world scenario:** Audit table hit 80M rows; monthly partitions + detach-after-2-years kept queries and backups sane.

**Interview line:** "Partition by time for append-only growth, use replicas for report reads, and archive cold partitions — when volume justifies it." (বাংলা মানে: সময় ধরে ভাগ, report replica-তে, পুরনো অংশ সরিয়ে রাখা, তবে পরিমাণ সত্যিই বড় হলেই।)

**Trap:** Partitioning early "for scale" with wrong key, then every query scans all partitions plus overhead.

---

## Part 10 — Design drills (30 minutes each, aloud, paper first)

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা drill ৩০ মিনিটে, মুখে বলতে বলতে, আগে কাগজে আঁকুন। Interview-তে নীরব নিখুঁত নকশার চেয়ে যুক্তি শুনিয়ে এগোনো নকশায় নম্বর বেশি।

**Drill 1, ERP inventory + sales (the Dhaka classic).**
Design: branches, products/variants, stock, purchase orders, sales orders, invoices, payments, users/roles. State access patterns, draw tables with keys/constraints/indexes, explain ledger + balance, oversell protection, due calculation.
<details><summary>Grading checklist</summary>

Patterns stated first □; ledger movements + cached balance same-transaction □; order/invoice/payment separated + allocations □; RBAC permission codes + branch scoping □; NUMERIC money □; indexes (branch,status,created_at), FK indexes □; atomic stock decrement + CHECK □; audit/approval history □; soft-delete master data with partial uniques □.
</details>

**Drill 2, Multi-tenant SaaS (many small companies).**
Design tenancy model, users/roles per tenant, one core entity end-to-end with composite FKs, RLS policy, tenant onboarding/offboarding, noisy-neighbour controls.
<details><summary>Grading checklist</summary>

Shared schema justified □; tenant_id leads PK/unique/index □; composite FK same-tenant □; tenant from auth never body □; RLS ENABLE+FORCE, SET LOCAL, NOBYPASSRLS, PgBouncer caution □; per-tenant unique email □; export/purge path □; admin cross-tenant path audited □.
</details>

**Drill 3, HR + payroll for a 500-employee company.**
Employees/departments/manager, attendance (biometric punches), leave approval, salary revisions, monthly payroll.
<details><summary>Grading checklist</summary>

Manager self-FK □; punches vs daily attendance UNIQUE(employee,day) □; leave status + approval history, approver≠submitter □; effective-dated salary structures □; payroll run lifecycle + snapshot payslips/items □; paid run immutable, corrections as adjustments □.
</details>

**Drill 4, Accounting module.**
Chart of accounts, journal entries/lines, invoice→journal posting, payment→journal, trial balance query, period closing, reversal.
<details><summary>Grading checklist</summary>

Account types + tree □; debit XOR credit CHECK □; SUM(debit)=SUM(credit) enforced in posting transaction/trigger □; posted immutable, reversal entries □; ref_type/ref_id to source docs □; trial balance = GROUP BY account over posted lines □; period lock □.
</details>

**Drill 5, Booking system (rooms/resources, no double-booking).**
Resources, bookings with time ranges, overlap prevention, status lifecycle, payments.
<details><summary>Grading checklist</summary>

Range overlap rule stated □; Postgres exclusion constraint with tstzrange + GiST (`EXCLUDE USING gist (resource_id WITH =, during WITH &&) WHERE status<>'cancelled'`) or serializable/locking alternative explained □; status lifecycle + history □; idempotency key on booking creation □; index (resource_id, start_at) □. (This pattern also fits resort/room-style SaaS design discussions in general terms.)
</details>

## Rapid-fire traps

> 🇧🇩 **সহজ বাংলায়:** এই ফাঁদগুলো এক লাইনে ধরতে পারলেই screening পার: টাকায় float নয়, role-এর নাম নয় permission যাচাই, তালিকায় ছাঁকনি দিয়ে detail খোলা রাখা নয়।

1. Comma-separated ids in a column → junction table.
2. Float money → NUMERIC / minor units.
3. `MAX(no)+1` numbering → race; counter row or sequence.
4. Status booleans soup → single status + CHECK + history.
5. Editable paid_amount with no payment rows → payments + allocations, derive due.
6. Stock quantity column only → ledger + cached balance.
7. Salary column overwritten → effective-dated structures + snapshot payslips.
8. Global UNIQUE(email) in multi-tenant → UNIQUE(tenant_id,email).
9. Tenant id from request body → from auth token; RLS safety net.
10. Renaming column in one deploy → expand–contract.
11. Plain CREATE INDEX on huge hot table → CONCURRENTLY + lock_timeout.
12. Soft-deleting journal/audit rows → append-only, reversals.
13. Checking role names in code → check permission codes.
14. Filtering list by branch but not detail endpoint → scope everywhere, 404 outside.
15. JSONB for everything → columns for known/queried/constrained attributes.

## Exit checklist — Schema design (all true, without notes)

> 🇧🇩 **সহজ বাংলায়:** নোট না দেখে ritual-টা বলতে পারা আর প্রতিটা নকশা কাগজে আঁকতে পারাই পাসের মাপ। যেখানে আটকাবেন, সেই Part-এর drill আবার করুন।

- [ ] I run the ritual aloud: access patterns → entities/lifecycle → relationships → keys/constraints → indexes → audit/soft-delete → migration.
- [ ] I design RBAC with permission codes, branch scoping, server-side checks.
- [ ] I choose ledger + cached balance for inventory and explain transfers, corrections, reconciliation.
- [ ] I separate order/invoice/payment with allocations, derive due, number documents safely.
- [ ] I design double-entry (accounts, journal, debit=credit, reversal, period lock) and write a trial-balance idea.
- [ ] I design HR/attendance/payroll with effective-dated salary and snapshot payslips.
- [ ] I design approval workflow + audit log (same transaction, append-only) and soft delete with partial uniques.
- [ ] I compare tenancy models, design shared schema with composite FKs, and write the RLS policy + SET LOCAL correctly.
- [ ] I explain expand–contract, concurrent indexes, batched backfills, lock_timeout.
- [ ] Money is NUMERIC, timestamps TIMESTAMPTZ/DATE correctly, statuses CHECK-constrained.
- [ ] I can state JSONB vs columns boundary, attachment storage, partitioning/replica triggers.
- [ ] All 5 drills done aloud in ≤30 min each against their checklists, twice, on different days.

---

⬅ [README](../README.md) · [Visual poster](../visuals/schema-design.md) · [Glossary](../glossary-bangla.md) · Prev: [SQL](sql.md) · Next: [Laravel + PHP](laravel-php.md) ➡
