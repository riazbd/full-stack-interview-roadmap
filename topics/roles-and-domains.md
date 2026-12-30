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
- F. Role selection
- Parts 1 to 16. One part for each position: frontend, mobile, DevOps and SRE, data engineer, data analyst, ML, QA, security, forward deployed, lead and manager, product, bank and government IT, UI/UX design, embedded, games, support. Each starts with the usual rounds, then what is asked now.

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

## Part 1: Frontend engineer

### Q: What rounds does a frontend interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** সাধারণত চারটা জিনিস দেখে: ছোট একটা widget নিজে বানানো, React কতটা বোঝো, একটা UI-র পুরো নকশা, আর AI-র লেখা UI যাচাই করতে পারো কি না।

**What / How (ki/kivabe):** Expect a recruiter call, one **machine coding** round (build a small widget such as an autocomplete in 60 to 90 minutes), React and JavaScript questions, a **frontend system design** round, and a talk about your past work. Rounds differ by company, so ask the recruiter for the list and ask in writing whether AI tools are allowed in each round.

**Real-world scenario:** You are asked to build a star rating. The interviewer looks at the state you chose, the keyboard, and what happens on an error. The colours matter least.

**Interview line:** "Before I start, may I confirm two things: which rounds allow AI tools, and whether you want plain JavaScript or React?" (বাংলা মানে: কোন round-এ AI চলবে আর কোন জিনিস দিয়ে লিখব, আগেই জেনে নিই।)

**Trap:** Practising only algorithm puzzles. A frontend loop usually gives more weight to building a working widget.

### Q: An AI tool wrote this component. How do you review it?

> 🇧🇩 **সহজ বাংলায়:** AI-র লেখা UI দেখতে সুন্দর হয়, তাই চোখ ঠকে। Mouse সরিয়ে রেখে keyboard দিয়ে চালাও, internet ধীর করো, খালি list আর error দেখাও। বেশির ভাগ ফাঁক এখানেই বের হয়।

**What / How (ki/kivabe):** Check in this order. (1) **State:** is the same fact stored twice? (2) **Four screens:** loading, empty, error and full. (3) **Keyboard:** can I reach and close everything with Tab, Enter and Escape? (4) **Semantics:** a real `button` and `label`, not a `div` with a click. (5) **Server or client:** did it add `"use client"` to a whole page for one button? (6) **Data:** does raw HTML from a user get printed? Then read the package list for anything new.

**Real-world scenario:** A generated modal looks perfect. With the keyboard, focus stays behind it and Escape does nothing. Replacing the `div` with the native `dialog` element and `showModal()` fixes both.

**Interview line:** "I do not start with how it looks. I check state, the empty and error screens, the keyboard, and what became client code, and only then the style." (বাংলা মানে: চেহারা সবার শেষে; আগে state, খালি আর error, keyboard, আর কতটা code browser-এ গেল।)

**Trap:** "It works on my screen, so I approved it." You tested one path with a mouse and a fast network.

### Q: Build an autocomplete. What do interviewers really check?

> 🇧🇩 **সহজ বাংলায়:** User "ca" লিখে তারপর "cat" লিখল। "ca"-র উত্তর যদি পরে আসে, ভুল list দেখাবে। এই একটা bug ধরতে পারলেই তুমি বাকিদের থেকে আলাদা।

**What / How (ki/kivabe):** Say the plan first: input state, a short wait before asking (**debounce**), the request, the list, the keyboard. Then the main trap: answers can arrive **out of order**. Cancel the old request with `AbortController`, or ignore any answer that is not for the current text. After that: loading, empty, error, arrow keys, Enter, Escape, and a small cache for repeated words.

**Real-world scenario:** On slow mobile data the answer for "ca" takes 2 seconds and the one for "cat" takes 1. Without cancelling, the list for "ca" replaces the right one.

**Interview line:** "Responses can arrive out of order, so I abort the old request on every new keystroke and render only the answer for the current query." (বাংলা মানে: উত্তর উল্টো ক্রমে আসতে পারে, তাই পুরোনো request বাতিল করি।)

**Trap:** Saying debounce solves it. Debounce only sends fewer requests; two slow ones can still cross.

### Q: A click feels slow. How do you find and fix it?

> 🇧🇩 **সহজ বাংলায়:** Click করার পর screen বদলাতে যত সময় লাগে, সেটাই INP। 200 millisecond-এর নিচে ভালো। Browser একজন কর্মী: সে লম্বা একটা কাজে ব্যস্ত থাকলে তোমার click দাঁড়িয়ে থাকে।

**What / How (ki/kivabe):** **INP** (Interaction to Next Paint) measures how long the page takes to show a change after a tap or a key press. Good is 200 ms or less for 75% of visits. Steps: look at real user data, record the slow click in the browser's Performance panel, find the long task. Fixes: show feedback first and do heavy work after, split long work, render fewer items (show 30 rows, not 3,000), move calculation to a worker, remove scripts nobody uses.

**Real-world scenario:** A filter button redraws 3,000 products and takes 700 ms. The button now changes at once, and only the visible rows are drawn. The click feels instant.

**Interview line:** "I measure INP on real users first, find the long task behind that click, give feedback immediately, and move or split the heavy work." (বাংলা মানে: আগে আসল user-এর সংখ্যা, তারপর যে কাজটা আটকে রাখছে সেটা সরাই বা ভাগ করি।)

**Trap:** Adding `useMemo` everywhere. Measure first; most slow clicks come from drawing too much.

### Q: Frontend system design: how do you structure the answer?

> 🇧🇩 **সহজ বাংলায়:** Backend-এর মতো server আঁকা নয়। বলো: কোন screen, কী data, state কোথায় থাকবে, page কোথায় তৈরি হবে, ধীর net-এ কী দেখাবে।

**What / How (ki/kivabe):** Go in this order: (1) requirements and devices, (2) screens split into components, (3) the **API contract** and the shape of the data, (4) state: what is server data, what is URL, what is local, (5) rendering: static, server or client for each part, (6) loading, errors, offline and retries, (7) performance and accessibility, (8) one deep part they choose. For a chat with AI, add streaming text, a stop button and what happens when the stream breaks.

**Real-world scenario:** "Design a news feed": pages by cursor, not by number, because new posts arrive while the user scrolls. Page numbers would show some posts twice.

**Interview line:** "I start from the user and the screen, agree on the API contract, decide where each piece of state lives, then cover the slow network and the failure cases." (বাংলা মানে: user আর screen থেকে শুরু, তারপর API, state, আর net খারাপ হলে কী হবে।)

**Trap:** Drawing load balancers and databases. This round is about the browser side.

## Part 2: Mobile app engineer

### Q: What rounds does a mobile interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** ছোট একটা app বা screen বানাতে দেয়, তারপর জিজ্ঞেস করে net না থাকলে কী হবে, আর app store-এ version ছাড়া নিয়ে। নিজের publish করা app থাকলে সেটা নিয়েই অর্ধেক কথা হয়।

**What / How (ki/kivabe):** Common parts: a coding task (one screen with a list, an API and an error state), questions on your platform (Flutter, React Native, Kotlin or Swift), a **mobile system design** round (offline, sync, images, push), and a talk about an app you shipped. Bring one app and know its crash rate, its size and its worst bug from real numbers.

**Real-world scenario:** "Show me an app you published." You open it on your phone, turn on flight mode, and show that it still works. That answers three questions at once.

**Interview line:** "I can walk you through an app I shipped: what works offline, how I release it, and the hardest crash I fixed." (বাংলা মানে: নিজের publish করা app ধরে offline, release আর crash-এর কথা বলব।)

**Trap:** Bringing only tutorial apps that were never on a real user's phone.

### Q: Flutter, React Native or native: how do you choose?

> 🇧🇩 **সহজ বাংলায়:** Flutter আর React Native: এক code-এ দুই phone। Native: দুইবার লেখা, কিন্তু phone-এর ভেতরের সব জিনিসে পুরো হাত। কোনটা সেরা নয়, এই app-এর জন্য কোনটা ঠিক।

**What / How (ki/kivabe):** **Flutter** draws its own UI, so it looks the same everywhere. **React Native** uses the platform's own views and fits a team that already knows React. **Native** (Kotlin, Swift) gets new platform features first and suits heavy camera, Bluetooth, background or widget work. Decide by four things: team skills, how much deep device access, how the UI should feel, and who will maintain it in 3 years. Both cross-platform tools still need some native code.

**Real-world scenario:** A shop app with 5 developers who know React: React Native. A fitness app that reads a watch all day in the background: native for that part.

**Interview line:** "I choose by team, device access and maintenance. For a business app one codebase usually wins; for deep background or hardware work I go native." (বাংলা মানে: team, phone-এর কোন অংশ লাগবে আর কে দেখাশোনা করবে, এই তিনটা দেখে ঠিক করি।)

**Trap:** "Flutter is the best." It sounds like a fan, not an engineer. Name one case where you would not use it.

### Q: Design an app that works without internet.

> 🇧🇩 **সহজ বাংলায়:** App আগে নিজের phone-এর database-এ লেখে, তারপর net এলে server-কে জানায়। User কখনো গোল চাকা দেখে বসে থাকে না।

**What / How (ki/kivabe):** This is **offline-first**. (1) The screen reads only from the local database. (2) A change is saved locally together with a row in an **outbox** (a list of things to send). (3) When the network returns, the app sends the outbox in order, with retries that wait longer each time. (4) Each change has its own id made on the phone, so sending it twice does the work once. (5) Then it fetches what changed on the server since the last sync. (6) Show honest status: saved on this phone, sent, failed.

**Real-world scenario:** A delivery person marks a parcel delivered in a lift with no signal. The app shows "saved, will send". Two minutes later it goes out, once, even though the app tried three times.

**Interview line:** "The local database is the source of truth for the screen. Changes go through an outbox with unique ids, so retries are safe." (বাংলা মানে: screen দেখে phone-এর database; বদলগুলো একটা লাইনে থাকে, দুবার পাঠালেও কাজ একবার।)

**Trap:** Only caching the last API answer. That lets people read offline, but their changes are lost.

### Q: Two phones changed the same record offline. Who wins?

> 🇧🇩 **সহজ বাংলায়:** "শেষে যে লিখল সে জিতবে" সহজ, কিন্তু কারো লেখা চুপচাপ মুছে যায়। টাকা, stock বা booking হলে server ঠিক করবে, আর user-কে জানাতে হবে।

**What / How (ki/kivabe):** Name the choices. **Last write wins** is fine for a profile photo. **Merge by field** keeps both when one changed the phone number and the other the address. **Server rejects** the older version (HTTP 409 with a version number) and the app shows both to the user, which fits prices and bookings. For things you count, send the action ("minus 1"), not the final number. Pick one rule per kind of data.

**Real-world scenario:** Two sellers each sell the last shirt offline. Each phone sends "sold 1". The server accepts the first, rejects the second, and the second seller sees a clear message.

**Interview line:** "I choose the conflict rule per kind of data: last write for harmless fields, field merge for profiles, and server decision with a visible message for money and stock." (বাংলা মানে: সব জায়গায় এক নিয়ম নয়; টাকা আর stock-এ server ঠিক করবে, user জানবে।)

**Trap:** Trusting the phone's clock to decide who was last. Phone clocks are often wrong.

### Q: You released a version with a crash. What now?

> 🇧🇩 **সহজ বাংলায়:** Web-এর মতো এক মিনিটে ফেরত নেওয়া যায় না। User-এর phone-এ app বসে গেছে। তাই আগে 1% মানুষকে দাও, আর নতুন জিনিসের জন্য দূর থেকে বন্ধ করার সুইচ রাখো।

**What / How (ki/kivabe):** Before release: a **staged rollout** (a small share of users first), crash reports, and a **feature flag** for anything risky. When it breaks: stop the rollout, switch the flag off, fix, and send a new version for review. You cannot pull a version back from phones that already have it. Keep the API working for old versions, because some people update months later, and have a "please update" screen for the day an old version must stop.

**Real-world scenario:** At 5% rollout the crash rate jumps on Android 12 phones. The rollout stops, the flag turns the new camera off, and 95% of users never see the bug.

**Interview line:** "I cannot roll back a phone, so I limit the damage before release: staged rollout, crash alerts and a remote switch for risky features." (বাংলা মানে: phone থেকে ফেরত নেওয়া যায় না, তাই আগে অল্প মানুষকে দিই আর বন্ধ করার সুইচ রাখি।)

**Trap:** "I would just roll back." It shows you have not shipped an app.

### Q: A long list stutters while scrolling. Where do you look?

> 🇧🇩 **সহজ বাংলায়:** Screen মসৃণ দেখাতে প্রতি ছবির জন্য সময় মাত্র 16 millisecond। এর মধ্যে বড় ছবি খোলা বা ভারী হিসাব করলে আটকে আটকে চলে।

**What / How (ki/kivabe):** At 60 frames a second, each frame has about 16 ms; at 120, about 8 ms. Test a **release build on a cheap phone**, not a debug build on a new one. Usual causes: all rows are built instead of only the visible ones, images are much larger than their box, each row does heavy work while drawing, or one small change redraws the whole screen. Fix with a lazy list, small images with a cache, work moved off the main thread, and state kept low in the tree.

**Real-world scenario:** A product list loads 4,000-pixel photos into 80-pixel squares. Asking the server for small pictures removes the stutter and saves the user's data.

**Interview line:** "I profile a release build on a low-end phone, then check four things: lazy rows, image size, work on the main thread, and needless rebuilds." (বাংলা মানে: সস্তা phone-এ মাপি; তারপর list, ছবি, ভারী কাজ আর অকারণে আবার আঁকা দেখি।)

**Trap:** Judging speed from a debug build or an emulator. Both are slower in ways your users never see.

### Q: Where do you keep the login token on a phone?

> 🇧🇩 **সহজ বাংলায়:** Token হলো বাসার চাবি। সাধারণ file-এ রাখলে যে phone-টা খুলতে পারে সে চাবি পেয়ে যায়। Phone-এর নিজের তালাবদ্ধ বাক্স আছে, ওখানে রাখো।

**What / How (ki/kivabe):** Use the system's protected storage: **Keychain** on iOS, a key in the **Android Keystore** on Android (most Flutter and React Native apps use a secure-storage package on top of these). Keep the access token short-lived, refresh it, and let the server cancel a session. Never put a secret API key inside the app: anyone can unpack the app and read it. AI provider keys stay on your server too.

**Real-world scenario:** A developer puts an AI provider key in the app "for the demo". Someone extracts it and runs up the bill. The call should go through your backend with the user's login and a limit.

**Interview line:** "Tokens go into Keychain or Keystore, they are short-lived, and no provider secret ever ships inside the app." (বাংলা মানে: token phone-এর সুরক্ষিত জায়গায়, আর কোনো গোপন key app-এর ভেতরে নয়।)

**Trap:** "It is compiled, so nobody can see the key." An app file can be opened like a zip.

### Q: Run AI on the phone or on the server?

> 🇧🇩 **সহজ বাংলায়:** Phone-এ চালালে net লাগে না, তথ্য বাইরে যায় না, কিন্তু ছোট model আর ব্যাটারি খরচ। Server-এ বড় model, কিন্তু net, টাকা আর অপেক্ষা।

**What / How (ki/kivabe):** **On the phone:** private, works offline, no cost per call, but the model is small, the app or download gets bigger, and old phones are slow. **On the server:** the strongest models and one place to update, but every call costs money and needs a network. A common design is mixed: small jobs on the phone (scan text, sort photos, suggest a reply), hard jobs on the server, and a normal path when neither is available.

**Real-world scenario:** A receipt app reads the text on the phone, so the photo never leaves it. Only the text goes to the server, which sorts the items into groups.

**Interview line:** "Private, small and frequent jobs run on the device; hard ones go to the server; and the feature still works in a simple way when AI is not available." (বাংলা মানে: ছোট আর ব্যক্তিগত কাজ phone-এ, কঠিনটা server-এ, আর AI না থাকলেও app চলে।)

**Trap:** Planning for the newest phone only. Ask which phones your users really have.

## Part 3: DevOps, SRE, platform engineer

### Q: What rounds does a DevOps or SRE interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** একটা ভাঙা system দিয়ে বলে "ঠিক করো", আর দেখে তুমি কোন ক্রমে খোঁজো। সাথে নিজের দেখা সবচেয়ে বড় দুর্ঘটনার গল্প।

**What / How (ki/kivabe):** Common parts: Linux and network basics, a **troubleshooting** round (a broken pod, a slow site, a full disk), a live Terraform or Kubernetes task, a design round (deploy, monitoring, scaling, cost), and one incident story. Think aloud in the troubleshooting round: what you see, what you guess, which command tests the guess.

**Real-world scenario:** "The site is slow." A weak answer starts with a fix. A strong one asks: since when, for whom, and what changed last.

**Interview line:** "I will say my guess, the command that tests it, and what result would prove me wrong." (বাংলা মানে: অনুমান বলি, কোন command-এ যাচাই হবে বলি, তারপর দেখি।)

**Trap:** Listing 20 tools from the CV. One tool explained deeply is worth more.

### Q: A pod is in CrashLoopBackOff. Walk me through it.

> 🇧🇩 **সহজ বাংলায়:** Container চালু হয়, মরে যায়, Kubernetes আবার চালায়, আবার মরে। আগের মৃত container-এর log পড়ো, ওখানেই কারণ লেখা থাকে।

**What / How (ki/kivabe):** Go in order. (1) `kubectl describe pod` for the events and the exit code. (2) `kubectl logs --previous` for the log of the one that died. (3) Read the exit code: 137 is a hard kill (SIGKILL), often from the memory limit, so check that the reason says `OOMKilled`; 1 is usually the app's own error. (4) Check what changed: image, config, secret. (5) Check the **liveness probe**: a slow start can be killed before it is ready. (6) If users are hurt, roll back first and study later.

**Real-world scenario:** The app needs 40 seconds to start, but the probe kills it after 30. The logs look clean. A startup probe fixes it.

**Interview line:** "I read the events and the previous container's logs, check the exit code, then the last change and the probes. If users are affected, I roll back first." (বাংলা মানে: আগের container-এর log আর exit code দেখি; user কষ্টে থাকলে আগে rollback।)

**Trap:** Deleting the pod and hoping. It comes back with the same problem and you lost the evidence.

### Q: What is GitOps, in plain words?

> 🇧🇩 **সহজ বাংলায়:** Server কেমন থাকবে সেটা Git-এ লেখা থাকে। একটা পাহারাদার সারাক্ষণ মেলায়: Git আর আসল server এক কি না। না মিললে ঠিক করে দেয়।

**What / How (ki/kivabe):** The wanted state is in Git. An agent inside the cluster (**Argo CD** or **Flux**) pulls it and keeps the cluster the same. Gains: every change is a reviewed pull request, history is a list of who changed what, rollback is a Git revert, and nobody needs cluster passwords on a laptop. Secrets do not go into Git as plain text; keep them encrypted or in a secret store and put only a reference in Git.

**Real-world scenario:** At night someone changes the replica count by hand. The agent sees the drift, puts it back, and the morning team finds the reason in Git instead of guessing.

**Interview line:** "Git holds the desired state and an agent in the cluster keeps pulling it, so a change is a pull request and a rollback is a revert." (বাংলা মানে: Git-এ যা লেখা, cluster তাই থাকে; বদল মানে pull request।)

**Trap:** Calling any pipeline that runs `kubectl apply` GitOps. The point is the agent that keeps comparing.

### Q: AI wrote this Terraform change. How do you let it reach production?

> 🇧🇩 **সহজ বাংলায়:** AI infrastructure-এর code লিখতে পারে, কিন্তু "এই database মুছে নতুন বানাবে" কথাটা plan-এর ভেতরে ছোট অক্ষরে থাকে। Plan মানুষ পড়বে, আর AI-র হাতে production-এর চাবি থাকবে না।

**What / How (ki/kivabe):** Treat it like code from a new colleague. (1) The agent opens a pull request; it cannot apply. (2) The pipeline runs `terraform plan`, format and security checks, and **policy rules** such as no public storage. (3) A person reads the plan, first the lines that say destroy or replace. (4) Turn on delete protection for databases. (5) Apply to a test account, then to production from the pipeline only. (6) Watch the cost estimate.

**Real-world scenario:** A small rename makes the plan say "1 to destroy, 1 to add" for the main database. The review stops it, and a `moved` block keeps the same database.

**Interview line:** "The agent can propose, the pipeline checks, and a person reads the plan. Only the pipeline can apply, and I look for destroy and replace first." (বাংলা মানে: AI প্রস্তাব দেয়, মানুষ plan পড়ে, আর চালায় শুধু pipeline।)

**Trap:** Reading only the code change. The danger is in the plan, not in the code.

### Q: The team gets 200 alerts a day. What do you do?

> 🇧🇩 **সহজ বাংলায়:** যে alarm রোজ বাজে, সেটা আর কেউ শোনে না। প্রতিটা alert-কে জিজ্ঞেস করো: এখনই কি কাউকে উঠতে হবে? না হলে ওটা alert নয়।

**What / How (ki/kivabe):** Collect two weeks of alerts and sort them by count. For each: does a user feel it, and is there an action to take now? If not, make it a ticket or a chart, or delete it. Alert on what users feel (errors, slow pages, money not going through), not on every busy CPU. Use **burn rate**: wake someone only when the error budget is being used too fast. Every alert that stays has a short runbook and an owner. Review the list every month.

**Real-world scenario:** 140 of the 200 alerts are "disk above 70%". They become one weekly ticket. The night team gets 3 real alerts and reads them.

**Interview line:** "An alert must mean a user is hurt and someone can act now. Everything else becomes a ticket or a chart." (বাংলা মানে: user কষ্টে আছে আর এখনই কিছু করার আছে, তবেই alert।)

**Trap:** Raising all the limits until it is quiet. You hide the real problem with the noise.

### Q: The cluster is reliable but too expensive. Where do you start?

> 🇧🇩 **সহজ বাংলায়:** আগে দেখো টাকা কোথায় যায়, তারপর হাত দাও। বেশির ভাগ সময় app যত চায় তার চার ভাগের এক ভাগ ব্যবহার করে, বাকিটা খালি পড়ে থাকে।

**What / How (ki/kivabe):** (1) Split the bill by team and service with labels. (2) Compare what each app **requests** with what it uses, and lower the requests with a safe margin. (3) Turn off test environments at night. (4) Let nodes scale down, and use cheaper interruptible machines for jobs that can restart. (5) Look at the quiet costs: logs, old disks, traffic between zones, and now AI calls and GPUs that sit idle. (6) Protect the important services: measure p95 before and after each step.

**Real-world scenario:** 60 services each ask for 1 CPU and use 0.2. Lowering the requests to 0.4 cuts the number of nodes by more than half without touching the code.

**Interview line:** "I make the cost visible per team, then right-size requests from real usage, and check latency after every step so savings never cost reliability." (বাংলা মানে: আগে খরচ চোখে দেখাই, তারপর আসল ব্যবহার দেখে কমাই, আর প্রতিবার speed মাপি।)

**Trap:** Starting with a new tool. Most of the money is in requests that nobody has looked at.

## Part 4: Data engineer

### Q: What rounds does a data engineer interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** SQL থাকবেই, আর সেটা কঠিন হবে। তারপর একটা pipeline-এর নকশা, আর প্রশ্ন আসবে: মাঝপথে ভেঙে গেলে আবার চালালে কি টাকা দ্বিগুণ দেখাবে?

**What / How (ki/kivabe):** Common parts: hard **SQL** (window functions, duplicates, dates), Python for files and APIs, **data modelling** (facts and dimensions), a pipeline design round, and a story about a pipeline that broke. New prompts add AI: send documents through an LLM within a budget, or serve one table to both a dashboard and an agent.

**Real-world scenario:** "Yesterday's sales doubled in the report." The interviewer wants to hear: check for a job that ran twice, then for a join that multiplied rows.

**Interview line:** "I design for the second run: every step can run again and give the same result." (বাংলা মানে: একই কাজ দুবার চললেও ফল যেন একই থাকে, এটা মাথায় রেখে বানাই।)

**Trap:** Talking only about tools. Kafka, Spark and Airflow do not answer "what if it runs twice?"

### Q: You must re-run the last 30 days. How, without breaking today?

> 🇧🇩 **সহজ বাংলায়:** একে backfill বলে। একেকটা দিন আলাদা বাক্স। পুরোনো দিনের বাক্সটা পাশে নতুন করে বানাও, মেলাও, তারপর এক টানে বদলে দাও। আজকের কাজ চলতে থাকবে।

**What / How (ki/kivabe):** Each run handles **one date** given as an input, never "today" from the clock. It replaces that date's part of the table instead of adding to it. For the backfill: use a separate queue so today's job is not late, run a few days at a time, write to a side table, compare counts and totals with the old one, then swap. Tell the people who use the numbers that history will change, and why.

**Real-world scenario:** A tax rule was wrong for 30 days. 30 runs write to a side table, the totals match the finance file, and the swap takes a second.

**Interview line:** "Runs are parameterised by date and overwrite that date's partition, so a backfill is the same job with older dates, checked before the swap." (বাংলা মানে: একই কাজ শুধু পুরোনো তারিখ দিয়ে চালাই, আর বদলানোর আগে মেলাই।)

**Trap:** `INSERT` without removing the old rows. The second run doubles everything.

### Q: The app team renamed a column and your pipeline broke. How do you stop it next time?

> 🇧🇩 **সহজ বাংলায়:** App-এর team জানেই না তুমি ওই column পড়ো। তাই একটা লিখিত চুক্তি দরকার: এই column থাকবে, এই type থাকবে, বদলাতে হলে আগে জানাতে হবে।

**What / How (ki/kivabe):** This is a **data contract**: the column names, types, meaning, how fresh the data is, and who owns it, kept in the source team's repo. Their pipeline fails if a change breaks it. New columns are fine; a rename means adding the new one, keeping both for a while, then removing the old one. On your side: check the shape when data arrives, put bad rows aside, and stop before wrong numbers reach the report.

**Real-world scenario:** `price` becomes `unit_price`. With the contract, the app team's own test turns red before the merge, and both columns live together for two weeks.

**Interview line:** "I move the check to the source: a contract in their repo that fails their build, plus a schema check at my door." (বাংলা মানে: ভুলটা ওদের build-এই ধরা পড়ুক; আমার দরজায়ও একটা পরীক্ষা থাকে।)

**Trap:** Fixing the column name and moving on. It breaks again next month.

### Q: What is Apache Iceberg, and why does everyone ask about it?

> 🇧🇩 **সহজ বাংলায়:** সস্তা storage-এ হাজার হাজার file পড়ে আছে। Iceberg হলো তাদের খাতা: কোন file এখন table-এর অংশ, গতকাল কোনগুলো ছিল। তাই file-এর স্তূপ আসল table-এর মতো চলে।

**What / How (ki/kivabe):** It is an **open table format**: a layer of metadata over files (usually Parquet) in cheap storage. It gives safe writes from several jobs, changes to columns without rewriting files, a look at the table as it was yesterday (**time travel**), and partitions that queries use without knowing about them. Because the format is open, Spark, Trino, Flink and several warehouses can read the same table. The price is housekeeping: join small files and delete old snapshots.

**Real-world scenario:** A bad job writes wrong rows at 3 pm. You point the table back to the snapshot from 2 pm, and the reports are right again in a minute.

**Interview line:** "Iceberg turns files in cheap storage into real tables: atomic writes, schema changes and time travel, readable by more than one engine." (বাংলা মানে: সস্তা file-কে আসল table বানায়, আর এক table অনেক tool পড়তে পারে।)

**Trap:** Suggesting it for 20 GB of data. One Postgres is simpler and faster there.

### Q: One table must serve a dashboard and an AI agent. What changes?

> 🇧🇩 **সহজ বাংলায়:** Dashboard মানুষ দেখে, ভুল সংখ্যা দেখলে সে থামে। Agent থামে না, ভুল সংখ্যা নিয়েই কাজ করে ফেলে। তাই agent-এর জন্য মানে, সীমা আর তাজা থাকার সময় লিখে দিতে হয়।

**What / How (ki/kivabe):** Keep one clean table and two ways to read it. The dashboard is fine with data from this morning and heavy queries. The agent asks many small questions and may need data from the last minute. For the agent add: clear column descriptions, one agreed definition for words like "active customer", ready-made metrics instead of raw tables, row-level permission, a query limit, and the time of the last update in every answer.

**Real-world scenario:** The agent is asked for "revenue" and adds a column that includes cancelled orders. With a named metric it can only ask for `net_revenue`, which is defined once.

**Interview line:** "Same modelled table, two serving paths: the agent gets named metrics, permissions, limits and a freshness time, never raw tables." (বাংলা মানে: table একটাই, কিন্তু agent পায় ঠিক করা সংখ্যা, সীমা আর কখনকার data সেই সময়।)

**Trap:** Giving the agent the full warehouse login. It will find a table that looks right and is not.

### Q: 10,000 documents a day must go through an LLM. Design it.

> 🇧🇩 **সহজ বাংলায়:** এটা আসলে সাধারণ pipeline, শুধু একটা ধাপ ধীর, দামি আর মাঝে মাঝে ভুল বলে। তাই লাইন, সীমা, খরচের হিসাব আর উত্তর যাচাই।

**What / How (ki/kivabe):** (1) Save each document with a hash; the same document is never paid for twice. (2) Put it in a queue; a fixed number of workers stay under the provider's rate limit. (3) Ask for a strict JSON shape and check it; one retry, then a person's list. (4) Store the answer with the model and prompt version. (5) Set a daily money limit that stops the queue. (6) Use the provider's cheaper **batch** mode if the answer can wait. (7) Check a small sample by hand every day to see the quality.

**Real-world scenario:** 10,000 documents of 3,000 tokens is 30 million tokens a day. Do this sum aloud, multiply by the current price, and ask if the value is worth it.

**Interview line:** "I treat the model as a slow, costly, sometimes wrong step: queue, rate limit, dedupe, schema check, a budget stop, and a daily quality sample." (বাংলা মানে: ধীর, দামি আর মাঝে মাঝে ভুল একটা ধাপ ধরে নিয়ে চারপাশে সীমা বসাই।)

**Trap:** A loop over all files with no memory. At file 7,000 it fails and you pay again from the start.

### Q: A customer moved to a new city. How do old reports stay correct?

> 🇧🇩 **সহজ বাংলায়:** পুরোনো ঠিকানা মুছে দিলে গত বছরের Dhaka-র বিক্রি হঠাৎ Khulna-র হয়ে যাবে। তাই পুরোনো row রেখে দাও, কত তারিখ পর্যন্ত ঠিক ছিল সেটা সহ।

**What / How (ki/kivabe):** This is a **slowly changing dimension**. Type 1 overwrites: simple, but history changes. **Type 2** adds a new row with `valid_from`, `valid_to` and `is_current`, and each sale points to the row that was true on that day. Use type 2 where the past matters (region, price group, manager) and type 1 for spelling fixes.

**Real-world scenario:** Rima lived in Dhaka until June and in Khulna after. The sale in March still counts for Dhaka, the sale in August for Khulna.

**Interview line:** "If history matters I use type 2: a new row with valid dates, and facts point to the version that was true at that time." (বাংলা মানে: ইতিহাস দরকার হলে মুছি না, তারিখ সহ নতুন row দিই।)

**Trap:** Using type 2 for every column. The table grows and every query gets harder for nothing.

### Q: Batch or streaming?

> 🇧🇩 **সহজ বাংলায়:** প্রশ্নটা হলো: সংখ্যাটা এক ঘণ্টা পুরোনো হলে কার ক্ষতি? কারো না হলে batch। Streaming মানে সারা রাত পাহারা দেওয়ার আরেকটা জিনিস।

**What / How (ki/kivabe):** **Batch** runs every hour or night: cheap, easy to repeat, easy to debug. **Streaming** handles each event in seconds: needed for fraud, live stock or alerts, but you must handle late events, order, duplicates and a service that never sleeps. There is a middle way: small batches every few minutes. Ask what decision is made with the data and how fast it is made.

**Real-world scenario:** The boss wants "real-time sales", but looks at the page each morning. An hourly job is enough, and it saves a team from night calls.

**Interview line:** "I ask how fast someone acts on the number. If nobody acts within minutes, batch is the honest answer." (বাংলা মানে: সংখ্যা দেখে কেউ কত তাড়াতাড়ি কাজ করে, সেটাই ঠিক করে।)

**Trap:** Choosing Kafka because it sounds senior. The follow-up question will be about its failures.

## Part 5: Data analyst

### Q: What rounds does a data analyst interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** SQL, একটা "সংখ্যা কমে গেল কেন" ধরনের গল্প, আর একটা chart বা report বুঝিয়ে বলা। AI এখন SQL লিখে দেয়, তাই ওরা দেখে তুমি ভুল ধরতে পারো কি না।

**What / How (ki/kivabe):** Common parts: **SQL** (joins, groups, dates, window functions), a **case** ("orders fell 20%, why?"), some statistics (average, median, A/B test), a chart in Excel or Power BI, and explaining a result to a person who is not technical. Prepare one real analysis: the question, the data problem you found, the decision that followed.

**Real-world scenario:** They give you a chart and 5 minutes. The best answer starts with the decision, not with the axes.

**Interview line:** "I start with the decision this number is for, check that the data is right, and only then analyse." (বাংলা মানে: আগে জানি কোন সিদ্ধান্তের জন্য, তারপর data ঠিক কি না, তারপর হিসাব।)

**Trap:** Showing 12 charts. One chart that changes a decision is worth more.

### Q: Orders fell 20% this week. Find out why.

> 🇧🇩 **সহজ বাংলায়:** আগে দেখো সংখ্যাটা সত্যি কি না। তারপর ভাগ করো: কোন শহর, কোন phone, কোন দিন থেকে, কোন ধাপে মানুষ চলে যাচ্ছে। একটা ভাগ হঠাৎ আলাদা দেখালে কারণ ওখানে।

**What / How (ki/kivabe):** Go in order. (1) **Is it real?** A late data job or a broken tracking event looks like a fall. (2) **Compare fairly:** the same days last week, holidays, a sale that just ended. (3) **Split it:** visits x share who buy. Which one fell? (4) **Cut by** city, app version, new or old customer, payment type. (5) **Line it up** with releases, prices, stock and outside events. (6) Say the most likely cause, how sure you are, and what to check next.

**Real-world scenario:** Visits are the same, but fewer people finish paying. Only Android, only since Tuesday. On Tuesday a new version came out with a broken payment button.

**Interview line:** "First I check that the drop is real, then I break it into visits and conversion, cut it by segment, and match the date with what changed." (বাংলা মানে: আগে সত্যি কি না, তারপর ভাগ করে দেখি কোথায়, তারপর কী বদলেছিল মেলাই।)

**Trap:** Guessing a reason in the first sentence. "Maybe competitors" cannot be checked.

### Q: Sales says 1,200 active customers, Finance says 900. Who is right?

> 🇧🇩 **সহজ বাংলায়:** দুজনেই ঠিক হতে পারে। একজনের কাছে "active" মানে login করেছে, আরেকজনের কাছে মানে টাকা দিয়েছে। আগে শব্দের মানে ঠিক করো, একবার লেখো, সবাই সেটাই নেবে।

**What / How (ki/kivabe):** Get both queries and compare the rules, not the totals: the dates, cancelled orders, test accounts, one person with two accounts. Take the customers that are in one list only and look at ten by hand. Agree on one definition with both teams, name an owner, and write it once in a **semantic layer** (one place where each metric is defined), so dashboards and AI tools read the same rule. Keep both numbers if both are useful, with different names.

**Real-world scenario:** 300 people logged in but bought nothing. Now there are two names: `active_users` and `paying_customers`. The argument ends.

**Interview line:** "They usually answer different questions. I compare the rules, agree on one definition with an owner, and store it once so every report uses it." (বাংলা মানে: দুজনের প্রশ্ন আলাদা; নিয়মটা একবার লিখি, সবাই সেটাই পড়ে।)

**Trap:** Choosing the number the boss likes. Next month it happens again.

### Q: AI wrote the SQL and it runs. How do you know the answer is right?

> 🇧🇩 **সহজ বাংলায়:** চলেছে মানে ঠিক, তা নয়। AI প্রায়ই ভুল table ধরে, বা JOIN-এ row বেড়ে যায়। ছোট একটা অংশ হাতে গুনে মেলাও।

**What / How (ki/kivabe):** (1) Read it in words: which rows go in, which are left out? (2) Count the rows before and after each **join**; if the count grows, sums are too big. (3) Check one customer or one day by hand. (4) Compare the total with a number you trust, such as the finance report. (5) Look at `NULL`, time zones and cancelled rows. (6) Give the tool the table descriptions and the metric rules first; it guesses less.

**Real-world scenario:** The AI joins orders to payments and sums the order price. An order paid in two parts is counted twice. The row count shows it: 1,000 orders became 1,080 rows.

**Interview line:** "I check the row count after every join, verify one case by hand, and reconcile the total with a trusted number before I share it." (বাংলা মানে: JOIN-এর পর row গুনি, একটা হাতে মেলাই, আর জানা সংখ্যার সাথে মেলাই।)

**Trap:** "The AI is usually right." Your name is on the report, not the tool's.

### Q: The test shows version B is better with p = 0.04. Do we launch?

> 🇧🇩 **সহজ বাংলায়:** p = 0.04 মানে "96% নিশ্চিত B ভালো" নয়। মানে হলো: আসলে কোনো পার্থক্য না থাকলেও এতটা ফারাক 100 বারে 4 বার এমনিই দেখা যেত। তাই আরও তিনটা জিনিস দেখো।

**What / How (ki/kivabe):** A **p-value** is the chance of seeing a difference this large or larger if there were no real difference. Before launch ask: (1) Was the size of the test decided before, or did someone stop when it looked good? Looking every day and stopping early gives false winners. (2) How big is the gain, with its range? A real gain of 0.1% may not pay for the work. (3) Did something else get worse: refunds, speed, complaints? (4) Were the groups split evenly? (5) Were 20 things tested and only one shown?

**Real-world scenario:** B gets 3% more orders but 8% more returns. The p-value is fine and the launch is still wrong.

**Interview line:** "p equals 0.04 says the result is unlikely under no effect. I also need the effect size, the planned sample, and guardrails like refunds." (বাংলা মানে: শুধু p নয়; লাভ কত বড়, আগে ঠিক করা মাপ ছিল কি না, আর অন্য কিছু খারাপ হলো কি না।)

**Trap:** "There is a 96% chance that B is better." This is the most common wrong sentence in this interview.

### Q: Average or median?

> 🇧🇩 **সহজ বাংলায়:** নয়জনের বেতন 30 হাজার, একজনের 10 লাখ। গড় বলবে সবাই লাখপতি। মাঝের মানুষটা বলবে সত্যি কথা।

**What / How (ki/kivabe):** The **average** moves a lot when a few values are huge; the **median** is the middle one. For salary, order value and waiting time, show the median, and the 95th value (p95) for the bad cases. Use the average when the total matters, because average x count = total. Always look at the shape of the data first; two groups mixed together can make both numbers useless.

**Real-world scenario:** Average delivery time is 2 days and everyone is happy. p95 is 9 days: 1 customer in 20 waits more than a week, and those are the ones who complain.

**Interview line:** "For skewed data I report the median and p95; I use the average when I need the total." (বাংলা মানে: কয়েকটা খুব বড় সংখ্যা থাকলে মাঝেরটা বলি, সাথে খারাপ দিকটাও।)

**Trap:** Giving one number with no idea of the spread.

### Q: How do you show a result to a manager who has two minutes?

> 🇧🇩 **সহজ বাংলায়:** প্রথম লাইনেই বলো কী করা উচিত। তারপর একটা chart, যার শিরোনামেই উত্তরটা লেখা। শেষে বলো তুমি কতটা নিশ্চিত।

**What / How (ki/kivabe):** Order: the **recommendation**, the one number behind it, one chart, how sure you are, what happens next. The chart title states the finding ("Android payments broke on Tuesday"), not the topic ("Payments by device"). Few colours, one highlight. Say the limits plainly: "This is two weeks of data." Keep the method for the questions.

**Real-world scenario:** Instead of 14 slides: "Fix the Android pay button today. It costs about 300 orders a day. We are sure; it started with Tuesday's version."

**Interview line:** "Decision first, one chart whose title is the answer, then how sure I am and what I need from you." (বাংলা মানে: আগে সিদ্ধান্ত, তারপর এক ছবি, তারপর কতটা নিশ্চিত।)

**Trap:** Telling the story in the order you worked. They want the end first.

## Part 6: ML engineer, data scientist

### Q: What rounds does an ML interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** পুরোনো ML-এর গোড়ার কথা এখনো ধরে: overfitting, precision, leakage। সাথে নতুন অংশ: LLM কখন prompt, কখন RAG, কখন fine-tune। আর একটা বড় design।

**What / How (ki/kivabe):** Common parts: coding (Python, sometimes SQL), **ML basics**, a round on LLMs, an **ML system design** round (often the one that decides), and a deep talk about one model you put in front of users. In design they listen for the goal, the data, the baseline, the evaluation, serving and what you watch after launch.

**Real-world scenario:** "Design fraud detection." Many start with the model. The better start: what does a missed fraud cost, and what does blocking an honest customer cost?

**Interview line:** "Before the model I agree on the decision, the cost of each kind of mistake, and a simple baseline to beat." (বাংলা মানে: model-এর আগে ঠিক করি ভুলের দাম কত, আর সহজ কোন জিনিসকে হারাতে হবে।)

**Trap:** Knowing only API calls to a big model. The basics round will find it in five minutes.

### Q: Prompt, RAG or fine-tuning: how do you choose?

> 🇧🇩 **সহজ বাংলায়:** Prompt মানে ভালো করে বলা। RAG মানে বই হাতে দেওয়া। Fine-tune মানে অভ্যাস শেখানো। জ্ঞান কম হলে RAG, আচরণ ঠিক না হলে fine-tune, আর সবার আগে prompt।

**What / How (ki/kivabe):** Start with the **prompt** and a small test set; it costs an afternoon. If the model does not know your facts, or they change, add **RAG**. If it knows enough but the style, format or a narrow task stays wrong, or you need a small cheap model to do one job, **fine-tune**. Fine-tuning is poor at adding facts and must be repeated when the base model changes. You can use them together. Measure each step on the same test set.

**Real-world scenario:** A bank bot gives old interest rates: RAG, because rates change. It answers in long essays although told not to: better prompt, then fine-tune if it still fails.

**Interview line:** "Missing knowledge points to retrieval, wrong behaviour points to fine-tuning, and I try a better prompt with an eval set before either." (বাংলা মানে: তথ্য নেই হলে RAG, আচরণ ভুল হলে fine-tune, আর আগে prompt।)

**Trap:** "We will fine-tune it on our documents so it knows them." That is the classic wrong use.

### Q: What is overfitting, and how do you fix it?

> 🇧🇩 **সহজ বাংলায়:** ছাত্র পুরোনো প্রশ্নের উত্তর মুখস্থ করেছে। পুরোনো প্রশ্নে 100, নতুন প্রশ্নে 40। Model-ও ঠিক এটাই করে।

**What / How (ki/kivabe):** **Overfitting:** very good on training data, much worse on new data. **Underfitting:** bad on both, the model is too simple. See it by comparing the training and validation scores. Fixes for overfitting: more data, a simpler model, **regularisation**, dropout, stopping early, fewer weak features, or data augmentation. For underfitting do the opposite: better features or a stronger model. Touch the test set once, at the end.

**Real-world scenario:** Training accuracy 99%, validation 71%. Before trying a bigger model, look at the gap: it says "memorised", not "too weak".

**Interview line:** "A big gap between training and validation means it memorised. I add data or regularise; if both are low, the model or features are too weak." (বাংলা মানে: দুই নম্বরের ফারাক বড় হলে মুখস্থ করেছে; দুটোই কম হলে model দুর্বল।)

**Trap:** Tuning on the test set until it looks good. Then you have overfitted to the test too.

### Q: Your model scores 99% offline and fails in production. Why?

> 🇧🇩 **সহজ বাংলায়:** প্রথম সন্দেহ: leakage। মানে training-এর সময় model এমন কিছু দেখে ফেলেছে, যা আসল সময়ে জানা থাকে না। প্রশ্নপত্র আগে হাতে পাওয়ার মতো।

**What / How (ki/kivabe):** **Data leakage** comes from: a column written after the event (`refund_date` when predicting refunds), a random split when time matters, the same customer in both training and test, or scaling before the split. Check the strongest feature: is it known at the moment of prediction? Split by time and by customer. Other reasons: the production feature is computed in a different way (**training-serving skew**), or the world has changed.

**Real-world scenario:** A model predicts which customers will leave. The best feature is "number of calls to the cancel team". It is known only after they decided to leave.

**Interview line:** "I suspect leakage first: I ask of every strong feature, did we know this at prediction time? Then I compare how it is computed offline and online." (বাংলা মানে: প্রতিটা ভালো feature-কে জিজ্ঞেস করি, ঠিক ওই মুহূর্তে এটা কি জানা ছিল?)

**Trap:** Being happy with 99%. In this interview a score that high is a warning sign.

### Q: Precision or recall: which one matters?

> 🇧🇩 **সহজ বাংলায়:** Precision: যাদের ধরলাম, তাদের কতজন সত্যিই চোর। Recall: যত চোর ছিল, তার কতজন ধরলাম। কোনটা জরুরি, সেটা ভুলের দাম বলে দেয়।

**What / How (ki/kivabe):** **Precision** = right alarms / all alarms. **Recall** = right alarms / all real cases. Moving the threshold trades one for the other. Missing a cancer is terrible, so choose recall; blocking an honest customer's card hurts, so watch precision. When only 1 case in 1,000 is real, **accuracy** is useless: always saying "no" scores 99.9%. Show the precision-recall curve and choose the point with the business.

**Real-world scenario:** 10,000 payments, 10 are fraud. The model raises 20 alarms, 8 are right. Precision is 8/20 = 40%, recall is 8/10 = 80%. Say this sum aloud.

**Interview line:** "I pick the threshold from the cost of each mistake: recall when a miss is dangerous, precision when a false alarm hurts people." (বাংলা মানে: কোন ভুলের দাম বেশি, সেটা দেখে সীমা ঠিক করি।)

**Trap:** Reporting accuracy on rare events.

### Q: What is LoRA, and why not train the whole model?

> 🇧🇩 **সহজ বাংলায়:** পুরো বই আবার না লিখে, পাতায় পাতায় ছোট ছোট নোট সাঁটা। আসল model যেমন ছিল তেমন থাকে, শুধু ছোট একটা অংশ শেখে। তাই অল্প টাকায় হয়।

**What / How (ki/kivabe):** **LoRA** keeps the big model's weights frozen and trains small extra matrices added to some layers. It needs far less memory, trains faster, and the result is a small file you can switch per task. **QLoRA** also loads the base model in a smaller number format to save more memory. The hard part is not the method: it is a few hundred to a few thousand clean examples and an honest test set.

**Real-world scenario:** One base model serves three jobs with three small adapters, instead of three full copies on three expensive machines.

**Interview line:** "LoRA trains small adapters on a frozen base, so it is cheap and easy to swap. I spend most of the effort on clean examples and the eval set." (বাংলা মানে: আসল model ছুঁই না, ছোট অংশ শেখাই; আসল কষ্ট ভালো উদাহরণ বানানো।)

**Trap:** Explaining the matrices well but having no answer for "how did you know it got better?"

### Q: The model was good in January and bad in June. What do you do?

> 🇧🇩 **সহজ বাংলায়:** Model বদলায়নি, দুনিয়া বদলেছে। মানুষ নতুন জিনিস কিনছে, নতুন কায়দায় ঠকাচ্ছে। তাই model ছাড়ার পরও চোখ রাখতে হয়।

**What / How (ki/kivabe):** This is **drift**. The inputs can change (new kinds of customers), or the link between input and answer can change (new fraud tricks). Watch: the input values, the spread of the predictions, and the real result when it arrives. First rule out a broken data job. Then retrain on recent data, compare with the old model on the same recent test, send a small share of traffic to the new one, and keep the old one ready. With LLMs also watch for a changed model version from the provider.

**Real-world scenario:** A demand model misses Ramadan sales. It never saw enough of that month. Adding a calendar feature and last year's data helps more than a bigger model.

**Interview line:** "I monitor inputs, predictions and the real outcome, check the pipeline first, then retrain on recent data and release it to a small share." (বাংলা মানে: আগে দেখি data ঠিক আসছে কি না, তারপর নতুন data-তে শেখাই, অল্প মানুষকে দিয়ে শুরু।)

**Trap:** Retraining every night without a check. A bad day of data becomes a bad model.

### Q: Design a recommendation system for a shop.

> 🇧🇩 **সহজ বাংলায়:** দুই ধাপ: লাখ জিনিস থেকে তাড়াতাড়ি কয়েকশো বাছা, তারপর ওই কয়েকশোকে ভালো করে সাজানো। আর শুরুতে সবচেয়ে সহজটা: যা বেশি বিক্রি হয়।

**What / How (ki/kivabe):** (1) **Goal:** more purchases, without more returns. (2) **Baseline:** best sellers per category. (3) **Two stages:** candidate search (people who bought this, similar items by embeddings) gives about 500, then a ranking model orders them. (4) **Data:** views, carts, orders, with the time. (5) **Cold start:** a new user gets popular items, a new item is matched by its text and picture. (6) **Test:** offline by hiding later purchases, then an A/B test. (7) **Serving:** prepare candidates before, rank in under 100 ms. (8) **Watch** for showing the same popular things to everyone.

**Real-world scenario:** A user buys a fridge and sees fridges for a month. A rule removes things people buy once in years. It is one line and helps more than a new model.

**Interview line:** "Candidates first, ranking second, best sellers as the baseline, and an A/B test on purchases with returns as a guardrail." (বাংলা মানে: আগে কয়েকশো বাছি, তারপর সাজাই, আর সহজটার সাথে তুলনা করি।)

**Trap:** Starting with a deep network before saying what "good" means.

## Part 7: QA, SDET

### Q: What rounds does a QA interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** একটা চেনা জিনিস দিয়ে বলে "এটা test করো", তারপর automation, আর এখন নতুন প্রশ্ন: AI-র উত্তর প্রতিবার আলাদা, ওটা test করবে কীভাবে?

**What / How (ki/kivabe):** Common parts: **test design** ("test this login page"), a bug report, API testing, **automation** (Playwright, Selenium or Cypress) with some real code, a story about a bug that reached users, and for newer roles, testing AI features. For a manual role the first two matter most; for SDET, expect a coding round.

**Real-world scenario:** "Test this lift." It is not a joke. They look for order: normal use, limits, two people pressing at once, power failure, safety.

**Interview line:** "I ask who uses it and what would hurt most if it broke, then I test in that order." (বাংলা মানে: কে ব্যবহার করে আর কোনটা ভাঙলে সবচেয়ে ক্ষতি, সেই ক্রমে test করি।)

**Trap:** Shouting random test cases. A small order beats a long list.

### Q: The AI gives a different answer every time. How do you test it?

> 🇧🇩 **সহজ বাংলায়:** হুবহু লেখা মেলানো যাবে না। মেলাও যা বদলানো উচিত নয়: ঠিক তথ্য আছে কি না, আকার ঠিক কি না, নিষেধ কথা বলেছে কি না। আর একবার নয়, অনেকবার চালাও।

**What / How (ki/kivabe):** (1) Check **fixed properties**: valid JSON, the right order number, a source is given, no private data, no forbidden promise. (2) Build a **golden set**: 50 to 200 real questions with what a good answer must contain. (3) Run each several times and set a pass rate, such as 95%. (4) For tone and quality use a second model as a judge with a clear marking guide, and check that judge against people's marks. (5) Test attacks: hidden instructions, other customers' data. (6) Run the set again when the prompt, the model or the documents change.

**Real-world scenario:** "What is the return period?" may be answered in ten ways, but every one must say 7 days. The test looks for 7 days, not for the sentence.

**Interview line:** "I assert on properties, not on exact text, run each case many times, and gate the release on a pass rate from a golden set." (বাংলা মানে: হুবহু লেখা নয়, আসল কথাটা মেলাই; অনেকবার চালিয়ে কত ভাগ ঠিক সেটা দেখি।)

**Trap:** `assertEquals` on the full answer, or giving up and saying AI cannot be tested.

### Q: Write test cases for a money transfer page.

> 🇧🇩 **সহজ বাংলায়:** শুধু "টাকা গেল" নয়। দুবার চাপলে? মাঝপথে net গেলে? ঠিক যত টাকা আছে ততটাই পাঠালে? নিজেকে পাঠালে? টাকার page-এ এই প্রশ্নগুলোই আসল।

**What / How (ki/kivabe):** Order them. **Money safety:** double tap sends once, a timeout never loses or doubles money, both balances add up. **Limits** (boundary values): 0, 1, the exact balance, balance + 1, the daily limit, the daily limit + 1. **Wrong input:** letters, a minus sign, a closed account, my own account. **Permission:** another person's account id in the request. **Two at once:** two phones, one balance. **After:** the message, the history, the receipt. Then slow network, small phone, Bangla digits and a screen reader.

**Real-world scenario:** The balance is 500 and the user sends 500 from two phones in the same second. One must fail with a clear message, and the balance must never be -500.

**Interview line:** "For money I start with double submit, timeouts and exact limits, because those are the bugs that cost real money." (বাংলা মানে: টাকার বেলায় আগে দুবার চাপা, timeout আর ঠিক সীমার সংখ্যাগুলো।)

**Trap:** Twenty cases about the colour and size of the button, none about pressing it twice.

### Q: Severity or priority: what is the difference?

> 🇧🇩 **সহজ বাংলায়:** Severity: কতটা ভাঙা। Priority: কত তাড়াতাড়ি ঠিক করতে হবে। হোমপেজে company-র নামের বানান ভুল: ভাঙেনি কিছুই, কিন্তু এখনই ঠিক করতে হবে।

**What / How (ki/kivabe):** **Severity** is the technical damage; QA usually suggests it. **Priority** is the order of work; the product side decides it with QA. Give the two crossed examples: high severity and low priority (a crash in a page that 2 people use once a year), low severity and high priority (the logo is wrong on launch day). A good bug report has: steps, what I expected, what happened, how often, the version and device, a short video, and who is affected.

**Real-world scenario:** "Payment does not work" gets ignored. "bKash payment fails on Android 14, 5 of 5 times, since version 4.2, money is not taken" gets fixed today.

**Interview line:** "Severity is how badly it is broken, priority is how soon we fix it, and I always say how many users it touches." (বাংলা মানে: একটা ক্ষতির মাপ, আরেকটা তাড়ার মাপ; সাথে কত user-এর সমস্যা।)

**Trap:** Marking everything as critical. Soon nobody reads your reports.

### Q: A test fails sometimes and passes sometimes. What do you do?

> 🇧🇩 **সহজ বাংলায়:** এটাকে flaky test বলে। "আবার চালাও, পাস হবে" বললে একদিন আসল bug-ও ওভাবেই পার হয়ে যাবে। কারণ প্রায়ই সময়, ভাগ করা data, বা একটার ওপর আরেকটার নির্ভর।

**What / How (ki/kivabe):** (1) Run it 50 times alone, then with the others, to see when it fails. (2) Usual reasons: a fixed `sleep`, waiting for the wrong thing, shared test data, order of tests, real outside services, the clock. (3) Fix: wait for a visible state, give each test its own data, replace the outside service, set the clock. (4) If it cannot be fixed today, move it out of the blocking group with an owner and a date. (5) Remember that the app itself may have the race: a flaky test sometimes shows a real bug.

**Real-world scenario:** A test fails only at night. It creates an order "for tomorrow", and after midnight the date is different. Setting the clock fixes it.

**Interview line:** "I reproduce it in a loop, look for timing and shared data, and quarantine it with an owner and a date. I also ask whether the app has the race." (বাংলা মানে: বারবার চালিয়ে ধরি; আর ভাবি, দোষ কি test-এর, নাকি app-এরই?)

**Trap:** Adding a longer `sleep` or three automatic retries. You hide it and make everything slow.

### Q: How do you write a Playwright test that does not break every week?

> 🇧🇩 **সহজ বাংলায়:** Page-এর ভেতরের code ধরে খুঁজলে (যেমন div-এর ভেতর div) design একটু বদলালেই ভাঙে। User যা দেখে তাই ধরে খোঁজো: "Pay লেখা button"।

**What / How (ki/kivabe):** Find things as a user does: `getByRole('button', { name: 'Pay' })`, `getByLabel('Phone')`. Use assertions that wait by themselves, such as `await expect(...).toBeVisible()`, never a fixed sleep. Each test starts clean, logs in through a saved state, and makes its data by API, not by clicking. Keep only the few most important paths here, and test the rest lower down, where it is fast. Save the trace of a failed run so anyone can replay it.

**Real-world scenario:** The team changes the CSS library. 80 tests that used class names break. The 15 that used roles and labels still pass.

**Interview line:** "I locate by role and label, let assertions wait, set up data through the API, and keep end-to-end tests for the paths that earn money." (বাংলা মানে: user যেভাবে দেখে সেভাবে খুঁজি, আর শুধু সবচেয়ে জরুরি পথগুলো।)

**Trap:** Automating everything through the screen. It is slow, breaks often, and people stop trusting it.

### Q: AI wrote 200 tests for us in a day. Is that good?

> 🇧🇩 **সহজ বাংলায়:** সংখ্যা দিয়ে কিছু বোঝা যায় না। Code ইচ্ছে করে ভাঙো, দেখো কয়টা test লাল হয়। যেগুলো কখনো লাল হয় না, ওগুলো শুধু সময় নষ্ট করে।

**What / How (ki/kivabe):** Look at a sample. Common faults: it checks what the code does now, bugs included; it checks only that something is not empty; it mocks the very thing under test; ten tests say the same. Ask three things of each: which rule does it protect, does it fail when I break that rule, will someone understand it in a year? Keep those, delete the rest. Better next time: a person writes the list of cases, the AI writes the code.

**Real-world scenario:** The discount function has a bug and gives 15% instead of 10%. The AI's test says "expect 15%". The bug is now protected by a test.

**Interview line:** "I judge tests by what they catch. I break the code on purpose, keep the tests that turn red, and delete the rest." (বাংলা মানে: কয়টা test সেটা নয়, কয়টা ভুল ধরে সেটা দেখি।)

**Trap:** Reporting "coverage went from 40% to 90%" as a win.

### Q: The developer says "this is not a bug". What do you do?

> 🇧🇩 **সহজ বাংলায়:** ঝগড়া নয়, প্রমাণ। কী লেখা ছিল, user কী আশা করবে, কতজনের সমস্যা হবে: এই তিনটা দেখাও। তারপর সিদ্ধান্ত product-এর মানুষের।

**What / How (ki/kivabe):** First check that you may be wrong: read the requirement again and reproduce it on a clean account. Then show it together on one screen, talk about the user and not about the person, and look at what was agreed. If the requirement does not say, it is a question for the product owner, not a fight between two people. Write down what was decided. If it was a real choice to accept the risk, note it and go on.

**Real-world scenario:** The form deletes everything after a wrong password. The developer says it follows the ticket, and the ticket says nothing. You show a video of a user typing 12 fields again, and the product owner decides in a minute.

**Interview line:** "I bring evidence: the requirement, a short video and who is affected. If the spec is silent, the product owner decides and I write it down." (বাংলা মানে: প্রমাণ দেখাই; লেখা না থাকলে product owner ঠিক করে, আমি লিখে রাখি।)

**Trap:** "I told my manager." Go there last, not first.

## Part 8: Security engineer

### Q: What rounds does a security engineer interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** একটা feature দিয়ে বলে "এটা কীভাবে ভাঙবে?", একটা code দিয়ে বলে ফুটো খোঁজো। নতুন অংশ: AI assistant আর agent-এর ঝুঁকি।

**What / How (ki/kivabe):** Common parts: basics (web, network, login), a **threat modelling** round on a feature, **secure code review**, sorting a list of found problems, some scripting, and a story about working with developers who disagreed. For product companies expect AI features in the threat model. For a SOC or network role, expect logs, alerts and an incident instead. Ask which one it is.

**Real-world scenario:** The job ad says "security engineer", but the talk is all about firewalls and night shifts. One early question about the daily work saves both sides an hour.

**Interview line:** "Could you tell me whether this role is closer to application security, cloud security or monitoring and response?" (বাংলা মানে: কাজটা app-এর, cloud-এর, নাকি পাহারার, আগে জেনে নিই।)

**Trap:** Listing hacking tools. They hire people who lower risk, not people who collect tools.

### Q: Threat-model this: customers upload files and ask an AI assistant about them.

> 🇧🇩 **সহজ বাংলায়:** আগে আঁকো কোন তথ্য কোথা থেকে কোথায় যায়। তারপর প্রতিটা সীমানায় জিজ্ঞেস করো: এখানে কেউ মিথ্যা বললে কী হবে? সবচেয়ে বড় ভয়: এক company-র file আরেক company-র উত্তরে চলে আসা।

**What / How (ki/kivabe):** (1) **What we protect:** each customer's files, the login, the bill. (2) **Borders:** browser to API, API to storage, file text to model, model to tools. (3) **Top abuses:** search returns another customer's file; a file hides an instruction for the model; the answer contains a link that sends data out; a harmful file; someone runs up the AI bill. (4) **Controls:** filter by customer id in the search itself, in code; treat file text as data and give the model few tools; do not load outside images or links from answers; scan and store files apart; limits for each customer. (5) What risk is left, and who accepts it.

**Real-world scenario:** The prompt says "only use this customer's files", but the search looks at all files. One clever question brings out a neighbour's contract. The fix is a filter in the query, not a better prompt.

**Interview line:** "I map the trust boundaries first. My top risk is cross-tenant retrieval, so the tenant filter sits in the query, never in the prompt." (বাংলা মানে: আগে সীমানা আঁকি; সবচেয়ে বড় ভয় একজনের file আরেকজন পাওয়া, তাই তালা query-তে।)

**Trap:** Reading out the OWASP list. Choose the top three for this feature and say why.

### Q: A popular npm package was hacked last night. What do you do?

> 🇧🇩 **সহজ বাংলায়:** আগে জানো তোমার কোথায় কোথায় ওটা আছে, আর গত রাতে কোনো build ওটা নামিয়েছে কি না। নামালে ধরে নাও ওই machine-এর সব চাবি চুরি গেছে।

**What / How (ki/kivabe):** (1) **Find it:** search the lock files and the **SBOM** (the list of what is inside each app) for the bad versions. (2) **Was it run?** Look at the build logs and laptops for the hours it was live. (3) **If yes:** stop those machines, change every secret they could read (cloud, npm, GitHub), look for strange logins. (4) Pin a safe version and build again from clean. (5) **Next time:** install from the lock file only, switch off install scripts where possible, wait a few days before taking a brand-new version, give build machines short-lived keys.

**Real-world scenario:** The bad version was live for 3 hours. Two builds ran in that time, so only those two machines and their keys need the full treatment. The lock file saved the rest.

**Interview line:** "First: do we have it, and did it run? If it ran, I treat every secret on that machine as stolen and rotate it." (বাংলা মানে: আছে কি না, চলেছে কি না; চললে ওই machine-এর সব চাবি বদলাই।)

**Trap:** Only updating the package. The keys were taken last night and still work.

### Q: Someone pushed a secret key to GitHub. First step?

> 🇧🇩 **সহজ বাংলায়:** আগে চাবিটা বাতিল করো, তারপর বাকি সব। Commit মুছলে লাভ নেই, কয়েক মিনিটেই bot-রা চাবি তুলে নেয়।

**What / How (ki/kivabe):** (1) **Revoke** the key and issue a new one, now. (2) Look at its use since the push: strange calls, new users, a jump in the bill. (3) Then clean the Git history if you need to, knowing that copies exist. (4) Find how it happened: a missing ignore line, a key written in code. (5) Stop the next one: a scanner that blocks the push, a secret store, short-lived keys, spending limits. No blame; people must feel safe to report in the first minute.

**Real-world scenario:** An AI provider key is pushed at 6 pm and removed at 6:10. By morning the bill is huge. Someone had copied it in the first few minutes.

**Interview line:** "Rotate first, investigate use second, clean history last. A secret that was public for one minute is a stolen secret." (বাংলা মানে: আগে চাবি বদলাও, তারপর দেখো কেউ ব্যবহার করেছে কি না, history সবার শেষে।)

**Trap:** Deleting the commit and thinking it is over.

### Q: The scanner found 300 problems. Which do you fix first?

> 🇧🇩 **সহজ বাংলায়:** Scanner-এর লাল রং দেখে নয়। তিনটা প্রশ্ন: বাইরে থেকে পৌঁছানো যায়? সত্যিই কেউ এটা ব্যবহার করে আক্রমণ করছে? ভাঙলে কী হারাব?

**What / How (ki/kivabe):** Sort by real risk: (1) **Reachable** from the internet, and does our code call that part at all? (2) **Being used by attackers now** (the CISA KEV list), or likely to be (the EPSS score). (3) **What is behind it:** payments and personal data before a test page. Then group them: one base image update may close 120 at once. Set a time limit for each level, write down the ones you accept and for how long, and stop new ones in the pipeline.

**Real-world scenario:** A "critical" in a tool that runs only on build machines waits a week. A "medium" on the public login page, already used by attackers, is fixed today.

**Interview line:** "I rank by reachability, active exploitation and what sits behind it, not by the scanner's colour, and I look for one fix that closes many." (বাংলা মানে: রং দেখে নয়; পৌঁছানো যায় কি না, কেউ কাজে লাগাচ্ছে কি না, আর পেছনে কী আছে।)

**Trap:** Sending a 300-line sheet to the developers. Nothing gets fixed, and they stop answering.

### Q: Developers say security slows them down. What do you answer?

> 🇧🇩 **সহজ বাংলায়:** ওরা ভুল বলছে না। "না" বলার আগে সহজ রাস্তাটা বানিয়ে দাও, যেটা এমনিতেই নিরাপদ। তাহলে কাউকে আর মনে করিয়ে দিতে হয় না।

**What / How (ki/kivabe):** Listen for the real pain: a 40-minute scan, false alarms, a review that takes a week. Make the safe way the easy way: a ready login library, a template with safe settings, a scan that shows only new problems in the pull request. Keep a hard stop for very few things, such as leaked keys and open customer data. For the rest, explain the risk in their words and let the owner decide in writing.

**Real-world scenario:** Every team wrote its own file upload, and each had a hole. One shared upload module with checks inside replaced six reviews with none.

**Interview line:** "I block very little and make the safe path the fastest one. For the rest I explain the risk and the owner decides in writing." (বাংলা মানে: খুব কম জিনিসে আটকাই, বাকিটায় নিরাপদ রাস্তাটাই সবচেয়ে সহজ করে দিই।)

**Trap:** "Security comes first, they must follow." It sounds strong and works badly.

## Part 9: Forward deployed engineer, solutions engineer

### Q: "Build something that helps our operations team work faster." Where do you start?

> 🇧🇩 **সহজ বাংলায়:** ইচ্ছে করেই অস্পষ্ট প্রশ্ন। কোড নয়, আগে ভাঙো: কে ব্যবহার করবে, এখন কীভাবে করে, কোথায় সময় যায়, কোন data আছে, আর প্রথম সপ্তাহে কোন ছোট টুকরোটা দেব।

**What / How (ki/kivabe):** This is the **decomposition** round. Say it back in your own words, then: (1) **People:** which three roles, and whose day is worst? (2) **Today:** walk through one real case and find the slowest step. (3) **Data:** what exists, who owns it, how dirty is it? (4) **Success:** one number, such as hours per case. (5) **First slice:** the smallest thing one person uses next week. (6) **What I will not build,** and why. (7) Risks: access, privacy, people going back to the old sheet. Check with the interviewer after each part.

**Real-world scenario:** "Reduce delivery delays." You find that drivers wait 40 minutes for a paper to be signed. The first slice is a photo on the phone, not an AI route planner.

**Interview line:** "Before a solution I want to know whose day this changes, which step is slowest, and what one number would prove it worked." (বাংলা মানে: কার দিন বদলাবে, কোন ধাপ সবচেয়ে ধীর, আর কোন সংখ্যা প্রমাণ দেবে।)

**Trap:** Drawing a system in the third minute. This round tests the questions, not the boxes.

### Q: The demo was great. Three months later nobody uses it. What happened?

> 🇧🇩 **সহজ বাংলায়:** Showroom-এ AC সুন্দর চলে, বাসায় বসাতে গেলে দেখা যায় তার নেই, দেয়াল নেই। Demo আর রোজকার কাজের মাঝের ফাঁকটাই FDE-র চাকরি।

**What / How (ki/kivabe):** Go and watch people work for a day. The usual reasons: it needs a second login; it does not read their real messy data; a wrong answer costs them more than doing it by hand; it is not in the tool they already have open; nobody was asked before it was bought. Fix the one biggest reason first. Put it inside their daily tool, start with a helper mode where a person approves, show its mistakes honestly, and choose one respected user as a partner. Measure weekly use, not the number of accounts.

**Real-world scenario:** A courier company has an AI reply bot, and two people still answer by hand. The bot cannot see the parcel system. After read-only access to that one table, it answers "where is my parcel" by itself.

**Interview line:** "I look for the gap between the demo and their day: real data, their own tools, and what a wrong answer costs them." (বাংলা মানে: demo আর রোজকার কাজের ফাঁক খুঁজি: আসল data, ওদের নিজের tool, আর ভুলের দাম।)

**Trap:** Blaming the users, or planning more training for a tool that does not fit.

### Q: The customer wants a feature by Friday that is a bad idea. What do you say?

> 🇧🇩 **সহজ বাংলায়:** সোজা "না" বললে সম্পর্ক নষ্ট, "হ্যাঁ" বললে কাজ নষ্ট। জিজ্ঞেস করো শুক্রবার কী আছে। প্রায়ই আসল দরকারটা অন্য কিছু, আর ছোট একটা জিনিসেই মেটে।

**What / How (ki/kivabe):** (1) Ask what happens on Friday and who will see it. (2) Say the risk in their words: money, customers, trust. (3) Offer two honest choices: a small safe version by Friday, or the full one by a later date. (4) Put the choice and the date in writing the same day. (5) Tell your own product team, because the third customer who asks makes it a feature. Never promise for another team.

**Real-world scenario:** They want the agent to send refunds alone by Friday. Friday is a board meeting. You show the agent preparing the refund and a person pressing approve. The board sees it work, and no money leaves by mistake.

**Interview line:** "Help me understand what Friday is for. I can give you a safe small version by then, or the full one in three weeks. Here is the risk of each." (বাংলা মানে: শুক্রবার কী দরকার জানি, তারপর দুটো সৎ পথ দিই।)

**Trap:** Saying yes and working all night on something you believe will hurt them.

### Q: How do you scope a proof of concept that can really end?

> 🇧🇩 **সহজ বাংলায়:** শেষ কোথায়, সেটা আগে লেখা না থাকলে POC কখনো শেষ হয় না। কোন সংখ্যা এলে কিনবে, কোন সংখ্যা এলে থামবে, প্রথম দিনেই লিখিয়ে নাও।

**What / How (ki/kivabe):** One page, signed before you start: the **one problem**, the users (5 to 10 real people), the data and who gives access by which date, the **success number** and today's value, the end date (2 to 6 weeks), what is out, who decides, and what happens on yes and on no. Use their real data, even if it is only a small part. Meet every week and show the number, also when it is bad.

**Real-world scenario:** "Cut the time per claim from 25 minutes to 15 for 8 people by 30 June. If it stays above 20, we stop." Everybody knows what the last meeting will be about.

**Interview line:** "I agree on one problem, one number, real users, an end date and who decides, before I write any code." (বাংলা মানে: এক সমস্যা, এক সংখ্যা, শেষ তারিখ আর কে ঠিক করবে, code-এর আগেই।)

**Trap:** "Let us try it and see." That is how a free POC lives for a year.

## Part 10: Tech lead, engineering manager

### Q: What rounds does a tech lead or manager interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** তিন ধরনের প্রশ্ন: মানুষ নিয়ে, কাজ শেষ করা নিয়ে, আর একটা technical design। নতুন করে জিজ্ঞেস করছে: AI আসার পর তোমার team-এ আসলে কী বদলেছে?

**What / How (ki/kivabe):** Common parts: **people** (a weak performer, a conflict, hiring), **delivery** (a late project, too many requests), a **system design** talk, and sometimes a light coding or code review round. Prepare 8 short true stories with what you did and what came of it. If you have never had the title, use real moments: you helped a junior, you ran an incident, you changed the plan. Say clearly that you had no title.

**Real-world scenario:** "Tell me about someone you managed." You have not. "I was not their manager, but for four months I reviewed and guided two juniors. Here is what I changed."

**Interview line:** "I have not held the title, but I have done this part of the job. Let me give you a real example and what I learned." (বাংলা মানে: পদ ছিল না, কিন্তু কাজটা করেছি; সত্যি উদাহরণ দিই।)

**Trap:** Saying "we" for everything. They need to hear what you did.

### Q: With AI the team opens three times more pull requests, and review is stuck. What do you change?

> 🇧🇩 **সহজ বাংলায়:** লেখা এখন সস্তা, বোঝা দামি। আগে code লেখা ছিল সরু জায়গা, এখন review। তাই আরও লেখা নয়, review-এর কাজটা ছোট আর সহজ করতে হবে।

**What / How (ki/kivabe):** (1) **Smaller pull requests:** one purpose, with a limit the team agrees on. (2) The author reads and tests the AI's code first and writes **why**, how it was tested, and where they are unsure. (3) Machines check style, types, tests and security, so people look at design and risk. (4) Sort by risk: a text change needs one quick look, money and login need two people. (5) Limit how much work is open at once; finish before starting. (6) Watch the time from opened to live, and the bugs that get out, not the number of pull requests.

**Real-world scenario:** 40 open pull requests, some 1,200 lines long. The team stops new work for two days, closes the old ones, and agrees on 300 lines. The waiting time falls from 5 days to 1.

**Interview line:** "Writing got cheap and understanding did not, so I shrink the change, make the author prove it, and spend human review where the risk is." (বাংলা মানে: লেখা সস্তা, বোঝা দামি; তাই ছোট বদল, আর ঝুঁকির জায়গায় মানুষের চোখ।)

**Trap:** Letting an AI approve what an AI wrote, with no person who can explain it.

### Q: One person in your team is not doing well. What do you do?

> 🇧🇩 **সহজ বাংলায়:** আগে একা বসে জিজ্ঞেস করো, তারপর বিচার। কাজটা কি পরিষ্কার ছিল? কোথাও আটকে আছে? বাসায় কিছু হয়েছে? তারপর স্পষ্ট কথা, ছোট লক্ষ্য, আর নিয়মিত দেখা।

**What / How (ki/kivabe):** (1) Talk early and in private, with **facts**: "The last three tasks were a week late", not "you are slow". (2) Listen for the reason: unclear work, missing skill, health, a wrong role, no motivation. (3) Agree on 2 or 3 clear goals for the next 4 weeks, what help you give, and meet every week. (4) Write it down and share it with them. (5) If it gets better, say so. If not, follow the company's formal process with HR, with respect and no surprise. The rest of the team is watching how fair you are.

**Real-world scenario:** A good developer slows down after moving to a new service. The reason is shame: they do not know Kubernetes and were afraid to say it. Two weeks beside a colleague solve it.

**Interview line:** "I talk early, with facts and in private, find the reason, agree on small clear goals with support, and nobody is surprised at the end." (বাংলা মানে: তাড়াতাড়ি, একা, প্রমাণ সহ কথা বলি; ছোট লক্ষ্য আর সাহায্য দিই।)

**Trap:** Waiting for the yearly review, or doing their work yourself for months.

### Q: Has AI made your team faster? How do you know?

> 🇧🇩 **সহজ বাংলায়:** "সবাই বলে তাড়াতাড়ি হচ্ছে" প্রমাণ নয়। Code বেশি হয়েছে কি না সেটা নয়, কাজ user-এর হাতে আগের চেয়ে তাড়াতাড়ি যাচ্ছে কি না, আর ভাঙছে কম না বেশি, সেটা দেখো।

**What / How (ki/kivabe):** Do not count lines or pull requests; both go up by themselves. Look at a few things before and after: **time from idea to live**, how often you release, the share of releases that cause a problem, time to repair, and the hours spent on review and rework. Ask the team in a short survey where it helps and where it hurts. Expect a mixed picture: big help for tests, small tools and unknown code, less for old and tangled systems. Say what you changed because of it.

**Real-world scenario:** Pull requests doubled, but the time to live stayed the same, because everything waited for one tester. Fixing that step gave more than any AI tool.

**Interview line:** "I look at lead time, change failure rate and rework before and after, not at lines of code. It helped in some places and moved the bottleneck in others." (বাংলা মানে: কত code লিখলাম তা নয়; কত তাড়াতাড়ি পৌঁছাল আর কত ভাঙল।)

**Trap:** Giving a big percentage you cannot explain. The next question is how you measured it.

### Q: Two senior engineers disagree and work has stopped. What do you do?

> 🇧🇩 **সহজ বাংলায়:** কে ঠিক, সেটা নয়; কীভাবে ঠিক হবে, সেটা আগে ঠিক করো। দুজনকে দিয়ে অন্যের যুক্তিটাই বলাও। তারপর তারিখ দিয়ে সিদ্ধান্ত, লিখে রাখা।

**What / How (ki/kivabe):** (1) Hear each one alone for ten minutes. (2) Together: write the goal and the 3 or 4 things that matter (speed, cost, risk, who maintains it). Ask each to explain the **other's** idea fairly. (3) Is the choice easy to undo? Then pick one today and try. If it is hard to undo, test the risky part for two days. (4) If they still disagree, you decide, say why, and write a short **decision record**. (5) Ask both to support it, and set a date to look again.

**Real-world scenario:** One wants microservices, one wants to keep the single app. The real question is that two teams block each other at release. Splitting out one part answers it, and both can live with that.

**Interview line:** "I separate the goal from the solutions, have each explain the other's view, decide by a date, and write down why." (বাংলা মানে: লক্ষ্য আলাদা করি, একে অন্যের কথা বোঝাক, তারিখের মধ্যে ঠিক করি, কারণ লিখে রাখি।)

**Trap:** A vote, or a mix of both ideas that nobody wanted.

### Q: The deadline cannot be met. When and how do you say it?

> 🇧🇩 **সহজ বাংলায়:** যেদিন বুঝলে, সেদিনই। দেরির খবর প্রথম সপ্তাহে "সমস্যা", শেষ দিনে "বিশ্বাসভঙ্গ"। খবরের সাথে দুই-তিনটা পথ নিয়ে যাও।

**What / How (ki/kivabe):** Tell them as soon as the numbers show it, with facts: what is done, what is left, how fast it goes. Bring **choices**: keep the date with fewer things (say which), keep everything and move the date, or release to a small group first. Give your own advice. Do not offer lower quality in secret, and do not add people in the last weeks; they need time from those who are already busy. Then change how you see it earlier: smaller steps and a weekly look at what is left.

**Real-world scenario:** 6 weeks of work are left and there are 4 weeks. You advise: launch with card and bKash, add the other three payment types two weeks later. The date holds and nobody loses sleep.

**Interview line:** "I raise it the day I know, with facts and two or three options, and I recommend one. Scope is the first thing I offer to change." (বাংলা মানে: যেদিন জানি সেদিনই বলি, সাথে পথ দিই; আগে কমাই কাজের পরিমাণ।)

**Trap:** "We will try our best." Everyone hears yes, and you know it is no.

### Q: AI writes the easy code now. Do you still hire juniors, and what do you test?

> 🇧🇩 **সহজ বাংলায়:** Junior না নিলে পাঁচ বছর পরে senior আসবে কোথা থেকে? তবে পরীক্ষা বদলাও: মুখস্থ code নয়, AI-র ভুল ধরতে পারে কি না, আর যা বোঝে না সেটা বলে কি না।

**What / How (ki/kivabe):** Yes, with a plan. Seniors come from juniors, and somebody has to understand the system later. **Test:** give a small repo and an AI tool, ask for one feature, then ask them to explain two lines and find one planted mistake. Look for clear questions, checking, honesty about what they do not know, and how fast they learn. **After hiring:** let them explain AI code before merging, do some tasks without AI, and give them a real owner to learn from.

**Real-world scenario:** Two candidates finish. One cannot say why a line is there. The other says "the tool added this, I am not sure, here is how I would check". The second one gets the offer.

**Interview line:** "Yes. I test whether they can explain, question and verify what the tool wrote, because that is the daily job now." (বাংলা মানে: হ্যাঁ; দেখি AI যা লিখল সেটা বোঝাতে আর যাচাই করতে পারে কি না।)

**Trap:** "One senior with AI replaces five juniors." It is easy to say and leaves nobody to take over.

### Q: As a lead, how much do you still code?

> 🇧🇩 **সহজ বাংলায়:** কিছুটা, কিন্তু যে কাজে পুরো team আটকে যেতে পারে সেটা নিজের হাতে নয়। তোমার আসল output এখন অন্যদের কাজ।

**What / How (ki/kivabe):** Give an honest share: a tech lead often codes for a part of the week, a manager with a bigger team much less. Take small or non-urgent work, reviews, tools and first experiments. Never sit on the **critical path**, because a day of meetings then stops everyone. Give the interesting problems away: say the goal and the limits, not the steps, and agree when you will look. Stay close to the system through reviews, incidents and reading code.

**Real-world scenario:** The lead keeps the payment rewrite for themselves. Three weeks of meetings later it is half done and four people wait. Next time a senior owns it and the lead reviews twice a week.

**Interview line:** "Enough to stay honest about the system, never on the critical path. My output is the team's output." (বাংলা মানে: system বোঝার মতো লিখি, কিন্তু আমার জন্য যেন কেউ বসে না থাকে।)

**Trap:** "I still write most of the code." For this job it is a warning sign.

## Part 11: Product manager, product engineer

### Q: What rounds does a product manager interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** "এই app-টা আরও ভালো করো", "কোন সংখ্যা দেখবে", আর "একসাথে দশটা কাজ, কোনটা আগে"। কিছু company এখন AI tool দিয়ে সাথে সাথে একটা নমুনা বানাতেও বলে।

**What / How (ki/kivabe):** Common parts: **product sense** (improve or design a product), **metrics** (what to measure, why a number fell), choosing what comes first, a talk with an engineer, and stories about people. For AI products there is often a separate part on what models can and cannot do. Some companies add a short session where you build a rough prototype with an AI tool; ask before if there is one, and which tool.

**Real-world scenario:** In a prototype round, spend the first 5 of 30 minutes on who it is for. A plain screen for a clear person beats a pretty one for nobody.

**Interview line:** "May I take a minute to choose the user and the problem first? The solution will be shorter after that." (বাংলা মানে: আগে মানুষ আর সমস্যা ঠিক করি, তারপর সমাধান।)

**Trap:** Learning one framework by heart and forcing every question into it.

### Q: How would you improve Pathao?

> 🇧🇩 **সহজ বাংলায়:** সাথে সাথে feature বলবে না। আগে একজন মানুষ বাছো, যেমন অফিস শেষে মিরপুরে ফেরা একজন। তার সবচেয়ে বড় কষ্ট একটা, তারপর তিনটা উপায়, তারপর একটা বেছে নাও।

**What / How (ki/kivabe):** (1) Ask the **goal**: more rides, or happier drivers? (2) Choose **one group** and say why. (3) List their pains on the whole way: finding, waiting, paying, arriving. Choose the worst. (4) Give three different ideas, one of them bold. (5) Choose one by gain and effort, and say what you give up. (6) The first small version, and the **number** that shows it worked, with one that must not get worse. All this in about 15 minutes, thinking aloud.

**Real-world scenario:** The user at 6 pm: riders cancel after 8 minutes of waiting. Idea: show the driver the destination area and the fare before accepting. Number: rides that finish. Must not get worse: some areas being refused more often.

**Interview line:** "I will pick one user and their worst moment, give three options, choose one, and tell you what number would prove me wrong." (বাংলা মানে: একজন user, তার সবচেয়ে খারাপ মুহূর্ত, তিনটা পথ, একটা বাছাই, একটা সংখ্যা।)

**Trap:** "I would add AI and a dark mode." Features without a person or a pain.

### Q: Ten requests, room for three. How do you choose?

> 🇧🇩 **সহজ বাংলায়:** যে সবচেয়ে জোরে চায় তারটা নয়। কতজনের উপকার, কতটা উপকার, কতটা নিশ্চিত, আর কত কাজ: এই চারটা দেখো। আর "না" বলার কারণটাও জানাও।

**What / How (ki/kivabe):** Start from this quarter's **one goal**; what does not serve it waits. For the rest use **RICE** as a rough guide: reach x impact x confidence / effort. The score starts the talk; it does not end it. Put the "must do" things apart: law, security, something broken. Check the low-confidence ones with a cheap test before building. Then write one line for each "not now", and tell the people who asked.

**Real-world scenario:** Sales wants a feature for one big client. It reaches 1 customer and takes 6 weeks. A small fix in the signup form reaches everyone and takes 3 days. The client gets an honest date.

**Interview line:** "I tie it to the quarter's goal, compare reach, impact, confidence and effort, and I explain every no in one line." (বাংলা মানে: লক্ষ্যের সাথে মেলাই, চারটা জিনিস তুলনা করি, আর প্রতিটা না-এর কারণ বলি।)

**Trap:** Hiding behind the score. If you changed the numbers until your favourite won, they will notice.

### Q: The boss says "add AI to it". What do you do?

> 🇧🇩 **সহজ বাংলায়:** "কেন" না জিজ্ঞেস করে "কোন কাজটা সহজ করতে চাই" জিজ্ঞেস করো। সাধারণ নিয়ম বা search-এ যদি হয়, AI লাগে না। AI মানায় যেখানে মাঝে মাঝে ভুল হলেও চলে, আর মানুষ সেটা ধরতে পারে।

**What / How (ki/kivabe):** Turn it into a problem: which user, which task, how is it done today? AI fits when the input is messy language or pictures, no simple rule works, a **wrong answer is cheap or easy to see**, and the time saved is real. It fits badly when the answer must be exact every time, or a mistake costs money or health without a person checking. Then test by hand first: a person plays the AI for 20 real cases. Count the cost per use, and write what happens when it is wrong.

**Real-world scenario:** "AI for our invoice page" becomes: staff type 200 paper bills a day. AI fills the form, a person checks the marked fields. It is easy to see mistakes, so it fits.

**Interview line:** "I translate it into a user task, check that a wrong answer is cheap and visible, and test it by hand on twenty real cases first." (বাংলা মানে: কোন কাজটা, ভুল হলে কত ক্ষতি, আর আগে হাতে 20 বার পরীক্ষা।)

**Trap:** A chat box in the corner that nobody asked for.

### Q: Which numbers tell you an AI feature works?

> 🇧🇩 **সহজ বাংলায়:** "কতবার ব্যবহার হলো" যথেষ্ট নয়, মানুষ রাগ করেও বারবার চাপে। দেখো কাজটা শেষ হলো কি না, AI-র লেখা কতটা রেখে দিল, আর ভুল কতবার।

**What / How (ki/kivabe):** Four layers. **User result:** the task is finished, and time saved. **Quality:** share of answers kept without change, share corrected, share marked wrong, and the score on a fixed test set before each release. **Trust and safety:** complaints, handovers to a person, private data in answers. **Cost:** money per finished task, and waiting time. Choose one main number and two that must not get worse. Compare with a group without the feature.

**Real-world scenario:** A reply helper is used 10,000 times a week. But 70% of the texts are rewritten completely. Use is high, value is low, and the main number should be "sent with small changes".

**Interview line:** "My main number is tasks completed with the output kept, with wrong-answer rate and cost per task as guardrails." (বাংলা মানে: কাজ শেষ হলো আর লেখাটা রেখে দিল কি না; সাথে ভুল আর খরচ পাহারায়।)

**Trap:** Showing only how many people tried it in the first week.

### Q: You launched it and nobody uses it. What now?

> 🇧🇩 **সহজ বাংলায়:** তিনটা আলাদা রোগ: মানুষ জানে না, চেষ্টা করে ছেড়ে দেয়, নাকি দরকারই নেই। কোনটা, সেটা আগে জানো। সবগুলোর ওষুধ আলাদা।

**What / How (ki/kivabe):** Look at the steps: how many **saw** it, **tried** it, **came back**? If few saw it, fix the place and the words. If they tried and left, watch five people use it and look for the moment they stop. If they do not care, the problem was not real. Talk to people who used it once and stopped; they know the most. Give it a date and a number. If it does not move, take it out, and write down what you believed that was wrong. Removing it is a good result too.

**Real-world scenario:** 5% saw the export button, and 60% of those use it every week. It is not a bad feature, it is a hidden one. Moving it is an hour of work.

**Interview line:** "I find out if it is unseen, tried and dropped, or not needed, because each has a different fix, and I set a date to remove it if nothing changes." (বাংলা মানে: দেখেনি, ছেড়ে দিয়েছে, নাকি লাগেই না; আর না বদলালে তুলে দেওয়ার তারিখ।)

**Trap:** Planning version 2 with more features.

### Q: Anyone can build a prototype with AI in an hour. Do you still write a document?

> 🇧🇩 **সহজ বাংলায়:** নমুনা দেখায় জিনিসটা কেমন, কিন্তু কেন বানাচ্ছি আর কী বানাচ্ছি না, সেটা বলে না। তাই দুটোই লাগে, তবে document এখন এক পাতার।

**What / How (ki/kivabe):** Use the prototype to **learn**: show it to five users before you ask for a team. Use a short document to **agree**: the problem, for whom, the number, what is out, the open risks, and what happens on errors, empty data and wrong permission. A prototype skips exactly those. Say clearly that the code is a sketch: engineers decide what to keep. The danger is that a pretty demo looks finished and the date is set too early.

**Real-world scenario:** A demo made in an hour wins the meeting. The page nobody showed is what happens when two people edit the same record. One line in the document brings it up in the first week.

**Interview line:** "The prototype tests the idea with users; one page settles the why, the limits and the edge cases. I am clear that the prototype is not the product." (বাংলা মানে: নমুনা দিয়ে শিখি, এক পাতা দিয়ে একমত হই।)

**Trap:** Giving engineers the generated code and saying "it is 80% done".

### Q: How many cups of tea are sold in Dhaka in a day?

> 🇧🇩 **সহজ বাংলায়:** ঠিক সংখ্যা কেউ চায় না, দেখে তুমি ভাগ করে ভাবতে পারো কি না। মানুষ কত, তাদের কতজন দোকানে খায়, দিনে কয় কাপ। শেষে একবার মিলিয়ে দেখো।

**What / How (ki/kivabe):** (1) Say what you count: cups sold outside the home. (2) Break it up: people x share who buy x cups a day. (3) Use **round numbers** and say that they are guesses. (4) Multiply aloud. (5) Check from the other side: number of stalls x cups each. (6) Say which guess matters most and how you would find the real value.

**Real-world scenario:** Say 20 million people in the wider city, 30% buy tea outside, 2 cups each: 12 million cups. From the other side: 60,000 stalls x 200 cups = 12 million. The two agree roughly, so the guess is reasonable. Both are assumptions, and say so.

**Interview line:** "I will break it into people, share and cups, use round assumptions, then check it from the supply side." (বাংলা মানে: ভাগ করে গুনি, গোল সংখ্যা নিই, তারপর উল্টো দিক থেকে মেলাই।)

**Trap:** Silence, or one number with no way to it.

## Part 12: Bank and government IT

### Q: How does a bank or government IT exam work, and how do you prepare?

> 🇧🇩 **সহজ বাংলায়:** এটা software company-র interview নয়, পরীক্ষা। সাধারণত আগে MCQ, তারপর লিখিত, শেষে viva। নম্বরের বড় অংশ CSE-র বই থেকে, তাই project-এর গল্প নয়, বই আর পুরোনো প্রশ্ন লাগবে।

**What / How (ki/kivabe):** Typical posts: Assistant Programmer, Assistant Maintenance Engineer, Officer (IT), Assistant Director (ICT). The usual steps are an **MCQ** test, a **written** test and a **viva**. In recent bank Assistant Programmer papers most of the written marks were for subject questions, with smaller parts for maths and language. The split changes by post and by circular, so read the official circular and copy the marks from there. Subjects that keep coming: C and OOP, data structures, database, operating system, networking, digital logic, software engineering. Solve old papers with a clock and write by hand.

**Real-world scenario:** You can build a full app but cannot find a subnet by hand in 3 minutes. Here the second one gives marks. Practise it on paper.

**Interview line:** "I read the circular first, take the marks from it, and practise old papers by hand under time." (বাংলা মানে: আগে circular, তারপর ঘড়ি ধরে হাতে লিখে পুরোনো প্রশ্ন।)

**Trap:** Trusting a marks table from Facebook or an old video. Last year's post may have been a different one.

### Q: Find the network, broadcast and hosts of 192.168.10.100/26.

> 🇧🇩 **সহজ বাংলায়:** /26 মানে শেষ অংশে network-এর জন্য 2 bit, host-এর জন্য 6 bit। 6 bit-এ 64টা ঠিকানা। তাই ভাগগুলো 0, 64, 128, 192 থেকে শুরু। 100 পড়ে 64 থেকে 127-এর ঘরে।

**What / How (ki/kivabe):** Host bits = 32 - 26 = 6. Block size = 2^6 = **64**. Blocks start at 0, 64, 128, 192, and 100 is in the block of 64. **Network:** 192.168.10.64. **Broadcast:** 192.168.10.127. **Hosts:** .65 to .126, that is 64 - 2 = 62. **Mask:** 255.255.255.192, because 256 - 64 = 192. Always write the block size first; the rest follows.

**Real-world scenario:** "An office needs 50 computers. Which prefix?" 2^5 = 32 is too small and 2^6 = 64 gives 62, so /26.

**Interview line:** "The block size is 64, so the address falls in the 64 to 127 block: network .64, broadcast .127, and 62 usable hosts." (বাংলা মানে: আগে block-এর মাপ বের করি, বাকিটা তার পেছনে আসে।)

**Trap:** Forgetting to take away 2. The first is the network, the last is the broadcast.

### Q: What are the four conditions of deadlock?

> 🇧🇩 **সহজ বাংলায়:** সরু রাস্তায় দুই গাড়ি মুখোমুখি। কেউ পেছাবে না, দুজনেই অন্যেরটা চায়। চারটা শর্ত একসাথে থাকলে তবেই আটকায়, যেকোনো একটা ভাঙলেই খুলে যায়।

**What / How (ki/kivabe):** (1) **Mutual exclusion:** only one can hold it. (2) **Hold and wait:** holds one, waits for another. (3) **No preemption:** it cannot be taken away. (4) **Circular wait:** A waits for B and B waits for A. Remove any one and there is no deadlock. The practical way is to break number 4: everybody takes locks in the **same order**. Other words to know: prevention, avoidance (Banker's algorithm), detection, recovery.

**Real-world scenario:** Transfer from account 5 to 9 and from 9 to 5 at the same time. If both lock the smaller number first, one waits and nobody gets stuck.

**Interview line:** "Mutual exclusion, hold and wait, no preemption and circular wait, all four together. I break circular wait by locking in a fixed order." (বাংলা মানে: চারটা একসাথে লাগে; আমি সবসময় এক ক্রমে lock নিই।)

**Trap:** Mixing it up with starvation. In starvation others go on working; in deadlock nobody does.

### Q: Normalise a table up to 3NF.

> 🇧🇩 **সহজ বাংলায়:** 1NF: এক ঘরে এক জিনিস। 2NF: পুরো চাবির ওপর নির্ভর, অর্ধেকের ওপর নয়। 3NF: চাবি ছাড়া অন্য কিছুর ওপর নির্ভর নয়।

**What / How (ki/kivabe):** Start: `order(order_id, product_id, product_name, qty, customer_id, customer_city)` with the key `(order_id, product_id)`. **1NF:** no lists inside one cell. **2NF:** `product_name` needs only `product_id`, a part of the key, so it moves to `product`. `customer_id` needs only `order_id`, so it moves to `orders`. **3NF:** `customer_city` depends on `customer_id`, not on the key, so it moves to `customer`. Result: `product`, `customer`, `orders`, `order_item(order_id, product_id, qty)`. In the exam, write the dependencies first; they earn marks.

**Real-world scenario:** Without this, a customer who moves must be changed in 200 rows. Miss one and the database gives two answers.

**Interview line:** "One value per cell, then no partial dependency on the key, then no dependency through a non-key column." (বাংলা মানে: এক ঘরে এক মান, অর্ধেক চাবি নয়, আর চাবি ছাড়া কারো ওপর ভর নয়।)

**Trap:** Writing only the final tables. Show each step and its reason.

### Q: Write SQL for the second highest salary.

> 🇧🇩 **সহজ বাংলায়:** সবচেয়ে বড়টার চেয়ে ছোট যারা, তাদের মধ্যে সবচেয়ে বড়। দুজনের বেতন সমান হলেও যেন ঠিক উত্তর আসে।

**What / How (ki/kivabe):** Simple: `SELECT MAX(salary) FROM employee WHERE salary < (SELECT MAX(salary) FROM employee);` It gives `NULL` when there is no second one. General, for the Nth: number the salaries with `DENSE_RANK() OVER (ORDER BY salary DESC)` in a subquery and take rank 2. **Know the three:** `ROW_NUMBER` gives 1, 2, 3; `RANK` gives 1, 1, 3; `DENSE_RANK` gives 1, 1, 2. For the second highest in each department add `PARTITION BY department_id`.

**Real-world scenario:** Salaries 90, 90, 80. `LIMIT 1 OFFSET 1` on the plain rows gives 90, which is wrong. `DENSE_RANK` gives 80.

**Interview line:** "I take the maximum below the maximum, or dense rank equal to two when they ask for the Nth, so equal salaries do not break it." (বাংলা মানে: সবচেয়ে বড়র নিচের সবচেয়ে বড়টা; সমান বেতন থাকলেও ঠিক থাকে।)

**Trap:** Sorting and taking the second row without `DISTINCT`.

### Q: Write -18 in 8-bit two's complement.

> 🇧🇩 **সহজ বাংলায়:** তিন ধাপ: 18 লেখো, সব উল্টে দাও, 1 যোগ করো। 00010010, তারপর 11101101, তারপর 11101110।

**What / How (ki/kivabe):** 18 = 16 + 2 = `0001 0010`. Turn every bit: `1110 1101`. Add 1: `1110 1110`. In hex it is **EE**. Check: 256 - 18 = 238 = EE. The range for 8 bits is -128 to 127. To read a negative number, do the same steps again. Also practise: decimal to binary, octal and hex, and adding two numbers with overflow.

**Real-world scenario:** "What is `1111 0110` as a signed number?" Turn: `0000 1001`, add 1: `0000 1010` = 10. So it is -10.

**Interview line:** "Write it in binary, invert, add one, and check it as 256 minus the number." (বাংলা মানে: লেখো, উল্টাও, এক যোগ করো, তারপর 256 থেকে বাদ দিয়ে মেলাও।)

**Trap:** Forgetting to write all 8 bits before you turn them.

### Q: Trace a recursive function by hand.

> 🇧🇩 **সহজ বাংলায়:** কাগজে গাছ আঁকো। প্রতিটা ডাক একটা ডাল। নিচে গিয়ে যা ফেরত আসে, ওপরে উঠতে উঠতে যোগ করো।

**What / How (ki/kivabe):** Example: `int f(int n){ if(n<2) return n; return f(n-1)+f(n-2); }`. `f(5)` = f(4) + f(3) = 3 + 2 = **5**. Count the calls too, because they ask it: f(5) makes 15 calls in all. The time grows like O(2^n) in the simple bound, because the same values are found again and again. With a saved table (memo) or a loop it is O(n). For every recursive question write: the base case, what gets smaller, and the depth of the stack.

**Real-world scenario:** "Why does f(50) take so long?" Because it makes about 40 billion calls. The loop needs 50 steps.

**Interview line:** "I draw the call tree, find the base case, add on the way up, and note that the repeated calls make it exponential." (বাংলা মানে: ডাকের গাছ আঁকি, নিচ থেকে যোগ করি, আর একই হিসাব বারবার হচ্ছে সেটা বলি।)

**Trap:** Doing it in the head. One missed branch and the answer is wrong; the drawn tree earns marks.

### Q: Explain ACID with a money transfer.

> 🇧🇩 **সহজ বাংলায়:** রিমা থেকে কামালের কাছে 500 টাকা। হয় দুটো কাজই হবে, নয় একটাও না। মাঝপথে কারেন্ট গেলেও টাকা হাওয়া হবে না।

**What / How (ki/kivabe):** **Atomicity:** take and add happen together or not at all. **Consistency:** the rules hold before and after; no balance below zero, and the total is the same. **Isolation:** another transfer at the same time does not see the half-done state. **Durability:** after "done", a power cut cannot undo it, because it was written to the log first. Then name the problems isolation stops: dirty read, non-repeatable read, phantom read.

**Real-world scenario:** The power goes after taking 500 and before adding it. On restart the database reads its log, sees no commit, and puts the 500 back.

**Interview line:** "Both updates commit together or roll back together, no one sees the middle, and once committed it survives a crash." (বাংলা মানে: দুটোই হবে বা কোনোটাই না, মাঝখানটা কেউ দেখে না, আর হয়ে গেলে মোছে না।)

**Trap:** Only expanding the four letters. The marks are in the example.

### Q: What happens in each OSI layer when you open a website?

> 🇧🇩 **সহজ বাংলায়:** চিঠি পাঠানোর মতো: লেখা, খাম, ঠিকানা, ডাকঘর, গাড়ি। প্রতিটা স্তর আগেরটাকে একটা নতুন খামে ভরে।

**What / How (ki/kivabe):** From top to bottom: **Application** (HTTP, DNS), **Presentation** (format, encryption), **Session** (keeps the talk going), **Transport** (TCP or UDP, port numbers, segments), **Network** (IP address, routing, packets; the router works here), **Data link** (MAC address, frames; the switch works here), **Physical** (bits on wire or air). The TCP/IP model puts the first three into one. Learn for each layer: its job, the name of its unit, one protocol, one device.

**Real-world scenario:** "The switch is in which layer?" Layer 2, because it reads the MAC address. A router is in layer 3, because it reads the IP address.

**Interview line:** "Data becomes a segment with ports, a packet with IP addresses, a frame with MAC addresses, then bits." (বাংলা মানে: port, তারপর IP, তারপর MAC, তারপর bit; প্রতি স্তরে নতুন খাম।)

**Trap:** Knowing the seven names but no device or unit for any of them.

### Q: Viva: you work in software. Why do you want a bank job?

> 🇧🇩 **সহজ বাংলায়:** "চাকরিটা নিরাপদ" সত্যি, কিন্তু শুধু এটুকু বলা যাবে না। বলো তোমার কোন অভিজ্ঞতা ব্যাংকের কাজে লাগবে, আর এখানে কী আলাদা।

**What / How (ki/kivabe):** Give one honest reason and one useful link. For example: many people depend on these systems, so being correct matters more than being fast, and that suits how you work. Then connect: you have handled payments, access rights or a night incident. Show that you know the place: core banking, mobile banking, cyber security, paper to digital. Expect basic questions too: your university subjects, what this bank does, a current topic, your home district. If you do not know: "Sorry sir, I do not know this one." Calm, short, polite.

**Real-world scenario:** "Will you leave after one year?" "I have thought about the posting and the pay. I applied because I want this kind of work for a long time." Say it only if it is true.

**Interview line:** "In a bank, being correct matters more than being fast, and I have worked on systems where a mistake costs real money." (বাংলা মানে: এখানে ঠিক হওয়া দ্রুত হওয়ার চেয়ে জরুরি, আর আমি সেরকম কাজ করেছি।)

**Trap:** Complaining about your present company, or guessing an answer in a viva.

## Part 13: UI/UX and product designer

### Q: What rounds does a product design interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** চারটা জিনিস বেশি আসে: নিজের একটা কাজ গল্প করে দেখানো, একটা সমস্যার নকশা সবার সামনে করা, একটা চেনা app-এর ভুল ধরা, আর এখন নতুন করে, AI তুমি কীভাবে কাজে লাগাও।

**What / How (ki/kivabe):** Common parts: a **portfolio talk** on one or two projects, a **design exercise** (live or a small take-home), an **app critique**, and a talk with a product manager and an engineer. Some companies now ask for a working prototype in place of boxes on a board, or give you a screen made by AI and ask what is wrong with it. This is not the same everywhere, so ask which rounds there are, which tools you may use, and how long you should present.

**Real-world scenario:** You get "Design a way to book a doctor". One candidate opens Figma at once. The other asks who books, on which phone, and what goes wrong today. The second one is already ahead.

**Interview line:** "Before I prepare, may I ask which rounds there are, whether AI tools are allowed in the exercise, and how long the portfolio talk should be?" (বাংলা মানে: কোন কোন round, AI চলবে কি না, আর কতক্ষণ বলব, আগেই জেনে নিই।)

**Trap:** Preparing only pretty screens. Most of the marks are for the reason behind them.

### Q: AI makes a nice screen in one minute. What is your job then?

> 🇧🇩 **সহজ বাংলায়:** AI চেহারা বানায়, কিন্তু user কোথায় আটকাবে সেটা ভাবে না। তোমার কাজ তিনটা: সমস্যাটা বোঝা, অনেকগুলোর মধ্যে ঠিকটা বাছা, আর আসল মানুষকে দিয়ে পরীক্ষা করা।

**What / How (ki/kivabe):** Say it in three steps. (1) **Understand:** who is this person, what are they trying to finish, what stops them today? AI does not know that unless you find it out. (2) **Choose:** AI gives ten versions; you pick one and can say why the other nine lose. (3) **Test:** watch real people use it. Then say how you use AI yourself: many quick drafts, dummy text, a clickable prototype. Also say where you did not follow it. Interviewers now ask exactly that: "When did you say no to the AI?"

**Real-world scenario:** AI draws a beautiful payment page for a saree shop with only a card form. You know that many buyers there want cash on delivery. No picture shows that; talking to buyers does.

**Interview line:** "AI made drafting cheap, so my value moved to finding the real problem, choosing with a reason, and testing with people." (বাংলা মানে: আঁকা এখন সস্তা; দামি হলো সমস্যা খোঁজা, কারণ দিয়ে বাছা, আর মানুষকে দিয়ে দেখা।)

**Trap:** Saying "I do not use AI", or "AI does most of it". Both worry them.

### Q: Here is a screen made by AI. What is wrong with it?

> 🇧🇩 **সহজ বাংলায়:** AI প্রায় সবসময় সুখের দিনের ছবি আঁকে: নাম ছোট, list ভরা, net ভালো। তুমি খারাপ দিনটা দেখাও: খালি, ভুল, ধীর, লম্বা নাম, বাংলা লেখা।

**What / How (ki/kivabe):** Go in a fixed order. (1) **The goal:** what should the user do here, and is that the clearest thing? (2) **Missing states:** empty, loading, error, no permission, first time. (3) **Real content:** a long Bangla name, 0 items, 500 items, a price of 7 digits. (4) **Access:** contrast of at least 4.5 to 1 for normal text, a touch target that is big enough, not only colour to show an error, a label on every field. (5) **Trust:** does it say what happens after the tap? (6) **Consistency:** the same thing has the same name and look everywhere. Finish with the one fix you would do first.

**Real-world scenario:** A delivery app screen shows "3 orders". You ask: what does a new rider see on day one? An empty white page. Nobody drew it.

**Interview line:** "I start with the goal, then the missing states, then real content, then access, and I end with the one change I would make first." (বাংলা মানে: আগে কাজটা, তারপর যে screen-গুলো আঁকাই হয়নি, তারপর আসল লেখা, শেষে একটা বদল।)

**Trap:** Talking only about colours and spacing for ten minutes.

### Q: Design exercise: design an ATM for people who cannot read well.

> 🇧🇩 **সহজ বাংলায়:** আঁকা শুরু কোরো না। আগে একজন মানুষ বাছো: ধরো 60 বছরের একজন, টাকা তুলতে এসেছেন, পেছনে লাইন। তাঁর ভয়টা কী? ভুল চাপলে টাকা চলে যাবে। নকশা সেই ভয় দূর করার জন্য।

**What / How (ki/kivabe):** Share the time, for example 45 minutes: **questions 5, user and problem 10, ideas 10, one flow 15, check 5**. (1) Ask: who, where, what goes wrong now? (2) Choose one user and one task: take out money. (3) Write the steps today and mark the worst one. (4) Give three different ideas, not three colours of one idea. (5) Choose one and say why. (6) Draw the flow: pictures of notes, a voice, one question per screen, a big "stop" button, and a clear last screen "take your card". (7) Say what could still go wrong and how you would test it. Talk all the time; they mark the thinking.

**Real-world scenario:** The best moment is small: "He may be ashamed to ask for help, so the voice comes through the earphone hole and the screen shows no mistake in red."

**Interview line:** "I will take one user and one task, find the worst step today, give three ideas, choose one with a reason, and tell you how I would test it." (বাংলা মানে: একজন মানুষ, একটা কাজ, তিনটা বুদ্ধি, একটা বাছাই, তারপর পরীক্ষা।)

**Trap:** Drawing the first idea at minute two and defending it to the end.

### Q: App critique: open an app you use every day and tell me what you think.

> 🇧🇩 **সহজ বাংলায়:** "ভালো লাগে" বা "লাগে না" নয়। আগে বলো app-টা কার জন্য, কী কাজে, তারপর কোনটা সেই কাজে সাহায্য করছে আর কোনটা বাধা দিচ্ছে।

**What / How (ki/kivabe):** Order: (1) **Who and why:** the user and the main job. (2) **What works**, and the reason behind it. The company probably chose it on purpose. (3) **What hurts:** go through one task and stop where you had to think. (4) **How bad:** how many people, how often, how much it costs them. (5) **One change**, what it would cost, and which number would show it worked. Be fair: "I do not know their data; my guess is". If it is their own app, be honest and polite.

**Real-world scenario:** In a money app the "send" button is always in the same place, so your thumb learns it. That is good. But the name of the receiver comes in small text just before the PIN, and sending to a wrong number is the most costly mistake. I would make the name big.

**Interview line:** "I first say who it is for and what job it does, then what works and why, then the one thing that hurts that job most." (বাংলা মানে: আগে কাজটা বলি, তারপর কোনটা সাহায্য করে, শেষে সবচেয়ে বড় বাধা।)

**Trap:** A list of twenty small complaints with no order.

### Q: How do you design a feature where the AI can be wrong?

> 🇧🇩 **সহজ বাংলায়:** AI ভুল করবেই, এটা ধরে নিয়ে আঁকো। মানুষ যেন বুঝতে পারে কতটা ভরসা করা যায়, নিজে ঠিক করতে পারে, আর এক চাপে ফেরত যেতে পারে।

**What / How (ki/kivabe):** Look at two things: **how likely** is a mistake and **how costly** is it? Cheap and easy to undo: let the AI do it, and show an undo. Costly (money, health, a message to a customer): the AI makes a draft, and a person says yes. Then draw the parts: show the source, mark what is not sure in plain words, make every field editable, keep the old version, give a way to say "this is wrong", and a way to work without the AI. A number such as "87% sure" means little to most people; "please check the date" is better. Put wrong answers in your prototype too, not only good ones.

**Real-world scenario:** AI reads a paper bill and fills the form. Do not show five green ticks. Show the amount in yellow with the picture of the bill beside it: "Please check this one".

**Interview line:** "I design for the wrong answer first: show where it came from, make it easy to correct, and ask for a yes before anything costly." (বাংলা মানে: আগে ভুলের জন্য আঁকি; উৎস দেখাই, ঠিক করা সহজ রাখি, দামি কাজের আগে অনুমতি নিই।)

**Trap:** A sparkle icon and a chat box, and nothing about what happens when it is wrong.

### Q: Walk me through one project from your portfolio.

> 🇧🇩 **সহজ বাংলায়:** "এই screen, তারপর এই screen" নয়। একটা গল্প বলো: কী সমস্যা ছিল, কী জানতে পারলে, কোন দুইটা পথের মধ্যে একটা কেন নিলে, শেষে কী হলো।

**What / How (ki/kivabe):** Ten minutes, one project: (1) the problem and for whom, in two sentences; (2) your own part, "I did", not only "we did"; (3) what you found out that surprised you; (4) **one hard choice**: two options, and what you gave up; (5) the final design, quickly; (6) what happened, with a number if you truly have one; (7) what you would do differently. If AI helped, say where, and what you changed. No number? Say honestly what you saw: "support calls about this stopped" or "it did not launch, and here is what I learned".

**Real-world scenario:** "I first removed the long form. Then I watched four shop owners and saw that the form was not the problem; they did not have the trade licence number with them. So I added save for later."

**Interview line:** "I will tell you the problem, the one choice that was hard, what I gave up, and what I would change today." (বাংলা মানে: সমস্যা, কঠিন সিদ্ধান্ত, কী ছাড়লাম, আর আজ হলে কী বদলাতাম।)

**Trap:** Making up numbers like "40% more sales". The next question is "how did you measure it?"

### Q: The engineer says your design will take three weeks. The deadline is one week. What do you do?

> 🇧🇩 **সহজ বাংলায়:** রাগ নয়, হারও নয়। জিজ্ঞেস করো কোন অংশটা সময় নিচ্ছে। প্রায়ই একটা ছোট জিনিস তিন ভাগের দুই ভাগ সময় খায়, আর সেটা বাদ দিলেও মূল কাজ চলে।

**What / How (ki/kivabe):** (1) Ask which part is expensive and why; often you do not know that a small animation needs a new library. (2) Separate **must have** (without it the user cannot finish or gets hurt) from **nice to have**. (3) Offer a smaller version that still solves the problem, using parts that exist already. (4) Write down what comes later, with a reason. (5) Never cut quietly: error messages and access for all are not decoration. Next time, bring the engineer in at the sketch stage.

**Real-world scenario:** The date picker you drew needs two weeks. Three buttons, "today, tomorrow, other day", need two hours, and most people only want the first two.

**Interview line:** "I ask which part costs the time, keep what the user cannot do without, and we agree on what comes in the next version." (বাংলা মানে: কোনটা দামি জেনে নিই, দরকারিটা রাখি, বাকিটা লিখে রাখি পরের জন্য।)

**Trap:** "The developer did not follow my design." It says that you do not talk to them.

### Q: How do you know that your design works?

> 🇧🇩 **সহজ বাংলায়:** নিজের বা boss-এর পছন্দ দিয়ে নয়। পাঁচজন মানুষকে একটা কাজ দাও, চুপ করে দেখো কোথায় আটকায়। বের হওয়ার পর দেখো কতজন কাজটা শেষ করতে পারছে।

**What / How (ki/kivabe):** **Before launch:** give about five people from the real group one task, say nothing, and note where they stop. Five people will show you most of the big problems, but they do not prove a percentage. **After launch:** choose one number that is close to the goal (how many finish the booking), and one that must not get worse (wrong bookings, support calls). If there are enough users, compare the old and the new at the same time. Say what you would do if the result is bad: look, change, or take it back.

**Real-world scenario:** Do not ask "Do you like it?" People are polite and say yes. Say "Please pay this bill" and watch the thumb.

**Interview line:** "I watch about five people do one real task before launch, then follow completion and one number that must not get worse." (বাংলা মানে: আগে পাঁচজনকে কাজ করতে দেখি, পরে কতজন শেষ করছে সেটা গুনি।)

**Trap:** "The client liked it." That is a happy client, not a working design.

## Part 14: Embedded and firmware engineer

### Q: What rounds does an embedded interview usually have?

> 🇧🇩 **সহজ বাংলায়:** C-ই আসল। সাথে hardware-এর সাথে কথা বলা, একসাথে অনেক কাজ চালানো, আর "যন্ত্রটা মাঝে মাঝে আটকে যায়, কেন?" ধরনের গল্প।

**What / How (ki/kivabe):** Common parts: **C questions** (pointers, bits, `volatile`, memory), a small **coding** task such as a ring buffer, **RTOS** or bare-metal questions, buses (UART, I2C, SPI), a **debugging story**, and a small design such as "a battery sensor that sends data every hour". Many job posts now also ask for secure start-up and updates over the air, some for Zephyr or Rust. Read the post: car, medical, IoT and chip companies ask very different things. A project on a cheap board that you can explain to the last wire is worth more than a course certificate.

**Real-world scenario:** "Tell me about your project." "It reads a temperature." "What happens when the sensor cable is pulled out?" That second question is the real interview.

**Interview line:** "May I ask which chip and which RTOS the team uses, and whether the coding round is plain C or on a board?" (বাংলা মানে: কোন chip, কোন RTOS, আর code কি কাগজে না board-এ, জেনে নিই।)

**Trap:** Saying "I know Arduino" and stopping there. Say what happens under `digitalWrite`.

### Q: What does `volatile` do, and what does it not do?

> 🇧🇩 **সহজ বাংলায়:** Compiler চালাক, সে ভাবে "এই মান তো কেউ বদলায়নি, আবার পড়ব কেন?" `volatile` বলে দেয়: বাইরের কেউ বদলাতে পারে, প্রতিবার নতুন করে পড়ো। কিন্তু এটা তালা নয়।

**What / How (ki/kivabe):** It tells the compiler: read this from memory **every time**, and do every write, because something outside this code may change it. Three uses: a hardware register, a variable changed in an interrupt, and memory changed by DMA or another task. What it does **not** do: it does not make `count++` safe, because that is read, add, write, and an interrupt can come in the middle. It also does not make a 64-bit value safe on a 32-bit chip, because it needs two reads. For that, switch the interrupt off for a moment, or use an atomic type or a lock.

**Real-world scenario:** `while(!done);` works in the debug build and hangs in the release build. The faster build read `done` once and never looked again. `volatile` fixes this one.

**Interview line:** "Volatile forces a real read and write each time, but it gives no atomicity, so shared counters still need a critical section." (বাংলা মানে: প্রতিবার আসল মান পড়ায়, কিন্তু মাঝখানে কেউ ঢুকে পড়া থামায় না।)

**Trap:** "Volatile makes it thread safe." This is the wrong answer they are waiting for.

### Q: What must you never do inside an interrupt?

> 🇧🇩 **সহজ বাংলায়:** Interrupt মানে দরজায় বেল। উঠে শুধু জিনিসটা নাও, আবার কাজে ফেরো। দরজায় দাঁড়িয়ে রান্না শুরু কোরো না, তাহলে পরের বেলটা শুনবে না।

**What / How (ki/kivabe):** Keep it short: read the data, clear the flag, tell a task, leave. Do **not** wait, sleep, take a mutex, print, use `malloc`, or do long calculations. Use the special calls made for interrupts (in FreeRTOS their names end in `FromISR`). The heavy work goes to a task that wakes up. Also know the numbers: on ARM Cortex-M a **lower** number means a more urgent interrupt, while in FreeRTOS a **higher** number means a more important task. Many bugs come from mixing these two.

**Real-world scenario:** Someone puts a `printf` in the interrupt of a serial port. It takes a few milliseconds, and in that time the next bytes are lost. The log made the bug.

**Interview line:** "The interrupt grabs the data, clears the flag and wakes a task; anything slow or blocking happens in the task." (বাংলা মানে: Interrupt শুধু ধরে আর ডাক দেয়, আসল কাজ করে task।)

**Trap:** Forgetting to clear the flag. The interrupt comes again at once, forever, and the main program stands still.

### Q: What is priority inversion?

> 🇧🇩 **সহজ বাংলায়:** Boss একটা চাবির জন্য অপেক্ষা করছেন, চাবি junior-এর হাতে। এদিকে মাঝারি একজন এসে junior-কে কাজই করতে দিচ্ছে না। ফলে boss আটকে আছেন মাঝারির জন্য।

**What / How (ki/kivabe):** A low task holds a lock. A high task needs that lock and waits. A **middle** task, which needs no lock, keeps the low one from running. So the most important task waits for a less important one, and nobody knows for how long. **Fix: priority inheritance.** While the high task waits, the low one gets the high priority, finishes fast, gives the lock back, and becomes low again. A mutex in FreeRTOS does this; a binary semaphore does not. Better still: hold locks for a very short time, or let only one task own the thing and send it messages.

**Real-world scenario:** It happened on Mars in 1997: the Pathfinder lander kept restarting. The engineers found this problem and switched priority inheritance on from Earth.

**Interview line:** "A medium task starves the low task that holds the lock, so the high task waits. Priority inheritance lifts the holder until it releases." (বাংলা মানে: মাঝারি কাজটা চাবিওয়ালাকে আটকে রাখে; তাই চাবি ফেরত দেওয়া পর্যন্ত ওকে ওপরে তুলি।)

**Trap:** Saying "raise the priority of the high task". It is already the highest. It is waiting for a lock, not for the CPU.

### Q: Data comes fast on a serial port. Polling, interrupt or DMA?

> 🇧🇩 **সহজ বাংলায়:** Polling: বারবার দরজা খুলে দেখা। Interrupt: বেল বাজলে যাওয়া। DMA: একজন লোক রাখা, সে সব বাক্স ঘরে তুলে শেষে একবার ডাকে।

**What / How (ki/kivabe):** At 115,200 baud a byte comes about every **87 microseconds**. Polling wastes the CPU and may miss bytes. An interrupt per byte is simple and fine for slow data, but costs time at high speed. **DMA** copies the bytes to memory by itself and calls you at half full, at full, or when the line goes quiet. For messages of unknown length use DMA into a ring buffer plus the "line is idle" interrupt. Two traps: DMA happily writes over data that you have not read yet, and on chips with a data cache the CPU may see old memory, so clean the cache or use memory without cache.

**Real-world scenario:** A GPS sends 500 bytes each second in one burst. With DMA the CPU sleeps, wakes twice, and reads two blocks. The battery lasts longer.

**Interview line:** "For bursts I use DMA into a ring buffer with half, full and idle-line events, and I check for overrun." (বাংলা মানে: DMA নিজে তুলে রাখে, আমি অর্ধেক, পুরো আর চুপ হলে দেখি; উপচে পড়ল কি না সেটাও।)

**Trap:** Saying "DMA is always best". For one button press it is only more code.

### Q: The power goes off in the middle of a firmware update. How does the device survive?

> 🇧🇩 **সহজ বাংলায়:** চলতি বাড়ি ভেঙে নতুন বাড়ি তুলো না। পাশের খালি জমিতে তোলো, পরীক্ষা করো, তারপর ওঠো। সমস্যা হলে পুরোনো বাড়ি তো আছেই।

**What / How (ki/kivabe):** Two places in flash: **A** runs, **B** gets the new one. (1) Write the new version to B while A goes on working. (2) Check that it is complete (a hash) and that it is really ours (a **signature**; only the public key is in the device). (3) Change one small mark: "start B next time". (4) B starts as a **trial**. If it does not say "I am fine" in time, the watchdog restarts the device and the bootloader goes back to A. (5) Do not allow old versions with known holes. (6) Send it to 1% of the devices first. In the EU the Cyber Resilience Act adds a reason: makers must report exploited holes since 11 September 2026, and the main duties, with security updates among them, apply from 11 December 2027.

**Real-world scenario:** 10,000 meters stand on roofs across the country. One bad update without a way back means 10,000 visits with a ladder.

**Interview line:** "Write to the spare slot, verify the signature, boot it on trial, and fall back to the old slot unless the new one confirms it is healthy." (বাংলা মানে: খালি ঘরে লেখো, সই মেলাও, পরীক্ষায় চালাও, ঠিক না হলে পুরোনোটায় ফেরো।)

**Trap:** Only checking the hash. It shows that the file is complete, not who made it.

### Q: A device in the field freezes once a week. How do you find out why?

> 🇧🇩 **সহজ বাংলায়:** তোমার টেবিলে কখনো আটকায় না, এটাই সমস্যা। তাই যন্ত্রটাকেই ডায়েরি লিখতে শেখাও: কেন restart হলো, তার আগে কী করছিল।

**What / How (ki/kivabe):** (1) **Get evidence:** save the reset reason, the time since start, the version, the last few events, and the address where it crashed, in memory that survives a restart. (2) A **watchdog** brings it back, but feed it only when every important task has reported, not from a timer interrupt. (3) Compare: which version, which place, which time, warm or cold, weak power? (4) Usual reasons: a stack that is too small, memory that runs out slowly, two tasks waiting for each other, a counter that rolls over (a 32-bit millisecond counter goes back to zero after about **49.7 days**), power dips. (5) Make it happen faster on your table: short timers, bad power, thousands of messages. Change one thing at a time.

**Real-world scenario:** All frozen devices are near a lift. When the motor starts, the voltage falls for a moment. No line of code was wrong.

**Interview line:** "I make the device record its reset reason and last events, compare the affected units, then stress it until it fails on my desk." (বাংলা মানে: যন্ত্রকে দিয়ে লিখিয়ে নিই, মিল খুঁজি, তারপর আমার টেবিলে ভাঙাই।)

**Trap:** "I would add a watchdog." It hides the problem. You still do not know the reason.

### Q: Set, clear, flip and test one bit in a register.

> 🇧🇩 **সহজ বাংলায়:** Register মানে একসারি সুইচ। একটা সুইচ বদলাতে গিয়ে বাকিগুলোতে যেন হাত না লাগে, এটাই পুরো খেলা।

**What / How (ki/kivabe):** For bit `n`: **set** `reg |= (1u << n);` **clear** `reg &= ~(1u << n);` **flip** `reg ^= (1u << n);` **test** `if (reg & (1u << n))`. Write a field of 3 bits: first clear with a mask, then put the value in: `reg = (reg & ~(7u << 4)) | ((val & 7u) << 4);` (without `& 7u` a value that is too big spills into the next bits). Count the ones: `while (x) { x &= x - 1; count++; }`, because each round removes the lowest one. Say two more things: use `1u` and not `1`, and `|=` is read, change, write, so an interrupt in the middle can lose a change.

**Real-world scenario:** "Is x a power of two?" `x != 0 && (x & (x - 1)) == 0`. 8 is 1000 and 7 is 0111, so together they give 0.

**Interview line:** "I mask only my bits and leave the rest untouched, and I remember that read-modify-write is not atomic." (বাংলা মানে: শুধু নিজের bit ধরি, আর মনে রাখি মাঝখানে interrupt ঢুকতে পারে।)

**Trap:** `reg = (1 << n);` It sets your bit and switches off all the others.

### Q: AI wrote a driver for this sensor. What do you check?

> 🇧🇩 **সহজ বাংলায়:** Code দেখতে ঠিক, compile-ও হয়। কিন্তু AI datasheet না পড়ে আন্দাজে register-এর ঠিকানা বসাতে পারে। তাই datasheet খুলে সংখ্যা ধরে ধরে মেলাও।

**What / How (ki/kivabe):** AI is good at the shape of a driver and weak at the exact numbers of your chip. Check in this order. (1) **Addresses, bits and waiting times** against the datasheet, one by one, and the list of known chip faults too. (2) **Every wait has an end:** what if the sensor never answers? (3) What is called from an interrupt, and is it allowed there? (4) Shared data: `volatile`, atomic or a lock? (5) Memory: stack size, no `malloc` in a loop. (6) Then look at the wire with a **logic analyser**; it does not lie. Pull the cable out while it runs. Also ask whether the company allows its code or a secret datasheet to be given to an AI tool.

**Real-world scenario:** The driver waits for "ready" with `while(!ready);`. On the table it always works. In a factory a cable comes loose and the whole machine stops.

**Interview line:** "I check each register and timing against the datasheet, make sure every wait has a timeout, and confirm it on a logic analyser." (বাংলা মানে: সংখ্যা datasheet-এ মেলাই, প্রতিটা অপেক্ষার শেষ রাখি, আর তারে কী যাচ্ছে নিজে দেখি।)

**Trap:** "It compiled and the value looks right." One right value on one warm day proves little.

## Part 15: Game developer

### Q: What rounds does a game developer interview usually have?

> 🇧🇩 **সহজ বাংলায়:** তোমার বানানো একটা game চালিয়ে দেখে, তারপর C# বা C++, একটু অঙ্ক, আর "game আটকে আটকে চলে, কেন?" কোথাও একটা ছোট game বানিয়ে আনতে দেয়।

**What / How (ki/kivabe):** Common parts: your **own game** (playable, with a short video), engine questions (Unity with C#, or Unreal with C++), some **maths** (vectors, angles, distance), a **performance** question, a small task to take home, and a talk with designers. The studio looks for two things: do you finish, and can you explain why it feels good? Rules about AI differ: at least one big studio says no AI in interviews and tests unless the test allows it, while others want people who use it every day. Ask before each round.

**Real-world scenario:** One small game that is finished, with a menu, sound and an end, beats five big ones that stop at the first level.

**Interview line:** "May I ask whether the test allows AI tools, which engine version you use, and whether you prefer a small finished game or a technical demo?" (বাংলা মানে: AI চলবে কি না, কোন engine, আর কী দেখতে চান, আগে জেনে নিই।)

**Trap:** Sending a project that does not open. Send a build that runs, and a one-minute video.

### Q: The game stutters. How do you find out why?

> 🇧🇩 **সহজ বাংলায়:** 60 FPS মানে প্রতিটা ছবির জন্য 16.7 millisecond। গড় ঠিক থাকলেও একটা ছবি 60 millisecond নিলে চোখে ধরা পড়ে। তাই গড় নয়, সবচেয়ে খারাপ ছবিটা দেখো।

**What / How (ki/kivabe):** (1) Set the budget: 1000 / 60 = **16.7 ms**; at 30 FPS it is 33.3 ms. (2) Measure on the **real phone** with the profiler, not in the editor. (3) Look at the slow frames, not at the average. (4) Is it the CPU or the GPU? They work side by side, so the slower one decides. (5) CPU spikes in Unity: garbage collection from new strings, lists and LINQ in `Update`; many `Instantiate` calls; loading a file. GPU: too many layers drawn over each other, heavy shaders, big screen size. (6) Change one thing and measure again.

**Real-world scenario:** Every four seconds there is a small stop. The score text was built again in every frame: `"Score: " + score`. Now it changes only when the score changes, and the stop is gone.

**Interview line:** "I set a frame budget, profile on the device, look at the worst frames, and find out whether the CPU or the GPU is over it." (বাংলা মানে: সময়ের সীমা ঠিক করি, আসল phone-এ মাপি, সবচেয়ে খারাপ ছবিটা ধরি।)

**Trap:** Making the 3D models smaller as a first step. If the CPU is slow, nothing changes.

### Q: Why does the character run faster on a better phone?

> 🇧🇩 **সহজ বাংলায়:** প্রতি ছবিতে 1 পা হাঁটলে, যে phone সেকেন্ডে 120টা ছবি দেখায় সেখানে সে দ্বিগুণ হাঁটে। তাই "প্রতি ছবিতে" নয়, "প্রতি সেকেন্ডে" কত হাঁটবে বলো।

**What / How (ki/kivabe):** Multiply by the time since the last frame: `position += speed * Time.deltaTime`. Speed is now per **second**. In Unity: input and movement you see go in `Update`; **physics** goes in `FixedUpdate`, which runs in equal steps (0.02 seconds by default); the camera that follows goes in `LateUpdate`. Read a key press in `Update`, because `FixedUpdate` may miss it. If one frame takes very long, limit the step, or the player goes through the wall.

**Real-world scenario:** 5 metres per second. At 60 FPS each step is about 8.3 cm, at 120 FPS about 4.2 cm. After one second both have walked 5 metres.

**Interview line:** "Movement is speed times delta time, physics runs in the fixed step, and input is read every frame." (বাংলা মানে: গতি সময় দিয়ে গুণ, physics সমান ধাপে, আর চাপ দেখি প্রতি ছবিতে।)

**Trap:** Multiplying a mouse movement by delta time. It is already the movement of that frame.

### Q: What is object pooling, and when do you not need it?

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা গুলির জন্য নতুন গুলি বানিয়ে ফেলে দেওয়া নয়। 30টা গুলি আগে থেকে রাখো, ছোড়ো, আবার তুলে নাও। চায়ের দোকানের কাপের মতো।

**What / How (ki/kivabe):** Making and destroying objects costs time and leaves garbage, and that gives a spike in the middle of a fight. A **pool** makes them early, switches them off and gives them out again. Unity has one ready: `ObjectPool<T>` in `UnityEngine.Pool`. The bugs are always in the **reset**: old speed, old life, an old trail, a listener that was added twice. Decide what happens when it is empty: make more, or use the oldest one again. You do **not** need it for things that appear once, such as a boss. Measure first.

**Real-world scenario:** A bullet comes back from the pool and flies sideways, because it still has the speed from its last life. One line in the reset fixes it.

**Interview line:** "I pool things that appear often, reset every bit of state on reuse, and only after the profiler shows that spawning is the cost." (বাংলা মানে: যা বারবার আসে শুধু সেটাই, আর ফেরত নেওয়ার সময় সব মুছে নিই।)

**Trap:** Forgetting that a pooled object is never destroyed, so `OnDestroy` never cleans up.

### Q: How does an online game hide the delay?

> 🇧🇩 **সহজ বাংলায়:** তুমি যাকে দেখছ, সে আসলে একটু আগের। তাই নিজের চরিত্র সাথে সাথে নড়ে (আন্দাজ), অন্যদের একটু দেরিতে মসৃণ করে দেখায়, আর গুলির বিচারে server সময় একটু পেছনে নেয়।

**What / How (ki/kivabe):** Four tricks. (1) **Prediction:** your own move shows at once, before the server answers. (2) **Correction:** the server sends the true position; if yours differs, go back to it and play your later inputs again. (3) **Interpolation:** other players are shown a little in the past, about 100 ms, moving smoothly between two known points. (4) **Lag compensation:** for a shot, the server looks at where the target was when you fired. Fighting games often use **rollback**: guess the other player's input and replay if the guess was wrong. Strategy games often send only the commands (**lockstep**).

**Real-world scenario:** You ran behind a wall and still got hit. On the screen of the other player you were still outside. Somebody must lose; the game chose the one who was hiding.

**Interview line:** "Predict my own player, correct from the server, show others slightly in the past, and rewind time on the server to judge a hit." (বাংলা মানে: নিজেরটা আন্দাজে, অন্যেরটা একটু দেরিতে, আর বিচার হয় সময় পিছিয়ে।)

**Trap:** "Use a faster server." Distance is the problem; light also needs time.

### Q: A player changes the score in memory. How do you stop cheating?

> 🇧🇩 **সহজ বাংলায়:** Phone player-এর হাতে, তাই phone-কে বিশ্বাস করা যাবে না। Phone বলবে "আমি গুলি করলাম", server ঠিক করবে লাগল কি না।

**What / How (ki/kivabe):** The client sends what the player **wants**, not the **result**. The server checks: is this speed possible, was the gun ready, does he own this item? Coins, purchases and rank live only on the server, and a purchase is checked with the store before the item is given. For a small offline game do not spend months on it: hide the values a little and protect only the leaderboard, for example by throwing out scores that are impossible for the time played. Say the price: a server for every match costs money, so many small games let one player be the host, and then the host can cheat.

**Real-world scenario:** The message "add 5,000 coins" is a hole. The message "I finished level 7" lets the server work out the coins itself.

**Interview line:** "The client sends intentions, the server decides results, and anything worth money never lives only on the device." (বাংলা মানে: Phone ইচ্ছা জানায়, ফল ঠিক করে server।)

**Trap:** Only hiding the code. It slows people down, but it does not stop them.

### Q: "The jump feels bad." How do you fix it?

> 🇧🇩 **সহজ বাংলায়:** অঙ্কে ঠিক, হাতে ভুল। Player একটু দেরিতে বা একটু আগে চাপে, আর game "না" বলে দেয়। ভালো game একটু ছাড় দেয়।

**What / How (ki/kivabe):** Ask or watch: too slow, too floaty, or "I pressed and it did not jump"? Then the known tools: **coyote time**, you may still jump for about 0.1 seconds after leaving the edge; **jump buffer**, a press just before landing still counts; faster falling than rising; a short press gives a low jump; and an answer at once: sound, dust, a small squash. Put the numbers where a designer can change them while the game runs. Test it with a new player and say nothing.

**Real-world scenario:** Players say "the button does not work". The record shows that they press 60 ms after leaving the edge. The button is fine, the rule was too strict.

**Interview line:** "I find out what feels wrong, then add coyote time and a jump buffer, and put the values where the designer can tune them live." (বাংলা মানে: একটু দেরি আর একটু আগের চাপও মেনে নিই, আর সংখ্যাগুলো designer-এর হাতে দিই।)

**Trap:** "The code is correct." A game is judged by the hand, not by the code.

### Q: The game must run on a cheap phone. What do you do?

> 🇧🇩 **সহজ বাংলায়:** আমাদের দেশের অনেক player-এর phone সস্তা, net-ও মাপা। তোমার ভালো phone-এ চলা কিছু প্রমাণ করে না। সবচেয়ে সস্তা phone-টা প্রথম দিন থেকে টেবিলে রাখো।

**What / How (ki/kivabe):** Decide the lowest phone at the start and test on it every week. **Memory:** pictures take the most; compress them (ASTC), use smaller sizes, load each level apart, and unload it. When memory runs out, the phone closes the game without a message. **Drawing:** fewer different materials, a texture atlas, light that is baked in, fewer see-through layers. **Heat:** a phone that gets hot becomes slower, so 30 FPS that stays is better than 60 that falls. **Size:** a small first download, and the rest later on Wi-Fi. Give a low, middle and high setting and choose it by the phone.

**Real-world scenario:** It runs well for three minutes and then slows down. No leak: the phone is hot. A test of 20 minutes finds it, a test of one minute never does.

**Interview line:** "I pick the weakest target phone first, budget memory and frame time for it, and test for twenty minutes because of heat." (বাংলা মানে: সবচেয়ে দুর্বল phone ধরে মাপ ঠিক করি, আর গরম হওয়া পর্যন্ত চালাই।)

**Trap:** Leaving it for the last month. Then every picture has to be made again.

### Q: How do you use AI when you make games?

> 🇧🇩 **সহজ বাংলায়:** AI দিয়ে ছোট যন্ত্র আর খসড়া বানাও, কিন্তু যা player দেখে বা শোনে সেখানে সাবধান। কার ছবি থেকে শেখা, দোকানে জানাতে হবে কি না, এসব প্রশ্ন আছে।

**What / How (ki/kivabe):** Split it in two. **Behind the scenes:** editor tools, test data, first versions of code, searching a log. Useful, and you check it as always: allocations in `Update`, old API names, code that works in the editor but not on a phone. **What the player sees:** pictures, voices, text. Here ask about rights, the style of the game, the rule of the studio, and the rule of the shop; Steam, for example, asks you to declare AI content that players see. A character that talks with a model inside the game also needs limits: cost per player, delay, and what it must never say. Do not say "AI made my game"; say what you decided.

**Real-world scenario:** AI writes an enemy that finds the player with a search through all objects in every frame. It works with 3 enemies and dies with 60. You find it because you measured.

**Interview line:** "I use it for tools and first drafts, profile what it writes, and follow the studio's rule for anything players see or hear." (বাংলা মানে: যন্ত্র আর খসড়ায় কাজে লাগাই, মেপে নিই, আর player যা দেখে সেখানে studio-র নিয়ম মানি।)

**Trap:** Using AI pictures in the test without saying so. Artists sit in the same room.

## Part 16: Support engineer, technical support

### Q: What rounds does a support engineer interview usually have now?

> 🇧🇩 **সহজ বাংলায়:** একটা ভাঙা জিনিস দিয়ে দেখে কোন ক্রমে খোঁজো, একজন রাগী customer-এর সাথে কথা বলায়, একটা email লেখায়, আর কিছু log, SQL বা network-এর প্রশ্ন।

**What / How (ki/kivabe):** Common parts: a **troubleshooting** case, a **written reply** to a customer, a **role play** with an angry person, technical basics (HTTP, logs, simple SQL, Linux or network), and a story about a hard ticket. Easy questions now often go to a chatbot first, so companies look for people who handle the rest: unclear problems, upset customers, and mistakes made by the bot. In some places they give you an answer drafted by AI and ask you to correct it. In Bangladesh many posts also mean phone calls, visits and installing the software, so ask about shifts and travel.

**Real-world scenario:** "The software does not work." They do not want the solution. They want your first three questions.

**Interview line:** "May I ask how tickets reach the team, what the bot already answers, and whether the role has night shifts or customer visits?" (বাংলা মানে: কোন কাজ bot করে, কোনটা আমার, আর রাত বা বাইরে যাওয়া আছে কি না।)

**Trap:** Calling it "a way into a developer job". Maybe it is true, but say first why this work is good.

### Q: A customer writes: "I click login and nothing happens." What do you do?

> 🇧🇩 **সহজ বাংলায়:** আন্দাজে "cache মুছুন" বলো না। আগে তিনটা জিনিস জানো: একজনের, না সবার? কবে থেকে? কী বদলেছে? তারপর এমন প্রশ্ন করো যাতে অর্ধেক কারণ একবারে বাদ যায়।

**What / How (ki/kivabe):** (1) **How big:** one user, one company or everybody? If everybody, it is an incident; tell the team now. (2) **When and what changed:** new version, new password, new office network? (3) **Cut in half:** another browser, another network, another user on the same computer. (4) **See it yourself:** open the Network tab of the browser. No request: the page or an add-on stops it. 401: wrong login. 403: known, but not allowed. 429: too many tries. 500: our server; look for the request id in the log. (5) Tell the customer what you found and when you will write again. (6) Write down the reason, so that the next person needs two minutes.

**Real-world scenario:** It fails only in one office, and only with one browser. An add-on for blocking ads stops our login script. You find it in three questions, without touching the server.

**Interview line:** "First I find out how many are affected and what changed, then each question I ask cuts the possible causes in half." (বাংলা মানে: কতজনের, কী বদলেছে; তারপর প্রতি প্রশ্নে অর্ধেক কারণ বাদ।)

**Trap:** "Please clear your cache and try again" as the first line. The customer has heard it ten times.

### Q: Role play: the customer is shouting. The system has been down for two hours.

> 🇧🇩 **সহজ বাংলায়:** আগে মানুষ, পরে যন্ত্র। বাধা দিও না, "শান্ত হোন" বোলো না। ক্ষতিটা নিজের মুখে বলো, তারপর বলো এখন কী হচ্ছে আর কখন আবার জানাবে।

**What / How (ki/kivabe):** (1) Listen to the end. (2) Say the **damage** in your own words: "Your shop could not take payments since ten o'clock." (3) Say sorry for that, one time, without excuses and without blaming another team. (4) Say what you **know**, what you do **not** know, and what is being done. (5) Give a time for the **next message**, not for the repair, and keep it, even when there is nothing new. (6) Offer a way to work until then, if there is one. If the person insults you: calm, polite, one clear limit, then a senior.

**Real-world scenario:** "I do not have the repair time yet. I will call you at 12:30 with news, even if it is not fixed. Until then you can take orders on the paper form; I am sending it now."

**Interview line:** "Two hours without payments is serious, and I am sorry. I do not have a repair time yet, but I will call you at 12:30 either way." (বাংলা মানে: ক্ষতিটা মানি, যা জানি না সেটাও বলি, আর পরের ফোনের সময় দিই।)

**Trap:** Promising "it will be fixed in ten minutes" only to end the call. The second call is worse.

### Q: When do you escalate, and what do you write?

> 🇧🇩 **সহজ বাংলায়:** দুটো ভুল: সবকিছু ওপরে পাঠানো, আর নিজের কাছে তিন দিন ধরে রাখা। টাকা, data বা অনেক মানুষের সমস্যা হলে সাথে সাথে। পাঠানোর সময় এমনভাবে লেখো যেন developer-এর একটাও প্রশ্ন না থাকে।

**What / How (ki/kivabe):** **At once:** data lost or seen by the wrong person, money wrong, many customers down. **After a set time:** when you have done your steps and it does not move, or the promised time is near. The note has: one line on what is broken; **who and how many**; steps to repeat it; what should happen and what happens; time with time zone, version, account id and request id; what you **already tried**; a way around, if any; and what you need, by when. No passwords and no full card numbers. You stay the one who talks to the customer.

**Real-world scenario:** "Login broken, please check urgently" comes back with five questions. "Since 10:05, all users of company 311, error 500, request id 8f2c, began after version 4.2, other companies fine" is taken at once.

**Interview line:** "I escalate early for data, money or many users, and I send steps, impact, request ids and what I already ruled out." (বাংলা মানে: Data, টাকা বা অনেক মানুষ হলে সাথে সাথে; সাথে প্রমাণ আর কী কী বাদ দিয়েছি।)

**Trap:** Passing the ticket on and forgetting the customer. For them you are the company.

### Q: Here is a reply drafted by AI. Would you send it?

> 🇧🇩 **সহজ বাংলায়:** ভাষা সুন্দর, আত্মবিশ্বাসও আছে, আর ঠিক এ কারণেই বিপদ। আগে দেখো কথাটা সত্যি কি না, তারপর এমন কিছু কথা দিয়ে ফেলেছে কি না যা আমরা দিতে পারি না।

**What / How (ki/kivabe):** Read it in this order. (1) **True?** Does this button or setting exist in the customer's version? Check it. (2) **Promise?** A refund, a date, a discount that nobody approved? The company may have to keep it. (3) **The question:** does it answer what was asked, or only a similar question? (4) **Private:** does it show another customer's data or an inside note? (5) **Tone:** a cheerful "Great question!" to someone who lost money is an insult. (6) **Next step:** one clear action. Then correct it, and report the mistake, so that the help text or the bot gets better. One wrong article makes a hundred wrong answers.

**Real-world scenario:** The draft says "You will get your refund in 24 hours." The rule is 7 working days. One word from the bot, and next week you have an angry customer with proof.

**Interview line:** "I check the facts and the promises before the tone, fix the draft, and then fix the article it learned from." (বাংলা মানে: আগে সত্যি আর কথা দেওয়া, পরে ভাষা; শেষে যে লেখা থেকে ভুলটা এল, সেটাও ঠিক করি।)

**Trap:** Only correcting the grammar.

### Q: Ten tickets are open and your shift has just started. Which one first?

> 🇧🇩 **সহজ বাংলায়:** যে সবচেয়ে জোরে চেঁচায় সে নয়, যার ক্ষতি সবচেয়ে বেশি আর সময় সবচেয়ে কম। দশটা একবার পড়ো, পাঁচ মিনিট, তারপর ক্রম।

**What / How (ki/kivabe):** First read all of them, five minutes. Look for the same problem in several: three tickets with the same error may be one incident. Then order by **damage** (money, data, how many people), by **time left** in the promise (SLA), and by whether there is **another way** to work. Send a short first answer to the ones that must wait: "I have it, I will write by 3 pm." Answer the two-minute ones together. Tell your lead early when a promise will be missed, not after it.

**Real-world scenario:** An important customer wants a new logo colour today. A small shop cannot take payments. The shop goes first, and the big customer gets a time.

**Interview line:** "I scan all of them for a common cause, then order by damage and time left, and everybody who waits gets a time from me." (বাংলা মানে: আগে সব পড়ি, মিল খুঁজি, ক্ষতি আর সময় ধরে সাজাই, বাকিদের সময় বলি।)

**Trap:** Starting at the top and working down.

### Q: You may read the production database. A customer says an order is missing. What do you do?

> 🇧🇩 **সহজ বাংলায়:** শুধু দেখো, কিছু বদলিও না। Customer-এর নাম নয়, id ধরে খোঁজো। আর "নেই" বলার আগে দেখো: অন্য অবস্থায়, অন্য তারিখে, না অন্য account-এ আছে কি না।

**What / How (ki/kivabe):** Use a read-only login and, if there is one, the copy (replica). Always put a filter and a limit: `SELECT id, status, created_at FROM orders WHERE customer_id = 311 AND created_at >= '2026-12-29' ORDER BY id DESC LIMIT 20;` Think of the usual reasons: the time zone (our database is in UTC, Dhaka is 6 hours ahead), a cancelled or draft status that the page hides, a second account with another phone number, a payment that went through while the order failed. Then the log with that time. If something must be changed, a second person checks it, it is written down, and it is done by the agreed tool, not by hand at night.

**Real-world scenario:** The customer ordered at 2 am on the 30th. In the database it is 8 pm on the 29th. The report by date does not show it. Nothing is lost.

**Interview line:** "Read-only, by id, with a limit. I check time zone, status and a second account before I say that it does not exist." (বাংলা মানে: শুধু পড়ি; সময়, অবস্থা আর অন্য account দেখে তবেই বলি নেই।)

**Trap:** Running an `UPDATE` to "help quickly", with no `WHERE` and no second pair of eyes.

### Q: The same question comes forty times a month. What do you do?

> 🇧🇩 **সহজ বাংলায়:** চল্লিশবার ভালো করে উত্তর দেওয়া কাজ নয়, একচল্লিশতমটা যেন না আসে সেটাই কাজ। গোনো, দেখাও, আর যেখানে সমস্যা সেখানে ঠিক করাও।

**What / How (ki/kivabe):** (1) **Count** it: give it a label, note how many and how many minutes each. (2) Ask why people have to ask: the button is hidden, the message is unclear, or it is a real bug. (3) Fix it at the best place: **the product** first (a clearer text costs one hour), then a **help article** in the words that customers use, then the bot. (4) Take it to the product team with numbers and three real sentences from customers, not with "people complain a lot". (5) Count again a month later.

**Real-world scenario:** "Where is my invoice?" 40 times, 6 minutes each: 4 hours a month. A link in the payment email needs one hour, one time.

**Interview line:** "I count it, bring the product team the numbers and real quotes, and check a month later whether it went down." (বাংলা মানে: গুনি, সংখ্যা আর customer-এর কথা দেখাই, এক মাস পরে আবার গুনি।)

**Trap:** Being proud of how fast you answer it.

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
