# Schema Design: Visual Cockpit

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/schema-design.md) · [Glossary](../glossary-bangla.md) · Prev: [SQL](sql.md) · Next: [Laravel + PHP](laravel-php.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে ONE GLANCE আর HERO MAP-এর ritual (প্রতিবার একই ধাপে ভাবা) মুখস্থ করো।
> Schema (ডেটাবেসের কাঠামো) মানে শুধু table বানানো না: কোন তথ্য একবারই থাকবে, ভুল তথ্য ঢুকতেই পারবে না।
> তারপর ERP module-গুলোর grid দেখো, শেষে drills-এ নিজে schema এঁকে মুখে বলো।
> 🔴 trap এড়াও, 🔵 লাইনগুলো ইন্টারভিউতে সরাসরি বলার জন্য।

**Memory Palace: LAND REGISTRY OFFICE** - table=registered deed, schema=promises DB enforces forever even when app clerk is rushed/bypassed.
> Legend: 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say aloud | Q# = coverage map at end
> **GOLDEN RULE: correct facts ONCE · invalid states IMPOSSIBLE · top queries FAST by construction.** PG first, MySQL noted.

**সূচি (Contents):**

- [ONE GLANCE: whole schema design in one wall](#one-glance-whole-schema-design-in-one-wall)
- [HERO MAP: schema ritual (run aloud every time)](#hero-map-schema-ritual-run-aloud-every-time)
- [1 RITUAL ROOMS + ACCESS PATTERNS (S1–S2)](#1-ritual-rooms--access-patterns-s1s2)
- [2 CARDINALITY + JUNCTIONS (S3)](#2-cardinality--junctions-s3)
- [3 CONSTRAINTS / MONEY / TIME (S4–S6)](#3-constraints--money--time-s4s6)
- [3b NORMALIZATION IN SCHEMA DESIGN (supporting)](#3b-normalization-in-schema-design-supporting)
- [4 ERP MODULE GRIDS: tables + keys (S7–S14 core)](#4-erp-module-grids-tables--keys-s7s14-core)
- [5 APPROVAL / AUDIT / SOFT DELETE (S15–S17)](#5-approval--audit--soft-delete-s15s17)
- [6 MULTI-TENANCY: FULL MATRIX (S18–S21) tenant data NEVER mixes](#6-multi-tenancy-full-matrix-s18s21-tenant-data-never-mixes)
- [7 SAFE MIGRATIONS (S22–S23) renovate while office open](#7-safe-migrations-s22s23-renovate-while-office-open)
- [8 JSONB / ATTACHMENTS / EAV / SCALE EXITS (S24–S25)](#8-jsonb--attachments--eav--scale-exits-s24s25)
- [9 DECISION TREES: delete action / storage shape / history](#9-decision-trees-delete-action--storage-shape--history)
- [NUMBERS / THRESHOLDS GRID](#numbers--thresholds-grid)
- [DESIGN DRILLS: 5 deeds redraw 30 min aloud](#design-drills-5-deeds-redraw-30-min-aloud)
- [🔴 TRAP WALL (15+)](#-trap-wall-15)
- [🔵 INTERVIEW LINES](#-interview-lines)
- [60-SECOND DRILL](#60-second-drill)
- [ACCESS-PATTERN → INDEX CATALOG (design from queries, S1/S4)](#access-pattern--index-catalog-design-from-queries-s1s4)
- [STATUS LIFECYCLE CATALOG (legal transitions, S2)](#status-lifecycle-catalog-legal-transitions-s2)
- [CONSTRAINT CATALOG PER MODULE (seal desk checklist, S4)](#constraint-catalog-per-module-seal-desk-checklist-s4)
- [TYPE CHOICE GRID FOR SCHEMA (S5–S6 extended)](#type-choice-grid-for-schema-s5s6-extended)
- [MIGRATION SAFETY MATRIX (S22–S23 full)](#migration-safety-matrix-s22s23-full)
- [TENANCY OPS CHECKLIST (S18–S21 extended)](#tenancy-ops-checklist-s18s21-extended)
- [ERP ENTITY CATALOG (what tables exist, one glance)](#erp-entity-catalog-what-tables-exist-one-glance)
- [30-MINUTE INTERVIEW NARRATION SCRIPT (what to say when)](#30-minute-interview-narration-script-what-to-say-when)
- [SCHEMA TESTING / VERIFICATION CHECKLIST](#schema-testing--verification-checklist)
- [ANTI-PATTERN CATALOG (name → symptom → fix)](#anti-pattern-catalog-name--symptom--fix)
- [DATA PROTECTION / RETENTION BY TABLE CLASS](#data-protection--retention-by-table-class)
- [SCALE TRIGGERS: when to add what (numbers, not vibes)](#scale-triggers-when-to-add-what-numbers-not-vibes)
- [WORKED MINI-SCHEMAS (booking + purchase + subscription)](#worked-mini-schemas-booking--purchase--subscription)
- [FAILURE SCENARIOS: schema answer in one line each](#failure-scenarios-schema-answer-in-one-line-each)
- [FINAL SELF-CHECK BEFORE PRESENTING A SCHEMA](#final-self-check-before-presenting-a-schema)
- [COVERAGE CHECKLIST: every topic Q → where encoded (25/25)](#coverage-checklist-every-topic-q--where-encoded-2525)

## ONE GLANCE: whole schema design in one wall
> 🇧🇩 সহজ বাংলায়: পুরো schema design এক নজরে: আগে query, তারপর table, key, constraint আর index।

```
┌──────────────────────── LAND REGISTRY COCKPIT ────────────────────────┐
│ RITUAL   patterns→entities/lifecycle→cardinality→constraints→indexes  │
│          →audit/soft-delete→migration   (narrate aloud, never silent) │
│ KEYS     bigint surrogate PK · business UNIQUE · FK CASCADE owned /   │
│          RESTRICT history · CHECK/NOT NULL · status TEXT+CHECK        │
│ TYPES    money NUMERIC(12,2) never float · TIMESTAMPTZ UTC / DATE     │
│ ERP      RBAC codes+branch scope · stock ledger+balance same txn ·    │
│          order≠invoice≠payment+allocations · journal Dr=Cr reversal  │
│          payroll snapshot+effective-dated · approval/audit append-only│
│ TENANCY  shared+tenant_id+RLS many-small · DB-per-tenant few-large    │
│ EVOLVE   expand→dual-write batch→contract · CONCURRENTLY · lock_timeout│
└────────────────────────────────────────────────────────────────────────┘
```
| Anchor | Schema | One-line truth |
|---|---|---|
| Enquiry desk | Access patterns | Design for real screens/queries first |
| Deed | Entity+lifecycle | Identity + legal transitions |
| Mouza map | Cardinality | FK many side; N:N junction, qty on link |
| Seal | Constraints | Bad data impossible under race |
| Khata | Ledger | Append-only history + cached balance |
| Tenant floors | Multi-tenancy | tenant_id + composite FK + RLS |
| Renovation | Expand–contract | Old+new code both work always |

## HERO MAP: schema ritual (run aloud every time)
> 🇧🇩 সহজ বাংলায়: প্রতিবার একই ritual: access pattern (কে কীভাবে ডেটা চাইবে) থেকে শুরু করে migration পর্যন্ত মুখে বলে যাও।

```mermaid
flowchart LR
    A["1 Access patterns<br/>top 3 to 5 reads and writes<br/>frequency, latency, growth"] --> B["2 Entities<br/>identity, business key<br/>lifecycle and transitions"]
    B --> C["3 Relationships<br/>1 to 1, 1 to N, N to N junction<br/>attributes on the link"]
    C --> D["4 Keys and constraints<br/>PK, FK actions, UNIQUE, CHECK<br/>invalid states impossible"]
    D --> E["5 Indexes<br/>one per access pattern<br/>equality then range or order"]
    E --> F["6 Audit and soft delete<br/>who changed what, recovery<br/>append-only where money"]
    F --> G["7 Migration and evolution<br/>expand contract, backfill batches<br/>no downtime, no data loss"]
```
**"Ask, Name, Link, Seal, Index, Archive, Renovate"** · 🔴 15 tables in silence 10 min = fail · 🟢 3 clarifying questions first = senior signal.

## 1 RITUAL ROOMS + ACCESS PATTERNS (S1–S2)
> 🇧🇩 সহজ বাংলায়: আগে জানো কোন screen-এ কী ডেটা লাগবে, কত ঘন ঘন; table তার পরে, আগে না।

| # | Room | Decide | Concrete output |
|---|---|---|---|
| 1 | Enquiry desk | top 3–5 reads/writes, who, frequency, latency, page size, growth, retention | "branch pending orders newest 20/page 500×/day" · "order detail+items+customer hot" · "daily revenue/branch report" |
| 2 | Deed shelves | entity vs attribute; surrogate id + business key; status lifecycle + legal transitions | order pending→paid→shipped→delivered/cancelled |
| 3 | Map room | 1:1/1:N/N:N/self; relationship attributes | qty+unit_price on order_items |
| 4 | Seal desk | PK/FK delete/UNIQUE/CHECK/NOT NULL/DEFAULT | invalid impossible |
| 5 | Index cabinet | index per hot pattern equality→range/order; FK indexes PG | `(branch_id,status,created_at DESC)` |
| 6 | Archive vault | audit/history/soft-delete/recovery/proof | who changed price old→new |
| 7 | Renovation | 6-month evolution, downtime, backfill, rollback | expand–contract §9 |
```
Entity-first failure: "correct" tables slow/awkward for every screen; booking system no index path for available-rooms-by-date (the one query).
Pattern-first: shape+indexes serve real queries; report pattern may aggregate/summary/replica instead of OLTP index.
Ask: main screens? volume now/+12mo? read:write ratio? consistency (money strict vs feed eventual)? tenancy/branch scope? retention/audit/legal? integrations?
```
| Entity decision | Options | Rule |
|---|---|---|
| Entity vs attribute | own identity/lifecycle/relations → table; snapshot value → column | delivery address snapshot on order column; customer entity table |
| Identity | surrogate BIGINT identity PK + business UNIQUE (`order_no 'ORD-2026-000123'`, email, SKU, employee_code) | mutable natural value never PK (email change poisons FKs) |
| Lifecycle | one status TEXT+CHECK + transition rules app + history table | 🔴 boolean soup is_paid/is_shipped/is_cancelled allows cancelled+shipped; 🔴 free text 'Paid'/'paid '/'PAID' splits reports; ENUM rigid add/remove → CHECK or lookup table if admin-editable |
| Timestamps | created_at/updated_at TIMESTAMPTZ DEFAULT now() every table | updated_at owner: trigger PG / ON UPDATE MySQL / ORM - pick one |
| Ownership/scope | branch_id/tenant_id/created_by where scoped | scope from auth never body |
```sql
CREATE TABLE orders (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_no TEXT NOT NULL UNIQUE, customer_id BIGINT NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','shipped','delivered','cancelled')),
  total NUMERIC(12,2) NOT NULL CHECK (total>=0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
```
🔵 *"Access patterns first - top reads/writes, frequency, latency - then entities, keys, indexes."* 🔵 *"Per entity: identity, lifecycle, legal transitions, encoded as constraints."*

## 2 CARDINALITY + JUNCTIONS (S3)
> 🇧🇩 সহজ বাংলায়: Cardinality মানে সম্পর্কটা এক-এক, এক-অনেক নাকি অনেক-অনেক; অনেক-অনেক হলে মাঝখানে junction table লাগে।

```
branches 1─<N orders N>─1 customers · orders 1─<N order_items N>─1 products (junction qty,unit_price snapshot)
orders 1─<N invoices 1─<N invoice_items · invoices N>─<M payments via payment_allocations(amount)
users N>─<M roles N>─<M permissions · employees N>─1 departments, manager_id self-FK · accounts 1─<N journal_lines N>─1 journal_entries
products/variants 1─<N stock_movements · 1─1 user_profiles(user_id PK+FK)
```
| Cardinality | Build | Link attributes | 🔴 Trap |
|---|---|---|---|
| 1:N | FK on many side `orders.customer_id` + index FK (PG manual) | - | FK on one side / comma list |
| N:N | junction 2 FKs | qty, unit_price, assigned_at/by, amount - **on junction** | qty on order/product (planted test); `product_ids='3,5,9'` unqueryable, LIKE '%1%' matches 10,21 |
| 1:1 | FK+UNIQUE or shared PK | - | two tables w/o unique = accidental 1:N |
| Self | FK own table manager_id/category parent_id | - | cycle possible → recursive guard; CEO NULL |
| Polymorphic | entity_type+entity_id, NO FK | attachments/audit/approval generic | orphans, no integrity → cleanup jobs or per-entity tables |
| Junction PK choice | composite PK (a_id,b_id) self-documenting, one pair once | surrogate id if others reference link or pair duplicates allowed (+no UNIQUE pair) | NULL in PK impossible (scoped user_roles branch NULL problem) |
```sql
CREATE TABLE order_items (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INT NOT NULL CHECK (qty>0), unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price>=0),
  UNIQUE(order_id,product_id));  -- merge qty, one line/product/order
CREATE INDEX idx_order_items_product ON order_items(product_id);
```
🔵 *"N:N is a junction table; relationship attributes like quantity live on the junction."*

## 3 CONSTRAINTS / MONEY / TIME (S4–S6)
> 🇧🇩 সহজ বাংলায়: Constraint দিয়ে ভুল ডেটা অসম্ভব করো; টাকা float-এ না, সময় UTC-তে রাখো।

| Seal | Rule | Example |
|---|---|---|
| PK | surrogate bigint default; business key UNIQUE | §1 orders |
| FK delete | CASCADE owned children only · RESTRICT money/history · SET NULL truly optional | items cascade, sold product restrict, manager set null |
| UNIQUE composite | combination once | `UNIQUE(employee_id,work_date)` double-tap attendance impossible + upsert; `UNIQUE(tenant_id,email)` |
| Partial unique PG | live rows only | `UNIQUE(sku) WHERE deleted_at IS NULL`; `lower(email) WHERE deleted_at IS NULL` |
| CHECK row rules | single-row boolean; UNKNOWN passes → pair NOT NULL | `check_out>check_in`, `total=subtotal-discount+tax`, `qty_delta<>0`, `(debit>0)<>(credit>0)` |
| NOT NULL default | nullable only "unknown is real" | optional FK deliberate |
| DEFAULT | status/timestamps/qty | `'pending'`, now(), 0 |
| Cross-row invariant | plain CHECK | Dr=Cr / stock≥0 across ledger → txn + atomic update / deferred trigger / maintained balance+CHECK backstop |
| App validation | UX only | two concurrent requests both pass app check; constraint decides |
| Money (S5) | Type | Range/notes |
|---|---|---|
| ERP/accounting 🟢 | `NUMERIC(12,2)` PG / `DECIMAL(12,2)` MySQL | exact; max 9,999,999,999.99 |
| Large ledger | `NUMERIC(14,2)` | max 999,999,999,999.99 |
| Payment systems 🟢 | integer minor units `amount_paisa BIGINT` | exact, fast; app formats; multi-currency exponents differ |
| Currency | `currency CHAR(3) DEFAULT 'BDT'` if multi-currency | never assume |
| Rounding | half-up at line vs total - pick, document | line rounding sum ≠ total rounding 🟡 |
| 🔴 FLOAT/DOUBLE | 0.1+0.2≠0.3 binary approx | sums 99999.999998, phantom due 0.000002, reconciliation/audit fail |
| 🔴 bare DECIMAL MySQL | defaults DECIMAL(10,0) | silently rounds paisa away; always (p,s) |
| 🔴 formatted string | '1,000.00' | unqueryable |
| Time (S6) | Type | Rule |
|---|---|---|
| Instant/event | TIMESTAMPTZ PG (stored UTC, display session zone) / DATETIME UTC MySQL | created/paid/punched; report `(created_at AT TIME ZONE 'Asia/Dhaka')::date` |
| Calendar fact | DATE | birth/due/work_date/joined_on/entry_date; no zone games |
| 🔴 naive local string | breaks midnight boundary (18:00 UTC=midnight Dhaka), DST elsewhere, sorting | old rows zone unknown = unfixable |
| 🔴 epoch int | only interop | unreadable, zone/unit bugs |
| MySQL TIMESTAMP | 4 B, 1970–2038, auto-tz | 🟡 avoid for business instants |
| Duration | INTERVAL PG | SLA/ageing math |
🔵 *"Constraints are the design."* 🔵 *"Money NUMERIC/minor units never float + currency + rounding."* 🔵 *"Instants timestamptz UTC, calendar DATE, reports Asia/Dhaka explicit."*

## 3b NORMALIZATION IN SCHEMA DESIGN (supporting)
> 🇧🇩 সহজ বাংলায়: একই তথ্য বারবার না রেখে এক জায়গায় রাখা, কিন্তু ইতিহাসের snapshot (তখনকার ছবি) আলাদা করে রাখা ঠিক।

```
BEFORE orders(id,customer,cust_city,product,price,qty) Rahim Dhaka ×N rows → moves Khulna update EVERY row or lie
AFTER customers(id,name,city) products(id,name,price) orders(id,customer_id) order_items(order_id,product_id,qty,unit_price*)
1NF atomic no 'Rice,Oil' cell · 2NF qty depends whole (order,product) · 3NF city depends customer not order
*unit_price snapshot at sale = history ✔ not denormalization sin. Denormalize measured: cached total/summary + refresh plan.
```

## 4 ERP MODULE GRIDS: tables + keys (S7–S14 core)
> 🇧🇩 সহজ বাংলায়: ERP-র মূল module-গুলোর table আর key: RBAC, stock, order/invoice/payment, হিসাব, HR।

### 4a RBAC + branch scope (S7–S8)
| Table | Columns / keys | Notes |
|---|---|---|
| users | id PK, email UNIQUE, password_hash, name, is_active BOOL DEFAULT true, created_at | soft-delete/inactivate, never hard with history |
| roles | id PK, name UNIQUE, description | bundles, reconfigurable data |
| permissions | id PK, code UNIQUE | 'invoice.create' 'invoice.approve' 'stock.adjust' 'branch.view_all' |
| user_roles | user_id FK CASCADE, role_id FK CASCADE, branch_id FK NULL=all branches | NULL-in-PK 🔴 → surrogate id + partial uniques, or sentinel; scope assignment |
| role_permissions | PK(role_id,permission_id) FKs CASCADE | |
| user_branches | PK(user_id,branch_id) FKs CASCADE | allowed branches alternative/complement |
| user_permissions (optional) | PK(user_id,permission_id) | exceptions sparingly |
```
Effective: SELECT DISTINCT p.code FROM user_roles ur JOIN role_permissions rp ON rp.role_id=ur.role_id
 JOIN permissions p ON p.id=rp.permission_id WHERE ur.user_id=$1;  (+ branch scope predicate)
✔ code checks can('invoice.approve') SERVER-side every request · cache session/token short TTL/version, invalidate role change
🔴 if(role=='manager') scattered → permission change = deploy · role explosion admin/super/branch_admin2 · UI hides button API doesn't check → cashier self-approves discount ☠️
🟢 honesty: single-admin small app → simple role column may suffice, say so don't over-build
SCOPE: branch_id on transactional tables; allowed set from AUTH never body/query; shared query layer/policy;
 list AND detail/update/delete scoped; outside → 404 don't confirm existence (IDOR: change id in URL see other branch invoice);
 head office explicit branch.view_all; automated test per endpoint (security not cosmetics)
```
🔵 *"Users→roles→permissions, code checks permission codes server-side, scoped per branch, 404 outside scope."*
### 4b Inventory ledger + variants (S9–S10)
| Table | Columns / keys | Notes |
|---|---|---|
| products | id PK, name, category_id FK, unit DEFAULT 'pcs', is_active | parent shared description; no variants→sku/price here, don't build machinery speculatively |
| product_variants | id PK, product_id FK, sku UNIQUE, barcode UNIQUE, attributes JSONB DEFAULT '{}', sale_price NUMERIC(12,2) CHECK≥0 | sellable unit: size L/black; stock/price/barcode here; JSONB sparse traits, columns filtered/reported traits |
| categories | id PK, parent_id self-FK, name | tree recursive CTE |
| stock_movements (ledger) | id PK, product/variant_id FK, branch_id FK, qty_delta INT CHECK<>0, movement_type CHECK(purchase,sale,return_in,return_out,adjustment,transfer_in,transfer_out,damage), ref_type/ref_id, note, created_by FK, created_at; INDEX(product,branch,created_at) | append-only truth; per-location never global-only |
| stock_balances (cache) | PK(product_id,branch_id), qty INT CHECK≥0 | fast POS read |
| units/conversions | unit code, base_unit, factor NUMERIC | sell kg stock gram etc when real |
```
Qty column only: stock_qty=37 shelf 40 "why?" 🤷 dispute. Ledger: +100 purchase −60 sale#10 −3 damage +5 return = SUM(delta) auditable who/when/doc.
SELL same txn: UPDATE stock_balances SET qty=qty-$n WHERE product/branch AND qty>=$n (atomic, check rows) + INSERT movement −n.
🔴 UPDATE/DELETE movement → correction = compensating adjustment + note. Transfer A→B: 2 movements out+in one txn same ref.
Reconcile periodic SUM(ledger) vs balance alert drift. Duplicate movement from retry explains −2 in minutes.
```
🔵 *"Append-only movements ledger + cached balance same transaction - auditable and fast; stock/price on sellable variant."*
### 4c Orders / invoices / payments + numbering (S11–S12)
| Table | Columns / keys | Job |
|---|---|---|
| orders | id PK, order_no UNIQUE, customer_id FK, branch_id FK, status CHECK, total NUMERIC, created/updated | INTENT "want 10 sacks", stock reserved |
| order_items | §2 junction qty/unit_price snapshot UNIQUE(order,product) | lines |
| invoices | id PK, invoice_no UNIQUE, order_id FK NULL, customer_id FK, branch_id FK, status CHECK(draft,issued,partially_paid,paid,cancelled), subtotal/discount/tax/total NUMERIC, issued_at, due_date DATE, CHECK(total=subtotal-discount+tax) | legal RECEIVABLE "pay ৳50,000 VAT due date" |
| invoice_items | id PK, invoice_id FK CASCADE, product_id FK, description, qty NUMERIC(12,3), unit_price, line_total | description snapshot prints forever |
| payments | id PK, customer_id FK, amount NUMERIC CHECK>0, method CHECK(cash,card,bank,mobile_banking), reference, idempotency_key UNIQUE, received_at, received_by FK | CASH received |
| payment_allocations | PK(payment_id,invoice_id), amount CHECK>0 | which payment settled which invoice how much |
| document_counters | PK(branch_id,doc_type,year), last_no INT | gapless numbering |
```
Cardinality: order 1:N invoices (partial delivery) · invoice N:M payments via allocations (installments; 1 transfer settles many; 60% now 40% later 2 invoices exact)
due = invoice.total − SUM(allocations) DERIVED · status derived from allocations maintained txn/computed, never free-edit
🔴 editable paid_amount/due column no payment rows = dispute no evidence · POS cash: all 3 created one txn, still 3 records
Cancelled invoice: status + reversal, never DELETE.
NUMBERING: 🔴 MAX(no)+1 app race two cashiers duplicate · gapless legal: UPDATE document_counters SET last_no=last_no+1
 WHERE branch/doc/year RETURNING last_no inside issue txn (row lock serializes, fine ERP scale) format INV-2026-000123 + UNIQUE backstop
 gaps OK internal: SEQUENCE/identity unique faster gaps on rollback — state trade-off per doc type aloud.
```
🔵 *"Order intent, invoice receivable, payment cash, allocations connect; due derived."* 🔵 *"Gapless = locked counter/branch/year; else sequence."*
### 4d Double-entry accounting (S13)
| Table | Columns / keys | Notes |
|---|---|---|
| accounts | id PK, code UNIQUE, name, type CHECK(asset,liability,equity,income,expense), parent_id self-FK tree, is_active | chart of accounts |
| journal_entries | id PK, entry_no UNIQUE, entry_date DATE, description, ref_type/ref_id ('invoice',55), status CHECK(draft,posted,reversed), created_by, created_at; INDEX(entry_date) | one financial event |
| journal_lines | id PK, entry_id FK CASCADE, account_id FK, debit NUMERIC(14,2) DEFAULT0 CHECK≥0, credit same, CHECK((debit>0)<>(credit>0)); INDEX(account_id) | exactly one side positive |
| periods (closing) | year/month, status open/closed, closed_by/at | period lock: no posting ≤ closed date |
```
Sale credit: Dr Accounts Receivable 10,000 / Cr Sales Income 10,000 · Payment: Dr Cash/Bank / Cr AR · Assets=Liabilities+Equity
Invariant SUM(debit)=SUM(credit) per entry: posting txn validate / deferred trigger (plain CHECK can't see other rows)
Reports SUM(lines) by account type/period: trial balance · P&L (income−expense) · balance sheet (asset/liability/equity)
Posted IMMUTABLE → reversal mirror Dr/Cr, never edit/delete · 🔴 signed amount+account = single-entry disguise, errors hide
🟢 simple shop due-only may skip full accounting IF explicit lives elsewhere/export, don't fake it.
```
🔵 *"Dr=Cr across typed accounts, posted immutable, corrections reversals, period lock."*
### 4e HR / attendance / payroll (S14)
| Table | Columns / keys | Notes |
|---|---|---|
| departments | id PK, name UNIQUE | |
| employees | id PK, employee_code UNIQUE, name, department_id FK, manager_id self-FK, joined_on DATE, left_on DATE, status CHECK(active,on_leave,resigned,terminated), CHECK(left_on≥joined_on) | |
| attendance_punches | id PK, employee_id FK, punched_at TIMESTAMPTZ, device_id | raw biometric many/day |
| attendance | id PK, employee_id FK, work_date DATE, check_in/out TIMESTAMPTZ, status CHECK(present,absent,late,half_day,leave,holiday), UNIQUE(employee_id,work_date) | daily rollup; double-tap can't duplicate |
| leave_types / leave_requests | type id/name/days · request employee FK,type FK,from/to DATE,status,reason | approval §5 approver≠submitter |
| salary_structures | id PK, employee_id FK, effective_from DATE, basic/house_rent/medical/transport NUMERIC(12,2), UNIQUE(employee,effective_from) | EFFECTIVE-DATED history rows |
| payroll_runs | id PK, period_year, period_month CHECK 1..12, status CHECK(draft,approved,paid), UNIQUE(year,month) | monthly batch lifecycle |
| payslips | id PK, payroll_run_id FK, employee_id FK, gross,total_deduction,net_pay NUMERIC, CHECK(net=gross−deduction), UNIQUE(run,employee) | SNAPSHOT amounts |
| payslip_items | id PK, payslip_id FK CASCADE, label, kind CHECK(earning,deduction), amount CHECK≥0 | snapshot lines |
```
🔴 employees.salary overwritten June increment rewrites April payslips/arrears uncomputable → effective-dated + snapshot items.
Paid run immutable → correction adjustment next run. History never rewrites itself.
```
🔵 *"Monthly run of snapshot payslips; salary effective-dated."*

## 5 APPROVAL / AUDIT / SOFT DELETE (S15–S17)
> 🇧🇩 সহজ বাংলায়: কে অনুমোদন দিল, কে বদলাল, মুছে ফেলা ডেটা কীভাবে রাখবা: ইতিহাস মুছো না, যোগ করো।

| Table/pattern | Columns / keys | Rules |
|---|---|---|
| document workflow cols | status + current_step + submitted_by/at | steps manager→finance config table or code; legal transitions + who-may-act app + permission |
| approval_history | id PK, entity_type, entity_id, step, action CHECK(submitted,approved,rejected,returned,cancelled), actor_id FK, comment, created_at; INDEX(entity_type,entity_id,created_at) | append-only chain who/when/comment each step |
| per-entity approvals alt | leave_approvals FK leave_request_id … | stricter FK vs generic polymorphic flexible no FK - choose consciously, core ERP prefer per-entity |
| audit_logs | id PK, actor_id FK NULL=system, action 'invoice.cancel', entity_type/id, old_values JSONB, new_values JSONB, ip_address INET, created_at; INDEX(entity,created DESC), INDEX(actor,created DESC) | append-only |
| soft delete col | deleted_at TIMESTAMPTZ NULL | filter IS NULL everywhere ORM global scope |
```
APPROVAL guard: UPDATE leave_requests SET status='approved' WHERE id=$1 AND status='pending' AND current_step=$2
 0 rows = already acted (double-approval impossible) · 🔴 approved_by/at overwritten = chain lost · 🔴 self-approval money docs
 (discount self-approved 2am found in history → segregation approver≠submitter)
AUDIT: SAME txn as change (crash between = change w/o audit ☠️; after-commit separate request 🔴)
 app-level = business context · triggers = catch direct SQL, actor via session var · choose consciously
 🔴 passwords/secrets in old/new · audit every read volume · app role NO update/delete on audit · partition/archive monthly scale
 price −40% before big sale restored after → audit identified account/time.
SOFT DELETE 🟢 master data customers/products/users hide+retain, old invoice print joins ✔, partial UNIQUE email live reuse
 🔴 ledger/audit/journal NEVER soft-delete append-only reversals · 🟡 status='archived/inactive' clearer when inactive is meaning
 costs: every query/index remembers filter (one report forgets→deleted in totals; centralize scope/view/RLS+test), tables grow,
 unique needs partial index, privacy erasure → true delete/anonymize path. Deleted product vanished invoice print → soft+historical join.
```
🔵 *"Status + append-only approval history, guarded transitions."* 🔵 *"Audit old/new JSONB same txn."* 🔵 *"Soft-delete master data, partial uniques."*

## 6 MULTI-TENANCY: FULL MATRIX (S18–S21) tenant data NEVER mixes
> 🇧🇩 সহজ বাংলায়: Multi-tenancy মানে একই system-এ অনেক কোম্পানি; এক কোম্পানির ডেটা আরেকজন যেন কখনো না দেখে।

| Dimension | Shared schema + tenant_id | Schema-per-tenant | Database-per-tenant |
|---|---|---|---|
| Layout | 1 table set, every row tenant_id=42 | 1 DB, namespace/tenant, tables ×N | DB A/B/C separate, own backup |
| Isolation | app scoping + RLS (must build right) | namespace boundary, still shared server | strongest, per-tenant restore/custom |
| Cost/tenant | lowest, 1 modest DB for 500 small shops | medium | highest, connections/migrations ×N |
| Migrations | 1 | ×N schemas | ×N DBs, orchestration |
| Cross-tenant analytics | easy | painful unions | painful ETL |
| Noisy neighbour | shared CPU/IO/locks | shared server still | isolated (if separate resources) |
| Per-tenant backup/restore | row extraction slow/fiddly, no PITR promise | schema dump possible | native |
| Customization per tenant | config/JSONB only | schema drift possible 🟡 | full |
| Tenant count fit | many small (100s–100k) 🟢 default SaaS | middle, often both pains | few large/regulated (bank isolated backup) |
| Ops maturity needed | RLS/testing/export tooling | migration automation | fleet automation |
| 🔴 Wrong choice | compliance enterprise w/o RLS story | default middle w/o reason | 10,000-tenant consumer SaaS ops nightmare |
Hybrid evolution: shared small + dedicated DB enterprise, same codebase, tenant→connection routing.
```mermaid
flowchart TD
    A["How many tenants and how large?"] -->|"Many small, similar needs"| B["Shared schema plus tenant_id<br/>composite FKs plus RLS"]
    A -->|"Few large or regulated<br/>isolated backup required"| C["Database per tenant<br/>same codebase, routed connections"]
    A -->|"Mixed: many small plus<br/>enterprise outliers"| D["Hybrid<br/>shared default, dedicated DB for enterprise"]
    A -->|"Moderate count, strong<br/>namespace separation wanted"| E["Schema per tenant<br/>accept migrations times N"]
    B --> F["Noisy neighbour controls<br/>timeouts, rate limits, report replica"]
    B --> G["Tested per-tenant export<br/>offboard export disable purge audit"]
    C --> H["Fleet migration automation<br/>connection and backup per tenant"]
```
### Shared-schema rules (S19)
```
tenant_id NOT NULL FK tenants on EVERY tenant-owned table, LEADS keys/uniques/indexes:
 PK(tenant_id,id) or PK(id)+UNIQUE(tenant_id,id) · UNIQUE(tenant_id,email/sku) 🔴 global UNIQUE(email) blocks tenant#2
 INDEX(tenant_id,status,created_at DESC) · global tables countries/currencies no tenant_id, name explicitly
composite FK orders(tenant_id,customer_id)→customers(tenant_id,id): cross-tenant ref IMPOSSIBLE
 (simple FK bug attaches A order to B customer undetectable; support script email-no-tenant touched 3 tenants)
tenant from AUTH token/session 🔴 NEVER body/query param attacker edits · every query scoped + RLS net
```
### RLS safety net (S20)
```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders FORCE ROW LEVEL SECURITY;  -- owner subject too 🔴 owner/superuser bypass silently w/o FORCE
CREATE POLICY tenant_isolation ON orders
  USING (tenant_id=current_setting('app.tenant_id')::bigint)
  WITH CHECK (tenant_id=current_setting('app.tenant_id')::bigint);
-- app role NO BYPASSRLS/superuser · per txn SET LOCAL app.tenant_id='42' inside BEGIN…COMMIT
-- 🔴 plain SET behind PgBouncer txn pooling leaks next pooled request ☠️ SET LOCAL dies with txn ✔
-- RLS+app scoping belt+suspenders · cross-tenant admin separate role/policy heavily audited never default
-- test: as tenant A read B ids → empty/404 · new report forgot filter, RLS made bug harmless not breach
```
### Noisy neighbour / backup / deletion (S21)
| Pain | Mitigation |
|---|---|
| One tenant year-end export saturates peak sales | statement_timeout, per-tenant rate limit, report replica, export queue, tenant-leading indexes, partition very large by tenant/list |
| Per-tenant restore | export tooling dump WHERE tenant_id=? per table TESTED before needed; don't promise PITR shared |
| Offboard/delete | export → soft-disable → scheduled hard purge FK order + audit record; legal retention check |
| Hard requirement day one | per-tenant restore/compliance → argue DB-per-tenant at design, not after incident |
🔵 *"Many small shared+RLS; few large/regulated DB-per-tenant."* 🔵 *"tenant_id leads keys/uniques/indexes, composite FK, auth tenant, RLS FORCE+SET LOCAL."*

## 7 SAFE MIGRATIONS (S22–S23) renovate while office open
> 🇧🇩 সহজ বাংলায়: চলন্ত system-এ table বদলানো: আগে নতুনটা যোগ করো, ডেটা সরাও, শেষে পুরনোটা ফেলো, যাতে app থামে না।

```mermaid
flowchart LR
    A["EXPAND<br/>add mobile nullable<br/>old code ignores it"] --> B["DUAL-WRITE<br/>app writes phone and mobile<br/>both versions work"]
    B --> C["BACKFILL<br/>batches of 5k rows<br/>watch lag and locks"]
    C --> D["VERIFY<br/>counts, nulls, checksums<br/>read new in shadow"]
    D --> E["CONTRACT deploy 1<br/>app reads mobile only"]
    E --> F["CONTRACT deploy 2<br/>drop phone later<br/>rollback plan ready"]
```
| Change | Safe path | 🔴 Danger |
|---|---|---|
| Add nullable col / new table | direct expand | - |
| Rename phone→mobile | expand–contract above | ALTER RENAME one deploy → old instances 500s |
| Type change | new col, dual-write cast, backfill, swap, drop old | in-place rewrite+lock big table |
| NOT NULL existing | add nullable→backfill→CHECK NOT VALID→VALIDATE→SET NOT NULL | direct SET NOT NULL long scan/lock |
| Drop column | stop reads/writes deploy → drop later deploy | drop while old code reads |
| Add FK big table | ADD CONSTRAINT NOT VALID → VALIDATE CONSTRAINT (scan no write block) | direct FK validation lock |
| Add index big hot | CREATE INDEX CONCURRENTLY PG (no write block, longer, not in txn, failure INVALID→drop retry; Laravel DB::statement + disable txn wrap) / MySQL ALGORITHM=INPLACE,LOCK=NONE online DDL | plain CREATE INDEX blocks checkout writes 4 min peak |
| Backfill millions | batches 5k, pause/throttle, idempotent WHERE new IS NULL | one UPDATE giant txn locks+replication lag |
| DDL queue | set lock_timeout fail fast; watch pg_stat_activity lock waits | DDL waits lock, new queries pile behind → table effectively down before DDL starts |
| Every migration | rollback/forward-fix plan, test prod-size copy, deploy old+new compatible | mega-migration hoping short downtime |
🔵 *"Expand, dual-write backfill batches, contract; concurrent indexes, validate separately, lock_timeout."*

## 8 JSONB / ATTACHMENTS / EAV / SCALE EXITS (S24–S25)
> 🇧🇩 সহজ বাংলায়: JSONB নমনীয় ডেটার জন্য, কিন্তু জানা তথ্য column-এই থাকবে; বড় হলে partition-এর পথ এখানে।

| Choice | 🟢 Use | Structure/index | 🔴 Cost |
|---|---|---|---|
| Columns | known+queried+constrained attrs | types/FK/CHECK/index | migration per new field (expand safe) |
| JSONB PG | variable/sparse: variant traits, integration payload, settings, audit old/new | GIN index containment `@>`; promote hot keys→columns when filtered/reported/constrained | no FK/type inside; JSONB-everything loses reporting/integrity |
| Attachments | files | object storage S3/disk file; row metadata path/mime/size/owner/uploader/created; signed URLs, validate mime/size, virus scan | BLOB txn DB backup/replication bloat; polymorphic owner no FK→orphans cleanup/per-entity tables core docs |
| EAV | last resort truly arbitrary attrs | entity/attribute/value rows | filter = 6-way self-join 10s report (custom fields → JSONB+GIN+2 hot cols fixed) |
| Partitioning | huge append-only audit/movements/orders tens of millions+, access/archive by key | RANGE(created_at) monthly partitions, prune queries, detach old cheap; PK/unique include partition key | early/wrong key: all-partition scans+overhead; unique constraints restricted |
| Read replica | reports/read scale, noisy tenant exports | async copy | lag: read-your-own-write→primary; replica failover |
| Archiving | cold rows/partitions | detach→archive table/object storage, retention policy | restore path untested |
| Summary/materialized | measured report pain | refresh schedule+staleness label | drift w/o owner |
| Sharding (mention) | beyond single DB write scale, tenant key natural | tenant→shard routing | cross-shard joins/txn pain; last resort |
```sql
CREATE TABLE attachments (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entity_type TEXT NOT NULL, entity_id BIGINT NOT NULL, file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL, mime_type TEXT NOT NULL, size_bytes BIGINT NOT NULL,
  uploaded_by BIGINT REFERENCES users(id), created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX idx_attach_entity ON attachments(entity_type,entity_id);
CREATE TABLE audit_logs (...) PARTITION BY RANGE (created_at);  -- monthly partitions; 80M rows detach >2yr sane
```
🔵 *"Known columns, variable JSONB+GIN, files object storage, EAV last resort; partition/replica/archive when volume justifies."*

## 9 DECISION TREES: delete action / storage shape / history
> 🇧🇩 সহজ বাংলায়: মুছলে কী হবে, ডেটা কোন আকারে থাকবে, ইতিহাস রাখবা কিনা: তিনটা সিদ্ধান্তের ছবি।

```mermaid
flowchart TD
    A["Parent row deleted, child exists?"] -->|"Child is owned part<br/>order items, invoice lines"| B["ON DELETE CASCADE"]
    A -->|"Child is money or history<br/>orders, journal, movements"| C["RESTRICT plus soft-delete parent<br/>or status cancelled and reversal"]
    A -->|"Link genuinely optional<br/>manager_id"| D["SET NULL, column nullable"]
    A -->|"Master data hidden<br/>customer, product, user"| E["Soft delete deleted_at<br/>partial unique live rows"]
    A -->|"Ledger, audit, journal"| F["Never delete<br/>compensating or reversal entry"]
```
```mermaid
flowchart TD
    A["New attribute or data shape"] -->|"Known, queried, constrained"| B["Real column<br/>type, CHECK, FK, index"]
    A -->|"Variable, sparse, payload"| C["JSONB plus GIN<br/>promote hot keys later"]
    A -->|"File or image"| D["Object storage<br/>metadata row plus signed URL"]
    A -->|"Many-to-many with attributes"| E["Junction table<br/>qty and price on link"]
    A -->|"History must be provable"| F["Append-only ledger or history<br/>plus cached balance if hot"]
    A -->|"Arbitrary user fields"| G["JSONB first<br/>EAV only last resort"]
```

## NUMBERS / THRESHOLDS GRID
> 🇧🇩 সহজ বাংলায়: মনে রাখার সংখ্যা আর সীমা: কখন কোন ব্যবস্থা লাগবে তা সংখ্যা দেখে বলো, আন্দাজে না।

| Hook | Value |
|---|---|
| Money NUMERIC(12,2)/(14,2) max | 9,999,999,999.99 / 999,999,999,999.99 |
| Backfill batch | ~5k rows/batch starting point, throttle by lag/locks |
| Partition trigger | tens of millions rows + key-aligned access/archive (audit 80M example) |
| Access patterns | top 3–5, latency/page/frequency stated |
| Document number | INV-2026-000123 6-digit pad; counter/branch/doc/year |
| Payroll scale drill | 500 employees, UNIQUE(run,employee), UNIQUE(employee,day) |
| Tenancy example | 500 small shops shared 1 DB; 1 bank DB-per-tenant |
| Index per pattern | (branch,status,created_at DESC), FK indexes, (tenant,status,created), (entity,created), (product,branch,created) movements |
| Retention | audit partition detach >2 years example; legal decides real |
| BIGINT/UUID | 8 B sequential vs 16 B public/merged |

## DESIGN DRILLS: 5 deeds redraw 30 min aloud
> 🇧🇩 সহজ বাংলায়: নিজে schema এঁকে মুখে বোঝানোর অনুশীলনী; ৩০ মিনিট ধরে বলতে পারলেই তৈরি।

| Drill | Must show (grading checklist) |
|---|---|
| 1 ERP inventory+sales | patterns first □ ledger+balance same-txn □ order/invoice/payment+allocations □ RBAC codes+branch scope □ NUMERIC □ (branch,status,created)+FK indexes □ atomic decrement+CHECK □ audit/approval □ soft-delete partial uniques □ |
| 2 Multi-tenant SaaS | shared justified □ tenant_id leads PK/unique/index □ composite FK □ auth tenant □ RLS FORCE+SET LOCAL+NOBYPASSRLS+PgBouncer □ per-tenant email □ export/purge □ audited admin □ |
| 3 HR+payroll 500 | manager self-FK □ punches vs UNIQUE(employee,day) □ approval approver≠submitter □ effective-dated salary □ run lifecycle+snapshot payslips □ paid immutable □ |
| 4 Accounting | account types+tree □ Dr XOR Cr CHECK □ Dr=Cr posting txn/trigger □ immutable+reversal □ ref source □ trial balance GROUP BY □ period lock □ |
| 5 Booking no double-book | overlap rule □ exclusion `EXCLUDE USING gist (resource WITH =, during WITH &&) WHERE status<>'cancelled'` or locking/serializable alt □ lifecycle+history □ idempotency key □ (resource,start_at) index □ |

## 🔴 TRAP WALL (15+)
> 🇧🇩 সহজ বাংলায়: যে ভুলগুলোতে সবাই ধরা খায়: comma দিয়ে তালিকা, float-এ টাকা, ইতিহাস মুছে ফেলা জাতীয়।

| # | | |
|---|---|---|
| 1 | comma ids | junction |
| 2 | float money / bare DECIMAL | NUMERIC(12,2)/paisa |
| 3 | MAX(no)+1 | counter row/sequence |
| 4 | boolean status soup / free-text status | one status TEXT+CHECK+history |
| 5 | editable paid_amount no rows | payments+allocations derive due |
| 6 | stock qty column only | ledger+balance |
| 7 | salary overwritten | effective-dated+snapshot |
| 8 | global UNIQUE(email) tenant | UNIQUE(tenant_id,email) |
| 9 | tenant/branch from body | auth + RLS/scope, 404 outside |
| 10 | rename one deploy | expand–contract |
| 11 | plain CREATE INDEX huge hot | CONCURRENTLY+lock_timeout |
| 12 | soft-delete journal/audit | append-only reversals |
| 13 | check role names / UI-only check | permission codes server-side |
| 14 | list scoped, detail not | scope everywhere IDOR |
| 15 | JSONB everything / EAV first / BLOB files | columns known, JSONB variable, object storage |
| 16 | qty order/product; ENUM status; local time strings | qty junction; TEXT+CHECK; TIMESTAMPTZ UTC/DATE |

## 🔵 INTERVIEW LINES
> 🇧🇩 সহজ বাংলায়: ইন্টারভিউতে মুখে বলার লাইন, প্রতিটার বাংলায় মানে সহ।

1. *"Patterns first: top reads/writes frequency latency, then entities keys indexes."* 🇧🇩 মানে: আগে জানো কোন query কত ঘন ঘন চলবে, তারপর entity, key আর index ঠিক করো।
2. *"Entity identity, lifecycle, legal transitions as constraints; status TEXT+CHECK not boolean soup."* 🇧🇩 মানে: প্রতিটা জিনিসের পরিচয়, জীবনচক্র আর বৈধ বদল constraint দিয়ে বাঁধো; status লেখা আর CHECK দিয়ে রাখো।
3. *"N:N junction, qty on junction; comma lists never."* 🇧🇩 মানে: অনেক-অনেক সম্পর্কে মাঝখানে table, পরিমাণ সেই মাঝের table-এই; comma দিয়ে তালিকা কখনো না।
4. *"Constraints make invalid impossible under concurrency; app validation is UX."* 🇧🇩 মানে: Constraint ভুল ডেটা অসম্ভব করে, একসাথে অনেকজন এলেও; app-এর যাচাই শুধু ব্যবহারকারীর সুবিধার জন্য।
5. *"Money NUMERIC never float; timestamptz UTC, DATE calendar, Dhaka reports."* 🇧🇩 মানে: টাকা NUMERIC-এ, float-এ কখনো না; সময় UTC-তে জমা, ঢাকার সময়ে report দেখাও।
6. *"RBAC permission codes server-side, branch scope auth, 404 outside."* 🇧🇩 মানে: অনুমতি permission code দিয়ে server-এ যাচাই করো; নিজের branch-এর বাইরের ডেটা 404 দেখাও।
7. *"Inventory ledger+balance same txn, corrections compensating; variant holds stock/price."* 🇧🇩 মানে: Stock-এর খাতা আর জমা একই transaction-এ বদলাও; ভুল শোধরাও উল্টো entry দিয়ে, মুছে না।
8. *"Order intent, invoice receivable, payment cash, allocations; due derived; gapless counter."* 🇧🇩 মানে: Order ইচ্ছা, invoice পাওনা, payment নগদ, allocation কোন payment কোন invoice-এ; বকেয়া হিসাব করে বের করো।
9. *"Double-entry Dr=Cr immutable reversal period lock."* 🇧🇩 মানে: হিসাবে দেনা আর পাওনা সমান থাকবে; entry বদলানো যাবে না, উল্টো entry দিয়ে শোধরাতে হবে।
10. *"Snapshot payslips, effective-dated salary, UNIQUE(employee,day)."* 🇧🇩 মানে: Payslip-এর snapshot রাখো যাতে পরে বেতন বদলালেও পুরনো হিসাব না বদলায়; একদিনে একটাই attendance।
11. *"Approval append-only guarded; audit same txn; soft-delete master only partial uniques."* 🇧🇩 মানে: অনুমোদন আর audit ইতিহাসে শুধু যোগ হয়; soft delete শুধু মূল তথ্যে, আংশিক UNIQUE দিয়ে।
12. *"Shared+tenant_id+composite FK+RLS many small; DB-per-tenant few large/regulated; noisy/export plan."* 🇧🇩 মানে: ছোট অনেক tenant হলে এক schema-তে tenant_id আর RLS; বড় বা নিয়ন্ত্রিত হলে আলাদা database।
13. *"Expand dual-write batch contract; CONCURRENTLY lock_timeout; JSONB variable, columns known, partition when huge."* 🇧🇩 মানে: আগে নতুন, তারপর ডেটা সরানো, শেষে পুরনো ফেলা; জানা তথ্য column-এ, বদলানো তথ্য JSONB-তে।

## 60-SECOND DRILL
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে পুরো ritual মুখে বলার অনুশীলনী।

```
0-10 ritual Ask-Name-Link-Seal-Index-Archive-Renovate, cardinality qty-on-link, money/time/status
10-25 RBAC codes+scope404 · ledger+balance · order/invoice/payment/allocations due derived numbering
25-40 Dr=Cr reversal · payroll snapshot/effective · approval/audit/soft-delete
40-55 tenancy matrix tenant-leads composite FK RLS FORCE SET LOCAL PgBouncer noisy/export
55-60 expand-contract CONCURRENTLY lock_timeout JSONB/partition. Say 3 🔵 lines.
```

## ACCESS-PATTERN → INDEX CATALOG (design from queries, S1/S4)
> 🇧🇩 সহজ বাংলায়: কোন query-র জন্য কোন index লাগবে তার তালিকা: query দেখে index বানাও, উল্টোটা না।

| Pattern (screen/report) | Shape | Index / structure |
|---|---|---|
| Branch pending orders newest 20 | branch=, status=, ORDER BY created DESC LIMIT 20 | `(branch_id,status,created_at DESC)` INCLUDE(order_no,total,customer_id) |
| Order detail + items + customer | order PK, items by order, customer PK | PKs + `order_items(order_id)` FK index |
| Customer order history | customer= ORDER BY created DESC page | `(customer_id,created_at DESC,id DESC)` keyset |
| Daily revenue branch | status=paid, created range, GROUP BY branch/day | `(status,created_at,branch_id)` or summary/materialized |
| Product search name/SKU/barcode | sku=, barcode=, name ILIKE %x% | UNIQUE(sku), UNIQUE(barcode), trigram GIN name |
| Stock at POS product+branch | balance PK lookup | PK(product_id,branch_id) |
| Movement history product branch | product=,branch= ORDER BY created | `(product_id,branch_id,created_at DESC)` |
| Low stock list | balance qty<reorder | partial/index qty + join reorder; small scan OK |
| Due invoices ageing | status≠cancelled, due_date order, allocations sum | `(status,due_date)`, allocations(invoice_id) |
| Payment by reference/idempotency | reference=, key= | UNIQUE(idempotency_key), INDEX(reference) |
| Journal by account period | account=, entry_date range | journal_lines(account_id), entries(entry_date), join |
| Trial balance | posted lines GROUP BY account | `(account_id)` + status/date on entries; summary if huge |
| Attendance day roster | work_date=, department | UNIQUE(employee,work_date), INDEX(work_date) |
| Payroll run payslips | run= | UNIQUE(run,employee) |
| Approval inbox step/actor | status=pending,current_step= | `(status,current_step,created_at)` per doc table |
| Audit entity timeline | entity_type/id ORDER BY created DESC | `(entity_type,entity_id,created_at DESC)` |
| Tenant list screen | tenant=,status= ORDER BY created DESC | `(tenant_id,status,created_at DESC)` |
| Booking availability | resource=, range overlap | GiST exclusion + `(resource_id,start_at)` |
| Soft-deleted excluded lists | deleted_at IS NULL + filters | partial index WHERE deleted_at IS NULL |

## STATUS LIFECYCLE CATALOG (legal transitions, S2)
> 🇧🇩 সহজ বাংলায়: Status-এর জীবনচক্র: কোন অবস্থা থেকে কোন অবস্থায় যাওয়া বৈধ, বাকি সব বাতিল।

| Entity | States | Legal flow | Terminal / guard |
|---|---|---|---|
| Order | pending,paid,shipped,delivered,cancelled | pending→paid→shipped→delivered; pending/paid→cancelled (refund/stock reversal) | delivered/cancelled terminal; ship only paid (or COD rule explicit) |
| Invoice | draft,issued,partially_paid,paid,cancelled | draft→issued→partially_paid→paid; issued→cancelled reversal | paid/cancelled terminal; status from allocations |
| Payment | pending,completed,failed,refunded (if modelled) | pending→completed/failed; completed→refunded via refund record | idempotency key; never delete completed |
| Payroll run | draft,approved,paid | draft→approved→paid | paid immutable, adjustment next run |
| Leave/purchase/discount | draft,pending,approved,rejected,returned,cancelled | pending→approved/rejected/returned→pending | approver≠submitter, guarded step |
| Employee | active,on_leave,resigned,terminated | active↔on_leave→resigned/terminated | left_on≥joined_on |
| Attendance | present,absent,late,half_day,leave,holiday | daily rollup from punches, correction audited | UNIQUE(employee,day) |
| Tenant | active,suspended,offboarded | active→suspended→active; →offboarded export/purge | suspended blocks login not data |
| Journal entry | draft,posted,reversed | draft→posted→reversed (by reversal entry) | posted immutable, period lock |
| Booking | pending,confirmed,cancelled,completed,no_show | pending→confirmed→completed/no_show; →cancelled frees range | exclusion WHERE status<>'cancelled' |
| Stock movement | type not status: purchase/sale/return/adjustment/transfer/damage | append-only, correction compensating | no update/delete |
| Attachment | active,quarantined,deleted (if scan) | upload→scan→active | signed URL only active |

## CONSTRAINT CATALOG PER MODULE (seal desk checklist, S4)
> 🇧🇩 সহজ বাংলায়: প্রতি module-এ কোন constraint লাগবে তার checklist: ডেটাবেসই শেষ পাহারাদার।

| Module | UNIQUE | CHECK | FK action |
|---|---|---|---|
| Users/RBAC | email, role name, permission code, PK junctions | is_active default | user_roles CASCADE, audit actor RESTRICT/SET NULL deliberate |
| Products | sku, barcode, UNIQUE(order,product) items | price≥0, qty>0 | product RESTRICT if sold, items CASCADE from order |
| Inventory | PK balance(product,branch) | qty_delta<>0, balance qty≥0, type list | product/branch RESTRICT |
| Money docs | order_no, invoice_no, idempotency_key, PK allocations | amounts>0 payments, total formula, due_date sane | invoice items CASCADE, customer RESTRICT |
| Accounting | account code, entry_no | type list, Dr XOR Cr, amounts≥0 | lines CASCADE entry, account RESTRICT |
| HR | employee_code, UNIQUE(employee,day), UNIQUE(employee,effective), UNIQUE(year,month), UNIQUE(run,employee) | month 1..12, net=gross−ded, left≥joined, amount≥0 | payslip items CASCADE |
| Approval/audit | - append-only | action list, step≥1 | actor RESTRICT |
| Tenancy | UNIQUE(tenant,email/sku), PK(tenant,id) | tenant NOT NULL everywhere | composite FK same tenant |
| Booking | idempotency_key | end>start, EXCLUDE overlap | resource RESTRICT |
| Soft delete | partial UNIQUE live email/sku | deleted_at NULL or timestamp | history joins include deleted |

## TYPE CHOICE GRID FOR SCHEMA (S5–S6 extended)
> 🇧🇩 সহজ বাংলায়: কোন তথ্যের জন্য কোন type: টাকা, সময়, পরিচয় নম্বর, লেখা, সব এখানে।

| Data | Choose | Bytes/range | 🔴 |
|---|---|---|---|
| PK/FK | BIGINT identity | 8 B ±9.22e18 | INT overflow, UUID internal fragmentation |
| Public id | UUID v7/v4 beside bigint or PK | 16 B | CHAR(36) |
| Money | NUMERIC(12,2)/(14,2) or paisa BIGINT | exact | FLOAT, bare DECIMAL(10,0) |
| Qty count | INT; weighed qty NUMERIC(12,3) | kg/litre 3dp | float qty |
| Percent/rate | NUMERIC(5,2) or basis points INT | VAT/discount explicit | float rate |
| Email/sku/name | TEXT + UNIQUE/CHECK length app | PG no varchar penalty | VARCHAR(255) cargo cult MySQL index bytes |
| Status/code | TEXT+CHECK / CHAR(3) currency | flexible | ENUM rigid, boolean soup |
| Instant | TIMESTAMPTZ UTC | 8 B | naive local |
| Calendar | DATE | 4 B PG | datetime due date |
| Bool flag | BOOLEAN NOT NULL DEFAULT | 1 B PG | nullable bool 3-state |
| JSON attrs/audit | JSONB+GIN | binary queryable | JSON text, EAV |
| IP | INET PG | 7/19 B | text |
| File | object storage + metadata | size BIGINT, mime TEXT | BLOB |
| Geo | NUMERIC lat/lng or PostGIS geography | precision explicit | float coords for billing distance |

## MIGRATION SAFETY MATRIX (S22–S23 full)
> 🇧🇩 সহজ বাংলায়: Migration কতটা নিরাপদ তার matrix: কোন বদলে lock পড়ে, কোনটায় পড়ে না।

| Operation | PG lock/risk | Safe method | Verify |
|---|---|---|---|
| Add nullable column | brief metadata lock | direct, DEFAULT constant fast PG11+ | old app ignores |
| Add column NOT NULL+default | PG11+ fast if constant default | still expand if volatile/backfill | row counts |
| Rename column/table | breaks old code | expand–contract dual-write | both versions test |
| Drop column | breaks old code | stop use deploy, drop later | search code/queries |
| Change type | rewrite+lock | new col dual-write backfill swap | checksum cast failures |
| Add CHECK | scan validation | NOT VALID→VALIDATE | invalid rows report |
| Add FK | scan+lock | NOT VALID→VALIDATE, index FK first | orphan query |
| Add UNIQUE | index build lock | CREATE UNIQUE INDEX CONCURRENTLY→ADD CONSTRAINT USING INDEX | dup query first |
| Add index | write block plain | CONCURRENTLY, lock_timeout, INVALID cleanup | pg_stat_progress_create_index |
| Backfill | giant txn/lag | batches 5k idempotent, throttle | remaining NULL count, replica lag |
| Partition existing huge | complex rewrite | new partitioned table dual-write/backfill/swap or pg_partman plan | prune EXPLAIN |
| Seed/reference data | dup on rerun | upsert ON CONFLICT, versioned | idempotent rerun |
| Rollback | destructive contract irreversible | forward-fix preferred, backup/PITR point | restore drill |
MySQL: online DDL ALGORITHM=INPLACE,LOCK=NONE many ops; some COPY; check per operation/version, gh-ost/pt-osc for huge risky alters.

## TENANCY OPS CHECKLIST (S18–S21 extended)
> 🇧🇩 সহজ বাংলায়: Tenant চালানোর দৈনন্দিন কাজ: backup, মুছে ফেলা, এক tenant-এর চাপে অন্যের ক্ষতি ঠেকানো।

| Area | Shared-schema must-have |
|---|---|
| Onboarding | tenant row + admin user/roles seed txn, default branch/settings, plan limits |
| Auth context | tenant_id in token/session, middleware SET LOCAL, background jobs carry tenant explicitly |
| Queries | ORM global scope + RLS, raw SQL review, reports scoped, cache keys include tenant 🔴 cache leak |
| Files/search | storage prefix tenant/, signed URLs, search index tenant filter |
| Limits | statement_timeout, rate limit, storage/row quotas, export queue |
| Backup | whole DB PITR + tested tenant export; restore tenant = extraction runbook |
| Offboard | export→disable→retention→purge+audit, legal hold exception |
| Admin/support | separate role, reason ticket, audit every cross-tenant read, time-boxed |
| Tests | A cannot read/update/delete B by id/list/report/cache/file; RLS on, app role NOBYPASSRLS |
| Metrics | per-tenant query time/rows/storage to find noisy neighbour |

## ERP ENTITY CATALOG (what tables exist, one glance)
> 🇧🇩 সহজ বাংলায়: ERP-তে মোট কী কী table থাকে এক নজরে; নাম দেখলেই কাজ বোঝা যাবে।

```
CORE      branches, users, roles, permissions, user_roles, role_permissions, user_branches, audit_logs, attachments
CATALOG   categories(parent), products, product_variants(sku/barcode/price), units
INVENTORY stock_movements(ledger), stock_balances(cache), purchase_orders/items (mirror sales, supplier FK)
SALES     customers, orders, order_items, invoices, invoice_items, payments, payment_allocations, document_counters
ACCOUNT   accounts(tree,type), journal_entries, journal_lines, periods
HR        departments, employees(manager), attendance_punches, attendance, leave_types, leave_requests,
          salary_structures(effective), payroll_runs, payslips(snapshot), payslip_items
WORKFLOW  approval_history / per-entity approvals, document status+current_step
SAAS      tenants, tenant_id+composite FK+RLS on tenant tables, plans/subscriptions if billing modelled
BOOKING   resources, bookings(tstzrange, exclusion), booking payments/idempotency
```
Purchase side mirror: suppliers, purchase_orders (intent), goods_receipts (stock in movements), supplier_invoices (payable), supplier_payments+allocations - same intent/document/cash separation as sales.

## 30-MINUTE INTERVIEW NARRATION SCRIPT (what to say when)
> 🇧🇩 সহজ বাংলায়: ৩০ মিনিটের ইন্টারভিউতে কখন কী বলবা তার সাজানো ধারা।

| Minute | Say / draw |
|---|---|
| 0–3 | Clarify: users/branches/tenants, top screens, volume now/+1yr, money/audit/legal, integrations. State assumptions aloud. |
| 3–6 | Access patterns top 3–5 with frequency/latency/page; mark hot vs report. |
| 6–12 | Entities + identity/business key + lifecycle status; ER map cardinality, junction attributes. |
| 12–18 | Keys/constraints per table: PK, FK actions, UNIQUE, CHECK, NOT NULL, money/time types. |
| 18–22 | Indexes per pattern equality→range, FK indexes, partial/covering where justified. |
| 22–26 | Hard parts: ledger/allocations/Dr=Cr/snapshot/approval/audit/tenancy/race (atomic, idempotency). |
| 26–29 | Migration/evolution, partition/replica/archive triggers, backup/restore, testing isolation. |
| 29–30 | Trade-offs recap + what you'd measure first in production. |
🔴 Silent drawing, jumping to tables, naming frameworks instead of invariants, "app will handle it" for races.

## SCHEMA TESTING / VERIFICATION CHECKLIST
> 🇧🇩 সহজ বাংলায়: Schema ঠিক হলো কিনা যাচাইয়ের তালিকা: ভুল ডেটা ঢুকিয়ে দেখো ঢোকে কিনা।

| Test | Prove |
|---|---|
| Constraint tests | duplicate SKU/email/attendance rejected; CHECK price/qty/status; FK orphan rejected; Dr≠Cr posting rejected |
| Race tests | parallel stock decrement exactly N succeed; parallel invoice numbering unique/gapless; double approval one wins; idempotent retry one payment |
| Scope tests | branch/tenant A list/detail/update/delete/report/cache/file cannot touch B; 404 outside |
| Ledger tests | SUM(movements)=balance after sale/return/transfer/adjustment; correction compensating not edit |
| Money tests | due after partial/multi-invoice allocation; rounding line vs total; NUMERIC no paisa drift |
| History tests | salary increment doesn't change old payslip; price change doesn't change old invoice; deleted product prints old invoice |
| Migration tests | old+new app against expanded schema; backfill idempotent/resumable; CONCURRENTLY invalid-index cleanup; rollback/forward-fix |
| Audit tests | change+audit same txn; actor/action/old/new present; no secrets; app role cannot update audit |
| Performance tests | EXPLAIN top patterns at prod-like volume; index used, no seq scan hot path, keyset page deep |
| Restore tests | backup restore drill; tenant export reimport; partition detach/archive retrieval |

## ANTI-PATTERN CATALOG (name → symptom → fix)
> 🇧🇩 সহজ বাংলায়: খারাপ নকশার তালিকা: নাম, লক্ষণ আর ঠিক করার উপায় একসাথে।

| Anti-pattern | Symptom | Fix |
|---|---|---|
| God table | orders has customer/product/payment/shipment cols, NULLs everywhere | split entities/documents |
| Comma list / JSON array of ids | LIKE scans, no FK | junction |
| EAV everything | 6 self-joins per filter | columns+JSONB boundary |
| Boolean soup status | impossible combos | status+CHECK+history |
| Editable derived total/due/balance | drift, dispute no evidence | derive or txn-maintained cache+reconcile |
| Quantity-only stock | mismatch unexplainable | ledger+balance |
| Salary/price overwrite | history rewrites | effective-dated/snapshot |
| MAX+1 numbering | duplicate under concurrency | counter/sequence |
| Global unique in tenancy | tenant#2 blocked | UNIQUE(tenant_id,…) |
| Tenant/branch from request | IDOR leak | auth scope+RLS, 404 |
| Role-name checks | deploy per permission change | permission codes |
| Soft-delete everything | ledger history mutable, filters everywhere | master only, append-only money |
| Audit after commit | crash = unaudited change | same txn |
| BLOB files | backup/replication bloat | object storage metadata |
| Index every column | write amplification, planner confusion | index per pattern, measure |
| Partition/shard day one | complexity, wrong key | triggers: volume+access shape |
| Float money / local time | paisa drift, midnight reports | NUMERIC, TIMESTAMPTZ UTC |
| No PK / natural PK | ambiguous rows, FK poison | surrogate PK+business UNIQUE |
| CASCADE everywhere | delete test customer wipes orders | CASCADE owned, RESTRICT history |

## DATA PROTECTION / RETENTION BY TABLE CLASS
> 🇧🇩 সহজ বাংলায়: কোন ডেটা কতদিন রাখবা আর কীভাবে পাহারা দিবা, table-এর ধরন অনুযায়ী।

| Class | Examples | Rule |
|---|---|---|
| Money/legal | invoices, payments, journal, payroll | immutable/reversal, long retention legal, restricted roles, audit |
| Master | customers, products, employees | soft-delete/inactivate, PII minimisation, erasure/anonymize path vs legal hold |
| Ledger/audit | movements, audit_logs, approval_history | append-only, app role no update/delete, partition/archive |
| Auth secrets | password_hash, tokens | hash only, never audit old/new, rotate/revoke |
| Files | attachments | signed URLs, mime/size validation, scan, tenant prefix |
| Operational | jobs, sessions, cache | TTL/purge, tenant in cache key |
| Reports/summary | materialized, exports | staleness label, scope+expiry on export files |

## SCALE TRIGGERS: when to add what (numbers, not vibes)
> 🇧🇩 সহজ বাংলায়: ডেটা বড় হলে কখন কী যোগ করবা: সংখ্যা দেখে সিদ্ধান্ত, অনুভূতি দিয়ে না।

| Signal | Add | Not before |
|---|---|---|
| Hot query seq scan / p95 breach at prod volume | composite/covering/partial index, sargable rewrite | index fear without EXPLAIN |
| Report aggregation seconds on OLTP | summary/materialized/replica | denormalize day one |
| Append table tens of millions, time-pruned | monthly partition+detach archive | small table partition |
| Read load saturates primary, reports | read replica, read-your-write primary | replica for write problem |
| Tenant noisy / export saturates | timeouts, rate limits, replica, queue | DB-per-tenant for all |
| Single DB write/CPU ceiling, tenant key | shard by tenant / dedicated enterprise DB | premature sharding |
| Deep pagination slow/drift | keyset cursor index | OFFSET page 5000 |
| Queue double-process | SKIP LOCKED / idempotency | app lock check-then-act |
| Search substring slow | trigram GIN/full-text | LIKE %x% seq scan |

## WORKED MINI-SCHEMAS (booking + purchase + subscription)
> 🇧🇩 সহজ বাংলায়: তৈরি ছোট schema-র উদাহরণ: booking, কেনাকাটা আর subscription নিজে এঁকে মেলাও।

```sql
-- Booking no double-book (drill 5): range + exclusion, cancelled frees slot, idempotent create
CREATE TABLE resources (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name TEXT NOT NULL, branch_id BIGINT REFERENCES branches(id));
CREATE TABLE bookings (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  resource_id BIGINT NOT NULL REFERENCES resources(id), customer_id BIGINT NOT NULL REFERENCES customers(id),
  during TSTZRANGE NOT NULL, status TEXT NOT NULL DEFAULT 'confirmed'
    CHECK (status IN ('pending','confirmed','cancelled','completed','no_show')),
  idempotency_key TEXT UNIQUE, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (lower(during) < upper(during)),
  EXCLUDE USING gist (resource_id WITH =, during WITH &&) WHERE (status <> 'cancelled'));
CREATE INDEX idx_bookings_resource_start ON bookings(resource_id, lower(during));
-- needs btree_gist extension for bigint = in GiST; alt: serializable txn + overlap check, or lock resource row FOR UPDATE then check.
-- Purchase mirror: suppliers, purchase_orders(intent), purchase_items, goods_receipts(+stock movements),
-- supplier_invoices(payable), supplier_payments, supplier_allocations — same separation as sales.
-- SaaS billing if modelled: plans(id,name,price NUMERIC,interval), subscriptions(tenant_id FK,plan_id FK,
-- status CHECK(trialing,active,past_due,cancelled), current_period_start/end TIMESTAMPTZ), invoices/payments reuse §4c.
```

## FAILURE SCENARIOS: schema answer in one line each
> 🇧🇩 সহজ বাংলায়: বিপদ ঘটলে schema দিয়ে উত্তর কী হবে, প্রতিটা এক লাইনে।

| Incident | Root schema cause | Design answer |
|---|---|---|
| Two cashiers same invoice_no | MAX+1 race | counter row lock+UNIQUE |
| Stock −1 flash sale | read-then-write | atomic UPDATE+CHECK |
| Branch report missing new branch | LEFT+WHERE status | status in ON, COUNT(o.id) |
| Revenue 2.7× after items join | row multiplication | pre-aggregate child |
| Customer email blocks tenant#2 | global UNIQUE | UNIQUE(tenant_id,email) |
| Manager sees other branch invoice | detail unscoped IDOR | auth scope everywhere 404 |
| April payslip changed in June | salary overwrite | effective-dated+snapshot |
| Due 0.000002 forever | float money | NUMERIC |
| Deleted product blank invoice print | hard delete | soft-delete master, historical join |
| Rename deploy 500s | one-step rename | expand–contract |
| Index creation blocks checkout | plain CREATE INDEX | CONCURRENTLY+lock_timeout |
| Tenant context leaks pooled conn | SET not SET LOCAL PgBouncer | SET LOCAL per txn+FORCE RLS |
| Discount self-approved | no segregation/history | approval history approver≠submitter |
| Price drop before big sale unknown | no audit | audit same txn old/new |
| Audit table 80M slow backup | no partition/archive | monthly partition detach |

## FINAL SELF-CHECK BEFORE PRESENTING A SCHEMA
> 🇧🇩 সহজ বাংলায়: Schema দেখানোর আগে শেষ যাচাই: key, constraint, index, ইতিহাস, সব আছে তো?

```
□ patterns+volume stated □ every entity identity+lifecycle □ cardinality+qty-on-link □ PK/business UNIQUE
□ FK actions deliberate □ UNIQUE/CHECK/NOT NULL □ money NUMERIC time TIMESTAMPTZ/DATE □ index per pattern+FK
□ race: atomic/idempotency/guarded transition □ history: ledger/snapshot/audit/approval □ scope tenant/branch auth+RLS
□ migration expand-contract+CONCURRENTLY □ scale trigger named □ trade-off said aloud □ test isolation+restore
```

## COVERAGE CHECKLIST: every topic Q → where encoded (25/25)
> 🇧🇩 সহজ বাংলায়: কোন প্রশ্নের উত্তর কোথায় আছে তার তালিকা, বাদ পড়েছে কিনা দেখো।

| S# | Topic question | Encoded in |
|---|---|---|
| S1 | Access patterns before entities | §1 ritual+pattern catalog |
| S2 | Entities identity lifecycle | §1 entity table, lifecycle catalog |
| S3 | Cardinality junction | §2 matrix+order_items code |
| S4 | Keys constraints design | §3 seal table, constraint catalog |
| S5 | Money NUMERIC never float | §3 money table, type grid |
| S6 | Timestamps dates timezones | §3 time table |
| S7 | RBAC design | §4a grid+effective query |
| S8 | Branch scoping | §4a scope block IDOR 404 |
| S9 | Ledger vs quantity | §4b grid+sell txn |
| S10 | Products SKU variants units | §4b variants/units rows |
| S11 | Order invoice payment | §4c grid+due derived |
| S12 | Document numbering | §4c counter vs sequence |
| S13 | Double-entry | §4d grid Dr=Cr reversal |
| S14 | HR attendance payroll | §4e grid snapshot/effective |
| S15 | Approval workflow | §5 approval rows+guard |
| S16 | Audit log | §5 audit row same-txn |
| S17 | Soft delete costs | §5 soft-delete block |
| S18 | Tenancy models compare | §6 full matrix+decision tree |
| S19 | Shared rules composite keys | §6 shared rules block |
| S20 | RLS safety net | §6 RLS code SET LOCAL PgBouncer |
| S21 | Noisy neighbour backup deletion | §6 table+ops checklist |
| S22 | Expand–contract | §7 flow+matrix |
| S23 | Indexes w/o locking DDL | §7 matrix CONCURRENTLY lock_timeout |
| S24 | JSONB attachments EAV | §8 table+attachments code |
| S25 | Partitioning replica archiving | §8 table+partition code |
| + | 5 drills + 15 traps + exit checklist | drills, trap wall, 🔵 lines |

---

## FD DEEP WALL: functional dependency, keys, BCNF (Part 11)
> 🇧🇩 সহজ বাংলায়: FD মানে X এক হলে Y এক হতেই হবে। Closure, key, normal form, সব হিসাব এই এক দেয়ালে।

### FD basics: symbols and terms
| Symbol / term | Meaning | Example / test |
|---|---|---|
| `X -> Y` | X determines Y: equal X forces equal Y, every legal instance | `employee_id -> employee_name` |
| Determinant / dependent | Left side X / right side Y | dept_id is dependent in `employee_id -> dept_id` |
| Trivial FD | `Y ⊆ X`, always true, no information | `AB -> B`, strip before testing: `AB -> BC` means `AB -> C` |
| Nontrivial FD | `Y ⊄ X` | `A -> BC` |
| Completely nontrivial | `X ∩ Y = ∅` | `A -> B` |
| `F+` | Closure of F: every FD implied by F | Armstrong derives exactly this |
| `X+` | Attribute closure: all A with `X -> A` in `F+` | `X -> Y` holds iff `Y ⊆ X+` |
| Semantic rule | FD comes from meaning, not sample rows | Data refutes an FD, never proves one |
| Not unique, not 1:1 | Many X share one Y, FD does not reverse | many employees, one dept_id |

### Armstrong axioms + derived rules
| Rule | Statement | Use |
|---|---|---|
| Reflexivity | `Y ⊆ X` ⇒ `X -> Y` | Source of trivial FDs |
| Augmentation | `X -> Y` ⇒ `XZ -> YZ` | Add same set both sides |
| Transitivity | `X -> Y`, `Y -> Z` ⇒ `X -> Z` | Chain determinations |
| Union | `X -> Y`, `X -> Z` ⇒ `X -> YZ` | Merge same left side |
| Decomposition | `X -> YZ` ⇒ `X -> Y`, `X -> Z` | Singleton right sides |
| Pseudotransitivity | `X -> Y`, `YZ -> W` ⇒ `XZ -> W` | `A->B`, `BC->D` ⇒ `AC->D` |
| Composition | `X -> Y`, `Z -> W` ⇒ `XZ -> YW` | Combine independent FDs |
| Sound + complete | Derives exactly `F+` | No false FD, no missing FD |

### Attribute closure X+ : algorithm + worked
```
result = X
repeat: for each Y -> Z in F, if Y ⊆ result then result = result ∪ Z
until result stops changing        ← iterate, one pass is the classic error
```
| Step | `(AC)+` under `F = {A->B, BC->D, D->E}` | `A+` same F |
|---|---|---|
| Start | {A,C} | {A} |
| Fire | `A->B` ⇒ {A,B,C} | `A->B` ⇒ {A,B} |
| Fire | `BC->D` ⇒ {A,B,C,D} | `BC->D` blocked, no C |
| Fire | `D->E` ⇒ {A,B,C,D,E} all | `D->E` blocked, no D |
| Verdict | AC is a superkey | `A+ = {A,B}`, not a key |

### Key finding from FDs: the shortcut procedure
| Step | Rule | Worked: `R(A,B,C,D,E)`, `F = {A->B, BC->D, D->E}` |
|---|---|---|
| 1 Essential | Never on a right side ⇒ in every candidate key | A, C never determined ⇒ every key ⊇ {A,C} |
| 2 Never-key | Only on right sides ⇒ in no candidate key | E only determined ⇒ E in no key |
| 3 Middle | Both sides: try adding, smallest first, closure each | B, D are middle, test {A,C} before adding any |
| 4 Test | Closure = all + minimal (drop each attr, retest) | `(AC)+` = all, `A+={A,B}`, `C+={C}` ⇒ AC candidate key |
| 5 Prune | Supersets of a found key are superkeys, skip | ABC, ACD, ACE superkeys, not candidate |
| Result | Candidate keys / prime / non-prime | Only key AC · prime A,C · non-prime B,D,E |

| Term | Definition | Trap |
|---|---|---|
| Superkey | `X+` = all attributes | Superset of superkey is superkey |
| Candidate key | Minimal superkey | Several can exist, find all when asked |
| Primary key | Chosen candidate key | Others stay as alternate keys, UNIQUE |
| Prime attribute | In at least one candidate key | Not "in the primary key" |
| Non-prime | In no candidate key | 2NF/3NF tests care about these |

### Minimal (canonical) cover: 3 steps
| Step | Action | Test | Worked: `F = {A->BC, B->C, A->B, AB->C}` |
|---|---|---|---|
| 1 Singleton RHS | Split `X->YZ` into `X->Y`, `X->Z`, dedupe | Decomposition rule | `{A->B, A->C, B->C, AB->C}` |
| 2 Extraneous LHS attr | Drop a from X if `(X-{a})+` still contains RHS | Closure under current set | `B+={B,C}` ⇒ A extraneous in `AB->C`, becomes `B->C` dup |
| 3 Redundant FD | Drop `X->A` if A in `X+` without that FD | Closure under set minus FD | `A->C` implied by `A->B->C`, drop it |
| Result | Same `F+`, smallest writing, not always unique | Say "a minimal cover" | `{A->B, B->C}` |

### Normal forms as FD tests: the ladder
| Form | Plain words | FD test | Violation example | Fix |
|---|---|---|---|---|
| 1NF | Atomic cells, no repeating groups | Values single, rows identifiable | `items_csv`, `phone1,phone2` | Child table / junction |
| 2NF | No partial dependence on part of a key | No `X->A`, A non-prime, X proper subset of a candidate key | `(order,product)` key, `product_id->product_name` | Move name to products |
| 3NF | No transitive dependence via non-key | Every nontrivial `X->A`: X superkey or A prime | `order->customer->city`, city on every order | City in customers |
| BCNF | Every determinant is a key | Every nontrivial `X->Y`: X superkey, no exception | `teacher->subject`, teacher not a key | Split, watch preservation |
| Ladder | BCNF ⇒ 3NF ⇒ 2NF ⇒ 1NF | Test every FD, every candidate key | PK-only testing misses alternate-key violations | Closure per determinant |
| Auto-2NF | All candidate keys single-attribute + 1NF ⇒ 2NF | Partial needs composite key | No composite key, no partial dependency | Still test 3NF/BCNF |
| Snapshot | History fact, full-key dependence | `(order,product)->unit_price_at_sale` | Price at sale ≠ current product price | Keep on order line, not a violation |

### 3NF vs BCNF: the one-clause difference
```
Teaching(student_id, subject, teacher)
F = { (student_id, subject) -> teacher,  teacher -> subject }
Keys: (student_id, subject) and (student_id, teacher) ⇒ every attribute prime
teacher -> subject : teacher+ = {teacher, subject}, not superkey
⇒ BCNF violated · subject prime ⇒ 3NF satisfied · redundancy: subject repeats per student
BCNF split: TeacherSubject(teacher, subject) + StudentTeacher(student_id, teacher)
⇒ lossless YES (join on teacher, key of first) · dependency-preserving NO
   (student, subject) -> teacher spans both tables, two Maths teachers per student unchecked
```
| | 3NF | BCNF |
|---|---|---|
| FD test | X superkey or A prime | X superkey always |
| Differ only when | Candidate keys overlap | Same condition |
| Decomposition | Lossless + preserving always exists (synthesis) | Lossless always, preserving not guaranteed |
| Stance | Default OLTP target | Take it when free, most tables already there |

### Decomposition verdicts: lossless + dependency-preserving
| Property | Question | Test | Fail example |
|---|---|---|---|
| Lossless join | Join back = original, no spurious rows? | Binary split: `(R1∩R2)+` contains R1 or R2, join attr key of one side | `R(A,B,C)`, `A->B`, split `(A,C)`+`(B,C)`: `C+={C}`, join invents `(a1,b2,c1)` |
| Dependency-preserving | Each FD checkable in one table, no join? | Every minimal-cover FD fits inside one piece | Teaching BCNF split loses `(student,subject)->teacher` check |
| BCNF decomposition | Split on violating FD repeatedly | Always lossless | Preservation can be lost |
| 3NF synthesis | Group minimal cover by LHS, add key table if needed, drop subsets | Always lossless + preserving | May keep prime-attribute redundancy |
| More tables | Count decides nothing | Intersection test decides | Lossy and lossless splits, same table count |

### Worked normalize: OrderLine in 5 steps
```
OrderLine(order_id, product_id, qty, product_name, category_id, category_name)
F = { (order_id,product_id)->qty, product_id->product_name,category_id, category_id->category_name }
Key: order_id+product_id never on RHS, closure = all ⇒ only key (order_id, product_id)
Tests: product_id->product_name partial ⇒ 2NF ✗ · category_id->category_name transitive ⇒ 3NF/BCNF ✗ ⇒ 1NF only
Split by determinant:
  order_items(order_id, product_id, qty)           BCNF, key (order_id, product_id)
  products(product_id, product_name, category_id)  BCNF, key product_id
  categories(category_id, category_name)           BCNF, key category_id
Verify: joins on product_id, category_id, each key of one side ⇒ lossless
        each FD inside one table ⇒ dependency-preserving · unit_price_at_sale stays, full-key FD
```

### 🔴 FD TRAP WALL
| Trap | Correct move |
|---|---|
| FD inferred from sample rows | Meaning decides, data only refutes |
| `X->Y` read as Y unique / 1:1 / reversible | Many X share Y, reverse needs its own rule |
| Normal form tested on primary key only | Every candidate key, every FD |
| Prime = in primary key | Prime = in any candidate key |
| Partial dependency hunted under single-attr key | 2NF automatic there, test 3NF/BCNF |
| Closure stopped after one pass | Iterate to fixed point |
| First key found, search stopped | Essential attrs first, then all combinations |
| "BCNF always better" | Teaching counterexample, preservation cost |
| Snapshot column called violation | Check its FD, full-key history stays |
| Split assumed lossless | Intersection closure test, every time |
| Redundancy tested against full F | Test against F minus the FD itself |
| Slogans for an `F = {...}` question | Compute closures on paper, show verdict |


---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/schema-design.md) · [Glossary](../glossary-bangla.md) · Prev: [SQL](sql.md) · Next: [Laravel + PHP](laravel-php.md)
