# 🚑 REAL-WORLD SCENARIOS — The Emergency Room · EXTREME-DENSITY VISUAL

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/real-world-scenarios.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [ai-llm](ai-llm.md) · পরেরটা / Next: [behavioral-hr](behavioral-hr.md) ➡

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** এটা emergency room: production-এ আগুন লাগলে আগে রক্ত বন্ধ (mitigate মানে ক্ষতি থামানো), তারপর কারণ খোঁজা। প্রথমে ONE GLANCE আর triage flowchart দেখো।
> প্রতিটা incident card একই ছাঁচে পড়ো: লক্ষণ, প্রথম check, ক্ষতি থামানো, আসল fix, ভবিষ্যতে প্রতিরোধ। ছাঁচটা মুখস্থ হলে ২২টা গল্পই বলতে পারবা।
> Command grid মুখস্থ না করে "কোন প্রশ্নের উত্তর কোন command দেয়" সেটা বোঝো।
> শেষে 60-SECOND SCRIPT INDEX থেকে দিনে ৩টা করে টাইমার দিয়ে বলো; বাংলায় মানে টেবিলে আছে।

**সূচি / Contents:** [👁️ 0. ONE GLANCE — THE WHOLE ER ON ONE BOARD](#️-0-one-glance--the-whole-er-on-one-board) · [🗺️ 1. UNIVERSAL TRIAGE FLOWCHART (large — walk ANY incident down this)](#️-1-universal-triage-flowchart-large--walk-any-incident-down-this) · [⌨️ 3. COMMAND CHEAT-GRID (first checks, actual commands — read-only first, prod-safe)](#️-3-command-cheat-grid-first-checks-actual-commands--read-only-first-prod-safe) · [🃏 4. THE 22 INCIDENT CARDS — full card each: symptom · signals · first checks⌨️ · mitigate · fix · prevent · metrics · line](#-4-the-22-incident-cards--full-card-each-symptom--signals--first-checks️--mitigate--fix--prevent--metrics--line) · [🔀 5. CROSS-CUTTING MEGA-TABLES (patterns interviewers probe across cards)](#-5-cross-cutting-mega-tables-patterns-interviewers-probe-across-cards) · [🔢 NUMBER HOOKS](#-number-hooks) · [🧱 TRAP WALL](#-trap-wall) · [⚡ DRILLS (2 min aloud each, then check — full set topic Part 23)](#-drills-2-min-aloud-each-then-check--full-set-topic-part-23) · [🧭 6. SYMPTOM → ORGAN DIAGNOSTIC MATRIX (first fork in every diagnosis)](#-6-symptom--organ-diagnostic-matrix-first-fork-in-every-diagnosis) · [🧮 7. FORMULAS & BACK-OF-ENVELOPE MATHS (say the maths, sound senior)](#-7-formulas--back-of-envelope-maths-say-the-maths-sound-senior) · [📣 8. COMMUNICATION TEMPLATES (copy, fill, send — 1 talker, updates on promised clock)](#-8-communication-templates-copy-fill-send--1-talker-updates-on-promised-clock) · [🔬 9. HYPOTHESIS LOG (diagnose like a scientist, not a gambler)](#-9-hypothesis-log-diagnose-like-a-scientist-not-a-gambler) · [⌨️ 10. DEEP COMMAND EXPANSION (second wave, after §3 grid)](#️-10-deep-command-expansion-second-wave-after-3-grid) · [🎤 11. 60-SECOND SCRIPT INDEX — all 22 (Situation→Action→Result+Prevent, fill ____, time aloud)](#-11-60-second-script-index--all-22-situationactionresultprevent-fill-____-time-aloud) · [🔔 12. ALERT CATALOGUE (prevention made concrete — threshold + window + first runbook step)](#-12-alert-catalogue-prevention-made-concrete--threshold--window--first-runbook-step) · [🛡️ 13. GUARDRAIL CATALOGUE (make the incident impossible, not just unlikely)](#️-13-guardrail-catalogue-make-the-incident-impossible-not-just-unlikely) · [⏱️ 14. INCIDENT TIMELINE TEMPLATE (fill live; interview story source later)](#️-14-incident-timeline-template-fill-live-interview-story-source-later) · [✅ COVERAGE CHECKLIST (tick only when sayable closed-book, timed)](#-coverage-checklist-tick-only-when-sayable-closed-book-timed)

### 🏠 Memory Palace: **Emergency Room** · ONE board · Look → triage → operate → prevent
> Deep dive (968 lines, 22 incidents): [`../topics/real-world-scenarios.md`](../topics/real-world-scenarios.md) · [master map](master-map.md) · **Honesty law: every `____` = YOUR real number/fact. Never invent metric/users/launch/revenue.** "Measured with ____, ____ → ____" > fake precision, always.
> **Legend (all visuals):** 🟣 metaphor · 🔴 trap/never · 🟢 use-when · 🟡 careful/threshold · 🔵 interview line (say verbatim) · 🔢 number hook · 🚨 severity · ⌨️ actual command/query · 📟 signal/metric

```
🏠 PALACE: SQL=Kitchen│Schema=Land Registry│Laravel=Restaurant│Node=Cha Stall│React=Theatre│API/Auth=Embassy Gate│SysDesign=City│DSA=Toolbox│DevOps=Caretaker│AI=Library
🚑 YOU ARE HERE: Real Scenarios=EMERGENCY ROOM                    🍵 Behavioral=Tea Adda
```

---
## 👁️ 0. ONE GLANCE — THE WHOLE ER ON ONE BOARD

> 🇧🇩 সহজ বাংলায়: পুরো emergency room এক বোর্ডে: কোন লক্ষণ দেখলে কোন দিকে যাবা।
```
╔══════════════════════════════════════════════════════════════════════════════════════════════╗
║ ①CONFIRM→②MITIGATE→③COMMUNICATE→④DIAGNOSE→⑤FIX→⑥VERIFY→⑦PREVENT   (order NEVER changes)   ║
║  real?     stop       tell humans   data not   smallest  metrics    alert/test/guardrail    ║
║  how bad?  bleeding   early         guessing   safe fix  normal?    owner+date postmortem   ║
║ ❓FIRST Q ALWAYS: "WHAT CHANGED?" deploy·config/env·migration·traffic·dependency·cert/quota ║
║ 🩸PRIORITY LAW: 💰money+🔐data/security  >  🚨availability  >  ⏱️speed  >  ✨polish          ║
║ 🟣Tourniquet before surgery. Rollback/flag-off/scale/pause/rate-limit > perfect root cause.  ║
║ 🔴Never: guess in prod · restart everything first · fix-forward from pride · "fixed" w/o verify║
╚══════════════════════════════════════════════════════════════════════════════════════════════╝
 🫀DB/DATA/MONEY        🧠APP/API          🩸CACHE/QUEUE/VENDOR   🚑DEPLOY/INFRA      🧑PEOPLE
 2 slow SQL             1 slow API         8 queue backlog         10 bad deploy       18 req. change
 3 oversell             7 memory leak      9 cache stampede        12 traffic spike    19 deadline miss
 4 double payment      13 N+1             17 third-party down      16 disk full        20 disagreement
 5 double booking      14 IDOR                                                     21 bug YOU caused
 6 tenant leak                                                                     22 legacy refactor
 11 DB down · 15 bad migration
```
🔵 *"First I check what changed. I mitigate before I fully diagnose if users are bleeding. I never debug by guessing in prod — metrics, logs, traces first. Every fix needs verification + prevention, or it happens again."*

### 🚨 Severity triage (decide in minute 1 — drives speed, comms, rollback appetite)
| Sev | Meaning | Examples | Response clock | Comms | Mitigation bias |
|---|---|---|---|---|---|
| **SEV-1 🚨🚨🚨** | money/data/security harm live | 3,4,5,6,14; double-charge, leak, oversell | now; pause path first | lead/security/support/finance immediately; update ≤30m | **stop the path** even if feature down |
| **SEV-2 🚨🚨** | core flow down / most users | 10,11,12,15,16,17,8-critical | minutes | team+support; status msg; update 30m | rollback/failover/maintenance mode |
| **SEV-3 🚨** | degraded/slow, workaround exists | 1,2,7,9,13, slow report | same hour/day | team note; user msg if visible | targeted fix; canary |
| **Process** | no stack trace, still incident | 18,19,20,21,22 | same day, early | stakeholder w/ options+dates | written agreement/options, never silent yes |

### 🧠 Senior vs junior — the actual thing being graded
| Junior reflex 🔴 | Senior move 🟢 | Why it signals seniority |
|---|---|---|
| jump to code / rewrite / Kafka | confirm scope → what changed → mitigate | order under pressure |
| "I'd check logs" (no order) | golden signals → trace split → 1 hypothesis at a time | falsifiable diagnosis |
| restart everything | restart **one**, snapshot evidence first | preserves leak/log evidence, no cold-cache stampede |
| bigger pool / more indexes / more workers blindly | prove bottleneck (EXPLAIN, arrival-vs-completion math) | capacity ≠ cure; can worsen DB |
| "fixed it" | "p95 ____→____, watched ____h, alert/test added" | verify + prevent |
| hide own bug / blame client | own sentence 1, process not blame | trust |
| over-engineer: shard/microservice first | index/cache/paginate/timeout/queue first | smallest safe fix, small blast radius |

---
## 🗺️ 1. UNIVERSAL TRIAGE FLOWCHART (large — walk ANY incident down this)

> 🇧🇩 সহজ বাংলায়: Triage মানে আগে বাছাই: কতটা জরুরি, ক্ষতি থামাও, তারপর কারণ। যেকোনো incident-এ এই ছবি ধরে হাঁটো।
```mermaid
flowchart TD
    A["🚨 ALERT / user report / you spot it"] --> B{"① CONFIRM 0-2m<br/>real? which endpoint/users/tenants/region?<br/>error% · p50/p95/p99 · since WHEN exactly?"}
    B -->|"not real / tiny / known"| B2["📝 note baseline, watch<br/>no heroics"]
    B -->|"real"| C["❓ WHAT CHANGED? 2-4m<br/>deploy · config/env · migration · traffic<br/>vendor status · cert/quota/key expiry"]
    C --> D{"SEV? money/data/security<br/>bleeding NOW?"}
    D -->|"SEV-1 YES"| E1["② MITIGATE NOW 7-12m<br/>pause payment/booking path · flag OFF<br/>disable leaking endpoint · freeze slot/product"]
    D -->|"SEV-2 core down"| E2["② MITIGATE NOW<br/>ROLLBACK / failover / maintenance mode<br/>scale · shed non-critical · rate-limit"]
    D -->|"SEV-3 degraded"| E3["② MITIGATE lightly<br/>serve stale · paginate smaller<br/>pause report/low-priority queue"]
    E1 --> F["③ COMMUNICATE 12-15m<br/>'We see X, impact Y, did Z, next update T'<br/>1 person talks · 1 person fixes · timeline doc open"]
    E2 --> F
    E3 --> F
    F --> G["📟 HEALTH SNAPSHOT 4-7m in parallel<br/>CPU·mem·disk·DB conns/locks·queue age·cache hit%<br/>top NEW error signature · vendor latency"]
    G --> H{"④ DIAGNOSE: where does time/harm live?<br/>split: app vs DB vs external vs cache vs queue"}
    H -->|"DB"| H1["EXPLAIN ANALYZE · pg_stat_activity<br/>locks · slow log · pool wait"]
    H -->|"app"| H2["traces/APM · CPU/mem graph · heap snapshot<br/>query count/req · event-loop lag"]
    H -->|"external"| H3["timeout? 5xx vs auth/quota?<br/>status page · retry volume"]
    H -->|"cache/queue"| H4["hit% · hot key · arrival vs completion/s<br/>oldest-job age · poison job / DLQ"]
    H -->|"people/process"| H5["impact analysis · critical path<br/>facts vs trade-offs vs taste"]
    H1 --> I["🎯 ONE hypothesis → test it → keep/kill<br/>reproduce in staging at prod-like volume<br/>NEVER heavy experiments on prod at peak"]
    H2 --> I
    H3 --> I
    H4 --> I
    H5 --> I
    I --> J{"root cause proven<br/>with data?"}
    J -->|"no"| H
    J -->|"yes"| K["⑤ FIX smallest safe change<br/>canary % / feature flag / expand-contract<br/>data repair = separate scripted+reviewed job"]
    K --> L{"⑥ VERIFY<br/>error%+p95 back to baseline?<br/>data/money reconciled? users unblocked?"}
    L -->|"no / worse"| M["↩️ rollback fix, back to diagnose<br/>preserved logs = evidence"]
    M --> H
    L -->|"yes, watch window ____"| N["⑦ PREVENT<br/>alert+threshold · regression/concurrency test<br/>guardrail/constraint · runbook · checklist"]
    N --> O["📋 BLAMELESS POSTMORTEM<br/>timeline · cause · impact · actions<br/>OWNER + DATE each · share lesson"]
    O --> P["🔵 Interview story: S→T→A→R+prevention, 60s"]
```

### ⏰ First-15-minutes clock (universal answer skeleton)
| Min | Move | Exact questions/actions | Output |
|---|---|---|---|
| 0–2 | ① Confirm+scope | endpoint/users/tenant/region? error% ? p95 now vs baseline ____? since when to the minute? | SEV + blast radius |
| 2–4 | ❓ What changed | last deploy/version, config/env, migration, traffic source, vendor status, cert/quota | #1 hypothesis |
| 4–7 | 📟 Health snapshot | CPU/mem/disk, DB conns+locks, queue oldest-age, cache hit%, top new error | organ located |
| 7–12 | ② Mitigate | rollback / flag off / scale / pause queue / rate-limit / serve stale / maintenance | bleeding stopped |
| 12–15 | ③ Communicate | impact + action + next-update time; assign talker vs fixer; start timeline | humans calm, evidence kept |
🔴 Restart-all destroys evidence + cold-cache stampede. 🟡 Timeline written live — memory lies after.

### 📟 2. THE 4 GOLDEN SIGNALS + THRESHOLDS (Google SRE; 🟡 tune to YOUR baseline — thresholds below are starting tripwires, not laws)
| Signal | Measure (never average alone) | 🟡 Warn | 🔴 Page/act | Pattern → meaning |
|---|---|---|---|---|
| ⏱️ **Latency** | p50/p95/p99 per critical endpoint; job p95 | p95 >1.5× baseline 10m | p95 >2–3× or >SLO ____ms | ↑ traffic flat = query/lock/dependency got slower |
| 🚗 **Traffic** | req/s, jobs/s, by endpoint/tenant/region | >1.5× same-hour baseline | 5–20× (spike/attack?) | ↑ with latency = saturation/capacity |
| 💥 **Errors** | 5xx %, failed jobs %, payment fail %, 4xx scan pattern | >1% or new signature | >5% or money/auth errors any | ↑ at deploy timestamp = suspect deploy first |
| 🫙 **Saturation** | CPU, mem, disk, DB conns, queue depth+age, pool wait | CPU/mem >70%, disk 70%, conns >70% max | >85–90%, disk 85%, conns >90%, OOM | jar full → work queues → latency cliff |
| 🗄️ DB extra | active sessions, lock waits, replication lag, slow queries >____ms | lag >____s, locks waiting | lag growing, deadlock storm | replica stale / writer blocked |
| 🧊 Cache extra | hit % = hits/(hits+misses), evictions, hot keys | hit% drops 5–10pts | 95%→40% + DB CPU 100% = stampede | expiry/restart/eviction flood |
| 📬 Queue extra | **oldest-job age** > count; arrival/s vs completion/s; DLQ size | age > SLA ____ | arrival>completion sustained | math: backlog grows forever |
| 🔌 Vendor extra | latency p95, timeout %, 5xx %, quota used % | quota >80%, latency 2× | timeouts cascading, no circuit breaker | slow vendor worse than down vendor |
🔢 **p50** median user · **p95** slowest 5% = real pain · **p99** tail · **SLO** internal target (e.g. 99.9% success) · **SLA** customer promise+penalty · **RPO** max data-loss time · **RTO** max restore time.
🔵 *"Seniors quote p95, not average — averages hide pain."*

### 📖 Vocabulary wall (say it plainly, first use)
| Word | Plain meaning | Word | Plain meaning |
|---|---|---|---|
| prod / staging | live real users / prod-like test copy | mitigate | stop harm before root cause known |
| rollback / canary / flag | previous version / small-% release / on-off switch no deploy | blast radius | how much damage one failure/change can do |
| latency / throughput | one request time / completed per second | saturation | resource full → queue forms |
| idempotency | twice = same effect as once (payments!) | race condition | timing decides winner (stock/booking) |
| transaction / lock | all-or-nothing DB changes / row reserved | pool | fixed reusable DB connections; empty = wait |
| cache hit/miss, TTL | found / go to DB; auto-expire time | queue/backlog/DLQ | job line / waiting pile / poison-job parking |
| observability | logs+metrics+traces: can you SEE it? | trace/APM | one request's journey, timed per step |
| circuit breaker | stop calling failing service, cooldown, fail fast | backoff+jitter | retry wait 1s,2s,4s… + randomness |
| RLS | PG row-level security: DB filters tenant rows | IDOR | change ID in URL → other's object (authz missing) |
| expand-contract | add new→dual-write/backfill→switch→drop old | strangler | replace legacy piece-by-piece, old keeps running |
| reconciliation | two money records compared, mismatches flagged | postmortem | blameless timeline/cause/actions+owners |
| authn vs authz | who are you? vs allowed this object? | stateless tier | any instance serves any request (state in DB/Redis) |

---
## ⌨️ 3. COMMAND CHEAT-GRID (first checks, actual commands — read-only first, prod-safe)

> 🇧🇩 সহজ বাংলায়: প্রথম check-এর আসল command। আগে শুধু দেখো (read-only), production-এ হাত দিও না।
### 🐧 Linux / host (organ: is the box dying?)
| Question | Command | Read it as |
|---|---|---|
| load/CPU/mem live | `top` · `htop` · `uptime` | load avg > CPU cores = queueing; %wa high = disk wait |
| who eats CPU/mem | `ps aux --sort=-%cpu \| head -15` · `ps aux --sort=-%mem \| head -15` | one runaway process? app vs DB vs backup job |
| memory/swap | `free -h` · `vmstat 1 5` | swap in use = memory pressure; si/so >0 sustained = thrash |
| disk full? | `df -h` · `df -i` (inodes!) | 100% or inode 100% both kill writes |
| what filled it | `du -xh --max-depth=1 /var 2>/dev/null \| sort -h` → drill down | logs? uploads? DB? docker? backups same disk? |
| deleted-but-open | `lsof +L1` | deleted log held open = space not freed till restart |
| ports/listening | `ss -tlnp` · connections `ss -s` | DB/app actually listening? TIME_WAIT flood? |
| logs live | `journalctl -u <svc> -f --since "15 min ago"` · `tail -f /var/log/<app>.log` | top NEW error signature + first timestamp |
| OOM kills | `dmesg -T \| grep -i -E "oom\|killed process"` | kernel killed app = memory ceiling hit |
| network/DNS | `ping`/`dig <host>`/`curl -v` (below) | DNS/cert/firewall vs app bug |
### 🗄️ PostgreSQL diagnostics (read-only; 🟡 `EXPLAIN ANALYZE` actually RUNS the query — careful on writes/heavy reads)
```sql
-- Who is running / waiting / blocking right now?
SELECT pid, usename, state, wait_event_type, wait_event, now()-query_start AS dur, left(query,120)
FROM pg_stat_activity WHERE state<>'idle' ORDER BY dur DESC;
-- Blocked-by-whom chains:
SELECT pid, pg_blocking_pids(pid) AS blocked_by, left(query,100) FROM pg_stat_activity
WHERE cardinality(pg_blocking_pids(pid))>0;
-- Connections vs ceiling:
SELECT count(*) AS conns, (SELECT setting FROM pg_settings WHERE name='max_connections') AS max_conns
FROM pg_stat_activity;
-- Biggest tables / index bloat check:
SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) AS total FROM pg_catalog.pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 15;
-- Slowest statements (needs pg_stat_statements):
SELECT left(query,100), calls, round(mean_exec_time::numeric,1) AS mean_ms, rows
FROM pg_stat_statements ORDER BY mean_exec_time DESC LIMIT 15;
-- Plan proof (look: Seq Scan big table? est. vs actual rows? sort/hash spill to disk? nested loop × many?)
EXPLAIN (ANALYZE, BUFFERS) SELECT ...;          -- 🟡 runs it; SELECTs only in prod
CREATE INDEX CONCURRENTLY idx_x ON t(a,b);      -- no write-lock; 🟡 cannot run in transaction
ANALYZE t;                                       -- refresh stats after bulk load
-- Kill ONLY with process/permission (rollback itself takes time):
SELECT pg_cancel_backend(<pid>);   -- gentle cancel   |   pg_terminate_backend(<pid>) -- hard
```
| MySQL equivalent | Command |
|---|---|
| running/waiting | `SHOW FULL PROCESSLIST;` · `SELECT * FROM performance_schema.data_lock_waits;` |
| plan | `EXPLAIN SELECT ...;` (type=ALL = full scan 🔴; key=NULL = no index) |
| slow log | `SHOW VARIABLES LIKE 'slow_query%';` · `mysqldumpslow -s t /var/log/mysql/slow.log` |
| status | `SHOW GLOBAL STATUS LIKE 'Threads_connected';` · `... 'Slow_queries';` |
### 🧊 Redis (`redis-cli`) · 🐳 Docker · 🌐 curl / HTTP timing
| Tool | Command | Tells you |
|---|---|---|
| redis | `redis-cli INFO stats` → `keyspace_hits/misses` | hit% = hits/(hits+misses); crash = stampede risk |
| redis | `redis-cli INFO memory` · `INFO clients` · `DBSIZE` | used vs maxmemory, evictions, connected clients |
| redis | `redis-cli --bigkeys` · `--hotkeys` (LFU) · `TTL <key>` · `TYPE <key>` | hot/huge key; expiry alignment = mass-expire risk |
| redis | 🔴 `FLUSHALL` in stampede | **NEVER** — total stampede; extend TTL/serve stale instead |
| docker | `docker ps` · `docker stats --no-stream` | container CPU/mem vs limit; restart loops (STATUS) |
| docker | `docker logs --tail=200 -f <c>` · `docker inspect <c> \| grep -i -A3 oom` | error signature; OOMKilled=true? |
| docker | `docker system df` · `docker image prune` (🟡 approved only) | images/volumes eating disk (Scenario 16) |
| curl | `curl -s -o /dev/null -w "dns:%{time_namelookup} conn:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer} total:%{time_total} code:%{http_code}\n" <url>` | WHERE time lives: DNS vs connect vs server-think (TTFB) vs transfer |
| curl | `curl -I <url>` headers/cache · `curl -s <url> \| head -c 500` | CDN/cache headers, payload size sanity |
| node | `node --inspect` + heap snapshot ×2, diff growing types | leak: which object type never shrinks |
| queue (generic) | oldest-job age, arrival/s, completion/s, DLQ count from dashboard/CLI ____ | count alone lies; age+math tell truth |
🔴 Prod safety: read-only first · no heavy `EXPLAIN ANALYZE`/full scans at peak · kill/restart/flush/prune only with process+permission · snapshot evidence before restart.

---
## 🃏 4. THE 22 INCIDENT CARDS — full card each: symptom · signals · first checks⌨️ · mitigate · fix · prevent · metrics · line

> 🇧🇩 সহজ বাংলায়: ২২টা ঘটনার কার্ড: লক্ষণ, প্রথম check, ক্ষতি থামানো, fix, প্রতিরোধ। এক ছাঁচে সব পড়ো।
> Read a card as: 🚨see it → 📟prove it → 🩹stop bleeding → 🔍diagnose in order → 🛠️fix matched to cause → 🛡️prevent → 🔵say it (60s skeleton in topic file; numbers = your `____`).

### 🫀 ORGAN A — App/API speed (1, 13) + SQL (2)

#### 1 · 🐢 Slow API endpoint 🚨 SEV-3 (SEV-2 if checkout/login)
| Field | Card |
|---|---|
| 🚨 Symptom | `GET /orders` p95 ____ms → ____s, errors normal; all users or one tenant/region? since ____ |
| 📟 Signals | latency↑ traffic flat = slower part; latency↑+traffic↑ = saturation; errors↑ at deploy = deploy |
| 🩹 Mitigate | deploy correlates+severe → rollback/flag-off first; else paginate smaller/cache list; status update |
| 🔍 First checks | ① scope+baseline+timestamp ② what changed ③ **split time: app vs DB vs external vs cache** (trace/APM/timing logs — never guess) ④ DB slow/locks/pool-wait ⑤ external call timeout exists? ⑥ CPU/GC/event-loop blocked (Node sync work) ⑦ payload: 10k rows, no pagination, huge JSON ⑧ cache hit% dropped→DB flood |
| ⌨️ Commands | curl timing grid (§3) · `top`/`ps aux --sort=-%cpu` · PG `pg_stat_activity` dur/locks · redis `INFO stats` hit% |
| 🛠️ Fix by cause | slow query→§2 · N+1→§13 · no pagination→cursor/offset+max page size · slow vendor→timeout+backoff+circuit-breaker+cache/fallback · CPU in request→queue+`202 Accepted` · pool exhausted→fix long queries FIRST, then tune pool (bigger pool on struggling DB = worse 🔴) |
| 🛡️ Prevent | p95 alert/critical endpoint+baseline dashboard · timeout every external call · pagination default · load test pre-release · perf budget p95<____ms · log slow req + query count |
| 📟 Verify metrics | p95 ____→____ for ____h; error% flat; DB CPU/conns normal |
🔵 *"I confirmed scope, checked what changed, broke latency into DB vs app vs external with traces. Bottleneck was ____. Mitigated ____, fixed ____, p95 back to ____, alert added."*

#### 2 · 🐌 Slow SQL query 🚨
| Field | Card |
|---|---|
| 🚨 Symptom | one query ____s; report/list timeout; table ____ rows growing; was fine at ____ rows |
| 📟 Signals | slow-query log entry; DB CPU↑; app p95↑ on one endpoint; locks waiting vs slow itself |
| 🩹 Mitigate | report crushing main DB → pause/limit report or read replica; kill query only if harming+permitted (rollback takes time) |
| 🔍 First checks | ① exact query+params from slow log/APM ② `EXPLAIN ANALYZE`: **Seq Scan** big table? est vs actual rows? sort/hash spill? nested loop×many? ③ index on WHERE/JOIN/ORDER BY? selectivity (10 rows vs 1M?) ④ index-killers: `WHERE DATE(created_at)=` · `LIKE '%abc'` · type mismatch str/int · `OR` across cols · composite order wrong (equality first→range/sort; leftmost first) ⑤ stats stale after bulk insert→`ANALYZE` ⑥ waiting on lock, not slow ⑦ plan flipped as data grew |
| ⌨️ Commands | §3 PG block: `pg_stat_statements` top mean_ms · `EXPLAIN (ANALYZE,BUFFERS)` · blocking-pids query |
| 🛠️ Fix | right (composite) index `CREATE INDEX CONCURRENTLY` (PG, no write lock) · rewrite: no `SELECT *`, filter early, subquery→join, pre-aggregate reports · paginate, never sort/count all rows in app · summary/materialized table+job or replica for reports · prove plan+time before/after |
| 🛡️ Prevent | slow log >____ms reviewed weekly · index review per new query in PR · staging at prod-like volume (100 rows hide everything) · DB CPU/sessions/replication-lag alerts |
| 📟 Verify | query ____s→____ms same params; plan Index Scan; write latency watched (index cost) |
🔵 *"I don't add indexes blindly — reads faster, writes+disk cost. I prove the plan change with EXPLAIN first."*

#### 13 · 🐜 N+1 query problem 🚨 (list page fires 1+____ queries)
| Field | Card |
|---|---|
| 🚨 Symptom | list ____ items = 1 query + 1 per row (author/category/tenant); fine at 10 test rows, disaster at 1,000 |
| 📟 Signals | queries/request spike; repeated same-shape SQL, different IDs; p95 scales with page size |
| 🩹 Mitigate | smaller page size / cache list temporarily if severe |
| 🔍 First checks | query log/APM count for ONE request → ORM lazy-load in loop (Eloquent/Prisma/TypeORM) → serializer/view touching unloaded relations → GraphQL per-field resolvers w/o DataLoader batching |
| ⌨️ Commands | enable query log staging; count: `grep -c "select" log` per request id ____; APM queries/req panel |
| 🛠️ Fix | eager load `with('author','category')`/`include`/`relations` (1–2 queries total) · or JOIN needed cols · or batch IDs `WHERE id IN (...)`+map in memory · select only needed cols · paginate |
| 🛡️ Prevent | query-count assertion in CI for list endpoints (fail >____) · APM queries/req alert · review rule: loop+DB access = 🔴 |
| 📟 Verify | queries ____→____; p95 ____→____ at same page size |
🔵 *"Lazy loading in a loop did ____ queries/request. Eager-loaded ____; queries ____, p95 ____→____, query-count test added."*

### 💰 ORGAN B — Money/Data races (3, 4, 5) · SEV-1 · design for repetition+concurrency
🟣 Race = two people grabbing last chair. App `if stock>0` = promise; DB atomic/constraint = lock on chair. 🔢 1 item, N buyers, exactly 1 winner = the proof test.

#### 3 · 🎟️ Oversell / stock race 🚨🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | stock 1, two buyers same second, both succeed, stock **−1**; paid orders ____ |
| 📟 Signals | negative stock; order timestamps same second; stock-history mismatch |
| 🩹 Mitigate | pause sales affected product / correct stock / stop buggy path; ops gets affected order IDs; no customer promises yet; preserve logs |
| 🔍 First checks | check-then-decrement two steps? one transaction? isolation level? `CHECK(stock>=0)` exists? reproduce: parallel requests staging |
| ⌨️ Fix SQL | `UPDATE products SET stock=stock-1 WHERE id=? AND stock>0;` → affected rows 0 = sold out (atomic check+update) |
| 🛠️ Fix ladder | ① atomic conditional update (simplest, strongest) ② `SELECT ... FOR UPDATE` in txn (2nd waits, sees 0) ③ reservation+expiry hold ____min (cart/flash sale) ④ `CHECK(stock>=0)` last defence ⑤ oversold orders: refund/cancel per policy+apology+restock priority; eng gives exact list |
| 🛡️ Prevent | concurrency test CI: N parallel buys/1 item = 1 success · review rule: check-then-act on shared state must be atomic/locked · negative-stock alert + orders-vs-stock reconciliation |
| 📟 Verify | parallel test ____ buyers→1; stock never <0 over ____ |
🔵 *"Check and decrement were separate steps. Atomic update with `stock>0` + DB constraint; parallel test proved one winner."*

#### 4 · 💳💳 Double payment / double charge 🚨🚨🚨 (twin: paid but order "unpaid")
| Field | Card |
|---|---|
| 🚨 Symptom | charged twice one order; one customer or many? same gateway? amounts/timestamps/txn IDs ____ |
| 📟 Signals | duplicate gateway_txn_id; payment success% dip; webhook deliveries ×2 (normal!) processed ×2 (bug) |
| 🩹 Mitigate | retry/deploy actively double-charging → disable path/pause method (paused checkout > mass double-charge); 🔴 never hand-fix balances w/o audit trail; notify support/finance w/ txn IDs |
| 🔍 First checks | trace ONE payment: click→API→gateway→**webhook**→DB; duplicate where? causes: double-click/client retry no idempotency key · server timeout→retry but 1st charge succeeded · webhook resent+handled twice · two instances same job. Checks: `UNIQUE(gateway_txn_id)`? already-processed check? guarded transitions? |
| ⌨️ Queries | `SELECT gateway_txn_id,count(*) FROM payments GROUP BY 1 HAVING count(*)>1;` · order state history by id |
| 🛠️ Fix | **idempotency key** per attempt (store it; repeat→return original, send same key to gateway) · `UNIQUE(gateway_txn_id)`,`UNIQUE(idempotency_key)` · webhook: verify signature→record event ID unique→process only if new→200 fast→heavy work queued · guarded `UPDATE ... WHERE status='pending'` only `pending→paid` · **reconciliation job** daily gateway vs DB · refund duplicates via gateway linked to original txn |
| 🛡️ Prevent | payment PR checklist: idempotency/unique/webhook-dedupe/timeout behaviour · tests: same webhook ×2, retry-after-timeout, double-click = 1 charge · dup-txn + success-rate alerts · 🔴 never log full card data (gateway tokens, PCI scope) |
| 📟 Verify | ____ days zero duplicates; reconciliation clean |
🔵 *"With money I assume every request retries and every webhook arrives twice. Safe under repetition, not just correct once."*

#### 5 · 🏨 Double booking (room/slot/seat/appointment) 🚨🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | same resource+time, two customers; conflict list ____ |
| 📟 Signals | overlapping rows; creation timestamps close; channels disagree (web/admin/partner API) |
| 🩹 Mitigate | stop new bookings resource/slot if live; ops/support exact conflict list — business decides keeper+compensation, eng never silently cancels |
| 🔍 First checks | availability SELECT then INSERT separate = race window · timezone local vs UTC/DST/date-only · boundary: checkout 11:00 + check-in 11:00 allowed = half-open `[start,end)` · no DB overlap constraint · copy-pasted logic per channel |
| ⌨️ Audit SQL | `SELECT a.id,b.id FROM bookings a JOIN bookings b ON a.resource_id=b.resource_id AND a.id<b.id AND a.starts_at<b.ends_at AND b.starts_at<a.ends_at;` |
| 🛠️ Fix | **PG exclusion constraint** `EXCLUDE USING gist (resource_id WITH =, tstzrange(starts_at,ends_at) WITH &&)` — buggy code still can't double-book · or lock resource row `FOR UPDATE`+re-check overlap+insert in txn · store UTC, display-convert · idempotency key on create · hold/waitlist+expiry |
| 🛡️ Prevent | parallel same-slot test = 1 winner · daily overlap audit+alert · ONE shared booking service all channels |
| 📟 Verify | parallel test 1 success; audit 0 overlaps ____ days |
🔵 *"Check+insert weren't atomic and DB had no overlap protection. Exclusion constraint/row-lock + UTC; parallel test, one winner."*

### 🔐 ORGAN C — Tenant/Authz leaks (6, 14) · SEV-1 · worse than downtime
#### 6 · 👀 Tenant data leak (multi-tenant SaaS) 🚨🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | Customer A sees B's data; endpoint ____, records ____, when ____ |
| 📟 Signals | cross-tenant 200s in logs; 403-spike (probing); cache key w/o tenant; guessable IDs |
| 🩹 Mitigate | **security incident**: disable leaking endpoint/flag or emergency filter NOW (feature down > leaking) · escalate lead/security/legal · timeline doc · preserve logs, delete nothing · 🔴 don't ask customer to "test more" on real data |
| 🔍 First checks | missing `WHERE tenant_id=?`? tenant ID from request body (fakeable) vs auth token/session? siblings: exports/reports/search/**cache keys**/jobs/admin-impersonation/file URLs guessable-no-auth · sequential IDs→IDOR (§14) · audit logs: since when, who saw whose, exactly — blast radius with data not hope |
| ⌨️ Search | grep codebase unscoped queries: `grep -rn "FROM <table>"` / ORM models w/o tenant scope; cache key pattern audit |
| 🛠️ Fix | central scoping layer (base query injects tenant_id from auth context) not per-query memory · strongest: **PG Row-Level Security** DB filters even if app forgets · tenant only from verified token · cache keys include tenant_id · file ownership check+signed expiring URLs · audit every similar endpoint |
| 🛡️ Prevent | CI tests: A cannot read/update/delete B per resource · review+lint unscoped queries · pen-test tenant boundary · cross-tenant attempt alert · honest prompt disclosure per company/legal (hiding destroys trust) |
| 📟 Verify | cross-tenant test suite green; scoped-access audit list complete |
🔵 *"I don't trust every query to remember the filter. Enforce centrally — and where possible, in the database itself."*

#### 14 · 🔓 IDOR / authorization bypass 🚨🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | `/invoices/1001`→`1002` = other's invoice. Authn ✅ authz ❌. Read-only or update/delete/pay too? |
| 📟 Signals | sequential-ID scanning in logs; 200s on others' IDs; mobile API forgotten vs web fixed |
| 🩹 Mitigate | confirm with YOUR two test accounts only 🔴 never real customer data · urgent auth check / disable endpoint if exploited · preserve logs · escalate · thank reporter, never punish disclosure |
| 🔍 First checks | endpoints fetch-by-ID w/o owner/tenant/role check · siblings (one IDOR ⇒ family): downloads/exports/API/admin role checks · exploited? log scan pattern |
| ⌨️ Test | two tokens: `curl -H "Authorization: Bearer <A>" /invoices/<B-id>` expect 404 |
| 🛠️ Fix | scoped load `WHERE id=? AND tenant_id=?` or policy check · deny-by-default central policies/middleware · **404 not 403** for others' objects (don't confirm existence) · 🔴 UUID ≠ authorization (harder guessing only — classic trap, say it) · fix all siblings |
| 🛡️ Prevent | per-endpoint checklist authn+authz+tenant+validation · cross-user CI tests read/update/delete · security review/pen-test · 403/404 scan alert |
| 📟 Verify | A→B all verbs blocked; sibling audit done |
🔵 *"Authentication is not authorization."*

### 🧠 ORGAN D — App decay (7) · 🩸 Bloodstream (8, 9, 17)
#### 7 · 🎈 Memory leak → OOM 🚨
| Field | Card |
|---|---|
| 🚨 Symptom | slower over hours/days, mem ____→____, OOM-killed, restart "fixes" temporarily |
| 📟 Signals | mem graph rises traffic-flat, never returns to baseline after load drops = leak; restarts at ceiling |
| 🩹 Mitigate | rolling restart one instance at a time (+scale); **heap snapshot/profile one instance BEFORE restart** if safe |
| 🔍 First checks | mem vs time vs traffic graph · deploy started climb? · heap snapshots ×2 diff: growing object type (Node `--inspect`; check native/Buffer outside heap) · suspects: global array/map/cache no eviction, listeners per request, closures holding data, timers never cleared, conns/cursors unclosed, every request/log in memory · cache max+TTL set? (unbounded cache = leak with good intentions) · reproduce staging load+repeat request |
| ⌨️ Commands | `free -h` · `ps aux --sort=-%mem` · `dmesg -T\|grep -i oom` · `docker stats` |
| 🛠️ Fix | bound every cache max+TTL+LRU · remove listeners/timers · close in `finally` · stream big files not load-whole · no per-request data in global state · safety net only: mem limit+alert ____%+graceful restart |
| 🛡️ Prevent | growth-**rate** alert not just high value · soak test (load for hours) pre-release · review: "what removes entries from this global?" |
| 📟 Verify | mem flat ____ under soak ____h |
🔵 *"Restart is mitigation, not fix. Heap snapshots found unbounded ____; bounded it; flat under soak; growth-rate alert added."*

#### 8 · 🚗🚗 Queue backlog 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | jobs (email/PDF/webhook/report) pile: depth ____, **oldest age ____** (age > count), wait ____ vs seconds expected |
| 📟 Signals | arrival/s vs completion/s; job p95 duration↑; failure/retry rate; DLQ growth |
| 🩹 Mitigate | scale workers if infra allows · pause low-priority (payments > marketing) · find **poison job** (always crashes, retries forever) · tell support delay impact |
| 🔍 First checks | ① math: arrival>completion ⇒ grows forever, tuning can't fix math ② workers alive/CPU/mem/stuck on slow DB/vendor no timeout ③ job slower after deploy / one tenant huge batch ④ retry storm no backoff ⑤ DB locks/N+1 inside job ⑥ priority inversion single FIFO |
| ⌨️ Checks | queue dashboard: arrival vs completion graph, oldest age, per-type p95, DLQ list; worker logs top failing job id |
| 🛠️ Fix | scale workers horizontally (idempotent jobs FIRST) · separate priority queues+pools · per-job timeout+max retries+**DLQ** · batch/cache inside job, fix its slow query · rate-limit producers (bulk import/abuse), shed/defer low priority |
| 🛡️ Prevent | alert oldest-age+depth growth · dashboard arrival/completion/p95/fail/DLQ · load-test queue path, capacity for peak (campaign/month-end) · every job: idempotent+timeout+retry policy+DLQ checklist |
| 📟 Verify | backlog cleared ____; age back <____; completion ≥ arrival |
🔵 *"Arrival ____/s, completion ____/s. Cause ____. Scaled, paused low-priority, DLQ'd poison, split queues; alert on oldest age."*

#### 9 · 🐃 Cache stampede / thundering herd 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | hot key expires → 100s miss same moment → same expensive query → DB melts → more pile-up |
| 📟 Signals | DB CPU spike + hit% crash (95%→40%) + one hot key/endpoint; TTLs identical expiring together |
| 🩹 Mitigate | extend TTL / **serve stale** · rate-limit endpoint · scale read capacity · 🔴 NEVER flush whole cache (= total stampede) |
| 🔍 First checks | which key, rebuild cost, req/s needing it · single-flight exists or everyone rebuilds? · cache restart/evict (mem full) mass-miss? |
| ⌨️ Commands | `redis-cli INFO stats` hit% · `--hotkeys` · `TTL <key>` |
| 🛠️ Fix | **single-flight/coalescing**: one rebuilds, others wait/stale · **stale-while-revalidate** background refresh · **TTL jitter** 60±10m · pre-warm critical pre-peak/post-deploy · cheaper rebuild (index/precompute) · negative caching ("not found" brief TTL) |
| 🛡️ Prevent | hot-key checklist TTL+jitter+max+stampede guard · hit% alert · load-test expiry moment not just steady state |
| 📟 Verify | hit% back ____%; DB CPU ____% |
🔵 *"____ requests rebuilt one key at once. Served stale, added single-flight+jitter+SWR; hit rate and DB recovered."*

#### 17 · 🔌 Third-party API down (payment/SMS/email/maps/AI) 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | provider down/slow; your code fine, product broken; feature ____ |
| 📟 Signals | vendor latency/timeout/5xx↑; **auth error = maybe YOUR expired key/quota**; threads pile waiting |
| 🩹 Mitigate | fallback/2nd provider · queue-and-retry-later · cached data · manual process · honest user msg ("payments unavailable, cart saved") · stop hammering retries |
| 🔍 First checks | your side first: key/quota/billing/config/DNS/request-format change · provider status+error codes+latency (slow worse than down) · blast radius: non-critical dep blocking critical flow? |
| ⌨️ Commands | `curl -w` timing to vendor health/sandbox · grep logs by vendor error code counts |
| 🛠️ Fix | timeout every external call · retry only idempotent + exp backoff+jitter+max · **circuit breaker** fail-fast to fallback · queue waitable work (email/SMS), idempotent drain on recovery · fallback provider if business justifies · 🔴 optional dep never blocks core txn (order succeeds, email queued) |
| 🛡️ Prevent | dependency map: API/owner/fallback/timeout/quota-alert · synthetic checks+vendor error/latency alert · contract/sandbox tests, track deprecations · status-msg template ready |
| 📟 Verify | backlog drained no duplicates; fail% normal |
🔵 *"Confirmed not our key/config, enabled fallback/queue, messaged users honestly; timeouts+breaker+backoff added."*

### 🚑 ORGAN E — Deploy / Infra / Traffic (10, 11, 12, 15, 16)
#### 10 · 📈 Bad deploy — rollback decision 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | release ____ out; errors ____%→____% / critical flow broken; team debates fix-forward vs rollback |
| 📟 Signals | error onset = deploy minute; new stack signature; canary % vs all; bad data being written? |
| 🩹 Mitigate | **RULE: severe + fix not obvious in minutes ⇒ ROLLBACK FIRST, debug after.** Rollback ≠ failure. Comms: "Rolling back ____ due ____, next update ____." Preserve bad-version logs before gone |
| 🔍 First checks | signature: stack/config-env missing/migration/dependency version · scope feature vs whole app · 🔴 data danger: stop writes ASAP (code rollback ≠ data undo) · rollback safe? migration backward-compatible (expand-contract) |
| ⌨️ Checks | deploy timeline vs error graph overlay; diff version ____→____; feature-flag state |
| 🛠️ Fix | rollback / flag off / traffic shift back (blue-green/canary = instant) · fix-forward ONLY tiny+understood+tested, rollback ready · bad-data repair scripted+reviewed+backed-up, verify counts · re-deploy fixed via canary+error watch |
| 🛡️ Prevent | CI+staging smoke · canary/flags risky changes · auto-rollback trigger errors>____% for ____m · backward-compatible migrations · small frequent deploys (small blast) · postmortem: what test/alert catches this? |
| 📟 Verify | errors back ____% post-rollback in ____m |
🔵 *"Fix wasn't obvious, rolled back in ____m, errors normalised, diagnosed from preserved logs. Rollback protects users; pride fixes forward."* 🔴 Trap: "we never roll back."

#### 11 · 💀 Database down / unreachable 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | "connection refused/timeout" everywhere; site down/read-only broken; errors ____% |
| 📟 Signals | DB host CPU/mem/**disk**; conns at max; replication lag; provider status |
| 🩹 Mitigate | failover replica if supported · maintenance/read-only honest msg · **stop retry storms** (hard retries prevent recovery) · comms early, ETA honest-unknown, next update time · 🔴 no blind DB restart w/o disk/logs check; never delete data files |
| 🔍 First checks | process down vs network vs disk-full (§16) vs conn limit vs app pool · DB logs crash/corruption/max-conn/lock-deadlock/long txn · DNS/firewall/security-group/cert expiry · recent migration lock/config/credential rotation · replica lag/failover/**split-brain** (two primaries = 🔴🔴) |
| ⌨️ Commands | `df -h` · `ss -tlnp` · `journalctl -u <db> --since "15 min ago"` · PG conns-vs-max query §3 |
| 🛠️ Fix | restart/failover per **runbook**; verify integrity+last txn point · kill blocking long txn if identified+approved · root: disk/conns (pool+leak)/migration lock (online methods) · reopen traffic gradually (cold-cache stampede watch) |
| 🛡️ Prevent | backups + **tested restore** (untested = hope) · know RPO ____ / RTO ____ · HA replica+tested failover · pooling PgBouncer · disk/conn/lag alerts · runbook+game day drill |
| 📟 Verify | data verified to ____; errors normal; downtime ____, data loss ____ (honest) |
🔵 *"Confirmed [disk/conns/host], maintenance mode, stopped retry storm, failed over per runbook, verified data, reopened gradually."*

#### 12 · 🌊 Traffic spike 5–20× (viral/campaign/Eid-sale — or attack?) 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | traffic ____×, latency↑ errors starting; legit vs bot/DDoS? |
| 📟 Signals | req/s by endpoint/country/user-agent; cache hit%; DB conns/CPU; vendor quota |
| 🩹 Mitigate | scale app instances · CDN cache static/public · rate-limit abusive IP/endpoint · shed non-critical (recommendations/analytics) protect checkout/login · tell business what's protected/degraded |
| 🔍 First checks | real vs bots · bottleneck order app CPU→DB conns/CPU→cache→vendor limits→bandwidth · hot endpoint cacheable? · read-heavy (replica/cache) vs write-heavy (queue writes) · 💸 autoscale max/budget (unbounded scale = shocking bill) |
| ⌨️ Commands | `top`/`docker stats` · redis hit% · PG conns · CDN cache-status headers `curl -I` |
| 🛠️ Fix | horizontal scale **stateless** app tier (session/data DB/Redis not local mem) · CDN+Redis+HTTP cache, serve stale peak · queue non-urgent · graceful degradation simpler page works · rate-limit+WAF abusive · **pre-scale known events**, don't wait alerts |
| 🛡️ Prevent | load test ____× peak, know breaking point first · autoscale sane max+alerts · campaign capacity calendar · single-points-of-failure documented w/ trade-offs |
| 📟 Verify | errors ____%, p95 ____ at ____× traffic |
🔵 *"Bottleneck was ____. Scaled ____, cached ____, rate-limited ____, degraded ____ to protect checkout."*

#### 15 · 🧱 Data migration gone wrong 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | schema/backfill half-failed, data corrupted, or `ALTER` locked big table → app down |
| 📟 Signals | migration history state; row counts before/after; lock waits; app↔schema mismatch errors |
| 🩹 Mitigate | stop migration / stop writes if corrupting · note exactly how far it got · assess schema+data+app compatibility · rollback-vs-roll-forward w/ lead · check backup/snapshot point |
| 🔍 First checks | what ran/didn't (history table, logs, counts) · locking long txn on huge table · sample rows/counts/nulls/duplicates · new code expects missing column / old code broken by dropped column |
| ⌨️ Queries | `SELECT count(*), count(col) FROM t;` null-gap · migration table `SELECT * FROM migrations ORDER BY id DESC LIMIT 5;` (framework equiv.) |
| 🛠️ Fix | roll forward corrected **idempotent** script (re-run safe) · or restore snapshot pre-migration + replay/reconcile later writes, data-loss window honest w/ business · backfill small batches ____ rows+pauses, never one giant txn · **expand-contract**: add→dual-write/backfill→switch reads→drop old later deploy, each rollback-safe |
| 🛡️ Prevent | test on prod-size staging copy, time it · snapshot immediately before risky migration + written rollback plan · concurrent/online index · off-peak resumable backfill jobs w/ progress · review checklist+2nd eyes |
| 📟 Verify | counts+samples match expected ____; app errors normal |
🔵 *"Stopped it, assessed counts vs backup, [batched idempotent roll-forward / restored to ____], verified counts+samples."*

#### 16 · 💾 Disk full 100% 🚨🚨
| Field | Card |
|---|---|
| 🚨 Symptom | logs/uploads fail, DB may crash, deploys fail; silent until catastrophic |
| 📟 Signals | `df -h` 100% mount ____; growth rate GB/day ____; inode exhaustion possible |
| 🩹 Mitigate | rotate/compress old logs · delete clearly-safe temp/old artifacts · expand cloud volume · 🔴 NEVER delete DB data/unknown files in panic · verify app/DB recovery+errors |
| 🔍 First checks | `df -h`/`du` big dirs: logs/uploads/DB/docker images/backups · rotation configured? debug logging in prod? error loop GBs? · backups on SAME disk as DB (classic: backup kills what it protects) · deleted-but-open files `lsof +L1` |
| ⌨️ Commands | `df -h; df -i` · `du -xh --max-depth=1 /var\|sort -h` · `docker system df` · `journalctl --disk-usage` |
| 🛠️ Fix | rotation+retention, ship logs central, cap prod log level · uploads→object storage S3-like+lifecycle · separate volumes DB/logs/backups · expand w/ headroom · scheduled docker/artifact cleanup |
| 🛡️ Prevent | alerts **70% + 85%** + growth-rate "full in ____ days" · disk dashboard/server, monthly capacity review · runbook pre-approved safe-cleanup list (no 3am improvisation) |
| 📟 Verify | usage ____%, growth ____/day, services healthy |
🔵 *"Unrotated [logs/backups same volume] filled disk. Freed safely from ____, rotation+object storage+70/85% alerts. Monitor growth rate, not just %."*

### 🧑 ORGAN F — People / Client / Process (18–22) · no stack trace, still incidents
🟣 Scope–time–cost triangle: push one corner, others move. Client chooses consciously; never absorb silently. 🔴 Badmouthing client/PM/team in any story.

#### 18 · 🔀 Client requirement change mid-project
| Field | Card |
|---|---|
| 🚨 Symptom | halfway: new feature/workflow; "small change" touches schema+API+UI; deadline/budget agreed for old scope |
| 📟 Signals | impact surface: schema/API/UI/tests/migration/vendor/security |
| 🩹 First conversation | listen fully, no instant yes/no · restate change, confirm · ask **why** (real need may be smaller than requested solution) · 🔵 *"I'll assess impact on time/cost/quality and come back by ____."* |
| 🔍 Diagnose | impact analysis all layers · options not one answer: (a) full now new estimate (b) minimal now/full later (c) swap equal-size lower priority (d) next phase · triangle trade-off explicit · risks/re-test/assumptions dying |
| 🛠️ Fix=agreement | **written change request**: scope+estimate+deadline+cost approved BEFORE work (verbal "just do it" = dispute later) · backlog/plan updated visibly, team re-told · 🔴 don't silently cut testing/security; if insisted, risk acceptance in writing |
| 🛡️ Prevent | discovery/prototype risky areas early · weekly working demo (changes surface cheap) · SOW change process+explicit assumptions · modular design (change touches one area) |
| 📟 Verify | agreed option delivered ____; revised deadline ____ kept |
🔵 *"Changes are normal; unmanaged changes kill projects. I make trade-offs visible early."*

#### 19 · 📅 Deadline will miss (you know early)
| Field | Card |
|---|---|
| 🚨 Symptom | honest forecast: won't land; estimate wrong/dependency late/scope grew/bug harder |
| 📟 Signals | remaining work vs real rate; critical path; must-have vs nice-to-have |
| 🩹 First actions | verify reality no hope-math · tell manager/client **as soon as you know** (early bad news=professional, deadline-day surprise=betrayal) · bring options not only problem |
| 🔍 Diagnose | why: scope/underestimate/blocked/rework/unclear req · critical path tasks, parallelize/cut what · quality floor uncuttable: data safety/payment/security/core flow |
| 🛠️ Options | cut to MVP core ____ defer ____ · move date ____ full scope · add help 🟡 late help can slow (onboarding/comms), separable tasks only · phased delivery part on date · daily visible progress, re-estimate actual velocity |
| 🛡️ Prevent | ranges+assumptions estimates · small breakdown, actual-vs-estimate calibration · buffer unknowns · prototype riskiest first · weekly demo vs plan, raise at forecast slip |
| 📟 Verify | core shipped ____, remainder ____ |
🔵 *"I'd rather give bad news early with options than good news late that turns false."*

#### 20 · ⚔️ Disagreement with senior / PM
| Field | Card |
|---|---|
| 🚨 Symptom | approach/estimate/priority/quality dispute; PM fast vs senior architecture vs you |
| 📟 Signals | disagreement type: **facts** testable / **trade-offs** values / **taste** either works |
| 🩹 First conversation | person ≠ problem · hear their reasoning fully first (you may lack business/client/budget context) · your concern w/ evidence data/prototype/incident/cost not "I feel" · identify decision owner; disagree then commit (unless safety/ethics/legal) |
| 🔍 Diagnose | facts→timeboxed spike, data decides · trade-offs→written options cost/risk/time, owner picks eyes-open · taste→team consistency wins (consistency is a feature) |
| 🛠️ Fix | document decision+reasoning **ADR** (not re-argued monthly) · overruled→implement professionally, record concern+mitigation "accept ____ risk, revisit if ____" · escalate only serious data-loss/security/illegal/false-promise — calm, private, options |
| 🛡️ Prevent | RFC/design doc big decisions · review culture juniors question seniors safely · blameless reviews, revisit w/ outcome data |
| 📟 Verify | decision shipped ____; relationship intact |
🔵 *"I disagree on ideas with evidence, then commit fully — escalate only data/security risk."* 🔴 Story where you're 100% right, all others foolish.

#### 21 · 🙋 Production bug YOU caused
| Field | Card |
|---|---|
| 🚨 Symptom | your code/config incident; users affected ____; every senior has one (never = lying/never shipped) |
| 📟 Signals | timeline change→deploy→first error→detection→mitigation; data damage? |
| 🩹 First 15m | **own it immediately** channel: "From my change ____, I'm on mitigation." No hiding/blame-shift · mitigate rollback/flag/fix severity-first (users>ego) · honest impact, help support affected list |
| 🔍 Diagnose | why tests/review/staging missed: missing case/edge/config diff/review gap · data repair needed? |
| 🛠️ Fix | correct fix + regression test fails-old/passes-new · data repair scripted/reviewed+verify · postmortem blameless-but-accountable: YOUR name, actions, dates |
| 🛡️ Prevent | missing test/alert/checklist added · share lesson team-wide · smaller deploys/canary/flags risky paths · personal checklist from own pattern ("test empty/null/large") |
| 📟 Verify | rollback ____m; recurrence none ____ |
🔵 *"I judge engineers not by zero mistakes, but detection speed, honesty, and whether it can happen twice. Hiding is worse than making."*

#### 22 · 🏚️ Legacy code refactor decision
| Field | Card |
|---|---|
| 🚨 Symptom | messy, slow to change, bug-prone; business wants features, you want refactor; rewrite temptation 🔴 |
| 📟 Signals | measured pain: change lead time ____, bug rate area ____, incidents, onboarding difficulty ("ugly" ≠ business case) |
| 🩹 First assessment | understand before judging: why built so, hidden business rules, dependents · test coverage? (refactor w/o tests = rewrite+hope) |
| 🔍 Diagnose | hotspots change-most+break-most first, not everywhere · money/auth flows: **characterization tests** capture current behaviour first · options (a) leave+wrap (b) **strangler** incremental replace, old runs (c) full rewrite last resort: hidden rules, long freeze, second-system effect |
| 🛠️ Fix=plan | business case business language: delivery speed/fewer incidents/hiring + cost/timeline · tests→extract one module→ship→measure→next, features keep shipping · boy-scout: touched code slightly better, refactor inside feature tickets · defined done+stop condition (refactor forever = failure) |
| 🛡️ Prevent | tests/CI/review new code (no new legacy) · ADRs, delete dead code, scheduled dependency updates · tech-debt list pain×frequency reviewed w/ PM as product work |
| 📟 Verify | change time ____→____, bugs ____→____ |
🔵 *"Instead of rewrite: characterization tests + strangler piece-by-piece while shipping. Prove value incrementally."* 🔴 "Rewrote in [framework] because old was bad" = risk+ego.

---
## 🔀 5. CROSS-CUTTING MEGA-TABLES (patterns interviewers probe across cards)

> 🇧🇩 সহজ বাংলায়: বারবার ফিরে আসা pattern: check-then-act ফাঁদ, retry-এর নিয়ম, rollback কখন নিরাপদ।
### A. "Check-then-act" family — one pattern, four costumes
| Scenario | Unsafe gap | Atomic/DB answer | Proof test |
|---|---|---|---|
| 3 oversell | read stock→decide→write | conditional UPDATE / FOR UPDATE / CHECK | N buys, 1 item, 1 win |
| 5 booking | check overlap→insert | exclusion constraint / lock+recheck | parallel slot, 1 win |
| 4 payment | charge→record / webhook×2 | idempotency key+UNIQUE+guarded transition | webhook×2, retry, double-click=1 |
| 6/14 leak/IDOR | fetch by ID→return | tenant/owner-scoped query, RLS, policy | A→B read/update/delete blocked |
### B. Retry/timeout law (4, 8, 9, 11, 17)
| Rule | Detail |
|---|---|
| timeout everything external | no timeout = one slow dep hangs all threads |
| retry only idempotent/safe | payment retry w/o key = double charge |
| exp backoff+jitter+max | 1s,2s,4s… randomize; instant retry = storm multiplying load |
| circuit breaker | repeated fail→cooldown→fail fast fallback; half-open probe |
| queue what can wait | email/SMS/report; drain idempotently on recovery |
| DLQ poison | max retries→park for human, never infinite corridor retry |
### C. Rollback safety matrix (10, 11, 15, 21)
| Change | Rollback code safe? | Data undo? | Pattern |
|---|---|---|---|
| app code only | ✅ previous version | n/a | canary/flag/blue-green |
| config/env | ✅ revert value | check side effects | version config, audit |
| additive migration (new col) | ✅ old code ignores | keep column | expand-contract step 1 |
| destructive migration (drop col) | 🔴 old code breaks | restore/repair only | contract only in later deploy |
| bad data written | code ✅ | 🔴 separate repair script | counts, backup, reviewed |
| feature flag off | ✅ instant | in-flight jobs? drain/check | kill-switch pre-built |
### D. Scaling ladder — cheapest first, stop when solved (1, 8, 12)
`index/paginate → cache/CDN/serve-stale → queue async → scale stateless app → read replica → pool tune (after slow-query fix) → partition/shard (last, proven need)` 🔴 Kafka/microservices/sharding as first answer = junior signal.

## 🔢 NUMBER HOOKS

> 🇧🇩 সহজ বাংলায়: মনে রাখার সংখ্যা: threshold (সীমা) আর সময়ের হিসাব।
```
7 moves in order · 15m clock 2+2+3+5+3 · 4 golden signals · p95≠average · SEV-1 money/data first
1 item/N buyers/1 winner · 2× every webhook+retry assumed · disk 70/85%+growth · hit% 95→40=stampede
arrival>completion=∞ backlog · rollback severe+unknown in minutes · RPO/RTO known · ____ real only
```

## 🧱 TRAP WALL

> 🇧🇩 সহজ বাংলায়: এই ভুলগুলো incident-কে আরও বড় করে।
| 🔴 Never | 🟢 Instead |
|---|---|
| solution before scope/what-changed | confirm→mitigate→communicate→diagnose |
| "check logs" vague | signals→trace split→1 hypothesis |
| restart all / flush cache / kill blindly | one instance, snapshot, serve stale |
| bigger pool/indexes/workers blind | EXPLAIN / queue math / bottleneck proof |
| UUID prevents IDOR · backup exists=safe | authz check · tested restore |
| retry every payment · cache everything | idempotent+backoff · TTL/purpose/invalidation |
| rollback undoes data · rewrite legacy | data repair separate · strangler |
| invented metrics · blame others · hide own bug | ____ real · process · own sentence 1 |
| speed over money/data · "we" for your work | 💰🔐 first · I=mine, we=team |

## ⚡ DRILLS (2 min aloud each, then check — full set topic Part 23)

> 🇧🇩 সহজ বাংলায়: ২ মিনিট করে জোরে বলো, তারপর মিলিয়ে দেখো।
```
1 p95↑ post-deploy errors normal → scope/time→rollback?→split app/DB/external, slow query/new path
2 1 seat 2 booked, 2 protections → atomic/lock + DB constraint (+idempotency+concurrency test)
3 webhook ×2 → verify sig→unique event→already done? 200 no re-apply→guarded transition→reconcile
4 queue +1000/hr workers healthy → arrival/completion, duration, poison/retry, DB, priority before scale
5 hit 95→40% DB CPU 100% → stampede: stale, single-flight, rate-limit, NEVER flush all; jitter+SWR
6 mgr fix-forward users down → rollback w/ impact data, debug offline; overruled: record+timebox+rollback ready
7 tenant saw B once "refresh fixed" → NO: security incident, disable, logs, scope, RLS/central, tests, disclosure
8 mem +100MB/day weekly restart → mitigation≠fix: heap diff, bound cache, soak, growth alert
9 big feature same deadline → "assess impact, options by ____"→written agreement, never silent yes
10 your outage failure Q → own 1st→impact→mitigation→root→systemic prevention→habit changed
Rapid: avg vs p95? p95 · pool bigger? no · UUID IDOR? no · retry pay? idempotent only · backup? tested restore
       restart leak? mitigates · indexes? EXPLAIN proof · rollback data? no · cache all? purpose/TTL · rewrite? strangler
```

---
## 🧭 6. SYMPTOM → ORGAN DIAGNOSTIC MATRIX (first fork in every diagnosis)

> 🇧🇩 সহজ বাংলায়: লক্ষণ দেখে কোন organ (অংশ) অসুস্থ তা বাছাই: diagnosis-এর প্রথম মোড়।
| You see | Likely organ | Confirm with | Rule out | Go card |
|---|---|---|---|---|
| one endpoint slow, others fine | query/N+1/payload/vendor for that route | trace split, query count | global CPU/DB saturation | 1,2,13 |
| all endpoints slow, traffic flat | DB lock/slow query, vendor, GC/event-loop | pg_stat_activity, vendor p95, mem graph | traffic capacity | 1,2,7,17 |
| all slow + traffic spike | saturation app/DB/cache | golden signals overlay | single bad query | 12,9 |
| errors start deploy minute | bad deploy/config/migration | version diff, new stack | vendor coincidence | 10,15 |
| errors only payments | gateway/webhook/idempotency | txn trace, dup query | app-wide outage | 4,17 |
| stock negative / slot double | race check-then-act | parallel repro, constraint audit | manual admin edit | 3,5 |
| A sees B data / ID change works | tenant/authz missing | 2 test accounts, sibling grep | cache-only stale | 6,14 |
| mem sawtooth rising days | leak/unbounded cache | heap diff, growth rate | legit cache warm-up plateau | 7 |
| jobs age rising, workers busy | arrival>completion / slow job | queue math, job p95 | worker count alone | 8 |
| DB CPU 100% + hit% crash | stampede/hot key | redis INFO, hotkeys | organic traffic alone | 9,12 |
| connection refused everywhere | DB/host/network/disk | df, ss, DB logs, conns | app code bug | 11,16 |
| writes fail, reads ok | disk full / lock / read-only failover | df -h/-i, locks, replica state | auth/permissions | 16,11,15 |
| vendor feature dead, core ok | third-party/key/quota | status, auth vs 5xx vs timeout | your deploy | 17 |
| report kills OLTP DB | heavy query/no replica | EXPLAIN, active sessions | index missing only | 2,1 |
| deadline/scope/conflict pain | process, not infra | critical path, impact analysis | technical fix | 18,19,20 |

## 🧮 7. FORMULAS & BACK-OF-ENVELOPE MATHS (say the maths, sound senior)

> 🇧🇩 সহজ বাংলায়: মুখে মুখে হিসাব: queue কতক্ষণে খালি হবে, error rate কত। সংখ্যা বললে senior শোনায়।
| Quantity | Formula | Worked shape (fill yours) | Decision it drives |
|---|---|---|---|
| Error rate | `5xx / total requests ×100` | ____/____ = ____% vs baseline ____% | SEV, rollback trigger |
| Cache hit rate | `hits/(hits+misses)×100` | ____% → ____% | stampede? TTL/eviction |
| Queue drain time | `backlog/(completion−arrival)` if completion>arrival | ____/(____−____)=____ min | ETA to support; scale need |
| Required workers | `arrival/s × job_seconds` (+headroom) | ____×____=____ workers | scale vs optimise job |
| Disk days left | `free_GB / growth_GB_per_day` | ____/____=____ days | expand/rotate urgency |
| Connection headroom | `active/max_connections×100` | ____/____=____% | pool vs DB ceiling |
| Availability downtime | 99.9%≈43m/mo · 99.95%≈22m · 99.99%≈4.3m | SLO ____ error budget ____m | release freeze vs ship |
| p95 meaning | 95% faster than X, 5% slower | p50 ____ p95 ____ p99 ____ | tail pain, not average |
| Retry amplification | `attempts = 1+retries` per failure × instances | ____×____ req hitting vendor/DB | backoff/breaker necessity |
| Index trade-off | read gain vs write+disk cost per index | query ____→____ms, writes ____ | keep/drop index proof |
| Blast radius % | `affected users/tenants ÷ total ×100` | ____/____=____% | canary size, comms scope |
| MTTR split | detect+mitigate+fix+verify minutes | ____+____+____+____ | where process improves |

## 📣 8. COMMUNICATION TEMPLATES (copy, fill, send — 1 talker, updates on promised clock)

> 🇧🇩 সহজ বাংলায়: Incident-এর সময় কাকে কী লিখবা তার তৈরি ছাঁচ। একজনই কথা বলবে, সময়মতো update দেবে।
```
INITIAL (≤15m):  "🔴 [SEV-_] [feature] impact: [who/what, error%/p95]. Started ~[time].
                  Suspect [change/vendor/unknown]. Mitigating: [rollback/flag/pause].
                  Next update [time]. Owner: [name]."
UPDATE:          "🟡 Update [time]: impact now [____]. Done: [____]. Finding: [____].
                  Next: [____]. Next update [time]. User workaround: [____/none]."
USER-FACING:     "[Feature] temporarily unavailable/slow. Your [data/cart/order] is safe.
                  We're working on it; update by [time]."  (honest, no fake ETA, no blame)
RESOLVED:        "🟢 Resolved [time]. Cause: [plain]. Impact window [__–__], affected [____].
                  Verified [metrics ____]. Prevention actions: [owner+date]. Postmortem [link/date]."
MONEY/DATA:      support/finance/security get exact IDs list; customers via approved disclosure only;
                  never promise refund/compensation before business decision recorded.
```
### 📋 Postmortem skeleton (blameless, accountable)
| Section | Fill |
|---|---|
| Summary/impact | SEV, window ____–____, users/tenants/money affected ____ |
| Timeline | detect/mitigate/diagnose/fix/verify timestamps, who did what |
| Root cause | proven mechanism, evidence link (graph/log/query) |
| Why not caught | test/alert/review/staging gap named |
| What went well / poorly | honest both columns |
| Actions | each: action + owner + date + verification (alert/test/constraint/runbook) |
| Data/money repair | counts reconciled ____, refunds/repairs linked IDs |

## 🔬 9. HYPOTHESIS LOG (diagnose like a scientist, not a gambler)

> 🇧🇩 সহজ বাংলায়: Hypothesis মানে আন্দাজ। লিখে লিখে একটা একটা করে পরীক্ষা করো, জুয়া খেলো না।
| # | Hypothesis | Prediction if true | Test (read-only first) | Result keep/kill |
|---|---|---|---|---|
| H1 | deploy ____ caused it | errors start deploy minute, new stack | overlay graphs, diff | ____ |
| H2 | DB query/lock | active sessions/lock waits spike | pg_stat_activity, EXPLAIN | ____ |
| H3 | vendor slow/down | vendor p95/timeout spike, core ok | status, curl timing, error codes | ____ |
| H4 | saturation/traffic | CPU/conns/queue at ceiling w/ traffic | golden signals | ____ |
| H5 | cache/queue collapse | hit% crash / oldest-age rising | redis INFO, queue math | ____ |
Rule: change one variable, record result, kill hypotheses publicly in timeline. Guessing in prod = 🔴.

## ⌨️ 10. DEEP COMMAND EXPANSION (second wave, after §3 grid)

> 🇧🇩 সহজ বাংলায়: দ্বিতীয় ধাপের command, যখন প্রথম grid-এ কারণ মেলেনি।
```sql
-- PG: index usage / unused indexes (write-cost candidates, verify over time):
SELECT relname, indexrelname, idx_scan FROM pg_stat_user_indexes ORDER BY idx_scan ASC LIMIT 15;
-- PG: table seq-scan heavy (missing index suspects):
SELECT relname, seq_scan, idx_scan, n_live_tup FROM pg_stat_user_tables
WHERE seq_scan>0 ORDER BY seq_scan DESC LIMIT 15;
-- PG: replication lag (on primary/replica as applicable):
SELECT client_addr, state, pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes
FROM pg_stat_replication;
-- PG: duplicate-money / overlap / negative-stock audits (cards 3/4/5):
SELECT count(*) FROM products WHERE stock<0;
SELECT gateway_txn_id,count(*) c FROM payments GROUP BY 1 HAVING count(*)>1;
-- MySQL: lock waits + top SQL (performance_schema):
SELECT * FROM performance_schema.data_lock_waits\G
SELECT DIGEST_TEXT, COUNT_STAR, AVG_TIMER_WAIT/1e9 AS avg_ms
FROM performance_schema.events_statements_summary_by_digest ORDER BY AVG_TIMER_WAIT DESC LIMIT 10;
```
| Area | Command | Use |
|---|---|---|
| nginx/apache logs | `awk '{print $9}' access.log \| sort \| uniq -c \| sort -nr \| head` | status-code mix 2xx/4xx/5xx |
| slowest routes (log fmt permitting) | `awk '{print $7}' access.log \| sort \| uniq -c \| sort -nr \| head` | hot endpoint hunt |
| git/deploy correlation | `git log --oneline --since="2 hours ago"` · deploy tag/time ____ | what-changed evidence |
| k8s (if used) | `kubectl get pods` · `kubectl describe pod <p>` · `kubectl logs <p> --tail=200` · `kubectl top pods` | CrashLoop/OOMKilled/restarts/resources |
| systemd | `systemctl status <svc>` · `journalctl -u <svc> --since "15 min ago" -p err` | service down vs app errors |
| TLS/cert | `curl -vI https://<host> 2>&1 \| grep -i -E "expire\|subject\|issuer"` | expired cert = sudden total failure |
| DNS | `dig +short <host>` · `dig <host> @8.8.8.8` compare | DNS change/propagation |
| load sanity staging | parallel repro script N=____ concurrency, assert invariants | race proof cards 3/5/4 |

## 🎤 11. 60-SECOND SCRIPT INDEX — all 22 (Situation→Action→Result+Prevent, fill ____, time aloud)

> 🇧🇩 সহজ বাংলায়: ২২টা গল্পের ৬০ সেকেন্ডের ছাঁচ, পাশে বাংলায় মানে। নিজের সংখ্যা বসিয়ে বলো।
| # | Say: situation → action chain → result/prevent | 🇧🇩 বাংলায় মানে |
|---|---|---|
| 1 | p95 ____→____ after ____ → scope/what-changed/trace-split bottleneck ____ → mitigate+fix ____ → p95 ____, alert ____ | p95 বেড়ে গেছে: কোথায় আটকাচ্ছে বের করে fix, alert বসানো। |
| 2 | query ____s ____ rows → slow log, EXPLAIN seq scan ____ → composite index concurrent+rewrite → ____ms, slow-log review | Query ধীর: EXPLAIN দেখে index, তারপর ms-এ নামানো। |
| 3 | oversold ____ → pause+list orders → atomic update+CHECK → parallel ____ buyers 1 win, CI concurrency test | বেশি বিক্রি হয়ে গেছে: atomic update দিয়ে একজনই জিতবে। |
| 4 | double charge ____ → scope IDs, pause retry, trace payment → idempotency+UNIQUE+webhook dedupe, refund gateway → reconcile+tests, 0 dup ____d | দুইবার টাকা কেটেছে: idempotency আর dedupe, ফেরত দিয়ে মেলানো। |
| 5 | double-booked ____ → freeze slot, conflict list → exclusion constraint/lock+UTC → parallel 1 win, daily audit | একই slot দুজন পেয়েছে: constraint/lock দিয়ে একজনই পাবে। |
| 6 | A saw B ____ → disable feature, preserve logs, scope access → central tenant+RLS, audit siblings → cross-tenant CI tests | এক tenant অন্যের data দেখেছে: feature বন্ধ, scope ঠিক, audit। |
| 7 | mem ____→____ OOM → rolling restart, heap first → unbounded ____ bounded TTL/LRU → flat soak, growth alert | Memory ভরে OOM: সীমা বেঁধে দেওয়া, growth alert। |
| 8 | backlog ____ oldest ____ → arrival/completion math, poison DLQ → scale+split priority+fix job → cleared ____, age alert | Queue জমে গেছে: হিসাব করে scale, বিষাক্ত job DLQ-তে। |
| 9 | hot key expiry DB ____% → serve stale → single-flight+jitter+SWR → hit ____%, stampede checklist | Hot key মরে DB-তে চাপ: পুরনো উত্তর দাও, single-flight lock। |
| 10 | deploy errors ____% → rollback ____m → diagnose preserved logs ____ → canary re-deploy, auto-rollback/test | Deploy-এর পর error: rollback আগে, কারণ পরে। |
| 11 | DB unreachable ____% → maintenance, stop retries → failover/runbook, verify data ____ → tested restore, pooling, alerts | DB পাওয়া যাচ্ছে না: retry থামাও, failover, data যাচাই। |
| 12 | traffic ____× → bottleneck ____ → scale+CDN/cache+rate-limit+shed → errors ____% p95 ____, load test ____× | Traffic বেড়ে গেছে: bottleneck ধরে scale, cache, rate limit। |
| 13 | list ____ queries → query log lazy loop → eager load+paginate → queries ____ p95 ____, count test | List-এ অনেক query (N+1): eager load আর pagination। |
| 14 | IDOR invoice ____ → test accounts, urgent scope, log audit, siblings → policy deny-default 404 → cross-user tests | অন্যের invoice দেখা যাচ্ছে (IDOR): policy দিয়ে বন্ধ, test। |
| 15 | migration ____ → stop, counts vs backup → batched idempotent/restore ____ → expand-contract, snapshot, staging volume | Migration আটকেছে: গুনে মেলাও backup-এর সাথে, expand-contract। |
| 16 | disk 100% ____ → safe free ____ → rotation/object storage/separate volumes → 70/85+growth alerts | Disk ১০০% ভরা: নিরাপদে খালি, rotation, ৭০/৮৫% alert। |
| 17 | vendor ____ down → not our key, fallback/queue, honest msg → timeout/breaker/backoff → drain no dup, dependency map | Vendor বন্ধ: fallback/queue, সৎ বার্তা, timeout/breaker। |
| 18 | req change ____ → assess impact, options triangle → written agreement option ____ → delivered ____, weekly demo | Requirement বদলেছে: প্রভাব হিসাব, বিকল্প দিয়ে লিখিত সিদ্ধান্ত। |
| 19 | miss forecast ____ → early warning+options → cut/phase/move chosen → core ____ rest ____, range estimates | Deadline মিস হবে: আগেই জানাও, বিকল্প দাও। |
| 20 | disagree ____ → their constraint, evidence/spike → decision ____ documented ADR → result ____, commit/escalate rule | মতের অমিল: ওদের সীমা বোঝো, প্রমাণ দাও, সিদ্ধান্ত লিখে রাখো। |
| 21 | my bug ____ impact ____ → own, rollback ____m → root+regression+alert → postmortem actions mine, habit ____ | আমার bug: নিজে স্বীকার, rollback, regression test। |
| 22 | legacy pain ____ → measure, characterization tests → strangler piece-by-piece shipping → lead time/bugs ____ | Legacy কোডের যন্ত্রণা: মেপে, test দিয়ে, টুকরো টুকরো বদলাও। |

---
## 🔔 12. ALERT CATALOGUE (prevention made concrete — threshold + window + first runbook step)

> 🇧🇩 সহজ বাংলায়: কোন alert কখন বাজবে আর প্রথমে কী করবা তার তালিকা।
| Alert | 🟡 Threshold starting point | Window | First step / card |
|---|---|---|---|
| Endpoint p95 latency | >2× baseline or >____ms | 10m | trace split §1 |
| 5xx error rate | >1% warn, >5% page | 5m | what changed, rollback? §10 |
| Payment failure / duplicates | fail >____% / any duplicate txn | 5m / instant | pause path, trace §4 |
| Negative stock / overlap audit | any row | instant/daily | freeze, list §3/§5 |
| Cross-tenant 403/404 scan | spike >____/m | 5m | security scope §6/§14 |
| Memory growth rate | +____MB/h traffic-flat, >85% | 1h | heap snapshot §7 |
| Queue oldest age | >SLA ____m | 10m | math, poison, scale §8 |
| Cache hit rate drop | −10pts or <____% | 10m | stale, single-flight §9 |
| DB connections | >80% max warn, >90% page | 5m | activity/locks §11 |
| DB replication lag | >____s growing | 5m | replica/failover risk §11 |
| Disk usage + growth | 70% warn, 85% page, full <____d | 15m | du drill §16 |
| Vendor latency/errors/quota | p95 2×, err >____%, quota >80% | 10m | breaker/fallback §17 |
| Slow queries | >____ms count spike | 15m | EXPLAIN top §2 |
| Queries/request | >____ list endpoint | deploy/15m | N+1 hunt §13 |
| Deploy error delta | errors +____pts post-release | 15m | auto-rollback trigger §10 |
| Backup/restore test | backup fail / restore test overdue ____d | daily | runbook §11 |
| Cert expiry | <30d warn, <7d page | daily | renew, verify chain |
| DLQ size | >0 critical, growth any | 15m | inspect poison §8 |

## 🛡️ 13. GUARDRAIL CATALOGUE (make the incident impossible, not just unlikely)

> 🇧🇩 সহজ বাংলায়: Guardrail মানে বেড়া: ঘটনাটা যাতে ঘটতেই না পারে তার ব্যবস্থা।
| Guardrail | Stops card | Cost/trade-off to name |
|---|---|---|
| DB constraints UNIQUE/CHECK/exclusion/FK | 3,4,5 | migration care, error handling UX |
| Idempotency keys + guarded transitions | 4,5,8,17 | key storage/expiry design |
| Central tenant scope + RLS + cross tests | 6,14 | query discipline, policy testing |
| Timeouts+breaker+backoff everywhere external | 1,17,8 | fallback behaviour design |
| Pagination max + query-count CI | 1,13,2 | API contract discipline |
| Bounded cache TTL/jitter/single-flight | 7,9 | stale window accepted |
| Canary/flags/auto-rollback | 10,21 | release infra, flag cleanup |
| Expand-contract migrations + snapshot | 15,10,11 | slower schema evolution |
| Concurrency tests parallel invariants | 3,5,4 | staging data realism |
| Reconciliation/audit jobs money-stock-overlap | 3,4,5 | false-positive triage owner |
| Load/soak/game-day drills | 7,8,12,11 | time, staging cost |
| Runbooks + pre-approved cleanup/kill list | 11,16 | keep updated or dangerous |

## ⏱️ 14. INCIDENT TIMELINE TEMPLATE (fill live; interview story source later)

> 🇧🇩 সহজ বাংলায়: ঘটনার সময় ধরে ধরে লেখার ছাঁচ; পরে এটাই interview-এর গল্প হবে।
```
[date/time TZ] detected by [alert/user ____] · SEV-__ · impact [who/error%/p95]
[time] confirmed scope ____ · what changed [deploy/config/traffic/vendor ____]
[time] mitigated [rollback/flag/pause/scale ____] · comms sent [channel ____], next update ____
[time] hypothesis ____ → test ____ → result ____
[time] root cause proven ____ (evidence graph/log/query ____)
[time] fix deployed [canary ____%] · verified metrics ____→____ watched ____
[time] data/money reconciled ____ · resolved comms ____
Actions: [alert/test/guardrail ____ owner ____ date ____] ×N · postmortem date ____
My 60s story numbers: before ____ after ____ duration ____ prevention ____
```

## ✅ COVERAGE CHECKLIST (tick only when sayable closed-book, timed)

> 🇧🇩 সহজ বাংলায়: না দেখে, টাইমার দিয়ে বলতে পারলেই টিক দাও।
- [ ] 7 moves + 15m clock + SEV triage + golden signals/thresholds/patterns recited
- [ ] Command grid: top/ps/df/du/lsof, PG activity/locks/statements/EXPLAIN, MySQL processlist, redis INFO/hotkeys, docker stats/logs/df, curl timing split
- [ ] 1 slow API split · 2 EXPLAIN/index-killers/concurrent · 13 N+1 eager/batch/query-count test
- [ ] 3 atomic stock · 4 idempotency/unique/webhook/reconcile · 5 exclusion/UTC/[start,end)
- [ ] 6 tenant central+RLS+disclosure · 14 IDOR scoped/404/UUID-trap/siblings
- [ ] 7 heap-diff/bound-cache/soak · 8 queue math/DLQ/priority/oldest-age · 9 single-flight/jitter/SWR/no-flush · 17 timeout/breaker/fallback/queue
- [ ] 10 rollback-first/canary · 11 failover/runbook/RPO-RTO/tested restore · 12 spike bottleneck/CDN/shed/pre-scale · 15 expand-contract/batched idempotent · 16 disk 70/85/rotation/object storage
- [ ] 18 options+written change · 19 early warning+options · 20 facts/trade-offs/taste+ADR · 21 own-it+regression · 22 strangler+characterization+business case
- [ ] Cross tables A–D explained without notes; trap wall one-liners instant
- [ ] Every `____` I will say = real defensible number or honest range+method; 5 stories recorded 60s each, listened back
> 🏁 Exit: any card → symptom, first 3 checks (with command), mitigation, fix, prevention, verify metric, 🔵line — in 60 seconds.

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/real-world-scenarios.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [ai-llm](ai-llm.md) · পরেরটা / Next: [behavioral-hr](behavioral-hr.md) ➡
