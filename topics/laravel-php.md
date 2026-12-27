# Laravel + PHP — Masterclass: Zero to Senior Interview

⬅ [README](../README.md) · [Visual poster](../visuals/laravel-php.md) · [Glossary](../glossary-bangla.md) · Prev: [Schema design](schema-design.md) · Next: [Node + TypeScript](node-typescript.md) ➡

**Contents**

- [Map — learning order](#map--learning-order)
- [Drills (do first, then check)](#drills-do-first-then-check)
- [Exit checklist — Laravel/PHP](#exit-checklist--laravelphp)


> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/laravel-php.md) · 🏠 Memory palace room: **Restaurant Kitchen Brigade** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["Request lifecycle"] --> B["Eloquent without N+1"] --> C["Queues and cache"] --> D["Say the interview line"]
```


> For: 5+ years full-stack (TypeScript/Node/Laravel/React/PostgreSQL/MySQL), Dhaka + remote.
> Short sentences, plain English. Jargon is defined at first use.
> How to use: read in order. Say the **Interview line** out loud. Do the drills without looking, then check answers. Tick the exit checklist honestly.

**Words used in this file**
- **Framework:** ready-made structure + tools so you do not build routing, auth, DB access from zero.
- **Request:** one HTTP call from browser/app to server (e.g. `GET /orders/5`).
- **Response:** server's answer (HTML, JSON, status code like 200/404).
- **Dependency:** something a class needs to work (e.g. a payment service).
- **DI (Dependency Injection):** giving a class its dependencies from outside, instead of the class creating them itself.
- **ORM:** Object-Relational Mapper. You work with PHP objects; it writes SQL for you. Laravel's ORM = **Eloquent**.
- **Migration:** a version-controlled PHP file that changes DB structure (create table, add column).

---

## Map — learning order

> 🇧🇩 **সহজ বাংলায়:** ক্রমটা হলো: request কীভাবে ঢোকে, container কীভাবে জিনিস বানায়, তারপর Eloquent, queue, cache, নিরাপত্তা। আগেরটা না বুঝে পরেরটায় গেলে মুখস্থ বিদ্যা হবে, interview-তে ধরা পড়বে।

1. Request lifecycle → 2. Service container / DI → 3. Providers → 4. Middleware → 5. Routing + model binding → 6. Eloquent relationships → 7. N+1 → 8. Query builder vs Eloquent → 9. Mass assignment → 10. Migrations in production → 11. Queues → 12. Cache → 13. Policies/gates → 14. FormRequest validation → 15. Events → 16. Testing/fakes → 17. PHP 8 types → 18. Composer → 19. Opcache/FPM → Drills → Exit checklist

---

### Q: What is the Laravel request lifecycle? Walk me through one request.

> 🇧🇩 **সহজ বাংলায়:** Browser থেকে request এসে public/index.php দিয়ে ঢোকে, middleware-এর স্তর পার হয়ে router ঠিক করে কোন controller চলবে, controller উত্তর বানায়, সেই উত্তর আবার middleware হয়ে ফিরে যায়। 401, 403, 404, 419, 422 কোথায় ঘটে জানলে ভুল খোঁজা সহজ হয়।

**What (ki):** The fixed path every request travels: `public/index.php` → bootstrap app → HTTP kernel → middleware → router → controller → response → middleware back out → send to browser.
**Why (keno):** When something breaks (401, 419, 500, slow page), you must know *where* it broke. Interviewers use this to check if you only wrote controllers or understand the framework.
**How (kivabe):**
```text
Browser → public/index.php (only public entry point)
  → bootstrap/app.php (creates Application = service container)
  → Kernel handles request
  → Global middleware (e.g. TrimStrings, TrustProxies)
  → Router matches URL + method to a route
  → Route middleware (auth, throttle, verified...)
  → Controller method (dependencies injected by container)
  → Return response / view / JSON
  → Middleware "after" part runs (reverse order)
  → Response sent; terminate() callbacks run
```
```php
// routes/api.php
Route::get('/orders/{order}', [OrderController::class, 'show'])
    ->middleware('auth:sanctum');

// app/Http/Controllers/OrderController.php
public function show(Order $order): JsonResponse // model binding + DI
{
    return response()->json($order);
}
```
**When / When NOT (kokhon):** Always relevant for debugging. Do NOT put business logic in `index.php` or middleware just because it runs early, early ≠ right place.
**Real-world scenario:** Users get `419 Page Expired` on a form. Lifecycle knowledge tells you: CSRF middleware rejected it before controller ran, so do not debug the controller; check token/session/cookie.
**Interview line:** "Every request enters through `public/index.php`, boots the container, passes global then route middleware, is matched by the router, runs the controller with injected dependencies, and the response travels back out through middleware." (বাংলা মানে: Request index.php দিয়ে ঢুকে middleware, router, controller হয়ে উত্তর আবার middleware দিয়ে ফেরে।)
**Trap:** Saying "request goes to controller first." Also forgetting terminate / response middleware, and not knowing only `public/` should be web-accessible (security: `.env` must never be reachable).

### Q: What is the service container? bind vs singleton vs scoped vs instance?

> 🇧🇩 **সহজ বাংলায়:** Container হলো Laravel-এর কারখানা: class চাইলে তার দরকারি জিনিসপত্র জোগাড় করে বানিয়ে দেয়। bind প্রতিবার নতুন বানায়, singleton একটাই বানিয়ে বারবার দেয়, scoped প্রতি request বা job-এ একটা করে রাখে।

**What (ki):** Laravel's object factory + registry. You tell it "when someone asks for X, give Y", and it builds objects with their dependencies automatically (**auto-wiring** = it reads constructor type-hints and creates them).
**Why (keno):** Loose coupling (classes depend on interfaces, not concrete classes), easy testing (swap real service with fake), one place to configure.
**How (kivabe):**
```php
// In a service provider register()
$this->app->bind(PaymentGateway::class, StripeGateway::class);
// bind: NEW instance every time it is resolved.

$this->app->singleton(ReportCache::class, fn () => new ReportCache());
// singleton: ONE instance for whole request/app life, reused.

$this->app->scoped(TenantContext::class, fn () => new TenantContext());
// scoped: one instance per request/job; reset between requests
// (important in Octane / long-running workers).

$this->app->instance('config.flag', true); // already-built value

// Usage: constructor injection (preferred)
class CheckoutController {
    public function __construct(private PaymentGateway $gateway) {}
}
// Or manual resolve (avoid in business code): app(PaymentGateway::class)
```
**When / When NOT (kokhon):** Bind interfaces to implementations; singleton for stateless expensive services; scoped for per-request state (current tenant/user context). Do NOT singleton a class holding per-user state, in Octane/queue workers it leaks to next user. Do NOT use `app()` everywhere (service locator anti-pattern: hides dependencies).
**Real-world scenario:** Multi-tenant SaaS: `TenantContext` as scoped, so each request/job sees only its own tenant. As singleton it would leak tenant A's data to tenant B under Octane.
**Interview line:** "The container auto-wires constructor dependencies; `bind` makes a new instance, `singleton` reuses one, and `scoped` reuses one per request or job." (বাংলা মানে: Container নিজে dependency জোগাড় করে; bind নতুন, singleton একটাই, scoped প্রতি request-এ একটা।)
**Trap:** "Singleton = faster, use everywhere." Wrong with state. Also binding a class to itself unnecessarily, concrete classes with no interface are auto-wired without any binding.

### Q: Service providers — register() vs boot()? When do you write your own?

> 🇧🇩 **সহজ বাংলায়:** register()-এ শুধু container-এ জিনিস বেঁধে রাখুন, তখনো অন্য service তৈরি নাও থাকতে পারে। boot() চলে সবার register শেষ হওয়ার পর, তাই route, event, gate জাতীয় কাজ ওখানে করুন।

**What (ki):** The central place to register bindings and bootstrap app services. All providers' `register()` run first, then all `boot()`.
**Why (keno):** Order matters: in `register()` other providers may not be ready yet; in `boot()` everything is registered, so you can use other services, add routes/views/events.
**How (kivabe):**
```php
class PaymentServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // ONLY bindings here. Do not use other services yet.
        $this->app->bind(PaymentGateway::class, StripeGateway::class);
    }

    public function boot(): void
    {
        // Safe: routes, view composers, event listeners, policies
        Gate::define('refund-order', fn (User $u, Order $o) => $u->isAdmin());
    }
}
// Laravel 11+: list in bootstrap/providers.php
// Older: config/app.php 'providers' array. Packages: auto-discovery via composer.json.
```
**When / When NOT (kokhon):** Own provider for a module/feature with bindings + boot logic. NOT for random helper functions or one controller's logic. Deferred providers (`DeferrableProvider`) load lazily, only when their service is first needed.
**Real-world scenario:** A billing module provider binds gateway, registers webhook routes, and adds a view composer, app stays modular, can be removed cleanly.
**Interview line:** "`register()` only binds into the container; `boot()` runs after all providers are registered, so that is where I use services and register routes, events, or gates." (বাংলা মানে: register-এ শুধু বাঁধা, boot-এ সবার পরে service ব্যবহার আর route/event/gate।)
**Trap:** Calling `app(SomeService::class)` or DB queries inside `register()`, may fail or slow every request. Also heavy work in `boot()` runs on *every* request including console.

### Q: What is middleware? How do you write and order it?

> 🇧🇩 **সহজ বাংলায়:** Middleware পেঁয়াজের খোসার মতো request-কে ঘিরে থাকে: ঢোকার সময় যাচাই করে আটকে দিতে পারে, বেরোনোর সময় উত্তর বদলাতে পারে। ক্রম ভুল হলে, যেমন login যাচাইয়ের আগেই permission যাচাই, অদ্ভুত ভুল দেখা দেয়।

**What (ki):** Layers around a request, like onion skins. Each can inspect/modify request, pass it inward (`$next($request)`), modify response on way out, or stop it early (return 401).
**Why (keno):** Cross-cutting concerns (auth, throttling, CORS, logging, tenant resolution) in one reusable place, not copied in every controller.
**How (kivabe):**
```php
class EnsureTenantIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $tenant = $request->user()?->tenant;
        if (! $tenant?->is_active) {
            return response()->json(['message' => 'Tenant inactive'], 403);
        }
        $response = $next($request);          // go inward
        $response->headers->set('X-Tenant', $tenant->id); // after part
        return $response;
    }
}
// Apply: ->middleware(['auth:sanctum', EnsureTenantIsActive::class])
// Global vs route group (web/api) vs route: bootstrap/app.php (Laravel 11+)
```
**When / When NOT (kokhon):** Auth, rate limit, locale, tenant, request logging. NOT business rules like "discount calculation", that belongs in service/domain. Order matters: auth before tenant-check before throttle-by-user.
**Real-world scenario:** API returns data for wrong tenant because tenant middleware ran *after* controller cached query, or auth ran after tenant resolution trusting a header. Fix = correct order + never trust client-supplied tenant id without auth check.
**Interview line:** "Middleware wraps the request like an onion — it can reject early, pass inward with `$next`, and modify the response on the way out; order is part of correctness." (বাংলা মানে: Middleware request ঘিরে থাকে, আগেই আটকাতে পারে, উত্তরে বদল আনতে পারে, ক্রমটাই গুরুত্বপূর্ণ।)
**Trap:** Forgetting `return $next($request)`; doing DB-heavy work in global middleware for static/health routes; assuming middleware runs for queue jobs (it does not).

### Q: Routing and route-model binding — implicit vs explicit, scoped bindings?

> 🇧🇩 **সহজ বাংলায়:** URL-এ /orders/5 থাকলে Laravel নিজেই 5 নম্বর order খুঁজে controller-এ দিয়ে দেয়, না পেলে 404। কিন্তু order-টা এই user-এর কিনা সেটা binding দেখে না, policy দিয়ে আলাদা যাচাই করতে হয়।

**What (ki):** Router maps method+URL to code. **Route-model binding** automatically turns `{order}` (an id) into an `Order` model, or 404 if not found.
**Why (keno):** Less boilerplate, consistent 404s, and **scoped binding** prevents IDOR (Insecure Direct Object Reference: user changes id in URL to see another user's record).
**How (kivabe):**
```php
Route::get('/orders/{order}', [OrderController::class, 'show']);
// Implicit: type-hint Order $order → findOrFail by id (or slug if getRouteKeyName)

// Scoped: order must belong to that user, else 404
Route::get('/users/{user}/orders/{order}', [OrderController::class, 'show'])
    ->scopeBindings();

// Custom key:
Route::get('/posts/{post:slug}', ...);

// Explicit (RouteServiceProvider / bootstrap): custom resolution
Route::bind('order', fn ($value) => Order::where('uuid', $value)->firstOrFail());

// Resource routes:
Route::apiResource('orders', OrderController::class); // index/store/show/update/destroy
```
**When / When NOT (kokhon):** Use binding for simple fetch-by-key. NOT when lookup needs complex logic/soft-delete/admin override, then query manually and say why. Binding ≠ authorization: still check policy.
**Real-world scenario:** `GET /invoices/102` belongs to another company. Binding finds it; policy must deny (403/404). With scoped binding under company, it 404s automatically.
**Interview line:** "Implicit binding resolves the model or 404s; scoped binding also enforces the parent relationship, and I still authorize with a policy because binding is not authorization." (বাংলা মানে: Binding model খুঁজে দেয় বা 404 দেয়, কিন্তু অনুমতি policy দিয়েই যাচাই করি।)
**Trap:** Thinking binding checks ownership. It does not. Also route order: `/orders/export` must be defined before `/orders/{order}` or "export" is treated as an id.

### Q: Eloquent relationships — hasMany, belongsTo, belongsToMany, morph, hasManyThrough?

> 🇧🇩 **সহজ বাংলায়:** এক customer-এর অনেক order হলে hasMany, order-এর দিক থেকে belongsTo। দুই দিকেই অনেক হলে belongsToMany আর মাঝে pivot table; morph তখনই, যখন একই table সত্যিই কয়েক রকম জিনিসের সাথে জুড়তে হয়।

**What (ki):** Methods describing how tables relate. Eloquent builds JOIN/WHERE queries from them.
**Why (keno):** Readable code (`$user->orders`), eager loading, constraints (`whereHas`), counts (`withCount`).
**How (kivabe):**
```php
class User extends Model {
    public function orders(): HasMany { return $this->hasMany(Order::class); }
    public function profile(): HasOne { return $this->hasOne(Profile::class); }
    public function roles(): BelongsToMany {
        return $this->belongsToMany(Role::class)->withTimestamps()->withPivot('granted_by');
    }
}
class Order extends Model {
    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function items(): HasMany { return $this->hasMany(OrderItem::class); }
    // Country → User → Order : orders of a country through users
    // (defined on Country) hasManyThrough(Order::class, User::class)
}
// Polymorphic: Comment belongs to Post OR Video (commentable_type + commentable_id)
class Comment extends Model {
    public function commentable(): MorphTo { return $this->morphTo(); }
}
// Queries:
User::with('orders')->whereHas('orders', fn ($q) => $q->where('status','paid'))
    ->withCount('orders')->get();
$user->orders()->create([...]); // sets user_id automatically
$user->roles()->syncWithoutDetaching([$roleId]); // pivot table sync
```
**When / When NOT (kokhon):** Relationships for domain navigation. NOT for heavy reporting joins/aggregates across many tables, query builder/raw SQL with indexes may be clearer and faster. Morph relations: flexible, but no real foreign key constraint possible, use only when truly needed.
**Real-world scenario:** ERP: Company hasMany Branch, Branch hasMany Employee, Employee belongsToMany Project via pivot with `role_on_project`. `withCount` shows branch employee counts in one query.
**Interview line:** "I model hasMany/belongsTo for one-to-many, belongsToMany with a pivot for many-to-many, and morph relations only when one table truly belongs to several types." (বাংলা মানে: এক-থেকে-অনেক hasMany, দুই দিকেই অনেক হলে pivot, morph শুধু সত্যিই দরকার হলে।)
**Trap:** `$user->orders` (property: loads collection, cached) vs `$user->orders()` (method: query builder, fresh query). Calling property in a loop = N+1. Also `sync()` deletes missing pivot rows, destructive if you meant `syncWithoutDetaching()`.

### Q: What is N+1? How do you find and fix it? preventLazyLoading?

> 🇧🇩 **সহজ বাংলায়:** ১০০টা order এনে loop-এ প্রতিটার customer ছুঁলে আরও ১০০টা query চলে, মোট ১০১টা। with('customer') দিয়ে আগেভাগে একসাথে আনলে ২টা query-তেই হয়, আর development-এ preventLazyLoading চালু রাখলে এই ভুল সঙ্গে সঙ্গে ধরা পড়ে।

**What (ki):** 1 query for list + N extra queries (one per row) for a relation. 100 orders → 101 queries.
**Why (keno):** Classic senior filter. Page works in dev with 5 rows, dies in production with 5,000.
**How (kivabe):**
```php
// BAD: lazy loading inside loop
$orders = Order::all();
foreach ($orders as $o) { echo $o->user->name; } // query per order

// GOOD: eager loading = 2 queries total (orders + users WHERE id IN (...))
$orders = Order::with('user')->get();
// Nested + constrained + selected columns:
Order::with(['user:id,name', 'items:id,order_id,total',
             'items' => fn ($q) => $q->where('qty','>',0)])->paginate(50);

// Catch it early (AppServiceProvider boot, local only):
Model::preventLazyLoading(! app()->isProduction());
// Also: DB::listen / Laravel Debugbar / Telescope / query log in tests.
```
**When / When NOT (kokhon):** Eager load relations you will use. Do NOT eager load everything "just in case", big payloads, memory. For counts use `withCount`, existence use `withExists`/`whereHas`, not loading full collections.
**Real-world scenario:** Admin order list 8s. Debugbar shows 1,204 queries. `with(['user','items'])` + pagination → 3 queries, page fast. Same fix in API resource collections.
**Interview line:** "N+1 is one query plus one per row from lazy loading in a loop; I eager load with `with()`, use `withCount` for counts, and enable `preventLazyLoading` outside production to catch it early." (বাংলা মানে: Loop-এ lazy loading-এ query বাড়ে; with() আর withCount দিয়ে সারাই, development-এ আগেই ধরি।)
**Trap:** `with('user:id,name')` forgetting the foreign key on the *other* side (`orders.user_id` must be selected / relation keys must be included) → relation comes back null. Also eager loading then filtering in PHP instead of in query.

### Q: Query builder vs Eloquent vs raw SQL — how do you choose?

> 🇧🇩 **সহজ বাংলায়:** সাধারণ কাজে Eloquent, বড় report বা একসাথে অনেক row বদলাতে query builder, আর database-এর বিশেষ সুবিধা লাগলে বাঁধা মানসহ (bindings) raw SQL। Raw SQL-এ user-এর লেখা সরাসরি বসালেই SQL injection-এর দরজা খুলে যায়।

**What (ki):** Eloquent = models/objects/relationships/events. Query builder (`DB::table()`) = fluent SQL, returns plain objects/arrays. Raw SQL = hand-written string with bindings.
**Why (keno):** Trade-off: readability/domain vs performance/control. Senior = chooses per case, not religion.
**How (kivabe):**
```php
// Eloquent: domain logic, relationships, casts, scopes
Order::paid()->with('user')->latest()->paginate(20);

// Query builder: reports, bulk, joins, aggregates (no model overhead/events)
DB::table('orders')
  ->join('users','users.id','=','orders.user_id')
  ->selectRaw('users.name, SUM(orders.total) as revenue')
  ->where('orders.status','paid')->groupBy('users.name')
  ->orderByDesc('revenue')->limit(10)->get();

// Raw with bindings (NEVER interpolate user input):
DB::select('SELECT * FROM orders WHERE id = ?', [$id]);
```
**When / When NOT (kokhon):** Eloquent default for CRUD/domain. Query builder for reports/bulk update/insert. Raw only for DB-specific features (window functions, CTEs), always with bindings to prevent SQL injection.
**Real-world scenario:** Dashboard revenue-by-month: one query-builder aggregate with index on `(status, created_at)` instead of loading 100k Eloquent models and summing in PHP (memory + time).
**Interview line:** "Eloquent for domain work, query builder for reporting and bulk operations, raw SQL with bindings only when I need database-specific features." (বাংলা মানে: সাধারণ কাজে Eloquent, report-এ query builder, বিশেষ সুবিধায় বাঁধা মানসহ raw SQL।)
**Trap:** String interpolation in raw SQL (`"... WHERE id = $id"`) = injection. Also Eloquent `update()` on model fires events; query-builder mass update does not, behaviour difference matters.

### Q: Mass assignment — fillable vs guarded? Why is it a security topic?

> 🇧🇩 **সহজ বাংলায়:** User form-এ লুকিয়ে is_admin=1 পাঠিয়ে দিলে, আর আপনি পুরো request model-এ ঢেলে দিলে, সে নিজেই admin হয়ে যাবে। তাই $fillable-এ অনুমোদিত column-এর তালিকা রাখুন আর শুধু validated() data পাঠান।

**What (ki):** `Model::create($request->all())` fills many columns at once. `$fillable` = allow-list; `$guarded` = deny-list.
**Why (keno):** Attacker adds `is_admin=1` or `balance=99999` to form data. If mass-assignable, privilege escalation.
**How (kivabe):**
```php
class User extends Model {
    protected $fillable = ['name','email','password']; // is_admin NOT here
    // protected $guarded = ['id','is_admin']; // alternative, riskier
}
User::create($request->validated()); // validated() only, never all()
// Admin-only fields: set explicitly after authorization
$user->is_admin = true; $user->save();
```
**When / When NOT (kokhon):** Always allow-list (`fillable`) + `validated()`. `guarded = []` (allow everything) only in seeders/factories context, never with request data.
**Real-world scenario:** Registration endpoint accepts `role=admin` because model used `$guarded=[]` and controller passed `$request->all()`. Fix: fillable + validated + test that extra fields are ignored.
**Interview line:** "I use a `$fillable` allow-list and only pass `$request->validated()`, so injected fields like `is_admin` can never be mass-assigned." (বাংলা মানে: fillable তালিকা আর শুধু validated() data, তাই লুকানো is_admin ঢুকতে পারে না।)
**Trap:** Believing validation alone protects you while still passing `all()`. Also `forceFill()` bypasses protection, admin code only.


### Q: Migrations — how do you change schema safely in production?

> 🇧🇩 **সহজ বাংলায়:** Production-এ এক লাফে column মুছবেন না: আগে নতুনটা nullable যোগ করুন, data ভরুন, code সরান, পরের deploy-এ পুরনোটা ফেলুন। একবার চলা migration আর বদলাবেন না, নতুন migration লিখুন।

**What (ki):** Migrations are versioned schema changes. Production-safe = deploy code + schema without downtime or data loss, even while old code still runs.
**Why (keno):** Adding NOT NULL column without default, renaming column used by running code, or locking a huge table = outage.
**How (kivabe):**
```php
// Expand → migrate data → contract (3 deploys for risky changes)
// 1) Add nullable column + index (fast, backward compatible)
Schema::table('orders', function (Blueprint $t) {
    $t->string('status_v2')->nullable()->index();
});
// 2) Deploy dual-write in code first, THEN backfill old rows in chunks (job), then read new with fallback
// 3) Later migration: make NOT NULL, drop old column
```
```bash
php artisan migrate --force   # production, in deploy pipeline
php artisan migrate:status
# Never: migrate:fresh / migrate:rollback blindly in production
```
**When / When NOT (kokhon):** Additive changes (new table, nullable column, index) usually safe. Rename/drop/type-change = expand-contract. Index on huge MySQL/Postgres table: use online/concurrent index where supported; schedule low-traffic window.
**Real-world scenario:** Rename `users.name` → `full_name` in one deploy: old running workers still write `name` → errors. Expand-contract: add `full_name`, write both columns, backfill, switch reads, drop `name` in a later release.
**Interview line:** "For production I use expand-migrate-contract: add nullable first, dual-write, backfill in chunks, switch reads, then remove the old column in a later deploy." (বাংলা মানে: আগে nullable যোগ, দুটোতেই লেখা, পুরনো data ভরা, পড়া সরানো, পরের deploy-এ পুরনোটা ফেলা।)
**Trap:** Editing an already-run migration (other environments already applied it, create a new one). Seeding production data inside migration without chunking/idempotency.

### Q: Queues — ShouldQueue, retries, backoff, idempotent jobs, Horizon, queue:restart?

> 🇧🇩 **সহজ বাংলায়:** ধীর কাজ, যেমন email পাঠানো, queue-তে দিয়ে request তাড়াতাড়ি শেষ করুন। Job অন্তত একবার চলবেই, কখনো দুবারও চলতে পারে, তাই একই job দুবার চললেও যেন দুবার টাকা না কাটে সেভাবে বানান; deploy-এর পর worker restart না করলে পুরনো code-ই চলতে থাকে।

**What (ki):** Queue = do slow work later in background worker processes (email, PDF, webhook, image resize) instead of inside HTTP request. **Idempotent** = running twice gives same result as once. **Backoff** = wait longer between retries.
**Why (keno):** Fast responses, survive third-party slowness, retry failures. Queues deliver **at-least-once**, a job can run twice, so idempotency is not optional.
**How (kivabe):**
```php
class SendInvoiceEmail implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
    public int $tries = 5;
    public int $timeout = 60;
    public function backoff(): array { return [10, 30, 60, 300]; } // seconds
    public function __construct(public int $invoiceId) {} // pass ID, not whole model
    public function handle(Mailer $mailer): void {
        $invoice = Invoice::find($this->invoiceId);
        if (! $invoice || $invoice->email_sent_at) return; // narrows the window, NOT fully idempotent
        $mailer->send($invoice);
        $invoice->update(['email_sent_at' => now()]);
        // Crash after send(), or two workers at once, can still send twice. Safer: claim first with one
        // atomic UPDATE ... WHERE email_sent_at IS NULL, or give the mail provider an idempotency key.
    }
    public function failed(Throwable $e): void { /* alert / mark failed */ }
}
SendInvoiceEmail::dispatch($invoice->id)->onQueue('emails')->afterCommit();
```
```text
Config rules: retry_after MUST be > job timeout, else job runs twice in parallel.
Deploy: php artisan queue:restart (workers finish current job, reload new code).
Horizon (Redis): dashboard, metrics, auto-balancing workers, failed-job retry.
Failed jobs: failed_jobs table → fix cause → queue:retry. Unique jobs: ShouldBeUnique + lock.
```
**When / When NOT (kokhon):** Queue slow/external/retryable work. NOT work user must see result of instantly (validation, payment confirmation decision), do synchronously or return 202 + status polling. `sync` driver only for local/tests.
**Real-world scenario:** Payment webhook arrives twice + worker crashes after charging card but before marking paid → retry charges again. Fix: idempotency key / unique constraint on payment reference + check-before-charge.
**Interview line:** "Queues are at-least-once, so I make jobs idempotent with guards or unique keys, set tries with backoff, keep `retry_after` above timeout, and restart workers on deploy." (বাংলা মানে: Queue অন্তত একবার চলবেই, তাই job দুবার চললেও নিরাপদ রাখি আর deploy-এ worker restart করি।)
**Trap:** Dispatching inside DB transaction without `afterCommit()`, worker runs before row exists. Passing full model with stale data. No timeout → stuck worker forever.

### Q: Caching in Laravel — cache-aside, TTL, invalidation, stampede?

> 🇧🇩 **সহজ বাংলায়:** Cache মানে হিসাবের ফল কিছুক্ষণ জমিয়ে রাখা, যাতে প্রতি বার database-এ যেতে না হয়। আসল ঝামেলা হলো data বদলালে পুরনো cache ফেলা, আর cache শেষ হওয়ার মুহূর্তে হাজার request একসাথে database-এ ঝাঁপ দেওয়া (stampede)।

**What (ki):** Store expensive result (query/API/computation) in fast store (Redis) for a **TTL** (time to live). **Cache-aside:** app checks cache, on miss loads DB and fills cache. **Stampede:** cache expires, 1,000 requests all hit DB at once.
**Why (keno):** Speed + DB protection. Hard part is invalidation: stale (old) data.
**How (kivabe):**
```php
$products = Cache::remember("products:cat:{$catId}", now()->addMinutes(10),
    fn () => Product::where('category_id',$catId)->get());

Cache::forget("products:cat:{$catId}"); // invalidate on product update (observer/event)

// Stampede protection: lock AND check the cache again inside the lock.
// Without the second check every waiter gets the lock in turn and rebuilds again.
$key = "products:cat:{$catId}";
$products = Cache::get($key) ?? Cache::lock("rebuild:{$catId}", 10)->block(5,
    fn () => Cache::get($key) ?? tap(loadProducts($catId), fn ($v) => Cache::put($key, $v, 600)));
// Simpler: serve stale while one request refreshes (fresh 5 min, stale up to 10 min)
$products = Cache::flexible($key, [300, 600], fn () => loadProducts($catId));
// Tags (Redis/Memcached only): Cache::tags(['products'])->flush();
```
**When / When NOT (kokhon):** Cache read-heavy, slowly-changing data. NOT per-user sensitive data without user in key; NOT as source of truth (cache can be evicted). Short TTL + explicit invalidation together.
**Real-world scenario:** Homepage categories cached 10 min; admin edits category but site shows old name → invalidate key on update + keep TTL as safety net. Flash sale expiry stampede → lock + jitter (random ± TTL).
**Interview line:** "I use cache-aside with `remember`, invalidate explicitly on write, keep a TTL safety net, and use locks or jitter to prevent stampedes." (বাংলা মানে: remember দিয়ে cache, লিখলেই ফেলা, TTL নিরাপত্তা, lock বা jitter দিয়ে ভিড় আটকানো।)
**Trap:** Caching without invalidation plan ("TTL will fix it" while users see wrong price). Cache key missing tenant/locale/user → data leak across users.

### Q: Policies vs Gates — authorization done right?

> 🇧🇩 **সহজ বাংলায়:** Gate সাধারণ অনুমতির জন্য, যেমন 'report দেখতে পারবে কিনা'; policy নির্দিষ্ট জিনিসের জন্য, যেমন 'এই invoice-টা সে বদলাতে পারবে কিনা'। Button লুকানো নিরাপত্তা নয়, server-এ যাচাই না করলে URL আন্দাজ করেই ঢুকে যাওয়া যায়।

**What (ki):** **Authentication** = who are you? **Authorization** = are you allowed to do this? Gate = simple closure check. Policy = class per model with methods (view, update, delete...).
**Why (keno):** Prevents IDOR and privilege bugs; keeps rules testable and in one place.
**How (kivabe):**
```php
class OrderPolicy {
    public function view(User $user, Order $order): bool {
        return $user->id === $order->user_id || $user->isAdmin();
    }
    public function update(User $user, Order $order): bool {
        return $user->id === $order->user_id && $order->status === 'draft';
    }
}
// Controller:
Gate::authorize('view', $order);           // throws 403. $this->authorize() needs the AuthorizesRequests trait,
                                           // which new Laravel 11+ apps do not include
if ($request->user()->cannot('update', $order)) { abort(403); }
// Blade: @can('update', $order) ... @endcan
// Gate for non-model: Gate::define('access-admin', fn (User $u) => $u->isAdmin());
// Query scope version: Order::where('user_id', auth()->id()) for lists
```
**When / When NOT (kokhon):** Policy per model resource; gate for global abilities. NOT hiding button in UI as only protection, API must enforce. Lists: scope query, do not fetch all then filter by policy in PHP.
**Real-world scenario:** User edits `/orders/55` of another customer by changing id. Binding finds it, policy `update` denies. Test covers owner, other user, admin.
**Interview line:** "Gates are for global abilities, policies are per-model rules; I authorize in the controller or FormRequest and scope list queries, never trusting the UI to hide actions." (বাংলা মানে: Gate সাধারণ অনুমতি, policy নির্দিষ্ট জিনিসের; server-এ যাচাই, button লুকানো নয়।)
**Trap:** Checking only in Blade/React. `before()` in policy returning true for admin accidentally bypassing tenant isolation. Forgetting policy auto-discovery naming (`Order` → `OrderPolicy`).

### Q: FormRequest validation — why not validate in controller?

> 🇧🇩 **সহজ বাংলায়:** অনুমতি, নিয়ম আর data গোছানো এক জায়গায় FormRequest-এ রাখলে controller পরিষ্কার থাকে আর শুধু validated() data-ই ভিতরে ঢোকে। ভুল হলে API সব জায়গায় একই রকম 422 উত্তর দেয়।

**What (ki):** A request class holding authorization + validation rules + custom messages. Controller receives already-validated data.
**Why (keno):** Thin controllers, reusable rules, consistent 422 errors for API / redirect with errors for web.
**How (kivabe):**
```php
class StoreOrderRequest extends FormRequest {
    public function authorize(): bool { return $this->user()->can('create', Order::class); }
    public function rules(): array {
        return [
            'customer_id' => ['required','exists:customers,id'],
            'items' => ['required','array','min:1'],
            'items.*.product_id' => ['required','exists:products,id'],
            'items.*.qty' => ['required','integer','min:1','max:100'],
            'note' => ['nullable','string','max:500'],
        ];
    }
    protected function prepareForValidation(): void {
        $this->merge(['note' => trim((string) $this->note)]);
    }
}
public function store(StoreOrderRequest $request) {
    $order = Order::create($request->validated()); // only validated keys
}
```
**When / When NOT (kokhon):** Any non-trivial input. NOT for business invariants needing DB transaction/locking (stock check), validate shape here, enforce invariant in service with transaction.
**Real-world scenario:** Nested items validation errors return `items.0.qty` path, frontend shows error under exact row. Without FormRequest, controller becomes 200-line mess repeated in update.
**Interview line:** "FormRequests keep authorize, rules, and preparation together so controllers only receive `validated()` data and APIs return consistent 422 errors." (বাংলা মানে: অনুমতি আর নিয়ম এক জায়গায়, controller পায় শুধু validated() data, ভুলে একই 422।)
**Trap:** `$request->all()` after validation (reopens mass assignment). `exists` rule without tenant scope, validates another tenant's customer id exists.

### Q: Events and listeners — when help, when hurt?

> 🇧🇩 **সহজ বাংলায়:** Order হয়ে গেলে email পাঠানো, log লেখা জাতীয় পাশের কাজ event দিয়ে আলাদা করা যায়। কিন্তু টাকা কাটার মতো মূল কাজ event-এর আড়ালে লুকালে কোন ক্রমে কী হচ্ছে বোঝা কঠিন হয়ে যায়, সেটা service-এ স্পষ্ট লিখুন।

**What (ki):** Event = "something happened" (`OrderPlaced`). Listeners react (send email, update stock, notify). Can be queued.
**Why (keno):** Decouple side effects from core flow; add reactions without editing checkout code.
**How (kivabe):**
```php
event(new OrderPlaced($order)); // or OrderPlaced::dispatch($order);

class SendOrderConfirmation implements ShouldQueue { // queued listener
    public function handle(OrderPlaced $event): void { /* mail */ }
}
// Register: EventServiceProvider $listen, or auto-discovery (Laravel 11 default)
```
**When / When NOT (kokhon):** Side effects: mail, notifications, audit, cache invalidation. NOT core steps that must succeed together (payment + order status), use explicit service + transaction; events make order/flow hard to trace and failures silent.
**Real-world scenario:** Checkout fires `OrderPlaced`; queued listeners send email + push to warehouse. Email provider down → checkout still succeeds, listener retries.
**Interview line:** "I use events for decoupled side effects like mail and audit, queued when slow, but keep core transactional steps explicit in a service." (বাংলা মানে: পাশের কাজ event-এ, মূল টাকার ধাপ service-এ স্পষ্ট করে লেখা।)
**Trap:** Event chain spaghetti nobody can debug; listener assumes order of other listeners; dispatching before transaction commits (use `afterCommit` / `ShouldDispatchAfterCommit`).

### Q: Testing Laravel — unit/feature, factories, fakes?

> 🇧🇩 **সহজ বাংলায়:** Feature test আসল request পাঠিয়ে দেখে login, validation, টাকার হিসাব ঠিক আছে কিনা। Factory দিয়ে পরীক্ষার data বানান, আর mail/queue/HTTP-র fake ব্যবহার করুন যাতে test চলার সময় সত্যিকারের email না যায়।

**What (ki):** Feature test = HTTP request through app, assert response + DB. Unit = one class alone. **Fake** = test double replacing real service (Mail, Queue, Storage, Http, Event, Notification, Bus). **Factory** = generate model test data.
**Why (keno):** Prove auth, validation, tenant isolation, money logic; refactor safely.
**How (kivabe):**
```php
use RefreshDatabase; // migrates once if needed, then wraps each test in a transaction and rolls it back

public function test_user_cannot_view_another_users_order(): void {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $order = Order::factory()->for($owner)->create();
    $this->actingAs($other)->getJson("/api/orders/{$order->id}")->assertForbidden();
}
public function test_checkout_queues_confirmation(): void {
    Queue::fake(); Mail::fake();
    $this->actingAs($user)->postJson('/api/checkout', $payload)->assertCreated();
    // SendOrderConfirmation is a queued LISTENER, so Laravel pushes a wrapper job:
    Queue::assertPushed(CallQueuedListener::class, // Illuminate\Events\CallQueuedListener
        fn ($job) => $job->class === SendOrderConfirmation::class);
    Mail::assertNothingSent(); // queued, not sent inline
}
```
**When / When NOT (kokhon):** Test critical paths, auth boundaries, validation, calculations. NOT framework itself, trivial getters, or 100% coverage theatre. Use `Http::fake()`, never call real payment API in tests.
**Real-world scenario:** Refactor checkout service; feature tests catch policy regression (other user could view order) before deploy.
**Interview line:** "I write feature tests for auth, validation, and money paths with factories and fakes for mail, queue, and HTTP, so tests are fast and never touch real services." (বাংলা মানে: টাকা আর অনুমতির পথে feature test, factory-তে data, fake-এ mail/queue/HTTP।)
**Trap:** Tests sharing DB state/order-dependent; asserting only 200 without DB state; mocking everything so test passes but integration broken.

### Q: PHP 8 types — what senior features must you know?

> 🇧🇩 **সহজ বাংলায়:** Type লিখে দিলে ভুল ধরনের মান ঢুকলেই সঙ্গে সঙ্গে error, চুপচাপ ভুল হিসাব হয় না। Enum দিয়ে status-এর নির্দিষ্ট মানগুলো বেঁধে দেওয়া যায়, readonly দিয়ে DTO একবার বানানোর পর আর বদলানো যায় না।

**What (ki):** Modern PHP is typed: scalar/return/property types, union, nullable, `mixed`, `never`, enums, readonly, constructor promotion, named arguments, match, first-class callable, attributes.
**Why (keno):** Catch bugs early, self-documenting code, better IDE/refactor safety.
**How (kivabe):**
```php
declare(strict_types=1);

enum OrderStatus: string { case Draft='draft'; case Paid='paid'; }

readonly class Money { public function __construct(public int $cents, public string $currency) {} }

class OrderService {
    public function __construct(private PaymentGateway $gateway) {} // promotion
    public function total(int|float $price, ?int $qty = null): float {
        return $price * ($qty ?? 1);
    }
    public function label(OrderStatus $s): string {
        return match($s) { OrderStatus::Draft => 'Draft', OrderStatus::Paid => 'Paid' };
    }
    public function fail(): never { throw new RuntimeException('no'); }
}
$svc->total(price: 100, qty: 2); // named arguments
```
**When / When NOT (kokhon):** Type everything public; enum instead of magic strings; readonly DTOs (data transfer objects). NOT `mixed`/`array` everywhere as escape hatch, define DTO/shape.
**Real-world scenario:** `OrderStatus` enum prevents `'Paid'` vs `'paid'` typo bugs across codebase; DB cast maps enum automatically in Eloquent.
**Interview line:** "PHP 8 gives me strict types, enums, readonly DTOs, constructor promotion, and match expressions, which remove whole classes of typo and null bugs." (বাংলা মানে: Strict type, enum, readonly DTO আর match ভুলের পুরো শ্রেণি বন্ধ করে দেয়।)
**Trap:** `strict_types` only affects calls *from that file*. Float for money, use integer cents / decimal. Nullable `?Type` forgotten → TypeError in production path.

### Q: Composer and autoloading — PSR-4, require vs require-dev, lock file?

> 🇧🇩 **সহজ বাংলায়:** Composer.lock-এ হুবহু কোন version চলবে তা লেখা থাকে, production-এ সেই অনুযায়ীই install করুন, নতুন version টেনে আনবেন না। PSR-4 নিয়মে class-এর নাম দেখেই file খুঁজে পাওয়া যায়, আলাদা করে include লিখতে হয় না।

**What (ki):** Composer = PHP dependency manager. `composer.json` = what you want; `composer.lock` = exact versions installed. **PSR-4 autoloading:** namespace maps to folder, class loads automatically.
**Why (keno):** Reproducible deploys; interviewers check you will not break production installs.
**How (kivabe):**
```json
{ "autoload": { "psr-4": { "App\\": "app/" } },
  "require": { "php": "^8.3", "laravel/framework": "^13.0" },
  "require-dev": { "phpunit/phpunit": "^12.0" } }
```
```bash
composer install --no-dev --optimize-autoloader  # production: from lock file
composer update vendor/package                   # local: change + commit lock
composer dump-autoload -o
```
**When / When NOT (kokhon):** Commit both json + lock for apps. NOT `composer update` on production server (unpredictable). Libraries: lock usually not committed, apps: always.
**Real-world scenario:** Deploy breaks because lock not committed, server installed newer package with breaking change. Fix: CI runs `composer install` from lock.
**Interview line:** "Composer installs exact versions from the lock file in production with `--no-dev` and optimized autoloader; updates happen locally and the lock is committed." (বাংলা মানে: Production-এ lock file-এর হুবহু version, --no-dev আর optimized autoloader।)
**Trap:** Class name ≠ file name / wrong namespace → autoload fail. Editing `vendor/` directly, lost on next install.

### Q: Opcache and PHP-FPM — how does PHP actually run in production?

> 🇧🇩 **সহজ বাংলায়:** Nginx request পাঠায় PHP-FPM-এর worker-দের কাছে, প্রতিটা request আলাদা করে চলে, আগেরটার কিছু মনে থাকে না। Opcache তৈরি code মেমরিতে ধরে রাখে বলে দ্রুত হয়, কিন্তু deploy-এর পর FPM reload না করলে পুরনো code-ই চলতে পারে।

**What (ki):** **PHP-FPM:** pool of PHP worker processes behind Nginx. Each request handled by one worker, then state resets (shared-nothing). **Opcache:** caches compiled PHP bytecode in memory so files are not re-parsed every request.
**Why (keno):** Explains performance, memory limits, why static state does not persist, why deploy needs reload.
**How (kivabe):**
```ini
; php.ini / opcache
opcache.enable=1
opcache.memory_consumption=256
opcache.validate_timestamps=0   ; prod: fastest, MUST reload FPM on deploy
; FPM pool: pm=dynamic, pm.max_children based on RAM / avg process size
```
```bash
php artisan config:cache && php artisan route:cache && php artisan view:cache
php artisan queue:restart   # workers reload code separately
```
**When / When NOT (kokhon):** Opcache always on in prod. `validate_timestamps=0` only with disciplined deploy reload. Long-running needs (websockets, Octane) are different model, state leaks become your problem.
**Real-world scenario:** Deploy "did nothing", opcache with validate_timestamps=0 still serving old bytecode until FPM reload. Or 502s: `pm.max_children` too low / all workers busy on slow external API.
**Interview line:** "Nginx passes requests to a PHP-FPM worker pool in a shared-nothing model, and opcache keeps compiled bytecode in memory, so deploys must reload FPM and restart queue workers." (বাংলা মানে: Nginx থেকে FPM worker, প্রতি request আলাদা, opcache-এ তৈরি code; deploy-এ reload লাগে।)
**Trap:** Storing data in static variables expecting persistence across requests. Setting max_children huge → RAM exhausted, OOM kill.

---

## Drills (do first, then check)

> 🇧🇩 **সহজ বাংলায়:** আগে নিজে লিখুন, তারপর মেলান। বিশেষ করে N+1 ধরা, mass assignment আটকানো আর queue job দুবার চললেও নিরাপদ রাখা, এই তিনটা হাতে লিখে অনুশীলন করুন।

**Drill 1, N+1:** `Post::all()` then loop `$post->author->name`, 200 posts. How many queries? Fix?
*Answer:* 201 queries. Fix `Post::with('author')->get()` → 2 queries. Add `preventLazyLoading` locally.

**Drill 2, Container:** `TenantContext` holds current tenant. bind/singleton/scoped under Octane? Why?
*Answer:* Scoped. Singleton leaks tenant across requests in long-running worker; bind creates different instances so set-once-read-elsewhere breaks.

**Drill 3, Queue:** Job timeout 120s, `retry_after=90`. What happens?
*Answer:* After 90s queue thinks job died, gives it to another worker while first still runs → duplicate execution. Set retry_after > timeout (e.g. 180) + idempotent job.

**Drill 4, Security:** `User::create($request->all())`, `$guarded=[]`, attacker sends `is_admin=1`. Fix in 3 steps?
*Answer:* `$fillable` allow-list without is_admin; pass `$request->validated()` only; add test asserting extra field ignored.

**Drill 5, Migration:** Rename column used by running workers, zero downtime. Steps?
*Answer:* Add new nullable column → deploy dual-write (old + new) → backfill old rows in chunks → switch reads to the new column → stop writing the old one → drop it in a later release (expand-contract). Dual-write comes **before** backfill; otherwise rows written in between are lost.

**Drill 6, Binding vs policy:** `GET /orders/{order}` implicit binding, order belongs to another user. Status without policy? With policy?
*Answer:* Without: 200 (data leak). With policy view check: 403 (or 404 if hiding existence). Binding only finds record.

**Drill 7, Cache key:** `Cache::remember('dashboard', ...)` for per-user dashboard. Bug?
*Answer:* Key lacks user/tenant → first user's data served to all. Key must include user id + tenant + locale where relevant.

**Drill 8, Eloquent vs builder:** Monthly revenue report over 1M rows. Choice + why?
*Answer:* Query builder aggregate (`SUM`, `GROUP BY`, index), one DB query, no model hydration/memory blow-up.

## Exit checklist — Laravel/PHP

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা interview line না দেখে বলতে পারা আর drill-গুলো নিজে লিখতে পারাই পাস। যেখানে আটকাবেন, শুধু সেই প্রশ্নটা আবার পড়ুন।

- [ ] I can draw request lifecycle and say where 401/403/404/419/422 happen.
- [ ] I can explain bind/singleton/scoped and the Octane state-leak risk.
- [ ] register vs boot, with example of what goes where.
- [ ] I can write middleware and explain order + early return.
- [ ] Implicit/scoped binding; binding ≠ authorization.
- [ ] All relationship types incl. pivot + morph trade-off; property vs method.
- [ ] I can spot/fix N+1, use withCount, preventLazyLoading.
- [ ] Eloquent vs query builder vs raw choice with example each.
- [ ] Mass assignment attack + fillable/validated defence.
- [ ] Expand-contract migration; never edit run migration.
- [ ] Queue: at-least-once, idempotent job, backoff, retry_after>timeout, afterCommit, Horizon, queue:restart.
- [ ] Cache-aside, invalidation, stampede lock/jitter, key design.
- [ ] Policy vs gate; list scoping; UI hiding is not security.
- [ ] FormRequest authorize/rules/validated; nested array rules.
- [ ] Events for side effects, not core transaction steps.
- [ ] Feature tests with factories + fakes; auth boundary test.
- [ ] PHP 8: strict types, enum, readonly, promotion, match, never, union/nullable.
- [ ] Composer lock, prod install flags, PSR-4.
- [ ] FPM shared-nothing, opcache, deploy reload + queue restart.
- [ ] I said every Interview line out loud without reading.

---

⬅ [README](../README.md) · [Visual poster](../visuals/laravel-php.md) · [Glossary](../glossary-bangla.md) · Prev: [Schema design](schema-design.md) · Next: [Node + TypeScript](node-typescript.md) ➡
