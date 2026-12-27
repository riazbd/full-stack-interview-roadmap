# 🛂 API + Auth + Security — Visual Memory 🏠 Embassy Gate

> **Legend:** 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 room
> **🏠 Palace:** API/Auth = **Embassy Gate** (Gulshan) · REST = application counters · JWT = stamped wristband/visa · AuthN = passport check · AuthZ = which rooms your visa allows · OWASP = 10 thieves at 10 doors
> **Rule:** Look → picture the gate scene → say the 🔵 line out loud. Assume every visitor is hostile until validated.

## 👁️ ONE GLANCE — the whole gate in 10 seconds

```
┌─────────────────────────────────────────────────────────────────┐
│ 🛂 COUNTERS     REST nouns + verbs: GET/POST/PUT/PATCH/DELETE   │
│ 🚦 SIGNBOARDS   2xx ok · 3xx go there · 4xx YOUR fault ·        │
│                 5xx OUR fault                                   │
│ 🎟️ WRISTBAND    JWT signed, readable, expires — can't un-stamp  │
│ 🪪 PASSPORT     session id in cookie, record kept inside        │
│ 🔄 ROTATION     refresh token: new wristband each time,         │
│                 old one reused = theft alarm                    │
│ 🚪 IDOR         change room number 1001→1002, walk into         │
│                 another family's room                           │
│ 🥷 10 THIEVES   OWASP Top 10 doors, A01 access control first    │
│ 🧱 GOLD RULE    client proposes, server decides — every input   │
│                 hostile until validated                         │
└─────────────────────────────────────────────────────────────────┘
```

## 🗺️ HERO MAP — one picture, whole topic

```mermaid
flowchart TD
    A["📨 Request arrives at Embassy Gate"] --> B["🚦 Rate limit: too many? 429"]
    B --> C["🪪 AUTHN: who are you? session or JWT"]
    C --> D{"Valid identity?"}
    D -->|"No"| E["401 Unauthorized: show passport"]
    D -->|"Yes"| F["🚪 AUTHZ: role + object + tenant check"]
    F -->|"Not allowed"| G["403 Forbidden or 404 hide existence"]
    F -->|"Allowed"| H["🧾 Validate input: allowlist schema"]
    H --> I["⚙️ Business rules server-side: price from DB"]
    I --> J["💾 DB: bound parameters, tenant-scoped"]
    J --> K["✅ 200 201 202 204 or one error envelope"]
    K --> L["📜 Audit log: who what before after"]
```

---

## 1. REST Design 🛂 — counters with noun signboards
```
GET    /orders            📋 list        POST   /orders          ➕ create
GET    /orders/42         👁️ one         PATCH  /orders/42       ✏️ partial update
DELETE /orders/42         🗑️ delete      GET    /orders/42/items 🧾 sub-resource
POST   /orders/42/cancel  🎬 rare true action (not fake CRUD)
❌ GET /getOrders · POST /createOrder · GET /deleteOrder?id=42 (verb in URL, delete via GET)
```
- 🟣 **Passport office counters:** signboard says the THING (noun, plural), your form type says the ACTION (verb). Any visitor guesses the right counter without asking.
- 🟣 Stateless = **each visit show full documents again**; gate keeps no memory of your last visit (session record in DB/Redis looked up by cookie ≠ conversation state).
- 🟡 Nest max 2 levels; deeper = rigid corridor → query filters instead.
- 🟢 REST for CRUD APIs · GraphQL flexible nested reads · gRPC fast internal services.
- 🔵 "REST models nouns as resources with standard verbs and stateless requests; workflow actions become sub-resource POSTs."

### HTTP methods — safe / idempotent table-as-picture 🔢
```
┌────────┬──────────────┬──────┬────────────┬─────────────────────────────┐
│ METHOD │ SCENE        │ SAFE │ IDEMPOTENT │ PICTURE                     │
├────────┼──────────────┼──────┼────────────┼─────────────────────────────┤
│ GET    │ read         │  ✅  │     ✅     │ 👀 look through glass       │
│ HEAD   │ headers only │  ✅  │     ✅     │ 👀 check signboard          │
│ OPTIONS│ what allowed │  ✅  │     ✅     │ ❓ ask guard the rules      │
│ PUT    │ replace all  │  ❌  │     ✅     │ 🔁 swap whole file, twice   │
│        │              │      │            │    = same file              │
│ DELETE │ delete       │  ❌  │     ✅     │ 🗑️ throw file, twice =      │
│        │              │      │            │    still gone (404 ok!)     │
│ PATCH  │ partial      │  ❌  │  ⚠️ design │ ✏️ edit one field: set = ✅ │
│        │              │      │            │    increment = ❌           │
│ POST   │ create/action│  ❌  │     ❌     │ 💸 pay cash twice =         │
│        │              │      │            │    charged twice!           │
└────────┴──────────────┴──────┴────────────┴─────────────────────────────┘
🔢 hook: "GET looks, PUT/DELETE repeat-safe, POST pays twice"
SAFE = no side effects · IDEMPOTENT = many times = same final state · GET also CACHEABLE
```
- 🟣 GET that deletes = **"look" button that shreds file** — crawler/prefetch/retry will press it one day. Disaster.
- 🔴 "DELETE 2nd time 404, so not idempotent" — idempotency = server *state*, not same response code.
- 🔵 "GET is safe and cacheable, PUT/DELETE idempotent, POST neither — POST retries need idempotency keys."

### Status codes — family picture 2xx–5xx 🚦
```
2xx ✅ SUCCESS — gate opened
    200 OK read/update · 201 Created (+Location 📍) · 202 Accepted ⏳ job queued
    204 No Content 🤐 done, empty hands (delete)
3xx ↪️ REDIRECT — go to that counter (301 permanent · 302/307 temporary · 304 not modified, use cache)
4xx 🙋 YOUR FAULT — don't retry unchanged
    400 malformed form · 401 🪪 WHO ARE YOU? (no/bad credentials)
    403 🚫 I KNOW YOU, NOT ALLOWED · 404 not found (or hiding existence 🕵️)
    409 ⚔️ conflict (SKU exists, already approved) · 422 📝 validation failed
    429 🐌 too many (+Retry-After) · 405 wrong verb at this counter
5xx 🔥 OUR FAULT — retry may work (backoff)
    500 unexpected · 502 bad gateway (upstream lied) · 503 unavailable (closed for repair)
🔢 hook: "2 done · 3 elsewhere · 4 you · 5 us"   401=identity? 403=permission!
```
- 🟣 401 = guard: "Passport?" · 403 = guard checks passport, shakes head: "Staff only." Sometimes 404 instead of 403 so thieves don't learn the room exists.
- 🔴 `200 {success:false}` = green signboard on a locked gate — clients/monitoring/retry all fooled. 🔴 500 for validation, stack trace in body.
- 🔵 "201 created, 202 async, 401 unauthenticated, 403 unauthorized, 409 conflict, 422 validation, 429 with Retry-After — never 200 wrapping an error."

### Error envelope ✉️ · Pagination 📄 · Filtering 🔍
```
{ "error": { "code":"VALIDATION_FAILED", "message":"Fix highlighted fields.",
             "fields":{ "email":["Already taken."] }, "request_id":"req_9f27c1" } }
   stable code (branch on this) · safe message (no SQL/stack) · fields for 422 · id → find log
```
- 🟣 One envelope = **same rejection slip at every counter**; request_id = slip number support uses to find your file.
- 🟣 Offset pagination = **"skip 40 people in queue"** — deep pages slow, queue shifts (dupes/missing). Cursor = **bookmark at last person** `(created_at,id)` — fast, stable, can't jump to page 37.
- 🟢 Offset: admin grid page numbers · Cursor: feed/infinite scroll/scale. Always cap limit (max 100), ORDER BY + unique tiebreaker.
- 🟣 Filtering allowlist = **menu only**: `?status=paid&sort=-created_at`, server maps names→columns. 🔴 `ORDER BY ${input}` = letting visitor write on the signboard (injection). Values bind; identifiers allowlist.
- 🔵 "Offset for admin grids, cursor for feeds and scale — capped, ordered with unique tiebreaker."

### Versioning + OpenAPI 📘
- 🟣 Additive change (new optional field) = **adding a chair, nobody falls**. Breaking (rename/remove/type) = **moving the gate** → new version `/v1`→`/v2`, deprecation window, Sunset headers. Mobile apps in wild can't be force-upgraded.
- 🟣 OpenAPI = **embassy rulebook both sides sign**: docs/types/mocks/contract tests generated; runtime validation still enforces. 🔴 Hand-written docs nobody updates will lie.

---

## 2. Reliability 🔁 — when network lies

### Idempotency keys 🎫
```
POST /payments  Idempotency-Key: 9f27…  (SAME key every retry, per intended operation)
  unseen → process + store key&result (DB UNIQUE constraint = real guard)
  seen done → return stored result (same payment id)   seen busy → 409/wait
  same key + different body → 422   keys expire ~24h
```
- 🟣 **bKash timeout, tap Pay again:** same token number → cashier returns original receipt, not second charge. New key per retry = new token = double charge 🔴.
- 🔴 Check-then-insert without unique constraint = two cashiers both say "not seen" at once (race).
- 🔵 "Unique key per intended operation, stored with result under unique constraint, so retries return the original outcome."

### Rate limiting 🐌 · Retries/timeouts ⏱️
- 🟣 Token bucket = **bucket refills steadily, burst allowed till empty** (most common). Fixed window = burst at boundary; sliding = smoother. Count in Redis, key by user/API-key before IP (shared office NAT punishes all).
- 🟢 Strict on login (account+IP, lockout/backoff), generous reads, strict exports. Reply `429 + Retry-After`. 🔴 In-memory per instance = limit × instances.
- 🟣 Retry discipline: timeout on everything, retry only idempotent/keyed, backoff `1s→2s→4s` + jitter (crowd doesn't rush gate together), circuit breaker = **gate shutter during fire**, fail fast. 🔴 Retry 4xx; retry inside DB transaction holding locks.

### Webhooks 📬 — signed courier
```
Sender:   signature = HMAC_SHA256(secret, timestamp + "." + RAW body)
Receiver: 1️⃣ verify signature constant-time on RAW bytes (not re-serialized JSON!)
          2️⃣ reject timestamp >5min (replay)  3️⃣ dedupe event id (at-least-once!)
          4️⃣ ack 2xx FAST → heavy work in queue
Sender retries: exponential backoff + jitter, hours/days → dead-letter + alert
```
- 🟣 Anyone can dress as courier shouting "payment succeeded!" — **wax seal (HMAC)** proves real sender. Duplicate couriers expected → event-id dedupe.
- 🔴 Verify after JSON parse/re-stringify (bytes change, seal breaks, devs disable check 😱). Sync heavy processing → timeout → retry storm.
- 🔵 "Verify HMAC on raw body, reject stale timestamps, dedupe by event id, ack fast, process in queue."

---

## 3. Authentication 🪪 — who are you?

### Session vs JWT — passport file vs wristband
```
SESSION 🗄️  browser: random id cookie only │ server: record in Redis/DB
             revoke = tear file instantly ✅ │ needs shared store to scale
JWT 🎟️      header.payload.signature — signed ≠ encrypted, ANYONE reads payload 👀
             verify signature, no DB lookup ✅ │ revoke before expiry ❌ hard
SENIOR MIX: access JWT 5-60min + refresh rotating/revocable
            OR plain sessions for web monolith (simpler, perfectly senior)
```
- 🟣 Session = **embassy keeps your file inside**, you carry token number. JWT = **stamped wristband**: guard trusts stamp, no file check — but banned visitor's wristband works till expiry.
- 🔴 "JWT more secure/modern" blanket claim · JWT in localStorage (XSS steals) · verify signature but not exp/aud/iss · secrets in payload.
- 🔵 "Sessions revoke instantly with server state; JWTs verify statelessly but can't revoke before expiry — short access + revocable refresh, or sessions for monoliths."

### JWT anatomy sliced 🔪
```
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiIxMjMiLCJleHAiOjE3…fQ . SflKxwRJSMeKKF2QT4…
└────── HEADER ──────┘ └────────── PAYLOAD ──────────┘ └─── SIGNATURE ───┘
  alg + typ              sub user id · exp expiry ·      HMAC/RSA over
  "which stamp"          iat · aud · iss · roles         header.payload
                         👀 readable by anyone!          🔏 tamper = invalid
  🎟️ wristband front: name+expiry printed · back: embassy stamp nobody can forge
  🔴 alg=none / weak secret / no exp check = accepting unstamped wristband
```

### Refresh rotation 🔄 — theft alarm
```
Login → access 15m + refresh A (hashed server-side, family id)
Refresh A → access + refresh B, A marked used
Attacker replays A → 🚨 REUSE = THEFT → revoke whole family → everyone re-login
```
- 🟣 **New wristband each entry, old one torn.** Old wristband shown again = someone copied it → cancel all wristbands of that family. Store hashed, HttpOnly cookie/secure storage, absolute max lifetime.
- 🔴 Refresh never expires/rotates = permanent password. Refresh in JSON → localStorage.

### Cookie flags 🍪 🔢 3 locks
```
Set-Cookie: session=…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
  HttpOnly 🔒 JS can't read (XSS can't steal)   Secure 🔐 HTTPS only
  SameSite 🚧 Strict=never cross-site · Lax=top-level GET (default) · None=always+Secure
```
- 🟣 HttpOnly = **cookie in locked drawer**; 🟡 XSS script in room can still *act* as you while page open — fix XSS too. SameSite largely blocks CSRF; keep CSRF token as second layer.
- 🔵 "HttpOnly against XSS theft, Secure HTTPS-only, SameSite=Lax/Strict against CSRF, tokens as second layer."

### OAuth dance 💃 + OIDC + PKCE — steps picture
```
👤 User ──1. click "Login with Google"──▶ 📱 App
📱 App ──2. redirect /authorize?client_id&redirect_uri&scope&state&code_challenge──▶ 🔐 Google
👤 User ──3. login + consent AT GOOGLE (password never touches app)──▶ 🔐
🔐 Google ──4. redirect back ?code&state──▶ 📱 App (verify state = CSRF check)
📱 App ──5. POST /token: code + code_verifier (PKCE proof)──▶ 🔐
🔐 ──6. access_token (call APIs) + id_token (WHO, OIDC) + refresh──▶ 📱
📱 App ──7. verify id_token sig/iss/aud/exp/nonce → create YOUR session/JWT
PKCE: verifier=random secret kept by app · challenge=SHA256(verifier) sent first
      stolen code useless without verifier 🔑 (public clients can't keep client_secret)
```
- 🟣 OAuth = **valet key**: app may park car (access Drive), never owns car / knows house password. OIDC = valet desk also confirms **driver's identity card** (id_token). 🔴 OAuth alone ≠ login; access token ≠ identity proof.
- 🟢 Code+PKCE: web/mobile login · Client credentials: machine-to-machine, no user · Device flow: TV/CLI. 🔴 Implicit/password grants dead. Exact redirect_uri allowlist, no open redirect.
- 🔵 "OAuth delegates API access, OIDC adds verified identity, PKCE protects code flow for clients that can't keep a secret."

### API keys 🔑 · Passwords 🔐
- 🟣 API key = **partner's master key**: high-entropy, shown once, stored hashed (SHA-256 ok, high entropy), prefix `sk_live_…`+last4, scoped/rate-limited/rotatable/revocable, audit last-used. 🔴 In URL (logs), in frontend/mobile (extractable), one global key for all.
- 🟣 Password hash = **slow grinding mill**: Argon2id (preferred)/bcrypt, unique salt per password, tuned cost. DB leak → cracking takes forever. 🔴 MD5/SHA-256 fast = crackable, encryption reversible, plaintext = emailing password back proves it.
- 🟢 Generic login error, rate limit+lockout, breached-password check, MFA/passkeys, reset token single-use+expiring+hashed, invalidate sessions on change.
- 🔵 "Argon2id/bcrypt salted and slow, generic errors, throttling, MFA, single-use hashed reset tokens."

---

## 4. Authorization 🚪 — what may you do?

### IDOR door picture 🚨
```
🏢 Tenant A rooms          🏢 Tenant B rooms
  🚪 /invoices/1001 ✅ mine   🚪 /invoices/1002 ← change ONE digit, walk in? 😱
FIX: query scoped by tenant FROM TOKEN, never from body:
  findFirst({ id, tenantId: user.tenantId }) → not found → 404 (don't confirm it exists)
```
- 🟣 Hiding button in UI = **curtain, not lock**. Guard checks every door, every object, server-side.
- 🔢 RBAC 🎭 role badge (admin/manager/cashier) · ABAC 📏 context rules (own branch, approve ≤ limit, time) · Object-level 🚪 this specific record. Pure RBAC in ERP = role explosion → role + attributes.
- 🟣 Multi-tenancy = **apartment building**: tenant from token, every query/cache key/file/job/search tenant-scoped, Postgres RLS = building wall behind door locks, cross-tenant negative tests. 🔴 Scope reads but forget export/update/aggregate — aggregates leak too.
- 🔵 "RBAC for capabilities, ABAC for limits, object checks with tenant from token on every request — UI hiding is never authorization."

---

## 5. OWASP Top 10:2025 🥷 — 10 doors, 10 thieves
```
🚪A01 🥷 Broken Access Control  IDOR/admin endpoint    → deny default, object+tenant check
🚪A02 🛠️ Security Misconfig     debug on, open bucket  → harden, headers, private storage
🚪A03 📦 Supply Chain           poisoned package/CI    → lockfile, scan CI, review deps
🚪A04 🔓 Crypto Failures        HTTP, fast hash, secrets in code → TLS, Argon2id, managed keys
🚪A05 💉 Injection              SQLi/XSS/command       → bound params, encoding, allowlist
🚪A06 🏗️ Insecure Design        trust client price, no reset limit → threat-model, server rules
🚪A07 🎭 Auth Failures          stuffing, no MFA, weak session → throttle, MFA, session lifecycle
🚪A08 🧬 Integrity Failures     unsigned update, unserialize → verify signatures, schema-validate
🚪A09 🙈 Logging/Alerting       silent 2am export       → audit who/what/before/after + alerts
🚪A10 💥 Exceptional Conditions fail-open auth, partial txn → FAIL CLOSED, transactions, generic errors
🔢 chant: "Access-Config-Supply-Crypto-Inject-Design-Auth-Integrity-Log-Exception"
```
- 🟣 Each answer = **name thief → show break-in → show lock in your stack**. A01 first: common + direct money/data.
- 🔴 Base64 = "encryption" (it's envelope, anyone opens) · catch-all `catch{return true}` in permission code = guard asleep, gate open.
- 🔵 "Deny by default, check the object, fail closed — exceptions are an attack surface."

---

## 6. Deep Attacks ⚔️ — mechanism → fix in one scene each

### SQL Injection 💉
```
❌ `...WHERE email='${email}'`   input: ' OR 1=1 --  → query meaning hijacked, all rows
✅ `...WHERE email=?` [email]    bound parameter: input stays DATA, never structure
   identifiers (column/sort) can't bind → allowlist · least-privilege DB user (no DROP)
```
- 🟣 Concatenation = letting visitor **rewrite the application form**. Binding = visitor writes only inside the box. 🔴 Escaping quotes/WAF as fix; ORM raw interpolation still vulnerable.

### XSS 🪞 stored / reflected / DOM
```
📦 STORED    script saved in DB → hits every viewer (comment, supplier name)
↩️ REFLECTED script in URL → victim clicks link
🏠 DOM       client JS inserts input unsafely into page
FIX: framework escaping default · DOMPurify for rich HTML · block javascript: URLs
     CSP header safety net · HttpOnly cookie (can't read session)
```
- 🟣 Attacker script runs **wearing your site's uniform** in victim's browser. 🔴 `dangerouslySetInnerHTML` on user data; sanitize-on-input only; "admins only enter this."

### CSRF 🎭 vs CORS ≠ — never mix
```
CSRF: 👤 logged-in admin visits 😈 evil site → auto-form POST /admin/delete
      cookies ride along automatically 🍪 → server thinks admin intended it
FIX: SameSite=Lax/Strict + anti-CSRF token (@csrf) + Origin check + re-auth critical
     GET never changes state · Bearer-header APIs largely immune (evil site can't set header)
CORS: bouncer for whether JS may READ cross-origin response — different door entirely!
```
- 🔴 "CORS prevents CSRF" — forged simple form post isn't even preflighted.
- 🔵 "CSRF abuses automatic cookies: SameSite + tokens + Origin checks; CORS is read-permission."

### SSRF 🕵️ · File upload 📎
- 🟣 SSRF = tricking **embassy staff to fetch internal files** for you: user URL → `169.254.169.254` metadata → cloud keys. Fix: https+host allowlist, block private/loopback IPs **and redirect hops**, timeout/size cap, IMDSv2, isolated egress. 🔴 Blocking string "localhost" only (127.0.0.1, octal, DNS rebinding bypass).
- 🟣 Upload = **parcel at gate**: check type by content not extension, random name, store outside webroot/private bucket + signed URL, size limit, scan, SVG/HTML = stored XSS, `../../` = path traversal, never execute.

---

## 7. Validation + Secrets + Headers 🧱
- 🟣 Validation = **gate checklist at boundary**: allowlist fields, types, ranges, lengths (Zod/FormRequest), reject unknown. Mass assignment 🔴 `...req.body` into model = visitor ticking `is_admin:true` on own form → DTO picks allowed fields only.
- 🟣 Secrets = **vault keys**: env/secret manager, never code/git/logs/frontend, rotate on leak, least privilege per service, different per environment.
- 🔢 Headers chant: `CSP` script guest-list · `HSTS` HTTPS forever · `X-Content-Type-Options: nosniff` · `frame-ancestors` anti-clickjack · `Referrer-Policy`. TLS everywhere.
- 🔵 "Allowlist-validate at boundary, DTO against mass assignment, secrets in manager with rotation, security headers on every response."

---

## 🔴 TRAP WALL — say these wrong, lose the gate
```
❌ 200 {success:false}          ❌ 403 for not-logged-in (that's 401)
❌ JWT encrypted / in localStorage ❌ OAuth alone = login
❌ CORS prevents CSRF           ❌ hidden button = authorization
❌ tenant_id from request body  ❌ escape quotes fixes SQLi
❌ Base64 = encryption          ❌ new idempotency key per retry
❌ verify webhook after re-serialize ❌ fail-open on auth error
❌ client-sent price/total trusted ❌ SHA-256 password hashing
```

## 🔢 NUMBER HOOKS — chant them
```
2-3-4-5      status families          401 vs 403  identity vs permission
15m          access token life        5min        webhook timestamp window
24h          idempotency key expiry   429         + Retry-After, always
A01–A10      Access first, Exception last (fail closed)
3 locks      HttpOnly · Secure · SameSite
```

## ⏱️ 60-SECOND RECALL DRILL — cover file, speak, check
```
0-10s  🛂 REST nouns/verbs + methods picture: GET looks, PUT/DELETE repeat-safe, POST pays twice
10-20s 🚦 2 done·3 elsewhere·4 you·5 us + 401/403/409/422/429 scenes
20-30s 🎟️ JWT 3 slices + session vs wristband + refresh reuse = theft alarm
30-40s 💃 OAuth dance 7 steps + PKCE verifier/challenge + OIDC id_token
40-50s 🚪 IDOR door 1001→1002 fix + RBAC/ABAC/object + tenant from token
50-60s 🥷 OWASP chant A01–A10 + SQLi/XSS/CSRF/SSRF one fix each
✅ Pass = every gate scene pictured without looking. Miss one → re-look at that picture only.
```
