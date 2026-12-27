# 📜 Schema Design — Visual Memory Sheet
🏠 **Memory Palace: LAND REGISTRY OFFICE (dolil / khatian)** — every table is a registered deed. A schema = promises the registry enforces forever, even when the clerk (app code) is rushed or bypassed. Walk: enquiry desk (access patterns) → deed shelves (entities) → map room (relationships) → seal desk (constraints) → index cabinet → archive vault (audit) → renovation wing (migrations).
> Legend: 🟣 metaphor scene | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line (say aloud) | 🔢 number hook | 🏠 memory-palace room

## 👁️ ONE GLANCE — whole schema design on one registry wall
```
┌──────────────────── LAND REGISTRY OFFICE ────────────────────┐
│ ENQUIRY DESK      DEED SHELVES       MAP ROOM      SEAL DESK │
│ access patterns   entities +         1:N FK many   PK/UNIQUE │
│ FIRST (top 3-5    lifecycle status   N:N junction  FK/CHECK  │
│ queries, volume)  identity           qty on link   NOT NULL  │
│ INDEX CABINET     ARCHIVE VAULT      TENANT FLOORS RENOVATE  │
│ index per query   audit + approval   shared/schema expand→   │
│ equality→range    ledger, soft-del   /DB-per-tenant contract │
└──────────────────────────────────────────────────────────────┘
   GOLDEN RULE: correct facts ONCE · invalid states IMPOSSIBLE · top queries FAST by construction
```
| Registry object | Schema | One-line truth |
|---|---|---|
| 🗣️ Enquiry desk | Access patterns | Design for real screens/queries first |
| 📜 Deed (dolil) | Entity + lifecycle | Identity + legal status transitions |
| 🗺️ Mouza map | Relationships/cardinality | FK on many side; N:N = junction deed |
| 🔏 Official seal | Constraints | Bad data impossible, even under race |
| 💰 Taka in ledger book | NUMERIC money | Exact paisa; float drifts |
| 🕐 Registry clock (UTC) | TIMESTAMPTZ / DATE | Instants UTC, calendar facts DATE |
| 🎫 Pass counter | RBAC | Users→roles→permissions; check codes |
| 📒 Stock khata | Movements ledger | Append-only history + cached balance |
| 🧾 Order/invoice/payment | Money flow | Intent / receivable / cash + allocations |
| ⚖️ Double-entry khata | Journal Dr = Cr | Books prove themselves |
| 🏢 Tenant floors | Multi-tenancy | tenant_id + composite FK + RLS |
| 🏗️ Renovation wing | Expand–contract | Old + new code both work, always |

## 🗺️ HERO MAP — the schema ritual (run aloud, every time)
```mermaid
flowchart LR
    A["1 Access patterns<br/>top queries and volume"] --> B["2 Entities<br/>identity and lifecycle"]
    B --> C["3 Relationships<br/>1 to N and N to N junction"]
    C --> D["4 Keys and constraints<br/>make invalid impossible"]
    D --> E["5 Indexes<br/>one per access pattern"]
    E --> F["6 Audit and soft delete<br/>who changed what"]
    F --> G["7 Migration<br/>evolve without downtime"]
```
🔢 **Ritual hook: "Ask, Name, Link, Seal, Index, Archive, Renovate"** — 7 rooms, same order, narrate it. 🔴 Drawing 15 tables in silence for 10 min = fail signal. Asking 3 clarifying questions first = senior signal ✔.

## 1️⃣ 🗣️ The ritual rooms — what happens in each
| # | Room | Decide here | 🟣 Scene |
|---|---|---|---|
| 1 | Enquiry desk | Top 3–5 reads/writes, frequency, latency, growth | "Branch pending orders, newest, 20/page, 500×/day" |
| 2 | Deed shelves | Entity vs attribute; surrogate id + business key; status lifecycle + legal transitions | Order: pending→paid→shipped→delivered / cancelled |
| 3 | Map room | 1:1 / 1:N / N:N; relationship attributes | qty lives on the link, not order/product |
| 4 | Seal desk | PK, FK delete actions, UNIQUE, CHECK, NOT NULL, DEFAULT | Seal refuses invalid deed |
| 5 | Index cabinet | One index per hot pattern, equality→range/order | `(branch_id, status, created_at DESC)` |
| 6 | Archive vault | Audit, history, soft-delete, recovery, proof | Who changed price, when, old→new |
| 7 | Renovation | 6-month evolution, no downtime/data loss | Expand–contract (see §9) |

🔵 *"I start from access patterns — top reads/writes with frequency and latency — then derive entities, keys, and indexes."*
🔵 *"For each entity I decide identity, lifecycle states, and legal transitions, then encode them as constraints."*

### 🗺️ ER picture — the ERP mouza map (crow's foot in ASCII)
```
 branches 1 ───< N orders N >─── 1 customers        orders 1 ───< N order_items N >─── 1 products
    │                 │  ▲                              (junction: qty, unit_price snapshot)
    │                 │  └── manager_id (self-FK)       orders 1 ───< N invoices 1 ───< N invoice_items
 employees N >── 1 departments                          invoices N >──< M payments  via payment_allocations
 users N >──< M roles N >──< M permissions              products 1 ───< N stock_movements (ledger)
    └── user_branches (scope)                           accounts 1 ───< N journal_lines N >─── 1 journal_entries
 1 ───< N  = one-to-many (FK on N side)   N >──< M = many-to-many (junction table, two FKs)
 1 ─── 1   = FK + UNIQUE, or same PK (user_profiles.user_id is PK and FK)
```
| Cardinality | 🟣 Scene | Build it as |
|---|---|---|
| 1:N | 🏠 One house, many rooms | FK on many side: `orders.customer_id` |
| N:N | 👰 Wedding: many guests × many dishes | Junction table; link attributes ON junction (`qty`, `assigned_at/by`) |
| 1:1 | 🪪 Person ↔ NID card | FK+UNIQUE or shared PK |
| Self | 👔 Employee→manager, category→parent | FK to own table |

🔴 Comma-list `product_ids='3,5,9'` ☠️ unqueryable, `LIKE '%1%'` matches 10, 21… → junction + indexed join.
🔴 qty on products/orders — quantity belongs to the **pairing**. Interviewers plant this exact test.
🟡 Junction own surrogate PK if others reference the link or pair duplicates allowed; else composite PK `(order_id, product_id)` + UNIQUE pair = one line per product.
🔵 *"Many-to-many becomes a junction table, and relationship attributes like quantity live on that junction."*

### 🔏 Seal desk — keys, constraints, money, time
| Decision | 🟣 Scene | Rule |
|---|---|---|
| PK | 🏷️ Registry serial, never changes | Surrogate bigint identity default; business key (`order_no 'ORD-2026-000123'`, email, SKU) = UNIQUE |
| Status | 🚦 One traffic light | TEXT+CHECK `IN ('pending','paid',…)`; 🔴 boolean soup `is_paid,is_shipped,is_cancelled` allows cancelled+shipped; ENUM rigid to change |
| FK delete | 🗑️ | CASCADE owned children only · RESTRICT history/money · SET NULL truly optional |
| UNIQUE/CHECK/NOT NULL | 🔏 Seal | `UNIQUE(employee_id, work_date)`, `CHECK(check_out>check_in)`, NOT NULL by default (nullable = "unknown is real") |
| 💰 Money | 📒 Khata exact to paisa | `NUMERIC(12,2)`/DECIMAL or integer paisa BIGINT; 🔴 FLOAT 0.1+0.2≠0.3, phantom dues; currency `CHAR(3) DEFAULT 'BDT'`; rounding rule documented; 🔴 MySQL `DECIMAL` alone = (10,0) eats paisa |
| 🕐 Time | 🌍 Registry clock UTC, Dhaka wall clock for reports | `TIMESTAMPTZ` instants (UTC) + created/updated_at everywhere; `DATE` birth/due/work_date; report `(created_at AT TIME ZONE 'Asia/Dhaka')::date` |

🔵 *"Constraints are the design: unique business keys, deliberate FK actions, checks, not-null by default."*
🔵 *"Money is NUMERIC or integer minor units, never float, with explicit currency and rounding rule."*
🔵 *"Instants are timestamptz in UTC, calendar facts are DATE, reports convert to Asia/Dhaka explicitly."*
🟡 Cross-row invariants (Dr=Cr, stock≥0 across ledger) can't be plain CHECK → transaction + atomic update / deferred trigger / maintained balance + CHECK backstop.

### 🧹 Normalization before/after — one fact, one deed
```
BEFORE (one messy deed, facts copied):                AFTER (each fact once):
┌ order │ customer │ cust_city │ product │ price │ qty ┐   customers(id,name,city)
│  10   │ Rahim    │ Dhaka     │ Rice    │  80   │  2  │   products(id,name,price)
│  11   │ Rahim    │ Dhaka     │ Oil     │ 180   │  1  │   orders(id,customer_id)
└ Rahim moves to Khulna → update EVERY row or lie ─────┘   order_items(order_id,product_id,qty,unit_price*)
1NF atomic: no 'Rice,Oil' list in a cell                   *snapshot price at sale = history, NOT a sin ✔
2NF whole-key: qty depends on (order+product), not product alone
3NF nothing-but-key: city depends on customer, not on order → transitive copy removed
🔢 "Atomic · Whole-key · Nothing-but-the-key"   🟢 Denormalize only measured: cached total/summary + refresh plan.
```

## 2️⃣ 🎫 RBAC — pass counter (users → roles → permissions)
```
 users N >──< M roles N >──< M permissions        codes: 'invoice.create' 'invoice.approve' 'stock.adjust'
   │           (user_roles, maybe +branch_id scope)   (role_permissions)
   └── user_branches: manager sees ONLY own branch
 ✔ code checks can('invoice.approve') SERVER-side, every request
 🔴 if(role=='manager') scattered = permission change needs deploy; role explosion admin/super/branch_admin2
 🔴 UI hides button but API doesn't check → cashier approves own discount ☠️
```
| Rule | Detail |
|---|---|
| Scope | `user_roles(user_id, role_id, branch_id)` NULL=all branches (🟡 NULL-in-PK problem → surrogate id + partial uniques); head office = explicit `branch.view_all` |
| Branch leak | Scope from **auth**, never request body; apply in shared query layer; detail/update/delete too, not just lists; outside scope → **404** (don't confirm existence) — IDOR defence |
| Cache | Effective permissions in session/token, short TTL/version stamp, invalidate on role change |
| Honesty | Single-admin small app → simple role column may suffice; say so, don't over-build |

🔵 *"Users get roles, roles get permissions, code checks permission codes server-side, assignments scoped per branch."*

## 3️⃣ 📒 Inventory — ledger khata vs single number on the wall
```
QUANTITY COLUMN only:   products.stock_qty = 37        "Why 37?" → 🤷 nobody knows. Shelf says 40. Dispute!
LEDGER (append-only):   stock_movements: +100 purchase │ −60 sale#10 │ −3 damage │ +5 return_in …
                        current stock = SUM(qty_delta) = 42 → every step: who, when, which document ✔
BEST = LEDGER (truth/history) + CACHED BALANCE (fast POS read), updated in SAME transaction:
   sell: UPDATE stock_balances SET qty=qty-n WHERE … AND qty>=n  (atomic, check rows)  +  INSERT movement
```
| Ledger rule | Why |
|---|---|
| Signed `qty_delta <> 0`, type CHECK (purchase/sale/return/adjustment/transfer_in/out/damage), `ref_type/ref_id`, `created_by`, branch dimension | Stock is per location, never global-only |
| 🔴 Never UPDATE/DELETE movement | Correction = new compensating adjustment + note; history preserved |
| Transfer A→B | Two movements (out+in), one transaction, same transfer reference |
| Reconcile | Periodic SUM(ledger) vs balance, alert on drift |
| Variants | Stock/price/barcode on **sellable variant** (size L, black), parent = shared description; 🔴 variant machinery if business has none; JSONB attrs for sparse traits, columns for filtered/reported traits |

🔵 *"Inventory is an append-only movements ledger with a cached balance in the same transaction — auditable and fast."*

## 4️⃣ 🧾 Money flow — three documents, three jobs
```
 ORDER (intent) ──1:N──► INVOICE (legal receivable) ──N:M via allocations── PAYMENT (cash received)
 "I want 10 sacks"        "Pay ৳50,000, VAT, due date"                     "৳30,000 bKash, ref…"
 partial delivery → many invoices │ installments → many payments │ one transfer settles many invoices
 due = invoice.total − SUM(allocations)   ← DERIVED, never an editable paid_amount column with no rows behind it
 POS cash sale: all three created together in ONE transaction — still three records.
 Invoice status derived from allocations (issued→partially_paid→paid); cancelled = status + reversal, never DELETE.
 CHECK (total = subtotal − discount + tax) on the deed itself.
```
### 🔢 Document numbering — token counter at the counter
```
🔴 MAX(invoice_no)+1 in app → two cashiers, same number 💥 race
✔ Gapless legal: document_counters(branch_id, doc_type, year, last_no) — UPDATE … RETURNING last_no
   inside issue transaction (row lock serializes; fine at ERP scale) + UNIQUE(invoice_no) backstop
✔ Gaps OK (internal orders): plain SEQUENCE/identity — unique, faster, gaps on rollback. State trade-off aloud.
```
🔵 *"Order is intent, invoice is the receivable, payment is cash, allocations connect payments to invoices."*
🔵 *"Gapless numbering uses a locked counter row per branch and year; otherwise a sequence is simpler."*

## 5️⃣ ⚖️ Double-entry — the balanced khata (Dr = Cr, always)
```
 accounts (chart, tree via parent_id): type ∈ asset │ liability │ equity │ income │ expense
 journal_entries 1 ───< N journal_lines   each line: debit XOR credit  CHECK ((debit>0) <> (credit>0))
 ┌─ Sale on credit ৳10,000 ─────────┐  ┌─ Payment received ──────────────┐
 │ Dr Accounts Receivable  10,000   │  │ Dr Cash/Bank            10,000  │
 │    Cr Sales Income      10,000   │  │    Cr Accounts Receivable 10,000│
 └─ SUM(debit) = SUM(credit) ✔ ─────┘  └─ Assets = Liabilities + Equity ✔┘
 Reports = SUM(lines) by account type/period: trial balance · P&L · balance sheet
 Posted entry IMMUTABLE → fix by REVERSAL entry (mirror Dr/Cr), never edit/delete. Period lock after closing.
 Invariant Dr=Cr per entry: validate in posting transaction / deferred trigger (plain CHECK can't see other rows).
 ref_type/ref_id → source document ('invoice', 55).  🔴 signed-amount-only = single-entry in disguise.
 🟡 Simple shop due-tracking may skip full accounting — say explicitly it lives elsewhere (export), don't fake it.
```
🔵 *"Every journal entry's debits equal its credits across typed accounts; posted entries are immutable, corrections are reversals."*

## 6️⃣ 👥 HR / payroll — attendance register + snapshot payslip
```
 departments 1─<N employees (manager_id self-FK, employee_code UNIQUE, status CHECK, joined/left dates)
 attendance: UNIQUE(employee_id, work_date) ← double-tap check-in can't duplicate; biometric punches separate
             attendance_punches(employee, punched_at, device) → daily rollup summary
 leave_types + leave_requests → approval history (§7), approver ≠ submitter
 salary_structures: EFFECTIVE-DATED rows (employee, effective_from, basic/house/medical/transport)
             🔴 one employees.salary overwritten → June increment rewrites April payslips ☠️
 payroll_runs (year,month UNIQUE; draft→approved→paid) 1─<N payslips (run+employee UNIQUE)
             payslips SNAPSHOT gross/deduction/net CHECK(net=gross−deduction) + payslip_items lines
             paid run immutable → correction = adjustment in next run. History never rewrites itself.
```
🔵 *"Payroll is a monthly run of snapshot payslips; salary structures are effective-dated so history never rewrites itself."*

## 7️⃣ ✅ Approval + audit + soft delete — archive vault
```
APPROVAL: document status + current_step  +  approval_history (append-only chain)
  submitted → approved(step1 manager) → rejected/returned → approved(step2 finance)  who/when/comment each
  guarded transition: UPDATE … WHERE id=? AND status='pending' AND current_step=?  (0 rows = already acted)
  🔴 approved_by/at columns overwritten each step = chain lost. 🔴 self-approval on money docs.
  generic (entity_type,entity_id) flexible, no FK │ per-entity table stricter — choose consciously.
AUDIT: audit_logs(actor, action, entity_type/id, old_values JSONB, new_values JSONB, ip, created_at) append-only
  ✔ SAME transaction as change (crash between = change without audit ☠️) · app-level knows context / triggers catch all
  🔴 passwords/secrets in old/new · audit every read (volume) · app role gets NO update/delete on audit
SOFT DELETE: deleted_at TIMESTAMPTZ; queries filter IS NULL (ORM global scope); partial UNIQUE(email) WHERE deleted_at IS NULL
  🟢 master data (customers/products/users): hide + retain history, old invoice prints still join ✔
  🔴 ledger/audit/journal: NEVER soft-delete — append-only, reversals.  🟡 status='archived' clearer when inactive is the meaning.
  Costs: every query/index remembers filter · tables grow · privacy erasure needs true-delete/anonymize path.
```
🔵 *"Workflow is status plus append-only approval history; guarded updates make double-approval impossible."*
🔵 *"Audit is append-only with actor, action, entity, old/new JSONB — same transaction as the change."*
🔵 *"Soft delete hides master data preserving history, with partial uniques so emails can be reused."*

## 8️⃣ 🏢 Multi-tenancy — tenant floors (data must NEVER mix)
```
SHARED SCHEMA + tenant_id          SCHEMA-PER-TENANT            DATABASE-PER-TENANT
┌─────────────────────────┐       ┌────────────────────┐       ┌─────┐ ┌─────┐ ┌─────┐
│ one table set,          │       │ one DB, namespace  │       │ DB A│ │ DB B│ │ DB C│
│ every row: tenant_id=42 │       │ per tenant, tables │       │own  │ │own  │ │own  │
│ 1 migration, cheap ✔    │       │ duplicated ×N      │       │bkup │ │bkup │ │bkup │
│ isolation = app + RLS   │       │ migrations ×N 🐌   │       │isol.│ │isol.│ │isol.│
│ noisy neighbour 🐘      │       │ both pains often   │       │cost │ │cost │ │cost │
└─────────────────────────┘       └────────────────────┘       └─────┘ └─────┘ └─────┘
 many small tenants → SHARED ✔     middle, beware               few large/regulated → DB ✔
 Hybrid evolution: shared for small + dedicated DB for enterprise, same codebase, tenant→connection routing.
```
### 🔐 Shared-schema rules + RLS safety net
```
tenant_id NOT NULL on EVERY tenant-owned table, LEADS keys/uniques/indexes:
  PK (tenant_id, id) │ UNIQUE(tenant_id, email) 🔴 global UNIQUE(email) blocks tenant #2 │ INDEX(tenant_id,status,created_at)
composite FK: orders(tenant_id, customer_id) → customers(tenant_id, id)  = cross-tenant reference IMPOSSIBLE
tenant from AUTH token/session 🔴 NEVER request body/query param (attacker edits it)
global tables (countries, currencies): no tenant_id — name them explicitly.
RLS: ENABLE + FORCE row security; policy USING/WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint)
  per txn: SET LOCAL app.tenant_id='42'  🔴 plain SET behind PgBouncer leaks to next pooled request ☠️
  app role: no BYPASSRLS/superuser (owner bypasses silently without FORCE). RLS + app scoping = belt + suspenders.
  cross-tenant admin path: separate role/policy, heavily audited. Test: as tenant A read B's ids → empty/404.
Ops: statement timeouts, rate limits, report replica (noisy neighbour) · per-tenant export tooling TESTED before needed
  (shared restore = row extraction, slow/fiddly — don't promise point-in-time per tenant) · offboard: export→disable→purge+audit.
```
🔵 *"Many small tenants: shared schema + tenant_id + RLS; few large/regulated: database-per-tenant."*
🔵 *"Tenant_id leads keys, uniques, indexes; composite FKs make cross-tenant references impossible; tenant comes from auth."*
🔵 *"RLS enforces isolation in the database, so a forgotten WHERE can't leak data."*

## 9️⃣ 🏗️ Safe migrations — renovate while office is open
```
EXPAND ──────────► MIGRATE/BACKFILL ──────────► CONTRACT
add mobile (nullable)  dual-write phone+mobile,   read mobile only,
old code ignores it    backfill batches of 5k     DROP phone later deploy
🔴 ALTER RENAME in one deploy → old instances query old name → 500s 💥
Rule: old + new app versions BOTH work at every moment. Rename/type-change/NOT NULL/drop = expand–contract.
NOT NULL safely: add nullable → backfill → CHECK NOT VALID → VALIDATE → SET NOT NULL (no long lock/scan)
INDEX on big table: CREATE INDEX CONCURRENTLY (no write block; not in txn; failure leaves INVALID → drop, retry)
FK on big table: ADD … NOT VALID → VALIDATE CONSTRAINT.  lock_timeout set → fail fast, don't queue-block everyone.
🔴 backfill millions in ONE update = giant txn, locks, replication lag. Batch it. Always rollback plan + watch pg_stat_activity.
```
### 🧩 JSONB vs columns · attachments · EAV · scale exits
| Choice | 🟣 Scene | Rule |
|---|---|---|
| Columns | 📜 Printed deed fields | Known + queried + constrained attributes |
| JSONB (+GIN) | 📎 Sticky notes on deed | Variable/sparse (variant traits, payloads, settings); promote hot keys to columns; 🔴 JSONB-for-everything loses FK/types/reporting |
| Attachments | 🗄️ File in godown, slip in registry | Object storage holds file; row = path/mime/size/owner/uploader; signed URLs; 🔴 BLOB in txn DB bloats backup/replication; polymorphic owner = no FK → cleanup jobs |
| EAV | 🧩 One row per attribute | Last resort: filters become 6-way self-join hell |
| Partitioning | 📚 Deed books by month | Huge append-only (audit/movements/orders), prune by key, detach old; PK/unique include partition key; 🔴 early/wrong key = overhead |
| Read replica | 📖 Reading-room copy | Reports/reads; lag → read-your-own-write hits primary |
| Archiving | 🏚️ Cold deeds to storage | Detach/archive cold partitions when volume justifies |

🔵 *"Zero-downtime change is expand, backfill with dual-write, then contract."*
🔵 *"Large tables: concurrent indexes, separate constraint validation, batched backfills, lock timeout."*
🔵 *"Known attributes get columns, variable ones JSONB+GIN, files in object storage, EAV is a last resort."*

## 🎯 Design drills — 5 deeds to redraw from memory (30 min, aloud)
| Drill | Must show |
|---|---|
| 1 ERP inventory+sales | Patterns first · ledger+balance same-txn · order/invoice/payment+allocations · RBAC codes+branch scope · NUMERIC · `(branch,status,created_at)` + FK indexes · atomic decrement+CHECK · audit/approval · soft-delete partial uniques |
| 2 Multi-tenant SaaS | Shared justified · tenant_id leads PK/unique/index · composite FK · auth tenant · RLS FORCE+SET LOCAL+NOBYPASSRLS · per-tenant email · export/purge · audited admin path |
| 3 HR+payroll 500 staff | Manager self-FK · punches vs UNIQUE(employee,day) · approval approver≠submitter · effective-dated salary · run lifecycle + snapshot payslips · paid immutable |
| 4 Accounting | Account types+tree · Dr XOR Cr CHECK · Dr=Cr in posting txn/trigger · immutable+reversal · ref to source · trial balance GROUP BY · period lock |
| 5 Booking, no double-book | Overlap rule · exclusion constraint `EXCLUDE USING gist (resource WITH =, during WITH &&) WHERE status<>'cancelled'` or locking alternative · lifecycle+history · idempotency key · `(resource, start_at)` index |

## 🔴 TRAP WALL — red stamps in the registry
| # | ☠️ Trap | ✔ Antidote |
|---|---|---|
| 1 | Comma-separated ids | Junction table |
| 2 | Float money / bare DECIMAL | NUMERIC(12,2) / paisa BIGINT |
| 3 | MAX(no)+1 numbering | Counter row / sequence |
| 4 | Boolean status soup | One status + CHECK + history |
| 5 | Editable paid_amount, no payment rows | Payments + allocations, derive due |
| 6 | Stock quantity column only | Ledger + cached balance |
| 7 | Salary overwritten | Effective-dated + snapshot payslips |
| 8 | Global UNIQUE(email) multi-tenant | UNIQUE(tenant_id, email) |
| 9 | Tenant id from request body | Auth + RLS |
| 10 | Rename column one deploy | Expand–contract |
| 11 | Plain CREATE INDEX huge table | CONCURRENTLY + lock_timeout |
| 12 | Soft-delete journal/audit | Append-only + reversals |
| 13 | Check role names in code | Permission codes, server-side |
| 14 | Branch-filter lists, not detail | Scope everywhere, 404 outside |
| 15 | JSONB for everything | Columns known/queried/constrained |
| 16 | qty on order/product; ENUM status; local-time strings | qty on junction; TEXT+CHECK; TIMESTAMPTZ UTC |

## 🔵 INTERVIEW LINES — say aloud, walking the office
1. *"Access patterns first: top reads/writes, frequency, latency — then entities, keys, indexes."*
2. *"Each entity: identity, lifecycle, legal transitions — encoded as constraints."*
3. *"Many-to-many is a junction table; quantity lives on the junction."*
4. *"Constraints make invalid states impossible under concurrency where app checks race."*
5. *"Money NUMERIC, never float; instants timestamptz UTC, calendar facts DATE, reports in Asia/Dhaka."*
6. *"Users→roles→permissions; code checks permission codes server-side, scoped per branch."*
7. *"Inventory: append-only ledger + cached balance, same transaction."*
8. *"Order intent, invoice receivable, payment cash, allocations connect them; due is derived."*
9. *"Double-entry Dr=Cr, posted immutable, corrections are reversals."*
10. *"Snapshot payslips, effective-dated salary — history never rewrites itself."*
11. *"Approval history append-only; audit old/new JSONB in the same transaction; soft-delete master data only."*
12. *"Shared schema + tenant_id + composite FKs + RLS for many small tenants; DB-per-tenant for few large/regulated."*
13. *"Expand, dual-write backfill in batches, contract; concurrent indexes with lock timeout."*

## ⏱️ 60-SECOND RECALL DRILL — close eyes, walk the registry
```
0–10s  ENQUIRY→SEAL: chant Ask-Name-Link-Seal-Index-Archive-Renovate. ER map: 1:N FK many side,
       N:N junction, qty on link. Money NUMERIC, time TIMESTAMPTZ/DATE, status TEXT+CHECK.
10–25s PASS COUNTER + KHATA: users→roles→permission codes, branch scope 404. Ledger+balance
       same txn, compensating corrections. Order/invoice/payment/allocations, due derived.
25–40s BALANCED KHATA + PAYROLL: Dr=Cr, reversal not edit, period lock. Effective-dated salary,
       snapshot payslip, UNIQUE(employee,day). Approval chain, audit same-txn, soft-delete partial unique.
40–55s TENANT FLOORS: shared/schema/DB picture. tenant_id leads, composite FK, auth not body,
       RLS FORCE + SET LOCAL (PgBouncer leak!). Noisy neighbour + export path.
55–60s RENOVATION: expand→dual-write batch→contract; CONCURRENTLY + lock_timeout. Open eyes, say 3 🔵 lines.
```
🏠 Next rooms: SQL = Kitchen · Laravel = Restaurant Brigade · Node = Cha Stall · React = Theatre Stage · API/Auth = Embassy Gate
