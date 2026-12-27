# Question Bank

Most-asked questions per topic (consensus across sources, December 2026 — no company publishes its full rubric).

**Universal strong-answer shape:** direct answer (1 sentence) → how it works → trade-off/failure mode → example from own project with a number → what you'd do differently.
**Weak:** definition only, buzzwords, "we" with no personal action, no numbers, absolute claims.

Practice rule: answer aloud, timed, then check against the strong shape. Every miss → mistake notebook + Anki card.

## SQL / database

- [ ] Types of joins; write a LEFT JOIN anti-join
- [ ] WHERE vs HAVING; query execution order
- [ ] 2nd/nth highest salary (window + DENSE_RANK)
- [ ] Duplicates detection; dedupe latest row per group
- [ ] Employees earning more than their manager (self-join)
- [ ] Running total; latest order per customer; sales by month/branch
- [ ] Normalization; when to denormalize
- [ ] Clustered vs non-clustered index; composite index column order
- [ ] Slow query debug with EXPLAIN — walk the method
- [ ] ACID + isolation levels; dirty/non-repeatable/phantom reads
- [ ] Deadlock prevention; oversell prevention (atomic UPDATE … WHERE stock>=n / FOR UPDATE / version column)
- [ ] Design schema: ERP inventory / multi-tenant SaaS / booking system

Strong: writes the query, discusses NULL/row multiplication, index + plan, concurrency. Weak: recites join names, can't write GROUP BY + window, "add index" for every slow query.

## Backend — Laravel / Node / APIs

- [ ] N+1: detect + fix (eager loading, preventLazyLoading)
- [ ] Queued job runs twice — why, and how to make it safe (retry_after, idempotency)
- [ ] Overselling stock under concurrency
- [ ] Service container / dependency injection; middleware vs policy
- [ ] Where does business logic live in your Laravel app?
- [ ] JWT vs session; revocation problem; refresh rotation + reuse detection
- [ ] OAuth2 flows (authorization-code+PKCE, client-credentials); OIDC
- [ ] Idempotent POST (payments/orders); cursor vs offset pagination
- [ ] Rate limiter design with Redis (token bucket / sliding window)
- [ ] Node event-loop output prediction (nextTick/microtask/setImmediate/setTimeout)
- [ ] Blocking CPU work in Node; worker threads vs cluster
- [ ] Streams: import a 5GB CSV without OOM (backpressure, pipeline)
- [ ] Cache invalidation strategies; stampede protection
- [ ] WebSocket scaling (sticky sessions, Redis adapter, presence)

Strong: failure modes + production story. Weak: framework feature list.

## Frontend — JS/TS/React/Next

- [ ] Closure loop output (var vs let); event-loop order 1,4,3,2; `this` binding cases
- [ ] Implement debounce (and throttle)
- [ ] React re-render causes; keys; useEffect stale closure; when useMemo/useCallback hurt
- [ ] Server-state vs client-state; context vs TanStack Query vs Zustand/Redux
- [ ] Server vs Client Components; where the client boundary goes
- [ ] SSR vs SSG vs ISR — choose for a given page and defend
- [ ] Hydration mismatch causes/fixes
- [ ] Autocomplete race conditions (AbortController, request sequencing)
- [ ] LCP diagnosis walkthrough; bundle size reduction
- [ ] TS generics + utility types; unknown vs any; runtime validation

Strong: mechanism + performance/accessibility + library-vs-handroll judgment. Weak: "Virtual DOM is fast" only.

## CS / DSA / OOP

- [ ] Two Sum → hashing; longest substring → sliding window; merge intervals
- [ ] Course schedule → topological sort; number of islands → BFS/DFS; coin change → DP
- [ ] LRU cache design
- [ ] SOLID each + violation example (Square/Rectangle LSP); composition vs inheritance
- [ ] Hash map internals (collisions, resizing); TCP vs UDP; process vs thread

## System design

- [ ] URL shortener / notification system / chat / rate limiter
- [ ] Multi-tenant ERP/SaaS
- [ ] AI voice receptionist (real-time)
- [ ] RAG over company docs / support agent

Strong: clarifies, quantifies, simple first, deep-dives the chosen bottleneck, failure + cost. Weak: jumps to Kafka/microservices/sharding, no numbers, laundry list. Framework: [system-design.md](system-design.md).

## DevOps / security

- [ ] Walk your Dockerfile; layer caching; multi-stage; secrets
- [ ] CI pipeline design; zero-downtime deploy + rollback; DB migration in deploy
- [ ] OWASP top 3 with concrete fixes; IDOR example
- [ ] XSS vs CSRF; SQL injection prevention; CORS vs CSRF distinction

## Behavioral / HR

- [ ] Tell me about yourself (90s: present → past proof → why this role)
- [ ] Hardest project; failure/mistake; disagreement with manager/client
- [ ] Tight deadline; mentoring; ambiguity you drove
- [ ] Why leaving; why us; salary expectation; notice period
- [ ] Questions for us (always have 3 tailored ones)

Strong: STAR, metrics, reflection. Weak: team-only story, blame, no result. See [behavioral-and-salary.md](behavioral-and-salary.md).

## AI-assisted workflow (2025–26 rounds)

- [ ] How do you use AI coding tools at work? (frame → decompose → test → own)
- [ ] Where do you *not* trust AI? (auth, money, migrations, secrets/PII)
- [ ] How do you catch AI mistakes? (tests, review, small diffs)
- [ ] Policy check: ask the recruiter per round; assume AI banned unless explicitly allowed
