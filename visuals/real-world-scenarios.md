# 🚑 REAL-WORLD SCENARIOS — The Emergency Room
### 🏠 Memory Palace Room: **Emergency Room** · Look → triage → remember for life
> Deep dive: [`../topics/real-world-scenarios.md`](../topics/real-world-scenarios.md) · Every `____` = YOUR real number. Never invent a metric.

**Legend (same in every visual file):** 🟣 metaphor · 🔴 trap · 🟢 use when · 🟡 careful · 🔵 interview line · 🔢 number hook · 🏠 room

```
🏠 THE WHOLE PALACE — walk it in your head before the interview
┌────────────┬──────────────┬──────────────────┬────────────┬──────────────┐
│SQL=Kitchen │Schema=Land   │Laravel=Restaurant│Node=Cha    │React=Theatre │
│            │Registry      │Brigade           │Stall       │Stage         │
├────────────┼──────────────┼──────────────────┼────────────┼──────────────┤
│API/Auth=   │System Design=│DSA=Toolbox Room  │DevOps=     │AI=Library    │
│Embassy Gate│Whole City    │                  │Caretaker   │              │
├────────────┴──────────────┴──────────────────┴────────────┴──────────────┤
│ 🚑 YOU ARE HERE: Real Scenarios = EMERGENCY ROOM   🍵 Behavioral = Tea Adda │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## 👁️ ONE GLANCE — The Triage Board (memorize this picture)

```
╔═══════════════════════════════════════════════════════════════════════════╗
║ 🚑 EMERGENCY ROOM — every incident, same 7 moves, in this order           ║
║                                                                           ║
║  ① CONFIRM → ② MITIGATE → ③ COMMUNICATE → ④ DIAGNOSE → ⑤ FIX → ⑥ VERIFY → ⑦ PREVENT
║   real?      stop the     tell humans    data, not    smallest  metrics   alert/test/
║   how bad?   bleeding     early          guessing     safe fix  normal?   guardrail  ║
║                                                                           ║
║  🟣 Doctor rule: tourniquet BEFORE surgery. Rollback/flag-off/scale/pause ║
║     beats a perfect root cause while users bleed.                         ║
║  ❓ FIRST QUESTION, ALWAYS: "What changed?"  deploy·config·traffic·vendor  ║
║  🩸 PRIORITY:  💰 money + 🔐 data  >  ⏱️ speed.  Slow = bad. Double-charge ║
║     or leaked tenant = worse.                                             ║
╚═══════════════════════════════════════════════════════════════════════════╝

   🫀 DB/DATA/MONEY     🧠 APP/API        🩸 CACHE/QUEUE/VENDOR
   2 slow SQL           1 slow API        8 queue backlog
   3 oversell           7 memory leak     9 cache stampede
   4 double payment    13 N+1            17 third-party down
   5 double booking    14 IDOR
   6 tenant leak
  11 DB down            🚑 DEPLOY/INFRA   🧑‍🤝‍🧑 PEOPLE/CLIENT
  15 bad migration     10 bad deploy     18 requirement change
                        12 traffic spike  19 deadline will miss
                        16 disk full      20 disagreement
                                          21 bug YOU caused
                                          22 legacy refactor
```

🔵 *"First I check what changed recently. I mitigate before I fully diagnose if users are bleeding."*
🔵 *"I never debug by guessing in prod — metrics, logs, traces first."*

---

## 🗺️ HERO MAP — Incident response flowchart

```mermaid
flowchart TD
    A["🚨 ALERT / user report"] --> B{"① CONFIRM<br/>real? scope? since when?<br/>error % · p95 · who?"}
    B -->|"not real / tiny"| B2["watch + note baseline"]
    B -->|"real"| C["❓ WHAT CHANGED?<br/>deploy · config · migration<br/>traffic · third-party"]
    C --> D{"users bleeding?<br/>money / data at risk?"}
    D -->|"YES"| E["② MITIGATE NOW<br/>rollback · flag off · scale<br/>pause queue · rate-limit"]
    D -->|"no, stable"| F["③ COMMUNICATE<br/>impact + next update time"]
    E --> F
    F --> G["④ DIAGNOSE with data<br/>golden signals → traces<br/>one hypothesis at a time"]
    G --> H["⑤ FIX smallest safe change<br/>canary / flag if possible"]
    H --> I{"⑥ VERIFY<br/>metrics normal?<br/>data correct?"}
    I -->|"no"| G
    I -->|"yes"| J["⑦ PREVENT<br/>alert · test · guardrail<br/>blameless postmortem, owner + date"]
```

🟣 **The ER doctor never starts with surgery.** Stabilize → talk to family → scan → operate → monitor → vaccinate.

---

## ⏰ THE FIRST-15-MINUTES CLOCK (universal — use in almost every answer)

```
              ⓪ ── CONFIRM+SCOPE (2m)
             ╱    which endpoint/users/tenant? error%? p95? since when?
   COMMUNICATE      ╲
      (3m)           WHAT CHANGED? (2m)
   impact · did ·    last deploy/config/migration/traffic/vendor
   next update        ╲
        ╲              HEALTH SNAPSHOT (3m)
         MITIGATE ────  CPU · mem · disk · DB conns · queue · top new error
           (5m)
   rollback/flag/scale/pause/rate-limit
```
| Minute | Move | Picture |
|---|---|---|
| 0–2 | **Confirm + scope** | 🩺 pulse: who, where, how bad, since when |
| 2–4 | **What changed?** | 🕵️ last person who touched the patient |
| 4–7 | **Health snapshot** | 📟 monitor: CPU/mem/disk/DB conns/queue/errors |
| 7–12 | **Mitigate** | 🩹 tourniquet: rollback · flag off · scale · pause · rate-limit |
| 12–15 | **Communicate** | 📣 "We see X, impact Y, next update in 30 min" — 1 person talks, 1 fixes |

🔴 **TRAP:** restarting *everything* first — destroys evidence (leak state, in-memory logs) + cold-cache stampede. Restart **one**, observe, decide.
🟡 Write the timeline as you go. Memory lies after an incident.

### 📟 The 4 Golden Signals (read the monitor like a senior)
```
  ⏱️ LATENCY    p50/p95/p99 per endpoint      🔢 p95, never average — averages hide pain
  🚗 TRAFFIC    requests/sec · jobs/sec
  💥 ERRORS     % 5xx · failed jobs · payment failures
  🫙 SATURATION CPU · memory · disk · DB connections · queue depth  (the jar is full → queue forms)
```
| Pattern you see | 🟣 It means |
|---|---|
| Latency ↑, traffic flat | something got *slower* (query / lock / dependency) |
| Latency ↑ *with* traffic ↑ | capacity / saturation — jar too small |
| Errors ↑ exactly at deploy time | suspect the deploy first (correlation ≠ proof, best first hypothesis) |

---

## 🃏 THE 22 INCIDENT CARDS — 🚨 symptom → 🔍 first check → 🛠️ fix → 🛡️ prevention
### Severity: 🚨🚨🚨 money/data/security · 🚨🚨 down/severe · 🚨 slow/degraded

### 🫀 ORGAN 1 — Database · Data · Money (protect these first)

| # | 🚨 Symptom picture | 🔍 First check | 🛠️ Fix | 🛡️ Prevention |
|---|---|---|---|---|
| **2** Slow SQL 🚨 | 🐌 report page times out, table ____ rows & growing | exact query from slow log → `EXPLAIN ANALYZE`: Seq Scan? huge rows? sort to disk? | right (composite) index, `CREATE INDEX CONCURRENTLY`; rewrite, paginate, replica/summary table | slow-query log reviewed weekly; prod-volume staging; index review per query |
| **3** Oversell 🚨🚨🚨 | 🎟️ 1 item left, 2 buyers, stock = **−1** | check-then-decrement in 2 steps? transaction? `stock>=0` constraint? | **atomic** `UPDATE … SET stock=stock-1 WHERE id=? AND stock>0` + check rows; or `SELECT…FOR UPDATE`; reservation+expiry; `CHECK(stock>=0)` | concurrency test: N parallel buys, exactly 1 wins; negative-stock alert |
| **4** Double payment 🚨🚨🚨 | 💳💳 charged twice — or paid but order "unpaid" | trace ONE payment: click→API→gateway→webhook→DB; where duplicated? | **idempotency key** + `UNIQUE(gateway_txn_id)` + deduped webhook + guarded `pending→paid`; refund via gateway | duplicate-webhook/retry tests; **reconciliation job**; never log card data |
| **5** Double booking 🚨🚨🚨 | 🏨 same room/slot, two guests | availability-check then insert = race? timezone? boundary `[start,end)`? | PG **exclusion constraint** (no overlap per resource) or row-lock + re-check; store UTC; idempotency key | parallel-booking test; daily overlap audit; one shared booking logic |
| **6** Tenant leak 🚨🚨🚨 | 👀 Customer A sees Customer B's data | missing `WHERE tenant_id`? tenant id from request body (fakeable)? cache key w/o tenant? | disable feature NOW; central scoping from **auth token**; PG **Row-Level Security**; audit all endpoints | cross-tenant tests in CI; honest disclosure; 403-spike alert |
| **11** DB down 🚨🚨 | 💀 "connection refused" everywhere | host CPU/mem/**disk**? DB logs? conns maxed? network/cert? recent migration lock? | failover to replica / runbook restart; maintenance mode; stop retry storm; reopen gradually | backups + **tested restore**; HA + pooling (PgBouncer); disk/conn/lag alerts |
| **15** Bad migration 🚨🚨 | 🧱 schema change half-done, table locked / data wrong | what ran vs didn't? row counts before/after? app↔schema mismatch? | stop; roll forward w/ idempotent batched backfill, or restore snapshot; **expand→contract** | prod-size staging test; pre-migration snapshot; online index; 2nd pair of eyes |

🔵 *"With money, I assume every request will be retried and every webhook will arrive twice. The system must be safe under repetition, not just correct once."*
🔵 *"In multi-tenancy, I don't trust every query to remember the filter. I enforce it centrally — and where possible, in the database itself."*
🔵 *"I don't add indexes blindly — every index speeds reads but slows writes and uses disk. I prove the plan change with EXPLAIN first."*
🟡 Index-killers: `WHERE DATE(created_at)=…` · `LIKE '%abc'` · type mismatch · wrong composite order (equality cols first, then range/sort; leftmost first).
🟣 **Race condition** = two people grabbing the last chair; app-code `if stock>0` is a *promise*, the DB atomic update is a *lock on the chair*.

### 🧠 ORGAN 2 — App / API

| # | 🚨 Symptom picture | 🔍 First check | 🛠️ Fix | 🛡️ Prevention |
|---|---|---|---|---|
| **1** Slow API 🚨 | 🐢 `GET /orders` p95 ____s (was ____ms), no errors | scope+since when → what changed → golden signals → **split time: app vs DB vs external vs cache** (traces) | match cause: index / eager-load / pagination / timeout+circuit-breaker / queue CPU work (202) / fix long queries before pool↑ | p95 alert per endpoint; timeout on every external call; pagination default; load test |
| **7** Memory leak 🚨 | 🎈 memory climbs for hours → OOM kill → restart "fixes" it | graph mem vs time vs traffic (grows when traffic flat = leak); heap snapshot BEFORE restart | bound every cache (max+TTL+LRU); remove listeners/timers; close conns; stream big files | growth-**rate** alert; soak test; review rule: "what removes entries from this?" |
| **13** N+1 🚨 | 🐜 list of ____ items fires 1+____ queries | query count per request; repeated same-shape queries, different IDs; lazy load in loop | eager load `with('author')` / JOIN / batch `WHERE id IN (…)`; select needed cols; paginate | query-count test in CI; APM queries/request alert; loop+DB = red flag |
| **14** IDOR 🚨🚨🚨 | 🔓 `/invoices/1001`→`1002` = someone else's invoice | confirm w/ YOUR 2 test accounts; read-only or write too? logs: ID scanning? siblings? | scoped load `WHERE id=? AND tenant_id=?` / policy, deny-by-default, 404 for others' objects; audit siblings | cross-user tests in CI; per-endpoint authn+authz checklist; scan-pattern alert |

🔴 **TRAP:** "UUIDs prevent IDOR." No — UUID = harder guessing, **authorization check** = protection. Say this; it's a classic test.
🔴 **TRAP:** bigger connection pool on a struggling DB = more people pushing a stuck door. Fix long queries first.
🟣 **Slow API** = find which organ is slow before prescribing. Never guess the bottleneck.
🟢 Timeout + retry-with-backoff + **circuit breaker** (stop calling a failing service for a cooldown) 🟢 use when a dependency is slow — slow is often worse than down.

### 🩸 ORGAN 3 — Cache · Queue · Third-party (the bloodstream)

| # | 🚨 Symptom picture | 🔍 First check | 🛠️ Fix | 🛡️ Prevention |
|---|---|---|---|---|
| **8** Queue backlog 🚨🚨 | 🚗🚗🚗 jobs pile up, oldest job ____ old | **math:** arrival/s vs completion/s; poison job retrying forever? worker health? | scale workers (idempotent jobs first); split priority queues; per-job timeout+max retries+**DLQ**; pause low-priority | alert on **oldest-job age**, not just depth; arrival-vs-completion dashboard |
| **9** Cache stampede 🚨🚨 | 🐃 hot key expires → 100s rebuild at once → DB melts | DB CPU spike + hit-rate crash + one hot key? TTLs identical? | serve stale / extend TTL; **single-flight** (one rebuilds, others wait/stale); stale-while-revalidate; TTL **jitter** | stampede checklist for hot keys; hit-rate alert; load-test the expiry moment |
| **17** Third-party down 🚨🚨 | 🔌 payment/SMS/email/AI provider down — your code fine, product broken | provider status + your logs: timeout vs 5xx vs **auth error = your expired key**? | fallback/2nd provider; queue-and-retry-later; honest user message; timeouts+backoff+circuit breaker | dependency map (owner/fallback/timeout/quota); synthetic checks; optional dep never blocks core flow |

🔴 **TRAP:** flushing the whole cache during a stampede = opening every gate at once. Total stampede.
🔴 **TRAP:** retry storm — failures retrying instantly multiply load. Backoff (1s,2s,4s…) + jitter + max attempts, idempotent ops only.
🟣 **Queue math:** arrival > completion → backlog grows forever. No tuning fixes math; add capacity or cut work.
🟣 **DLQ** (dead-letter queue) = hospital side-ward: poison jobs parked for a human, not retrying forever in the corridor.

### 🚑 ORGAN 4 — Deploy · Infra · Traffic

| # | 🚨 Symptom picture | 🔍 First check | 🛠️ Fix | 🛡️ Prevention |
|---|---|---|---|---|
| **10** Bad deploy 🚨🚨 | 📈 errors ____%→____% right after release | correlation w/ deploy time? new stack trace? config/migration? bad data being written? | **rollback first if severe + fix not obvious in minutes**; flag off; repair bad data separately; re-deploy via canary | canary/flags; auto-rollback trigger; backward-compatible migrations; small deploys |
| **12** Traffic spike 🚨🚨 | 🌊 5–20× traffic: viral/campaign/Eid sale — or bots? | real users vs bots (endpoints/countries/agents)? bottleneck order: app→DB→cache→vendor? | scale stateless app tier; CDN/Redis cache, serve stale; rate-limit abuse; shed non-critical, protect checkout/login | load-test to ____× peak; autoscale w/ sane max (bill!); pre-scale known events |
| **16** Disk full 🚨🚨 | 💾 disk 100% — logs/uploads fail, DB may crash | `df -h`/`du`: logs? uploads? DB? Docker? backups on same disk? | rotate/compress old logs, delete clearly-safe temp, expand volume — **never delete DB/unknown files** | alert 70% + 85% + growth-rate ("full in ____ days"); object storage; separate volumes |

🔴 **TRAP:** "We never roll back, we fix forward." Interviewer hears ego over users.
🟡 Rollback undoes *code*, never bad *data* — data repair is its own scripted, reviewed, backed-up job.
🟣 **Expand-contract migration** = build the new bridge beside the old, move traffic, then demolish old. Rollback-safe at every step.
🟢 **Canary** 🟢 use when change is risky: small % of users first, watch errors, then expand. **Feature flag** = kill-switch without deploying.

### 🧑‍🤝‍🧑 ORGAN 5 — People · Client · Process (no stack trace — still incidents)

| # | 🚨 Symptom picture | 🔍 First check | 🛠️ Fix | 🛡️ Prevention |
|---|---|---|---|---|
| **18** Requirement change | 🔀 mid-project: "small change" touching schema+API+UI | listen, restate, ask *why* (real need may be smaller); impact analysis | options w/ trade-offs: full now / minimal now / swap equal feature / next phase; **written** change agreement before work | weekly demo; discovery/prototype early; SOW change process; modular design |
| **19** Deadline will miss | 📅 you know early it won't land | remaining work vs real rate (no hope-math); must-have vs nice-to-have; critical path | tell manager/client **as soon as you know**, bring options: cut to MVP / move date / phase it / add help (late help can slow) | estimate ranges+assumptions; buffer; prototype riskiest part first; weekly demo |
| **20** Disagreement | ⚔️ PM/senior wants different approach/estimate | their constraint first; facts (testable) vs trade-offs (values) vs taste? who decides? | facts→spike, let data decide; trade-offs→written options, owner picks; taste→team consistency; document (ADR); then commit | RFC/design docs; review culture; escalate only data/security/legal risk |
| **21** Bug YOU caused | 🙋 your change broke prod | own it in sentence one; timeline; why tests/review/staging missed it; data damage? | mitigate (rollback/flag); regression test; blameless postmortem, YOUR name on actions+dates | missing test/alert/checklist added; smaller deploys, canary, flags; personal checklist |
| **22** Legacy refactor | 🏚️ messy old code, every change slow + breaks things | why built this way? hidden business rules? measure pain (lead time, bug rate); test coverage? | **strangler pattern**: characterization tests → replace piece by piece, features keep shipping; business case in business language | tests/CI/review for new code; tech-debt list by pain×frequency; delete dead code |

🔵 *"Changes are normal; unmanaged changes kill projects. I make trade-offs visible early."*
🔵 *"I'd rather give bad news early with options than good news late that turns false."*
🔵 *"I judge engineers not by zero mistakes, but by detection speed, honesty, and whether the same mistake can happen twice."*
🔴 **TRAP:** badmouthing client/PM/team, or a story where you were 100% right and everyone else foolish.
🔴 **TRAP:** "I rewrote everything in [new framework] because old code was bad" = risk + ego. Rewrite is last resort.
🟣 **Scope–time–cost triangle:** push one corner, the others move. Make the client choose consciously — never absorb silently.

---

## 🔢 NUMBER HOOKS (say these numbers, sound senior)

```
 7   moves, always in order        Confirm·Mitigate·Communicate·Diagnose·Fix·Verify·Prevent
15   minutes, universal clock       2 confirm + 2 changed + 3 health + 5 mitigate + 3 communicate
 4   golden signals                Latency · Traffic · Errors · Saturation
 p95 not average                   slowest 5% = real pain; average hides it
 1   item, N buyers, 1 winner      the concurrency test that proves race fixes
 2×  every webhook, every retry    design money code to survive repetition
70/85 disk alerts                  + growth rate: "full in ____ days"
____ your real before → after      "measured with ____, went ____ → ____"  (never invented)
```

## 🔵 THE 60-SECOND STORY FORMULA (any incident, same skeleton)
```
┌─────────────┬──────────────────────────────────────────────────────────────┐
│ SITUATION   │ "[endpoint/system] p95/errors went ____ → ____ after ____"   │
│ TASK        │ "I owned diagnosis / mitigation."                            │
│ ACTION      │ "Confirmed scope → checked what changed → mitigated by ____  │
│             │  → diagnosed via [traces/logs/EXPLAIN] → root cause ____     │
│             │  → fixed by ____."                                           │
│ RESULT      │ "Back to ____, verified on dashboard for ____."               │
│ PREVENTION  │ "Added ____ alert/test/guardrail so it can't recur silently." │
└─────────────┴──────────────────────────────────────────────────────────────┘
   ⏱️ Say it out loud, timed. Close the file first. 60 seconds, no rambling.
```

## 🧱 TRAP WALL — one-liners that fail senior interviews
| 🔴 Never say/do | 🟢 Senior move instead |
|---|---|
| Jump to code/solution first | Confirm scope + what changed + mitigate |
| "I'd check logs" (no order) | Golden signals → traces → one hypothesis at a time |
| Kafka/microservices/sharding first | Index / cache / pagination / timeout first |
| "Fixed it" (no verify/prevent) | "Metrics back to ____, watched ____; added ____ alert" |
| Invented metrics/users/revenue | Real `____` or honest range + how you measured |
| Optimizing speed over money/data | Protect 💰/🔐 first, speed second |
| "We" for your actions / "I" for team | Exact: I = my actions, we = team outcome |
| Hiding a bug you caused | Own sentence one; ownership IS the senior signal |
| Backup exists = safe | Only a **tested restore** is a backup (know RPO/RTO) |
| More indexes / bigger pool = faster | Prove with EXPLAIN; fix slow queries before pool↑ |

## ⚡ 60-SECOND RECALL DRILL (cover right side, answer aloud)
```
1. p95 jumps after deploy, errors normal → ?   scope/time → rollback? → split app/DB/external
2. 1 seat, 2 booked, 2 protections → ?         atomic update/row lock + DB constraint (+idempotency)
3. Webhook arrives twice → ?                   verify sig → unique event id → already done? 200, no re-apply
4. Queue +1000/hr, workers healthy → ?         arrival vs completion math; poison/retry/DB before scaling
5. Hit rate 95%→40%, DB CPU 100% → ?           stampede: serve stale, single-flight, NEVER flush all
6. Manager: "fix forward", users down → ?      rollback w/ impact data; debug offline; timebox if overruled
7. Tenant A saw B once, "refresh fixed it" → ? NO. Security incident: disable, preserve logs, scope, RLS, tests
8. Memory +100MB/day, weekly restart → ?       mitigation ≠ fix: heap snapshots, bound cache, soak test
9. Big feature added, same deadline → ?        "Let me assess impact, options by ____" → written agreement
10. Your bug, prod down → ?                    own it → mitigate → root cause → systemic prevention
```
> ✅ Exit test: recite the 7 moves + 15-minute clock + any 5 cards' fix/prevention without looking. Then tell 5 stories in 60s each, recorded.
