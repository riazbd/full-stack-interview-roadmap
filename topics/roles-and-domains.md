# Roles and Domains: The Gap Fill (Missing + Shallow, Made Deep)

⬅ [README](../README.md) · [Gap audit](../GAP-AUDIT.md) · [Visual poster](../visuals/roles-and-domains.md) · [Audio script](../audio/scripts/roles-and-domains.md) · Related: [Software Engineering](software-engineering.md) · [Any Stack](any-stack.md) · [DevOps](devops-production.md) · [Behavioral & HR](behavioral-hr.md)

> Why this file exists: an independent audit (GAP-AUDIT.md) rated 61 roles/domains: 16 deep, 28 shallow, 17 missing. This file fills every missing/shallow item with practisable Q&A. Already-deep items are cross-referenced, not duplicated: caching/queues/payments/realtime/observability/incident (system-design-scenarios, devops-production, real-world-scenarios), refactoring/legacy (software-engineering Part 9), English phrases (extras/english-phrases-bangla), FDE (forward-deployed-engineer), DevOps (devops-production), ML/AI systems (ai-llm; classic ML training honestly remains thinner, named not hidden).

> Honesty rules: no invented metrics, no invented salary numbers, no borrowed titles. Where you have not held a role, the lines below say so and offer nearest-scope evidence. Visa/privacy content is process literacy, not legal advice.

## How to use / কীভাবে পড়বে

প্রতিটা প্রশ্নে আগে বাংলা বোঝো, তারপর **Interview line** জোরে বলো, শেষে **Trap** চেনো। এক বসায় সব না: দিনে একটা section, মুখে বলে।

- A. Roles that were missing or one table row
- B. Networking, OS, distributed — the squeezed 160 lines, expanded
- C. Data, search, geo, media, i18n
- D. Quality, product, craft
- E. Trust, career market, global

## A. Roles that were missing or one table row

### Q: Staff engineer: what changes from senior?

> 🇧🇩 **সহজ বাংলায়:** Senior একটা system-এর মালিক, staff একাধিক দলের সমস্যার মালিক। Code কমে না, প্রভাবের এলাকা বাড়ে।

**What / How (ki/kivabe):** Scope: multiple teams/org. Work: technical strategy, unblocking, ADRs others follow, killing duplicated work, sponsoring seniors.

**In the room (kivabe bolbe):** Ask: which teams depend on your decision, what did you stop or merge, where is the written strategy. Bring one cross-team story with a measurable before/after you actually measured.

**Real-world scenario:** A tenant-isolation flaw in one service: staff answer fixes the pattern org-wide (shared library + lint rule + migration plan), not just the one endpoint.

**Interview line:** "Senior owns a system; staff owns a problem across teams, and proves it with decisions other teams adopted."

**Trap:** Claiming staff scope from years alone. Years are a weak proxy; blast radius is the evidence.

### Q: Principal engineer vs staff vs architect?

> 🇧🇩 **সহজ বাংলায়:** Principal মানে কোম্পানির বহু বছরের বাজি। Architect সীমানা আঁকে, principal কোন খেলায় নামবে সেটাও ঠিক করে।

**What / How (ki/kivabe):** Staff: org-wide technical direction. Principal: company-level, multi-year, market+tech bets, external credibility. Architect: cross-system boundaries and standards, sometimes without delivery ownership.

**In the room (kivabe bolbe):** In interview, name horizon (quarter/year/multi-year), who funded your bet, and what you said no to. If you have not held the title, say so and show nearest-scope evidence.

**Real-world scenario:** Choosing build-vs-buy for a core platform that locks the company for years is principal territory; choosing the queue inside it is senior/staff.

**Interview line:** "I have not held a principal title; my nearest evidence is owning X end to end, and here is the scope I am ready to grow into."

**Trap:** Title inflation. Honest nearest-scope evidence beats a borrowed title at the second question.

### Q: Solutions architect interview: what is tested?

> 🇧🇩 **সহজ বাংলায়:** Customer-এর সমস্যা শুনে সঠিক আকারের system আঁকা, খরচ আর ঝুঁকিসহ। শুধু diagram না, সিদ্ধান্তের কারণ।

**What / How (ki/kivabe):** Discovery, requirements (functional + NFR), reference architecture, build/buy, migration path, cost model, security/compliance, stakeholder trade-offs.

**In the room (kivabe bolbe):** Structure: clarify constraints, draw smallest architecture that meets NFRs, name failure modes, phase the migration, price the running cost qualitatively, list what you deliberately excluded.

**Real-world scenario:** Bank wants realtime fraud checks: architect answer covers latency budget, data residency, fallback when the model is down, and audit trail, not just Kafka boxes.

**Interview line:** "I architect from constraints: latency, data, compliance and cost first; the diagram is the last step, not the first."

**Trap:** Drawing every AWS service you know. Unjustified boxes read as sales, not architecture.

### Q: Solutions / sales engineer vs FDE vs support?

> 🇧🇩 **সহজ বাংলায়:** Solutions engineer বিক্রির আগে প্রমাণ করে, FDE বিক্রির পরে বানিয়ে দেয়, support ভাঙলে ঠিক করে।

**What / How (ki/kivabe):** SE: pre-sales demos, POCs, RFP answers, technical win. FDE: post-sale embedded build. Support: reactive diagnosis. Architect: design authority across deals.

**In the room (kivabe bolbe):** Show you can run a POC with success criteria agreed upfront, say 'our product cannot do that' honestly, and hand over cleanly to delivery.

**Real-world scenario:** A POC that 'works' on toy data but fails on customer volume loses the deal later and the trust forever; SE rigour is realistic data + agreed pass bar.

**Interview line:** "In pre-sales I prove fit with the customer's own data and an agreed success bar, and I name limits before they discover them."

**Trap:** Promising roadmap features as if shipped. One caught promise ends credibility.

### Q: SRE: SLO, error budget, toil. Defend them.

> 🇧🇩 **সহজ বাংলায়:** SRE মানে নির্ভরযোগ্যতাকে সংখ্যায় বাঁধা। Error budget শেষ হলে feature থামে, reliability-র কাজ আগে।

**What / How (ki/kivabe):** SLI (measured), SLO (target), SLA (contract). Error budget = allowed failure; burn-rate alerts. Toil = manual repetitive work to automate. Blameless postmortems.

**In the room (kivabe bolbe):** Pick SLIs users feel (success rate, p95 latency), set SLO from user need not vanity, alert on burn rate not every blip, spend budget consciously on releases.

**Real-world scenario:** 99.9% monthly SLO allows about 43 minutes of downtime; one bad deploy can spend it, so canary + rollback protect the budget.

**Interview line:** "I tie reliability to an error budget: when budget remains we ship, when it burns we fix reliability first."

**Trap:** Chasing 100% uptime. It is the wrong target and unaffordable; say why.

### Q: Platform engineer: internal developer platform?

> 🇧🇩 **সহজ বাংলায়:** Platform দল অন্য engineer-দের জন্য পাকা রাস্তা বানায়, যাতে প্রতিটা দল একই গর্তে না পড়ে।

**What / How (ki/kivabe):** Golden paths, templates, self-service environments, internal APIs, paved-road CI/CD/observability. Product mindset: developers are customers.

**In the room (kivabe bolbe):** Measure adoption and time-to-first-deploy, not platform features. Offer escape hatches; a platform that only forbids gets bypassed.

**Real-world scenario:** Ten teams hand-rolling Dockerfiles and pipelines: platform ships one template with logging, metrics and rollback built in.

**Interview line:** "A platform wins by adoption: golden paths that are easier than doing it yourself, with an escape hatch."

**Trap:** Building a platform nobody asked for. Interviewers probe customer discovery inside the company.

### Q: Data engineer interview core?

> 🇧🇩 **সহজ বাংলায়:** Data engineer মানে বিশ্বাসযোগ্য data pipeline: ঠিক সময়ে, ঠিক আকারে, ভুল ধরতে পারা।

**What / How (ki/kivabe):** Ingestion (batch/stream), modelling (star schema, medallion), ETL vs ELT, idempotency, late/out-of-order data, data quality contracts, lineage, cost.

**In the room (kivabe bolbe):** Design: source contracts, raw landing immutable, transforms idempotent and re-runnable, quality checks gate publish, backfill plan, freshness SLO.

**Real-world scenario:** Late-arriving orders must restate yesterday's revenue without double counting: partition by event date, dedupe on keys, re-run only affected partitions.

**Interview line:** "My pipelines are idempotent and re-runnable: same input, same output, and late data restates cleanly."

**Trap:** 'Just load it into the warehouse.' No contracts, no quality gate, no backfill story = junior answer.

### Q: Mobile engineer survival depth (Flutter/RN/native)?

> 🇧🇩 **সহজ বাংলায়:** Mobile মানে offline, ব্যাটারি, store review আর পুরনো version-এর user সামলানো। Web-এর নিয়ম এখানে চলে না।

**What / How (ki/kivabe):** Lifecycle, offline-first sync + conflict, push notifications, app store release trains, forced upgrade, crash reporting, performance on low-end devices, platform permissions.

**In the room (kivabe bolbe):** Answer with: local DB as source of truth offline, sync queue with idempotent ops, feature flags for staged rollout, versioned API because old apps live for months.

**Real-world scenario:** User books offline in a village, reconnects hours later: queued mutation replays safely, conflict shown honestly, no double booking.

**Interview line:** "On mobile I design offline-first, version the API for old installs, and stage releases behind flags."

**Trap:** Assuming users update immediately or are always online. Both assumptions fail in production.

### Q: QA / SDET: quality strategy, not test count?

> 🇧🇩 **সহজ বাংলায়:** QA মানে bug গোনা না, ঝুঁকি কোথায় সেটা আগে ধরা। SDET সেই কাজটা code দিয়ে করে।

**What / How (ki/kivabe):** Risk-based testing, test pyramid, exploratory testing, automation (Playwright), contract tests, test data, flake management, quality gates in CI.

**In the room (kivabe bolbe):** Prioritise by risk x change frequency, automate stable paths, explore new/risky areas by hand, quarantine flakes with owners and expiry, report escaped-defect themes.

**Real-world scenario:** Payments change weekly and money bugs are fatal: deepest automation there; a static marketing page gets smoke checks only.

**Interview line:** "I test by risk, not by coverage percentage: money and auth paths deepest, stable paths automated, new areas explored."

**Trap:** Promising 100% coverage or zero bugs. Both signal inexperience.

### Q: Security engineer role vs secure coding?

> 🇧🇩 **সহজ বাংলায়:** Secure code লেখা সবার কাজ; security engineer পুরো প্রতিষ্ঠানের হুমকির ছবিটা দেখে।

**What / How (ki/kivabe):** Threat modelling (STRIDE), IAM least privilege, vulnerability management, pen-test triage, incident forensics, compliance evidence, security reviews.

**In the room (kivabe bolbe):** Walk a threat model aloud: assets, entry points, trust boundaries, top threats, mitigations, residual risk you accept and why.

**Real-world scenario:** New file-upload feature: security review asks storage isolation, malware scan, signed URLs, tenant boundary, audit log, before launch.

**Interview line:** "I threat-model from assets and trust boundaries, then spend controls where blast radius is largest."

**Trap:** Listing OWASP from memory with no prioritisation. (Domain depth: api-auth-security.md.)

### Q: Tech lead interview: what breaks candidates?

> 🇧🇩 **সহজ বাংলায়:** Tech lead মানে দলের সিদ্ধান্ত আর গতি দুটোই তোমার ঘাড়ে, কিন্তু code-ও ছাড়তে পারো না পুরো।

**What / How (ki/kivabe):** Technical direction + delivery: planning, delegation, unblocking, code review culture, stakeholder updates, saying no with alternatives, mentoring.

**In the room (kivabe bolbe):** Show: how you split work, handle a slipping deadline (scope cut, not quality cut), resolve technical disagreement with a decision record, grow a junior.

**Real-world scenario:** Two seniors disagree on architecture: lead runs a time-boxed spike, decides with criteria written down, team commits.

**Interview line:** "As lead I own the decision and the deadline: criteria in writing, scope flexes before quality does."

**Trap:** 'I will do the hard parts myself.' That is a senior, not a lead; delegation evidence is the test.

### Q: Engineering manager loop (if you ever aim there)?

> 🇧🇩 **সহজ বাংলায়:** Manager-এর কাজ মানুষ আর delivery; code তার হাতিয়ার না, প্রসঙ্গ।

**What / How (ki/kivabe):** Hiring, 1:1s, performance, roadmap with PM, org health, incident accountability, upward communication.

**In the room (kivabe bolbe):** Even if not applying, answer 'your manager' questions well: what good 1:1s, feedback, and escalation look like from below.

**Real-world scenario:** A struggling engineer: EM answer is clear expectations, support, timeline, documentation, dignity, in that order.

**Interview line:** "I want a manager who gives clear expectations, fast feedback, and air cover with honest status upward."

**Trap:** Treating EM as 'senior who stopped coding'. Interviewers for senior roles also listen for how you work with management.

### Q: Product engineer: engineering with product sense?

> 🇧🇩 **সহজ বাংলায়:** Product engineer feature বানায় না শুধু, কোন feature বানানো উচিত সেটাতেও ভোট দেয় প্রমাণসহ।

**What / How (ki/kivabe):** User problem discovery, metrics, experiment mindset, scope slicing to smallest valuable release, talking to users/support, killing features.

**In the room (kivabe bolbe):** Frame every build: user, pain, metric that should move, smallest slice, how you will know it worked, what you will remove if it does not.

**Real-world scenario:** Instead of a full reporting suite, ship one export users begged support for, measure usage, then decide.

**Interview line:** "I start from the user's pain and the metric, ship the smallest slice that can move it, and measure before expanding."

**Trap:** Building the requested feature literally when the underlying pain is different.

### Q: Founding engineer at a startup: honest fit?

> 🇧🇩 **সহজ বাংলায়:** Founding engineer মানে অনিশ্চয়তায় সব কাজ: product, infra, support, hiring, সব।

**What / How (ki/kivabe):** Ambiguity tolerance, speed with reversible decisions, full-stack breadth, customer contact, equity risk, runway literacy, culture-setting.

**In the room (kivabe bolbe):** Ask runway, revenue stage, who sells, decision rights, equity terms in writing. Show breadth evidence and one thing you shipped alone end to end.

**Real-world scenario:** No QA, no DevOps, no PM: founding engineer ships, monitors, answers support, and writes the hiring bar for engineer two.

**Interview line:** "I am comfortable owning product, infra and support in one week, and I ask about runway and decision rights before joining."

**Trap:** Romanticising startups or ignoring equity/runway questions. Both read as naive.

### Q: Consultant / freelance practice: scoping and pricing?

> 🇧🇩 **সহজ বাংলায়:** Freelance মানে শুধু code বিক্রি না, ঝুঁকি আর প্রত্যাশা সামলানোও বিক্রি।

**What / How (ki/kivabe):** Discovery paid or bounded, SOW with exclusions, milestone payments, change requests priced, IP/ownership, support window, saying no.

**In the room (kivabe bolbe):** Never quote fixed price on undefined scope: paid discovery, then fixed slices. Written acceptance criteria per milestone. Deposit before work.

**Real-world scenario:** Client adds 'small' features weekly: change log prices each, timeline moves visibly, relationship stays clean.

**Interview line:** "I scope in writing with exclusions, price changes as they come, and tie payment to accepted milestones."

**Trap:** Hourly vagueness or fixed price on fog. (Staying/salary angle: bangladesh-interviewer.md.)

### Q: Support engineer: why strong engineers respect it?

> 🇧🇩 **সহজ বাংলায়:** Support হলো product-এর সত্যি শোনার প্রথম কান। ভালো support engineer bug-কে pattern বানিয়ে ফেরত পাঠায়।

**What / How (ki/kivabe):** Reproduction, logs/traces, escalation quality, knowledge base, SLA/triage, feeding product fixes, calm under angry users.

**In the room (kivabe bolbe):** Escalation packet: impact, scope, reproduction, logs, timeline, workaround. Track repeat tickets as product defects, not user errors.

**Real-world scenario:** Same password-reset ticket weekly: support data forces a product fix, ticket volume is the metric.

**Interview line:** "I treat repeat tickets as product bugs with data attached, and escalate with reproduction and impact, not screenshots alone."

**Trap:** Calling support 'not real engineering'. Senior interviewers notice contempt for users.

## B. Networking, OS, distributed — the squeezed 160 lines, expanded

### Q: TCP vs UDP: choose with reasons.

> 🇧🇩 **সহজ বাংলায়:** TCP মানে পৌঁছানোর নিশ্চয়তা আর ক্রম; UDP মানে গতি, নিজে সামলাও হারানো packet।

**What / How (ki/kivabe):** TCP: handshake, ACK/retransmit, ordering, congestion control, head-of-line blocking. UDP: datagrams, no delivery/order guarantee, low overhead.

**In the room (kivabe bolbe):** Payments/API/files: TCP. Voice/video/games/DNS: UDP with app-level recovery (jitter buffer, FEC, retries) because late data is useless data.

**Real-world scenario:** Voice call: a retransmitted audio packet arrives too late to play; dropping it and concealing the gap sounds better.

**Interview line:** "I choose TCP when correctness and order matter, UDP when freshness beats completeness, and I say what recovery I add on top."

**Trap:** 'UDP is faster' with no loss/ordering consequence. Name what you give up.

### Q: DNS deep enough for senior rooms.

> 🇧🇩 **সহজ বাংলায়:** DNS হলো internet-এর ফোনবুক, কিন্তু cache আর TTL-এর কারণে বদল ধীরে ছড়ায়।

**What / How (ki/kivabe):** Resolution chain (stub, recursive, root, TLD, authoritative), A/AAAA/CNAME/MX/TXT, TTL caching, propagation, DNSSEC idea, split-horizon.

**In the room (kivabe bolbe):** Debug: dig, check TTL before a migration (lower it days ahead), remember negative caching, CNAME cannot sit at zone apex (provider ALIAS/ANAME).

**Real-world scenario:** Moving servers without lowering TTL first: users keep hitting the old IP for hours; the fix was planned days earlier.

**Interview line:** "Before any DNS migration I lower TTL in advance and verify with dig from outside, not just my laptop."

**Trap:** 'DNS propagates in 24 hours' as magic. TTL is the mechanism; say so.

### Q: HTTP/2, HTTP/3, TLS handshake in one answer.

> 🇧🇩 **সহজ বাংলায়:** HTTP/2 এক connection-এ অনেক stream; HTTP/3 UDP-র উপর QUIC দিয়ে সেই সুবিধা আরও এগিয়ে নেয়।

**What / How (ki/kivabe):** HTTP/1.1: one request at a time per connection (pipelining mostly dead). HTTP/2: multiplexed streams, header compression, server push largely deprecated; TCP head-of-line blocking remains. HTTP/3: QUIC over UDP, per-stream loss recovery, 0/1-RTT. TLS 1.3: 1-RTT handshake, forward secrecy.

**In the room (kivabe bolbe):** Tie to practice: fewer connections, keep-alive, TLS session resumption, certificate automation, HSTS. Measure TTFB before blaming the app.

**Real-world scenario:** One lost packet on HTTP/2 stalls all streams on that TCP connection; QUIC isolates loss per stream, which is why mobile networks benefit.

**Interview line:** "HTTP/2 multiplexes over TCP, HTTP/3 moves to QUIC so one lost packet stalls one stream, and TLS 1.3 cuts the handshake to one round trip."

**Trap:** Claiming HTTP/2 is 'always faster'. On lossy networks and small payloads, gains vary; conditions matter.

### Q: WebSocket vs SSE vs polling vs gRPC?

> 🇧🇩 **সহজ বাংলায়:** Realtime মানেই WebSocket না। দিক আর ধরন বুঝে বেছে নাও।

**What / How (ki/kivabe):** Polling: simple, wasteful. SSE: server-to-client stream over HTTP, auto-reconnect, one direction. WebSocket: full duplex, stateful connections, scaling needs sticky/pub-sub fan-out. gRPC: typed contracts, streaming, internal services, browser needs grpc-web.

**In the room (kivabe bolbe):** Notifications: SSE often enough. Chat/collaboration: WebSocket + Redis pub/sub fan-out. Service-to-service: gRPC or REST by team/tooling. Always plan reconnect, heartbeat, backpressure.

**Real-world scenario:** 10k WebSocket connections on one box is a memory/file-descriptor and deploy-drain problem, not just a code problem.

**Interview line:** "I pick the weakest realtime tool that fits: SSE for one-way, WebSocket for duplex, gRPC for typed internal streaming."

**Trap:** WebSocket for everything, with no scaling/reconnect story. (Basics: any-stack Part 6.)

### Q: Process vs thread vs async task; memory layout.

> 🇧🇩 **সহজ বাংলায়:** Process আলাদা বাড়ি, thread এক বাড়ির ঘর। Async হলো অপেক্ষার সময় অন্য কাজ করা।

**What / How (ki/kivabe):** Process: own address space, isolation, IPC cost. Thread: shared memory, races, cheaper. Event loop/async: one thread, non-blocking I/O, CPU work blocks everything. Stack vs heap, virtual memory, page faults, OOM killer.

**In the room (kivabe bolbe):** Node: event loop + worker threads/pool for CPU. Race conditions need locks/atomics or message passing. Memory leak = retained references, watch heap snapshots.

**Real-world scenario:** One synchronous crypto/hash call on the event loop stalls every request; move CPU work off the loop.

**Interview line:** "Processes isolate, threads share and race, async hides I/O latency but not CPU cost; I place CPU work accordingly."

**Trap:** 'Async means parallel.' It does not; that sentence fails senior screens.

### Q: Scheduling and deadlock beyond SQL.

> 🇧🇩 **সহজ বাংলায়:** Deadlock মানে সবাই সবার জন্য অপেক্ষা, কেউ এগোয় না। শর্ত চারটা, একটা ভাঙলেই মুক্তি।

**What / How (ki/kivabe):** Deadlock conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Prevention: lock ordering, timeouts, try-lock. Scheduling: preemptive, priorities, starvation, context-switch cost, CPU vs I/O bound.

**In the room (kivabe bolbe):** In code: acquire locks in global order, keep critical sections small, timeout + retry with backoff, detect via thread dumps.

**Real-world scenario:** Two services updating rows in opposite order deadlock under load; consistent ordering plus transaction retry fixes it. (SQL angle: sql.md Part 9.)

**Interview line:** "I prevent deadlock by global lock ordering and timeouts, and I prove it with a load test, not hope."

**Trap:** Only knowing database deadlock. OS/app deadlock is the same four conditions.

### Q: CAP and PACELC without slogans.

> 🇧🇩 **সহজ বাংলায়:** Partition হলে হয় consistency ছাড়ো, নয় availability। Partition না থাকলেও latency বনাম consistency-র টান আছে।

**What / How (ki/kivabe):** CAP: during a network partition, choose consistency or availability. PACELC adds: else, latency vs consistency. Real systems tune per operation, not per logo.

**In the room (kivabe bolbe):** Payments/ledger: consistency first, reject or queue. Feeds/likes: availability first, reconcile later. Name the operation, then the choice.

**Real-world scenario:** Two data centres split: accepting bookings on both sides oversells; refusing bookings loses sales. The business picks, engineering implements.

**Interview line:** "CAP is a per-operation choice during partitions, and PACELC reminds me latency trades against consistency even on good days."

**Trap:** 'We are CA' or 'CAP means pick two of three always.' Both are wrong; partition tolerance is not optional in distributed systems.

### Q: Consensus: Raft and Paxos in plain words.

> 🇧🇩 **সহজ বাংলায়:** Consensus মানে অনেক machine মিলে একটা সত্যে রাজি হওয়া, কেউ মরলেও।

**What / How (ki/kivabe):** Leader election, log replication, majority quorum, terms/epochs, safety vs liveness. Raft: understandable leader-based log. Paxos: classic, harder, Multi-Paxos in practice. etcd/ZooKeeper/Kafka controllers use these ideas.

**In the room (kivabe bolbe):** Use managed consensus (etcd, Postgres, cloud DB) instead of hand-rolling. Quorum math: majority of N tolerates floor((N-1)/2) failures; even counts waste a node.

**Real-world scenario:** Three-node cluster loses one node and keeps writing; two-node cluster loses one and must stop to stay safe.

**Interview line:** "I rely on quorum consensus through proven systems, size clusters odd, and never hand-roll Paxos in production."

**Trap:** Claiming you would implement Raft from scratch for a product deadline.

### Q: Vector clocks, CRDTs, consistency models.

> 🇧🇩 **সহজ বাংলায়:** কোনটা আগে ঘটল, distributed system-এ ঘড়ি দিয়ে সবসময় বলা যায় না।

**What / How (ki/kivabe):** Strong/linearizable, sequential, causal, eventual consistency. Vector clocks track causality, detect concurrent writes. CRDTs merge without coordination (counters, sets, LWW registers with care). Read-your-writes, monotonic reads as session guarantees.

**In the room (kivabe bolbe):** Collaborative editing/offline sync: CRDT or OT. Inventory/money: strong consistency on the contended record. Caches/feeds: eventual with staleness budget.

**Real-world scenario:** Two offline edits to the same note merge via CRDT; two offline sales of the last seat cannot both win, so that path needs coordination.

**Interview line:** "I match consistency to the data: CRDTs for mergeable collaboration, strong consistency where double-spend is possible."

**Trap:** 'Eventual consistency' as an excuse with no conflict-resolution story.

### Q: Distributed failure habits: timeouts, retries, idempotency.

> 🇧🇩 **সহজ বাংলায়:** Network-এ 'fail করেছে' আর 'ধীরে চলছে' আলাদা করা যায় না। তাই timeout আর idempotency বাধ্যতামূলক।

**What / How (ki/kivabe):** Every call: timeout, bounded retries with backoff+jitter, circuit breaker, bulkhead, idempotency keys, outbox pattern for DB+message atomicity, saga for multi-service transactions.

**In the room (kivabe bolbe):** Retry only idempotent operations or with keys. Outbox: write event in same DB transaction, relay publishes. Saga: compensating actions, not distributed rollback magic.

**Real-world scenario:** Payment API times out after charging: retry with same idempotency key returns the original result instead of double charging. (Scenario depth: real-world-scenarios 4.)

**Interview line:** "I assume every remote call can time out after succeeding, so retries carry idempotency keys and events go through an outbox."

**Trap:** Retrying non-idempotent POSTs blindly, or two-phase commit across microservices as first answer.

## C. Data, search, geo, media, i18n

### Q: Warehouse vs lake vs lakehouse; ETL vs ELT.

> 🇧🇩 **সহজ বাংলায়:** Warehouse সাজানো প্রশ্নের উত্তর দেয়, lake কাঁচা data রাখে, lakehouse দুটোই এক ছাদে।

**What / How (ki/kivabe):** Warehouse: modelled, fast SQL analytics. Lake: cheap raw files. Lakehouse: table formats (Iceberg/Delta/Hudi) giving ACID + schema on lake storage. ETL transforms before load; ELT loads raw, transforms in warehouse (dbt).

**In the room (kivabe bolbe):** Choose by query pattern, data volume, team skill, cost. Model facts/dimensions for repeated business questions; keep raw for reprocessing.

**Real-world scenario:** Marketing asks new questions weekly: ELT with raw landing lets you remodel without re-ingesting from sources.

**Interview line:** "I land raw immutably, transform with tested models, and pick warehouse or lakehouse by query and cost pattern."

**Trap:** Tool-name answers (Spark! Airflow!) with no data contract, quality, or backfill story.

### Q: Kafka, Spark, Airflow: each in one breath.

> 🇧🇩 **সহজ বাংলায়:** Kafka ঘটনার লগ, Spark বড় হিসাবের ইঞ্জিন, Airflow কাজের সময়সূচি আর নির্ভরতা।

**What / How (ki/kivabe):** Kafka: partitioned append log, ordering per partition, consumer groups, retention/replay. Spark: distributed batch/stream compute. Airflow: DAG orchestration, scheduling, retries, backfills; not a compute engine.

**In the room (kivabe bolbe):** Streaming joins/state need care (late data, watermarks). Airflow tasks must be idempotent; scheduler is not your ETL logic's home.

**Real-world scenario:** Reprocessing last month after a bug: Kafka retention or raw lake replay + Airflow backfill of affected partitions only.

**Interview line:** "Kafka is the replayable log, Spark the compute, Airflow the orchestrator; I keep each job idempotent and backfillable."

**Trap:** Using Airflow as a data-processing engine or Kafka as a database without a serving layer.

### Q: Search/Elasticsearch relevance interview.

> 🇧🇩 **সহজ বাংলায়:** Search মানে শুধু LIKE query না; প্রাসঙ্গিকতা, গতি আর ভুল বানান সামলানো।

**What / How (ki/kivabe):** Inverted index, analyzers/tokenizers, BM25 relevance, filters vs queries, facets, synonyms, typo tolerance, sharding/replication, index lifecycle, sync from source DB (CDC/outbox).

**In the room (kivabe bolbe):** Keep source of truth in DB, index as derived view, rebuildable. Tune relevance with real queries and click data, not vibes. Bangla text needs analyzer thought (Unicode, stemming limits).

**Real-world scenario:** Product search returns exact-match junk above popular items: field boosts + popularity signal + filter separation fix ranking.

**Interview line:** "I treat the index as a rebuildable derived view and tune relevance against real user queries."

**Trap:** Elasticsearch as primary database, or dual-writing DB+index with no outbox/CDC and hoping.

### Q: Maps/geo: nearby, distance, routing basics.

> 🇧🇩 **সহজ বাংলায়:** Geo মানে পৃথিবীকে grid-এ ভাগ করে কাছের জিনিস দ্রুত খোঁজা।

**What / How (ki/kivabe):** Lat/lng, haversine distance, geohash/S2/H3 cells, PostGIS indexes (GiST), bounding-box prefilter then exact distance, geocoding quotas/caching, routing is a graph problem (Dijkstra/A*), tile serving.

**In the room (kivabe bolbe):** Nearby search: cell/bbox candidates from index, exact distance filter, sort, paginate. Cache geocoding, respect provider terms, store provider IDs not just strings.

**Real-world scenario:** 'Restaurants within 2 km' on a million rows: naive haversine on every row dies; spatial index + bbox survives.

**Interview line:** "I prefilter with a spatial index, refine with exact distance, and cache geocoding within provider terms."

**Trap:** Full-table distance scans, or storing only address text with no coordinates.

### Q: File/media pipeline: upload to playback.

> 🇧🇩 **সহজ বাংলায়:** বড় file মানে chunk, resume, virus scan, transcode, CDN, এই পুরো শৃঙ্খল।

**What / How (ki/kivabe):** Direct-to-object-storage presigned uploads, chunked/resumable (multipart), validation + malware scan, metadata extraction, image variants/transcoding queue, signed CDN URLs, lifecycle/retention, quota/abuse limits.

**In the room (kivabe bolbe):** Never proxy big uploads through app servers. Async processing with status states (uploaded, processing, ready, failed), idempotent workers, poison-file handling.

**Real-world scenario:** User uploads 500 MB video on weak network: resumable chunks survive drops, transcode ladder builds async, playback from CDN.

**Interview line:** "Uploads go direct to object storage with presigned URLs; processing is async, idempotent, and status is visible to the user."

**Trap:** Accepting uploads into app memory/disk, trusting file extensions, no scan, no size/type limits.

### Q: i18n/l10n: Bangla + English product reality.

> 🇧🇩 **সহজ বাংলায়:** i18n মানে পরে অনুবাদ জোড়া না, শুরু থেকে ভাষা, তারিখ, সংখ্যা আলাদা রাখা।

**What / How (ki/kivabe):** Externalised strings, pluralisation rules, ICU message format, RTL layout, locale date/number/currency formatting, Unicode normalisation, font coverage, translation workflow, locale-aware sorting/search.

**In the room (kivabe bolbe):** Never concatenate sentence fragments. Store timestamps UTC, format per locale. Test with long German/Bangla strings and RTL early. Currency is amount + code, never float.

**Real-world scenario:** '1 items' and broken Bangla conjuncts in PDF: plural rules + proper font shaping are product bugs, not cosmetics.

**Interview line:** "I externalise strings with ICU plurals, format dates and money per locale, and test Bangla rendering early."

**Trap:** Hard-coded strings, string concatenation for sentences, float money, server-timezone dates.

## D. Quality, product, craft

### Q: Testing deep: strategy beyond pyramid picture.

> 🇧🇩 **সহজ বাংলায়:** Pyramid ছবি মুখস্থ না; কোন ঝুঁকি কোন test ধরবে সেটাই strategy।

**What / How (ki/kivabe):** Unit (logic), integration (DB/API boundaries), contract (consumer-driven), e2e (critical journeys only), property-based, snapshot with care, load, chaos, mutation testing idea, test data factories.

**In the room (kivabe bolbe):** Put tests where failure is expensive and change is frequent. Mock at boundaries you own not; prefer fakes/testcontainers for DB. Flaky test = bug with owner.

**Real-world scenario:** Checkout e2e is flaky and ignored, so a real payment break ships: quarantine, fix root cause, keep e2e count small and sacred.

**Interview line:** "I place tests by risk and change rate, keep e2e for critical journeys, and treat flakes as bugs. (Base: software-engineering Part 6.)"

**Trap:** Chasing coverage % while money paths have no integration test.

### Q: Accessibility (WCAG) senior basics.

> 🇧🇩 **সহজ বাংলায়:** Accessibility মানে সবাই ব্যবহার করতে পারা; keyboard আর screen reader দিয়েই ধরা পড়ে বেশিরভাগ ভুল।

**What / How (ki/kivabe):** Semantic HTML first, labels, focus order/visible focus, keyboard traps in modals, contrast ratios, alt text purpose, ARIA only when native falls short, reduced motion, form error association.

**In the room (kivabe bolbe):** Test: keyboard-only pass, screen reader pass on critical flow, automated axe in CI as floor not ceiling. WCAG AA is the usual target; say level honestly.

**Real-world scenario:** Modal that traps keyboard users or a div-button screen readers cannot see: both fail real users and audits.

**Interview line:** "Semantic HTML first, visible focus, keyboard-complete flows, ARIA as last resort, tested with keyboard and screen reader."

**Trap:** ARIA sprinkled on divs, or 'accessibility later' with no plan.

### Q: Web performance / Core Web Vitals workflow.

> 🇧🇩 **সহজ বাংলায়:** গতি মানে অনুভূতি: LCP, INP, CLS তিনটাই আলাদা রোগ, আলাদা ওষুধ।

**What / How (ki/kivabe):** LCP (largest paint), INP (interaction latency), CLS (layout shift). Field data (CrUX/RUM) over lab only. Budgets in CI. Image/font/JS discipline, code splitting, caching headers, server TTFB.

**In the room (kivabe bolbe):** Diagnose per metric: LCP hero image/font/TTFB; INP long tasks/hydration; CLS unsized media/ads/fonts. Fix biggest field segment first (often low-end Android).

**Real-world scenario:** Lab score green, real users on cheap phones suffer INP from hydration: field data tells the truth lab hides.

**Interview line:** "I manage performance with field data and budgets, fixing LCP, INP and CLS by their separate causes. (Q base: react-nextjs Part 6.)"

**Trap:** Quoting Lighthouse score as user experience.

### Q: Cost engineering / FinOps interview.

> 🇧🇩 **সহজ বাংলায়:** Cloud bill মানে engineering সিদ্ধান্তের দাম। Unit cost না জানলে scale মানেই লোকসান।

**What / How (ki/kivabe):** Unit economics (cost per request/user/order), right-sizing, autoscaling, storage tiers/lifecycle, egress traps, reserved vs on-demand, idle resource hunting, cost alerts per team/tag.

**In the room (kivabe bolbe):** Tag everything, dashboard cost per feature, review top line items monthly, design cache/CDN/queue choices with cost in the trade-off table.

**Real-world scenario:** Chatty service pair across regions burns egress; co-locating or caching cuts bill more than any instance resize.

**Interview line:** "I track cost per unit of value, tag by owner, and put price inside architecture trade-offs. (Base: devops Parts 13/19.)"

**Trap:** 'Cloud is cheap' or optimising pennies while egress/idle burns the budget.

### Q: Design patterns: choose, do not recite.

> 🇧🇩 **সহজ বাংলায়:** Pattern মানে নাম মুখস্থ না; সমস্যার আকার দেখে হাতিয়ার বাছা।

**What / How (ki/kivabe):** Creational/structural/behavioural families; in practice: Strategy, Factory, Adapter, Decorator, Observer/pub-sub, Repository, Unit of Work, Saga, Outbox, Circuit Breaker, CQRS with caution.

**In the room (kivabe bolbe):** Name problem first, pattern second, cost third (indirection, learning curve). Rule of three before abstracting. Patterns in frameworks you already use (middleware=chain, hooks=observer-ish).

**Real-world scenario:** Five payment gateways with if-else sprawl: Strategy + adapter per gateway, one interface, testable fakes.

**Interview line:** "I reach for a pattern when the problem repeats, name its cost, and delete abstractions that stop paying rent. (Base: dsa-oop-cs Part 4.)"

**Trap:** Pattern bingo in design rounds; every box a pattern, no problem stated.

### Q: Code review as leadership.

> 🇧🇩 **সহজ বাংলায়:** Review মানে ভুল ধরা শুধু না, দলের মান আর গতি দুটোই গড়া।

**What / How (ki/kivabe):** Small PRs, fast first response, review the risk not the style (automate style), questions over commands, approve with nits labelled, block only on correctness/security/data loss, praise specifically.

**In the room (kivabe bolbe):** Author side: self-review, context + screenshots + test evidence, split refactors from behaviour change. Reviewer side: SLA, batch comments, take big disagreements offline to a call.

**Real-world scenario:** A 2,000-line PR sits 4 days, then rubber-stamped: process failure, not reviewer failure.

**Interview line:** "I keep PRs small, automate style, block only on real risk, and answer reviews fast."

**Trap:** Nitpicking formatting while missing the tenant-isolation hole.

### Q: Estimation without lying.

> 🇧🇩 **সহজ বাংলায়:** Estimate মানে প্রতিশ্রুতি না; অনিশ্চয়তাসহ হিসাব, range দিয়ে বলা।

**What / How (ki/kivabe):** Break down, reference past similar work, range + confidence, separate estimate from commitment, track actuals, negotiate scope/date/resources triangle, buffer for integration/review/deploy.

**In the room (kivabe bolbe):** Say: likely range, what could blow it up, what scope cut buys the date. Update early when facts change; silent slips destroy trust.

**Real-world scenario:** 'Two days' becomes two weeks because payment sandbox access was never checked: unknowns list is part of the estimate.

**Interview line:** "I estimate in ranges with named unknowns, and trade scope openly when the date is fixed."

**Trap:** Single-number estimates under pressure, then heroic overtime as the plan.

### Q: Product sense round: improve this product.

> 🇧🇩 **সহজ বাংলায়:** Product sense মানে user, সমস্যা, metric, ছোট সমাধান, এই ক্রমে ভাবা।

**What / How (ki/kivabe):** Segment users, find pain frequency/severity, define success metric + guardrail, generate options, slice MVP, risks/assumptions, how you validate.

**In the room (kivabe bolbe):** Structure aloud: who, pain, evidence, metric, options, pick smallest test, measure, iterate or kill. Ask clarifying questions before solutions.

**Real-world scenario:** Improve a booking app: segment (guest vs owner), pain (trust? price? availability accuracy?), metric (completed bookings), guardrail (cancellations).

**Interview line:** "I start with a user segment and a measurable pain, then slice the smallest change that can move the metric."

**Trap:** Feature list with no user, no metric, no validation.

### Q: Metrics/analytics: North Star, funnels, cohorts.

> 🇧🇩 **সহজ বাংলায়:** Metric মানে সংখ্যা না, সিদ্ধান্ত বদলানোর যন্ত্র।

**What / How (ki/kivabe):** North Star + input metrics, funnel conversion, retention cohorts, activation, event schema/taxonomy, instrumentation quality, vanity vs actionable, guardrail metrics.

**In the room (kivabe bolbe):** Define events before building (name, properties, owner), validate in staging, dashboard the decision not everything, segment before concluding.

**Real-world scenario:** Signups up, activation down: funnel + cohort shows new channel brings low-intent users; budget decision changes.

**Interview line:** "I instrument events with a schema, read funnels and cohorts together, and tie each metric to a decision."

**Trap:** Vanity totals (total users) with no cohort or guardrail.

### Q: A/B testing and experiment statistics.

> 🇧🇩 **সহজ বাংলায়:** A/B test মানে দুই দল, একটা বদল, আগে ঠিক করা সাফল্যের মাপ।

**What / How (ki/kivabe):** Hypothesis, primary metric, randomisation unit, sample size/power, duration (full week cycles), peeking problem, significance vs practical effect, guardrails, segment analysis with care.

**In the room (kivabe bolbe):** Pre-register metric and stopping rule. Underpowered tests waste weeks. Novelty/primacy effects. Ship decision includes cost of complexity.

**Real-world scenario:** Button colour 'wins' at day 2, reverses by day 10: peeking + novelty, not a real effect.

**Interview line:** "I predefine the metric, power and duration, and I do not peek my way to a false win."

**Trap:** Declaring victory on p-hacked segments or two days of data.

### Q: Growth engineering basics.

> 🇧🇩 **সহজ বাংলায়:** Growth মানে loop: user আসে, মূল্য পায়, আরও user আনে বা ফিরে আসে।

**What / How (ki/kivabe):** Acquisition channels, activation, retention, referral loops, SEO/content, onboarding friction, viral coefficient honesty, growth vs spam ethics.

**In the room (kivabe bolbe):** Find the leakiest funnel stage first; retention before acquisition (leaky bucket). Instrument, experiment small, respect user trust and platform rules.

**Real-world scenario:** Doubling ad spend while week-2 retention is near zero: growth answer fixes activation/retention first.

**Interview line:** "I fix retention and activation before buying acquisition, and I grow with loops users would thank us for."

**Trap:** Growth hacks that burn trust or violate platform policy.

## E. Trust, career market, global

### Q: Privacy/GDPR/compliance design.

> 🇧🇩 **সহজ বাংলায়:** Privacy মানে আইনি কাগজ না শুধু; data কম রাখা, উদ্দেশ্য পরিষ্কার, মুছতে পারা।

**What / How (ki/kivabe):** Lawful basis/consent, data minimisation, purpose limitation, retention + deletion, subject access/erasure, DPA/subprocessors, breach notification duties, encryption, audit logs, regional residency.

**In the room (kivabe bolbe):** Design: collect less, TTLs, delete workflows across DB/backups/indexes, consent records, role-based access + audit. Not legal advice; involve counsel for real compliance.

**Real-world scenario:** User deletion request: rows, files, search index, analytics, backups policy, all must have an answer, not just users table.

**Interview line:** "I minimise collection, set retention, and design deletion across every store before launch. I am not a lawyer and I say so."

**Trap:** 'We encrypt, so we are GDPR compliant.' Encryption is one control among many.

### Q: Open source as career evidence.

> 🇧🇩 **সহজ বাংলায়:** Open source মানে শুধু star না; অন্যের code-এ ভদ্রভাবে কাজ করার প্রমাণ।

**What / How (ki/kivabe):** Pick projects you use, start with docs/tests/small fixes, read CONTRIBUTING, issue-first for features, maintain your own small tool with README/tests/CI, licence awareness (MIT/Apache/GPL).

**In the room (kivabe bolbe):** Quality over count: merged PRs with discussion show collaboration. Maintaining one useful thing beats ten abandoned repos.

**Real-world scenario:** A merged fix with tests in a library you use daily tells a hiring manager more than a tutorial clone.

**Interview line:** "I contribute where I am a real user, start small, and maintain one thing properly rather than many abandoned repos."

**Trap:** Fake contribution graphs, spam PRs, licence-blind copying.

### Q: Portfolio/GitHub that survives scrutiny.

> 🇧🇩 **সহজ বাংলায়:** Portfolio মানে সাজানো মিথ্যা না; যাচাই করা যায় এমন প্রমাণের সারি।

**What / How (ki/kivabe):** Pin few strong repos: README with problem/architecture/run instructions, tests, CI badge honesty, screenshots/demo, commit history that looks human, profile README with stack + contact.

**In the room (kivabe bolbe):** Each project: what, why, your role, hard part, how to run. Remove tutorial clones or label them learning. No secrets, no client code, no invented users.

**Real-world scenario:** Interviewer opens repo, README cannot run it: credibility dies before code is read.

**Interview line:** "My pinned repos run from the README, show tests and decisions, and state my role honestly. (Checklist: beyond-technical section 11.)"

**Trap:** Twenty pinned clones, dead demos, invented metrics in READMEs.

### Q: Personal branding without cringe.

> 🇧🇩 **সহজ বাংলায়:** Branding মানে নিজের ঢোল না; কাজের প্রমাণ নিয়মিত, ভদ্রভাবে, একই জায়গায়।

**What / How (ki/kivabe):** Pick one channel, teach what you built/learned, case-study posts (problem, decision, result you measured), consistency over virality, dignity rules: no begging, no employer-bashing, no fake expertise.

**In the room (kivabe bolbe):** Repurpose real work: design decision, bug postmortem, small tool. Engage genuinely. Profile states role, stack, location, contact clearly.

**Real-world scenario:** A monthly honest build-log compounds; a viral hot-take brings the wrong audience and mockery risk.

**Interview line:** "I publish measured case studies from real work, consistently, and let evidence carry the brand."

**Trap:** Engagement bait, invented numbers, copying others' content.

### Q: Referrals and people-networking.

> 🇧🇩 **সহজ বাংলায়:** Referral মানে পরিচিতের সুনাম ধার নেওয়া; তাই চাওয়ার আগে প্রমাণ দিতে হয়।

**What / How (ki/kivabe):** Warm paths: ex-colleagues, community, open source, meetups. Ask with specifics: role link, why fit, one-line proof, easy forwardable blurb. Thank + update regardless of outcome.

**In the room (kivabe bolbe):** Never mass-spam strangers for referrals. Give first: review, help, share useful things. Keep a simple tracker of conversations.

**Real-world scenario:** A forwardable 4-line blurb gets sent; a vague 'any job?' message gets ignored.

**Interview line:** "I ask for referrals with a specific role, a forwardable proof blurb, and I report back either way."

**Trap:** Asking strangers to vouch for work they have never seen.

### Q: Recruiter screen: the hidden gate.

> 🇧🇩 **সহজ বাংলায়:** Recruiter screen-এ tech গভীরতা না, fit, salary band, timeline, work authorisation যাচাই হয়।

**What / How (ki/kivabe):** Prepare: 60-second pitch, why this company, level/scope evidence, salary range research, notice period, location/remote, authorisation honesty, questions about process/team.

**In the room (kivabe bolbe):** Do not negotiate hard here; establish band fit. Get process, timeline, interviewers, and what success looks like. Send thank-you + links same day.

**Real-world scenario:** Pitching deep architecture to a recruiter while dodging salary band: both sides waste the loop.

**Interview line:** "In recruiter screens I confirm fit, band and timeline clearly, and save depth for the technical rounds."

**Trap:** Lying about authorisation, notice, or current compensation. It surfaces later and kills offers.

### Q: Global negotiation: total comp, equity, currency.

> 🇧🇩 **সহজ বাংলায়:** Global offer মানে শুধু বেতন না; equity, bonus, currency, tax, contractor বনাম employee।

**What / How (ki/kivabe):** Base, bonus, equity (options vs RSU, vesting, cliff, strike, dilution), benefits, PTO, contractor vs EOR employment, payment currency/method, tax residency basics, review cycles.

**In the room (kivabe bolbe):** Compare total comp over vesting horizon, value illiquid equity cautiously, get everything in writing, negotiate with market data + competing process, never ultimatum you will not keep.

**Real-world scenario:** High base as contractor with no benefits/tax handling can net less than lower employee offer via EOR.

**Interview line:** "I compare total compensation in writing, value private equity cautiously, and confirm employment type and payment route. (Dhaka base: behavioral-hr Part 2.)"

**Trap:** Quoting a number before understanding level, band, and employment type.

### Q: Visa/relocation literacy.

> 🇧🇩 **সহজ বাংলায়:** Visa মানে কোম্পানির sponsorship ক্ষমতা আর তোমার কাগজ, দুটোই আগে যাচাই।

**What / How (ki/kivabe):** Sponsorship willingness, work-authorisation lines in postings, relocation package (flights, housing, shipping, visa fees), timelines, dependent rules, remote-from-Bangladesh alternative (EOR/contractor).

**In the room (kivabe bolbe):** Ask early and politely; verify on official posting/HR, not forums. Never misstate status. Have documents organised. This is process literacy, not immigration advice.

**Real-world scenario:** Offer collapses at month two because sponsorship was assumed, never confirmed in writing.

**Interview line:** "I confirm sponsorship and relocation terms in writing early, and I keep a remote alternative explicit."

**Trap:** Assuming sponsorship, or hiding constraints until offer stage.

### Q: Remote async communication craft.

> 🇧🇩 **সহজ বাংলায়:** Remote মানে শুধু Zoom না; লেখা update-ই তোমার উপস্থিতি।

**What / How (ki/kivabe):** Written status (done/next/blocked), RFC/design docs, decision logs, async standups, overlap hours discipline, meeting notes with owners/dates, over-communicate context, response-time norms.

**In the room (kivabe bolbe):** Write so a teammate in another timezone can act without you. Record demos. Escalate blockers early in writing, not at deadline.

**Real-world scenario:** A decision made in a call nobody documented gets relitigated for weeks; decision log ends it.

**Interview line:** "I write updates a teammate can act on while I sleep, and I log decisions with reasons."

**Trap:** Being 'online' all day but leaving no written trace of work or decisions.

### Q: Presentation/demo craft for engineers.

> 🇧🇩 **সহজ বাংলায়:** Demo মানে feature দেখানো না; সমস্যা থেকে ফল পর্যন্ত গল্প, ব্যর্থতার backup সহ।

**What / How (ki/kivabe):** Audience first, one message, problem-demo-result structure, live-demo risk (seed data, backup recording/screenshots, offline plan), timing, Q&A handling, slides as support not script.

**In the room (kivabe bolbe):** Rehearse aloud timed. Start with user pain, show smallest path to value, end with metric/next step. Prepare for the demo gods: local copy, recorded fallback.

**Real-world scenario:** Live demo dies on venue Wi-Fi; presenter with local seed + recording keeps the room.

**Interview line:** "I demo problem to result on seeded data, timed, with a recorded fallback ready."

**Trap:** Reading slides, feature tours with no story, no backup plan.

### Q: On-call health and incident command (deepening).

> 🇧🇩 **সহজ বাংলায়:** On-call মানে শুধু রাতে ওঠা না; rotation, compensation, alert-এর মান, সবই system।

**What / How (ki/kivabe):** Rotation fairness, follow-the-sun where possible, alert quality (actionable, burn-rate), runbooks, incident commander roles, comms cadence, postmortem actions tracked to done, on-call pay/time-off honesty.

**In the room (kivabe bolbe):** Ask in interviews: rotation size, pages per week honestly, alert tuning ownership, postmortem culture. Protect sleep; heroics are a process bug.

**Real-world scenario:** One person paged nightly for a month quits; the incident was staffing, not technology. (Response base: devops Part 8.)

**Interview line:** "I judge on-call by page quality and rotation fairness, and I fix alerts that cry wolf."

**Trap:** Romanticising heroics or accepting unlimited unpaid on-call silently.

## F. Role selection: which chair fits your evidence (audit structural gap)

> 🇧🇩 **সহজ বাংলায়:** সব role-এ apply করা মানে কোনোটাতেই গভীর না। প্রমাণ যেখানে শক্ত, সেখানে আগে যাও; পাশের role-এর প্রশ্ন সামলাতে শেখো।

| Role | তোমার প্রমাণের শক্তি (সৎ) | আগে যা প্রমাণ করতে হবে | Apply করবে? |
|---|---|---|---|
| Senior full-stack | সবচেয়ে শক্ত: end-to-end build, schema, API, UI, deploy | System design গভীরতা, metrics সততা | হ্যাঁ, মূল লক্ষ্য |
| Backend-leaning senior | শক্ত: API, DB, queues, auth | একটা stack-এ গভীর internals | হ্যাঁ |
| AI/LLM engineer | শক্ত: RAG, agents, voice pipeline, evals | Classic ML সীমা সৎভাবে বলা | হ্যাঁ, LLM-systems পদে |
| FDE | মাঝারি-শক্ত: client-facing independent কাজ | Discovery/demo/customer case অনুশীলন | হ্যাঁ, বেছে বেছে |
| Solutions engineer/architect | মাঝারি: design + ব্যাখ্যা | POC, cost model, stakeholder গল্প | বেছে বেছে |
| Product engineer | মাঝারি: ownership, user-ঘেঁষা build | Metrics/experiment ভাষা (এই ফাইল) | হ্যাঁ |
| Founding engineer | মাঝারি: একা end-to-end | Runway/equity যাচাই, breadth প্রমাণ | শর্ত যাচাই করে |
| Consultant/freelance | শক্ত অভিজ্ঞতা | SOW/pricing শৃঙ্খলা | পাশাপাশি |
| Platform/DevOps/SRE | মাঝারি: production চালানো | K8s/IaC/SLO গভীরতা (devops ফাইল) | adjacent হিসেবে |
| Data engineer | দুর্বল-মাঝারি: SQL শক্ত, pipeline পাতলা | ETL/warehouse অনুশীলন | এখনই মূল লক্ষ্য না |
| Mobile/QA/security specialist | দুর্বল specialist প্রমাণ | Specialist portfolio | মূল লক্ষ্য না, adjacent প্রশ্ন সামলাও |
| Staff/principal/EM | Title প্রমাণ নেই | Scope প্রমাণ জমানো | এখন দাবি না, দিক হিসেবে রাখো |
| Support engineer | সম্ভব, কিন্তু পিছনের ধাপ হতে পারে | Triage/escalation গল্প | শুধু সচেতন পছন্দ হলে |

**Adjacent-role defence rule:** Senior interview-এ পাশের চেয়ারের প্রশ্ন আসবেই: SRE (SLO), product (metric), data (pipeline), security (threat model), QA (test strategy). প্রতিটার জন্য এই ফাইলের একটা করে Interview line মুখস্থ থাকলেই ঘর সামলানো যায়। গভীর specialist সাজবে না; "working knowledge, এই সীমা" বলাটাই senior আচরণ।

**30-60-90 by role type (interview-এ জিজ্ঞেস করলে):**
- Product/full-stack: 30 দিন system + user বোঝা, ছোট ship; 60 দিন একটা feature মালিকানা metricsসহ; 90 দিন একটা উন্নতি যার ফল মাপা যায়।
- FDE/solutions: 30 দিন customer workflow + data; 60 দিন প্রথম production slice; 90 দিন outcome report + product feedback।
- Platform/SRE: 30 দিন incident/alert মানচিত্র; 60 দিন সবচেয়ে বড় toil/alert noise কমানো; 90 দিন SLO + golden path একটা।
- Founding: 30 দিন ship + support শোনা; 60 দিন hiring bar + process হালকা; 90 দিন roadmap প্রমাণসহ।

### Q: Classic ML (training, features) — honest boundary for an LLM-systems engineer?

> 🇧🇩 **সহজ বাংলায়:** LLM system বানানো আর model train করা এক কাজ না। সীমাটা নিজে বললে বিশ্বাস বাড়ে।

**What / How (ki/kivabe):** Classic ML: problem framing, data leakage, train/validation/test splits, features, baselines, precision/recall trade-offs, drift, serving. LLM systems: RAG, agents, evals, latency/cost, guardrails (ai-llm.md গভীর).
**In the room (kivabe bolbe):** State your lane, show ML literacy (leakage, baseline, metric choice), offer nearest evidence (evals, embeddings, data pipelines), name what you would hire/partner for.
**Real-world scenario:** Fraud model interview: leakage from future data inflates offline score, production collapses; naming leakage earns more than naming algorithms.
**Interview line:** "My depth is LLM systems in production; my ML literacy covers leakage, baselines and metric choice, and I partner for model training depth."
**Trap:** Claiming ML-engineer depth from API calls. The second question (leakage? baseline? drift?) exposes it.

### Q: Embedded / game / other specialist roles asked in passing?

> 🇧🇩 **সহজ বাংলায়:** সব specialist হওয়া যায় না। মানচিত্র জানো, নিজের জায়গা পরিষ্কার বলো।

**What / How (ki/kivabe):** Embedded: firmware, RTOS, deterministic timing, tiny memory. Game: engine loops, rendering, physics, netcode. Graphics, compiler, kernel: deep specialist ladders of their own.
**In the room (kivabe bolbe):** One honest sentence of map knowledge, then return to your depth. Curiosity yes, costume no.
**Real-world scenario:** Asked about game netcode in a backend loop: rollback vs lockstep in one line, then your realtime sync experience, honestly bounded.
**Interview line:** "That is a specialist ladder I respect and have not climbed; here is the adjacent depth I do bring."
**Trap:** Improvising specialist depth. Interviewers from that world detect it in one follow-up.

## Cross-reference map: already deep, do not re-read here

- Caching, queues/event-driven, search basics, realtime transports: any-stack Parts 4/6/7 + system-design-scenarios Part 2.
- Payments, double-entry, money schema: schema-design Part 4/5 + real-world-scenarios Scenario 4.
- Observability, incident response, cost basics: devops-production Parts 7/8/13/18/19.
- Refactoring/legacy, testing base, estimation base, code-review base: software-engineering Parts 6/7/9.
- English phrases, presentation-adjacent speaking: extras/english-phrases-bangla + extras/beyond-technical section 1.
- FDE full loop: forward-deployed-engineer.md. Dhaka personal/tricky room: bangladesh-interviewer.md. Salary Dhaka+remote: behavioral-hr Part 2.
- Mobile/framework breadth, Kafka/RabbitMQ, gRPC/WebSocket basics: any-stack Parts 5/6/7.
- Security domain depth: api-auth-security.md. AI/LLM systems: ai-llm.md.

## Drills (aloud, timed)

1. Role ladder: senior vs staff vs principal in 90 seconds, with your honest nearest-scope evidence.
2. Pick two adjacent roles (SRE + product engineer) and defend a design from each chair, 3 minutes each.
3. CAP/PACELC on bookings vs likes: per-operation choice, 2 minutes, no slogans.
4. Data pipeline design: late data, backfill, quality gate, freshness SLO, 5 minutes on paper.
5. Product sense: improve one app you use, segment-metric-slice-measure, 5 minutes aloud.
6. Recruiter screen role-play: pitch, band, timeline, authorisation, 60 seconds each answer.
7. Demo drill: problem to result in 3 minutes on seeded data, with fallback stated.
8. Negotiation: total-comp comparison table from two imaginary offers, equity valued cautiously, aloud.

## Exit checklist (say each out loud without notes)

- [ ] Staff/principal scope by blast radius, honest title position
- [ ] Solutions architect/engineer, FDE, support: who does what, when
- [ ] SRE error budget, platform golden paths, data-engineer idempotent pipelines
- [ ] Mobile offline-first, QA risk-based, security threat modelling, tech-lead decisions
- [ ] EM/product/founding/consultant/support role realities and questions to ask
- [ ] TCP/UDP, DNS TTL, HTTP/2 vs HTTP/3 + TLS 1.3, WS vs SSE vs gRPC
- [ ] Process/thread/async, deadlock four conditions, scheduling basics
- [ ] CAP/PACELC, Raft/Paxos quorum, vector clocks/CRDT, consistency models
- [ ] Timeouts/retries/idempotency/outbox/saga habits
- [ ] Warehouse/lakehouse, Kafka/Spark/Airflow roles, search relevance, geo index, media pipeline, i18n
- [ ] Testing strategy, accessibility, Core Web Vitals workflow, cost per unit
- [ ] Patterns by problem, review leadership, estimation ranges
- [ ] Product sense, metrics/cohorts, A/B power/peeking, growth loops
- [ ] Privacy/GDPR design, open source, portfolio, branding, referrals
- [ ] Recruiter screen, global total comp, visa/relocation, async writing, demo craft, on-call health

## G. Worked example: one design, five chairs (adjacent-role defence drill)

Scenario: multi-tenant booking SaaS, payments, realtime availability, Bangla + English users, small team, cloud budget tight. Same system, five interview chairs. Practise switching chairs without changing facts.

**Senior full-stack chair:** schema (tenants, resources, bookings, payments, ledger), idempotent booking + payment endpoints, tenant isolation in every query, availability read model, tests on money + isolation paths, deploy with migration safety.
🔵 "I own the slice end to end: schema, API, UI, tests, deploy, and the alert when payments fail."

**SRE chair:** SLO on booking success and payment callback processing, error budget, burn-rate alerts, runbook for payment-provider outage, queue backlog dashboard, restore drill.
🔵 "Booking success is the SLI users feel; when its budget burns, reliability work jumps the queue."

**Product chair:** segment (guest vs owner), pain (double booking fear, payment trust), metric (completed bookings), guardrail (cancellations/refunds), smallest slice (accurate availability + honest payment status).
🔵 "I would ship trustworthy availability and payment status before any growth feature, and measure completed bookings."

**Data chair:** event schema (booking_created, payment_succeeded), raw landing, daily revenue model with late-payment restatement, quality checks (no negative revenue, tenant totals reconcile with ledger).
🔵 "Revenue restates cleanly when payments arrive late, and totals reconcile to the ledger or the pipeline fails loudly."

**Security/privacy chair:** threat model (tenant leak, IDOR, payment webhook forgery), signed webhooks, least-privilege DB user, audit log, retention + deletion across DB/files/index, consent records.
🔵 "Tenant isolation and webhook authenticity are my top threats; controls sit where blast radius is largest."

**Cost chair:** cost per completed booking, egress and idle review, cache availability reads, queue smoothing instead of oversized always-on capacity.
🔵 "I track cost per completed booking, so scale decisions carry a price tag."

Trap across all chairs: changing facts per chair, inventing users/revenue, or claiming the product launched/sold when it did not. Same truth, different lens. That is the whole skill.

## H. Glossary additions for this file (Bangla one-liners)

- **Blast radius:** একটা সিদ্ধান্ত/ভুল কতদূর পর্যন্ত ক্ষতি ছড়ায়।
- **Error budget:** SLO অনুযায়ী অনুমোদিত ব্যর্থতার পরিমাণ; শেষ হলে reliability আগে।
- **Golden path:** Platform-এর পাকা রাস্তা, যেটা ধরলে সব নিয়ম এমনিতেই মানা হয়।
- **Idempotent:** একই কাজ বারবার চালালেও ফল একবারের সমান।
- **Quorum:** Consensus-এ রাজি হতে লাগা সংখ্যাগরিষ্ঠ অংশ।
- **CRDT:** Coordination ছাড়া merge করা যায় এমন data structure।
- **Outbox:** DB transaction-এর ভেতরেই event লিখে পরে publish করার নিরাপদ পথ।
- **Lakehouse:** Lake storage-এর উপর warehouse-এর মতো ACID table।
- **BM25:** Search relevance-এর প্রচলিত ranking হিসাব।
- **Geohash:** পৃথিবীকে অক্ষর-কোডের grid cell-এ ভাগ করা।
- **ICU message format:** Plural/genderসহ অনুবাদের মানসম্মত ছাঁচ।
- **WCAG:** Accessibility-র আন্তর্জাতিক মানদণ্ড; AA প্রচলিত লক্ষ্য।
- **North Star metric:** Product-এর মূল মূল্য বোঝানো একটা প্রধান সংখ্যা।
- **Cohort:** একই সময়ে শুরু করা user দল, retention মাপতে লাগে।
- **Peeking:** A/B test মাঝপথে বারবার দেখে ভুল জয় ঘোষণা করা।
- **DPA:** Data processing agreement, vendor-এর সঙ্গে privacy চুক্তি।
- **EOR:** Employer of record, অন্য দেশে আইনিভাবে নিয়োগ দেওয়ার মাধ্যম।
- **RFC:** প্রস্তাব লিখে মতামত নেওয়ার async নথি।
- **Runbook:** Incident-এ ধাপে ধাপে করণীয় লেখা নির্দেশিকা।
- **Forwardable blurb:** Referral-এর জন্য অন্যের হাতে তুলে দেওয়ার মতো ছোট প্রমাণ-লেখা।
