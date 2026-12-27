# Full Stack / Senior Interview Roadmap — Complete Masterclass

A **complete masterclass solution** to become ready for **Full Stack Developer**, **Senior Full Stack Developer**, and **Senior Software Engineer** interviews — built from sourced research (December 2026), tailored to one candidate profile, but usable by any experienced full-stack developer who is rusty on fundamentals.

This is not just a map of what to study. Every topic file in [`topics/`](topics/) is a self-contained masterclass that teaches from zero to senior: each concept answered as **What (ki), Why (keno), How (kivabe), When / When NOT (kokhon)**, with a **real-world scenario**, a one-line **interview answer** you can say aloud, the common **trap**, plus drills with answers and an exit checklist. Nothing skipped.

## Topic masterclasses (start here, in this order)

| # | Masterclass | What it makes you able to do |
|---|---|---|
| 1 | [SQL](topics/sql.md) | Write any join/window/report query, read EXPLAIN, fix slow queries, handle transactions/races |
| 2 | [Schema Design](topics/schema-design.md) | Design ERP/SaaS schemas live: RBAC, inventory, accounting, payroll, multi-tenancy/RLS |
| 3 | [Laravel + PHP](topics/laravel-php.md) | Explain lifecycle/container/Eloquent/N+1/queues and defend production choices |
| 4 | [Node.js + TypeScript](topics/node-typescript.md) | Event loop, streams, worker threads, TS types — predict output, debug p99/memory |
| 5 | [React + Next.js](topics/react-nextjs.md) | JS core, hooks, state, RSC/SSR/ISR, Web Vitals, browser internals |
| 6 | [API, Auth & Security](topics/api-auth-security.md) | REST, idempotency, JWT/OAuth, IDOR, OWASP Top 10:2025 with fixes |
| 7 | [System Design Scenarios](topics/system-design-scenarios.md) | Timed design framework + 10 worked drills incl. multi-tenant ERP, voice AI, RAG |
| 8 | [DSA, OOP & CS](topics/dsa-oop-cs.md) | Pattern recognition, SOLID/patterns, OS/networking/HTTP/Git for MCQ + coding gates |
| 9 | [DevOps & Production](topics/devops-production.md) | Docker, CI/CD, deployment, monitoring, incidents, Redis, backups |
| 10 | [AI / LLM](topics/ai-llm.md) | RAG, agents, evals, voice-AI latency, cost, AI-assisted workflow answers |
| 11 | [Real-World Scenarios](topics/real-world-scenarios.md) | 22 production incidents: first 15 minutes → diagnosis → fix → prevention → interview story |
| 12 | [Behavioral & HR](topics/behavioral-hr.md) | STAR bank, salary negotiation scripts, red flags, questions to ask |

How to use a masterclass file: read one section → close it → say the interview lines aloud from memory → do the drills timed → tick the exit checklist only when you can prove it without looking.

## 👁️ Visual Masterclass — look, don't read, remember for life

Paragraphs fade. Pictures stay. [`visuals/`](visuals/README.md) is extreme-density visual engineering: each cheat-sheet compresses its **entire** masterclass — every fact, number, default, threshold, command, decision rule and trap, coverage-checklisted question by question — into cockpit-grade matrices, ladders, decision trees and annotated diagrams. University + 10 years of experience in one glance; metaphors (12-room **memory palace**: SQL = Kitchen, Node = Cha Stall, JWT = Embassy wristband, system design = Dhaka traffic) are only the anchors that make the density stick.

- 🏠 Start: [Visual system + memory palace + 60-second method](visuals/README.md)
- 🗺️ Whole universe on one map: [master-map.md](visuals/master-map.md)
- ✨ Interactive showcase (open locally, no internet needed): [masterclass-visual.html](visuals/masterclass-visual.html) — animated request journey, clickable palace rooms, 28 metaphor flip-cards, live search, 60-second recall timer, printable cheat-sheet.
- 📋 12 cheat-sheets in [`visuals/`](visuals/README.md), one per topic, linked from the top of each topic file.

**The method:** 👁️ LOOK at a cheat-sheet for 60 seconds → 🙈 close your eyes and walk its room → 🎤 recall every object aloud → 🔵 say the interview line. Review on Day 0 · 1 · 3 · 7 · 21 and the morning of the interview. If you can see the room, you know the topic.

## Who this is for

- 5+ years of experience; stack: TypeScript, Node.js, Laravel/PHP, React/Next.js/Vue, PostgreSQL/MySQL, Redis, Docker, Python, AI/LLM systems (real-time AI voice receptionist, multi-tenant SaaS/ERP).
- Targets: Dhaka, Bangladesh onsite/hybrid companies (including ERP/business-software firms) and remote roles.
- Weighted gaps (fix first): **SQL fundamentals (joins etc.), database schema design, explaining own projects' architecture, recall under interview pressure.**
- Budget: free resources only.

## The core insight

Senior ≠ more trivia. Senior loops test end-to-end ownership (schema → API → UI state), defensible trade-offs, operability/security/maintainability, driving ambiguity, and raising team quality. Coding remains, but weight shifts to design, judgment, and past-work deep dive.

Dhaka pattern (anecdotal, verify per company): MCQ/written screen on OOP/SQL/OS/DSA/logic → coding assessment (2–3 problems or onsite contest) → technical interview (resume/projects, OOP, SQL queries, basic system design) → HR/salary. Some add a day-long assessment or take-home project + defence. **Phase 0 basics repair is not optional for Dhaka** — the MCQ gate kills rusty seniors before design skill is seen.

Highest-leverage fixes, in order:

1. SQL fluency under timer (joins, GROUP BY/HAVING, window functions, indexes/EXPLAIN, transactions/isolation).
2. A repeatable schema-design method (access patterns → entities → keys/indexes).
3. Two flagship project walkthroughs rehearsed to 2-minute and 7-minute versions, with metrics, trade-offs, and a failure story.
4. A timed system-design framework, including multi-tenancy and real-time voice AI.
5. DSA pattern refresh (not 500 problems).
6. STAR story bank + salary scripts with Dhaka bands from live ads.

## Phases

| Phase | Days | Focus | Exit test |
|---|---|---|---|
| [Phase 0 — Basics repair](phase-0-basics.md) | 1–14 | SQL joins/aggregates/windows, OOP/SOLID, JS output prediction, DSA basics, HTTP/DNS/TCP, Anki started, project dossier v1 | 20 mixed MCQ ≥80% timed; 10 SQL queries (join/anti-join/window) written without reference; 2-min project pitch recorded |
| [Phase 1 — Core depth](phase-1-core.md) | 15–35 | Indexes/EXPLAIN/transactions, schema drills, Laravel+Node depth, REST/auth/cache/queues/WebSockets, React/Next/TS, DSA patterns, Docker/CI, OWASP | ERP schema designed in 30 min with indexes+constraints; slow query debugged live; rate limiter + autocomplete built/explained |
| [Phase 2 — Senior / design](phase-2-senior.md) | 36–60 | Timed system design (6–8 drills incl. multi-tenant ERP, voice AI, RAG), estimation, LLD, AI workflow/evals/cost, STAR bank, salary research | 45-min design with numbers + deep dive recorded; project deep dive survives 20 probe questions; STAR stories <3 min each |
| [Phase 3 — Mock + negotiation](phase-3-mock.md) | 61–90 | 2–3 mocks/week, interleaved speed tests, company-specific prep, take-home practice, negotiation scripts | Consistent mock passes across coding/design/behavioral; written-offer negotiation rehearsed |

Timeline honesty: 30 days = Dhaka-ready if 2–3 h/day focused on P0. 60 days = senior-remote credible. 90 days = comfortable including mocks. If you have 1–1.5 h/day, halve the pace, not the scope order.

## How to use this repo

- Work phase by phase; tick checkboxes as you **prove** each item (blank-page recall, timed drill, spoken answer), not when you finish reading.
- Deep-dive files: [sql-and-schema.md](sql-and-schema.md) (weighted heaviest), [system-design.md](system-design.md), [project-defence.md](project-defence.md), [behavioral-and-salary.md](behavioral-and-salary.md).
- Drill with [question-bank.md](question-bank.md); study from [resources.md](resources.md) (all free).
- Priority key: **P0** = must-know, **P1** = should-know, **P2** = nice-to-have.

## Daily routine (2–3 hours)

- [ ] 15 min Anki — own cards only: question on front, 3-bullet answer + example on back. SQL and JS output-prediction cards especially.
- [ ] 45–60 min timed practice — SQL queries / DSA pattern / coding build. Struggle first, timer on, no autocomplete for recall drills, speak aloud.
- [ ] 45 min topic deep dive → close the book → blank-page recall → teach aloud for 2 minutes (Feynman) → add Anki cards for misses.
- [ ] 30 min project story or system-design diagram redrawn from memory.
- [ ] Weekly: 1–2 mocks, 1 mixed interleaved MCQ test (OOP/SQL/OS/JS output), mistake-notebook review, one code-review drill.

Evidence: retrieval practice (self-testing) beats re-reading; practice testing + distributed practice are high-utility, highlighting/re-reading low. Space reviews at growing intervals (same day → 1d → 3d → 7d → 21d). Interleave topics to build selection skill. (General learning science, not interview-specific trials — see resources.)

Small builds, one per phase, timeboxed — they exist to be *explained*, not to be products:

- Phase 0: SQL report pack on an ERP-like schema.
- Phase 1: rate limiter + autocomplete + queue/idempotency demo.
- Phase 2: multi-tenant RLS mini-SaaS + voice/RAG design doc.

## Failure modes this roadmap is built to fix

1. **MCQ/basics gate** — forgotten definitions despite production skill → Phase 0 interleaved drills daily.
2. **Silent solving** — interviewer can't credit invisible reasoning → restate → clarify → brute force → optimize → edge cases → code → test aloud, every rep.
3. **Shallow fundamentals** — dies on "why/how" follow-ups → 2-level-deep rule: why + failure mode + example per topic.
4. **Can't explain own projects** → [project-defence.md](project-defence.md); remove/downgrade anything indefensible; exact "I vs team".
5. **Recognition ≠ recall** — watching solutions feels like learning → attempt before video, blank page, Anki, redo after 3/7/21 days.
6. **No numbers** — complexity/trade-off/testing talk missing → closing checklist spoken every time.
7. **Panic blanking** — rehearsed recovery script: pause, restate, "I haven't used X daily since…, conceptually…, I'd verify in docs", keep reasoning. Honest rust beats fake fluency.
8. **Over-engineering design** (microservices/Kafka/sharding first) → timed framework, simple first.
9. **Salary anchoring / accepting on the spot** → scripts in [behavioral-and-salary.md](behavioral-and-salary.md).
10. **AI dependence** — AI-off practice is the default; AI-on drills only for rounds where AI is explicitly allowed. Policies split by company and round; assume banned unless told, ask the recruiter in writing. Never use covert AI where banned.

## Progress tracking

- [ ] Phase 0 exit test passed (date: ____)
- [ ] Phase 1 exit test passed (date: ____)
- [ ] Phase 2 exit test passed (date: ____)
- [ ] Phase 3: 6+ mocks done, negotiation script rehearsed (date: ____)
- [ ] Two flagship project dossiers complete with real metrics
- [ ] STAR bank: 6–8 stories, each <3 min spoken
- [ ] Salary bands re-checked from live ads this week

## Honesty rules

- Never invent metrics, users, revenue, or launch status. Ranges/order-of-magnitude with "how measured" beats fake precision.
- If a technology is on the CV, be able to defend it two levels deep or downgrade it.
- Salary figures in this repo are individual job ads, not a market median — re-check live ads before negotiating.
