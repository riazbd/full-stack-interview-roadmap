# System Design — Visual Memory 🏠 Whole City (Dhaka Traffic!)

> Legend: 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 room
> **Mantra: Clarify → Numbers → Simple first → One bottleneck deep → Failure + cost.**
> 🔴 Never open with Kafka / microservices / sharding. That is buying a flyover before counting rickshaws.

## 👁️ ONE GLANCE — The Whole City on One Wall

```text
                         🏠 WHOLE CITY = SYSTEM DESIGN
  ┌────────────────────────────────────────────────────────────────────────┐
  │  PEOPLE ──► PARA DOKAN (CDN) ──► TRAFFIC POLICE (LB) ──► RICKSHAWS     │
  │  (users)     copies near home     spreads traffic        (stateless    │
  │                                                            app servers)│
  │                                        │                    │    │     │
  │                              FRIDGE (Redis cache)   LAND OFFICE  TICKET│
  │                              hot food, fast         (Postgres,   RAIL  │
  │                                                      source of   (queue)│
  │                                                      truth)      │     │
  │                                          photocopy branches   WORKERS │
  │                                          (read replicas)    (async jobs)│
  │                                                                        │
  │  CONTROL ROOM (logs/metrics/traces) watches ALL streets, all the time  │
  └────────────────────────────────────────────────────────────────────────┘
  READ path  = dokan → police → rickshaw → fridge → (miss) land office
  WRITE path = rickshaw → land office FIRST → throw stale fridge food → ticket rail
  GOLDEN RULE: app = disposable rickshaws (stateless) · truth lives in ONE land office
```

🔵 *"Let me clarify scope and scale first, then design the simplest version that works and evolve it."*

## 🗺️ HERO MAP — One Request's Journey Through the City

```mermaid
flowchart LR
    U["Users - people of the city"] --> CDN["CDN - para dokan branches"]
    CDN -->|"static or public: answered here"| U
    CDN -->|"private API: pass through"| LB["Load Balancer - traffic police"]
    LB -->|"health-checked, least-connections"| A1["App server 1 - rickshaw, no luggage"]
    LB --> A2["App server 2 - rickshaw, no luggage"]
    A1 --> R["Redis cache - fridge"]
    A2 --> R
    R -->|"miss: go to source"| DB[("Postgres - land office, source of truth")]
    DB --> REP[("Read replicas - photocopy branches")]
    A1 -->|"slow work: email, PDF, AI"| Q["Queue - ticket rail"]
    Q --> W["Workers - back-room staff"]
    W --> EXT["Providers - SMS, payment, AI APIs"]
    A1 -.->|"every street watched"| OBS["Observability - control room CCTV"]
    DB -.-> OBS
    Q -.-> OBS
```

🟣 Read the map as a story: *near copy first (dokan), police spreads load, rickshaws carry nothing of their own, fridge before bazaar, land office is truth, slow errands go on the ticket rail, CCTV watches everything.*

## ⏰ THE 45-MINUTE INTERVIEW CLOCK (never freeze, never skip step 1)

```text
                        12
                  . - - - - - .
               /   ① CLARIFY    \        ① 0–5    Requirements + OUT of scope
              |    5 min          |      ② 5–10   Non-functionals + ESTIMATES
              |                   |      ③ 10–15  API + data model (access pattern!)
               \  ⑥ FAILURE 5   /       ④ 15–25  HLD happy path, narrate one request
                  ' - - - - - '          ⑤ 25–40  DEEP DIVE: 2–3 bottlenecks only
            ⑤ DEEP 15 · ④ DRAW 10       ⑥ 40–45  Bottlenecks · SPOF · evolution · cost
            ③ API 5 · ② NUMBERS 5
  🔴 Clock dies in deep dive = no failure story = junior signal. Reserve last 5. Always.
  🟡 25-min round? Shrink every slice, delete NONE. Requirements + numbers are sacred.
```

🔢 **Clock hook: `5-5-5-10-15-5`** — three small 5s, draw 10, dive 15, land 5.
🔢 **Order hook: `C-N-A-D-D-F`** = *Clarify, Numbers, API, Draw, Dive, Fail* — "City Needs A Detailed Drainage Fix."

| Ask in minute 1–5 | Why it changes the city |
|---|---|
| Users? DAU? Regions? | 10k users = one road. 100M = flyovers. |
| Read : write ratio? | 100:1 → fridge + dokan. 1:1 → land office is the battle. |
| Latency target (p95)? | <100ms forces cache/CDN; 1s allows simple DB. |
| Consistency? | Money/stock = strict. Feed/likes = stale is fine. |
| Availability? Data loss OK? | 99.9 vs 99.99 = 10× the engineering cost. |
| Out of scope — say it aloud | "Analytics + admin are out today." Scope = seniority. |

🔵 *"Functionally X; non-functionally I assume read-heavy, p95 under 200ms, strong consistency only for money and stock."*
🔴 Listing non-functionals you never use again. Every requirement must *cause* a box on the board.

## 🔢 ESTIMATION — Powers of 10, Nothing Else

```text
  1 DAY ≈ 100,000 seconds  ←  the only constant. Tattoo it. (86,400 rounded up)
  ┌──────────────────┬───────────────┬──────────────────────────────────┐
  │ requests / day   │  avg QPS      │  picture                         │
  ├──────────────────┼───────────────┼──────────────────────────────────┤
  │ 1 million        │  ~10 QPS      │  one cha stall, one server       │
  │ 10 million       │  ~100 QPS     │  busy para, still ONE Postgres   │
  │ 100 million      │  ~1,000 QPS   │  main road: cache + replicas     │
  │ 1 billion        │  ~10,000 QPS  │  highway: serious engineering    │
  └──────────────────┴───────────────┴──────────────────────────────────┘
  PEAK = 2–3× average (Eid sale / match day = 10×). Size for peak, pay for average.
  STORAGE  = items/day × size × days        10M × 500B = 5 GB/day ≈ 1.8 TB/year
  BANDWIDTH= QPS × response size            10k QPS × 10 KB = 100 MB/s out
  SIZE LADDER ×1000:  B → KB → MB → GB → TB → PB   (row≈500B · photo≈2MB · video≈GBs)
  NINES: 99.9% = ~9 hrs down/yr · 99.99% = ~1 hr/yr · 99.999% = ~5 min/yr
```

🟣 Estimation = counting rickshaws at the intersection before proposing a flyover.
🔵 *"Average ~1k QPS, peak ~3k, so one well-indexed Postgres plus cache is enough to start."*
🔴 Average-only maths (peak kills you) · 5+ minutes of arithmetic (round, say "roughly", move).

## 🪜 THE SCALING LADDER — Climb in Order, Never Teleport

```text
                                        ┌─────────────────────────────┐
                                        │ ⑦ SHARD moholla by moholla  │ ← last resort!
                                   ┌────┴─────────────────────────────┤
                                   │ ⑥ PARTITION split table by date  │
                              ┌────┴──────────────────────────────────┤
                              │ ⑤ READ REPLICA photocopy branches     │
                         ┌────┴───────────────────────────────────────┤
                         │ ④ CACHE fridge in front of land office     │
                    ┌────┴────────────────────────────────────────────┤
                    │ ③ CONNECTION POOL one gatekeeper, few doors   │
               ┌────┴─────────────────────────────────────────────────┤
               │ ② INDEX + FIX QUERIES  (EXPLAIN, kill N+1)           │
          ┌────┴──────────────────────────────────────────────────────┤
          │ ① VERTICAL bigger machine · stateless app · more rickshaws│
          └───────────────────────────────────────────────────────────┘
   🔢 Hook: "I Pay Cash, Really Pay Slowly" = Index·Pool·Cache·Replica·Partition·Shard
   🔴 Jumping to ⑦ = senior-level failure. Most cities die at ②: missing index, N+1.
```

| Step | 🟣 City picture | 🟢 Use when | 🟡 Careful |
|---|---|---|---|
| Vertical | Bigger bus | DB first; zero code change | Ceiling + SPOF |
| Horizontal app | More rickshaws | App is stateless | Sessions/files must leave the rickshaw |
| Load balancer | Traffic police | 2+ app servers | Police itself needs a partner (managed LB) |
| Stateless tier | Rickshaw, no luggage | Always for web APIs | WebSocket/voice = passenger glued to seat |
| CDN | Para dokan branches | Static + public read-heavy | 🔴 Private page cached = leak to neighbour |
| Cache | Fridge vs bazaar | Hot, read-heavy, stale-OK | Invalidation + stampede (below) |
| Read replica | Photocopy branch | Reads saturate primary | Lag = yesterday's photocopy |
| Partition | One almirah, date drawers | Huge table, date/tenant access | Still one machine |
| Shard | Divide city into mohollas | One machine truly cannot hold it | Cross-moholla join = nightmare |
| Queue | Ticket rail | Slow/unreliable side work | Workers must be idempotent + DLQ |
| NoSQL store | Specialist shop | One access pattern, huge scale | 🔴 Joins-in-app-code = wrong shop |

🔵 *"Scale the app horizontally because it is stateless; scale the DB vertically first because splitting it is expensive."*
🔵 *"Postgres is my source of truth; specialised stores are derived views I can rebuild."*

## 🧅 CACHE ONION — Every Layer Is a Shorter Trip

```text
        ╭──────────────────────────────────────────────╮
       ╱   ① BROWSER cache — food already on your plate  ╲
      │    ╭────────────────────────────────────────╮    │
      │   ╱  ② CDN edge — para dokan on your street    ╲   │
      │  │   ╭────────────────────────────────────╮    │  │
      │  │  ╱  ③ REDIS — fridge in the kitchen        ╲   │  │
      │  │ │   ╭──────────────────────────────╮      │  │  │
      │  │ │  │ ④ DB BUFFER — cook's memory    │      │  │  │
      │  │ │  │        ╭────────────╮          │      │  │  │
      │  │ │  │        │ ⑤ DISK 🐌  │ bazaar    │      │  │  │
      │  │ │  │        ╰────────────╯  trip      │      │  │  │
      │  │ │  ╰──────────────────────────────╯      │  │  │
      │  │  ╰────────────────────────────────────╯    │  │
      │  ╰────────────────────────────────────────╯    │
       ╲   HIT = stop here, go home. MISS = walk inward. ╱
        ╰──────────────────────────────────────────────╯
   CACHE-ASIDE (default): check fridge → miss → bazaar (DB) → put in fridge → serve
   WRITE: update land office FIRST → DELETE fridge key (never update-in-place races)
   TTL = expiry date on the packet. Safety net, always set one.
```

**🔴 STAMPEDE (thundering herd):** fridge food expires at Eid rush → 1,000 people sprint to the bazaar together → DB falls.
🟢 Fixes: **lock** (one person goes, rest wait/serve stale) · **TTL jitter ±10%** (packets expire at different times) · **pre-warm** hot keys · **stale-while-revalidate** (serve old, refresh behind curtain).
🟡 *"What if Redis dies?"* → fall through to DB + rate-limit. Have this answer ready.
🔴 "Add Redis" with no key design, no TTL, no invalidation = memorised, not understood.
🔵 *"Cache-aside with TTL plus delete-on-write, and a lock against stampede on hot keys."*

## 🔺 CAP TRIANGLE — Pick Two, the Third Is the Price

```text
                        C
                   CONSISTENCY
                  everyone sees
                   the same truth
                      /\
                     /  \
                    / 🔴  \     ← during a PARTITION (bridge cut,
                   /  ALL   \      mohollas cannot talk) you MUST
                  /  THREE   \     drop C or A. P is not optional;
                 /  = LIE     \    networks WILL cut.
                /______________\
          A                      P
      AVAILABILITY          PARTITION
      always answer         TOLERANCE
      (may be stale)        (survive the cut)
   CP: refuse rather than lie  → money · stock · seat booking · ledger
   AP: answer, converge later  → feed · likes · view counts · presence
   Read-your-writes: YOU see your own edit (read primary for a few seconds)
```

🟣 Bridge cut between mohollas: either stop all rickshaws (CP, correct but stuck) or let each side run on its own noticeboard and reconcile later (AP, moving but inconsistent).
🟡 Single-DB system? CAP is mostly irrelevant — **say so**, that honesty is senior.
🔴 "We are CP and AP" · claiming strong consistency from an async replica.
🔵 *"Strong where money or stock is involved, eventual where stale is harmless — I choose per feature."*

## 🟣 METAPHOR BANK — Every Concept Has a Street Address

| Concept | 🟣 City metaphor | The accurate part |
|---|---|---|
| Load balancer | Traffic police at intersection | Spreads, health-checks, drains for deploys |
| L4 vs L7 LB | Police sees number plate vs reads delivery note | IP/port vs URL/header/cookie routing |
| Round-robin / least-conn | Take turns / shortest queue | Equal servers / long requests (voice, WS) |
| Sticky session | Same rickshaw every trip | 🔴 Breaks balance + failover; last resort |
| CDN | Para dokan branches | Copy near user; origin sees ~5% |
| Cache | Fridge vs bazaar trip | Fast copy; stale risk; TTL = expiry |
| Cache stampede | Eid rush when fridge empties | Lock + jitter + pre-warm |
| DB primary | Land registry office | One source of truth for writes |
| Read replica | Photocopy branch office | Read scale; lag = old photocopy |
| Sharding | Dividing city into mohollas | Each moholla own office; cross-joins hurt |
| Partitioning | Date drawers in one almirah | Same machine, organised shelves |
| Consistent hashing | Ring road, exits added gently | Add server → only ~1/N keys move |
| `hash % N` | Renumbering every house | 🔴 Nearly all keys move → cold cache |
| Queue | Ticket rail at counter | Producer pins ticket; worker takes later |
| DLQ | Lost-and-found shelf + alarm | Failed jobs parked, alerted, never dropped |
| Outbox | Notebook written in same ink as ledger | Event + business change in ONE transaction |
| Worker | Back-room staff | Async, idempotent, retry with backoff |
| Rate limiter | Bouncer with token bucket | Burst allowed, steady refill; 429 + Retry-After |
| Idempotency key | Duplicate-stamp on the ticket | Retry returns original result, no double charge |
| Circuit breaker | Electric fuse | Failing dependency → fail fast, probe later |
| Retry + jitter | Crowd re-entering at random gaps | 🔴 Same-second retries = stampede on the sick |
| Timeout | "Wait 2s, then walk away" | Every external call, no exceptions |
| Saga | Relay race with undo runners | Steps + compensations; state machine saved |
| Modular monolith | One building, locked flats | Modules own tables; one deploy, real transactions |
| Microservices | Separate buildings, own gates | Team/scale independence; network pain |
| Distributed monolith | Separate buildings, ONE shared almirah | 🔴 All costs, no benefits |
| API gateway | Embassy gate | Auth, rate limit, routing at the border |
| Tenant isolation | Locked flats, key from your ID card | tenant_id from token, never from client |
| IDOR | Trying neighbour's flat number | 🔴 Check ownership on EVERY object |
| WebSocket | Open phone line | Two-way, stateful, sticky routing |
| SSE / polling | Radio broadcast / asking repeatedly | One-way push / simple but chatty |
| Presence | "Online" light with 60s timer | Redis key + heartbeat TTL |
| Fan-out on write/read | Photocopy for all vs read noticeboard | Celebrity = read-side merge (hybrid) |
| Presigned upload | Direct delivery to warehouse | Bytes never pass through app servers |
| Observability | Control room: CCTV + meters + tracing one rickshaw | Logs · metrics (RED) · traces |
| SLO / error budget | City promise + allowed bad days | 99.9% + p95 target; budget spent = fix first |
| Backup vs replication | Fireproof vault copy vs photocopier | 🔴 Replication copies your mistakes too |
| RTO / RPO | How fast reopen / how much paper lost | Drives failover + backup cost |
| SPOF | The one bridge | Name them all: LB, DB, Redis, queue, region |
| SQL vs NoSQL | Land office vs specialist shop | Access pattern decides, not fashion |
| Search index | Library catalogue card box | Derived view, rebuildable from truth |
| Object storage | Warehouse for big boxes | Files live here, DB keeps the label only |

## ⚙️ RELIABILITY TOOLKIT — When Streets Flood

```text
  DUAL-WRITE TRAP:  save order ✓ ──✗ queue publish fails ──► email lost forever
  OUTBOX FIX:       [ order + outbox row ] ONE transaction ──► relay ──► queue ✓
  RETRY STORM:      service sick ──► everyone retries same second ──► service dead
  FIX:              backoff 1s·2s·4s + JITTER (random) + circuit breaker (fuse)
  DOUBLE CHARGE:    payment timeout, client retries ──► charged twice 🔴
  FIX:              Idempotency-Key uuid stored with result ──► replay = same answer
  OVERSELL:         check stock, then decrement (race window!) 🔴
  FIX:              UPDATE ... SET stock=stock-1 WHERE stock>=1  (atomic, check rows)
```

🟢 Queue: email/SMS/PDF/webhook/AI jobs. 🔴 Not for answers the user needs *in this response*.
🟢 Rate limit: auth, OTP, password reset, public API, AI endpoints — per user **and** per IP.
🟡 Shared NAT (office/university): IP-only limit blocks innocent crowds. Combine IP + account.
🔵 *"Transactional outbox so the event cannot be lost between commit and publish; workers idempotent with a DLQ."*
🔵 *"Idempotency keys, bounded retries with backoff and jitter, timeouts everywhere, breaker around third parties."*
🔵 *"Token bucket in Redis, per user and per IP, 429 with Retry-After."*

## 🏙️ THE 10 DRILLS — City Postcards (shape of each answer)

| Drill | 🔢 Scale hook | 🟣 City shape | The one hard part |
|---|---|---|---|
| URL shortener | 100:1 read, 30k peak QPS | Dokan + fridge, point lookup | base62 of unique ID; 302 vs 301; async clicks |
| Notifications | 50M/day, bursts 5k/s | Ticket rail **per channel** + priority lane | Dedupe key; OTP never queues behind marketing |
| Chat + presence | 1M open phone lines | Stateful gateways + pub/sub routing | Connections, not QPS; presence = Redis TTL |
| File upload | 2 TB/day | Direct-to-warehouse presigned multipart | App never touches bytes; scan async |
| Job scheduler | Midnight thundering herd | Indexed `next_run_at` + SKIP LOCKED claim | Unique (schedule, time); at-least-once + idempotent |
| Payment / order | 100/s but correctness > scale | Atomic stock + webhook is truth | Idempotency, ledger append-only, reconcile daily |
| Autocomplete | Every keystroke = request | Precomputed trie in memory / edge | Offline pipeline writes; reads never hit DB |
| Multi-tenant ERP | 500 tenants, modest QPS | One building, locked flats, replica for reports | tenant_id + RLS everywhere, incl. cache keys + jobs |
| Voice AI receptionist | Concurrent calls = capacity | Streaming STT→LLM→TTS, sentence by sentence | Latency budget per stage; barge-in cancels |
| RAG over docs | 1M chunks, 10 QPS | Hybrid search (vector + keyword) + rerank | ACL filter **before** LLM; citations; evals |

🔢 URL hook: 7 chars base62 = 62⁷ ≈ **3.5 trillion** codes. 🔢 Chat hook: persist-then-deliver.
🔴 ERP trap: cache key `products` instead of `tenant42:products` = cross-tenant leak.
🔵 *"Modular monolith, shared schema with tenant_id + RLS, replica for reports, queue for heavy work; split only on evidence."*
🔵 *"Hybrid retrieval with ACL filtering before the LLM, reranking, citations, evals split retrieval vs generation."*

## 🔴 TRAP WALL — Say These and the Room Goes Quiet

- 🔴 Designing for Google scale when given 10k users. Over-engineering = senior failure.
- 🔴 Microservices as 10 boxes with no data ownership per box.
- 🔴 "Just add servers" while sessions/files live on each server.
- 🔴 Sharding/NoSQL because "SQL doesn't scale" — Postgres outruns most products.
- 🔴 Fire-and-forget queue push after commit, no outbox. Job retrying forever, no DLQ.
- 🔴 In-memory rate limiter per server (real limit = limit × servers).
- 🔴 Naming consistent hashing without the `% N` problem it solves.
- 🔴 "We have backups" — never tested. Replication called a backup.
- 🔴 Average latency (hides pain) — always p50/p95/p99. Logging passwords/tokens.
- 🔴 JWT mentioned, authorisation forgotten. Frontend hiding a button ≠ security.
- 🔴 Holding DB locks while calling payment provider over network.
- 🔴 Ending with a technology list instead of failure + cost + monitoring.

## 🔵 INTERVIEW LINES — Pocket Set (one breath each)

- 🔵 *"Start simple: stateless app behind LB, Postgres truth, Redis only for hot reads."*
- 🔵 *"I scale the DB in order: index, pool, cache, replica, partition — sharding only with proof."*
- 🔵 *"App servers are cattle, not pets: disposable, stateless, replaceable."*
- 🔵 *"CDN for static/public; private API bypasses it, app cache instead."*
- 🔵 *"Consistent hashing with virtual nodes — scaling moves only a small fraction of keys."*
- 🔵 *"Managed primary, replica failover, tested backups — and I can name my remaining SPOFs."*
- 🔵 *"Saga with persisted state machine and compensations; every step idempotent."*
- 🔵 *"SLOs on availability and p95, RED metrics, correlation IDs, alerts on symptoms."*
- 🔵 *"Tenant scoping enforced server-side on every query, derived from the token."*
- 🔵 *"Here is what breaks first, how I would see it, and the cheapest next step."* ← closing line

## ⏱️ 60-SECOND RECALL DRILL (cover page, speak aloud, timer on)

```text
  0–10s  CLOCK:      5-5-5-10-15-5 · Clarify→Numbers→API→Draw→Dive→Fail
 10–20s  NUMBERS:    1 day≈100k sec · 100M/day≈1k QPS · peak 2–3× · storage formula
 20–30s  CITY MAP:   dokan(CDN)→police(LB)→rickshaws(stateless)→fridge(Redis)→land office(DB)
                     slow work→ticket rail(queue)→workers · CCTV(observability) everywhere
 30–40s  LADDER:     Index·Pool·Cache·Replica·Partition·Shard ("I Pay Cash, Really Pay Slowly")
 40–50s  HARD PARTS: stampede lock+jitter · CAP per feature · outbox · idempotency · breaker
 50–60s  CLOSE:      what breaks first · SPOFs named · monitor p95/errors/queue · cheapest next step
  ✅ Pass = no pauses, metaphors named, one 🔵 line per block. Repeat daily until boring.
```
