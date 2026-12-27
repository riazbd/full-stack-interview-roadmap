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

> 🇧🇩 পদবি না, blast radius: task → feature → system → দলসমূহ → কোম্পানি।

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

> 🇧🇩 SE বিক্রির আগে প্রমাণ, FDE পরে বানায়, support ভাঙলে সামলায়, consultant চুক্তিতে বাঁধে।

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

> 🇧🇩 Specialist সাজবে না; working knowledge + সীমা বলাটাই senior।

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

> 🇧🇩 TCP নিশ্চয়তা, UDP তাজা খবর; DNS TTL-এর খেলা; HTTP/3 QUIC।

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

> 🇧🇩 Partition-এ consistency নয়তো availability; quorum-ই consensus-এর প্রাণ।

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

> 🇧🇩 Raw অপরিবর্তনীয়, index derived, geo-তে spatial index, upload সরাসরি storage-এ।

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

> 🇧🇩 ঝুঁকি যেখানে, test সেখানে; metric ছাড়া feature অন্ধ।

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

> 🇧🇩 Interview পাওয়ার খেলাটাই সবচেয়ে পাতলা ছিল; এখানে সেটা ভরাট।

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
