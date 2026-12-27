# Phase 2 — Senior / System Design (Days 36–60)

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

Goal: drive a 45-minute design round with numbers and trade-offs, and survive a project deep dive. Deep material: [system-design.md](system-design.md), [project-defence.md](project-defence.md), [behavioral-and-salary.md](behavioral-and-salary.md).

## System design framework (P0)

> 🇧🇩 সহজ বাংলায়: ৪৫-৬০ মিনিটের নির্দিষ্ট কাঠামো: requirement, হিসাব (QPS/storage), API ও data model, বড় ছবি, গভীর অংশ, trade-off। প্রতিবার একই order।

- [ ] Timed shape memorized: requirements + out-of-scope (5m) → non-functionals + estimates → API + data model (5m) → high-level happy path (10m) → 2–3 deep dives (15–20m) → bottlenecks/evolution
- [ ] Estimation fluency: QPS, storage, bandwidth, peak vs average, read:write ratio — spoken without freezing
- [ ] Building blocks: vertical vs horizontal scaling, stateless app tier, load balancing/health checks, CDN, caching layers, DB scaling order (index → pool → cache → read replica → partition/shard → denormalize), queues/async, rate limiting (token bucket/sliding window, Redis), consistent hashing, CAP + consistency models, replication/failover, SPOF, idempotency, retries/backoff/circuit breaker, observability (logs/metrics/traces, SLOs)
- [ ] Microservices vs modular monolith: default monolith; split by team/scale/failure isolation; saga/outbox, API gateway. ERP/SaaS usually = modular monolith — defend it.

## Design drills (6–8, timed, recorded)

> 🇧🇩 সহজ বাংলায়: ৬-৮টা design timer দিয়ে, রেকর্ড করে শোনো। Multi-tenant ERP, voice AI, RAG অবশ্যই থাকবে, এগুলো তোমার নিজের কাজের কাছাকাছি।

- [ ] URL shortener
- [ ] Rate limiter
- [ ] Notification system
- [ ] Chat / presence
- [ ] Payment / order system (idempotency, double-spend)
- [ ] **Multi-tenant ERP/SaaS** (own edge — tenant isolation, RBAC, audit, reporting)
- [ ] **Real-time voice AI receptionist** (own edge — streaming STT → LLM+tools → sentence TTS, barge-in, latency budget)
- [ ] **RAG over company docs / support agent** (chunking, hybrid search, rerank, ACL filtering, evals)
- [ ] P1: news feed, file upload, job scheduler, autocomplete, collaborative editor (OT vs CRDT awareness), search indexing, analytics pipeline, feature flags

## AI/LLM system design (P0 for AI roles)

> 🇧🇩 সহজ বাংলায়: RAG, agent, evals, খরচ আর দেরির (latency) হিসাব। কোন ধাপ কেন, সহজটা ছেড়ে জটিলে যাওয়ার যুক্তি।

- [ ] Simplest-first ladder: prompt → structured output → RAG → tools/workflow → agent → fine-tune
- [ ] RAG pipeline: chunking, embeddings, hybrid BM25+vector, rerank, ACL/tenant filtering, citations, freshness/re-index, eval (retrieval vs generation failure)
- [ ] Agents/tool contracts, approvals/human handoff, guardrails/prompt injection
- [ ] Evals: golden set, offline/online; latency (TTFT, streaming, model routing, prompt/semantic caching); cost in tokens/request and $/month; fallback models
- [ ] Voice AI: SIP/WebRTC → media gateway → stateful session; turn detection; barge-in cancels TTS+LLM; latency budget ~<1s to first audio; cascaded vs speech-to-speech trade-off; transcript audit/evals; human escalation with summary
- [ ] "How do you use AI at work?" answer: frame → decompose → test/catch mistakes → own every kept line; no secrets/PII to external tools; where AI is *not* trusted (auth, money, migrations)

## Low-level / OOP design (P1)

> 🇧🇩 সহজ বাংলায়: Class সাজানো: parking lot, rate limiter জাতীয় ছোট design। SOLID আর pattern এখানে কাজে লাগিয়ে দেখানো।

- [ ] 2 drills (e.g. parking lot, LRU cache, rate limiter class design): extensible without over-engineering
- [ ] SOLID + patterns applied in a design, not just defined

## Project deep dive (P0)

> 🇧🇩 সহজ বাংলায়: নিজের project নিয়ে ২০টা খুঁটিয়ে প্রশ্নের উত্তর। 'আমি করেছি' বনাম 'দল করেছে' পরিষ্কার, সংখ্যা আসল।

- [ ] Both flagship dossiers complete: 60-sec / 2-min / 7-min versions ([project-defence.md](project-defence.md))
- [ ] 20 probe questions pre-answered (DB choice, tenant isolation + tests, 10× breakage, cost, latency budget, LLM failure handling, auth/RBAC, queue/idempotency, biggest mistake, "you vs team/AI")
- [ ] Failure story: real, owned, systemic fix

## Behavioral + salary (P0)

> 🇧🇩 সহজ বাংলায়: STAR গল্প প্রতিটা ৩ মিনিটের নিচে, salary script মুখে অনুশীলন। Live বিজ্ঞাপন থেকে band যাচাই করা।

- [ ] STAR bank 6–8 stories <3 min each ([behavioral-and-salary.md](behavioral-and-salary.md))
- [ ] 90-second "tell me about yourself": present → past proof → why this role
- [ ] Salary bands re-checked from live ads (Dhaka + remote); negotiation scripts rehearsed
- [ ] Questions-to-ask list ready per company type

## Small build

> 🇧🇩 সহজ বাংলায়: Multi-tenant RLS mini-SaaS আর voice/RAG design doc। Product বানানো নয়, বোঝানোর মতো করে বানানো।

- [ ] Multi-tenant RLS mini-SaaS + voice/RAG design doc — built to be explained

## Exit test

> 🇧🇩 সহজ বাংলায়: ৩০ মিনিটে ERP schema, slow query live ঠিক করা, rate limiter আর autocomplete বানিয়ে বোঝানো। প্রমাণ ছাড়া টিক নয়।

- [ ] 45-min system design recorded: requirements, numbers, API/data model, deep dive, failure modes, cost
- [ ] Project deep dive survives 20 probe questions without inventing numbers
- [ ] STAR stories each <3 min, Action+Result dominant

---

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
