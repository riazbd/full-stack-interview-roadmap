# API + Auth + Security: Visual Cockpit

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/api-auth-security.md) · [Glossary](../glossary-bangla.md) · Prev: [React + Next.js](react-nextjs.md) · Next: [System Design](system-design.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে 0 নম্বর cockpit আর 1 নম্বর anchor wall: API মানে চুক্তি, দুই পক্ষই নিয়ম মানে।
> Authentication (তুমি কে) আর Authorization (তুমি কী করতে পারো) আলাদা রাখো, এই গুলিয়ে ফেলাই বড় trap।
> ধরে নাও প্রতিটা input (বাইরে থেকে আসা ডেটা) শত্রু, যাচাই না করে বিশ্বাস করা যাবে না।
> 🔴 trap, 🔵 বলার লাইন; OWASP grid আর drills শেষে আবার দেখো।

> **Source:** [topics/api-auth-security.md](../topics/api-auth-security.md) - 586 lines, **39 Qs, all encoded below** · Palace: **Embassy Gate**
> Legend: 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say aloud

**সূচি (Contents):**

- [0. ONE-GLANCE COCKPIT: 10 seconds](#0-one-glance-cockpit-10-seconds)
- [1. CONDENSED ANCHOR WALL: all 39 Qs in one screen](#1-condensed-anchor-wall-all-39-qs-in-one-screen)
- [2. REST CONTRACT MEGA-GRIDS](#2-rest-contract-mega-grids)
- [3. RELIABILITY: retries must not duplicate money](#3-reliability-retries-must-not-duplicate-money)
- [4. AUTHENTICATION: who are you?](#4-authentication-who-are-you)
- [5. AUTHORIZATION: what may you do? (every request, every object)](#5-authorization-what-may-you-do-every-request-every-object)
- [6. OWASP TOP 10:2025 MEGA-GRID: attack / example / defence each](#6-owasp-top-102025-mega-grid-attack--example--defence-each)
- [7. DEEP ATTACKS: mechanism → complete fix](#7-deep-attacks-mechanism--complete-fix)
- [8. VALIDATION · SECRETS · HEADERS: boundary discipline](#8-validation--secrets--headers-boundary-discipline)
- [9. DRILLS: answers encoded](#9-drills-answers-encoded)
- [🔴 10. TRAP WALL](#-10-trap-wall)
- [🔵 11. INTERVIEW LINES BANK](#-11-interview-lines-bank)
- [12. COVERAGE CHECKLIST: 39/39 Qs encoded](#12-coverage-checklist-3939-qs-encoded)

## 0. ONE-GLANCE COCKPIT: 10 seconds
> 🇧🇩 সহজ বাংলায়: পুরো বিষয় এক নজরে: API চুক্তি, authentication পরিচয়, authorization অনুমতি, আর সব input শত্রু।

```text
╔══════════════════════════════════════════════════════════════════════════════════════╗
║ CONTRACT   nouns+verbs · stateless · 201/202/204 · 401≠403 · 409/422/429 · no 200-err║
║            one error envelope {code,message,fields,request_id} · allowlist filters  ║
║ RELIABLE   POST retry → Idempotency-Key+unique constraint · token-bucket Redis 429  ║
║            webhook HMAC raw-body+timestamp+dedupe+ack-fast · timeout/backoff/jitter  ║
║ AuthN      session=instant revoke · JWT=stateless, expiry-bound, payload PUBLIC      ║
║   who?     short access 5–60m + rotating hashed refresh, reuse=revoke family         ║
║            cookie HttpOnly+Secure+SameSite · OAuth=delegated access, OIDC=identity  ║
║            API key hashed/scoped/rotatable · password Argon2id/bcrypt+MFA            ║
║ AuthZ      deny-default · RBAC capability + ABAC context + OBJECT check every time   ║
║   may?     tenant/owner FROM TOKEN, scoped query, 404 anti-enumerate, UI≠security    ║
║ OWASP 2025 A01 access · A02 config · A03 supply · A04 crypto · A05 injection         ║
║            A06 design · A07 auth · A08 integrity · A09 logging · A10 fail-closed     ║
║ ATTACKS    SQLi bind · XSS encode/DOMPurify/CSP · CSRF SameSite+token · SSRF allowlist║
║ BOUNDARY   allowlist validate → authZ → business rules → DB constraints · DTO fields ║
║            secrets manager/rotate/scan · HTTPS HSTS CSP nosniff frame-ancestors      ║
╚══════════════════════════════════════════════════════════════════════════════════════╝
   ONE SENTENCE: API=contract · AuthN proves identity · AuthZ per request+object · input hostile
```

```mermaid
flowchart TD
    subgraph REQ["📨 EVERY REQUEST — Embassy Gate pipeline"]
        A["1 TLS + headers"] --> B["2 rate limit<br/>token bucket Redis"]
        B --> C["3 AuthN who?<br/>session / JWT / API key"]
        C --> D["4 validate allowlist<br/>type range enum length"]
        D --> E["5 AuthZ may?<br/>role + attribute + OBJECT + tenant"]
        E --> F["6 business rules server-side<br/>price/total/limits recomputed"]
        F --> G["7 transaction + DB constraints<br/>unique check FK"]
        G --> H["8 audit log + safe response<br/>envelope, no leaks"]
        X["any error: FAIL CLOSED, deny"] -.-> E
    end
    subgraph CONTRACT["📜 CONTRACT"]
        I["REST nouns/verbs"] --- J["status codes"] --- K["pagination cursor/offset"] --- L["version additive vs breaking"] --- M["OpenAPI"]
    end
    subgraph REL["♻️ RELIABILITY"]
        N["idempotency key"] --- O["webhook HMAC+dedupe"] --- P["timeout retry breaker"]
    end
    CONTRACT --> REQ --> REL
```

## 1. CONDENSED ANCHOR WALL: all 39 Qs in one screen
> 🇧🇩 সহজ বাংলায়: 39টা প্রশ্নের উত্তর এক পর্দায় ছোট করে; বিস্তারিত পরের section-গুলোতে।

| # | Q | Anchor | 🔴 Kill-trap |
|---|---|---|---|
|1|REST resources| plural nouns, verbs=methods, stateless, nest≤2, action=sub-POST|verbs in URL, GET delete, POST-everything "RESTful"|
|2|Methods| safe/idempotent/cacheable matrix §2.2|DELETE 404 2nd time ≠ non-idempotent (state!)|
|3|Status codes| 201/202/204 · 401 who? 403 may-not · 409/422/429|200 `{success:false}`; 500 validation|
|4|Error envelope| code+safe message+fields+request_id everywhere|SQL/stack/path leak; branch on message text|
|5|Pagination| offset=page-numbers, cursor=feed/scale; cap+unique order|no ORDER BY; per_page=100000; COUNT always|
|6|Filter/sort/search| allowlist fields, bind values, index combos; LIKE% no index|ORDER BY `${input}` identifier injection|
|7|Versioning| additive free, breaking=/v2+deprecation sunset|rename field breaks mobile in wild|
|8|OpenAPI| spec→docs/types/mocks/contract tests; runtime still validates|hand docs lie; spec alone protects|
|9|Idempotency| same key retry→stored result, unique constraint race guard|new key/retry; check-then-insert race|
|10|Rate limit| token bucket Redis by user/key/IP, 429+Retry-After|in-memory/instance; IP-only NAT punishment|
|11|Webhooks| HMAC raw body, timestamp, dedupe event-id, ack-fast queue|verify after re-serialize; sync process timeout storm|
|12|Retry/timeout|timeout all, retry idempotent only, backoff+jitter, breaker|retry 4xx; retry in DB txn holding locks|
|13|Session vs JWT| revoke-instant state vs stateless expiry-bound; payload public|JWT modern=secure; localStorage JWT; long JWT session|
|14|Refresh rotation| rotate every use, hashed store, reuse→revoke family|never-expire refresh=permanent password|
|15|Cookie flags| HttpOnly XSS-read · Secure HTTPS · SameSite CSRF|HttpOnly prevents XSS itself (only reading)|
|16|OAuth/PKCE/OIDC| OAuth access, OIDC id_token identity, PKCE public client|OAuth=login; implicit/password grant; open redirect|
|17|API keys| entropy, shown once, hashed, scoped, rotate, audit|global key; plaintext; URL/frontend key|
|18|Passwords| Argon2id/bcrypt salt+slow, generic error, MFA, reset hashed|MD5/SHA256; encryption; email password|
|19|RBAC/ABAC/IDOR| role+context+object; tenant from token scoped query|hidden button=authZ; trust tenant_id input|
|20|Multi-tenancy| scope query/cache/file/job/index; RLS net; negative tests|scope reads not export/aggregate/update|
|21|A01 Access control| #1 deny-default object checks (+SSRF in 2025)|frontend-only check|
|22|A02 Misconfig| debug off, headers, private storage, least privilege|open bucket/.env; fix-before-launch no owner|
|23|A03 Supply chain| lockfile, scan CI, review deps, SBOM, CI least-priv|floating latest prod; ignore audit|
|24|A04 Crypto failures| TLS, Argon2id, AES-GCM managed keys, store less|Base64=encryption; home-made crypto|
|25|A05 Injection| input=data: bind, encode, allowlist structure|hand-escape quotes; WAF as fix|
|26|A06 Insecure design| threat-model, server decides price/limits/approval|perfect code, flawed design; client total|
|27|A07 Auth failures| throttle+MFA+breach-screen+session lifecycle|session in URL; no rotate on login (fixation)|
|28|A08 Integrity| verify signatures/SRI, schema-validate imports, protect CI|unserialize/pickle user input; unsigned update|
|29|A09 Logging/alerting| audit who/what/before-after, alert anomaly, off-box|log passwords/tokens; logs only on owned box|
|30|A10 Exceptional| fail closed, transact, generic errors, test failure paths|catch{return true} permission; swallow|
|31|SQLi deep| bound params, identifier allowlist, least-priv DB|ORM saves raw interpolation (it doesn't)|
|32|XSS deep| stored/reflected/DOM; escape+DOMPurify+CSP+HttpOnly|sanitize input only; admins trusted|
|33|CSRF deep| cookie-riding forged POST; SameSite+token+Origin; CORS≠|CORS prevents CSRF (simple form no preflight)|
|34|SSRF deep| server as internal proxy; https allowlist, block private IP hops|block "localhost" string only; DNS rebinding|
|35|File upload| magic bytes, rename, outside webroot, signed serve, scan|trust extension/MIME client claims|
|36|Validation| allowlist boundary type/range/enum, 422, DB backstop|frontend only; JSON type confusion|
|37|Mass assignment| DTO/fillable allowlist; role/tenant/balance server-set|`$guarded=[]`; create(request.all)|
|38|Secrets| manager inject, per-env, rotate-first-if-leaked, scan CI|NEXT_PUBLIC secret; delete commit=fix|
|39|Headers/transport| HTTPS HSTS CSP nosniff referrer frame-ancestors TLS1.2+|mixed content HTTP assets|

### Numbers bank

| Number | Meaning | Number | Meaning |
|---|---|---|---|
|**201/202/204**|created/async/no-content|**401 vs 403**|who? vs may-not|
|**409/422/429**|conflict/validation/rate|**5–60 min**|JWT access (15m typical)|
|**24h**|typical idempotency-key expiry|**5 min**|webhook timestamp freshness window|
|**max 100**|cap page limit server-side|**≤2 levels**|URL nesting|
|**~4KB / 604800s**|cookie / 7-day Max-Age example|**1s,2s,4s+jitter**|backoff shape|
|**169.254.169.254**|cloud metadata SSRF target|**A01–A10**|OWASP 2025 order §6|

---

## 2. REST CONTRACT MEGA-GRIDS
> 🇧🇩 সহজ বাংলায়: REST চুক্তির নিয়ম: noun দিয়ে ঠিকানা, verb দিয়ে কাজ, ঠিক status code, একই আকারের error।

### 2.1 Resources: nouns, verbs, stateless

```text
GET /orders · POST /orders · GET /orders/42 · PATCH /orders/42 · DELETE /orders/42
GET /orders/42/items (sub-resource) · POST /orders/42/cancel (rare true action ✅)
GET /invoices/{id}/payments · POST /invoices/{id}/approve (workflow step)
❌ GET /getOrders · POST /createOrder · GET /deleteOrder?id=42
Rules: plural lowercase hyphens · nest ≤2 (deeper → query filters) · stateless protocol:
  each request carries auth; session data may live DB/Redis looked up by cookie
⚡ REST CRUD public/partner/internal · GraphQL flexible nested reads · gRPC internal fast
   RPC action (cancel/approve/refund) = sub-resource POST, don't force fake CRUD
```
🔵 *"Nouns as resources, standard verbs, stateless - predictable/cacheable; actions sub-POST."*

### 2.2 Methods matrix: safe / idempotent / cacheable (from memory)

| Method | Use | Safe (no side-effect) | Idempotent (N×=1× state) | Cacheable | Body | Retry blind? |
|---|---|---|---|---|---|---|
|GET|read||| mainly|no||
|HEAD|headers only||||no||
|OPTIONS|capabilities/CORS preflight|||-|no||
|POST|create/action|| **double-charge** 🟡 key it| generally|yes| w/o key|
|PUT|replace whole (client URL=create-or-replace)||||yes||
|PATCH|partial set-fields||🟡 set status=paid / increment ||yes|design set, not ops|
|DELETE|delete|| ends deleted (2nd 404 OK)||rarely||

Why promises matter: browsers/proxies/CDN/retry/crawler/prefetch trust them - GET-that-deletes eventually fires.
🔵 *"GET safe+cacheable, PUT/DELETE idempotent, POST neither - key its retries."*

### 2.3 Status codes: every code used, when, retry?

| Code | When exactly | Client action | Example |
|---|---|---|---|
|**200** OK|read/update success w/ body|use body|GET/PATCH order|
|**201** Created|resource created + `Location` header|use new id|POST /orders|
|**202** Accepted|async job queued, not done|poll/webhook|export/report generation|
|**204** No Content|delete/update success, no body|-|DELETE /orders/42|
|301/302/307/308|redirect (permanent/temp, 307/308 keep method)|follow|moved resource, trailing slash|
|**400** Bad Request|malformed syntax/unparseable|fix, don't retry same|broken JSON|
|**401** Unauthorized|not authenticated: no/invalid/expired creds - *who are you?*|login/refresh token|expired JWT → refresh|
|**403** Forbidden|authenticated, not allowed - *may not*|don't retry, request access|cashier→admin report|
|**404** Not Found|missing OR hidden anti-enumeration|-|other tenant invoice (don't confirm)|
|**405/406/415**|method/media-type not allowed|fix request|PUT on read-only; wrong Content-Type|
|**409** Conflict|duplicate/state conflict|resolve state|SKU exists, already approved, idem in-progress|
|**422** Unprocessable|semantic validation failed, fields map|show field errors|email taken, qty<1|
|**429** Too Many|+ `Retry-After`, `X-RateLimit-*`|wait, backoff|login throttle, quota|
|**500**|unexpected server bug, generic body|retry later, report request_id|never stack/SQL leak|
|**502/503/504**|upstream bad/unavailable/timeout|retry backoff (idempotent)|provider down, deploy, slow upstream|
Rules: 2xx success · 3xx redirect · 4xx your fault don't retry unchanged · 5xx our fault retry may work. Never 200-error, never 500-validation, 404-vs-403 = security choice private resources.
🔵 *"201 created, 202 async, 401 unauthenticated, 403 unauthorized, 409 conflict, 422 validation, 429+Retry-After."*

### 2.4 Error envelope one shape, all endpoints

```json
{"error":{"code":"VALIDATION_FAILED","message":"Please fix the highlighted fields.",
 "fields":{"email":["Email is already taken."],"qty":["Must be at least 1."]},
 "request_id":"req_9f27c1"}}
```
| Field | Job |
|---|---|
|`code` stable machine|clients branch here, never message text (changes/translates)|
|`message` safe human|no SQL/stack/path/internal|
|`fields` 422 only|frontend maps → inputs, values preserved|
|`request_id`|support → exact server log line (full detail server-side)|
🔵 *"One envelope: code, safe message, fields, request_id; details logged, never leaked."*

### 2.5 Pagination offset vs cursor

| | Offset `?page=3&per_page=20` | Cursor/keyset `?cursor=…&limit=20` |
|---|---|---|
|SQL|`LIMIT 20 OFFSET 40`| `WHERE (created_at,id)<(:t,:id) ORDER BY created_at DESC,id DESC LIMIT 21`|
|Deep page|slow: DB scans skipped rows|index-fast any depth |
|Inserts between|shift → duplicates/missing|stable |
|Jump page 37| + total/pages| no random access|
|Total count|needed, COUNT expensive huge table|skip; `has_next` via fetch limit+1|
|Response|`data,total,page,per_page`|`data,next_cursor,has_next`|
|🟢|ERP admin grid "5 of 40"|feed, infinite scroll, sync/export, scale; txn history|
Both: cap limit (max 100), ORDER BY unique tiebreaker `id` or pages shuffle, matching composite index.
🔵 *"Offset page-numbers, cursor feeds/scale index-fast stable - capped, unique order."*

### 2.6 Filtering/sorting/search · Versioning · OpenAPI

```text
GET /orders?status=paid&branch_id=3&sort=-created_at&q=rahim
Allowlist: public name → column map (status enum-validated, sort created_at/total only)
Values = bound params ✅ · Identifiers (column/sort dir) CANNOT bind → allowlist or injection
Index common combos: (branch_id,status,created_at) · unknown params reject/ignore consistently
Search: LIKE '%q%' no normal index → full-text/trigram/engine at scale
❌ expose every column "flexibility" = unindexed query generator + schema leak
```
| Change | Version? | Process |
|---|---|---|
|Additive: new optional field/endpoint|no, backward compatible|ship|
|Breaking: remove/rename/type/meaning/stricter|yes `/v1→/v2` URI (visible/cacheable/routing; header alt cleaner, harder test/cache)|announce, Deprecation/Sunset headers, monitor, migrate, remove|
|Rename total_amount→total|add total, keep old deprecated, remove v2|mobile/partner can't force-update|
|Internal one client deploy-together|evolve faster|still no silent breaking; share logic, version contract only, don't copy codebase|
OpenAPI: spec endpoints/schemas/errors → generated docs, TS types, SDK, mocks, contract tests; web+mobile+partner build vs mock while backend pending. Runtime Zod/FormRequest enforces - spec alone no protection. Tiny internal: shared TS types+tests may suffice.
🔵 Filter: *"Allowlist + validated values + indexes; never raw input into SQL structure."*
🔵 Version: *"Additive no bump; breaking new URI + deprecation window."*
🔵 OpenAPI: *"Contract generates docs/types/mocks/tests; runtime validation enforces."*

---

## 3. RELIABILITY: retries must not duplicate money
> 🇧🇩 সহজ বাংলায়: Reliability মানে ব্যর্থ হলেও ক্ষতি না: retry-তে টাকা দুইবার কাটবে না, চাপ বাড়লে rate limit থামাবে।

### 3.1 Idempotency keys sequence

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant DB as DB unique key
    C->>S: POST /payments Idempotency-Key uuid-9f27
    S->>DB: insert key scoped user+endpoint
    alt not seen
        DB-->>S: wins insert
        S->>S: process charge, store key+response atomically
        S-->>C: 201 payment id (network may eat this)
    else seen completed
        S-->>C: stored response, SAME payment id
    else seen in-progress
        S-->>C: 409 or wait
    else same key different body
        S-->>C: 422 client bug
    end
    Note over C,S: retry reuses SAME key · keys expire ~24h
```
Why: server processed, response lost, client MUST retry → without key duplicate order/double charge. Unique constraint = real concurrency guard (two retries race, one insert wins). Payments/orders/refunds/irreversible POST 🟢; GET/PUT/DELETE naturally idempotent.
🔴 New key per retry · check-then-insert no constraint · key unscoped across users.
🔵 *"Unique key per intended operation, stored result under unique constraint, retry returns original."*
Drill double-charge layers: key+unique → txn+unique payment reference backstop → reconciliation job detects duplicates.

### 3.2 Rate limiting algorithms compared

| Algorithm | How | Burst behaviour | Use |
|---|---|---|---|
|Fixed window|count per clock window (100/min)|boundary burst 2× (end+start)|simple quotas|
|Sliding window|rolling window weighted/log|smoother, costlier|fairer limits|
|**Token bucket**|bucket N tokens, refill r/sec, request costs 1|burst to bucket size, steady avg r|most common API/login|
|Leaky bucket|queue drains fixed rate|smooth output, adds latency|downstream protection|

```text
Store: Redis atomic incr+expiry / token-bucket script — shared, NOT per-instance memory
  (in-memory: limit × instances, resets deploy 🔴)
Key order: user id / API key > IP (IP alone punishes shared NAT/office)
Response: 429 + Retry-After secs + X-RateLimit-Limit/Remaining/Reset
Per-endpoint: login strict account+IP lockout/backoff · reads generous · exports/expensive strict
Place: gateway/middleware general · app business per-tenant quota
≠ authorization, ≠ fix for expensive query · protects abuse/stuffing/scraping/retry-loops/cost
```
🔵 *"Token bucket Redis by user/key, strict auth/expensive, 429+Retry-After."*

### 3.3 Webhooks send + receive

```mermaid
sequenceDiagram
    participant P as Provider
    participant R as Receiver public endpoint
    participant Q as Queue
    P->>R: POST event, X-Signature HMAC, X-Timestamp, X-Event-Id
    R->>R: 1 verify HMAC_SHA256(secret, ts + raw_body) constant-time
    R->>R: 2 reject timestamp older than 5 min (replay)
    R->>R: 3 dedupe event-id stored (at-least-once)
    R->>R: 4 validate schema, re-fetch amount if money
    R-->>P: 2xx fast ack
    R->>Q: heavy work queued, idempotent txn transition
    Note over P,R: non-2xx/timeout: sender retries exp backoff+jitter hrs/days, dead-letter+alert
```
🔴 Verify after JSON parse/re-stringify (bytes change → fail → dev disables verify) · trust payload amount/status for money · sync processing timeout → retry storm · fake "payment.succeeded" POST w/o signature.
Receiver checklist order: raw→HMAC→timestamp→dedupe→schema→re-verify amount→idempotent txn→ack fast→audit.
🔵 *"HMAC raw body, stale-timestamp reject, dedupe id, ack fast queue - at-least-once so idempotent."*

### 3.4 Timeouts / retries / breaker ⏱

| Rule | Detail |
|---|---|
|Timeout everything|shorter than caller's timeout; no timeout = threads/connections pile forever|
|Retry only|idempotent (GET/PUT/DELETE) or keyed POST, on network/5xx; never 4xx validation/auth|
|Backoff|exponential 1s,2s,4s… + jitter (desync clients) + max attempts/total deadline budget|
|Circuit breaker|repeated failures → open, fail fast cooldown, half-open probe|
|🔴|instant retries amplify outage (storm) · retry inside DB txn holding locks|
Scenario: SMS provider slow → timeout+breaker, order fast, SMS queued later not blocking checkout.
🔵 *"Timeouts all, idempotent retries backoff+jitter, breaker fail-fast."*

---

## 4. AUTHENTICATION: who are you?
> 🇧🇩 সহজ বাংলায়: Authentication মানে তুমি কে তা প্রমাণ: session, JWT, cookie, OAuth, password-এর নিয়ম।

### 4.1 Auth options mega-comparison: storage / expiry / revocation

| | Session cookie | JWT access | JWT+rotating refresh | OAuth2/OIDC | API key |
|---|---|---|---|---|---|
|Who|web human same-site|API/mobile/service|mobile/SPA/API human|delegated/social/SSO/machine|partner server/machine|
|Credential|random session id cookie|signed `header.payload.signature`|access JWT + refresh opaque/JWT|access+id+refresh tokens|long random secret header|
|Stored client|HttpOnly cookie id only|token (cookie/memory; localStorage)|access short, refresh HttpOnly/secure storage|provider/app session after|server env/secret manager|
|Stored server|session record Redis/DB|nothing (verify signature)|refresh HASH + family, access stateless|provider; app own session|key HASH + scope/last-used|
|Payload readable|id meaningless| anyone reads claims, signed≠encrypted|access claims public|id_token claims verified|no payload|
|Expiry|server-controlled idle/absolute|exp claim 5–60m (15m typ)|access 15m, refresh days + absolute max|access short, refresh policy|long + rotation overlap|
|**Revocation**| instant delete record| until expiry (denylist=state back)| revoke refresh family; access dies ≤15m|revoke refresh/provider| instant per key|
|Logout everywhere||| family revoke|provider+app|n/a rotate|
|Scale|shared session store|any server verifies|hybrid|provider scales|lookup hash|
|Per-request size|small id|larger token|access token|access token|key header|
|CSRF|yes → SameSite+token|header Bearer largely immune; cookie JWT needs CSRF|cookie refresh needs care|state param|header, immune-ish|
|XSS theft|HttpOnly blocks read|localStorage stolen 🔴|HttpOnly refresh blocks|-|never in browser 🔴|
|Best|monolith web ERP (Sanctum SPA cookie)|short API calls|mobile+public API|Google login, Drive access, M2M client-creds|partner read orders scoped|
|🔴|session id URL|7-day JWT, sensitive payload, own crypto, skip iss/aud/exp|refresh in JSON→localStorage|access token as identity proof|global/plaintext/URL/frontend key|

Senior design sentence: short access + revocable rotating refresh, OR plain sessions web monolith - simpler is senior. Banned staff: session ends now; 7-day JWT wouldn't.
🔵 *"Sessions instant revoke w/ state; JWT stateless unrevocable to expiry - short access+rotating refresh or sessions."*

### 4.2 Refresh rotation + reuse detection

```text
Login → access 15m + refresh A (hashed server, family id, HttpOnly/secure storage)
Refresh A → access + refresh B; A marked used/invalidated
Replay A (attacker) → REUSE = theft signal → revoke WHOLE family A,B,… → re-login + alert
Bind device/session where practical · absolute max lifetime despite rotation
Public clients SPA/mobile rotate · confidential server → client credentials instead
```
🔵 *"Rotate every use, hashed store; replay old revokes family - reuse means theft."*

### 4.3 Cookie flags

```text
Set-Cookie: session=…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
__Host- prefix = Secure + Path=/ + no Domain enforced
```
| Flag | Stops | Values |
|---|---|---|
|HttpOnly|JS read → XSS session theft (not XSS acting-as-user in page)|auth always|
|Secure|HTTP sniffing|HTTPS only always|
|SameSite|CSRF cross-site cookie sending|Strict never cross-site · **Lax** top-level GET nav (default) · None always+Secure (embed only, CSRF token mandatory)|
|Path/Domain/Expires|scope/lifetime|narrow Domain|
SameSite mitigates CSRF, keep token defence-in-depth sensitive/None. XSS in comment widget can't read HttpOnly session - fix XSS anyway.
🔵 *"HttpOnly anti-XSS-read, Secure HTTPS, SameSite Lax/Strict anti-CSRF + token layer."*

### 4.4 OAuth 2.0 + PKCE + OIDC flow

```mermaid
sequenceDiagram
    participant App
    participant User
    participant Prov as Provider Google
    App->>App: code_verifier random, challenge=SHA256(verifier)
    App->>Prov: redirect /authorize client_id redirect_uri scope state challenge
    User->>Prov: login + consent (password only at provider)
    Prov-->>App: redirect ?code & state
    App->>App: verify state (CSRF)
    App->>Prov: POST /token code + code_verifier (server if confidential)
    Prov-->>App: access_token API + id_token identity OIDC + refresh
    App->>App: verify id_token sig iss aud exp nonce, create OWN session/JWT
```
| Concept | Means | 🔴 Confusion |
|---|---|---|
|OAuth 2.0|delegated authorization: app accesses Drive, no password shared|OAuth alone ≠ authentication|
|OIDC|identity layer, id_token JWT who logged in|"Login with Google"|
|PKCE|public SPA/mobile can't keep secret; verifier proves code redeemer|skip → code interception|
|Access token|call APIs|proof of identity w/o provider validation|
|Grants|auth-code+PKCE default web/mobile · client-credentials M2M no user · device TV/CLI|implicit/password deprecated avoid|
|Validate|exact redirect_uri allowlist, state, nonce, sig/iss/aud/exp|open redirect, missing state|
🔵 *"OAuth delegates access, OIDC id_token identity, PKCE protects code flow public clients."*

### 4.5 API keys + Passwords

| API key lifecycle | Rule |
|---|---|
|Generate|high-entropy, prefix `sk_live_…`, show ONCE, last-4 display|
|Store|SHA-256 hash (high entropy, slow hash unneeded; DB leak≠usable)|
|Scope/limit|read-only/per-resource, per-key rate/quota, audit last-used|
|Rotate/revoke|expiry, overlap window, instant per-partner revoke|
|Never|URL query (logs), frontend/mobile (extractable→user auth), one global key|
| Password defence | Rule |
|---|---|
|Hash|**Argon2id / bcrypt**, unique salt/password, tuned slow cost; store hash+salt+params; library constant-time verify; rehash on login if params ↑|
|Never|MD5/SHA-256 fast, encryption reversible, plaintext, global pepper only|
|Login|generic "invalid email or password", rate+progressive delay/lockout account+IP, breached-password screen|
|MFA|TOTP/WebAuthn/passkeys sensitive accounts|
|Reset|single-use expiring HASHED token, invalidate sessions after reset/change|
|Framework|Laravel Hash bcrypt/Argon2, Node argon2/bcrypt current cost|
🔵 Keys: *"Entropy, once, hashed, scoped, limited, rotatable, never client code."*
🔵 Passwords: *"Argon2id/bcrypt salt+cost, generic errors, throttle, MFA, hashed reset."*

---

## 5. AUTHORIZATION: what may you do? (every request, every object)
> 🇧🇩 সহজ বাংলায়: Authorization মানে তুমি কী করতে পারো: প্রতি অনুরোধে, প্রতি object-এ যাচাই, UI লুকানো নিরাপত্তা না।

### 5.1 RBAC vs ABAC vs object-level / IDOR

| Layer | Decides | Example |
|---|---|---|
|RBAC role|coarse capability|admin/manager/cashier permissions|
|ABAC attribute|context limits|own branch only, approve ≤ amount X, time, owner|
|Object-level|this record|invoice tenant/owner matches token|
|IDOR attack|change `/invoices/1001→1002` other tenant|no object check = OWASP #1|
```js
requireRole("manager");                       // endpoint ≠ enough
const invoice=await db.invoice.findFirst({where:{id,tenantId:user.tenantId}});
if(!invoice) return notFound();               // 404 don't confirm existence
// tenant from TOKEN never body · policy layer Laravel Policies/Node fns · deny-default new endpoints
```
Pure RBAC ERP → role explosion manager-branch-A/B → role+branch attribute. Check list AND export/delete/API/GraphQL fields. Negative tests: B tries A id → denied.
🔵 *"RBAC capability, ABAC context, object check tenant-from-token - UI hiding never authZ."*

### 5.2 Multi-tenancy isolation everywhere

```text
Tenant identity: token/subdomain resolved server-side, NEVER client tenant_id
Scope: every query · cache key prefix · file path · queue job re-check · search index · aggregate
Nets: global scope / Postgres RLS · composite index starts tenant_id · cross-tenant negative tests/resource
Admin/support cross-tenant: explicit, logged, time-bound
Model: shared schema+tenant_id many small · schema/DB-per-tenant isolation/compliance, few tenants
Incident: export job unscoped mixed 2 companies sales → RLS+scoped repos+test suite
```
🔵 *"Tenant from token, scope query/cache/job, RLS backup, negative tests guard."*

---

## 6. OWASP TOP 10:2025 MEGA-GRID: attack / example / defence each
> 🇧🇩 সহজ বাংলায়: OWASP Top 10: সবচেয়ে বড় দশটা নিরাপত্তা ঝুঁকি, আক্রমণ আর প্রতিরক্ষা পাশাপাশি।

> Answer format: name → concrete example → fix in your stack. 10 seconds each (Drill 7).

| # | Risk | Attack / example | Defence (stack-ready) | 🔵 One-liner |
|---|---|---|---|---|
|**A01**|Broken Access Control (incl IDOR, SSRF 2025)|invoice id tamper → other company invoice; cashier calls admin endpoint; export unscoped|deny-default, policy endpoint+object, tenant/owner scoped query→404, no directory listing, log/alert denial spikes; SSRF §7.4|object check, ownership from token|
|**A02**|Security Misconfiguration|debug on, verbose errors, default creds, public S3 bucket, `.env`/backup web-accessible, open ports|hardened env config as code, debug off prod, generic errors, headers CSP/HSTS/nosniff/frame, private storage signed URLs, least-priv IAM, CI scan checklist|hardened reviewed config, private default|
|**A03**|Software Supply Chain2025|compromised minor package update, typosquat name, malicious install script, poisoned CI|lockfiles committed, Dependabot/Snyk/audit CI, pin, review new dep maintainer/downloads/scripts, private registry critical, SBOM, signed artifacts, CI tokens least-priv, patch cadence, fewer deps|supply chain = attack surface|
|**A04**|Cryptographic Failures|HTTP PII, fast password hash, secret in code, home-made crypto, token in log/URL, plaintext reset token DB leak→takeover|TLS+HSTS, Argon2id, AES-GCM/ChaCha20-Poly1305 vetted+managed keys, encrypt fields/backups, classify+store less, never card numbers (provider tokens)|TLS transit, encrypted rest, store less|
|**A05**|Injection (SQL/NoSQL/command/XSS)|`' OR 1=1 --` dumps users; shell input; stored script in name|bound params/prepared (Eloquent bindings), identifier allowlist, contextual output encoding, DOMPurify, arg arrays never shell string; §7.1–7.2|input data never code|
|**A06**|Insecure Design|client-sent total edited to 1; unlimited coupon stack; reset no rate limit; refund no approval|threat-model sensitive flow (abuser gain?), server recompute price/total in txn, limits/approval/audit, abuse-case tests, idempotency patterns|client proposes, server decides|
|**A07**|Authentication Failures|credential stuffing leaked pairs, no MFA, predictable session, fixation, weak reset|Argon2id, throttle/lockout, MFA/passkey, breach screen, cookie flags, rotate session login/privilege, invalidate on pw change, generic errors §4|auth is system not form|
|**A08**|Software or Data Integrity|tampered update/plugin/deserialized import executes; unsigned artifact; crafted backup object|verify sig/checksum updates, SRI CDN, plain JSON+schema never unserialize untrusted, protected branches reviewed merges, signed commits/tags, webhook sig|verify integrity, protect pipeline|
|**A09**|Logging & Alerting Failures|2am staff export customer list silent; failed-login/denial/admin/money invisible|structured request_id/user/tenant/action/outcome, audit who/what/before-after/when, alert spikes denial/export, off-box tamper-resistant, no secrets/PII overcollect, retention|audit+alert, secret-free|
|**A10**|Mishandling Exceptional2025|permission service timeout→allow; payment deducted order not created; verbose leak; resource exhaustion|fail CLOSED deny on error, txn multi-step, generic client+detailed server log, timeouts/limits, idempotent recovery+reconciliation, test kill-DB failure paths, degrade never skip auth|fail closed, transact, test failures|

```text
Memory string:  ACCESS · CONFIG · SUPPLY · CRYPTO · INJECT · DESIGN · AUTH · INTEGRITY · LOG · EXCEPT
                 A01      A02       A03      A04      A05      A06      A07     A08         A09    A10
New 2025: A03 supply chain, A10 exceptional conditions · SSRF folded A01 · XSS folded A05
```
🔴 A01 frontend-only · A02 fix-later no owner · A03 floating latest · A04 Base64=encryption · A05 hand-escape/WAF-only · A06 checklist-at-end · A07 session URL/no rotation · A08 pickle/unserialize · A09 log tokens/same-box · A10 `catch{return true}` swallow.

---

## 7. DEEP ATTACKS: mechanism → complete fix
> 🇧🇩 সহজ বাংলায়: বড় আক্রমণগুলো গভীরে: injection, XSS, CSRF, SSRF, file upload; প্রতিটার পুরো প্রতিকার।

### 7.1 SQL injection

```js
db.query(`SELECT * FROM users WHERE email='${email}'`);        // ❌ ' OR '1'='1 · UNION · DROP
db.query(`SELECT * FROM users WHERE email=?`,[email]);          // ✅ bound = data
User::where('email',$email)->first(); DB::select('…=?',[$email]); // Laravel bound
```
Identifiers table/column/sort cannot bind → allowlist. Least-priv DB user (app no DROP). ORM raw interpolation still vulnerable. All inputs body/query/header/cookie/filename/CSV. WAF extra, parameterization THE fix.
🔵 *"Bound everywhere, allowlist identifiers, least-priv DB backstop."*

### 7.2 XSS stored / reflected / DOM

| Type | Payload lives | Victim |
|---|---|---|
|Stored|DB comment/product/supplier name|every viewer, worm spread|
|Reflected|URL link|clicker|
|DOM|client JS inserts URL/input unsafe|page visitor|
Defence stack: framework escape default (React/Vue, don't bypass) → DOMPurify intentional HTML → URL scheme validate block `javascript:` → CSP net → HttpOnly cookie unreadable → Trusted Types. Encode per context HTML/attr/JS/URL differ. Render everywhere web/admin/email/PDF/webview. 🔴 input-sanitize only (other context later), admin-entered trusted, `dangerouslySetInnerHTML` raw.
🔵 *"Escape default, DOMPurify rich HTML, scheme validate, CSP+HttpOnly depth."*

### 7.3 CSRF vs CORS: never confuse

```text
CSRF: victim logged-in browser tricked by attacker site → forged state-changing request,
      cookies auto-ride → server thinks victim intended. Admin visits page auto-POST /admin/delete.
CORS: browser permission for JS to READ cross-origin response. Different axis.
      Simple forged form POST: no preflight, CORS does NOT prevent CSRF 🔴
Bearer header API: attacker can't set header → largely CSRF-immune. Cookie auth: target by design.
```
| Layer | Fix |
|---|---|
|SameSite=Lax/Strict|cookie not sent cross-site POST|
|Anti-CSRF token|synchronizer secret form/header verified server; Laravel `@csrf`, Sanctum SPA|
|Origin/Referer check|sensitive actions; Next Server Actions Origin check|
|Re-auth|password/payout-account critical change|
|GET safe|GET never changes state|
🔵 *"CSRF abuses auto-cookies: SameSite+token+Origin; CORS separate read-permission."*

### 7.4 SSRF server as internal proxy

```text
Entry: import-from-URL, link preview, avatar URL, webhook tester, image proxy, PDF/XML renderer
Target: 169.254.169.254 metadata → cloud creds · localhost admin · internal services (inside firewall)
Bypass strings: 127.0.0.1 · 0.0.0.0 · decimal/octal IP · DNS rebinding · redirect to private
```
https-only + host allowlist · resolve DNS block private/loopback/link-local, re-validate EVERY redirect hop (cap/disable) · timeout+size limit · isolated egress no internal access · IMDSv2 metadata hardening · never fetch user URL with server credentials.
🔵 *"Https allowlisted public hosts, private ranges+redirect hops blocked."*

### 7.5 File upload untrusted code

| Threat | |
|---|---|
|Web shell `shell.php.jpg` double-ext|magic-byte content inspect allowlist (not ext/MIME claim), random server rename safe ext|
|Stored XSS SVG/HTML|serve safe content-type / `Content-Disposition:attachment` risky, signed URLs|
|Path traversal `../../`|server-generated name/path, outside webroot/object storage|
|Exhaustion/scan|size/count limits, virus scan docs, image re-encode strips payload, never execute uploads|
Avatars/invoices/attachments/imports all. Misconfigured server + rename+non-web+no-exec = inert.
🔵 *"Validate content, rename, outside webroot, serve safely limits+scan."*

### 7.6 Attack × defence cross-map (one glance)

| Attack | Input becomes | Primary fix | Depth |
|---|---|---|---|
|SQLi|query structure|bound params|allowlist idents, least-priv DB|
|XSS|script in origin|escape/encode|DOMPurify, CSP, HttpOnly|
|CSRF|forged request+cookies|SameSite+token|Origin, re-auth, GET safe|
|SSRF|server fetch internal|allowlist+private block|IMDSv2, egress isolation, hop check|
|IDOR|other's object id|object authZ scoped query|404, negative tests, audit|
|Upload RCE|executable file|magic+rename+outside root|scan, no-exec, attachment|
|Stuffing|leaked passwords|throttle+MFA|breach screen, Argon2id, alert|

---

## 8. VALIDATION · SECRETS · HEADERS: boundary discipline
> 🇧🇩 সহজ বাংলায়: সীমানায় শৃঙ্খলা: input যাচাই, secret পাহারা, নিরাপত্তা header; ভিতরে ঢোকার আগেই ছাঁকনি।

### 8.1 Input validation: allowlist at server boundary

```js
z.object({ email:z.string().email().max(254),
  qty:z.number().int().min(1).max(10000),
  status:z.enum(["draft","paid","cancelled"]) })
// Laravel FormRequest · Node zod/joi/class-validator at controller
```
| Check | Detail |
|---|---|
|Presence/type|reject string-for-number or coerce deliberately; JSON `"1"` vs `1` vs `true` confusion 🔴|
|Length/range/enum/format|email 254, qty 1–10000, status known set; `qty:-5/999999999` rejected|
|Nested/arrays|caps depth/count; unknown fields strip/reject consistently|
|Order|validate → authorize → business rules → DB constraints unique/check/FK backstop (`qty>0`)|
|Errors|422 fields envelope|
|Boundaries|HTTP, webhook, queue message, file import, env config startup fail-fast|
Allowlist known-good > blocklist enumerate-bad. Client validation UX only.
🔵 *"Allowlist types/ranges/enums boundary, authZ+business after, DB last line."*

### 8.2 Mass assignment / DTO

```text
❌ User::create(request.all)  payload + {"is_admin":true,"tenant_id":9,"balance":999}
✅ $fillable / DTO schema pick known fields · identity/tenant/privilege server-set from auth
   input DTO ≠ DB model · attempt logged · profile update role unchanged
🔴 $guarded=[] guard nothing
```
🔵 *"Allowlisted assignable only; privilege fields server-set never input."*

### 8.3 Secrets lifecycle

| Stage | Rule |
|---|---|
|Store|never code/git/frontend bundle; `.env` local gitignored, prod secret manager KMS/Secrets Manager/Vault|
|Inject|runtime env, least-privilege scoped, per-environment different (staging≠prod)|
|CI|masked scoped secrets, pre-commit+CI scanning (bots scan public repos minutes)|
|Rotate|procedure rehearsed, overlap, revoke staff departure, audit access|
|Leaked|**rotate first**, then investigate; delete commit ≠ fix (history permanent)|
|Frontend|only public-by-design keys domain-restricted; `NEXT_PUBLIC_/VITE_` ships browser 🔴|
|Never|logs, errors, Docker layers, URLs|
Scenario: payment key committed → scan alert → rotate <1h → revoke old → audit usage.
🔵 *"Manager-injected scoped rotatable scanned; leaked=rotate not delete."*

### 8.4 Headers / transport mega-table

| Header / control | Value shape | Stops |
|---|---|---|
|HTTPS + HSTS|`Strict-Transport-Security: max-age=31536000; includeSubDomains`|downgrade/MITM, force HTTPS|
|CSP|`default-src 'self'; script-src 'self'; frame-ancestors 'none'` report-only→enforce|XSS impact, clickjack frame|
|`X-Content-Type-Options`|`nosniff`|MIME sniff execute upload as script|
|`Referrer-Policy`|`strict-origin-when-cross-origin` / no-referrer|URL token/PII leak to third party|
|Frame protection|`frame-ancestors` / X-Frame-Options DENY/SAMEORIGIN|clickjacking admin framed|
|Cookie flags|HttpOnly Secure SameSite §4.3|theft/CSRF|
|CORS|exact origin allowlist + credentials only if needed|cross-origin read abuse|
|Cache-Control sensitive|`no-store` private data|shared cache personal leak|
|TLS|1.2+ only, no mixed HTTP assets|weak crypto, silent weakening|
Set once framework/reverse-proxy, verify header scan, APIs too (HSTS/nosniff).
🔵 *"HTTPS HSTS, CSP, nosniff, referrer, frame - standard every response."*

### 8.5 Defence-in-depth stack: request to response

```mermaid
flowchart LR
    A["TLS/HSTS"] --> B["rate limit"] --> C["AuthN"] --> D["validate allowlist DTO"]
    D --> E["AuthZ object+tenant"] --> F["business recompute"] --> G["parameterized query"]
    G --> H["txn + constraints"] --> I["encode output / safe DTO"] --> J["headers + audit log"]
    K["secrets manager"] -.-> C
    L["CSP HttpOnly SameSite"] -.-> J
    M["fail closed any layer"] -.-> E
```

### 8.6 JWT anatomy: read it, never trust it unverified

```text
eyJhbGciOi… . eyJzdWIiOi… . SflKxwRJ…
└─ header ──┘ └ payload ─┘ └ signature ┘
{alg,typ}     {sub,iss,aud,exp,iat,roles}   HMAC/RSA over header.payload
Base64URL encoded ≠ encrypted: paste into decoder, claims readable by anyone
```
| Claim/check | Verify | 🔴 |
|---|---|---|
|`exp`/`nbf`/`iat`|not expired, clock skew small|accept expired "signature valid"|
|`iss` issuer, `aud` audience|exact expected values|token for other app accepted|
|`sub` subject|user id, then authZ object check|roles claim = skip object check|
|`alg`|allowlist expected, library verifies|alg=none / key confusion, own parser|
|Sensitive data|never password/secret/PII excess|payload as private storage|
|Revocation|short exp + refresh revoke / denylist if must|long exp + no plan|

### 8.7 Auth choice decision tree (Drill 4 as picture)

```mermaid
flowchart TD
    Q{"Who is calling?"} -->|"own web browser same-site"| A["Session cookie<br/>HttpOnly Secure SameSite + CSRF token"]
    Q -->|"mobile / SPA public client"| B["Short JWT access 15m<br/>+ rotating hashed refresh, reuse revoke"]
    Q -->|"partner server"| C["Scoped hashed API key<br/>or OAuth client credentials"]
    Q -->|"login with Google / SSO"| D["OIDC auth-code + PKCE<br/>verify id_token, issue own session"]
    Q -->|"service to service internal"| E["Client credentials / mTLS<br/>short token, scoped audience"]
    A --> Z["then ALWAYS AuthZ object+tenant"]
    B --> Z
    C --> Z
    D --> Z
    E --> Z
```

### 8.8 HTTP anatomy: request/response, caching, negotiation

```http
POST /v1/invoices HTTP/1.1
Host: api.example.com
Authorization: Bearer <token>          ← header, never URL
Content-Type: application/json
Idempotency-Key: 9f27c1-uuid
Accept: application/json

{"customer_id":42,"lines":[{"sku":"A1","qty":2}]}   ← no tenant_id/role/total trust

HTTP/1.1 201 Created
Location: /v1/invoices/1001
Content-Type: application/json
Cache-Control: no-store                 ← private mutation response
X-Request-Id: req_9f27c1
{"id":1001,"status":"draft","total":1250}
```
| Mechanism | Rule |
|---|---|
|Content negotiation|`Accept`/`Content-Type` JSON; 406/415 wrong type; charset utf-8|
|Conditional GET|`ETag` + `If-None-Match` → 304 Not Modified saves body; `Last-Modified`/`If-Modified-Since`|
|Cache headers public|`Cache-Control: public, max-age=60, stale-while-revalidate=…` CDN; private/no-store personal|
|Compression|gzip/br response; don't compress tiny/already-compressed; BREACH caution secrets+reflection|
|Keep-alive/HTTP2|connection reuse, multiplex; timeouts still per-request|
|Request size|body limit, header limit, JSON depth - resource exhaustion A10|
|Trailing slash/case|one canonical route shape, redirect or 404 consistently|
|IDs in URL|unguessable or authZ-checked sequential; UUID ≠ authorization|

### 8.9 Status-code retry decision (client discipline)

```text
2xx done · 3xx follow · 400/403/404/405/409/422 fix-or-resolve, NO blind retry
401 → refresh once, retry once, then login · 429 → wait Retry-After, backoff
5xx/502/503/504/network → retry ONLY idempotent/keyed, exp backoff+jitter, budget cap
Timeout on POST payment → unknown outcome → retry SAME idempotency key, never new payment
```

---

## 9. DRILLS: answers encoded
> 🇧🇩 সহজ বাংলায়: নিজেকে যাচাই করার drill: উত্তর ঢেকে রেখে আগে নিজে বলো।

| # | Drill | Answer |
|---|---|---|
|1|Invoice endpoints+codes|`GET /v1/invoices?status&branch&cursor`200 · `POST`201+Idem-Key · `GET/{id}`200/404 · `PATCH`200/409/422 · `POST/{id}/approve`200/403/409 · `POST/{id}/payments`201 idem · `GET/{id}/pdf` signed short · partner scoped key+limit · tenant token all|
|2|Double charge|POST non-idem no key → same key retry, unique store result original, txn+unique ref, reconciliation|
|3|Spot vulns `GET /users/:id` interp SELECT*|SQLi bind · IDOR no auth/ownership · over-expose password hash DTO fields · no 404/error handling - fix all 4|
|4|Auth choice a–d|a session cookie+CSRF Sanctum · b short JWT+rotating refresh reuse · c scoped hashed keys/client-creds · d OIDC code+PKCE verify id_token own session|
|5|CSRF/CORS/XSS 1 line|forged cookie request→SameSite+token · browser read permission→exact allowlist · script in origin→escape/DOMPurify+CSP+HttpOnly|
|6|Webhook checklist|raw→HMAC constant-time→timestamp→dedupe→schema→re-fetch amount→idem txn→ack fast queue→audit|
|7|OWASP rapid|§6 grid: access object · config harden · supply lock/scan · crypto TLS/Argon · inject bind · design threat-model · auth MFA/throttle · integrity sig · log audit/alert · except fail-closed|

## 🔴 10. TRAP WALL
> 🇧🇩 সহজ বাংলায়: যে ভুলগুলোতে ধরা খাওয়া নিশ্চিত, এক দেয়ালে।

```text
CONTRACT verbs-in-URL · GET delete · 200-error · 403-for-login · stack leak · no ORDER BY
         uncapped page · ORDER BY input · rename breaks mobile · hand docs
RELIABLE new idem key/retry · check-insert race · in-memory limit · IP-only limit
         webhook re-serialize verify · sync webhook · retry 4xx/non-idem · no timeout
AUTH     JWT=secure/modern · payload secret · localStorage token · 7d JWT · refresh forever
         HttpOnly stops XSS · OAuth=login · implicit grant · open redirect · global API key
         SHA256 password · email password · generic-error leak which field
AUTHZ    hidden button · trust tenant_id · list-only check · scope reads not exports
OWASP    frontend check · open bucket · floating deps · Base64 crypto · WAF-only
         client total · session URL · unserialize input · log tokens · catch-return-true
ATTACK   ORM saves raw · sanitize-input-only · CORS stops CSRF · block localhost string
         trust file extension
BOUNDARY frontend validation · mass-assign is_admin · NEXT_PUBLIC secret · delete=rotate
         mixed content
```

## 🔵 11. INTERVIEW LINES BANK
> 🇧🇩 সহজ বাংলায়: মুখে বলার লাইনের তালিকা, বাংলায় মানে সহ।

| Theme | Line | বাংলা মানে |
|---|---|---|
|Contract|nouns/verbs stateless · safe/idempotent/cacheable · status set 201/202/401/403/409/422/429 · envelope code/fields/request_id · offset vs cursor · allowlist filter · additive vs breaking · OpenAPI generates, runtime enforces|চুক্তি: noun আর verb, stateless, ঠিক status code, এক আকারের error, offset বনাম cursor, OpenAPI থেকে code তৈরি।|
|Reliable|idem key unique stored result · token bucket Redis 429 · webhook HMAC raw/dedupe/ack · timeout/backoff-jitter/breaker|Retry-তে idempotency key দিয়ে একই ফল ফেরত দাও; rate limit token bucket-এ; webhook স্বাক্ষর যাচাই করে দ্রুত সাড়া দাও।|
|AuthN|session revoke vs JWT expiry short+rotate · reuse revoke family · cookie flags · OAuth access/OIDC identity/PKCE · keys hashed scoped · Argon2id MFA reset|Session সঙ্গে সঙ্গে বাতিল করা যায়, JWT মেয়াদ পর্যন্ত থাকে; refresh ঘোরাও, চুরি ধরা পড়লে পুরো পরিবার বাতিল।|
|AuthZ|RBAC+ABAC+object tenant-token · tenancy scope everywhere RLS negative tests|অনুমতি role, শর্ত আর object তিন স্তরে; tenant token থেকে নাও, সব query-তে সীমা বাঁধো, না-বলা পরীক্ষাও করো।|
|OWASP|A01 object · A02 harden · A03 lock/scan · A04 TLS/Argon · A05 bind/encode · A06 server decides · A07 MFA/throttle · A08 signatures · A09 audit/alert · A10 fail closed|OWASP দশটা: প্রবেশাধিকার, সাজানো, সরবরাহ, গোপনীয়তা, injection, নকশা, পরিচয়, অখণ্ডতা, log, ব্যর্থ হলে বন্ধ।|
|Attacks|SQLi bind · XSS escape/DOMPurify/CSP · CSRF SameSite/token CORS≠ · SSRF allowlist private-block · upload magic/rename/outside|আক্রমণের জবাব: মান বাঁধো, লেখা escape করো, CSRF token আর SameSite, SSRF-এ ঠিকানা ছাঁকো, upload যাচাই করে বাইরে রাখো।|
|Boundary|allowlist validate DB backstop · DTO fields · secrets manager rotate-first · HSTS CSP nosniff frame|সীমানায় allowlist যাচাই, database শেষ পাহারা; DTO দিয়ে field বাছো; secret ঘোরাও আগে, তারপর খোঁজো; নিরাপত্তা header দাও।|

---

## 12. COVERAGE CHECKLIST: 39/39 Qs encoded
> 🇧🇩 সহজ বাংলায়: কোন প্রশ্নের উত্তর কোথায় আছে তার তালিকা, 39টাই আছে কিনা দেখো।

- [x] **Q1–8 REST:** resources/stateless §2.1 · methods safe/idempotent/cacheable §2.2 · status codes all §2.3 · error envelope §2.4 · offset/cursor pagination §2.5 · filter/sort/search allowlist §2.6 · versioning §2.6 · OpenAPI §2.6
- [x] **Q9–12 Reliability:** idempotency keys sequence §3.1 · rate-limit algorithms §3.2 · webhooks HMAC/dedupe §3.3 · retries/timeouts/breaker §3.4
- [x] **Q13–18 AuthN:** session/JWT/OAuth/API-key mega-compare §4.1 · refresh rotation/reuse §4.2 · cookie flags §4.3 · OAuth PKCE OIDC flow §4.4 · API keys §4.5 · password hashing/login §4.5
- [x] **Q19–20 AuthZ:** RBAC/ABAC/IDOR §5.1 · multi-tenancy §5.2
- [x] **Q21–30 OWASP 2025:** A01–A10 attack/example/defence grid §6 (incl SSRF-in-A01, XSS-in-A05, new A03/A10)
- [x] **Q31–35 Attacks:** SQLi §7.1 · XSS 3 types §7.2 · CSRF vs CORS §7.3 · SSRF §7.4 · file upload §7.5
- [x] **Q36–39 Boundary:** validation allowlist §8.1 · mass assignment/DTO §8.2 · secrets §8.3 · transport/headers §8.4
- [x] **Drills 1–7** §9 · **Exit checklist** = anchor wall §1 + lines §11 (60s each, example, no notes)

> Final picture: passport (AuthN) → visa rooms (AuthZ object) → bag scan (validate) → counters (REST) → 10 thieves, 10 locked doors (OWASP). Fail closed.

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/api-auth-security.md) · [Glossary](../glossary-bangla.md) · Prev: [React + Next.js](react-nextjs.md) · Next: [System Design](system-design.md)
