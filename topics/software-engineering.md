# Software Engineering — Foundational Masterclass for Riaz

⬅ [README](../README.md) · [Visual poster](../visuals/software-engineering.md) · [Glossary](../glossary-bangla.md) · ⬅ Prev: [README](../README.md) · Next: [SQL](sql.md) ➡

**Contents:**

- [Learning map (order matters)](#learning-map-order-matters)
- [Part 1, What software engineering is](#part-1--what-software-engineering-is)
- [Part 2, SDLC: the life of a piece of software](#part-2--sdlc-the-life-of-a-piece-of-software)
- [Part 3, Roles and the seniority ladder](#part-3--roles-and-the-seniority-ladder)
- [Part 4, Principles: SOLID, DRY, KISS, YAGNI and friends](#part-4--principles-solid-dry-kiss-yagni-and-friends)
- [Part 5, Architecture styles](#part-5--architecture-styles)
- [Part 6, Testing](#part-6--testing)
- [Part 7, Process: Agile, estimation, review, docs, CI/CD](#part-7--process-agile-estimation-review-docs-cicd)
- [Part 8, Quality attributes you can measure](#part-8--quality-attributes-you-can-measure)
- [Part 9, Senior mindset, debt, refactoring, legacy](#part-9--senior-mindset-debt-refactoring-legacy)
- [Part 10, Hostile Q&A bank](#part-10--hostile-qa-bank)
- [Drills (do aloud / on paper, then check)](#drills-do-aloud--on-paper-then-check)
- [Exit checklist (say each out loud without notes)](#exit-checklist-say-each-out-loud-without-notes)

> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/software-engineering.md) · 🏠 Memory palace room: **The Foundation Room (ভিত্তির ঘর)** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["What SE is<br/>not just coding"] --> B["SDLC + roles<br/>who does what"]
    B --> C["Principles<br/>SOLID DRY KISS"]
    C --> D["Architecture<br/>monolith to CQRS"]
    D --> E["Testing + process<br/>prove it, ship it"]
    E --> F["Senior mindset<br/>trade-offs, ownership"]
```

> For: 5+ years full-stack (TypeScript/Node, Laravel, React/Next, PostgreSQL/MySQL, Redis), real-time AI voice receptionist + multi-tenant SaaS experience, Dhaka + remote interviews.
> How to use: this is the foundation file, read it **before** the other 12 topics. Every other topic (SQL, DevOps, system design) is one room; this file is the building. Each Q teaches from zero, then gives the senior layer. Say the **Interview line** out loud.
> Simple English rule: every jargon word is explained the first time it appears.
> Numbers marked `~` / `e.g.` are typical ranges or worked examples, not claims about your system. Say "roughly" when you use them.

## Learning map (order matters)

> 🇧🇩 **সহজ বাংলায়:** আগে বোঝো software engineering জিনিসটা কী, তারপর software-এর জীবনচক্র (SDLC) আর কে কোন কাজ করে, তারপর নীতি (principles), তারপর architecture, testing, process, আর সবশেষে senior-এর মতো ভাবা। এই ক্রমে পড়লে বাকি ১২টা topic সহজ লাগবে।

1. **What SE is**: engineering = building software that survives users, time, and change, not just code that runs once.
2. **SDLC**: requirements → design → build → test → deploy → operate → maintain, with a real artifact at each phase.
3. **Roles + ladder**: frontend/backend/full-stack/mobile/DevOps/SRE/QA/data/ML/security/embedded/game/platform/architect/PM; junior → principal.
4. **Principles**: SOLID, DRY, KISS, YAGNI, separation of concerns, cohesion/coupling, abstraction, encapsulation, fail fast, idempotency, least privilege.
5. **Architecture**: monolith, modular monolith, microservices, serverless, event-driven, layered, hexagonal/clean, CQRS, and when each one hurts.
6. **Testing**: unit/integration/e2e/contract/load/security/UAT, the pyramid, TDD/BDD.
7. **Process**: Agile/Scrum/Kanban/waterfall/spiral, ceremonies, estimation, code review, ADR/README/API docs, git workflows, CI/CD.
8. **Quality attributes**: reliability, scalability, maintainability, security, usability, performance, each with a number you can measure.
9. **Senior mindset**: ownership, trade-off thinking, technical debt, refactoring, legacy systems.

**One sentence for the whole file:** Software engineering is the discipline of building software that is correct, changeable, operable, and affordable over years, by a team, under uncertainty, not just code that works on your machine today.

---

## Part 1 — What software engineering is

> 🇧🇩 **সহজ বাংলায়:** Coding হলো code লেখা। Software engineering হলো পুরো জিনিসটা এমনভাবে বানানো যাতে ২ বছর পরেও অন্য মানুষ বুঝতে পারে, বদলাতে পারে, আর রাত ৩টায় ভাঙলে ঠিক করা যায়।

### Q1: What is software engineering, exactly? (vs coding, programming, computer science)

> 🇧🇩 **সহজ বাংলায়:** Computer science হলো তত্ত্ব (algorithm, data structure)। Programming/coding হলো code লেখার কাজটা। Software engineering হলো দল নিয়ে, সময় আর বাজেটের মধ্যে, এমন software বানানো যেটা বছরের পর বছর চলে আর বদলানো যায়। Code লেখা তার মাত্র একটা অংশ।

**What (ki):** Four different things people mix up:

| Term | What it is | Output | Example question it answers |
|---|---|---|---|
| Computer science (CS) | The science: algorithms, data structures, computability, OS/network theory | Knowledge, proofs | "Can this be computed? How fast, in theory?" |
| Coding | Translating a known solution into a language's syntax | Lines of code | "Write this loop in TypeScript." |
| Programming | Coding + debugging + making a program work | A working program | "Make this script import the CSV correctly." |
| **Software engineering (SE)** | Applying engineering discipline, requirements, design, testing, process, operations, to build and **evolve** software with a team, over time, under cost/quality constraints | A product that stays correct, changeable, operable | "50 tenants, 3 developers, 2 years of changes, 99.9% uptime, half the budget, how?" |

The term was popularised at the 1968 NATO conference, called because software projects kept failing late and over budget, the "software crisis". The point of the word *engineering* was: borrow the discipline of bridges and aircraft (specs, reviews, testing, margins) instead of heroic improvisation.

**Why (keno):** Interviewers ask this to see if you think like a coder ("I write features") or an engineer ("I own outcomes over time"). The senior signal is the words **team, time, change, cost, risk**.

**How (kivabe):** In practice SE = programming **plus** everything around it: understanding the problem (requirements), designing before/while building, testing, code review, version control, deployment, monitoring, documentation, estimation, and maintenance. A useful ratio to remember: in a mature product, writing new code is often only ~20–40% of an engineer's week; the rest is reading code, review, debugging, design discussion, and operations. (Typical range, varies by team, say "roughly".)

**When / When NOT (kokhon):** A 50-line throwaway script for yourself = programming, engineering ceremony would be waste. Anything other people depend on, pay for, or will maintain = engineering discipline scales with the blast radius.

**Real-world scenario:** A voice receptionist demo that answers one test call = programming. The same system handling real clinic calls at 2am, with call recordings, tenant isolation, latency budget, and a rollback plan = software engineering. Same code base, different discipline.

**Interview line:** "Coding is writing instructions a computer can run; software engineering is building software a team can change, operate, and afford for years, code is only one of its artifacts." (বাংলা মানে: Coding হলো computer-এর জন্য নির্দেশ লেখা; software engineering হলো এমন software বানানো যেটা দল বছরের পর বছর বদলাতে, চালাতে আর খরচ সামলে রাখতে পারে, code তার একটা অংশ মাত্র।)
**Trap:** "Software engineering is just advanced programming." No, the hard part is rarely typing code; it is requirements ambiguity, change, coordination, and failure in production.

### Q2: Why does software engineering exist? What goes wrong without it?

> 🇧🇩 **সহজ বাংলায়:** Software ভাঙে কারণ মানুষ ভুল বোঝে, requirement বদলায়, আর জটিলতা বাড়তে বাড়তে নিয়ন্ত্রণের বাইরে যায়। ইতিহাসে এর দাম অনেক বড়: Ariane 5 rocket ৩৭ সেকেন্ডে ধ্বংস, Knight Capital ৪৫ মিনিটে প্রায় ৪৪ কোটি ডলার হারায়, দুটোই software ভুলে।

**What (ki):** SE exists because software fails in predictable ways: (1) **wrong requirements**, building the wrong thing well; (2) **complexity growth**, every feature interacts with old features; (3) **change**, users, laws, prices, and platforms change under you; (4) **coordination**, 10 people editing one system need shared rules; (5) **production reality**, networks fail, disks fill, traffic spikes, attackers probe.

**Why (keno):** Two famous, checkable cautionary tales. **Ariane 5 (1996):** reused Ariane 4 guidance code overflowed converting a 64-bit float to 16-bit int; the rocket self-destructed ~37 seconds after launch. Lesson: reused code carries old assumptions; test in the new context. **Knight Capital (2012):** a deployment left old code reachable on one of 8 servers; in ~45 minutes of erroneous trading the firm lost about $440M and nearly died. Lesson: deployment consistency, feature-flag hygiene, and a kill switch are engineering, not paperwork.

**How (kivabe):** Each SE practice maps to a failure mode: requirements + prototypes → wrong-thing risk; modular design + principles → complexity; tests + CI → change without fear; code review + git workflow → coordination; monitoring + rollback + idempotency → production reality. If a practice does not map to a risk you actually have, it is ceremony, cut it.

**When / When NOT (kokhon):** Discipline scales with stakes: a landing page needs a checklist; a payment or medical system needs audits, redundancy, and drills. Over-engineering a prototype is also a failure mode (see YAGNI, Q14).

**Real-world scenario:** Multi-tenant SaaS: one missing `tenant_id` filter in one query = tenant A sees tenant B's invoices. No amount of clever coding fixes that after the leak; engineering (row-level security, tenant-scoped tests, code review rule) prevents the class of bug.

**Interview line:** "Software engineering exists because software fails from wrong requirements, growing complexity, change, coordination, and production reality, every practice I use maps to one of those risks." (বাংলা মানে: Software engineering আছে কারণ software ভাঙে ভুল requirement, বাড়তি জটিলতা, পরিবর্তন, সমন্বয়ের অভাব আর production-এর বাস্তবতায়, আমার প্রতিটা অভ্যাস এই ঝুঁকিগুলোর একটার জবাব।)
**Trap:** Listing practices (Agile! TDD! microservices!) without naming the risk each one controls. That is cargo-cult engineering, and interviewers smell it.

### Q3: What all is in software engineering? (the full map)

> 🇧🇩 **সহজ বাংলায়:** পুরো মানচিত্রটা ৮ ভাগে ভাগ করা যায়: সমস্যা বোঝা, design, code, test, deploy/operate, process, মানুষ/দল, আর quality। Interview-তে এই মানচিত্রটা আঁকতে পারলে বোঝা যায় তুমি পুরো ছবিটা দেখো।

**What (ki):** The full map, in the order work flows:

| # | Area | Core questions | Typical artifacts | Deep-dive file |
|---|---|---|---|---|
| 1 | Requirements / product | What problem? For whom? How will we know it worked? | PRD, user stories, acceptance criteria | behavioral-hr |
| 2 | Architecture & design | What are the parts? How do they talk? What can fail? | Diagrams, ADR, API contracts, schema | system-design-scenarios, schema-design |
| 3 | Construction (coding) | Is it correct, readable, changeable? | Code, PRs, migrations | node-typescript, laravel-php, react-nextjs |
| 4 | Testing & quality | How do we prove it works and keeps working? | Unit/integration/e2e tests, test plan | this file Part 6 |
| 5 | Deployment & operations | How does it reach users safely and stay up? | CI/CD pipeline, dashboards, runbooks, backups | devops-production |
| 6 | Process & project | Who does what, by when, how do we adapt? | Board, sprint plan, estimates, retro notes | this file Part 7 |
| 7 | People & communication | How does the team decide and learn? | Reviews, RFCs, docs, postmortems | behavioral-hr |
| 8 | Quality attributes | Fast? Secure? Scalable? Usable? At what cost? | SLOs, threat model, benchmarks | api-auth-security, Part 8 |

Under all of it sit foundations: CS (DSA, OS, networks, databases), maths/logic, and domain knowledge (the business you serve, resorts, clinics, billing).

**Why (keno):** Juniors see area 3 only. Seniors are hired to move across all 8 and to know which area the current risk lives in.

**How (kivabe):** Use the map as a diagnostic: "Our problem is not code speed, it is area 1, nobody agreed what 'done' means." Or: "Area 5 risk: no rollback, so area 3 speed is dangerous."

**When / When NOT (kokhon):** Solo side project: areas collapse into your head, keep artifacts tiny (README + tests + backup). Team of 5+ or paying users: every area needs an owner and a written artifact, even if one page.

**Real-world scenario:** A SaaS feature "add discount codes" touches all 8: requirement (which tenants? stacking rules?), design (schema + API), code, tests (money math!), deploy (migration), process (estimate), communication (support FAQ), quality (fraud/abuse limits). Estimating it as "just code" is how 2-day tasks become 2-week tasks.

**Interview line:** "I see software engineering as eight areas, requirements, design, construction, testing, operations, process, people, and quality attributes, and my job is to find which area holds the current risk." (বাংলা মানে: আমি software engineering-কে আটটা এলাকায় দেখি, requirement, design, code, test, operation, process, মানুষ আর quality, আর আমার কাজ হলো বের করা এখনকার ঝুঁকিটা কোন এলাকায়।)
**Trap:** Presenting the map as a waterfall sequence you must finish in order. In real life you loop through all 8 every week, sometimes every day.

### Q4: What makes software different from building a bridge? (why engineering here is weird)

> 🇧🇩 **সহজ বাংলায়:** Bridge বানালে design প্রায় বদলায় না, software প্রতিদিন বদলায়। Software কপি করা ফ্রি, কিন্তু বদলানো কঠিন। আর requirement নিজেই চলতে চলতে বদলে যায়, এটাই software engineering-এর আসল কঠিন জায়গা।

**What (ki):** Four differences that shape every practice in this file:
1. **Requirements move.** Users discover what they want by seeing software. A bridge's load spec does not change because drivers "feel" differently.
2. **Copying is free, changing is expensive.** Replicating software costs ~zero; safely changing 200k lines written by 15 people over 5 years is the real cost. Hence: readability, tests, modularity.
3. **Invisible complexity.** A bridge shows its structure; software's structure is in people's heads and docs. Hence: diagrams, naming, ADRs.
4. **Failure is combinatorial.** Inputs × states × timing × other systems. You cannot test everything (2^32 input combos is 4.3 billion), so you test risk, not exhaustiveness.

**Why (keno):** This explains why Agile exists, why "just freeze the requirements" fails, and why maintenance dominates cost: industry studies commonly put maintenance/evolution at roughly 60–80% of total lifecycle cost for long-lived systems (say "commonly cited range", not a law).

**How (kivabe):** Design for change: small modules, stable interfaces, tests around behaviour, feature flags, backward-compatible APIs and migrations. Budget for evolution from day one: if build cost is X, plan several X over the product's life.

**When / When NOT (kokhon):** Truly fixed-spec software exists (embedded controller with frozen hardware, tax-form calculation for one year), there, heavier upfront design pays. Most product software: assume change.

**Real-world scenario:** Resort booking SaaS: "just rooms and dates" becomes seasonal pricing, agent commissions, partial payments, cancellation policies, multi-property. The code that survives is the code where pricing rules live in one module with tests, not scattered across 40 controllers.

**Interview line:** "Software differs from physical engineering because requirements move, copying is free but changing is expensive, and complexity is invisible, so I optimise for changeability, not just first delivery." (বাংলা মানে: Software ভৌত engineering থেকে আলাদা কারণ requirement বদলায়, কপি ফ্রি কিন্তু বদলানো দামি, আর জটিলতা চোখে দেখা যায় না, তাই আমি প্রথম delivery-র চেয়ে বদলানোর সহজতাকে গুরুত্ব দিই।)
**Trap:** "Software is soft, so change is cheap." The opposite: change is where the money goes.

---

## Part 2 — SDLC: the life of a piece of software

> 🇧🇩 **সহজ বাংলায়:** SDLC মানে software-এর পুরো জীবন: সমস্যা বোঝা থেকে শুরু করে বন্ধ করা পর্যন্ত। প্রতিটা ধাপে একটা করে আসল জিনিস (artifact) তৈরি হয়, শুধু কথা নয়।

### Q5: What are the SDLC phases, and what artifact does each phase produce?

> 🇧🇩 **সহজ বাংলায়:** ছয়টা ধাপ: requirement, design, build, test, deploy, operate/maintain। প্রতিটা ধাপের প্রমাণ একটা artifact, PRD, diagram, code, test report, release, dashboard। Artifact না থাকলে ধাপটা আসলে হয়নি।

**What (ki):** SDLC = Software Development Life Cycle. Phases and their **real artifacts** (the thing you can point at):

| Phase | Key activities | Artifact (proof it happened) | Exit question |
|---|---|---|---|
| 1. Requirements / discovery | Talk to users, define problem, scope, acceptance criteria, non-goals | PRD / user stories + acceptance criteria; prototype/mockup | "Can we test whether this worked?" |
| 2. Design / architecture | Data model, API contracts, component boundaries, threat model, estimates | Schema diagram, API spec (OpenAPI), ADR(s), sequence diagram for risky flows | "What breaks first at 10x? What is irreversible?" |
| 3. Implementation | Code in small PRs, migrations, feature flags | Merged code + tests + migration scripts | "Does CI pass? Can a teammate read it?" |
| 4. Testing / verification | Unit/integration/e2e, QA, UAT with real users, security checks | Test suite + coverage of risky paths, QA sign-off, bug list | "What did we prove? What remains unproven?" |
| 5. Deployment / release | CI/CD, staging, canary/rolling, rollback plan, release notes | Tagged release (git SHA), changelog, rollback procedure | "Can we undo this in 5 minutes?" |
| 6. Operations & maintenance | Monitoring, incidents, support, evolution, deprecation | Dashboards, alerts+runbooks, postmortems, backlog | "Are users succeeding? What is the error budget?" |
| (7. Retirement) | Sunset, data export, migration off | Deprecation notice, export tool, archive | "Can users leave with their data?" |

**Why (keno):** Interviewers use SDLC to check you have shipped whole products, not only written functions. Naming the artifact per phase is the senior tell.

**How (kivabe):** In Agile teams these phases are not months-long gates; a single 3-day story loops through all of them in miniature: story+acceptance criteria (1), quick design note (2), PR (3), tests+review (4), deploy behind flag (5), watch dashboard (6). Scale the artifact to the risk: a button colour change needs no ADR; a payment schema change needs all of them.

**When / When NOT (kokhon):** Regulated work (banking, medical) may require formal phase gates and sign-offs. Consumer product: continuous flow. Either way, skipping a phase does not delete its risk, it moves the risk to production, where it costs most.

**Real-world scenario:** Voice receptionist feature "transfer to human if caller is angry": requirements (what counts as angry? which number?), design (state machine + telephony API), build, test (simulated calls), deploy (flag per clinic), operate (transfer-rate dashboard). Skip phase 1 and you build sentiment detection nobody asked for; skip phase 6 and you never learn it transfers 40% of happy callers.

**Interview line:** "For each SDLC phase I can name the artifact, acceptance criteria, ADR and API contract, tested PR, release tag with rollback, dashboards and runbooks, because a phase without an artifact did not happen." (বাংলা মানে: SDLC-র প্রতিটা ধাপের artifact আমি নাম ধরে বলতে পারি, acceptance criteria, ADR আর API contract, পরীক্ষিত PR, rollback সহ release tag, dashboard আর runbook, কারণ artifact ছাড়া ধাপটা আসলে হয়নি।)
**Trap:** Reciting phases like a textbook ("planning, analysis, design, implementation, testing, maintenance") with no artifact and no loop. Add: "in my team this loops per story, not per year."

### Q6: Where does time actually go in the SDLC? (the maintenance truth)

> 🇧🇩 **সহজ বাংলায়:** নতুন code লেখা মোট খরচের ছোট অংশ। বড় অংশ যায় বোঝা, বদলানো, bug ঠিক করা আর চালানোয়। তাই পড়তে সহজ code আর test-এ বিনিয়োগ আসলে টাকা বাঁচায়।

**What (ki):** For long-lived software, evolution dominates: commonly cited figures put maintenance at ~60–80% of lifecycle cost, and developers spend more time **reading** code than writing it (a widely quoted rule of thumb is roughly 10:1 read:write over a codebase's life, treat as an order of magnitude, not a measurement of your team).

**Why (keno):** This single fact justifies half of SE practice: naming, small functions, tests, docs, refactoring budgets. Code is read by future humans under incident pressure; optimise for them.

**How (kivabe):** Practical consequences: (1) name things by business meaning (`tenantInvoiceTotal`, not `calc2`); (2) delete dead code, every line is a liability someone must read; (3) budget ~10–20% of sprint capacity for refactoring/debt (a common team rule of thumb) instead of pretending it is free; (4) write the README/ADR while context is fresh, reconstructing it in 6 months costs 10x.

**When / When NOT (kokhon):** Throwaway prototype for a demo next week: skip polish, but label it throwaway in writing, because prototypes have a habit of becoming production ("temporary" code is the most permanent code).

**Real-world scenario:** A pricing function written in a hurry with 9 nested `if`s and no tests: every discount feature for 2 years takes 3 days instead of 3 hours, because nobody dares touch it. The 2 hours of tests skipped on day one were repaid ~50 times over.

**Interview line:** "Most of a system's cost is evolution, not first delivery, so I optimise code for the next reader, clear names, tests, small modules, and a standing refactoring budget." (বাংলা মানে: System-এর বেশিরভাগ খরচ প্রথম delivery-তে নয়, পরে বদলানোয়, তাই আমি পরের পাঠকের জন্য code সাজাই: পরিষ্কার নাম, test, ছোট module, আর নিয়মিত refactoring-এর বাজেট।)
**Trap:** Quoting "80% maintenance" as a precise law. Say "commonly cited range, and it matches what I have seen: change dominates."

### Q7: Requirements — functional vs non-functional, and how do you stop building the wrong thing?

> 🇧🇩 **সহজ বাংলায়:** Functional requirement = system কী করবে (invoice তৈরি)। Non-functional = কত ভালো করবে (২ সেকেন্ডে, ৯৯.৯% সময়, নিরাপদে)। দ্বিতীয়টা না লিখলে পরে ঝগড়া হয়, "চলে তো, কিন্তু ধীর"।

**What (ki):** **Functional**: behaviours, "tenant admin can issue an invoice with line items and tax". **Non-functional (NFRs / quality attributes)**: constraints on how well, performance (p95 < 300ms), availability (99.9%), security (tenant isolation, audit log), scalability (500 tenants), usability, compliance, budget. NFRs drive architecture; functional requirements drive features.

**Why (keno):** Most expensive failures are NFR surprises discovered late: "it works, but one tenant's report locks the DB for everyone" is an architecture problem found in production.

**How (kivabe):** Techniques that actually work:
- **User stories + acceptance criteria**: "As a clinic receptionist, I want missed calls listed by time, so I can call back. Done when: list loads < 1s for 1,000 calls; only my clinic's calls; empty state shown."
- **Non-goals**: write what you are NOT building ("no SMS in v1"), kills scope creep arguments early.
- **Prototype/mockup before code** for anything user-facing and uncertain; a clickable Figma or even paper beats 2 weeks of wrong code.
- **Ask the 5 questions**: Who exactly? What pain, how often? What happens today without it? How will we measure success? What is the smallest version that proves value (MVP slice)?
- **Edge-case sweep**: empty, one, many, duplicate, concurrent, offline, permission-denied, timezone, money rounding. (Money: store minor units, poisha/cents as integers, never floats: 0.1 + 0.2 ≠ 0.3 in floating point.)

**When / When NOT (kokhon):** Internal tool for 3 known users: a conversation + acceptance criteria in the ticket is enough. Public/money/medical: written PRD, NFRs with numbers, sign-off.

**Real-world scenario:** "Add search" (functional, 1 line) hides NFRs: search 10k records or 10M? Typo-tolerant? Tenant-scoped? <200ms? Each answer changes the design from `ILIKE '%x%'` to a search engine. The senior move is asking before estimating.

**Interview line:** "I separate functional requirements from non-functional ones with numbers, write acceptance criteria and non-goals, and prototype the uncertain parts before estimating." (বাংলা মানে: আমি functional requirement থেকে সংখ্যাসহ non-functional requirement আলাদা করি, acceptance criteria আর non-goal লিখি, আর অনিশ্চিত অংশ estimate-এর আগেই prototype করি।)
**Trap:** Accepting "make it fast and scalable" as a requirement. Ask: how fast (p95?), how many users, by when, at what budget?

---

## Part 3 — Roles and the seniority ladder

> 🇧🇩 **সহজ বাংলায়:** Software দলে অনেক ধরনের কাজ আছে, শুধু "developer" নয়। কে সারাদিন কী করে জানলে interview-তে নিজের জায়গাটা পরিষ্কার বলতে পারবে, আর অন্য role-এর সঙ্গে কাজ করাও সহজ হবে।

### Q8: What are the main engineering roles, and what does each actually do daily?

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা role-এর দিনের কাজ আলাদা: frontend user যা দেখে, backend নিয়ম আর data, DevOps চালানো, QA ভাঙার চেষ্টা, SRE নির্ভরযোগ্যতা। নাম নয়, দিনের কাজটা জানো।

**What (ki):** The role map. "Daily" = what fills a normal week, not the job-ad fantasy.

| Role | Owns | Typical daily work | Core stack/skills | Interview signal |
|---|---|---|---|---|
| Frontend | What user sees/touches in browser | Components, state, forms, accessibility, Web Vitals, API integration | React/Next, TS, CSS, browser internals | "p95 LCP, bundle budget, a11y" |
| Backend | Business rules, data, APIs | Endpoints, schema, queues, caching, auth, integrations | Node/Laravel, Postgres, Redis | "idempotency, transactions, N+1" |
| Full-stack | A feature end-to-end | Both above, thinner per layer; owns the seam | One FE + one BE stack deeply enough | "I ship the slice, I know my depth limits" |
| Mobile | iOS/Android apps | Screens, offline sync, push, store releases, device quirks | Swift/Kotlin or React Native/Flutter | "release trains, crash-free rate" |
| DevOps | Build/deploy/platform plumbing | CI/CD, IaC (Terraform), containers, environments, cost | Docker, cloud, Linux, scripting | "rollback in minutes, env parity" |
| SRE | Reliability of running systems | SLOs/error budgets, incidents, capacity, automation of toil | Monitoring, distributed systems | "99.9% = 43 min/month budget" |
| QA / SDET | Proving quality, finding risk | Test plans, automation (Playwright), exploratory testing, bug reports | Testing strategy, automation code | "risk-based testing, not 100% coverage" |
| Data engineer | Pipelines & warehouses | ETL/ELT, data quality, modelling for analytics | SQL, Airflow/dbt, Spark | "idempotent pipelines, late data" |
| ML / AI engineer | Models in product | Data prep, training/fine-tuning, evals, serving, RAG/agents | Python, PyTorch, LLM APIs, vector DB | "eval set, latency/cost per request" |
| Security engineer | Threats & defences | Threat modelling, pen-test fixes, IAM, audits, incident forensics | OWASP, crypto basics, cloud IAM | "least privilege, blast radius" |
| Embedded | Software on hardware | Firmware, drivers, real-time constraints, tiny memory | C/C++/Rust, RTOS, datasheets | "deterministic timing, no malloc in ISR" |
| Game developer | Interactive real-time worlds | Gameplay systems, rendering, physics, netcode, optimisation | Unity/Unreal, C++/C#, maths | "16.6ms frame budget at 60fps" |
| Platform engineer | Internal developer platform | Golden paths, templates, internal APIs, dev experience | K8s, IaC, product mindset | "paved road, self-service" |
| Architect | Cross-system technical direction | System boundaries, ADRs, standards, reviewing risky designs | Breadth + judgement + communication | "trade-offs, reversibility, cost" |
| PM-adjacent (TPM / eng lead) | What/why/when across teams | Roadmap, dependencies, risk, stakeholder updates | Prioritisation, estimation literacy | "scope cuts, not quality cuts" |

Also in the room: **product manager** (what/why, user value), **designer/UX** (flows, usability), **engineering manager** (people, delivery), **support/success** (user pain, first signal of bugs). Engineers who ignore these roles build correct software nobody wants.

**Why (keno):** Dhaka + remote job ads mix these titles loosely ("full-stack" meaning everything). Knowing the real map lets you ask: "Who owns DevOps here? Is there QA, or do developers test?", senior questions that also protect you.

**How (kivabe):** Read any job ad by mapping it to this table: which rows, what depth? If one ad demands 6 rows at expert depth for a junior salary, that is a red flag about the company, not about you.

**When / When NOT (kokhon):** Startups: one person wears 4 hats, depth traded for speed, fine if explicit. Scale-ups/enterprises: specialisation, depth, handoffs. Neither is "better"; they optimise different risks.

**Real-world scenario:** A 5-person SaaS: 2 full-stack, 1 frontend-leaning, founder as PM, everyone shares DevOps/QA via CI + checklists. A 200-person company: platform team owns Kubernetes so product teams never touch it. Same software, different org shape (Conway's law: systems mirror the communication structure of the org that builds them).

**Interview line:** "I map roles by what they own daily, frontend owns the user's screen, backend owns rules and data, SRE owns reliability with an error budget, and I ask who owns each row before joining a team." (বাংলা মানে: আমি role চিনি সারাদিনের দায়িত্ব দিয়ে, frontend user-এর screen, backend নিয়ম আর data, SRE error budget সহ নির্ভরযোগ্যতা, আর দলে যোগ দেওয়ার আগে জিজ্ঞেস করি কোন row-এর মালিক কে।)
**Trap:** Claiming every row ("I am full-stack, DevOps, ML, security expert"). Depth claims you cannot defend collapse at the second question. Claim your rows, name your working knowledge of neighbours.

### Q9: Full-stack — what does it really mean, and what is the honest depth model?

> 🇧🇩 **সহজ বাংলায়:** Full-stack মানে সবকিছুতে expert নয়। মানে একটা feature শুরু থেকে শেষ পর্যন্ত পৌঁছে দিতে পারো, আর নিজের গভীরতার সীমাটা জানো। T-shaped: এক জায়গায় গভীর, বাকি জায়গায় কাজ চালানোর মতো।

**What (ki):** **T-shaped**: deep in one or two areas (the vertical bar), working breadth across neighbours (the horizontal bar). A credible full-stack profile e.g.: deep backend (Node/TS, Postgres) + solid frontend (React/Next) + working DevOps (Docker, CI/CD, one cloud) + working testing/security habits. **I-shaped** = deep only. **Comb-shaped** = several depths (common at senior level after years).

**Why (keno):** "Full-stack" interviews probe the seam: can you design the API contract, the schema, and the UI state together, and say where you would call a specialist (e.g. deep CSS animation, Kubernetes internals, ML training)?

**How (kivabe):** Prove it with one end-to-end story: requirement → schema → API → UI → tests → deploy → monitoring → what broke → fix. Numbers included (latency, users, cost). That story is worth more than a logo wall of 30 technologies.

**When / When NOT (kokhon):** Product teams shipping features: full-stack shines. Deep platform/perf/security problems: specialists win. Senior full-stack = knows which situation they are in.

**Real-world scenario:** Tenant billing feature: schema (invoices, line items, payments), API (idempotent payment endpoint), UI (invoice list + pay flow), tests (money math, tenant isolation), deploy (migration + flag), monitor (failed-payment alert). One person, whole slice, no handoff queue.

**Interview line:** "Full-stack for me means I can ship a feature end-to-end and I know where my depth ends, deep in backend and data, solid in frontend, working knowledge of DevOps and security." (বাংলা মানে: Full-stack মানে আমার কাছে feature শুরু থেকে শেষ পর্যন্ত পৌঁছে দেওয়া, আর নিজের গভীরতার সীমা জানা, backend আর data-তে গভীর, frontend-এ শক্ত, DevOps আর security-তে কাজ চালানোর জ্ঞান।)
**Trap:** Listing 40 tools. Interviewers pick the weakest one and dig there.

### Q10: Junior → mid → senior → staff → principal: what actually changes?

> 🇧🇩 **সহজ বাংলায়:** পদবি বাড়লে code লেখা কমে না ঠিক, কিন্তু দায়িত্বের আকার বাড়ে: নিজের task → feature → system → একাধিক দল → পুরো কোম্পানি। সঙ্গে বাড়ে অস্পষ্টতা সামলানো আর অন্যের কাজ সহজ করা।

**What (ki):** The ladder is about **scope of impact + ambiguity handled + leverage on others**, not years or lines of code:

| Level | Scope | Ambiguity | Typical proof | Failure mode |
|---|---|---|---|---|
| Junior | A well-defined task | Low: ticket is clear, mentor reviews | Correct code + tests, asks good questions early | Silent stuck for 3 days; copy-paste without understanding |
| Mid | A feature | Medium: some unknowns, designs own approach | Ships feature end-to-end, reviews others, debugs prod with guidance | Needs every decision made for them |
| Senior | A system / product area | High: vague problem, trade-offs, stakeholders | Owns outcomes, designs, mentors, prevents incidents, says "no, because…" with alternatives | Brilliant code, wrong problem; heroics instead of systems |
| Staff | Multiple teams / org-wide technical direction | Very high: problems nobody has framed yet | Sets technical strategy, unblocks many teams, ADRs others follow | Ivory-tower architecture nobody adopts |
| Principal | Company-level, multi-year | Extreme: market + tech bets | Shapes what the company builds and how; external credibility | Strategy disconnected from delivery reality |

Years are a weak proxy: 5 years can be "1 year repeated 5 times" or 5 years of growing scope. Interviewers hunt for scope evidence: "What was the blast radius of your decisions? Who depended on them?"

**Why (keno):** You are applying as senior. The interview is mostly: can this person take a vague, important problem and land it safely with a team? Every story you tell should show scope, ambiguity, trade-off, outcome.

**How (kivabe):** Prepare 4–5 stories mapped to senior signals: (1) ambiguous problem → framed → shipped; (2) production incident → owned → prevented recurrence; (3) trade-off decision → alternatives → measured result; (4) mentored/reviewed → team got faster; (5) pushed back on scope/deadline → protected quality with a smaller slice.

**When / When NOT (kokhon):** Titles vary wildly by company (a "senior" at a 10-person startup ≈ mid at a big tech firm). Ask what scope the role owns, not just the title and salary band.

**Real-world scenario:** Junior: "Add export button (spec attached)." Mid: "Users need exports; design CSV/PDF, limits, async for large files." Senior: "Exports are timing out and support tickets rose 30%; I profiled, moved to queued jobs with signed URLs, added per-tenant limits, and cut p95 export time from 40s to 3s." Same feature, three scopes.

**Interview line:** "Seniority is scope, ambiguity, and leverage: a junior completes defined tasks, a senior owns a system's outcomes under uncertainty and makes the whole team faster." (বাংলা মানে: Seniority মানে দায়িত্বের আকার, অস্পষ্টতা সামলানো আর অন্যের কাজ সহজ করা: junior নির্দিষ্ট task শেষ করে, senior অনিশ্চয়তার মধ্যে system-এর ফলাফলের মালিক হয় আর পুরো দলকে দ্রুত করে।)
**Trap:** "I have 5+ years, so I am senior." Years open the door; scope stories win the room.

---

## Part 4 — Principles: SOLID, DRY, KISS, YAGNI and friends

> 🇧🇩 **সহজ বাংলায়:** Principles হলো অভিজ্ঞদের সংক্ষিপ্ত নিয়ম, প্রতিটা একটা করে আসল ব্যথা থেকে এসেছে। মুখস্থ নাম নয়, প্রতিটার লঙ্ঘনের উদাহরণ আর ঠিক করার উপায় জানো।

### Q11: SOLID — all five, with a violation and a fix for each

> 🇧🇩 **সহজ বাংলায়:** SOLID পাঁচটা নিয়ম যাতে code বদলানো সহজ হয়: এক class এক কাজ, নতুন feature যোগ হবে পুরনো code না ভেঙে, subtype বাবার জায়গায় বসতে পারবে, ছোট interface, আর নির্ভরতা থাকবে abstraction-এর ওপর।

**What (ki):** Five object-oriented design principles (Robert C. Martin). They apply beyond OOP, the spirit works in functional/TypeScript code too.

| Letter | Principle | Violation (smell) | Fix |
|---|---|---|---|
| **S** | Single Responsibility: a module/class has one reason to change | `InvoiceService` calculates tax, renders PDF, sends email, writes DB, 4 reasons to change, every change risks the rest | Split: `TaxCalculator`, `InvoicePdfRenderer`, `InvoiceMailer`, repository. Each testable alone |
| **O** | Open/Closed: open for extension, closed for modification | `if (type==='bkash') … else if (type==='nagad') … else if (type==='card')` growing in 6 files; each new gateway edits all 6 | Strategy pattern: `PaymentGateway` interface, one class per gateway, register in a map. New gateway = new file, zero edits to old logic |
| **L** | Liskov Substitution: subtype must be usable wherever the parent is | `Square extends Rectangle` but `setWidth` also changes height → code expecting rectangle behaviour breaks; or `ReadOnlyRepo extends Repo` throwing on `save()` | Don't inherit for code reuse when behaviour differs; use composition or separate interfaces (`Readable`, `Writable`) |
| **I** | Interface Segregation: many small interfaces > one fat one | `IWorker { work(); eat(); sleep(); }` forces `RobotWorker` to implement fake `eat()` | Split into `Workable`, `Feedable`; implement only what applies |
| **D** | Dependency Inversion: depend on abstractions, not concretions | `OrderService` does `new PostgresDb()` and `new SmtpMailer()` inside → untestable, unswappable | Inject interfaces via constructor: `constructor(db: OrderRepo, mailer: Mailer)`. Tests pass fakes; prod passes real ones |

**Why (keno):** SOLID is the most-asked principles question in BD + remote interviews, usually as "explain SOLID" then one hostile follow-up per letter. Violation+fix examples are what separate memorised from understood.

**How (kivabe):** Apply where change actually happens. A 30-line script does not need 5 interfaces. Rule of thumb: when the second variation arrives (second payment gateway, second report format), that is when OCP/DIP pay for themselves.

**When / When NOT (kokhon):** NOT as a religion: over-applying SOLID creates 12 files for one feature ("interface for everything") and slows juniors down. Balance with KISS/YAGNI (Q14).

**Real-world scenario:** Voice receptionist with 3 telephony/TTS providers behind one `VoiceProvider` interface: swapping provider for latency/cost = new adapter class + config change, call logic untouched. That is O + D earning money.

**Interview line:** "SOLID keeps change local: one responsibility per module, extend by adding code not editing it, subtypes honour the parent contract, small interfaces, and dependencies point at abstractions I can fake in tests." (বাংলা মানে: SOLID পরিবর্তনকে ছোট জায়গায় আটকে রাখে: এক module এক দায়িত্ব, পুরনো code না বদলে নতুন যোগ, subtype বাবার চুক্তি মানে, ছোট interface, আর নির্ভরতা abstraction-এর ওপর যাতে test-এ fake দেওয়া যায়।)
**Trap:** Reciting definitions with the classic `Animal/Dog` example and no real system. Use payment gateways, notification channels, storage adapters, things you have built.

### Q12: DRY, KISS, YAGNI — and how they fight each other

> 🇧🇩 **সহজ বাংলায়:** DRY: একই জ্ঞান দুই জায়গায় রাখবে না। KISS: সহজ রাখো। YAGNI: এখন লাগবে না এমন জিনিস বানাবে না। তিনটা মাঝে মাঝে ঝগড়া করে, তখন বিচারবুদ্ধি লাগে, নিয়ম নয়।

**What (ki):**
- **DRY (Don't Repeat Yourself):** every piece of *knowledge* has one authoritative place. Note: knowledge, not identical-looking lines. Tax rate 15% hard-coded in 4 files = DRY violation (change tax → hunt 4 files, miss one, invoice mismatch). Two similar-looking validations for different business rules = coincidence, merging them creates coupling.
- **KISS (Keep It Simple):** prefer the boring, obvious solution. A `for` loop a junior can read beats a clever one-liner pipeline nobody can debug at 2am.
- **YAGNI (You Ain't Gonna Need It):** do not build for imagined futures. The multi-currency, multi-language, plugin system for a product with 3 users in Dhaka is waste; build the seam (one interface) only when the second real case arrives.

**Why (keno):** These three are judgement principles; interviewers test whether you apply them blindly or weigh them.

**How (kivabe):** Violation → fix examples:
- DRY violation: tenant-isolation filter copy-pasted into 30 queries; one forgotten = data leak. Fix: repository/base query or Postgres RLS enforcing it in one place.
- KISS violation: event-sourced CQRS microservices for a CRUD admin panel with 50 users/day. Fix: modular monolith, one DB, boring REST.
- YAGNI violation: building a generic "workflow engine" for 2 approval flows. Fix: two explicit functions; generalise at the third flow (rule of three).

**When / When NOT (kokhon):** DRY too early = wrong abstraction (harder to undo than duplication, "prefer duplication over the wrong abstraction"). KISS ≠ simplistic: ignoring concurrency/money-rounding is not simple, it is wrong. YAGNI ≠ no design: cheap seams (interfaces at real boundaries, tenant_id from day one) are insurance, not gold-plating.

**Real-world scenario:** SaaS v1: single currency (BDT), but money stored as integer poisha + `currency` column from day one (cheap seam). No currency-conversion engine until a foreign tenant actually signs (YAGNI). Tax logic in one `TaxPolicy` module (DRY). Plain functions, no framework magic (KISS).

**Interview line:** "DRY protects knowledge, not lines; KISS prefers the boring solution; YAGNI refuses imagined futures, and when they conflict, I prefer a little duplication over the wrong abstraction." (বাংলা মানে: DRY জ্ঞানকে রক্ষা করে, লাইনকে নয়; KISS বিরক্তিকর সহজ সমাধান পছন্দ করে; YAGNI কল্পনার ভবিষ্যৎ বানাতে মানা করে, আর ঝগড়া হলে ভুল abstraction-এর চেয়ে একটু duplication ভালো।)
**Trap:** "I always DRY everything immediately." Seniors wait for the rule of three: duplicate twice, abstract on the third occurrence when the pattern is proven.

### Q13: Separation of concerns, cohesion, coupling — the three words behind all design

> 🇧🇩 **সহজ বাংলায়:** Separation of concerns: আলাদা কাজ আলাদা জায়গায়। Cohesion: এক module-এর ভেতরের জিনিসগুলো পরস্পর সম্পর্কিত। Coupling: module-গুলো কতটা আটকে আছে একে অপরের সঙ্গে, কম আটকানো ভালো।

**What (ki):**
- **Separation of concerns (SoC):** each part handles one concern: UI renders, service decides, repository stores, controller translates HTTP. A React component that fetches, calculates tax, and formats currency mixes 3 concerns.
- **Cohesion:** how related the things inside a module are. High cohesion = `BillingModule` contains invoice, payment, tax, all billing. Low cohesion = `Utils.ts` with date formatting, password hashing, and PDF code (the junk drawer).
- **Coupling:** how much modules depend on each other's internals. Tight: service reaches into another module's DB tables directly. Loose: service calls a published API/interface with plain data.

Goal in one line: **high cohesion, low coupling.**

**Why (keno):** These three explain *why* SOLID/architecture work. Change cost ≈ how many modules you must touch; tight coupling makes every change a 10-file expedition with regression risk.

**How (kivabe):** Measure it crudely: "To add a discount code, how many files change?" 2–3 = healthy. 15 = coupling problem. Fix moves: move behaviour next to its data, publish interfaces at module boundaries, pass IDs/plain DTOs instead of ORM objects across boundaries, forbid cross-module table access (enforce with lint/module rules).

**When / When NOT (kokhon):** Some coupling is fine inside a module (that is cohesion). Coupling through stable things (HTTP API versioned, DB schema owned by one module) is safer than coupling through volatile internals.

**Real-world scenario:** Reporting module queries `invoices` table directly with its own SQL. Billing renames a column → reports break silently at month-end. Fix: billing exposes `getInvoiceSummary(tenantId, month)`; reports depend on the contract, not the table.

**Interview line:** "I design for high cohesion inside modules and low coupling between them, so a typical change touches two or three files, not fifteen." (বাংলা মানে: আমি module-এর ভেতরে high cohesion আর module-গুলোর মধ্যে low coupling রাখি, যাতে সাধারণ পরিবর্তনে পনেরোটা নয়, দুই-তিনটা file বদলায়।)
**Trap:** "Zero coupling" claims. Everything is coupled to something; the skill is coupling to stable contracts instead of volatile internals.

### Q14: Abstraction and encapsulation — what to hide, what to show

> 🇧🇩 **সহজ বাংলায়:** Abstraction মানে জটিলতা লুকিয়ে সহজ মুখ দেখানো (গাড়ির steering)। Encapsulation মানে ভেতরের অবস্থা বাইরে থেকে সরাসরি বদলাতে না দেওয়া, নিয়ম মেনে বদলাতে হয়। দুটোই "কী লুকাব" সেই সিদ্ধান্ত।

**What (ki):**
- **Abstraction:** expose *what* it does, hide *how*. `paymentGateway.charge(amount, token)` hides HTTP calls, retries, signature checks. Good abstraction is **leaky-aware**: it does not promise what it cannot hide (e.g. network latency/failure still shows up, Joel Spolsky's "law of leaky abstractions").
- **Encapsulation:** bundle data with the rules that protect it; outside code cannot put the object in an invalid state. Violation: `invoice.status = 'paid'; invoice.paidAmount = -500` from anywhere. Fix: `invoice.markPaid(amount)` validates amount > 0, status transition legal, records timestamp + actor.

**Why (keno):** Without encapsulation, invariants (rules that must always hold: balance ≥ 0, tenant matches, status moves forward only) are enforced by hope and code review. With it, invalid states become unrepresentable or at least un-settable.

**How (kivabe):** Private fields + intention-revealing methods; validate at boundaries (API input with schema validation, e.g. zod); make illegal states unrepresentable with types (`type Status = 'draft'|'sent'|'paid'|'void'`, not `string`).

**When / When NOT (kokhon):** Plain data DTOs crossing APIs do not need behaviour. Over-encapsulating config/simple records adds getter/setter noise. Encapsulate where invariants live: money, status machines, permissions.

**Real-world scenario:** Booking state machine: `pending → confirmed → checked_in → completed`, cancellation only from pending/confirmed with refund rules. One `Booking.transition(to, actor)` method enforces it; 20 controllers cannot invent illegal jumps.

**Interview line:** "Abstraction hides how behind a simple what; encapsulation protects invariants so invalid states cannot be set from outside, I encapsulate where money, status, and permissions live." (বাংলা মানে: Abstraction 'কীভাবে' লুকিয়ে সহজ 'কী' দেখায়; encapsulation নিয়ম রক্ষা করে যাতে বাইরে থেকে অবৈধ অবস্থা বসানো না যায়, টাকা, status আর permission যেখানে, সেখানে আমি encapsulate করি।)
**Trap:** "Encapsulation = private variables + getters/setters for everything." That is ceremony; the point is invariant protection.

### Q15: Fail fast, idempotency, least privilege — the production principles

> 🇧🇩 **সহজ বাংলায়:** Fail fast: ভুল হলে সঙ্গে সঙ্গে জোরে ব্যর্থ হও, চুপচাপ এগিয়ে যেয়ো না। Idempotency: একই অনুরোধ দুইবার গেলেও ফল একবারের মতো। Least privilege: যার যতটুকু ক্ষমতা দরকার, ঠিক ততটুকু।

**What (ki):**
- **Fail fast:** validate early and crash loudly on impossible states, instead of limping on with corrupt data. Missing `DATABASE_URL` at boot → exit immediately with clear message, not 500s for the first user. Invalid input → 400 at the boundary, not a null three layers deep.
- **Idempotency:** doing an operation twice = same result as once. `PUT /invoices/42 {status:paid}` naturally idempotent; `POST /payments` is not, add an **idempotency key** (client sends unique UUID; server stores key+result; retry returns stored result instead of charging twice). HTTP: GET/PUT/DELETE are idempotent by spec; POST/PATCH are not guaranteed.
- **Least privilege:** every user/service/key gets minimum permissions. App DB user: no `DROP TABLE`. CI deploy key: deploy only, not admin. Support staff: read-only tenant view, no password reset impersonation without audit.

**Why (keno):** These three decide whether incidents are small or catastrophic. Networks retry, users double-click, queues redeliver (at-least-once delivery is the norm), idempotency is not optional in distributed systems. Least privilege caps blast radius when (not if) a credential leaks.

**How (kivabe):**
- Fail fast: schema-validate env + input at startup/boundary; assertions for invariants; health checks that actually fail when DB is down.
- Idempotency: unique constraint on `(tenant_id, idempotency_key)`; store response; queue consumers check "already processed?" via business key in same DB transaction as the effect.
- Least privilege: scoped API keys, read-only replicas for reporting, short-lived tokens, audit log on sensitive actions.

**When / When NOT (kokhon):** Fail fast at boundaries and boot; in user-facing flows prefer graceful degradation (show cached data + banner) over crashing the page. Idempotency keys needed wherever money/emails/SMS/state changes can duplicate.

**Real-world scenario:** Payment webhook delivered twice by the gateway (normal behaviour): without idempotency, tenant credited twice, books never balance. With `UNIQUE(gateway_event_id)` + check-before-apply, second delivery is a no-op returning 200.

**Interview line:** "I fail fast at boundaries, make every money or message operation idempotent because retries are guaranteed, and grant least privilege so a leaked key has a small blast radius." (বাংলা মানে: আমি সীমানায় fail fast করি, টাকা বা message-এর প্রতিটা কাজ idempotent করি কারণ retry হবেই, আর least privilege দিই যাতে চাবি ফাঁস হলেও ক্ষতি ছোট থাকে।)
**Trap:** "Our queue delivers exactly once." Almost no real system does; design for at-least-once + idempotent consumers.

### Q16: Composition over inheritance, and other one-line principles worth naming

> 🇧🇩 **সহজ বাংলায়:** Inheritance মানে বাবার সবকিছু পাওয়া, শক্ত আটকানো। Composition মানে ছোট ছোট অংশ জোড়া দেওয়া, নমনীয়। আধুনিক code-এ composition-ই বেশি জেতে।

**What (ki):** A rapid-fire shelf of principles, each with its one-line use:
- **Composition over inheritance:** build behaviour by combining small objects (`Notifier` has `EmailChannel`, `SmsChannel`) instead of deep class trees (`EmailSmsPushNotifier extends …`). Inheritance = tight coupling to parent internals; the fragile base class problem.
- **Law of Demeter:** talk to immediate friends only. `order.customer.address.city` chains = coupling to 3 structures; prefer `order.shippingCity()`.
- **Principle of least astonishment:** code/API behaves as its name suggests. `getUser()` must not delete or send email.
- **Boy Scout rule:** leave code cleaner than you found it, small, safe improvements in files you already touch (not drive-by rewrites).
- **Chesterton's fence:** do not remove code/process until you understand why it exists. That weird `sleep(100)` may be hiding a race; investigate, then remove with a test.
- **Make it work, make it right, make it fast** (in that order): correctness → clarity → optimisation with profiling data.

**Why (keno):** Naming the right principle in a design discussion compresses 5 minutes of argument into one shared reference, if the team shares the vocabulary.

**How (kivabe):** Use as review comments with a fix attached: "Demeter: this chain couples us to Address internals; add `order.shippingCity()`." Principle + concrete change, never principle as a weapon.

**When / When NOT (kokhon):** Principles are heuristics with trade-offs, not laws. The senior move is stating which principle you are bending and why ("duplicating these 6 lines deliberately; abstracting now would couple two unrelated rules").

**Real-world scenario:** Notification system grows email → SMS → push → WhatsApp. Inheritance tree explodes combinatorially; composition (list of channels, each `send(message)`) adds WhatsApp as one new class + config.

**Interview line:** "I favour composition over inheritance, talk only to immediate collaborators, and treat principles as heuristics, when I bend one, I say which and why." (বাংলা মানে: আমি inheritance-এর চেয়ে composition পছন্দ করি, শুধু কাছের সহযোগীর সঙ্গে কথা বলি, আর principle-কে নিয়ম নয়, পথনির্দেশ মানি, ভাঙলে বলি কোনটা আর কেন।)
**Trap:** Principle-name-dropping without the trade-off. One named principle + one concrete example beats five names.

---

## Part 5 — Architecture styles

> 🇧🇩 **সহজ বাংলায়:** Architecture মানে system-কে কীভাবে ভাগ করবে আর অংশগুলো কীভাবে কথা বলবে। প্রতিটা style একটা সমস্যা সমাধান করে আর নতুন সমস্যা আনে, বাছাইটা দল, traffic আর বাজেট দেখে।

### Q17: Monolith vs modular monolith vs microservices — the honest comparison

> 🇧🇩 **সহজ বাংলায়:** Monolith: একটাই app, একটাই deploy। Modular monolith: একটাই deploy, কিন্তু ভেতরে পরিষ্কার module সীমানা। Microservices: অনেক ছোট service, আলাদা deploy, শক্তি বেশি, জটিলতাও অনেক বেশি।

**What (ki):**
- **Monolith:** one codebase, one deployable, one database (usually). Modules may exist but boundaries are conventions.
- **Modular monolith:** one deployable, but internally strict modules (billing, booking, identity) with published interfaces, no cross-module table access, enforced by tooling. The underrated default for most products.
- **Microservices:** independently deployable services, each owning its data, communicating over network (HTTP/gRPC/events). Each can scale/deploy/fail separately, and each adds network failure, distributed transactions, observability, and ops cost.

**Why (keno):** This is the most fashion-driven decision in SE. Microservices solve **organisational** scaling (50+ engineers stepping on each other) and independent scaling of hot parts. They do not make a 4-person team's product better; they make it slower to build and harder to debug.

**How (kivabe):** Decision inputs: team size (rule of thumb: <~10–15 engineers, monolith/modular almost always wins), scaling asymmetry (one hot module?), deployment independence need, data consistency needs (money = strong consistency is far easier in one DB), ops maturity (CI/CD, observability, on-call per service).

**When / When NOT (kokhon):** Start modular monolith; extract a service when a boundary is proven painful: e.g. voice-call processing needs independent scaling + different runtime, or reporting queries crush the transactional DB. "Monolith first" (Martin Fowler), extract along seams you discovered, not seams you guessed.

**Real-world scenario:** Multi-tenant SaaS, 3 developers, 200 tenants: modular monolith on one VPS + managed Postgres. A microservice version would need service discovery, distributed tracing, saga for billing, and 8 pipelines, the team would spend more time on plumbing than product, and a cross-module transaction (invoice + payment + ledger) becomes a distributed-consistency research project.

**Interview line:** "I start with a modular monolith, strict internal boundaries, one deploy, one database, and extract services only when team size or a proven hot spot pays for the distributed-systems cost." (বাংলা মানে: আমি modular monolith দিয়ে শুরু করি, ভেতরে কড়া সীমানা, এক deploy, এক database, আর service আলাদা করি শুধু যখন দলের আকার বা প্রমাণিত hot spot সেই জটিলতার দাম দেয়।)
**Trap:** "Microservices are more scalable/modern." Scalable for whom, at what ops cost, with what team? Answer with numbers: engineers, requests/sec, deploy frequency.

### Q18: Serverless and event-driven architecture — when the shape fits

> 🇧🇩 **সহজ বাংলায়:** Serverless: code চলে অনুরোধ এলে, server তুমি চালাও না, ব্যবহার অনুযায়ী বিল। Event-driven: অংশগুলো সরাসরি ডাকে না, ঘটনা (event) ছাড়ে, যার দরকার সে শোনে। দুটোই আকার মিললে দারুণ, না মিললে যন্ত্রণা।

**What (ki):**
- **Serverless (FaaS):** functions run per request/event, platform scales 0→N, pay per execution. Cold starts (first call after idle can add ~100ms–seconds depending on runtime), execution time limits, stateless by force.
- **Event-driven:** producers publish events ("InvoicePaid") to a broker (queue/topic); consumers react independently. Decoupling in time: producer does not wait for consumers. Patterns: queue (one consumer), pub/sub (many), event streaming (Kafka-style log, replayable).

**Why (keno):** Both trade control for elasticity/decoupling. Event-driven shines when one fact triggers many reactions (payment → receipt email, ledger entry, analytics, webhook) and when absorbing spikes (queue smooths 10x burst into steady worker load).

**How (kivabe):** Event design rules: events are facts in past tense with IDs + minimal payload; consumers idempotent (Q15); schema versioning (`InvoicePaid.v2`); dead-letter queue (DLQ) for poison messages + alert on DLQ depth; ordering only where needed (per-aggregate key). Serverless fit-check: short, stateless, spiky, latency-tolerant-enough work.

**When / When NOT (kokhon):** Serverless NOT for long-lived connections (voice calls, WebSockets at scale), steady high traffic (containers often cheaper), or heavy local dev/debug needs. Event-driven NOT for simple request-response CRUD, a function call is not a failure of architecture. Debugging event chains without tracing/correlation IDs is misery; budget for observability.

**Real-world scenario:** Nightly tenant report generation: serverless/cron-triggered job, runs 3 minutes/day, costs ~nothing, no server to patch. Invoice-paid event: billing publishes once; email, ledger, and analytics consumers evolve independently; email provider down for 1 hour → queue holds events, nothing lost, billing unaffected.

**Interview line:** "Serverless for spiky short jobs, events when one fact triggers many independent reactions, with idempotent consumers and a dead-letter queue, or the decoupling becomes undebuggable." (বাংলা মানে: হঠাৎ-বাড়া ছোট কাজে serverless, এক ঘটনায় অনেক স্বাধীন প্রতিক্রিয়া হলে event, সঙ্গে idempotent consumer আর dead-letter queue, নাহলে decoupling-ই debug-এর যন্ত্রণা হয়ে যায়।)
**Trap:** "Event-driven = scalable, synchronous = bad." Synchronous calls give immediate consistency and simple debugging; events give decoupling and eventual consistency. Choose per flow.

### Q19: Layered vs hexagonal (ports & adapters) vs clean architecture

> 🇧🇩 **সহজ বাংলায়:** Layered: উপর থেকে নিচে স্তর (UI → service → DB)। Hexagonal: মাঝখানে ব্যবসার নিয়ম, চারপাশে adapter (DB, API, queue), নিয়ম কোনো framework চেনে না। Clean একই ধারণার বিস্তারিত রূপ।

**What (ki):**
- **Layered (n-tier):** presentation → application/service → domain → data access. Dependencies point down. Simple, familiar; risk: domain logic leaks into controllers or SQL, layers become pass-through ceremony.
- **Hexagonal (ports & adapters):** core domain in the centre; **ports** are interfaces the core defines (`InvoiceRepository`, `PaymentPort`); **adapters** implement them (Postgres adapter, Stripe adapter, HTTP adapter driving the core). Dependencies point **inward**; core imports no framework/DB code.
- **Clean architecture:** same dependency rule with named rings (entities → use cases → interface adapters → frameworks). More ceremony, more explicit.

**Why (keno):** The payoff is testability and swap-ability: domain rules tested with in-memory fakes in milliseconds, no DB; swapping Postgres→other or Stripe→local gateway touches adapters only.

**How (kivabe):** Pragmatic middle path most senior teams use: modular monolith + hexagonal-lite at real boundaries (payments, notifications, storage, external APIs), plain layered CRUD inside modules where rules are thin. Full clean architecture for a CRUD admin = 6 files per endpoint, juniors drowning.

**When / When NOT (kokhon):** Rich domain rules (billing, booking, pricing, permissions): hexagonal pays. Thin CRUD over tables: layered/simple wins. The question is always "where does complexity live?"

**Real-world scenario:** Pricing engine as pure domain core: `quote(booking, rules) → price breakdown`, zero DB/framework imports, 200 unit tests run in <1s covering seasonal rates, discounts, taxes. API and DB are adapters around it. When pricing rules change monthly, this structure is the difference between 1 hour and 1 week per change.

**Interview line:** "I keep domain rules framework-free behind ports, with adapters for DB and external services, hexagonal where rules are rich, plain layered where it is honest CRUD." (বাংলা মানে: আমি ব্যবসার নিয়ম framework-মুক্ত রেখে port-এর পেছনে রাখি, DB আর বাইরের service adapter দিয়ে জুড়ি, নিয়ম জটিল হলে hexagonal, সৎ CRUD হলে plain layered।)
**Trap:** Drawing the clean-architecture circles from memory with no example of a rule that lives in the centre.

### Q20: CQRS and event sourcing — powerful, narrow, often oversold

> 🇧🇩 **সহজ বাংলায়:** CQRS: লেখার model আর পড়ার model আলাদা। Event sourcing: বর্তমান অবস্থা না রেখে সব ঘটনা রেখে দেওয়া, অবস্থা ঘটনা থেকে হিসাব করা। দুটোই শক্তিশালী, দুটোই বেশিরভাগ app-এর জন্য বাড়াবাড়ি।

**What (ki):**
- **CQRS (Command Query Responsibility Segregation):** writes go through a command model (validates rules, normalised); reads come from denormalised read models optimised per screen/report, updated asynchronously. Simple version: same DB, separate read tables/views. Full version: separate stores.
- **Event sourcing:** store every state change as an immutable event (`AccountOpened`, `MoneyDeposited`); current state = fold of events. Gives perfect audit trail and time-travel queries; costs: schema evolution of old events, snapshotting for speed, eventual consistency everywhere, hard ad-hoc queries.

**Why (keno):** They solve real problems: read/write shape mismatch at scale (CQRS), audit/regulatory reconstruction (event sourcing, finance, medical). They also multiply moving parts; interviewers check you know the cost side.

**How (kivabe):** Adopt incrementally: start with one model; add a read model for the one hot dashboard (materialised view / summary table refreshed by job or trigger); add an append-only audit/event table for money movements without going full event sourcing. Most systems need "CQRS-lite + audit log", not the full pattern.

**When / When NOT (kokhon):** NOT for typical SaaS CRUD. Consider when: reads: writes ratio is extreme (e.g. 1000:1) with complex read shapes, or regulators demand full history reconstruction, or collaborative editing needs an event log.

**Real-world scenario:** Tenant dashboard aggregating 12 months of invoices/payments/occupancy on every load: p95 4s. Fix without CQRS ceremony: nightly + on-write refreshed summary table per tenant-month; dashboard reads 12 rows, p95 80ms. Same benefit, 1% of the complexity.

**Interview line:** "CQRS and event sourcing are narrow tools, I use read models and audit logs incrementally, and reach for the full patterns only when read shapes or audit law demand them." (বাংলা মানে: CQRS আর event sourcing সংকীর্ণ কাজের যন্ত্র, আমি ধাপে ধাপে read model আর audit log ব্যবহার করি, পুরো pattern নিই শুধু যখন পড়ার আকার বা audit-এর আইন দাবি করে।)
**Trap:** "CQRS = separate databases" (no, separate models; stores optional) or proposing event sourcing for a todo app.

### Q21: Architecture trade-off matrix — choosing with numbers, not fashion

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা architecture-এর দাম আছে: দল কত বড়, deploy কত সহজ, consistency কত শক্ত, খরচ কত। এই টেবিলটা মুখস্থ থাকলে যেকোনো "কোনটা বাছবে" প্রশ্নের উত্তর দেওয়া যায়।

**What (ki):** The matrix. Scores are relative (● strong, ◐ medium, ○ weak) for a typical small/mid product team:

| Criterion | Monolith | Modular monolith | Microservices | Serverless | Event-driven (add-on) |
|---|---|---|---|---|---|
| Team fit | 1–10 eng ● | 3–30 eng ● | 30+ eng / many teams ● | any, spiky load ● | any, async flows ● |
| Time to first feature | ● fastest | ● fast | ○ slow (plumbing) | ◐ fast for small jobs | ○ slower (contracts) |
| Deploy independence | ○ all together | ○ all together | ● per service | ● per function | ◐ per consumer |
| Data consistency | ● ACID in one DB | ● ACID in one DB | ○ eventual, sagas | ◐ depends on store | ○ eventual |
| Independent scaling | ○ whole app | ○ whole app | ● hot service only | ● automatic 0→N | ● per consumer |
| Debugging a request | ● one stack trace | ● one stack trace | ○ tracing required | ◐ scattered logs | ○ correlation IDs required |
| Ops cost/complexity | ● lowest | ● low | ○ highest | ◐ low ops, vendor lock-in | ◐ broker + DLQ care |
| Failure isolation | ○ one crash = all down | ○ same | ● partial failure possible | ● per function | ● consumers isolated |
| Refactor across boundaries | ● easy (one codebase) | ◐ module rules | ○ API versioning pain | ◐ small units | ○ event schema versioning |

**Why (keno):** Architecture interviews are trade-off interviews. The matrix lets you answer "microservices?" with "for your 6 engineers and strong-consistency billing, modular monolith wins on 6 of 9 criteria; here is the extraction trigger I would watch."

**How (kivabe):** Decision procedure: (1) team size + skills; (2) consistency needs (money/inventory?); (3) traffic shape (steady/spiky, read/write ratio); (4) deploy cadence + independence pain today (measured, not imagined); (5) ops maturity (observability, on-call); (6) budget. Write the decision + triggers to revisit in an ADR (Q28).

**When / When NOT (kokhon):** Revisit when a measured pain crosses a threshold you set in advance: deploy queue > 1 day because teams block each other; one module needs 10x resources of the rest; blast radius incidents repeat. Fashion and resume-driven development are not triggers.

**Real-world scenario:** Voice AI workload inside a SaaS monolith: call processing is CPU/latency-heavy and scales differently → extract that one piece as a separate service/worker; billing/booking stay modular monolith. Hybrid beats purity.

**Interview line:** "I choose architecture from team size, consistency needs, traffic shape, and ops maturity, and I write the extraction triggers in an ADR so the decision can change when measurements do." (বাংলা মানে: আমি architecture বাছি দলের আকার, consistency-র দরকার, traffic-এর আকার আর ops-এর পরিপক্বতা দেখে, আর ADR-তে লিখে রাখি কখন সিদ্ধান্ত বদলাব, যাতে মাপ বদলালে সিদ্ধান্তও বদলায়।)
**Trap:** One-style-fits-all answers in either direction ("always microservices" / "never microservices").

---

## Part 6 — Testing

> 🇧🇩 **সহজ বাংলায়:** Test মানে প্রমাণ: code বদলালেও পুরনো আচরণ ভাঙেনি। কোন স্তরে কত test, সেটাই আসল দক্ষতা, সব e2e হলে ধীর আর ভঙ্গুর, শুধু unit হলে আসল সংযোগ পরীক্ষা হয় না।

### Q22: Testing types — unit, integration, e2e, contract, load, security, UAT

> 🇧🇩 **সহজ বাংলায়:** Unit: একটা function একা। Integration: অংশগুলো জোড়া লাগিয়ে (API+DB)। E2E: user-এর মতো পুরো যাত্রা browser-এ। Contract: দুই service-এর চুক্তি। Load: চাপে কেমন চলে। Security: আক্রমণ ঠেকায় কিনা। UAT: আসল user মেনে নেয় কিনা।

**What (ki):**

| Type | Tests what | Speed/cost | Example | Catches |
|---|---|---|---|---|
| Unit | One function/class, dependencies faked | ms, cheap, thousands | Tax calculator: 15% on 10,000 = 1,500 | Logic errors, edge cases |
| Integration | Real components together (API + real DB/Redis in Docker) | 100ms–seconds | POST /invoices writes rows, tenant filter enforced | Wiring, SQL, migrations, auth |
| E2E (end-to-end) | Full user journey in real browser (Playwright/Cypress) | seconds–minutes, flaky risk | Login → create invoice → pay → receipt | Broken flows users actually hit |
| Contract | Consumer/provider API agreement (Pact-style) | fast | Frontend expects `total: number`; backend must not rename | Breaking API changes across teams |
| Load/performance | Behaviour under traffic (k6/JMeter) | minutes, needs env | 500 concurrent users, p95 < 500ms, error < 1% | N+1, pool exhaustion, hot rows |
| Security | AuthZ, injection, headers, deps (SAST/DAST, pen test) | varies | Tenant A token cannot read tenant B invoice (IDOR test) | Leaks, privilege escalation |
| UAT | Real users/stakeholders accept against criteria | human time | Clinic staff run a day of bookings on staging | Wrong-thing-built, usability |

Plus: **smoke tests** (post-deploy: login + key API alive), **regression tests** (every fixed bug gets a test so it stays fixed), **exploratory testing** (human QA hunting beyond scripts).

**Why (keno):** Each type catches a different failure class; missing a layer leaves a named hole. "We have unit tests" does not answer "does the tenant filter work against the real DB?"

**How (kivabe):** Minimum viable suite for a SaaS: unit tests on money/rules/state machines; integration tests on auth + tenant isolation + critical writes (real Postgres via test containers); 5–15 e2e happy-path journeys (login, core create/pay flow); smoke test in deploy pipeline; load test before big launches; security checks in CI (dependency scan, secret scan) + IDOR tests per resource.

**When / When NOT (kokhon):** 100% coverage is a vanity metric, cover risk (money, permissions, state transitions), not getters. Coverage % is a smoke alarm for untested areas, not a goal; a suite can hit 95% with zero assertions that matter.

**Real-world scenario:** Bug: discount applied twice when payment retried. Fix + regression test at integration level (real DB, idempotency key replay), unit test alone would not have caught the double-write.

**Interview line:** "I test by failure class: unit for rules, integration against a real database for wiring and tenant isolation, a few e2e journeys users actually take, and load/security checks where the risk lives." (বাংলা মানে: আমি ব্যর্থতার ধরন অনুযায়ী test করি: নিয়মের জন্য unit, আসল database-সহ integration wiring আর tenant isolation-এর জন্য, user-এর আসল যাত্রার জন্য কয়েকটা e2e, আর ঝুঁকি যেখানে সেখানে load/security।)
**Trap:** Mocking the database in integration tests, then being surprised by SQL/constraint bugs in production. Mock at boundaries you do not own (payment gateway), use real infra you do own.

### Q23: The test pyramid (and trophy) — how many of each?

> 🇧🇩 **সহজ বাংলায়:** Pyramid: নিচে অনেক দ্রুত unit, মাঝে কিছু integration, উপরে অল্প e2e। উল্টো হলে (ice-cream cone) suite ধীর, ভঙ্গুর, কেউ চালাতে চায় না, তখন test থাকলেও কাজে আসে না।

**What (ki):** **Pyramid:** many fast unit → fewer integration → few e2e. Rationale: speed + pinpointing failures. **Testing trophy** (popularised for frontend): static analysis (types/lint) base → unit → **integration as the biggest layer** → e2e top; argument: integration tests give best confidence-per-cost for UI-heavy apps. **Ice-cream cone anti-pattern:** mostly manual/e2e, few unit, slow, flaky, expensive; suite takes 2 hours, team stops running it, value → zero.

**Why (keno):** Feedback speed decides whether tests survive. A PR suite under ~10 minutes gets run; a 90-minute flaky suite gets bypassed with "merge anyway", and then you have no safety net but still pay maintenance.

**How (kivabe):** Practical targets (typical, adjust): unit suite < 1–2 min; PR pipeline total < 10 min; e2e critical journeys < 15 min parallelised; flaky test = bug with an owner and a deadline (quarantine + fix or delete, never "re-run until green" culture). Test data: factories/fixtures, isolated per test, no shared mutable state, no dependence on test order or wall-clock time.

**When / When NOT (kokhon):** Data pipelines/ML: integration + data-quality tests dominate. Embedded: hardware-in-loop tests. Shape follows risk and architecture, not dogma.

**Real-world scenario:** Team with 400 e2e tests, 45-min suite, 8% flake rate: developers merge red. Rebalanced: rules moved to unit (ms), API+DB integration for flows, 12 e2e journeys; suite 7 minutes, flake <1%, merges trustworthy again.

**Interview line:** "I keep the pyramid honest, thousands of millisecond unit tests, integration tests on real infra for the seams, a dozen e2e journeys, because a slow flaky suite gets bypassed and protects nothing." (বাংলা মানে: আমি pyramid ঠিক রাখি, হাজারো millisecond unit test, seam-এর জন্য আসল infra-সহ integration, ডজনখানেক e2e যাত্রা, কারণ ধীর ভঙ্গুর suite মানুষ এড়িয়ে যায়, তখন সেটা কিছুই রক্ষা করে না।)
**Trap:** Counting tests instead of asking "what failure would this catch, and how fast do we learn?"

### Q24: TDD and BDD — what they are, when they help, when they hurt

> 🇧🇩 **সহজ বাংলায়:** TDD: আগে ব্যর্থ test, তারপর code, তারপর পরিষ্কার করা (red-green-refactor)। BDD: ব্যবসার ভাষায় আচরণ লেখা (Given-When-Then)। দুটোই যন্ত্র; সব জায়গায় জোর করে চালালে ধীর হয়।

**What (ki):**
- **TDD (Test-Driven Development):** red (write failing test for next small behaviour) → green (minimum code to pass) → refactor (clean up, tests stay green). Cycle in minutes. Side effects: forces small units, testable design (DIP appears naturally), living specification.
- **BDD (Behaviour-Driven Development):** specifications in business language: *Given* a tenant with an unpaid invoice, *When* payment webhook arrives twice, *Then* invoice is paid once and ledger has one entry. Tools (Cucumber/Gherkin) optional; the value is shared examples between product/QA/dev ("three amigos" conversation).

**Why (keno):** TDD shines where rules are complex and correctness is king: money math, pricing, state machines, parsers, permission logic. It also kills "untestable code" at birth.

**How (kivabe):** Selective TDD: rules-heavy core = test-first; UI layout/exploratory spikes = build first, test after once shape settles; bug fixes = failing regression test first, always (proves you reproduced it). BDD-lite: acceptance criteria in Given/When/Then in the ticket, mapped to integration/e2e tests, no extra tooling needed.

**When / When NOT (kokhon):** Full TDD on CRUD scaffolding or pixel-pushing UI = ceremony, slower delivery, resentment. TDD with heavy mocking can lock in bad design (tests mirror implementation, refactor breaks 50 tests). Test behaviour through public interfaces, not private internals.

**Real-world scenario:** Refund proration rules (partial month, tax reversal, rounding): 25 TDD cases written from worked examples with the accountant; implementation falls out cleanly; two edge cases found in test-writing that would have been production money bugs.

**Interview line:** "I use TDD where rules are complex, money, state machines, permissions, BDD-style acceptance criteria to align with product, and test-after for exploratory UI; the method follows the risk." (বাংলা মানে: নিয়ম জটিল হলে TDD, টাকা, state machine, permission, product-এর সঙ্গে মিলতে BDD-ধাঁচের acceptance criteria, আর exploratory UI-তে test-after; পদ্ধতি ঝুঁকি অনুযায়ী।)
**Trap:** "TDD means 100% coverage" or "BDD means Cucumber". Both are thinking tools; tools are optional.

---

## Part 7 — Process: Agile, estimation, review, docs, CI/CD

> 🇧🇩 **সহজ বাংলায়:** Process মানে দল কীভাবে কাজ ভাগ করে, হিসাব করে, যাচাই করে আর পাঠায়। ভালো process অদৃশ্য থাকে; খারাপ process সবার সময় খায়।

### Q25: Waterfall, Agile, Scrum, Kanban, spiral — choose by uncertainty

> 🇧🇩 **সহজ বাংলায়:** Waterfall: ধাপে ধাপে, ফিরে আসা কঠিন। Agile: ছোট ছোট চক্রে শিখে বদলানো। Scrum: নির্দিষ্ট sprint আর role। Kanban: টানা প্রবাহ, কাজের সীমা। Spiral: ঝুঁকি-চালিত চক্র। অনিশ্চয়তা বেশি হলে চক্র ছোট।

**What (ki):**

| Model | Shape | Fits when | Breaks when |
|---|---|---|---|
| Waterfall | Requirements → design → build → test → deploy, phase gates | Fixed spec, regulated, hardware-coupled, contract-priced | Requirements move (most product software), discovery arrives at the end, priced as "change requests" |
| Agile (umbrella) | Iterative, feedback-driven values/principles (2001 manifesto: individuals > process, working software > docs, collaboration > contracts, responding to change > following plan) | Uncertain requirements, learning needed | Used as excuse for no planning/no docs ("we're agile" = chaos) |
| Scrum | Fixed sprints (1–4 wks), roles (PO, Scrum Master, devs), ceremonies, backlog | Product team, prioritised backlog, stakeholder feedback each sprint | Interrupt-driven work (support/ops); fake Scrum (sprints but no feedback, no empowered PO) |
| Kanban | Continuous flow, WIP limits, pull system, cycle-time metrics | Ops/support/maintenance, variable arrival, flow efficiency | No WIP limit = everything started, nothing finished |
| Spiral | Risk-driven loops: objectives → risk analysis → prototype/build → evaluate | High-risk, novel tech, large systems | Overhead for small known work |

**Why (keno):** The selector is **uncertainty × cost of late discovery**. High uncertainty → short loops with real feedback. Low uncertainty + high compliance → gated phases.

**How (kivabe):** Most product teams: Scrum or Kanban with Agile values, CI/CD underneath, trunk-based development. Hybrid reality: waterfall-ish at contract/compliance boundary, Agile inside the team. Name your hybrid honestly instead of claiming pure Scrum while doing ticket-waterfall ("mini-waterfall per sprint": dev week 1, QA week 2, deploy never).

**When / When NOT (kokhon):** One-person project: Kanban board + weekly review is plenty. Fixed-price client work in BD software houses: milestone gates + change-request process protects both sides; pure Agile without contract guardrails = infinite free changes.

**Real-world scenario:** Clinic voice product: requirements uncertain (call flows evolve weekly) → 1-week iterations, real call recordings reviewed each cycle. Bank integration module inside it: spec frozen, audit gates → waterfall-style sign-offs for that slice.

**Interview line:** "I choose process by uncertainty: short feedback loops when requirements move, phase gates when spec and compliance are fixed, Kanban flow for interrupt-driven work, and I watch for fake Agile." (বাংলা মানে: আমি process বাছি অনিশ্চয়তা দেখে: requirement বদলালে ছোট feedback চক্র, spec আর compliance স্থির হলে phase gate, বাধা-ভরা কাজে Kanban flow, আর ভুয়া Agile থেকে সাবধান থাকি।)
**Trap:** "Agile = no documentation, no planning, just code." The manifesto says value the left items *more*, not *instead*.

### Q26: Scrum ceremonies and Kanban mechanics — what each meeting is for

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা ceremony-র একটা কাজ: planning = কী করব, daily = বাধা কোথায়, review = আসল জিনিস দেখানো, retro = দল কীভাবে ভালো হবে। কাজ না হলে meeting বাদ দাও।

**What (ki):**

| Ceremony | Cadence (2-wk sprint) | Purpose | Output | Anti-pattern |
|---|---|---|---|---|
| Sprint planning | Start, ~2–4h | Pick sprint goal + backlog items, break down, estimate | Sprint backlog + goal in one sentence | Planning as assignment ceremony; no goal, just tickets |
| Daily standup | Daily, 15 min | Surface blockers, re-plan the day | Blockers owned, help offered | Status report to manager; 45-min problem-solving in the meeting |
| Backlog refinement | Mid-sprint, ~1h | Clarify upcoming stories, acceptance criteria, estimates | Ready stories (small, testable) | Refining 6 months ahead (waste) or never (planning chaos) |
| Sprint review | End, ~1h | Demo working software to stakeholders, collect feedback | Feedback → backlog changes | Slides instead of working software; no stakeholders present |
| Retrospective | End, ~1h | Improve the process: what helped/hurt, 1–2 experiments | One owned action item, checked next retro | Venting with no action; same complaints every sprint |

**Kanban mechanics:** visual board (To Do → Doing → Review → Done), **WIP limit** per column (e.g. Doing ≤ 3 for 4 devs) forcing finish-before-start, pull (start work only when capacity frees), metrics: cycle time (start→done), throughput (items/week), aging WIP. Little's Law: cycle time = WIP ÷ throughput, halve WIP, halve cycle time at same throughput.

**Why (keno):** Ceremonies are feedback loops with different periods: daily (blockers), sprint (product), retro (process). Kill the loop, lose the feedback; keep the meeting without the loop, waste the hour.

**How (kivabe):** Definition of Ready (story has acceptance criteria, design note if risky, estimate) and Definition of Done (code + tests + review + deployed/flagged + docs/monitoring updated). DoD is where quality lives; "done" meaning "works on my laptop" is how production becomes the QA environment.

**When / When NOT (kokhon):** Async standups (written) work for distributed teams across timezones if blockers still escalate fast. Retro actions must be small and owned, else drop the ceremony until leadership acts on them.

**Real-world scenario:** Team "doing Scrum" but deploy only monthly, QA in separate sprint: feedback loop = 6 weeks, bugs found stale. Fix: DoD includes deployed-to-staging + automated tests; review demos from staging; cycle time drops from weeks to days.

**Interview line:** "Each ceremony is a feedback loop, daily for blockers, review for product truth, retro for process, with a Definition of Done that includes tests, review, and deployment, not just code." (বাংলা মানে: প্রতিটা ceremony একটা feedback চক্র, daily বাধার জন্য, review পণ্যের সত্যের জন্য, retro process-এর জন্য, আর Definition of Done-এ শুধু code নয়, test, review আর deployment থাকে।)
**Trap:** Listing ceremonies without purposes, or defending meetings that produce no decisions.

### Q27: Estimation — story points, t-shirt sizes, three-point, and why estimates fail

> 🇧🇩 **সহজ বাংলায়:** Estimate মানে ভবিষ্যদ্বাণী নয়, ঝুঁকিসহ হিসাব। Story point আপেক্ষিক আকার, ঘণ্টা নয়। তিন-বিন্দু হিসাব অনিশ্চয়তা দেখায়। আর estimate ব্যর্থ হয় অজানা অজানা (unknown unknowns) আর চাপে দেওয়া সংখ্যার জন্য।

**What (ki):**
- **Story points:** relative size (complexity + effort + uncertainty) vs a reference story; Fibonacci-ish scale 1,2,3,5,8,13. Velocity = points completed per sprint (team's own yardstick, never comparable across teams, never a performance metric).
- **T-shirt sizing:** XS/S/M/L/XL for roadmap-level rough sorting before detail exists.
- **Three-point (PERT):** optimistic O, most likely M, pessimistic P → expected = (O + 4M + P) ÷ 6. Example: O=2, M=5, P=14 days → (2+20+14)/6 = 6 days, and the spread itself warns stakeholders.
- **#NoEstimates / flow metrics:** forecast from historical throughput/cycle time ("last 8 weeks we finished 6±2 items/week; 30 items ≈ 5–7 weeks").

**Why estimates fail:** (1) unknown unknowns, the integration nobody mentioned; (2) optimism bias + planning fallacy (we estimate the happy path); (3) hidden work, review cycles, QA, deploy, docs, meetings, support interrupts not in the number; (4) scope creep mid-task; (5) pressure: estimate demanded as commitment, then treated as deadline, then quality is cut silently. Hofstadter's law: it always takes longer than you expect, even when you account for Hofstadter's law.

**How (kivabe):** Estimate in ranges with assumptions written ("3–5 days if payment sandbox works; +1 week if bank approval needed"). Break work until pieces are ≤ ~2–3 days (big items hide risk). Spike (time-boxed investigation, e.g. 4h) to convert unknown into known before estimating the build. Track estimate vs actual to calibrate your own bias (if your 3-day tasks average 5, multiply by ~1.6 openly). Separate **estimate** (forecast) from **commitment** (promise) from **target** (desired date), conflating them is management malpractice.

**When / When NOT (kokhon):** Fixed-price contract: estimate must include risk buffer + change process, or you donate the overrun. Internal product: flow forecasting beats point theatre. Never estimate under duress in a meeting without assumptions, "I will size it after a 2-hour spike" is a senior sentence.

**Real-world scenario:** "Add bKash payment: 2 days" (happy path). Reality: sandbox credentials 3 days wait, webhook signature quirks, refund flow, reconciliation report, QA with real wallet. Three-point: O=2, M=6, P=15 → expected ~7.2 days. Quoting 2 creates a missed deadline; quoting the range creates a plan.

**Interview line:** "I estimate in ranges with written assumptions, break work small, spike the unknowns first, and keep forecast, commitment, and target as three different numbers." (বাংলা মানে: আমি লিখিত অনুমানসহ range-এ estimate করি, কাজ ছোট ভাঙি, অজানা অংশ আগে spike করি, আর forecast, commitment আর target-কে তিনটা আলাদা সংখ্যা রাখি।)
**Trap:** Converting points to hours ("1 point = 1 day") or comparing velocity across teams. Points are a local relative ruler.

### Q28: Code review, documentation (ADR/README/API docs), and knowledge sharing

> 🇧🇩 **সহজ বাংলায়:** Code review মানে দোষ ধরা নয়, ঝুঁকি ধরা আর জ্ঞান ছড়ানো। ADR মানে সিদ্ধান্তের ডায়েরি: কী বাছলাম, কেন, কী বাদ দিলাম। README নতুন মানুষের প্রথম দিন বাঁচায়।

**What (ki):**
- **Code review:** a teammate reads your PR before merge. Catches: logic bugs, security holes (missing tenant filter), unclear naming, missing tests, architecture drift. Also spreads knowledge (bus factor ↑) and aligns style. Research/industry experience: review finds defects earlier and cheaper than QA/production; small PRs get real reviews, giant PRs get rubber stamps. Rule of thumb: PR < ~400 lines changed gets careful review; 2,000-line PR gets "LGTM" and regret.
- **ADR (Architecture Decision Record):** one page per significant decision: context, decision, alternatives considered, consequences, status. Example: "ADR-007: modular monolith over microservices, 4 engineers, strong-consistency billing; revisit when deploy queue > 1 day." Future engineers learn *why*, not just *what*.
- **README:** what it is, how to run locally in <30 min, architecture sketch, deploy/rollback, where secrets live (not the secrets), who to ask.
- **API docs:** OpenAPI/Swagger generated from code where possible, with examples, error codes, auth, rate limits, versioning policy. Docs that are generated stay true; hand-written docs rot.

**Why (keno):** Knowledge in one head is a single point of failure with a resignation letter. Docs/reviews are how teams scale beyond one brain.

**How (kivabe):** Review etiquette that works: author writes PR description (why, what, how tested, screenshots for UI); reviewer comments on code not person, labels nit vs blocker; respond within a working day; automate style (linter/formatter) so humans review logic, not commas. Docs: write for the reader at 2am during an incident (runbook) and the new joiner on day 1 (README).

**When / When NOT (kokhon):** Solo project: still write README + ADRs for your future self (you are a different person in 6 months). Emergency hotfix: review can be post-merge with a second pair of eyes within 24h, process bends, accountability does not.

**Real-world scenario:** New developer joins SaaS team: README + `docker compose up` + seed data = running system in 25 minutes, first PR day 2. Without: 3 days of "ask Riaz" interruptions. The README paid for itself in one onboarding.

**Interview line:** "Small PRs with real reviews, ADRs for decisions with alternatives and revisit triggers, a README that gets a new joiner running in thirty minutes, and generated API docs that cannot rot." (বাংলা মানে: ছোট PR-এ আসল review, বিকল্প আর পুনর্বিবেচনার শর্তসহ ADR, নতুন মানুষকে ত্রিশ মিনিটে চালু করা README, আর generated API docs যেটা পচতে পারে না।)
**Trap:** "Documentation is waste, code is self-documenting." Code shows what; it cannot show why, what was rejected, or how to run/rollback at 2am.

### Q29: Version control workflows and CI/CD — the delivery pipeline

> 🇧🇩 **সহজ বাংলায়:** Git workflow মানে দল কীভাবে branch আর merge করে। CI মানে প্রতিটা পরিবর্তন স্বয়ংক্রিয়ভাবে পরীক্ষা। CD মানে পরীক্ষিত জিনিস নিরাপদে user-এর কাছে পৌঁছানো। তিনটাই ভয় কমায়।

**What (ki):**
- **Git workflows:** **Trunk-based** (short-lived branches <1–2 days, merge to main often, feature flags for unfinished work, favoured by high-performing teams); **GitHub Flow** (branch per feature → PR → merge → deploy); **Git Flow** (develop/release/hotfix branches, heavy, fits versioned/shrink-wrapped releases, painful for web SaaS). Commit hygiene: small atomic commits, message says why (`fix: tenant filter missing in export query` > `update code`).
- **CI (Continuous Integration):** every PR automatically: lint, typecheck, unit+integration tests, build, security scans. Red = no merge. Main always green/releasable.
- **CD:** Continuous **Delivery** = always ready to deploy, human clicks; Continuous **Deployment** = every green merge auto-deploys to production (with flags/canary/monitoring guardrails).

**Why (keno):** Long-lived branches diverge and merge-hell grows exponentially with time and team size. CI/CD converts "release day fear" into small, boring, reversible steps. DORA research consistently links these practices (trunk-based, CI, automated deploy) with elite delivery performance, cite as "DORA findings", not magic numbers.

**How (kivabe):** Pipeline shape: PR → lint/type/unit (minutes) → integration with real DB → build artifact once (image tagged by git SHA) → staging deploy + smoke → approval/canary 1–5% → full rollout → watch dashboards 15–30 min → rollback = previous SHA. Database migrations expand-contract so old+new code coexist during rollout.

**When / When NOT (kokhon):** Regulated releases may mandate manual gates (delivery, not deployment). Trunk-based needs flags + strong CI; without them, short feature branches are the safe step.

**Real-world scenario:** Team merging monthly "big bang" releases: 3 days of conflict resolution, QA finds integration bugs stale. Move to trunk-based + flags + CI: merges daily, conflicts minutes, deploy 5x/week, incident rollback in 4 minutes.

**Interview line:** "Trunk-based development with feature flags, CI that blocks red merges, build once and promote the same artifact, canary with a tested rollback, deploys should be boring." (বাংলা মানে: Feature flag-সহ trunk-based development, লাল merge আটকানো CI, একবার build করে একই artifact এগিয়ে নেওয়া, পরীক্ষিত rollback-সহ canary, deploy হওয়া উচিত বিরক্তিকর।)
**Trap:** "CI/CD = Jenkins/GitHub Actions tool." Tools are plumbing; the practice is small batches + automation + fast feedback.

---

## Part 8 — Quality attributes you can measure

> 🇧🇩 **সহজ বাংলায়:** "ভালো software" কথাটা ভেঙে ছয়টা মাপযোগ্য গুণে ভাগ করো: নির্ভরযোগ্যতা, scalability, maintainability, security, usability, performance। প্রতিটার সংখ্যা থাকলে তর্ক শেষ, সিদ্ধান্ত শুরু।

### Q30: Quality attributes with measurable examples (the -ilities, with numbers)

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা গুণের একটা করে সংখ্যা বাঁধো: uptime ৯৯.৯%, p95 latency ৩০০ms, নতুন developer-এর প্রথম PR ২ দিনে। সংখ্যা ছাড়া quality শুধু মতামত।

**What (ki):**

| Attribute | Question | Measurable example (target shape) | How you improve it |
|---|---|---|---|
| Reliability / availability | Does it work when needed? | SLO 99.9% monthly = ≤43.2 min downtime/month (99.95% = 21.6 min; 99% = 7.3 h) | Redundancy, rollback, backups+restore drills, error budget policy |
| Performance | How fast, under load? | API p95 < 300ms, p99 < 800ms at 200 req/s; page LCP < 2.5s | Indexes, caching, N+1 removal, CDN, profiling before optimising |
| Scalability | What breaks at 10x? | 10x tenants (200→2,000) with <2x infra cost; stateless app tier | Stateless design, queues, read replicas, partition/shard last |
| Maintainability | How fast/safe is change? | Lead time commit→prod < 1 day; new dev first PR ≤ 2 days; change-failure rate < 15% | Tests, modularity, docs, small PRs, refactoring budget |
| Security | Who can do what, and what if breached? | 0 critical vulns open > 7 days; tenant-isolation tests per resource; MFA on admin | Least privilege, authZ checks server-side, audits, patching cadence |
| Usability | Can users succeed without help? | Task success ≥ 90% in 5-user test; support tickets per 100 users trending down | UX research, prototypes, error messages that say how to fix |
| Portability / operability | Can we move/run/observe it? | Restore from backup drilled < 1h; alert→runbook link 100% | IaC, containers, logs/metrics/traces, runbooks |

Note the arithmetic you should be able to do live: 99.9% of a 30-day month (43,200 min) allows 43.2 min down. p95 = 95% of requests faster than X; averages hide the suffering tail, always quote percentiles for latency.

**Why (keno):** Attributes trade against each other: stronger security (more checks) vs usability; performance (caching) vs consistency; scalability (sharding) vs maintainability. Senior work = choosing the balance explicitly per product, with numbers stakeholders signed.

**How (kivabe):** Pick 2–3 attributes that matter most for this product/stage, set SLO targets, measure in dashboards, and let error budgets govern release risk (budget exhausted → freeze features, fix reliability). Everything at 99.99% = burning money for digits users cannot feel.

**When / When NOT (kokhon):** Early MVP: usability + maintainability + "reliable enough" (99.5%?) beat five-nines. Payments/medical: reliability + security dominate, cost be damned within reason.

**Real-world scenario:** Voice receptionist: latency is the product (callers hang up on silence) → budget e.g. first audio < ~1s, measured per call stage; reliability 99.9% during clinic hours; security = call recordings tenant-isolated + retention policy. Those three numbers drive every architecture choice.

**Interview line:** "I turn quality into numbers, an SLO with an error budget, p95 latency under stated load, lead time for change, then trade attributes explicitly instead of promising all of them." (বাংলা মানে: আমি quality-কে সংখ্যায় বদলাই, error budget-সহ SLO, নির্দিষ্ট load-এ p95 latency, পরিবর্তনের lead time, তারপর সব গুণের প্রতিশ্রুতি না দিয়ে স্পষ্টভাবে trade-off করি।)
**Trap:** "Our system is scalable and secure." Without numbers and load shape, that sentence contains zero information.

---

## Part 9 — Senior mindset, debt, refactoring, legacy

> 🇧🇩 **সহজ বাংলায়:** Senior মানে বেশি code নয়, ভালো বিচার: কোন সমস্যা আসল, কোন trade-off ঠিক, কখন না বলতে হয়, আর ঋণ (debt) কীভাবে সামলাতে হয়।

### Q31: Senior vs junior mindset — same ticket, different brains

> 🇧🇩 **সহজ বাংলায়:** Junior ভাবে "code চললেই হলো"। Senior ভাবে "ভাঙলে কী হবে, বদলালে কী হবে, খরচ কত, user কী পাবে"। একই ticket, দুই রকম প্রশ্ন।

**What (ki):**

| Situation | Junior pattern | Senior pattern |
|---|---|---|
| New ticket | Starts coding immediately | Clarifies problem, acceptance criteria, non-goals; checks existing code first |
| Ambiguity | Guesses silently or blocks | States assumption, picks reversible path, flags risk early |
| Bug | Fixes symptom in one place | Reproduces, root-causes, checks for siblings (same bug elsewhere), adds regression test |
| Estimate | Single optimistic number | Range + assumptions + unknowns + spike plan |
| Tech choice | Newest/shiniest | Boring by default; new tech needs a problem it uniquely solves + exit cost |
| Production issue | "Not my code" / panic | Owns communication, mitigates first, postmortem without blame |
| Code review | Style nits or silence | Risk-focused: correctness, security, tests, clarity; teaches kindly |
| Done | Works on my machine | Deployed, monitored, documented, rollback known |

**Why (keno):** Interviews simulate these moments. Your answers reveal which column you live in, regardless of title.

**How (kivabe):** Habits that move you right: write the design note before big code; ask "what breaks, who notices, how do we undo?"; read the code around your change; leave tests/docs; communicate status before being asked; finish things (deployed > merged > coded).

**When / When NOT (kokhon):** Senior ≠ slow/ceremonial. On a small safe change, senior ships in an hour with a test. Judgement scales ceremony to risk, both directions.

**Real-world scenario:** Ticket: "Export invoices to Excel." Junior: library + endpoint, done. Senior: how many rows (10k? 1M → async job), tenant isolation test, PII in export = audit log + expiring signed URL, memory streaming not load-all, acceptance criteria with finance user. Same ticket, product-grade outcome.

**Interview line:** "A junior asks how to code it; a senior asks what problem, what breaks, what it costs, and how we undo it, then codes the smallest safe slice." (বাংলা মানে: Junior জিজ্ঞেস করে কীভাবে code করব; senior জিজ্ঞেস করে সমস্যাটা কী, ভাঙলে কী হবে, খরচ কত, ফেরত নেওয়া যাবে কীভাবে, তারপর সবচেয়ে ছোট নিরাপদ অংশটা বানায়।)
**Trap:** Performing seniority with jargon. The signals are questions, trade-offs, and finished outcomes.

### Q32: Ownership and trade-off thinking — the senior operating system

> 🇧🇩 **সহজ বাংলায়:** Ownership মানে "আমার অংশ শেষ" নয়, "ফলাফল পৌঁছেছে"। Trade-off মানে প্রতিটা সিদ্ধান্তে কী পাচ্ছ আর কী ছাড়ছ, দুটোই নাম ধরে বলা।

**What (ki):**
- **Ownership:** you are responsible for the outcome end-to-end: clarifying, building, shipping, monitoring, fixing, documenting, handing over. Not heroics (doing everything alone), accountability (nothing falls between chairs because you watched the seams).
- **Trade-off thinking:** every decision buys something with something: speed vs safety, consistency vs availability, build vs buy, now vs later. Senior format: "Option A buys X at cost Y; option B buys P at cost Q; I recommend A because our constraint is Z; revisit if W changes."
- **Reversibility:** one-way doors (DB choice, public API, data deletion) deserve slow care; two-way doors (internal module split, UI layout) deserve speed. Jeff Bezos' framing, widely used in engineering orgs.

**Why (keno):** Managers promote people whose judgement they can trust with bigger blast radius. Trade-off articulation is how judgement becomes visible.

**How (kivabe):** Decision template in PR/ADR: context → options (≥2 real ones) → criteria (cost, risk, time, team skill) → decision → consequences → revisit trigger. Build-vs-buy check: buy commodity (auth, payments, email) unless it is your core differentiator; building auth badly is a classic expensive hobby.

**When / When NOT (kokhon):** Ownership ≠ refusing help or hiding problems. Escalating early with options is ownership; silent drowning is not.

**Real-world scenario:** Deadline pressure: cut scope (ship CSV export now, PDF next sprint) instead of cutting tests/tenant checks. Trade-off stated to PM in writing; quality floor protected; date met with smaller slice.

**Interview line:** "I own outcomes, not just my diff, and I present decisions as trade-offs with options, costs, and a revisit trigger, slow on one-way doors, fast on two-way doors." (বাংলা মানে: আমি শুধু নিজের diff নয়, ফলাফলের মালিক; সিদ্ধান্ত দিই বিকল্প, খরচ আর পুনর্বিবেচনার শর্তসহ trade-off হিসেবে, একমুখী দরজায় ধীর, দ্বিমুখী দরজায় দ্রুত।)
**Trap:** "It depends" with nothing after. It depends **on what**, and which way does each factor push? That follow-through is the answer.

### Q33: Technical debt — what it is, the four quadrants, how to manage it

> 🇧🇩 **সহজ বাংলায়:** Technical debt মানে আজকের shortcut-এর কালকের সুদ: পরে প্রতিটা পরিবর্তন ধীর হয়। কিছু debt ইচ্ছা করে নেওয়া যায় (deadline), কিছু অজ্ঞতায় জমে। ঋণ লুকালে সুদ বাড়ে।

**What (ki):** Ward Cunningham's metaphor: shipping quick-and-dirty code is like borrowing money, sometimes right (hit market), but interest accrues as slower changes and more bugs until repaid via refactoring. Martin Fowler's quadrants:

|  | Deliberate | Inadvertent |
|---|---|---|
| **Prudent** | "Ship now, refactor next sprint, deadline is real, plan is written" | "Now we know how it should have been designed" (learning) |
| **Reckless** | "No time for tests/design, ever" (no repayment plan) | "What's layering?" (ignorance) |

**Why (keno):** Debt is a portfolio decision, not a moral failing. Interviewers want: can you distinguish strategic borrowing from sloppiness, and do you have a repayment mechanism?

**How (kivabe):** Manage it: (1) make debt visible, tickets with interest estimate ("pricing module: every change +2 days, ~6 changes/quarter → repay cost 1 week, pays back in a quarter"); (2) standing budget ~10–20% capacity or Boy Scout rule in touched files; (3) repay where interest is highest (hot, frequently-changed code), ignore debt in cold code nobody touches; (4) stop new reckless debt via DoD (tests/review), bailing while the hole leaks is theatre.

**When / When NOT (kokhon):** Pre-product-market-fit: deliberate prudent debt is often correct (speed of learning > cleanliness). Regulated/money paths: debt in correctness/security is reckless by definition.

**Real-world scenario:** MVP billing with hard-coded single tax rate: deliberate, documented, ticket filed. Eighteen months later 40 tenants need varied tax; interest = every billing change touches 9 files. Repay: extract `TaxPolicy` with tests during the next billing feature, not as a big-bang rewrite.

**Interview line:** "Technical debt is borrowing against future change speed, I borrow deliberately with a written repayment plan, make interest visible, and repay where change is hottest." (বাংলা মানে: Technical debt মানে ভবিষ্যতের পরিবর্তনের গতির বিরুদ্ধে ধার, আমি ইচ্ছা করে ধার নিলে শোধের পরিকল্পনা লিখে রাখি, সুদটা দেখাই, আর যেখানে পরিবর্তন বেশি সেখানে আগে শোধ করি।)
**Trap:** "We will refactor later" with no ticket, no budget, no trigger. Later never comes; interest always does.

### Q34: Refactoring — changing structure without changing behaviour

> 🇧🇩 **সহজ বাংলায়:** Refactoring মানে বাইরের আচরণ একই রেখে ভেতরের গঠন ভালো করা। Test ছাড়া refactoring মানে চোখ বেঁধে হাঁটা। ছোট ছোট ধাপে, প্রতিবার test সবুজ।

**What (ki):** Refactoring (Fowler): disciplined restructuring, extract function/module, rename, replace conditional with polymorphism/strategy, introduce parameter object, with behaviour preserved, proven by tests. Not rewriting, not bug-fixing, not feature-adding (mixing them makes review and rollback painful).

**Why (keno):** Code rots as requirements accrete; refactoring is the interest payment that keeps change cheap. Without it, velocity decays until rewrite pressure explodes.

**How (kivabe):** Safe sequence: (1) characterisation tests around current behaviour (even if behaviour is weird, pin it, then decide); (2) small steps, run tests each step, commit often; (3) separate refactor PRs from feature PRs; (4) strangler pattern for big pieces: new implementation beside old, route traffic gradually, delete old when proven. Code smells that invite refactoring: long function (>~50 lines doing 3 things), duplicated logic ×3, feature envy (method obsessed with another class's data), primitive obsession (money as bare float), shotgun surgery (one change, 12 files).

**When / When NOT (kokhon):** Do not refactor code that works, is rarely changed, and is about to be deleted. Do not refactor without tests on money/security paths, write characterisation tests first or leave it alone.

**Real-world scenario:** 600-line `processPayment()` handling validation, gateway calls, ledger, email: extract steps behind tests, one extraction per PR over a week, behaviour identical, then the new gateway integration that was "impossible" takes a day.

**Interview line:** "Refactoring is behaviour-preserving restructuring in small test-guarded steps, separated from feature work, and I refactor hot code, not cold code." (বাংলা মানে: Refactoring মানে আচরণ একই রেখে ছোট ছোট test-পাহারায় গঠন বদলানো, feature কাজ থেকে আলাদা, আর আমি গরম code refactor করি, ঠান্ডা নয়।)
**Trap:** Calling a rewrite "refactoring". Rewrites change behaviour, lose edge-case knowledge, and famously fail (second-system effect).

### Q35: Legacy systems — working with code you did not write and cannot replace

> 🇧🇩 **সহজ বাংলায়:** Legacy মানে পুরনো কিন্তু টাকা আয় করা system। ঘৃণা করে rewrite চাইলে বিপদ; বুঝে, test দিয়ে ঘিরে, ধাপে ধাপে বদলালে সম্পদ।

**What (ki):** Legacy code (Michael Feathers' definition): code without tests, regardless of age. Yesterday's untested code is legacy; 10-year-old well-tested code is an asset. Legacy systems usually encode years of business rules nobody fully remembers (that weird discount rule exists because of a 2019 contract).

**Why (keno):** Most senior jobs are mostly legacy work. Interviewers test respect + method, not rewrite enthusiasm.

**How (kivabe):** Playbook: (1) read + run + observe (logs, data, users) before judging; (2) characterisation tests pinning current behaviour at the seam you must change; (3) strangler fig: new module/service beside old, anti-corruption layer translating old model ↔ new model, migrate slice by slice; (4) branch by abstraction for in-place replacement; (5) delete dead code opportunistically with evidence (usage logs). Rewrite only when: system small, rules fully understood/documented, and incremental path truly blocked, and even then, expect the rewrite to rediscover forgotten rules the expensive way.

**When / When NOT (kokhon):** Security-critical unmaintainable component (unpatched, internet-facing) may justify replacement urgency. "Code is ugly" alone never justifies rewrite.

**Real-world scenario:** 7-year-old PHP billing module, no tests, runs the company. Plan: characterisation tests on invoice totals for 50 real historical cases → extract tax/pricing into tested module behind same interface → migrate reports to read model → old module shrinks quarterly. Revenue never stops; risk never spikes.

**Interview line:** "Legacy means untested, not old, I pin behaviour with characterisation tests, strangle slice by slice behind an anti-corruption layer, and treat rewrite as the last resort." (বাংলা মানে: Legacy মানে test-ছাড়া, পুরনো নয়, আমি characterisation test দিয়ে আচরণ আটকাই, anti-corruption layer-এর পেছনে টুকরো টুকরো বদলাই, আর rewrite-কে শেষ উপায় মানি।)
**Trap:** "I would rewrite it in [new framework]." Instant junior signal unless preceded by rule-discovery and migration economics.

---

## Part 10 — Hostile Q&A bank

> 🇧🇩 **সহজ বাংলায়:** এখানে প্রশ্নগুলো ইচ্ছা করে কঠিন আর চাপের: "তুমি তো শুধু CRUD করেছ", "microservices কেন নয়"। শান্তভাবে, সংখ্যা আর উদাহরণ দিয়ে উত্তর দাও, রাগ বা আত্মরক্ষা নয়।

### Q36: Hostile: "Software engineering is just coding with meetings. Convince me otherwise in 60 seconds."

> 🇧🇩 **সহজ বাংলায়:** ফাঁদ হলো তর্কে জড়ানো। জবাব: code মোট খরচের ছোট অংশ, বাকিটা requirement, change, production, উদাহরণসহ বলো।

**Answer:** Coding is maybe a third of the cost of a long-lived product; the rest is discovering the right requirement, changing the system safely for years, coordinating a team, and operating it under failure. Knight Capital did not die from bad typing; it died from deployment inconsistency and no kill switch, engineering failures. My job is controlling those risks: acceptance criteria, modular design, tests, CI/CD with rollback, monitoring. Meetings that do not reduce a named risk, I cut too.
**Interview line:** "If coding were the whole job, products would not fail from wrong requirements, unsafe change, and production incidents, engineering is controlling those risks, and I cut any ceremony that does not." (বাংলা মানে: Coding-ই পুরো কাজ হলে পণ্য ভুল requirement, অনিরাপদ পরিবর্তন আর production incident-এ ভাঙত না, engineering হলো সেই ঝুঁকি সামলানো, আর যে ceremony ঝুঁকি কমায় না সেটা আমিও বাদ দিই।)
**Trap:** Defending every meeting/process. Agree that waste exists; show your filter.

### Q37: Hostile: "Why aren't you using microservices? Everyone serious does."

> 🇧🇩 **সহজ বাংলায়:** Fashion-এর জবাব সংখ্যায়: দল কতজন, consistency কতটা দরকার, ops-এর খরচ কত। শর্ত বদলালে সিদ্ধান্ত বদলাবে, সেটাও বলো।

**Answer:** For our size, single-digit engineers, billing that needs ACID transactions across invoice/payment/ledger, one deploy cadence, microservices would buy independent scaling we do not need and charge us distributed transactions, tracing, and N pipelines. We run a modular monolith with enforced boundaries, so extraction stays cheap. My triggers to extract: deploy queue blocking teams over a day, one module needing 10x resources, or repeated blast-radius incidents. Voice processing already crossed the scaling trigger, so that piece is separate.
**Interview line:** "Microservices solve organisational scaling; at our team size and consistency needs they would cost more than they buy, I keep module boundaries clean and extract on measured triggers." (বাংলা মানে: Microservices সাংগঠনিক আকারের সমস্যা সমাধান করে; আমাদের দলের আকার আর consistency-র প্রয়োজনে খরচ লাভের চেয়ে বেশি, আমি module সীমানা পরিষ্কার রাখি আর মাপা শর্তে আলাদা করি।)
**Trap:** Badmouthing microservices absolutely. Conditional answer = senior answer.

### Q38: Hostile: "Your estimate was 3 days, it took 8. Why should we trust your estimates?"

> 🇧🇩 **সহজ বাংলায়:** অজুহাত নয়, হিসাব: কোন অনুমান ভেঙেছে, এখন থেকে কী বদলাবে (range, spike, calibration)। দায় নেওয়াই বিশ্বাস ফেরায়।

**Answer:** Because I estimated the happy path as a single number, that was my error. The payment sandbox access took 3 days and refund/reconciliation scope was hidden. Now I estimate in ranges with written assumptions, spike unknowns first, and track my estimate-vs-actual ratio to calibrate. For this kind of integration I would now quote 5–9 days with the sandbox assumption named, and flag the risk on day 1 instead of day 4.
**Interview line:** "That miss taught me to estimate ranges with named assumptions and spike the unknowns, and to surface risk on day one, not at the deadline." (বাংলা মানে: ওই ভুল আমাকে শিখিয়েছে অনুমান নাম ধরে range-এ estimate করতে আর অজানা অংশ আগে spike করতে, আর ঝুঁকি deadline-এ নয়, প্রথম দিনেই জানাতে।)
**Trap:** Blaming PM/client/sandbox only. Own your part first, then system fix.

### Q39: Hostile: "Tests slow us down. We ship faster without them, right?"

> 🇧🇩 **সহজ বাংলায়:** স্বল্পমেয়াদে হ্যাঁ, তারপর প্রতিটা release ভয়ের। সংখ্যা দাও: regression, hotfix, রাতের incident, test সেগুলোর বিরুদ্ধে বীমা।

**Answer:** For the first weeks, yes; then every change risks breaking money or tenant isolation, releases need manual regression, and velocity collapses under fear. Tests are what let us deploy daily instead of monthly. I am not asking for 100% coverage, unit tests on rules, integration on tenant isolation and payments, a dozen e2e journeys, suite under 10 minutes. That is insurance priced in minutes against incidents priced in nights and churn.
**Interview line:** "Tests trade minutes today against regression fear forever, targeted at money, permissions, and core journeys, they are what make daily deploys safe." (বাংলা মানে: Test আজকের মিনিটের বিনিময়ে চিরদিনের regression-ভয় কমায়, টাকা, permission আর মূল যাত্রায় লক্ষ্য রাখলে সেটাই daily deploy নিরাপদ করে।)
**Trap:** Coverage-percentage preaching. Risk-targeted suite + speed numbers win.

### Q40: Hostile: "The client wants it Friday. Cut the tests and review, just ship."

> 🇧🇩 **সহজ বাংলায়:** Quality কাটা নয়, scope কাটা। ছোট নিরাপদ অংশ শুক্রবারে, বাকিটা পরে, বিকল্পসহ না বলো, লিখিতভাবে।

**Answer:** I can hit Friday with a smaller slice: core flow with tests and review intact, secondary reports next week behind a flag. Cutting tenant-isolation tests and review on a billing change risks a data leak that costs the client, not just the deadline. If Friday scope is truly fixed, I need that risk accepted in writing by the decision-maker, with a rollback plan and monitoring watch. My recommendation stays: cut scope, never the safety floor.
**Interview line:** "I cut scope to meet dates, not the safety floor, and if a risk must be taken, it is named, owned in writing, and wrapped in rollback and monitoring." (বাংলা মানে: তারিখ মেলাতে আমি scope কাটি, নিরাপত্তার ভিত নয়, আর ঝুঁকি নিতেই হলে সেটা নাম ধরে, লিখিত দায়িত্বে, rollback আর monitoring-সহ নেওয়া হয়।)
**Trap:** Silent compliance, then blame when it breaks. Or flat refusal with no alternative.

### Q41: Hostile: "You are full-stack — so you are mediocre at everything, correct?"

> 🇧🇩 **সহজ বাংলায়:** T-shaped জবাব: কোথায় গভীর, কোথায় শক্ত, কোথায় বিশেষজ্ঞ ডাকবে। একটা end-to-end গল্প দিয়ে প্রমাণ করো।

**Answer:** Full-stack done badly is that; done properly it is T-shaped. I am deep in backend and data, API design, Postgres, queues, idempotency, solid in React/Next frontend, and working-level in DevOps and security. The value is shipping a feature end-to-end without handoff queues and designing the seams well. For deep Kubernetes, advanced CSS animation, or ML training, I would bring a specialist and say so early.
**Interview line:** "I am T-shaped: deep in backend and data, solid in frontend, honest about where I call a specialist, the value is owning the whole slice and its seams." (বাংলা মানে: আমি T-shaped: backend আর data-তে গভীর, frontend-এ শক্ত, কোথায় বিশেষজ্ঞ ডাকব সেটা সৎভাবে জানি, মূল্য হলো পুরো অংশ আর তার জোড়গুলোর মালিক হওয়া।)
**Trap:** Claiming expert-everything, or apologising for breadth. Depth map + proof story.

### Q42: Hostile: "This legacy code is garbage. Rewrite it in the new framework, 2 weeks, yes?"

> 🇧🇩 **সহজ বাংলায়:** Rewrite-এর আসল খরচ লুকানো নিয়মগুলো। Characterisation test আর strangler পরিকল্পনা দাও, ২ সপ্তাহের ফাঁদে পা দিয়ো না।

**Answer:** That code encodes years of billing rules nobody has written down; a 2-week rewrite would rediscover them as production bugs. My plan: characterisation tests pinning current totals on real historical cases, extract pricing/tax behind the existing interface, migrate slice by slice with the old path as fallback. In 2 weeks I can deliver the test setup plus the first extracted module, measurably safer. A full rewrite estimate comes after rule discovery, not before.
**Interview line:** "Legacy code is frozen business knowledge, I pin it with characterisation tests and strangle it slice by slice; rewrite estimates come after rule discovery." (বাংলা মানে: Legacy code হলো জমে থাকা ব্যবসার জ্ঞান, আমি characterisation test দিয়ে আটকে টুকরো টুকরো বদলাই; rewrite-এর estimate আসে নিয়ম আবিষ্কারের পরে।)
**Trap:** Agreeing the code is garbage to please the interviewer. Respect + method.

### Q43: Hostile: "Agile is an excuse for no planning. And your velocity dropped — are you slacking?"

> 🇧🇩 **সহজ বাংলায়:** Agile মানে পরিকল্পনা ছাড়া নয়, ছোট চক্রে পরিকল্পনা। Velocity দলের নিজের মাপ, ব্যক্তির বিচার নয়, কমলে কারণ খোঁজো (বাধা, debt, scope)।

**Answer:** Agile plans in short cycles because requirements move; we still estimate, set a sprint goal, and review working software with stakeholders. Velocity is a team forecasting ruler, not an individual performance metric, comparing or pressuring it just inflates points. If velocity drops, I investigate blockers, debt interest, interrupt load, and story size before questioning effort. That diagnosis is the manager-engineer conversation worth having.
**Interview line:** "Agile is planning in short feedback cycles, and velocity is a forecasting ruler for the team, when it drops I diagnose blockers and debt, not effort." (বাংলা মানে: Agile মানে ছোট feedback চক্রে পরিকল্পনা, আর velocity দলের পূর্বাভাসের মাপ, কমলে আমি বাধা আর debt খুঁজি, পরিশ্রম নিয়ে প্রশ্ন তুলি না।)
**Trap:** Defending velocity as productivity. That invites gaming and destroys the metric.

---

## Drills (do aloud / on paper, then check)

> 🇧🇩 **সহজ বাংলায়:** আগে মুখে উত্তর দাও, তারপর মিলিয়ে দেখো। প্রতিটা drill একটা আসল interview মুহূর্তের ছোট রূপ।

**Drill 1.** Explain SE vs coding vs CS in 45 seconds, with one example each.
**Answer:** CS = theory (algorithm complexity), coding = syntax translation, programming = working program, SE = team/time/change/cost/risk discipline around it. Example: sorting theory vs writing `sort()` vs import script vs multi-tenant product operated for years.

**Drill 2.** Name SDLC phases with one artifact each, no textbook recital.
**Answer:** Requirements→acceptance criteria; design→ADR/API contract/schema; build→tested PR; test→suite+QA sign-off; deploy→SHA release+rollback; operate→dashboards/runbooks/postmortems.

**Drill 3.** A class sends email, calculates tax, writes DB. Which SOLID letters, what fix?
**Answer:** S violated (3 reasons to change); D likely (hard-coded SMTP/DB). Split into TaxCalculator, Mailer (interface), Repository; inject dependencies.

**Drill 4.** Payment gateway #3 is arriving; code has if-else chains in 6 files. Principle + refactor?
**Answer:** Open/Closed. Strategy: `PaymentGateway` interface, one adapter per gateway, registry map; new gateway = new file.

**Drill 5.** 4 engineers, billing SaaS, 200 tenants. Monolith/modular/microservices? Defend in 4 lines.
**Answer:** Modular monolith: team small, ACID billing, one deploy; enforced module boundaries keep extraction cheap; triggers named in ADR.

**Drill 6.** Webhook delivered twice, tenant credited twice. Root cause class + fix?
**Answer:** Missing idempotency. Unique constraint on gateway event ID, check-before-apply in transaction, return 200 on replay; regression integration test.

**Drill 7.** Estimate "add reports" demanded in the meeting, no details. Senior response?
**Answer:** Range after clarifying questions (rows? tenants? export? freshness?) or 2–4h spike; assumptions written; forecast ≠ commitment.

**Drill 8.** Suite: 400 e2e, 45 min, flaky, team merges red. Diagnosis + rebalance?
**Answer:** Ice-cream cone. Move rules to unit, seams to integration (real DB), keep ~12 e2e journeys; target PR suite <10 min, flake owned/quarantined.

**Drill 9.** SLO 99.9%, how many downtime minutes/month? 99.95%? Why not 99.999%?
**Answer:** 43.2 min; 21.6 min. Five nines = ~26 seconds/month, needs multi-region active-active money most products cannot justify; users cannot feel the difference vs cost.

**Drill 10.** Debt: pricing module slows every billing change by 2 days, 6 changes/quarter, repay cost 1 week. Borrow or repay?
**Answer:** Interest ≈ 12 dev-days/quarter vs 5-day repayment → repay now, during next billing feature, with characterisation tests first.

**Drill 11.** Client: Friday deadline, cut tests. Your counter-offer in 3 sentences?
**Answer:** Smaller slice Friday with safety floor intact, rest flagged next week; risk acceptance in writing if scope immovable; rollback+monitoring either way.

**Drill 12.** Junior asks: "Why not rewrite the legacy billing in the new framework?" Teach in 60 seconds.
**Answer:** Legacy = untested + frozen rules; rewrite rediscovers rules as bugs; characterisation tests → strangler slices → delete old; rewrite only after rule discovery proves it cheaper.

---

## Exit checklist (say each out loud without notes)

> 🇧🇩 **সহজ বাংলায়:** নোট না দেখে প্রতিটা মুখে বলতে পারলেই টিক। বিশেষ করে সংখ্যাগুলো: ৯৯.৯% = ৪৩ মিনিট, p95, estimate-এর range।

- [ ] SE vs CS vs coding vs programming, with the team/time/change/cost/risk sentence
- [ ] Why SE exists: 5 failure modes + Ariane 5 / Knight Capital lessons
- [ ] Full map: 8 areas, which area holds the current risk
- [ ] SDLC phases with artifact + exit question each; loop per story, not per year
- [ ] Functional vs non-functional requirements, acceptance criteria, non-goals, money as integer minor units
- [ ] Role map: daily work per role; who owns each row; Conway's law
- [ ] T-shaped full-stack depth map; junior→principal scope/ambiguity/leverage ladder
- [ ] SOLID ×5 with violation + fix each, from real systems (gateways, notifications)
- [ ] DRY/KISS/YAGNI tensions, rule of three, wrong-abstraction warning
- [ ] SoC, high cohesion/low coupling, "how many files change?" test
- [ ] Abstraction vs encapsulation, invariants, illegal states unrepresentable
- [ ] Fail fast, idempotency keys, least privilege, at-least-once delivery
- [ ] Composition over inheritance, Demeter, Chesterton's fence, make-it-work/right/fast
- [ ] Monolith vs modular monolith vs microservices decision inputs + extraction triggers
- [ ] Serverless/event-driven fit, DLQ, idempotent consumers, event versioning
- [ ] Layered vs hexagonal vs clean; CQRS/event sourcing costs and lite versions
- [ ] Architecture trade-off matrix recited from memory, hybrid answer ready
- [ ] Testing types ×7 with failure class each; pyramid vs trophy vs ice-cream cone
- [ ] TDD red-green-refactor selective use; BDD Given/When/Then acceptance criteria
- [ ] Waterfall/Agile/Scrum/Kanban/spiral selector: uncertainty × late-discovery cost
- [ ] Ceremonies with purpose + anti-pattern; WIP limits, Little's Law, DoR/DoD
- [ ] Estimation: points/t-shirt/three-point formula, why estimates fail, forecast≠commitment≠target
- [ ] Code review sizing, ADR contents, README 30-minute test, generated API docs
- [ ] Trunk-based vs GitHub/Git Flow; CI vs delivery vs deployment; pipeline shape + rollback
- [ ] Quality attributes with numbers: 99.9%=43.2min, p95/p99, lead time, error budget
- [ ] Senior vs junior table; ownership; trade-off format; one-way vs two-way doors
- [ ] Technical debt quadrants, interest math, repayment budget; refactoring vs rewrite
- [ ] Legacy playbook: characterisation tests, strangler, anti-corruption layer
- [ ] Hostile Q36–Q43 answered calmly with numbers, no defensiveness

---

⬅ [README](../README.md) · [Visual poster](../visuals/software-engineering.md) · [Glossary](../glossary-bangla.md) · ⬅ Prev: [README](../README.md) · Next: [SQL](sql.md) ➡
