# Any Stack: Visual Cockpit — Every Door, Same Furniture

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/any-stack.md) · [Audio script](../audio/scripts/any-stack.md) · [Glossary](../glossary-bangla.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে ONE GLANCE আর HERO MAP, তারপর একটা করে matrix।
> প্রতিটা matrix-এর ডানদিক ঢেকে নিজে বলো — নাম মনে পড়লেই শেখা হয়েছে।
> 🔴 trap (ফাঁদ) · 🟢 কখন ব্যবহার · 🟡 সাবধান/খরচ · 🔵 মুখে বলার লাইন (বাংলা মানেসহ)।
> মূল মন্ত্র: নাম বদলায়, কাজ বদলায় না — route, guard, controller, model, queue, cache, test।

**Memory Palace: THE TRANSLATION HALL** — 31 doors, different nameplates, same 9 pieces of furniture inside.
> Legend: 🔴 trap | 🟢 use when | 🟡 careful/cost | 🔵 say aloud | Q# = topic file question
> Home stack anchor: **Laravel · Node/TypeScript · React/Next · PostgreSQL** — every foreign name maps back to these four.

**সূচি (Contents):**

- [ONE GLANCE: any stack in one wall](#one-glance-any-stack-in-one-wall)
- [HERO MAP: unknown name to senior answer](#hero-map-unknown-name-to-senior-answer)
- [1 BACKEND MATRIX: 6 frameworks × 15 jobs](#1-backend-matrix-6-frameworks--15-jobs)
- [2 SUB-CONCEPT MAP: N+1, transaction, retry, schedule](#2-sub-concept-map-n1-transaction-retry-schedule)
- [3 LANGUAGE MATRIX: typing, concurrency, memory](#3-language-matrix-typing-concurrency-memory)
- [4 FRONTEND MATRIX: React, Vue, Angular, Svelte](#4-frontend-matrix-react-vue-angular-svelte)
- [5 RENDERING DECISION TREE: CSR, SSR, SSG, ISR](#5-rendering-decision-tree-csr-ssr-ssg-isr)
- [6 DATA MATRIX: MySQL, Postgres, Mongo, Redis, Elasticsearch](#6-data-matrix-mysql-postgres-mongo-redis-elasticsearch)
- [7 MOBILE MATRIX: Flutter, React Native, native](#7-mobile-matrix-flutter-react-native-native)
- [8 API MATRIX: REST, GraphQL, gRPC, WebSocket, SSE](#8-api-matrix-rest-graphql-grpc-websocket-sse)
- [9 MESSAGING MATRIX: Kafka, RabbitMQ, Redis queue](#9-messaging-matrix-kafka-rabbitmq-redis-queue)
- [10 DOCKER + KUBERNETES WALL](#10-docker--kubernetes-wall)
- [11 CLOUD MAP: AWS, GCP, Azure same architecture](#11-cloud-map-aws-gcp-azure-same-architecture)
- [12 WORDPRESS / CMS DECISION](#12-wordpress--cms-decision)
- [13 FUNDAMENTALS THAT NEVER CHANGE](#13-fundamentals-that-never-change)
- [14 I DON'T KNOW X: 4-STEP FRAMEWORK + 1-WEEK PLAN](#14-i-dont-know-x-4-step-framework--1-week-plan)
- [15 HOSTILE FOLLOW-UPS: X to Y scripts](#15-hostile-follow-ups-x-to-y-scripts)
- [16 DECISION MATRICES: when each wins](#16-decision-matrices-when-each-wins)
- [🔴 TRAP WALL](#trap-wall)
- [🔵 INTERVIEW LINES (say aloud, বাংলা মানেসহ)](#interview-lines-say-aloud-বাংলা-মানেসহ)
- [60-SECOND DRILL](#60-second-drill)
- [COVERAGE CHECKLIST: 31/31 stacks present](#coverage-checklist-3131-stacks-present)

## ONE GLANCE: any stack in one wall
> 🇧🇩 সহজ বাংলায়: পুরো any-stack এক দেয়ালে — ৯টা কাজ, প্রতিটা স্তরে কে জেতে, আর না-জানলে কী বলতে হয়।

```
┌──────────────────────── THE TRANSLATION HALL ────────────────────────┐
│ 9 JOBS   accept→route→guard→handle→validate→persist→defer→cache→prove│
│ BACKEND  Laravel/Django/Rails=convention+ActiveRecord                 │
│          Spring/ASP.NET/Nest=DI+DataMapper · Go=stdlib · FastAPI=typed│
│ LANG     typing|concurrency|memory|ecosystem decide · syntax=2 weeks  │
│ FRONTEND React=VDOM diff · Vue=Proxy track · Angular=CD+signals       │
│          Svelte=compile away · SSR/SSG/ISR per page, LCP<2.5s         │
│ DATA     Postgres/MySQL=record · Redis=speed · ES=relevance search    │
│          Mongo=document shape · cache is NEVER system of record      │
│ MOBILE   Flutter=own renderer · RN=native views · native=2× cost      │
│ API      REST=edge+cache · GraphQL=client shape · gRPC=inside         │
│          WS=2-way · SSE=1-way · DataLoader kills GraphQL N+1          │
│ MSG      Rabbit=routing+ack · Kafka=log+replay · RedisQ=app jobs      │
│          exactly-once end-to-end = myth → idempotent consumers        │
│ INFRA    Docker=box · K8s=manager (refuse <5 svc) · cloud names map   │
│ SURVIVE  admit→map equivalent→trade-off→dated plan · never bluff      │
└───────────────────────────────────────────────────────────────────────┘
```
| Anchor | Truth in one line |
|---|---|
| Nameplate vs furniture | Framework name changes; 9 jobs never do |
| Translation, not memorisation | Unknown tool → which job? → home equivalent |
| Defaults are the difference | N+1, isolation level, singleton state — defaults bite |
| Honesty is the strategy | Precise admission + plan beats bluff, every follow-up |
| Numbers over adjectives | 101 queries, 2KB goroutine, LCP 2.5s, lag metric |

## HERO MAP: unknown name to senior answer
> 🇧🇩 সহজ বাংলায়: অচেনা নাম শুনলে আতঙ্ক না — কোন স্তরের জিনিস বের করো, নিজের stack-এর সমতুল্য বলো, trade-off বলো, শেখার তারিখ দাও।

```mermaid
flowchart TD
    A["Interviewer names X<br/>you have never run it"] --> B{"Which of the 9 jobs?<br/>route guard persist defer cache UI"}
    B --> C["Equivalent in home stack<br/>Laravel / Node / React / Postgres"]
    C --> D["One mechanism detail<br/>how it actually works"]
    D --> E["Trade-off + failure mode<br/>N+1, lag, leak, stampede"]
    E --> F["Honest limit, precise<br/>not production / read-only / mapped"]
    F --> G["1-week plan with outputs<br/>docs, slice, failure drill, ticket"]
    G --> H["Offer proof<br/>trial task in their stack"]
    B -.->|"cannot place it"| I["Ask one classifying question<br/>which layer does it replace?"]
    I --> C
```

## 1 BACKEND MATRIX: 6 frameworks × 15 jobs
> 🇧🇩 সহজ বাংলায়: ছয় framework-এর প্রতিটা কাজের নাম পাশাপাশি। এক column জানলে বাকি পাঁচটা শুধু নাম বদলানো।

| Job | Laravel | Django | Spring Boot | NestJS | Rails | ASP.NET Core |
|---|---|---|---|---|---|---|
| Routing | `Route::get` | `urls.py path()` | `@GetMapping` | `@Get()` | `resources` | `[HttpGet]`/minimal |
| Handler | Controller | View (≠template!) | `@RestController` | Controller | Action | Action/endpoint |
| Guard | Middleware | Middleware list | Filter chain+Security | Guards/pipes/interceptors | Rack+`before_action` | Middleware pipeline |
| ORM | Eloquent AR | Django ORM AR | JPA/Hibernate DM | Prisma/TypeORM | ActiveRecord AR | EF Core DM |
| Migrations | Artisan migrate | makemigrations | Flyway/Liquibase | Prisma Migrate | db:migrate | EF migrations |
| Validation | Form Request | Forms/DRF serializer | `@Valid` | DTO+class-validator | Strong params | Annotations/FluentValidation |
| Auth | Sanctum/Passport | contrib.auth/SimpleJWT | Spring Security | Passport+JWT guard | Devise | Identity/JWT bearer |
| Queue | Horizon/Redis | Celery | AMQP/Kafka/@Async | BullMQ | Sidekiq | Hangfire |
| Cache | Cache facade | Cache framework | `@Cacheable` | cache-manager | Rails.cache | IDistributedCache |
| DI | Service container | none (explicit) | IoC container | DI providers | none (convention) | Built-in DI |
| Template | Blade | Django/Jinja2 | Thymeleaf/API | API-first | ERB/Hotwire | Razor |
| CLI | Artisan | manage.py | Initializr/Maven | Nest CLI | rails generate | dotnet CLI |
| Tests | PHPUnit/Pest | TestCase/pytest | JUnit/MockMvc | Jest/supertest | RSpec/Minitest | xUnit |
| Admin | Filament/Nova | **built-in** 🟢 | Actuator (ops) | none | ActiveAdmin | none |
| Runtime | FPM shared-nothing | WSGI/ASGI workers | JVM threads/virtual | Event loop 1 proc | Puma+GVL | Kestrel async pool |

AR = Active Record (model saves itself) · DM = Data Mapper (context/repository tracks + flushes).
🔵 *"Laravel, Django, Rails are convention-first Active Record; Spring, ASP.NET, Nest are DI-first Data Mapper — same journey, different defaults."* (বাংলা: প্রথম তিনটা convention, পরের তিনটা DI; যাত্রা এক, default আলাদা।)
🔴 Trap: "ORMs are all the same" → follow-up is N+1 + transaction boundary. Answer with eager-load names (next wall).

## 2 SUB-CONCEPT MAP: N+1, transaction, retry, schedule
> 🇧🇩 সহজ বাংলায়: Interview-র আসল প্রশ্ন এই ছোট matrix-এ: N+1 কীভাবে আটকাও, transaction কীভাবে, job retry কীভাবে — প্রতিটা stack-এ নামসহ।

| Concept | Laravel | Django | Spring | Nest | Rails | ASP.NET |
|---|---|---|---|---|---|---|
| Eager load | `with()` | `select_related`/`prefetch_related` | `JOIN FETCH`/`@EntityGraph` | Prisma `include` | `includes` | `.Include()` |
| Transaction | `DB::transaction` | `atomic()` | `@Transactional` | `$transaction` | `transaction do` | SaveChanges unit-of-work |
| Job retry | tries+backoff+failed_jobs | Celery autoretry | Spring Retry+DLQ | BullMQ attempts | Sidekiq dead set | Hangfire retries |
| Rate limit | `throttle` | DRF throttling | Bucket4j/gateway | throttler | rack-attack | rate limiter middleware |
| Upload | Storage S3 disk | FileField+storages | MultipartFile+S3 | Multer+S3 | Active Storage | IFormFile+Blob |
| Schedule | Scheduler cron | Celery beat | `@Scheduled` | schedule cron | Sidekiq-cron | Hangfire recurring |
| WebSocket | Reverb/Pusher | Channels ASGI | STOMP | Gateways | Action Cable | SignalR |
| N+1 detector | preventLazyLoading | Debug Toolbar | SQL log/statistics | query log | bullet gem | EF logging |

```
N+1 MATH: 100 orders × 1 customer query = 101 queries · eager = 2 queries
          5ms round-trip → 505ms vs 10ms. Same bug, 6 costumes.
```
🔵 *"For any framework I ask: routing, auth, eager loading, job retry, migration rollback."* (বাংলা: পাঁচ প্রশ্নেই framework চেনা যায়।)

## 3 LANGUAGE MATRIX: typing, concurrency, memory
> 🇧🇩 সহজ বাংলায়: Language-এর আসল পার্থক্য তিন অক্ষে: type কখন ধরা পড়ে, একসাথে কাজ কীভাবে, memory কে পরিষ্কার করে। বাকি syntax।

| Lang | Typing | Concurrency | Memory | Deploy | 🟢 Wins | 🔴 Watch |
|---|---|---|---|---|---|---|
| PHP 8 | dynamic+gradual | FPM shared-nothing | per-request arena | FPM+nginx, cheap host | business web, WP | daemon/WS awkward |
| Python | dynamic+hints | GIL; asyncio I/O; multiprocess CPU | GC refcount | uvicorn/gunicorn | API+ML/data | raw CPU 10–50× slow |
| Java | static strong | threads; virtual threads 21+ | JVM GC G1/ZGC | fat jar/container | enterprise scale | ceremony, footprint |
| Go | static, implicit interfaces | goroutines+channels, context | GC low-pause | single static binary | network svc, infra | `if err` verbosity |
| C# | static, LINQ, async | thread pool+Task | CLR GC | .NET/Kestrel, AOT | enterprise, Unity | MS ecosystem gravity |
| Ruby | dynamic duck | GVL; processes CPU | GC | Puma/Bundler | prototype CRUD | speed, hiring pool |
| Rust | static ownership/borrow | Send/Sync, Tokio async | **no GC**, Option/Result | native binary, Cargo | systems, WASM, CLI | steepest curve |
| TS/JS | dynamic+static layer | event loop, workers CPU | V8 GC | Node/browser same lang | full-stack, realtime | runtime type holes |

```
NUMBERS: platform thread stack ~512KB–1MB · goroutine ~2–8KB start
         100k idle connections: Go/Node routine · thread-per-request = project (pre-virtual)
         PHP leak dies with request · Octane/queue worker leak lives → recycle workers
```
🔵 *"Typing, concurrency, memory, ecosystem decide fit; syntax is a two-week problem."* (বাংলা: চার অক্ষেই সিদ্ধান্ত, syntax দুই সপ্তাহ।)
🔴 Slogan trap: "PHP dead / Java slow / Python can't scale" → answer workload + counterexample, never repeat slogan.

## 4 FRONTEND MATRIX: React, Vue, Angular, Svelte
> 🇧🇩 সহজ বাংলায়: চারটার কাজ state বদলালে screen বদলানো; কৌশল আলাদা — diff, track, check, compile।

| Job | React/Next | Vue/Nuxt | Angular | Svelte/Kit |
|---|---|---|---|---|
| Component | function+JSX | SFC `.vue`, Composition | class+decorator, standalone | `.svelte`, runes `$state` |
| Reactivity | re-render+VDOM diff | Proxy fine-grained track | change detection+signals | compile-time assignment |
| Global state | Zustand/Redux/Context | Pinia | services/RxJS/NgRx | stores/runes modules |
| Server state | TanStack Query/SWR | useFetch/TanStack Vue | HttpClient+RxJS | `load` functions |
| Routing | Next App Router | Vue Router/Nuxt files | Angular Router lazy | Kit file routing |
| SSR/SSG | Next SSR/SSG/ISR/RSC | Nuxt hybrid | Angular SSR | Kit adapters |
| Forms | RHF+Zod controlled | `v-model` | reactive forms | `bind:value`, actions |
| TS | excellent | excellent | mandatory deepest | good |
| Curve | medium, choices hard | gentlest | steepest | gentle |
| Bundle | runtime+VDOM | smaller runtime | largest baseline | smallest, no runtime |
| Hiring | largest | large Asia/EU | enterprise/bank/gov | smallest growing |

🔵 *"React diffs, Vue tracks, Angular checks with signals, Svelte compiles away — same component model."* (বাংলা: component এক, update কৌশল আলাদা।)
🔴 "VDOM faster than DOM" FALSE → direct DOM faster per update; VDOM win = dev model+batching+RN reuse.
🔴 Index-as-key reorder bug · destructuring `reactive()` kills tracking · RxJS nested subscribe leak.

## 5 RENDERING DECISION TREE: CSR, SSR, SSG, ISR
> 🇧🇩 সহজ বাংলায়: কোন page-এ কোন rendering — SEO, freshness, login — এই তিন প্রশ্নেই সিদ্ধান্ত।

```mermaid
flowchart TD
    A["New page: how to render?"] --> B{"Behind login?<br/>SEO irrelevant"}
    B -->|Yes| C["CSR / SSR shell<br/>dashboard, admin"]
    B -->|No| D{"Content changes<br/>how often?"}
    D -->|"Rarely: marketing, docs"| E["SSG build-time<br/>fastest, CDN"]
    D -->|"Minutes-hours: product, listing"| F["ISR revalidate 60s<br/>fresh-enough + fast"]
    D -->|"Per request: price, stock, personal"| G["SSR per request<br/>fresh, TTFB cost"]
    C --> H["Hydration: server HTML<br/>+ client JS attaches"]
    E --> H
    F --> H
    G --> H
    H --> I["Mismatch traps: Date, Math.random,<br/>window access server vs client"]
```
```
CORE WEB VITALS (quote exactly): LCP < 2.5s · INP < 200ms · CLS < 0.1
CSR blank→JS renders (SEO ✗) · SSR fresh+server cost · SSG fastest+stale · ISR SSG+background refresh
Streaming SSR: shell first, slow parts stream (Suspense) · RSC: server comp = 0 client JS
```
🔵 *"Rendering mode per page by freshness and SEO, server components by default, client where interaction lives."* (বাংলা: page অনুযায়ী rendering, default server।)

## 6 DATA MATRIX: MySQL, Postgres, Mongo, Redis, Elasticsearch
> 🇧🇩 সহজ বাংলায়: মূল খাতা SQL, গতি Redis, search Elasticsearch, document আকৃতি Mongo। Cache কখনো মূল খাতা না।

| | MySQL InnoDB | PostgreSQL | MongoDB | Redis | Elasticsearch |
|---|---|---|---|---|---|
| Model | relational | relational+JSONB | documents BSON | in-memory structures | inverted index |
| Txn | ACID | ACID MVCC SSI | multi-doc ACID, cost | atomic commands/Lua | none, ~1s refresh |
| Isolation default | REPEATABLE READ | READ COMMITTED | readConcern snapshot | serial execution | near-real-time |
| Indexes | B-tree, fulltext | B-tree/GIN/GiST/partial/expr | B-tree/compound/text/TTL | internal; RediSearch | inverted+doc values |
| Scale | replicas; Vitess shard | replicas, partition, Citus | native shard+replica set | cluster hash slots | shards+replicas |
| Schema | strict | strict, rich constraints | flexible+validation | none, key= schema | mapping, field explosion 🔴 |
| Killer | ubiquity, cheap host | correctness+features | nested 1-read, shard | sub-ms, queue/pubsub/lock | BM25 relevance+facets |
| Weakness | fewer features | vacuum/bloat care | joins weak, no FK, 16MB cap | RAM cost, not record | ops weight, not record |
| Home equiv | Laravel default | first choice | JSONB covers many | cache/queue backend | tsvector/pg_trgm small |

```
REDIS STRUCTURES: string=cache/counter hash=session list=queue zset=leaderboard/delay
                  stream=consumer groups pub/sub=fire-forget HLL=approx count
CACHE-ASIDE: read cache→miss→DB→set TTL · delete-on-write · jitter TTL · stampede lock hot key
EVICTION: allkeys-lru cache instance ≠ noeviction queue instance (mixing = outage 🔴)
MONGO: embed bounded+read-together (order items) · reference shared/unbounded (user, catalogue)
ES: analyzer index-time = query-time or zero results · shard target tens of GB · alias reindex
```
🔵 *"Postgres/MySQL is the record; Redis for speed; ES when relevance outgrows Postgres FTS; Mongo when document-shaped."* (বাংলা: মূল খাতা SQL, বাকিরা সাহায্যকারী।)
🔴 "NoSQL scales, SQL doesn't" → sharded SQL fleets exist; wrong shard key kills Mongo too.

## 7 MOBILE MATRIX: Flutter, React Native, native
> 🇧🇩 সহজ বাংলায়: Flutter নিজে আঁকে, React Native native অংশ চালায়, native দ্বিগুণ খরচে পূর্ণ শক্তি। Shared code ৭০-৮৫%, ১০০% কখনো না।

| | Flutter | React Native | Native Kotlin/Swift |
|---|---|---|---|
| Language | Dart | TypeScript/React | Kotlin/Swift |
| UI | widget tree, own renderer | React→native views Fabric | Compose/SwiftUI |
| State | Riverpod/Bloc/Provider | Zustand/Redux+Query | ViewModel+StateFlow |
| Native access | platform channels/plugins | TurboModules/Expo modules | direct, day-one |
| Updates | store (shorebird niche) | OTA JS only 🟢 | store only |
| Size/perf | ~15–25MB base, 60/120fps | near-native, JS thread watch | best, smallest |
| Team reuse | new language | React team direct 🟢 | 2 specialist teams |

```
EVERY MOBILE INTERVIEW: offline-first+sync conflict policy · FCM/APNs token lifecycle
  secure storage Keychain/Keystore (never AsyncStorage tokens 🔴) · deep links
  old versions live years → API backward compatible + force-upgrade gate · crash reporting
SHARED CODE HONESTY: 70–85% business apps · platform quirks+store+native modules eat rest
```
🔵 *"Flutter draws, React Native maps to native, native costs double — choose by team and platform depth."* (বাংলা: দল আর platform দরকার দেখে বাছি।)

## 8 API MATRIX: REST, GraphQL, gRPC, WebSocket, SSE
> 🇧🇩 সহজ বাংলায়: বাইরে REST, জটিল nested-এ GraphQL, ভিতরে gRPC, দুইমুখী live-এ WebSocket, একমুখীতে SSE।

| | REST | GraphQL | gRPC | WS / SSE |
|---|---|---|---|---|
| Contract | URL+verb+status, OpenAPI | SDL schema typed | `.proto` codegen | event names+schema doc |
| Shape | server per endpoint | client exact fields | server RPC methods | server push events |
| Transport | HTTP JSON | HTTP POST JSON | HTTP/2 Protobuf binary | upgrade / HTTP stream |
| Cache | HTTP/CDN 🟢 | hard, persisted queries | no | n/a |
| Version | /v1 additive | additive, deprecate | field numbers forever 🔴 reuse | additive events |
| Failure | over/under-fetch | N+1, cost abuse, field auth | browser needs proxy | conn scale, reconnect storm |
| 🟢 Wins | public, CRUD, cache | mobile nested, many clients | internal svc, streaming | chat / notifications |

```
REST CODES: 201 created 204 empty 400 validation 401 unauthenticated 403 unauthorised
            404 409 conflict 422 Laravel validation 429+Retry-After 5xx no stack leak
IDEMPOTENCY: GET/PUT/DELETE safe-repeat · POST payment needs idempotency key
GRAPHQL: DataLoader batch=tick · depth/complexity limit · errors hide in HTTP 200 body 🔴
GRPC: unary/server-stream/client-stream/bidi · deadline every call · retry idempotent only
WS SCALE: stateful conn → Redis adapter/sticky · heartbeat · jittered backoff or self-DDoS 🔴
```
🔵 *"REST at the edge, GraphQL for client-shaped data, gRPC inside, WebSocket two-way, SSE one-way."* (বাংলা: জায়গা অনুযায়ী API বাছি।)

## 9 MESSAGING MATRIX: Kafka, RabbitMQ, Redis queue
> 🇧🇩 সহজ বাংলায়: RabbitMQ ডাকঘর (পৌঁছে শেষ), Kafka খাতা (লিখে রাখে, আবার পড়া যায়), Redis queue app-এর ভিতরের কাজে যথেষ্ট।

| | RabbitMQ | Kafka | Redis queue (Horizon/BullMQ) |
|---|---|---|---|
| Model | broker push, delete after ack | append log, pull+offset, retention | job list, worker pops |
| Routing | exchange direct/topic/fanout | topic+partition key | queue name |
| Ordering | per queue | per partition only | per queue best-effort |
| Replay | no, DLX failures | yes, reset offset 🟢 | no, failed_jobs manual |
| Throughput | 10ks msg/s low latency | millions msg/s batch | 1000s jobs/s business |
| Delivery | at-least-once ack+confirms | at-least-once; EOS limits | at-least-once |
| 🟢 Use | task routing, per-msg ack | event stream, audit, replay | email/PDF/webhook jobs |

```
CONCEPTS: idempotent consumer (dedupe id/unique constraint) · poison→DLQ after N+alert
  backpressure: Rabbit prefetch (1 slow / 50–250 fast) · Kafka lag growing = losing 🔴
  ordering scope: per entity id, global order = expensive · outbox: DB+outbox 1 txn, relay publishes
  partition=parallelism unit · consumers > partitions = idle · retention 7d common default
```
🔵 *"Rabbit for routing+acks, Kafka for log+replay, Redis queue until either demand appears; exactly-once end-to-end is a myth, idempotency is the answer."* (বাংলা: কাজ অনুযায়ী queue, idempotent consumer-ই আসল সমাধান।)

## 10 DOCKER + KUBERNETES WALL
> 🇧🇩 সহজ বাংলায়: Docker বাক্স, Kubernetes বাক্সের ম্যানেজার। ৫টার কম service হলে ম্যানেজার ভাড়া করা বিলাসিতা।

```
DOCKER: image=layers+cmd · container=running · registry=store · volume=persist · network=service DNS
  multi-stage (build tools don't ship) · manifest-first copy = layer cache 🟢
  pin base · non-root · .dockerignore secrets/node_modules/vendor · 1 process/container
  🔴 secret in layer/build-arg = readable forever · alpine musl vs glibc native pain
K8S: Pod<Deployment(replicas,rolling,rollback) · Service stable DNS · Ingress HTTP/TLS
  ConfigMap/Secret · PVC storage · HPA scale CPU/queue depth
  readiness=traffic gate (wrong=deploy downtime 🔴) · liveness=restart · startup=slow boot
  requests=schedule pack · CPU limit throttle · memory limit OOMKill 🔴
  zero-downtime: maxUnavailable=0 + readiness + rolling update
REFUSE K8S 🟢: <5 services, 1 team, no platform eng → VPS+Compose / PaaS / Cloud Run / Fargate
```
🔵 *"Kubernetes pays at platform scale; below that PaaS or Compose, ops time goes to product."* (বাংলা: বড় platform-এ K8s, ছোটতে PaaS।)

## 11 CLOUD MAP: AWS, GCP, Azure same architecture
> 🇧🇩 সহজ বাংলায়: তিন cloud-এ ছক এক, নাম আলাদা। কাজ দিয়ে মিলালে যেকোনো cloud প্রশ্নের উত্তর হয়।

| Job | AWS | GCP | Azure | Home equiv |
|---|---|---|---|---|
| VM | EC2 | Compute Engine | Virtual Machines | VPS |
| Containers | ECS/Fargate/App Runner | Cloud Run/GKE | Container Apps/AKS | Compose on VPS |
| K8s | EKS | GKE | AKS | — |
| Object store | S3 | Cloud Storage | Blob Storage | Storage disk |
| Managed SQL | RDS/Aurora | Cloud SQL/AlloyDB | Azure SQL | MySQL/Postgres |
| Function | Lambda | Cloud Functions | Azure Functions | queue job/cron |
| Queue | SQS | Pub/Sub | Service Bus | Redis queue |
| CDN | CloudFront | Cloud CDN | Front Door | Cloudflare |
| LB | ALB/NLB | Cloud LB | App Gateway | nginx |
| Identity | IAM | IAM | Entra ID+RBAC | roles+users |
| Network | VPC/SG | VPC/firewall | VNet/NSG | firewall |
| DNS | Route 53 | Cloud DNS | Azure DNS | registrar |
| Secrets | Secrets Manager | Secret Manager | Key Vault | .env dev only |
| Monitor | CloudWatch | Cloud Monitoring | Azure Monitor | logs+Sentry |

```mermaid
flowchart LR
    U["Users"] --> CDN["CDN<br/>CloudFront / Cloud CDN / Front Door"]
    CDN --> LB["Load balancer<br/>ALB / Cloud LB / App Gateway"]
    LB --> APP["Stateless app tier<br/>Fargate / Cloud Run / Container Apps"]
    APP --> DB["Managed SQL Multi-AZ<br/>RDS / Cloud SQL / Azure SQL"]
    APP --> R["Redis<br/>ElastiCache / Memorystore / Azure Cache"]
    APP --> Q["Queue<br/>SQS / Pub/Sub / Service Bus"]
    Q --> W["Workers"]
    APP --> S["Object storage<br/>S3 / Cloud Storage / Blob"]
```
```
CONCEPTS: region vs AZ (HA=spread AZs) · IAM least privilege, roles not keys 🔴
  shared responsibility: public bucket = your fault · egress fees punish cross-cloud chat
  managed vs self-host: RDS premium buys backup/failover/patching · multi-cloud small app = double ops 🔴
```
🔵 *"Same architecture, three name sets: LB, stateless app, managed SQL, Redis, object storage+CDN, queue, alarms."* (বাংলা: ছক এক, নাম তিন রকম।)

## 12 WORDPRESS / CMS DECISION
> 🇧🇩 সহজ বাংলায়: Content site-এ WordPress রাজা, জটিল logic-এ custom। WordPress-কে গালি না, সীমা বলা senior আচরণ।

| Situation | Winner | Why |
|---|---|---|
| Marketing/blog/NGO, non-tech editors, small budget | WordPress | editorial UX today, plugins |
| Shop standard catalogue | WooCommerce | payments/shipping ecosystem |
| ERP/booking/marketplace logic, workflows | Laravel custom | invariants, permissions, API perf |
| Editorial + frontend performance, budget for 2 systems | Headless WP + Next | both worlds, double maintenance |
| Docs/static | SSG | near-zero JS, no DB to patch |

```
WP CORE: hooks actions(do)+filters(modify) · themes=look plugins=behaviour · CPT+taxonomy+meta
  WP_Query/Loop · transients · /wp-json REST headless · multisite
PERF: page cache+CDN mandatory · Redis object cache · plugin count=attack surface 🔴
  wp_postmeta EAV meta queries slow · Query Monitor · image optimisation
SECURITY: update discipline · least-privilege roles · login rate-limit/WAF · XML-RPC off if unused
  backups restore-tested · child theme/hooks never edit theme files 🔴
```
🔵 *"WordPress for content-led, custom for logic-led, headless when both and budget covers two systems."* (বাংলা: content হলে WP, logic হলে custom, দুটো হলে headless।)

## 13 FUNDAMENTALS THAT NEVER CHANGE
> 🇧🇩 সহজ বাংলায়: Stack বদলায়, এগুলো থাকে। Senior interview মানে fundamentals-এর উপর production-এর চাপ।

| Fundamental | Core | Any-stack appearance |
|---|---|---|
| HTTP | methods/idempotency, status, CORS, cache ETag, TLS, HTTP/2 | identical request everywhere |
| SQL | joins, B-tree index, txn/isolation, N+1, EXPLAIN, constraints | read generated SQL always |
| OOP/design | encapsulation, composition>inheritance, DI, interfaces at boundary | service layer every framework |
| DSA | hash O(1), sort O(n log n), binary search, BFS/DFS, n=10k O(n²)=100M | pagination, dedupe, tree menu |
| System design | stateless tier, cache, queue slow work, replica, shard key, CAP trade | same blocks every design Q |
| Security OWASP | parameterise, escape XSS, CSRF token, authn≠authz, bcrypt/argon2, secrets, rate limit | verify each framework default |
| Testing | pyramid unit>integration>e2e, behaviour not implementation, CI gate | PHPUnit/pytest/JUnit/Jest/RSpec |
| Git | PR flow, rebase vs merge, bisect log2(n), no secrets in history | identical everywhere |
| Linux | process/signal/permission/systemd, df/free/top/ss, journalctl | under every deploy |
| Debugging | reproduce→changes→signals→isolate tier→1 hypothesis→fix+regression test | method transfers, traces change costume |

🔵 *"Frameworks rotate; HTTP, SQL, DSA, security, testing, debugging pay rent in every stack."* (বাংলা: fundamentals সব stack-এ কাজে লাগে।)

## 14 I DON'T KNOW X: 4-STEP FRAMEWORK + 1-WEEK PLAN
> 🇧🇩 সহজ বাংলায়: স্বীকার, সমতুল্য, trade-off, তারিখসহ পরিকল্পনা। মিথ্যা বললে পরের প্রশ্নে ধরা, এই ছাঁচে বললে শেখার ক্ষমতা প্রমাণ হয়।

```
STEP 1 ADMIT precise 5s    "Not run Kafka in production; Redis queues Horizon+BullMQ yes."
STEP 2 MAP equivalent 20s  "Same job defer+retry; Kafka=log+offsets, replay free, RedisQ cannot."
STEP 3 DEPTH 30s           "Key partitions by order id, idempotent consumer, alert on lag."
STEP 4 PLAN dated 15s      "D1-2 docs+local broker, D3 rebuild 1 job+tests, D4-5 kill/replay drills, pair before prod."
```
| Day | Do | Proof output |
|---|---|---|
| 1 | Official docs + local env | hello service running, term map notes |
| 2 | CRUD slice route→auth→DB→validation→test | 1 endpoint + passing test |
| 3 | Sharp edges: eager load, migration rollback, config, errors | N+1 fixed, rollback re-applied |
| 4 | Queue+cache+schedule in that stack | job retry + visible failure |
| 5 | Docker deploy, logs, health, failure drill | deployed URL, runbook notes |
| 6–7 | Read team codebase with map, pair small ticket | first reviewed PR small+safe |

```
TRIVIA SCRIPT: "Don't know exact API. Equivalent I used = X. Guess from name = Y, labelled guess.
                Verify in docs before relying — transaction/security semantics punish guessing."
UNKNOWN TOOL:  "Haven't used it. Which layer — queue, cache, ORM? Then home equiv = Horizon;
                my questions: retries, ordering, failure visibility?"
RATE /10:      "Production depth 3/10 mapped+read, home stack 8/10. Gap=syntax/defaults, plan=above."
🔴 apology loop · inflated 7/10 (calibrated in 1 follow-up, trust collapses) · bluffed definition
```
🔵 *"I don't bluff trivia; I map the concept, state the trade-off, give a dated plan."* (বাংলা: ভান না, মিলিয়ে বলি, তারিখসহ পরিকল্পনা দিই।)

## 15 HOSTILE FOLLOW-UPS: X to Y scripts
> 🇧🇩 সহজ বাংলায়: আক্রমণাত্মক প্রশ্নে শান্ত থাকুন, প্রমাণ দিন, সীমা সৎভাবে বলুন। রাগ বা গর্ব দুটোই হারায়।

| Hostile Q | Answer skeleton (EN) | বাংলা মানে |
|---|---|---|
| "We use Java, you know PHP. Why hire you?" | Concepts transfer (DI/JPA/filter = container/Eloquent/middleware) + proven stack switch + hard problems are data/races/queries + first-month plan + honest boundary if day-one Java mandatory | ধারণা মিলে, আগেও বদলেছি, কঠিন সমস্যা syntax না, পরিকল্পনা দিচ্ছি |
| "Everyone says learn fast. Prove it." | Real project+timeframe only + offer trial task in their stack, judge code not claim | দাবি না, কাজ দেখে বিচার করুন |
| "10-year-old X codebase, you'll be slow." | Month one yes, anyone honest; fresh-eyes tests/docs/maintenance; business rules stack-independent | প্রথম মাস ধীর সত্যি, মূল্য অন্য জায়গায় |
| "Why didn't you learn X already, senior?" | Depth where production problems were; breadth at concept level; deep when role demands, week plan | গভীরতা কাজের জায়গায়, বাকি ধারণার স্তরে |
| "Own our Spring services alone Monday?" | Alone Monday no, irresponsible any stack; pair, small tickets, own bounded service in month one with review | একা না, জোড়ায় শুরু করে মাসে দায়িত্ব |
| "Rate X /10?" | Precise low number + home high number + gap named syntax/defaults + plan | সৎ সংখ্যা, ফাঁক কোথায় বলি |

```
X→Y SWAPS (drill all): Laravel→Spring · React→Angular · Postgres→Mongo · Node→Go
  Laravel→Django · React→Vue · MySQL→Postgres · REST→GraphQL · RedisQ→Kafka · VPS→K8s
SAME SKELETON EVERY TIME: transfer map → proven switch → hard-problem depth → dated plan → boundary
```
🔵 *"Judge me with a trial task in your stack — code over claims."* (বাংলা: দাবি না শুনে কাজ দেখুন।)

## 16 DECISION MATRICES: when each wins
> 🇧🇩 সহজ বাংলায়: "কোনটা ভালো" মানেই "কোন পরিস্থিতিতে"। নিজের পছন্দের দুর্বলতা নিজে বললেই বিচারক মনে হয়, বিক্রেতা না।

| Situation | Winner | Why | Cost named aloud 🟡 |
|---|---|---|---|
| CRUD/ERP/SaaS small team fast | Laravel/Django/Rails | batteries+conventions | typing discipline manual |
| Enterprise many teams strict | Spring/ASP.NET | governance, throughput | ceremony, slower first release |
| Node team at scale | NestJS | structure/DI/guards | singleton state trap |
| ML-adjacent API | FastAPI/Django | Python ecosystem | GIL CPU limits |
| Extreme concurrency/infra | Go | goroutines, static binary | plumbing hand-written |
| Realtime 100k sockets | Node/Go | event loop/goroutines | CPU work elsewhere |
| Content editors control | WordPress | editorial UX today | plugin surface, EAV |
| Hire fast + mobile reuse | React/Next+RN | pool, ecosystem | choices overwhelm |
| Forms admin gentle onboard | Vue/Nuxt | v-model, Pinia | smaller pool than React |
| Enterprise one-way frontend | Angular | full framework | bundle, curve |
| Smallest bundle content+app | SvelteKit | compiler output | ecosystem/hiring |
| Money/relations/reports | Postgres/MySQL | ACID joins constraints | sharding manual |
| Document shape huge writes | MongoDB | embed, native shard | joins/invariants weak |
| Cache/session/limit/queue | Redis | sub-ms structures | RAM, not record |
| Relevance search facets | Elasticsearch | BM25 aggregations | ops cluster weight |
| App jobs | Redis queue | in-stack retries | no replay/routing |
| Routing+ack+DLQ | RabbitMQ | exchanges confirms | no replay |
| Event log replay audit | Kafka | retention offsets | ops weight |
| <5 svc 1 team | PaaS/Compose/Cloud Run | ship now | ceiling later |
| Many svc/teams HA mandate | Kubernetes managed | scheduling self-heal | platform job cost |

🔵 *"I choose by team, workload, ops budget — and state what my choice costs."* (বাংলা: দল, কাজ, খরচ দেখে বাছি, মূল্যটাও বলি।)
🔴 Benchmark-only justification: framework 3× JSON speed irrelevant when query=800ms. Bottleneck first.

## TRAP WALL
> 🇧🇩 সহজ বাংলায়: এই ভুলগুলোই interview শেষ করে। প্রতিটা এক লাইনে মনে রাখুন।

| 🔴 Trap | Truth |
|---|---|
| Bluff stack trivia definition | Label guess, map equivalent, verify — trust survives |
| Claim production years not owned | Week-one discovery = firing offence |
| "All frameworks same" stop there | Name 1 real default difference per stack |
| ORM without reading generated SQL | N+1 hides in every ORM costume |
| Singleton provider per-request state | Cross-user leak Nest/Spring/ASP.NET |
| JWT localStorage + no revocation plan | XSS steals; denylist makes it stateful anyway |
| async = parallel (Node/Python) | Blocking loop still blocks event loop |
| Mongo schemaless = no design | Schema moves to app code unversioned |
| Redis/ES as system of record | Cache/index loss must be rebuildable |
| Exactly-once end-to-end claim | At-least-once + idempotent + outbox |
| K8s for 2-service app | Ops theatre; PaaS ships product |
| Cloud service list as experience | Describe architecture, admit console limits |
| Sneer at WordPress/PHP | Half the market runs it; state limits+numbers |
| Benchmark worship | Bottleneck is usually DB/network |
| Apology loop / inflated rating | Precise admission once, forward motion |
| Index-as-key, COUNT(*) left join, NOT IN+NULL | Classic fundamentals traps, any stack |

## INTERVIEW LINES (say aloud, বাংলা মানেসহ)
> 🇧🇩 সহজ বাংলায়: এই লাইনগুলো মুখস্থ না করে বুঝে বলুন; প্রতিটার বাংলা মানে পাশে আছে যাতে চাপের মধ্যে অর্থ হারিয়ে না যায়।

1. 🔵 "Stacks differ in names and defaults; routing, guarding, persistence, queues, caching, testing are the same jobs." (বাংলা: নাম বদলায়, মূল কাজ একই।)
2. 🔵 "Laravel, Django, Rails: convention Active Record. Spring, ASP.NET, Nest: DI Data Mapper." (বাংলা: দুই পরিবার, যাত্রা এক।)
3. 🔵 "Typing, concurrency, memory, ecosystem decide language fit; syntax is two weeks." (বাংলা: চার অক্ষে সিদ্ধান্ত।)
4. 🔵 "React diffs, Vue tracks, Angular checks, Svelte compiles." (বাংলা: update কৌশল আলাদা।)
5. 🔵 "Postgres is the record, Redis is speed, Elasticsearch is relevance, Mongo is document shape." (বাংলা: প্রতিটার জায়গা নির্দিষ্ট।)
6. 🔵 "REST edge, GraphQL client shape, gRPC inside, WebSocket two-way, SSE one-way." (বাংলা: জায়গা অনুযায়ী API।)
7. 🔵 "Rabbit routing+ack, Kafka log+replay, Redis queue for app jobs; idempotent consumers always." (বাংলা: queue বাছাই কাজ দেখে।)
8. 🔵 "Kubernetes at platform scale, PaaS below it." (বাংলা: আকার দেখে infra।)
9. 🔵 "Same cloud architecture, three name sets." (বাংলা: ছক এক, নাম আলাদা।)
10. 🔵 "WordPress content-led, custom logic-led, headless both with budget." (বাংলা: CMS সিদ্ধান্ত পরিস্থিতিতে।)
11. 🔵 "I map unknown X to my equivalent, state trade-off, give dated plan; I never bluff." (বাংলা: ভান না, মিলিয়ে পরিকল্পনা।)
12. 🔵 "Judge me with a trial task in your stack." (বাংলা: কাজ দেখে বিচার করুন।)

## 60-SECOND DRILL
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে পুরো poster-এর সার: ৯ কাজ, দুই backend পরিবার, data-র জায়গা, API-র জায়গা, না-জানলে ছাঁচ।

```
0–10s  9 jobs: accept route guard handle validate persist defer cache prove
10–20s Backend families + eager-load names x6 (with/select_related/JOIN FETCH/include/includes/Include)
20–30s Language 4 axes + frontend 4 update models + LCP<2.5 INP<200 CLS<0.1
30–40s Data places + API places + messaging places, 1 line each
40–50s Cloud map 1 line + K8s refuse rule + WordPress rule
50–60s I-don't-know 4 steps + hostile skeleton + trial task offer
PASS: no pause >2s, every claim has number/example/condition. FAIL → return to that wall.
```

## 17 Q1–Q48 RAPID WALL: প্রতিটা প্রশ্নের এক সারি (cover → say → check)
> 🇧🇩 সহজ বাংলায়: ৪৮টা প্রশ্নের প্রতিটার মূল উত্তর আর ফাঁদ এক সারিতে। ডানদিক ঢেকে নিজে বলো; আটকালে ওই matrix wall-এ ফিরো। এটাই Q-by-Q প্রমাণ — কোনো প্রশ্ন শুধু checklist-এর নামে নেই।

| Q | প্রশ্ন | মূল উত্তর এক লাইনে | 🔴 Trap |
|---|---|---|---|
| Q1 | PHP request lifecycle | প্রতি request-এ framework boot → route → middleware → controller → response; process শেষে state শেষ (shared-nothing) | Node-এর মতো long-lived memory ধরে নেওয়া |
| Q2 | Eloquent N+1 | Loop-এ lazy relation = 1+N query; `with()` eager load, query log/`preventLazyLoading` দিয়ে ধরো | শুধু cache দিয়ে ঢাকা, query না কমানো |
| Q3 | Laravel queues | ShouldQueue job, retry+backoff, failed_jobs, Horizon; job idempotent না হলে retry-তে double কাজ | Exactly-once ধরে নেওয়া |
| Q4 | Sanctum/Passport/JWT | Sanctum = simple token/SPA cookie; Passport = full OAuth2 server; JWT = stateless signed claim, revoke কঠিন | JWT মানেই secure ভাবা |
| Q5 | Node event loop | Call stack খালি হলে phases ঘোরে: timers→pending→poll→check; microtask প্রতি ধাপের মাঝে | "Node single-threaded তাই slow" — I/O offload হয়, CPU block করে |
| Q6 | Express vs NestJS | Express = minimal, নিজে structure; Nest = opinionated DI/modules, বড় team-এ consistency | ছোট API-তে Nest-এর ভার, বড় team-এ Express-এর বিশৃঙ্খলা |
| Q7 | TS কী থেকে বাঁচায় না | Runtime data (API/JSON/user input) যাচাই করে না; types erase হয় — zod/schema validation লাগে | `as Type` cast-কে validation ভাবা |
| Q8 | Prisma/TypeORM/raw | Prisma = type-safe client+migrations; TypeORM = ActiveRecord/DataMapper দুটোই; raw = জটিল report-এ পূর্ণ নিয়ন্ত্রণ | ORM দিয়ে সব report, N+1 অদৃশ্য |
| Q9 | Django MTV+admin | Model-Template-View, batteries-included, free admin = CRUD-heavy product-এ গতি | Admin-কে public-facing ভাবা |
| Q10 | select/prefetch_related | select = FK/O2O JOIN এক query; prefetch = M2M/reverse আলাদা query+Python-এ জোড়া | উল্টোটা ব্যবহার, আবার N+1 |
| Q11 | Celery vs Laravel queue; GIL | দুটোই broker+worker+retry; GIL-এ Python thread CPU-parallel নয়, process/queue লাগে | Thread বাড়িয়ে CPU scale আশা |
| Q12 | FastAPI/Django/Flask | FastAPI = typed async API+auto docs; Django = full-stack+admin; Flask = minimal নিজে সাজাও | Framework নামে সিদ্ধান্ত, কাজের ধরনে নয় |
| Q13 | Spring DI | Constructor injection: dependency স্পষ্ট, test-এ mock সহজ, immutable | Field injection-এ লুকানো dependency |
| Q14 | JPA/Hibernate N+1 | Lazy association loop-এ query বিস্ফোরণ; fetch join/entity graph/batch size | Eager সব জায়গায় দিয়ে উল্টো বিস্ফোরণ |
| Q15 | Java virtual threads | হালকা thread, blocking code-এই বেশি concurrency; synchronized pinning সাবধান | CPU কাজে virtual thread দিয়ে গতি আশা |
| Q16 | ASP.NET pipeline+DI lifetimes | Middleware ক্রমই আচরণ; transient/scoped(per-request)/singleton lifetime মেশালে captive dependency | Scoped-কে singleton-এ ধরে রাখা |
| Q17 | EF Core vs Eloquent | EF = DataMapper+DbContext change tracking; Eloquent = ActiveRecord, model নিজেই save জানে | দুটোকে এক মানসিক মডেলে চালানো |
| Q18 | Goroutine/channel vs Node async | Goroutine = সস্তা সত্যিকারের parallel (multi-core), channel দিয়ে যোগাযোগ; Node = এক thread event loop | Goroutine leak, channel deadlock |
| Q19 | Go without framework | net/http stdlib-ই যথেষ্ট অনেক ক্ষেত্রে; error explicit return, ORM ঐচ্ছিক (sqlc/GORM) | Framework না থাকা মানেই অগোছালো নয় — structure নিজে দাও |
| Q20 | Rails vs Laravel | Laravel Rails-এর convention ধার করেছে: MVC, ActiveRecord ধাঁচ, migration, queue | "Copy" বলে ছোট করা — ecosystem/ভাষা আলাদা সিদ্ধান্ত |
| Q21 | Rust ownership | এক owner, borrow নিয়মে data race compile-time-এ ধরা; GC নেই, শেখার খরচ বেশি | সব জায়গায় Rust চাপানো |
| Q22 | React re-render | State/props/context বদলালে component আবার চলে; render≠DOM update, diff সিদ্ধান্ত নেয় | Memo সব জায়গায়; আসল খরচ না মেপে optimize |
| Q23 | Next server/client, SSR/ISR | Server component default, client শুধু interaction-এ; SSR প্রতি request, ISR cache+revalidate | সব `'use client'` করে server সুবিধা হারানো |
| Q24 | Server vs client state | Server state = cache করা দূরের সত্য (Query/SWR); client state = UI-র নিজের (useState/Zustand) | Server data Redux-এ হাতে sync |
| Q25 | Vue reactivity/Pinia | Proxy দিয়ে dependency track, granular update; Pinia = official store | React-এর re-render মডেল Vue-তে বসানো |
| Q26 | Angular DI/RxJS/CD | DI+modules, RxJS stream, change detection (signals-এ granular হচ্ছে) | Subscription unsubscribe ভুলে leak |
| Q27 | Svelte no VDOM | Compile-time-এ DOM update code বানায়, runtime framework প্রায় নেই | "ছোট মানেই সবসময় ভালো" — ecosystem/team দেখো |
| Q28 | Flutter state/platform channel | Widget tree, state উপরে তোলো (Riverpod/BLoC); native API platform channel দিয়ে | সব state এক global-এ |
| Q29 | RN architecture/OTA | JS bridge থেকে নতুন architecture (Fabric/TurboModules); OTA শুধু JS, native বদল store review লাগে | OTA দিয়ে native feature পাঠানোর আশা |
| Q30 | MySQL vs Postgres ERP | দুটোই চলে; Postgres: JSONB, CTE, constraint, extension শক্তিশালী; MySQL: সহজ hosting, পরিচিতি | ধর্মযুদ্ধ — access pattern আর team দক্ষতায় সিদ্ধান্ত |
| Q31 | Postgres MVCC/vacuum/slow query | MVCC-তে reader writer-কে আটকায় না, dead tuple vacuum সাফ করে; slow হলে EXPLAIN ANALYZE আগে | Vacuum বন্ধ করা; index আন্দাজে দেওয়া |
| Q32 | Mongo embed vs reference | একসাথে পড়া+সীমিত বাড়া = embed; আলাদা lifecycle/অসীম বাড়া = reference; টাকা/সম্পর্ক-ভারী হলে refuse | Relational data Mongo-তে জোর করে |
| Q33 | Redis invalidation/stampede | TTL+write-এ delete; stampede ঠেকাতে lock/single-flight, jitter, stale-while-revalidate | Cache-কে system of record বানানো |
| Q34 | Elasticsearch vs PG FTS | ES = relevance/fuzzy/facet scale-এ; PG FTS = যথেষ্ট অনেক ক্ষেত্রে, sync ঝামেলা নেই | ছোট search-এ ES-এর operational ভার |
| Q35 | Kafka partitions/groups/ordering | Partition-এর ভিতরে order, key দিয়ে ভাগ; consumer group-এ প্রতি partition এক consumer | Global order আশা; partition বাড়ালে key order বদলায় |
| Q36 | RabbitMQ exchange/ack/DLQ | Exchange routing key দিয়ে queue-তে পাঠায়; ack না হলে redeliver; poison message DLQ-তে | Ack আগে দিয়ে কাজ হারানো |
| Q37 | Docker image বড়/slow build | Multi-stage, slim/alpine base, layer cache ক্রম (deps আগে), .dockerignore | Root হিসেবে চালানো; latest tag |
| Q38 | K8s deployment/probes/refuse | Deployment replica+rolling update; liveness≠readiness; <5 service/ছোট team হলে refuse, compose/VM যথেষ্ট | Resume-র জন্য K8s |
| Q39 | AWS design, GCP/Azure নাম | একই architecture: LB→app→DB→cache→queue→object storage; নাম বদলায় (EC2/Compute Engine/VM, S3/GCS/Blob, RDS/Cloud SQL/Azure SQL) | Service নাম মুখস্থ, architecture নয় |
| Q40 | GraphQL N+1/DataLoader/security | Resolver প্রতি field-এ query; DataLoader batch+cache; depth/complexity limit, auth প্রতি field-এ | শুধু gateway-তে auth ধরে নেওয়া |
| Q41 | gRPC vs REST services | gRPC = typed contract, streaming, ভিতরের service-এ দ্রুত; REST = browser/public/cache-বান্ধব | Public API-তে gRPC চাপানো |
| Q42 | WebSocket scale/SSE | WS দুইমুখী, scale-এ sticky/pub-sub backplane; একমুখী push হলে SSE সহজ, auto-reconnect | সব realtime-এ WS, polling যথেষ্ট হলেও |
| Q43 | WordPress triage | Plugin/theme update, caching, image, DB autoload; security: least-privilege, backup আগে | Production-এ সরাসরি পরীক্ষা, backup ছাড়া |
| Q44 | "Java জানো না, PHP জানো — কেন নেব?" | ধারণা transfer হয়: request/DB/queue/test একই; syntax সপ্তাহের ব্যাপার, production বিচার বছরের — প্রমাণ উদাহরণে | Bluff বা আত্মরক্ষার লম্বা গল্প |
| Q45 | অজানা trivia | সৎ: "সরাসরি ব্যবহার করিনি; সমস্যাটা এভাবে ভাবব, docs-এ যাচাই করব" — পদ্ধতি দেখাও | বানানো সংজ্ঞা — একবার ধরা পড়লে সব সন্দেহ |
| Q46 | অজানা stack-এ design (URL shortener) | Stack-নিরপেক্ষ: requirement→estimate→API→data→cache→redirect; নাম পরে বসে | প্রথম মিনিটে নির্দিষ্ট product-এর নামে আটকে যাওয়া |
| Q47 | অচেনা stack-এ prod slowness | Golden signals আগে, তারপর DB/query, log, recent deploy; ভাষা নয়, স্তর ধরে নামো | আন্দাজে restart/scale |
| Q48 | Testing across stacks | Pyramid সব জায়গায়: unit বেশি, integration মাঝে, e2e কম; contract test service সীমানায় | শুধু e2e; flaky test সহ্য করা |

## 18 NUMBERS WALL: stack বদলালেও সংখ্যা বদলায় না
> 🇧🇩 সহজ বাংলায়: Interviewer নামের চেয়ে সংখ্যায় বিশ্বাস করে — এই threshold গুলো যেকোনো stack-এর উত্তরে বসে।

| সংখ্যা | মানে |
|---|---|
| LCP < 2.5s, INP < 200ms, CLS < 0.1 | Web Vitals ভালো সীমা — frontend যেকোনো framework |
| p95/p99, average নয় | Latency-র আসল ছবি; average লেজ লুকায় |
| Cache hit-এ DB query 0 | Stampede/lock ছাড়া expiry মুহূর্তে DB-তে ঝড় |
| Queue: at-least-once ধরে নাও | Idempotent consumer ছাড়া double charge/double email |
| Connection pool: (cores×2)+disk ধরনের হিসাব থেকে শুরু | Pool বড় মানেই দ্রুত নয়; DB-র সীমা আগে |
| K8s refuse < ~5 service | Operational খরচ সুবিধার চেয়ে বেশি হলে না |
| Syntax শেখা ~2 সপ্তাহ, ecosystem ~2 মাস | Q44-এর সৎ হিসাব — ধারণা transfer, idiom সময় নেয় |
| 🔵 "The names change, the jobs do not: route, guard, handle, validate, persist, defer, cache, prove." | যেকোনো অজানা stack প্রশ্নের প্রথম লাইন |

## COVERAGE CHECKLIST: 31/31 stacks present
> 🇧🇩 সহজ বাংলায়: প্রমাণ যে কোনো stack বাদ নেই — প্রতিটা এই poster-এ কোথায় আছে আর topic file-এ কোন প্রশ্নে।

| # | Stack | Poster wall | Topic Q |
|---|---|---|---|
| 1 | PHP/Laravel | 1,2,3 | Q1–Q4 |
| 2 | Node/Express/Nest | 1,2,3 | Q5–Q8 |
| 3 | Python/Django/FastAPI | 1,2,3 | Q9–Q12 |
| 4 | Java/Spring | 1,2,3 | Q13–Q15 |
| 5 | C#/.NET ASP.NET Core | 1,2,3 | Q16–Q17 |
| 6 | Go | 3,16 | Q18–Q19 |
| 7 | Ruby/Rails | 1,2,3 | Q20 |
| 8 | Rust basics | 3 | Q21 |
| 9 | React/Next | 4,5 | Q22–Q24 |
| 10 | Vue/Nuxt | 4,5 | Q25 |
| 11 | Angular | 4,5 | Q26 |
| 12 | Svelte/SvelteKit | 4,5 | Q27 |
| 13 | Flutter | 7 | Q28 |
| 14 | React Native | 7 | Q29 |
| 15 | MySQL | 6 | Q30 |
| 16 | PostgreSQL | 6 | Q31 |
| 17 | MongoDB | 6 | Q32 |
| 18 | Redis | 6,9 | Q33 |
| 19 | Elasticsearch | 6 | Q34 |
| 20 | Kafka | 9 | Q35 |
| 21 | RabbitMQ | 9 | Q36 |
| 22 | Docker | 10 | Q37 |
| 23 | Kubernetes | 10 | Q38 |
| 24 | AWS | 11 | Q39 |
| 25 | GCP | 11 | Q39 |
| 26 | Azure | 11 | Q39 |
| 27 | GraphQL | 8 | Q40 |
| 28 | gRPC | 8 | Q41 |
| 29 | WebSocket (+SSE) | 8 | Q42 |
| 30 | WordPress/CMS | 12 | Q43 |
| 31 | Fundamentals HTTP/SQL/OOP/DSA/design/security/testing/Git/Linux/debug | 13 | Q44–Q48 |

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/any-stack.md) · [Audio script](../audio/scripts/any-stack.md) · [Glossary](../glossary-bangla.md)
