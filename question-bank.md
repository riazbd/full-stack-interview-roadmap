# Question Bank

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

**Contents:** [SQL / database](#sql--database) · [Backend — Laravel / Node / APIs](#backend--laravel--node--apis) · [Frontend — JS/TS/React/Next](#frontend--jstsreactnext) · [CS / DSA / OOP](#cs--dsa--oop) · [System design](#system-design) · [DevOps / security](#devops--security) · [Behavioral / HR](#behavioral--hr) · [AI-assisted workflow (2025–26 rounds)](#ai-assisted-workflow-202526-rounds)

Most-asked questions per topic (December 2026 sources; no company publishes its full rubric).

**Universal strong-answer shape:** direct answer (1 sentence) → how it works → trade-off/failure mode → example from own project with a number → what you'd do differently.
**Weak:** definition only, buzzwords, "we" with no personal action, no numbers, absolute claims.

Practice rule: answer aloud, timed, then check against the strong shape. Every miss → mistake notebook + Anki card.

## SQL / database

> 🇧🇩 সহজ বাংলায়: JOIN, GROUP BY, window function না দেখে লেখা, index আর isolation মুখে বোঝানো। উত্তরের আগে বলো কোন database: PostgreSQL না MySQL।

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

> 🇧🇩 সহজ বাংলায়: Lifecycle, container, Eloquent, event loop, REST, auth। 'কেন এই সিদ্ধান্ত' জাতীয় follow-up-এর জন্য তৈরি থাকো।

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

> 🇧🇩 সহজ বাংলায়: JS output prediction, hooks, state কোথায় থাকবে, SSR/SSG/ISR বাছাই। কোড লিখে দেখানোর প্রশ্নও আছে।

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

> 🇧🇩 সহজ বাংলায়: Big-O, pattern বাছাই, SOLID, OS/networking-এর ভিত্তি। MCQ gate-এর প্রশ্ন এখান থেকে আসে।

- [ ] Two Sum → hashing; longest substring → sliding window; merge intervals
- [ ] Course schedule → topological sort; number of islands → BFS/DFS; coin change → DP
- [ ] LRU cache design
- [ ] SOLID each + violation example (Square/Rectangle LSP); composition vs inheritance
- [ ] Hash map internals (collisions, resizing); TCP vs UDP; process vs thread

## System design

> 🇧🇩 সহজ বাংলায়: চেনা design প্রশ্নগুলো। আগে requirement আর হিসাব, তারপর সহজ design, তারপর দুটো জায়গায় গভীরে।

- [ ] URL shortener / notification system / chat / rate limiter
- [ ] Multi-tenant ERP/SaaS
- [ ] AI voice receptionist (real-time)
- [ ] RAG over company docs / support agent

Strong: clarifies, quantifies, simple first, deep-dives the chosen bottleneck, failure + cost. Weak: jumps to Kafka/microservices/sharding, no numbers, laundry list. Framework: [system-design.md](system-design.md).

## DevOps / security

> 🇧🇩 সহজ বাংলায়: Docker, CI/CD, monitoring, OWASP। Production ভাঙলে প্রথম ১৫ মিনিটে কী করবে, সেটা বলতে পারা।

- [ ] Walk your Dockerfile; layer caching; multi-stage; secrets
- [ ] CI pipeline design; zero-downtime deploy + rollback; DB migration in deploy
- [ ] OWASP top 3 with concrete fixes; IDOR example
- [ ] XSS vs CSRF; SQL injection prevention; CORS vs CSRF distinction

## Behavioral / HR

> 🇧🇩 সহজ বাংলায়: নিজের পরিচয়, ব্যর্থতা, দ্বন্দ্ব, salary। STAR কাঠামোতে, প্রতিটা ৩ মিনিটের নিচে।

- [ ] Tell me about yourself (90s: present → past proof → why this role)
- [ ] Hardest project; failure/mistake; disagreement with manager/client
- [ ] Tight deadline; mentoring; ambiguity you drove
- [ ] Why leaving; why us; salary expectation; notice period
- [ ] Questions for us (always have 3 tailored ones)

Strong: STAR, metrics, reflection. Weak: team-only story, blame, no result. See [topics/behavioral-hr.md](topics/behavioral-hr.md).

## AI-assisted workflow (2025–26 rounds)

> 🇧🇩 সহজ বাংলায়: কাজে AI কীভাবে ব্যবহার করো, কোথায় বিশ্বাস করো না, AI-এর কোড কীভাবে যাচাই করো। Round অনুযায়ী AI-এর নিয়ম আগে জেনে নাও।

- [ ] How do you use AI coding tools at work? (frame → decompose → test → own)
- [ ] Where do you *not* trust AI? (auth, money, migrations, secrets/PII)
- [ ] How do you catch AI mistakes? (tests, review, small diffs)
- [ ] Policy check: ask the recruiter per round; assume AI banned unless explicitly allowed

---

**Nav:** [README](README.md) · [Glossary 🇧🇩](glossary-bangla.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
