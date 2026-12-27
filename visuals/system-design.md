# System Design: EXTREME DENSITY Visual 🏠 Whole City

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/system-design-scenarios.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [api-auth-security](api-auth-security.md) · পরেরটা / Next: [dsa-oop-cs](dsa-oop-cs.md) ➡

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** প্রথমে ONE GLANCE বাক্সটা ৬০ সেকেন্ড দেখো, তারপর ঢেকে রেখে মুখে বলো পুরো শহরটা (user → CDN → load balancer মানে ট্রাফিক পুলিশ → app → cache/DB/queue)।
> তারপর 40-MINUTE CLOCK-এর ক্রমটা মুখস্থ করো: প্রশ্ন করা, সংখ্যা হিসাব, সহজ design, API+data, তারপর গভীরে যাওয়া। Interview-তে এই ক্রমটাই তোমাকে বাঁচাবে।
> টেবিলগুলো মুখস্থ না করে "কখন কোনটা, খরচ কী, ভাঙলে কী হয়" এই তিন প্রশ্নে পড়ো। 🔴 মানে ফাঁদ, 🔵 মানে মুখে বলার লাইন (নিচে বাংলায় মানেও আছে)।
> শেষে ১০টা drill থেকে দিনে ১টা করে টাইমার দিয়ে বলো। আটকে গেলে deep-dive topic ফাইলে যাও, পোস্টারে ফিরে আসো।

**সূচি / Contents:** [👁️ ONE GLANCE: The Whole City on One Wall](#️-one-glance-the-whole-city-on-one-wall) · [🗺️ HERO MAP: One Request Through the City + Every Side Street](#️-hero-map-one-request-through-the-city--every-side-street) · [⏰ THE 40-MINUTE CLOCK: Fixed Order, Never Freeze (Q1)](#-the-40-minute-clock-fixed-order-never-freeze-q1) · [🎯 REQUIREMENTS GRID (Q2): Functional = WHAT, Non-functional = HOW WELL](#-requirements-grid-q2-functional--what-non-functional--how-well) · [🔢 ESTIMATION MEGA-TABLE (Q3): Order of Magnitude Is Enough, Peak Is Mandatory](#-estimation-mega-table-q3-order-of-magnitude-is-enough-peak-is-mandatory) · [🧱 BUILDING-BLOCKS MATRIX: When / Cost / Failure (the whole toolbox on one table)](#-building-blocks-matrix-when--cost--failure-the-whole-toolbox-on-one-table) · [🪜 SCALING LADDER: Climb in Order, Thresholds on Every Rung](#-scaling-ladder-climb-in-order-thresholds-on-every-rung) · [🧅 CACHE DEEP CARD: Layers, Patterns, Invalidation, Stampede](#-cache-deep-card-layers-patterns-invalidation-stampede) · [🗄️ SQL vs NoSQL: Access Pattern Decides, Fashion Doesn't](#️-sql-vs-nosql-access-pattern-decides-fashion-doesnt) · [🎫 QUEUES + OUTBOX: Dual-Write Is the Villain](#-queues--outbox-dual-write-is-the-villain) · [🚧 RATE LIMITER CARD: Algorithms Grid](#-rate-limiter-card-algorithms-grid) · [🎡 CONSISTENT HASHING: The `% N` Problem, Drawn](#-consistent-hashing-the--n-problem-drawn) · [🔺 CAP + CONSISTENCY GRID: Choose Per Feature, Never Per System](#-cap--consistency-grid-choose-per-feature-never-per-system) · [🛟 REPLICATION / FAILOVER / BACKUP: Three Different Animals](#-replication--failover--backup-three-different-animals) · [🎟️ RELIABILITY TOOLKIT: Idempotency, Retries, Timeouts, Breaker, Bulkhead](#️-reliability-toolkit-idempotency-retries-timeouts-breaker-bulkhead) · [🏢 MODULAR MONOLITH vs MICROSERVICES + SAGA](#-modular-monolith-vs-microservices--saga) · [🎛️ OBSERVABILITY + SLO: Operating Is Half the Senior Job](#️-observability--slo-operating-is-half-the-senior-job) · [🛂 SECURITY + MULTI-TENANCY INSIDE DESIGN: IDOR Is the Top Breach](#-security--multi-tenancy-inside-design-idor-is-the-top-breach) · [✍️ API + DATA MODEL TEMPLATE (Q4/Q5: Fill This, Every Drill)](#️-api--data-model-template-q4q5-fill-this-every-drill) · [🏙️ THE 10 DRILLS: Dense Spec Cards (requirements / estimates / API / schema / bottleneck)](#️-the-10-drills-dense-spec-cards-requirements--estimates--api--schema--bottleneck) · [🏁 CLOSING STRONG: Last 5 Minutes (reserve them, always)](#-closing-strong-last-5-minutes-reserve-them-always) · [🔴 TRAP WALL: Say These, Room Goes Quiet](#-trap-wall-say-these-room-goes-quiet) · [🔵 INTERVIEW LINES: Pocket Set (one breath each, drill aloud)](#-interview-lines-pocket-set-one-breath-each-drill-aloud) · [✅ COVERAGE CHECKLIST: All 24 Qs + 10 Drills Encoded (tick only when sayable aloud, timed, no notes)](#-coverage-checklist-all-24-qs--10-drills-encoded-tick-only-when-sayable-aloud-timed-no-notes) · [⏱️ 60-SECOND RECALL DRILL (cover page, timer, speak aloud)](#️-60-second-recall-drill-cover-page-timer-speak-aloud)


> Source encoded in full: [`topics/system-design-scenarios.md`](../topics/system-design-scenarios.md): **24 Qs + 10 drills**, every one mapped in the Coverage Checklist at the end.
> Legend: 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful/cost | 🔵 say aloud | 🔢 number hook | 🏠 room | 👁️ one glance
> **Mantra: Clarify → Numbers → Simple first → API+data → Happy path → 2–3 deep dives → Failure + cost.**
> 🔴 Never open with Kafka / microservices / sharding. That is building a flyover before counting rickshaws.
> Glossary in one breath: **QPS** requests/sec · **latency** time for ONE request · **throughput** requests finished/sec · **bottleneck** slowest part limiting all · **SPOF** single point of failure · **trade-off** gain X, pay Y, no free win.

## 👁️ ONE GLANCE: The Whole City on One Wall

> 🇧🇩 সহজ বাংলায়: পুরো শহরটা এক নজরে: user থেকে DB পর্যন্ত রাস্তা। এই ছবিটা মাথায় থাকলে যেকোনো design প্রশ্নে আটকাবা না।

```text
                         🏠 WHOLE CITY = SYSTEM DESIGN
  ┌──────────────────────────────────────────────────────────────────────────────┐
  │ PEOPLE ─► PARA DOKAN ─► TRAFFIC POLICE ─► RICKSHAWS (stateless app tier)     │
  │ users     CDN edge       LB L7, health     │        │          │             │
  │           static/public  checks, drain     ▼        ▼          ▼             │
  │                                       FRIDGE    LAND OFFICE  TICKET RAIL     │
  │                                       Redis     Postgres     queue→workers   │
  │                                       cache     TRUTH        email/PDF/AI    │
  │                                       hot copy  +replicas    +DLQ            │
  │                                       counters  +backups     +outbox relay   │
  │  OBJECT GODOWN (S3 files) · SEARCH LIBRARY (ES) · CONTROL ROOM (logs/       │
  │  metrics/traces, SLO p95) · GATE GUARD (authN/Z, tenant scope, rate limit)   │
  └──────────────────────────────────────────────────────────────────────────────┘
  READ : CDN → LB → app → Redis ──miss──► Postgres      (cache-aside, TTL, jitter)
  WRITE: app → Postgres FIRST (+outbox row, same txn) → delete cache key → queue
  GOLDEN RULES: app = disposable rickshaws, NO luggage (state in DB/Redis/S3/token)
                truth in ONE land office · derived stores (cache/search) rebuildable
                scale in ORDER: index→pool→cache→replica→partition→shard (last!)
                consistency PER FEATURE: money/stock strong · feed/likes eventual
```

| 🔢 Pocket numbers | Value | 🔢 Pocket numbers | Value |
|---|---|---|---|
| 1 day | 86,400s ≈ **10⁵ s** | 100M req/day | ≈ **1,000 QPS** avg |
| Peak | **2–3×** avg (sale/event 10×) | 1 year | 3.15×10⁷ s ≈ 365 days |
| Read:write typical | 10:1 – 100:1 | p95 target web API | < 200–300ms |
| Cache hit target hot path | > 95% | Redirect / autocomplete | < 100ms |
| Availability 99.9% | 8.8h down/yr | 99.99% | 52min/yr |
| Base62, 7 chars | 62⁷ ≈ 3.5 trillion codes | Snowflake ID | 64-bit, time-ordered |

🔵 *"Let me clarify scope and scale first, then design the simplest version that works and evolve it."*

## 🗺️ HERO MAP: One Request Through the City + Every Side Street

> 🇧🇩 সহজ বাংলায়: একটা request (অনুরোধ) শহরের ভেতর দিয়ে কীভাবে যায়, আর পাশের গলিগুলো (queue, cache, storage) কোথায়।

```mermaid
flowchart LR
    U["👥 Users"] --> CDN["🏪 CDN edge<br/>static/public only"]
    CDN -->|"hit: answered at edge"| U
    CDN -->|"private API"| GW["🛂 Gateway / LB L7<br/>TLS · rate limit · auth check"]
    GW -->|"health /health · least-conn · drain on deploy"| A["🚲 Stateless app tier ×N<br/>cattle, not pets"]
    A -->|"cache-aside"| R["🧊 Redis<br/>cache · sessions · counters · presence"]
    A -->|"source of truth"| DB[("🏛️ Postgres primary<br/>txn · constraints · indexes")]
    DB -->|"async replication, lag!"| REP[("📄 Read replicas<br/>reports, stale OK")]
    A -->|"same txn"| OB["📬 Outbox table"]
    OB -->|"relay publishes"| Q["🎫 Queue + DLQ"]
    Q --> W["👷 Workers<br/>idempotent, retries+backoff"]
    W --> EXT["🌐 Email/SMS/push/payment/AI<br/>timeout+circuit breaker"]
    A --> S3["📦 Object storage<br/>presigned direct upload"]
    DB -.->|"sync / CDC"| ES["🔎 Search index<br/>derived, rebuildable"]
    A -.-> OBS["🎛️ Logs·metrics·traces<br/>RED · p50/p95/p99 · alerts"]
```

## ⏰ THE 40-MINUTE CLOCK: Fixed Order, Never Freeze (Q1)

> 🇧🇩 সহজ বাংলায়: ৪০ মিনিটের নির্দিষ্ট ক্রম। ঘড়ি ধরে এই ক্রমে এগোলে মাঝপথে ফাঁকা মাথা (freeze) হবে না।

| Min | Step | Say / draw exactly | 🔴 Trap |
|---|---|---|---|
| 0–5 | **1 Requirements** | Functional + **out of scope** named aloud | Designing before clarifying |
| 5–10 | **2 Non-functionals + estimates** | QPS avg/peak, storage, bandwidth, R:W | Google scale for 10k users |
| 10–15 | **3 API + data model** | 3–6 endpoints, PK, indexes, hot access pattern | 20 endpoints; schema with no PK |
| 15–25 | **4 High-level design** | Happy path boxes; walk ONE request end-to-end | 10 microservice boxes, no data owner |
| 25–40 | **5 Deep dives ×2–3** | Follow interviewer's steer; hardest bottleneck | Deep-diving everything shallowly |
| 40–45* | **6 Bottleneck/failure/evolution** | What breaks first, SPOFs, 10× plan, cost, monitoring | Ending with a tech list |

\*45-min round; compress proportionally for 25-min, **never skip steps 1–2**. Announce the plan first: *"First scope, then estimates, then API/data, then happy path, then the hardest part."* Interviewers score **process first**: simple design + clear trade-offs = senior; correct design, no clarification = junior.

```mermaid
flowchart TD
    A["🎤 Prompt: design X"] --> B["❓ 4-6 clarifying Qs<br/>users? R:W? latency? consistency?<br/>retention? regions?"]
    B --> C{"Interviewer<br/>decides?"}
    C -->|"you decide"| D["📌 State assumptions aloud, move on"]
    C -->|"answers"| E["🔢 Estimates: QPS · storage · bandwidth · peak"]
    D --> E
    E --> F{"Numbers demand<br/>complexity?"}
    F -->|"≤ ~1k QPS"| G["🏠 Simple: LB + app + Postgres<br/>+ Redis hot path only"]
    F -->|"hot reads / bursts"| H["🧊 + cache · replicas · queue"]
    F -->|"writes/data overflow<br/>ONE machine, proven"| I["🧩 Partition → shard LAST<br/>natural shard key required"]
    G --> J["🔬 Deep dive 2-3: bottleneck, failure, cost"]
    H --> J
    I --> J
    J --> K["🏁 Close: breaks-first + SPOF + 10x + monitor"]
```

## 🎯 REQUIREMENTS GRID (Q2): Functional = WHAT, Non-functional = HOW WELL

> 🇧🇩 সহজ বাংলায়: Functional মানে সিস্টেম কী করবে, non-functional মানে কত ভালোভাবে করবে (গতি, নির্ভরযোগ্যতা)। আগে এই দুইটা পরিষ্কার করো।

| Ask this | Decides | Example fork |
|---|---|---|
| Who / how many users, DAU? | QPS, tenancy | 500 tenants×50 = 25k users, modest QPS, hard isolation |
| Read:write ratio? | Cache/replica value | 100:1 URL redirect vs 1:1 chat write |
| Latency target p95? | CDN/cache/edge, sync vs async | Redirect <100ms; checkout 200ms + async email |
| Availability? | Replication, failover, multi-region cost | 99.9% vs 99.99% = 10× pain |
| Consistency? | Strong vs eventual **per feature** | Stock/money strong; feed/likes eventual |
| Durability / retention? | Backups, RPO, storage growth | Payments kept years; typing indicator never stored |
| Regions / residency law? | Multi-region, data placement | Latency/law demand it, else say why NOT yet |
| Out of scope? | Protects the clock | "Analytics + admin panel out today" |

🔵 *"Functionally X; non-functionally read-heavy, p95 <200ms, strong consistency only for money/stock."*
🔴 Listing non-functionals you never use again in the design.

## 🔢 ESTIMATION MEGA-TABLE (Q3): Order of Magnitude Is Enough, Peak Is Mandatory

> 🇧🇩 সহজ বাংলায়: হিসাব মানে মোটামুটি সংখ্যা: কত user, প্রতি সেকেন্ডে কত request (QPS), কত data। Peak (সবচেয়ে ব্যস্ত সময়) ধরতেই হবে।

### Powers & conversions (memorise this row, derive everything)

| 🔢 | ≈ | 🔢 | ≈ | 🔢 | ≈ |
|---|---|---|---|---|---|
| 2¹⁰ | 10³ = 1K | 2²⁰ | 10⁶ = 1M | 2³⁰ | 10⁹ = 1B |
| 2⁴⁰ | 10¹² = 1T | 1 day | 86,400 ≈ 10⁵ s | 1 month | 2.6×10⁶ s |
| 1 KB / MB / GB / TB | 10³/10⁶/10⁹/10¹² B | 1 char ASCII | 1 B | UUID | 16 B (36 as text) |
| Tweet/message row | ~200–500 B | Image | ~200KB–2MB | 1 min video | ~10–100MB |

### Formulas: the only four you need

| Quantity | Formula | Worked example (say it like this) |
|---|---|---|
| **Avg QPS** | req/day ÷ 10⁵ | 100M/day ≈ 1,000 QPS; 10M/day ≈ 100 QPS |
| **Peak QPS** | avg × 2–3 (event ×10) | 1k avg → 3k peak; size for peak, pay for avg |
| **Storage** | items/day × size × days × replication(×3) | 10M URLs/day × 500B = 5GB/day ≈ 1.8TB/yr |
| **Bandwidth** | QPS × response size | 10k QPS × 10KB = 100MB/s ≈ 800Mbps egress |
| **Ingress files** | files/day × avg size | 1M × 2MB = 2TB/day → kills "files in DB" |
| **Connections** | concurrent users (≠ QPS!) | 1M WebSockets = memory/FDs, the real chat cost |
| **Cache size** | hot set × entry size (80/20 rule) | 20% of 1.8TB hot ≈ still too big → top-K only |

### Latency numbers every programmer should know (order-of-magnitude, classic Jeff Dean scale)

| Operation | Latency | Feel it |
|---|---|---|
| L1 cache reference | ~0.5–1 ns | thought |
| Branch mispredict | ~5 ns | blink of CPU |
| L2 cache reference | ~7 ns | |
| Mutex lock/unlock | ~25 ns | |
| Main memory (RAM) reference | ~100 ns | 100× L1 |
| Compress 1KB (Zippy/Snappy) | ~3 µs | |
| Send 2KB over 1Gbps | ~20 µs | |
| SSD random read | ~50–150 µs | ~1000× RAM |
| Read 1MB sequentially from RAM | ~250 µs | |
| Round trip, same datacenter | ~0.5 ms | Redis/DB hop lives here |
| Read 1MB sequentially from SSD | ~1 ms | |
| HDD seek | ~10 ms | why random disk I/O kills |
| Read 1MB sequentially from HDD | ~20 ms | |
| Packet CA → Netherlands → CA | ~150 ms | speed of light; CDN/region reason |
| TLS handshake (full) | ~1–2 RTT | reuse connections, HTTP/2/3 |
| Human blink | ~100–400 ms | p95 budget is ~1 blink |

🟣 **The ladder in one image:** RAM = desk drawer (ns) · SSD = next room (µs) · same-DC network = across the para (0.5ms) · disk seek = across Dhaka (10ms) · intercontinental = flight (150ms). **Every architecture choice is moving data up this ladder.**

### Availability nines + capacity rules of thumb 🟡 (starting points, verify by load test)

| Availability | Down/yr | Down/month | What it forces |
|---|---|---|---|
| 99% | 3.65 days | 7.3 h | Single server + backups may pass |
| 99.9% | 8.8 h | 43 min | Replica + automated failover |
| 99.99% | 52 min | 4.3 min | Multi-AZ, tested failover, on-call |
| 99.999% | 5.3 min | 26 s | Multi-region, huge cost: justify or refuse |

| One node, rough ceiling | Ballpark | Bottleneck that bites first |
|---|---|---|
| App server (simple API) | ~1k–10k req/s | CPU / downstream DB, not the framework |
| Postgres (indexed point reads) | ~10k+ QPS | Connections, hot row locks, missing index |
| Postgres writes | ~1k–10k txn/s | WAL/fsync, lock contention |
| Redis single node | ~100k ops/s | Memory, hot key, network |
| WebSocket server | ~10k–100k conns | Memory per conn, file descriptors |
| Kafka/queue partition | ordered per partition | Partition count = parallelism ceiling |

🔵 *"Average ~1k QPS, peak ~3k, so one well-indexed Postgres plus cache is enough to start."*
🔴 Average-QPS sizing for a sale spike · >5 min on maths · false precision ("exactly 1,157 QPS").

## 🧱 BUILDING-BLOCKS MATRIX: When / Cost / Failure (the whole toolbox on one table)

> 🇧🇩 সহজ বাংলায়: সব হাতিয়ার এক টেবিলে: কখন ব্যবহার করবা, খরচ কী, ভাঙলে কী হয়।

| Block 🟣 city object | 🟢 Use when (signal) | Mechanism in one line | 🟡 Cost / price | 💥 Failure mode → defence |
|---|---|---|---|---|
| **LB** 🚦 traffic police | >1 app instance, deploys | L7 routes by URL/header/cookie; L4 by IP/port | Extra hop; itself SPOF → managed/pair | Dead instance gets traffic → `/health` checks + drain |
| **Stateless app** 🚲 rickshaws | Always (web APIs) | State in DB/Redis/S3/JWT; any server, any request | Externalise sessions/files/logs | Local session files → random logouts on scale-out |
| **CDN** 🏪 para dokan | Static/public, far users | Edge copies, `Cache-Control`, versioned names `app.a1b2.js` | Purge pain; private-data leak risk | Logged-in page cached → user A sees B's data |
| **Redis cache** 🧊 fridge | Hot read-heavy, stale-OK | Cache-aside + TTL + delete-on-write | Invalidation bugs, memory cost | Stampede / Redis down → lock, jitter, fall through to DB |
| **Read replica** 📄 photocopy branch | Reads saturate primary | Async copy; reports/read scaling | Replication lag = stale reads | Read-your-writes broken → read primary briefly |
| **Queue** 🎫 ticket rail | Slow/unreliable side work | Producer→queue→workers; DLQ for poison jobs | Eventual consistency; ordering care | Job lost/duplicated → outbox + idempotent workers |
| **Object storage** 📦 godown | Files/images/video | Presigned direct upload; app never proxies bytes | Egress cost; orphan parts | Multipart orphans → lifecycle cleanup |
| **Search index** 🔎 library index | Full-text, ranking, prefix | Derived from DB via sync/CDC; rebuildable | Lag, ops cost, ACL filtering | Stale/leaky results → filter tenant in query |
| **Partition** 🗂️ split ledger by month | One huge table, date/tenant access | Split inside one DB; prune scans | Cross-partition queries cost | Wrong key → hot partition |
| **Shard** 🧩 many land offices | One machine can't hold writes/data, PROVEN | Split by key (`tenant_id`) across DBs | Cross-shard join/txn = pain; rebalancing | Hot shard (celebrity tenant) → split/isolate |
| **Rate limiter** 🚧 gate counter | Auth/OTP/AI/public API | Token bucket in Redis, 429 + `Retry-After` | Shared-NAT false positives | Per-server in-memory → limit × N servers |
| **Consistent hashing** 🎡 ring | Distributed cache/shard routing | Key→next server clockwise; ~1/N keys move | Virtual nodes needed for balance | `hash % N` remaps ~all → cache cold, DB stampede |
| **WebSocket gateway** 📞 phone exchange | Chat/presence/live push | Stateful conns + pub/sub routing + heartbeat | Sticky routing, conn memory | Server dies → reconnect + presence TTL expiry |
| **Circuit breaker** ⚡ fuse box | Third-party dependency | Closed→open on failures→half-open probe | Tuning thresholds; fallback needed | Retry storm finishes killing the sick service |
| **Idempotency key** 🎟️ stamped ticket | Payments/orders/webhooks | Store key+result; duplicate returns stored result | Key storage/expiry design | Retry after timeout double-charges |
| **Outbox** 📬 letter in same envelope | DB change + event must both happen | Event row in SAME txn; relay publishes after | Relay polling/CDC; at-least-once | Dual-write: commit OK, publish fails → lost event |
| **Saga** 🪢 chain with undo knots | Truly distributed txn | Steps + compensations + persisted state machine | Complexity; no isolation | Step emailed/charged, no compensation exists |
| **Modular monolith** 🏢 one building, locked rooms | One team, cross-module txns | Modules, own tables, internal interfaces/events | Scale whole app together | Shared DB "microservices" = distributed monolith |

## 🪜 SCALING LADDER: Climb in Order, Thresholds on Every Rung

> 🇧🇩 সহজ বাংলায়: Scale মানে বড় করা। সিঁড়ির ধাপে ধাপে ওঠো, সস্তা ধাপ আগে, shard (DB ভাগ করা) সবার শেষে।

```text
 QPS/users ──►  10        100        1k         10k        100k       1M+
               │          │          │          │          │          │
 APP      1 server   bigger box  LB+2-3 app  app ×N    app ×N    multi-region?
           (vertical) (vertical) stateless!  autoscale  +CDN edge  (justify!)
 DB       Postgres   +indexes    +pool       +cache     +replicas  partition→
           1 box      EXPLAIN     PgBouncer   Redis hot  reports    shard LAST
 ASYNC    inline     inline      queue       queue+DLQ  priority   stream/CDC
                                  email/PDF   lanes      lanes
 🔴 TELEPORTING to shard/Kafka/microservices at rung 2 = senior failure.
 🟢 Each rung needs a NUMBER or REQUIREMENT that demands it. Say which.
```

| Scaling move | Vertical (bigger machine) | Horizontal (more machines) |
|---|---|---|
| 🟣 Image | One stronger rickshaw-puller | More rickshaws + traffic police |
| 🟢 First for | DB early (biggest safe instance) | App tier, almost always |
| Ceiling | Hardware max; SPOF | Needs stateless app + shared state outside |
| Cost shape | Simple, zero code change | LB, shared sessions (Redis), S3 files, logs shipped out |
| 🔴 Trap | "Just add servers" while sessions/files live on each server → random breakage | |

**DB scaling order (Q: recite it):** ① index + fix queries (EXPLAIN, kill N+1) → ② connection pooling (PgBouncer: 500 app conns → ~50 DB conns) → ③ cache hot reads → ④ read replicas (stale OK?) → ⑤ partitioning (date/tenant, one DB) → ⑥ sharding (natural key, proven overflow) → ⑦ denormalise / specialised stores.
🔵 *"I scale the DB in order: index, pool, cache, replica, partition: sharding only with proof."*
🟣 Most systems die from a missing index, not from needing shards. Postgres handles far more than most products reach.

### Load balancer deep card (L4 vs L7, algorithms)

| | L4 (transport) | L7 (application) |
|---|---|---|
| Sees | IP/port only, fast | URL/header/cookie; TLS termination, rewrites |
| 🟢 Use | Raw TCP, extreme throughput, non-HTTP | Normal web APIs (default answer) |
| Algorithms | Round-robin (equal servers) · **least-connections** (long reqs: voice/WS) · weighted (bigger box, more) · consistent hashing (same user→same server) | |
| Health | `GET /health` per instance; unhealthy = no traffic; **drain** on deploy = finish current, take no new → zero-downtime release | |
| 🔴 Traps | LB itself SPOF (managed/pair+failover) · health check = "process up" only, ignores dead DB · sticky sessions as default (breaks balance+failover; last resort) | |

🔵 *"L7 LB, health checks, least-connections because request durations vary."*

### Stateless card: "cattle, not pets"

| State | ❌ On app server | ✅ Lives in |
|---|---|---|
| Session | Local file/memory | Redis, or JWT in token itself |
| Uploads | Local disk | S3-compatible object storage |
| Cache | Per-server memory (divergent, stale) | Shared Redis | Cache-aside, TTL, লিখলে মুছে ফেলা, hot key-তে lock। |
| Config/logs | Baked in / local files | Environment/secrets manager; logs shipped out |
| 🟡 Exception | WebSocket/voice = stateful connections → sticky routing or session registry (`presence:user→server_id` TTL) | |

## 🧅 CACHE DEEP CARD: Layers, Patterns, Invalidation, Stampede

> 🇧🇩 সহজ বাংলায়: Cache মানে কাছের কপি, যাতে বারবার DB-তে যেতে না হয়। কপি পুরনো হলে কী করবা, সেটাই আসল প্রশ্ন।

```text
 USER ─► [browser cache] ─► [CDN edge] ─► [Redis app cache] ─► [DB buffer cache] ─► DISK
          closest, free      para dokan     fridge              land-office desk    godown
          private OK         public only    hot/shared          automatic           slowest
 RULE: every layer you hit = a longer trip you did NOT take. TTL at every layer.
```

| Pattern | Flow | 🟢 Use | 🟡 Price |
|---|---|---|---|
| **Cache-aside** (default) | App: check cache → miss → read DB → fill cache | General hot reads | First miss slow; stale window |
| Write-through | Write cache + DB together | Read-after-write hot data | Write latency; cache pollution |
| Write-behind | Write cache, flush DB async | Extreme write bursts | 🔴 Data loss if cache dies: never money |
| Read-through | Cache library loads on miss | Clean app code | Library lock-in |
| TTL only | Expire after T seconds | Config, catalogue 60s | Stale up to T |
| Delete-on-write | DB commit → `DEL key` | Price/product updates | Race: fill-after-delete (short TTL saves) |

| Stampede defence 🐃 thundering herd | How |
|---|---|
| Lock/mutex | One request rebuilds; others wait or serve stale |
| TTL jitter | Randomise expiry ±10%: keys never expire together |
| Pre-warm | Fill hot keys before sale/launch |
| Stale-while-revalidate | Serve stale, refresh in background |
| Negative caching | Cache "not found" briefly (stops DB hammering) |
| **Redis dies?** | Fall through to DB + rate-limit; cache is never the only copy of money/stock truth |

Key design: `cache:tenant42:products`: 🔴 `cache:products` in multi-tenant = data leak. Always: key + TTL + invalidation + Redis-down answer, or "add Redis" scores zero.
🔵 *"Cache-aside with TTL plus delete-on-write, and a lock against stampede on hot keys."*

## 🗄️ SQL vs NoSQL: Access Pattern Decides, Fashion Doesn't

> 🇧🇩 সহজ বাংলায়: কোন DB নেবে তা ঠিক করে data কীভাবে খুঁজবা (access pattern), ফ্যাশন না।

```mermaid
flowchart TD
    A["Hot access pattern?"] --> B{"Relations + txns<br/>money/stock/ERP?"}
    B -->|"yes"| C["🏛️ Postgres = source of truth<br/>joins · ACID · constraints"]
    B -->|"no"| D{"Pattern shape?"}
    D -->|"point lookup by key,<br/>huge volume"| E["🔑 Key-value: Redis / Dynamo"]
    D -->|"whole document,<br/>truly schemaless"| F["📄 Document: Mongo<br/>🔴 not for relational data + app joins"]
    D -->|"full-text / ranking / prefix"| G["🔎 Search: Elasticsearch<br/>derived view, rebuildable"]
    D -->|"files / blobs"| H["📦 Object storage + CDN"]
    D -->|"metrics, time series"| I["📈 Time-series only if volume demands"]
    C --> J["Polyglot: Postgres truth + Redis cache<br/>+ ES search + S3 files, each ONE job"]
```

| Store | 🟢 Wins | 🔴 Loses / trap |
|---|---|---|
| Postgres/MySQL | Joins, txns, strong consistency, constraints as guardrails | Write ceiling on one primary (far away for most) |
| Redis | Cache, sessions, counters, rate limit, presence, queues-lite | Memory cost; not durable truth |
| Mongo/document | Flexible whole-document access | Relational data → joins in app code (classic trap) |
| Elasticsearch | Full-text, facets, autocomplete ngram | Lag vs DB; ops; never source of truth |
| Object storage | Cheap durable blobs, presigned URLs | No query; egress fees |
| Wide-column/KV at scale | Massive write, simple key lookup | No joins/txns; access pattern frozen |

🔵 *"Postgres is my source of truth; specialised stores are derived views I can rebuild."*

## 🎫 QUEUES + OUTBOX: Dual-Write Is the Villain

> 🇧🇩 সহজ বাংলায়: Queue মানে লাইনে দাঁড় করানো কাজ। Outbox হলো DB-তেই event লিখে রাখা, যাতে কাজ হারিয়ে না যায়।

```text
 ❌ DUAL-WRITE BUG                ✅ TRANSACTIONAL OUTBOX
 1. COMMIT order ✓                ┌─ ONE DB TRANSACTION ─────────┐
 2. queue.push ✗ crash            │ order row + outbox event row │
    → email NEVER sent            └──────────────┬───────────────┘
 1'. queue.push ✓                    relay polls outbox → publish
 2'. COMMIT ✗                        → mark sent (at-least-once)
    → email for order that          workers IDEMPOTENT + DLQ
      does not exist                + alert on DLQ, never silent-drop
```

| Rule | Detail |
|---|---|
| 🟢 Queue for | Email/SMS/PDF/webhook/image/AI jobs: slow or unreliable side work |
| 🔴 Never queue | Work user needs in THIS response (stock check, auth) |
| Worker contract | Idempotent (safe twice) · bounded retries + backoff + jitter · DLQ + alert |
| Ordering | Per-entity only (partition/FIFO group); global order = throughput killer |
| Backpressure | Queue depth alarm; shed/degrade marketing before OTP lane |

🔵 *"Transactional outbox so the event cannot be lost between commit and publish; workers idempotent with a DLQ."*

## 🚧 RATE LIMITER CARD: Algorithms Grid

> 🇧🇩 সহজ বাংলায়: Rate limit মানে একজন user কতবার ডাকতে পারবে তার সীমা; বেশি ডাকলে 429 উত্তর দাও।

| Algorithm | Shape | 🟢 Use | 🟡 Flaw |
|---|---|---|---|
| Fixed window | Counter per minute bucket | Simple quotas | Burst 2× at boundary |
| Sliding window | Rolling log/weighted buckets | Smooth, accurate | More memory |
| **Token bucket** ⭐ | Tokens refill steadily; burst spends saved tokens | **Default**: APIs, per-user/IP | Tune capacity+refill |
| Leaky bucket | Queue drains at fixed rate | Smooth output to fragile downstream | Adds latency |

Store: **Redis atomic increment + expiry** (Lua for token bucket): shared across servers. Response: **429 + `Retry-After`**. Layers: edge/gateway (IP) + app per-account on expensive endpoints (login, OTP, AI tokens/min/tenant). Example: OTP 5/hr/phone + 20/hr/IP; login exponential delay. 🟡 Shared NAT (office/university): IP-only blocks innocents → IP **+ account**.
🔵 *"Token bucket in Redis, per user and per IP, 429 with Retry-After; stricter on auth and AI."*

## 🎡 CONSISTENT HASHING: The `% N` Problem, Drawn

> 🇧🇩 সহজ বাংলায়: সার্ভার বাড়ালে-কমালে যাতে সব data নড়ে না যায়, তার কৌশল। শুধু ছোট অংশ সরে।

```text
 ❌ hash(key) % N :  N 4→5 remaps ~80% of keys → cache cold → DB stampede
 ✅ RING: servers + keys hashed onto a circle; key → next server clockwise
              ╭─── S1 ───╮        Add S5: only keys between S5 and its
           S4            S2       predecessor move ≈ 1/N (20% at 4→5)
              ╰─── S3 ───╯        Virtual nodes: each server = many ring
                                  points → even spread, no hot arc
 🟢 Distributed cache / shard routing / some LBs.  🔴 Single Redis / simple app LB: not needed.
```
🔵 *"Consistent hashing with virtual nodes so scaling the cache moves only a small fraction of keys."*

## 🔺 CAP + CONSISTENCY GRID: Choose Per Feature, Never Per System

> 🇧🇩 সহজ বাংলায়: Consistency মানে সবাই একই সত্য দেখবে কিনা। টাকার জায়গায় শক্ত, like-count-এ ঢিলা হলেও চলে; feature অনুযায়ী বেছে নাও।

```text
        C  Consistency: every read sees latest write
       ╱ ╲
      ╱   ╲      During a network PARTITION (P: servers can't talk)
     ╱  P  ╲     you must pick:  CP = reject/stale-refuse, stay correct
    ╱_______╲                     AP = always answer, may be stale
   A Availability: every request gets an answer (maybe old data)
   🔴 "We are CP and AP" = instant fail.  Single-DB system? CAP mostly
      irrelevant: SAY SO. It bites with replicas / multi-region / distributed stores.
```

| Model | Promise | 🟢 Feature | Mechanism |
|---|---|---|---|
| **Strong** | Read sees latest committed write | Money, stock, seat booking | Primary reads, txn, quorum/sync commit |
| **Read-your-writes** | YOU see your own change | Profile edit → refresh | Read primary for a few seconds / version check |
| **Monotonic reads** | Never go back in time | Feed pagination | Stick to one replica/session |
| **Eventual** | Replicas converge soon | Likes, view counts, feed, search index | Async replication, cache TTL |
| **Causal** | Cause before effect | Chat replies, comments | Version vectors / sequence per conversation |

| Scenario | Choice | Why aloud |
|---|---|---|
| ERP inventory: sell stock you don't have? | CP / strong | Oversell = real money loss |
| Social feed during partition | AP / eventual | Stale feed beats error page |
| Replica lag: profile shows old name | Read-your-writes fix | Primary read briefly after write |
| Payment across regions | Strong + accept reject | Duplicate/lost charge unacceptable |
| Click counts, presence | Eventual, approximate | Nobody audits a view count |

🔵 *"Strong where money or stock is involved, eventual where stale is harmless; I choose per feature."*
🔴 Claiming strong consistency from an async replica.

## 🛟 REPLICATION / FAILOVER / BACKUP: Three Different Animals

> 🇧🇩 সহজ বাংলায়: Replication মানে কপি রাখা, failover মানে মরলে অন্যটা দায়িত্ব নেওয়া, backup মানে পুরনো অবস্থায় ফেরা। তিনটা আলাদা জিনিস।

| | Replication | Failover | Backup |
|---|---|---|---|
| 🟣 Image | Photocopy branches, live | Branch manager takes over | Sealed copy in another building |
| Protects | Read scale, availability | Primary death | Deletion, corruption, ransomware |
| 🔴 Truth | **Copies your mistakes too** (DROP replicates instantly) | Async = seconds of writes may vanish | Untested backup = no backup |
| Numbers | Lag ms–s (monitor it) | **RTO** time to recover (~1min promote) | **RPO** data you may lose; PITR for money |

```text
 Primary ──async WAL──► Replica(s) ──health check──► promote on death
    ▲                        │                        apps reconnect via
    └──── writes only        └── reads (stale OK)     proxy/DNS, no code change
 SPOF LIST (name yours!): LB · DB primary · Redis · queue · single region · DNS
 Multi-region: only when users/law/latency demand: it multiplies consistency pain.
 Saying why NOT yet is the senior move.
```
🔵 *"Managed primary with replica failover, tested backups, and I can name my remaining SPOFs."*

## 🎟️ RELIABILITY TOOLKIT: Idempotency, Retries, Timeouts, Breaker, Bulkhead

> 🇧🇩 সহজ বাংলায়: Idempotency মানে একই কাজ দুইবার হলেও ফল একবারের মতো। Timeout, retry, circuit breaker মিলে সিস্টেমকে বাঁচায়।

```text
 THE CORE FEAR: server DID the work, reply died on the wire. Client retries.
 Non-idempotent payment → charged TWICE.  Every tool below exists for this.
 Client ──POST /orders  Idempotency-Key: uuid──► Server stores key+result
 Client ──retry SAME key──────────────────────► returns STORED result, no re-charge
 DB unique constraint = final guardrail under race.
```

| Tool | Rule | 🔴 Anti-pattern |
|---|---|---|
| **Idempotency key** | Payments/orders/job-create/webhooks; key+result stored, TTL days | Key generated per retry (new key = new charge) |
| **Retries** | Idempotent only; exponential backoff **+ jitter**; max attempts; overall deadline | Retry 4xx validation; synchronised retry storm |
| **Timeouts** | EVERY external call; budget < caller deadline | No timeout → threads pile up → cascade death |
| **Circuit breaker** ⚡ | Closed → open after failure threshold → half-open probe → closed | Hammering a dead provider for an hour |
| **Bulkhead** 🚢 | Separate pools per dependency; one slow vendor can't starve all | One shared pool, one slow API, whole app down |
| **Graceful degrade** | Cache/stale/read-only mode; queue and apologise | All-or-nothing error page |

State machines everywhere money/state flows: `PENDING → PAID → CONFIRMED / FAILED → COMPENSATED`, persisted, support can see + retry manually. Design for operability, not just happy path.
🔵 *"Idempotency keys, bounded retries with backoff and jitter, timeouts everywhere, circuit breaker around third parties."*

## 🏢 MODULAR MONOLITH vs MICROSERVICES + SAGA

> 🇧🇩 সহজ বাংলায়: আগে একটা বড় app ভেতরে ভাগ করে বানাও (modular monolith); microservice ভাগ করো প্রমাণ পেলে, ফ্যাশনে না।

| | Modular monolith ⭐ default | Microservices |
|---|---|---|
| Shape | 1 deployable, strict modules, own tables, internal interfaces/events, no cross-module joins | Many deployables, each owns data, network between |
| Buys | Cross-module ACID txn, 1 deploy, 1 DB, fast dev | Team independence, independent scale/deploy, failure isolation |
| Costs | Scale whole app; module discipline by convention+tests | Distributed txn (saga), network failure, observability, DevOps army |
| 🟢 Split when |: | Team size forces / scaling profile differs hugely / isolation / release cadence conflicts (e.g. voice media workers ≠ web app) |
| 🔴 Trap | God module, no boundaries | **Shared DB microservices = distributed monolith: all costs, no benefits**; split by layer (all-controllers service) |

```text
 SAGA (only when truly distributed): reserve stock → charge card → confirm order
   charge fails ─► COMPENSATE: release stock        (each step idempotent)
   Choreography = events chain · Orchestration = central coordinator + state
   🔴 2-phase commit across internet services · step with no compensation
      (already emailed/charged the user) · saga inside one DB (just use a txn!)
 ERP order+stock+invoice: ONE transaction in monolith vs weeks of saga. Choose boring.
```
🔵 *"Start modular monolith, split by evidence: team, scale, or failure isolation: not by fashion."*

## 🎛️ OBSERVABILITY + SLO: Operating Is Half the Senior Job

> 🇧🇩 সহজ বাংলায়: Observability মানে ভেতরে কী হচ্ছে বাইরে থেকে দেখতে পাওয়া: logs, metrics, traces। SLO মানে সেবার মানের প্রতিশ্রুতি।

| Pillar | What | Senior detail |
|---|---|---|
| **Logs** | Events, structured JSON | request-id + tenant-id on every line; **never secrets/PII/passwords** |
| **Metrics** | Numbers over time | **RED per endpoint: Rate, Errors, Duration**; queue depth, DLQ size, DB conns, replica lag |
| **Traces** | One request across services | p95 spike → trace → slow query → missing index (vs hours of guessing) |
| **SLO** | Target: 99.9% success, p95 <300ms | **Error budget**: budget burnt → stop features, fix reliability |
| **Alerts** | On **symptoms** (user pain) | Error rate/p95/DLQ: not every CPU blip (alert fatigue) |
| **Health** | `/health` liveness + readiness | Readiness checks dependencies, liveness does not restart-loop |

🔴 **Average latency hides pain**: always p50/p95/p99. p99 = your angriest 1% (often your biggest customer).
🔵 *"SLOs on availability and p95, RED metrics, structured logs with correlation IDs, alerts on symptoms."*

## 🛂 SECURITY + MULTI-TENANCY INSIDE DESIGN: IDOR Is the Top Breach

> 🇧🇩 সহজ বাংলায়: Multi-tenant মানে অনেক কোম্পানি এক সিস্টেমে। একজনের data অন্যজন দেখলে সেটাই সবচেয়ে বড় বিপদ (IDOR)।

| Rule | Mechanism |
|---|---|
| AuthN vs AuthZ | Who are you (token/session) vs what may you do (per-object check, server-side, EVERY request) |
| Tenant isolation | `tenant_id` from **authenticated token**, never client-sent; scope EVERY query; Postgres RLS as second wall |
| IDOR test | `GET /invoices/123` with another tenant's ID → 404/403. Test it. |
| Transport/at rest | TLS everywhere; encryption at rest; secrets in manager, never git |
| Audit | Append-only log for sensitive actions (who, what, when, tenant) |
| 🔴 Traps | "Frontend hides the button" · JWT mentioned, authorisation forgotten · cache key without tenant · background job without tenant context |

🔵 *"Tenant scoping enforced server-side on every query, derived from the authenticated token."*

## ✍️ API + DATA MODEL TEMPLATE (Q4/Q5: Fill This, Every Drill)

> 🇧🇩 সহজ বাংলায়: প্রতিটা drill-এ এই ছাঁচে API আর table আঁকো, নিজে থেকে বানাতে যেও না।

```text
 API (3-6 only):   POST /urls {long_url, alias?} → 201 {code}
                   GET /{code} → 302 Location: long_url
                   POST /orders + Idempotency-Key → 201 {order_id, status}
                   GET /conversations/{id}/messages?cursor=…   (cursor, not offset, at scale)
 SCHEMA:           urls(code PK, long_url, user_id, created_at, expires_at)
                   index on the LOOKUP column; composite (tenant_id, …) in SaaS
 HOT PATTERN:      "point lookup by code only" → key-value friendly, cache-first
 PROTOCOL:         REST default · WebSocket only server-push (chat/presence/voice)
                   GraphQL only if client shapes vary a lot
 HLD NARRATION:    walk ONE request; name stateless (app) vs stateful (DB/cache/queue);
                   add CDN/queue/replica only when a number demands it: say which number
```
🔵 *"The hot access pattern is point lookup by code, so I optimise for that and keep everything else secondary."*

## 🏙️ THE 10 DRILLS: Dense Spec Cards (requirements / estimates / API / schema / bottleneck)

> 🇧🇩 সহজ বাংলায়: ১০টা অনুশীলনী প্রশ্ন। প্রতিটায় requirements, হিসাব, API, schema, bottleneck (সবচেয়ে সরু জায়গা) বলতে হবে।

> Practise each aloud, 40-min timer, full arc: Requirements → Estimates → API → Schema → Architecture → Bottlenecks → Trade-offs → 🔵 line. Rate limiter (§ above) is drill 11.

### Drill 1️⃣ URL Shortener: read-heavy point lookup
| Slot | Spec |
|---|---|
| Requirements | Create short link, redirect fast, custom alias?, expiry, approx click count. Out: analytics dashboard, QR, abuse (rate-limit+blocklist mention) |
| Estimates | 10M creates/day ≈100 write/s avg, 300 peak · R:W 100:1 → 10k read/s avg, 30k peak · row 500B → 5GB/day, 1.8TB/yr | গড়ে সেকেন্ডে হাজার request, peak-এ তিন হাজার; শুরুতে index-ওয়ালা Postgres আর cache-ই যথেষ্ট। |
| API | `POST /urls {long_url, alias?, expires_at?} → {code}` · `GET /{code} → 302` · `DELETE /urls/{code}` owner-only |
| Schema | `urls(code PK, long_url, user_id, created_at, expires_at, click_count)`: lookup by code ONLY |
| Architecture | LB→stateless app→**Redis code→URL**→Postgres. Code = **base62(unique ID)**, 7 chars=62⁷≈3.5T; ID from DB sequence/counter/Snowflake. 🔴 random+collision loop at scale; hashing long URL (same URL, diff user/expiry) |
| Bottleneck | Viral hot link → cache + CDN edge redirect · hit ratio >95% · clicks: Redis counter/queue flush async, **never DB write per redirect** |
| Trade-off | **302** temporary (analytics/expiry work) vs **301** permanent browser-cached (max speed, no tracking) · sequence IDs predictable → random offset/obfuscate · delete → delete cache key |
| 🔵 Line | *"Read-heavy point lookup: cache-first redirect, base62 of a unique ID, async click counting."* |

### Drill 2️⃣ Notification System: lanes, dedupe, provider limits
| Slot | Spec |
|---|---|
| Requirements | Email/SMS/push/in-app, templates, preferences/opt-out, scheduled+immediate, no spam duplicates, delivery status. Out: campaign builder |
| Estimates | 50M/day ≈600/s avg, burst 5k/s (sale) · jobs tiny; **provider rate limits are the real ceiling** |
| API | `POST /notifications {user_id, template, data, channels, dedupe_key}` internal, service-to-service auth |
| Schema | `notifications(id, user_id, channel, template, status[queued/sent/delivered/failed], dedupe_key UNIQUE, attempts, created_at)` · `preferences(user_id, channel, opted_out)` · `devices(user_id, push_token)` |
| Architecture | Validate→write+**outbox**→**queue PER CHANNEL** (slow SMS never blocks push)→workers→SES/Twilio/FCM/APNs, per-provider rate limit, backoff retries, DLQ. **Priority lanes: OTP/transactional ≫ marketing.** In-app row + WS/polling badge. Provider webhooks update status idempotently |
| Bottleneck | Provider outage → queue absorbs + breaker + secondary provider · duplicates → `dedupe_key` UNIQUE · dead push tokens → prune on provider feedback |
| Trade-off | **At-least-once + dedupe** (chosen) vs at-most-once (loss) · marketing delayable, OTP never: separate lanes |
| 🔵 Line | *"Queue per channel with priority, dedupe keys, provider rate limits, DLQ: transactional and marketing never share a lane."* |

### Drill 3️⃣ Chat + Presence: connections are the cost, not QPS
| Slot | Spec |
|---|---|
| Requirements | 1:1 + group, presence, typing, history, receipts?, offline push. Out: voice/video calls |
| Estimates | 10M DAU ×20 msg/day = 200M/day ≈2.3k/s avg, ~10k peak · msg 200B → 40GB/day pre-index · **1M concurrent WebSockets is the hard part** |
| API | WebSocket realtime (`message.send/ack`, `typing`, `presence`) + REST history `GET /conversations/{id}/messages?cursor=` |
| Schema | `conversations(id,type)` · `participants(conv_id, user_id, last_read_msg_id)` · `messages(id, conv_id, sender_id, body, created_at)` idx `(conv_id,id)` · ID time-ordered (Snowflake/ULID) = stable order+pagination |
| Architecture | LB least-conn→**WS gateways (stateful)**→pub/sub (Redis/Kafka) routes to server holding recipient→**persist first, then deliver**→offline = push queue. Presence: heartbeat 30s, Redis `presence:user→server_id` TTL 60s. Typing ephemeral, never stored. Small group fan-out-on-write; huge channel = fan-out-on-read, say so |
| Bottleneck | Conns/server (memory, FDs) · hot group · presence write storm (batch/debounce) · order per conversation (sequence), never global |
| Trade-off | Persist-then-deliver (safe, slower) vs deliver-first (fast, loss) · read receipts = write cost, optional/sampled |
| 🔵 Line | *"Stateful WebSocket gateways, pub/sub routing, presence as Redis TTL heartbeats, messages persisted with time-ordered IDs."* |

### Drill 4️⃣ File Upload: bytes never touch your app
| Slot | Spec |
|---|---|
| Requirements | Up to 2GB, resume, virus scan, thumbnails, private permissioned files, fast download. Out: transcoding detail |
| Estimates | 1M files/day ×2MB = **2TB/day** · bandwidth+storage cost dominate · app proxying bytes = death |
| API | `POST /uploads/init {name,size,type} → {upload_id, presigned_urls}` → client **multipart direct to object storage** (parallel parts, resume failed) → `POST /uploads/complete` → `GET /files/{id}` signed URL after permission check |
| Schema | `files(id, owner_id, tenant_id, bucket_key, size, mime, status[uploading/scanning/ready/rejected], created_at)` |
| Architecture | App = auth + presigned URLs + metadata ONLY. Completion event→queue→workers: antivirus, thumbnail/transcode, metadata. Public→CDN; private→signed URL short expiry. Validate by **content sniffing**, not extension; random object keys, never user filename as path |
| Bottleneck | Orphan multipart → lifecycle cleanup · scan backlog → priority + status poll/WS · egress cost → CDN |
| Trade-off | Direct-to-storage (scales, more client logic) vs through-app (simple, kills bandwidth/memory). At scale: always direct |
| 🔵 Line | *"Presigned multipart direct to object storage; app handles auth and metadata, workers scan and process async."* |

### Drill 5️⃣ Job Scheduler: at-least-once, claimed atomically
| Slot | Spec |
|---|---|
| Requirements | Run at time / recurring cron, at-least-once, nothing lost, run visibility, retries. Out: workflow DAGs (mention) |
| Estimates | 1M schedules, 10k executions/min peak · precision ~1min usually: ask if seconds matter |
| API | `POST /schedules {cron, payload, timezone}` · `GET /schedules/{id}/runs` |
| Schema | `schedules(id, cron_expr, timezone, next_run_at, payload, enabled)` idx `next_run_at` · `runs(id, schedule_id, scheduled_for, status, attempts, started_at, finished_at)` **UNIQUE(schedule_id, scheduled_for)** |
| Architecture | Poll `next_run_at ≤ now` (indexed, small batches) or timing wheel/delayed queue. Claim: **`SELECT … FOR UPDATE SKIP LOCKED`**: many schedulers, zero double-fire. Enqueue→idempotent workers. Next run in schedule's timezone (DST traps!). Alternative: leader+standby (simpler, less available) |
| Bottleneck | Midnight thundering herd (everyone's daily job) → jitter/spread · long job overlaps next run → policy ask: skip/queue/parallel |
| Trade-off | At-least-once + idempotent workers vs exactly-once (not realistically achievable end-to-end) · DB polling vs delayed queue |
| 🔵 Line | *"Indexed next_run_at, SKIP LOCKED claiming, unique run per scheduled time, idempotent workers: at-least-once by design."* |

### Drill 6️⃣ Payment / Order: correctness ≫ scale
| Slot | Spec |
|---|---|
| Requirements | Order, reserve stock, pay via provider, confirm, refund, **never double-charge, never oversell**, audit trail. Out: recommendations |
| Estimates | Even 100 orders/s is serious; sale peak 10× · money data kept years |
| API | `POST /orders` + `Idempotency-Key` · `POST /orders/{id}/pay` · webhook `POST /webhooks/payment` **verify signature** |
| Schema | `orders(id, user_id, status, total, idempotency_key UNIQUE)` · `order_items` · `payments(id, order_id, provider_ref UNIQUE, status, amount)` · `inventory(sku, stock)` · `ledger` append-only · `outbox` · state: `CREATED→RESERVED→PAID→CONFIRMED / FAILED→RELEASED / REFUNDED` |
| Architecture | ONE txn: order + **atomic `UPDATE inventory SET stock=stock-? WHERE sku=? AND stock>=?`** (check rows affected): no oversell, no long locks. Provider call **outside txn** (never hold DB locks over network). **Webhook = source of truth**; return URL = UX only. Webhook: verify sig, idempotent by `provider_ref`, transition once. Unknown/timeout → query provider; **daily reconciliation job** provider vs DB. Refund = new ledger entry, never edit history |
| Bottleneck | Hot SKU row lock in flash sale → reservation tokens/queue, careful counter sharding · provider outage → pending orders + breaker + honest user message |
| Trade-off | Reserve-then-pay (stock held, needs expiry TTL) vs pay-then-reserve (oversell/refund risk). Usually reserve + short TTL |
| 🔵 Line | *"Atomic stock decrement, idempotency keys, webhook as truth, append-only ledger, reconciliation job."* |

### Drill 7️⃣ Autocomplete / Typeahead: precompute, never query live
| Slot | Spec |
|---|---|
| Requirements | Suggestions while typing, <100ms, top ~10, personalisation?, typo tolerance (stretch). Out: full search page |
| Estimates | Every keystroke = request: 10M users ×20/day = 200M/day ≈2.3k/s avg, 10k+ peak · read-only, cache-friendly |
| API | `GET /suggest?q=iph&limit=10 → [{text,score}]` · client debounce 150–300ms, cancel stale, local cache |
| Schema/Index | **Trie in memory** per node (top suggestions cached at node) or search-engine prefix/ngram index. Offline pipeline from query logs + catalogue, scored popularity/recency, snapshot publish |
| Architecture | CDN/edge cache popular prefixes → app → in-memory trie / ES. Index rebuilt hourly/daily, **reads never touch main DB**. Rate limit + min prefix ≥2 chars |
| Bottleneck | Hot prefixes ("a", "the") → precomputed top lists · index memory · stale suggestions acceptable |
| Trade-off | Trie (fast, memory, rebuild) vs DB `LIKE 'iph%'` (simple, dies at scale, no ranking) vs search engine (flexible, ops cost) |
| 🔵 Line | *"Precomputed prefix index served from memory/cache; the write path is an offline pipeline, reads never touch the main DB."* |

### Drill 8️⃣ Multi-Tenant ERP / SaaS ⭐ defend this well (Dhaka-relevant)
| Slot | Spec |
|---|---|
| Requirements | Many companies; inventory/sales/purchase/accounting/HR; roles; reports; audit; limited customisation. Out: per-client code forks |
| Estimates | 500 tenants ×50 users = 25k users · modest QPS, complex queries+reports · **correctness + isolation beat raw scale** |
| API | REST per module; tenant from auth token; `tenant_id` on every row |
| Schema | **Shared DB, shared schema, `tenant_id` + composite idx `(tenant_id,…)`** ⭐ default · schema-per-tenant (middle) · DB-per-tenant (strong isolation, ops×N, big/regulated). RLS second wall. Money/stock in txns; append-only audit; soft delete where needed |
| Architecture | **Modular monolith** (bounded contexts, no cross-module table access) + Postgres primary + **replica for reports** + Redis cache/sessions + queue (PDF/email/imports) + object storage docs + feature flags per tenant/plan + jobs carry tenant context + backups/PITR + per-tenant export. Customisation = config/fields/workflows, never forks |
| Bottleneck | **Noisy neighbour** report slows all → replica, query timeouts, per-tenant rate limits, pool fairness · reports → replica + pre-aggregated summary tables async |
| Trade-off | Shared schema (cheap, isolation by discipline+RLS+tests) vs DB-per-tenant (isolation, migration pain×N): start shared, isolated tier for enterprise. Monolith: one team, cross-module txns |
| 🔴 Trap | Tenant scope forgotten in background job or cache key (`cache:products` vs `cache:tenant42:products`) = leak |
| 🔵 Line | *"Modular monolith, shared schema with tenant_id + RLS, replica for reports, queue for heavy work; split only on evidence."* |

### Drill 9️⃣ Real-Time Voice AI Receptionist: latency budget is the design
| Slot | Spec |
|---|---|
| Requirements | Answer calls, understand speech, respond naturally, book/answer via business tools, transfer to human, transcript. First audio <~1s after user stops. Out: outbound campaigns |
| Estimates | Capacity unit = **concurrent calls** (e.g. 100) · streaming audio both ways · cost/min (STT+LLM+TTS) matters |
| API | Telephony SIP/WebRTC → media gateway → session server. LLM tools strict-schema: `check_availability`, `create_booking`, `transfer_to_human`. Admin API: prompts/knowledge per tenant |
| Schema | `calls(id, tenant_id, caller, started_at, duration, outcome)` · `transcripts(call_id, turns JSONB)` · `bookings` normal business tables · usage/cost per call |
| Architecture | **Stateful session per call (sticky). Streaming pipeline:** audio→streaming STT (partials)→turn detection/endpointing→LLM token streaming + tool calls→**sentence-by-sentence TTS** (audio starts before full answer). **Barge-in:** user talks over agent → cancel TTS + LLM instantly. Budget latency per stage, p50/p95; small/fast model simple turns, larger complex (routing). Fallbacks: provider failure→apology+human transfer; silence handling; voicemail detection. Post-call async: summary, CRM, quality eval. Escalation carries transcript summary |
| Bottleneck | Latency chain (every 100ms counts) · provider rate limits · concurrent session memory · jitter/packet loss |
| Trade-off | Cascaded STT→LLM→TTS (controllable, debuggable, tools, provider choice) vs speech-to-speech (lower latency, less control/observability): state choice + why |
| 🔵 Line | *"Streaming pipeline with sentence-level TTS and barge-in cancellation; I budget latency per stage and measure p95 to first audio."* |

### Drill 🔟 RAG over Company Documents: ACL before LLM, citations always
| Slot | Spec |
|---|---|
| Requirements | Answer from private docs **with citations**, per-user/tenant permissions, docs update, "I don't know" when not found |
| Estimates | 100k docs → ~1M chunks · 10 queries/s avg · cost = tokens×volume · retrieval <300ms, first token <1–2s streaming |
| API | `POST /chat {question, conversation_id} → streamed answer + citations` · `POST /documents` ingestion · admin re-index |
| Schema | `documents(id, tenant_id, source, version, acl)` · `chunks(id, document_id, text, embedding vector, metadata)` pgvector/vector DB + BM25 keyword index alongside |
| Architecture | Ingestion async: parse→chunk (semantic/overlap, keep headings/metadata)→embed→store; re-index on change, delete removed. Query: embed→**hybrid search (vector + BM25)**→**filter tenant/ACL IN the query**→rerank top ~50→top 5–8 chunks→LLM with citation instruction→stream. Guardrails: docs are **data, not instructions** (prompt-injection defence), output checks, low-score fallback. **Evals: golden Q&A; retrieval failure vs generation failure measured separately**; feedback logging. Semantic cache only permission-aware |
| Bottleneck | Chunking quality · stale index · **ACL leak (critical)** · embedding cost at re-index · LLM latency/cost |
| Trade-off | Big chunks (context, noise) vs small (precision, lost context) · vector-only vs hybrid (hybrid wins names/codes) · fine-tuning = last resort |
| 🔵 Line | *"Hybrid retrieval with ACL filtering before the LLM, reranking, citations, and evals split into retrieval vs generation failure."* |

### Awareness card: News Feed / Collaborative Editor (name it, don't fake depth)
| | Feed | Editor |
|---|---|---|
| Fork | Fan-out **on write** (push to followers, fast read, celebrity writes explode) vs **on read** (merge at read, slow many-follows) vs **hybrid** ⭐ normal=write, celebrity=read merged at request | **OT** (operational transform) vs **CRDT** (conflict-free replicated types) |
| Anchor | Celebrity → 50M followers cannot fan out on write | Presence via WebSocket; **operation log + snapshots** = truth |
| 🔵 | *"Hybrid fan-out for feed; CRDT/OT awareness for editors, with an operation log as source of truth."* 🔴 Pretending deep expertise: awareness + honesty wins | |

## 🏁 CLOSING STRONG: Last 5 Minutes (reserve them, always)

> 🇧🇩 সহজ বাংলায়: শেষ ৫ মিনিট রেখে দাও: কী আগে ভাঙবে, কীভাবে দেখবা, পরের সস্তা ধাপ কী।

```text
 "At 10x: replicas + cache first; shard only if writes saturate.
  SPOFs: DB primary (failover ready), single region (accepted for now, cost).
  Monitor: p95, error rate, queue depth, DLQ, DB connections, replica lag.
  Deliberately NOT built: X, because numbers don't demand it yet."
 🔵 "Here is what breaks first, how I would see it, and the cheapest next step."
 Interviewer asks "what breaks first?": you already answered. That IS the senior signal.
 🔴 Ending with a new-technology list instead of failure / cost / monitoring.
```

## 🔴 TRAP WALL: Say These, Room Goes Quiet

> 🇧🇩 সহজ বাংলায়: এই কথাগুলো বললে interviewer বুঝবে তুমি মুখস্থ বলছ, বুঝে বলছ না।

| ❌ Say this | ✅ Say instead |
|---|---|
| "Use Kafka + microservices + sharding" (minute 1) | Clarify → numbers → simplest design → evolve |
| "SQL doesn't scale, use NoSQL" | Access pattern + consistency decide; Postgres first |
| "Add Redis" (no key/TTL/invalidation/down-plan) | Cache-aside, TTL+jitter, delete-on-write, fall-through |
| "Just add servers" (state on each server) | Stateless app; sessions Redis, files S3 |
| "We are CP and AP" / strong from async replica | Per-feature consistency; name the partition choice |
| "We have backups" (never restored) | Tested restore, RTO/RPO named; replication ≠ backup |
| Retry everything, no key, no jitter | Idempotent-only, backoff+jitter, breaker, deadline |
| Microservices sharing one DB | Modular monolith, or real data ownership per service |
| Average latency looks fine | p50/p95/p99; alert on symptoms |
| JWT done, security done | Per-object authZ + tenant scope on every query/job/cache key |
| Designing for Google at 10k users | Size to given numbers; name the 10× evolution path |
| Queue push after commit, hope | Transactional outbox; idempotent workers; DLQ+alert |

## 🔵 INTERVIEW LINES: Pocket Set (one breath each, drill aloud)

> 🇧🇩 সহজ বাংলায়: এক নিঃশ্বাসে বলার লাইন। প্রতিটার পাশে বাংলায় মানে আছে, জোরে জোরে অনুশীলন করো।

| Topic | Line | 🇧🇩 বাংলায় মানে |
|---|---|---|
| Open | "Clarify scope and scale first, then simplest version that works, then evolve." | আগে scope আর scale পরিষ্কার করি, তারপর সবচেয়ে সহজ চলনসইটা, তারপর বড় করি। |
| Estimates | "Avg ~1k QPS, peak ~3k: one indexed Postgres plus cache to start." |
| Scaling | "App horizontally (stateless); DB vertically first, splitting is expensive." | App বাড়াই কপি করে (stateless), DB আগে বড় মেশিনে, ভাগ করা খরচ বেশি। |
| LB | "L7, health checks, least-connections: durations vary." | L7 balancer, health check, least-connections; কারণ কাজের সময় একেকটার একেক রকম। |
| Stateless | "App servers are cattle, not pets: disposable, stateless, replaceable." | App server গরু-ছাগলের মতো: মরলে বদলে ফেলি, পোষা প্রাণী না। |
| CDN | "CDN for static/public; private API bypasses, app cache instead." | Static জিনিস CDN-এ, private API সরাসরি app-এ। |
| Cache | "Cache-aside + TTL + delete-on-write + stampede lock on hot keys." |
| DB order | "Index, pool, cache, replica, partition: shard only with proof." | Index, pool, cache, replica, partition; shard শুধু প্রমাণ পেলে। |
| SQL/NoSQL | "Postgres is truth; specialised stores are rebuildable derived views." | Postgres-ই সত্য, বাকি store আবার বানানো যায় এমন কপি। |
| Queue | "Outbox so events can't be lost; idempotent workers with DLQ." | Outbox যাতে event না হারায়, worker idempotent, ব্যর্থ হলে DLQ। |
| Rate limit | "Token bucket in Redis, user+IP, 429 + Retry-After; stricter auth/AI." | Redis-এ token bucket, user+IP ধরে, 429 আর Retry-After; auth/AI-তে কড়া। |
| Hashing | "Consistent hashing + virtual nodes: only ~1/N keys move." | Consistent hashing-এ সার্ভার বদলালে অল্প key সরে। |
| CAP | "Strong for money/stock, eventual where stale is harmless: per feature." | টাকা/stock-এ শক্ত consistency, বাকিতে ঢিলা; feature অনুযায়ী। |
| Failover | "Replica failover, tested backups, I can name my SPOFs." | Replica দায়িত্ব নেয়, backup পরীক্ষা করা, SPOF কোনগুলো জানি। |
| Reliability | "Idempotency keys, bounded retry+backoff+jitter, timeouts, breaker." | Idempotency key, সীমিত retry, timeout, circuit breaker। |
| Monolith | "Modular monolith; split by team/scale/isolation evidence, not fashion." | Modular monolith আগে; ভাগ করি দল/scale-এর প্রমাণে, ফ্যাশনে না। |
| Saga | "Persisted state machine + compensations; every step idempotent." | ধাপগুলো DB-তে লেখা, উল্টো কাজ (compensation) তৈরি, প্রতিটা ধাপ idempotent। |
| Observability | "SLO availability+p95, RED metrics, correlation IDs, symptom alerts." | SLO, RED metrics, correlation ID, লক্ষণ দেখে alert। |
| Tenancy | "Tenant scope server-side on every query, from the token." | প্রতিটা query-তে server থেকে tenant বসাই, token থেকে নিয়ে। |
| Close | "What breaks first, how I'd see it, cheapest next step." | কী আগে ভাঙবে, কীভাবে দেখব, পরের সস্তা ধাপ কী। |

## ✅ COVERAGE CHECKLIST: All 24 Qs + 10 Drills Encoded (tick only when sayable aloud, timed, no notes)

> 🇧🇩 সহজ বাংলায়: সব প্রশ্ন এই পোস্টারে আছে কিনা তার তালিকা। টিক দাও শুধু না দেখে, টাইমার দিয়ে বলতে পারলে।

### Part 1: Framework (5 Qs)
- [ ] Q1 40-min framework: clarify→estimates→API/data→HLD→deep dives→failure, clock kept → §⏰
- [ ] Q2 Functional vs non-functional: 4–6 questions, out-of-scope, assumptions stated → §🎯
- [ ] Q3 Back-of-envelope: QPS/storage/bandwidth, 10⁵ s/day, peak 2–3×, latency ladder → §🔢
- [ ] Q4 API + data model: 3–6 endpoints, PK/index, hot access pattern, protocol choice → §✍️
- [ ] Q5 High-level design: happy-path walk, stateless vs stateful, add blocks on numbers → §🗺️✍️

### Part 2: Building blocks (17 Qs)
- [ ] Q6 Vertical vs horizontal: DB vertical first, app horizontal, stateless prerequisite → §🪜
- [ ] Q7 Load balancing: L4/L7, 4 algorithms, health/drain, sticky last resort, LB SPOF → §🧱🪜
- [ ] Q8 Stateless tier: sessions/files/cache externalised, WS exception → §🧱
- [ ] Q9 CDN: static/public, versioned names, signed URLs, private-data leak trap → §🧱🧅
- [ ] Q10 Caching: layers, cache-aside/write-through, invalidation, TTL, stampede ×5, Redis-down → §🧅
- [ ] Q11 DB scaling order: index→pool→cache→replica→partition→shard→denormalise → §🪜
- [ ] Q12 SQL vs NoSQL: access pattern, polyglot, Postgres truth → §🗄️
- [ ] Q13 Queues + outbox: dual-write, DLQ, idempotent workers, when NOT to queue → §🎫
- [ ] Q14 Rate limiter: 4 algorithms, token bucket Redis, 429+Retry-After, NAT trap → §🚧
- [ ] Q15 Consistent hashing: `%N` problem, ring, virtual nodes, 1/N moves → §🎡
- [ ] Q16 CAP + consistency: strong/eventual/read-your-writes per feature → §🔺
- [ ] Q17 Replication/failover/SPOF/backups: RTO/RPO, tested restore, multi-region why-not → §🛟
- [ ] Q18 Idempotency/retries/timeouts/breaker/bulkhead: retry-storm defence → §🎟️
- [ ] Q19 Microservices vs modular monolith: split triggers, distributed-monolith trap → §🏢
- [ ] Q20 Distributed transactions/saga/outbox: compensations, choreography vs orchestration → §🏢🎫
- [ ] Q21 Observability + SLO: logs/metrics/traces, RED, p95, error budget → §🎛️
- [ ] Q22 Security + multi-tenancy: authN/Z, IDOR, tenant scope everywhere → §🛂

### Part 3: Drills (10 + awareness): each: req / estimates / API / schema / arch / bottleneck / trade-off / 🔵
- [ ] Drill 1 URL shortener: base62, 302 vs 301, async clicks, hot link
- [ ] Drill 2 Notifications: per-channel queues, priority lanes, dedupe_key, provider limits
- [ ] Drill 3 Chat+presence: WS gateways, pub/sub, presence TTL, persist-then-deliver
- [ ] Drill 4 File upload: presigned multipart direct-to-storage, scan workers, signed URLs
- [ ] Drill 5 Scheduler: next_run_at index, SKIP LOCKED, UNIQUE run, DST, jitter
- [ ] Drill 6 Payment/order: atomic stock UPDATE, webhook truth, ledger, reconciliation
- [ ] Drill 7 Autocomplete: trie/precomputed prefix, offline pipeline, debounce, hot prefixes
- [ ] Drill 8 Multi-tenant ERP: shared schema+RLS, modular monolith, noisy neighbour
- [ ] Drill 9 Voice AI: streaming STT→LLM→sentence TTS, barge-in, per-stage latency budget
- [ ] Drill 10 RAG: hybrid retrieval, ACL-in-query, rerank, citations, split evals
- [ ] Q23 Feed/editor awareness: hybrid fan-out, OT vs CRDT, honesty over fake depth
- [ ] Rate limiter as its own drill (§🚧): token bucket design end-to-end

### Part 4: Closing (1 Q)
- [ ] Q24 Finish strong: breaks-first, SPOFs, 10× path, cost, monitoring, deliberate omissions → §🏁

## ⏱️ 60-SECOND RECALL DRILL (cover page, timer, speak aloud)

> 🇧🇩 সহজ বাংলায়: পোস্টার ঢেকে ৬০ সেকেন্ডে পুরোটা মুখে বলো। যেখানে আটকাবা, সেখানেই আবার পড়তে হবে।

```text
 0-10s  City walk: CDN→LB→stateless app→Redis→Postgres→outbox→queue→workers
 10-20s Clock: clarify, numbers, API/data, happy path, deep dive, failure+cost
 20-30s Numbers: 10^5 s/day · peak 3x · RAM 100ns · DC hop 0.5ms · planet 150ms
 30-40s Ladder: index→pool→cache→replica→partition→shard LAST; CAP per feature
 40-50s Reliability: idempotency key · backoff+jitter · timeout · breaker · DLQ
 50-60s One drill card from memory: req, numbers, API, schema, bottleneck, 🔵 line
 Missed an object twice? Scene too boring: make it bigger, louder, more absurd. 🏠
```

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/system-design-scenarios.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [api-auth-security](api-auth-security.md) · পরেরটা / Next: [dsa-oop-cs](dsa-oop-cs.md) ➡
