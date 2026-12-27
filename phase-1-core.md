# Phase 1 — Core Depth (Days 15–35)

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

Goal: survive stack deep-dives ("why / how it breaks in prod", not definitions) and design a correct schema under time pressure. Deep material: [sql-and-schema.md](sql-and-schema.md), [question-bank.md](question-bank.md).

## Database depth (P0)

> 🇧🇩 সহজ বাংলায়: Index, EXPLAIN, transaction গভীরে। Slow query দেখলে ধাপে ধাপে কারণ বের করা, অনুমান নয়। Schema drill timer দিয়ে।

- [ ] Indexes: B-tree internals, clustered vs non-clustered (MySQL InnoDB vs Postgres heap), composite column order (equality → range/order), covering/INCLUDE, partial, expression (lower(email)), GIN (JSONB/full-text), selectivity, write/storage cost, when an index is ignored, Postgres FKs not auto-indexed
- [ ] Query optimization method: reproduce → EXPLAIN (ANALYZE, BUFFERS) → seq vs index/bitmap scan, estimated vs actual rows → fix → re-measure; pg_stat_statements / slow-query log; PgBouncer pooling
- [ ] Transactions: ACID, isolation levels, dirty/non-repeatable/phantom reads, Postgres Read Committed + MVCC vs MySQL InnoDB Repeatable Read
- [ ] Optimistic (version column) vs pessimistic (SELECT … FOR UPDATE) locking; deadlock prevention (consistent lock order, short transactions, retry)
- [ ] Oversell/stock race; idempotency + unique constraints
- [ ] Schema-design ritual memorized: access patterns → entities → relationships → keys/constraints → indexes → audit/soft-delete → migration path
- [ ] ERP schema drills: RBAC, tenant/company/branch, products/SKU, inventory ledger, orders+items, invoices/payments, double-entry accounting, HR/attendance/payroll, approval workflow, audit log
- [ ] Multi-tenancy: shared schema + tenant_id vs schema-per-tenant vs DB-per-tenant; tenant_id leads indexes; composite FKs; Postgres RLS; tenant from auth token, never body; cross-tenant tests
- [ ] P1: partitioning, read replicas + lag, JSONB vs columns, full-text search, large-table migrations (concurrent index, expand-contract), backup/PITR, MySQL vs Postgres differences

## Backend (P0)

> 🇧🇩 সহজ বাংলায়: Laravel আর Node গভীরে, REST/auth/cache/queue/WebSocket হাতে-কলমে। প্রতিটা সিদ্ধান্তের 'কেন' বলতে পারা।

- [ ] REST: resources, safe/idempotent/cacheable methods, status codes (201/202/204, 400/401/403/404/409/422/429), error format, validation, filter/sort whitelist, offset vs cursor pagination, versioning, idempotency keys, rate limiting (429 + Retry-After), OpenAPI
- [ ] Auth: session cookie vs JWT (short access + refresh rotation/reuse detection, HttpOnly/Secure/SameSite), OAuth2 authorization-code+PKCE, client-credentials, OIDC, hashed API keys, RBAC/ABAC, IDOR/object-level authorization, bcrypt/Argon2id, MFA/password reset
- [ ] Laravel: request lifecycle, container (bind/singleton/scoped), providers register vs boot, middleware, route-model binding, Eloquent relationships, N+1 + eager loading + preventLazyLoading, mass assignment, safe prod migrations, queues (retries/backoff, retry_after > runtime, idempotent jobs, Horizon), cache invalidation, policies/gates, FormRequest, events, testing fakes
- [ ] Node: event loop phases, nextTick vs microtask vs setImmediate/setTimeout(0) prediction, libuv thread pool, CPU-bound blocking + worker threads, cluster/containers, streams/backpressure (5GB CSV drill), buffers, ESM vs CJS, graceful shutdown, memory leaks, p99 debugging
- [ ] PHP 8 types, Composer/autoload, opcache/FPM basics; Python/FastAPI async basics (P1)
- [ ] Caching: cache-aside/read-through/write-through/write-behind, TTL, invalidation, stampede (lock/jitter), Redis structures, Redis as cache/queue/pub-sub/rate-limiter/session, eviction, penetration/avalanche
- [ ] Queues: at-least/at-most/exactly-once (= idempotent consumer), retries + DLQ, ordering, backpressure, outbox pattern, webhooks (signing, retries, idempotency)
- [ ] WebSockets vs SSE vs long polling; presence, rooms, scaling (sticky sessions, Redis adapter), reconnection/backoff, heartbeat
- [ ] Testing: unit/integration/e2e pyramid, fakes, contract tests, tenant-isolation tests, factories/seeders, CI gates
- [ ] P1: GraphQL (N+1/DataLoader) vs REST vs gRPC, presigned uploads, email/SMS, search basics, feature flags

## Frontend (P0)

> 🇧🇩 সহজ বাংলায়: React/Next/TypeScript: state কোথায় থাকবে, SSR/SSG/ISR কোন page-এ, performance মাপা। JS-এর ভিত্তি এখানেও লাগে।

- [ ] TypeScript: interface vs type, generics, discriminated unions, narrowing, utility types, unknown vs any, strict mode, typing API responses, zod runtime validation (types ≠ runtime safety)
- [ ] React: rendering/reconciliation, keys, controlled vs uncontrolled, hooks rules, useEffect deps/cleanup + stale closures, useMemo/useCallback (when *not*), state colocation, context vs server-state (TanStack Query) vs client-state (Zustand/Redux), forms, error boundaries, Suspense, accessibility
- [ ] Next.js: App vs Pages router, Server vs Client Components, SSR/SSG/ISR/streaming, data fetching + cache/revalidation, route handlers/server actions, middleware, metadata/SEO, image/font optimization, auth cookies/CSRF with a Laravel API
- [ ] Vue (P1, if on CV): ref/reactive/computed/watch, Composition vs Options API, Pinia, Nuxt SSR — compare React vs Vue honestly
- [ ] Performance: Core Web Vitals (LCP/INP/CLS), bundle splitting, lazy load, image optimization, CDN/cache headers, virtualized lists, debounced search + AbortController race handling, performance budget in CI
- [ ] Browser: critical rendering path, reflow/repaint, event bubbling/delegation, storage types, CORS, CSP
- [ ] CSS (P1): flex/grid, responsive, Tailwind trade-offs

## DSA patterns (continue)

> 🇧🇩 সহজ বাংলায়: Pattern-এর তালিকা শেষ করা, মিশিয়ে অনুশীলন। কোন problem-এ কোন pattern, সেটা বাছাই করাই আসল দক্ষতা।

- [ ] Linked list fast-slow/reversal, trees BFS/DFS, heap top-K, intervals merge
- [ ] Graphs BFS/DFS/topological/union-find, backtracking, DP 1D/2D basics, greedy, monotonic stack
- [ ] Cumulative ~50–75 problems; redo misses after 3/7/21 days

## DevOps + security

> 🇧🇩 সহজ বাংলায়: Docker, CI/CD, deploy, OWASP-এর ঝুঁকি আর সমাধান। Production-এ চালানোর চিন্তা senior পদের শর্ত।

- [ ] Docker (P0 story): image vs container, layer caching (manifest before source), multi-stage, .dockerignore, non-root, secrets not in image, compose, volumes/networks, tag = git SHA, rollback
- [ ] CI/CD: lint → typecheck → unit → build → scan → staging → approval → prod; canary/blue-green; health checks; DB migration in deploy; queue worker restart; secrets/OIDC; branch protection
- [ ] Linux: processes, permissions, logs, disk/memory triage, ssh, nginx/TLS, systemd
- [ ] Cloud concepts: VM vs container vs serverless, object storage, managed DB/Redis, VPC/security groups, backups, cost — name only what you have used
- [ ] OWASP Top 10:2025 with risk → example → fix, mapped to own stack (parameterized queries, output encoding, CSRF, server-side tenant checks, dependency scanning); CORS vs CSRF; XSS types; SQLi prevention; file-upload safety; secrets; LLM prompt injection awareness

## Exit test

> 🇧🇩 সহজ বাংলায়: ৩০ মিনিটে ERP schema, slow query live ঠিক করা, rate limiter আর autocomplete বানিয়ে বোঝানো। প্রমাণ ছাড়া টিক নয়।

- [ ] ERP schema designed in 30 min with indexes + constraints, defended aloud
- [ ] Slow query debugged live with EXPLAIN, fix verified by re-measure
- [ ] Rate limiter + autocomplete + queue/idempotency demo built and explainable
- [ ] 2 mocks/week running; mistake notebook reviewed weekly

---

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
