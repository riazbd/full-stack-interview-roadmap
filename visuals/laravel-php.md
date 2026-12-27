# Laravel + PHP: Visual Cockpit

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/laravel-php.md) · [Glossary](../glossary-bangla.md) · Prev: [Schema Design](schema-design.md) · Next: [Node + TypeScript](node-typescript.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে §0 আর §1 দেখো: একটা request (ব্যবহারকারীর অনুরোধ) ঢুকে response (উত্তর) হয়ে বের হয়।
> তারপর প্রতিটা station (ধাপ) আলাদা করে পড়ো: কোথায় 401/403/404/422 জন্ম নেয়, সেটাই debug-এর চাবি।
> Table-গুলো তুলনার জন্য, 🔴 trap আর 🔵 বলার লাইন আলাদা করে মনে রাখো।
> শেষে §24 drill দিয়ে নিজেকে যাচাই করো, না দেখে বলতে পারলেই তৈরি।

### Memory Palace: **Restaurant Kitchen Brigade**: one order enters, a whole brigade serves it, nothing is remembered between orders.
> Legend: 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say aloud
> **Versions assumed:** Laravel 13 (12 = security fixes only until Feb 2027, 11 = ended Mar 2026), PHP 8.3–8.5. Where older versions differ, noted. Defaults = framework defaults, verify in your `config/*.php` + `.env`.

---

**সূচি (Contents):**

- [§0 ONE GLANCE: one wall](#0-one-glance-one-wall)
- [§1 HERO DIAGRAM](#1-hero-diagram)
- [§2 METAPHOR ANCHORS (only anchors: truth is in §3+)](#2-metaphor-anchors-only-anchors-truth-is-in-3)
- [§3 Q1 REQUEST LIFECYCLE: every step, every failure code](#3-q1-request-lifecycle-every-step-every-failure-code)
- [§4 Q2+Q3 CONTAINER + PROVIDERS: bindings matrix](#4-q2q3-container--providers-bindings-matrix)
- [§5 Q4 MIDDLEWARE: onion, order, catalogue](#5-q4-middleware-onion-order-catalogue)
- [§6 Q5 ROUTING + MODEL BINDING](#6-q5-routing--model-binding)
- [§7 ‍‍ Q6 ELOQUENT RELATIONS GRID](#7--q6-eloquent-relations-grid)
- [§8 Q7 N+1: find, fix, prevent](#8-q7-n1-find-fix-prevent)
- [§9 Q8 QUERY BUILDER vs ELOQUENT vs RAW](#9-q8-query-builder-vs-eloquent-vs-raw)
- [§10 Q9 MASS ASSIGNMENT](#10-q9-mass-assignment)
- [§11 Q10 MIGRATIONS IN PRODUCTION: expand→backfill→contract](#11-q10-migrations-in-production-expandbackfillcontract)
- [§12 Q11 QUEUES: numbers, config, idempotency](#12-q11-queues-numbers-config-idempotency)
- [§13 Q12 CACHE: drivers, patterns, stampede](#13-q12-cache-drivers-patterns-stampede)
- [§14 Q13 POLICIES vs GATES](#14-q13-policies-vs-gates)
- [§15 Q14 FORMREQUEST VALIDATION](#15-q14-formrequest-validation)
- [§16 Q15 EVENTS + LISTENERS](#16-q15-events--listeners)
- [§17 Q16 TESTING + FAKES](#17-q16-testing--fakes)
- [§18 Q17 PHP 8 FEATURES GRID](#18-q17-php-8-features-grid)
- [§19 Q18 COMPOSER + PSR-4](#19-q18-composer--psr-4)
- [§20 Q19 OPCACHE + PHP-FPM (+Octane contrast)](#20-q19-opcache--php-fpm-octane-contrast)
- [§21 DECISION TREES (60-second senior)](#21-decision-trees-60-second-senior)
- [§22 🔴 TRAP WALL](#22--trap-wall)
- [§23 🔵 INTERVIEW LINES](#23--interview-lines)
- [§24 60-SECOND RECALL + DRILLS](#24-60-second-recall--drills)
- [§25 COVERAGE CHECKLIST Q#→§ (all 19 encoded)](#25-coverage-checklist-q-all-19-encoded)

## §0 ONE GLANCE: one wall
> 🇧🇩 সহজ বাংলায়: পুরো Laravel এক নজরে: request ঢোকে, ধাপ পেরিয়ে response বের হয়, মাঝখানে সব station।

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ORDER IN ─▶ DOOR ─▶ SECURITY ─▶ WAITER'S NOTE ─▶ CHEF ─▶ STORE ─▶ PLATE OUT │
│ Request    public/  Middleware  Route+Binding   Controller Eloquent Response│
│ 401·403·404·419·422·429 born at DIFFERENT stations — debug the station,     │
│ not the whole kitchen.                                                       │
│ SHELF=Container  RECIPE BOOK=Providers  TICKET RAIL=Queue  FRIDGE=Cache      │
│ GATEKEEPER=Policy  TASTE-CHECK=FormRequest  BELL=Event  REHEARSAL=Test+Fakes │
│ WAITER→BAZAAR ×100=N+1 🔴   WAITER→BAZAAR ×2=eager load 🟢                   │
│ PHP-FPM=kitchen wiped after EVERY order · Octane=never wiped ⚠️ scoped!      │
│ GOLDEN INEQUALITY: retry_after > job timeout · GOLDEN RULE: validated()     │
│ only, never all() · binding≠authorization · expand→backfill→contract        │
└──────────────────────────────────────────────────────────────────────────────┘
```
**1 breath:** door → guards → note → chef → store → plate. Everything else is a station.
**Mnemonic:** **Door Guards Waiter Chef Store Plate** · **Register stocks, Boot cooks** · **Never let customer write the bill**.

## §1 HERO DIAGRAM
> 🇧🇩 সহজ বাংলায়: Request-এর যাত্রার ছবি: কোন ধাপের পরে কোন ধাপ, ভুল হলে কোথায় থামে।

```mermaid
flowchart LR
    A["🌐 Request"] --> B["🚪 public/index.php"]
    B --> C["🛡️ Middleware onion"]
    C --> D["📝 Router + binding"]
    D --> E["👨‍🍳 Controller"]
    E --> F["🗄️ Eloquent / DB"]
    F --> G["🍽️ Response"]
    G --> C
    E -.-> H["🧺 Container/DI"]
    E -.-> I["🎟️ Queue"]
    E -.-> J["🧊 Cache"]
    C -.-> K["🔐 Policy/Gate"]
    E -.-> L["🔔 Events"]
```

## §2 METAPHOR ANCHORS (only anchors: truth is in §3+)
> 🇧🇩 সহজ বাংলায়: মনে রাখার ছবি (metaphor) শুধু আঁকড়ে ধরার জন্য; আসল নিয়ম পরের section-গুলোতে।

| # | Concept | Scene | Truth |
|---|---|---|---|
|1|Lifecycle|Order: door→chef→plate|`index.php`→bootstrap→kernel→middleware→router→controller→response|
|2|Container|Shelf: shout "masala!", right jar handed, pre-mixed|DI + auto-wiring from type-hints|
|3|bind/singleton/scoped|Fresh cha cup / one kettle / one kettle per table|new each / one per app / one per request-job|
|4|Providers|Morning: stock shelves, then light stove|`register()` binds only; `boot()` after all registered|
|5|Middleware|Guard+handwash+token check in a line|Onion; early-return or `$next($request)`|
|6|Binding|Waiter brings exact customer file from note|`{order}`→model or 404 pre-controller|
|7|Scoped binding|"Table 5's order 9" must belong to table 5|Parent check → 404, anti-IDOR|
|8|Relations|Wedding family tree; pivot=matchmaker's list|hasMany/belongsTo/belongsToMany/morph|
|9|N+1|Waiter→Karwan Bazar per onion ×100|1+N queries|
|10|Eager load|One bazaar trip, full list |2 queries, `WHERE id IN(...)`|
|11|QB/Eloquent/raw|Measuring cup / full recipe / bare hands on tawa|Plain rows / models+events / exotic SQL+bindings|
|12|Mass assignment|Customer writes own bill: "is_admin: yes"|`$fillable` allow-list + `validated()`|
|13|Migrations|Renovate while customers eat|Expand→backfill→contract|
|14|Queue|Ticket rail , cook when free|`ShouldQueue`→worker; instant response|
|15|Idempotent|Ticket read twice ≠ cook/charge twice|At-least-once ⇒ guard before acting|
|16|Cache|Fridge + expiry label |Cache-aside + TTL|
|17|Stampede|Fridge empty at rush, 500 cooks→bazaar|Lock/jitter/stale-while-revalidate|
|18|Policy/Gate|Per-dish rule / "staff only" door|Model abilities / standalone closure|
|19|FormRequest|Taste-checker at pass|`authorize()+rules()+validated()`|
|20|Events|Bell : waiter/cashier/delivery react|Decoupled side effects only|
|21|Tests/fakes|Rehearsal, plastic food |Feature tests; `Mail::fake()` asserts intent|
|22|Factories|Cookie cutter ×50 customers|`factory()->count(50)->create()`|
|23|PHP8 types|Labelled jars: salt≠sugar|strict_types, union, readonly, enum, match|
|24|Composer|Ledger: json=shopping list, lock=exact receipt|PSR-4 namespace→folder|
|25|Opcache|Recipe memorised |Bytecode in RAM; reload on deploy|
|26|FPM|Kitchen wiped per order |Shared-nothing per request|
|27|Octane|Never wiped: yesterday's smell lingers |Long-lived; state leaks → scoped|

---

## §3 Q1 REQUEST LIFECYCLE: every step, every failure code
> 🇧🇩 সহজ বাংলায়: Request lifecycle মানে অনুরোধ আসা থেকে উত্তর যাওয়া পর্যন্ত প্রতিটা ধাপ; error code দেখেই বোঝো কোন ধাপে আটকেছে।

```mermaid
flowchart TD
    A["Nginx/Apache<br/>docroot=public/ ONLY"] --> B["public/index.php<br/>require vendor/autoload.php"]
    B --> C["bootstrap/app.php<br/>Application::configure()<br/>= container created"]
    C --> D["Kernel / bootstrap config<br/>providers register() ALL"]
    D --> E["providers boot() ALL"]
    E --> F["Request captured<br/>Illuminate Http Request"]
    F --> G["GLOBAL middleware<br/>TrustProxies·CORS·TrimStrings<br/>ConvertEmptyStringsToNull"]
    G --> H["Router match<br/>method+URI+domain"]
    H -->|no match| H404["404 / 405 method"]
    H --> I["Route-group middleware<br/>web: session·CSRF·cookies<br/>api: throttle·bindings"]
    I --> J["Route middleware<br/>auth·verified·can·throttle"]
    J --> K["SubstituteBindings<br/>implicit model binding"]
    K -->|not found| K404["404"]
    K --> L["FormRequest<br/>authorize→prepare→rules"]
    L -->|fail| L422["422 JSON / 302+errors web"]
    L --> M["Controller<br/>DI via container"]
    M --> N["Service/domain → Eloquent/QB → DB<br/>Cache·Queue dispatch·Events"]
    N --> O["Response: view/JSON/redirect<br/>status+headers+cookies"]
    O --> P["Middleware after-parts<br/>REVERSE order"]
    P --> Q["Response sent to client"]
    Q --> R["terminate()<br/>terminable middleware, after response"]
    M -->|exception| X["Exception handler<br/>report+render: 403/404/422/500"]
    X --> P
```

### §3.1 Step-by-step mega-table

| # | Step | File/class | What happens | 🔴 Failure born here |
|---|---|---|---|---|
|0|Web server|Nginx `root .../public`|Only `public/` exposed; static files served directly|`.env`/`.git` reachable if docroot=project root = breach|
|1|Front controller|`public/index.php`|Autoload + get app + handle + send + terminate|Logic here = untestable; never edit except maintenance|
|2|Bootstrap|`bootstrap/app.php` (11+)|`Application::configure()->withRouting()->withMiddleware()->withExceptions()`|Wrong route file/middleware alias = silent 404/no auth|
|3|Container boot|`Illuminate\Foundation\Application`|Extends `Container`; registers core bindings (config, db, cache…)|-|
|4|Providers register|All providers incl. package auto-discovery|Bindings only|Using DB/other service here → not ready/slow|
|5|Providers boot|All providers|Routes/views/events/gates/observers|Heavy boot = tax on EVERY request+artisan command|
|6|Request capture|`Request::capture()`|Method, URI, headers, input, files, IP (proxy-aware)|TrustProxies wrong → wrong IP/scheme, throttle/URL bugs|
|7|Global middleware|Kernel/bootstrap|TrimStrings, ConvertEmptyStringsToNull, TrustHosts/Proxies, CORS (api), maintenance check|Trimming passwords? (excluded fields); CORS preflight 200/403|
|8|Routing|`Router::dispatch`|Match verb+URI pattern; route cache in prod|Order: `/orders/export` after `/orders/{order}` → "export" as id|
|9|Group middleware|`web` / `api`|web: EncryptCookies, StartSession, ShareErrors, VerifyCsrfToken, SubstituteBindings. api: throttle, SubstituteBindings (stateless, no session/CSRF by default)|419 = CSRF here; session cookie flags here|
|10|Route middleware|Per-route/group|auth, auth:sanctum, guest, verified, can, throttle:name, signed, cache.headers|401/403/429 here, controller never runs|
|11|Binding|SubstituteBindings|Implicit/explicit/scoped resolution → model or 404|404 here ≠ route missing; check key (id vs slug/uuid)|
|12|FormRequest|Resolved by container|authorize()→prepareForValidation()→rules()→after()|403 from authorize; 422/302 from rules|
|13|Controller|DI method injection|Thin: authorize, call service, return resource/response|Business logic bloat; N+1 born here/in view|
|14|Domain/DB|Service, Eloquent, QB|Transactions, queries, cache, queue, events|500, deadlocks, slow query, stampede|
|15|Response|ResponseFactory/Resource|JSON shape, status, headers, cookies|Leaking model fields (password_hash) if raw model returned|
|16|After-middleware|Reverse onion|Add headers, log, compress|Header set after send = lost|
|17|Send + terminate|Kernel terminate|Flush to client, then terminable middleware (logging, session save in some drivers)|Slow terminate still holds FPM worker|
|-|Console path|`artisan` → Console Kernel|Same bootstrap+providers, no HTTP middleware|Boot heavy work slows queues/cron too|
|-|Queue path|Worker → job handle()|Same container, NO middleware/session/auth user by default|Assuming `auth()->user()` in job 🔴 pass user id|

### §3.2 Failure-code atlas (where + first check)

| Code | Meaning | Born at | First checks |
|---|---|---|---|
|200/201/204|OK/Created/No content|Controller|201 for store; 204 no body|
|301/302|Redirect (302 web validation/auth)|Middleware/FormRequest|Guest→login; validation→back with errors+old input|
|304|Not modified|cache.headers/ETag|Conditional GET|
|400|Bad request|Malformed request/JSON|JSON parse, malformed headers|
|401|Unauthenticated "who are you?"|auth middleware|Token missing/expired (Sanctum), session expired; API expects JSON (`Accept: application/json`) else redirect|
|403|Forbidden "I know you, NO"|Policy/Gate/FormRequest authorize/tenant MW|Policy logic, `before()` admin bypass, tenant inactive|
|404|Not found|Router OR binding OR scoped binding OR abort(404) hiding existence|Route order, key name, soft-deleted model (binding excludes trashed unless `withTrashed()`)|
|405|Method not allowed|Router|POST to GET-only route; form `_method` spoofing missing|
|409|Conflict|App logic|Optimistic locking, duplicate unique (if mapped)|
|419|Page expired|VerifyCsrfToken (web group)|Missing `_token`/`X-CSRF-TOKEN`, session cookie not sent, token rotated, SPA cookie domain|
|422|Unprocessable|Validation|Field errors map; nested `items.0.qty`|
|429|Too many requests|throttle middleware|Default api throttle historically 60/min/user-or-IP (configurable `RateLimiter`); `Retry-After` header|
|500|Server error|Anywhere unhandled|Logs `storage/logs/laravel.log`, APP_DEBUG=false in prod (never leak stack)|
|502/503/504|Bad gateway/unavailable/timeout|Nginx↔FPM|FPM down, max_children exhausted, upstream timeout, maintenance mode=503|
||Session lifetime default|120 min (`config/session.php`)|Cookie: httpOnly, SameSite=lax default|
||CSRF token|Per-session, `csrf_token()`, meta/header|Excluded URIs only for webhooks + verify signature instead|

🔵 *"Every request enters `public/index.php`, boots the container, passes global then group then route middleware, binding resolves models, FormRequest validates, controller runs with injected dependencies, response exits through middleware in reverse - and I can name the station where 401/403/404/419/422/429 are born."*

---

## §4 Q2+Q3 CONTAINER + PROVIDERS: bindings matrix
> 🇧🇩 সহজ বাংলায়: Container মানে যেখান থেকে class-এর তৈরি বস্তু (object) পাওয়া যায়; provider সেখানে জিনিস সাজিয়ে রাখে।

### §4.1 Bindings mega-matrix

| Method | Instances | Lifetime | 🟢 Use | 🔴 Trap |
|---|---|---|---|---|
|`bind(A::class,B::class)`|New every resolve|Per resolve|Interface→impl, stateless service|Expecting shared state between two resolves|
|`bind` + closure|New, closure builds|Per resolve|Needs config/args|`fn($app)=>new X($app->make(Y::class))`|
|`singleton(A, B/closure)`|One, lazy-built first resolve|App/request (FPM) · worker life (Octane/queue!)|Expensive stateless: config-ish, gateway client|Per-user/tenant state → leak under Octane/queue|
|`scoped(A, closure)`|One per request/job, flushed between|Request/job scope|TenantContext, current user context, request-scoped cache|Forgetting Octane/queue need it; in plain FPM ≈ singleton|
|`instance('key', $obj/value)`|Exact object/value given|Until forgotten/rebound|Tests, config flags, already-built object|Mutable shared object surprise|
|`alias(A::class,'name')`|Same binding, second name|-|Legacy/short names|Confusion|
|Contextual `when(C::class)->needs(I::class)->give(B::class)`|Per-consumer impl|Per resolve of C|Two controllers need different impls|Hidden magic if overused|
|Tagging `tag([...],'reports')` + `tagged('reports')`|Collection of services|-|Plugin/report/handler registries|-|
|`extend(A::class, fn($svc,$app)=>decorator)`|Wraps resolved service|-|Logging/caching decorator|Double-extend on re-register|
|Auto-wiring (no binding)|New, recursive constructor injection|Per resolve|Concrete class, typed deps|Interface/primitive param → `BindingResolutionException`|
|Primitive binding `when()->needs('$apiKey')->giveConfig('services.x.key')`|Scalar injection|-|API keys, DSNs|Hardcoding secrets in provider 🔴 use config/env|
|`app(A::class)` / `resolve()`|Manual resolve|-|Factories, legacy, conditional|Service-locator anti-pattern: hides deps, untestable|
|Facade `Cache::get()`|Static proxy → container instance|-|Framework services|Facade in domain logic hides dependency; mock via `Cache::fake()`/shouldReceive|

```php
// register(): ONLY bindings
$this->app->bind(PaymentGateway::class, StripeGateway::class);
$this->app->singleton(ReportCache::class, fn () => new ReportCache());
$this->app->scoped(TenantContext::class, fn () => new TenantContext());
$this->app->instance('config.flag', true);
class CheckoutController { public function __construct(private PaymentGateway $g) {} } // preferred
```

### §4.2 Providers: register vs boot + lifecycle

| Aspect | `register()` | `boot()` |
|---|---|---|
|Order|ALL providers' register first|THEN all boot, in registration order|
|Allowed|bind/singleton/scoped/instance, mergeConfigFrom|Routes, views, view composers, events, gates/policies, observers, commands, publish config/migrations, Blade directives, macros|
|Forbidden|Use other services, DB, routes, auth user|Heavy per-request work (runs every request+console)|
|Config| `mergeConfigFrom(__DIR__.'/../config/x.php','x')`| `publishes([...],'config')`|
|Deferred|`DeferrableProvider` + `provides(): array` → loaded lazily on first resolve|Package providers via composer `extra.laravel.providers` auto-discovery; opt-out `extra.laravel.dont-discover`|
|Registration|Laravel 11+: `bootstrap/providers.php` array. ≤10: `config/app.php` providers|Own provider 🟢 module w/ bindings+boot; 🔴 random helpers/one controller|
|Console-only guard|`if ($this->app->runningInConsole()) { commands([...]); }` in boot|Prevents web overhead|

**bind vs singleton vs scoped tree:**
```
Holds per-request/user/tenant state? ─YES─▶ scoped (Octane/queue-safe)
        NO ▼
Expensive to build / must be same instance (registry, client)? ─YES─▶ singleton
        NO ▼
Interface→impl or fresh state each use? ─▶ bind.  Concrete class only? ─▶ no binding, auto-wire.
```
🔵 *"Container auto-wires constructor type-hints; bind=new each time, singleton=one reused, scoped=one per request/job - scoped is what stops tenant state leaking under Octane."*
🔵 *"`register()` only binds; `boot()` runs after all providers registered, so routes/events/gates live there."*

---

## §5 Q4 MIDDLEWARE: onion, order, catalogue
> 🇧🇩 সহজ বাংলায়: Middleware মানে দরজার পাহারাদার: controller-এ পৌঁছানোর আগেই যাচাই, ক্রম ভুল হলে নিরাপত্তা ভুল।

```mermaid
flowchart LR
    R["Request"] --> G1["Global"] --> W1["web/api group"] --> A1["auth"] --> T1["tenant"] --> C["Controller"]
    C --> T2["tenant after"] --> A2["auth after"] --> W2["group after"] --> G2["global after"] --> S["Response"]
    A1 -.->|"401 early return"| S
```

| Layer | Examples (defaults) | Notes |
|---|---|---|
|Global|TrustProxies, TrustHosts, PreventRequestsDuringMaintenance, ValidatePostSize, TrimStrings, ConvertEmptyStringsToNull|Runs even for 404s; keep cheap; health route exclusion care|
|web group|EncryptCookies, AddQueuedCookiesToResponse, StartSession, ShareErrorsFromSession, VerifyCsrfToken, SubstituteBindings|Stateful, cookie/session/CSRF|
|api group|ThrottleRequests, SubstituteBindings (+Sanctum stateful if enabled)|Stateless token auth; no CSRF/session by default|
|Route|auth, auth:sanctum, guest, verified, can:ability, throttle:name, signed, cache.headers, EnsureTenantIsActive (custom)|Order = correctness: auth → tenant → throttle-by-user; can after binding|
|Terminable|`terminate($request,$response)` after send|Logging/metrics; still holds worker|
|Parameters|`throttle:60,1`, `can:update,order`, custom `role:admin`|Passed to `handle(..., ...$params)`|

```php
class EnsureTenantIsActive {
  public function handle(Request $request, Closure $next): Response {
    $tenant = $request->user()?->tenant;
    if (! $tenant?->is_active) return response()->json(['message'=>'Tenant inactive'], 403);
    $response = $next($request);                       // inward
    $response->headers->set('X-Tenant', (string) $tenant->id); // after-part
    return $response;
  }
}
// Laravel 11+: bootstrap/app.php ->withMiddleware(fn(Middleware $m)=>$m->alias([...])->append(...))
// Apply: ->middleware(['auth:sanctum', EnsureTenantIsActive::class])
```
🔴 Forget `return $next($request)` · DB-heavy global MW on health/static · trust client tenant header pre-auth · business rules (discount calc) in MW · assume MW runs for queue jobs (it does NOT) · priority list: framework sorts some MW (session before CSRF etc.) via `$middlewarePriority`.
🔵 *"Middleware is an onion: reject early, pass inward with `$next`, modify response on way out; order is part of correctness - auth before tenant before user-throttle."*

---

## §6 Q5 ROUTING + MODEL BINDING
> 🇧🇩 সহজ বাংলায়: Routing মানে কোন URL কোন controller-এ যাবে; model binding URL-এর id থেকে সরাসরি model এনে দেয়।

| Feature | Syntax | Behaviour / |
|---|---|---|
|Basic|`Route::get/post/put/patch/delete/options/match/any`|Verb+URI→closure/controller; name with `->name('orders.show')`, URL via `route('orders.show',$order)`|
|Resource|`Route::resource('orders',C::class)`|7 routes: index,create,store,show,edit,update,destroy|
|API resource|`Route::apiResource('orders',C::class)`|5 routes: no create/edit|
|Partial|`->only(['index','show'])` / `->except([...])`|Least surface|
|Implicit binding|`show(Order $order)` + `{order}`|findOrFail by route key (id default, `getRouteKeyName()` slug/uuid) → 404|
|Custom key|`{post:slug}`, `{order:uuid}`|Per-route key override|
|Scoped|`->scopeBindings()` or implicit nested|Child must belong to parent else 404; needs relationship method named as child plural convention|
|Explicit|`Route::bind('order', fn($v)=>Order::where('uuid',$v)->firstOrFail())`|Custom resolution, soft-delete/admin override|
|Trashed|`->withTrashed()` on route|Binding includes soft-deleted|
|Constraints|`->whereNumber('id')`, `whereUuid`, `whereIn('status',[...])`, regex|Non-match = 404, disambiguates `/orders/export` vs `{order}`|
|Groups|`Route::prefix('admin')->middleware([...])->name('admin.')->group(...)`|Prefix/middleware/name/domain shared|
|Domain|`Route::domain('{account}.example.com')`|Tenant subdomain → param|
|Signed|`URL::signedRoute(...)`, `temporarySignedRoute(..., now()->addMinutes(30))`, `signed` MW|Tamper/expiry → 403; password-reset/verify links|
|Fallback|`Route::fallback(...)`|404 handler; API JSON 404|
|Cache|`php artisan route:cache`|Prod; closures in routes break cache 🔴 use controllers|
|List|`php artisan route:list --path=api`|Debug order/middleware|

**Binding decision:** simple fetch-by-key → implicit · nested ownership → scoped · complex/trashed/admin → explicit/manual + say why · ALWAYS + policy (binding finds, policy authorizes).
🔴 Route order shadowing · binding=authorization fallacy · returning bound model raw (field leak) → API Resource.
🔵 *"Implicit binding resolves or 404s; scoped binding enforces parent relationship; I still authorize with a policy because binding is not authorization."*

---

## §7 ‍‍ Q6 ELOQUENT RELATIONS GRID
> 🇧🇩 সহজ বাংলায়: Eloquent relation মানে table-গুলোর সম্পর্ক code-এ লেখা: এক-অনেক, অনেক-অনেক, দূরের সম্পর্ক সব।

```
 hasMany        👨 Baba ──▶ 👦👧👶        FK on CHILD      users.id ← orders.user_id
 belongsTo      👦 Child ──▶ 👨 Baba     FK on ME         orders.user_id → users.id
 hasOne         🧑 ──▶ 🪪 NID           FK on child, 1 row
 belongsToMany  🎓 ⇄ 📚 pivot 📋         pivot table, extra cols via withPivot()
 morphMany      💬 ──▶ 📝Post OR 🎬Video  commentable_type + commentable_id, NO FK 🔴
 hasManyThrough 🌍Country→🏙️City→👥People  grandparent→grandchildren, 2 joins
```

| Relation | Define on | FK location | SQL shape | Key methods / traps |
|---|---|---|---|---|
|`hasOne(Profile::class)`|User|profiles.user_id|WHERE user_id=? LIMIT 1|`withDefault()` avoids null checks|
|`hasMany(Order::class)`|User|orders.user_id|WHERE user_id=?|`$user->orders` cached collection vs `$user->orders()` fresh query builder 🔴|
|`belongsTo(User::class)`|Order|orders.user_id (me)|WHERE id=?|`withDefault`, custom FK/owner key params|
|`belongsToMany(Role::class)`|User|pivot `role_user(user_id,role_id)` alphabetical singular|JOIN pivot|`attach/detach/sync/syncWithoutDetaching/toggle/updateExistingPivot`; `withPivot('granted_by')`, `withTimestamps()`; `sync()` DELETES missing 🔴|
|`hasManyThrough(Order::class,User::class)`|Country|users.country_id, orders.user_id|JOIN users|Keys order is trap; `hasOneThrough` sibling|
|`morphOne/morphMany(Comment::class,'commentable')`|Post/Video|comments.commentable_type+_id|WHERE type=? AND id=?|Morph map (`Relation::enforceMorphMap`) hides class names in DB|
|`morphTo()`|Comment|me: type+id|Resolves class from type|Eager load mixed types = query per type|
|`morphToMany/morphedByMany`|Post↔Tag|pivot + taggable_type|JOIN pivot+type|Tags on posts AND videos|

```php
class User extends Model {
  public function orders(): HasMany { return $this->hasMany(Order::class); }
  public function profile(): HasOne { return $this->hasOne(Profile::class); }
  public function roles(): BelongsToMany {
    return $this->belongsToMany(Role::class)->withTimestamps()->withPivot('granted_by'); }
}
class Comment extends Model { public function commentable(): MorphTo { return $this->morphTo(); } }

User::with('orders')                                   // eager
  ->whereHas('orders', fn($q)=>$q->where('status','paid')) // EXISTS subquery filter
  ->withCount('orders')                                // orders_count, 1 query
  ->withExists('orders')                               // boolean, no load
  ->withSum('orders','total')->withAvg('orders','total')
  ->has('orders','>=',3)->doesntHave('orders')
  ->get();
$user->orders()->create([...]);        // user_id auto-set, mass-assignment rules apply
$user->roles()->syncWithoutDetaching([$roleId]);
Order::whereBelongsTo($user)->get();   // readable FK filter
```

### §7.1 Model essentials grid (10-yr layer)

| Area | Must-know |
|---|---|
|Conventions|Table=plural snake (`OrderItem→order_items`), PK `id`, FK `order_id`, timestamps `created_at/updated_at`; override `$table,$primaryKey,$keyType='string',$incrementing=false` (UUID/ULID: `HasUuids/HasUlids`)|
|Casts|`protected function casts(): array` (11+) / `$casts`: int, bool, array, json, datetime, `immutable_datetime`, decimal:2, encrypted, enum class, custom cast class; `date` cast; attribute mutators/accessors `Attribute::make(get:,set:)`|
|Hidden/visible|`$hidden=['password','remember_token']`; API Resources preferred over model JSON|
|Scopes|Local `scopePaid($q)` → `Order::paid()`; global scope (tenant/soft-delete) - `withoutGlobalScope()` escape hatch, test it|
|Events/observers|creating/created/updating/updated/deleting/deleted/restoring; observer class; `Model::withoutEvents(fn)`; events do NOT fire on QB mass update 🔴|
|Soft deletes|`SoftDeletes`, `deleted_at`, `withTrashed()/onlyTrashed()/restore()/forceDelete()`; unique index + soft delete collision trap|
|Timestamps|`$timestamps=false`; touch parent `$touches=['order']`; `touch()`|
|Chunking|`chunk(1000,fn)`, `chunkById`, `lazy()`, `cursor()` (generator, 1 model in memory, no eager load) - big exports|
|Upsert|`upsert(rows, uniqueBy, updateCols)`, `updateOrCreate`, `firstOrCreate` (race: needs unique index)|
|Transactions|`DB::transaction(fn()=>..., attempts: 3)` auto-rollback+deadlock retry; `lockForUpdate()` pessimistic, version column optimistic|
|Pagination|`paginate(15)` default per-page 15 length-aware (COUNT query) · `simplePaginate` no count · `cursorPaginate` stable+fast deep pages|
|Collections|`collect()`, map/filter/groupBy/keyBy/pluck; Eloquent Collection vs base; filtering loaded data in PHP when SQL should 🔴|

🔵 *"hasMany/belongsTo one-to-many, belongsToMany with pivot many-to-many, morph only when one table truly belongs to several types - accepting no FK constraint."*

---

## §8 Q7 N+1: find, fix, prevent
> 🇧🇩 সহজ বাংলায়: N+1 মানে একটা query-র পরে প্রতি row-র জন্য আলাদা query; eager load দিয়ে দুই query-তেই শেষ করো।

```
🔴 100 orders, loop $o->user->name      🟢 Order::with('user')->get()
   query1: SELECT * FROM orders            query1: SELECT * FROM orders
   query2..101: SELECT * FROM users        query2: SELECT * FROM users WHERE id IN(1..100)
                WHERE id=? ×100            = 2 queries. 1000 rows still 2. 🛒
```
| Tool | Use |
|---|---|
|`with('user')`, `with(['user','items.product'])`|Eager, nested = +1 query per relation level|
|`with(['items'=>fn($q)=>$q->where('qty','>',0)->latest()])`|Constrained eager load|
|`with('user:id,name')`|Column subset 🔴 MUST include PK/FK keys both sides (`orders.user_id` selected, `users.id`) else relation=null silently|
|`load('items')` / `loadMissing('items')`|Lazy eager load after fetch; loadMissing skips loaded|
|`withCount/withExists/withSum/withAvg`|Aggregates without hydrating collections|
|`whereHas/has`|Filter by relation existence (EXISTS), don't load then filter in PHP|
|`Model::preventLazyLoading(!app()->isProduction())`|Dev/test: lazy load throws `LazyLoadingViolationException` good. Also `preventSilentlyDiscardingAttributes`, `preventAccessingMissingAttributes` (strict mode trio)|
|Detect|Debugbar, Telescope, `DB::listen`, query log, `DB::enableQueryLog()` in test assert query count, slow log + APM|
|Not N+1 but cousins|Eager-load-everything bloat · `count($user->orders)` loads all vs `$user->orders()->count()`/`withCount` · property in loop vs method query each call · API Resource accessing unloaded relation per item|

Will view/resource touch relation per row? YES→`with()` · only count/exists→`withCount/withExists` · filter only→`whereHas` · maybe→`loadMissing` at use site.
🔵 *"N+1 = 1 + N lazy queries; eager load with `with()`, counts via `withCount`, `preventLazyLoading` outside prod catches regressions."*

---

## §9 Q8 QUERY BUILDER vs ELOQUENT vs RAW
> 🇧🇩 সহজ বাংলায়: Query Builder, Eloquent আর raw SQL: কোন কাজে কোনটা, গতি আর পরিষ্কার code-এর ভারসাম্য।

| Dimension | Eloquent | Query Builder `DB::table()` | Raw `DB::select()` |
|---|---|---|---|
|Returns|Model objects, casts, relations|stdClass rows / scalar|stdClass rows|
|Events/observers|Fire|🔴 Do NOT fire on mass update/delete|Do not fire|
|Mass assignment guard|Yes|N/A (explicit columns)|N/A|
|Speed/memory|Hydration overhead per row|Leaner|Leanest, full control|
|🟢 Best|CRUD, domain, relations, scopes|Reports, joins, aggregates, bulk insert/update, subqueries|Window functions, CTEs, DB-specific (JSON ops, `ON CONFLICT`), tuned SQL|
|🔴 Risk|N+1, loading 100k models to sum in PHP|Losing domain logic/events silently|Injection if interpolated - ALWAYS bindings `?`/named, never `"$id"`|

```php
Order::paid()->with('user')->latest()->paginate(20);                    // domain
DB::table('orders')->join('users','users.id','=','orders.user_id')
  ->selectRaw('users.name, SUM(orders.total) AS revenue')
  ->where('orders.status','paid')->groupBy('users.name')
  ->orderByDesc('revenue')->limit(10)->get();                           // report
DB::select('SELECT * FROM orders WHERE id = ?', [$id]);                 // raw+bindings
// Index that makes report fast: (status, created_at) or (user_id,status)
```
Bulk: `insert([...1000 rows])` 1 query vs model create ×1000 · `update()` QB 1 query no events vs model loop events+timestamps.
🔵 *"Eloquent for domain, query builder for reporting/bulk, raw with bindings only for DB-specific features."*

---

## §10 Q9 MASS ASSIGNMENT
> 🇧🇩 সহজ বাংলায়: Mass assignment মানে একসাথে অনেক field ভরা; ব্যবহারকারী যেন নিজের বিল নিজে লিখতে না পারে।

| Defence layer | Rule |
|---|---|
|Model|`protected $fillable=['name','email','password'];` allow-list 🟢. `$guarded=['id','is_admin']` deny-list 🟡 forget one = hole. `$guarded=[]` 🔴 only seeders/factories context, never request data|
|Controller|`Model::create($request->validated())` - validated keys only, NEVER `$request->all()`|
|Privileged fields|Set explicitly after authorization: `$user->is_admin=true; $user->save();`|
|Bypass|`forceFill()`/`forceCreate()` bypass guard - admin/internal code only, grep in review|
|Strict dev|`Model::preventSilentlyDiscardingAttributes()` throws when fillable drops a key - catches typos in dev|
|Test|POST register with `is_admin=1,role=admin,balance=99999` → assert ignored in DB|

Attack: registration + `$guarded=[]` + `all()` → attacker `role=admin` = privilege escalation. Validation alone does NOT protect if you still pass `all()`.
🔵 *"Allow-list `$fillable` + only `validated()` data, so injected `is_admin` can never be mass-assigned."*

---

## §11 Q10 MIGRATIONS IN PRODUCTION: expand→backfill→contract
> 🇧🇩 সহজ বাংলায়: চলন্ত production-এ migration: আগে নতুন column, তারপর ডেটা ভরো, শেষে পুরনোটা সরাও।

```
STEP1 EXPAND            STEP2 BACKFILL+DUAL-WRITE     STEP3 CONTRACT (later deploy)
add nullable col   ──▶  chunked job copies old→new ──▶ make NOT NULL, drop old col
add index               code writes BOTH, reads new   old code gone by now
old code ✅ new ✅      fallback to old               new code ✅ only
└──────── old + new app versions coexist during rolling deploy ────────┘
```
| Change | Safe? | Method |
|---|---|---|
|New table, nullable column, new index (small table)|🟢 Additive|Single deploy|
|Index on huge table|🟡|Postgres `CREATE INDEX CONCURRENTLY` (outside transaction, raw statement); MySQL online DDL / pt-osc/gh-ost; low-traffic window|
|NOT NULL column|🟡|Add nullable+default or backfill then alter; direct NOT NULL no default on populated table = error/lock|
|Rename/drop column, type change, rename table|🔴 One-shot|Expand-contract across deploys; old workers/queue jobs still reference old name|
|Data backfill in migration|🟡|Chunk `chunkById(1000)`, idempotent, or separate job/command; huge backfill in migration blocks deploy|
|Edit already-run migration|🔴 NEVER|Environments drift; create new migration|
|`migrate:fresh`/blind `rollback` in prod|🔴|Data loss. Prod: `php artisan migrate --force` in pipeline, `migrate:status` to inspect|
|FK constraint add|🟡|Orphan rows fail it; clean first; index FK columns|
|Enum column change|🟡|MySQL enum alter = table rebuild risk; prefer varchar+app enum+check constraint|

```php
Schema::table('orders', fn(Blueprint $t)=>$t->string('status_v2')->nullable()->index());
// deploy dual-write → backfill job (chunked, idempotent) → switch reads
// NEXT release: ->change() NOT NULL + dropColumn('status')
```
🔵 *"Expand-migrate-contract: add nullable, dual-write, backfill in chunks, switch reads, drop old next deploy - migration must survive old+new code together."*

---

## §12 Q11 QUEUES: numbers, config, idempotency
> 🇧🇩 সহজ বাংলায়: Queue মানে ভারী কাজ পরে করার লাইনে রাখা; কাজ দুইবার চললেও যেন ক্ষতি না হয় সেটাই idempotency।

```mermaid
flowchart LR
    C["Controller"] -->|"dispatch()->afterCommit()"| Q[("Queue<br/>Redis/DB/SQS")]
    Q --> W1["Worker 1"] & W2["Worker 2"]
    W1 -->|success| D["Done"]
    W1 -->|exception| R{"tries left?"}
    R -->|yes, backoff| Q
    R -->|no| F[("failed_jobs")]
    F -->|"fix cause, queue:retry"| Q
    H["Horizon 📹 Redis only"] -.-> Q
```

### §12.1 Config numbers (defaults: know cold)

| Knob | Default | Meaning / rule |
|---|---|---|
|Connection default|`QUEUE_CONNECTION=database` (11+ skeleton; older `sync`)|sync=inline, local/test only 🔴 prod. Drivers: sync, database, redis, sqs, beanstalkd, null|
|`retry_after` (database/redis config)|**90s** |Job reserved; if worker dies, re-released after 90s. **MUST be > job timeout** else parallel duplicate run|
|Job `$timeout`|Worker `--timeout=60` default; job property overrides|Worker kills job after timeout (pcntl alarm); timeout exception = failed attempt|
|Job `$tries`|Worker `--tries=1` historically; job `$tries` overrides; `--tries=3` common|Attempts before failed_jobs. `retryUntil()` time-based alternative|
|`backoff()` / `$backoff`|0 default; array e.g. `[10,30,60,300]`s|Wait between attempts; exponential+jitter for downstream outages|
|Worker `--sleep`|3s|Poll wait when queue empty (database driver)|
|Worker `--memory`|128MB |Worker restarts itself past limit (leak guard)|
|Worker `--max-time` / `--max-jobs`|0 (unbounded)|Recycle workers periodically in prod|
|`queue:work --queue=high,default,low`|Priority order|High drained first; separate workers per priority to avoid starvation|
|Unique job|`ShouldBeUnique`, e.g. `public int $uniqueFor=3600;` lock secs|Cache lock prevents duplicate dispatch; `ShouldBeUniqueUntilProcessing`|
|Batching|`Bus::batch([...])->then/catch/finally`|Needs `job_batches` table; progress/cancel|
|Chaining|`Bus::chain([A,B,C])`|Sequential, stop on failure|
|Rate limit job middleware|`RateLimited`, `WithoutOverlapping`, `ThrottlesExceptions`|Job middleware in `middleware()` method|
|Horizon|Redis only; `horizon:work`, auto-balancing, metrics snapshot 5min|Dashboard `/horizon` gate-protected; supervisors per queue, `maxProcesses`, balance strategies simple/auto/false|
|Deploy|`php artisan queue:restart`|Sets restart signal; workers finish current job, exit, supervisor (systemd/Supervisor/Horizon) restarts with new code. Forget = old code for hours 🔴|
|Failed|`failed_jobs` table, `queue:failed`, `queue:retry {id\|all}`, `queue:flush`, `queue:prune-failed`|Job `failed(Throwable $e)` hook: alert/mark state|

### §12.2 Job anatomy + rules

```php
class SendInvoiceEmail implements ShouldQueue {
  use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
  public int $tries = 5; public int $timeout = 60;
  public function backoff(): array { return [10,30,60,300]; }
  public function __construct(public int $invoiceId) {}   // ID, not whole model 🟢
  public function handle(Mailer $mailer): void {          // DI works in handle()
    $invoice = Invoice::find($this->invoiceId);
    if (!$invoice || $invoice->email_sent_at) return;     // idempotent guard 🟢
    $mailer->send($invoice);
    $invoice->update(['email_sent_at'=>now()]);
  }
  public function failed(Throwable $e): void { /* alert */ }
}
SendInvoiceEmail::dispatch($id)->onQueue('emails')->delay(now()->addMinutes(5))->afterCommit();
```
|Rule|Why|
|---|---|
|At-least-once delivery|Worker crash after side-effect, before ack → retry → duplicate. Idempotency key/unique DB constraint/check-before-act mandatory for money/email|
|`afterCommit()` / `ShouldDispatchAfterCommit`|Dispatch inside transaction: worker may run before row committed → model not found 🔴|
|Pass IDs, not models|SerializesModels re-fetches fresh; stale/large payload, deleted model → `ModelNotFoundException` (set `$deleteWhenMissingModels=true` to discard)|
|`release(seconds)`|Manual requeue without counting as failure path (rate-limit wait)|
|Queue 🟢|Email, PDF, image resize, webhook delivery, exports, notifications - slow/external/retryable|
|Queue 🔴|User needs result now (validation, payment decision) → sync, or 202 + status polling|
|Exactly-once|Does not exist across systems; idempotent consumer + unique constraint is the answer|

**Queue vs sync vs event-listener-queued:** result needed now→sync · side effect, retryable→queued job/listener · must survive deploy→queue (DB/Redis), not in-process.
🔵 *"Queues are at-least-once, so jobs are idempotent with guards/unique keys, tries+backoff set, `retry_after` above timeout, dispatch after commit, workers restarted on deploy."*

---

## §13 Q12 CACHE: drivers, patterns, stampede
> 🇧🇩 সহজ বাংলায়: Cache মানে তৈরি উত্তর জমিয়ে রাখা যাতে বারবার হিসাব না লাগে; বদলালে পুরনোটা ফেলতে হয়।

### §13.1 Driver matrix

| Driver | Store | Tags? | Locks? | 🟢/🔴 |
|---|---|---|---|---|
|`array`|In-process memory, per request|||Tests only; nothing shared|
|`file`|disk `storage/framework/cache`|🔴||Single server, small; slow-ish, no tags|
|`database`|DB table `cache`|🔴||11+ skeleton default `CACHE_STORE=database`; OK small, DB load|
|`redis`|Redis|| atomic|🟢 Prod default choice: fast, tags, locks, shared across servers|
|`memcached`|Memcached|||Fast, no persistence, eviction|
|`dynamodb`|AWS DynamoDB|🔴||Serverless AWS|
|`octane`|Swoole table, in-memory shared workers||-|Octane only, per-server|
|`null`|Discards|-|-|Disable cache debugging|

### §13.2 Patterns + numbers

```php
$products = Cache::remember("products:cat:{$catId}", now()->addMinutes(10),
    fn()=>Product::where('category_id',$catId)->get());       // cache-aside
Cache::rememberForever($k, fn()=>...);                        // 🔴 only w/ explicit invalidation
Cache::forget("products:cat:{$catId}");                       // invalidate on write (observer/event)
Cache::tags(['products'])->flush();                           // Redis/Memcached only
Cache::lock("rebuild:{$catId}", 10)->block(5, fn()=>rebuild()); // stampede lock: ttl 10s, wait 5s
Cache::add($k,$v,60);        // only if absent (atomic on redis) — simple locks/once-flags
Cache::increment('views:'.$id); // atomic counters (redis/db)
```
|Concept|Truth|
|---|---|
|Cache-aside|Check cache→miss→load DB→store+TTL→serve. App owns invalidation|
|TTL|Safety net, not invalidation strategy. Short TTL + explicit forget on write, together|
|Key design|`products:cat:5:locale:bn:tenant:9:v2` namespaced, versionable 🔴 missing user/tenant/locale = cross-user leak|
|Stampede|Hot key expires, 1000 requests rebuild simultaneously → DB crush. Cure: lock + re-check cache INSIDE lock (else every waiter rebuilds), TTL jitter ±10–20%, stale-while-revalidate (`Cache::flexible` Laravel 11+: fresh/stale windows), pre-warm|
|Never cache|Source of truth (eviction!), per-user sensitive w/o user in key, huge objects w/o memory math, negative results forever|
|Config/route/view cache|`config:cache route:cache view:cache event:cache` prod deploy; `optimize:clear` local. 🔴 `env()` outside config files returns null once config cached - read config() only|
|Session/cache/queue Redis|Separate DB indexes/prefixes; cache eviction policy must not evict queue/session (separate instances ideally)|

🔵 *"Cache-aside with `remember`, explicit invalidation on write, TTL as safety net, lock/jitter against stampede, keys carry tenant/user/locale."*

---

## §14 Q13 POLICIES vs GATES
> 🇧🇩 সহজ বাংলায়: Policy আর Gate দিয়ে ঠিক হয় কে কী করতে পারবে; পর্দায় button লুকানো নিরাপত্তা না।

| | Gate | Policy |
|---|---|---|
|Shape|Closure `Gate::define('access-admin', fn(User $u)=>$u->isAdmin())`|Class per model: `OrderPolicy::view/update/delete/restore/forceDelete/create/viewAny`|
|For|Global/model-less abilities|Model-bound rules: ownership, status, tenant|
|Discovery|Defined in provider boot|Auto: `App\Models\Order`→`App\Policies\OrderPolicy`; or `Gate::policy()` explicit|
|Check|`$user->can('access-admin')`, `Gate::allows/denies`, `@can`| `Gate::authorize('view',$order)` 403 (`$this->authorize` needs AuthorizesRequests trait) · `$user->cannot('update',$order)` · Blade `@can('update',$order)` · route `can:update,order` MW|
|Guest|Nullable `?User $user` param allows guest check|Same; default deny if type non-nullable and guest|
|`before()`|Gate::before admin superpower|Policy `before(User $u,string $ability)` return true/false/null 🔴 admin bypass accidentally crossing tenant isolation|
|Response|bool or `Response::allow()/deny('msg')/denyWithStatus(404)`|Same; deny-as-404 hides existence (IDOR probing)|
|Lists|-|🔴 Fetch-all + policy-filter in PHP. 🟢 Scope query: `Order::where('user_id',auth()->id())` / global tenant scope|

```php
class OrderPolicy {
  public function view(User $u, Order $o): bool { return $u->id===$o->user_id || $u->isAdmin(); }
  public function update(User $u, Order $o): bool { return $u->id===$o->user_id && $o->status==='draft'; }
}
```
AuthN (who: session/Sanctum token) ≠ AuthZ (allowed: policy). UI hiding = cosmetics. Test matrix: owner / other user 403 / admin / guest 401.
🔵 *"Gates global, policies per-model; authorize server-side, scope list queries, never trust UI hiding."*

---

## §15 Q14 FORMREQUEST VALIDATION
> 🇧🇩 সহজ বাংলায়: FormRequest-এ validation (যাচাই) আলাদা রাখো: কে পাঠাতে পারবে, কোন field বৈধ, তারপর শুধু বৈধ ডেটা নাও।

```mermaid
flowchart LR
    A["Request"] --> B["authorize()<br/>403"] --> C["prepareForValidation()<br/>trim/merge/cast"] --> D["rules()<br/>422 / 302+errors"] --> E["passedValidation()<br/>hook"] --> F["Controller<br/>validated() only"]
```
```php
class StoreOrderRequest extends FormRequest {
  public function authorize(): bool { return $this->user()->can('create', Order::class); }
  public function rules(): array { return [
    'customer_id'=>['required','exists:customers,id'],   // 🟡 scope exists to tenant!
    'items'=>['required','array','min:1'],
    'items.*.product_id'=>['required','exists:products,id'],
    'items.*.qty'=>['required','integer','min:1','max:100'],
    'note'=>['nullable','string','max:500'],
    'email'=>['required','email','unique:users,email'],
    'password'=>['required','confirmed', Password::min(8)->mixedCase()->numbers()],
    'starts_at'=>['required','date','after:today'],
    'status'=>['required', Rule::in(['draft','paid'])], // or Rule::enum(OrderStatus::class)
    'avatar'=>['nullable','image','mimes:jpg,png','max:2048'], // KB 🔢
  ];}
  protected function prepareForValidation(): void { $this->merge(['note'=>trim((string)$this->note)]); }
  public function messages(): array { return ['items.required'=>'Add at least one item.']; }
}
public function store(StoreOrderRequest $r) { $o = Order::create($r->validated()); }
```
|Rule family|Examples|
|---|---|
|Presence|required, nullable, sometimes, present, filled, required_if, required_with, prohibited|
|Type|integer, numeric, string, boolean, array, email, url, uuid, date, json, file/image|
|Size|min/max/between/size (string=chars, numeric=value, array=count, file=KB 🔴 context-dependent), digits|
|DB|exists:table,col, unique:table,col,ignoreId; scoped: `Rule::exists('customers','id')->where('tenant_id',$tid)` 🟢|
|Custom|Rule objects (`invokable rule`), closure rules, `Rule::enum`, regex (last resort)|
|Error shape|API 422 `{message, errors:{field:[...]}}`; web 302 back + session errors + old input; nested path `items.0.qty`|
|Boundary|Shape validation here; business invariant (stock, balance) in service + transaction/lock - validation cannot prevent race 🔴|

🔴 `$request->all()` after validating · unscoped `exists` validates other tenant's id · validate in controller ×5 places.
🔵 *"FormRequest holds authorize+prepare+rules; controller receives only `validated()`, APIs get consistent 422s."*

---

## §16 Q15 EVENTS + LISTENERS
> 🇧🇩 সহজ বাংলায়: Event মানে ঘোষণা যে কিছু ঘটেছে; listener সেই অনুযায়ী পাশের কাজ করে, মূল কাজ সরাসরি code-এই থাকে।

```mermaid
flowchart LR
    S["Checkout service<br/>transaction commits"] -->|"OrderPlaced::dispatch"| E["Event"]
    E --> L1["SendConfirmation<br/>ShouldQueue 📧"]
    E --> L2["NotifyWarehouse<br/>ShouldQueue"]
    E --> L3["AuditLog<br/>sync/queued"]
    E -.->|"🔴 NOT core"| P["Charge payment<br/>= direct call in txn"]
```
|Aspect|Truth|
|---|---|
|Register|11+: auto-discovery of listeners in `app/Listeners` (type-hinted handle) default; explicit `Event::listen` / provider `$listen` map ≤10|
|Queued listener|`implements ShouldQueue` + tries/backoff/queue props like jobs; failure retries independently, core flow unaffected|
|After commit|`ShouldDispatchAfterCommit` on event or dispatch after txn - listener reading uncommitted row 🔴|
|Order|Listeners run in registration order sync; 🔴 never depend on inter-listener order/state|
|Broadcasting|Separate: `ShouldBroadcast`, channels, Reverb/Pusher - realtime to frontend, channel auth callback|
|Model events/observers|Eloquent lifecycle hooks; observer per model; 🔴 hidden side-effects surprise - prefer explicit domain events for business|
|🟢 Use|Mail, notification, audit, cache invalidation, search index sync, analytics|
|🔴 Hurt|Core steps that must succeed together (payment+status), long event chains nobody can trace, silent failure of money step|

🔵 *"Events for decoupled side effects, queued when slow; core transactional steps stay explicit in a service."*

---

## §17 Q16 TESTING + FAKES
> 🇧🇩 সহজ বাংলায়: Test দিয়ে প্রমাণ করো code ঠিক আছে; fake দিয়ে আসল mail/queue না পাঠিয়েই যাচাই করা যায়।

| Fake | Replaces | Assert |
|---|---|---|
|`Mail::fake()`|Mailer|`assertSent(Mailable::class)`, `assertQueued`, `assertNothingSent`|
|`Queue::fake()`|Queue push|`assertPushed(Job::class)`, `assertPushedOn('emails',...)`, count|
|`Bus::fake()`|Dispatch/batch/chain|`assertDispatched`, `assertBatched`|
|`Event::fake()`|Listeners|`assertDispatched(OrderPlaced::class)` 🟡 faking events also fakes model events/observers side effects|
|`Notification::fake()`|Notifications|`assertSentTo($user, ...)`|
|`Storage::fake('s3')`|Disk|assertExists/missing; isolated temp disk|
|`Http::fake(['api.x/*'=>Http::response([...],200)])`|External HTTP 🔴 never real payment API in tests|`assertSent`, sequence responses, `preventStrayRequests()`|
|`Cache::fake()`/array driver, `Session` array|Cache/session|Fast, isolated|
|Time|`Carbon::setTestNow()`, `$this->travel(5)->minutes()`|Expiry/TTL tests deterministic|

```php
use RefreshDatabase; // migrate fresh per test (in-memory sqlite or test DB)
public function test_user_cannot_view_another_users_order(): void {
  $order = Order::factory()->for(User::factory())->create();
  $this->actingAs(User::factory()->create())
       ->getJson("/api/orders/{$order->id}")->assertForbidden();
}
public function test_checkout_queues_confirmation(): void {
  Queue::fake(); Mail::fake();
  $this->actingAs($user)->postJson('/api/checkout',$payload)->assertCreated();
  Queue::assertPushed(CallQueuedListener::class,   // listener → wrapper job
    fn($j)=>$j->class===SendOrderConfirmation::class);
  Mail::assertNothingSent(); // queued, not inline
}
// Factories: User::factory()->count(50)->create(); states ->admin(); sequences; recycle()
// Assert DB: assertDatabaseHas/Missing/Count/SoftDeleted; assertJsonPath/Fragment; assertValid/invalid
```
|Layer|Scope|Speed|
|---|---|---|
|Unit|One class, no framework boot (plain PHPUnit) / with app for container|ms|
|Feature|HTTP through kernel: routing+MW+policy+validation+DB|10–100ms|
|Browser|Dusk/Playwright E2E critical journeys only|seconds|
|🔴 Traps|Shared DB state/order-dependent · assert 200 only, no DB state · mock everything (integration broken, tests green) · testing framework itself · 100% coverage theatre|

🟢 Test: auth boundaries, tenant isolation, validation 422, money calc, idempotent job double-run, mass-assignment injection.
🔵 *"Feature tests for auth/validation/money with factories+fakes; fast, never touch real services."*

---

## §18 Q17 PHP 8 FEATURES GRID
> 🇧🇩 সহজ বাংলায়: PHP 8-এর নতুন সুবিধা: enum, readonly, type: ভুলের একেকটা ধরনই বন্ধ হয়ে যায়।

| Version | Feature | Example / use |
|---|---|---|
|8.0|Named arguments|`total(price:100, qty:2)`; skip optionals; 🔴 param rename = BC break for callers|
|8.0|Union types|`int\|float $price`; `false\|array` returns|
|8.0|match|`match($s){Status::Draft=>'Draft', default=>'?'}` strict `===`, exhaustive-ish, expression|
|8.0|Constructor promotion|`__construct(private Gateway $g, public int $id){}`|
|8.0|Attributes|`#[Route(...)]`, `#[SensitiveParameter]`; reflection-read metadata|
|8.0|Nullsafe `?->`, str_contains/starts_with/ends_with, mixed type, static return type|Kills strpos!==false bugs|
|8.1|**Enums**|`enum OrderStatus: string { case Draft='draft'; case Paid='paid'; }` backed/pure, methods, `cases()`, `from()/tryFrom()`; Eloquent enum cast|
|8.1|Readonly properties|`public readonly int $cents` set once (init scope)|
|8.1|First-class callable|`$fn = strlen(...);`|
|8.1|Intersection types `A&B`, never return, final class constants, fibers (async primitive, framework-level)|`function fail(): never { throw ...; }`|
|8.2|Readonly classes|`readonly class Money {...}` all props readonly DTO|
|8.2|DNF types `(A&B)\|C`, standalone null/false/true types, dynamic properties deprecated|Explicit `stdClass` exception|
|8.3|Typed class constants|`const string VERSION='1.0';`, `#[Override]`, `json_validate()`, Randomizer additions|Override typo = compile catch|
|8.4|Property hooks `public string $name { get => ...; }`, asymmetric visibility `public private(set)`, `new Foo()->bar()` no parens, `array_find/array_any/array_all`|Check framework/PHP version support before using|
|All|strict_types|`declare(strict_types=1);` per-file: affects calls MADE FROM that file 🔴 not into it; int→float widening still allowed|
|All|Types|scalar, nullable `?T`, void, iterable, callable, object, self/static/parent; property types catch null early|
|Money|🔴 float for money|Integer cents / decimal string / Money DTO|

```php
declare(strict_types=1);
enum OrderStatus: string { case Draft='draft'; case Paid='paid'; }
readonly class Money { public function __construct(public int $cents, public string $currency) {} }
class OrderService {
  public function __construct(private PaymentGateway $gateway) {}
  public function total(int|float $price, ?int $qty = null): float { return $price * ($qty ?? 1); }
}
```
🔵 *"Strict types, enums, readonly DTOs, promotion, match - whole bug classes (typo status, null, mutation) removed."*

---

## §19 Q18 COMPOSER + PSR-4
> 🇧🇩 সহজ বাংলায়: Composer package আনে, lock file ঠিক করে কোন version যাবে; PSR-4 বলে class কোথায় খুঁজতে হবে।

| Item|Truth|
|---|---|
|`composer.json`|Desired constraints: `"php":"^8.3"`, `"laravel/framework":"^13.0"` (^ = compatible: >=13.0 <14.0; ~13.2 = >=13.2 <14.0... ~ = last digit bump; exact pin; `*` 🔴)|
|`composer.lock`|Exact resolved versions+hashes. Apps: COMMIT both. Libraries: lock usually not committed|
|Prod install|`composer install --no-dev --optimize-autoloader` from lock, in CI/build, never `composer update` on prod 🔴|
|Update|`composer update vendor/pkg` locally → test → commit json+lock together|
|PSR-4|`"App\\":"app/"` namespace→folder; class `App\Models\Order`=`app/Models/Order.php`; name/file case mismatch = autoload fail on Linux 🔴|
|Autoload types|psr-4, classmap (authoritative `-o --classmap-authoritative` prod), files (helpers), psr-0 legacy|
|Scripts|`post-autoload-dump`: package:discover; custom scripts in json|
|Platform|`composer check-platform-reqs`; extensions ext-* declared|
|Vendor|Never edit `vendor/` 🔴 lost on install; fork/patch via repositories/patches if truly needed|
|Audit|`composer audit` CVE check in CI; `composer outdated`|

🔵 *"Production installs exact lock versions `--no-dev --optimize-autoloader`; updates local, lock committed."*

---

## §20 Q19 OPCACHE + PHP-FPM (+Octane contrast)
> 🇧🇩 সহজ বাংলায়: OPcache code-এর তৈরি রূপ জমিয়ে রাখে, PHP-FPM প্রতি request-এ নতুন করে শুরু করে; Octane উল্টোটা।

```mermaid
flowchart LR
    N["Nginx"] -->|"FastCGI unix socket / 127.0.0.1:9000"| P["PHP-FPM pool<br/>pm=dynamic"]
    P --> W1["Worker 1<br/>1 request"] & W2["Worker 2"] & W3["Worker N"]
    W1 --> O["Opcache<br/>bytecode RAM"]
    W1 --> DB[("DB")] & R[("Redis")]
    Q["Queue workers<br/>long-lived CLI"] --> DB
```
|Knob |Typical/default|Rule|
|---|---|---|
|`opcache.enable=1`|On prod, off/validate in dev|Bytecode cache; first hit compiles|
|`opcache.memory_consumption`|128MB default; 256MB common|Watch `opcache_get_status()` free memory, interned strings 8–16MB|
|`opcache.validate_timestamps`|1 dev; 0 prod fastest|0 ⇒ deploy MUST reload FPM (`systemctl reload php-fpm`) or old code serves 🔴|
|`opcache.revalidate_freq`|2s default|With validate=1, stat check interval|
|`pm` mode|dynamic (min/max spare) / static / ondemand|Static predictable for dedicated; ondemand saves RAM low traffic|
|`pm.max_children`|RAM ÷ avg worker RSS. e.g. 4GB usable ÷ 80MB ≈ 50 |Too high → OOM/swap death; too low → 502/queueing. Measure worker RSS|
|`pm.max_requests`|500–1000|Recycle worker, leak guard|
|`request_terminate_timeout`|e.g. 30–60s|Kill hung request; align Nginx fastcgi_read_timeout, DB timeouts|
|`memory_limit`|128M–512M per request typical|Per worker; ×max_children = worst-case RAM|
|`max_execution_time`|30s default CLI=0|Web guard; queue jobs use job timeout|
|Deploy sequence|Build → composer install → migrate --force → config/route/view:cache → reload FPM → `queue:restart` → Horizon terminate/restart|Order matters; maintenance mode for risky|
|Shared-nothing|Request ends: vars/statics/objects wiped|No cross-request leak; also no in-memory cache persistence (use Redis)|
|Octane (Swoole/RoadRunner/FrankenPHP)|App booted once, workers serve many requests|Faster, but singleton/static state leaks, memory leaks persist; scoped bindings, `Octane::tick`, flush state; DB connections long-lived|

🔴 Static var as cache across requests (FPM: gone; Octane: leak) · max_children huge · deploy without reload/restart.
🔵 *"Nginx→FPM pool shared-nothing, opcache holds bytecode; deploys reload FPM + restart queue workers."*

---

## §21 DECISION TREES (60-second senior)
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে সিদ্ধান্ত নেওয়ার ছবি: কোন পরিস্থিতিতে কোন পথ।

```
WHERE IS IT BROKEN? 401/419/429→middleware · 404→route/binding · 403→policy ·
 422→validation · 500→logs+station · 502→FPM pool · slow→query log: N+1? index? lock?
DATA ACCESS? domain/relations→Eloquent · report/bulk→QB · window/CTE→raw+bindings
SIDE EFFECT? must-succeed-together→service+txn · mail/audit/index→queued event/job
SLOW WORK? user waits→optimize/cache · user needn't wait→queue+202/poll
CACHE? read-heavy+slow-change→cache-aside+invalidate · per-user→key w/ user or don't
SCHEMA? additive→ship · rename/drop/NOT NULL→expand-contract multi-deploy
STATE? per-request→scoped · shared stateless→singleton · fresh→bind
AUTHZ? model rule→policy+scoped list query · global→gate · UI hide→never alone
```

## §22 🔴 TRAP WALL
> 🇧🇩 সহজ বাংলায়: যে ভুলগুলোতে ধরা খাওয়া নিশ্চিত, এক দেয়ালে।

- 🔴 `create($request->all())`+`$guarded=[]` → `is_admin=1` escalation.
- 🔴 Binding finds ≠ authorized; list without scope leaks all tenants.
- 🔴 `with('user:id,name')` missing FK keys → null relations.
- 🔴 `sync()` deletes pivot rows; `syncWithoutDetaching()` when adding.
- 🔴 `$order->items()` method in loop = query per call; property cached.
- 🔴 QB mass update skips model events/observers/timestamps-touch.
- 🔴 Dispatch in transaction without afterCommit; job assumes auth/session.
- 🔴 `retry_after(90) ≤ timeout(120)` → duplicate parallel job.
- 🔴 Singleton tenant/user state under Octane/queue → cross-user leak.
- 🔴 Logic/DB in provider `register()`; heavy `boot()` taxes every request.
- 🔴 Cache key without tenant/user/locale; TTL-only invalidation; stampede.
- 🔴 `env()` outside config + config:cache → null in prod.
- 🔴 Edit run migration; `migrate:fresh` prod; rename in one deploy.
- 🔴 `composer update` prod; no lock; edit vendor/.
- 🔴 Deploy w/o FPM reload (opcache validate=0) + `queue:restart`.
- 🔴 Float money; magic string status vs enum; `mixed/array` escape hatch.
- 🔴 Event listener does payment; chain spaghetti; order dependence.
- 🔴 Test asserts 200 only; real HTTP in tests; shared DB state.

## §23 🔵 INTERVIEW LINES
> 🇧🇩 সহজ বাংলায়: মুখে বলার তৈরি লাইন, বাংলায় মানে সহ।

- 🔵 Lifecycle + failure stations (§3). · Container bind/singleton/scoped (§4). · Register stocks, Boot cooks (§4). 🇧🇩 মানে: Request-এর যাত্রা আর কোন ধাপে কোন error; container থেকে বস্তু পাওয়া; register-এ সাজানো, boot-এ কাজ শুরু।
- 🔵 "Middleware onion, order is correctness." · "Binding resolves, policy authorizes." 🇧🇩 মানে: Middleware পেঁয়াজের খোসার মতো স্তরে স্তরে, ক্রমই ঠিক-ভুল ঠিক করে; binding model আনে, policy অনুমতি দেয়।
- 🔵 "N+1: 1+N → 2 with eager load; preventLazyLoading in dev." 🇧🇩 মানে: N+1 মানে 1+N query; eager load-এ 2টায় শেষ, dev-এ lazy loading বন্ধ করে ধরো।
- 🔵 "Eloquent domain, QB reports/bulk, raw+bindings exotic." 🇧🇩 মানে: সাধারণ কাজে Eloquent, report আর bulk-এ Query Builder, অদ্ভুত ক্ষেত্রে raw SQL বাঁধা মানসহ।
- 🔵 "Fillable + validated() - customer never writes the bill." 🇧🇩 মানে: শুধু অনুমোদিত field আর যাচাই করা ডেটা নাও; ব্যবহারকারী নিজের বিল নিজে লিখতে পারবে না।
- 🔵 "Expand, backfill, contract." · "At-least-once ⇒ idempotent jobs, retry_after>timeout." 🇧🇩 মানে: আগে নতুন, ডেটা ভরো, শেষে পুরনো সরাও; queue-র কাজ অন্তত একবার চলবেই ধরে idempotent বানাও।
- 🔵 "Cache-aside, invalidate on write, lock vs stampede." 🇧🇩 মানে: Cache আগে দেখো, না থাকলে বানিয়ে রাখো, বদলালে ফেলে দাও; একসাথে সবাই বানাতে গেলে lock দাও।
- 🔵 "Policies server-side; UI hiding is cosmetics." · "FormRequest: authorize, rules, validated()." 🇧🇩 মানে: অনুমতি server-এ যাচাই হয়, button লুকানো শুধু সাজ; FormRequest-এ অনুমতি, নিয়ম, তারপর যাচাই করা ডেটা।
- 🔵 "Events side effects; core steps explicit in transaction." 🇧🇩 মানে: পাশের কাজ event দিয়ে ছড়াও; মূল ধাপ transaction-এর ভিতরে সরাসরি code-এ রাখো।
- 🔵 "Feature tests, factories, fakes - auth/money paths first." 🇧🇩 মানে: Feature test দিয়ে পুরো পথ যাচাই করো, fake দিয়ে বাইরের সেবা আটকাও; auth আর টাকার পথ আগে।
- 🔵 "PHP8 enums/readonly/strict types remove bug classes." 🇧🇩 মানে: PHP 8-এর enum, readonly আর type ভুলের পুরো ধরনটাই বন্ধ করে দেয়।
- 🔵 "Lock file installs prod." · "FPM shared-nothing + opcache; reload+restart on deploy." 🇧🇩 মানে: Production-এ lock file অনুযায়ীই install হয়; FPM প্রতি request-এ নতুন, opcache তৈরি code জমিয়ে রাখে।

## §24 60-SECOND RECALL + DRILLS
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে পুরোটা বলা আর নিজেকে যাচাই করার drill।

```
0s 🚪 chain Door-Guards-Waiter-Chef-Store-Plate + code stations
10s 🧺 bind☕ singleton🫖 scoped🫖|🫖 + Register stocks Boot cooks
20s 🧅 101 vs 2, withCount, preventLazyLoading, FK-key trap
30s 🎟️ at-least-once, retry_after 90>timeout, backoff, afterCommit, queue:restart
40s 🧊+🔐+🧾 stampede lock · policy vs gate · fillable+validated
50s 🌉 expand-backfill-contract · 🧽 FPM wipe vs Octane scoped
60s 🔵 say one interview line aloud, no reading. Plate out 🍽️
```
|Drill|Answer|
|---|---|
|200 posts loop author name|201 queries → `with('author')` 2 + preventLazyLoading|
|TenantContext under Octane|scoped; singleton leaks, bind breaks set-once-read-elsewhere|
|timeout 120, retry_after 90|Duplicate parallel run; retry_after>timeout e.g. 180 + idempotent|
|`all()`+`guarded=[]`+is_admin|fillable + validated() + injection test|
|Rename col, zero downtime|Expand nullable→dual-write→backfill chunks→switch reads→contract later deploy|
|Binding, other's order, no policy|200 leak; policy→403 (or 404 hide)|
|`remember('dashboard')` per-user|Key lacks user/tenant → first user's data for all|
|Monthly revenue 1M rows|QB aggregate+index, no model hydration|

## §25 COVERAGE CHECKLIST Q#→§ (all 19 encoded)
> 🇧🇩 সহজ বাংলায়: কোন প্রশ্নের উত্তর কোন section-এ আছে তার তালিকা।

| Q | Topic question | § | Q | Topic question | § |
|---|---|---|---|---|---|
|Q1|Request lifecycle|§3 (+§0,1)|Q11|Queues/retries/Horizon|§12|
|Q2|Container bind/singleton/scoped|§4|Q12|Cache/TTL/stampede|§13|
|Q3|Providers register/boot|§4|Q13|Policies vs Gates|§14|
|Q4|Middleware write/order|§5|Q14|FormRequest validation|§15|
|Q5|Routing + model binding|§6|Q15|Events/listeners|§16|
|Q6|Eloquent relationships|§7|Q16|Testing/factories/fakes|§17|
|Q7|N+1/preventLazyLoading|§8|Q17|PHP 8 types/features|§18|
|Q8|QB vs Eloquent vs raw|§9|Q18|Composer/PSR-4/lock|§19|
|Q9|Mass assignment|§10|Q19|Opcache/PHP-FPM|§20|
|Q10|Migrations in production|§11|-|Drills/exit/interview lines|§21–24|

- [ ] Draw lifecycle + name station for 401/403/404/419/422/429/502.
- [ ] Bindings matrix + Octane leak; register vs boot.
- [ ] Relations grid incl. pivot/morph cost; property vs method.
- [ ] N+1 fix kit; QB/Eloquent/raw choice; fillable+validated.
- [ ] Expand-contract; queue numbers cold (90/60/128MB); cache drivers+stampede.
- [ ] Policy/gate, FormRequest, events boundary, fakes table.
- [ ] PHP8 grid, Composer prod flags, FPM max_children math.
- [ ] Said every 🔵 line aloud without reading.

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/laravel-php.md) · [Glossary](../glossary-bangla.md) · Prev: [Schema Design](schema-design.md) · Next: [Node + TypeScript](node-typescript.md)
