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

**Trap:** App connecting as table owner (bypasses RLS silently without FORCE) or as superuser/BYPASSRLS role (always bypasses, even with FORCE), or `SET` instead of `SET LOCAL` behind PgBouncer, tenant context leaks across requests.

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

Range overlap rule stated □; Postgres exclusion constraint with tstzrange + GiST (needs `CREATE EXTENSION btree_gist` for the `=` part; `EXCLUDE USING gist (resource_id WITH =, during WITH &&) WHERE status<>'cancelled'`) or serializable/locking alternative explained □; status lifecycle + history □; idempotency key on booking creation □; index (resource_id, start_at) □. (This pattern also fits resort/room-style SaaS design discussions in general terms.)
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

## Part 11 — Functional dependency deep dive

> 🇧🇩 **সহজ বাংলায়:** এই অংশটা theory-র গভীরে যাওয়ার জায়গা। BCS, bank IT, university viva আর কিছু senior interview-তে সরাসরি FD দিয়ে candidate key বের করতে, BCNF কিনা যাচাই করতে, decomposition lossless কিনা বলতে দেওয়া হয়। মুখস্থ সংজ্ঞা দিয়ে এখানে পার পাওয়া যায় না, হাতে হিসাব করে দেখাতে হয়। তাই প্রতিটা নিয়মের পাশে হিসাবসহ উদাহরণ আছে।

Parts 1 to 10 taught design by judgement. This part teaches the maths underneath normalization, so a question like "given these FDs, find every candidate key" becomes a procedure you run, not a guess. Notation used throughout: `R(A,B,C,D)` is a relation (table) with attributes (columns) A, B, C, D. `X`, `Y`, `Z` stand for sets of attributes. `X -> Y` is read "X determines Y".

### Q: What is a functional dependency, exactly? Trivial vs nontrivial?

> 🇧🇩 **সহজ বাংলায়:** FD মানে একটা নিয়ম: দুইটা row-তে X-এর মান এক হলে Y-এর মানও এক হতেই হবে। যেমন employee_id এক হলে employee_name একই হবে, কারণ একই কর্মচারীর নাম দুই রকম হতে পারে না। খেয়াল করুন, উল্টাটা সত্য নয়: নাম এক হলেই একই কর্মচারী নয়, দুজন কর্মচারীর নাম এক হতে পারে।

A **functional dependency (FD)** `X -> Y` is a constraint on every legal instance of the relation: for any two tuples (rows) t1 and t2, if `t1[X] = t2[X]` then `t1[Y] = t2[Y]`. X is the **determinant**, Y is the **dependent**. Example: `employee_id -> employee_name, dept_id` says one employee id always carries the same name and department.

Three facts that decide most follow-up questions:

1. An FD is a **business rule about meaning**, declared from how the world works. Sample data can disprove an FD (find two rows breaking it), sample data can never prove one. Seeing 10,000 rows where `city -> zip` holds does not make it a rule.
2. `X -> Y` does **not** mean Y is unique, and does not mean one-to-one. Many different X values can share the same Y: many employees share one `dept_id`, so `employee_id -> dept_id` holds while `dept_id -> employee_id` fails.
3. FDs do not reverse. `employee_id -> employee_name` gives you nothing about `employee_name -> employee_id`.

**Trivial FD:** `Y` is a subset of `X`, for example `AB -> B` or `A -> A`. It holds in every relation, always, and carries no information. Normal-form tests ignore trivial FDs. **Nontrivial FD:** `Y` is not a subset of `X`, for example `A -> BC` where C is outside `{A}`. **Completely nontrivial:** `X` and `Y` share no attribute at all, for example `A -> B`. When checking a normal form, first strip the trivial part: `AB -> BC` is really the nontrivial claim `AB -> C`, since `AB -> B` is free.

**Interview line:** "X determines Y means equal X values force equal Y values in every legal instance. It is a semantic constraint, so data can refute it but never prove it." (বাংলা মানে: X এক হলে Y এক হতেই হবে, এটা অর্থের নিয়ম, নমুনা data দিয়ে প্রমাণ হয় না।)

**Trap / not-say:** Do not say "the column is unique, so there is an FD" as the definition. Uniqueness of X makes X a key, which then determines everything. The FD itself is the weaker, more general claim, and most determinants in real schemas are not unique.

### Q: Armstrong's axioms and the derived rules?

> 🇧🇩 **সহজ বাংলায়:** Armstrong-এর তিনটা নিয়ম হলো FD থেকে নতুন FD বের করার বৈধ চাল। এই তিনটা চাল দিয়েই সব সত্য FD বের করা যায়, একটাও বাদ যায় না, একটাও ভুল বের হয় না। বাকি নিয়মগুলো এই তিনটারই সাজানো রূপ, পরীক্ষায় দ্রুত হিসাবের জন্য।

Given a set of FDs F, some FDs are implied by F even if nobody wrote them down. The set of all implied FDs is the **closure of F**, written `F+`. Armstrong's axioms are the three inference rules that derive exactly `F+`, no more (sound) and no less (complete):

| Rule | Statement | Plain words |
|---|---|---|
| Reflexivity | If `Y ⊆ X` then `X -> Y` | A set determines any part of itself. This is where trivial FDs come from. |
| Augmentation | If `X -> Y` then `XZ -> YZ` for any Z | Adding the same attributes to both sides keeps the FD. |
| Transitivity | If `X -> Y` and `Y -> Z` then `X -> Z` | Determination chains through a middle set. |

Derived rules, each provable from the three axioms, used to speed up hand calculation:

| Rule | Statement | Where you use it |
|---|---|---|
| Union | `X -> Y` and `X -> Z` give `X -> YZ` | Merging FDs with the same left side, for example `A -> B`, `A -> C` become `A -> BC`. |
| Decomposition | `X -> YZ` gives `X -> Y` and `X -> Z` | Splitting a right side into single attributes, step 1 of minimal cover. |
| Pseudotransitivity | `X -> Y` and `YZ -> W` give `XZ -> W` | Chaining when the second FD needs extra attributes. |
| Composition | `X -> Y` and `Z -> W` give `XZ -> YW` | Combining two independent determinations. |
| Self-determination | `X -> X` | Reflexivity with `Y = X`. The starting point of every closure. |

Worked micro-derivation. Given `A -> B` and `BC -> D`, prove `AC -> D`: augment `A -> B` with C to get `AC -> BC`, then transitivity with `BC -> D` gives `AC -> D`. That two-step pattern, augment then chain, is pseudotransitivity, and it is the move behind most key calculations.

**Interview line:** "Armstrong's axioms are reflexivity, augmentation, and transitivity. They are sound and complete, so they derive exactly the implied FDs." (বাংলা মানে: তিনটা নিয়মেই সব অন্তর্নিহিত FD বের হয়, ভুল একটাও বের হয় না।)

**Trap / not-say:** Augmentation adds the same set to both sides. `A -> B` does not give `AC -> B` by augmentation alone in one named step on paper, although `AC -> B` is still true (augment to `AC -> BC`, then decomposition). In a viva, show the steps you claim.

### Q: Attribute closure X+ — the algorithm, worked end to end?

> 🇧🇩 **সহজ বাংলায়:** X+ মানে X জানা থাকলে FD গুলো ব্যবহার করে আর যা যা নিশ্চিতভাবে জানা যায়, তার পুরো তালিকা। হিসাবটা সহজ: X দিয়ে শুরু করুন, যেই FD-র বাম দিক পুরোটা হাতে আছে তার ডান দিক যোগ করুন, নতুন কিছু যোগ না হওয়া পর্যন্ত ঘুরতে থাকুন। এক পাক ঘুরে থামবেন না, এটাই সবচেয়ে সাধারণ ভুল।

The **attribute closure** `X+` under F is every attribute determined by X: `A ∈ X+` exactly when `X -> A` is in `F+`. Algorithm:

```
closure(X, F):
    result = X
    repeat:
        for each FD (Y -> Z) in F:
            if Y ⊆ result and Z ⊄ result:
                result = result ∪ Z
    until result stops changing
    return result
```

Worked example, used again for keys below. `R(A,B,C,D,E)`, `F = { A -> B, BC -> D, D -> E }`.

Compute `(AC)+`: start `{A,C}`. `A -> B` fires, result `{A,B,C}`. Now `BC -> D` has its whole left side present, result `{A,B,C,D}`. Now `D -> E` fires, result `{A,B,C,D,E}`. Nothing new fires, stop. `(AC)+` is all attributes.

Compute `A+`: start `{A}`, `A -> B` fires, result `{A,B}`. `BC -> D` needs C, which never arrives. `D -> E` needs D. Stop: `A+ = {A,B}`. A alone determines only B.

Compute `C+`: start `{C}`, no FD fires, `C+ = {C}`.

Two uses to state aloud: `X -> Y` holds under F exactly when `Y ⊆ X+`, and X is a superkey exactly when `X+` is every attribute. Closure is the one tool behind key finding, minimal cover, and every normal-form test in this part.

**Interview line:** "I compute the closure by starting from X and repeatedly adding right sides whose left sides are fully present, until nothing changes." (বাংলা মানে: বাম দিক হাতে এলেই ডান দিক যোগ, থামা পর্যন্ত ঘোরা।)

**Trap / not-say:** One pass through the FD list is not enough. In `(AC)+` above, `D -> E` only became usable after `BC -> D` fired. Iterate to a fixed point, every time.

### Q: Superkey, candidate key, primary key, prime attributes — and finding every candidate key from FDs?

> 🇧🇩 **সহজ বাংলায়:** Superkey মানে যার closure-এ সব column আসে। Candidate key হলো সবচেয়ে ছোট superkey, একটা column সরালেই আর কাজ করে না। Primary key হলো candidate গুলোর মধ্য থেকে বেছে নেওয়া একটা। Prime attribute মানে যেকোনো একটা candidate key-তে আছে এমন column, শুধু primary key-তে থাকলেই prime নয়।

Definitions, in dependency order:

- **Superkey:** X with `X+` = all attributes. X uniquely identifies a row. Any superset of a superkey is also a superkey.
- **Candidate key:** a minimal superkey. Removing any single attribute breaks it: for every attribute a in X, `(X - {a})+` is not all attributes.
- **Primary key:** the one candidate key you choose for the table. The rest are **alternate keys**, enforced with UNIQUE constraints.
- **Prime attribute:** an attribute belonging to at least one candidate key. **Non-prime:** in no candidate key.

Finding every candidate key from F, step by step:

1. **Essential attributes:** attributes that never appear on any right side. Nothing determines them, so every candidate key must contain them. Start from this set.
2. **Never-key attributes:** attributes that appear only on right sides, never on a left side. They determine nothing and something determines them, so no candidate key contains them. Cross them out of the search.
3. **Middle attributes:** appear on both sides. Try adding them to the essential set, smallest combinations first, and compute the closure of each try.
4. A try whose closure is everything, and which contains no smaller working try, is a candidate key. Supersets of a found candidate key are superkeys, skip them.
5. Stop when every combination either works or contains a found key. In the worst case this search is exponential, which is why interview problems keep it to five or six attributes.

Worked on `R(A,B,C,D,E)`, `F = { A -> B, BC -> D, D -> E }` from the closure question:

- Right sides mention B, D, E. Never on a right side: A and C. Every key contains A and C.
- Only on a right side: E. E is in no candidate key.
- Middle attributes: B and D, but first test the essential set alone. `(AC)+ = {A,B,C,D,E}`, all attributes, computed above. AC already works.
- Minimality: `A+ = {A,B}`, `C+ = {C}`, neither is everything, so AC is minimal.
- Any other candidate key would have to contain A and C and be minimal, so it would have to equal AC. **The only candidate key is AC.** Prime attributes: A, C. Non-prime: B, D, E. Superkeys: AC and every superset of AC, for example ABC, ACD, ACE, ABCDE.

Notice what the essential-attribute step bought: instead of testing 31 subsets, one closure settled the question. That shortcut is the mark-earning move in a timed question.

**Interview line:** "Attributes never on a right side are in every key, attributes only on a right side are in none. I start from the essential set, add middle attributes smallest first, and test closures." (বাংলা মানে: ডান দিকে কখনো না আসা column প্রতিটা key-তে থাকবেই, সেখান থেকে শুরু করি।)

**Trap / not-say:** Do not call the primary key "the candidate key" when several exist, and do not define prime as "in the primary key". Both errors break the 3NF test later, where prime means in any candidate key. Also do not stop at the first key found when the question asks for every candidate key.

### Q: Minimal cover (canonical cover) — the three steps, worked?

> 🇧🇩 **সহজ বাংলায়:** একই অর্থের FD অনেকভাবে লেখা যায়, বাড়তি অংশসহ। Minimal cover হলো সবচেয়ে ছোট লেখা যার অর্থ হুবহু একই। তিন ধাপ: ডান দিক একটা করে column করুন, বাম দিকের বাড়তি column ফেলুন, তারপর পুরো বাড়তি FD ফেলুন। এই ছোট রূপ থেকেই 3NF decomposition বানানো হয়।

A **minimal cover** (canonical cover) of F is the smallest FD set equivalent to F, meaning it has the same closure `F+`. Equivalent sets imply exactly the same FDs, so swapping F for its minimal cover changes nothing semantically. Three steps, in this order:

1. **Singleton right sides.** Split every `X -> YZ` into `X -> Y` and `X -> Z` (decomposition rule). Remove duplicates.
2. **Remove extraneous left-side attributes.** Attribute a in X is extraneous in `X -> A` if `(X - {a})+`, computed under the current set, still contains A. The smaller left side already does the job, so drop a.
3. **Remove redundant FDs.** FD `X -> A` is redundant if `A ∈ X+` computed under the set without that FD. The others already imply it, so drop it.

Worked example. `F = { A -> BC, B -> C, A -> B, AB -> C }`.

- Step 1: split `A -> BC` into `A -> B` and `A -> C`. Set: `{A -> B, A -> C, B -> C, AB -> C}` (the duplicate `A -> B` merged).
- Step 2: check `AB -> C`. Is A extraneous? `B+` under the current set is `{B,C}`, which contains C, so B alone determines C and A adds nothing. Drop A: `AB -> C` becomes `B -> C`, a duplicate. Set: `{A -> B, A -> C, B -> C}`.
- Step 3: check each FD for redundancy. `A -> C`: without it, `A+` from `{A -> B, B -> C}` is `{A,B,C}`, contains C, so `A -> C` is redundant, drop it. `A -> B`: without it, `A+ = {A}`, no B, keep. `B -> C`: without it, `B+ = {B}`, no C, keep.
- **Minimal cover: `{A -> B, B -> C}`.** Same meaning as the original four FDs: A determines B, B determines C, so by transitivity A determines C, which was the only extra claim.

Minimal covers are not always unique. Different removal orders in steps 2 and 3 can give different covers, all equivalent. Saying "a minimal cover" instead of "the minimal cover" is the precise phrasing.

**Interview line:** "Singleton right sides, strip extraneous left-side attributes, then drop redundant FDs, testing each removal with a closure." (বাংলা মানে: ডান দিক ভাঙুন, বামের বাড়তি ফেলুন, বাড়তি FD ফেলুন, প্রতিবার closure দিয়ে যাচাই।)

**Trap / not-say:** Test redundancy against the set without the FD in question. Testing `A -> C` against the full set always succeeds, since the FD itself puts C in the closure, and you would wrongly keep or drop everything.

### Q: 1NF, 2NF, 3NF, BCNF as FD tests — partial and transitive dependency?

> 🇧🇩 **সহজ বাংলায়:** Normal form গুলো আসলে FD-র ওপর শর্ত। 2NF বলে, key-র এক অংশের ওপর non-prime column নির্ভর করতে পারবে না। 3NF বলে, non-prime column অন্য non-prime column-এর মাধ্যমে key-র ওপর নির্ভর করতে পারবে না। BCNF সবচেয়ে কড়া: যেই নির্ধারণ করবে, তাকেই key হতে হবে।

State each form twice: the plain-words version from `sql.md` Part 10, and the FD test a theory question expects.

**1NF:** every attribute value is atomic (one value per cell, no lists, no repeating groups like `phone1, phone2, phone3`), and each row is identifiable. Atomic is relative to how you query: a date stored whole is atomic if you never query its parts separately, a JSON array of ids you join on is not.

**2NF:** 1NF, plus no **partial dependency**: no non-prime attribute depends on a proper subset of any candidate key. FD test: there is no nontrivial `X -> A` with A non-prime and X a proper subset of a candidate key. Partial dependency needs a composite key to exist, so a table whose candidate keys are all single attributes is automatically in 2NF once it is in 1NF. Example: key `(order_id, product_id)`, and `product_id -> product_name`. Product name depends on half the key, so it repeats on every order line for that product. That repetition is the update anomaly: rename the product, miss one row, two names for one product.

**3NF:** 2NF, plus no **transitive dependency** of a non-prime attribute on a key through another non-prime attribute. FD test, the one to recite: for every nontrivial `X -> A`, either X is a superkey or A is prime. Example: `order_id -> customer_id` and `customer_id -> customer_city`, so `order_id -> customer_city` holds transitively. City is stored on every order, and a customer who moves leaves stale cities behind. City belongs in the customers table.

**BCNF (Boyce-Codd Normal Form):** for every nontrivial `X -> Y`, X is a superkey. Every determinant is a superkey, no prime-attribute exception. BCNF implies 3NF implies 2NF implies 1NF. Each step removes a class of redundancy, and each violation names its own anomaly: the determinant's facts repeat on every row sharing that determinant, so updating them means updating many rows (update anomaly), a fact about the determinant cannot be recorded until a full row exists (insert anomaly), and deleting the last such row erases the fact (delete anomaly).

**Interview line:** "2NF removes partial dependence on part of a key, 3NF removes transitive dependence through non-key attributes, and BCNF requires every determinant to be a superkey." (বাংলা মানে: 2NF আংশিক নির্ভরতা, 3NF ঘুরপথে নির্ভরতা, BCNF-তে নির্ধারক মানেই key।)

**Trap / not-say:** Do not test 2NF and 3NF against the primary key only. The tests quantify over every candidate key and every FD. A table can look clean against its chosen primary key and still violate 3NF through an alternate key. Also, a snapshot column is not a violation: `unit_price_at_sale` on an order line depends on the whole `(order_id, product_id)` key, not on `product_id` alone, because the same product sells at different prices on different days. The FD is different, so the verdict is different.

### Q: 3NF vs BCNF — where they differ, with the classic example?

> 🇧🇩 **সহজ বাংলায়:** 3NF আর BCNF-এর ফারাক একটাই: ডান দিকের column prime হলে 3NF ছাড় দেয়, BCNF দেয় না। এই ছাড়ের কারণে 3NF-তে কিছু redundancy থেকে যেতে পারে, কিন্তু বিনিময়ে সব FD এক table-এর ভেতরেই যাচাই করা যায়। BCNF ভাঙলে মাঝে মাঝে সেই যাচাই join ছাড়া হয় না।

The difference is one clause. 3NF allows `X -> A` with X not a superkey when A is prime. BCNF allows no exception. The two forms therefore differ only when candidate keys overlap, meaning an attribute sits in some candidate key while also being determined by a non-key.

Classic example, dressed as a school timetable. `Teaching(student_id, subject, teacher)` with rules: each student takes a subject from exactly one teacher, and each teacher teaches exactly one subject.

```
F = { (student_id, subject) -> teacher,
      teacher -> subject }
```

Candidate keys: `(student_id, subject)` determines teacher, so its closure is everything, and neither part alone determines anything, so it is a key. `(student_id, teacher)`: teacher determines subject, so the closure is everything, also a key. Every attribute is prime, since each appears in some key.

Test the FDs. `(student_id, subject) -> teacher`: left side is a key, fine everywhere. `teacher -> subject`: teacher alone is not a superkey, since `teacher+ = {teacher, subject}`, no student. BCNF is violated. But subject is prime, so 3NF is satisfied. **The table is in 3NF and not in BCNF.** The redundancy is visible: a teacher's subject repeats on every row for every student that teacher teaches. Reassign the teacher to a new subject and every one of those rows must change.

Decompose to BCNF: `TeacherSubject(teacher, subject)` and `StudentTeacher(student_id, teacher)`. The repetition is gone. The cost appears in the next question: the rule `(student_id, subject) -> teacher` now spans both tables, so the database cannot check it inside one table. A student could be enrolled with two teachers who both teach Mathematics, and no single-table constraint objects.

| | 3NF | BCNF |
|---|---|---|
| FD test | `X -> A` needs X superkey or A prime | `X -> Y` needs X superkey, always |
| Redundancy | Some can remain, through prime attributes | None from FDs |
| Decomposition guarantee | Lossless and dependency-preserving decomposition always exists | Lossless always exists, dependency preservation does not |
| Practical stance | Default target for OLTP schemas | Reach it when it costs nothing, which is most tables |

In practice most well-designed tables land in BCNF without trying, because overlapping candidate keys are uncommon. The senior answer names the trade-off instead of reciting a winner: BCNF for zero FD redundancy, 3NF when preserving a checkable constraint matters more.

**Interview line:** "BCNF removes the prime-attribute exception that 3NF allows. I design to 3NF by default, take BCNF when it is free, and say out loud when BCNF would cost dependency preservation." (বাংলা মানে: BCNF-তে prime-এর ছাড় নেই, খরচ না হলে BCNF, নইলে 3NF।)

**Trap / not-say:** "BCNF is always better" is the not-say. The Teaching example is the standing counterexample: BCNF there deletes a constraint the business cares about. Also do not claim a table is in BCNF because it is in 3NF and "looks clean". Run the FD test.

### Q: Lossless join and dependency preservation — how do you test a decomposition?

> 🇧🇩 **সহজ বাংলায়:** Table ভাঙলে দুটো প্রশ্ন। এক, join করে আসল table হুবহু ফেরত পাওয়া যাবে তো, বাড়তি ভুয়া row আসবে না তো? এটা lossless। দুই, পুরনো নিয়মগুলো প্রতিটা নতুন table-এর ভেতরেই যাচাই করা যাবে তো, join ছাড়া? এটা dependency preservation। দুটোই চাই, মাঝে মাঝে একটা ছাড়তে হয়।

A **decomposition** splits R into smaller relations R1, R2, and so on, whose attributes union to R's attributes. Two properties decide whether the split is safe.

**Lossless join:** joining the projections back gives exactly the original relation, no rows lost and no spurious rows invented. Test for a binary split R into R1 and R2: the decomposition is lossless exactly when the common attributes determine one side, that is `(R1 ∩ R2)+` contains R1 or contains R2. In words, the join column must be a key of at least one side, so each row matches exactly one partner. For splits into three or more, apply the test step by step, or use the chase (tableau) test, which generalises the same idea.

Lossy example. `R(A,B,C)`, `F = {A -> B}`, split into `R1(A,C)` and `R2(B,C)`. Intersection is `{C}`, and `C+ = {C}` determines neither side, so the split is lossy. See it concretely: rows `(a1,b1,c1)` and `(a2,b2,c1)` project to R1 rows `(a1,c1)`, `(a2,c1)` and R2 rows `(b1,c1)`, `(b2,c1)`. Joining on C pairs everything with everything, producing four rows including the invented `(a1,b2,c1)` and `(a2,b1,c1)`. Information about which B went with which A is destroyed.

Lossless contrast: split the same R into `R1(A,B)` and `R2(A,C)`. Intersection `{A}`, `A+ = {A,B}` contains R1, so lossless. A is the key of R1, each A matches one B.

**Dependency preservation:** every original FD can be checked within a single decomposed table, without joining. Precisely, the union of the FDs projected onto each piece must imply all of F. Practical test: take a minimal cover of F and check that each FD in it fits inside one piece. If all fit, it is preserved. If one spans pieces, it may still be preserved (A→B, B→C, C→A split into AB and BC keeps C→A), so check the closure of the projected FDs. If it is really lost, enforcing it needs a join, a trigger, or application code, all weaker than a constraint.

Now the Teaching decomposition from the previous question, judged on both properties. `TeacherSubject(teacher, subject)`, `StudentTeacher(student_id, teacher)`. Intersection is `{teacher}`, and `teacher+ = {teacher, subject}` contains the first piece, so the join is **lossless**. The FD `(student_id, subject) -> teacher` fits in neither piece, so the decomposition is **not dependency-preserving**. That pair of verdicts, lossless yes and preserving no, is the standard exam answer for this example, and the reason 3NF survives as a design target.

Guarantees worth reciting: BCNF decomposition (repeatedly split on a violating FD, putting the determinant and its dependents in one piece) is always lossless, not always dependency-preserving. 3NF synthesis (group a minimal cover by left side into tables, add a table holding a candidate key if no piece contains one, drop pieces contained in others) is always both lossless and dependency-preserving.

**Interview line:** "A binary split is lossless when the common attributes are a key of one side. It is dependency-preserving when every FD of a minimal cover fits inside one piece." (বাংলা মানে: মিলের column এক পাশের key হলে lossless, প্রতিটা নিয়ম এক table-এ মাপলে preserving।)

**Trap / not-say:** More tables does not mean safer. The lossy split above has the same table count as the lossless one. The intersection test decides, not the count. Also, lossless does not imply dependency-preserving, and the Teaching example proves the gap.

### Q: Worked example — normalize this table, start to finish?

> 🇧🇩 **সহজ বাংলায়:** পুরো পদ্ধতিটা এক নজরে: আগে FD লিখুন, তারপর key বের করুন, তারপর প্রতিটা FD ধরে কোন normal form ভাঙছে দেখুন, শেষে ভেঙে যাচাই করুন join lossless কিনা আর নিয়মগুলো টিকে আছে কিনা। Table দেখে সরাসরি ভাঙতে যাবেন না, FD না লিখলে যুক্তি দাঁড়ায় না।

Given one wide table from an order screen export:

```
OrderLine(order_id, product_id, qty, product_name, category_id, category_name)
```

Step 1, state the FDs from meaning, and say the assumptions aloud: quantity is per order line, a product has one name and one category, a category has one name.

```
F = { (order_id, product_id) -> qty,
      product_id -> product_name, category_id,
      category_id -> category_name }
```

Step 2, candidate keys. Never on a right side: order_id and product_id, so every key contains both. `(order_id, product_id)+`: qty from the first FD, product_name and category_id from the second, category_name from the third. Closure is everything, and neither attribute alone determines anything, so the only candidate key is `(order_id, product_id)`. Prime: order_id, product_id. Non-prime: qty, product_name, category_id, category_name.

Step 3, test each FD. `product_id -> product_name`: product_id is a proper subset of the key and product_name is non-prime, a partial dependency, so 2NF fails already. `category_id -> category_name`: category_id is not a superkey and category_name is non-prime, so 3NF and BCNF fail too, a transitive chain `(order_id, product_id) -> category_id -> category_name`. Verdict: the table is in 1NF only, assuming atomic cells.

Step 4, decompose by determinant, one table per fact:

```
order_items(order_id, product_id, qty)            key (order_id, product_id)
products(product_id, product_name, category_id)   key product_id
categories(category_id, category_name)            key category_id
```

Step 5, verify. Each piece: every determinant is its key, so each piece is in BCNF. Lossless: order_items joins products on product_id, a key of products; the result joins categories on category_id, a key of categories. Dependency-preserving: each original FD lives inside exactly one piece. The anomalies are gone: renaming a category touches one row, a category can exist before any product uses it, deleting the last order line for a product keeps the product and its category.

One deliberate non-move: if the export also carried `unit_price_at_sale`, it stays in order_items. Its FD is `(order_id, product_id) -> unit_price_at_sale`, full-key dependence, because the price charged is a fact about that sale, not about the product. Moving it to products would rewrite history on every price change.

**Interview line:** "I state the FDs first, find the keys, test each FD against the normal forms, decompose by determinant, then verify lossless join and dependency preservation." (বাংলা মানে: FD, key, পরীক্ষা, ভাঙন, যাচাই, এই ক্রম প্রতিবার।)

**Trap / not-say:** Do not decompose by eyeballing repeated values in sample rows. Repetition in data suggests an FD, the business rule confirms it. If the rule is actually "a product can sit in several categories", the FD `product_id -> category_id` is false and the whole decomposition changes. Assumptions first, tables second.

### Q: Interview traps — the three FD question shapes, with answers?

> 🇧🇩 **সহজ বাংলায়:** FD প্রশ্ন তিন আকারে আসে: FD দিয়ে key বের করো, এই ভাঙন lossless আর preserving কিনা বলো, এই table normalize করো। তিনটারই পদ্ধতি ওপরে আছে। নিচের drill গুলো না দেখে করুন, তারপর উত্তর মেলান।

**Shape 1, given FDs find every candidate key.** Drill: `R(A,B,C,D,E)`, `F = {A -> B, CD -> E, B -> D, E -> A}`. Find all candidate keys and the prime attributes.

<details><summary>Answer</summary>

Right sides mention B, E, D, A. Never on a right side: C only, so every key contains C. No attribute is right-side-only, since A, B, D, E all appear on left sides too, so all four are middle attributes. Test C with one partner at a time. `(CA)+`: A gives B, B gives D, CD gives E, closure is everything, key. `(CB)+`: B gives D, CD gives E, E gives A, everything, key. `(CD)+`: CD gives E, E gives A, A gives B, everything, key. `(CE)+`: E gives A, A gives B, B gives D, everything, key. Singletons: `C+ = {C}`, and C must be in every key, so nothing smaller works, and every larger set containing C plus two partners contains one of these keys. Candidate keys: AC, BC, CD, CE. Every attribute appears in some key, so all five are prime and there are no non-prime attributes. A table like this can violate BCNF while passing 3NF, exactly the Teaching pattern.
</details>

**Shape 2, is this decomposition lossless and dependency-preserving?** Drill: `R(A,B,C,D)`, `F = {A -> B, B -> C, C -> D}`. Judge two splits. Split one: `R1(A,B)`, `R2(B,C)`, `R3(C,D)`. Split two: `R1(A,C)`, `R2(B,D)`.

<details><summary>Answer</summary>

Split one is lossless: R1 and R2 share B, and `B+ = {B,C,D}` contains R2, so that join is exact; the result shares C with R3, and `C+ = {C,D}` contains R3. It is also dependency-preserving: `A -> B` fits in R1, `B -> C` in R2, `C -> D` in R3. Split two is lossy and not preserving: the pieces share no attribute at all, so the join is a Cartesian product inventing rows, and no original FD fits inside either piece. Same relation, same FDs, opposite verdicts. The intersection test, not table count, decides.
</details>

**Shape 3, normalize this table.** Drill: `EmployeeProject(emp_id, project_id, hours, emp_name, dept_id, dept_name, project_name)`. Rules: hours are per employee per project, an employee has one name and one department, a department has one name, a project has one name.

<details><summary>Answer</summary>

FDs: `(emp_id, project_id) -> hours`, `emp_id -> emp_name, dept_id`, `dept_id -> dept_name`, `project_id -> project_name`. Never on a right side: emp_id and project_id, and their closure reaches everything, so the only candidate key is `(emp_id, project_id)`. Partial dependencies: emp_name and dept_id depend on emp_id alone, project_name on project_id alone, so 2NF fails. Transitive: dept_name through dept_id, so 3NF and BCNF fail. Decompose by determinant: `employee_project(emp_id, project_id, hours)`, `employees(emp_id, emp_name, dept_id)`, `departments(dept_id, dept_name)`, `projects(project_id, project_name)`. Every determinant is now a key of its table, so BCNF. Joins run on emp_id, dept_id, project_id, each a key of one side, so lossless. Each FD sits in one table, so dependency-preserving.
</details>

Rapid-fire FD traps, one line each:

1. Inferring an FD from sample rows. Data refutes, meaning decides.
2. Reading `X -> Y` as "Y is unique" or as one-to-one. Many X can share one Y.
3. Reversing an FD for free. `A -> B` says nothing about `B -> A`.
4. Testing normal forms against the primary key only. Every candidate key, every FD.
5. Defining prime as "in the primary key". Prime means in any candidate key.
6. Hunting partial dependencies under a single-attribute key. 2NF is automatic there.
7. One closure pass, then stopping. Iterate until nothing changes.
8. Claiming BCNF always wins. Teaching shows the dependency-preservation cost.
9. Calling a snapshot column a normalization violation. Check its FD first.
10. Splitting tables and assuming lossless. Run the intersection test.

**Interview line:** "Give me the FDs and I will compute closures, keys, and the normal form on paper, then verify any decomposition for lossless join and dependency preservation." (বাংলা মানে: FD দিন, হিসাব কাগজে করে দেখাচ্ছি, অনুমান নয়।)

**Trap / not-say:** Do not answer an FD question with normalization slogans. "Each fact stored once" earns nothing when the interviewer handed you `F = {...}` and a pen. Compute, show the closures, state the verdict.


---

⬅ [README](../README.md) · [Visual poster](../visuals/schema-design.md) · [Glossary](../glossary-bangla.md) · Prev: [SQL](sql.md) · Next: [Laravel + PHP](laravel-php.md) ➡
