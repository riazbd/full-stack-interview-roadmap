# 🗺️ ROLES & DOMAINS — Gap Fill Poster · Missing + Shallow Made Visible

⬅ [README](../README.md) · [Gap audit](../GAP-AUDIT.md) · [Topic file](../topics/roles-and-domains.md) · 🎧 [Audio script](../audio/scripts/roles-and-domains.md) · [Master map](master-map.md) · [Software engineering poster](software-engineering.md)

> 🇧🇩 **কীভাবে পড়বা:** Audit-এ 61টা role/domain-এর 16 deep, 28 shallow, 17 missing ছিল। এই poster missing/shallow গুলোর এক-নজর মানচিত্র। আগে বাংলা, তারপর 🔵 English line জোরে। গভীর Q&A topic ফাইলে।

> **Legend:** 🎯 আসলে যা দেখছে · 🔵 মুখে বলার line · 🔴 trap · 🟢 কাজে লাগাও · 🟡 সাবধান

## 0. ONE GLANCE — পুরো মানচিত্র

```
╔══════════════════════════════════════════════════════════════════════════════╗
║ DEEP ছিল (16): SWE·senior·FDE·DevOps·ML-AI·backend·frontend·full-stack      ║
║   caching·queues·payments·realtime·observability·refactoring·incident·English║
║ SHALLOW ছিল (28): staff·principal·SRE·platform·data·mobile·QA·tech lead·EM  ║
║   networking/OS·testing·a11y·CWV·search·media·cost·patterns·review·estimate  ║
║ MISSING ছিল (17): solutions arch·product eng·founding·support·consensus     ║
║   data-eng·geo·i18n·product sense·A/B·growth·GDPR·OSS·branding·referral    ║
║ এই poster + topic ফাইল = missing/shallow সবগুলোর practisable উত্তর          ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

## 1. ROLE LADDER — senior থেকে principal

> 🇧🇩 সহজ বাংলায়: পদবি না, blast radius: task → feature → system → দলসমূহ → কোম্পানি।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| Senior | এক system-এর মালিক | কোন সিদ্ধান্তে কারা নির্ভর করেছে |
| Staff | একাধিক দলের সমস্যার মালিক | কী থামালে/মেলালে, লিখিত strategy কই |
| Principal | কোম্পানির বহু বছরের বাজি | কোন বাজিতে টাকা/সময় লাগালে, কীতে না বললে |
| Architect | সীমানা + মানদণ্ড | ADR, reversibility, খরচ |
| Tech lead | সিদ্ধান্ত + deadline + দল | Delegation প্রমাণ, scope cut গল্প |
| Eng manager | মানুষ + delivery | 1:1, feedback, hiring বিচার |

🔵 *"Senior owns a system; staff owns a problem across teams, proven by decisions other teams adopted."*
🔴 Trap: বছর দিয়ে staff দাবি। Scope-এর প্রমাণই মুদ্রা।

## 2. CUSTOMER-FACING ROLES — কে কখন

> 🇧🇩 সহজ বাংলায়: SE বিক্রির আগে প্রমাণ, FDE পরে বানায়, support ভাঙলে সামলায়, consultant চুক্তিতে বাঁধে।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| Solutions architect | Constraints থেকে design + খরচ | NFR, migration, failure mode |
| Solutions engineer | POC দিয়ে technical win | Customer data-তে সাফল্যের মাপ আগে ঠিক |
| FDE | Embedded build + outcome | Discovery, productionise, evals |
| Support engineer | Triage, repro, pattern ফেরত | Escalation packet-এর মান |
| Consultant/freelance | SOW, milestone, change pricing | Exclusions লেখা আছে তো |
| Founding engineer | সব কাজ, অনিশ্চয়তায় | Runway/equity/decision rights যাচাই |

🔵 *"I prove fit on the customer's own data, name limits early, and hand over cleanly."*
🔴 Trap: Roadmap feature-কে shipped বলে প্রতিশ্রুতি।

## 3. SPECIALIST ROLES — পাশের চেয়ার

> 🇧🇩 সহজ বাংলায়: Specialist সাজবে না; working knowledge + সীমা বলাটাই senior।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| SRE | SLO/error budget/toil | Burn-rate alert, budget শেষে feature থামে |
| Platform | Golden path, adoption-ই সাফল্য | Time-to-first-deploy |
| Data engineer | Idempotent pipeline, quality gate | Late data, backfill, freshness SLO |
| Mobile | Offline-first, পুরনো version | Sync queue, staged rollout, flags |
| QA/SDET | Risk-based testing | Flake = bug, e2e ছোট ও পবিত্র |
| Security eng | Threat model, blast radius | Assets → boundaries → controls |
| Product engineer | User pain + metric + ছোট slice | কী মাপবে, কখন মারবে feature |

🔵 *"I claim my rows, name my working knowledge of neighbours, and state my limits before you find them."*
🔴 Trap: সব row দাবি করা। দ্বিতীয় প্রশ্নেই ভাঙে।

## 4. NETWORKING — এক বোর্ডে

> 🇧🇩 সহজ বাংলায়: TCP নিশ্চয়তা, UDP তাজা খবর; DNS TTL-এর খেলা; HTTP/3 QUIC।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| TCP | Order + retransmit + congestion control | Head-of-line blocking |
| UDP | Datagram, নিজে recovery | Voice/game/DNS: late = useless |
| DNS | Chain + TTL cache | Migration-এর আগে TTL কমাও, dig দিয়ে যাচাই |
| HTTP/2 | Multiplex over TCP, HPACK | এক packet হারালে সব stream আটকায় |
| HTTP/3 + TLS 1.3 | QUIC/UDP, per-stream loss, 1-RTT | Lossy/mobile network-এ লাভ |
| WS vs SSE vs gRPC | Duplex vs one-way vs typed internal | Reconnect/heartbeat/fan-out পরিকল্পনা |

🔵 *"I pick the weakest realtime tool that fits, and I name what each protocol gives up."*
🔴 Trap: সব জায়গায় WebSocket, scaling গল্প ছাড়া।

## 5. OS + DISTRIBUTED — কঠিন সত্য

> 🇧🇩 সহজ বাংলায়: Partition-এ consistency নয়তো availability; quorum-ই consensus-এর প্রাণ।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| Process/thread/async | Isolate / share+race / I/O লুকানো | Async ≠ parallel; CPU কাজ loop-এর বাইরে |
| Deadlock | 4 শর্ত, একটা ভাঙো | Lock ordering + timeout |
| CAP/PACELC | Partition-এ C/A; নইলে latency/C | Operation অনুযায়ী পছন্দ, logo অনুযায়ী না |
| Raft/Paxos | Leader + log + majority quorum | Odd cluster; নিজে বানাবে না |
| Vector clock/CRDT | Causality + mergeable data | টাকায় strong, note-এ CRDT |
| Retry/outbox/saga | Timeout মানেই সফল হতে পারে | Idempotency key ছাড়া retry না |

🔵 *"CAP is a per-operation choice during partitions; retries carry idempotency keys."*
🔴 Trap: 'আমরা CA' বা blind retry। দুটোই senior screen-এ পড়ে।

## 6. DATA / SEARCH / GEO / MEDIA / i18n

> 🇧🇩 সহজ বাংলায়: Raw অপরিবর্তনীয়, index derived, geo-তে spatial index, upload সরাসরি storage-এ।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| Warehouse/lakehouse | Modelled SQL vs ACID-on-lake | ELT + dbt, raw থেকে remodel |
| Kafka/Spark/Airflow | Log / compute / orchestrator | Idempotent + backfillable |
| Elasticsearch | Inverted index, BM25, analyzer | DB source of truth, index rebuildable |
| Geo | Geohash/PostGIS + exact distance | Bbox prefilter, geocoding cache |
| Media pipeline | Presigned chunked upload → transcode → CDN | Status states, scan, quota |
| i18n | ICU plural, locale format, RTL | Fragment জোড়া না, float money না |

🔵 *"I land raw immutably, treat indexes as rebuildable, and design Bangla rendering from day one."*
🔴 Trap: Elasticsearch-কে primary DB বানানো; dual-write আশায়।

## 7. QUALITY + PRODUCT + CRAFT

> 🇧🇩 সহজ বাংলায়: ঝুঁকি যেখানে, test সেখানে; metric ছাড়া feature অন্ধ।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| Testing | Risk x change rate | Contract/property/load/chaos জায়গামতো |
| Accessibility | Semantic HTML, keyboard, focus | WCAG AA, ARIA শেষ উপায় |
| Core Web Vitals | LCP/INP/CLS আলাদা রোগ | Field data + budget, lab নয় |
| Cost eng | Cost per unit of value | Egress/idle আগে, penny পরে |
| Patterns | সমস্যা আগে, নাম পরে | Rule of three, খরচসহ |
| Review/estimate | ছোট PR; range + unknowns | Scope flex, quality না |
| Product/metrics | Segment → pain → metric → slice | Funnel+cohort, guardrail |
| A/B + growth | Power, duration, peek না | Retention আগে, acquisition পরে |

🔵 *"I test by risk, measure by cohort, and predefine experiment success before peeking."*
🔴 Trap: Coverage % আর দুই দিনের A/B জয়।

## 8. TRUST + CAREER MARKET + GLOBAL

> 🇧🇩 সহজ বাংলায়: Interview পাওয়ার খেলাটাই সবচেয়ে পাতলা ছিল; এখানে সেটা ভরাট।

| জিনিস | এক লাইনে সত্য | 🎯 প্রমাণ/প্রশ্ন |
|---|---|---|
| Privacy/GDPR | কম data, retention, deletion সব store-এ | আইনজীবী না, সেটা বলো |
| Open source | ব্যবহারকারী হিসেবে অবদান | Merged PR > star |
| Portfolio/GitHub | README থেকে run হয় | সৎ role, বানানো metric না |
| Branding | মাপা case study, নিয়মিত | Bait/অনুনয়/ভুয়া expertise না |
| Referral | Forwardable প্রমাণ blurb | অপরিচিতকে vouch করতে বলা না |
| Recruiter screen | Fit/band/timeline/authorisation | গভীরতা পরে, মিথ্যা কখনো না |
| Global comp | Total comp লিখিত, equity সাবধানে | Contractor বনাম EOR হিসাব |
| Visa/relocation | Sponsorship লিখিত যাচাই | ধরে নেওয়া না, লুকানো না |
| Remote async | লেখা update-ই উপস্থিতি | Decision log, RFC |
| Demo/on-call | গল্প + fallback; page-এর মান | Heroics = process bug |

🔵 *"I confirm fit, band, sponsorship and total comp in writing, and I let evidence carry the brand."*
🔴 Trap: সংখ্যা আগে, প্রসঙ্গ পরে। Offer ভাঙে এখানেই।

## 9. DRILLS — জোরে বলো

1. Senior→staff→principal ৯০ সেকেন্ডে, সৎ scope প্রমাণসহ
2. SRE আর product চেয়ার থেকে একই design, ৩ মিনিট করে
3. CAP/PACELC booking বনাম likes, slogan ছাড়া
4. Pipeline: late data + backfill + quality gate, কাগজে ৫ মিনিট
5. Product sense: একটা app, segment-metric-slice-measure
6. Recruiter screen: pitch/band/timeline/authorisation ৬০ সেকেন্ড করে
7. Demo ৩ মিনিট seeded data-তে, fallbackসহ
8. দুটো offer-এর total-comp তুলনা মুখে, equity সাবধানে

## ✅ Coverage checklist — শুধু জোরে বলা হলেই tick

- [ ] Role ladder + customer-facing + specialist চেয়ারগুলো
- [ ] Networking/OS/distributed কঠিন সত্যগুলো
- [ ] Data/search/geo/media/i18n এক লাইন করে
- [ ] Testing/a11y/CWV/cost/patterns/review/estimate
- [ ] Product/metrics/A/B/growth
- [ ] Privacy/OSS/portfolio/branding/referral
- [ ] Recruiter/global comp/visa/async/demo/on-call

## 10. ROLE SELECTION — কোথায় apply করবে

| শক্তি | Role | সিদ্ধান্ত |
|---|---|---|
| সবচেয়ে শক্ত | Senior full-stack / backend / AI-LLM systems | মূল লক্ষ্য |
| মাঝারি-শক্ত | FDE / solutions / product engineer / founding | বেছে বেছে, শর্ত যাচাই |
| Adjacent | Platform / DevOps / SRE | প্রশ্ন সামলাও, গভীরতা বাড়াও |
| এখন না | Data/mobile/QA/security specialist, staff/principal/EM title | দাবি না, দিক হিসেবে রাখো |

## 11. NUMBERS BOX — মুখস্থ সংখ্যা

```text
99.9% SLO ≈ 43 min/month error budget · quorum = majority, odd cluster
LCP < 2.5s · INP < 200ms · CLS < 0.1 (Core Web Vitals thresholds)
TLS 1.3 = 1-RTT handshake · DNS migration: TTL আগে কমাও
A/B: metric+power+duration আগে, peek নয় · estimate = range + unknowns
```

## 12. Q-BY-Q WALL A: প্রতিটা role প্রশ্ন, এক সারিতে সিদ্ধান্ত

> 🇧🇩 সহজ বাংলায়: Topic ফাইলের ৫৬টা প্রশ্নের প্রতিটার জন্য এই দেয়ালে একটা করে সারি: সিদ্ধান্তের নিয়ম, ফাঁদ, আর মুখে বলার লাইন। সারি মুখস্থ নয়, নিয়মটা নিজের প্রমাণে বসাও।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ | 🔵 লাইন |
|---|---|---|---|
| Staff vs senior | Scope বাড়ে: system থেকে একাধিক দলের সমস্যা; প্রমাণ = অন্য দল গ্রহণ করেছে এমন সিদ্ধান্ত | বছর গুনে দাবি | "Senior owns a system; staff owns a problem across teams." |
| Principal vs staff vs architect | Principal = বহু বছরের বাজি; staff = দলজুড়ে সমস্যা; architect = সীমানা আর মানদণ্ড | তিনটাকে এক পদবি ভাবা | "The difference is blast radius and time horizon." |
| Solutions architect | Constraints আগে: NFR, খরচ, migration, failure mode; তারপর diagram | শুধু box আঁকা, সংখ্যা ছাড়া | "Give me the constraints and I will price two designs." |
| Solutions/sales vs FDE vs support | বিক্রির আগে প্রমাণ, পরে বানানো, ভাঙলে সামলানো: দায় কার, সেটাই পার্থক্য | সবাইকে "customer-facing" বলে গুলানো | "The difference is who owns the outcome after signing." |
| SRE: SLO, error budget, toil | 99.9% ≈ মাসে 43 min budget; budget শেষ হলে feature থামে, reliability কাজ আগে | SLO 100% দাবি; toil-কে গর্ব ভাবা | "Error budget is the permission slip for change." |
| Platform engineer | Golden path: নতুন service চালু হতে কত মিনিট; adoption-ই সাফল্যের মাপ | কেউ ব্যবহার করে না এমন platform | "A platform nobody adopts is a hobby." |
| Data engineer core | Idempotent pipeline, freshness SLO, late data আর backfill পরিকল্পনা | শুধু SQL জানলেই data engineer দাবি | "Every pipeline must survive a rerun." |
| Mobile survival (Flutter/RN/native) | Offline-first, পুরনো version বেঁচে থাকে, staged rollout, sync queue | Web-এর মতো ধরে নেওয়া যে সবাই update করেছে | "Old versions live for months; design for them." |
| QA/SDET | ঝুঁকি যেখানে test সেখানে; flake মানেই bug; e2e ছোট আর পবিত্র | Test সংখ্যা দিয়ে মান মাপা | "I test by risk, not by count." |
| Security engineer vs secure coding | Threat model: assets, boundaries, controls; secure coding তার এক অংশ | শুধু OWASP তালিকা মুখস্থ | "Start from assets and trust boundaries." |
| Tech lead | সিদ্ধান্ত + deadline + দল; delegation-এর প্রমাণ, scope cut-এর গল্প | সব code নিজে লেখা hero | "My job is the team's output, not my commits." |
| Engineering manager | মানুষ + delivery: 1:1, feedback, hiring বিচার, খারাপ খবর আগেভাগে | সেরা coder মানেই manager | "Management is a different craft, not a promotion prize." |
| Product engineer | User pain, metric, ছোট slice; feature মারার শর্ত আগেই ঠিক | Ticket পালন করাই কাজ ভাবা | "What metric moves, and when do we kill it?" |
| Founding engineer | সব কাজ অনিশ্চয়তায়; runway, equity, decision rights লিখিত যাচাই | উত্তেজনায় শর্ত না পড়া | "Show me runway and decision rights in writing." |
| Consultant/freelance | SOW, milestone, exclusions লেখা; change মানেই নতুন দাম | মুখের কথায় scope বাড়তে দেওয়া | "Exclusions in writing protect both sides." |
| Support engineer | Triage, repro, pattern ফেরত product দলে; escalation packet-এর মান | Support-কে ছোট কাজ ভাবা | "Support sees production truth first." |

> 🇧🇩 সহজ বাংলায় মনে রাখো: পদবি নয়, দায়ের আকার। কোন চেয়ারে বসলে কোন প্রশ্নে আটকাবে, সেটা আগেই জানা থাকলে সৎ সীমা বলা সহজ হয়।

## 13. Q-BY-Q WALL B: networking, OS, distributed

> 🇧🇩 সহজ বাংলায়: এই অংশের প্রতিটা উত্তরে একটা করে বিনিময় থাকে: কী পেলে, কী ছাড়লে। বিনিময় না বললে উত্তর অর্ধেক।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ | 🔵 লাইন |
|---|---|---|---|
| TCP vs UDP | Late data useless হলে UDP (voice, game); order আর নিশ্চয়তা লাগলে TCP | সব জায়গায় TCP নিরাপদ ভাবা | "Late is useless for voice; order is everything for money." |
| DNS deep | Chain + TTL cache; migration-এর দিনগুলো আগে TTL কমাও, dig দিয়ে যাচাই | TTL না কমিয়ে record বদলানো | "Lower the TTL days before you move." |
| HTTP/2, HTTP/3, TLS | H2 multiplex কিন্তু TCP head-of-line; H3 QUIC per-stream loss; TLS 1.3 এক RTT | Version নম্বর মুখস্থ, কারণ ছাড়া | "HTTP/3 fixes loss blocking, not everything." |
| WebSocket vs SSE vs polling vs gRPC | Duplex লাগলেই WS; একমুখী update-এ SSE; typed internal-এ gRPC; polling শেষ উপায় নয়, কখনো ঠিক উপায় | সব realtime মানেই WebSocket | "I pick the weakest realtime tool that fits." |
| Process vs thread vs async | Process isolate করে, thread share করে race আনে, async I/O লুকায় কিন্তু CPU কাজ আটকায় | Async মানেই parallel ভাবা | "Async hides waiting; it does not add cores." |
| Scheduling + deadlock | Deadlock-এর ৪ শর্তের একটা ভাঙো: lock ordering সবার আগে, timeout বাঁচার পথ | শুধু "lock ব্যবহার করব না" বলা | "One global lock order kills most deadlocks." |
| CAP + PACELC | Partition-এ C না A; partition না থাকলে latency না consistency; operation অনুযায়ী | "আমরা CA system" স্লোগান | "CAP is chosen per operation, not per logo." |
| Raft/Paxos | Leader + log + majority quorum; odd সংখ্যার cluster; নিজে বানাবে না | Consensus নিজে লেখার প্রস্তাব | "Quorum is majority; odd clusters avoid ties." |
| Vector clock, CRDT, consistency | টাকায় strong, note-এ CRDT merge; causality ঘড়ির সময় নয় | সব জায়গায় eventual, হিসাবেও | "Money gets strong consistency; notes can merge." |
| Timeout, retry, idempotency | Timeout মানেই ব্যর্থ নয়, সফল হতে পারে; retry-তে idempotency key বাধ্যতামূলক | Blind retry-তে double charge | "No idempotency key, no retry." |

| সংখ্যা | মানে | কোথায় কাজে লাগে |
|---|---|---|
| 99% / 99.9% / 99.95% | মাসে প্রায় 7.3h / 43m / 21.6m downtime budget | SLO বাছাই, খরচের হিসাব |
| TLS 1.3 handshake | 1 RTT, resumption-এ 0-RTT (replay ঝুঁকিসহ) | Latency উত্তরে |
| DNS TTL 60s বনাম 3600s | ছোট TTL = দ্রুত বদল, বেশি query | Migration পরিকল্পনা |
| Quorum 3 node | 2-এর সম্মতি, 1 node মরলেও চলে | Raft/DB cluster আকার |
| Quorum 5 node | 3-এর সম্মতি, 2 node মরলেও চলে, লেখা ধীর | কখন 5, কখন 3 |

## 14. Q-BY-Q WALL C: data, search, geo, media, i18n

> 🇧🇩 সহজ বাংলায়: Raw data অপরিবর্তনীয় রাখো, index আবার বানানো যায় এমন রাখো, আর বাংলা লেখা প্রথম দিন থেকেই ভাবো।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ | 🔵 লাইন |
|---|---|---|---|
| Warehouse vs lake vs lakehouse, ETL vs ELT | Modelled SQL বনাম ACID-on-lake; ELT-তে raw আগে, remodel পরে | Raw ফেলে দিয়ে শুধু report রাখা | "Land raw first; remodel forever after." |
| Kafka, Spark, Airflow | Log, compute, orchestrator: তিনটা তিন কাজ; idempotent + backfillable | তিনটাকে এক "big data" শব্দে গুলানো | "Kafka remembers, Spark computes, Airflow schedules." |
| Search/Elasticsearch relevance | Inverted index, BM25, analyzer; DB source of truth, index rebuildable | ES-কে primary DB বানানো, dual-write আশা | "The index is derived; the database is truth." |
| Maps/geo | Geohash/PostGIS prefilter, তারপর exact distance; bbox আগে, হিসাব পরে | সব row-তে distance হিসাব | "Prefilter with the index, verify with maths." |
| File/media pipeline | Presigned chunked upload সরাসরি storage-এ, transcode queue, CDN, status states | Server দিয়ে বড় file টানা | "Bytes go to storage; metadata goes to me." |
| i18n/l10n | ICU plural, locale format, RTL; বাক্যের টুকরো জোড়া নয়; টাকায় float নয় | String জোড়া দিয়ে বাক্য বানানো | "Whole sentences translate; fragments break." |

| বাংলা বাস্তবতা | নিয়ম |
|---|---|
| বাংলা সংখ্যা ও তারিখ | Locale format ব্যবহার, হাতে বানানো নয় |
| নামের ক্রম | সব সংস্কৃতিতে first/last এক নয়; একটা display name রাখো |
| ঠিকানা | জেলা/উপজেলা কাঠামো free text-এর পাশাপাশি, জোর করে বিদেশি ছক নয় |
| Font rendering | Conjunct ভাঙে কিনা আসল device-এ দেখো, emulator-এ নয় |

## 15. Q-BY-Q WALL D: quality, product, craft

> 🇧🇩 সহজ বাংলায়: ঝুঁকি যেখানে, পরীক্ষা সেখানে; মাপ ছাড়া feature অন্ধ; আর অনুমান মানে range, একটা সংখ্যা নয়।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ | 🔵 লাইন |
|---|---|---|---|
| Testing deep | Risk গুণ change rate; contract, property, load, chaos জায়গামতো | Coverage শতাংশই মান ভাবা | "Coverage is a clue, not a verdict." |
| Accessibility WCAG | Semantic HTML, keyboard, focus দেখা যায়; ARIA শেষ উপায়; AA লক্ষ্য | Div দিয়ে button বানানো | "Semantic HTML first; ARIA last." |
| Core Web Vitals | LCP 2.5s, INP 200ms, CLS 0.1; field data, lab নয়; budget আগে | শুধু Lighthouse score তাড়া | "Field data over lab scores." |
| Cost engineering/FinOps | Cost per unit of value; egress আর idle আগে, penny পরে | সস্তা instance, দামি egress | "Measure cost per order, not per server." |
| Design patterns | সমস্যা আগে নাম পরে; rule of three; প্রতিটা pattern-এর খরচ বলো | Pattern-এর নাম ছোড়া | "Name the problem before the pattern." |
| Code review as leadership | ছোট PR, দ্রুত প্রথম মন্তব্য, প্রশ্ন আকারে আপত্তি, প্রশংসা নির্দিষ্ট | 2000 লাইনের PR, নীরবতা | "Small PRs get real reviews." |
| Estimation | Range + unknowns + কী বাদ; scope নমনীয়, quality নয় | একটা তারিখে শপথ | "An estimate is a range with named unknowns." |
| Product sense | Segment, pain, metric, ছোট slice, guardrail | সবার জন্য feature | "Who hurts, how often, what moves?" |
| Metrics/analytics | North Star একটা, funnel আর cohort আলাদা, guardrail সঙ্গে | Vanity সংখ্যা: মোট user | "Cohorts tell truth; totals flatter." |
| A/B testing | Metric, power, duration আগে; peek নয়; একবারে এক বদল | দুই দিনে জয় ঘোষণা | "Predefine success before peeking." |
| Growth engineering | Retention আগে acquisition পরে; ফুটো বালতিতে পানি নয় | শুধু signup বাড়ানো | "Fix the bucket before pouring." |

| A/B হিসাব | নিয়ম |
|---|---|
| Baseline conversion 5%, উন্নতি ধরতে চাও 5.5% | Sample লাগবে হাজার হাজার প্রতি দলে; ছোট traffic-এ A/B নয়, আগে qualitative |
| Duration | অন্তত একটা পুরো সাপ্তাহিক চক্র, weekend আচরণ আলাদা |
| Guardrail | মূল metric উঠলেও complaint/refund উঠলে থামো |

## 16. Q-BY-Q WALL E: trust, career market, global

> 🇧🇩 সহজ বাংলায়: এই দেয়ালটা Bangladesh পোস্টারের সঙ্গে গুলাবে না: এখানে global বাজারের নিয়ম, ওখানে ঢাকার ঘরের নিয়ম। দুটো আলাদা খেলা, আলাদা প্রস্তুতি।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ | 🔵 লাইন |
|---|---|---|---|
| Privacy/GDPR | কম data, retention সীমা, deletion সব store-এ; আইনজীবী নও, সেটা বলো | "সব data রেখে দিই, কাজে লাগবে" | "Collect less, delete on schedule." |
| Open source evidence | ব্যবহারকারী হিসেবে অবদান; merged PR star-এর চেয়ে বড় | Star কেনা, ভুয়া commit | "A merged fix beats a green graph." |
| Portfolio/GitHub | README থেকে run হয়; সৎ role; বানানো metric নয় | Launch হয়নি অথচ launched লেখা | "Built, not launched, and I say so." |
| Personal branding | মাপা case study, নিয়মিত, এক বিষয়ে গভীর | Bait, অনুনয়, ভুয়া expertise | "Evidence carries the brand." |
| Referrals | Forwardable প্রমাণ blurb; অপরিচিতকে vouch করতে বলা নয় | "আমাকে refer করুন" শুধু এই লাইন | "Here is a blurb you can forward as-is." |
| Recruiter screen | Fit, band, timeline, authorisation: এই চারটা আগে; গভীরতা পরে | Band না জেনে সপ্তাহের পর সপ্তাহ loop | "Confirm band and eligibility first." |
| Global negotiation | Total comp লিখিত; equity সাবধানে (vesting, cliff, strike); contractor বনাম EOR হিসাব | শুধু base শুনে হ্যাঁ | "Total comp in writing, equity priced honestly." |
| Visa/relocation | Sponsorship লিখিত যাচাই; ধরে নেওয়া নয়, লুকানো নয় | Authorisation নিয়ে অস্পষ্টতা | "I state my authorisation plainly, early." |
| Remote async | লেখা update-ই উপস্থিতি; decision log, RFC, overlap ঘণ্টা নির্দিষ্ট | শুধু online থাকা দেখানো | "Written updates are my presence." |
| Presentation/demo | গল্প, seeded data, fallback পরিকল্পনা; live demo ভাঙলে screenshot | Fallback ছাড়া live demo | "Demo with a fallback, always." |
| On-call health | Page-এর মান মাপো; heroics মানেই process bug; runbook আগে | রাত জাগাকে গর্ব ভাবা | "Heroics signal a broken process." |

## 17. Q-BY-Q WALL F: সীমা যেখানে, সততা সেখানে

> 🇧🇩 সহজ বাংলায়: যে চেয়ার তোমার নয়, সেটা নিজে আগে বললে বিশ্বাস বাড়ে। দ্বিতীয় প্রশ্নে ভাঙার চেয়ে প্রথম উত্তরে সীমা বলা senior-এর লক্ষণ।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ | 🔵 লাইন |
|---|---|---|---|
| Classic ML boundary | LLM systems engineer হিসেবে training/feature-এর সীমা সৎভাবে; eval আর data pipeline নিজের জোর | Model training দাবি করা | "I build LLM systems; I do not train foundation models." |
| Embedded/game/specialist | Working knowledge বলো, গভীরতা দাবি নয়; পাশের চেয়ারের ভাষা চেনো | সব specialist দাবি | "I know the neighbours; I claim my own rows." |

## 18. এক design, পাঁচ চেয়ার: adjacent-role defence drill

> 🇧🇩 সহজ বাংলায়: একই system পাঁচটা চেয়ার থেকে দেখো। Interviewer চেয়ার বদলালে তুমি যেন বদলাতে পারো, এটাই অনুশীলন।

| চেয়ার | প্রথম প্রশ্ন | প্রমাণ যা দেখাবে | লাল পতাকা যা এড়াবে |
|---|---|---|---|
| Senior SWE | Bottleneck কোথায়, কোন সংখ্যায় জানলে | মাপা latency, index, queue সিদ্ধান্ত | সংখ্যা ছাড়া "scale করবে" |
| SRE | SLO কত, budget শেষ হলে কী থামে | Burn-rate alert, rollback rehearsal | 100% uptime প্রতিশ্রুতি |
| Platform | নতুন service কত মিনিটে live | Golden path, template, adoption সংখ্যা | কেউ চায়নি এমন abstraction |
| Product engineer | কোন metric, কখন feature মারবে | Cohort, guardrail, ছোট slice | সব user-এর জন্য সবকিছু |
| Security | Assets কী, boundary কোথায় | Threat model, least privilege, audit | শুধু "HTTPS আছে" |

1. একটা নিজের project বেছে পাঁচ চেয়ারে ৩ মিনিট করে বলো, timer দিয়ে।
2. প্রতিটা চেয়ারে একটা করে সংখ্যা আর একটা করে সীমা বলতেই হবে।
3. যেখানে আটকাবে, সেটাই পরের সপ্তাহের পড়া; লিখে রাখো।

## 19. Glossary এক লাইনে: মুখে বলার মতো করে

> 🇧🇩 সহজ বাংলায়: শব্দের মানে এক বাক্যে বলতে না পারলে শব্দটা ব্যবহার করবে না। এই তালিকা সেই পরীক্ষা।

| শব্দ | এক লাইনে |
|---|---|
| Blast radius | ভুল হলে কতটা জায়গা পুড়বে |
| Error budget | SLO ভাঙার অনুমোদিত পরিমাণ, শেষ হলে feature থামে |
| Toil | হাতে করা পুনরাবৃত্ত কাজ যা automation-এ যাওয়া উচিত |
| Golden path | সবার জন্য তৈরি সহজ রাস্তা, ব্যতিক্রমের জন্য পাশের দরজা |
| Idempotent | একই কাজ দুবার করলেও ফল একবারের মতো |
| Quorum | সিদ্ধান্ত বৈধ হতে যতজনের সম্মতি লাগে, সাধারণত majority |
| Backfill | পুরনো data নতুন নিয়মে আবার চালানো |
| Freshness SLO | Data কতটা পুরনো হলে চলবে না, তার সীমা |
| Guardrail metric | মূল metric উঠলেও যেটা খারাপ হলে থামতে হয় |
| Cohort | একই সময়ে শুরু করা user দল, সময় ধরে তাদের আচরণ |
| North Star | একটা metric যা user-এর আসল মূল্য ধরে |
| ADR | Architecture decision-এর লিখিত রেকর্ড: প্রসঙ্গ, সিদ্ধান্ত, পরিণতি |
| SOW | কাজের পরিধির লিখিত চুক্তি, exclusions সহ |
| EOR | অন্য দেশে নিয়োগের আইনি মাধ্যম প্রতিষ্ঠান |
| Vesting/cliff | Equity ধীরে ধীরে নিজের হওয়া; cliff মানে প্রথম অংশ পাওয়ার অপেক্ষা |
| Runbook | রাত ২টায় পড়ে কাজ করার মতো ধাপে ধাপে নির্দেশ |

## 20. শেষ যাচাই: এই poster শেষ মানে

> 🇧🇩 সহজ বাংলায়: নিচের প্রতিটা লাইন না দেখে বলতে পারলে এই দেয়াল শেষ। আটকালে ওই wall আবার।

- [ ] ৫৬টা প্রশ্নের প্রতিটার সিদ্ধান্তের নিয়ম এক বাক্যে
- [ ] Role ladder blast radius দিয়ে, বছর দিয়ে নয়
- [ ] TCP/UDP, CAP/PACELC, quorum: বিনিময়সহ
- [ ] Pipeline idempotent, index rebuildable, raw অপরিবর্তনীয়
- [ ] CWV তিন সংখ্যা, A/B-এর power/duration/peek নিয়ম
- [ ] Global comp, visa, recruiter screen: লিখিত যাচাইয়ের নিয়ম
- [ ] নিজের সীমা দুটো (classic ML, specialist) শান্তভাবে বলা
- [ ] এক design পাঁচ চেয়ারে, প্রতিটায় সংখ্যা আর সীমাসহ

## 21. Role loop map: কোন চেয়ারে কোন round, কী প্রমাণ

> 🇧🇩 সহজ বাংলায়: আবেদনের আগে জানো কোন round-এ কী দেখবে। প্রমাণ তৈরি না থাকলে সেই চেয়ারে আবেদন মানে সময় নষ্ট; প্রমাণ থাকলে গল্প সাজানোই কাজ।

| চেয়ার | সাধারণ round | নির্ণায়ক প্রমাণ | তোমার অবস্থান যাচাই |
|---|---|---|---|
| Senior SWE | Coding, design, project deep-dive, behavioural | মাপা সিদ্ধান্ত, failure গল্প, ownership | মূল লক্ষ্য |
| Staff | Design + strategy লেখা + cross-team গল্প | অন্য দলের গ্রহণ করা সিদ্ধান্ত | দাবি নয়, দিক |
| Solutions architect | Customer scenario, costing, migration পরিকল্পনা | Constraints থেকে দুটো design-এর দাম | বেছে বেছে |
| Solutions/sales engineer | POC, demo, objection সামলানো | Customer data-তে সাফল্যের মাপ আগে ঠিক | বেছে বেছে |
| FDE | Case, coding, design, product sense | Discovery থেকে production পর্যন্ত গল্প | আলাদা poster |
| SRE | Incident simulation, SLO হিসাব, automation | Error budget সিদ্ধান্ত, toil কমানোর প্রমাণ | Adjacent |
| Platform | Internal product sense, adoption গল্প | Time-to-first-deploy মাপ | Adjacent |
| Data engineer | SQL গভীর, pipeline design, quality | Backfill আর late data পরিকল্পনা | Specialist দাবি নয় |
| Mobile | Platform গভীরতা, offline sync, release | পুরনো version সামলানোর গল্প | Specialist দাবি নয় |
| QA/SDET | Test strategy, automation design | ঝুঁকিভিত্তিক পরিকল্পনা, flake শিকার | Specialist দাবি নয় |
| Security | Threat model, incident, controls | Assets-boundaries-controls কাঠামো | Secure coding জোর |
| Tech lead | Design + delivery + conflict গল্প | Delegation, scope cut, খারাপ খবর আগেভাগে | প্রমাণ থাকলে |
| EM | People গল্প, hiring, performance | 1:1, feedback, কঠিন সিদ্ধান্ত | এখন নয় |
| Product engineer | Product sense + build | Metric, slice, kill শর্ত | বেছে বেছে |
| Founding | সবকিছু: build, customer, অনিশ্চয়তা | Runway/equity যাচাইয়ের প্রশ্ন | শর্ত যাচাই করে |
| Consultant | Scoping, pricing, reference | SOW, exclusions, milestone | নিজের practice |
| Support | Triage simulation, লেখা | Escalation packet, pattern চেনা | সম্মানসহ adjacent |

## 22. সিদ্ধান্তের গাছ: কোন চেয়ারে আবেদন করবে

> 🇧🇩 সহজ বাংলায়: প্রতিটা প্রশ্নে হ্যাঁ/না দাও। তিনটা না এলে সেই চেয়ার এখন নয়; প্রমাণ বানিয়ে তারপর ফিরে এসো।

1. এই কাজটা আসলে করেছ, প্রমাণ দেখাতে পারবে? না হলে adjacent হিসেবে পড়ো, আবেদন নয়।
2. দ্বিতীয় প্রশ্নের গভীরতা আছে? শুধু প্রথম উত্তরের মুখস্থ থাকলে ধরা পড়বে।
3. Eligibility মেলে: location, authorisation, travel, সময়? না মিললে আবেদনের আগেই থামো।
4. বেতনের band জানা আছে বা জিজ্ঞেস করা যায়? অজানা band-এ সপ্তাহের loop নয়।
5. কাজটা দুই বছর করলে দক্ষতা বাড়বে না সরু হবে? সরু হলে শর্ত ভাবো।
6. Manager আর team সম্পর্কে প্রশ্ন করার সুযোগ আছে? না থাকলে ঝুঁকি লিখে রাখো।

| ফল | মানে |
|---|---|
| 6টাই হ্যাঁ | আবেদন করো, one-pager বানাও |
| 4-5 হ্যাঁ | Recruiter-এর কাছে বাকিগুলো যাচাই করে এগোও |
| 3 বা কম | এখন নয়; প্রমাণ বানানোর পরিকল্পনা লেখো |

## 23. সংখ্যার গভীর দেয়াল: domain অনুযায়ী

> 🇧🇩 সহজ বাংলায়: সংখ্যা মুখস্থ মানে সিদ্ধান্তের আকার জানা। প্রতিটা সংখ্যার পাশে সিদ্ধান্তটা মনে রাখো, শুধু সংখ্যা নয়।

| Domain | সংখ্যা | সিদ্ধান্ত |
|---|---|---|
| SRE | 99.9% = 43 min/মাস; 99.95% = 21.6 min; 99.99% = 4.3 min | নয়ের সংখ্যা বাড়লে খরচ লাফিয়ে বাড়ে |
| Networking | আলোর গতি fiber-এ প্রায় 200,000 km/s; Dhaka-Singapore RTT বাস্তবে দশকের ms | দূরত্বের latency কেউ optimize করে মুছতে পারে না |
| DNS | TTL 60s migration-এ, 3600s স্থির অবস্থায় | বদলের আগে TTL কমাও, পরে বাড়াও |
| HTTP | H2 এক TCP connection-এ বহু stream; H3 UDP/QUIC | Loss বেশি হলে H3-এর লাভ বড় |
| Distributed | Quorum = floor(n/2)+1; 3 node-এ 2, 5 node-এ 3 | জোড় cluster-এ টাইয়ের ঝুঁকি |
| Data | Freshness SLO: মিনিট, ঘণ্টা, দিন: ব্যবসার সিদ্ধান্ত অনুযায়ী | Real-time সব জায়গায় দরকার নেই, দাম আছে |
| Search | BM25 relevance; analyzer ভাষা অনুযায়ী | বাংলা search-এ analyzer পরীক্ষা ছাড়া দাবি নয় |
| Media | Chunked upload, resumable; transcode একাধিক resolution | বড় file এক request-এ নয় |
| CWV | LCP 2.5s, INP 200ms, CLS 0.1 | তিনটা আলাদা রোগ, আলাদা চিকিৎসা |
| A/B | Baseline 5% থেকে 5.5% ধরতে হাজার হাজার sample প্রতি দলে | ছোট traffic-এ পরীক্ষা নয়, পর্যবেক্ষণ |
| Cost | Egress প্রায়ই compute-এর চেয়ে চমক দেয় | Cost per order মাপো |
| Estimation | Range অন্তত দ্বিগুণ চওড়া অজানা কাজে | এক সংখ্যা মানেই মিথ্যা নিশ্চয়তা |

## 24. এক design পাঁচ চেয়ার: worked উদাহরণ (কাল্পনিক system)

> 🇧🇩 সহজ বাংলায়: ধরো একটা booking system: user slot বুক করে, payment হয়, reminder যায়। একই system পাঁচ চেয়ার থেকে পাঁচ রকম প্রশ্ন। সংখ্যাগুলো ধরন শেখার জন্য কাল্পনিক।

| চেয়ার | প্রথম সিদ্ধান্ত | সংখ্যা/মাপ | সীমা যা বলবে |
|---|---|---|---|
| Senior SWE | Slot ধরে রাখা আর payment এক transaction-এ নয়; hold-এর মেয়াদ, তারপর confirm | Double booking শূন্য হতে হবে, lock-এর সময় ছোট | Payment gateway-এর ভেতরের কাজ জানি না, তার contract জানি |
| SRE | Booking পথের SLO আলাদা, reminder পথের আলাদা | Booking 99.9%, reminder দেরি মিনিটে মাপা | সব পথে এক SLO দিলে খরচ অকারণে বাড়ে |
| Platform | নতুন service-এর template: logging, health, deploy এক ছকে | Time-to-first-deploy দিন থেকে ঘণ্টায় | Template চাপিয়ে দেওয়া নয়, golden path |
| Product | কোন segment-এর booking ব্যর্থ হয় বেশি | Funnel ধাপে ধাপে, cohort অনুযায়ী | মোট booking সংখ্যা দিয়ে সিদ্ধান্ত নয় |
| Security | Payment data নিজের DB-তে নয়; token, audit log, role | কার্ডের তথ্য ছোঁয়ার পরিধি শূন্যের কাছে | Compliance-এর আইনি দিক আইনজীবীর, আমার নয় |

1. নিজের একটা project নিয়ে এই ছকটা ভরো, প্রতিটা সারিতে সংখ্যা আর সীমা।
2. Timer দিয়ে প্রতিটা চেয়ার ৩ মিনিট বলো; আটকানো জায়গা লিখে রাখো।
3. সপ্তাহে একবার অন্য project দিয়ে আবার; চেয়ার বদলানো পেশি।

## 25. Trap wall: roles আর domains-এর ফাঁদ এক দেয়ালে

> 🇧🇩 সহজ বাংলায়: এই ফাঁদগুলো জ্ঞানের অভাবে নয়, দাবির আকারে হয়। দাবি প্রমাণের সমান রাখলেই বাঁচা।

| 🔴 Trap | কেন মারে | বদলে |
|---|---|---|
| সব role দাবি করা | দ্বিতীয় প্রশ্নেই ভাঙে | নিজের সারি দাবি, পাশেরটা working knowledge |
| বছর দিয়ে staff দাবি | Scope-এর প্রমাণই মুদ্রা | অন্য দলের গ্রহণ করা সিদ্ধান্ত দেখাও |
| "আমরা CA system" | CAP বোঝোনি প্রমাণ হয় | Operation অনুযায়ী C/A, partition-এ |
| Blind retry | Double charge, double booking | Idempotency key ছাড়া retry নয় |
| ES-কে primary DB | Dual-write আশায় data হারায় | DB truth, index rebuildable |
| Coverage শতাংশই মান | ঝুঁকির জায়গা ফাঁকা থাকতে পারে | Risk গুণ change rate অনুযায়ী test |
| দুই দিনের A/B জয় | Peek আর ছোট sample মিথ্যা বলে | Power, duration, metric আগে |
| Pattern-এর নাম ছোড়া | সমস্যা না বুঝে সমাধান | সমস্যা, তারপর pattern, খরচসহ |
| Global comp শুধু base | Equity আর EOR হিসাব বাদ পড়ে | Total comp লিখিত |
| Authorisation অস্পষ্ট | শেষ ধাপে offer ভাঙে | প্রথম call-এই স্পষ্ট |
| Demo fallback ছাড়া | Live ভাঙলেই পুরো ছাপ শেষ | Seeded data + screenshot fallback |
| On-call heroics গর্ব | Process bug লুকিয়ে থাকে | Page-এর মান মাপো, runbook বানাও |

## 26. Interview line ব্যাংক: domain ধরে

> 🇧🇩 সহজ বাংলায়: প্রতিটা লাইন জোরে তিনবার। লাইন মুখস্থ নয়, কাঠামো: সিদ্ধান্ত, কারণ, সীমা।

| Domain | 🔵 লাইন |
|---|---|
| Role ladder | "Senior owns a system; staff owns a problem across teams, proven by adopted decisions." |
| SRE | "Error budget is the permission slip for change; when it is spent, reliability work comes first." |
| Networking | "I pick the weakest realtime tool that fits, and I name what each protocol gives up." |
| Distributed | "CAP is a per-operation choice during partitions, and retries carry idempotency keys." |
| Data | "I land raw data immutably and treat every index as rebuildable." |
| Quality | "I test by risk and change rate, not by coverage percentage." |
| Product | "Who hurts, how often, what metric moves, and when do we kill it?" |
| Cost | "I measure cost per unit of value, starting with egress and idle resources." |
| Trust | "Collect less data, keep it for a stated period, and delete it everywhere." |
| Career | "I confirm fit, band, eligibility and total comp in writing, early." |
| সীমা | "I claim my rows, I know my neighbours, and I state my limits before you find them." |

## 27. সপ্তাহের অনুশীলন: এই poster কীভাবে শেষ করবে

> 🇧🇩 সহজ বাংলায়: একদিনে পুরো poster নয়। প্রতিদিন একটা wall, মুখে বলা, ভুল খাতা। সপ্তাহ শেষে মিশ্র পরীক্ষা।

| দিন | Wall | প্রমাণ |
|---|---|---|
| 1 | Role ladder + customer-facing (1-2, 12) | প্রতিটা চেয়ার এক বাক্যে, timer |
| 2 | Specialist + loop map (3, 21) | আবেদনের সিদ্ধান্তের গাছ নিজের উপর চালানো |
| 3 | Networking + distributed (4-5, 13) | CAP/PACELC booking বনাম likes উদাহরণে |
| 4 | Data/search/geo/media/i18n (6, 14) | Pipeline কাগজে: late data, backfill, quality gate |
| 5 | Quality/product/craft (7, 15) | Product sense: segment, metric, slice, guardrail |
| 6 | Trust/career/global + সীমা (8, 16-17) | Recruiter screen 60 সেকেন্ড করে চারটা বিষয় |
| 7 | পাঁচ চেয়ার drill + trap wall (18, 24-25) | এক design পাঁচ চেয়ারে, প্রতিটায় সংখ্যা আর সীমা |

## 28. Cross-reference map: কোনটা কোথায় গভীর, এখানে শুধু চেনা

> 🇧🇩 সহজ বাংলায়: এই poster মানচিত্র, গভীরতা অন্য poster-এ। Interview-এর ৩ দিন আগে মানচিত্র, তার আগের সপ্তাহগুলোতে গভীরতা।

| বিষয় | এখানে | গভীর poster |
|---|---|---|
| FDE | চেয়ার চেনা, সারি একটা | forward-deployed-engineer |
| SRE/DevOps/CI-CD | SLO, error budget এক সারি | devops-production |
| SQL/schema/FD | Data সারি | sql, schema-design |
| System design | পাঁচ চেয়ার drill | system-design |
| AI/LLM | Classic ML সীমা | ai-llm |
| Behavioural/salary | Career market সারি | behavioral-hr |
| Bangladesh ঘর | এখানে নয়, আলাদা | bangladesh-interviewer |
| Global loop | Comp/visa সারি | global-interview |
| English বাক্য | Line ব্যাংক | extras poster |
| Offer/bond কাগজ | এখানে নয় | beyond-technical poster |

## 29. Timed drill set: 30 মিনিটে পুরো poster

> 🇧🇩 সহজ বাংলায়: Timer চালিয়ে বলো, আটকালে চিহ্ন দাও, থামো না। শেষে চিহ্ন দেওয়া wall-গুলোই পরের পড়া।

| মিনিট | বলবে |
|---|---|
| 0-5 | Role ladder আর customer-facing চেয়ার, প্রতিটা এক বাক্যে |
| 5-10 | Specialist চেয়ার আর নিজের সীমা দুটো |
| 10-15 | Networking আর distributed: বিনিময়সহ পাঁচটা সিদ্ধান্ত |
| 15-20 | Data, search, geo, media, i18n: প্রতিটা এক নিয়ম |
| 20-25 | Quality, product, metrics, A/B: সংখ্যাসহ |
| 25-30 | Career market: recruiter, comp, visa, async, demo |

1. সপ্তাহে একবার এই set, record করে শোনো।
2. আটকানো সারি ভুল খাতায়; পরের সপ্তাহে আগে সেগুলো।
3. 30 মিনিটে শেষ হলে গতি ঠিক; 20 মিনিটে শেষ হলে গভীরতা বাড়াও, তাড়া নয়।

## 30. Domain গভীর সারি: search, geo, media, i18n-এর সংখ্যা

> 🇧🇩 সহজ বাংলায়: পাশের চেয়ারের প্রশ্নে সংখ্যা আর সীমা বললেই যথেষ্ট; specialist সাজতে যেও না।

| Domain | সিদ্ধান্ত | সংখ্যা/মাপ | সীমা |
|---|---|---|---|
| Search relevance | Analyzer ভাষা অনুযায়ী, BM25, synonym সাবধানে | Click আর reformulation হার | বাংলা analyzer নিজে বানাইনি, পরীক্ষা করে বাছি |
| Geo nearby | Geohash/PostGIS prefilter, exact distance পরে | Radius km-এ, ফলাফল সীমা | Routing engine নিজে বানাই না |
| Media upload | Presigned chunked, resumable, scan, transcode queue | Chunk MB-তে, status state গোনা | Codec ভেতরের কাজ জানি না |
| i18n | ICU plural, locale format, RTL পরীক্ষা | Plural category ভাষা অনুযায়ী | অনুবাদ পেশাদারের, কাঠামো আমার |
| Warehouse | Raw অপরিবর্তনীয়, model পরে, freshness SLO | Freshness মিনিট/ঘণ্টা/দিন | Hyperscale pipeline চালাইনি |
| Kafka | Partition key ক্রম ঠিক করে, consumer group ভাগ করে | Lag মাপ, retention দিনে | Cluster চালানো specialist-এর |
| Accessibility | Semantic, keyboard, focus, contrast | WCAG AA contrast অনুপাত | Screen reader বিশেষজ্ঞ নই, পরীক্ষা করি |
| CWV | LCP, INP, CLS আলাদা রোগ | 2.5s, 200ms, 0.1 | Field data ছাড়া দাবি নয় |

## 31. Career market script: recruiter থেকে offer পর্যন্ত

> 🇧🇩 সহজ বাংলায়: Global বাজারে ক্রমটা মনে রাখো: fit, band, eligibility, তারপর গভীর loop, শেষে total comp লিখিত। Bangladesh-এর ঘরের নিয়ম আলাদা poster-এ, গুলাবে না।

| ধাপ | জিজ্ঞেস/বলবে | 🔵 লাইন |
|---|---|---|
| প্রথম call | Role, level, location, authorisation | "I am based in Dhaka and I do not currently have work authorisation there; is sponsorship or remote contracting possible?" |
| Band | বাজেটের সীমা আগে | "Could you share the band budgeted for this level?" |
| Timeline | Round কয়টা, কত সপ্তাহ | "What does the process look like, and over what timeline?" |
| Loop চলাকালে | প্রতিটা round-এর পর ধন্যবাদ, নির্দিষ্ট উল্লেখ | "Thank you; the design discussion on ___ was especially useful." |
| Offer | Total comp লিখিত, equity শর্ত, EOR/contractor হিসাব | "May I see the full package in writing, including equity terms?" |
| সিদ্ধান্ত | নির্দিষ্ট তারিখে উত্তর, বাকিদের জানানো | "I will confirm by Thursday after reviewing the written terms." |

## 32. নিজের প্রমাণের তালিকা: চেয়ার অনুযায়ী সাজাও

> 🇧🇩 সহজ বাংলায়: প্রমাণ ছাড়া দাবি নয়। প্রতিটা চেয়ারের পাশে নিজের আসল কাজ বসাও; ফাঁকা থাকলে সেটা শেখার পরিকল্পনা, লুকানোর জিনিস নয়।

| চেয়ার | প্রমাণের ধরন | ফাঁকা হলে পরিকল্পনা |
|---|---|---|
| Senior SWE | System সিদ্ধান্ত, মাপা ফল, failure গল্প | Project dossier হালনাগাদ |
| FDE/solutions | Client কাজ, ambiguity, production দায় | Case-style retrospective লেখা |
| Platform/SRE | Deploy, alert, rollback অভিজ্ঞতা | নিজের system-এ SLO আর runbook |
| Product engineer | Metric ধরে feature সিদ্ধান্ত | ছোট slice-এ metric আগে ঠিক করা |
| Data/search | Pipeline, index সিদ্ধান্ত | Idempotent pipeline নিজে বানিয়ে দেখা |
| Security | Auth, permission, audit কাজ | Threat model নিজের project-এ লেখা |
| Tech lead | Delegation, scope cut, খারাপ খবর আগেভাগে | গল্পগুলো STAR আকারে সাজানো |

## 33. শেষ exit checklist: এই poster বন্ধ করার আগে

> 🇧🇩 সহজ বাংলায়: নিচের প্রতিটা না দেখে, timer দিয়ে, মুখে। একটা আটকালে ওই wall-এ ফিরে যাও; পুরো poster আবার নয়।

- [ ] Role ladder blast radius দিয়ে 90 সেকেন্ডে
- [ ] Customer-facing পাঁচ চেয়ার দায়ের অক্ষে
- [ ] Specialist সাত চেয়ার, প্রতিটায় সীমা এক লাইনে
- [ ] TCP/UDP, DNS TTL, HTTP/2 বনাম HTTP/3, WS বনাম SSE বনাম gRPC
- [ ] Process/thread/async, deadlock-এর 4 শর্ত, CAP/PACELC operation অনুযায়ী
- [ ] Raft quorum, vector clock, CRDT কোথায়, কোথায় নয়
- [ ] Warehouse/lakehouse, Kafka/Spark/Airflow, ES rebuildable index
- [ ] Geo prefilter, media presigned upload, i18n ICU আর বাংলা rendering
- [ ] Testing ঝুঁকি অনুযায়ী, WCAG AA, CWV তিন সংখ্যা
- [ ] Cost per unit, pattern সমস্যার পরে, review ছোট PR
- [ ] Estimate range + unknowns, product segment-metric-slice
- [ ] North Star, funnel, cohort, A/B power/duration/peek
- [ ] Privacy কম data, deletion সব store-এ
- [ ] OSS, portfolio, branding: প্রমাণ আগে, দাবি পরে
- [ ] Referral blurb, recruiter screen চার বিষয়
- [ ] Global total comp, equity, visa লিখিত যাচাই
- [ ] Remote async লেখা update, demo fallback, on-call runbook
- [ ] Classic ML আর specialist সীমা শান্তভাবে
- [ ] এক design পাঁচ চেয়ারে, সংখ্যা আর সীমাসহ
- [ ] Trap wall-এর 12টা ফাঁদ নাম ধরে

> 🇧🇩 সহজ বাংলায় শেষ কথা: পদবি নয়, দায়ের আকার; দাবি নয়, প্রমাণের আকার। এই দুই লাইন মনে থাকলে এই poster-এর কাজ শেষ।
