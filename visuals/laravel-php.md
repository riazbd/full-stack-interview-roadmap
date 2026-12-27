# 🍳 Laravel + PHP — Visual Memory Sheet
### 🏠 Memory Palace: **Restaurant Kitchen Brigade** — one order enters, a whole brigade serves it, nothing is remembered between orders.

> 🟣 metaphor scene | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 memory-palace room

---

## 👁️ ONE GLANCE — see this, remember everything

```
┌──────────────────────────────────────────────────────────────────────┐
│  ORDER IN ─▶ DOOR ─▶ SECURITY ─▶ WAITER'S NOTE ─▶ CHEF ─▶ STORE    │
│  Request    public/  Middleware  Route+Binding   Controller Eloquent│
│     │           │         │            │              │         │    │
│     └───────────┴─────────┴────────────┴──────────────┴─────────┘    │
│                     RESPONSE OUT  (HTML / JSON / 200·404·422)         │
│                                                                      │
│  SHELF = Container   RECIPE BOOK = Providers   TICKET RAIL = Queue   │
│  FRIDGE = Cache      GATEKEEPER = Policy       TASTE-CHECK = FormReq │
│  WAITER→BAZAAR ×100 = N+1 🔴        WAITER→BAZAAR ×2 = eager load 🟢 │
│  PHP = shared-nothing: kitchen wiped clean after EVERY order        │
└──────────────────────────────────────────────────────────────────────┘
```

**The whole story in 1 breath:** door → security → note → chef → store → plate out. Everything else is a station in this kitchen.

---

## 🎬 HERO DIAGRAM — the brigade at work

```mermaid
flowchart LR
    A["🌐 Customer order<br/>Request"] --> B["🚪 Door<br/>public/index.php"]
    B --> C["🛡️ Security guard<br/>Middleware"]
    C --> D["📝 Waiter note<br/>Route + Binding"]
    D --> E["👨‍🍳 Chef<br/>Controller"]
    E --> F["🗄️ Store room<br/>Eloquent / DB"]
    F --> G["🍽️ Plate out<br/>Response"]
    E -.-> H["🧺 Shelf<br/>Container / DI"]
    E -.-> I["🎟️ Ticket rail<br/>Queue"]
    E -.-> J["🧊 Fridge<br/>Cache"]
    C -.-> K["🔐 Gatekeeper<br/>Policy / Gate"]
```

---

## 🟣 EVERY CONCEPT = ONE BANGLADESHI SCENE

| # | Concept | 🟣 Scene — picture it | ⚙️ Technical truth inside the scene |
|---|---------|----------------------|-------------------------------------|
| 1 | **Request lifecycle** | Customer walks into a Dhaka restaurant, order travels door→chef→plate | `public/index.php` → bootstrap → HTTP Kernel → middleware → router → controller → response |
| 2 | **Service container** | Kitchen shelf: shout "masala!" — shelf hands the right jar, already mixed | DI container resolves dependencies; you ask for an interface, it builds the object graph |
| 3 | **bind vs singleton** | bind = fresh cha cup every time ☕ · singleton = one big kettle for all 🫖 · scoped = one kettle per table | bind=new each resolve · singleton=one per app · scoped=one per request (Octane-safe) |
| 4 | **Service providers** | Morning setup: `register()` = stock the shelves · `boot()` = light the stove, open doors | register binds into container (no other services yet!) · boot runs after all registered |
| 5 | **Middleware** | Security guard + hand-wash + token check at the door, in a line | Onion layers around request; can stop early (401/403/419) or pass `$next($request)` |
| 6 | **Routing + model binding** | Waiter reads table no. from the note and brings that exact customer file | `{order}` → Order model auto-fetched; missing = 404 before controller runs |
| 7 | **Scoped binding** | "Table 5's order 9" — order must belong to table 5, else "not found" | Nested binding checks parent ownership → 404, stops ID-swapping attacks |
| 8 | **Eloquent relationships** | Family tree at a wedding: baba→many children, child→one baba, cousins via a matchmaker list | hasMany / belongsTo / belongsToMany (pivot = matchmaker's list) / morph = one photo album, many owners |
| 9 | **N+1** | Waiter runs to Karwan Bazar separately for each of 100 onions 🧅×100 | 1 query for list + N queries in loop = death by round-trips |
| 10 | **Eager loading `with()`** | One bazaar trip with a full list 🛒 | 2 queries total: parents, then children `WHERE id IN (...)` |
| 11 | **Query builder vs Eloquent vs raw** | QB = measuring cup · Eloquent = full recipe · raw SQL = bare hands on the tawa | QB fast+plain rows · Eloquent models+relations · raw for exotic SQL, bind params always |
| 12 | **Mass assignment** | Customer writes his own bill and adds "discount: 100%, is_admin: yes" 🧾 | `$request->all()` into `create()` lets attacker set any column → `$fillable` whitelist |
| 13 | **Migrations** | Renovating the kitchen while customers eat — add new counter first, remove old last | Expand → backfill → contract; never edit a migration that already ran in prod |
| 14 | **Queues** | Ticket rail above the pass 🎟️: chef pins "biryani for table 5", cooks when free | `ShouldQueue` job → worker picks it; response returns instantly |
| 15 | **Idempotent job** | Ticket read twice must not cook (and charge) twice | At-least-once delivery ⇒ check "already done?" before acting |
| 16 | **Cache** | Fridge next to stove: yesterday's stock, labelled with expiry time 🧊 | Cache-aside: check fridge → miss → cook from DB → store with TTL |
| 17 | **Cache stampede** | Fridge empty at lunch rush, 500 cooks all run to bazaar at once 🏃🏃🏃 | Lock / jitter TTL / stale-while-revalidate so only one rebuilds |
| 18 | **Policies vs Gates** | Policy = "only the order's owner may cancel it" (per-dish rule) · Gate = "staff only beyond this door" (general rule) | Policy = model-bound abilities · Gate = standalone closure checks |
| 19 | **FormRequest** | Taste-checker at the pass: rejects salty dish before it reaches customer | `authorize()` + `rules()` + `$request->validated()` — controller only sees clean data |
| 20 | **Events / listeners** | Bell rings 🔔 "order ready!" — waiter, cashier, delivery boy each react their own way | Decouple side effects; core transaction must NOT depend on a listener |
| 21 | **Testing + fakes** | Rehearsal dinner with plastic food 🍽️ — `Mail::fake()`, `Queue::fake()` | Feature tests hit real routes; fakes assert "would have sent" without sending |
| 22 | **Factories** | Cookie cutter 🍪 stamping 50 test customers in one second | `User::factory()->count(50)->create()` — realistic test data, no manual seeding |
| 23 | **PHP 8 types** | Labelled jars: salt jar can never hold sugar | `declare(strict_types=1)`, union types, `readonly`, enums, constructor promotion, `match`, `never` |
| 24 | **Enum** | Fixed menu: SMALL / MEDIUM / LARGE — no "extra-huge-ish" inventing | Backed enum = closed set of values, type-safe status fields |
| 25 | **Composer + PSR-4** | Supplier ledger 📒: `composer.json` = shopping list, `composer.lock` = exact receipt | PSR-4 maps namespace→folder; lock file pins exact versions for every machine |
| 26 | **Opcache** | Recipe memorised 🧠 instead of re-reading the book for every order | Compiled PHP bytecode cached in memory; deploy = reload to pick up new code |
| 27 | **PHP-FPM shared-nothing** | Kitchen wiped spotless after every single order 🧽 | Each request = fresh process state; no memory leak across requests (unlike Node!) |
| 28 | **Octane** | Same kitchen, never wiped — fast, but yesterday's onion smell lingers ⚠️ | Long-lived workers: singleton state leaks between requests → use `scoped` |

---

## 🗺️ ASCII 1 — Request lifecycle journey (where each error is born)

```
 🌐 BROWSER          🚪 DOOR           🛡️ GUARDS          📝 WAITER         👨‍🍳 CHEF          🗄️ STORE
 GET /orders/5 ──▶ public/      ──▶ Middleware     ──▶ Route match  ──▶ Controller  ──▶ Eloquent
                   index.php       auth · CSRF         {order}=5        FormRequest     SQL query
                   bootstrap       throttle            binding→Model    Policy check
                                        │                   │               │               │
                                   401 no login        404 no such     403 not yours   200 ✅ plate
                                   419 CSRF fail       order           422 bad input   JSON/HTML
                                   429 too fast
 ◀────────────────────────────  RESPONSE travels back through guards (onion, reverse)  ────────────
```

🔢 **Status-code hook — "4 doors, 4 guards":** `401` who are you? · `403` I know you, NO · `404` doesn't exist · `419` CSRF token stale · `422` form invalid · `429` slow down.

🟡 Binding ≠ authorization: waiter found the file (404 solved) — gatekeeper still checks it's YOUR file (403).

---

## 🧺 ASCII 2 — Container = kitchen shelf

```
        ┌─────────────────────  CONTAINER (the shelf)  ─────────────────────┐
        │                                                                    │
        │   bind ──────▶ ☕ ☕ ☕    fresh cup EVERY resolve                  │
        │   singleton ─▶ 🫖         ONE kettle, whole app lifetime           │
        │   scoped ────▶ 🫖|🫖|🫖   one kettle PER REQUEST (Octane-safe)    │
        │   instance ──▶ 🍶         "use THIS exact jar I hand you"          │
        │                                                                    │
        │   Controller asks:  __construct(PaymentGateway $pay)               │
        │   Shelf reads type-hint ─▶ builds StripeGateway + its deps too     │
        │   (auto-wiring: shelf assembles the whole tray, recursively)       │
        └────────────────────────────────────────────────────────────────────┘
   🟢 Bind interface→implementation in a provider = swap Stripe↔bKash without touching chefs.
   🔴 `new PaymentGateway()` inside controller = chef growing his own onions. Untestable.
```

---

## 🧅 ASCII 3 — N+1: waiter to bazaar 100 times

```
 🔴 N+1 (101 queries)                     🟢 EAGER LOAD (2 queries)
 ─────────────────────                    ──────────────────────────
 Order::all()          ─▶ query 1         Order::with('items')->get()
   └ foreach order:                          ├─▶ query 1: SELECT * FROM orders
       $order->items ─▶ query 2                └─▶ query 2: SELECT * FROM items
       $order->items ─▶ query 3                          WHERE order_id IN (1,2,…,100)
       ... ×100 trips 🧅🏃
       $order->items ─▶ query 101         Waiter: ONE trip, full list 🛒 ✅

   100 orders = 101 queries ≈ 101 × network round-trip = page crawls 🐌
   Fix kit:  with() · withCount() (count without loading) · loadMissing()
   Guard:    Model::preventLazyLoading() in dev → lazy load EXPLODES loudly 💥 (good!)
   Cousin:   property $order->items (cached) vs method $order->items() (fresh query each call)
```

---

## 🎟️ ASCII 4 — Queue ticket rail

```
  Customer ──▶ Controller ──▶ pin ticket ──▶ ┌─🎟️─🎟️─🎟️─🎟️─🎟️─┐ ──▶ 👨‍🍳 Worker cooks
     ▲            │  "email receipt"          │  ticket rail  │      (separate process)
     │            ▼                           └───────────────┘            │
     └── 200 OK instantly ⚡              Redis / DB / SQS          fail? ──▶ retry + backoff
        (doesn't wait for email)          Horizon = rail camera 📹   5s→30s→2m (exponential)
                                                                          still fail ──▶ failed_jobs 🗑️

   🔢 GOLDEN RULE:  retry_after  >  job timeout     (else ticket re-cooked while still cooking!)
   🟡 afterCommit: pin ticket only AFTER DB transaction commits — else worker reads unborn row.
   🟡 Deploy: queue:restart — old workers hold OLD recipes in memory until restarted.
   🔵 "Queues give at-least-once delivery, so every job I write is idempotent."
```

---

## 👨‍👩‍👧 ASCII 5 — Eloquent family tree (relationships at a glance)

```
   hasMany ──────────▶  👨 Baba ──▶ 👦 👧 👶        one → many      (FK on child)
   belongsTo ────────▶  👦 Child ──▶ 👨 Baba       many → one      (FK on me)
   belongsToMany ────▶  🧑‍🎓 Students ⇄ 📚 Courses  many ⇄ many    (pivot = matchmaker's list 📋)
   hasOne ───────────▶  🧑 Person ──▶ 🪪 NID card  one → one
   morphMany ────────▶  💬 Comment ──▶ 📝 Post OR 🎬 Video   one table, many owner types
   hasManyThrough ───▶  🌍 Country ──▶ 🏙️ City ──▶ 👥 People  grandparent → grandchildren

   🟡 Pivot extras (quantity, price) live ON the matchmaker's list: ->withPivot('qty')
   🟡 Morph cost: no real foreign key — DB can't guard orphans; app must clean up.
   🔴 Deleting parent without cascade/soft-delete plan = orphan children roaming free.
```

## 🌉 ASCII 6 — Migration expand-contract (renovate while open)

```
   STEP 1 EXPAND          STEP 2 BACKFILL           STEP 3 CONTRACT
   add new column    ──▶  copy old → new       ──▶  drop old column
   (nullable)             dual-write in code        (later deploy!)
   old code ✅ works      both codes ✅ work         new code ✅ only
        └──────────── deploy window: old + new app versions coexist ───────────┘

   🔴 Rename column in one migration = old code crashes mid-deploy.
   🔵 "Every production migration must survive old and new code running together."
```

## 🧊 ASCII 7 — Cache fridge (cache-aside + stampede)

```
   Request ──▶ 🧊 Fridge hit? ──YES──▶ serve instantly ⚡
                  │ NO (miss)
                  ▼
              🗄️ Cook from DB ──▶ store in fridge + expiry label (TTL) ──▶ serve
                  │
   🔴 Stampede: fridge empty at rush, 500 cooks hit DB together 💥
   🟢 Cure: lock (one cook rebuilds) · jitter TTL (expiries spread out) ·
            stale-while-revalidate (serve old, refresh quietly behind)
   🟡 Key design: "orders:user:5:page:2" — namespaced, versionable, forgettable on write.
```

---

## 🔢 NUMBER HOOKS — numbers that stick

| 🔢 Hook | Meaning |
|---------|---------|
| **101 vs 2** | N+1 queries for 100 rows vs eager-loaded. The interview's favourite arithmetic |
| **401·403·404·419·422·429** | who? · no! · where? · CSRF · invalid · slow down |
| **retry_after > timeout** | the one inequality that prevents double-cooked jobs |
| **register → boot** | 2 phases: stock shelves first, THEN light stove (boot may use others' bindings) |
| **expand → backfill → contract** | 3-step safe migration; old+new code both work mid-deploy |
| **PSR-4** | namespace = folder path; `App\Models\Order` → `app/Models/Order.php` |
| **1 request = 1 wipe** | FPM shared-nothing; Octane breaks this → scoped bindings |

**Mnemonic — lifecycle:** **"Door Guards Waiter Chef Store Plate"** = index → middleware → route → controller → Eloquent → response.
**Mnemonic — providers:** **"Register stocks, Boot cooks."**
**Mnemonic — mass assignment:** **"Never let the customer write the bill"** = never `create($request->all())`.

---

## 🔴 TRAPS — where candidates fall

- 🔴 `create($request->all())` → attacker sends `is_admin=1`. Fix: `$fillable` + `validated()` only.
- 🔴 Editing a migration already run in prod → environments drift. New migration, always.
- 🔴 `migrate:fresh` / blind rollback in prod → data gone. Expand-contract instead.
- 🔴 Logic in `register()` that uses another service → not booted yet. Bindings only.
- 🔴 Singleton holding per-user state under Octane → user A's data served to user B 😱.
- 🔴 Hiding a button in UI = "security" → API still open. Policy on the server, always.
- 🔴 List endpoint without policy scoping → `Order::all()` leaks everyone's orders. Scope the query.
- 🔴 Event listener doing core work (payment!) → listener fails silently, money lost. Core = direct call in transaction.
- 🔴 Cache with no invalidation plan → stale price forever. TTL + explicit forget on write.
- 🔴 `composer update` in prod / no lock file → different versions per machine. `composer install --no-dev --optimize-autoloader`.
- 🔴 Forgetting `queue:restart` after deploy → workers run old code for hours.
- 🔴 `$order->items()` in a loop (method = new query) when property was already loaded.

## 🟢 USE WHEN — fast decisions

- 🟢 **Eloquent** default · **Query builder** for reports/joins/aggregates · **Raw** only exotic SQL, always bound params.
- 🟢 **Policy** when rule is about a model ("own order?") · **Gate** for model-less ("admin area?").
- 🟢 **Queue** anything slow/non-urgent: email, PDF, image resize, webhook. Never queue what user waits on.
- 🟢 **FormRequest** when validation >2 rules or reused; controller stays a thin chef.
- 🟢 **Morph relation** when many types share one table (comments on posts AND videos) — 🟡 cost: no FK integrity.

---

## 🔵 INTERVIEW LINES — say these verbatim

- 🔵 "A request enters `public/index.php`, passes middleware, routing with model binding, then the controller — and I can tell you exactly where 401, 403, 404, 419 and 422 are raised."
- 🔵 "The container is dependency injection: I type-hint an interface, a provider binds the implementation, and tests swap in a fake."
- 🔵 "N+1 is one query plus one per row; eager loading collapses it to two, and `preventLazyLoading` catches regressions in development."
- 🔵 "Mass assignment is a security boundary — whitelist with `$fillable` and only ever pass `validated()` data."
- 🔵 "Production schema changes are expand, backfill, contract — old and new code must both survive the deploy."
- 🔵 "Queues are at-least-once, so jobs are idempotent, with backoff, `retry_after` above timeout, and dispatch after commit."
- 🔵 "Authorization lives in policies on the server; hiding UI is cosmetics, not security."
- 🔵 "PHP-FPM is shared-nothing per request; under Octane I switch request state to scoped bindings."

---

## ⏱️ 60-SECOND RECALL DRILL — walk the kitchen 🚶

```
 0s  🚪 DOOR      "index.php → bootstrap"            say the 6-word chain aloud
10s  🛡️ GUARDS    name 401·403·404·419·422·429 + which guard raises each
20s  🧺 SHELF     bind☕ singleton🫖 scoped🫖|🫖 + "Register stocks, Boot cooks"
30s  🧅 BAZAAR    101 vs 2 queries; with() + preventLazyLoading
40s  🎟️ RAIL      at-least-once → idempotent; retry_after > timeout; afterCommit
50s  🧊+🔐+🧾    fridge stampede · policy vs gate · never let customer write the bill
60s  🧽 WIPE      FPM shared-nothing vs Octane leak — DONE, plate out 🍽️
```

**Pass =** you pictured every station without reading a paragraph. Stuck at a station? That station is today's revision. 🔁
