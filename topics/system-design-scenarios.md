# System Design Scenarios — Masterclass (Zero to Senior)

> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/system-design.md) · 🏠 Memory palace room: **Whole City** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["Requirements and estimates"] --> B["Cache queue database"] --> C["Bottlenecks and trade-offs"] --> D["Say the interview line"]
```


> For a 5+ years full-stack engineer targeting Dhaka + remote senior roles.
> Simple clear English. Every jargon word is explained when it first appears.
> How to use: read in order once. Then practise one drill aloud in 40 minutes.
> Then re-read only **Interview line** + **Trap** lines the night before.
> Rule for every answer: clarify → numbers → simple design first → deep dive
> one bottleneck → failure + cost. Never start with Kafka / microservices / sharding.

**Glossary in 30 seconds:** QPS = queries (requests) per second. Latency = how
long one request takes. Throughput = how many requests finish per second.
Bottleneck = the slowest part that limits the whole system. SPOF = single
point of failure, one thing whose death kills everything. Trade-off = you
gain one thing, you lose another; there is no free win.

---

## Part 1 — The Timed Framework (use in every design interview)

### Q: What is the 40-minute framework?
**What (ki):** A fixed order so you never freeze: 1) Requirements + out of
scope (5 min) 2) Non-functionals + estimates (5 min) 3) API + data model
(5 min) 4) High-level design, happy path (10 min) 5) Deep dives, 2–3 only
(15 min) 6) Bottlenecks, failure, evolution (5 min).
**Why (keno):** Interviewers score *process* first. A correct design with no
clarification looks junior. A simple design with clear trade-offs looks senior.
**How (kivabe):** Say the plan out loud: "First I will clarify scope, then
estimate, then API and data, then draw the happy path, then deep-dive the
hardest part." Then follow it. Keep a clock in your head.
**When / When NOT (kokhon):** Always, even for "small" designs. Shorten each
step for a 25-minute round; never skip requirements or estimates.
**Real-world scenario:** "Design a notification system." Weak: draws Kafka
immediately. Strong: "Email, SMS, push, or in-app? How many per day? Must it
never duplicate, or is duplicate acceptable?" — then designs.
**Interview line:** "Let me clarify scope and scale first, then I will design
the simplest version that works and evolve it."
**Trap:** Designing for Google scale when the interviewer gave 10k users.
Over-engineering is a senior-level failure, not a bonus.

### Q: Functional vs non-functional requirements?
**What (ki):** Functional = what the system *does* (user can shorten a URL).
Non-functional = how *well* it does it (99.9% available, redirect < 100ms,
data never lost).
**Why (keno):** Non-functionals decide the architecture. "Never lose a payment"
forces transactions and idempotency. "Fast feed, stale is OK" allows caching.
**How (kivabe):** Ask: users? read:write ratio? latency target? availability?
consistency (must everyone see the same data instantly)? retention? regions?
Then state out-of-scope: "Analytics and admin panel are out of scope today."
**When / When NOT (kokhon):** Always ask 4–6 questions, not 20. If the
interviewer says "you decide", state assumptions and move.
**Real-world scenario:** ERP inventory: consistency is strict (cannot sell
stock you do not have). Social feed: eventual consistency is fine.
**Interview line:** "Functionally X; non-functionally I will assume read-heavy,
p95 under 200ms, and strong consistency only for money/stock."
**Trap:** Listing non-functionals you never use again in the design.

### Q: How do I do back-of-envelope estimates fast?
**What (ki):** Rough maths: QPS, storage, bandwidth. Accuracy is not needed;
order of magnitude (10x) is enough.
**Why (keno):** Numbers justify choices. 100 QPS = one server + Postgres.
100k QPS = cache, replicas, maybe sharding. Without numbers, choices are guesses.
**How (kivabe):** Memorise: 1 day ≈ 86,400s ≈ 100k seconds. So
100M requests/day ≈ 1,000 QPS average; peak ≈ 2–3x average.
Storage = items/day × size × days. Bandwidth = QPS × response size.
Example: 10M URLs/day created, each row ~500 bytes → 5 GB/day → ~1.8 TB/year.
Reads 100:1 → 1B reads/day ≈ 10k QPS average, ~30k peak.
**When / When NOT (kokhon):** Always estimate; never spend >5 minutes.
Round aggressively: "roughly", "about", "order of".
**Real-world scenario:** File upload: 1M files/day × 2 MB = 2 TB/day ingress.
That one number kills "store files in the database" instantly.
**Interview line:** "Average is about 1k QPS, peak maybe 3k, so a single
well-indexed Postgres plus cache is enough to start."
**Trap:** Forgetting peak, or using average QPS to size for a sale/event spike.

### Q: API + data model — what exactly do I write?
**What (ki):** 3–6 endpoints with method, path, request, response; and tables
with primary key, important columns, indexes, relationships.
**Why (keno):** API shows you understand the product. Schema shows you
understand data access patterns — the real driver of database choice.
**How (kivabe):** `POST /urls {long_url} → 201 {short_code}`.
`GET /{code} → 302 Location: long_url`. Table:
`urls(code PK, long_url, user_id, created_at, expires_at)`.
Always name the access pattern: "lookup by code only" → key-value friendly.
**When / When NOT (kokhon):** REST by default. Mention WebSocket only for
server-push (chat, presence, live voice). GraphQL only if client shapes vary a lot.
**Real-world scenario:** Order API needs `Idempotency-Key` header (explained
later) so a retried payment does not charge twice.
**Interview line:** "The hot access pattern is point lookup by code, so I
optimise for that and keep everything else secondary."
**Trap:** Designing 20 endpoints; or a schema with no primary key / no index
on the lookup column.

### Q: High-level design (HLD) — how do I draw it?
**What (ki):** Boxes and arrows for the happy path: client → load balancer →
app servers (stateless) → cache → database; async work → queue → workers.
**Why (keno):** Shows the whole system before detail. Interviewers interrupt
here to steer deep dives — that is good, follow them.
**How (kivabe):** Walk one request end to end, narrating each hop and why it
exists. Name what is stateless (app) vs stateful (DB, cache, queue).
**When / When NOT (kokhon):** Simple first. Add CDN/queue/replica only when a
number or requirement demands it, and say which one.
**Real-world scenario:** "Read path: CDN → LB → app → Redis → Postgres.
Write path: app → Postgres → invalidate cache → queue for email."
**Interview line:** "Start simple: stateless app tier behind a load balancer,
Postgres as source of truth, Redis only for the hot read path."
**Trap:** Drawing microservices as 10 boxes with no data ownership per box.

---

## Part 2 — Scaling Building Blocks

### Q: Vertical vs horizontal scaling?
**What (ki):** Vertical = bigger machine (more CPU/RAM). Horizontal = more
machines, split the work.
**Why (keno):** Vertical is simple but has a ceiling and is a SPOF. Horizontal
scales far but needs stateless apps and shared state outside the app.
**How (kivabe):** First vertical (cheap, zero code change), then make app
stateless (sessions in Redis/DB, files in object storage), then add app
instances behind a load balancer.
**When / When NOT (kokhon):** Vertical for DB early (biggest safe instance).
Horizontal for app tier almost always. Never horizontal-scale a stateful app
with local sessions/files — users will break randomly.
**Real-world scenario:** Laravel app with session files on disk: second server
logs users out randomly. Fix: Redis sessions, S3 files, then scale out.
**Interview line:** "Scale the app horizontally because it is stateless;
scale the database vertically first because splitting it is expensive."
**Trap:** Saying "just add servers" while state lives on each server.

### Q: Load balancing — algorithms, health checks, L4 vs L7?
**What (ki):** A load balancer (LB) spreads requests across servers.
L4 = transport layer, routes by IP/port, fast, cannot see HTTP.
L7 = application layer, routes by URL/header/cookie, can do TLS, rewrites.
**Why (keno):** Removes app SPOF, enables deploys and horizontal scaling.
**How (kivabe):** Algorithms: round-robin (equal servers), least-connections
(long requests, e.g. voice/WebSocket), weighted (bigger servers get more),
consistent hashing (same user → same server, when needed).
Health checks: LB pings `/health`; unhealthy instance gets no traffic.
Sticky sessions only as a last resort — they break balancing and failover.
**When / When NOT (kokhon):** L7 for normal web APIs. L4 for raw TCP,
very high throughput, or non-HTTP protocols.
**Real-world scenario:** Rolling deploy: LB drains old instances (finish
current requests, take no new ones) → zero-downtime release.
**Interview line:** "L7 load balancer with health checks and least-connections
because request durations vary."
**Trap:** Forgetting the LB itself can be a SPOF — managed LB / pair with
failover; and health check that only checks "process up", not dependencies.

### Q: Stateless app tier — what does it really mean?
**What (ki):** Any server can handle any request; no user data stored only
on that server. State lives in DB, Redis, object storage, or the token itself.
**Why (keno):** Enables horizontal scaling, easy deploys, crash = no data loss.
**How (kivabe):** JWT or Redis-backed sessions, uploads to S3-compatible
storage, cache in Redis (shared), config from environment, logs shipped out.
**When / When NOT (kokhon):** Always for web APIs. Exceptions: WebSocket /
voice sessions are stateful connections — handle with sticky routing or a
session registry (see chat/voice drills).
**Real-world scenario:** Server dies mid-day; LB sends next request elsewhere;
user notices nothing because session is in Redis.
**Interview line:** "App servers are cattle, not pets: disposable, stateless,
replaceable."
**Trap:** In-memory cache per server with different values per server and no
invalidation — subtle stale-data bugs.

### Q: CDN — when and for what?
**What (ki):** Content Delivery Network: copies of static/cacheable content
on edge servers near users. Cache hit at edge = request never reaches you.
**Why (keno):** Lower latency for far users, huge origin offload, DDoS buffer.
**How (kivabe):** Cache static assets, images, public pages with
`Cache-Control`; versioned filenames (`app.a1b2.js`) so you never purge.
Private/user data: no CDN cache, or signed URLs for private files.
**When / When NOT (kokhon):** Yes for static + public read-heavy. No for
personalised, rapidly changing, or sensitive responses.
**Real-world scenario:** Product images served from CDN; origin sees 5% of
image traffic. API stays uncached at CDN.
**Interview line:** "CDN for static and public content; private API bypasses
it and uses app-level cache instead."
**Trap:** Caching a logged-in page at CDN and leaking one user's data to another.

### Q: Caching layers + invalidation + stampede?
**What (ki):** Cache = fast copy of data. Layers: browser → CDN → app/Redis →
DB buffer cache. Invalidation = removing/updating the copy when source changes.
Stampede (thundering herd) = cache expires, 1,000 requests all hit DB at once.
**Why (keno):** Reads are usually 10–100x writes. Cache cuts DB load and latency.
But stale cache = wrong data; invalidation is famously hard.
**How (kivabe):** Patterns: cache-aside (app checks cache, on miss reads DB
and fills cache) — default. Write-through (write cache+DB together).
TTL (time-to-live) as safety net. Invalidate on write: delete key after DB
commit. Stampede fixes: lock/mutex so one request rebuilds, others wait or
serve stale; jitter (randomise TTL ±10%); pre-warm hot keys; stale-while-revalidate.
**When / When NOT (kokhon):** Cache hot, read-heavy, slightly-stale-OK data:
product catalogue, config, session, rate-limit counters. Never cache as the
only copy of money/stock truth; never cache without a TTL/invalidation plan.
**Real-world scenario:** Homepage product list cached 60s in Redis. Price
update deletes the key. Sale starts: TTL jitter prevents all keys expiring together.
**Interview line:** "Cache-aside with TTL plus delete-on-write, and a lock
against stampede on hot keys."
**Trap:** "Add Redis" with no key design, no TTL, no invalidation, no answer
for "what if Redis dies?" (Answer: fall through to DB, maybe rate-limit.)

### Q: Database scaling — the correct order?
**What (ki):** 1) Index + fix queries 2) Connection pooling 3) Cache
4) Read replicas 5) Partitioning 6) Sharding 7) Denormalise / separate stores.
**Why (keno):** Each step costs more complexity. Most systems die from a
missing index or N+1 queries, not from needing shards.
**How (kivabe):** Index the WHERE/JOIN/ORDER BY columns; check EXPLAIN.
Pool: PgBouncer so 500 app connections become ~50 DB connections.
Cache hot reads. Replica: copies of DB for reads (replication lag = slightly
stale). Partition: split one table by date/tenant inside one DB.
Shard: split across DB servers by key (e.g. tenant_id) — last resort:
cross-shard joins/transactions become painful.
**When / When NOT (kokhon):** Replica when reads saturate primary and stale
reads are OK. Shard only when one machine cannot hold data/write load
*after* the earlier steps, and you have a natural shard key.
**Real-world scenario:** ERP reports slow the whole DB → read replica for
reports, primary for transactions. No sharding needed.
**Interview line:** "I scale the database in order: index, pool, cache,
replica, partition — sharding only with proof we need it."
**Trap:** Jumping to sharding/NoSQL because "SQL doesn't scale". Postgres
handles far more than most products ever reach.

### Q: SQL vs NoSQL — how to choose honestly?
**What (ki):** SQL (Postgres/MySQL): tables, joins, transactions, strong
consistency. NoSQL: key-value (Redis/Dynamo), document (Mongo), wide-column,
search (Elasticsearch) — each optimised for one access pattern.
**Why (keno):** Choice follows access pattern + consistency need, not fashion.
**How (kivabe):** Default Postgres. Add Redis for cache/counters, search
engine for full-text, object storage for files, time-series only if metrics
volume demands. Document DB when data is truly schemaless and accessed whole.
**When / When NOT (kokhon):** Money, stock, ERP, relations → SQL. Huge
write volume with simple key lookup → key-value. Never NoSQL to avoid
learning joins.
**Real-world scenario:** Orders in Postgres; product search in Elasticsearch
synced from Postgres; sessions in Redis. Polyglot, each with one job.
**Interview line:** "Postgres is my source of truth; specialised stores are
derived views I can rebuild."
**Trap:** Storing relational data in Mongo then doing joins in application code.

### Q: Queues, async work, and the outbox pattern?
**What (ki):** Queue = waiting line for jobs (email, PDF, webhook, image
resize). Producer adds job, worker processes later. Outbox = write the event
into a DB table in the *same transaction* as the business change; a relay
publishes it to the queue afterwards.
**Why (keno):** Slow/unreliable work must not block or fail the user request.
Outbox solves dual-write: DB commit succeeds but queue publish fails (or
reverse) → lost/duplicated event.
**How (kivabe):** API: save order + outbox row in one transaction → return.
Relay polls outbox → publishes → marks sent. Workers must be idempotent
(safe to run twice). Dead-letter queue (DLQ) for jobs that keep failing;
alert on DLQ, never silently drop.
**When / When NOT (kokhon):** Queue for email/SMS/reports/webhooks/AI jobs.
Not for work the user needs in the same response (e.g. stock check).
**Real-world scenario:** Checkout returns in 200ms; invoice PDF + email happen
in workers. Payment provider webhook retried → idempotent handler ignores duplicate.
**Interview line:** "Transactional outbox so the event cannot be lost between
database commit and queue publish; workers idempotent with a DLQ."
**Trap:** Fire-and-forget `queue.push` after commit with no outbox; or a job
with no retry limit retrying forever and blocking the queue.

### Q: Rate limiter design?
**What (ki):** Limit requests per user/IP/API key per time window, return
HTTP 429 when exceeded. Protects from abuse, bots, and accidental loops.
**Why (keno):** One bad client must not kill the system for everyone; also
enforces plan limits (free vs paid) and controls AI/API cost.
**How (kivabe):** Algorithms: fixed window (simple, burst at boundary),
sliding window (smoother, more memory), token bucket (allow short bursts,
steady refill — best default), leaky bucket (smooth output rate).
Store counters in Redis with atomic increment + expiry (Lua script for
token bucket). Return `Retry-After` header. Limit at gateway/LB edge and
again per-user in app for expensive endpoints (login, OTP, AI).
**When / When NOT (kokhon):** Always on auth, OTP, password reset, public
API, AI endpoints. Careful: shared NAT (office/university) — IP-only limits
can block many real users; combine IP + account.
**Real-world scenario:** OTP: 5/hour per phone + 20/hour per IP. Login:
exponential delay after failures. AI chat: tokens/minute per tenant.
**Interview line:** "Token bucket in Redis, per user and per IP, 429 with
Retry-After; stricter limits on auth and AI endpoints."
**Trap:** In-memory limiter per server (limit × number of servers); or
limiting only by IP behind a proxy without reading the real client IP safely.

### Q: Consistent hashing — explain simply?
**What (ki):** Map servers and keys onto a ring (circle of hash values).
A key belongs to the next server clockwise. Add/remove a server → only
~1/N of keys move, not almost all.
**Why (keno):** Normal `hash(key) % N` remaps nearly everything when N
changes → cache cold, DB stampede. Consistent hashing avoids that.
**How (kivabe):** Virtual nodes: each physical server gets many ring points
for even spread. Used by distributed caches, sharded stores, some LBs.
**When / When NOT (kokhon):** Distributed cache/shard routing. Not needed
for a single Redis or simple app LB.
**Real-world scenario:** Cache cluster grows 4→5 nodes; only ~20% of keys
move; hit rate dips briefly instead of collapsing to zero.
**Interview line:** "Consistent hashing with virtual nodes so scaling the
cache moves only a small fraction of keys."
**Trap:** Naming it without explaining the `% N` problem it solves.

### Q: CAP theorem + consistency models?
**What (ki):** In a distributed system during a network partition (P —
servers cannot talk), you choose Consistency (all see same data, may reject
writes) or Availability (always answer, may be stale). You cannot have both
during partition. Models: strong (read sees latest write), eventual (replicas
converge soon), read-your-writes (you see your own change).
**Why (keno):** Forces honest choices per feature, not per system.
**How (kivabe):** Money/stock/booking seat → strong, accept rejecting.
Feed/likes/view counts → eventual. Profile edit → read-your-writes
(read from primary briefly, or version check).
**When / When NOT (kokhon):** Single-DB system: CAP mostly irrelevant — say
so. It matters with replicas, multi-region, distributed stores.
**Real-world scenario:** Read replica lag: user updates profile, refreshes,
sees old name. Fix: read-your-writes from primary for a few seconds.
**Interview line:** "Strong consistency where money or stock is involved,
eventual where stale is harmless; I choose per feature."
**Trap:** Saying "we are CP and AP" or claiming strong consistency from an
async replica.

### Q: Replication, failover, SPOF, backups?
**What (ki):** Replication = copies of data on other machines.
Failover = promoting a copy when primary dies. Backup = point-in-time copy
for restore (different from replication — replication copies your mistakes too).
**Why (keno):** Availability and data-loss targets (RTO = time to recover,
RPO = data you may lose) drive cost.
**How (kivabe):** Primary + async replica(s), automatic failover with health
checks, connection string via proxy/DNS so apps reconnect. Backups: automated,
tested restore, kept separately, point-in-time recovery if money involved.
List SPOFs explicitly: LB, DB primary, Redis, queue, single region, DNS.
**When / When NOT (kokhon):** Multi-region only when users/law/latency demand;
it multiplies consistency pain. Say why not yet — that is senior.
**Real-world scenario:** Primary dies at night; replica promoted in ~1 min;
apps reconnect through proxy; a few seconds of writes may be lost (async) —
acceptable for feed, not for payments (use sync/commit quorum there).
**Interview line:** "Managed primary with replica failover, tested backups,
and I can name my remaining SPOFs."
**Trap:** "We have backups" never tested; or replication called a backup.

### Q: Idempotency, retries, timeouts, circuit breaker?
**What (ki):** Idempotent = doing it twice has same effect as once.
Retry = try again after failure. Circuit breaker = stop calling a failing
dependency for a while, fail fast, then probe.
**Why (keno):** Networks fail *after* the server did the work but before you
hear back. Retrying a non-idempotent payment charges twice.
**How (kivabe):** Client sends `Idempotency-Key: uuid`; server stores key +
result; duplicate key returns stored result. DB unique constraint as guard.
Retries: only idempotent operations, exponential backoff + jitter, max attempts,
overall deadline. Timeout on *every* external call. Circuit breaker:
closed → open after failure threshold → half-open probe → closed.
Bulkhead: separate thread/connection pools so one slow dependency cannot
starve everything.
**When / When NOT (kokhon):** Idempotency keys on payments, orders, job
creation, webhooks. Never retry blindly on validation errors (4xx).
**Real-world scenario:** Payment timeout → client retries with same key →
server returns original success, no second charge.
**Interview line:** "Idempotency keys, bounded retries with backoff and
jitter, timeouts everywhere, circuit breaker around third parties."
**Trap:** Retry storm: every client retries at once and finishes killing the
struggling service. Jitter + breaker prevent it.

### Q: Microservices vs modular monolith?
**What (ki):** Monolith = one deployable app. Modular monolith = one
deployable, strict internal modules with clear boundaries. Microservices =
many deployables, each owns its data, talk over network.
**Why (keno):** Microservices buy team independence and independent scaling;
they cost distributed transactions, network failure, observability, DevOps.
**How (kivabe):** Default modular monolith: modules (orders, inventory,
billing) with own tables/services internally, no cross-module table joins,
communicate via internal interfaces/events. Split a module out only when:
team size forces it, scaling profile differs hugely, failure isolation needed,
or release cadence conflicts.
**When / When NOT (kokhon):** ERP/SaaS for one team → modular monolith wins:
transactions across modules are easy, one deploy, one DB, fast development.
Microservices when many teams / proven scale / independent scaling (e.g.
voice media workers separate from web app).
**Real-world scenario:** ERP order + stock + invoice in one DB transaction.
As microservices that becomes a saga (sequence of local transactions with
compensating undo steps) — weeks of extra complexity for no user benefit.
**Interview line:** "Start modular monolith, split by evidence: team, scale,
or failure isolation — not by fashion."
**Trap:** Microservices sharing one database (distributed monolith: all costs,
no benefits); or splitting by technical layer (all controllers service).

### Q: Distributed transactions, saga, outbox (deep dive)?
**What (ki):** No single ACID transaction across services. Saga = steps with
compensations: reserve stock → charge card → confirm order; if charge fails,
release stock. Choreography = events; orchestration = central coordinator.
**Why (keno):** You must handle partial failure explicitly; "it will succeed"
is not a design.
**How (kivabe):** Each step idempotent, state machine persisted
(PENDING → PAID → CONFIRMED / FAILED → COMPENSATED), timeouts trigger
compensation, outbox publishes events reliably.
**When / When NOT (kokhon):** Only when truly distributed. Inside one DB,
use a real transaction and be grateful.
**Real-world scenario:** Order saga above; support can see order state and
retry/compensate manually — design for operability, not just happy path.
**Interview line:** "Saga with persisted state machine and compensations;
every step idempotent."
**Trap:** Two-phase commit across internet services; or saga with no
compensation for a step that already emailed/charged the user.

### Q: Observability + SLOs?
**What (ki):** Logs (events), metrics (numbers over time), traces (one
request across services). SLO = target, e.g. 99.9% of requests succeed,
p95 latency < 300ms. Error budget = allowed failure before you stop features
and fix reliability.
**Why (keno):** You cannot fix what you cannot see. Senior engineers talk
about operating the system, not only building it.
**How (kivabe):** Structured JSON logs with request-id/tenant-id (no secrets/
PII), RED metrics (Rate, Errors, Duration) per endpoint, distributed tracing,
dashboards + alerts on symptoms (error rate, p95, queue depth, DLQ size),
health/readiness endpoints, runbook for top alerts.
**When / When NOT (kokhon):** From day one, cheap version. Alert on user
pain, not every CPU blip (alert fatigue).
**Real-world scenario:** p95 spikes → trace shows slow query → missing index
→ fix. Without traces: guessing for hours.
**Interview line:** "SLOs on availability and p95, RED metrics, structured
logs with correlation IDs, alerts on symptoms."
**Trap:** Average latency (hides pain — use p50/p95/p99); logging passwords/tokens.

### Q: Security + multi-tenancy basics inside system design?
**What (ki):** AuthN = who are you; AuthZ = what may you do. Tenant = one
customer company whose data must never leak to another.
**Why (keno):** Broken access control / IDOR (changing an ID in URL to see
others' data) is the top real-world breach class.
**How (kivabe):** Authenticate every request, authorise every object access
server-side, scope every query by tenant_id from the token (never trust
client-sent tenant_id), encrypt in transit (TLS) and at rest, secrets in a
manager, audit log for sensitive actions.
**When / When NOT (kokhon):** Always. "Frontend hides the button" is not security.
**Real-world scenario:** `GET /invoices/123` must check invoice.tenant ==
user.tenant, else 404/403 — tested with another tenant's ID.
**Interview line:** "Tenant scoping enforced server-side on every query,
derived from the authenticated token."
**Trap:** Mentioning JWT and stopping; no authorisation, no tenant isolation.

---

## Part 3 — Canonical Drills (worked answers)

> Each drill: Requirements → Estimates → API → Schema → Architecture →
> Bottlenecks → Trade-offs → Interview line. Practise aloud with a timer.

### Drill 1: URL Shortener
**Requirements:** Create short link, redirect fast, optional custom alias,
expiry, click count (approx OK). Out: analytics dashboard, QR, abuse system
(mention rate limit + blocklist briefly).
**Estimates:** 10M creates/day ≈ 100 writes/s avg, 300 peak. Read:write
100:1 → 10k reads/s avg, 30k peak. Row ~500B → 5GB/day, ~1.8TB/year.
**API:** `POST /urls {long_url, alias?, expires_at?} → {code}`;
`GET /{code} → 302`; `DELETE /urls/{code}` (owner only).
**Schema:** `urls(code PK, long_url, user_id, created_at, expires_at,
click_count)`. Lookup by code only.
**Architecture:** LB → stateless app → Redis cache (code→URL) → Postgres.
Code generation: base62 (a–zA–Z0–9) of a unique ID. 7 chars = 62^7 ≈ 3.5
trillion. ID source: DB sequence / counter service / Snowflake-style ID.
Avoid random + collision-check loop at scale; avoid hashing long URL
(same URL, different users/expiry). Redirect 302 (temporary) if analytics/
expiry matter; 301 (permanent, browser-cached) if max speed and no tracking.
Click count: increment in Redis / queue, flush async — never a DB write per redirect.
**Bottlenecks:** Hot link (viral) → cache + CDN edge redirect. DB reads →
cache hit ratio target >95%. Write scaling fine for long time.
**Trade-offs:** Sequence IDs are predictable (enumeration) — add random
offset/obfuscation if privacy matters. Cache stale after delete — delete key on write.
**Interview line:** "Read-heavy point lookup: cache-first redirect, base62
of a unique ID, async click counting."

### Drill 2: Notification System (email / SMS / push / in-app)
**Requirements:** Send via channels, templates, user preferences/opt-out,
scheduled + immediate, no spam duplicates, delivery status. Out: marketing
campaign builder.
**Estimates:** 50M/day ≈ 600/s avg, bursts 5k/s (sale). Each job small;
provider rate limits are the real ceiling.
**API:** `POST /notifications {user_id, template, data, channels, dedupe_key}`;
internal only, authenticated service-to-service.
**Schema:** `notifications(id, user_id, channel, template, status
[queued/sent/delivered/failed], dedupe_key UNIQUE, attempts, created_at)`;
`preferences(user_id, channel, opted_out)`; `devices(user_id, push_token)`.
**Architecture:** API validates + writes notification + outbox → queue per
channel (separate queues so slow SMS cannot block push) → workers →
providers (SES/Twilio/FCM/APNs) with rate limiting per provider, retries
with backoff, DLQ. Priority queues: OTP/transactional above marketing.
In-app: write row + WebSocket/polling badge count. Webhooks from providers
update delivered/bounced status idempotently.
**Bottlenecks:** Provider limits/outage → queue absorbs, breaker, secondary
provider. Duplicate sends → dedupe_key unique constraint. Invalid tokens →
prune on provider feedback.
**Trade-offs:** At-least-once delivery (duplicates possible) vs at-most-once
(loss possible). Choose at-least-once + dedupe. Marketing can be delayed;
OTP cannot — separate lanes.
**Interview line:** "Queue per channel with priority, dedupe keys, provider
rate limits, DLQ — transactional and marketing never share a lane."

### Drill 3: Chat + Presence
**Requirements:** 1:1 and group chat, online presence, typing indicator,
message history, delivery/read receipts (maybe), offline push. Out: voice/video calls.
**Estimates:** 10M DAU, each sends 20 msgs/day → 200M/day ≈ 2.3k/s avg,
~10k peak. Message ~200B → 40GB/day before indexes. Connections: 1M concurrent
WebSockets is the hard part, not QPS.
**API:** WebSocket for realtime; REST for history:
`GET /conversations/{id}/messages?cursor=...` (cursor pagination).
Events: `message.send`, `message.ack`, `typing`, `presence`.
**Schema:** `conversations(id, type)`, `participants(conversation_id,
user_id, last_read_msg_id)`, `messages(id, conversation_id, sender_id,
body, created_at)` index `(conversation_id, id)`. Message ID: time-ordered
unique (Snowflake/ULID) so ordering + pagination are stable.
**Architecture:** LB (least-connections) → WebSocket gateway servers
(stateful connections) → pub/sub (Redis/Kafka) routes message to server
holding recipient → persist to DB first (or write-ahead) then deliver;
offline → push notification queue. Presence: heartbeat every ~30s, Redis
key with TTL `presence:user → server_id, expires 60s`; typing = ephemeral,
never stored. Fan-out: small groups write once, deliver to members;
huge channels need fan-out-on-read / dedicated design — say so.
**Bottlenecks:** Connection count per server (memory, file descriptors),
hot group, presence write storm (batch/debounce), ordering per conversation
(sequence per conversation, not global).
**Trade-offs:** Persist-then-deliver (safe, slightly slower) vs deliver-first
(fast, loss risk). Read receipts cost writes — optional/sampled.
**Interview line:** "Stateful WebSocket gateways, pub/sub routing, presence
as Redis TTL heartbeats, messages persisted with time-ordered IDs."

### Drill 4: File Upload (large files, images)
**Requirements:** Upload up to e.g. 2GB, resume, virus scan, image thumbnails,
private files with permission, download fast. Out: video transcoding detail.
**Estimates:** 1M files/day × 2MB avg = 2TB/day. Bandwidth and storage cost
dominate; app servers must never proxy file bytes.
**API:** `POST /uploads/init {name,size,type} → {upload_id, presigned_urls}`;
client uploads directly to object storage (multipart: parts in parallel,
resume failed parts); `POST /uploads/complete`; `GET /files/{id}` → signed
download URL after permission check.
**Schema:** `files(id, owner_id, tenant_id, bucket_key, size, mime, status
[uploading/scanning/ready/rejected], created_at)`.
**Architecture:** App only authorises + issues presigned URLs; bytes go
client → S3-compatible storage. Completion event → queue → workers:
antivirus scan, thumbnail/transcode, metadata. Serve via CDN (public) or
signed URLs (private, short expiry). Validate type by content sniffing,
not extension; random object keys (never user filename as path).
**Bottlenecks:** Orphaned multipart uploads → lifecycle cleanup. Scan queue
backlog → priority + status polling/WebSocket. Egress cost → CDN.
**Trade-offs:** Direct-to-storage (scalable, more client logic) vs through
app (simple, kills app bandwidth/memory). Always direct at scale.
**Interview line:** "Presigned multipart direct to object storage; app
handles auth and metadata, workers scan and process async."

### Drill 5: Job Scheduler (cron at scale)
**Requirements:** Run jobs at a time / recurring (cron), at-least-once,
no job lost, visibility of runs, retries. Out: workflow DAGs (mention).
**Estimates:** 1M schedules, 10k executions/min peak. Precision: within ~1 min
usually; ask if seconds matter.
**API:** `POST /schedules {cron, payload, timezone}`;
`GET /schedules/{id}/runs`.
**Schema:** `schedules(id, cron_expr, timezone, next_run_at, payload,
enabled)` index on `next_run_at`; `runs(id, schedule_id, scheduled_for,
status, attempts, started_at, finished_at)` UNIQUE `(schedule_id, scheduled_for)`.
**Architecture:** Scheduler service polls `next_run_at <= now` (indexed,
small batches) or uses a timing wheel/queue with delay. Claim jobs with
`SELECT ... FOR UPDATE SKIP LOCKED` so multiple schedulers never double-fire.
Enqueue execution to worker queue; workers idempotent; compute next run in
the schedule's timezone (DST traps). Leader election alternative: one active
scheduler + standby — simpler, less available.
**Bottlenecks:** Thundering herd at midnight (everyone's daily job) → jitter/
spread. Long jobs overlapping next run → policy: skip, queue, or parallel — ask.
**Trade-offs:** At-least-once + idempotent workers vs exactly-once (not
realistically achievable end-to-end). Polling DB vs delayed queue.
**Interview line:** "Indexed next_run_at, SKIP LOCKED claiming, unique run
per scheduled time, idempotent workers — at-least-once by design."

### Drill 6: Payment / Order System
**Requirements:** Create order, reserve stock, pay via provider, confirm,
refund, never double-charge, never oversell, audit trail. Out: recommendations.
**Estimates:** Even 100 orders/s is serious because correctness > scale.
Peak sale 10x. Money data kept years.
**API:** `POST /orders` + `Idempotency-Key`; `POST /orders/{id}/pay`;
provider webhook `POST /webhooks/payment` (verify signature).
**Schema:** `orders(id, user_id, status, total, idempotency_key UNIQUE)`;
`order_items`; `payments(id, order_id, provider_ref UNIQUE, status, amount)`;
`inventory(sku, stock)`; `ledger` entries (append-only money record);
`outbox`. State machine: CREATED → RESERVED → PAID → CONFIRMED /
FAILED → RELEASED / REFUNDED.
**Architecture:** One DB transaction: create order + reserve stock with
atomic `UPDATE inventory SET stock=stock-? WHERE sku=? AND stock>=?`
(check rows affected) — prevents oversell without long locks. Call provider
*outside* transaction (never hold DB locks over network). Confirm via
webhook (source of truth) + return URL is only UX. Webhook handler:
verify signature, idempotent by provider_ref, transition state once.
Timeout/unknown: query provider status, reconcile job compares provider vs
DB daily. Refund = new ledger entry, never edit history.
**Bottlenecks:** Hot SKU row lock during flash sale → queue/reservation
tokens, or shard counter carefully. Provider outage → orders pending,
breaker, clear user messaging.
**Trade-offs:** Reserve-then-pay (stock held for unpaid orders, expiry needed)
vs pay-then-reserve (oversell/refund risk). Usually reserve with short TTL.
**Interview line:** "Atomic stock decrement, idempotency keys, webhook as
truth, append-only ledger, reconciliation job."

### Drill 7: Autocomplete / Typeahead
**Requirements:** Suggestions as user types, <100ms, top ~10, personalisation
maybe, tolerate typos (stretch). Out: full search results page.
**Estimates:** Every keystroke = request: 10M users × 20 keystrokes/day =
200M/day ≈ 2.3k/s avg, peak 10k+. Read-only, cache-friendly.
**API:** `GET /suggest?q=iph&limit=10 → [{text, score}]`; client debounces
150–300ms, cancels stale requests, caches locally.
**Schema/Index:** Trie (prefix tree) in memory per node, or search engine
prefix/ngram index. Offline pipeline builds suggestions from query logs +
catalogue, scored by popularity/recency; publish index snapshots.
**Architecture:** CDN/edge cache for popular prefixes → app → in-memory
trie / Elasticsearch. Update pipeline hourly/daily, not per keystroke.
Rate limit + minimum prefix length (≥2 chars).
**Bottlenecks:** Hot prefixes ("a", "the") → precomputed top lists cached.
Index size/memory. Stale suggestions acceptable.
**Trade-offs:** Trie (fast, memory, rebuild cost) vs DB `LIKE 'iph%'`
(simple, dies at scale, no ranking) vs search engine (flexible, operational cost).
**Interview line:** "Precomputed prefix index served from memory/cache;
the write path is an offline pipeline, reads never touch the main DB."

### Drill 8: Multi-Tenant ERP / SaaS (defend this well — Dhaka-relevant)
**Requirements:** Many companies (tenants), modules: inventory, sales,
purchase, accounting, HR; roles/permissions; reports; audit; per-tenant
customisation limits. Out: per-client bespoke code forks.
**Estimates:** 500 tenants × 50 users = 25k users; modest QPS, but complex
queries + reports. Correctness and isolation beat raw scale.
**API:** REST per module; tenant from auth token; `tenant_id` on every row.
**Schema:** Shared DB, shared schema, `tenant_id` column + composite indexes
`(tenant_id, ...)` — default. Options: DB-per-tenant (strong isolation,
costly ops, for big/regulated clients), schema-per-tenant (middle).
Every query scoped; row-level security (Postgres RLS) as second defence.
Money/stock in transactions; append-only audit log; soft delete where needed.
**Architecture:** Modular monolith (modules = bounded contexts, internal
interfaces, no cross-module table access), Postgres primary + read replica
for reports, Redis cache/sessions, queue for PDF/email/imports, object
storage for documents, feature flags per tenant/plan, background jobs
carry tenant context. Backups + point-in-time restore; per-tenant export
for exit/migration. Customisation via config/fields/workflows, never code forks.
**Bottlenecks:** Noisy neighbour (one tenant's report slows all) → replica,
query timeouts, per-tenant rate limits, connection pool fairness.
Report queries → replica + pre-aggregated summary tables refreshed async.
**Trade-offs:** Shared schema (cheap, isolation by discipline+RLS+tests) vs
DB-per-tenant (isolation, migration pain × N). Start shared; offer isolated
tier for enterprise. Monolith vs microservices: monolith — one team,
cross-module transactions, simple deploy.
**Interview line:** "Modular monolith, shared schema with tenant_id + RLS,
replica for reports, queue for heavy work; split only on evidence."
**Trap:** Forgetting tenant scope in a background job or cache key
(`cache:products` instead of `cache:tenant42:products`) — data leak.

### Drill 9: Real-Time Voice AI Receptionist
**Requirements:** Answer calls, understand speech, respond naturally, book/
answer using business data/tools, transfer to human, record transcript.
Latency: first audio ideally < ~1s after user stops speaking. Out: outbound campaigns.
**Estimates:** Concurrent calls = capacity unit (e.g. 100 concurrent).
Each call: streaming audio both ways; cost per minute (STT+LLM+TTS) matters.
**API/Interfaces:** Telephony SIP/WebRTC → media gateway → session server.
Tools for LLM: `check_availability`, `create_booking`, `transfer_to_human`
with strict schemas + validation. Admin API for prompts/knowledge per tenant.
**Schema:** `calls(id, tenant_id, caller, started_at, duration, outcome)`;
`transcripts(call_id, turns JSONB)`; `bookings(...)` via normal business
tables; usage/cost per call for billing.
**Architecture:** Stateful session server per call (sticky). Streaming
pipeline: audio → streaming STT (speech-to-text, partial transcripts) →
turn detection (endpointing: user finished?) → LLM with token streaming +
tool calls → sentence-by-sentence TTS (text-to-speech) so audio starts
before full answer exists. Barge-in: user speaks over agent → cancel TTS
playback + LLM generation immediately. Latency budget per stage measured
(p50/p95), small/fast model for simple turns, larger for complex (routing).
Fallbacks: STT/TTS/provider failure → apology + human transfer; silence
handling; voicemail detection. Post-call async: summary, CRM update,
quality eval scoring. Human escalation carries transcript summary.
**Bottlenecks:** Latency chain (every 100ms counts), provider rate limits,
concurrent session memory, audio jitter/packet loss.
**Trade-offs:** Cascaded STT→LLM→TTS (controllable, debuggable, tool use,
provider choice) vs speech-to-speech model (lower latency, less control/
observability). State choice + why.
**Interview line:** "Streaming pipeline with sentence-level TTS and barge-in
cancellation; I budget latency per stage and measure p95 to first audio."

### Drill 10: RAG System (chat over company documents)
**Requirements:** Answer from private docs with citations, respect per-user/
tenant permissions, docs update, say "I don't know" when not found.
RAG = Retrieval-Augmented Generation: find relevant chunks, give them to
the LLM, generate grounded answer.
**Estimates:** 100k docs → ~1M chunks. Queries: 10/s avg. Cost: tokens per
query × volume; latency: retrieval <300ms, first token <1–2s streaming.
**API:** `POST /chat {question, conversation_id} → streamed answer + citations`;
`POST /documents` ingestion; admin re-index.
**Schema:** `documents(id, tenant_id, source, version, acl)`;
`chunks(id, document_id, text, embedding vector, metadata)` in Postgres
pgvector or vector DB; keyword index (BM25) alongside.
**Architecture:** Ingestion async: parse → chunk (semantic/overlap, keep
headings/metadata) → embed → store; re-index on change, delete removed docs.
Query: embed question → hybrid search (vector similarity + BM25 keyword) →
filter by tenant/ACL *in the query* → rerank top ~50 → top 5–8 chunks →
LLM prompt with citations instruction → stream answer. Guardrails: prompt-
injection defence (docs are data, not instructions), output checks,
fallback when retrieval score low. Evals: golden Q&A set; measure retrieval
failure vs generation failure separately; log feedback. Caching: prompt/
semantic cache carefully (permission-aware).
**Bottlenecks:** Chunking quality, stale index, ACL leak (critical),
embedding cost at re-index, LLM latency/cost.
**Trade-offs:** Bigger chunks (context, noise) vs smaller (precision, lost
context). Vector-only vs hybrid (hybrid wins for names/codes). Fine-tuning
is last resort, not first.
**Interview line:** "Hybrid retrieval with ACL filtering before the LLM,
reranking, citations, and evals split into retrieval vs generation failure."

### Q: News feed / collaborative editor — awareness answers?
**What (ki):** Feed: fan-out on write (push to followers' timelines, fast
read, expensive for celebrities) vs fan-out on read (merge at read, slow
for many follows) vs hybrid. Editor: OT (operational transform) vs CRDT
(conflict-free replicated data types) for concurrent edits.
**Why (keno):** Shows breadth; deep detail rarely required for full-stack roles.
**How (kivabe):** Feed hybrid: normal users fan-out-on-write, celebrities
fan-out-on-read merged at request. Editor: name OT/CRDT, presence via
WebSocket, persist operation log + snapshots.
**When / When NOT (kokhon):** Only if asked; do not volunteer a full design.
**Real-world scenario:** Celebrity post to 50M followers cannot fan out on write.
**Interview line:** "Hybrid fan-out for feed; CRDT/OT awareness for editors,
with an operation log as source of truth."
**Trap:** Pretending deep expertise you do not have. Awareness + honesty wins.

---

## Part 4 — Closing a Design + Exit Checklist

### Q: How do I finish strong in the last 5 minutes?
**What (ki):** Recap, name bottlenecks + SPOFs, evolution path, cost, what
you would monitor, what you deliberately did not build.
**Why (keno):** Seniors think about operation and growth, not only day one.
**How (kivabe):** "At 10x: add replicas + cache first; shard only if writes
saturate. SPOFs: DB primary (failover), region (accepted for now). I would
monitor p95, error rate, queue depth, DB connections."
**When / When NOT (kokhon):** Always reserve time; do not deep-dive until
the clock dies.
**Real-world scenario:** Interviewer asks "what breaks first?" — you already
answered it. That is the senior signal.
**Interview line:** "Here is what breaks first, how I would see it, and the
cheapest next step."
**Trap:** Ending with a new technology list instead of failure/cost/monitoring.

## Exit Checklist (tick only when you can say it aloud, timed, no notes)
- [ ] 40-min framework + estimates (QPS/storage/bandwidth, peak) in <10 min
- [ ] Vertical/horizontal, stateless tier, LB L4/L7 + algorithms + health checks
- [ ] Caching layers, cache-aside, invalidation, TTL, stampede fixes, Redis-down plan
- [ ] DB scaling order with reasons; SQL vs NoSQL by access pattern
- [ ] Queues, DLQ, idempotent workers, transactional outbox (dual-write problem)
- [ ] Rate limiter: token bucket in Redis, 429 + Retry-After, IP+account
- [ ] Consistent hashing: `% N` problem, ring, virtual nodes
- [ ] CAP + strong/eventual/read-your-writes with per-feature examples
- [ ] Replication/failover/RTO/RPO, backups tested, SPOF list
- [ ] Idempotency keys, retries+backoff+jitter, timeouts, circuit breaker
- [ ] Modular monolith defence for ERP; saga when truly distributed
- [ ] Observability: logs/metrics/traces, RED, p95, SLO/error budget
- [ ] All 10 drills aloud in 40 min each: URL, notification, chat/presence,
      file upload, scheduler, payment/order, autocomplete, multi-tenant ERP,
      voice AI receptionist, RAG (+ rate limiter as its own drill)
- [ ] Each drill: requirements, estimates, API, schema, architecture,
      bottlenecks, trade-offs, failure, cost — without jumping to sharding/Kafka
