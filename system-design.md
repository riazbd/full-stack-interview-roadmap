# System design: the 3-days-before sheet

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

**Contents:** [Timed framework (45–60 min)](#timed-framework-4560-min) · [Building blocks checklist](#building-blocks-checklist) · [Canonical drills](#canonical-drills) · [Drill: multi-tenant ERP/SaaS (own edge)](#drill-multi-tenant-erpsaas-own-edge) · [Drill: real-time voice AI receptionist (own edge)](#drill-real-time-voice-ai-receptionist-own-edge) · [Drill: RAG / AI agent system](#drill-rag--ai-agent-system) · [Estimation cheat sheet (practice aloud)](#estimation-cheat-sheet-practice-aloud)

> 🇧🇩 **সহজ বাংলায়:** এটা ঝালাইয়ের পাতা। পুরো design শেখার জন্য [topics/system-design-scenarios.md](topics/system-design-scenarios.md)। Interview-এর ৩ দিন আগে এখান থেকে কাঠামোটা একবার মুখে বলো।

**Use this sheet 3 days before an interview.** To learn the designs the first time, use [system design scenarios](topics/system-design-scenarios.md).

Senior bar: drive the round, quantify, choose and defend, name failure modes, cover operability/monitoring/rollout. Commonest failure = running out of time without one coherent design.

## Timed framework (45–60 min)

> 🇧🇩 সহজ বাংলায়: ৪৫-৬০ মিনিটের কাঠামো: requirement পরিষ্কার করা, হিসাব, API ও data model, বড় ছবি, একটা অংশ গভীরে, trade-off বলে শেষ।

| Minutes | Step |
|---|---|
| 0–5 | Requirements: functional core, out-of-scope explicitly, non-functionals (latency, availability, consistency, scale) |
| 5–8 | Estimates: QPS (avg + peak), read:write, storage/year, bandwidth — rough numbers, spoken |
| 8–13 | API + data model: endpoints, key entities, access patterns, indexes |
| 13–25 | High-level design: happy path end-to-end, simple first (modular monolith until proven otherwise) |
| 25–45 | Deep dives: pick 2–3 bottlenecks (the interviewer will steer) — scaling, consistency, failure, cost |
| 45–50 | Wrap: bottlenecks remaining, evolution path, what you'd monitor, what you'd cut |

Rules: never jump to Kafka/microservices/sharding first; every component earns its place; say trade-offs out loud ("X over Y because constraint Z, giving up W, mitigated by V").

## Building blocks checklist

> 🇧🇩 সহজ বাংলায়: Load balancer, cache, queue, CDN, replica: কোনটা কখন, কোনটা আগে নয়। সহজটা দিয়ে শুরু, চাপের সংখ্যা দেখিয়ে তবেই জটিলটা।

- [ ] Vertical vs horizontal scaling; stateless app tier (sessions/state in Redis/DB)
- [ ] Load balancing: algorithms, health checks, L4 vs L7
- [ ] CDN + caching layers: client → CDN → app cache (Redis) → DB buffer pool
- [ ] DB scaling **in this order**: indexes → connection pooling → caching → read replicas → partitioning → sharding → denormalization
- [ ] Queues/async: decouple slow work, retries + DLQ, backpressure, idempotent consumers, outbox pattern
- [ ] Rate limiting: token bucket / sliding window, Redis counters, per-user/IP/API-key, 429 + Retry-After
- [ ] Consistent hashing (cache/shard rebalancing); CAP + consistency models (strong vs eventual, read-your-writes)
- [ ] Replication/failover, single points of failure hunt, idempotency keys, retries with backoff + jitter, circuit breaker
- [ ] Observability: structured logs, metrics (RED/USE), traces, SLOs + alerting on symptoms not causes
- [ ] Microservices vs modular monolith: default monolith; split for team scale, independent scaling, or failure isolation; saga/outbox for distributed transactions; API gateway

## Canonical drills

> 🇧🇩 সহজ বাংলায়: চেনা design প্রশ্নগুলো: URL shortener, notification, chat, file upload, payment, autocomplete। প্রতিটা timer দিয়ে।

- [ ] URL shortener (hash/ID generation, redirect cache, analytics)
- [ ] Rate limiter (Redis, sliding window, distributed counters)
- [ ] Notification system (channels, preferences, retries, dedupe, quiet hours)
- [ ] Chat/presence (WebSockets, rooms, ordering, offline delivery)
- [ ] News feed (fan-out on write vs read, ranking)
- [ ] File upload (presigned URLs, chunking, virus scan, CDN)
- [ ] Job scheduler (cron at scale, exactly-once execution, leader election)
- [ ] Payment/order system (idempotency, state machine, reconciliation)
- [ ] Autocomplete (trie/prefix index, caching, debounce, race handling)

## Drill: multi-tenant ERP/SaaS (own edge)

> 🇧🇩 সহজ বাংলায়: তোমার নিজের কাজের কাছের design: tenant আলাদা রাখা, RBAC, audit, report। এটা সবচেয়ে ভালো করে রক্ষা করতে পারা চাই।

Requirements to clarify: tenant count/size spread, modules (inventory, accounting, HR/payroll), reporting load, customization per client vs product, compliance/audit, offline needs.

Design spine:
- Modular monolith (modules = bounded contexts), shared schema + tenant_id, composite FKs, RLS as defence-in-depth, tenant from auth token.
- RBAC with branch scoping; approval workflows as status + history; audit log append-only.
- Inventory movements ledger; double-entry journal with debit=credit constraint; money as DECIMAL.
- Reporting: read replica + materialized views for heavy reports; export via queued jobs.
- Background jobs per tenant with fairness (no noisy neighbour starving queues); per-tenant rate limits.
- Evolution: schema-per-tenant escape hatch for a large/regulated tenant; partitioning by tenant_id when tables grow.
- Operability: per-tenant metrics, slow-query log, migration safety (expand-contract), backups + per-tenant export/restore.

## Drill: real-time voice AI receptionist (own edge)

> 🇧🇩 সহজ বাংলায়: ফোনের AI: streaming pipeline, দেরির বাজেট ধাপে ধাপে, barge-in, provider পড়লে বিকল্প, double-booking ঠেকানো।

Requirements to clarify: concurrent calls, languages, booking/calendar integration, latency target, human handoff, recording/consent, cost per call ceiling.

Design spine:
- Telephony (SIP/WebRTC) → media gateway → stateful session server per call.
- Streaming pipeline: STT (partial transcripts) → turn detection → LLM with tool calling (token streaming) → sentence chunker → streaming TTS.
- Barge-in: user speech cancels TTS playback and in-flight LLM generation immediately.
- Latency budget ~<1s to first audio (p50 <800ms, p95 <1.2s as guide targets): measure each stage, pre-warm/pool connections, sentence-level TTS instead of waiting for full reply.
- Tools with contracts + idempotency (booking creation guarded by DB unique constraint — no double-booking even if the model retries).
- Provider failover (STT/LLM/TTS), degraded mode script, human escalation with conversation summary.
- Transcript storage, audit, evals on recorded calls (task success, latency, hallucination checks), cost per call tracking.
- Cascaded pipeline vs speech-to-speech model: control/tools/observability vs latency/naturalness trade-off.

## Drill: RAG / AI agent system

> 🇧🇩 সহজ বাংলায়: সহজ থেকে জটিলের সিঁড়ি: prompt, structured output, RAG, tool/workflow, agent, fine-tune। প্রতিটা ধাপে ওঠার যুক্তি।

Simplest-first ladder: prompt → structured output → RAG → tools/workflow → agent → fine-tune. Justify each step up.

- [ ] Ingestion: chunking strategy, embeddings, metadata (tenant/ACL), re-index on change, freshness
- [ ] Retrieval: hybrid BM25 + vector, reranking, ACL/tenant filtering **before** generation, citations
- [ ] Generation: structured output, guardrails, prompt-injection defence (untrusted content is data, not instructions)
- [ ] Agents: tool contracts, approval gates for destructive actions, human handoff, step/cost limits
- [ ] Evals: golden set, retrieval failure vs generation failure separation, offline + online metrics
- [ ] Latency/cost: TTFT, streaming, small/large model routing, prompt/semantic caching, tokens/request and $/month math, fallback models

## Estimation cheat sheet (practice aloud)

> 🇧🇩 সহজ বাংলায়: মোটামুটি হিসাবের তৈরি সংখ্যা: QPS, storage, bandwidth। মুখে বলার অনুশীলন করো, নিখুঁত হওয়া লাগবে না, ধারণা পরিষ্কার হলেই হবে।

- 1M requests/day ≈ 12 QPS avg; peak ≈ 2–5× avg.
- Text row ~1KB → 1M rows ≈ 1GB before indexes.
- Image ~200KB, 1 min audio ~1MB (compressed) — state assumptions.
- Always: avg → peak → read:write → storage/year → bandwidth. Rough and spoken beats precise and silent.

---

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
