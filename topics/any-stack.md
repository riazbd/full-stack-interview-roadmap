# Any Stack Masterclass: Any Question, Any Interview, Breakable

⬅ [README](../README.md) · [Visual poster](../visuals/any-stack.md) · [Audio script](../audio/scripts/any-stack.md) · [Glossary](../glossary-bangla.md) · [Laravel/PHP](laravel-php.md) · [Node/TypeScript](node-typescript.md) · [React/Next.js](react-nextjs.md) · [SQL](sql.md)

**Contents**

- [The one mental model: stacks are dialects, concepts are the language](#the-one-mental-model-stacks-are-dialects-concepts-are-the-language)
- [Coverage checklist: no stack has a gap](#coverage-checklist-no-stack-has-a-gap)
- [Part 1: Backend frameworks: one request, six names](#part-1-backend-frameworks-one-request-six-names)
- [Part 2: Languages: typing, concurrency, memory, ecosystem](#part-2-languages-typing-concurrency-memory-ecosystem)
- [Part 3: Frontend: React, Vue, Angular, Svelte](#part-3-frontend-react-vue-angular-svelte)
- [Part 4: Data: MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch](#part-4-data-mysql-postgresql-mongodb-redis-elasticsearch)
- [Part 5: Mobile: Flutter, React Native, native concepts](#part-5-mobile-flutter-react-native-native-concepts)
- [Part 6: APIs and realtime: REST, GraphQL, gRPC, WebSocket](#part-6-apis-and-realtime-rest-graphql-grpc-websocket)
- [Part 7: Messaging: Kafka and RabbitMQ](#part-7-messaging-kafka-and-rabbitmq)
- [Part 8: Cloud and containers: Docker, Kubernetes, AWS, GCP, Azure](#part-8-cloud-and-containers-docker-kubernetes-aws-gcp-azure)
- [Part 9: WordPress and CMS, if asked](#part-9-wordpress-and-cms-if-asked)
- [Part 10: Transferable fundamentals that never change](#part-10-transferable-fundamentals-that-never-change)
- [Part 11: "I don't know X": the survival framework](#part-11-i-dont-know-x-the-survival-framework)
- [Part 12: Comparison matrices: when each wins, honestly](#part-12-comparison-matrices-when-each-wins-honestly)
- [Part 13: Interview Q&A (48 questions)](#part-13-interview-qa-48-questions)
- [Part 14: Drills](#part-14-drills)
- [Exit checklist: any stack](#exit-checklist-any-stack)

> 👁️ **Look first, read second:** [visual poster](../visuals/any-stack.md) · 🏠 Memory palace room: **The Translation Hall**: every door has a different nameplate (Laravel, Django, Spring, Nest), but inside every room the same furniture sits in the same place: route, guard, controller, model, queue, cache, test.

```mermaid
flowchart LR
    A["Unknown name<br/>heard in interview"] --> B["Which layer?<br/>route / data / queue / UI"]
    B --> C["Equivalent in my stack<br/>Laravel / Node / React / Postgres"]
    C --> D["Concept + trade-off<br/>+ one concrete example"]
    D --> E["Honest limit +<br/>1-week learning plan"]
```

> **Who this is for:** Riaz's home stack is Laravel/PHP, Node/TypeScript, React/Next.js, PostgreSQL/MySQL. This file exists so an interviewer naming Django, Spring Boot, Go, Vue, Kafka, Kubernetes, or WordPress cannot end the conversation. You do not need production years in each. You need: the concept, its name in that stack, its equivalent in yours, one trade-off, one failure mode, and an honest learning plan.
> **How to use:** For each part, cover the right column of each matrix and say the equivalent aloud. Then do Part 13 timed: 90 seconds per answer. A stack you can map in 90 seconds is a stack you can survive.
> **Honesty rule for the whole file:** mapping is not pretending. "In Laravel this is X; I understand the concept and would verify the Django-specific defaults in the docs" is a senior answer. "Yes, I have used Django for 3 years" when you have not, is a firing offence discovered in week one.

## The one mental model: stacks are dialects, concepts are the language

> 🇧🇩 **সহজ বাংলায়:** Stack মানে একটা ভাষার আঞ্চলিক উচ্চারণের মতো। Laravel-এ যাকে middleware বলেন, Django-তে প্রায় একই জিনিসের নামও middleware, Spring-এ filter/interceptor। নাম বদলায়, কাজ বদলায় না: request আসে, যাচাই হয়, controller-এ যায়, database থেকে data আসে, উত্তর ফেরত যায়। এই একটা ছবি মাথায় থাকলে অচেনা stack দেখে ভয় লাগে না, শুধু নামগুলো মিলিয়ে নিতে হয়।

Every web stack ever shipped does the same 9 jobs:

1. **Accept** a request (HTTP server, socket, event loop, thread pool, process pool).
2. **Route** it: URL + method → handler.
3. **Guard** it: middleware/filters/interceptors: auth, rate limit, CORS, logging, validation.
4. **Handle** it: controller/handler/view function: thin; business logic in a service layer.
5. **Validate** input at the boundary; never trust the client.
6. **Persist**: ORM/query builder/raw SQL → database; migrations version the schema.
7. **Defer** slow work: queue + worker (email, PDF, webhook retry) with retries and a dead-letter path.
8. **Cache** hot reads: Redis/in-memory, with an invalidation story.
9. **Prove** it: tests (unit/integration/e2e), logs, metrics, health checks, deploy pipeline.

If an interviewer names a tool you have never seen, ask yourself one question: *which of the 9 jobs is this?* A name you can place is a name you can discuss. Example: "Celery" → job 7, defer → Laravel Queues/Horizon, BullMQ in Node. "Alembic" → job 6, migrations → Laravel migrations, Prisma Migrate. "Pinia" → frontend state → Redux/Zustand/Context. You have just converted trivia into engineering.

**The 4-sentence answer shape for any unknown stack** (memorise this; Part 11 expands it):

1. Concept: "That is the queue layer: deferring slow work with retries."
2. Equivalent: "In Laravel I use queues with Horizon; in Node, BullMQ on Redis."
3. Trade-off/failure: "The hard parts are idempotency and poison jobs, so I design handlers to be safely re-runnable and park failures in a dead-letter queue."
4. Honest limit + plan: "I have not run Celery in production; the broker/ack semantics I would verify first, and I can be productive in it within a week because the model transfers."

**Interview line:** "Stacks differ in names and defaults; the underlying jobs: routing, guarding, persistence, queues, caching, testing: are the same, and I map any new stack onto those jobs first." (বাংলা মানে: নাম আর default বদলায়, কিন্তু মূল কাজগুলো একই; নতুন stack এলে আগে এই কাজগুলোর সাথে মিলিয়ে নিই।)

**Trap:** Claiming every stack is "basically the same" and stopping there. The differences that matter are defaults and failure modes: Django's ORM will happily N+1 unless you `select_related`; PHP's shared-nothing request model makes in-memory state unsafe across requests while Node's single process makes it tempting and dangerous. Name one real difference per stack and you sound senior; name none and you sound like a brochure.

## Coverage checklist: no stack has a gap

> 🇧🇩 **সহজ বাংলায়:** নিচের তালিকাটা প্রমাণ যে কোনো stack বাদ নেই। প্রতিটা সারিতে আছে: ওই stack-এর মূল ধারণা, কোথায় পড়বেন, আর আপনার নিজের stack-এ (Laravel/Node/React/Postgres) তার সমতুল্য জিনিস। Interview-র আগের রাতে এই তালিকা ধরে একবার চোখ বুলালেই বোঝা যাবে কোথায় ফাঁক আছে।

| # | Stack / tool | Core concepts covered | Where in this file | Equivalent in Riaz's stack |
|---|---|---|---|---|
| 1 | PHP / Laravel | request lifecycle, Eloquent, migrations, middleware, queues/Horizon, Sanctum/Passport, Blade, Artisan, service container/DI, PHP-FPM | Parts 1, 2, 13 Q1–Q4 | home stack |
| 2 | Node / Express / NestJS | event loop, non-blocking I/O, Express middleware chain, Nest modules/controllers/providers/DI/guards/pipes/interceptors, Prisma/TypeORM | Parts 1, 2, 13 Q5–Q8 | home stack (Node/TS) |
| 3 | Python / Django / FastAPI | WSGI/ASGI, Django MTV, ORM `select_related/prefetch_related`, migrations, Celery, DRF serializers, FastAPI Pydantic + async, GIL | Parts 1, 2, 13 Q9–Q12 | Laravel ≈ Django; Nest/FastAPI both typed-DI style |
| 4 | Java / Spring Boot | JVM, thread-per-request + virtual threads, Spring DI/IoC, annotations, JPA/Hibernate, Spring Security filter chain, Actuator, Maven/Gradle | Parts 1, 2, 13 Q13–Q15 | Laravel container ≈ Spring IoC; Eloquent ≈ JPA (active record vs data mapper) |
| 5 | C# / .NET / ASP.NET Core | CLR, async/await, middleware pipeline, DI built in, EF Core, LINQ, Kestrel, minimal APIs vs controllers | Parts 1, 2, 13 Q16–Q17 | NestJS design borrows heavily from ASP.NET Core |
| 6 | Go | goroutines, channels, `net/http`, no framework needed, interfaces implicit, static binary, `context` cancellation, GORM/sqlc | Parts 1, 2, 13 Q18–Q19 | Node concurrency alternative; queues/workers in Go ≈ Laravel queue workers |
| 7 | Ruby / Rails | convention over configuration, ActiveRecord, migrations, Sidekiq, Hotwire/Turbo, RSpec, MRI GVL | Parts 1, 2, 13 Q20 | Laravel was inspired by Rails; Eloquent ≈ ActiveRecord |
| 8 | Rust basics | ownership/borrowing, no GC, compile-time memory safety, Cargo, Axum/Actix, fearless concurrency, steep learning curve | Parts 2, 13 Q21 | no direct equivalent; concept = C++ safety without manual free |
| 9 | React / Next.js | components, hooks, state lifting, server/client components, SSR/SSG/ISR, routing, data fetching, hydration | Parts 3, 13 Q22–Q24 | home stack |
| 10 | Vue / Nuxt | reactivity (Proxy-based), SFC, Composition API, Pinia, Nuxt SSR/file routing, `v-model` | Parts 3, 13 Q25 | React state ≈ Vue refs; Pinia ≈ Zustand/Redux |
| 11 | Angular | modules/standalone components, RxJS observables, DI, decorators, TypeScript-first, zone/change detection, signals | Parts 3, 13 Q26 | NestJS is "Angular for backend"; DI + decorators transfer |
| 12 | Svelte / SvelteKit | compile-time reactivity, no virtual DOM, runes, stores, SvelteKit routing/SSR | Parts 3, 13 Q27 | React component model, compiler does the diffing work |
| 13 | Flutter | Dart, widget tree, state (Provider/Riverpod/Bloc), single codebase iOS+Android, hot reload, platform channels | Parts 5, 13 Q28 | React component tree ≈ widget tree |
| 14 | React Native | JS/TS + native views, bridge/new architecture (Fabric/TurboModules), Expo, OTA updates, native modules | Parts 5, 13 Q29 | React skills transfer directly |
| 15 | MySQL | InnoDB, B-tree indexes, replication, isolation defaults (REPEATABLE READ), `EXPLAIN`, utf8mb4 | Parts 4, 13 Q30 | home stack (with Postgres) |
| 16 | PostgreSQL | MVCC, JSONB, partial/expression indexes, `EXPLAIN ANALYZE`, CTEs/window functions, extensions, READ COMMITTED default | Parts 4, 13 Q31 | home stack |
| 17 | MongoDB | documents, embedding vs referencing, aggregation pipeline, indexes, replica sets, transactions (multi-doc, with cost), schema-on-read | Parts 4, 13 Q32 | Postgres JSONB covers many Mongo cases; say so with trade-offs |
| 18 | Redis | data structures, cache-aside, TTL, pub/sub, streams, locks (Redlock caveats), persistence RDB/AOF, eviction policies | Parts 4, 13 Q33 | Laravel cache/queue backend; BullMQ broker |
| 19 | Elasticsearch | inverted index, analyzers/tokenizers, relevance scoring (BM25), shards/replicas, near-real-time refresh, aggregations | Parts 4, 13 Q34 | Postgres `tsvector`/trigram for small search; ES when relevance/scale demands |
| 20 | Kafka | topics/partitions/offsets, consumer groups, ordering per partition, retention/replay, exactly-once limits, schema registry | Parts 7, 13 Q35 | Laravel events/queues for simple cases; Kafka = durable log |
| 21 | RabbitMQ | exchanges/queues/bindings, routing keys, ack/nack, dead-letter exchange, prefetch, publisher confirms | Parts 7, 13 Q36 | Laravel queue on Redis ≈ simple case; Rabbit = routing + acks |
| 22 | Docker | image/layer/cache, Dockerfile multi-stage, compose, volumes, networks, registry, non-root, `.dockerignore` | Parts 8, 13 Q37 | same everywhere; deploy Laravel/Node the same way |
| 23 | Kubernetes | pod/deployment/service/ingress, probes, requests/limits, HPA, configmaps/secrets, rolling updates, when NOT to use it | Parts 8, 13 Q38 | a VPS + compose is the honest small-scale equivalent |
| 24 | AWS basics | EC2, S3, RDS, Lambda, ALB, IAM, VPC, CloudFront, SQS, region/AZ | Parts 8, 13 Q39 | concepts map 1:1 to GCP/Azure rows below |
| 25 | GCP basics | Compute Engine, Cloud Storage, Cloud SQL, Cloud Functions/Run, IAM, VPC, Pub/Sub | Parts 8, 13 Q39 | S3≈Cloud Storage, Lambda≈Cloud Functions, SQS≈Pub/Sub |
| 26 | Azure basics | VMs/App Service, Blob Storage, Azure SQL, Functions, Entra ID (AAD), VNet, Service Bus | Parts 8, 13 Q39 | same concepts, Microsoft names; .NET shops live here |
| 27 | GraphQL | schema/types, queries/mutations/subscriptions, resolvers, N+1 + DataLoader, over/under-fetching, persisted queries, auth at field level | Parts 6, 13 Q40 | REST resources ≈ GraphQL types; Eloquent eager loading ≈ DataLoader batching |
| 28 | gRPC | Protobuf contracts, HTTP/2, streaming (4 kinds), codegen, deadlines, status codes, internal-service fit | Parts 6, 13 Q41 | REST/JSON for public APIs; gRPC for service-to-service |
| 29 | WebSocket | full-duplex, handshake upgrade, rooms/channels, heartbeat, scaling with Redis adapter, SSE/long-polling alternatives | Parts 6, 13 Q42 | Laravel Reverb/Pusher, Socket.io in Node |
| 30 | WordPress / CMS | hooks (actions/filters), themes/plugins, post types, WP-Query, caching layers, security surface, headless WP, when to refuse it | Parts 9, 13 Q43 | Laravel + Filament/Nova admin ≈ custom CMS; WP wins on content-team speed |
| 31 | Transferable fundamentals | HTTP, SQL, OOP, DSA, system design, security (OWASP), testing pyramid, Git, Linux, debugging method | Part 10, Q44–Q48 | identical in every stack; this is the real product |

**Interview line:** "I keep a coverage map: for each stack I can name its routing, ORM, auth, queue, cache, and testing story, and the equivalent in Laravel or Node." (বাংলা মানে: প্রতিটা stack-এর routing, ORM, auth, queue, cache, testing: আর আমার stack-এ তার সমতুল্য: আমি বলতে পারি।)

**Trap:** Reading this table and claiming "I know all of these." The table proves coverage of *concepts and mappings*, not production years. Say exactly that; interviewers respect the distinction because they will test it in the next question.

---

## Part 1: Backend frameworks: one request, six names

> 🇧🇩 **সহজ বাংলায়:** Laravel, Django, Spring Boot, NestJS, Rails, ASP.NET Core: ছয়টা framework, কিন্তু request-এর যাত্রা একটাই। Route মিললো, middleware যাচাই করলো, controller কাজ করলো, ORM database থেকে data আনলো, উত্তর গেল। নিচের matrix-এ প্রতিটা ধাপের নাম পাশাপাশি দেওয়া আছে। একটা column মুখস্থ থাকলে বাকিগুলো শুধু নাম বদলানো।

### The master mapping matrix (memorise this one table)

| Job | Laravel (PHP) | Django (Python) | Spring Boot (Java) | NestJS (Node/TS) | Rails (Ruby) | ASP.NET Core (C#) |
|---|---|---|---|---|---|---|
| Routing | `routes/web.php`, `Route::get` | `urls.py`, `path()` | `@GetMapping` annotations | `@Get()` decorators | `config/routes.rb`, `resources` | attribute routing `[HttpGet]`, minimal APIs |
| Handler | Controller method | View function / class-based view | `@RestController` method | Controller method | Controller action | Controller action / endpoint |
| Middleware | Middleware classes, kernel groups | Middleware (`MIDDLEWARE` list) | Filters + interceptors, Security filter chain | Middleware, guards, interceptors, pipes | Rack middleware, `before_action` | Middleware pipeline `app.Use...` |
| ORM | Eloquent (Active Record) | Django ORM (Active Record-ish) | JPA/Hibernate (Data Mapper) | Prisma / TypeORM (Data Mapper-ish) | ActiveRecord | EF Core (Data Mapper, DbContext) |
| Migrations | `php artisan migrate` | `makemigrations` + `migrate` | Flyway / Liquibase (not JPA auto in prod) | Prisma Migrate / TypeORM migrations | `rails db:migrate` | EF Core migrations |
| Validation | Form Requests, validator rules | Forms / DRF serializers | Bean Validation `@Valid` | DTOs + class-validator pipes | Model validations, strong params | Data annotations / FluentValidation |
| Auth | Sanctum (SPA/token), Passport (OAuth2), Fortify + starter kits (React/Vue/Svelte/Livewire; Breeze and Jetstream no longer get updates) | `django.contrib.auth`, DRF token/JWT (SimpleJWT) | Spring Security, OAuth2 resource server | Passport strategies + JWT guards | Devise, `has_secure_password` | Identity, JWT bearer, policy authz |
| Queue / jobs | Queues + Horizon (Redis) | Celery + Redis/RabbitMQ | Spring AMQP/Kafka, `@Async`, Quartz | BullMQ | Sidekiq (Redis) | Hangfire, hosted services, Azure Service Bus |
| Cache | Cache facade (Redis/file) | Cache framework (Redis) | Spring Cache (`@Cacheable`) | cache-manager (Redis) | Rails.cache (Redis/Memcached) | IMemoryCache / IDistributedCache |
| DI container | Service container, bindings | No container; settings + imports (explicit) | IoC container, `@Autowired`/constructor injection | DI container, providers | No container; convention + gems | Built-in DI, `IServiceCollection` |
| Templating | Blade | Django templates / Jinja2 | Thymeleaf (often API-only) | Usually API; Handlebars/EJS optional | ERB / Hotwire | Razor |
| CLI / scaffolding | Artisan (`make:model`) | `manage.py` (`startapp`) | Spring Initializr, Maven/Gradle | Nest CLI (`nest g resource`) | `rails generate` | `dotnet new`, EF CLI |
| Testing | PHPUnit / Pest, feature tests | `TestCase`, pytest-django | JUnit + MockMvc, Testcontainers | Jest, supertest e2e | RSpec / Minitest | xUnit, WebApplicationFactory |
| Admin out of box | Filament / Nova (add-on) | **Django admin built in** | Actuator (ops, not CRUD admin) | None built in | ActiveAdmin (gem) | None built in |
| Runtime model | PHP-FPM worker per request, shared-nothing | WSGI sync workers / ASGI async (uvicorn/daphne) | JVM, thread-per-request; virtual threads (Java 21+) | Single process, event loop, non-blocking I/O | Puma threads/processes, GVL | Kestrel, async thread pool |

### What / Why / How / When, per framework

**Laravel (home).** What: batteries-included PHP framework, Active Record ORM, huge ecosystem. Why it wins: fastest path from idea to working business app (ERP, SaaS, admin-heavy CRUD); conventions mean a new dev reads any Laravel codebase. How a request runs: `public/index.php` → HTTP kernel → middleware stack → router → controller → Eloquent → Blade/JSON; each request gets a fresh PHP process state (shared-nothing), so no cross-request memory leaks, but also no in-memory cache between requests: Redis does that job. When NOT: CPU-heavy realtime (10k concurrent sockets) or ML workloads; pair it with Node/Go/Python services instead of forcing it.

**Django.** What: Python's batteries-included framework; "the web framework for perfectionists with deadlines." Why: admin panel free, ORM + migrations mature, security defaults strong (CSRF, XSS escaping, password hashing), Python ecosystem for data/ML next door. How: URLconf → middleware → view → ORM → template; DRF adds serializers/viewsets for APIs. Traps: N+1 unless `select_related` (FK, SQL JOIN) / `prefetch_related` (M2M/reverse, second query); sync WSGI workers block on slow I/O: ASGI + async views or Celery for that. When NOT: hard realtime, or when the team has no Python and the app is plain CRUD Laravel/Rails would ship faster.

**Spring Boot.** What: Java enterprise standard; convention over XML-era Spring configuration. Why: type safety, JVM performance, huge hiring pool in banks/telecom/large enterprises, Spring Security/Data/Cloud depth. How: embedded Tomcat, annotation routing, constructor injection into singleton beans, JPA/Hibernate as Data Mapper (entities are plain objects; EntityManager tracks changes: "dirty checking" flushes updates without explicit save calls, which surprises Active Record developers). Traps: N+1 via lazy loading (`FetchType.LAZY` + open-session-in-view), annotation magic hiding the call graph, startup time/memory vs Go/Node. When NOT: small team shipping CRUD fast; the ceremony cost is real.

**NestJS.** What: opinionated Node framework, Angular-inspired modules/controllers/providers, TypeScript-first. Why: structure for large Node teams where Express becomes spaghetti; DI, guards, pipes, interceptors built in. How: module graph → DI container instantiates providers (singletons by default) → guards (auth) → pipes (validation/transform) → controller → service → Prisma/TypeORM. Trap: singleton providers + mutable state = cross-request data leak, the opposite of PHP's shared-nothing safety; request-scoped providers exist but cost performance. When NOT: tiny API (Express/Fastify is less code) or CPU-bound work (event loop blocks; use worker threads or another language).

**Rails.** What: Ruby framework that invented much of the modern convention-over-configuration playbook Laravel copied. Why: developer happiness, fastest CRUD prototyping, mature gems (Devise, Sidekiq), Hotwire for server-driven interactivity without a SPA. How: routes → controller → ActiveRecord → ERB; `before_action` filters; Sidekiq for jobs. Traps: MRI GVL limits CPU parallelism per process (scale with Puma workers), magic callbacks making save-paths hard to trace. When NOT: team has no Ruby; hiring pool smaller than PHP/JS in most markets including Dhaka.

**ASP.NET Core.** What: Microsoft's cross-platform, high-performance framework; Kestrel server. Why: top-tier throughput in benchmarks, C# + LINQ productivity, first-class async, strong in enterprise/Windows/Azure shops. How: middleware pipeline (`UseRouting`, `UseAuthentication`, `UseAuthorization`: order matters), DI built in, EF Core DbContext as unit-of-work. Traps: async-over-sync deadlocks (`.Result`/`.Wait()`), DbContext is not thread-safe and is scoped per request. When NOT: team and hosting are Linux/PHP-shaped and there is no .NET need; licensing is fine (open source) but ecosystem gravity is Microsoft.

**Interview line:** "Laravel, Django, Rails are Active Record, convention-first; Spring, ASP.NET, Nest are DI-first with Data Mapper ORMs: same request journey, different defaults and failure modes." (বাংলা মানে: প্রথম তিনটা convention-নির্ভর, পরের তিনটা DI-নির্ভর; যাত্রা এক, default আর ভুলের ধরন আলাদা।)

**Trap:** Saying "ORMs are all the same." Active Record (Eloquent/ActiveRecord/Django) puts query + persistence on the model: `user.save()`. Data Mapper (JPA/EF Core/Prisma-ish) separates entity from persistence: a repository/DbContext tracks and flushes. The interview follow-up is always N+1 and transaction boundaries; answer with eager loading names per stack (`with()`, `select_related`, `JOIN FETCH`, `Include()`, `includes`, Prisma `include`).

### The 7 sub-concepts, mapped

| Concept | Laravel | Django | Spring | Nest | Rails | ASP.NET |
|---|---|---|---|---|---|---|
| Eager load (kill N+1) | `Order::with('items')` | `select_related` / `prefetch_related` | `JOIN FETCH`, `@EntityGraph` | Prisma `include`, TypeORM `relations` | `includes(:items)` | `.Include(o => o.Items)` |
| Transaction | `DB::transaction(fn)` | `transaction.atomic()` | `@Transactional` | Prisma `$transaction` | `Model.transaction do` | `BeginTransactionAsync` / SaveChanges unit-of-work |
| Background job retry | `tries`, `backoff`, failed_jobs | Celery `autoretry_for`, `max_retries` | Spring Retry, DLQ | BullMQ `attempts`, exponential backoff | Sidekiq retry + dead set | Hangfire retries, poison queue |
| Rate limiting | `throttle` middleware | DRF throttling / django-ratelimit | Bucket4j / gateway | `@nestjs/throttler` | rack-attack | built-in rate limiter middleware |
| File upload | Storage facade (S3 disk) | `FileField` + django-storages | MultipartFile + S3 SDK | Multer + S3 | Active Storage | IFormFile + Blob storage |
| Scheduled tasks | Scheduler (`schedule:run` cron) | Celery beat | `@Scheduled` | `@nestjs/schedule` cron | whenever / Sidekiq-cron | Hangfire recurring / Quartz |
| WebSocket | Reverb / Pusher | Channels (ASGI) | Spring WebSocket/STOMP | Gateways (socket.io/ws) | Action Cable | SignalR |

> 🇧🇩 **সহজ বাংলায়:** উপরের ছোট matrix-টাই আসল অস্ত্র। Interviewer যেকোনো নাম বলুক, আপনি বলতে পারবেন: "এটা N+1 আটকানোর জিনিস, Laravel-এ `with()`, Django-তে `select_related`।" নামের বদলে কাজটা চিনলেই অর্ধেক উত্তর হয়ে যায়, বাকি অর্ধেক trade-off।

**Interview line:** "For any framework I ask five questions: how does routing work, where does auth live, how does the ORM eager-load, how do jobs retry, and how do migrations roll back." (বাংলা মানে: যেকোনো framework-এ পাঁচটা প্রশ্ন করি: routing, auth, eager loading, job retry, migration rollback।)

---

## Part 2: Languages: typing, concurrency, memory, ecosystem

> 🇧🇩 **সহজ বাংলায়:** Language বদলালে তিনটা জিনিস সত্যিই বদলায়: type কখন ধরা পড়ে (compile time নাকি runtime), একসাথে অনেক কাজ কীভাবে হয় (thread, event loop, goroutine), আর memory কে পরিষ্কার করে (garbage collector নাকি নিজে)। বাকি সব: if, loop, function, class: প্রায় একই। এই তিনটা অক্ষ বুঝলে যেকোনো language নিয়ে সৎভাবে কথা বলা যায়।

### Language matrix

| Language | Typing | Concurrency model | Memory | Runtime / deploy | Ecosystem gravity | Wins when | Watch out |
|---|---|---|---|---|---|---|---|
| PHP 8.x | Dynamic, gradual types, strict_types opt-in | Shared-nothing per request; FPM workers; fibers (8.1) niche | Per-request arena, freed at request end; OPcache for bytecode | FPM + nginx/Apache; cheap shared hosting exists | Laravel, WordPress, Composer | Business web apps, CMS, fast hiring in BD | Long-running daemons awkward; no true threads in standard builds |
| Python 3 | Dynamic, type hints + mypy/pyright optional | GIL: threads don't parallelise CPU; asyncio for I/O; multiprocessing for CPU | GC (refcount + cycle collector) | Interpreted; uvicorn/gunicorn workers; venv/pip/uv | Django/FastAPI, data/ML (pandas, PyTorch) | APIs next to data/ML, scripting, admin-heavy apps | CPU speed 10–50× slower than Go/Java in raw loops; GIL surprises |
| Java | Static, strong, nominal | Thread-per-request; virtual threads (21+) make blocking cheap; mature executors | JVM GC (G1/ZGC), heap tuning is a skill | JVM bytecode; fat jar/container; slower cold start | Spring, Android (legacy), big data, banking | Large enterprise, high throughput, big teams | Verbosity, ceremony; memory footprint |
| Go | Static, structural interfaces, simple generics (1.18+) | Goroutines (KB stacks) + channels; CSP model; `context` cancellation | GC, low-pause, no manual free | Single static binary, fast compile, tiny containers | Cloud infra (Docker, K8s, Terraform in Go), APIs, CLIs | Network services, infra tooling, high concurrency cheap | Error handling verbosity (`if err != nil`), thinner web ecosystem |
| C# | Static, strong, LINQ, async/await first-class | Thread pool + async/await (Task); parallel LINQ | CLR GC, generational | .NET runtime; AOT options; Kestrel | ASP.NET Core, Unity games, enterprise/Azure | Enterprise APIs, games, Windows/Azure shops | Ecosystem gravity toward Microsoft stack |
| Ruby | Dynamic, duck typing, everything is object | GVL like Python's GIL; fibers; processes for CPU | GC | Interpreted; Puma; Bundler/gems | Rails, DevOps legacy (Chef/Puppet), scripting | Fast product prototyping, CRUD SaaS | Raw speed, smaller hiring pool |
| Rust | Static, ownership + borrowing checked at compile time | Fearless concurrency: Send/Sync traits; async via Tokio | **No GC**; ownership frees deterministically; no null (Option), no exceptions (Result) | Native binary, Cargo; slow compile times | Systems, WASM, CLI tools (ripgrep), performance-critical services | When C++ speed + memory safety both required | Steepest learning curve; borrow checker fights; hiring pool small |
| TypeScript/JS | Dynamic JS + static TS layer (erased at runtime) | Single-thread event loop; worker threads for CPU; async/await | V8 GC | Node/Bun/Deno; browser same language | React/Next/Nest, npm: largest package registry | Full-stack one language, realtime I/O, frontend | Runtime type holes (`any`, unchecked JSON), callback/async pitfalls |

### Concepts that transfer, with the honest difference

**Typing.** Static (Java/Go/C#/Rust/TS) catches type errors before deploy and makes refactoring safe in a 200k-line codebase; cost is ceremony and slower prototyping. Dynamic (PHP/Python/Ruby/JS) ships CRUD faster; cost is runtime surprises, paid back with tests and gradual typing (PHP type declarations, Python hints + mypy, Sorbet/RBS in Ruby). Interview answer: "I prefer static at team scale, dynamic for prototypes, and gradual typing in between: Laravel with typed properties and PHPStan is my daily proof."

**Concurrency.** Four models cover everything: (1) process-per-request (PHP-FPM, classic Django/Rails workers): isolation, simple, memory-hungry; (2) thread-per-request (Spring, ASP.NET): shared memory, locks matter, virtual threads/async reduce thread cost; (3) event loop (Node, Python asyncio, Go netpoller under goroutines): one thread, never block it, CPU work goes elsewhere; (4) goroutines/actors (Go channels, Erlang/Elixir processes): cheap concurrency units with message passing. Numbers to say aloud: a Java platform thread stack is ~512KB–1MB, a goroutine starts ~2–8KB, so 100k concurrent connections is routine in Go/Node and a design project in thread-per-request without virtual threads.

**Memory.** GC languages (all above except Rust) trade pause/CPU for safety; Rust trades compile-time strictness for no GC and no data races. PHP's per-request arena is the odd one: leaks die with the request, which is why long-running PHP workers (Octane, queue workers) must be restarted/recycled (`--max-jobs`, `max_requests`): state and leaks accumulate there exactly like Node.

**Ecosystem is a feature.** Choosing a language chooses its libraries, hiring pool, and hosting prices. In Dhaka: PHP/Laravel and JS/React hiring is deep, Java enterprise steady, Python growing with data roles, Go/Rust thin but premium. Saying this out loud, with the caveat that it varies by company, beats benchmark worship.

> 🇧🇩 **সহজ বাংলায়:** "কোন language সবচেয়ে ভালো": এই প্রশ্নের সৎ উত্তর হলো "কোন কাজের জন্য?" হিসাব-ভারী কাজে Python-এর loop ধীর, কিন্তু data library-র জন্য Python-ই রাজা। ১ লাখ concurrent connection-এ Go/Node সহজ, thread-per-request-এ কঠিন। Benchmark না বলে কাজের ধরন অনুযায়ী বললেই senior শোনায়।

**Interview line:** "I compare languages on typing, concurrency model, memory management, and ecosystem: those four decide fit; syntax is a two-week problem." (বাংলা মানে: typing, concurrency, memory, ecosystem: এই চারটাই আসল; syntax দুই সপ্তাহের ব্যাপার।)

**Trap:** "PHP is dead / Java is slow / Python can't scale." Each is falsified by a famous counterexample (Wikipedia/Facebook-era PHP, JVM throughput records, Instagram/YouTube on Python with engineering). Interviewers plant these to see if you repeat internet slogans. Answer with the workload and the trade-off instead.

### FastAPI, Express, and the micro-framework row

Not every backend needs a full framework. FastAPI (Python) and Express/Fastify (Node) and Gin/Echo (Go) and Axum (Rust) share one shape: routing + middleware + validation, bring your own ORM/auth/admin. FastAPI's edge: Pydantic validation + OpenAPI docs generated from type hints, async-native. Express's edge: everyone knows it, middleware for everything; its cost: no structure, every team invents its own. Decision rule: CRUD + admin + auth + jobs → full framework (Laravel/Django/Rails/Spring/Nest). One narrow API, ML model serving, webhook receiver, BFF → micro-framework. 

**Interview line:** "Full framework when I need admin, auth, ORM, and jobs together; micro-framework when the service is narrow and I want explicit control." (বাংলা মানে: admin/auth/ORM/job একসাথে লাগলে full framework, ছোট নির্দিষ্ট service হলে micro-framework।)

---

## Part 3: Frontend: React, Vue, Angular, Svelte

> 🇧🇩 **সহজ বাংলায়:** চারটা frontend framework-এর কাজ একটাই: state বদলালে screen-এর ঠিক জায়গাটা বদলানো। React virtual DOM দিয়ে তুলনা করে, Vue Proxy দিয়ে কে কোন data ব্যবহার করছে তা লক্ষ রাখে, Angular change detection চালায়, Svelte compile time-এই ঠিক করে ফেলে কোনটা বদলাবে। Component, props, state, routing, SSR: ধারণা এক, কৌশল আলাদা।

### Frontend matrix

| Job | React / Next.js | Vue / Nuxt | Angular | Svelte / SvelteKit |
|---|---|---|---|---|
| Component | Function + JSX | Single-file `.vue` (template/script/style), Composition API | Class + decorator + template, standalone components now | `.svelte` file, HTML-first, runes (`$state`) in Svelte 5 |
| Reactivity | Re-render + virtual DOM diff; `useState/useEffect/useMemo`; React Compiler 1.0 memoises automatically | Proxy-based fine-grained tracking; `ref/reactive/computed/watch` | Zone.js change detection; signals now first-class | Compile-time: assignments are reactive; no virtual DOM |
| State (global) | Context, Redux Toolkit, Zustand, TanStack Query for server state | Pinia (official), Vuex legacy | Services + RxJS, NgRx for Redux-style | Stores, runes in modules |
| Routing | Next file routing (App Router), React Router for SPA | Vue Router; Nuxt file routing | Angular Router, lazy modules/routes | SvelteKit file routing |
| SSR / SSG | Next: SSR, SSG, ISR, RSC (React Server Components) | Nuxt: SSR/SSG/hybrid | Angular Universal / SSR in `@angular/ssr` | SvelteKit adapters (Node, static, edge) |
| Forms | Controlled components, React Hook Form + Zod | `v-model` two-way binding, VeeValidate | Template-driven + reactive forms, validators | Bindings `bind:value`, form actions in Kit |
| Data fetching | Server components, TanStack Query, SWR | `useFetch` (Nuxt), TanStack Query Vue | HttpClient + RxJS observables, interceptors | `load` functions, form actions |
| TypeScript | Excellent, community standard | Excellent, first-class | Mandatory, deepest integration | Good, improving |
| Learning curve | Medium; ecosystem choices are the hard part | Gentlest; progressive adoption | Steepest; full framework opinions | Gentle; smallest bundle output |
| Hiring / ecosystem | Largest by far | Large, strong in Asia/EU | Enterprise, banks, gov | Smallest, growing, loved in surveys |
| Bundle / perf note | Runtime + VDOM cost; fine for apps | Runtime smaller than React+router+state combo | Largest baseline; tree-shaking + lazy load essential | No runtime framework shipped; smallest bundles |

### What / Why / How / When

**React/Next (home).** What: library, not framework; Next adds routing/SSR/RSC. Why it wins: ecosystem, hiring, React Native reuse, server components cut client JS. How rendering works: state change → re-render component tree → diff virtual DOM → patch real DOM; keys tell React which list item is which (index-as-key bug: state sticks to position, not item). When NOT: content site with 2 interactive widgets: Astro/static HTML ships less JS; tiny team that wants opinions included: Vue/Nuxt or SvelteKit decide more for you.

**Vue/Nuxt.** What: progressive framework, template-first. Why: gentlest onboarding, `v-model` makes forms short, Pinia is simpler than Redux, Nuxt mirrors Next's feature set. How reactivity works: Proxy wraps state, tracks which component read which property, re-renders only those: no manual memoisation dance. Trap: destructuring `reactive()` loses reactivity (use `toRefs`); mutating props directly. When NOT: hiring React-only market, or React Native shared-code plan.

**Angular.** What: full framework from Google; TypeScript, DI, RxJS, router, forms, HTTP: all included, all opinionated. Why: large enterprise teams get one way to do everything; upgrade path managed by `ng update`. How: components + services injected via DI (exactly NestJS's model: Angular devs learn Nest in days and vice versa); change detection walks the tree, `OnPush` + signals cut that cost. Trap: RxJS subscription leaks (use `async` pipe / `takeUntilDestroyed`), NgModule-era tutorials vs modern standalone. When NOT: small team, marketing site, fast prototype: ceremony tax is real.

**Svelte/SvelteKit.** What: compiler, not runtime framework. Why: smallest bundles, least boilerplate, reactivity is plain assignment. How: compiler analyses which DOM nodes depend on which variables and generates direct update code. Trap: smaller ecosystem/hiring; some React libraries have no Svelte equivalent. When NOT: team must hire 10 frontend devs next quarter in a React market.

**SSR vs SSG vs CSR vs ISR (ask in every frontend interview).** CSR: blank HTML, JS renders: bad first paint/SEO. SSR: server renders per request: fresh, costs server time (TTFB). SSG: build-time HTML: fastest, stale until rebuild. ISR (Next): SSG + background revalidation after N seconds: fresh-enough + fast. Hydration: server HTML + client JS attaching interactivity; hydration mismatch errors come from server/client rendering different output (dates, `Math.random`, window access). Streaming SSR + Suspense: send shell first, stream slow parts. Next.js 16 with Cache Components mixes cached and request-time parts in one page. Numbers: aim LCP < 2.5s, INP < 200ms, CLS < 0.1 (Core Web Vitals thresholds): quote these, they are checkable facts, not vibes.

> 🇧🇩 **সহজ বাংলায়:** SSR মানে server থেকে তৈরি page আসে, SSG মানে আগেই বানিয়ে রাখা, CSR মানে browser নিজে বানায়। দোকানের পণ্যের page-এ SEO লাগবে তাই SSR/SSG, dashboard-এ login-এর পরের page-এ CSR চলবে। কোন page-এ কোনটা: এই সিদ্ধান্তটাই interview-তে শুনতে চায়।

**Interview line:** "React diffs a virtual DOM, Vue tracks dependencies with proxies, Angular runs change detection with signals now, Svelte compiles reactivity away: same component model, different update strategy." (বাংলা মানে: চারটার component ধারণা এক, screen update করার কৌশল আলাদা।)

**Trap:** "Virtual DOM is faster than the real DOM." False as stated: direct DOM updates (Svelte) are faster per update; virtual DOM's win is developer model + batching + cross-platform (React Native). Say that and you pass the follow-up.

---

## Part 4: Data: MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch

> 🇧🇩 **সহজ বাংলায়:** Database বাছাই মানে data-র আকৃতি আর প্রশ্নের ধরন বোঝা। টাকা-পয়সা আর সম্পর্ক (relation) থাকলে SQL, আকৃতি বদলাতে থাকলে document, গতি আর সাময়িক data হলে Redis, লেখা খোঁজা (search) হলে Elasticsearch। একটা দিয়ে সব করতে যাওয়াই ভুল; বেশিরভাগ আসল system-এ ২-৩টা একসাথে থাকে।

### Data matrix

| | MySQL (InnoDB) | PostgreSQL | MongoDB | Redis | Elasticsearch |
|---|---|---|---|---|---|
| Model | Relational tables | Relational + JSONB, arrays, ranges | Documents (BSON), collections | In-memory data structures | Inverted index over JSON docs |
| Transactions | ACID, row locks | ACID, MVCC, serializable (SSI) | Multi-doc ACID since 4.0, with cost | Single-threaded atomic commands; MULTI/EXEC, Lua | No transactions; near-real-time |
| Default isolation | REPEATABLE READ | READ COMMITTED | Snapshot-ish reads via readConcern | Serial command execution | Refresh interval ~1s visibility |
| Indexes | B-tree, fulltext, spatial | B-tree, GIN/GiST/BRIN, partial, expression, trigram | B-tree, compound, text, geospatial, TTL | Hash/sorted-set internal; RediSearch module | Inverted index + doc values for aggregations |
| Scaling story | Read replicas; sharding via Vitess/proxy | Read replicas; partitioning; Citus for sharding | Native sharding + replica sets | Cluster mode, hash slots; Sentinel HA | Shards + replicas, horizontal by design |
| Schema | Strict, migrations | Strict, migrations, constraints rich | Flexible, validation optional (JSON Schema) | None; key naming is schema | Mapping; dynamic mapping can explode fields |
| Killer feature | Ubiquity, cheap hosting, WordPress/Laravel default | Correctness + features: CTEs, window fns, JSONB, extensions | Nested data in one read, horizontal scale | Sub-ms latency, queues/pub-sub/locks in one | Relevance-ranked full-text + aggregations at scale |
| Honest weakness | Fewer advanced features; DDL locking history | Write-heavy tuning, vacuum/bloat care | Joins weak (`$lookup`), no FK integrity, doc size 16MB cap | RAM cost; persistence is not a primary DB story | Operational weight; not a system of record |
| Equivalent in home stack | Laravel default | Laravel/Node first choice | Postgres JSONB covers many cases | Laravel cache/queue/session | Postgres `tsvector`/pg_trgm for small search |

### What / Why / How / When, per store

**PostgreSQL (home).** MVCC: readers don't block writers, each transaction sees a snapshot; dead tuples need VACUUM (autovacuum) or tables bloat. `EXPLAIN ANALYZE` shows real plan + timings; look for Seq Scan on big tables, rows estimate vs actual mismatch (stale stats → `ANALYZE`). JSONB + GIN index gives document flexibility inside ACID. When NOT: simple shared-hosting PHP site where MySQL is what's offered; extreme write scale needing native sharding.

**MySQL.** InnoDB clustered index: primary key is the table; secondary indexes store PK, so fat UUID PKs bloat every index: use bigint auto-increment or ordered UUIDs. Replication is async by default (replica lag: read-your-writes breaks if you read from replica right after write; route that read to primary or wait). `utf8mb4` or emoji break. When NOT: heavy analytical queries, complex constraints, geospatial: Postgres does more.

**MongoDB.** Embed when data is read together and bounded (order + its items snapshot); reference when shared/unbounded (user, product catalogue). Aggregation pipeline = SQL's GROUP BY/JOIN in stages (`$match`, `$group`, `$lookup`). Trap answers: "Mongo is schemaless so no design needed" (schema moves into app code, unversioned); "Mongo is faster" (faster at what access pattern? point reads by `_id`, yes; ad-hoc joins/reports, no). When NOT: money, inventory, anything needing multi-row invariants as the core: or accept transaction cost consciously.

**Redis.** Structures: strings (cache/counters), hashes (objects/sessions), lists (simple queues), sorted sets (leaderboards, delayed jobs), streams (consumer groups, Kafka-lite), pub/sub (fire-and-forget), bitmaps/HyperLogLog (counts). Cache-aside pattern: read cache → miss → read DB → set with TTL; invalidation is the hard part (TTL + explicit delete on write; stampede protection with lock or probabilistic early refresh). Eviction: `allkeys-lru` for cache, `noeviction` for queue data: mixing both in one instance is a classic outage. Persistence RDB snapshots + AOF log; still not your system of record. Distributed lock: `SET key token NX PX` + safe release via Lua comparing token; Redlock debate: for money, prefer DB constraints.

**Elasticsearch.** Inverted index: term → list of documents, with positions; analyzer pipeline tokenizes/normalizes (lowercase, stemming, synonyms) at index and query time: mismatch = zero results. BM25 relevance scoring; shards split index, replicas copy; too many shards = overhead, shard size target tens of GB. Near-real-time: refresh ~1s makes docs searchable; it is not a transaction log. Use for: product search with filters/facets, log analytics. Not for: primary storage, exact-match lookups a B-tree does cheaper. OpenSearch is the AWS fork; concepts identical.

> 🇧🇩 **সহজ বাংলায়:** "কোন database সবচেয়ে ভালো" প্রশ্নে উত্তর দেবেন data দেখে: সম্পর্ক আর টাকার হিসাব থাকলে Postgres/MySQL, আকৃতি বদলালে Mongo, গতি লাগলে Redis, search লাগলে Elasticsearch। আর বলবেন, আসল system-এ Postgres-ই মূল খাতা (system of record), Redis/Elasticsearch তার পাশের সাহায্যকারী: মূল খাতা কখনো cache-এ রাখি না।

**Interview line:** "Postgres or MySQL is my system of record; Redis for cache, queues, and locks; Elasticsearch only when relevance search outgrows Postgres full-text; Mongo when the access pattern is document-shaped and joins are rare." (বাংলা মানে: মূল খাতা SQL-এ, Redis গতির জন্য, search বড় হলে Elasticsearch, document আকৃতির data হলে Mongo।)

**Trap:** "NoSQL scales, SQL doesn't." Instagram/Facebook/Shopify run enormous SQL fleets with sharding/partitioning; Mongo clusters also fall over when shard key is wrong (hot shard). Scale is an access-pattern + operations story, not a logo.

---

## Part 5: Mobile: Flutter, React Native, native concepts

> 🇧🇩 **সহজ বাংলায়:** Mobile app বানানোর তিন রাস্তা: native (Kotlin/Swift, সবচেয়ে শক্তিশালী, দুইবার কাজ), Flutter (Dart, নিজে screen আঁকে), React Native (React দিয়ে আসল native অংশ ব্যবহার করে)। ব্যবসার app-এ সাধারণত cross-platform-ই যথেষ্ট; camera, Bluetooth, ভারী animation লাগলে native-এর দিকে ঝুঁকতে হয়।

| Job | Flutter | React Native | Native (Kotlin/Swift) |
|---|---|---|---|
| Language | Dart | TypeScript/JS (React) | Kotlin (Android), Swift (iOS) |
| UI model | Widget tree; Flutter draws every pixel (Skia/Impeller) | React components → real native views (Fabric renderer) | Jetpack Compose / SwiftUI declarative UI |
| State | Provider, Riverpod, Bloc/Cubit | Redux/Zustand/Context + TanStack Query | ViewModel + StateFlow / ObservableObject |
| Navigation | Navigator, go_router | React Navigation / Expo Router | Navigation Component / SwiftUI NavigationStack |
| Native access | Platform channels, plugins (pub.dev) | TurboModules/native modules, Expo modules | Direct platform APIs, day-one access |
| Updates | Store release (shorebird code-push niche) | OTA JS updates (Expo Updates/CodePush) within store rules | Store release only |
| Performance | Consistent 60/120fps, bigger app size (~15–25MB baseline) | Near-native; JS thread can bottleneck heavy lists | Best; smallest size |
| Hiring reuse | New language for web team | React team reuses skills directly | Separate Android + iOS specialists |

**Concepts every mobile interview checks, any stack:** offline-first (local DB: SQLite/Room/CoreData/Hive; sync queue with conflict policy: last-write-wins vs server-wins vs merge), push notifications (FCM/APNs, token lifecycle), secure storage (Keychain/Keystore, never plain AsyncStorage/SharedPreferences for tokens), app lifecycle (background limits, killed-state restore), store review rules (no executable code download beyond allowed OTA), deep links, crash reporting (Sentry/Crashlytics), versioning/API compatibility (old app versions live for years: API must not break them; force-upgrade gate for security).

**What/Why/How/When.** Flutter wins when: one team, custom UI, both platforms pixel-identical, no React team. React Native wins when: React team exists, OTA fixes matter, native look-and-feel wanted. Native wins when: heavy platform features (AR, Bluetooth LE, background processing, widgets), performance-critical, or the company can fund two teams. Honest cost line: cross-platform is ~70–85% shared code in real business apps, not 100%: platform quirks, store processes, and native modules eat the rest.

**Interview line:** "Flutter draws its own UI from a widget tree; React Native maps React components to native views; native gives full platform access at double cost: I choose by team skills and platform-feature depth." (বাংলা মানে: Flutter নিজে আঁকে, React Native native অংশ ব্যবহার করে, native সবচেয়ে শক্তিশালী কিন্তু দ্বিগুণ খরচ।)

**Trap:** "We can just wrap the website in a WebView." Sometimes true for content apps; false for anything needing offline, push reliability, payments, or store approval quality bars. Name the condition, not the slogan.

---

## Part 6: APIs and realtime: REST, GraphQL, gRPC, WebSocket

> 🇧🇩 **সহজ বাংলায়:** API মানে দুই system-এর মধ্যে কথা বলার নিয়ম। REST resource ধরে ধরে, GraphQL client নিজে ঠিক করে কী কী field লাগবে, gRPC ভিতরের service-দের মধ্যে দ্রুত কথা, WebSocket দুই দিকেই খোলা লাইন। Public API-তে REST, mobile-এর জটিল screen-এ GraphQL, ভিতরের service-এ gRPC, live update-এ WebSocket/SSE।

| | REST | GraphQL | gRPC | WebSocket / SSE |
|---|---|---|---|---|
| Contract | URLs + verbs + status codes; OpenAPI doc | Schema (SDL), typed fields | `.proto` file, codegen both sides | Event names + payload schema (document it) |
| Data shape | Server decides per endpoint | Client asks exact fields | Server defines RPC methods | Server pushes events |
| Transport | HTTP/1.1 or 2, JSON | HTTP POST (usually), JSON | HTTP/2, Protobuf binary | WS upgrade handshake; SSE = plain HTTP stream |
| Caching | HTTP cache, CDN friendly | Hard (POST); persisted queries/CDN tricks | Not HTTP-cacheable | N/A |
| Versioning | `/v1/`, additive changes | Additive fields, deprecate don't remove | Field numbers; never reuse a number | Version events additively |
| Failure modes | Over/under-fetching, endpoint sprawl | N+1 resolvers, query cost abuse, auth per field | Browser support needs grpc-web/proxy | Connection scaling, reconnect storms |
| Wins when | Public APIs, CRUD, caching matters | Mobile/complex nested screens, many clients | Internal microservices, streaming, strict contracts | Chat, live dashboards, notifications (SSE if one-way) |

**GraphQL depth.** Query = read, Mutation = write, Subscription = push (over WebSocket). Resolver per field; naive resolvers N+1 the database: DataLoader batches per tick into one query (same idea as Eloquent `with()`). Security: depth/complexity limits, timeouts, persisted queries in production, authorization checked in resolvers/business layer, never trust client-sent role fields. Trap: "GraphQL replaces REST": file upload, caching, and simple CRUD are still easier in REST; many systems run both.

**gRPC depth.** Four call kinds: unary, server-streaming, client-streaming, bidirectional. Deadlines propagate (`context` in Go, deadline in metadata): a call without deadline hangs forever. Status codes are their own set (NOT_FOUND, UNAVAILABLE, DEADLINE_EXCEEDED...), retry only idempotent calls with backoff. Protobuf field numbers are forever; renaming fields is safe, renumbering breaks wire compatibility.

**WebSocket depth.** Handshake is HTTP Upgrade, then full-duplex frames. Scaling: connections are stateful: sticky sessions or Redis pub/sub adapter so any node can reach any socket (Socket.io Redis adapter, Laravel Reverb scaling, Pusher/Ably as managed escape). Heartbeat ping/pong to detect dead connections; reconnect with exponential backoff + jitter or a deploy causes a reconnect thundering herd. SSE wins when server→client only (notifications, feeds): auto-reconnect built in, plain HTTP, proxy friendly. Long polling is the fallback that always works.

**REST depth (the home turf).** Idempotency: GET/PUT/DELETE idempotent, POST not: payment POSTs need idempotency keys. Status codes with meaning: 201 created, 204 no content, 400 validation, 401 unauthenticated, 403 unauthorised, 404, 409 conflict (version/duplicate), 422 unprocessable (Laravel validation), 429 rate limited + `Retry-After`, 5xx server fault (never leak stack traces). Pagination: cursor/keyset for feeds, offset for admin grids with totals.

**Interview line:** "REST for public and cacheable APIs, GraphQL when clients need varied nested shapes, gRPC between internal services, WebSocket for two-way realtime and SSE for one-way push." (বাংলা মানে: public API-তে REST, জটিল nested data-তে GraphQL, ভিতরের service-এ gRPC, live-এ WebSocket/SSE।)

**Trap:** Choosing GraphQL/gRPC to sound modern for a 5-endpoint CRUD admin. Interviewers probe cost: schema governance, tooling, hiring, debugging (binary Protobuf needs tooling; GraphQL errors hide in 200 responses). Justify by client shape or service count, not fashion.

---

## Part 7: Messaging: Kafka and RabbitMQ

> 🇧🇩 **সহজ বাংলায়:** Queue মানে কাজ লাইনে দাঁড় করানো, যাতে ধীর কাজ request আটকে না রাখে। RabbitMQ হলো ডাকঘর: চিঠি পৌঁছে দিলেই শেষ। Kafka হলো খাতা: সব ঘটনা লিখে রাখে, পরে আবার পড়া যায়। কাজ বণ্টনে RabbitMQ, ঘটনার ইতিহাস আর replay লাগলে Kafka।

| | RabbitMQ | Kafka | Laravel queue / BullMQ (home) |
|---|---|---|---|
| Model | Broker pushes to consumers; message deleted after ack | Append-only log; consumers pull, track offset; retention by time/size | Job list in Redis/DB; worker pops |
| Routing | Exchanges: direct, topic, fanout, headers + bindings | Topic + partition key decides partition | Queue name = routing |
| Ordering | Per queue (single consumer for strict order) | Per partition only: key by entity id | Per queue, best-effort with multiple workers |
| Replay | No (gone after ack; DLX for failures) | Yes: reset offset, reprocess history | No; failed jobs table for manual retry |
| Throughput shape | Tens of thousands msg/s, low latency | Millions msg/s, batching, disk-sequential | Thousands jobs/s typical business load |
| Delivery semantics | At-least-once with acks + publisher confirms | At-least-once default; exactly-once within Kafka transactions, limits at edges | At-least-once; handler must be idempotent |
| Use when | Task queues, RPC-ish, complex routing, per-message ack/DLQ | Event streaming, audit log, multiple independent consumers, replay | App-internal jobs: email, PDF, webhook retry |

**Concepts that decide the interview:** idempotent consumers (same message twice = same result; dedupe by message id / unique constraint), poison messages (fail forever → dead-letter after N tries, alert, don't block the queue), backpressure (prefetch limit in Rabbit; consumer lag metric in Kafka: lag growing = consumers losing), ordering scope (global order is expensive; order per customer/order id is usually the real need), schema evolution (Avro/Protobuf + schema registry for Kafka; JSON + version field for queues), outbox pattern (write DB row + outbox row in one transaction, relay publishes: solves "DB committed but event lost").

**Numbers to say:** Kafka partition = unit of parallelism; consumer group members beyond partition count sit idle. RabbitMQ prefetch 1 = fair dispatch for slow jobs, prefetch 50–250 for fast uniform jobs. Retention 7 days is a common Kafka default; replay beyond that needs compaction or a warehouse sink.

**Interview line:** "RabbitMQ is a smart broker for task routing with per-message acks; Kafka is a durable log for event streams and replay; for app-internal jobs a Redis queue is usually enough until routing or replay demands more." (বাংলা মানে: কাজ বণ্টনে RabbitMQ, ঘটনার খাতা ও replay-তে Kafka, সাধারণ app job-এ Redis queue-ই যথেষ্ট।)

**Trap:** "Exactly-once delivery" as a blanket claim. End-to-end exactly-once across DB + broker + external API does not exist; you get at-least-once + idempotent handling, or transactional outbox/inbox patterns. Saying this plainly is a senior marker.

---

## Part 8: Cloud and containers: Docker, Kubernetes, AWS, GCP, Azure

> 🇧🇩 **সহজ বাংলায়:** Docker মানে app-কে বাক্সে ভরা, যাতে নিজের machine-এ চললে server-এও চলে। Kubernetes মানে অনেক বাক্সের ম্যানেজার: দরকার হলে দারুণ, ছোট app-এ অযথা জটিলতা। AWS/GCP/Azure তিনটাই একই জিনিসের আলাদা নাম: server, storage, database, function, permission। নাম মিলিয়ে নিলেই cloud প্রশ্ন সহজ।

### Docker essentials

Image = layered filesystem + start command; container = running instance; registry stores images; volume persists data; network connects containers by service name. Dockerfile rules that score: multi-stage build (build tools don't ship), pin base image versions, copy dependency manifest first for layer cache (`composer.json`/`package.json` before source), run as non-root, `.dockerignore` secrets and `node_modules/vendor`, one process per container, healthcheck endpoint. Compose for local/dev and small production; secrets via env/secret store, never baked into image layers (anyone with the image reads them).

### Kubernetes essentials (and when to refuse it)

Objects: Pod (smallest unit, 1+ containers), Deployment (desired replicas, rolling update, rollback), Service (stable DNS/load balancing), Ingress (HTTP routing/TLS), ConfigMap/Secret (config), PersistentVolumeClaim (storage), HorizontalPodAutoscaler (scale on CPU/custom metrics). Probes: liveness (restart if dead), readiness (traffic only when ready: wrong readiness = deploy downtime), startup (slow boot grace). Requests/limits: scheduler packs by requests; CPU limit throttles, memory limit OOM-kills. Honest refusal line: "Under ~5 services and one team, a VPS with Docker Compose or a PaaS (Fly/Render/ECS Fargate/Cloud Run) ships faster; Kubernetes pays off with many services, multiple teams, or strict scaling/HA needs: and it is an operations job, not a badge."

### Cloud service mapping (AWS ↔ GCP ↔ Azure)

| Job | AWS | GCP | Azure | Home-stack equivalent |
|---|---|---|---|---|
| Virtual server | EC2 | Compute Engine | Virtual Machines | VPS |
| Managed containers | ECS/Fargate, App Runner | Cloud Run, GKE | Container Apps, AKS | Docker Compose on VPS |
| Kubernetes | EKS | GKE | AKS |: |
| Object storage | S3 | Cloud Storage | Blob Storage | Laravel Storage disk |
| Managed SQL | RDS / Aurora | Cloud SQL / AlloyDB | Azure SQL / Flexible Server | MySQL/Postgres on server |
| Serverless function | Lambda | Cloud Functions | Azure Functions | Queue job / cron script |
| Queue | SQS | Pub/Sub | Service Bus / Storage Queues | Redis queue |
| CDN | CloudFront | Cloud CDN | Azure CDN / Front Door | Cloudflare |
| Load balancer | ALB/NLB | Cloud Load Balancing | Application Gateway / LB | nginx |
| Identity/permissions | IAM | IAM | Entra ID (Azure AD) + RBAC | App roles + server users |
| Network isolation | VPC, subnets, security groups | VPC, firewall rules | VNet, NSGs | Firewall rules |
| DNS | Route 53 | Cloud DNS | Azure DNS | Registrar DNS |
| Secrets | Secrets Manager / SSM | Secret Manager | Key Vault | `.env` (dev only) |
| Monitoring/logs | CloudWatch | Cloud Monitoring/Logging | Azure Monitor | Log files + Sentry |

**Cloud concepts that transfer:** region (geography) vs availability zone (isolated datacentre in region): HA = spread across AZs; IAM least privilege (roles for services, no long-lived keys in code); shared responsibility (cloud secures the building, you secure config/data: public S3 bucket is your fault); cost shape (compute + storage + egress; egress fees punish chatty cross-cloud designs); managed vs self-hosted trade (RDS costs more than EC2 MySQL, buys backups/failover/patching).

**Interview line:** "I map cloud services by job: compute, object storage, managed SQL, queue, IAM, VPC: the names differ across AWS, GCP, and Azure, the architecture decisions do not." (বাংলা মানে: cloud service কাজ দিয়ে মিলাই, নাম আলাদা হলেও সিদ্ধান্ত একই।)

**Trap:** Listing AWS services you have never touched as "experience." Say: "I have deployed on VPS/Docker and used S3-compatible storage; RDS/ALB concepts I know, hands-on AWS console time is limited, and here is how I would set up this app on AWS..." Then actually describe it: ALB → ECS/Fargate or EC2 ASG → RDS Multi-AZ → S3 + CloudFront → SQS for jobs → CloudWatch alarms. A described architecture beats a claimed badge.

---

## Part 9: WordPress and CMS, if asked

> 🇧🇩 **সহজ বাংলায়:** WordPress খারাপ না, ভুল জায়গায় ব্যবহার করলেই সমস্যা। Content site, blog, ছোট ব্যবসার website-এ WordPress দ্রুত আর সস্তা, content team নিজেই চালাতে পারে। কিন্তু জটিল ব্যবসার logic, custom workflow, ভারী transaction থাকলে Laravel/custom app-ই ঠিক। Interview-তে WordPress-কে গালি দেওয়া না, সীমা বুঝিয়ে বলাটাই senior আচরণ।

**Core concepts:** hooks: actions (do something at a point) and filters (modify a value): the plugin API; themes (presentation) vs plugins (behaviour) vs must-use plugins; custom post types + taxonomies + meta fields for structured content; `WP_Query` and the Loop; options/transients API; REST API (`/wp-json`) and headless WordPress (WP as content backend, Next.js frontend); WooCommerce for shops; multisite for networks.

**Performance/security reality:** page cache (plugin/CDN) is mandatory at traffic; object cache (Redis) for logged-in/admin; plugin count is attack surface: update discipline, least-privilege users, disable XML-RPC if unused, WAF/rate-limit login, backups tested by restoring. Database: `wp_posts`/`wp_postmeta` EAV shape means meta-heavy queries get slow: index awareness and query monitor tooling.

**When WordPress wins:** marketing site, blog, NGO/small-business site, content team non-technical, budget small, time short. **When custom (Laravel) wins:** ERP/booking/marketplace logic, complex permissions/workflows, API-first product, performance-critical custom queries. **Headless middle:** WP editorial experience + Next.js frontend performance; cost = two systems to maintain.

**Interview line:** "WordPress for content-led sites where editors need control today; custom Laravel when business logic, workflows, or API performance are the product; headless when both matter and the budget covers two systems." (বাংলা মানে: content site-এ WordPress, জটিল logic-এ custom, দুটোই লাগলে headless।)

**Trap:** Sneering at WordPress in a Dhaka interview where half the client market runs on it. The correct posture: respect the tool, state its limits with numbers (plugin surface, EAV queries, cache needs), offer the migration path when outgrown.

---

## Part 10: Transferable fundamentals that never change

> 🇧🇩 **সহজ বাংলায়:** Stack আসে যায়, এই জিনিসগুলো থাকে: HTTP কীভাবে কাজ করে, SQL-এর join/index/transaction, OOP-এর encapsulation, data structure-এর খরচ, system design-এর trade-off, security-র ফাঁদ, testing, Git, Linux, আর bug খোঁজার পদ্ধতি। Interview-র আসল প্রশ্ন প্রায় সবসময় এগুলোই, শুধু stack-এর নামটা বদলে দেওয়া হয়।

| Fundamental | The non-negotiable core | How it appears in any stack |
|---|---|---|
| HTTP | Methods + idempotency, status codes, headers, cookies vs tokens, CORS, caching (ETag/Cache-Control), TLS, HTTP/2 multiplexing | Same request in Laravel, Django, Spring, browser, mobile |
| SQL | Joins, indexes (B-tree), transactions/isolation, N+1, EXPLAIN, constraints as last defence | Eloquent/ActiveRecord/JPA all generate this SQL; read the generated query |
| OOP / design | Encapsulation, composition over inheritance, SOLID as trade-offs not religion, dependency injection, interfaces at boundaries | Service layer in every framework; DI container or manual wiring |
| DSA | Hash map O(1) lookup, sorting O(n log n), binary search, BFS/DFS, when O(n²) at n=10k means 100M operations | Pagination, dedupe, tree menus, report building in any language |
| System design | Stateless app tier, cache, queue for slow work, read replicas, sharding key choice, CAP as latency/availability trade, back-of-envelope math | URL shortener/feed/booking answers reuse the same blocks |
| Security (OWASP) | Injection (parameterise), XSS (escape), CSRF (token/SameSite), authn vs authz, password hashing (bcrypt/argon2), secrets management, rate limiting | Framework defaults differ; verify each default instead of assuming |
| Testing | Pyramid: many unit, fewer integration, few e2e; test behaviour not implementation; factories/fixtures; CI gate | PHPUnit/Pest, pytest, JUnit, Jest, RSpec, xUnit: same pyramid |
| Git | Branch/PR/review flow, rebase vs merge, bisect for regressions, small commits, no secrets in history | Identical everywhere; `git bisect` finds the breaking commit in log2(n) steps |
| Linux | Processes, signals, file permissions, systemd, logs (`journalctl`, tail), disk/memory/CPU triage (`df`, `free`, `top`, `ss -tlnp`) | Every deploy target under the framework |
| Debugging method | Reproduce → isolate (binary search the change/input) → read the actual error/log → hypothesise → test one variable → fix root cause → add regression test | The method is the skill; stack traces just change costume |

**Debugging method, expanded (say this when asked "how do you debug X you don't know?"):** 1) Reproduce reliably; a bug you cannot reproduce you cannot verify fixing. 2) Read the full error, first cause not last wrapper. 3) Check what changed: deploy, config, data, traffic. 4) Bisect: code (`git bisect`), input (half the payload), system (app vs DB vs network with curl/logs). 5) One hypothesis, one change, measure. 6) Fix + regression test + note in runbook. Numbers: most production incidents are change-related; "what deployed in the last 24h" is question zero.

**Interview line:** "Frameworks change every few years; HTTP, SQL, data structures, security, testing, and a debugging method have paid rent in every stack I have touched." (বাংলা মানে: framework বদলায়, কিন্তু HTTP, SQL, DSA, security, testing আর debugging পদ্ধতি সব stack-এ কাজে লাগে।)

**Trap:** Treating fundamentals as junior topics. Senior interviews are fundamentals with production constraints attached: "left join" becomes "report is slow at 5M rows, walk me through it." Depth in fundamentals is the senior signal.

---

## Part 11: "I don't know X": the survival framework

> 🇧🇩 **সহজ বাংলায়:** "আমি জানি না" বলা দুর্বলতা না, কিন্তু শুধু ওইটুকু বলে থেমে যাওয়া দুর্বলতা। সঠিক ছাঁচ: স্বীকার করুন, সমতুল্য জিনিসটা বলুন, ধারণাটা ব্যাখ্যা করুন, শেখার পরিকল্পনা দিন। মিথ্যা বললে পরের প্রশ্নেই ধরা পড়বেন; এই ছাঁচে বললে interviewer বোঝেন আপনি শিখতে পারবেন, যেটা আসলেই তিনি যাচাই করছেন।

### The 4-step framework (use verbatim structure)

**Step 1: Admit precisely (5 seconds).** Name exactly what you have not done: production use, any use, or deep internals. Vague admission invites probing; precise admission closes it.
- EN: "I have not run Kafka in production. I have used Redis queues with Laravel Horizon and BullMQ in Node."
- বাংলা মানে: আমি production-এ Kafka চালাইনি; Laravel Horizon আর BullMQ দিয়ে queue চালিয়েছি।

**Step 2: Map to your equivalent (20 seconds).** Same job, your stack's name, one mechanism detail.
- EN: "The job is the same: deferring work with retries: but Kafka is a durable log with consumer offsets, so replay and multiple independent consumers come free, which a Redis queue cannot do."
- বাংলা মানে: কাজ একই, কিন্তু Kafka ঘটনা লিখে রাখে বলে replay করা যায়, Redis queue-তে তা যায় না।

**Step 3: Show concept depth (30 seconds).** Trade-off + failure mode + how you would design with it.
- EN: "If we used it here, I would key partitions by order id for per-order ordering, make consumers idempotent with a dedupe table, and alert on consumer lag, because lag is the early warning that consumers are losing."
- বাংলা মানে: order id দিয়ে partition করবো, consumer idempotent রাখবো, lag দেখে alert দেবো।

**Step 4: Learning plan with dates (15 seconds).** Concrete, short, verifiable.
- EN: "My first week: day 1–2, official docs plus a local broker producing/consuming our order events; day 3, rebuild one existing queue job as a Kafka consumer with tests; day 4–5, failure drills: kill a consumer mid-batch, replay from an old offset: then pair with whoever owns it here before touching production config."
- বাংলা মানে: প্রথম সপ্তাহে docs, local setup, একটা আসল job বানানো, failure drill, তারপর অভিজ্ঞ কারো সাথে production।

### The 1-week learning plan template (any stack)

| Day | Do | Output that proves it |
|---|---|---|
| 1 | Official docs: getting started + core concepts; set up local env | Hello-world service running; notes mapping terms to home stack |
| 2 | Build the canonical CRUD slice: route → auth → DB → validation → test | One endpoint end-to-end with a passing test |
| 3 | The stack's sharp edges: ORM eager loading, migrations + rollback, config/env, error handling | N+1 found and fixed; migration rolled back and re-applied |
| 4 | Jobs/queue + cache + scheduled task in that stack | Background job with retry + failure visible somewhere |
| 5 | Deploy it (Docker), logs, health check, one failure drill (kill DB, bad config) | Deployed URL; runbook notes |
| 6–7 | Read the team's codebase with the mapping table; pair on a small real ticket | First reviewed PR, small and safe |

EN script: "Give me a week and I will not be an expert, but I will be productive and safe: docs and a local build first, one end-to-end slice with tests, the failure modes on purpose, then a small real ticket with review." (বাংলা মানে: এক সপ্তাহে expert হবো না, কিন্তু নিরাপদে কাজ শুরু করতে পারবো: এটাই সৎ প্রতিশ্রুতি।)

### Unknown-stack survival scripts

**Script A: trivia you don't know** (e.g. "What does `@Transactional(propagation = REQUIRES_NEW)` do?"):
EN: "I don't know that exact propagation mode. In Laravel I control this with nested `DB::transaction` savepoints. My guess from the name is it suspends the current transaction and starts a fresh one: I would verify in the docs before relying on it, because transaction semantics are exactly where guessing burns you."
বাংলা মানে: ঠিক জানি না, নাম থেকে আন্দাজ বলছি, কিন্তু যাচাই না করে ব্যবহার করবো না।
Why it works: honest, maps, reasons, states verification habit. Never bluff a definition; a wrong confident definition ends interviews.

**Script B: tool you have never heard of:**
EN: "I haven't used that. Which layer does it sit in: is it replacing the queue, the cache, or the ORM? ... Then in my stack that is Horizon on Redis; the questions I would ask are how retries, ordering, and failure visibility work."
বাংলা মানে: চিনি না; কোন স্তরের জিনিস জানতে চাই, তারপর সমতুল্য ধরে প্রশ্ন করি।
Asking one classifying question is senior behaviour, not weakness.

**Script C: "Rate yourself in X out of 10":**
EN: "Production depth, 3 out of 10: I can read it and map it to Laravel concepts, I have not owned it in production. In my home stack, Laravel and Node, I would say 8. The gap is syntax and defaults, not concepts, and here is my week-one plan to close it."
বাংলা মানে: সংখ্যাটা সৎভাবে দিই, কোন অংশে কম তা বলি, বন্ধ করার পরিকল্পনা দিই।
Trap: inflating to 7. They will calibrate with one follow-up and trust collapses for everything else you said.

### Hostile follow-ups, answered

**"We use Java. You know PHP. Why should we hire you?"**
> 🇧🇩 **সহজ বাংলায়:** এই প্রশ্নে রাগ বা আত্মরক্ষা না; শান্তভাবে তিনটা প্রমাণ দিন: ধারণা এক, শেখার গতি প্রমাণিত, আর ব্যবসার সমস্যা বোঝেন। Java syntax দুই সপ্তাহ, কিন্তু কোন সমস্যায় কোন design: সেটা বছরের অভিজ্ঞতা, সেটাই কিনছেন তারা।

EN: "Three reasons. First, the concepts transfer directly: Spring's dependency injection, JPA, and filter chain map to Laravel's container, Eloquent, and middleware: I am learning names and defaults, not engineering from zero. Second, I have switched stacks before: PHP to Node/TypeScript and React: and shipped in each; here is what I built. Third, your hard problems are probably not Java syntax; they are data modelling, race conditions, and slow queries, and those I have solved in production. My first month: week one, the mapping and a small ticket with review; by week four I expect to own a feature end-to-end. If Java depth on day one is a hard requirement, I am not your candidate, and I would rather say that now."
বাংলা মানে: ধারণা মিলে যায়, আগেও stack বদলে কাজ করেছি, কঠিন সমস্যাগুলো syntax না; প্রথম মাসের পরিকল্পনা দিচ্ছি, আর day-one Java বাধ্যতামূলক হলে সেটাও সৎভাবে বলছি।

**"Everyone says they learn fast. Prove it."**
EN: "Fair. Concrete example: I picked up TypeScript and Nest-style architecture for [project] and shipped [feature] in [timeframe]; the proof I would offer here is a paid trial task or a take-home in your stack this week: judge the code, not my claim."
বাংলা মানে: দাবি না শুনে কাজ দেখে বিচার করুন: trial task দিন।
Only cite real projects/timeframes. Invented proof is the one unforgivable move.

**"Our codebase is 10 years old in X. You will be slow."**
EN: "In month one, yes, slower than your existing team in that codebase: anyone honest would be. What I bring immediately is fresh-eyes value: tests around the risky parts, documentation of what I had to reverse-engineer, and no fear of the boring maintenance work. Speed in a legacy codebase comes from understanding the business rules, and that is stack-independent."
বাংলা মানে: প্রথম মাসে ধীর হবো সত্যি, কিন্তু test, documentation আর ব্যবসার নিয়ম বোঝা: এগুলো stack-নির্ভর না।

**"Why didn't you learn X already if you are senior?"**
EN: "Because seniority is depth plus judgement about where to spend learning time. I went deep in Laravel, Node, and Postgres because that is where my production problems were. Breadth across stacks I maintain at concept level: this conversation is that breadth: and I go deep when a role or project demands it, with the week-one plan I described."
বাংলা মানে: গভীরতা যেখানে কাজ ছিল সেখানে, বাকি stack-এ ধারণার স্তরে জানি; দরকার হলে গভীরে যাই।

**"Can you start Monday and own our Spring services alone?"**
EN: "Own alone from Monday, no: that would be irresponsible in any stack, including mine, without knowing your systems. Start Monday, pair, take small tickets, and own a bounded service within the first month: yes, with code review from your team as the safety net."
বাংলা মানে: একা দায়িত্ব সোমবার থেকে না, কিন্তু জোড়ায় কাজ করে প্রথম মাসে একটা service-এর দায়িত্ব নিতে পারি।

**Interview line:** "I don't bluff stack trivia; I map the concept to what I have run in production, state the trade-off, and give a dated plan to close the gap." (বাংলা মানে: না জানলে ভান করি না; ধারণা মিলাই, trade-off বলি, তারিখসহ শেখার পরিকল্পনা দিই।)

**Trap:** Apologising repeatedly ("sorry, sorry, I don't know"): one precise admission, then forward motion. Apology loops signal insecurity; structured honesty signals seniority.

---

## Part 12: Comparison matrices: when each wins, honestly

> 🇧🇩 **সহজ বাংলায়:** "কোনটা ভালো" প্রশ্নের উত্তর সবসময় "কোন পরিস্থিতিতে"। নিচের matrix-গুলোতে প্রতিটা পছন্দের জয় আর হার দুটোই লেখা আছে। Interviewer খুশি হন যখন আপনি নিজের পছন্দের stack-এর দুর্বলতাও নিজে বলেন: তাতে বোঝা যায় আপনি বিক্রি করছেন না, বিচার করছেন।

### Backend framework decision

| Situation | Winner | Why | Runner-up cost |
|---|---|---|---|
| Business CRUD/ERP/SaaS, small team, fast ship | Laravel / Django / Rails | Admin, auth, ORM, jobs included; conventions | Spring/Nest ceremony slows first release |
| Large enterprise, many teams, strict typing | Spring Boot / ASP.NET Core | Governance, DI discipline, hiring at scale, JVM/CLR throughput | Laravel possible; team conventions must be enforced manually |
| Node team needs structure at scale | NestJS | Angular-style modules/DI/guards | Express spaghetti risk grows with team |
| ML/data-adjacent API | FastAPI / Django | Python ecosystem next door | Node/Laravel need a Python sidecar anyway |
| Extreme concurrency, infra tooling | Go (Gin/Echo/stdlib) | Goroutines, static binary, tiny footprint | Thinner batteries; write more plumbing |
| Realtime sockets at scale | Node (ws/Socket.io) / Go | Event loop / goroutines hold 100k+ connections | PHP-FPM per-connection cost prohibitive |
| Content site, editors in control | WordPress | Editorial UX today, plugin ecosystem | Custom build slower to launch, better long-term logic |

### Frontend decision

| Situation | Winner | Why |
|---|---|---|
| Hire fast, biggest ecosystem, mobile reuse | React/Next (+ React Native) | Talent pool, libraries, RSC/SSR maturity |
| Gentle onboarding, forms-heavy admin | Vue/Nuxt | `v-model`, Pinia simplicity, templates |
| Enterprise, one-way-to-do-everything | Angular | Full framework, DI, RxJS, managed upgrades |
| Smallest bundle, content+interactivity | Svelte/SvelteKit | Compiler output, minimal JS shipped |
| Mostly static marketing/docs | Astro/SSG (any) | Ship near-zero JS; framework is overkill |

### Data decision

| Situation | Winner | Why |
|---|---|---|
| Money, inventory, relations, reports | PostgreSQL (or MySQL) | ACID, constraints, joins, window functions |
| Document-shaped, schema evolving, huge write scale | MongoDB | Embedding, native sharding |
| Cache, session, leaderboard, rate limit, queue | Redis | Sub-ms structures for each job |
| Relevance search, facets, log analytics | Elasticsearch/OpenSearch | Inverted index + BM25 + aggregations |
| Search inside small/medium app | Postgres FTS + pg_trgm | One less system to operate |

### Messaging / infra decision

| Situation | Winner | Why |
|---|---|---|
| App-internal jobs (email/PDF/webhook) | Redis queue (Horizon/BullMQ/Sidekiq/Celery) | Already in stack; retries + dashboard |
| Complex routing, per-message ack, DLQ | RabbitMQ | Exchanges/bindings, publisher confirms |
| Event log, replay, many consumers, audit | Kafka | Retention + offsets + consumer groups |
| 1–5 services, one team | VPS + Compose / PaaS / Cloud Run / Fargate | Ship now; ops burden near zero |
| Many services/teams, HA + autoscale mandated | Kubernetes (managed: EKS/GKE/AKS) | Scheduling, self-healing, standard platform |

**Interview line:** "I choose by team skills, workload shape, and operations budget: and I can state what my choice costs, not only what it buys." (বাংলা মানে: দলের দক্ষতা, কাজের ধরন আর পরিচালনার খরচ দেখে বাছি; পছন্দের মূল্যটাও বলতে পারি।)

**Trap:** Benchmark-only justification ("X is 3× faster"). Ask: faster at what, at what p95, with what team, and is the bottleneck even the framework? Usually the database or network is. A framework 3× faster at JSON serialisation changes nothing when the query takes 800ms.

---

## Part 13: Interview Q&A (48 questions)

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা প্রশ্নের উত্তর ৯০ সেকেন্ডে বলার মতো করে সাজানো: ধারণা, কেন, কীভাবে, কখন নয়, তারপর মুখে বলার লাইন। আগে নিজে বলুন, তারপর পড়ুন। যেখানে আটকাবেন, সেটাই আপনার আসল পড়ার তালিকা।

### Q1. PHP request lifecycle: what happens per request?

> 🇧🇩 **সহজ বাংলায়:** PHP-তে প্রতিটা request নতুন করে শুরু হয়, আগের request-এর memory থাকে না। এতে leak জমে না, কিন্তু in-memory cache-ও থাকে না: Redis লাগে।

**What:** PHP-FPM worker takes request → framework boots (autoload, container, routes) → middleware → controller → response → all request memory freed. **Why:** shared-nothing isolation; one bad request cannot corrupt the next. **How:** OPcache caches compiled bytecode so boot is cheap; Laravel Octane/RoadRunner keep app in memory for speed, trading isolation (state leaks become your bug). **When NOT:** 10k idle WebSocket connections: each FPM worker is a process; use Node/Go/Reverb-style server.
**Interview line:** "PHP is shared-nothing per request: safe isolation, no cross-request memory, so cache and sessions live in Redis." (বাংলা মানে: প্রতিটা request আলাদা, তাই cache/session Redis-এ রাখি।)
**Trap:** Static variables/globals in queue workers persist across jobs: recycle workers (`--max-jobs`) or state bleeds between jobs.

### Q2. Eloquent N+1: find and fix?

> 🇧🇩 **সহজ বাংলায়:** ১০০টা order-এর customer আলাদা আলাদা query করে আনলে ১০১টা query হয়। `with()` দিয়ে একবারে আনলেই ২টা query।

**What:** Loop accesses relation per row → 1 + N queries. **Why it matters:** 100 orders = 101 queries; at 5ms each, 500ms of pure round-trips. **How:** `Order::with('customer','items.product')`, enable `Model::preventLazyLoading()` in dev, watch query count in tests (assert query log count). **When NOT:** eager loading everything "just in case": loads MBs unused; load what the screen shows.
**Interview line:** "I eager-load relations the view uses, prevent lazy loading in development, and assert query counts in tests." (বাংলা মানে: দরকারি relation একবারে আনি, dev-এ lazy loading বন্ধ রাখি।)
**Trap:** `withCount` vs loading full relation to count in PHP: count in SQL.

### Q3. Laravel queues: retries, failures, idempotency?

> 🇧🇩 **সহজ বাংলায়:** Job fail হলে আবার চেষ্টা হবে, তাই job এমনভাবে লিখতে হয় যাতে দুইবার চললেও ক্ষতি না হয়। টাকা কাটার job দুইবার চললে দুইবার টাকা কাটা যাবে না।

**What:** Jobs dispatched to Redis/DB, Horizon workers execute, `tries`+`backoff` retry, exhausted jobs land in `failed_jobs`. **Why:** slow work (email, PDF, webhook) leaves the request path; p95 response drops from seconds to ms. **How:** idempotent handler (unique key/check-then-act in transaction), `ShouldBeUnique` lock where needed, timeout < worker timeout. **When NOT:** work the user must see complete before responding (payment confirmation): do it inline or show pending state honestly.
**Interview line:** "Every job I write is idempotent, has bounded retries with backoff, and a visible failure path: because at-least-once delivery means it will run twice someday." (বাংলা মানে: job দুইবার চললেও নিরাপদ, retry সীমিত, failure দেখা যায়।)
**Trap:** Dispatching job inside DB transaction before commit: worker reads row that doesn't exist yet; use `afterCommit`.

### Q4. Sanctum vs Passport vs JWT?

> 🇧🇩 **সহজ বাংলায়:** নিজের SPA/mobile app হলে Sanctum, অন্য কোম্পানিকে API ব্যবহার করতে দিলে OAuth2 (Passport), stateless token লাগলে JWT: কিন্তু JWT বাতিল করা কঠিন।

**What:** Sanctum = cookie session for SPA + simple API tokens; Passport = full OAuth2 server; JWT = signed stateless token. **Why:** match trust model. **How:** SPA same-domain → Sanctum cookies + CSRF; mobile → Sanctum tokens stored in secure storage; third-party developers → OAuth2 authorization code + PKCE. **When NOT:** JWT for sessions needing instant revocation (logout/ban) without a denylist: then it is stateful anyway.
**Interview line:** "Sanctum for my own clients, OAuth2 when third parties integrate, JWT only when stateless verification outweighs revocation pain." (বাংলা মানে: নিজের app-এ Sanctum, বাইরের developer হলে OAuth2।)
**Trap:** Storing JWT in localStorage: XSS steals it; httpOnly cookie + CSRF token is the safer default for web.

### Q5. Node event loop: explain without hand-waving?

> 🇧🇩 **সহজ বাংলায়:** Node একটা thread-এ সব request সামলায়, কিন্তু অপেক্ষার কাজ (database, network) অন্যের হাতে দিয়ে পরের কাজে যায়। ভারী হিসাব (CPU) এই thread-এ করলেই সব আটকে যায়।

**What:** Single JS thread runs callbacks; I/O is delegated to OS/libuv thread pool; loop phases poll completions. **Why:** 10k concurrent I/O-bound connections on one process. **How:** never block: no sync fs, no 200ms JSON crunch on main thread; CPU work → worker threads/queue/other service. **When NOT:** CPU-heavy image/video/ML in-process.
**Interview line:** "Node is fast at waiting, not at computing: non-blocking I/O on one thread, CPU work goes to workers or another service." (বাংলা মানে: Node অপেক্ষায় দ্রুত, হিসাবে না; ভারী কাজ আলাদা জায়গায় পাঠাই।)
**Trap:** `async` function with synchronous heavy loop still blocks; async ≠ parallel.

### Q6. Express vs NestJS: when each?

> 🇧🇩 **সহজ বাংলায়:** ছোট API-তে Express যথেষ্ট, বড় দলে Nest-এর কাঠামো বাঁচায়। Express-এ স্বাধীনতা বেশি, দায়িত্বও বেশি।

**What:** Express = minimal routing/middleware; Nest = modules, DI, guards, pipes, interceptors, opinionated structure. **Why:** structure cost vs chaos cost. **How:** Express + disciplined folders for <10 endpoints; Nest when team >3 or domain modules multiply. **When NOT:** Nest for a webhook receiver; Express for a 40-module enterprise API without conventions.
**Interview line:** "Express for narrow services, Nest when team size and module count make structure cheaper than freedom." (বাংলা মানে: ছোট service-এ Express, বড় দলে Nest।)
**Trap:** Nest singleton providers holding per-request state: cross-user leak; use request scope or pass context explicitly.

### Q7. TypeScript: what does it not protect you from?

> 🇧🇩 **সহজ বাংলায়:** TypeScript compile time-এ ভুল ধরে, কিন্তু বাইরে থেকে আসা JSON সত্যিই ওই আকৃতির কিনা তা জানে না। Runtime-এ যাচাই (Zod/class-validator) লাগবেই।

**What:** Types erased at runtime; `as User` is an assertion, not a check. **Why it matters:** API/DB/env data is untrusted shape. **How:** validate boundaries with Zod/class-validator/Pydantic-style schemas; `unknown` over `any`; strict mode on. **When NOT:** trusting frontend-sent types for authorization fields ever.
**Interview line:** "TypeScript protects my code from me; runtime validation protects it from the network." (বাংলা মানে: TypeScript নিজের ভুল ধরে, বাইরের data যাচাই আলাদা করে করতে হয়।)
**Trap:** `any` spreading through codebase silently disables the compiler where it matters most.

### Q8. Prisma vs TypeORM vs raw SQL in Node?

> 🇧🇩 **সহজ বাংলায়:** Prisma-তে schema থেকে type-safe client তৈরি হয়, TypeORM class decorator-ভিত্তিক, raw SQL জটিল report-এ। তিনটাতেই generated SQL দেখা অভ্যাস রাখতে হয়।

**What:** Prisma = schema-first, generated client, migrations; TypeORM = Active Record/Data Mapper hybrid, decorators; raw = `pg` driver + SQL. **Why:** type safety vs control. **How:** Prisma default for CRUD APIs; raw SQL (parameterised) for window functions/complex reports; log queries in dev to catch N+1 (`include` is the eager load). **When NOT:** ORM for bulk operations: batch insert/upsert APIs or raw SQL, row-by-row `create` in loop is 1000 round-trips.
**Interview line:** "ORM for CRUD speed, raw parameterised SQL where the query is the product, and I read generated SQL either way." (বাংলা মানে: সাধারণ কাজে ORM, জটিল query-তে raw SQL, দুটোতেই SQL দেখি।)
**Trap:** Prisma connection pool exhaustion in serverless: use pooler (PgBouncer/Accelerate) and set limits.

### Q9. Django MTV and the admin: why do companies pick Django?

> 🇧🇩 **সহজ বাংলায়:** Django-তে admin panel তৈরি পাওয়া যায়, ORM আর migration পরিণত, security default ভালো। ভিতরের tool আর content-heavy app-এ এটা বিশাল সময় বাঁচায়।

**What:** Model-Template-View (View = controller equivalent); built-in admin, auth, forms, ORM, migrations. **Why:** internal tools/content apps ship with CRUD admin free. **How:** models → `makemigrations` → admin registration → DRF serializers for API. **When NOT:** hard realtime or when team is PHP/JS-shaped and app is plain CRUD.
**Interview line:** "Django is Laravel's closest cousin: batteries included, admin free, and Python's data ecosystem next door." (বাংলা মানে: Django Laravel-এর সবচেয়ে কাছের আত্মীয়, admin তৈরি পাওয়া যায়।)
**Trap:** Calling Django's View a template: interviewer checks vocabulary mapping; View handles request, Template renders.

### Q10. `select_related` vs `prefetch_related`?

> 🇧🇩 **সহজ বাংলায়:** এক-এক সম্পর্ক (foreign key) হলে JOIN করে এক query-তে, অনেক-অনেক হলে আলাদা query করে মিলিয়ে নেয়। দুটোই N+1 আটকায়, কৌশল আলাদা।

**What:** `select_related` = SQL JOIN for FK/one-to-one; `prefetch_related` = second query + Python-side matching for M2M/reverse FK. **Why:** N+1 fix, same as Eloquent `with()`. **How:** `Order.objects.select_related('customer').prefetch_related('items')`; verify with Django Debug Toolbar/query count. **When NOT:** prefetching huge unbounded relations: paginate/filter the prefetch with `Prefetch` objects.
**Interview line:** "select_related joins forward foreign keys; prefetch_related batches many-to-many: both are Django's eager loading." (বাংলা মানে: একটা JOIN, আরেকটা আলাদা query মিলিয়ে: দুটোই eager loading।)
**Trap:** `.all()` in template loop re-queries per row; querysets are lazy: evaluation point matters.

### Q11. Celery vs Laravel queues; Python GIL?

> 🇧🇩 **সহজ বাংলায়:** Celery হলো Python-এর Horizon: broker (Redis/RabbitMQ), worker, retry, beat scheduler। GIL মানে Python thread দিয়ে CPU কাজ ভাগ হয় না, process লাগে।

**What:** Celery = distributed task queue; broker carries messages, workers execute, beat schedules. GIL = one thread executes Python bytecode at a time per process. **Why:** I/O-bound threads still help; CPU-bound need multiprocessing/more workers. **How:** `acks_late` + idempotent tasks for crash safety; separate queues by priority. **When NOT:** Celery for sub-second RPC: it is a task system, latency is queue-shaped.
**Interview line:** "Celery maps to Horizon plus scheduler; the GIL means CPU parallelism comes from processes, not threads." (বাংলা মানে: Celery মানে Python-এর queue system, CPU কাজে process লাগে।)
**Trap:** Passing ORM objects as task args: pass ids, re-fetch in worker; stale object bugs otherwise.

### Q12. FastAPI vs Django vs Flask?

> 🇧🇩 **সহজ বাংলায়:** পুরো app + admin লাগলে Django, শুধু API আর type-safe validation লাগলে FastAPI, ছোট্ট service হলে Flask/Express ধরনের।

**What:** FastAPI = async API framework, Pydantic validation, OpenAPI from type hints. **Why:** ML model serving, typed APIs, docs free. **How:** path operations + Pydantic models + dependency injection (`Depends`) for auth/DB session. **When NOT:** content site needing admin/CMS: Django; sync blocking DB driver inside async endpoint: blocks event loop, use async driver or threadpool.
**Interview line:** "FastAPI when the product is a typed API, Django when the product is an application with admin and content." (বাংলা মানে: API হলে FastAPI, পুরো application হলে Django।)
**Trap:** `async def` endpoint calling blocking `requests`/sync ORM: one slow call stalls all requests.

### Q13. Spring Boot DI and why constructor injection?

> 🇧🇩 **সহজ বাংলায়:** Spring নিজে object বানিয়ে যেখানে লাগে সেখানে পৌঁছে দেয়: Laravel container-এর মতোই। Constructor দিয়ে দিলে dependency স্পষ্ট থাকে, test-এ mock বসানো সহজ।

**What:** IoC container creates singleton beans, injects dependencies; constructor injection makes them explicit and final. **Why:** testability, no hidden globals, fail fast at startup if wiring wrong. **How:** `@Service` class with constructor params; `@RestController` thin, service holds logic, repository (Spring Data JPA) holds queries. **When NOT:** field injection (`@Autowired` on fields): hides dependencies, breaks plain unit tests.
**Interview line:** "Spring's container is Laravel's service container with stricter typing; constructor injection keeps dependencies visible and testable." (বাংলা মানে: Spring-এর container Laravel-এর মতোই, constructor injection-এ dependency স্পষ্ট।)
**Trap:** Circular dependencies: container refuses; usually a design smell, extract shared service.

### Q14. JPA/Hibernate N+1 and lazy loading?

> 🇧🇩 **সহজ বাংলায়:** JPA-তে সম্পর্ক default-এ অলস (lazy): ছুঁলেই query। Loop-এ ছুঁলে N+1। সমাধান JOIN FETCH বা EntityGraph: Eloquent `with()`-এর মতোই।

**What:** Entities are plain objects; Hibernate tracks changes (dirty checking) and flushes on transaction commit. Lazy associations load on access. **Why it bites:** serialising entity in controller triggers per-row queries, or `LazyInitializationException` outside session. **How:** `JOIN FETCH` in JPQL, `@EntityGraph`, DTO projections for read APIs; `hibernate.generate_statistics`/SQL log in dev. **When NOT:** `FetchType.EAGER` everywhere: loads object graph explosively.
**Interview line:** "JPA lazy loading is N+1 waiting to happen; I fetch-join what the screen needs and project DTOs for APIs." (বাংলা মানে: দরকারি সম্পর্ক একবারে আনি, API-তে DTO দিই।)
**Trap:** Open-session-in-view hides the problem into the view layer; many teams disable it deliberately.

### Q15. Java virtual threads: what changed?

> 🇧🇩 **সহজ বাংলায়:** আগে এক request মানেই একটা ভারী thread। Virtual thread হালকা, লাখ লাখ চলতে পারে, তাই সাধারণ blocking code লিখেই বেশি concurrent request সামলানো যায়।

**What:** Java 21+ virtual threads: JVM-scheduled, tiny stack, blocking I/O parks cheaply. **Why:** thread-per-request simplicity with event-loop-like scale. **How:** `Executors.newVirtualThreadPerTaskExecutor()`, Spring Boot 3.2+ opt-in. **When NOT:** CPU-bound work (still core-limited); pinning via `synchronized` blocks around I/O reduces benefit.
**Interview line:** "Virtual threads keep blocking code simple while removing the thread-cost ceiling: Go's goroutine lesson arriving in the JVM." (বাংলা মানে: সহজ blocking code, কিন্তু thread-এর খরচের সীমা নেই।)
**Trap:** Pooling virtual threads like platform threads: create per task, don't pool.

### Q16. ASP.NET Core middleware pipeline and DI lifetimes?

> 🇧🇩 **সহজ বাংলায়:** Request একটার পর একটা middleware পেরিয়ে যায়, ক্রম ভুল হলে auth কাজ করে না। DI-তে singleton/scoped/transient: scoped মানে প্রতি request-এ একটা, DbContext এমনই।

**What:** Pipeline `UseRouting → UseAuthentication → UseAuthorization → endpoints`; DI lifetimes: singleton (app), scoped (request), transient (per resolve). **Why:** order and lifetime bugs are the classic .NET interview probes. **How:** DbContext scoped; never inject scoped into singleton (captive dependency). **When NOT:** singleton holding per-user state: cross-request leak, same as Nest.
**Interview line:** "Middleware order is security order, and DI lifetime mismatch is the bug I check first in .NET code." (বাংলা মানে: middleware-এর ক্রমই নিরাপত্তা, lifetime ভুলই প্রধান bug।)
**Trap:** `.Result`/`.Wait()` on async code: thread-pool starvation/deadlock; await all the way.

### Q17. EF Core vs Eloquent: data mapper vs active record?

> 🇧🇩 **সহজ বাংলায়:** Eloquent-এ model নিজেই save করে, EF Core-তে DbContext সব পরিবর্তন লক্ষ করে একবারে save করে। দুটোতেই eager loading (`Include` বনাম `with`) না করলে N+1।

**What:** EF Core DbContext = unit of work + identity map; LINQ queries translate to SQL; `Include()` eager loads; migrations via EF CLI. **Why:** change tracking makes multi-entity updates atomic in one `SaveChanges`. **How:** `AsNoTracking()` for read-only queries (faster, less memory); projections `Select` DTOs. **When NOT:** tracking queries for big reports: memory blow-up.
**Interview line:** "Eloquent saves per model; EF Core tracks a unit of work and saves once: both need explicit eager loading." (বাংলা মানে: একটা model ধরে save, আরেকটা একসাথে; eager loading দুটোতেই লাগে।)
**Trap:** Client evaluation silently pulling table into memory when LINQ can't translate: check generated SQL.

### Q18. Go goroutines and channels vs Node async?

> 🇧🇩 **সহজ বাংলায়:** Go-তে হালকা goroutine লাখে লাখে চালানো যায়, channel দিয়ে কথা বলে। Node-এ এক thread-এ callback/async, Go-তে সোজা blocking-এর মতো code লিখলেই চলে।

**What:** Goroutine = lightweight concurrent function (KB stack, runtime-scheduled across cores); channels = typed message pipes; `select` waits on many. **Why:** CPU parallelism + I/O concurrency in one model, no callback colours. **How:** `context.Context` for cancellation/timeouts through every call; errgroup for fan-out. **When NOT:** shared-memory free-for-all: race detector (`go test -race`) will find your bugs; prefer channel ownership or mutexes consciously.
**Interview line:** "Go gives cheap concurrency with blocking-style code; Node gives one thread that must never block: same I/O scale, opposite mental model." (বাংলা মানে: Go-তে হালকা thread অনেক, Node-এ এক thread আটকানো যাবে না।)
**Trap:** Goroutine leak: blocked forever on channel nobody reads; every goroutine needs an exit path.

### Q19. Go without a framework: routing, ORM, errors?

> 🇧🇩 **সহজ বাংলায়:** Go-তে framework ছাড়াই `net/http` দিয়ে API হয়, error ফেরত দেওয়া বাধ্যতামূলক অভ্যাস, ORM-এর বদলে sqlc দিয়ে type-safe SQL অনেকের পছন্দ।

**What:** stdlib `net/http` (+ Go 1.22 pattern routing), middleware as handler wrappers, errors as values (`if err != nil`), sqlc/GORM/ent for data. **Why:** small dependency surface, static binary deploys anywhere. **How:** wrap errors with context (`fmt.Errorf("load order %d: %w", id, err)`), structured logging `slog`. **When NOT:** admin-heavy CRUD: Laravel/Django batteries beat hand-rolled Go plumbing on delivery time.
**Interview line:** "Go trades batteries for clarity and deployment simplicity; I reach for it for network services, not admin CRUD." (বাংলা মানে: Go সরল আর deploy সহজ, কিন্তু admin CRUD-এ Laravel দ্রুত।)
**Trap:** Ignoring returned errors (`_`): the Go equivalent of empty catch.

### Q20. Rails vs Laravel: what did Laravel borrow?

> 🇧🇩 **সহজ বাংলায়:** Laravel Rails-এর ধারণা থেকে অনেক নিয়েছে: ActiveRecord ধাঁচের Eloquent, migration, convention। পার্থক্য ভাষা আর ecosystem-এর আকারে।

**What:** Convention over configuration, ActiveRecord, migrations, generators, Sidekiq≈Horizon, Devise≈Fortify/starter kits, Hotwire≈Livewire/Inertia spirit. **Why:** same productivity class. **How:** `resources :orders` routes, strong params for mass-assignment protection (Laravel `$fillable` equivalent). **When NOT:** hiring market without Ruby; CPU-bound work under GVL.
**Interview line:** "Laravel is Rails' ideas in PHP's ecosystem; a Rails codebase reads familiar to me within days." (বাংলা মানে: Laravel Rails-এর ধারণাই PHP-তে, তাই Rails code পড়তে সময় লাগবে না।)
**Trap:** Callback chains (`before_save` doing five things) making save paths untraceable: service objects are the Rails-world fix, same as Laravel.

### Q21. Rust ownership in one minute?

> 🇧🇩 **সহজ বাংলায়:** Rust-এ প্রতিটা মানের একজন মালিক, ধার দেওয়া যায় কিন্তু নিয়ম মেনে, compiler যাচাই করে। তাই garbage collector ছাড়াই memory নিরাপদ, data race compile time-এই ধরা পড়ে।

**What:** Each value has one owner; borrowing (`&`, `&mut`) checked at compile time; no GC, no null (`Option`), errors as `Result`. **Why:** C++ speed with memory/data-race safety. **How:** Cargo builds; Axum/Actix for web; Tokio async runtime. **When NOT:** CRUD business app with deadline: borrow-checker learning curve (weeks-months) costs more than GC ever would; hiring pool small.
**Interview line:** "Rust moves memory and race checks to compile time; I respect it for systems work and would not choose it for a CRUD deadline." (বাংলা মানে: Rust নিরাপত্তা compile time-এ আনে, কিন্তু CRUD-এর deadline-এ ভারী।)
**Trap:** Claiming Rust experience from reading about it: borrow checker fluency is instantly testable.

### Q22. React re-render: what actually triggers and costs?

> 🇧🇩 **সহজ বাংলায়:** State বদলালে component আবার render হয়, ছেলেমেয়েরাও। দরকার হলে memo, কিন্তু আগে মেপে দেখতে হয় আসলেই ধীর কিনা।

**What:** State/props/context change re-renders subtree; virtual DOM diff patches real DOM. **Why:** correctness model simple; cost appears in big lists/frequent updates. **How:** lift state only as high as needed, `React.memo`+stable props for expensive children, virtualise lists >~100 rows, keys = stable ids. **When NOT:** memoising everything by hand: comparison cost + stale closure bugs. With React Compiler (stable since October 2025) most manual memoising is unnecessary.
**Interview line:** "I profile before memoising; most re-render problems are state placed too high or lists without virtualisation." (বাংলা মানে: আগে মাপি, তারপর optimize করি।)
**Trap:** Index as key in reorderable list: input state sticks to position, wrong row.

### Q23. Next.js server vs client components, SSR/ISR choice?

> 🇧🇩 **সহজ বাংলায়:** Server component server-এ চলে, JS browser-এ যায় না; client component interaction-এর জন্য। Page অনুযায়ী SSR/SSG/ISR বাছাই করাটাই আসল সিদ্ধান্ত।

**What:** RSC render on server, zero client JS for them; `'use client'` for interactivity/hooks. **Why:** smaller bundles, data fetching near DB, SEO. **How:** product page ISR (revalidate 60s), dashboard CSR/SSR behind auth, marketing SSG. **When NOT:** server component importing client-only library: boundary errors; secrets must never cross to client props.
**Interview line:** "Server by default, client where interaction lives, and rendering mode chosen per page by freshness and SEO needs." (বাংলা মানে: default server, interaction-এ client, page অনুযায়ী rendering বাছি।)
**Trap:** Fetching in client `useEffect` what server component could fetch: waterfall + loading spinners.

### Q24. Server state vs client state in React?

> 🇧🇩 **সহজ বাংলায়:** Server থেকে আসা data আর UI-এর নিজের state আলাদা জিনিস। Server data-র জন্য TanStack Query (cache, refetch), UI state-এর জন্য useState/Zustand।

**What:** Server state = cached copy of remote truth (stale, refetch, invalidate); client state = UI truth (open modal, form draft). **Why:** mixing them in Redux creates hand-rolled cache bugs. **How:** TanStack Query/SWR for server, Zustand/Context for client, URL for shareable state (filters/page). **When NOT:** global store for form-local state.
**Interview line:** "Server state gets a cache library, client state stays local until sharing proves necessary." (বাংলা মানে: server data cache library-তে, UI state কাছেই রাখি।)
**Trap:** `useEffect` fetch without abort/cleanup: race where slow old response overwrites new.

### Q25. Vue reactivity and Pinia vs React/Redux?

> 🇧🇩 **সহজ বাংলায়:** Vue Proxy দিয়ে লক্ষ রাখে কোন component কোন data পড়েছে, শুধু সেটাই update হয়। Pinia Redux-এর চেয়ে সরল, mutation ছাড়াই state বদলানো যায়।

**What:** `ref/reactive` tracked via Proxy; `computed` cached derivations; Pinia stores with state/getters/actions. **Why:** fine-grained updates, less memoisation ceremony than React. **How:** Composition API `setup`, `v-model` for forms, Nuxt `useFetch` SSR data. **When NOT:** destructuring reactive object (loses tracking): use `toRefs`/`storeToRefs`.
**Interview line:** "Vue tracks dependencies automatically where React re-renders and diffs; Pinia is the store I wish Redux had been." (বাংলা মানে: Vue নিজে লক্ষ রাখে কে কোন data ব্যবহার করে।)
**Trap:** Mutating props in child: emit events up, props down, same law as React.

### Q26. Angular DI, RxJS, and change detection?

> 🇧🇩 **সহজ বাংলায়:** Angular পুরো framework: DI, router, form, HTTP সব তৈরি। RxJS দিয়ে async data-র stream সামলানো হয়, subscription বন্ধ না করলে memory leak।

**What:** Services injected via DI (NestJS copied this), HttpClient returns Observables, change detection checks bindings (OnPush/signals optimise). **Why:** enterprise consistency, one blessed way. **How:** `async` pipe auto-unsubscribes; interceptors for auth token/refresh (axios interceptor equivalent). **When NOT:** small site/prototype: ceremony and bundle baseline too big.
**Interview line:** "Angular is NestJS's parent: DI, decorators, modules: I read Angular through that lens and respect its enterprise fit." (বাংলা মানে: Angular-এর DI ধারণাই NestJS-এ এসেছে।)
**Trap:** Nested subscribes instead of `switchMap`: race conditions and leaks.

### Q27. Svelte: no virtual DOM: how?

> 🇧🇩 **সহজ বাংলায়:** Svelte compile করার সময়ই ঠিক করে ফেলে কোন variable বদলালে screen-এর কোন অংশ বদলাবে। তাই browser-এ framework-এর ভারী runtime যায় না।

**What:** Compiler generates direct DOM update code; reactivity from assignment (runes `$state/$derived/$effect` in Svelte 5); SvelteKit adds routing/SSR/load functions. **Why:** smallest bundles, least boilerplate. **How:** stores for shared state; form actions for progressive enhancement. **When NOT:** hiring-scale frontend team in React market; niche library needs.
**Interview line:** "Svelte compiles reactivity away at build time; React ships a runtime to diff at run time: bundle size shows it." (বাংলা মানে: Svelte build time-এ কাজ শেষ করে, তাই bundle ছোট।)
**Trap:** Assuming React component libraries drop in: ecosystem is smaller, check before committing.

### Q28. Flutter state management and platform channels?

> 🇧🇩 **সহজ বাংলায়:** Flutter-এ সবই widget, state উপরে তুলে রাখা, Riverpod/Bloc দিয়ে ভাগ করা। Native feature লাগলে platform channel দিয়ে Kotlin/Swift code ডাকা হয়।

**What:** Widget tree rebuilds from state; Provider/Riverpod/Bloc patterns; platform channels bridge to native APIs. **Why:** one Dart codebase, pixel-identical UI. **How:** `setState` local, Riverpod app-wide, Bloc for event-heavy flows; plugins from pub.dev, custom channel when plugin missing. **When NOT:** app is mostly native-feature surface (AR, BLE, widgets): native cost amortises.
**Interview line:** "Flutter's widget tree is React's component tree with its own renderer; state discipline is the same problem." (বাংলা মানে: widget tree আর component tree একই ধারণা।)
**Trap:** Rebuilding whole tree per keystroke: scope state, use `const` widgets, profile with DevTools.

### Q29. React Native architecture and OTA limits?

> 🇧🇩 **সহজ বাংলায়:** React Native-এ React code আসল native view চালায়। JS অংশ OTA update করা যায়, কিন্তু native code বদলালে store release লাগবেই।

**What:** New Architecture: Fabric renderer + TurboModules (JSI, no async bridge bottleneck); Expo for tooling/builds/updates. **Why:** React team ships both platforms, OTA fixes in hours. **How:** FlatList virtualisation, Reanimated for gesture animation off JS thread, secure storage via Keychain/Keystore wrappers. **When NOT:** heavy custom native UI/animation: Flutter/native smoother to build.
**Interview line:** "React Native reuses my React skills with native views; OTA updates JS only, native changes still go through stores." (বাংলা মানে: React দক্ষতাই কাজে লাগে, OTA শুধু JS অংশে।)
**Trap:** AsyncStorage for auth tokens: unencrypted; use secure store.

### Q30. MySQL vs PostgreSQL for a new ERP?

> 🇧🇩 **সহজ বাংলায়:** দুটোই চলবে, Postgres-এ feature বেশি (JSONB, window function, constraint), MySQL hosting সস্তা আর পরিচিত বেশি। দলের অভিজ্ঞতাই প্রায়ই আসল সিদ্ধান্ত।

**What:** Both ACID relational; Postgres richer types/indexes/analytics; MySQL simpler ops, ubiquitous hosting. **Why:** ERP = relations, reports, constraints → Postgres edge; shared hosting/WordPress neighbour → MySQL. **How:** either way: bigint PKs, utf8mb4/`utf8` collation consciously, EXPLAIN slow queries, replica lag awareness. **When NOT:** choosing by benchmark blog instead of team skill + hosting reality.
**Interview line:** "Postgres for feature depth, MySQL for hosting ubiquity; schema and index discipline matter more than the logo." (বাংলা মানে: feature-এ Postgres, সহজ hosting-এ MySQL; আসল হলো schema শৃঙ্খলা।)
**Trap:** MySQL default REPEATABLE READ vs Postgres READ COMMITTED: same code, different race behaviour; know your default.

### Q31. Postgres MVCC, vacuum, and a slow query walkthrough?

> 🇧🇩 **সহজ বাংলায়:** Postgres পুরনো row version রেখে দেয় যাতে reader আটকে না যায়; vacuum সেগুলো পরিষ্কার করে। Slow query হলে EXPLAIN ANALYZE দিয়ে দেখি কোথায় সময় যাচ্ছে।

**What:** MVCC snapshots; updates create new row versions; autovacuum reclaims dead tuples, updates stats. **Why:** readers never block writers; bloat if vacuum starved (long transactions). **How:** `EXPLAIN (ANALYZE, BUFFERS)` → seq scan? rows misestimated? → index (composite, partial) or query rewrite → re-measure. **When NOT:** adding index blindly: writes pay, unused indexes bloat.
**Interview line:** "I read the actual plan, fix estimates or access path, and re-measure: never index by guess." (বাংলা মানে: plan পড়ে, কারণ ঠিক করে, আবার মেপে দেখি।)
**Trap:** `SELECT *` + ORM hydration for a report needing 3 columns of 1M rows.

### Q32. MongoDB embedding vs referencing; when refuse Mongo?

> 🇧🇩 **সহজ বাংলায়:** একসাথে পড়া হয় আর সীমিত হলে এক document-এ রাখি, ভাগ করা বা অসীম বাড়লে আলাদা রেখে reference। টাকার হিসাবে Mongo নিলে transaction-এর খরচ মেনে নিতে হয়।

**What:** Embed bounded, read-together data (order items snapshot); reference shared/unbounded (products, users). **Why:** one read, no join; document cap 16MB. **How:** indexes on query shape, aggregation pipeline for reports, schema validation + version field. **When NOT:** core money/inventory invariants, ad-hoc relational reporting: SQL wins.
**Interview line:** "Mongo when access is document-shaped; the moment joins and invariants dominate, I am back in Postgres." (বাংলা মানে: document আকৃতি হলে Mongo, সম্পর্ক আর হিসাব হলে Postgres।)
**Trap:** Unbounded array in document (all comments ever): growth and 16MB wall.

### Q33. Redis cache invalidation and stampede?

> 🇧🇩 **সহজ বাংলায়:** Cache-এ পুরনো data থাকাই সবচেয়ে বড় ঝামেলা। TTL দিই, লেখার সময় মুছে দিই, আর অনেক request একসাথে miss করলে একজনকেই database-এ পাঠাই।

**What:** Cache-aside + TTL + delete-on-write; stampede = hot key expires, 1000 requests hit DB together. **Why:** cache without invalidation story is a stale-data generator. **How:** lock/early-refresh for hot keys, jitter TTLs, `allkeys-lru` for cache instance separate from queue instance. **When NOT:** caching per-user private data under shared key: data leak class bug.
**Interview line:** "TTL plus delete-on-write, jittered expiry, and stampede protection on hot keys: or I do not cache it." (বাংলা মানে: মেয়াদ, লেখায় মোছা, আর ভিড় আটকানো: তিনটাই লাগে।)
**Trap:** Redis as primary database for orders: persistence settings don't make it a system of record.

### Q34. Elasticsearch vs Postgres full-text search?

> 🇧🇩 **সহজ বাংলায়:** ছোট search Postgres-এর ভিতরেই হয়, আলাদা system লাগে না। বড় catalogue, facet, relevance tuning লাগলে Elasticsearch।

**What:** ES inverted index + BM25 relevance + aggregations/facets, near-real-time (~1s refresh). Postgres `tsvector`/GIN + pg_trgm covers moderate search in-DB. **Why:** ops cost of ES cluster vs relevance quality. **How:** dual-write via outbox/queue to index, reindex strategy with aliases, analyzer matched to language (Bangla tokenization check!). **When NOT:** ES as primary store; exact lookups B-tree does cheaper.
**Interview line:** "Postgres search first; Elasticsearch when relevance, facets, or scale outgrow it: and never as the system of record." (বাংলা মানে: আগে Postgres search, বড় হলে Elasticsearch, মূল খাতা কখনো নয়।)
**Trap:** Dynamic mapping field explosion from arbitrary JSON keys: define mapping.

### Q35. Kafka partitions, consumer groups, ordering?

> 🇧🇩 **সহজ বাংলায়:** Partition হলো সমান্তরাল কাজের একক, একই order-এর ঘটনা এক partition-এ রাখলে ক্রম ঠিক থাকে। Consumer পিছিয়ে পড়লে lag বাড়ে, সেটাই সতর্ক সংকেত।

**What:** Topic split into partitions; key hashes to partition; consumer group splits partitions among members; offset = position, commit after processing. **Why:** parallelism + per-key ordering + replay. **How:** key by entity id, idempotent consumer, monitor lag, schema registry for evolution. **When NOT:** simple job queue: Kafka ops weight unjustified.
**Interview line:** "Partition by entity for ordering, commit offsets after work, alert on lag, design consumers idempotent." (বাংলা মানে: entity ধরে partition, কাজ শেষে offset, lag-এ alert।)
**Trap:** More consumers than partitions = idle consumers; ordering is per partition, never global.

### Q36. RabbitMQ exchanges, acks, dead letters?

> 🇧🇩 **সহজ বাংলায়:** Exchange ঠিক করে message কোন queue-তে যাবে, ack মানে কাজ শেষ, fail হলে dead-letter queue-তে জমে যাতে হারিয়ে না যায়।

**What:** Producer → exchange (direct/topic/fanout) → bindings → queues → consumers ack/nack; DLX routes failures. **Why:** routing flexibility + per-message reliability. **How:** publisher confirms, prefetch tuned (1 slow jobs, higher fast), quorum queues for HA. **When NOT:** event replay/audit needs: Kafka; app-internal simple jobs: Redis queue enough.
**Interview line:** "RabbitMQ when routing and per-message acknowledgement matter; dead-letter path always, or failures vanish silently." (বাংলা মানে: routing আর ack লাগলে RabbitMQ, failure-এর জায়গা সবসময় রাখি।)
**Trap:** Auto-ack with crash-prone consumer = lost messages; manual ack after work.

### Q37. Docker image too big / slow builds: fix?

> 🇧🇩 **সহজ বাংলায়:** Multi-stage build-এ শুধু দরকারি জিনিস final image-এ যায়, dependency আগে copy করলে cache কাজ করে, build দ্রুত হয়।

**What:** Layer cache invalidation order, multi-stage, slim/alpine bases, `.dockerignore`. **Why:** 1.2GB image deploys slow, attack surface big. **How:** manifest-first copy, build stage compiles, runtime stage copies artifacts only, non-root user, pin versions. **When NOT:** alpine blindly: musl vs glibc native module pain; slim often safer.
**Interview line:** "Multi-stage build, manifest-first layers, non-root runtime: image size and build time both drop." (বাংলা মানে: ধাপে ধাপে build, cache ঠিকমতো, ছোট নিরাপদ image।)
**Trap:** Secrets in build args/layers: visible in image history forever.

### Q38. Kubernetes: deployment, probes, and when refuse?

> 🇧🇩 **সহজ বাংলায়:** Deployment বলে কয়টা copy চলবে, readiness probe বলে কখন traffic পাবে। ছোট app-এ Kubernetes অযথা খরচ, VPS/PaaS-ই বুদ্ধিমানের।

**What:** Deployment manages replicas/rolling updates; Service routes; readiness gates traffic, liveness restarts dead pods; requests/limits schedule and cap. **Why:** self-healing + scale across many services. **How:** rolling update with `maxUnavailable=0` + readiness = zero-downtime deploy; HPA on CPU/queue depth. **When NOT:** <5 services, one team, no platform engineer: managed PaaS/Compose.
**Interview line:** "Kubernetes pays at platform scale; below that I ship on PaaS or Compose and spend the saved ops time on the product." (বাংলা মানে: বড় platform-এ Kubernetes, ছোটতে PaaS/Compose।)
**Trap:** No resource limits → one pod starves node; memory limit too low → OOMKill loop.

### Q39. Design this app on AWS (then GCP/Azure names)?

> 🇧🇩 **সহজ বাংলায়:** Load balancer, app server/container, managed database, object storage, queue, CDN: এই ছকটা তিন cloud-এই এক, শুধু নাম বদলায়।

**What:** ALB → ECS Fargate/EC2 ASG (app, stateless) → RDS Multi-AZ (Postgres) → ElastiCache Redis → S3 + CloudFront (files/static) → SQS (jobs) → CloudWatch alarms/logs; VPC private subnets for DB, IAM roles not keys. **Why:** each tier scales/fails independently. **How:** GCP: Cloud Run + Cloud SQL + Memorystore + Cloud Storage/CDN + Pub/Sub. Azure: Container Apps + Azure SQL + Azure Cache + Blob/Front Door + Service Bus. **When NOT:** multi-cloud for a small app: egress cost + double ops.
**Interview line:** "Same architecture three clouds: load balancer, stateless app tier, managed SQL, Redis, object storage plus CDN, queue, alarms." (বাংলা মানে: ছক এক, নাম আলাদা: তিন cloud-এই বলতে পারি।)
**Trap:** DB in public subnet / security group 0.0.0.0/0: the breach headline pattern.

### Q40. GraphQL N+1 and DataLoader; security?

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা field-এর resolver আলাদা query করলে N+1 হয়, DataLoader একসাথে জড়ো করে এক query করে। গভীর query দিয়ে server আটকানো যায়, তাই সীমা দিতে হয়।

**What:** Resolver per field; DataLoader batches loads per tick. **Why:** client-shaped data without endpoint sprawl. **How:** depth/complexity limits, timeouts, persisted queries, auth in business layer per field/object. **When NOT:** simple CRUD/public cacheable API: REST.
**Interview line:** "DataLoader for N+1, complexity limits for abuse, authorization in the service layer: GraphQL is a query language, not a security model." (বাংলা মানে: N+1-এ DataLoader, অপব্যবহারে সীমা, auth service layer-এ।)
**Trap:** GraphQL errors return HTTP 200 with `errors` array: monitoring must check body.

### Q41. gRPC vs REST between services?

> 🇧🇩 **সহজ বাংলায়:** ভিতরের service-দের মধ্যে gRPC দ্রুত, contract কড়া, streaming আছে। বাইরের public API-তে REST সহজ, browser-বান্ধব, cache হয়।

**What:** Protobuf contract + codegen, HTTP/2, 4 streaming kinds, deadlines, status codes. **Why:** typed contracts catch breakage at compile time; binary payload smaller/faster. **How:** field numbers immutable, deadline on every call, retry idempotent only. **When NOT:** browser-public API without grpc-web proxy; team debugging with curl habits.
**Interview line:** "gRPC inside the platform where contracts matter, REST at the edge where humans and caches matter." (বাংলা মানে: ভিতরে gRPC, বাইরে REST।)
**Trap:** Reusing a deleted Protobuf field number: wire corruption; reserve it.

### Q42. WebSocket scaling and SSE choice?

> 🇧🇩 **সহজ বাংলায়:** WebSocket connection server-এ আটকে থাকে, তাই অনেক server হলে Redis দিয়ে message পৌঁছে দিতে হয়। একমুখী update হলে SSE সহজ।

**What:** Stateful full-duplex connections; scale via Redis pub/sub adapter + sticky or shared bus; heartbeat + backoff reconnect. **Why:** chat/collaboration needs two-way; notifications don't. **How:** rooms/channels, auth on handshake, message size/rate limits, fallback long-poll. **When NOT:** request-response dressed as socket events: REST is debuggable.
**Interview line:** "WebSocket for two-way realtime with a Redis adapter to scale, SSE for one-way push, REST for everything else." (বাংলা মানে: দুইমুখী হলে WebSocket, একমুখী হলে SSE, বাকি REST।)
**Trap:** Reconnect storm after deploy: jittered exponential backoff or self-DDoS.

### Q43. WordPress performance/security triage?

> 🇧🇩 **সহজ বাংলায়:** WordPress ধীর হলে আগে page cache, তারপর plugin যাচাই, তারপর query। নিরাপত্তায় update, কম plugin, শক্ত password/2FA, backup পরীক্ষা।

**What:** Page cache + CDN, Redis object cache, plugin audit, Query Monitor for slow queries, image optimisation. **Why:** most WP slowness is uncached PHP + plugin bloat, not WordPress core. **How:** staging updates, least-privilege roles, disable unused XML-RPC, WAF login rate-limit, restore-tested backups. **When NOT:** custom workflow/transaction core: migrate logic to Laravel, keep WP for content if needed (headless).
**Interview line:** "Cache first, plugins second, queries third; security is update discipline and least privilege, not a plugin badge." (বাংলা মানে: আগে cache, তারপর plugin, তারপর query; নিরাপত্তা মানে নিয়মিত update।)
**Trap:** Editing theme files directly: update wipes changes; child theme/hooks.

### Q44. "We use Java, you know PHP: why hire you?" (hostile)

> 🇧🇩 **সহজ বাংলায়:** শান্তভাবে প্রমাণ দিন: ধারণা মিলে যায়, আগেও stack বদলেছেন, কঠিন সমস্যা syntax না। প্রথম মাসের পরিকল্পনা আর সৎ সীমা: দুটোই বলুন।

**What/Why/How:** Full script in Part 11. Structure: concept transfer (DI/ORM/middleware mapping) → proven stack switch with real project → hard problems are data/races/queries → dated first-month plan → honest boundary if day-one Java is mandatory. **When NOT:** disparaging Java or PHP; promising expert-in-a-week.
**Interview line:** "You are hiring problem-solving depth that transfers, plus a dated plan to close the syntax gap: judge me with a trial task in your stack." (বাংলা মানে: সমস্যা সমাধানের গভীরতা কিনছেন, syntax-এর ফাঁক বন্ধের পরিকল্পনাসহ।)
**Trap:** Defensive tone. Calm + concrete beats proud + vague.

### Q45. Unknown trivia: answer without lying?

> 🇧🇩 **সহজ বাংলায়:** জানি না বলুন, নাম থেকে আন্দাজ আলাদা করে বলুন, সমতুল্য জিনিস বলুন, যাচাইয়ের অভ্যাস বলুন। ভান করলেই ধরা।

**What/Why/How:** Script A in Part 11: precise admission → equivalent in home stack → reasoned guess labelled as guess → verification habit. **When NOT:** guessing on security/transaction semantics as if fact.
**Interview line:** "I don't know that exact API; here is the equivalent I have used, my reasoned guess, and how I would verify before relying on it." (বাংলা মানে: জানি না, সমতুল্য জানি, আন্দাজ আলাদা, যাচাই করে নেবো।)
**Trap:** Confident wrong definition: trust loss spreads to every other answer.

### Q46. System design in an unknown stack: URL shortener?

> 🇧🇩 **সহজ বাংলায়:** Stack যাই হোক, ছক এক: stateless app, database-এ mapping, cache-এ গরম link, redirect-এ 302, হিসাবের জন্য queue-তে click event।

**What:** `POST /links` → generate short code (base62 of id or hash+collision check) → store mapping; `GET /:code` → cache → DB → 302 redirect; click analytics async via queue. **Why:** read-heavy (100:1), cache hit rate decides cost. **How:** estimate: 10M links, 100M redirects/day ≈ 1.2k rps avg, 5–10k peak: one app tier + Redis + Postgres replica handles it; sharding only beyond that. **When NOT:** 301 permanent if analytics/editable links needed (browser caches, clicks invisible).
**Interview line:** "Read-heavy design: cache-first redirects, async analytics, and numbers before boxes." (বাংলা মানে: পড়া বেশি, তাই cache আগে, হিসাব পরে, সংখ্যা দিয়ে শুরু।)
**Trap:** Drawing Kafka/Kubernetes for 1k rps: scale theatre loses senior points.

### Q47. Debug production slowness in a stack you barely know?

> 🇧🇩 **সহজ বাংলায়:** পদ্ধতি একই: কখন থেকে, কী বদলেছে, কোথায় সময় যাচ্ছে: app, database, নাকি network। Log আর metric আগে, code পরে।

**What:** Timeline → recent changes → golden signals (latency, traffic, errors, saturation) → isolate tier (curl timings, DB slow log, APM traces) → one hypothesis, one fix, measure. **Why:** most incidents are change-related; guessing wastes the outage. **How:** `EXPLAIN` the top query, check connection pool/lock waits, cache hit rate, downstream timeouts. **When NOT:** restarting everything first: destroys evidence.
**Interview line:** "Changes first, signals second, tier isolation third: the method transfers even when the stack does not." (বাংলা মানে: আগে পরিবর্তন, তারপর metric, তারপর স্তর আলাদা করা।)
**Trap:** Optimising code before proving which tier owns the latency.

### Q48. Testing strategy across stacks?

> 🇧🇩 **সহজ বাংলায়:** বেশি unit test, কম integration, সবচেয়ে কম e2e। আসল database দিয়ে integration test, বাইরের API mock। নাম বদলায় (PHPUnit/pytest/JUnit/Jest), ছক এক।

**What:** Pyramid: unit (logic, ms), integration (DB/HTTP boundaries, Testcontainers), e2e (critical journeys only). **Why:** fast feedback + real confidence; e2e-only suites are slow and flaky. **How:** factories/fixtures, test behaviour not implementation, CI gate, coverage as smell detector not target. **When NOT:** mocking the database in integration tests: mocked SQL proves nothing about SQL.
**Interview line:** "Many fast unit tests, real-database integration tests, few e2e journeys: same pyramid in PHPUnit, pytest, JUnit, or Jest." (বাংলা মানে: pyramid একই, শুধু tool-এর নাম বদলায়।)
**Trap:** 100% coverage of trivial getters, 0% of payment race condition.

---

## Part 14: Drills

> 🇧🇩 **সহজ বাংলায়:** পড়া শেষ না, বলতে পারা শেষ। নিচের drill-গুলো সময় ধরে মুখে বলুন। আটকালে সেই অংশে ফিরে যান: এটাই পড়ার আসল তালিকা তৈরি করে।

**Drill 1: Mapping sprint (10 min).** Cover right columns of Part 1 matrix. For each job (routing, ORM, queue, auth, cache, DI, testing) say all six framework names aloud. Pass: no pause >3 seconds per row.

**Drill 2: Hostile round (15 min).** Partner/randomiser asks Part 11 hostile questions with stacks swapped: "We use Go, you know Laravel..." / "We use Angular, you know React..." / "We use Mongo, you know Postgres..." Answer with 4-step framework, 90 seconds each. Pass: admission + equivalent + trade-off + dated plan, no bluffing, no apology loop.

**Drill 3: Trivia trap (10 min).** Ten unknown-API questions (invent plausible ones). Pass: every answer labels guess as guess and names verification step.

**Drill 4: One-week plan aloud (5 min).** Pick a random stack from coverage table; recite day-by-day plan adapted to it (its docs, its CRUD slice, its sharp edges). Pass: specific outputs per day, not "learn X".

**Drill 5: Decision defence (15 min).** Five scenarios: (a) ERP for 50 users, Dhaka team, 2 months; (b) chat app 100k concurrent; (c) ML model API; (d) bank internal system, 30 devs; (e) content site, non-tech editors. Pick stack per layer, state cost of choice. Pass: every pick justified by team/workload/ops, one honest weakness named per pick.

**Drill 6: Numbers round (5 min).** Say without notes: goroutine vs thread stack size, Kafka ordering scope, Redis eviction for cache vs queue, Core Web Vitals thresholds, virtual DOM truth, exactly-once truth. Pass: all six, with conditions.

## Exit checklist: any stack

> 🇧🇩 **সহজ বাংলায়:** নিচের সবগুলো note না দেখে বলতে পারলেই এই file শেষ। একটা বাকি থাকলে সেটাই আগামীকালের পড়া।

- [ ] I can map routing/middleware/ORM/migrations/auth/queue/cache/DI/testing across Laravel, Django, Spring Boot, NestJS, Rails, ASP.NET Core without notes.
- [ ] I can compare PHP, Python, Java, Go, C#, Ruby, Rust, TypeScript on typing, concurrency, memory, ecosystem: with one honest weakness each.
- [ ] I can explain React vs Vue vs Angular vs Svelte update models and pick SSR/SSG/ISR/CSR per page with Core Web Vitals numbers.
- [ ] I can choose among MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch by access pattern and defend system-of-record.
- [ ] I can compare Flutter, React Native, native with shared-code percentage honesty and offline/push/secure-storage concepts.
- [ ] I can place REST, GraphQL, gRPC, WebSocket/SSE by client shape, including N+1/DataLoader and deadline/reconnect failure modes.
- [ ] I can contrast Kafka vs RabbitMQ vs Redis queue: routing, ordering scope, replay, acks, lag/DLQ, exactly-once truth.
- [ ] I can describe Docker multi-stage builds, Kubernetes objects/probes, and refuse Kubernetes with reasons below platform scale.
- [ ] I can draw the same cloud architecture in AWS, GCP, and Azure names.
- [ ] I can triage WordPress performance/security and state when custom Laravel or headless wins.
- [ ] I can recite transferable fundamentals: HTTP, SQL, OOP, DSA costs, system design blocks, OWASP, testing pyramid, Git bisect, Linux triage, debugging method.
- [ ] I can run the 4-step "I don't know X" framework and 1-week plan for any stack in the coverage table, aloud, in 90 seconds.
- [ ] I can answer "we use Java, you know PHP, why hire you?" calmly with transfer proof, dated plan, and honest boundary.
- [ ] I never bluff trivia: guess labelled, equivalent named, verification stated.

⬅ [README](../README.md) · [Visual poster](../visuals/any-stack.md) · [Audio script](../audio/scripts/any-stack.md) · [Glossary](../glossary-bangla.md) · [Laravel/PHP](laravel-php.md) · [Node/TypeScript](node-typescript.md) · [React/Next.js](react-nextjs.md) · [SQL](sql.md)
