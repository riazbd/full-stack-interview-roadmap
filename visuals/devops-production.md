# 🔧 DevOps & Production — Visual Memory
## 🏠 Room: The Building Caretaker's Room

> 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 room
> Palace: SQL=Kitchen · Schema=Land Registry · Laravel=Restaurant Brigade · Node=Cha Stall · React=Theatre Stage · API/Auth=Embassy Gate · System Design=Whole City · DSA=Toolbox Room · **DevOps=Building Caretaker Room** · AI=Library · Real Scenarios=Emergency Room · Behavioral=Tea Adda
> Walk the room clockwise: **door (Nginx) → tiffin boxes (Docker) → assembly line (CI/CD) → fuse box (Linux) → diary+health chart (observability) → fire drill (incident) → safe (backup) → pocket notebook (Redis) → water pipes (pool/scale)**. That walk IS the syllabus.

---

## 👁️ ONE GLANCE — see this, remember everything

```
                 🏢 YOUR BUILDING (production)
   visitor ──▶ 🚪 DOOR Nginx/TLS ──▶ 🍱 TIFFIN BOXES containers (stateless, disposable)
                    │                        │              │
                    │                 📓 pocket notebook  🗄️ vault Postgres
                    │                    Redis            (source of truth)
   🔨 assembly line CI/CD ships ONE sealed box:  build once → test → staging → prod
   📔 diary=logs  ❤️ health chart=metrics  🧵 thread=traces   🚨 alarm=alerts (symptoms!)
   🔥 fire?  MITIGATE first (rollback/flag-off) → talk → diagnose → postmortem
   🛟 safe copy OFFSITE + restore DRILLED        📈 scale: fix query→cache→pool→bigger→replica→more boxes
   🔑 secrets in manager, never in box/git        ♻️ rollback = yesterday's sealed box (git-SHA tag)
```
**One breath:** *Sealed box, shipped by assembly line, watched by diary+chart, rescued by rollback, state in vault/notebook — never in the box.*

---

## 🗺️ HERO MAP — the caretaker's whole job

```mermaid
flowchart LR
    DEV["👨‍💻 commit"] --> CI["🔨 CI: lint · typecheck · tests"]
    CI --> IMG["🍱 image tagged git-SHA<br/>build ONCE"]
    IMG --> STG["🧪 staging: same image<br/>migrate + smoke test"]
    STG --> GATE{"🚦 approval /<br/>canary 1-5%"}
    GATE --> PROD["🏢 prod: rolling replace<br/>readiness gate"]
    PROD --> NGINX["🚪 Nginx: TLS · static<br/>rate-limit · balance"]
    NGINX --> APP["🍱 app containers<br/>stateless · non-root"]
    APP --> REDIS["📓 Redis: cache · session<br/>queue · lock · limit"]
    APP --> PG["🗄️ Postgres via pool<br/>source of truth"]
    APP --> OBS["📔 logs · ❤️ metrics · 🧵 traces<br/>one request-ID"]
    OBS --> ALERT["🚨 alert on symptoms<br/>+ runbook link"]
    ALERT --> INC["🔥 mitigate: rollback SHA<br/>or flag OFF"]
    INC --> PROD
    PG --> BKP["🛟 offsite backup + PITR<br/>restore drilled"]
```

---

## 🍱 1. DOCKER — the sealed tiffin box

🟣 **Image = sealed tiffin box / recipe card frozen.** Read-only template: app + exact Node/PHP + libraries.
🟣 **Container = box opened & being eaten.** A running instance. One image → many containers (class → objects).
🟣 **Dockerfile = recipe.** `docker build` cooks the box; `docker run` serves it — same taste on every table.
🟣 **"Works on my machine" = "tasted fine in my kitchen."** Docker ships the kitchen corner with the food.
🟢 Use almost every backend + local DB/Redis. 🟡 Tiny static site on CDN / managed serverless may not need it.

### 🏠 Container vs VM — house picture (memorise this drawing)

```
   VIRTUAL MACHINE = separate houses          CONTAINERS = flats in ONE building
 ┌─────────────┐ ┌─────────────┐             ┌────────┬────────┬────────┐
 │ app         │ │ app         │             │ app    │ app    │ worker │  ← flats
 │ libs        │ │ libs        │             ├────────┴────────┴────────┤
 │ Guest OS 🐧 │ │ Guest OS 🐧 │  ← own      │   shared building slab   │
 │ kernel      │ │ kernel      │    kitchen  │   HOST kernel (one!)     │
 ├─────────────┤ ├─────────────┤    each     ├──────────────────────────┤
 │  hypervisor (landlord's agent)  │         │  Docker engine           │
 ├─────────────────────────────────┤         ├──────────────────────────┤
 │  host hardware                  │         │  host hardware / VPS     │
 └─────────────────────────────────┘         └──────────────────────────┘
  boots minutes · GBs · strong walls        starts ms · MBs · thinner walls
```
🔴 "Docker is a VM." → **Shared host kernel** is the whole point. VM 🟢 when: different kernel, untrusted code, the VPS itself (containers live *inside* your VM-flat-building).

🟣 **Layers = stacked paratha layers / lasagne.** Each Dockerfile line = one cached layer. Change a layer → it + everything above re-cooks.
```
  COPY . .              ← changes every commit  (TOP, volatile)
  RUN npm ci            ← cached ✓ (package.json unchanged)
  COPY package*.json    ← changes rarely
  FROM node:20-alpine   ← base (BOTTOM, stable)
  rule: least-changing at bottom, most-changing on top
```
🔴 `COPY . .` before `npm install` = re-cooking the whole meal for a garnish change. 🔴 No `.dockerignore` → `node_modules/.git/.env` stuffed in the box: slow + secret leak.

🟣 **Multi-stage = cook in messy kitchen, serve on clean plate.** Stage 1: compiler+dev deps. Stage 2: tiny runtime, only `dist/` copied over. Smaller box, faster ship, no knives left for attackers.
🟡 Run as `USER node`, never root — if the flat is broken into, they don't own the building.

🟣 **Compose = caretaker's floor plan.** One YAML: api+db+redis+worker, ports, volumes, network. `docker compose up` = whole floor furnished in one command. Service name `db` = room name = hostname.
🟢 Local dev + small single-server prod. 🔴 Not Kubernetes: no cross-machine healing/rolling at scale — and most products don't need K8s. 🟡 `depends_on` = "flat exists", NOT "tenant awake" — app must retry DB on boot.

🟣 **Volume = locker outside the flat.** Container filesystem dies with the container; volume survives. Bind mount = your own bag through the window (dev hot-reload). tmpfs = pocket scratch in RAM.
🔴 Uploads/sessions on container disk → add 2nd server, half the files "vanish". 🟢 Object storage (S3-like) for user files. 🟡 A volume is **not** a backup.

🟣 **Tag = date-label on the tiffin.** `api:abc1234` (git SHA), immutable. Rollback = serve yesterday's labelled box.
🔴 Only `latest` = unlabelled boxes, no way back. 🔴 Building on the prod server = cooking untested food at the customer's table.

🟣 **Healthcheck = knocking: "alive? ready?"** Liveness = person exists. Readiness = dressed & can serve. Load balancer/deploys trust **readiness**.
🟡 `/health` hardcoded 200 = knocking on a painting. Keep checks cheap; heavy query every 5s = self-inflicted load.

🔵 *"Docker makes the environment part of the deliverable — the artifact I test is the artifact I deploy."*
🔵 *"Image is template, container is running instance; unlike a VM it shares the host kernel, so it starts fast and stays light."*

---

## 🔨 2. CI/CD — the assembly line

🟣 **CI = inspector at every station.** Every push/PR: lint → typecheck → tests → build. Bad part caught while cheap.
🟣 **CD Delivery = packed box, human presses ship.** **CD Deployment = line ships itself** if all green. Match gate to risk (ERP/fintech = human gate).
🔴 CI that only builds, no tests = automation theatre. 🔴 30-min pipeline = workers stop trusting the line.

### 🛤️ Deploy pipeline journey (draw this in the interview)

```
 commit ─▶ PR ─▶ [lint·types·unit] ─▶ merge ─▶ build image:SHA ─▶ scan (Trivy)
   │         🔴 red = no merge (branch protection + review)
   ▼
 staging: SAME image ─▶ migrate ─▶ smoke (login·create tenant·key API)
   ▼
 🚦 approval / canary ─▶ prod: SAME image (never rebuild!) ─▶ migrate (expand)
   ▼
 health gate ─▶ watch errors+latency 15–30 min ─▶ 😖 bad? rollback SHA / flag OFF
   └─ don't forget: restart queue workers (old code still running jobs!)
```

🟣 **Expand–contract migration = widen the door before moving furniture.**
```
 1 EXPAND   add new column (old+new code both happy)
 2 BACKFILL copy data in batches · code writes both / reads new+fallback
 3 CONTRACT later release: drop old column
```
Why: during rolling deploy old+new code share ONE database. Rename-in-one-step = old flats crash. 🟡 `CREATE INDEX CONCURRENTLY` — don't lock a huge table at peak hour.
🔵 *"Migrations are expand–contract so old and new code run side by side during the deploy."*

🟣 **Feature flag = light switch separate from wiring.** Deploy code dark → enable 1 tenant → watch → expand. Incident? Switch off in seconds, no rollback.
🟡 Stale flags = mystery switches nobody dares touch. Owner + cleanup date, always. Not a substitute for tests.

🔵 *"Build once, test the exact image, promote that same image staging→prod, with a tested rollback."*

---

## 🧰 3. LINUX — the fuse box & caretaker's toolkit

🟣 **Process = running appliance. Signal = note slipped under door.** `SIGTERM`="please finish & switch off cleanly". `SIGKILL (kill -9)`="cut the mains" — no cleanup, mid-payment death.
🟣 **Graceful shutdown = restaurant last-orders:** stop seating new guests, finish current plates, close till, lights out. Orchestrator waits grace period → then SIGKILL.
🟣 **systemd/PM2 = night guard.** Starts at boot, restarts on crash, keeps logbook (`journalctl`). `node server.js &` = leaving appliance on with a sticky note — dies on reboot/logout.
🟣 **Permissions `rwxr-xr-x`=755 = who may enter/read/rearrange.** Secrets `600` (only owner), files `644`, dirs `755`. 🔴 `chmod 777` = removing the door to fix a stuck lock.
🟣 **SSH key = paired lock & key** (public on server, private with you). Password SSH = lock that gets guessed within hours. Key-only, no root login, firewall open only 22/80/443.

🔢 **Sick-server first five — D-M-P-P-L:** `df -h` Disk · `free -m` Memory · `ps aux/top` Processes · `ss -tlnp` Ports · `tail/journalctl` Logs. (+ `curl -i localhost:3000/health`)
🟡 Classic outage: disk 100% from unrotated logs — no code bug at all. Rotate logs!
🔵 *"My first checks: disk, memory, processes, ports, last hundred log lines."*

---

## 🚪 4. DEPLOY STRATEGIES + NGINX DOOR

```
 ROLLING      flats renovated one by one    [new][old][old] → [new][new][old] → all new
 BLUE-GREEN   two whole buildings, flip sign BLUE(old)⇄GREEN(new)  instant flip-back, 2× rent
 CANARY       1–5% guests taste new menu     95% old ─┬─ 5% new → watch → grow or kill
```
🟢 Rolling = default. Canary = risky/high-traffic (voice release: small share of calls). Blue-green = instant rollback worth double capacity. Single small VPS: honest brief restart can be fine — say the trade-off.
🔴 Any strategy dies if migration isn't backward-compatible or sessions live in local memory.
🔵 *"Zero downtime = stateless instances + compatible migrations + readiness checks. The tool is the easy part."*

🟣 **Nginx reverse proxy = building doorman/reception.** Visitors → doorman (80/443); he forwards inside (3000/8000), terminates TLS, serves static fast, gzip, rate-limit, size limits, balances flats, hides floor plan. (Forward proxy = doorman in front of *visitors* — opposite.)
🟡 Forward `X-Forwarded-For/Proto` or app thinks everyone is 127.0.0.1 over http — rate-limit/logging/URLs break. Never expose app port publicly past the doorman.
🟣 **TLS = sealed envelope + ID card** (certificate proves identity; Let's Encrypt = free auto-renewing ID). 🔴 `rejectUnauthorized:false` = accepting any ID. 🟡 Alert *before* cert expiry — expired cert = self-inflicted outage.

🟣 **Env/config (12-factor) = same tiffin, different spice per city.** Same image dev/staging/prod; config via env vars; validate at startup, fail fast; `.env.example` with dummy values.
🔴 Secret in `NEXT_PUBLIC_*` = printed on the menu (shipped to browser). 🔴 Secret in git/image/logs — layers & history remember forever; "deleted commit" ≠ safe, **rotate it**.
🟣 **Secret manager = caretaker's key safe:** injected at runtime, scoped per env/service, rotatable, masked in CI logs, scanned (gitleaks). 🟡 Leaked AI key → bots drain it in minutes: rotation + spend limits.

---

## 📔❤️🧵 5. OBSERVABILITY — diary, health chart, thread

### 🏛️ Three pillars picture

```
        📔 LOGS              ❤️ METRICS            🧵 TRACES
     caretaker's diary     health checkup chart   thread through rooms
  "14:32 tenant 7 payment   error-rate ▂▅█▂        req ─▶ nginx ─▶ api ─▶ db
   failed: card declined"   p95 latency ──╱‾‾          └─▶ redis (slow here!)
  discrete events, detail   numbers over time      one request's journey
        EXPLAIN ◀────────── LOCATE ◀────────── DETECT
  🔑 all three tied by ONE request-ID threaded through every line/span
```
🔵 *"Metrics detect, traces locate, logs explain — instrumented with a shared request ID."*
🔴 `console.log` soup: no levels/structure/IDs, secrets/PII inside, only on container disk (dies with box). Ship logs out + rotate.

🟣 **SLO = promise on the noticeboard** ("99.9% requests succeed/month"). Alert on **user symptoms**: error rate, p95/p99 latency, queue depth/age, DB connections, disk, cert expiry, failed jobs/payments.
🔴 200 alerts nobody reads = alarm that cries wolf. Every paging alert → runbook link, or delete the alert.

🟣 **p95 = "95 of 100 guests served within X".** Average hides the suffering tail:
```
 99 requests × 10ms  +  1 request × 10,000ms   →  average ≈ 110ms "fine!" 😇
 p50=10ms   p95=10ms   p99=10ms…→ tail visible only at p99.5+   ← quote p95/p99
```
🔵 *"I judge latency by p95/p99 — averages hide exactly the users who are suffering."*

---

## 🔥 6. INCIDENT — fire drill

### ⏱️ Incident timeline (this order, always)

```
 t0 🚨 alert fires (symptom)      t1 📣 communicate: "investigating, impact X"
 t2 🧯 MITIGATE: rollback SHA / flag OFF / scale / drain   ← before root cause!
 t3 🔍 diagnose with evidence (logs·metrics·traces·recent deploys)
 t4 🛠️ fix properly → verify symptoms normal → 📣 all-clear
 t5 📝 blameless postmortem: impact·timeline·cause·actions (owner+date)
```
🟣 **Runbook = fire-exit map** for known failures ("queue stuck → check worker → restart → verify"), linked from the alert.
🟣 **Postmortem = fire report, not blame trial.** "Human error" is never the end — the system allowed it; add guardrail/test/alert.
🔴 Hero-debugging live on prod, editing code on server, blaming a person, no action items → same fire next month.
🔵 *"Mitigate first, communicate early, diagnose with evidence, blameless postmortem."*

---

## 🛟 7. BACKUP — the offsite safe

🟣 **Backup = photocopy of vault ledger kept in another building.** Automatic, offsite (object storage, other region/account), encrypted, retention (daily 7–30d + weekly/monthly), **monitored** (silent failure = no backup).
🟣 **PITR = time-machine rewind:** base backup + replay WAL/transaction log to 14:32, just before the bad `DELETE`.
🔢 **RPO = how much memory you may lose** (data-loss window, e.g. 5 min). **RTO = how long building stays closed** (restore time, e.g. 1 h). *RPO=Past, RTO=Time-to-reopen.*
🟣 **Restore drill = fire drill for the safe:** actually restore to staging, check row counts/app boots/login, **time it**. 🟢 Schedule it.
🔴 Backup on same disk as DB. 🔴 "We have backups" never restored = red flag. 🔴 Replica ≠ backup (replica faithfully copies your `DELETE` too).
🔵 *"Untested backups do not count — RTO is a measured number, not a guess."*

---

## 📓 8. REDIS — caretaker's pocket notebook (RAM-fast, sub-ms)

🟣 Redis = notebook in pocket vs vault (Postgres) across town. **Postgres = source of truth; losing notebook must never lose business data.** Optional persistence RDB snapshot / AOF log; replication for copies.

### 🧺 Data structures as objects

```
 STRING      🏷️ sticky note        "otp:123" → "4821"  (cache, counter, lock)
 HASH        🗂️ index card         user:7 → {name, plan, tenant}  fields inside
 LIST        📥 in-tray queue      jobs pushed right, workers pop left (FIFO)
 SET         🎒 bag of unique tags  online users, dedupe — no duplicates allowed
 SORTED SET  🏆 leaderboard        member + score → rank, rate-limit windows, delays
 STREAM      📜 append-only ledger  events with IDs, consumer groups, replayable
 PUB/SUB     📢 shouting in hallway  live fan-out, offline listener hears NOTHING
```

🟣 **Cache-aside = check notebook → miss → walk to vault → copy into notebook with expiry (TTL) → answer.** Invalidate = tear out page on write (delete-on-write).
🔴 Key without `tenant_id` in multi-tenant app = reading another tenant's page — **data leak**. 🔴 No TTL = stale forever. 🟢 Tenant-scoped keys, short TTLs.
🟣 **Stampede/thundering herd = hot page expires, 500 people sprint to vault at once** → DB falls. Fix: TTL **jitter** (pages expire at scattered times) + rebuild **lock** (one person fetches, others read slightly stale).
🟣 **Sessions in Redis = coat-check tickets:** cookie holds only ID; any flat can serve you → stateless, deploys invisible. 🔴 In-memory sessions + LB = random logouts.
🟣 **Queue = in-tray + workers** (Laravel queues/BullMQ): email, reports, webhooks — slow/retryable work off request path. 🟡 Idempotent jobs (run twice ≠ charge twice), backoff, dead-letter queue, monitor depth. 🟡 Laravel `retry_after` < job runtime → duplicate processing.
🟣 **Pub/sub = hallway shout:** 🟢 live fan-out where loss OK. 🔴 Payments on pub/sub — consumer restarts, message gone. Must-not-lose → queue/stream.
🟣 **Rate limit = bouncer with clicker:** atomic counter per user/IP/key per window → `429 + Retry-After`. 🔴 Per-instance memory limit: 3 instances = 3× limit. 🟡 Fixed window allows 2× burst across boundary — mention sliding window.
🟣 **Distributed lock = one caretaker holds the master key** (`SET NX PX` + random token; delete only if token matches; always expiry or crashed holder locks forever). 🟡 Money correctness still rests on DB constraints + idempotency, never lock alone.
🟣 **Eviction = notebook full, which pages tear out?** `allkeys-lru` least-recently-used · `allkeys-lfu` least-frequently · `volatile-*` only TTL pages · `noeviction` refuse writes.
🔴 One Redis for cache+sessions+queues with defaults. 🟢 Separate instances: cache may evict, queue/session must not. 🔴 MB-sized values in notebook.

🔵 *"Redis is my fast atomic in-memory layer for cache and coordination — Postgres remains source of truth."*
🔵 *"Pub/sub for live fan-out where loss is acceptable; queues/streams for work that must not be lost."*

---

## 🚰 9. POOLING, SCALING, COST — water pipes & rent

🟣 **Connection pool = shared taps, not a private pipe per guest.** Postgres connection = expensive (process per connection). Pool keeps N reusable; requests borrow/return. **PgBouncer = water tank** between many app instances and Postgres.
🔴 Bigger pool ≠ faster past a point (contention). 🔴 Leaking connections (not released on error) → pool empty, everything times out.
🔵 *"Pooling bounds DB connections to what Postgres can serve; PgBouncer protects it as instances multiply."*

```
 VERTICAL  = taller building (more CPU/RAM, one box)     🟢 first, simple, has ceiling
 HORIZONTAL= more buildings + doorman (LB)               needs STATELESS flats
 STATELESS = hotel room, nothing personal left behind → any instance, any request
 LB L4 = directs by building address (TCP, fast/dumb) · L7 = reads letter (HTTP path/host, TLS, sticky)
```
🔢 **Scaling order — cheapest first, sharding LAST:**
```
 1 measure → 2 indexes/query fix → 3 cache → 4 pool → 5 vertical
 → 6 read replica → 7 queue offload → 8 horizontal instances → 9 partition/shard
```
🟣 **Read replica = photocopied ledger for readers; lag = copyist seconds behind.** 🟢 Scale reads. 🟡 Read-after-write → primary (user must see own update). 🔴 Replica ≠ backup; name failover/promotion story.
🔴 Kafka/K8s/sharding in minute one, no numbers. 🔴 Sticky sessions as permanent crutch.
🔵 *"Scale vertically first, stateless from day one — horizontal later is adding instances, not rewriting."*

🟣 **Cost = rent + utilities per tenant.** Know unit costs: server, managed DB, bandwidth, storage, AI call, log ingestion. Estimate $/month **and $/tenant**.
```
 VM/VPS        rent whole house, you maintain it      steady + control
 Containers    rent serviced flat, ship your box      steady services
 Serverless    pay-per-visit hotel, scales to zero    spiky short jobs 🟡 cold starts, limits
```
🔴 "Cloud is cheap, just scale" (no numbers) · optimising by deleting backups/monitoring · K8s/serverless for every problem.
🔵 *"I spend on reliability where data loss would cost more."*

---

## 🔢 NUMBER HOOKS — pin these to the door

| Hook | Means |
|---|---|
| **3 pillars** | logs explain · metrics detect · traces locate |
| **5 first checks** | Disk · Memory · Processes · Ports · Logs |
| **755 / 644 / 600** | dirs / files / secrets |
| **22·80·443** | only open ports: SSH · HTTP · HTTPS |
| **1–5%** | canary traffic slice |
| **15–30 min** | watch dashboard after prod deploy |
| **p95 / p99** | latency truth; average lies |
| **99.9%** | example SLO (success/month) |
| **RPO=Past, RTO=Reopen** | data loss vs downtime |
| **7–30 days** | daily backup retention example |
| **429** | rate-limited (+ `Retry-After`) |
| **build 1×, tag SHA** | same image staging→prod; rollback = old tag |
| **expand→backfill→contract** | 3-step safe migration |
| **scale 1→9** | measure…cache…replica…horizontal…shard last |

## 🔴 TRAP WALL — say these and you sound junior
Docker=VM · `latest` only · build on prod · root in container · `.env` in git/image · `chmod 777` · `kill -9` first · rebuild for prod · destructive migration+code same release · forget worker restart · hardcoded `/health` 200 · average latency · 200 unread alerts · debug-forward instead of rollback · backup same disk / never restored · replica=backup · cache key without tenant · pub/sub for payments · lock without expiry/token · one Redis for everything · bigger pool=faster · shard/K8s first · secret in frontend bundle · "deleted commit = safe key".

## 🔵 INTERVIEW LINES — say out loud (pick by question)
1. *"Artifact I test is artifact I deploy; rollback is running the previous SHA tag."*
2. *"CI proves safe to merge; CD proves safe to ship, gate matched to risk."*
3. *"Flags separate deploying code from releasing behaviour."*
4. *"On SIGTERM: drain in-flight, close connections — deploys drop zero requests."*
5. *"Nginx is the front door; app stays on an internal port."*
6. *"Alert on symptoms, every alert has a runbook or gets deleted."*
7. *"Cache-aside, tenant-scoped keys, short TTL, delete-on-write — never cache across tenants."*
8. *"Stampede fix: TTL jitter + rebuild lock, serve slightly stale over crushing DB."*
9. *"Separate Redis per loss-tolerance: cache evicts, queues/sessions don't."*
10. *"I can estimate cost per month and per tenant."*

## ⏱️ 60-SECOND RECALL DRILL (cover page, walk the room aloud)
**0–10s Door+boxes:** Nginx doorman/TLS → stateless tiffin containers, shared kernel vs VM houses, layers cached bottom-stable, volume=locker, tag=SHA.
**10–25s Assembly line:** PR checks → build once → staging same image → approval/canary 1–5% → rolling+readiness → watch 15–30m → rollback/flag. Expand–contract. Workers restart!
**25–40s Diary+fire:** logs/metrics/traces + request-ID; p95 not average; alert symptoms+runbook; incident: communicate→mitigate→diagnose→postmortem. Backup offsite+PITR, RPO/RTO, drill restore.
**40–55s Notebook+pipes:** Redis structures (note/card/tray/bag/leaderboard/ledger/shout), cache-aside+tenant key, stampede jitter+lock, queue idempotent+DLQ, pub/sub lossy, lock token+expiry, eviction split. Pool/PgBouncer.
**55–60s Scale+rent:** measure→index→cache→pool→vertical→replica(lag!)→queue→horizontal→shard last. Cost per tenant.
✅ Pass = whole walk, no notes, under 60s, each stop named with its metaphor. Repeat tomorrow from the door.
