# Real-World Production Scenarios: Complete Masterclass

⬅ [README](../README.md) · [Visual poster](../visuals/real-world-scenarios.md) · [Glossary](../glossary-bangla.md) · 🏠 Emergency Room · ⬅ Prev: [AI / LLM](ai-llm.md) · Next: [Behavioral & HR](behavioral-hr.md) ➡

## সূচিপত্র (Contents)

- [Part 0: How to use this file (read this first)](#part-0--how-to-use-this-file-read-this-first)
- [Scenario 1: Slow API endpoint](#scenario-1--slow-api-endpoint)
- [Scenario 2: Slow SQL query](#scenario-2--slow-sql-query)
- [Scenario 3: Oversell / stock race condition](#scenario-3--oversell--stock-race-condition)
- [Scenario 4: Double payment / double charge](#scenario-4--double-payment--double-charge)
- [Scenario 5: Double booking](#scenario-5--double-booking)
- [Scenario 6: Tenant data leak (multi-tenant SaaS)](#scenario-6--tenant-data-leak-multi-tenant-saas)
- [Scenario 7: Memory leak](#scenario-7--memory-leak)
- [Scenario 8: Queue backlog](#scenario-8--queue-backlog)
- [Scenario 9: Cache stampede (thundering herd)](#scenario-9--cache-stampede-thundering-herd)
- [Scenario 10: Bad deploy / rollback decision](#scenario-10--bad-deploy--rollback-decision)
- [Scenario 11: Database down / unreachable](#scenario-11--database-down--unreachable)
- [Scenario 12: Traffic spike (viral / campaign / attack?)](#scenario-12--traffic-spike-viral--campaign--attack)
- [Scenario 13: N+1 query problem in production](#scenario-13--n1-query-problem-in-production)
- [Scenario 14: IDOR / authorization bypass found](#scenario-14--idor--authorization-bypass-found)
- [Scenario 15: Data migration gone wrong](#scenario-15--data-migration-gone-wrong)
- [Scenario 16: Disk full](#scenario-16--disk-full)
- [Scenario 17: Third-party API down (payment/SMS/email/maps/AI)](#scenario-17--third-party-api-down-paymentsmsemailmapsai)
- [Scenario 18: Client requirement change mid-project](#scenario-18--client-requirement-change-mid-project)
- [Scenario 19: Deadline will miss](#scenario-19--deadline-will-miss)
- [Scenario 20: Disagreement with senior / PM](#scenario-20--disagreement-with-senior--pm)
- [Scenario 21: Production bug you caused](#scenario-21--production-bug-you-caused)
- [Scenario 22: Legacy code refactor decision](#scenario-22--legacy-code-refactor-decision)
- [Part 23: Cross-scenario drills (do these out loud, timed)](#part-23--cross-scenario-drills-do-these-out-loud-timed)
- [Part 24: Common traps that fail senior interviews](#part-24--common-traps-that-fail-senior-interviews)
- [Exit checklist: tick only when you can say it without reading](#exit-checklist--tick-only-when-you-can-say-it-without-reading)


```mermaid
flowchart LR
    A["Confirm and mitigate"] --> B["Diagnose the organ"] --> C["Fix verify prevent"] --> D["Say the interview line"]
```


> For: a 5+ years full-stack engineer targeting Senior roles in Dhaka + remote.
> Goal: when an interviewer says *"Your API is slow in production. What do you do?"*,
> you answer like a senior who has operated real systems: calm, ordered, measurable.
> Simple English. Every jargon word is explained the first time it appears.
> **Honesty rule:** every `____` is a blank for *your real number*. Never invent a metric,
> a user count, or a launch. "I measured it with ____ and it went from ____ to ____"
> beats a fake precise number every time.

---

## Part 0: How to use this file (read this first)

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা scenario একই ছাঁচে: আগে ক্ষতি থামাও, তারপর কারণ খোঁজো, শেষে আবার যাতে না হয় সেই ব্যবস্থা। এই ছাঁচটা মুখস্থ থাকলে অচেনা সমস্যাতেও উত্তর সাজাতে পারবে।


1. Learn the **incident mindset** below. It applies to all 22 scenarios.
2. Study scenarios in order. They are in learning order: common → money/data-dangerous → system-wide → people/process.
3. For each scenario, close the file and say the **60-second script** out loud. Time it.
4. Do the drills at the end. Answers are included: try first, then check.
5. Tick the exit checklist only when you can say it without reading.

### Words you must know before anything else

> 🇧🇩 **সহজ বাংলায়:** এই শব্দগুলো না বুঝলে বাকি file পড়ে লাভ নাই। প্রতিটার পাশে সহজ মানে দেওয়া আছে, interview-তে এই সহজ ভাষাতেই বুঝিয়ে বলবে।


| Word | Plain meaning |
|---|---|
| Production (prod) | The live system real users use. Not your laptop, not staging. |
| Staging | A copy of prod for testing. Similar data shape, no real users. |
| Incident | Something is broken/slow/dangerous for real users right now. |
| Mitigate | Stop the bleeding first (reduce harm), even before you know the root cause. |
| Root cause | The real underlying reason, not just the symptom you saw first. |
| Rollback | Go back to the previous working version of code/config. |
| Deploy | Release new code to production. |
| Latency | How long one request takes. p50 = median, p95/p99 = slowest 5%/1% of requests. Seniors quote p95, not average: averages hide pain. |
| Throughput | How many requests/jobs per second the system completes. |
| Saturation | A resource (CPU, memory, disk, connections) is full, so work queues up. |
| Idempotency | Doing the same operation twice has the same effect as once. Decides payment safety. |
| Race condition | Two things happen at the same time and the result depends on who wins. Decides stock/booking correctness. |
| Transaction | A group of database changes that all succeed or all fail together. |
| Lock | Database prevents others changing a row while you work on it. |
| Cache | A fast copy of data kept in memory (e.g. Redis) so you don't hit the database every time. |
| Queue | A waiting line for background jobs (e.g. sending email, generating PDF). |
| Backlog | Jobs waiting in the queue because workers can't keep up. |
| Observability | Can you *see* what the system is doing? Logs + metrics + traces. |
| Log | A timestamped text record of an event/error. |
| Metric | A number over time: CPU %, error rate, requests/sec, queue length. |
| Trace | The journey of one request across services, with timing per step. |
| Alert | Automatic notification when a metric crosses a dangerous line. |
| SLO / SLA | SLO = your internal target (e.g. 99.9% success). SLA = promise to customers, often with penalty. |
| Blast radius | How much damage one failure/change can cause. Keep it small: canary, flag, one tenant, one region. |
| Postmortem | Blameless written review after an incident: timeline, cause, fixes. "Blameless" = fix the system, don't shame the person. |
| Feature flag | A switch to turn a feature on/off in prod without deploying. |
| Canary | Release to a small % of users first, watch, then expand. |

### The Senior Incident Mindset (memorize this order)

> 🇧🇩 **সহজ বাংলায়:** আগুন লাগলে আগে পানি, তারপর খোঁজো আগুন লাগলো কেন। Production-এও তাই: mitigate (ক্ষতি থামানো) আগে, root cause (আসল কারণ) পরে। Junior সরাসরি code-এ ঝাঁপ দেয়, senior এই order মানে।


Interviewers are not only testing knowledge. They test **order of operations under pressure**.
A junior jumps to code. A senior does this:

```
1. CONFIRM   Is it real? How bad? Who is affected? Since when?
2. MITIGATE  Stop harm first: rollback / flag off / scale / shed load / pause queue.
3. COMMUNICATE  Tell team/users early: "We see X, impact Y, next update in 30 min."
4. DIAGNOSE  Find root cause with data, in order, one hypothesis at a time.
5. FIX       Smallest safe fix. Test. Deploy carefully (canary if possible).
6. VERIFY    Metrics back to normal? Users unblocked? Data correct?
7. PREVENT   Alert, test, guardrail, postmortem action with owner + date.
```

**Golden rules (say these in interviews: they signal seniority):**

- "First I check what changed recently." Most incidents start with a deploy, config change, traffic change, or a dependency failing.
- "I mitigate before I fully diagnose if users are bleeding."
- "I never debug by guessing in prod. I look at metrics/logs/traces first."
- "I protect data and money before speed. A slow page is bad; a double charge or leaked tenant data is worse."
- "Every fix needs a verification step and a prevention step, or it will happen again."
- "I write the timeline as I go. Memory lies after an incident."

### The universal first-15-minutes checklist

> 🇧🇩 **সহজ বাংলায়:** প্রথম ১৫ মিনিটে তিনটা প্রশ্নের উত্তর চাই: কারা ক্ষতিগ্রস্ত, কখন থেকে, আর শেষে কী বদলেছিল। বেশিরভাগ বিপদ শেষ deploy বা config বদল থেকেই আসে।


Use this shape in almost every scenario answer:

1. **Confirm + scope (2 min):** Which endpoint/users/tenants/region? Error rate? p95 latency? Since when exactly?
2. **What changed? (2 min):** Last deploy, config/env change, migration, traffic spike, third-party status.
3. **Health snapshot (3 min):** CPU, memory, disk, DB connections, queue length, error logs (top new error).
4. **Mitigate (5 min):** Rollback / flag off / restart one instance / scale / rate-limit / pause risky job.
5. **Communicate (3 min):** One clear update: impact, what you did, next update time. Assign one person to communicate, one to fix.

> Trap: restarting everything immediately. It destroys evidence (logs in memory, leak state)
> and can make it worse (all instances cold cache at once). Restart *one*, observe, then decide.

### How to read metrics like a senior (the 4 golden signals)

> 🇧🇩 **সহজ বাংলায়:** Latency (সময়), traffic (চাপ), errors (ভুল), saturation (ভরে যাওয়া), এই চারটা দেখলেই বোঝা যায় সমস্যা ধীরগতি, চাপ, নাকি ভাঙন। গড় সময় দেখো না, p95 দেখো, কারণ গড়ে সবচেয়ে কষ্ট পাওয়া কাস্টমার লুকিয়ে থাকে।


From Google SRE practice: memorize:

1. **Latency**: p50/p95/p99 per endpoint.
2. **Traffic**: requests/sec, jobs/sec.
3. **Errors**: % of 5xx, failed jobs, payment failures.
4. **Saturation**: CPU, memory, disk, DB connections, queue depth.

If latency rises but traffic is flat → something got slower (query, lock, dependency).
If latency rises *with* traffic → capacity/saturation.
If errors rise at a deploy timestamp → suspect the deploy first. Correlation is not proof, but it is your best first hypothesis.

---

## Scenario 1: Slow API endpoint

> 🇧🇩 **সহজ বাংলায়:** Page ধীর হলে আন্দাজে index বসিও না। আগে ভাগ করো সময়টা কোথায় যাচ্ছে: database-এ, নিজের code-এ, নাকি বাইরের API-র অপেক্ষায়। যেখানে সময়, সেখানেই ওষুধ।


### Situation
Users report a page/API is slow. Example: `GET /orders` normally ~____ ms, now p95 is ____ seconds. No errors yet, just slow. Interviewer asks: "Where do you start?"

### First 15 minutes
1. Confirm: which endpoint, p95 now vs baseline, since when, all users or one tenant/region?
2. Check recent deploys/config changes at that timestamp.
3. Check the 4 golden signals: traffic up? errors up? CPU/memory/DB saturated?
4. If a deploy correlates and impact is severe → rollback or flag-off first, diagnose after.
5. Post a short status update to the team.

### Diagnosis steps (in order)
1. **Break down where time goes:** total time = app code + DB queries + external API calls + cache. Use traces/APM (application performance monitoring) or add timing logs per section. Never guess which part is slow.
2. **Check DB:** slow query log, active queries, locks waiting, connection pool exhausted? (Pool = fixed set of DB connections reused; if all busy, requests wait in line.)
3. **Check external calls:** is a third-party API/payment/SMS slow? Do you have a timeout? (Timeout = max wait before giving up. No timeout = one slow dependency can hang everything.)
4. **Check app saturation:** CPU high (heavy computation / infinite loop / huge JSON), memory high (GC pauses: garbage collector cleaning memory, freezing the app briefly), event-loop blocked in Node.js (one heavy synchronous task blocks all requests).
5. **Check payload size:** returning 10,000 rows without pagination? Huge response = slow network + slow serialization.
6. **Check cache:** cache hit rate dropped? (Hit = found in cache. Miss = go to DB.) Cache down/expired can flood the DB.
7. **Reproduce safely:** same request in staging with similar data volume, or read-only query plan in prod. Never run heavy experiments on prod during peak.

### Fix
Depends on cause: name the matching fix, not a generic one:
- Slow query → index / rewrite query / pagination (Scenario 2).
- N+1 queries → eager load / join / batch (Scenario 13).
- No pagination → cursor/offset pagination + limit max page size.
- Slow dependency → timeout + retry with backoff + circuit breaker (stop calling a failing service for a while) + cache/fallback response.
- CPU-bound work in request → move to background queue, return 202 Accepted.
- Connection pool exhausted → fix long-running queries first; only then tune pool size (bigger pool on a struggling DB makes it worse).

### Prevention
- p95 latency alert per critical endpoint; dashboard with baseline.
- Timeout on every external call; pagination enforced by default in list APIs.
- Load test (simulate many users) before big releases; performance budget (e.g. p95 < ____ ms) in CI or review checklist.
- Log slow requests with query count and duration.

### How to tell it in interview (60-second skeleton)
> "Situation: [endpoint] p95 went from ____ to ____ after [change/traffic]. Task: I owned diagnosis. Action: I confirmed scope, checked what changed, then broke latency into DB vs app vs external call using [traces/logs]. The bottleneck was ____. I mitigated by ____, then fixed by ____. Result: p95 back to ____, verified on dashboard for ____ hours. Prevention: I added ____ alert/test so we catch it before users." (বাংলা মানে: কোন page ধীর, কখন থেকে, সময়টা কোথায় যাচ্ছে বের করে ঠিক করলাম, তারপর মেপে দেখলাম ঠিক হয়েছে কিনা।)

---

## Scenario 2: Slow SQL query

> 🇧🇩 **সহজ বাংলায়:** Query ধীর মানে বেশিরভাগ সময় database পুরো table পড়ছে, index (বইয়ের সূচিপত্রের মতো খোঁজার ব্যবস্থা) নাই বলে। EXPLAIN দিয়ে প্রমাণ করে তারপর index বসাও, আন্দাজে না।


### Situation
One query takes ____ seconds. Dashboard/report page times out. Table has ____ rows and growing.

### First 15 minutes
1. Identify the exact query (slow query log / APM). Copy it with its parameters.
2. Check: is it blocking others (locks) or just slow itself? Kill only if it's harming prod and you have permission/process: killing a transaction rolls it back, which itself takes time.
3. If a report is crushing the main DB, pause/limit the report or point it to a read replica (a copy of DB for reads) if available.

### Diagnosis steps (in order)
1. Run `EXPLAIN ANALYZE` (PostgreSQL) / `EXPLAIN` (MySQL): shows the query plan: how DB will fetch rows. Look for: **Seq Scan** on a big table (reads every row), huge row estimates vs actual, sort/hash spilling to disk, nested loop over many rows.
2. Check indexes: is there an index on WHERE/JOIN/ORDER BY columns? Index = a sorted lookup structure, like a book index; without it, DB reads the whole table.
3. Check selectivity: does the filter match 10 rows or 1,000,000? Index helps only if it narrows a lot.
4. Check for index-killing patterns: function on column `WHERE DATE(created_at)=...`, leading wildcard `LIKE '%abc'`, type mismatch (string vs int), `OR` across columns, missing composite index order. Composite index = index on multiple columns; order matters: leftmost columns first.
5. Check statistics: DB's internal estimates outdated after bulk insert → `ANALYZE` table.
6. Check locks/waiting: query may be fast but *waiting* for another transaction to release a row lock.
7. Check data growth: query was fine at ____ rows, broken at ____ rows. Plan can flip when table grows.

### Fix
- Add the right index (often composite: equality columns first, then range/sort column). Create index concurrently in PostgreSQL (`CREATE INDEX CONCURRENTLY`) to avoid locking writes.
- Rewrite: avoid `SELECT *`, filter earlier, replace correlated subquery with join, pre-aggregate for reports.
- Paginate; don't fetch all rows to count/sort in app code.
- For heavy reports: summary/materialized table refreshed by a job, or read replica.
- Verify with `EXPLAIN ANALYZE` before/after and record both numbers.

### Prevention
- Slow-query log threshold (e.g. > ____ ms) reviewed weekly.
- Index review in code review for every new query pattern; migration checklist.
- Test with production-like data volume in staging: 100 test rows hide every performance bug.
- Alert on DB CPU + active sessions + replication lag.

### How to tell it in interview (60-second skeleton)
> "A [report/list] query took ____s on ____ rows. I pulled it from the slow log, ran EXPLAIN ANALYZE, and saw a sequential scan because [no index / function on column / ...]. I added a composite index on (____, ____) concurrently and rewrote ____. It dropped to ____ms. Then I added slow-query monitoring and a review rule so new queries ship with their index." (বাংলা মানে: ধীর query খুঁজে বের করে প্রমাণসহ index বসালাম, সময় কমলো, আবার যাতে না হয় সেই নজরদারি বসালাম।)

**Interview line:** "I don't add indexes blindly. Every index speeds reads but slows writes and uses disk, so I prove the plan change with EXPLAIN first." (বাংলা মানে: আন্দাজে index বসাই না, আগে প্রমাণ দেখি, কারণ index লেখার কাজ ধীর করে।)

---

## Scenario 3: Oversell / stock race condition

> 🇧🇩 **সহজ বাংলায়:** একটা জিনিস বাকি, দুজন একই সেকেন্ডে কিনলো, দুজনই পেলো। কারণ দুজনই আগে দেখেছে ‘আছে’, পরে কমিয়েছে। দেখা আর কমানো এক ধাপে করতে হবে, database-কেই সেই কাজটা দাও।


### Situation
Product has 1 item left. Two users buy at the same second. Both orders succeed. Stock goes to -1. Race condition: both read "stock = 1", both decide "OK", both write.

### First 15 minutes
1. Confirm scope: which product(s), how many oversold, are orders paid?
2. Mitigate: pause sales for affected product / set stock correctly / stop the buggy path if it's still selling.
3. Communicate to support/ops: affected order IDs, don't promise customers until decided.
4. Preserve evidence: order timestamps, logs, stock history.

### Diagnosis steps (in order)
1. Read the code path: is stock checked in app code (`if stock > 0`) then updated in a separate step? That gap is the bug.
2. Check transaction boundaries: are check + decrement in one transaction? With what isolation level? (Isolation = how much transactions see each other's unfinished work.)
3. Check for missing unique/constraint protection: is there a DB constraint `stock >= 0`?
4. Reproduce with two concurrent requests in staging (script firing parallel calls).

### Fix
Best fixes, in order of strength:
1. **Atomic conditional update (simplest, strongest):**
   `UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0`: then check affected rows. If 0 rows updated, sold out. The DB does check-and-update as one indivisible step.
2. **Row lock:** `SELECT ... FOR UPDATE` inside a transaction locks the row until commit; second buyer waits, then sees stock 0.
3. **Reservation model:** reserve stock at checkout start with expiry (e.g. hold 10 minutes), release if unpaid. Needed for carts/flash sales.
4. Add DB constraint `CHECK (stock >= 0)` as last line of defence: even if app code bugs, DB refuses negative stock.
5. Handle the already-oversold orders: refund/cancel per business policy, apology, priority restock. Engineering gives ops the exact list.

### Prevention
- Concurrency test: fire N parallel buys for 1 item in CI/staging; assert exactly 1 succeeds.
- Code-review rule: any "check then act" on shared state must be atomic or locked.
- Alert on negative stock / stock mismatch reconciliation job (compare orders vs stock movements).

### How to tell it in interview (60-second skeleton)
> "We oversold ____ because check and decrement were two separate steps. I paused the product, listed affected orders for ops, then changed it to a single atomic update with `stock > 0` in the WHERE clause plus a DB check constraint. I proved it with a parallel-request test: ____ buyers, 1 item, exactly 1 success. Result: no recurrence in ____; prevention was the concurrency test in CI." (বাংলা মানে: দেখা আর কমানো আলাদা ছিল বলে বেশি বিক্রি হয়েছে, এক ধাপে করে দিলাম আর database-এও নিয়ম বসালাম।)

---

## Scenario 4: Double payment / double charge

> 🇧🇩 **সহজ বাংলায়:** টাকা দুইবার কাটা মানে বিশ্বাস শেষ। ধরে নাও প্রতিটা request আবার আসবে, webhook (gateway-র খবর পাঠানো) দুইবার আসবে, তবু যেন টাকা একবারই কাটে, সেই ব্যবস্থাই idempotency (একই কাজ বারবার হলেও ফল একবার)।


### Situation
Customer charged twice for one order. Or payment succeeded but order shows unpaid (the opposite twin). Treat money bugs as highest severity: a double charge is visible to the customer and hard to undo.

### First 15 minutes
1. Confirm: one customer or many? Same payment gateway? Amounts, timestamps, transaction IDs.
2. Mitigate: if a retry loop/deploy is actively double-charging, disable that path / pause payments for affected method. Better a paused checkout than mass double charges.
3. Do NOT manually "fix" balances without a record. Every money movement needs an audit trail.
4. Notify support/finance with exact transaction IDs.

### Diagnosis steps (in order)
1. Trace one payment end to end: client click → API → gateway → webhook (gateway calls your server to confirm) → DB update. Where did it duplicate?
2. Common causes:
   - User double-click / client retry with no idempotency key.
   - Your server timed out waiting for gateway, retried, but first charge actually succeeded.
   - Webhook delivered twice (gateways *will* resend; that's normal) and your handler processed it twice.
   - Two app instances processed the same job/event.
3. Check: do you store gateway transaction ID with a **unique constraint**? Do you check "already processed?" before applying?
4. Check order state machine: can `paid` be applied twice? Are transitions guarded (`UPDATE ... WHERE status='pending'`)?

### Fix
- **Idempotency key:** client/server generates a unique key per payment attempt; server stores it; same key again → return original result, don't charge again. Send the same key to the gateway if it supports it.
- **Unique constraints in DB:** `UNIQUE(gateway_txn_id)`, `UNIQUE(idempotency_key)`. DB is the final guard.
- **Webhook handler:** verify signature, record event ID first (unique), process only if new, respond 200 fast, do heavy work in queue.
- **Guarded state transitions:** only `pending → paid`, never `paid → paid` side effects again.
- **Reconciliation job:** daily compare gateway records vs your DB; flag mismatches for humans. (Reconciliation = checking two records of money agree.)
- Refund duplicates through the gateway (not cash/manual), linked to original transaction, with customer communication.

### Prevention
- Payment code review checklist: idempotency, unique constraints, webhook dedupe, timeout behaviour.
- Tests: same webhook twice, retry after timeout, double-click: assert one charge/one order update.
- Alert on duplicate transaction IDs and payment success-rate drop.
- Never log full card data; use gateway tokens. (PCI = card security rules; using a gateway keeps you mostly out of scope.)

### How to tell it in interview (60-second skeleton)
> "A customer was charged twice after [timeout/retry/double webhook]. I confirmed scope from gateway IDs, paused the faulty retry path, then traced one payment end to end. Root cause was no idempotency: ____. Fix: idempotency key + unique constraint on gateway transaction ID + deduped webhook handler. Duplicates refunded via gateway. Prevention: reconciliation job and duplicate-webhook tests. Verified: ____ days, zero duplicates." (বাংলা মানে: টাকা দুইবার কাটার কারণ খুঁজে এমন ব্যবস্থা করলাম যাতে একই অনুরোধ আবার এলেও টাকা একবারই কাটে।)

**Interview line:** "With money, I assume every request will be retried and every webhook will arrive twice. The system must be safe under repetition, not just correct once." (বাংলা মানে: টাকার কাজে ধরে নিই সবকিছু আবার আসবে, তবু যেন একবারই হয়।)

---

## Scenario 5: Double booking

> 🇧🇩 **সহজ বাংলায়:** একই room বা slot দুজনকে দেওয়া মানে সময়ের হিসাব আর একসাথে দুটো booking আটকানো, দুটোতেই গণ্ডগোল। Database-এ এমন নিয়ম বসাও যাতে ভুল code-ও overlap (একই সময়ে দুটো) ঢোকাতে না পারে।


### Situation
Same room/slot/seat/appointment booked by two customers. Similar to oversell, but time-based: resource + time range must not overlap.

### First 15 minutes
1. Confirm affected bookings, times, customers. Stop new bookings for that resource/slot if bug is live.
2. Give ops/support the exact conflict list; business decides who keeps it + compensation. Engineering doesn't silently cancel a customer.
3. Preserve booking creation logs/timestamps.

### Diagnosis steps (in order)
1. Code path: check availability (SELECT overlapping) then insert: separate steps? Race window between them.
2. Timezone bugs: stored in local time vs UTC, daylight saving, date-only vs datetime. Overlap logic wrong at boundaries (checkout 11:00, next check-in 11:00 should be allowed: half-open interval `[start, end)`).
3. Missing constraint: DB allows overlapping rows happily unless you forbid it.
4. Different channels: website + admin panel + partner API writing to same table with different logic.

### Fix
- **DB-level protection:** PostgreSQL exclusion constraint: no two rows for same resource with overlapping time ranges (`EXCLUDE USING gist`). This is the strongest answer: even buggy code can't double-book.
- Or lock the resource row (`SELECT ... FOR UPDATE`) inside transaction, re-check overlap, then insert.
- Store times in UTC, convert for display; define boundary rule clearly.
- Idempotency key on booking creation so retries don't create second booking.
- Waitlist/hold with expiry for checkout-in-progress.

### Prevention
- Concurrency test: parallel booking same slot → exactly one success.
- Reconciliation/audit query: find overlaps daily, alert if any.
- One shared booking service/logic for all channels: no copy-paste availability checks.

### How to tell it in interview (60-second skeleton)
> "Two guests got the same [room/slot] because availability check and insert weren't atomic, and the DB had no overlap protection. I froze that slot, gave ops the conflict list, then added [exclusion constraint / row lock + re-check] and UTC storage. Parallel test proved one winner. No overlaps since ____, and a daily audit query watches it." (বাংলা মানে: একই slot দুজন পেয়েছিল, database-এই overlap আটকানোর নিয়ম বসিয়ে পরীক্ষা করে দেখালাম।)


---

## Scenario 6: Tenant data leak (multi-tenant SaaS)

> 🇧🇩 **সহজ বাংলায়:** এক কোম্পানি আরেক কোম্পানির data দেখে ফেললে সেটা site বন্ধ থাকার চেয়েও খারাপ। আগে ফাঁক বন্ধ করো, তারপর হিসাব বের করো কে কার কী দেখেছে, লুকিও না।


### Situation
Customer A sees Customer B's data. In multi-tenant SaaS (one system serving many companies, each a "tenant"), this is a critical trust/security incident: worse than downtime.

### First 15 minutes
1. Treat as security incident: confirm with evidence (which tenant saw what, when, which endpoint). Don't ask the customer to "test more" with real data.
2. Mitigate immediately: disable the leaking endpoint/feature flag, or deploy emergency filter. Downtime for one feature beats continued leaking.
3. Escalate: lead/manager, security/legal if exists. Start a timeline document.
4. Preserve logs. Do not delete anything. You must later answer "who saw whose data, exactly?"

### Diagnosis steps (in order)
1. Find the query: missing `WHERE tenant_id = ?`? Tenant ID taken from request body (user can fake it) instead of from authenticated token/session?
2. Check other paths: exports, reports, search, cache keys (cache shared across tenants without tenant in key!), background jobs, admin impersonation, file URLs (guessable / no auth check).
3. Check ID handling: sequential IDs let users guess other tenants' records (see IDOR, Scenario 14).
4. Audit logs: how long has it existed, which records were accessed, by whom. Scope the blast radius from access logs: which records, which tenants, what time range.

### Fix
- Enforce tenant scoping in one central layer (e.g. repository/base query always injects tenant_id from auth context): not remembered manually in every query.
- Strongest: PostgreSQL Row-Level Security (RLS): DB itself filters rows by tenant, even if app query forgets.
- Tenant ID always from verified token/session, never from client input.
- Cache keys include tenant_id; file access checks tenant ownership + signed expiring URLs.
- Fix, then audit every similar endpoint with a checklist/search for unscoped queries.

### Prevention
- Automated tests: "Tenant A cannot read/update/delete Tenant B's record" for every resource: run in CI.
- Code review rule + lint/search for queries without tenant scope.
- Pen-test / security review for multi-tenant boundaries; alert on cross-tenant access attempts (403 spikes).
- Disclosure: honest, prompt communication to affected customers per company/legal guidance. Hiding a leak costs more trust than the leak itself.

### How to tell it in interview (60-second skeleton)
> "We found [endpoint] returned another tenant's [data] because ____. I disabled the feature immediately, preserved logs, and scoped exactly which records were accessed. Fix was central tenant scoping from the auth token plus [RLS/tests]. Then I audited all endpoints and added cross-tenant tests in CI. Lesson: tenant isolation must be enforced by the system, not by developer memory." (বাংলা মানে: অন্যের data দেখা যাচ্ছিল, আগে বন্ধ করলাম, কে কী দেখেছে হিসাব বের করলাম, তারপর মূল জায়গায় সীমা বসালাম।)

**Interview line:** "In multi-tenancy, I don't trust every query to remember the filter. I enforce it centrally and, where possible, in the database itself." (বাংলা মানে: প্রতিটা query মনে করে filter দেবে এই ভরসা করি না, ব্যবস্থাটাই এমন করি যাতে ভুল হলেও data না বেরোয়।)

---

## Scenario 7: Memory leak

> 🇧🇩 **সহজ বাংলায়:** Memory leak (জমে থাকা স্মৃতি ছাড়া না পাওয়া) মানে app ধীরে ধীরে ফুলতে থাকে, restart দিলে ঠিক হয়, আবার ফোলে। Restart ওষুধ না, সময় কেনা। কোন জিনিস জমছে সেটা খুঁজে বের করাই আসল কাজ।


### Situation
App gets slower over hours/days, memory climbs, then crashes/restarts (OOM: out of memory, OS kills the process). Restart "fixes" it temporarily. Classic leak: memory is allocated but never released.

### First 15 minutes
1. Confirm pattern: memory graph rising steadily vs traffic? Restarts correlate with memory ceiling?
2. Mitigate: rolling restart (one instance at a time) to restore service without full outage; scale out if needed. Capture evidence first if safe: heap snapshot / memory profile from one instance before restarting it. (Heap = memory area where objects live.)
3. Check if a recent deploy started the climb.

### Diagnosis steps (in order)
1. Graph memory vs time vs traffic: leak = grows even when traffic flat, never returns to baseline after load drops.
2. Compare heap snapshots over time: which object type keeps growing? (Node: `--inspect` + heap snapshot; also check native/Buffer memory outside heap.)
3. Usual suspects: global arrays/maps/caches with no eviction (unbounded cache), event listeners added per request never removed, closures holding large data, timers/intervals never cleared, DB connections/cursors not closed, storing every request/log in memory.
4. Check cache design: max size + TTL (time-to-live, auto-expire) set? A cache without a size limit or TTL grows until it OOMs the process.
5. Reproduce in staging with load test + repeated same request; watch memory.

### Fix
- Bound every cache (max entries + TTL, LRU eviction: remove least-recently-used).
- Remove listeners/timers; close connections in `finally`; stream large files instead of loading whole file in memory.
- Don't store per-request data in global state.
- As safety net (not the fix): memory limit + alert at ____% + graceful restart policy.

### Prevention
- Memory dashboard + alert on steady growth rate, not just high value.
- Load/soak test (run under load for hours) before major releases.
- Code review: any global collection must answer "what removes entries from this?"

### How to tell it in interview (60-second skeleton)
> "Memory climbed from ____ to ____ over ____ hours and the process was OOM-killed. Rolling restart restored service; I took heap snapshots first. Growing objects were ____, caused by an unbounded ____. Fix: bounded cache with TTL/LRU and ____ cleanup. Memory stayed flat at ____ under soak test. Added growth-rate alert." (বাংলা মানে: Memory বাড়তেই থাকছিল, কোন জিনিস জমছে খুঁজে সীমা বেঁধে দিলাম, তারপর লম্বা পরীক্ষায় দেখলাম আর বাড়ে না।)

---

## Scenario 8: Queue backlog

> 🇧🇩 **সহজ বাংলায়:** Queue (কাজের লাইন) লম্বা হলে আগে হিসাব করো: প্রতি সেকেন্ডে কাজ আসছে কয়টা, শেষ হচ্ছে কয়টা। আসা বেশি হলে লাইন বাড়তেই থাকবে, worker বাড়ানো বা কাজ কমানো ছাড়া উপায় নাই।


### Situation
Background jobs (emails, PDFs, webhooks, reports) pile up. Queue length ____ and growing; users wait ____ for things that should take seconds.

### First 15 minutes
1. Confirm: which queue, oldest job age (more important than count), arrival rate vs completion rate.
2. Mitigate: scale workers up if infra allows; pause low-priority queues to protect critical ones (payments > marketing email).
3. Check for a poison job: one bad job failing + retrying forever, blocking/slowing workers. (Poison job = job that always crashes the worker.)
4. Communicate delay impact to support.

### Diagnosis steps (in order)
1. Math first: jobs arriving/sec vs jobs completed/sec. If arrival > completion, backlog grows forever: no tuning fixes math; need more capacity or less work.
2. Worker health: workers alive? CPU/memory saturated? Stuck on slow DB/external API without timeout?
3. Job duration change: did a deploy make each job slower? Did one tenant send a huge batch?
4. Retry storm: failures retrying immediately with no backoff, multiplying load. (Backoff = wait longer between retries, e.g. 1s, 2s, 4s… plus jitter/randomness.)
5. DB bottleneck: jobs hammering same table/rows (locks), or N+1 inside job.
6. Priority inversion: bulk low-value jobs ahead of urgent ones in a single FIFO queue.

### Fix
- Scale workers horizontally (more worker processes/machines): ensure jobs are idempotent first, so duplicates are safe.
- Separate queues by priority/type with separate worker pools.
- Timeout per job + max retries + dead-letter queue (DLQ: parking place for jobs that fail repeatedly, for human inspection instead of infinite retry).
- Batch/bulk operations; cache repeated lookups inside jobs; fix slow query inside job.
- Rate-limit producers (the code adding jobs) during abuse/bulk imports; shed/defer low-priority work.

### Prevention
- Alert on oldest-job-age and queue depth growth, not just depth.
- Dashboard: arrival vs completion rate, job p95 duration, failure rate, DLQ size.
- Load test the queue path; capacity plan for peak (campaigns, month-end reports).
- Every job: idempotent, timeout, retry policy, DLQ: checklist in review.

### How to tell it in interview (60-second skeleton)
> "Queue backlog hit ____ with oldest job ____ old. Arrival was ____/s, completion ____/s. Cause: [slow job / poison job / one tenant bulk]. I scaled workers, paused low-priority queue, and moved failing jobs to DLQ. Then fixed ____ and split priority queues. Backlog cleared in ____; alert now fires on oldest-job age." (বাংলা মানে: কাজের লাইন লম্বা হয়েছিল, আসা-যাওয়ার হিসাব করে কারণ বের করে লাইন খালি করলাম।)

---

## Scenario 9: Cache stampede (thundering herd)

> 🇧🇩 **সহজ বাংলায়:** জনপ্রিয় cache হঠাৎ শেষ হলে শত শত request একসাথে database-এ ঝাঁপ দেয়, database বসে যায়। একজনকে নতুন করে বানাতে দাও, বাকিরা পুরনোটাই দেখুক একটুক্ষণ।


### Situation
A popular cache key expires. Hundreds of requests miss at the same moment, all hit the DB with the same expensive query, DB CPU saturates, everything slows: which makes more requests pile up.

### First 15 minutes
1. Confirm: DB CPU spike + cache hit rate drop + one hot key/endpoint.
2. Mitigate: temporarily extend TTL / serve stale cache, rate-limit the endpoint, scale DB read capacity if possible, block abusive traffic if that's the source.
3. Don't flush the whole cache: that makes stampede total.

### Diagnosis steps (in order)
1. Which key expired? Was TTL identical for many keys (all expire together)?
2. How expensive is the rebuild query? How many requests/sec need it?
3. Is there locking/single-flight protection, or does every request rebuild?
4. Did cache restart/evict (memory full) causing mass miss?

### Fix
- **Single-flight / request coalescing:** only one request rebuilds the value; others wait briefly or serve stale.
- **Stale-while-revalidate:** serve slightly old value while one background refresh updates it.
- **TTL jitter:** randomize expiry (e.g. 60 ± 10 min) so keys don't expire together.
- Pre-warm critical cache before peak / after deploy.
- Make rebuild cheaper: better query/index, precomputed summary.
- Negative caching: cache "not found" briefly too, so repeated misses don't hammer DB.

### Prevention
- Cache design checklist: TTL + jitter, max size, stampede protection for hot keys, hit-rate alert.
- Load test cache-expiry moment, not just steady state.
- Dashboard: hit rate, DB load, hot keys.

### How to tell it in interview (60-second skeleton)
> "When [hot key] expired, ____ requests rebuilt it at once and DB CPU hit ____%. I served stale value to stabilize, then added single-flight rebuild + TTL jitter + stale-while-revalidate. Hit rate recovered to ____% and DB load dropped to ____. Prevention: stampede checklist for hot keys." (বাংলা মানে: Cache শেষ হতেই সবাই database-এ ঝাঁপ দিয়েছিল, একজনকে বানাতে দিয়ে বাকিদের পুরনোটা দেখালাম।)

---

## Scenario 10: Bad deploy / rollback decision

> 🇧🇩 **সহজ বাংলায়:** নতুন release-এর পর error বাড়লে আর কারণ পরিষ্কার না হলে আগের version-এ ফিরে যাও, সেটা হার মানা না। কাস্টমারকে বাঁচানো আগে, নিজের সম্মান পরে।


### Situation
New release goes out. Error rate jumps from ____% to ____%, or a critical flow breaks. Clock is ticking; team debates "fix forward or roll back?"

### First 15 minutes
1. Confirm correlation: errors started at deploy time? Which version, which instances, which endpoints?
2. Decide fast using this rule: **if impact is severe and fix is not obvious in minutes, roll back first, debug after.** Rollback protects users while you debug offline.
3. Communicate: "Rolling back version ____ due to ____. Next update ____."
4. Preserve logs/errors from bad version before they disappear.

### Diagnosis steps (in order)
1. Error signature: new stack trace? Config/env missing? Migration issue? Dependency version?
2. Scope: all users or canary %? One feature or whole app?
3. Data danger: is bad code writing wrong data? If yes, stop writes ASAP: rollback code, then plan data repair. Code rollback does not undo bad data.
4. Is rollback safe? DB migration backward-compatible? (Expand-contract pattern: first deploy adds new column, later deploy removes old: so old code still works during rollback.)

### Fix
- Rollback to previous version / flip feature flag off / shift traffic back (blue-green or canary makes this instant).
- If fix-forward: tiny, understood, tested change only: with rollback ready if it fails.
- Repair bad data with a scripted, reviewed, backed-up correction; verify counts.
- Re-deploy fixed version via canary with error-rate watch.

### Prevention
- CI tests + staging smoke test; canary/feature flags for risky changes.
- Automated rollback trigger: error rate > ____% for ____ minutes.
- Backward-compatible migrations; deploy checklist; small frequent deploys (small blast radius).
- Blameless postmortem with actions: what test/alert would have caught this?

### How to tell it in interview (60-second skeleton)
> "After deploying ____, errors rose to ____%. Fix wasn't obvious, so I rolled back within ____ minutes and errors returned to ____%. Then I diagnosed from preserved logs: ____. Added [test/canary/alert] and re-deployed safely. Lesson: rollback first protects users; debug after." (বাংলা মানে: নতুন release-এ error বেড়েছিল, কারণ পরিষ্কার না হওয়ায় আগের version-এ ফিরে কাস্টমার বাঁচালাম।)

**Trap:** Saying "we never roll back, we fix forward." Interviewers hear ego over users.

---

## Scenario 11: Database down / unreachable

> 🇧🇩 **সহজ বাংলায়:** Database বন্ধ মানে পুরো ব্যবসা বন্ধ। আগে জানাও, বিকল্প চালু করো, তারপর কারণ। আর backup আছে বললেই হবে না, restore (ফিরিয়ে আনা) পরীক্ষা করা থাকতে হবে।


### Situation
App errors everywhere: "connection refused / timeout" to DB. Site down or read-only broken.

### First 15 minutes
1. Confirm: DB process down, network, disk full, connection limit, or app-side pool issue? Check DB host metrics + provider status.
2. Mitigate: failover to replica if setup supports it; put app in maintenance/read-only mode with honest user message; stop retry storms (apps retrying hard can prevent DB recovery).
3. Communicate early: impact, ETA unknown honestly, next update time.
4. Do NOT restart DB blindly without checking disk/logs: and never delete data files.

### Diagnosis steps (in order)
1. Host: CPU/memory/disk full? (Disk full often kills DB: Scenario 16.)
2. DB logs: crash, corruption, max connections, lock/deadlock storm, long transaction blocking?
3. Network/DNS/firewall/security-group change? Certificate expired?
4. Recent change: migration locking a big table, config change, credential rotation?
5. Replication: replica lag/failover state, split-brain risk (two primaries accepting writes: dangerous).

### Fix
- Restart/failover per runbook (written step-by-step procedure); verify data integrity + last transaction point.
- Kill blocking long transaction if identified and approved.
- Fix root cause: disk, connections (pool sizing + leak), migration lock (use concurrent/online migration methods).
- Reopen traffic gradually; watch error rate + DB load (cold cache stampede risk).

### Prevention
- Automated backups + **tested restore** (an untested backup may not restore at all). Know RPO (max data loss time) and RTO (max restore time): explain: "how much data can we lose, how long can we be down?"
- High availability: replica + failover tested; connection pooling (e.g. PgBouncer); alerts on disk/connections/replication lag.
- Runbook + game day (practice incident drill).

### How to tell it in interview (60-second skeleton)
> "DB became unreachable; error rate ____%. I confirmed [disk/connections/host], put up maintenance mode, stopped retry storm, and [failed over/restored] per runbook. Verified data up to ____, reopened gradually. Prevention: alerts on ____, tested restore, connection pooling. Downtime ____, data loss ____." (বাংলা মানে: Database বন্ধ হয়েছিল, বিকল্প চালু করে data ঠিক আছে কিনা যাচাই করে ধীরে ধীরে সব খুললাম।)

---

## Scenario 12: Traffic spike (viral / campaign / attack?)

> 🇧🇩 **সহজ বাংলায়:** হঠাৎ ভিড় বাড়লে আগে বুঝো আসল কাস্টমার নাকি bot আক্রমণ। তারপর checkout-এর মতো জরুরি অংশ বাঁচাও, কম জরুরি জিনিস বন্ধ করে হলেও।


### Situation
Traffic jumps 5–20x: marketing campaign, viral post, Eid/sale peak: or bot attack. Latency rising, errors starting.

### First 15 minutes
1. Confirm: real users or bots? Which endpoints/countries/user-agents? Legit spike vs DDoS (distributed denial of service = flood of fake traffic to knock you offline).
2. Mitigate: scale app instances, enable CDN cache for static/public pages (CDN = copies of content served from locations near users), rate-limit abusive IPs/endpoints, shed non-critical features (recommendations, analytics) to protect checkout/login.
3. Communicate with business: what you're protecting, what may degrade.

### Diagnosis steps (in order)
1. Bottleneck order: app CPU? DB connections/CPU? Cache hit rate? Third-party limits? Bandwidth?
2. Hot endpoint: one page/product dominating? Cacheable?
3. DB: read-heavy (replica/cache helps) or write-heavy (harder; queue writes where possible)?
4. Cost check: auto-scaling limits/budget: scaling without limit can create a shocking bill.

### Fix
- Horizontal scale stateless app tier (stateless = any instance can handle any request; session/data in DB/Redis, not local memory).
- Cache aggressively: CDN, Redis, HTTP cache headers; serve stale during peak.
- Queue non-urgent work; degrade gracefully (simpler page still works).
- Rate limiting + bot protection (WAF: web application firewall) for abusive traffic.
- Pre-scale for known events (sale launch, campaign send time): don't wait for alerts.

### Prevention
- Load test to ____x expected peak; know your breaking point before users find it.
- Auto-scaling with sane max + alerts; capacity plan per campaign calendar.
- Architecture review: single points of failure (one DB, one server) documented with trade-offs.

### How to tell it in interview (60-second skeleton)
> "Traffic rose ____x during [event]. Bottleneck was ____. I scaled ____, cached ____ at CDN/Redis, rate-limited ____, and degraded ____ to protect [checkout]. Error rate stayed ____%, p95 ____. Afterwards load-tested to ____x and set pre-scaling for campaigns." (বাংলা মানে: হঠাৎ ভিড় বেড়েছিল, বোতল-গলা খুঁজে জরুরি অংশ বাঁচালাম, কম জরুরি বন্ধ করে হলেও।)


---

## Scenario 13: N+1 query problem in production

> 🇧🇩 **সহজ বাংলায়:** ১০০টা order দেখাতে গিয়ে ১০১টা query চললে সেটাই N+1। Test-এ ১০টা row থাকায় ধরা পড়ে না, আসল data এলেই page বসে যায়। একবারে সব সম্পর্কিত data এনে ফেলো।


### Situation
List page loads ____ items and fires 1 + ____ queries: one for the list, then one per row for related data (author, category, tenant). Fine with 10 test rows; disaster with 1,000.

### First 15 minutes
1. Confirm via APM/logs: query count per request, which endpoint, p95 impact.
2. Mitigate if severe: paginate smaller, cache list, or temporarily limit page size.

### Diagnosis steps (in order)
1. Enable query logging locally/staging: count queries for one request; look for repeated same-shape queries with different IDs.
2. Find ORM lazy loading in a loop (ORM = library mapping DB rows to objects, e.g. Eloquent/Prisma/TypeORM; lazy loading = fetching related data only when accessed: inside a loop, that's per row).
3. Check serializers/views accessing relations not eager-loaded.
4. Check GraphQL resolvers doing per-field DB calls without batching (DataLoader pattern batches them).

### Fix
- Eager loading: `with('author','category')` / `include` / `relations`: fetch related data in 1–2 queries total.
- Or single JOIN query selecting needed columns.
- Or batch by IDs: collect IDs, one `WHERE id IN (...)`, map in memory.
- Select only needed columns; paginate.
- Verify: query count before ____ → after ____; p95 before ____ → after ____.

### Prevention
- Query-count assertion in tests for list endpoints (fail CI if > ____ queries).
- APM alert on queries/request; code-review rule: loops + DB access = red flag.
- Test with realistic row counts.

### How to tell it in interview (60-second skeleton)
> "[List page] did ____ queries per request due to lazy loading in a loop. I confirmed with query logs, eager-loaded ____ and added pagination. Queries dropped to ____, p95 from ____ to ____. Added a query-count test so it can't regress silently." (বাংলা মানে: একটা page-এ শত শত query চলছিল, একবারে data এনে query কমালাম, test বসালাম যাতে ফিরে না আসে।)

---

## Scenario 14: IDOR / authorization bypass found

> 🇧🇩 **সহজ বাংলায়:** Login করা আছে মানেই সব দেখার অধিকার আছে তা না। URL-এ নম্বর বদলে অন্যের invoice দেখা গেলে সেটা authorization (অনুমতি যাচাই) নাই বলে হচ্ছে।


### Situation
IDOR = Insecure Direct Object Reference. User changes `/invoices/1001` to `/invoices/1002` and sees someone else's invoice. Authentication (who are you?) works; authorization (are you allowed this?) is missing. Found by a user, a tester, or you.

### First 15 minutes
1. Confirm safely with test accounts (your own two accounts), not real customer data.
2. Severity: what data/actions exposed? Read-only or also update/delete/payment?
3. Mitigate: deploy auth check urgently / disable endpoint if actively exploited. Preserve access logs.
4. Escalate to lead/security; start timeline. Thank the reporter: never punish disclosure.

### Diagnosis steps (in order)
1. Which endpoints fetch by ID without ownership/tenant/role check? Search codebase for similar patterns: one IDOR usually means siblings.
2. Check logs: has it been exploited? Sequential ID scanning pattern?
3. Check related: file downloads, exports, APIs vs web (mobile API often forgotten), admin endpoints missing role check.

### Fix
- Every object access: load **scoped to owner/tenant** (`WHERE id=? AND tenant_id=?`) or explicit policy check; return 404 (not 403) for others' objects where appropriate, so attackers can't confirm existence.
- Centralize authorization (policies/middleware), deny by default.
- UUIDs make guessing harder but are **not** authorization: never rely on unguessable ID alone. Say this in interviews; it's a classic trap.
- Audit + fix all sibling endpoints; add tests: user A cannot access user B's object (read/update/delete).

### Prevention
- Security checklist per endpoint: authn, authz, tenant scope, input validation.
- Automated cross-user tests in CI; periodic security review/pen-test.
- Alert on 403/404 scanning patterns.

### How to tell it in interview (60-second skeleton)
> "We found invoice IDs could be changed to view others' invoices: authorization missing. I confirmed with test accounts, shipped scoped queries urgently, audited logs for exploitation, and searched for sibling endpoints. Added cross-user tests and a deny-by-default policy layer. Lesson: authentication is not authorization." (বাংলা মানে: নম্বর বদলে অন্যের invoice দেখা যাচ্ছিল, মালিকানা যাচাই বসালাম আর একই ধরনের সব জায়গা খুঁজে ঠিক করলাম।)

---

## Scenario 15: Data migration gone wrong

> 🇧🇩 **সহজ বাংলায়:** Migration (data-র গঠন বদলানো) মাঝপথে আটকালে আগে থামো, হিসাব মেলাও কতটা হয়েছে, তারপর ঠিক করো এগোবে নাকি ফিরবে। তাড়াহুড়ো করে আরও data নষ্ট কোরো না।


### Situation
Migration (changing DB structure/data, e.g. splitting a column, backfilling values) partially failed, corrupted data, or locked a big table and took the app down.

### First 15 minutes
1. Stop the migration / stop writes if data is being corrupted. Note exactly how far it got.
2. Assess: schema state, data state, app compatibility with current state.
3. Communicate impact; decide rollback vs roll-forward with lead. Check backup/snapshot point.

### Diagnosis steps (in order)
1. What ran, what didn't? Migration history table, logs, row counts before/after.
2. Locking: `ALTER TABLE` on huge table locking writes? Long transaction?
3. Data correctness: sample rows, counts, nulls where values expected, duplicates.
4. App code vs schema mismatch: new code expecting new column that isn't there (or old code broken by dropped column).

### Fix
- If safe: roll forward with corrected, idempotent migration script (can re-run without duplicating damage).
- If corrupted: restore from backup/snapshot to point before migration, replay/reconcile later writes if needed: plan data loss window honestly with business.
- Backfill in small batches (e.g. ____ rows at a time) with pauses, not one giant transaction.
- Expand-contract for schema change: add new → dual-write/backfill → switch reads → remove old in later deploy. Each step rollback-safe.

### Prevention
- Test migration on production-size copy in staging; time it.
- Backup/snapshot immediately before risky migration; written rollback plan.
- Online/concurrent index creation; avoid long locks; run heavy backfills off-peak as jobs with progress + resume.
- Migration review checklist + second pair of eyes.

### How to tell it in interview (60-second skeleton)
> "A migration [locked table / backfilled wrong values] affecting ____. I stopped it, assessed row counts vs backup, and [rolled forward with batched idempotent script / restored to ____]. Verified with counts and samples. Prevention: staging test at prod volume, expand-contract pattern, pre-migration snapshot." (বাংলা মানে: Migration আটকে গিয়েছিল, থামিয়ে হিসাব মিলিয়ে নিরাপদ পথে শেষ করলাম, data যাচাই করে।)

---

## Scenario 16: Disk full

> 🇧🇩 **সহজ বাংলায়:** Disk ভরে গেলে app, database, deploy সব একসাথে মরে, অথচ আগে থেকে সতর্কবার্তা পাওয়া যায়। ৭০% আর ৮৫%-এ alert বসালে রাত ৩টায় উঠতে হয় না।


### Situation
Server disk 100%. App can't write logs/uploads; DB may crash; deploys fail. Growth is silent until writes start failing.

### First 15 minutes
1. Confirm: which disk/mount, what filled it (logs? uploads? DB? Docker images? backups?).
2. Mitigate safely: rotate/compress old logs, delete clearly-safe temp/old artifacts, expand volume if cloud. **Never delete DB data files or unknown files in panic.**
3. Check if DB/app recovered; watch error rate.

### Diagnosis steps (in order)
1. `df -h` (disk usage), `du` to find big directories; log growth rate; upload growth; DB size growth.
2. Log rotation configured? Debug logging left on in prod? Error loop writing GBs?
3. Backups stored on same disk as DB? (Classic: backup fills disk, kills the thing it protects.)
4. Deleted-but-open files: process still holds deleted log file, space not freed until restart.

### Fix
- Log rotation + retention policy; ship logs to central storage; cap log level in prod.
- Move uploads to object storage (S3-like); lifecycle rules for old files.
- Separate volumes for DB/logs/backups; expand disk with headroom.
- Clean Docker images/artifacts on schedule.

### Prevention
- Alert at 70% and 85% disk, plus growth-rate alert ("full in ____ days at current rate").
- Dashboard disk per server; capacity review monthly.
- Runbook: safe cleanup list pre-approved, so 3am decisions aren't improvised.

### How to tell it in interview (60-second skeleton)
> "Disk hit 100% from [unrotated logs/backups on same volume], DB/app failing. I freed space safely from ____, verified recovery, then set rotation, moved ____ to object storage, and alerted at 70/85%. Root lesson: monitor growth rate, not just current %." (বাংলা মানে: Disk ভরে সব বন্ধ হয়েছিল, নিরাপদে জায়গা খালি করে আগাম সতর্কবার্তার ব্যবস্থা বসালাম।)

---

## Scenario 17: Third-party API down (payment/SMS/email/maps/AI)

> 🇧🇩 **সহজ বাংলায়:** বাইরের service বন্ধ হলে কাস্টমারের কাছে দোষটা তোমারই। Timeout, বিকল্প পথ, আর সৎ বার্তা, এই তিনটা আগে থেকে সাজানো থাকতে হয়।


### Situation
A provider you depend on is down/slow: payment gateway, SMS OTP, email, maps, AI API. Your code is fine; your product is broken anyway.

### First 15 minutes
1. Confirm: provider status page + your error logs (timeout vs 5xx vs auth error: auth error might be *your* expired key, not their outage).
2. Mitigate: enable fallback if exists (second provider, queue-and-retry-later, cached data, manual process), show honest user message ("Payments temporarily unavailable, your cart is saved"), stop hammering provider with retries.
3. Communicate to support with exact impact + workaround.

### Diagnosis steps (in order)
1. Your side first: API key/quota/billing, recent config change, DNS/network, request format change.
2. Provider side: status page, error codes, latency pattern (slow is often worse than down: threads pile up waiting).
3. Blast radius: which features depend on it? Is a non-critical dependency (analytics/maps) blocking critical flow (checkout)?

### Fix
- Timeouts on every external call; retries only for safe/idempotent operations, with exponential backoff + jitter + max attempts.
- Circuit breaker: after repeated failures, stop calling for a cooldown, fail fast to fallback.
- Queue work that can wait (email/SMS/report sync) and process when provider recovers; make jobs idempotent.
- Fallback provider for critical paths where business justifies cost; cached/stale data for read paths.
- Never let optional dependency block core transaction: e.g. order succeeds even if confirmation email fails: email via queue.

### Prevention
- Dependency map: every external API, owner, fallback, timeout, quota alert.
- Synthetic checks (fake test calls) + alert on provider error rate/latency.
- Contract tests / sandbox testing before provider changes; track deprecations.
- Status communication template ready.

### How to tell it in interview (60-second skeleton)
> "[Provider] went down; [feature] failed. I confirmed it wasn't our key/config, enabled [fallback/queue], and messaged users honestly. Added timeouts, circuit breaker, and queued retries with backoff. When provider recovered, backlog drained with no duplicates because jobs were idempotent." (বাংলা মানে: বাইরের service বন্ধ ছিল, বিকল্প পথ চালু করে কাস্টমারকে সৎভাবে জানালাম, কাজ জমিয়ে রেখে পরে শেষ করলাম।)

---

## Scenario 18: Client requirement change mid-project

> 🇧🇩 **সহজ বাংলায়:** মাঝপথে client চাহিদা বদলালে সেটা স্বাভাবিক, চুপচাপ মেনে নিয়ে deadline মিস করাটা অস্বাভাবিক। সময় আর খরচের হিসাব দেখিয়ে বিকল্প দাও, লিখিতভাবে ঠিক করো।


### Situation
Halfway through building, client/stakeholder changes requirements: new feature, different workflow, "small change" that touches schema + API + UI. Deadline and budget were agreed for the old scope.

### First 15 minutes (first conversation, not literally 15)
1. Listen fully; don't say yes/no instantly. Restate the change in your words; confirm understanding.
2. Ask why: what business problem changed? Sometimes the real need is smaller than the requested solution.
3. Say clearly: "I'll assess impact on time/cost/quality and come back by ____." Never absorb silently and miss deadline later.

### Diagnosis steps (in order)
1. Impact analysis: schema, API, UI, tests, data migration, third parties, security/compliance.
2. Options, not just one answer: (a) full change now: new estimate; (b) minimal version now, full later; (c) swap out lower-priority feature of equal size; (d) defer to next phase.
3. Trade-off triangle: scope, time, cost/quality: changing one moves others. Make client choose consciously.
4. Risks: what breaks, what needs re-testing, what assumptions die.

### Fix (the agreement)
- Written change request: new scope, estimate, deadline change, cost: approved before work starts. Verbal "just do it" becomes dispute later.
- Update backlog/plan visibly; re-communicate to team.
- Protect quality: don't silently cut testing/security to absorb scope. If client insists, record risk acceptance in writing.

### Prevention
- Discovery/prototype early for risky/unclear areas; show working software frequently (weekly demo) so changes surface early when cheap.
- Contract/SOW with change process; assumptions listed explicitly.
- Modular design so change touches one area, not everything.

### How to tell it in interview (60-second skeleton)
> "Mid-project, client changed ____ which affected schema/API/UI. I assessed impact, presented options with time/cost trade-offs, and we agreed [option] in writing with revised deadline ____. Delivered ____. Lesson: changes are normal; unmanaged changes kill projects. I make trade-offs visible early." (বাংলা মানে: মাঝপথে চাহিদা বদলেছিল, সময়-খরচের হিসাব দেখিয়ে বিকল্প দিলাম, লিখিতভাবে ঠিক করে এগোলাম।)

**Trap:** Badmouthing the client ("client was stupid"). Seniors describe process, not blame.

---

## Scenario 19: Deadline will miss

> 🇧🇩 **সহজ বাংলায়:** Deadline মিস হবে বুঝলে সেদিনই জানাও, শেষ দিনে না। আগেভাগে খারাপ খবর বিকল্পসহ দিলে সেটা পেশাদারিত্ব, শেষ মুহূর্তের চমক বিশ্বাস ভাঙে।


### Situation
You realize: honestly, early: the deadline will not be met. Maybe estimate was wrong, dependency late, scope grew, bug harder than expected.

### First 15 minutes (first actions)
1. Verify reality: remaining work list, realistic rate, what is truly must-have vs nice-to-have. Use remaining work divided by your measured rate, not optimism.
2. Tell manager/client **as soon as you know**, not on deadline day. Early bad news lets stakeholders choose; a deadline-day surprise removes every option.
3. Bring options, not only problem.

### Diagnosis steps (in order)
1. Why: scope growth, underestimation, blocked dependency, quality issues/rework, unclear requirements?
2. Critical path: which tasks actually determine finish date? What can parallelize or cut?
3. Quality floor: what must not be cut (data safety, payment correctness, security, core flow)?

### Fix (options to present)
- Cut scope to MVP (minimum viable product: smallest useful version): ship core ____, defer ____.
- Move deadline to ____ with full scope.
- Add help: with honest note: adding people late can slow work (onboarding/communication), helps only for separable tasks.
- Phased delivery: part on original date, rest on ____.
- Daily visible progress until recovered; re-estimate with data (actual velocity), not optimism.

### Prevention
- Estimate with ranges + assumptions; break work small; track actual vs estimate to calibrate.
- Buffer for unknowns; early prototype of riskiest part first (fail fast where uncertainty is highest).
- Weekly demo/progress against plan; raise risk when forecast slips, not when deadline arrives.

### How to tell it in interview (60-second skeleton)
> "I forecast we'd miss [date] by ____ because ____. I raised it ____ weeks early with options: cut ____ or move date. We chose ____, shipped core on ____, remainder ____. Since then I estimate in ranges and demo weekly so slippage shows early." (বাংলা মানে: Deadline মিস হবে আগেই বুঝে বিকল্পসহ জানালাম, মূল অংশ সময়ে দিলাম, বাকিটা পরে।)

**Interview line:** "I would rather give bad news early with options than good news late that turns false." (বাংলা মানে: বিকল্পসহ আগেভাগে খারাপ খবর দেওয়া, শেষে মিথ্যা ভালো খবরের চেয়ে ভালো।)

---

## Scenario 20: Disagreement with senior / PM

> 🇧🇩 **সহজ বাংলায়:** মতের অমিল হলে মানুষটার সঙ্গে না, সমস্যাটার সঙ্গে লড়ো। প্রমাণ বা ছোট পরীক্ষা দিয়ে দেখাও, সিদ্ধান্ত হয়ে গেলে মন দিয়ে সেটাই করো।


### Situation
You disagree on technical approach, estimate, priority, or quality bar. PM wants feature fast; senior wants different architecture; you believe your approach is right: or they might be.

### First 15 minutes (first conversation)
1. Separate person from problem. Ask for their reasoning fully before defending yours: you may lack context (business deadline, client promise, budget).
2. State your concern with evidence: data, prototype, past incident, cost: not "I feel".
3. Identify decision owner: who finally decides? Disagree, then commit once decided (unless safety/ethics/legal).

### Diagnosis steps (in order)
1. What is the real disagreement: facts (testable), trade-offs (values/priorities), or taste (either works)?
2. Facts → run small experiment/spike (timeboxed prototype) and let data decide.
3. Trade-offs → write options with cost/risk/time; decision owner picks with eyes open.
4. Taste → prefer team consistency over personal preference. Consistency is a feature.

### Fix (resolution)
- Document decision + reasoning briefly (ADR: architecture decision record) so it isn't re-argued monthly.
- If overruled: implement chosen approach professionally; record your concern and mitigation (e.g. "we accept ____ risk, revisit if ____").
- Escalate only for serious risk (data loss, security, illegal, impossible deadline with false promise): calmly, privately, with options.

### Prevention
- Team norms: RFC/design doc for big decisions, review culture where juniors can question seniors safely.
- Blameless reviews; measure outcomes, revisit decisions with data.

### How to tell it in interview (60-second skeleton)
> "I disagreed with [PM/senior] on ____. I first understood their constraint: ____. I brought [data/prototype] showing ____. We agreed [decision] because ____. Result: ____. I learned ____. If overruled on a trade-off, I commit fully; I escalate only on data/security risk." (বাংলা মানে: মতের অমিল ছিল, ওনার সীমাবদ্ধতা বুঝে প্রমাণ দেখালাম, সিদ্ধান্ত মেনে কাজ শেষ করলাম।)

**Trap:** Story where you were 100% right and everyone else foolish. Interviewers imagine working with you.

---

## Scenario 21: Production bug you caused

> 🇧🇩 **সহজ বাংলায়:** নিজের ভুলে production ভাঙলে সবার আগে নিজেই বলো ‘এটা আমার change থেকে’। লুকালে বিশ্বাস যায়, স্বীকার করে ঠিক করলে বিশ্বাস বাড়ে।


### Situation
Your code/config caused an incident. Users affected. This question tests honesty and ownership more than skill. Claiming you never caused one reads as either untrue or never shipped to production.

### First 15 minutes
1. Own it immediately in the incident channel: "This is from my change ____. I'm on mitigation." No hiding, no blame-shifting.
2. Mitigate: rollback/flag-off/fix per severity. Users first, ego later.
3. Communicate impact honestly; help support with affected list.

### Diagnosis steps (in order)
1. Timeline: change, deploy, first error, detection, mitigation.
2. Why didn't tests/review/staging catch it? Missing test case, untested edge, config difference, review gap?
3. Data damage check + repair plan if needed.

### Fix
- Correct fix + regression test that fails on old code, passes on new.
- Data repair scripted/reviewed if needed; verify.
- Postmortem: blameless but accountable: your name on action items, dates.

### Prevention
- Add the missing test/alert/checklist item; share lesson with team so others don't repeat it.
- Smaller deploys, canary, feature flag for risky paths.
- Personal checklist from your own mistake pattern (e.g. "always test empty/null/large input").

### How to tell it in interview (60-second skeleton)
> "I caused [incident] by ____. Impact was ____ for ____. I owned it immediately, rolled back in ____, then fixed root cause and added regression test + ____ alert. Postmortem action was mine to complete. Since then I ____. I believe hiding mistakes is worse than making them." (বাংলা মানে: আমার ভুলে বিপদ হয়েছিল, নিজেই স্বীকার করে আগে ক্ষতি থামালাম, তারপর যাতে আবার না হয় সেই test বসালাম।)

**Interview line:** "I judge engineers not by zero mistakes, but by detection speed, honesty, and whether the same mistake can happen twice." (বাংলা মানে: ভুল শূন্য কিনা তা দিয়ে বিচার করি না, কত তাড়াতাড়ি ধরা পড়লো আর আবার হবে কিনা তা দিয়ে করি।)

---

## Scenario 22: Legacy code refactor decision

> 🇧🇩 **সহজ বাংলায়:** পুরনো code দেখতে খারাপ মানেই পুরোটা নতুন করে লিখতে হবে তা না, ভেতরে বছরের ব্যবসার নিয়ম লুকিয়ে থাকে। যেখানে সবচেয়ে বেশি ব্যথা, সেখান থেকে টুকরো টুকরো করে বদলাও।


### Situation
Old code is messy, slow to change, bug-prone. Business wants features; you want refactor (restructure code without changing behaviour). A full rewrite is the riskiest option here.

### First 15 minutes (first assessment)
1. Understand before judging: why was it built this way? What business rules hide inside? Who depends on it?
2. Measure pain: change lead time, bug rate in this area, incidents, onboarding difficulty. "Ugly" is not a business case; "every change takes ____ and breaks ____" is.
3. Check test coverage: refactoring without tests is just rewriting and hoping.

### Diagnosis steps (in order)
1. Hotspots: which modules change most + break most? Refactor there first, not everywhere.
2. Risk: critical flows (money/auth) need characterization tests first (tests capturing current behaviour, even if behaviour seems odd).
3. Options: (a) leave it, wrap it; (b) incremental refactor (strangler pattern: gradually replace piece by piece while old system runs); (c) full rewrite: highest risk, usually last resort, explain why: hidden rules, long freeze, second-system effect.

### Fix (the plan you propose)
- Business case in business language: faster delivery, fewer incidents, easier hiring/onboarding: with cost and timeline.
- Incremental plan: tests first → extract one module → ship → measure → next. Feature work continues.
- Boy-scout rule: leave touched code slightly better; refactor inside feature tickets where area is already being changed.
- Define done + stop condition; refactoring forever is also failure.

### Prevention
- Tests + CI + review standards for new code so new legacy isn't created.
- Architecture decision records; delete dead code; dependency updates scheduled.
- Track tech-debt list prioritized by pain × frequency, reviewed with PM like product work.

### How to tell it in interview (60-second skeleton)
> "[Module] caused ____ bugs and slowed changes to ____. Instead of rewrite, I added characterization tests, then used strangler approach replacing ____ piece by piece while shipping features. Result: change time ____, bugs ____. Lesson: refactor where pain and change frequency meet, prove value incrementally." (বাংলা মানে: পুরনো code পুরো না বদলে ব্যথার জায়গা থেকে টুকরো টুকরো করে বদলালাম, কাজও চললো।)

**Trap:** "I rewrote everything in [new framework] because old code was bad." Interviewers hear risk + ego.

---

## Part 23: Cross-scenario drills (do these out loud, timed)

> 🇧🇩 **সহজ বাংলায়:** উত্তর না দেখে ২ মিনিটে মুখে বলো। আটকে গেলে সেই scenario-টাই আবার পড়ো, পুরো file না।


Try each in 2 minutes before reading the answer skeleton.

### Drill 1

> 🇧🇩 **সহজ বাংলায়:** Deploy-এর পরপরই ধীর হলে প্রথম সন্দেহ deploy-এর দিকেই যায়।

**Q:** API p95 jumps right after deploy, error rate normal. First three checks?
**Answer skeleton:** Confirm scope/timestamp correlation → rollback/flag decision if severe → break latency into DB/app/external via traces; check slow queries + new code path; verify after mitigation.

### Drill 2

> 🇧🇩 **সহজ বাংলায়:** একটা আসন, দুজন ক্রেতা, আটকানোর ব্যবস্থা দুই স্তরে রাখো।

**Q:** Two users, one seat left, both booked. Name two independent protections.
**Answer skeleton:** Atomic conditional update or row lock in transaction; plus DB constraint (check/exclusion/unique). Bonus: idempotency key + concurrency test.

### Drill 3

> 🇧🇩 **সহজ বাংলায়:** একই খবর দুইবার এলে দ্বিতীয়বার যেন আবার টাকা না কাটে।

**Q:** Payment webhook arrives twice. What must your handler do?
**Answer skeleton:** Verify signature → record event/txn ID with unique constraint → if already processed, return 200 without re-applying → guarded state transition → reconciliation job catches leftovers.

### Drill 4

> 🇧🇩 **সহজ বাংলায়:** Worker বাড়ালেই সব সমাধান হয় না, database সেই চাপ নিতে পারবে কিনা দেখো।

**Q:** Queue grows 1,000/hour, workers healthy. Is scaling workers always the answer?
**Answer skeleton:** No: check arrival vs completion math, job duration change, poison/retry storm, DB bottleneck, priority mix. Scale only if jobs are parallel-safe/idempotent and downstream (DB/provider) can take load.

### Drill 5

> 🇧🇩 **সহজ বাংলায়:** Cache হঠাৎ খালি হলে database-এর উপর ঝাঁপ পড়ে, পুরনোটা দেখিয়ে সময় কেনো।

**Q:** Cache hit rate falls from 95% to 40%, DB CPU 100%. Danger + first mitigation?
**Answer skeleton:** Stampede risk; serve stale/extend TTL, single-flight rebuild, rate-limit hot endpoint; never flush all cache. Then jitter + stale-while-revalidate.

### Drill 6

> 🇧🇩 **সহজ বাংলায়:** কাস্টমার বিপদে, কারণ অজানা, তখন আগের version-এ ফেরাই ঠিক সিদ্ধান্ত।

**Q:** Manager says fix forward, users are down, fix unknown. Your response?
**Answer skeleton:** Recommend rollback with impact data; users first; debug offline with preserved logs; if overruled, record decision, timebox fix attempt with rollback ready.

### Drill 7

> 🇧🇩 **সহজ বাংলায়:** অন্য tenant-এর data একবার দেখা গেলেও সেটা নিরাপত্তার ঘটনা, ‘refresh-এ ঠিক হয়ে গেছে’ বলে এড়ানো যায় না।

**Q:** Tenant A saw Tenant B data once, "probably fixed by refresh". Acceptable?
**Answer skeleton:** No. Security incident: disable path, preserve logs, scope access exactly, central tenant enforcement/RLS, cross-tenant tests, honest disclosure process.

### Drill 8

> 🇧🇩 **সহজ বাংলায়:** প্রতি সপ্তাহে restart লাগলে leak আছেই, restart শুধু সময় কেনে।

**Q:** Memory grows 100MB/day, restart weekly "solves" it. Senior response?
**Answer skeleton:** Restart is mitigation, not fix. Heap snapshots, find unbounded growth, bound caches/cleanup, soak test, growth-rate alert.

### Drill 9

> 🇧🇩 **সহজ বাংলায়:** বড় কাজ যোগ, সময় একই, প্রথম বাক্যেই হিসাব দেখানোর কথা বলো, চুপচাপ হ্যাঁ বোলো না।

**Q:** Client adds big feature, same deadline. Your exact first sentence?
**Answer skeleton:** "I understand the need; let me assess impact on scope/time/cost and bring options by ____." Then written change agreement. Never silent yes.

### Drill 10

> 🇧🇩 **সহজ বাংলায়:** নিজের ভুলের গল্পে প্রথম বাক্যেই দায় নাও, তারপর ঠিক করার ব্যবস্থা বলো।

**Q:** You caused prod outage. Interviewer: "Tell me about a failure." Structure?
**Answer skeleton:** Own it in sentence one → impact honestly → mitigation speed → root cause → systemic prevention → what changed in your habits. No blame, no minimizing.

### Drill 11: Rapid-fire one-liners (answer in one sentence each)

> 🇧🇩 **সহজ বাংলায়:** প্রতিটার উত্তর এক বাক্যে মুখে বলো, এগুলোই interview-তে ফাঁদ হিসেবে আসে।

1. Average latency vs p95? → Average hides slowest users; p95 shows real pain.
2. Bigger DB connection pool always better? → No; can overload DB; fix slow queries first.
3. UUID prevents IDOR? → No; authorization check does.
4. Retry every failed payment automatically? → Only idempotent/safe operations, with backoff + limits.
5. Backup exists, are you safe? → Only if restore is tested.
6. Restart fixes memory leak? → Mitigates; leak remains.
7. More indexes always faster? → Reads faster, writes/disk cost; prove with EXPLAIN.
8. Rollback undoes bad data? → No; data repair is separate.
9. Cache everything? → Stale data + invalidation complexity; cache with purpose/TTL.
10. Rewrite legacy from scratch? → Last resort; strangler incremental usually wins.

---

## Part 24: Common traps that fail senior interviews

> 🇧🇩 **সহজ বাংলায়:** এই ভুলগুলো জ্ঞানের অভাবে হয় না, হয় তাড়াহুড়ো আর আন্দাজে কথা বলায়। প্রতিটা উত্তরে ক্রম, মাপ, আর আবার যাতে না হয় সেই ব্যবস্থা থাকলেই এই ফাঁদ এড়ানো যায়।


- Jumping to solution before confirming scope/impact/what changed.
- "I'd check logs" with no order, no metrics, no mitigation, no prevention. Vague = junior signal.
- Inventing metrics/users/revenue. One caught invention kills trust in everything else.
- Blaming client/PM/junior/team in every story.
- No verification step: "I fixed it" without "metrics returned to ____ and I watched ____".
- No prevention: same incident can recur tomorrow.
- Over-engineering first answer: Kafka/microservices/sharding before index/cache/pagination.
- Ignoring money/data safety while optimizing speed.
- Saying "we" for all actions when asked what *you* did; or "I" for team work. Be exact.
- Hiding a bug you caused. Ownership is the senior signal.

---

## Exit checklist: tick only when you can say it without reading

> 🇧🇩 **সহজ বাংলায়:** নোট না দেখে প্রতিটা scenario ৬০ সেকেন্ডে বলতে পারলে এই file শেষ। নিজের আসল সংখ্যা যেখানে নাই, সেখানে ফাঁকা রাখো, বানিও না।


- [ ] I can recite the incident order: Confirm → Mitigate → Communicate → Diagnose → Fix → Verify → Prevent.
- [ ] I can explain p95, idempotency, race condition, transaction, cache stampede, DLQ, circuit breaker, RLS, IDOR, expand-contract in simple words.
- [ ] Slow API: I break latency into app/DB/external before guessing.
- [ ] Slow SQL: EXPLAIN ANALYZE, index design, index-killing patterns, concurrent index creation.
- [ ] Oversell/double booking: atomic update / row lock / DB constraint + concurrency test.
- [ ] Double payment: idempotency key, unique constraints, webhook dedupe, reconciliation.
- [ ] Tenant leak + IDOR: central scoping, RLS, cross-tenant/cross-user tests, disclosure honesty.
- [ ] Memory leak: heap snapshot method, unbounded cache, soak test, growth alert.
- [ ] Queue backlog: arrival vs completion math, priority queues, DLQ, backoff.
- [ ] Cache stampede: single-flight, stale-while-revalidate, TTL jitter.
- [ ] Bad deploy: rollback-first rule, canary/flags, backward-compatible migrations.
- [ ] DB down / disk full / third-party down: runbook, failover, tested restore, timeouts + circuit breaker + fallback.
- [ ] Traffic spike: bottleneck order, CDN/cache, scale stateless tier, rate-limit, graceful degradation.
- [ ] N+1: eager loading/join/batch + query-count test.
- [ ] Migration failure: stop, assess counts, batched idempotent backfill, expand-contract.
- [ ] People scenarios: requirement change options, early deadline warning, disagreement with data, owning my bug, incremental refactor case.
- [ ] I have filled every `____` I plan to say with a real, defensible number: or I say the range and how I measured it.
- [ ] I recorded myself telling 5 scenarios in 60 seconds each and listened back.

---

⬅ [README](../README.md) · [Visual poster](../visuals/real-world-scenarios.md) · [Glossary](../glossary-bangla.md) · 🏠 Emergency Room · ⬅ Prev: [AI / LLM](ai-llm.md) · Next: [Behavioral & HR](behavioral-hr.md) ➡
