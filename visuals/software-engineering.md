# 🏛️ Software Engineering — EXTREME DENSITY Visual

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/software-engineering.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [master-map](master-map.md) · পরেরটা / Next: [sql](sql.md) ➡

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** এটা পুরো building-এর ভিত্তির ঘর, বাকি ১২টা ঘর এর ওপর দাঁড়িয়ে। প্রথমে ONE GLANCE আর HERO MAP ৬০ সেকেন্ড দেখো।
> প্রতিটা অংশে তিনটা জিনিস খোঁজো: জিনিসটা কী, ভাঙলে/ভুল হলে কী হয়, আর কোন সংখ্যাটা মনে রাখব।
> Matrix-গুলো চোখ বুলিয়ে যাও; মুখস্থ রাখো trade-off বলার ধরনটা: "A কিনলে X পাই, দাম Y; B কিনলে P, দাম Q; আমাদের বাধা Z বলে A।"
> 🔴 ফাঁদ আর 60-SECOND STORIES জোরে বলো, গল্পগুলোর বাংলায় মানে টেবিলেই আছে।

**সূচি / Contents:** [👁️ ONE GLANCE — one picture](#️-one-glance--one-picture) · [🗺️ HERO MAP](#️-hero-map) · [🧱 1. WHAT SE IS — coding ≠ engineering [Q1–Q4]](#-1-what-se-is--coding--engineering-q1q4) · [🔄 2. SDLC — phases × artifacts [Q5–Q7]](#-2-sdlc--phases--artifacts-q5q7) · [👥 3. ROLES + LADDER [Q8–Q10]](#-3-roles--ladder-q8q10) · [📐 4. PRINCIPLES — SOLID/DRY/KISS/YAGNI [Q11–Q16]](#-4-principles--soliddrykissyagni-q11q16) · [🏗️ 5. ARCHITECTURE — trade-off matrix [Q17–Q21]](#️-5-architecture--trade-off-matrix-q17q21) · [🧪 6. TESTING — pyramid [Q22–Q24]](#-6-testing--pyramid-q22q24) · [⚙️ 7. PROCESS — Agile/estimate/review/CI-CD [Q25–Q29]](#️-7-process--agileestimatereviewci-cd-q25q29) · [📏 8. QUALITY — numbers [Q30]](#-8-quality--numbers-q30) · [🧠 9. SENIOR MINDSET — debt/legacy [Q31–Q35]](#-9-senior-mindset--debtlegacy-q31q35) · [🎤 60-SECOND STORIES](#-60-second-stories) · [🧱 APPENDIX — draw/say these](#-appendix--drawsay-these) · [⚡ DRILLS — cover answers, say aloud](#-drills--cover-answers-say-aloud) · [✅ COVERAGE CHECKLIST — 43/43 Qs encoded](#-coverage-checklist--4343-qs-encoded-tick-when-you-can-say-it-cold)

> 🏠 Room: The Foundation Room (ভিত্তির ঘর) · Source: [topics/software-engineering.md](../topics/software-engineering.md) · 43 Qs, ALL encoded · [master map](master-map.md)

> 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say this line | 🔢 number hook
> Walk clockwise: **🧱what → 🔄life-cycle → 👥people → 📐principles → 🏗️architecture → 🧪testing → ⚙️process → 📏quality-numbers → 🧠judgement**. Walk = syllabus. Numbers marked `~`/`e.g.` = typical ranges/design targets, not claims about your system.

---

## 👁️ ONE GLANCE — one picture

> 🇧🇩 সহজ বাংলায়: পুরো ভিত্তির ঘর এক ছবিতে: সমস্যা থেকে ফলাফল পর্যন্ত, প্রতিটা ধাপে প্রমাণ (artifact) আর সংখ্যা।

```
        🏛️ SOFTWARE ENGINEERING = team × time × change × cost × risk
   CS=theory · coding=syntax · programming=working program · SE=product that SURVIVES
 ┌──────────────────────────────────────────────────────────────────────────────┐
 │ 1 REQUIRE      2 DESIGN       3 BUILD       4 TEST        5 SHIP    6 RUN   │
 │ PRD+accept.    ADR+API+schema small PRs     unit→integ→e2e SHA+canary SLO   │
 │ criteria       "what breaks   flags,        tenant-iso    rollback   dash+ │
 │ non-goals      at 10x?"       migrations    tests         =old SHA   runbook│
 └──────────────────────────────────────────────────────────────────────────────┘
  PRINCIPLES: SOLID·DRY·KISS·YAGNI·SoC·high-cohesion/low-coupling·fail-fast
              idempotent (retries ARE coming)·least-privilege (blast radius)
  ARCH: modular monolith DEFAULT → extract on triggers · events=decouple+DLQ
        hexagonal where rules rich · CQRS/event-sourcing = narrow tools
  PROCESS: uncertainty→short loops · estimate=RANGE+assumptions · PR<~400 lines
           trunk-based+flags · CI red=no merge · DoD=tests+review+deployed+docs
  NUMBERS: 99.9%=43.2min/mo · p95<300ms · suite<10min · debt interest vs repay
  SENIOR: scope↑ ambiguity↑ leverage↑ · cut SCOPE not safety · own outcomes
```
**One breath:** *Right problem, modular design, tested small slices, boring deploys, measured quality, owned outcomes, code is one artifact among many.*

## 🗺️ HERO MAP

> 🇧🇩 সহজ বাংলায়: একটা feature-এর পুরো যাত্রা: সমস্যা বোঝা থেকে dashboard-এ নজর রাখা পর্যন্ত, মাঝখানে সব সিদ্ধান্তের জায়গা।

```mermaid
flowchart TB
    P["PROBLEM<br/>who? pain? how measured?<br/>acceptance criteria + non-goals"] --> D{"DESIGN<br/>schema · API contract · ADR<br/>what breaks at 10x? irreversible?"}
    D --> B["BUILD small PRs<br/>modular · flags · migrations<br/>SOLID/DRY/KISS applied at seams"]
    B --> T["TEST by failure class<br/>unit rules · integration real DB<br/>e2e journeys · tenant isolation"]
    T --> R["REVIEW <~400 lines<br/>risk: correctness security tests"]
    R --> CI["CI: lint·type·tests·scan<br/>red = no merge · build ONCE, SHA tag"]
    CI --> DEP["DEPLOY staging→canary 1-5%<br/>rollback = previous SHA"]
    DEP --> OBS["OBSERVE: SLO · p95 · errors<br/>alert + runbook · error budget"]
    OBS -->|"feedback: users, metrics"| P
    OBS --> INC["INCIDENT: mitigate first<br/>postmortem, no blame"]
    INC --> P
    D -.->|"trade-off written"| ADR["ADR: options · costs<br/>revisit trigger"]
    B -.->|"debt taken deliberately"| DEBT["debt ticket + interest<br/>repay where change is hot"]
```

---

## 🧱 1. WHAT SE IS — coding ≠ engineering [Q1–Q4]

> 🇧🇩 সহজ বাংলায়: Coding হলো ইট গাঁথা, engineering হলো পুরো building যাতে বছরের পর বছর দাঁড়িয়ে থাকে, মেরামত করা যায়, খরচ সামলানো যায়।

🟣 Bridge vs software: bridge spec fixed, software requirements MOVE; copying free, CHANGING expensive; complexity invisible; failure combinatorial (2^32 = 4.3 billion combos, test risk, not everything).
🔵 *"Coding is writing instructions a computer can run; software engineering is building software a team can change, operate, and afford for years."*

| | CS | Coding | Programming | **Software Engineering** |
|---|---|---|---|---|
| Is | science/theory | syntax translation | working program | discipline: team+time+change+cost+risk |
| Output | knowledge/proofs | lines | script that works | product correct+changeable+operable for years |
| Asks | computable? how fast in theory? | write this loop | import this CSV | 50 tenants, 3 devs, 2 yrs, 99.9%, half budget, how? |
| 🔴 |, | "SE = advanced coding" | demo = product | ceremony without named risk |

### Why SE exists — 5 failure modes → practice map [Q2]

| Failure mode | Practice that controls it | Horror story (checkable) |
|---|---|---|
| Wrong requirements | acceptance criteria, prototype, non-goals | building the wrong thing perfectly |
| Complexity growth | modularity, SOLID, SoC | 600-line `processPayment()`, nobody dares touch |
| Change | tests, CI, flags, expand-contract migrations | tax change hunts 4 hard-coded files, misses 1 |
| Coordination | git workflow, review, ADR, DoD | 10 devs, 10 styles, merge hell monthly |
| Production reality | idempotency, rollback, monitoring, least privilege | **Knight Capital 2012:** old code live on 1/8 servers → ~$440M lost ~45 min |
| Reused-code assumptions | test in new context, characterisation tests | **Ariane 5 1996:** Ariane-4 code float→int overflow → destroyed ~37s |

🔢 Term popularised: NATO conference **1968** ("software crisis"). 🔢 New code ≈ only ~20–40% of a mature-product engineer's week (typical range, say "roughly").
🔴 Listing practices (Agile! TDD! microservices!) without the risk each controls = cargo cult.

### Full map — 8 areas, find the current risk [Q3]

| # | Area | Core question | Artifact | Room/file |
|---|---|---|---|---|
| 1 | Requirements/product | problem? whom? success = ? | PRD, stories, acceptance criteria | behavioral-hr |
| 2 | Architecture/design | parts? talk? fail how? | diagrams, ADR, OpenAPI, schema | system-design, schema |
| 3 | Construction | correct? readable? changeable? | code, PRs, migrations | node/laravel/react |
| 4 | Testing/quality | prove it, keep proving | suites, QA sign-off | Part 6 here |
| 5 | Deploy/operations | reach users safely, stay up | pipeline, dashboards, runbooks | devops-production |
| 6 | Process/project | who, when, adapt how? | board, estimates, retro actions | Part 7 here |
| 7 | People/communication | decide + learn together | reviews, RFCs, postmortems | behavioral-hr |
| 8 | Quality attributes | fast? secure? scalable? cost? | SLOs, threat model, benchmarks | api-auth, Part 8 |

🟢 Diagnostic sentence: *"Our problem is not code speed, it is area 1, nobody agreed what done means."*
🔴 Map ≠ waterfall order: you loop all 8 weekly, sometimes daily.

### Software is weird [Q4]

```
requirements MOVE ──▶ short feedback loops, prototypes, flags
copy FREE, change EXPENSIVE ──▶ readability, tests, modularity (maintenance ~60–80% lifecycle, commonly cited)
complexity INVISIBLE ──▶ diagrams, naming, ADR (why, not just what)
failure COMBINATORIAL ──▶ risk-based testing, invariants, fail fast
```
🔵 *"I optimise for changeability, not just first delivery."* 🔴 "Software is soft so change is cheap", opposite: change is where money goes.

---

## 🔄 2. SDLC — phases × artifacts [Q5–Q7]

> 🇧🇩 সহজ বাংলায়: প্রতিটা ধাপের প্রমাণ একটা artifact। Artifact না থাকলে ধাপটা হয়নি, শুধু কথা হয়েছে।

| Phase | Activities | Artifact (proof) | Exit question |
|---|---|---|---|
| 1 Requirements | users, scope, criteria, non-goals | PRD/stories + acceptance criteria, prototype | can we TEST success? |
| 2 Design | data model, API, boundaries, threat model | schema diagram, OpenAPI, ADR, sequence (risky flows) | breaks first at 10x? irreversible? |
| 3 Build | small PRs, migrations, flags | merged code + tests + migrations | CI green? teammate can read? |
| 4 Test | unit/integ/e2e, QA, UAT, security | suite + risky-path coverage, sign-off | proved what? unproven what? |
| 5 Deploy | CI/CD, staging, canary, rollback plan | SHA-tagged release, changelog | undo in 5 minutes? |
| 6 Operate | monitor, incidents, support, evolve | dashboards, alerts+runbooks, postmortems | users succeeding? error budget? |
| 7 Retire | sunset, export, archive | deprecation notice, export tool | users leave with their data? |

🟢 Agile miniature: one 3-day story loops ALL phases (criteria→design note→PR→tests→flag deploy→dashboard). Scale artifact to risk: button colour = no ADR; payment schema = all of them.
🔴 Skipping a phase ≠ deleting its risk, risk moves to production, where it costs most.

### Where time/money goes [Q6]
```
build ████░░░░░░░░░░░░  evolution/maintenance ~60–80% lifecycle cost (commonly cited)
read:write ≈ 10:1 over codebase life (rule of thumb, order of magnitude)
⇒ name for next reader · delete dead code · refactor budget ~10–20% capacity · README/ADR while fresh
🔴 "temporary" prototype → production forever. Label throwaway IN WRITING.
```

### Requirements: functional vs non-functional [Q7]

| | Functional | Non-functional (NFR) |
|---|---|---|
| Says | WHAT system does | HOW WELL |
| e.g. | tenant admin issues invoice with tax | p95<300ms · 99.9% · tenant isolation · 500 tenants |
| Drives | features | **architecture** |
| 🔴 missing |, | "works but one tenant's report locks DB for all" found in prod |

**Anti-wrong-thing kit:** story+acceptance criteria ("Done when: <1s for 1,000 rows, only my clinic, empty state") · **non-goals** ("no SMS v1") · prototype before code · 5 questions (who? pain how often? today how? success metric? smallest proving slice?) · edge sweep (empty/one/many/duplicate/concurrent/offline/denied/timezone/**money rounding**).
🔢 Money = integer minor units (poisha/cents), NEVER float: `0.1+0.2 ≠ 0.3`.
🔴 Accepting "fast and scalable": ask p95? how many users? by when? budget?

---

## 👥 3. ROLES + LADDER [Q8–Q10]

> 🇧🇩 সহজ বাংলায়: Role চেনো সারাদিনের দায়িত্ব দিয়ে, পদবি দিয়ে নয়। দলে যোগ দেওয়ার আগে জিজ্ঞেস করো কোন row-এর মালিক কে।

| Role | Owns | Daily reality | Signal phrase |
|---|---|---|---|
| Frontend | user's screen | components, state, a11y, Web Vitals | "LCP p95, bundle budget" |
| Backend | rules + data + APIs | endpoints, schema, queues, auth | "idempotency, N+1, transactions" |
| Full-stack | feature end-to-end | both layers + the seam | "ship the slice, know depth limits" |
| Mobile | iOS/Android | offline sync, push, store releases | "crash-free rate, release train" |
| DevOps | build/deploy plumbing | CI/CD, IaC, containers, cost | "rollback in minutes" |
| SRE | reliability | SLO/error budget, incidents, capacity | "99.9% = 43 min/mo" |
| QA/SDET | proving quality | test strategy, automation, exploratory | "risk-based, not 100% coverage" |
| Data eng | pipelines/warehouse | ETL, data quality, modelling | "idempotent pipelines, late data" |
| ML/AI eng | models in product | evals, serving, RAG, cost/latency | "eval set, cost per request" |
| Security | threats/defences | threat model, IAM, audits | "least privilege, blast radius" |
| Embedded | software on hardware | firmware, real-time, tiny memory | "16ms deadlines, datasheets" |
| Game dev | real-time worlds | gameplay, rendering, netcode | "16.6ms frame @60fps" |
| Platform | internal dev platform | golden paths, self-service | "paved road" |
| Architect | cross-system direction | boundaries, ADRs, risky reviews | "reversibility, trade-offs" |
| PM-adjacent/TPM | what/why/when across teams | roadmap, dependencies, risk | "cut scope, not quality" |

Also in room: PM (value) · designer (flows) · EM (people/delivery) · support (first bug signal).
🟣 **Conway's law:** system mirrors org communication structure. 5-person SaaS: hats shared. 200-person: platform team owns K8s.
🔴 Ad demanding 6 rows expert + junior salary = red flag about company. 🔴 Claiming every row, interviewer digs weakest.

### T-shaped full-stack [Q9]
```
breadth ─────────────────────────────  FE solid · DevOps working · security working · testing habits
              ┃ deep: backend + data (API, Postgres, queues, idempotency)
              ┃
   I = deep only · T = deep + breadth · comb = several depths (senior, years)
proof = ONE end-to-end story: requirement→schema→API→UI→tests→deploy→monitor→broke→fix (+numbers)
🔴 40-tool logo wall. They pick the weakest tool and dig.
```

### Ladder = scope × ambiguity × leverage (NOT years) [Q10]

| Level | Scope | Ambiguity | Proof | Failure mode |
|---|---|---|---|---|
| Junior | defined task | low, mentor reviews | correct code+tests, asks early | silent stuck 3 days |
| Mid | a feature | medium, designs approach | ships end-to-end, reviews, debugs | needs every decision made |
| **Senior** | system/product area | high, vague, stakeholders | owns outcomes, mentors, prevents incidents, "no, because… + alternative" | brilliant code, wrong problem; heroics |
| Staff | multi-team direction | problems unframed | strategy, unblocks teams, ADRs followed | ivory-tower architecture |
| Principal | company, multi-year | market+tech bets | shapes what company builds | strategy ⊥ delivery |

Same ticket, 3 scopes: Junior "add export (spec attached)" → Mid "design CSV/PDF, limits, async" → Senior "exports timing out, tickets +30%: queued jobs + signed URLs + per-tenant limits, p95 40s→3s".
🔢 5 years can be 1 year × 5. Hunt: blast radius of your decisions? who depended on them?
🔵 *"Seniority is scope, ambiguity, and leverage."*

---

## 📐 4. PRINCIPLES — SOLID/DRY/KISS/YAGNI [Q11–Q16]

> 🇧🇩 সহজ বাংলায়: প্রতিটা principle একটা আসল ব্যথা থেকে এসেছে। নাম নয়, লঙ্ঘন আর ঠিক, দুটোই বলতে পারো।

### SOLID — violation → fix [Q11]

| | Principle | 🔴 Violation | 🟢 Fix |
|---|---|---|---|
| **S** | Single Responsibility: 1 reason to change | `InvoiceService`: tax+PDF+email+DB | `TaxCalculator`·`PdfRenderer`·`Mailer`·repo |
| **O** | Open/Closed: extend, don't edit | if-else gateway chain × 6 files | Strategy: `PaymentGateway` interface + registry; new = new file |
| **L** | Liskov: subtype honours parent | `Square extends Rectangle` breaks setters; `ReadOnlyRepo.save()` throws | composition; split `Readable`/`Writable` |
| **I** | Interface Segregation: small interfaces | `IWorker{work,eat,sleep}` → Robot fake-eats | `Workable` + `Feedable`, implement what applies |
| **D** | Dependency Inversion: depend on abstractions | `new PostgresDb()` inside service = untestable | inject interfaces; tests pass fakes |

🟢 Apply where change HAPPENS: 2nd variation arrives → O/D pay. 🔴 12 files/interface-for-everything on a 30-line script.
🔵 *"SOLID keeps change local."* Example bank: payment gateways, notification channels, storage adapters, voice providers, never `Animal/Dog`.

### DRY · KISS · YAGNI — and their fights [Q12]

| | Protects | 🔴 Violation | 🟢 Fix | 🟡 Overdone |
|---|---|---|---|---|
| DRY | **knowledge**, not lines | tax 15% in 4 files; tenant filter ×30 queries | one `TaxPolicy`; RLS/base query | wrong abstraction > duplication; **rule of three** |
| KISS | readability at 2am | event-sourced CQRS microservices for 50-user CRUD | modular monolith, boring REST | simplistic ≠ simple (ignore money/concurrency = wrong) |
| YAGNI | budget vs imagined futures | plugin/workflow engine for 2 flows, 3 users | 2 explicit functions; generalise at 3rd | cheap seams OK: `tenant_id`+`currency` col day 1, no conversion engine |

🔵 *"Prefer a little duplication over the wrong abstraction."*

### SoC · cohesion · coupling [Q13]
```
GOAL: high cohesion INSIDE module + low coupling BETWEEN modules
UI renders · service decides · repository stores · controller translates HTTP
🔴 Utils.ts junk drawer (dates+hashing+PDF) = low cohesion
🔴 reporting SQL hits billing tables direct → column rename breaks month-end silently
🟢 billing publishes getInvoiceSummary(tenant,month), depend on CONTRACT not table
🔢 measure: "add discount code = how many files?" 2–3 healthy · 15 coupling problem
🔴 "zero coupling", couple to STABLE contracts, not volatile internals
```

### Abstraction vs encapsulation [Q14]

| | Abstraction | Encapsulation |
|---|---|---|
| Hides | HOW behind simple WHAT | state from direct outside mutation |
| e.g. | `gateway.charge(amount,token)` | `invoice.markPaid(amount)` validates >0, legal transition, actor+time |
| 🔴 | leaky: latency/failure still shows (Spolsky) | `invoice.status='paid'; paidAmount=-500` from anywhere |
| 🟢 | honest about leaks | types: `Status='draft'\|'sent'\|'paid'\|'void'` not `string`; validate at boundary (zod) |

Encapsulate where invariants live: **money · status machines · permissions**. Plain DTOs need no behaviour. 🔴 getter/setter ceremony ≠ encapsulation.

### Production principles [Q15]

| Principle | Rule | Mechanism | 🔴 If skipped |
|---|---|---|---|
| Fail fast | crash loudly at boot/boundary | env schema at startup; 400 at edge; health check truly fails | corrupt data limps to prod, 500 for first user |
| Idempotency | twice = once | idempotency key + `UNIQUE(tenant,key)`; store result; consumer checks business key in same txn | double charge, double email (retries GUARANTEED) |
| Least privilege | minimum permission | app DB user no DROP; deploy key deploy-only; support read-only+audited | leaked key = total breach |

🔢 HTTP: GET/PUT/DELETE idempotent by spec; POST/PATCH not. Queue delivery = **at-least-once**; "exactly once" ≈ myth.
🟡 Fail fast at boundaries; user flows degrade gracefully (cached + banner).

### One-line shelf [Q16]
- **Composition > inheritance:** `Notifier` HAS channels[] vs `EmailSmsPushNotifier extends…` explosion. Fragile base class.
- **Law of Demeter:** `order.customer.address.city` 🔴 → `order.shippingCity()` 🟢.
- **Least astonishment:** `getUser()` must not delete/send email.
- **Boy Scout:** leave touched code cleaner, small safe, no drive-by rewrites.
- **Chesterton's fence:** weird `sleep(100)` may hide a race, understand before removing, remove with test.
- **Work → right → fast:** correctness, clarity, then profiled optimisation.
🔵 *"Principles are heuristics, when I bend one, I say which and why."*

---

## 🏗️ 5. ARCHITECTURE — trade-off matrix [Q17–Q21]

> 🇧🇩 সহজ বাংলায়: প্রতিটা style এক সমস্যা সমাধান করে, নতুন সমস্যা আনে। বাছাই দল, traffic, বাজেট দেখে, fashion দেখে নয়।

### Monolith → modular monolith → microservices [Q17]
```
MONOLITH            MODULAR MONOLITH ★default    MICROSERVICES
1 codebase/deploy   1 deploy, STRICT modules     N services, own data each
1 DB, boundaries    published interfaces,        network calls, sagas,
= conventions       no cross-table access,       tracing, N pipelines,
                    enforced by tooling          partial failure possible
🟢 1–10 eng         🟢 3–30 eng                  🟢 30+ eng / many teams
```
Decision inputs: team size (<~10–15 eng → monolith/modular wins) · scaling asymmetry (one hot module?) · deploy independence pain (measured!) · consistency (money → one DB ACID) · ops maturity.
🟢 **Monolith first** (Fowler): extract along seams you DISCOVERED. e.g. voice processing scales differently → extract that piece; billing stays.
🔴 "Microservices = modern/scalable", scalable for whom, ops cost what, team how big? Answer with numbers.

### Serverless + event-driven [Q18]

| | Serverless (FaaS) | Event-driven |
|---|---|---|
| Shape | run per request, scale 0→N, pay/use | publish fact `InvoicePaid`, consumers react |
| 🟢 | spiky, short, stateless: nightly report, webhook | 1 fact → many reactions; queue absorbs 10x burst |
| 🔴 | cold start ~100ms–s; long-lived voice/WebSocket; steady traffic often pricier | simple CRUD; eventual consistency; debug without correlation IDs = misery |
| Rules | fit-check latency + duration limits | past-tense facts · idempotent consumers · schema v2 · **DLQ + alert** · ordering per-aggregate only |

```
billing ──InvoicePaid──▶ queue ─┬─▶ email (down 1h? queue holds, nothing lost)
                                ├─▶ ledger        🔴 no DLQ = poison message loops forever
                                └─▶ analytics     🔴 consumer not idempotent = double entry
```
🔵 *"Synchronous = immediate consistency + simple debug; events = decoupling + eventual. Choose per flow."*

### Layered vs hexagonal vs clean [Q19]
```
LAYERED:  UI ─▶ service ─▶ domain ─▶ DB        deps point DOWN · simple · risk: logic leaks to controller/SQL
HEXAGONAL:        ┌─ HTTP adapter ─┐
          DB adapter ─▶ PORT ─▶ [DOMAIN CORE] ◀─ PORT ◀─ Stripe adapter
                        deps point INWARD · core imports NO framework/DB
CLEAN: entities → use cases → interface adapters → frameworks (same rule, more rings/ceremony)
🟢 hexagonal-lite at real boundaries (payments, notify, storage); plain layered honest CRUD inside
🔢 payoff: pricing core pure → 200 unit tests <1s, no DB; swap gateway = adapter only
🔴 full clean for CRUD admin = 6 files/endpoint, juniors drowning
```

### CQRS + event sourcing — narrow tools [Q20]

| | CQRS | Event sourcing |
|---|---|---|
| Split | write model (rules) ≠ read models (per screen) | store EVENTS, state = fold(events) |
| 🟢 | read:write ~1000:1, complex read shapes | audit law, time-travel, finance/medical |
| Cost | sync lag, 2 models to evolve | old-event schema evolution, snapshots, hard ad-hoc query |
| Lite version ★ | summary table/materialised view: dashboard p95 4s→80ms | append-only audit table for money, not full ES |

🔴 "CQRS = separate databases" (models separate, stores optional). 🔴 Event sourcing for todo app.

### ★ TRADE-OFF MATRIX — memorise this [Q21]

| Criterion | Monolith | Modular mono | Microservices | Serverless | Event-driven |
|---|---|---|---|---|---|
| Team fit | 1–10 ● | 3–30 ● | 30+ ● | spiky ● | async flows ● |
| First feature speed | ● | ● | ○ plumbing | ◐ | ○ contracts |
| Deploy independence | ○ | ○ | ● | ● | ◐ |
| Consistency | ● ACID | ● ACID | ○ sagas | ◐ | ○ eventual |
| Independent scaling | ○ | ○ | ● | ● 0→N | ● per consumer |
| Debug one request | ● stack trace | ● | ○ tracing req | ◐ | ○ correlation IDs |
| Ops cost | ● lowest | ● | ○ highest | ◐ lock-in | ◐ broker+DLQ |
| Failure isolation | ○ | ○ | ● partial | ● | ● |
| Cross-boundary refactor | ● | ◐ | ○ API versions | ◐ | ○ event schemas |

**Decision procedure:** ① team size/skills ② consistency (money/inventory?) ③ traffic shape ④ deploy pain measured ⑤ ops maturity ⑥ budget → ADR + revisit triggers.
**Extraction triggers:** deploy queue >1 day blocking teams · module needs 10x resources · repeated blast-radius incidents. 🔴 fashion/resume = not a trigger.
🔵 *"For your 6 engineers and ACID billing, modular monolith wins 6 of 9, here is the trigger I would watch."*

---

## 🧪 6. TESTING — pyramid [Q22–Q24]

> 🇧🇩 সহজ বাংলায়: প্রতিটা স্তর আলাদা ধরনের ভাঙন ধরে। এক স্তর বাদ মানে নাম-জানা একটা গর্ত।

| Type | Tests | Speed | Example | Catches |
|---|---|---|---|---|
| Unit | 1 function, fakes | ms, 1000s | tax 15% of 10,000 = 1,500 | logic, edges |
| Integration | real API+DB/Redis (Docker) | 100ms–s | POST invoice, tenant filter real | wiring, SQL, auth |
| E2E | user journey, real browser | s–min, flaky risk | login→invoice→pay→receipt | broken real flows |
| Contract | consumer/provider agreement | fast | `total:number` must not rename | breaking API change |
| Load | traffic behaviour (k6) | min, needs env | 500 concurrent, p95<500ms, err<1% | N+1, pool, hot rows |
| Security | authZ/injection/deps | varies | tenant A token ≠ tenant B invoice (IDOR) | leaks, escalation |
| UAT | real users accept | human time | clinic staff: day of bookings | wrong thing built |

+ smoke (post-deploy alive?) · regression (every bug → test forever) · exploratory (human hunting).
🟢 Minimum SaaS suite: unit money/rules/state · integration auth+tenant+critical writes (REAL Postgres) · 5–15 e2e journeys · smoke in pipeline · load pre-launch · CI dep/secret scan + IDOR test per resource.
🔴 100% coverage vanity: cover RISK not getters. 🔴 Mocking your own DB in "integration" tests.

### Pyramid vs trophy vs ice-cream cone [Q23]
```
PYRAMID ★              TROPHY (frontend)         ICE-CREAM CONE 🔴
   /\  e2e few            /\  e2e                   ▽▽▽ manual/e2e MOST
  /--\ integration       /--\ integration BIGGEST   ▽▽  some integration
 /----\ unit 1000s      /----\ unit                ▽   few unit
feedback ms→s          static types/lint base     45-min suite, 8% flake
                                                  → team merges RED → value 0
🔢 targets: unit <1–2min · PR pipeline <10min · e2e journeys <15min parallel · flake = bug with owner+deadline
🔴 "re-run until green" culture. Quarantine → fix or delete.
```

### TDD / BDD [Q24]
```
TDD: RED failing test ─▶ GREEN minimum code ─▶ REFACTOR clean, stay green (minutes/cycle)
🟢 rules-heavy: money math, pricing, state machines, permissions, parsers · bug fix = failing test FIRST always
🔴 CRUD scaffolding / pixel UI / heavy mocking locks bad design · test BEHAVIOUR via public interface
BDD: Given unpaid invoice · When webhook arrives TWICE · Then paid once, ONE ledger entry
🟢 BDD-lite: Given/When/Then acceptance criteria in ticket → mapped to integration/e2e, no Cucumber needed
🔴 "TDD = 100% coverage" · "BDD = Cucumber tool", both are thinking tools
```

---

## ⚙️ 7. PROCESS — Agile/estimate/review/CI-CD [Q25–Q29]

> 🇧🇩 সহজ বাংলায়: ভালো process অদৃশ্য; খারাপ process সবার সময় খায়। অনিশ্চয়তা বেশি হলে চক্র ছোট।

### Model selector: uncertainty × late-discovery cost [Q25]

| Model | Shape | 🟢 Fits | 🔴 Breaks |
|---|---|---|---|
| Waterfall | phase gates, sequential | fixed spec, regulated, contract-priced | requirements move → "change requests" |
| Agile (values) | iterative feedback; manifesto 2001: people>process, working SW>docs, collaboration>contracts, change>plan | learning needed | "we're agile" = no plan/no docs chaos |
| Scrum | sprints 1–4wk, PO/SM/devs, ceremonies | product team, stakeholder feedback/sprint | interrupt work; fake Scrum (no feedback, weak PO) |
| Kanban | continuous flow, WIP limits, pull | ops/support/maintenance | no WIP limit = all started, none finished |
| Spiral | risk loops: objectives→risk→prototype→evaluate | novel tech, high risk, large | overhead on small known work |

🟢 Reality = hybrid: waterfall at contract/compliance boundary, Agile inside team. 🔴 mini-waterfall per sprint (dev wk1, QA wk2, deploy never).
🔴 "Agile = no docs/planning", manifesto: value left MORE, not INSTEAD.

### Ceremonies = feedback loops [Q26]

| Ceremony | Cadence | Loop | Output | 🔴 Anti-pattern |
|---|---|---|---|---|
| Planning | sprint start 2–4h |, | sprint goal 1 sentence + backlog | assignment ceremony, no goal |
| Daily standup | 15 min | blockers | blockers owned, help offered | status to manager, 45-min solving |
| Refinement | mid-sprint ~1h | readiness | ready stories: small, testable, criteria | 6 months ahead / never |
| Review | sprint end ~1h | product truth | demo WORKING sw → backlog changes | slides, no stakeholders |
| Retro | sprint end ~1h | process | ONE owned action, checked next time | venting, same complaints |

**Kanban mechanics:** board + **WIP limit** (Doing ≤3 for 4 devs) → finish-before-start · pull system · cycle time/throughput/aging WIP.
🔢 **Little's Law:** cycle time = WIP ÷ throughput. Halve WIP → halve cycle time.
**DoR:** criteria + design note if risky + estimate. **DoD:** code+tests+review+deployed/flagged+docs/monitoring. 🔴 "done = works on my laptop" → prod becomes QA.

### Estimation [Q27]

| Method | Unit | Use |
|---|---|---|
| Story points | relative size 1,2,3,5,8,13 vs reference | sprint forecasting; velocity = team ruler only |
| T-shirt | XS–XL | roadmap rough sort |
| Three-point PERT | (O+4M+P)/6 | O=2,M=5,P=14 → **6 days** + spread warns |
| Flow forecast | throughput history | "6±2 items/wk → 30 items ≈ 5–7 wks" |

**Why estimates fail:** unknown unknowns · planning fallacy (happy path) · hidden work (review/QA/deploy/docs/interrupts) · scope creep · estimate→commitment→deadline→silent quality cut. Hofstadter: always longer, even accounting for Hofstadter.
🟢 Kit: RANGE + written assumptions · break to ≤2–3 day pieces · **spike** 2–4h converts unknown→known · calibrate own bias (3-day tasks avg 5 → ×1.6 openly) · **forecast ≠ commitment ≠ target**.
🔴 Points→hours conversion · velocity compared across teams / used as performance metric (inflates points).
e.g. bKash: "2 days" happy path vs sandbox wait+webhook quirks+refund+reconciliation → O=2,M=6,P=15 → ~7.2 days. Quote range = plan; quote 2 = missed deadline.

### Review + docs [Q28]
```
PR <~400 lines = real review · 2,000 lines = "LGTM" + regret
author: why/what/how-tested/screenshots · reviewer: code not person, nit vs blocker, <1 working day
automate style (lint/format) → humans review LOGIC: correctness · security (tenant filter!) · tests · clarity
ADR 1 page: context · decision · alternatives · consequences · revisit trigger
  e.g. ADR-007 modular monolith: 4 eng, ACID billing; revisit when deploy queue >1 day
README: what · run local <30min · architecture sketch · deploy/rollback · secrets WHERE (not secrets) · who to ask
API docs: OpenAPI generated from code (cannot rot) + examples/errors/auth/rate-limit/versioning
🔴 "code is self-documenting", code shows WHAT, never WHY/rejected/2am-rollback
🟢 solo project: still README+ADR, future you is a stranger in 6 months
```

### Git workflow + CI/CD [Q29]

| Workflow | Shape | 🟢 | 🔴 |
|---|---|---|---|
| Trunk-based ★ | branches <1–2 days, flags for unfinished | high-performing teams (DORA) | needs strong CI + flags |
| GitHub Flow | branch→PR→merge→deploy | web products | long branches creep |
| Git Flow | develop/release/hotfix | versioned/shrink-wrap | heavy pain for web SaaS |

```
CI: PR → lint·type·unit·integration(real DB)·scan ── red = NO MERGE, main always releasable
CD delivery = ready, human clicks · CD deployment = green auto-deploys (flags/canary/guardrails)
pipeline: build ONCE image:gitSHA → staging+smoke → canary 1–5% → rollout → watch 15–30min
          rollback = previous SHA · migrations expand-contract (old+new code coexist)
🔴 "CI/CD = Jenkins tool", practice = small batches + automation + fast feedback
🔴 monthly big-bang merge: 3 days conflicts, stale integration bugs
```

---

## 📏 8. QUALITY — numbers [Q30]

> 🇧🇩 সহজ বাংলায়: সংখ্যা ছাড়া quality শুধু মতামত। প্রতিটা গুণে একটা করে মাপ বাঁধো, তারপর trade-off স্পষ্ট করো।

| Attribute | Question | 🔢 Measurable target shape | Improve via |
|---|---|---|---|
| Reliability | works when needed? | SLO 99.9% = ≤**43.2 min/mo** · 99.95%=21.6 · 99%=7.3h | redundancy, rollback, restore drills, error budget |
| Performance | fast under load? | p95<300ms, p99<800ms @200 req/s · LCP<2.5s | index, cache, kill N+1, CDN, profile first |
| Scalability | breaks at 10x? | 200→2,000 tenants <2x infra cost | stateless tier, queues, replicas, shard LAST |
| Maintainability | change fast/safe? | lead time commit→prod <1 day · new dev PR ≤2 days · change-fail <15% | tests, modularity, docs, small PRs |
| Security | who can do what? breach? | 0 critical vuln >7 days · IDOR test/resource · MFA admin | least privilege, server authZ, audit, patching |
| Usability | succeed unaided? | task success ≥90% (5-user test) · tickets/100 users ↓ | research, prototypes, fix-it error messages |
| Operability | move/run/observe? | restore drilled <1h · alert→runbook 100% | IaC, containers, logs/metrics/traces |

🔢 Live arithmetic: 30-day month = 43,200 min; 0.1% = 43.2 min. p95 = 95% faster than X; **average hides the suffering tail**.
⚖️ Trades: security checks ↔ usability · caching ↔ consistency · sharding ↔ maintainability. Pick 2–3 attributes, SLO them, error budget governs release risk (budget spent → freeze features, fix reliability).
🔴 Everything 99.99% = burning money on digits users cannot feel. 🔴 "scalable and secure" with no numbers/load shape = zero information.
e.g. voice receptionist: first audio <~1s (callers hang up on silence) + 99.9% clinic hours + recording isolation/retention → 3 numbers drive architecture.

---

## 🧠 9. SENIOR MINDSET — debt/legacy [Q31–Q35]

> 🇧🇩 সহজ বাংলায়: Senior মানে বেশি code নয়, ভালো বিচার: আসল সমস্যা কোনটা, trade-off কী, কখন না বলতে হয়।

### Junior brain vs senior brain [Q31]

| Situation | Junior | Senior |
|---|---|---|
| Ticket | codes immediately | problem? criteria? non-goals? existing code? |
| Ambiguity | guesses / blocks | assumption stated, reversible path, risk flagged early |
| Bug | fix symptom ×1 | reproduce→root cause→siblings?→regression test |
| Estimate | 1 optimistic number | range+assumptions+spike |
| Tech choice | newest/shiniest | boring default; new needs unique problem + exit cost |
| Prod issue | "not my code"/panic | mitigate, communicate, blameless postmortem |
| Review | style nits/silence | risk: correctness/security/tests; teaches |
| Done | my machine | deployed+monitored+documented+rollback known |

e.g. "Export invoices": junior = library+endpoint. Senior = rows 10k or 1M→async? tenant test, PII audit+expiring signed URL, streaming not load-all, criteria with finance.
🟡 Senior ≠ slow: small safe change ships in an hour with a test. Ceremony scales with risk, both directions.

### Ownership + trade-off format [Q32]
```
OWNERSHIP = outcome end-to-end (clarify→ship→monitor→fix→document→handover), NOT heroics/solo
TRADE-OFF SENTENCE: "A buys X at cost Y; B buys P at cost Q; recommend A because constraint Z; revisit if W."
DOORS: one-way (DB choice, public API, deletion) = slow care · two-way (module split, UI) = speed
BUILD vs BUY: buy commodity (auth/payments/email); build only differentiator. Hand-rolled auth = expensive hobby
DECISION TEMPLATE: context → ≥2 real options → criteria (cost/risk/time/skill) → decision → consequences → trigger
🔴 "It depends" + silence. Depends on WHAT, which way does each factor push?
e.g. deadline: cut SCOPE (CSV now, PDF next sprint) not tests/tenant checks, stated in writing
```

### Technical debt — Fowler quadrants [Q33]

|  | Deliberate | Inadvertent |
|---|---|---|
| **Prudent** | "ship now, refactor next sprint", deadline real, plan written | "now we know the right design" (learning) |
| **Reckless** | "no time for tests, ever", no repayment plan | "what's layering?" (ignorance) |

🟣 Cunningham: borrowing against future change speed; interest = slower changes + more bugs.
🟢 Manage: visible tickets with interest ("pricing: +2 days/change × 6/quarter; repay 1 wk, payback 1 quarter") · budget ~10–20% / Boy Scout · repay HOT code, ignore cold · stop new reckless debt via DoD.
🟡 Pre-PMF: prudent debt often correct. Money/security correctness debt = reckless by definition.
🔴 "Refactor later" no ticket/budget/trigger, later never, interest always.

### Refactoring vs rewrite [Q34]
```
REFACTOR = structure change, behaviour SAME, proven by tests. Small steps, green each step, separate PRs.
sequence: characterisation tests pin current behaviour → extract/rename/strategy → commit often
strangler: new beside old → route gradually → delete old when proven
SMELLS: long function 3 jobs · duplication ×3 · feature envy · money as float · shotgun surgery (1 change 12 files)
🔴 refactor cold/about-to-delete code · refactor money paths without tests · call rewrite "refactoring"
REWRITE loses frozen edge-case rules; second-system effect. e.g. 600-line processPayment → extract/PR/week → gateway in 1 day
```

### Legacy playbook [Q35]
```
LEGACY (Feathers) = code WITHOUT TESTS, any age. Yesterday untested = legacy; 10-yr tested = asset.
1 read+run+observe (logs/data/users) before judging
2 characterisation tests at the seam (50 real historical invoice totals)
3 strangler fig + anti-corruption layer (old model ↔ new model)
4 branch by abstraction in-place · delete dead code with usage evidence
5 rewrite ONLY if: small + rules documented + incremental truly blocked
🔴 "rewrite in new framework" as first sentence = junior signal
🟢 revenue never stops, risk never spikes: shrink old module quarterly
```

---

## 🎤 60-SECOND STORIES

> 🇧🇩 সহজ বাংলায়: প্রতিটা গল্প ৬০ সেকেন্ডে জোরে বলো: সমস্যা, সিদ্ধান্ত, সংখ্যা, ফল। বাংলায় মানে পাশেই আছে।

| # | Story (say it) | বাংলায় মানে |
|---|---|---|
| 1 | "Coding is a third of the cost; the rest is requirements, safe change, coordination, operations. Knight Capital died from deployment inconsistency, not typing, engineering controls those risks." | Code খরচের এক-তৃতীয়াংশ; বাকিটা requirement, নিরাপদ পরিবর্তন, সমন্বয়, operation। |
| 2 | "We run a modular monolith: single-digit engineers, ACID billing, one deploy. Boundaries are enforced, extraction triggers are in an ADR, voice processing crossed the scaling trigger, so only that piece is separate." | ছোট দল + ACID billing বলে modular monolith; শর্ত মিললে তবেই অংশ আলাদা। |
| 3 | "A payment webhook arrived twice and credited twice. Fix: unique constraint on gateway event ID, check-before-apply in one transaction, replay returns 200, plus an integration regression test. Retries are guaranteed; idempotency is not optional." | Webhook দুইবার এসে দুইবার credit, idempotency দিয়ে ঠিক, regression test-সহ। |
| 4 | "Our suite was 400 e2e tests, 45 minutes, flaky, the team merged red. We moved rules to unit, seams to integration on a real DB, kept 12 journeys. Seven minutes, merges trustworthy again." | Ice-cream cone থেকে pyramid: suite ৪৫ মিনিট থেকে ৭ মিনিট। |
| 5 | "I estimated 3 days, took 8, happy-path single number, hidden refund scope. Now: ranges, named assumptions, spike unknowns, flag risk day one. That miss changed my system, not just my apology." | Estimate ভুল থেকে শিক্ষা: range, অনুমান, spike, প্রথম দিনেই ঝুঁকি জানানো। |
| 6 | "Deadline Friday? I cut scope, not the safety floor: core flow with tests and review, reports next week behind a flag. If risk must be taken, it is named, owned in writing, wrapped in rollback." | তারিখ মেলাতে scope কাটি, নিরাপত্তা নয়। |
| 7 | "Legacy billing, no tests, runs the company. Characterisation tests on 50 historical totals, extract pricing behind the same interface, strangle slice by slice. Revenue never stops, risk never spikes." | Legacy rewrite নয়: test দিয়ে আটকে টুকরো টুকরো বদল। |
| 8 | "Quality is numbers: 99.9% SLO is 43 minutes a month, p95 under 300ms at stated load, lead time under a day. I trade attributes explicitly instead of promising all of them." | Quality মানে সংখ্যা: SLO, p95, lead time, সব গুণের প্রতিশ্রুতি নয়। |

---

## 🧱 APPENDIX — draw/say these

> 🇧🇩 সহজ বাংলায়: এই ছবিগুলো সাদা বোর্ডে আঁকতে আর মুখে বলতে পারলেই ভিত্তি পাকা।

### A1. SDLC loop (per story, not per year)
```
criteria ─▶ design note ─▶ PR+tests ─▶ review ─▶ CI ─▶ flag deploy ─▶ dashboard ─▶ feedback ─┐
   ▲                                                                                          │
   └──────────────────────────── next slice ◀─────────────────────────────────────────────────┘
artifact at EVERY step · scale ceremony to risk · skipping phase = risk moves to prod
```

### A2. Hexagonal core
```
        HTTP adapter          CLI adapter
             │                     │
             ▼                     ▼
   ┌─────────────────────────────────────┐
   │  PORTS (interfaces core defines)    │
   │  ┌───────────────────────────────┐  │
   │  │ DOMAIN CORE: pricing, booking │  │   imports: NOTHING framework/DB
   │  │ state machine, permissions    │  │   tests: pure, 200 cases <1s
   │  └───────────────────────────────┘  │
   └─────────────────────────────────────┘
             ▲                     ▲
        Postgres adapter     Payment adapter (Stripe/bKash swap = adapter only)
```

### A3. Test pyramid with budgets
```
        /‾‾‾‾‾\      e2e 5–15 journeys · <15min parallel · flake owned
       / integ \     real DB/Redis · auth+tenant+money writes
      /  unit   \    1000s · ms each · rules/state/money · suite <1–2min
     PR pipeline total <10min or team bypasses it
```

### A4. Estimation sentence (fill blanks aloud)
```
"___ to ___ days, assuming ___; unknown is ___; a ___-hour spike converts it;
 forecast ≠ commitment; I flag risk on day 1 if ___ breaks."
three-point: (O + 4M + P) / 6 · break pieces ≤2–3 days · calibrate own bias
```

### A5. Trade-off sentence (fill blanks aloud)
```
"Option A buys ___ at cost ___; option B buys ___ at cost ___;
 our constraint is ___, so I recommend ___; revisit if ___ changes."
one-way door = slow · two-way door = fast · write it in ADR/PR
```

### A6. Numbers card — recite cold
```
99.9% = 43.2 min/mo · 99.95% = 21.6 · 99% = 7.3h · month = 43,200 min
p95/p99 not average · PR <~400 lines · suite <10min · WIP↓ ⇒ cycle time↓ (Little)
maintenance ~60–80% lifecycle · read:write ~10:1 · refactor budget ~10–20%
money = integer minor units · 2^32 = 4.3B combos · frame 60fps = 16.6ms
```

### A7. Principles cheat-grid — smell → principle → move
| Smell you see | Principle | Move |
|---|---|---|
| class does tax+PDF+email+DB | S | split by reason-to-change |
| if-else chain grows per new type ×6 files | O | strategy interface + registry |
| subclass throws on parent method | L | composition / split interfaces |
| fake empty method implementations | I | segregate interfaces |
| `new Db()` inside service, untestable | D | inject abstraction, fake in tests |
| tax rate hard-coded ×4 | DRY | one `TaxPolicy`, knowledge single-sourced |
| CQRS microservices for 50-user CRUD | KISS | modular monolith, boring REST |
| plugin engine, 2 flows, 3 users | YAGNI | 2 functions, generalise at 3rd |
| `Utils.ts` junk drawer | cohesion | move to owning module |
| reports SQL into billing tables | coupling | published contract function |
| `invoice.status='paid'` from anywhere | encapsulation | `markPaid()` guards invariant |
| missing env → 500 for first user | fail fast | validate at boot, exit loud |
| webhook ×2 = credit ×2 | idempotency | unique event ID + check-in-txn |
| app DB user can DROP TABLE | least privilege | scoped grants, audit |
| `a.b.c.d` chains everywhere | Demeter | ask immediate friend |
| deep class tree per channel combo | composition | channels[] list of small objects |

### A8. SDLC artifact checklist — pin on wall
```
□ acceptance criteria + non-goals written      □ schema + API contract + ADR (risky?)
□ small PR, why/what/how-tested                □ unit rules + integration seams + e2e journeys
□ tenant-isolation + IDOR tests                □ migration expand-contract, rollback known
□ flag/canary plan, dashboard + alert ready    □ README/runbook updated, support told
scale to risk: button colour = 2 boxes · payment schema = ALL boxes
```

### A9. Role × artifact × metric (who produces what, judged by what)
| Role | Artifact | Metric that judges |
|---|---|---|
| Frontend | components, a11y, bundle budget | LCP/INP p95, task success |
| Backend | API, schema, queues | p95, error rate, data correctness |
| Full-stack | shipped slice end-to-end | lead time, outcome metric |
| DevOps | pipeline, IaC, environments | deploy freq, rollback minutes |
| SRE | SLO, error budget, postmortems | availability, MTTR |
| QA/SDET | test strategy, automation | escaped defects, flake rate |
| Data | pipelines, models, quality checks | freshness, correctness, cost |
| ML/AI | eval set, serving, prompts/agents | eval score, latency, cost/req |
| Security | threat model, audits, fixes | critical vuln age, blast radius |
| Architect | ADR, boundaries, standards | decision quality, adoption |
| PM | roadmap, criteria, non-goals | user outcome, not output count |

### A10. Process numbers card
```
sprint 1–4wk · standup 15min · planning 2–4h/2wk · retro = 1 owned action
WIP Doing ≤3 (4 devs) · cycle = WIP/throughput (Little) · DoD incl. deployed+docs
points 1,2,3,5,8,13 relative · PERT (O+4M+P)/6 · spike 2–4h · pieces ≤2–3 days
PR <~400 lines · review <1 working day · trunk branches <1–2 days · canary 1–5%
watch post-deploy 15–30min · rollback = previous SHA, minutes not hours
```

### A11. Architecture decision tree (say the branches aloud)
```
team <~10–15 eng? ──yes──▶ modular monolith (default) ──▶ triggers? extract piece
        │no                        ▲                              │
many teams blocking deploys? ──────┴── measured pain ──▶ extract bounded context
one module 10x resources / different runtime (voice)? ──▶ separate service/worker
spiky short stateless job? ──▶ serverless/cron        1 fact → many reactions? ──▶ events+DLQ
rich domain rules? ──▶ hexagonal core                  honest CRUD? ──▶ layered, boring
read:write extreme / audit law? ──▶ read model / audit log first, full CQRS/ES last
EVERY branch ends: ADR + revisit trigger + rollback/undo story
```

### A12. Hostile-answer formula (Q36–Q43 in one shape)
```
1 AGREE with the true part   ("for the first weeks, tests do slow you")
2 NUMBERS over adjectives    (team size, 43.2min, <10min suite, range not point)
3 CONDITION that flips you   ("triggers written: deploy queue >1 day → extract")
4 ALTERNATIVE you offer      ("cut scope Friday, safety floor intact")
🔴 never: defend everything · blame others first · fashion words · single optimistic number
```

---

## ⚡ DRILLS — cover answers, say aloud

> 🇧🇩 সহজ বাংলায়: উত্তর ঢেকে জোরে বলো, তারপর মিলিয়ে দেখো।

| # | Drill | Answer in one line |
|---|---|---|
| 1 | SE vs coding vs CS, 45s? | theory / syntax / working program / team-time-change-cost-risk discipline |
| 2 | SDLC artifact per phase? | criteria · ADR/API/schema · tested PR · sign-off · SHA+rollback · dashboards/runbooks |
| 3 | Class: tax+PDF+email+DB? | S (+D) violated; split calculator/renderer/mailer/repo, inject |
| 4 | Gateway #3, if-else ×6 files? | Open/Closed → strategy interface + registry, new file only |
| 5 | 4 eng, billing, 200 tenants: arch? | modular monolith, ACID, triggers in ADR |
| 6 | Webhook ×2 = credit ×2? | idempotency: unique event ID, check-in-txn, 200 on replay, regression test |
| 7 | "Estimate reports" in meeting? | clarifying Qs / range / spike; assumptions written; forecast≠commitment |
| 8 | 400 e2e, 45min, flaky? | ice-cream cone → unit rules, integration seams, ~12 e2e, <10min |
| 9 | 99.9% = ? 99.95% = ? five nines? | 43.2 min · 21.6 min · ~26s/mo, unjustifiable cost for most |
| 10 | Debt interest 12d/qtr, repay 5d? | repay now, hot code, characterisation tests first |
| 11 | Friday, cut tests? | cut scope not safety; written risk acceptance; rollback+watch |
| 12 | Junior: rewrite legacy? | frozen rules; characterisation→strangler; rewrite after discovery only |

---

## 🥊 APPENDIX B — Hostile bank Q36–Q43: প্রশ্ন → কাঠামো → 🔵 লাইন → 🔴 ফাঁদ
> 🇧🇩 সহজ বাংলায়: এই ৮টা প্রশ্ন জ্ঞান নয়, চাপে মর্যাদা পরীক্ষা করে। নিয়ম একটাই: রাগ নয়, আত্মরক্ষার লম্বা গল্প নয় — ছোট জবাব, প্রমাণ, এগিয়ে যাওয়া। প্রতিটা জোরে বলো timer দিয়ে, ৬০ সেকেন্ডের মধ্যে।

| Q | Hostile প্রশ্ন | কাঠামো | 🔵 Say this | 🔴 Trap |
|---|---|---|---|---|
| Q36 | "SE is just coding with meetings." | Coding = এক অংশ; বাকিটা requirement, design, test, deploy, maintain — যেখানে আসল খরচ | "Coding is where software is typed. Engineering is everything that decides whether the right thing survives production, change, and time." | Meeting নিয়ে রসিকতায় যোগ দেওয়া |
| Q37 | "Why not microservices? Everyone serious does." | Team/load বাধ্য না করলে monolith/modular; বণ্টিত system-এর খরচ (network, consistency, ops) আগে বলো | "I would not add microservices until the team or the load forces it. A modular monolith gives us boundaries without distributed-systems cost." | Fashion-এ রাজি হওয়া বা উল্টো ধর্মযুদ্ধ |
| Q38 | "Estimate 3 days, took 8. Trust you?" | দায় নাও, কারণ নির্দিষ্ট (অজানা dependency/scope বদল), পরের বার পদ্ধতি: range+assumption+early warning | "That estimate was mine and it was wrong because I missed ___. Now I give a range with assumptions, and I warn as soon as the risk appears, not at the deadline." | অজুহাতের তালিকা, অন্যের দোষ |
| Q39 | "Tests slow us down." | আজ ধীর, কাল দ্রুত: regression ধরা, refactor-এর সাহস, prod bug-এর খরচ তুলনা | "Tests slow the first hour and speed up every month after. The expensive bug is the one production finds." | "100% coverage" প্রতিশ্রুতি |
| Q40 | "Client wants Friday. Cut tests/review, ship." | ঝুঁকি লিখিতভাবে স্পষ্ট করো, scope কাটার প্রস্তাব দাও, মান কাটা নয়; সিদ্ধান্ত মালিকের, পরিণতি জানিয়ে | "I can ship Friday if we cut scope. If we cut tests and review instead, here is the risk in writing — that decision needs your sign-off." | চুপচাপ মেনে পরে দোষ নেওয়া |
| Q41 | "Full-stack = mediocre at everything." | T-shaped: গভীর এক-দুই জায়গায়, পুরো পথে কাজ চালানোর মতো; প্রমাণ উদাহরণে | "My depth is backend and databases; my breadth means I can own a feature from schema to screen. Let me show you with an example." | সবকিছুতে expert দাবি |
| Q42 | "Legacy is garbage. Rewrite in 2 weeks, yes?" | Rewrite = লুকানো নিয়ম হারানো; strangler: characterization test, ধাপে ধাপে বদল, ব্যবসায়িক যুক্তি | "A rewrite throws away rules nobody wrote down. I would strangle it: tests around current behaviour, replace piece by piece, value every week." | ২ সপ্তাহে হ্যাঁ বলা |
| Q43 | "Agile = no planning. Velocity dropped — slacking?" | Agile = ছোট পরিকল্পনা বারবার, পরিকল্পনাহীনতা নয়; velocity দলের planning সংখ্যা, ব্যক্তির রিপোর্ট কার্ড নয় | "Velocity measures the team's forecasting, not a person's worth. It dropped because ___; here is what I changed." | Velocity বাড়াতে estimate ফোলানো |

## 🔵 APPENDIX C — প্রতি Part-এর এক লাইন (পুরো poster মুখে)
> 🇧🇩 সহজ বাংলায়: ৯টা Part, ৯টা বাক্য — এগুলো বলতে পারলে পুরো software engineering-এর কঙ্কাল মুখে আছে।

| Part | 🔵 Line |
|---|---|
| 1 What SE is [Q1–Q4] | "Software engineering is building software that survives change, scale, and time — coding is only one phase of it." |
| 2 SDLC [Q5–Q7] | "Most of a system's life is maintenance, so I optimise for reading and changing, not just writing." |
| 3 Roles + ladder [Q8–Q10] | "Seniority is scope and ambiguity handled, not years or syntax speed." |
| 4 Principles [Q11–Q16] | "SOLID, DRY, KISS, YAGNI all serve one goal: change in one place, not ten." |
| 5 Architecture [Q17–Q21] | "Architecture is trade-offs with triggers: I choose the simplest shape that survives the known load, and I name what would change my mind." |
| 6 Testing [Q22–Q24] | "Many fast unit tests, fewer integration tests, very few end-to-end — each layer catches a different failure." |
| 7 Process [Q25–Q29] | "Process exists to make work visible and limit work in progress; if it does neither, it is ceremony." |
| 8 Quality [Q30] | "Quality attributes need numbers: 99.9% availability still allows about 43 minutes of downtime a month." |
| 9 Senior mindset [Q31–Q35] | "Debt is a loan with interest; I take it deliberately, write down the repayment, and never pretend it is free." |

## ✅ COVERAGE CHECKLIST — 43/43 Qs encoded (tick when you can say it cold)

> 🇧🇩 সহজ বাংলায়: ৪৩টা প্রশ্নের তালিকা। না দেখে বলতে পারলেই টিক।

- [ ] Q1 SE vs CS/coding/programming · Q2 five failure modes + Ariane/Knight · Q3 eight-area map · Q4 software is weird (moving req, change cost)
- [ ] Q5 SDLC phases×artifacts · Q6 maintenance 60–80%, read:write · Q7 functional vs NFR, criteria, non-goals, money integers
- [ ] Q8 role map daily work + Conway · Q9 T-shaped full-stack · Q10 ladder scope/ambiguity/leverage
- [ ] Q11 SOLID violation→fix ×5 · Q12 DRY/KISS/YAGNI + rule of three · Q13 SoC/cohesion/coupling files-changed test
- [ ] Q14 abstraction vs encapsulation invariants · Q15 fail-fast/idempotency/least-privilege · Q16 composition/Demeter/Chesterton
- [ ] Q17 mono/modular/micro decision · Q18 serverless/event + DLQ · Q19 layered/hexagonal/clean · Q20 CQRS/event-sourcing lite · Q21 trade-off matrix + triggers
- [ ] Q22 test types ×7 failure classes · Q23 pyramid/trophy/cone + budgets · Q24 TDD selective + BDD criteria
- [ ] Q25 process selector uncertainty · Q26 ceremonies + WIP/Little/DoD · Q27 estimation methods + failure causes · Q28 review/ADR/README/API docs · Q29 git workflows + CI/CD pipeline
- [ ] Q30 quality attributes with numbers (43.2 min, p95, lead time, error budget)
- [ ] Q31 junior vs senior table · Q32 ownership/trade-off/doors · Q33 debt quadrants + interest math · Q34 refactoring vs rewrite · Q35 legacy strangler playbook
- [ ] Q36–Q43 hostile bank: meetings jibe · microservices fashion · missed estimate · tests slow · cut tests Friday · full-stack mediocre · rewrite legacy · Agile/velocity
- [ ] Drills 1–12 aloud · 60-second story per row · every 🔵 line without notes

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/software-engineering.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [master-map](master-map.md) · পরেরটা / Next: [sql](sql.md) ➡
