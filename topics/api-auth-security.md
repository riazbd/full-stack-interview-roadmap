# API + Auth + Security Masterclass — From Zero to Senior Interview

⬅ [README](../README.md) · [Visual poster](../visuals/api-auth-security.md) · [Glossary](../glossary-bangla.md) · Prev: [React + Next.js](react-nextjs.md) · Next: [System Design Scenarios](system-design-scenarios.md) ➡

**সূচিপত্র (Contents)**

- [Part 1 — REST API Design](#part-1--rest-api-design)
- [Part 2 — Reliability: Idempotency, Rate Limiting, Webhooks](#part-2--reliability-idempotency-rate-limiting-webhooks)
- [Part 3 — Authentication: Who Are You?](#part-3--authentication-who-are-you)
- [Part 4 — Authorization: What May You Do?](#part-4--authorization-what-may-you-do)
- [Part 5 — OWASP Top 10:2025 (each: risk → example → fix)](#part-5--owasp-top-102025-each-risk--example--fix)
- [Part 6 — Deep Attacks: SQLi / XSS / CSRF / SSRF](#part-6--deep-attacks-sqli--xss--csrf--ssrf)
- [Part 7 — Validation and Secrets](#part-7--validation-and-secrets)
- [Drills — Do Without Looking, Then Check](#drills--do-without-looking-then-check)
- [Exit Checklist — API / Auth / Security](#exit-checklist--api--auth--security)


> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/api-auth-security.md) · 🏠 Memory palace room: **Embassy Gate** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["REST and status codes"] --> B["AuthN then AuthZ"] --> C["OWASP doors closed"] --> D["Say the interview line"]
```


> For a 5+ year full-stack engineer (Node / Laravel / React / Next.js). Simple, clear English. Every hard word is explained the first time.
> **How to use:** Read in order, REST design first, then auth, then attacks and fixes. Say the **Interview line** out loud. Do the drills without looking, then check answers. Finish with the exit checklist.
> **Learning order:** 1 REST design → 2 Reliability (idempotency, rate limiting, webhooks) → 3 Authentication (who are you?) → 4 Authorization (what may you do?) → 5 OWASP Top 10:2025 → 6 Deep attacks → 7 Validation & secrets → Drills.

**The one-sentence mental model:** An API is a contract (promise) between systems; authentication proves identity, authorization checks permission on every single request and object, and security means assuming every input is hostile until validated.

---

## Part 1 — REST API Design

> 🇧🇩 **সহজ বাংলায়:** আগে API-র আকার ঠিক করো: resource, method, status code, error-এর আকার। এই চুক্তি পরিষ্কার হলে বাকি সব সহজ হয়।

### Q: What is REST, really? Resources and nouns

> 🇧🇩 **সহজ বাংলায়:** REST মানে জিনিসগুলোকে noun হিসেবে সাজানো: /orders, /orders/42, আর কাজগুলো HTTP verb দিয়ে। ঠিকানা দেখেই অন্য developer বুঝে যাবে কী হবে, এটাই এর লাভ; verb URL-এ ঢোকালেই সেই অনুমান ভেঙে যায়।

**What (ki):** REST is an architectural style for HTTP APIs. Core idea: model things as **resources** (nouns, orders, users, invoices) identified by URLs, and act on them with standard HTTP methods (verbs). Stateless: each request carries everything needed (auth token etc.); the server keeps no per-client session memory between requests (session data may live in DB/Redis, looked up by cookie, the *protocol* is stateless).
**Why (keno):** Predictable APIs: any developer guesses `GET /orders/42` and `DELETE /orders/42` correctly. Predictability = faster integration, better caching, fewer docs needed.
**How (kivabe):**
```
GET    /orders            list orders
POST   /orders            create order
GET    /orders/42         one order
PATCH  /orders/42         partial update
DELETE /orders/42         delete
GET    /orders/42/items   sub-resource
POST   /orders/42/cancel  action that is not plain CRUD (acceptable, keep rare)
```
Bad: `GET /getOrders`, `POST /createOrder`, `GET /deleteOrder?id=42` (verbs in URL, delete via GET). Use plural nouns, lowercase, hyphens. Nest at most 2 levels; deeper nesting (`/companies/1/branches/2/users/3/orders`) becomes rigid, use query filters instead.
**When / When NOT (kokhon):** REST for CRUD-shaped public/partner/internal APIs. Consider GraphQL when clients need deeply nested, client-shaped reads; gRPC for low-latency internal service-to-service calls with generated clients; plain RPC-style endpoints for true actions (cancel, approve, refund), model them as sub-resource POSTs, don't force fake CRUD.
**Real-world scenario:** ERP API: `/invoices`, `/invoices/{id}/payments`, `POST /invoices/{id}/approve`, resources for data, one action endpoint for the workflow step.
**Interview line:** "REST models nouns as resources with standard HTTP verbs and stateless requests, so the API is predictable and cacheable; true workflow actions become sub-resource POSTs." (বাংলা মানে: noun-কে resource, কাজকে HTTP verb দিয়ে সাজাই; workflow action sub-resource POST হয়।)
**Trap:** Calling any JSON-over-HTTP API "RESTful" while using POST for everything and verbs in URLs. Also claiming stateless means "no sessions at all", it means no server-side conversation state required between requests.

### Q: HTTP methods — safe, idempotent, cacheable

> 🇧🇩 **সহজ বাংলায়:** GET শুধু পড়ে, বারবার করলেও অবস্থা বদলায় না। POST বারবার করলে দুটো order হয়ে যেতে পারে, তাই retry-র জন্য idempotency key লাগে; DELETE দুবার করলেও শেষ অবস্থা একই, মুছে গেছে।

**What (ki):** **Safe:** read-only, no side effects (GET, HEAD, OPTIONS). **Idempotent:** doing it many times has the same final effect as once (GET, PUT, DELETE, deleting twice still ends deleted). **Cacheable:** response may be stored/reused (mainly GET).
**Why (keno):** Browsers, proxies, CDNs, and retry logic depend on these promises. A GET that deletes data will eventually be triggered by a crawler, prefetcher, or retry, disaster.
**How (kivabe):**
| Method | Use | Safe | Idempotent | Body |
|---|---|---|---|---|
| GET | read | yes | yes | no |
| POST | create / action | no | **no** | yes |
| PUT | replace whole resource | no | yes | yes |
| PATCH | partial update | no | not guaranteed* | yes |
| DELETE | delete | no | yes | rarely |
*PATCH with "set status = paid" is idempotent in practice; "increment count by 1" is not. Design PATCH as set-fields, not operations.
**When / When NOT (kokhon):** PUT when client sends the complete object; PATCH for partial. POST for create when server generates the id; PUT to a client-chosen URL can create-or-replace idempotently.
**Real-world scenario:** Payment retry after network timeout: POST charge twice = double charge (not idempotent), solved with idempotency keys (Part 2), not by pretending POST is safe.
**Interview line:** "GET is safe and cacheable, PUT and DELETE are idempotent, POST is neither, so retries of POST need idempotency keys." (বাংলা মানে: GET safe ও cacheable, PUT/DELETE idempotent, POST নয়; POST retry-তে idempotency key লাগে।)
**Trap:** "DELETE second time returns 404, so not idempotent", idempotency is about server state effect, not identical response code.

### Q: Status codes a senior must use correctly

> 🇧🇩 **সহজ বাংলায়:** Status code দেখেই client ঠিক করে retry করবে, refresh করবে, নাকি error দেখাবে। 401 মানে পরিচয়ই নেই, 403 মানে পরিচয় আছে কিন্তু অনুমতি নেই; 200-এর ভেতরে error লুকালে এই সব সিদ্ধান্ত ভেঙে যায়।

**What (ki):** The 3-digit result of a request. 2xx success, 3xx redirect, 4xx client error (your fault, don't retry unchanged), 5xx server error (our fault, retry may work).
**Why (keno):** Clients, monitoring, and retry logic branch on codes. Returning 200 with `{success:false}` breaks all of them.
**How (kivabe):**
- `200 OK` read/update success · `201 Created` (+ `Location` header) · `202 Accepted` async job queued · `204 No Content` delete/update with no body
- `400 Bad Request` malformed · `401 Unauthorized` not authenticated (who are you?) · `403 Forbidden` authenticated but not allowed · `404 Not Found` · `409 Conflict` duplicate/state conflict (SKU exists, already approved) · `422 Unprocessable` validation failed · `429 Too Many Requests` rate limited (+ `Retry-After`)
- `500` unexpected server error · `502/503` upstream down / unavailable (retry with backoff)
401 vs 403, the distinction screens test: 401 = no/invalid credentials; 403 = valid identity, insufficient permission. Sometimes return 404 instead of 403 for objects the user must not even know exist (anti-enumeration).
**When / When NOT (kokhon):** Never 200-for-error. Never 500 for validation. 404 vs 403 choice is a security decision for private resources.
**Real-world scenario:** Duplicate invoice number → 409 with field error; expired token → 401 so client refreshes; cashier tries admin report → 403.
**Interview line:** "201 for created, 202 for async, 401 for unauthenticated, 403 for unauthorized, 409 for conflicts, 422 for validation, 429 with Retry-After, never 200 wrapping an error." (বাংলা মানে: 201 created, 202 async, 401 পরিচয় নেই, 403 অনুমতি নেই, 409 conflict, 422 validation, 429 Retry-After সহ।)
**Trap:** Using 403 for "not logged in" or 404 for everything. Also leaking stack traces in 500 bodies.

### Q: Error response format — design it once

> 🇧🇩 **সহজ বাংলায়:** সব error একই আকারে গেলে frontend field অনুযায়ী সাজাতে পারে, আর request_id দিয়ে log-এ ঠিক ওই ঘটনাটা খুঁজে পাওয়া যায়। SQL বা stack trace client-কে দেখানো মানে নিজের ভেতরের খবর ফাঁস করা।

**What (ki):** One consistent JSON shape for every error, with a machine-readable code, human message, field errors, and a request id for log lookup.
**Why (keno):** Frontend maps field errors to inputs; support finds logs by request id; clients branch on `code`, not on message text that may change/be translated.
**How (kivabe):**
```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Please fix the highlighted fields.",
    "fields": { "email": ["Email is already taken."], "qty": ["Must be at least 1."] },
    "request_id": "req_9f27c1"
  }
}
```
Include: stable `code`, safe `message` (no SQL, no stack, no internal paths), `fields` for 422, `request_id`. Log full detail server-side under that id.
**When / When NOT (kokhon):** Same envelope for all endpoints and all error types. Don't invent per-endpoint shapes.
**Real-world scenario:** Mobile + web + partner integrations all parse one format; a user screenshot with request_id lets support find the exact log line.
**Interview line:** "One error envelope everywhere, stable code, safe message, field errors, request id, with details logged server-side, never leaked." (বাংলা মানে: একটাই error আকার: code, নিরাপদ message, field error, request id; বিস্তারিত শুধু server log-এ।)
**Trap:** Returning exception messages (`SQLSTATE[23000]...`, file paths) to clients: information leak + unusable UX.

### Q: Pagination — offset vs cursor

> 🇧🇩 **সহজ বাংলায়:** Offset মানে '40টা বাদ দিয়ে পরের 20টা', গভীর page-এ DB-কে বাদ দেওয়াগুলোও গুনতে হয় বলে ধীর। Cursor মানে 'শেষ দেখা item-এর পর থেকে 20টা', index ধরে সরাসরি পৌঁছে যায় আর মাঝে নতুন row এলেও page সরে না।

**What (ki):** Splitting a long list into pages. **Offset:** `?page=3&per_page=20` (skip 40, take 20). **Cursor (keyset):** `?cursor=eyJpZCI6NDJ9&limit=20`, "give me 20 after this last item", using an indexed column like `(created_at, id)`.
**Why (keno):** Returning 100k rows kills API, DB, and client. Offset gets slower on deep pages (DB scans skipped rows) and shifts when rows are inserted/deleted between pages (duplicates/missing items). Cursor is fast and stable but can't jump to "page 37".
**How (kivabe):**
```sql
-- offset (simple, deep pages slow)
SELECT * FROM orders ORDER BY created_at DESC, id DESC LIMIT 20 OFFSET 40;
-- cursor (fast at any depth, needs matching index)
SELECT * FROM orders
WHERE (created_at, id) < (:last_created_at, :last_id)
ORDER BY created_at DESC, id DESC LIMIT 21;  -- fetch 1 extra to know has_next
```
Response includes `data`, `next_cursor`, `has_next`; total count only if cheap/needed (COUNT over a 10M-row filtered table can cost more than the page query itself). Always cap `limit` server-side (e.g. max 100). Always ORDER BY a unique tiebreaker (`id`) or pages will shuffle.
**When / When NOT (kokhon):** Admin tables with page numbers + totals → offset. Feeds, infinite scroll, APIs at scale, sync/export → cursor.
**Real-world scenario:** Transaction history infinite-scroll uses cursor; ERP admin grid with "page 5 of 40" uses offset with capped page size.
**Interview line:** "Offset for admin grids that need page numbers, cursor for feeds and scale because it's index-fast and stable under inserts, always capped and ordered with a unique tiebreaker." (বাংলা মানে: admin grid-এ offset, feed আর scale-এ cursor; limit বাঁধা আর unique tiebreaker সহ order।)
**Trap:** No ORDER BY (nondeterministic pages), uncapped `per_page=100000`, counting the total on every request over millions of rows.

### Q: Filtering, sorting, searching — safely

> 🇧🇩 **সহজ বাংলায়:** Sort বা filter-এর column নাম user-এর হাতে ছেড়ে দিলে সেটা SQL injection-এর দরজা। কোন field চলবে তার allowlist server-এ থাকবে, মান যাবে bound parameter হিসেবে।

**What (ki):** Query params narrow lists: `GET /orders?status=paid&branch_id=3&sort=-created_at&q=rahim`. The server allowlists (whitelists) which fields may be filtered/sorted.
**Why (keno):** Passing user input straight into ORDER BY / column names is SQL injection territory; unbounded filters create slow unindexed queries.
**How (kivabe):** Map public names to columns through an allowlist; validate values (status must be a known enum); use bound parameters for values; index the common filter+sort combinations; reject or ignore unknown params consistently (document which). Search: `LIKE '%q%'` does not use normal indexes, for real search use full-text index / trigram / dedicated search engine as scale demands.
**When / When NOT (kokhon):** Don't expose every DB column as a filter "for flexibility", it becomes an unindexed query generator and leaks schema.
**Real-world scenario:** Orders API allows status, branch, date range, sort by created_at/total only; anything else is ignored, and `(branch_id, status, created_at)` index supports the common query.
**Interview line:** "Filters and sorts go through a server allowlist with validated values and supporting indexes, never raw user input into SQL structure." (বাংলা মানে: filter/sort allowlist দিয়ে, মান যাচাই করে, index সহ; কাঁচা input SQL-এর কাঠামোতে নয়।)
**Trap:** `ORDER BY ${req.query.sort}` string interpolation. Values can be bound parameters; identifiers (column names) cannot, hence the allowlist.

### Q: API versioning and backward compatibility

> 🇧🇩 **সহজ বাংলায়:** নতুন optional field যোগ করা পুরনো client ভাঙে না, কিন্তু field-এর নাম বদলানো ভাঙে। Mobile app সবার ফোনে update করা যায় না, তাই ভাঙা বদল নতুন version-এ, পুরনোটা কিছুদিন চলবে।

**What (ki):** Versioning lets the API change without breaking existing clients. **Additive changes** (new optional field, new endpoint) are backward compatible, no new version needed. **Breaking changes** (remove/rename field, change type/meaning, stricter validation) need a new version.
**Why (keno):** Mobile apps in the wild and partner integrations cannot be force-updated; breaking them is an outage you caused.
**How (kivabe):** URI versioning `/v1/orders` is simplest and most common (visible, cache-friendly, easy routing). Alternatives: header versioning (`Accept: application/vnd...;v=2`), cleaner URLs, harder to test/cache. Deprecation process: announce, add `Deprecation`/`Sunset` headers, monitor usage, remove after clients migrate. Contract tests + OpenAPI spec keep docs and code in sync.
**When / When NOT (kokhon):** Don't version every small change; design additively. Internal-only API with one client you deploy together can evolve faster, still avoid silent breaking changes.
**Real-world scenario:** Renaming `total_amount` to `total` breaks the mobile app; instead add `total`, keep `total_amount` deprecated, remove in v2.
**Interview line:** "Additive changes ship without a version bump; breaking changes go to a new URI version with a deprecation window, clients in the wild can't be force-upgraded." (বাংলা মানে: additive বদল version ছাড়াই, breaking বদল নতুন URI version-এ deprecation সময়সহ।)
**Trap:** Versioning by copying the whole codebase per version forever; share logic, version only the contract layer.

### Q: OpenAPI / contract-first thinking

> 🇧🇩 **সহজ বাংলায়:** OpenAPI হলো API-র লিখিত চুক্তি, যেখান থেকে docs, type, mock তৈরি হয়। তবে spec থাকলেই নিরাপদ নয়, runtime-এ validation দিয়ে সেটা মানাতেও হয়।

**What (ki):** OpenAPI is a machine-readable spec (YAML/JSON) of endpoints, params, schemas, errors. Tools generate docs, client SDKs, mock servers, and contract tests from it.
**Why (keno):** Frontend/backend/partners agree on the contract before code; drift between docs and reality is detected by tests.
**How (kivabe):** Define request/response schemas, status codes, error envelope once; validate requests against schema; generate TypeScript types for the frontend from the same source. Runtime validation (Zod/FormRequest) still enforces at the boundary, spec alone does not protect you.
**When / When NOT (kokhon):** Worth it for public/partner/multi-client APIs and larger teams; a tiny internal API may use shared TS types + tests instead.
**Real-world scenario:** Web, mobile, and a partner all build against the spec + mock server while backend is still in progress.
**Interview line:** "The OpenAPI contract is the agreement, docs, types, mocks, and contract tests generate from it, and runtime validation enforces it." (বাংলা মানে: OpenAPI চুক্তি থেকে docs, type, mock, contract test; runtime validation সেটা enforce করে।)
**Trap:** Hand-written docs nobody updates. If it's not generated/tested, it will lie.

---

## Part 2 — Reliability: Idempotency, Rate Limiting, Webhooks

> 🇧🇩 **সহজ বাংলায়:** Network ভাঙবেই ধরে নিয়ে নকশা করো: retry নিরাপদ কিনা, সীমা কোথায়, খবর পৌঁছালো কিনা।

### Q: Idempotency keys — safe POST retries

> 🇧🇩 **সহজ বাংলায়:** Network মাঝপথে কেটে গেলে client জানে না payment হয়েছে কিনা, retry করতেই হয়। একই idempotency key আবার এলে server পুরনো ফলটাই ফেরত দেয়, দ্বিতীয়বার টাকা কাটে না; unique constraint-ই আসল পাহারা।

**What (ki):** Client generates a unique key per intended operation and sends `Idempotency-Key: <uuid>` with POST. Server stores key + result; a retry with the same key returns the stored result instead of doing the operation again.
**Why (keno):** Networks fail after the server processed the request but before the client saw the response. Client must retry; without idempotency, retry = duplicate order/double charge.
**How (kivabe):**
```
1. Client: POST /payments  Idempotency-Key: 9f27...  (same key on every retry)
2. Server: look up key (scoped to user/endpoint)
   - not seen → process, store key + response atomically (DB unique constraint)
   - seen, completed → return stored response (same payment id)
   - seen, in progress → 409 or wait
3. Keys expire after e.g. 24h. Same key + different body → 422 (client bug).
```
The unique constraint is the real guard under concurrency, two simultaneous retries race; one wins the insert, the other reads the result.
**When / When NOT (kokhon):** Payments, order creation, refunds, any POST with money/irreversible effects. Not needed for naturally idempotent PUT/DELETE/GET.
**Real-world scenario:** Checkout times out on a slow connection; user taps Pay again; same idempotency key returns the original payment instead of charging twice.
**Interview line:** "The client sends a unique idempotency key per intended operation; the server stores key and result under a unique constraint so retries return the original outcome instead of duplicating it." (বাংলা মানে: প্রতি কাজে একটা key, server key আর ফল unique constraint-এ রাখে, retry-তে পুরনো ফলই ফেরে।)
**Trap:** Generating a new key on each retry (defeats the purpose), or checking-then-inserting without a unique constraint (race condition).

### Q: Rate limiting — algorithms and response

> 🇧🇩 **সহজ বাংলায়:** Login-এ সীমা না থাকলে bot লাখ লাখ password চেষ্টা করতে পারে। Token bucket মানে নির্দিষ্ট হারে token জমে, burst চলবে কিন্তু গড় হার বাঁধা; হিসাবটা Redis-এ রাখতে হয়, নাহলে প্রতি server আলাদা সীমা দেবে।

**What (ki):** Capping requests per client per time window to protect the system and enforce fair use. Algorithms: fixed window (simple, burst at boundary), sliding window (smoother), token bucket (allows bursts up to bucket size, refills at steady rate, most common), leaky bucket (smooth output rate).
**Why (keno):** Abuse, credential stuffing, scraping, buggy clients in retry loops, and cost control (paid downstream APIs).
**How (kivabe):** Count in Redis (atomic increment + expiry, or token bucket script) keyed by user id / API key / IP, in that preference order; IP alone punishes shared NAT/offices. Respond `429` + `Retry-After` seconds + `X-RateLimit-*` headers. Different limits per endpoint: login strict (e.g. 5/min per account+IP with lockout/backoff), reads e.g. 600/min/key, expensive exports e.g. 5/min. Apply at gateway/middleware, but business limits (per-tenant quota) live in the app.
**When / When NOT (kokhon):** Always on auth endpoints and public APIs. Rate limiting is not authorization and not a substitute for fixing an expensive query.
**Real-world scenario:** Login endpoint limited per account+IP slows password guessing; a partner API key gets a monthly quota with 429 + Retry-After when exceeded.
**Interview line:** "Token bucket in Redis keyed by user or API key, stricter on auth and expensive endpoints, returning 429 with Retry-After." (বাংলা মানে: Redis-এ token bucket, user/API key অনুযায়ী, auth-এ কড়া, 429 সঙ্গে Retry-After।)
**Trap:** In-memory counters per server instance (limit multiplies by instance count, resets on deploy). Use shared store (Redis) when scaled out.

### Q: Webhooks — signing, retries, idempotency (receiving and sending)

> 🇧🇩 **সহজ বাংলায়:** Webhook মানে অন্য system এসে খবর দিয়ে যায়, কিন্তু ঠিকানাটা public বলে যে কেউ ভুয়া 'payment হয়েছে' পাঠাতে পারে। তাই signature যাচাই, পুরনো timestamp বাতিল, একই event দুবার এলে একবারই কাজ, এই তিনটে লাগবেই।

**What (ki):** A webhook is a server-to-server HTTP POST notifying another system of an event ("payment.succeeded"). Sender signs the payload; receiver verifies, processes idempotently, responds fast.
**Why (keno):** Polling is wasteful and slow; webhooks push events. But the endpoint is public, anyone can POST fake "payment succeeded" unless you verify.
**How (kivabe):**
```
Sender:  signature = HMAC_SHA256(secret, timestamp + "." + raw_body)
         headers: X-Signature, X-Timestamp, X-Event-Id
Receiver:
  1. Verify signature with constant-time compare, using RAW body (not re-serialized JSON)
  2. Reject old timestamps (replay protection, e.g. > 5 min)
  3. Dedupe by event id (store processed ids) — delivery is at-least-once
  4. Return 2xx quickly; do heavy work in a queue
Sender retries with exponential backoff + jitter on non-2xx/timeout, for hours/days, then dead-letters and alerts.
```
**When / When NOT (kokhon):** Use webhooks for async events between systems. Don't trust payload amounts/status blindly for money, re-fetch the resource from the provider API when stakes are high.
**Real-world scenario:** Payment gateway webhook marks invoice paid; duplicate deliveries (gateway retries) are deduped by event id so the invoice isn't credited twice.
**Interview line:** "Verify the HMAC signature on the raw body, reject stale timestamps, dedupe by event id, ack fast and process in a queue, delivery is at-least-once, so handlers must be idempotent." (বাংলা মানে: raw body-তে HMAC যাচাই, stale timestamp বাতিল, event id দিয়ে dedupe, দ্রুত ack, কাজ queue-তে।)
**Trap:** Verifying signature after JSON parse/re-stringify (bytes change, signature fails, or worse, developers then disable verification). Also processing synchronously and timing out, causing retry storms.

### Q: Retries, timeouts, backoff — client-side discipline

> 🇧🇩 **সহজ বাংলায়:** Timeout না থাকলে ঝুলে থাকা call জমে পুরো service আটকে যায়। Retry শুধু নিরাপদ কাজে, অপেক্ষা বাড়িয়ে আর jitter (এলোমেলো ছড়ানো) দিয়ে, নাহলে সব client একসঙ্গে ফিরে এসে আবার ডুবিয়ে দেয়।

**What (ki):** Every outbound call gets a timeout; retries only for idempotent operations (or with idempotency key), with exponential backoff (wait 1s, 2s, 4s…) plus jitter (randomness so clients don't retry in sync).
**Why (keno):** No timeout = threads/connections pile up waiting forever; instant retries amplify an outage (retry storm).
**How (kivabe):** Timeout shorter than your caller's timeout; retry budget (max attempts + total deadline); circuit breaker: after repeated failures, stop calling for a cooldown and fail fast. Never retry 4xx validation/auth errors.
**When / When NOT (kokhon):** Retry GET/PUT/DELETE and keyed POST on network/5xx. Don't retry non-idempotent POST blindly.
**Real-world scenario:** SMS provider slows down; timeouts + breaker keep order creation fast, SMS queued for later instead of blocking checkout.
**Interview line:** "Timeouts on everything, retries only when idempotent with exponential backoff and jitter, and a circuit breaker to fail fast during outages." (বাংলা মানে: সব call-এ timeout, idempotent হলেই backoff ও jitter সহ retry, outage-এ circuit breaker।)
**Trap:** Retrying inside a DB transaction, holding locks while waiting on network.

---

## Part 3 — Authentication: Who Are You?

> 🇧🇩 **সহজ বাংলায়:** Authentication মানে তুমি কে, সেটা প্রমাণ করা। Session, JWT, OAuth: প্রতিটার সুবিধা আর দুর্বল জায়গা আলাদা।

### Q: Session cookie vs JWT — the real trade-off

> 🇧🇩 **সহজ বাংলায়:** Session-এ ডেটা server-এ থাকে বলে logout বা ban সঙ্গে সঙ্গে কাজ করে। JWT নিজেই প্রমাণপত্র, মেয়াদ শেষ না হলে বাতিল করা কঠিন; তাই access token ছোট মেয়াদের, refresh token server-এ বাতিলযোগ্য।

**What (ki):** **Session:** server creates a random session id, stores session data server-side (DB/Redis), browser holds only the id in a cookie. **JWT (JSON Web Token):** a signed token `header.payload.signature` carrying claims (user id, expiry, roles); server verifies signature without a DB lookup. Signed ≠ encrypted, anyone can read the payload.
**Why (keno):** The trade-off is revocation and state vs statelessness. Sessions revoke instantly (delete server record). JWTs are valid until expiry, a stolen/leaked JWT or a banned user keeps access unless you add a denylist/short expiry (which reintroduces state).
**How (kivabe):**
| | Session cookie | JWT access token |
|---|---|---|
| Storage | Server (Redis/DB) | Client holds token |
| Revoke/logout everywhere | Instant | Hard until expiry |
| Scaling | Needs shared session store | Any server verifies signature |
| Size per request | Small id | Larger token |
| Best for | Web apps (same-site) | APIs, mobile, service-to-service, short-lived |
Common senior design: short-lived JWT access token (5–60 min) + long-lived refresh token (rotating, server-tracked, revocable), or plain sessions for a monolith web app, which is simpler and has fewer moving parts. Laravel Sanctum (cookie session for SPA / tokens for mobile) embodies this split.
**When / When NOT (kokhon):** Don't put sensitive data in JWT payload. Don't use long-lived JWTs as session replacement. Don't roll your own crypto, use vetted libraries.
**Real-world scenario:** Admin disables a staff account; with sessions access ends immediately; with a 7-day JWT it would not, so access token is 15 minutes and refresh is revoked server-side.
**Interview line:** "Sessions give instant revocation with server state; JWTs give stateless verification but can't be revoked before expiry, so I use short access tokens with revocable rotating refresh, or sessions for web monoliths." (বাংলা মানে: session-এ সঙ্গে সঙ্গে বাতিল, JWT-তে মেয়াদ পর্যন্ত বৈধ; ছোট access আর বাতিলযোগ্য refresh ব্যবহার করি।)
**Trap:** "JWT is more secure/modern" as a blanket claim, storing JWT in localStorage (XSS steals it), or verifying signature but not expiry/audience/issuer.

### Q: Refresh token rotation and reuse detection

> 🇧🇩 **সহজ বাংলায়:** Refresh token প্রতিবার বদলে যায়, পুরনোটা আবার এলে বুঝতে হবে চুরি হয়েছে। তখন পুরো পরিবারটাই বাতিল করে সবাইকে আবার login করতে হয়, চোরের হাতে থাকা কপিটাও মরে যায়।

**What (ki):** Access token short-lived; refresh token long-lived, used only to get new access tokens. **Rotation:** every refresh issues a NEW refresh token and invalidates the old. **Reuse detection:** if an old (already-rotated) refresh token appears again, someone stole it, revoke the whole token family and force re-login.
**Why (keno):** Limits damage of a stolen refresh token and turns theft into a detectable signal.
**How (kivabe):**
```
Login → access (15m) + refresh A (stored hashed server-side, family id)
Refresh with A → access + refresh B; A marked used
Attacker replays A → reuse detected → revoke family (A, B, ...) → all sessions re-login
```
Store refresh tokens hashed (like passwords) server-side; send via HttpOnly cookie (web) or secure storage (mobile). Bind to device/session where practical; absolute max lifetime regardless of rotation.
**When / When NOT (kokhon):** Rotation for public clients (SPA/mobile). Confidential server clients can use client credentials instead (Part 3, OAuth).
**Real-world scenario:** Stolen refresh token used after the real user's refresh triggers family revocation and a security alert instead of silent permanent access.
**Interview line:** "Refresh tokens rotate on every use and are stored hashed; replaying an old one revokes the whole family because reuse means theft." (বাংলা মানে: refresh প্রতিবার rotate হয়, hashed থাকে; পুরনোটা ফিরলে পুরো family বাতিল, কারণ সেটা চুরির লক্ষণ।)
**Trap:** Refresh token that never expires/rotates = permanent password equivalent. Also returning refresh token in JSON to a web app that then stores it in localStorage.

### Q: Cookie flags — HttpOnly, Secure, SameSite, and CSRF link

> 🇧🇩 **সহজ বাংলায়:** HttpOnly থাকলে XSS session cookie পড়তে পারে না, Secure থাকলে শুধু HTTPS-এ যায়, SameSite থাকলে অন্য site থেকে পাঠানো request-এ cookie যায় না। তিনটে flag তিনটে আলাদা আক্রমণ ঠেকায়।

**What (ki):** Attributes controlling cookie behavior. **HttpOnly:** JS cannot read it (XSS can't steal). **Secure:** HTTPS only. **SameSite:** controls sending on cross-site requests, `Strict` (never cross-site), `Lax` (top-level GET navigation only; modern default), `None` (always; requires Secure). Plus `Path`, `Domain`, `Expires/Max-Age`.
**Why (keno):** These three flags are the difference between a session cookie that survives XSS/CSRF attacks and one that doesn't.
**How (kivabe):**
```
Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
```
SameSite=Lax/Strict largely mitigates CSRF (Part 6) but keep CSRF tokens for defense in depth on sensitive actions / SameSite=None cases. Scope Domain narrowly; `__Host-` prefix enforces Secure + Path=/ + no Domain.
**When / When NOT (kokhon):** Auth cookies: HttpOnly + Secure + SameSite always. SameSite=None only for genuine cross-site embedding (then CSRF token mandatory).
**Real-world scenario:** XSS bug in a comment widget cannot read the HttpOnly session cookie, so session theft is blocked even though the bug exists.
**Interview line:** "Auth cookies are HttpOnly against XSS theft, Secure for HTTPS only, and SameSite=Lax or Strict against CSRF, with CSRF tokens as a second layer." (বাংলা মানে: HttpOnly XSS চুরি ঠেকায়, Secure শুধু HTTPS, SameSite CSRF ঠেকায়; CSRF token দ্বিতীয় স্তর।)
**Trap:** Thinking HttpOnly prevents XSS itself, it only prevents cookie *reading*; injected JS can still act as the user while the page is open. Fix the XSS too.

### Q: OAuth 2.0 + PKCE, and OIDC — what each is for

> 🇧🇩 **সহজ বাংলায়:** OAuth মানে অন্য app-কে সীমিত অনুমতি দেওয়া, OIDC মানে তার ওপর পরিচয় প্রমাণ। PKCE হলো mobile/SPA-র জন্য বাড়তি তালা, যেখানে client secret লুকিয়ে রাখা যায় না।

**What (ki):** **OAuth 2.0** is delegated authorization: "let this app access my Google Drive" without sharing my password. **OIDC (OpenID Connect)** adds identity on top: an `id_token` (JWT) proving who logged in, "Login with Google". **PKCE (Proof Key for Code Exchange):** protection for public clients (SPA/mobile) that cannot keep a client secret.
**Why (keno):** Mixing these up fails screens: OAuth alone does not authenticate users; access tokens are for APIs, id_tokens are for identity.
**How (kivabe):** Authorization Code flow with PKCE (the default for web/mobile login):
```
1. App creates code_verifier (random) + code_challenge = SHA256(verifier)
2. Redirect user to provider: /authorize?client_id&redirect_uri&scope&state&code_challenge
3. User logs in + consents at provider; provider redirects back with ?code&state
4. App verifies state (CSRF), exchanges code + code_verifier at /token (server-side if confidential)
5. Gets access_token (call APIs) + id_token (who the user is, OIDC) + refresh_token
```
Other grants: **client credentials** (service-to-service, no user), **device flow** (TV/CLI). Avoid implicit flow and password grant (deprecated/insecure). Validate: exact redirect_uri allowlist, `state`, nonce in id_token, signature/issuer/audience/expiry.
**When / When NOT (kokhon):** Social login / SSO → OIDC authorization code + PKCE. Machine-to-machine → client credentials. Never collect the user's Google password yourself; never use access token as proof of identity without validating via provider.
**Real-world scenario:** "Login with Google" via OIDC; your backend verifies id_token, then creates YOUR session/JWT, Google token is not your app session.
**Interview line:** "OAuth delegates API access, OIDC adds verified identity via id_token, and PKCE protects the authorization code flow for clients that can't keep a secret." (বাংলা মানে: OAuth API access দেয়, OIDC id_token দিয়ে পরিচয়, PKCE secret রাখতে না পারা client-কে রক্ষা করে।)
**Trap:** Open redirect via unvalidated `redirect_uri`, missing `state`, accepting id_tokens without audience/issuer checks.

### Q: API keys — issuing, storing, scoping

> 🇧🇩 **সহজ বাংলায়:** API key হলো machine-এর পরিচয়পত্র, মানুষের login নয়। একবারই দেখাও, DB-তে hash রাখো, কোন কাজ চলবে সেটা বেঁধে দাও; ফাঁস হলে ওই একটা key বাতিল করলেই হবে, সবারটা নয়।

**What (ki):** Long random secret identifying a client (usually a server/partner), sent as header `Authorization: Bearer <key>` or `X-API-Key`. Identity for machines, not humans.
**Why (keno):** Simple for server-to-server; dangerous if treated like a password with unlimited scope or stored in plaintext.
**How (kivabe):** Generate high-entropy key, show once, store only its hash (SHA-256 is fine for high-entropy keys, unlike passwords, no slow hash needed; still hash so DB leak ≠ usable keys). Prefix for identification (`sk_live_...` style) + last-4 display. Scope keys (read-only, per-resource), per-key rate limits, expiry + rotation with overlap window, instant revocation, audit last-used. Keys never in URLs (logs leak), never in frontend/mobile code (extractable, use user auth there).
**When / When NOT (kokhon):** Partner/server integrations. Not for end-user login, not embedded in browser apps.
**Real-world scenario:** Partner integration key scoped to read orders only; leaked key can be revoked and rotated without affecting other partners.
**Interview line:** "API keys are high-entropy, shown once, stored hashed, scoped, rate-limited, and rotatable, and never shipped in client code." (বাংলা মানে: key বেশি entropy-র, একবার দেখানো, hashed, scoped, rate-limited, বদলানো যায়; client code-এ কখনো নয়।)
**Trap:** One global key for all partners (no revocation granularity, no audit), plaintext storage, key in query string.

### Q: Password hashing and login security

> 🇧🇩 **সহজ বাংলায়:** Password এমনভাবে hash করতে হয় যাতে DB ফাঁস হলেও প্রতিটা অনুমানে সময় লাগে, Argon2id বা bcrypt সেটাই করে। SHA-256 দ্রুত বলে password-এর জন্য খারাপ, আর salt প্রতিটা password-এর জন্য আলাদা।

**What (ki):** Store passwords with a slow, salted, adaptive hash: **Argon2id** (preferred) or **bcrypt**. Salt = unique random value per password, stored with hash, defeats rainbow tables. Slow = each guess costs real time, slowing brute force. Never MD5/SHA-256 (fast = crackable), never encryption (reversible), never plaintext.
**Why (keno):** DB leaks happen; hashing decides whether leaked passwords are crackable in hours or effectively never.
**How (kivabe):**
```
hash = Argon2id(password, random_salt, tuned_cost)  // store hash+salt+params together
verify: recompute with stored salt/params, constant-time compare (library does this)
```
Login defenses: generic error ("invalid email or password", don't reveal which), rate limit + progressive delay/lockout per account+IP, breached-password check, MFA (TOTP/WebAuthn/passkeys) for sensitive accounts, secure reset flow (single-use, expiring, hashed token; invalidate sessions after reset/change).
**When / When NOT (kokhon):** Use framework defaults (Laravel `Hash::make` bcrypt/Argon2, Node argon2/bcrypt libs) with current cost parameters; rehash on login when parameters increase.
**Real-world scenario:** Leaked user table with Argon2id hashes gives attackers no practical path to passwords; users with reused passwords elsewhere are still warned via breach checks.
**Interview line:** "Argon2id or bcrypt with per-password salt and tuned cost, generic login errors, rate limiting, MFA, and single-use hashed reset tokens." (বাংলা মানে: Argon2id/bcrypt, প্রতি password-এ salt, login-এ সীমা, MFA, একবার-ব্যবহারের hashed reset token।)
**Trap:** Hashing with SHA-256 "because it's SHA", adding a global pepper as the only defense, or emailing users their password (proves plaintext storage).

---

## Part 4 — Authorization: What May You Do?

> 🇧🇩 **সহজ বাংলায়:** Authorization মানে তুমি কী করতে পারো। পরিচয় ঠিক থাকলেও প্রতিটা record-এ অনুমতি যাচাই করতে হয়।

### Q: RBAC vs ABAC vs object-level authorization (IDOR)

> 🇧🇩 **সহজ বাংলায়:** Role দিয়ে মোটামুটি অনুমতি, attribute দিয়ে সীমা, যেমন নিজের branch-এর মধ্যেই approve। আর প্রতিটা record ধরার সময় মালিকানা যাচাই না করলেই IDOR: URL-এ id বদলে অন্যের invoice দেখা যায়।

**What (ki):** **RBAC (role-based):** permissions attached to roles (admin, manager, cashier); users get roles. **ABAC (attribute-based):** decisions from attributes/context (branch, amount, time, owner, approval limit). **Object-level authorization:** checking permission on the specific record being accessed, not just the endpoint. **IDOR (insecure direct object reference):** changing `/invoices/1001` to `/invoices/1002` and seeing another tenant's invoice because the server never checked ownership.
**Why (keno):** Broken access control is OWASP #1. Hiding buttons in UI is not authorization; every request must be checked server-side, including the object.
**How (kivabe):**
```js
// endpoint check is not enough:
requireRole("manager");
// object check, tenant from token — never from request body:
const invoice = await db.invoice.findFirst({
  where: { id, tenantId: user.tenantId }   // scoped query = cannot leak across tenants
});
if (!invoice) return notFound();           // 404, don't confirm existence
```
RBAC for coarse capabilities, ABAC rules for limits ("manager can approve up to X, own branch only"), policy layer (Laravel Policies/Gates, Node policy functions) so checks are consistent and testable. Deny by default: new endpoints start closed.
**When / When NOT (kokhon):** Pure RBAC gets role explosion in ERP (manager-branch-A vs B), combine role + attributes (branch scope). Never trust `tenant_id`/`user_id`/`role` from client input.
**Real-world scenario:** Cashier of branch A guesses an invoice id from branch B; scoped query returns 404 because tenant/branch comes from the authenticated token.
**Interview line:** "RBAC for capabilities, ABAC for contextual limits, and object-level checks with tenant taken from the token on every request, UI hiding is never authorization." (বাংলা মানে: RBAC ক্ষমতায়, ABAC সীমায়, প্রতি object-এ token থেকে tenant যাচাই; UI লুকানো authorization নয়।)
**Trap:** Checking permission on the list page but not on export/delete/API endpoints. Test authorization with negative tests (user B tries user A's id → denied).

### Q: Multi-tenancy authorization essentials

> 🇧🇩 **সহজ বাংলায়:** এক system-এ অনেক কোম্পানি থাকলে একটা query-তে tenant_id ভুললেই একজনের ডেটা আরেকজন দেখে ফেলে। তাই tenant আসবে token থেকে, প্রতিটা query, cache key, export-এ সেটা থাকবে, আর cross-tenant test দিয়ে পাহারা।

**What (ki):** In SaaS/ERP, many companies (tenants) share one system; isolation means tenant A can never read/write tenant B's data, enforced in every query, cache key, file path, queue job, and search index.
**Why (keno):** One missing `tenant_id` filter is a catastrophic cross-customer leak, one missing filter exposes every customer's data at once.
**How (kivabe):** Tenant identity from auth token/subdomain resolved server-side; global query scope / row-level security (Postgres RLS) as safety net; composite indexes starting with `tenant_id`; cache keys prefixed by tenant; background jobs carry and re-check tenant; tests that attempt cross-tenant access on every resource type. Admin/support cross-tenant access is explicit, logged, and time-bound.
**When / When NOT (kokhon):** Shared schema + tenant_id for many small tenants; schema/DB per tenant when isolation/compliance demands and tenant count is low.
**Real-world scenario:** Report export job forgot tenant scope and mixed two companies' sales, fixed with RLS + scoped repositories + a cross-tenant test suite.
**Interview line:** "Tenant comes from the token, every query and cache key is tenant-scoped, RLS backs it up, and cross-tenant negative tests guard it." (বাংলা মানে: tenant token থেকে, সব query ও cache key tenant-scoped, RLS পেছনে, cross-tenant negative test।)
**Trap:** Scoping reads but not updates/deletes/exports/aggregates. Aggregates leak too.

---

## Part 5 — OWASP Top 10:2025 (each: risk → example → fix)

> 🇧🇩 **সহজ বাংলায়:** OWASP Top 10 হলো সবচেয়ে পরিচিত দশটা ঝুঁকির তালিকা। প্রতিটার জন্য উদাহরণ আর সমাধান, এই ছাঁচে উত্তর সাজাও।

> OWASP = Open Web Application Security Project; its Top 10 is the standard awareness list. Answer format in interview: name the risk, give a concrete example, give the fix in your stack.

### Q: A01 Broken Access Control (incl. IDOR, SSRF in 2025 list)

> 🇧🇩 **সহজ বাংলায়:** অনুমতি যাচাই শুধু page-এ নয়, প্রতিটা endpoint আর প্রতিটা record-এ। Default হবে বন্ধ, যার অনুমতি আছে শুধু সেই ঢুকবে; button লুকিয়ে রাখা কোনো নিরাপত্তা নয়।

**What (ki):** Users can act outside their permissions: view others' records, call admin endpoints, modify data by tampering ids/params.
**Why (keno):** #1 because it is common and directly exposes data/money.
**How (kivabe):** Deny by default; server-side policy checks per endpoint AND per object; tenant/owner scoping in queries; disable directory listing; log + alert on access-denied spikes. (SSRF fix in Part 6.)
**When / When NOT (kokhon):** Every endpoint, including exports, reports, file downloads, GraphQL fields.
**Real-world scenario:** Changing invoice id in URL shows another company's invoice → scoped query + 404.
**Interview line:** "Deny by default and check permission on every object: identity comes from the token, ownership from the database, never from a user id the client sends." (বাংলা মানে: default deny, object ধরে অনুমতি যাচাই, পরিচয় token থেকে, মালিকানা database থেকে; client-এর পাঠানো user id বিশ্বাস নয়।)
**Trap:** Frontend-only checks; "the button is hidden so it's safe".

### Q: A02 Security Misconfiguration

> 🇧🇩 **সহজ বাংলায়:** Production-এ debug mode, default password, খোলা storage bucket, এগুলোই সবচেয়ে সহজ দরজা। Config code-এর মতোই review করতে হয়, প্রতিটা deploy-এ একই checklist।

**What (ki):** Unsafe defaults left in production: debug mode on, verbose errors, default credentials, open cloud storage, unnecessary ports/features, missing security headers.
**Why (keno):** Attackers scan for known defaults automatically; one open bucket leaks everything.
**How (kivabe):** Hardened config per environment, debug off in prod, generic errors, security headers (CSP, HSTS, X-Content-Type-Options, frame-ancestors), least-privilege cloud/IAM, private storage with signed URLs, config reviewed in code (infrastructure as code) and scanned.
**When / When NOT (kokhon):** Every deploy; checklist + automated scan in CI.
**Real-world scenario:** `.env` or backup file web-accessible, or S3 bucket public → private by default, signed expiring URLs for downloads.
**Interview line:** "Production config is hardened and reviewed as code, debug off, generic errors, security headers, private storage, least privilege." (বাংলা মানে: production config code হিসেবে review: debug বন্ধ, generic error, security header, private storage, least privilege।)
**Trap:** "We'll fix config before launch" with no checklist/owner.

### Q: A03 Software Supply Chain Failures (new in 2025)

> 🇧🇩 **সহজ বাংলায়:** তোমার app-এর বেশিরভাগ কোডই অন্যের package, একটা খারাপ update পুরো app-এর ক্ষমতা পেয়ে যায়। Lockfile, CI-তে scanning, নতুন package যোগের আগে যাচাই, এগুলোই পাহারা।

**What (ki):** Compromised or vulnerable dependencies, build tools, or CI pipeline inject code into your app (malicious package update, typosquatted package name).
**Why (keno):** Modern apps are mostly other people's code; one bad package runs with your app's full privileges.
**How (kivabe):** Lockfiles committed, dependency scanning in CI (Dependabot/Snyk/audit), pin versions, review new dependencies (maintainer, downloads, install scripts), private registry/proxy for critical builds, SBOM (list of components), signed artifacts, least-privilege CI tokens, update cadence for security patches.
**When / When NOT (kokhon):** Every project; the smaller the dependency tree, the smaller the risk, question each addition.
**Real-world scenario:** A minor package update is compromised; lockfile + scanning + staged rollout catches/contains it before full production.
**Interview line:** "Lockfiles, CI dependency scanning, reviewed additions, and least-privilege CI, my supply chain is part of my attack surface." (বাংলা মানে: lockfile, CI scanning, যাচাই করে package যোগ, CI token-এ least privilege।)
**Trap:** `npm install` floating latest in production builds; ignoring audit warnings forever.

### Q: A04 Cryptographic Failures

> 🇧🇩 **সহজ বাংলায়:** HTTPS ছাড়া ডেটা পথে পড়া যায়, দ্রুত hash-এ password ভাঙা যায়, base64 তো encryption-ই নয়। নিয়ম সহজ: চলার পথে TLS, রাখার জায়গায় encryption, দরকার না হলে ডেটাই রেখো না।

**What (ki):** Sensitive data exposed by weak/missing encryption: HTTP instead of HTTPS, passwords with fast hashes, secrets in code, home-made crypto, sensitive data in logs/URLs.
**Why (keno):** Data in transit and at rest must stay unreadable to attackers and honest-but-curious insiders.
**How (kivabe):** TLS everywhere (HSTS), Argon2id/bcrypt for passwords, strong standard algorithms via vetted libraries (AES-GCM, ChaCha20-Poly1305) with managed keys, encrypt sensitive fields/backups, classify data and don't store what you don't need (never store card numbers, use payment provider tokens).
**When / When NOT (kokhon):** Any PII (personal data), tokens, financial data, in DB, backups, logs, analytics.
**Real-world scenario:** Password reset tokens stored plaintext in DB; DB leak = account takeover. Store hashed, expiring, single-use.
**Interview line:** "TLS in transit, encryption at rest with managed keys, Argon2id for passwords, and never store data I don't need." (বাংলা মানে: পথে TLS, সংরক্ষণে managed key দিয়ে encryption, password-এ Argon2id, অদরকারি ডেটা রাখি না।)
**Trap:** Base64 called "encryption" (it's encoding, reversible by anyone); rolling custom crypto.

### Q: A05 Injection (SQL, NoSQL, command, XSS; XSS has been grouped here since 2021)

> 🇧🇩 **সহজ বাংলায়:** Input-কে কোড হিসেবে চালিয়ে দেওয়াই injection, সেটা SQL হোক বা browser-এর script। মান সবসময় ডেটা হিসেবে যাবে, bound parameter আর output encoding দিয়েই সেটা নিশ্চিত হয়।

**What (ki):** Untrusted input is interpreted as code/query instead of data: SQL injection, OS command injection, and cross-site scripting (XSS) in this category.
**Why (keno):** Still found in production code: one concatenated query can dump the whole users table.
**How (kivabe):** Parameterized queries/prepared statements everywhere (Eloquent/query builder bindings), allowlists for identifiers, output encoding for HTML context, framework escaping + DOMPurify for raw HTML, never shell-out with user input (use APIs, argument arrays). Detail in Part 6.
**When / When NOT (kokhon):** Every input: body, query, headers, cookies, file names, imported CSV cells.
**Real-world scenario:** Search box `' OR 1=1 --` returns all users when query is string-concatenated; bound parameter treats it as literal text.
**Interview line:** "Input is always data, never code, bound parameters for queries, contextual encoding for output, allowlists for structure." (বাংলা মানে: input সবসময় ডেটা, কোড নয়; query-তে bound parameter, output-এ encoding, কাঠামোতে allowlist।)
**Trap:** Escaping/blacklisting quotes by hand instead of parameterization.

### Q: A06 Insecure Design

> 🇧🇩 **সহজ বাংলায়:** কোড ঠিক থাকলেও নকশা ভুল হলে আক্রমণ চলবে, যেমন দাম frontend থেকে নেওয়া। টাকা বা অনুমতির flow-তে আগে ভাবো কে কীভাবে ঠকাতে পারে, তারপর server-এ নিয়ম বসাও।

**What (ki):** Flaws in the design itself, not just code: no rate limit on password reset, unlimited coupon stacking, trusting client-sent price, no approval step for refunds.
**Why (keno):** Code that perfectly implements a flawed design is still exploitable, so threat-model (think like an attacker) before building money or permission flows.
**How (kivabe):** Threat modeling for sensitive flows (who can abuse this, what do they gain), business-logic rules enforced server-side (price from DB, totals recomputed, limits checked in transaction), abuse cases in tests, secure design patterns (idempotency, approval workflows, audit trails).
**When / When NOT (kokhon):** Money, permissions, quotas, voting/points, anything with incentive to cheat.
**Real-world scenario:** Checkout trusts `total` from frontend; attacker edits it to 1. Server recomputes from cart + price book.
**Interview line:** "I threat-model sensitive flows and enforce business rules server-side, the client proposes, the server decides." (বাংলা মানে: সংবেদনশীল flow-তে threat model করি, ব্যবসার নিয়ম server-এ; client প্রস্তাব দেয়, server সিদ্ধান্ত নেয়।)
**Trap:** Treating security as a final checklist instead of design input.

### Q: A07 Authentication Failures

> 🇧🇩 **সহজ বাংলায়:** Login শুধু একটা form নয়, পুরো ব্যবস্থা: hash, rate limit, MFA, session-এর মেয়াদ, reset-এর নিয়ম। একটা দুর্বল হলেই ফাঁস হওয়া password দিয়ে ঢুকে পড়া যায়।

**What (ki):** Weak login/session handling: credential stuffing (trying leaked passwords), no MFA, predictable session ids, sessions not expiring/invalidating, weak reset flows.
**Why (keno):** Accounts are the keys to everything else.
**How (kivabe):** Argon2id/bcrypt, rate limit + lockout/backoff, MFA/passkeys, breached-password screening, secure cookie flags, session rotation on login/privilege change, invalidate sessions on password change, generic errors, secure reset tokens. (Part 3 in depth.)
**When / When NOT (kokhon):** All auth surfaces including admin panels and APIs.
**Real-world scenario:** Bots try millions of leaked email/password pairs; rate limiting + MFA + breach screening stop account takeover.
**Interview line:** "Strong hashing, throttling, MFA, secure session lifecycle, and safe reset flows, authentication is a system, not a login form." (বাংলা মানে: শক্ত hash, throttling, MFA, session lifecycle, নিরাপদ reset; authentication একটা ব্যবস্থা।)
**Trap:** Session id in URL; not rotating session after login (session fixation).

### Q: A08 Software or Data Integrity Failures

> 🇧🇩 **সহজ বাংলায়:** Update বা import করা ফাইল যাচাই ছাড়া বিশ্বাস করলে সেটাই কোড চালানোর রাস্তা হয়ে যায়। Signature মেলাও, schema দিয়ে যাচাই করো, CI pipeline-কেও production-এর মতোই পাহারা দাও।

**What (ki):** Updates, plugins, serialized data, or CI artifacts trusted without integrity checks, attacker tampers and code/data is accepted.
**Why (keno):** Auto-update and deserialization are code-execution paths.
**How (kivabe):** Verify signatures/checksums of updates and artifacts, Subresource Integrity for CDN scripts, never deserialize untrusted data into objects (use plain JSON + schema validation), protected CI branches + reviewed merges, signed commits/tags where feasible.
**When / When NOT (kokhon):** Auto-updaters, plugin systems, import files, webhooks (signature = integrity), mobile app updates.
**Real-world scenario:** Imported backup/config file contains crafted serialized object that executes on load; schema-validated JSON import rejects it.
**Interview line:** "Verify signatures on updates and webhooks, validate imported data against schemas, and protect the build pipeline like production." (বাংলা মানে: update ও webhook-এ signature, import-এ schema validation, build pipeline সুরক্ষিত।)
**Trap:** `unserialize()` / pickle on user input; unsigned auto-updates over HTTP.

### Q: A09 Security Logging and Alerting Failures

> 🇧🇩 **সহজ বাংলায়:** Log আর alert না থাকলে আক্রমণ চললেও কেউ জানবে না। কে, কখন, কী বদলালো, আগের মান কী ছিল, এই audit trail থাকলে ঘটনার পর প্রমাণও থাকে।

**What (ki):** Attacks succeed silently because nothing is logged, monitored, or alerted: failed logins, access denials, admin actions, money movements.
**Why (keno):** You cannot respond to what you cannot see; audit trails are also business/legal requirements in ERP/finance.
**How (kivabe):** Structured logs with request_id, user, tenant, action, outcome; audit log table for sensitive changes (who, what, before/after, when); alerts on anomalies (login failure spikes, permission denials, export volume); logs shipped off-box, tamper-resistant, without secrets/PII over-collection; retention policy.
**When / When NOT (kokhon):** Auth events, permission changes, financial records, data exports, always. Debug logs are not audit logs.
**Real-world scenario:** Staff account exports customer list at 2am; audit log + alert catches it next morning with full evidence.
**Interview line:** "Audit-log sensitive actions with who/what/before/after, alert on anomalies, and keep logs tamper-resistant and secret-free." (বাংলা মানে: সংবেদনশীল কাজে who/what/before/after audit log, অস্বাভাবিক কিছুতে alert, log-এ secret নয়।)
**Trap:** Logging passwords/tokens; logs only on the same server an attacker just owned.

### Q: A10 Mishandling of Exceptional Conditions (new in 2025)

> 🇧🇩 **সহজ বাংলায়:** Error হলেই অনুমতি দিয়ে দেওয়া সবচেয়ে বিপজ্জনক অভ্যাস, আক্রমণকারী ইচ্ছে করে error ঘটায়। নিয়ম হলো fail closed: সন্দেহ হলে বন্ধ, টাকার কাজ transaction-এ, error-এ ভেতরের খবর নয়।

**What (ki):** Errors and edge conditions handled unsafely: fail-open authorization, partial transactions, verbose error leaks, resource exhaustion, inconsistent state after failure.
**Why (keno):** Attackers deliberately trigger errors to bypass checks or corrupt state.
**How (kivabe):** Fail closed (on error, deny, never grant), transactions for multi-step money/state changes, generic client errors + detailed server logs, timeouts/limits on resources, idempotent recovery, test failure paths (kill DB mid-flow in staging), graceful degradation that never skips auth.
**When / When NOT (kokhon):** Auth checks, payments, inventory, approval flows, any place partial completion is dangerous.
**Real-world scenario:** Permission service times out and code defaults to "allow"; fixed to deny + retry + alert. Payment deducted but order not created; transaction + idempotency + reconciliation job fix it.
**Interview line:** "Fail closed, transact multi-step changes, leak nothing in errors, and test the failure paths, exceptions are an attack surface." (বাংলা মানে: fail closed, বহু ধাপের বদল transaction-এ, error-এ ফাঁস নয়, failure path test করি।)
**Trap:** Catch-all `catch { return true; }` in permission code; swallowing errors silently.

---

## Part 6 — Deep Attacks: SQLi / XSS / CSRF / SSRF

> 🇧🇩 **সহজ বাংলায়:** এই চারটে আক্রমণ গভীরে জানতে হয়: কীভাবে ঘটে, আর সম্পূর্ণ সমাধান কী। অর্ধেক সমাধান interview-তে ধরা পড়ে।

### Q: SQL injection — mechanism and complete fix

> 🇧🇩 **সহজ বাংলায়:** Email-এর জায়গায় `' OR 1=1 --` বসালে query-র মানেই বদলে যায়, যদি string জোড়া দিয়ে query বানাও। Bound parameter-এ ওই লেখাটা শুধু একটা মান, query-র কাঠামো বদলাতে পারে না।

**What (ki):** Attacker input breaks out of a string literal and changes the SQL query's meaning: `' OR '1'='1`, `'; DROP TABLE users; --`, UNION-based extraction.
**Why (keno):** Can dump/modify/delete the whole database and bypass login.
**How (kivabe):**
```js
// VULNERABLE — string concatenation
db.query(`SELECT * FROM users WHERE email = '${email}'`);
// SAFE — bound parameter: value is data, never query structure
db.query(`SELECT * FROM users WHERE email = ?`, [email]);
// Laravel: User::where('email', $email)->first();  // bound automatically
// Raw with bindings: DB::select('... where email = ?', [$email]);
```
Identifiers (table/column/sort direction) cannot be bound, allowlist them. Least-privilege DB user (app cannot DROP tables). ORM does not save you if you use raw string interpolation inside it.
**When / When NOT (kokhon):** Every query with any external input, including search, filters, imports, admin tools.
**Real-world scenario:** Login bypass with `' OR 1=1 --` on a legacy concatenated query; parameterization + tests close it.
**Interview line:** "Bound parameters everywhere so input stays data; allowlists for identifiers; least-privilege DB credentials as backstop." (বাংলা মানে: সব জায়গায় bound parameter, identifier-এ allowlist, DB user-এর ক্ষমতা কম রাখি।)
**Trap:** "We escape quotes" / WAF as the fix. Parameterization is the fix; WAF is extra.

### Q: XSS — stored, reflected, DOM; complete fix

> 🇧🇩 **সহজ বাংলায়:** অন্যের লেখা comment-এ script ঢুকিয়ে দিলে সেটা সবার browser-এ তোমার site-এর নামে চলে। তাই output escape করা, raw HTML হলে DOMPurify, আর cookie HttpOnly রাখা।

**What (ki):** Attacker JS runs in a victim's browser in your site's origin: **stored** (saved in DB, hits every viewer, comments, product names), **reflected** (in URL, victim clicks link), **DOM** (client JS inserts URL/input into page unsafely).
**Why (keno):** Session actions as victim, data theft, defacement, worm-like spread in stored case.
**How (kivabe):** Contextual output encoding (React/Vue templates escape by default, don't bypass), DOMPurify for intentional HTML, validate URL schemes (`javascript:` blocked), CSP header as safety net, HttpOnly cookies so session can't be read, Trusted Types where supported. Encode for the context: HTML body vs attribute vs JS vs URL are different.
**When / When NOT (kokhon):** Any user-generated content rendered anywhere: web, admin, email HTML, PDF, mobile webview.
**Real-world scenario:** Supplier name contains `<script>...</script>`; rendered as text it is harmless, injected via `dangerouslySetInnerHTML` it attacks every admin who views it.
**Interview line:** "Framework escaping by default, DOMPurify for rich HTML, URL scheme validation, CSP and HttpOnly cookies as defense in depth." (বাংলা মানে: framework escaping default, rich HTML-এ DOMPurify, URL যাচাই, CSP আর HttpOnly দ্বিতীয় স্তর।)
**Trap:** Sanitizing on input only (data later used in another context), or trusting "admins only enter this data".

### Q: CSRF — mechanism and complete fix (and CORS ≠ CSRF)

> 🇧🇩 **সহজ বাংলায়:** তুমি login করা অবস্থায় খারাপ site-এ গেলে সেই site তোমার browser দিয়েই তোমার নামে request পাঠাতে পারে, cookie নিজে থেকেই যায়। SameSite cookie আর CSRF token এই ফাঁক বন্ধ করে; CORS কিন্তু আলাদা জিনিস।

**What (ki):** **CSRF (cross-site request forgery):** victim's browser, logged into your site, is tricked into sending a forged request from an attacker's site; cookies ride along automatically, so server thinks victim intended it. **CORS** is different: it controls whether JS may *read* cross-origin responses. CSRF is about *sending* state-changing requests.
**Why (keno):** Cookie-authenticated apps are CSRF targets by design unless defended; Bearer-token APIs (header auth) are largely immune because attacker site cannot set the header.
**How (kivabe):** Defense layers: SameSite=Lax/Strict cookies; anti-CSRF token (synchronizer pattern: secret token in form/header, verified server-side, Laravel `@csrf` / Sanctum SPA flow); check Origin/Referer for sensitive actions; require re-authentication for critical changes (password, payout account). GET requests must never change state.
**When / When NOT (kokhon):** All cookie-authenticated state-changing endpoints. APIs using Authorization header only: CSRF risk minimal, still keep CORS tight.
**Real-world scenario:** Logged-in admin visits malicious page that auto-submits a form to `POST /admin/users/delete`; SameSite + CSRF token block it.
**Interview line:** "CSRF abuses automatic cookies, so I use SameSite cookies plus anti-CSRF tokens and Origin checks; CORS is a separate read-permission mechanism." (বাংলা মানে: CSRF cookie-র সুযোগ নেয়; SameSite আর CSRF token, Origin যাচাই; CORS আলাদা ব্যবস্থা।)
**Trap:** Saying CORS prevents CSRF. It doesn't, simple forged form posts aren't even subject to CORS preflight.

### Q: SSRF — server-side request forgery

> 🇧🇩 **সহজ বাংলায়:** URL থেকে import করার সুবিধা থাকলে আক্রমণকারী তোমার server-কেই ভেতরের ঠিকানায় পাঠিয়ে cloud credential বের করে আনতে পারে। তাই শুধু https, allowlist করা host, private IP আর redirect-এর প্রতিটা ধাপ যাচাই।

**What (ki):** Attacker makes YOUR server fetch an attacker-chosen URL: cloud metadata endpoint (`169.254.169.254`), internal admin services, localhost ports, bypassing firewalls because the request comes from inside.
**Why (keno):** Cloud credential theft via the metadata service is a known path from one URL field to full account compromise; URL-fetch features (import from URL, webhook tester, image proxy, PDF generator) are the entry points.
**How (kivabe):** Allowlist schemes (https only) and hosts where possible; resolve DNS and block private/loopback/link-local IP ranges (including redirects to them, re-validate each hop); disable redirects or cap them; timeout + response size limit; fetch from isolated egress with no internal access; cloud metadata hardening (IMDSv2). Never fetch arbitrary user URL with server credentials attached.
**When / When NOT (kokhon):** Any feature fetching user-supplied URLs, including "preview link", avatar-from-URL, XML parsers (XXE cousin), PDF/HTML renderers.
**Real-world scenario:** "Import products from URL" pointed at internal metadata endpoint returns cloud credentials; allowlist + private-IP blocking + IMDSv2 stop it.
**Interview line:** "User-supplied URLs are fetched only over https to allowlisted public hosts, with private IP ranges and redirect hops blocked, the server must not become the attacker's internal proxy." (বাংলা মানে: user-এর URL শুধু https ও allowlisted public host-এ, private IP আর redirect hop বন্ধ।)
**Trap:** Blocking the string "localhost" only, attackers use `127.0.0.1`, `0.0.0.0`, decimal/octal IPs, DNS rebinding, redirects.

### Q: File upload security

> 🇧🇩 **সহজ বাংলায়:** Upload করা ফাইল server-এ চলতে পারলেই সেটা web shell হয়ে যায়। তাই content যাচাই, server-এর দেওয়া নতুন নাম, web root-এর বাইরে রাখা, size-এর সীমা; extension দেখে বিশ্বাস নয়।

**What (ki):** Uploads can become code execution (web shell), stored XSS (SVG/HTML), path traversal (`../../`), or storage exhaustion.
**Why (keno):** ERP/document features always have uploads; each is an attack surface.
**How (kivabe):** Allowlist types by content inspection (magic bytes), not just extension/MIME header; rename files server-side (random name, safe extension); store outside web root / in object storage, serve via signed URLs or safe content-type + `Content-Disposition: attachment` for risky types; size/count limits; virus scan for documents; never execute uploaded content; image re-encoding strips embedded payloads.
**When / When NOT (kokhon):** Avatars, invoices, attachments, imports, all of them.
**Real-world scenario:** `shell.php.jpg` or double-extension upload executed by misconfigured server; random rename + non-web storage + no-exec makes it inert.
**Interview line:** "Validate content, rename server-side, store outside the web root, serve safely with limits and scanning, uploads are untrusted code until proven otherwise." (বাংলা মানে: content যাচাই, server-side rename, web root-এর বাইরে storage, নিরাপদে serve, limit ও scan।)
**Trap:** Checking only the file extension the client claims.

---

## Part 7 — Validation and Secrets

> 🇧🇩 **সহজ বাংলায়:** Validation হলো সামনের দরজা, secret হলো চাবি। দুটোতেই নিয়ম এক: বিশ্বাস নয়, যাচাই।

### Q: Input validation — allowlist, types, and where it happens

> 🇧🇩 **সহজ বাংলায়:** সব input server-এর দরজায় যাচাই হবে: type, range, enum, length। Allowlist মানে শুধু জানা ভালোটা ঢুকবে; blocklist মানে খারাপের তালিকা বানাতে বানাতে একটা বাদ পড়বেই।

**What (ki):** Checking every input against expected type, format, length, range, and allowed values, at the server boundary, before business logic. Allowlist (only known-good passes) beats blocklist (trying to enumerate bad).
**Why (keno):** Validation is the front door for injection, overflow, business-logic abuse, and data corruption. Client validation is UX only.
**How (kivabe):**
```js
const schema = z.object({
  email: z.string().email().max(254),
  qty: z.number().int().min(1).max(10000),
  status: z.enum(["draft", "paid", "cancelled"]),
});
// Laravel: FormRequest rules; Node: zod/joi/class-validator at controller boundary
```
Validate: presence, type (reject string where number expected, or coerce deliberately), length, range, enum, format, nested objects/arrays with caps, unknown fields stripped/rejected. Then authorization, then business rules, then DB constraints as final backstop (unique, check, FK). Errors → 422 with field messages.
**When / When NOT (kokhon):** Every boundary: HTTP, webhooks, queue messages, file imports, env config at startup (fail fast).
**Real-world scenario:** `qty: -5` or `qty: 999999999` rejected at boundary; DB check constraint `qty > 0` catches anything that slips through.
**Interview line:** "Allowlist validation at the server boundary with types, ranges, and enums, business rules after authorization, and DB constraints as the last line." (বাংলা মানে: server boundary-তে allowlist validation, তারপর authorization ও ব্যবসার নিয়ম, শেষে DB constraint।)
**Trap:** Validating only in frontend; trusting types from JSON (`"1"` vs `1` vs `true` confusion); mass assignment, passing whole request body into model update lets attacker set `is_admin`/`tenant_id` (use fillable/DTO allowlists).

### Q: Mass assignment and DTOs

> 🇧🇩 **সহজ বাংলায়:** পুরো request body model-এ ঢুকিয়ে দিলে কেউ is_admin: true পাঠিয়েই admin হয়ে যেতে পারে। কোন field নেওয়া যাবে তার তালিকা server-এ থাকবে, role আর tenant বসবে token থেকে।

**What (ki):** Binding request body directly to a model (`User::create($request->all())`) lets attackers set fields you never exposed (`role=admin`, `balance`, `tenant_id`).
**Why (keno):** Silent privilege escalation through a convenience feature.
**How (kivabe):** Explicit allowlist of assignable fields (Laravel `$fillable`, DTO/schema picking known fields), set sensitive fields server-side from auth context, separate input DTO from DB model.
**When / When NOT (kokhon):** Every create/update endpoint.
**Real-world scenario:** Profile update payload adds `"is_admin": true`; allowlist drops it, role unchanged, attempt logged.
**Interview line:** "Only allowlisted fields are mass-assignable; identity, tenant, and privilege fields are set server-side, never from input." (বাংলা মানে: শুধু allowlist করা field mass-assign হয়; পরিচয়, tenant, ক্ষমতা server থেকে বসে।)
**Trap:** `$guarded = []` (guard nothing) in Laravel models.

### Q: Secrets handling — keys, tokens, environment

> 🇧🇩 **সহজ বাংলায়:** Secret git-এ উঠলে ইতিহাসে থেকে যায়, commit মুছলেও bot আগেই তুলে নিয়েছে। তাই প্রথম কাজ rotate করা, তারপর খোঁজা; আর frontend-এ যাওয়া variable-এ secret রাখাই যাবে না।

**What (ki):** Secrets = API keys, DB passwords, signing keys, tokens. Rules: never in code/git, never in frontend bundle, injected via environment/secret manager, least privilege, rotatable, different per environment.
**Why (keno):** Leaked secret in git history is permanent until rotated; bots scan public repos within minutes.
**How (kivabe):** `.env` locally (gitignored), secret manager in production (cloud KMS/Secrets Manager/Vault), CI secrets masked + scoped, pre-commit/CI secret scanning, rotation procedure rehearsed, revoke on staff departure, audit access. If leaked: rotate first, then investigate, deleting the commit is not enough. Frontend gets only public keys designed for exposure (with domain restrictions).
**When / When NOT (kokhon):** All environments; staging secrets must not equal production.
**Real-world scenario:** Payment key committed to a repo; scanning alerts, key rotated within the hour, old key revoked, usage audited.
**Interview line:** "Secrets live in a manager, injected at runtime, scoped and rotatable, scanned for in CI, and a leaked secret is rotated, not just deleted." (বাংলা মানে: secret manager-এ, runtime-এ inject, scoped ও rotatable, CI-তে scanning; ফাঁস হলে rotate আগে।)
**Trap:** `NEXT_PUBLIC_` / `VITE_` prefixed variables are shipped to browsers, never put secrets there. Also secrets in logs, error messages, Docker image layers.

### Q: Transport and headers checklist

> 🇧🇩 **সহজ বাংলায়:** HTTPS, HSTS, CSP, nosniff, frame protection: প্রতিটা header একটা করে আক্রমণ ঠেকায়, খরচ প্রায় শূন্য। একবার framework বা proxy-তে বসিয়ে scan দিয়ে যাচাই করে নাও।

**What (ki):** HTTPS everywhere with HSTS (force HTTPS), secure cookie flags, CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, frame protection (`frame-ancestors`/X-Frame-Options against clickjacking), TLS 1.2+.
**Why (keno):** Each header blocks one named attack for near-zero cost; know the purpose, not just the name.
**How (kivabe):** Set at framework/reverse-proxy layer once, verify with header scan, roll CSP out report-only → enforce.
**When / When NOT (kokhon):** All web surfaces; APIs too (HSTS, nosniff).
**Real-world scenario:** Admin panel framed by attacker site for clickjacking; `frame-ancestors 'none'` blocks it.
**Interview line:** "HTTPS with HSTS, CSP, nosniff, referrer policy, and frame protection as standard headers on every response." (বাংলা মানে: HTTPS সঙ্গে HSTS, CSP, nosniff, referrer policy, frame protection প্রতিটা response-এ।)
**Trap:** Mixed content (HTTPS page loading HTTP assets) silently weakening everything.

---

## Drills — Do Without Looking, Then Check

> 🇧🇩 **সহজ বাংলায়:** উত্তর না দেখে আগে নিজে বলো। আটকালে ওই অংশটা আবার পড়ো।

### Drill 1: Design the endpoints
Invoice system: list with filters, create, approve, record payment, export PDF, partner read access. Give method + path + status codes.
**Answer:** `GET /v1/invoices?status=&branch_id=&cursor=` 200 · `POST /v1/invoices` 201 (+Idempotency-Key) · `GET /v1/invoices/{id}` 200/404 · `PATCH /v1/invoices/{id}` 200/409/422 · `POST /v1/invoices/{id}/approve` 200/403/409 · `POST /v1/invoices/{id}/payments` 201 idempotent · `GET /v1/invoices/{id}/pdf` 200 signed/short-lived · partner: API key scoped read-only + rate limit. Tenant from token on all.

### Drill 2: Double charge incident
Checkout POST timed out, client retried, customer charged twice. Root cause + fix layers?
**Answer:** POST not idempotent + no key. Fix: client idempotency key reused across retries, server unique constraint storing key+result, return original payment on replay; DB transaction + unique payment reference as backstop; reconciliation job detects duplicates.

### Drill 3: Spot the vulnerabilities
```js
app.get("/users/:id", async (req, res) => {
  const user = await db.query(`SELECT * FROM users WHERE id = ${req.params.id}`);
  res.json(user);
});
```
**Answer:** SQL injection (interpolation → bind parameter); IDOR/broken access control (no auth, no ownership/tenant check); over-exposure (SELECT * may include password hash, select safe fields/DTO); no pagination concern here but no error handling/404. Fix all four.

### Drill 4: Auth choice
(a) Same-site web ERP. (b) Mobile app + public API. (c) Partner server integration. (d) Login with Google.
**Answer:** (a) Session cookie HttpOnly/Secure/SameSite + CSRF token (Sanctum-style). (b) Short JWT access + rotating refresh, reuse detection. (c) Scoped hashed API keys + rate limit (or OAuth client credentials). (d) OIDC authorization code + PKCE, verify id_token, then issue own session.

### Drill 5: CSRF vs CORS vs XSS in one line each + one fix each
**Answer:** CSRF: forged state-changing request riding cookies → SameSite + CSRF token. CORS: browser read-permission for cross-origin JS → exact-origin allowlist. XSS: attacker script in your origin → escaping/DOMPurify + CSP + HttpOnly.

### Drill 6: Webhook receiver checklist
Payment webhook marks orders paid. List verification steps in order.
**Answer:** Raw body → HMAC signature constant-time verify → timestamp freshness → dedupe event id → validate schema → re-fetch/verify amount server-side → idempotent state transition in transaction → ack 2xx fast, heavy work queued → audit log.

### Drill 7: OWASP rapid fire
Name A01–A10 (2025) with one fix each, 10 seconds per item.
**Answer:** A01 Access control → object checks/deny default. A02 Misconfiguration → hardened config/headers. A03 Supply chain → lockfiles/scanning. A04 Crypto failures → TLS/Argon2id/managed keys. A05 Injection → bound params/encoding. A06 Insecure design → threat model/server-side rules. A07 Auth failures → MFA/throttling/session lifecycle. A08 Integrity → signatures/schema validation. A09 Logging/alerting → audit logs + alerts. A10 Exceptional conditions → fail closed/transactions.

---

## Exit Checklist — API / Auth / Security

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা লাইন উদাহরণসহ মুখে বলতে পারলে তবেই টিক দাও।

Tick only when you can explain it out loud in 60 seconds with an example, no notes.

- [ ] REST resources/nouns, stateless, action endpoints done right
- [ ] Methods: safe / idempotent / cacheable table from memory
- [ ] Status codes incl. 201/202/204/401 vs 403/409/422/429, no 200-for-error
- [ ] One error envelope: code, message, fields, request_id, no leaks
- [ ] Offset vs cursor pagination, caps, unique ordering, count cost
- [ ] Filtering/sorting allowlists, identifier injection, search indexing reality
- [ ] Versioning: additive vs breaking, deprecation process
- [ ] OpenAPI contract + runtime validation roles
- [ ] Idempotency keys end-to-end incl. unique constraint race
- [ ] Rate limiting: token bucket, Redis, key choice, 429 + Retry-After
- [ ] Webhooks: HMAC raw body, timestamp, dedupe, ack-fast, retry/backoff
- [ ] Timeouts, retry rules, backoff + jitter, circuit breaker
- [ ] Session vs JWT trade-off, revocation, payload not secret
- [ ] Refresh rotation + reuse detection + hashed storage
- [ ] Cookie flags HttpOnly/Secure/SameSite and what each stops
- [ ] OAuth2 code + PKCE flow steps, OIDC id_token vs access token, client credentials
- [ ] API keys: hashed, scoped, rotatable, never in client/URL
- [ ] Password hashing Argon2id/bcrypt, salt, login throttling, MFA, reset flow
- [ ] RBAC vs ABAC, object-level auth, IDOR fix with tenant-from-token
- [ ] Multi-tenancy isolation incl. cache/jobs/exports + negative tests
- [ ] OWASP Top 10:2025 A01–A10 each with example + fix
- [ ] SQLi, XSS (3 types), CSRF, SSRF: mechanism + complete fix each
- [ ] CORS vs CSRF distinction stated crisply
- [ ] File upload hardening
- [ ] Validation allowlists, mass assignment/DTO, DB constraints backstop
- [ ] Secrets: manager, rotation, scanning, never in frontend/git/logs
- [ ] HTTPS/HSTS/CSP/nosniff/frame headers with purposes

---

⬅ [README](../README.md) · [Visual poster](../visuals/api-auth-security.md) · [Glossary](../glossary-bangla.md) · Prev: [React + Next.js](react-nextjs.md) · Next: [System Design Scenarios](system-design-scenarios.md) ➡
