# System Design Interview Course

## [bn] প্রথম এক মিনিটের রোডম্যাপ

আসসালামু আলাইকুম। আজ system design একটানা শুনব। প্রথমে চল্লিশ minute এর নির্দিষ্ট ক্রম। তারপর requirements আর হিসাব। তারপর scaling এর হাতিয়ার। Load balancer, stateless app, CDN, cache, database scaling, SQL বনাম NoSQL, queue, outbox, rate limiter, consistent hashing, CAP, replication, idempotency, monolith বনাম microservices, saga, observability, security। তারপর দশটা drill। URL shortener, notification, chat, file upload, job scheduler, payment, autocomplete, multi tenant ERP, voice AI receptionist, RAG। শেষে news feed আর collaborative editor এর ধারণা, আর শেষ পাঁচ minute কীভাবে শেষ করবে। একটা মন্ত্র মনে রাখো। আগে clarify, তারপর সংখ্যা, তারপর সহজ design, তারপর API আর data, তারপর happy path, তারপর দুই তিনটা deep dive, শেষে failure আর খরচ। Kafka, microservices, sharding দিয়ে শুরু করা মানে rickshaw না গুনে flyover বানানো।

কয়েকটা শব্দ পরিষ্কার করি। QPS মানে প্রতি second এ request। Latency মানে একটা request এর সময়। Throughput মানে প্রতি second এ শেষ হওয়া request। Bottleneck মানে সবচেয়ে সরু জায়গা, যেটা পুরো system আটকে দেয়। SPOF মানে single point of failure, একটা জিনিস মরলেই সব শেষ। Trade-off মানে একটা পেলে আরেকটা ছাড়তে হয়। বিনামূল্যে জয় নেই।

## [bn] চল্লিশ minute এর framework, requirements, হিসাব

চল্লিশ minute এর ক্রম মুখস্থ করো। প্রথম পাঁচ minute requirements আর out of scope। পরের পাঁচ minute non-functional আর estimates। পরের পাঁচ minute API আর data model। তারপর দশ minute high level design, happy path। তারপর পনেরো minute deep dive, মাত্র দুই তিনটা। শেষ পাঁচ minute bottleneck, failure, evolution, খরচ, monitoring। পঁয়তাল্লিশ minute এর round হলে শেষ অংশটা আলাদা রাখো। পঁচিশ minute হলে সব ছোট করো, কিন্তু requirements আর estimates বাদ দিও না। শুরুতেই পরিকল্পনা মুখে বলো। আগে scope, তারপর হিসাব, তারপর API data, তারপর happy path, তারপর সবচেয়ে কঠিন অংশ। Interviewer process আগে মাপে। Clarification ছাড়া ঠিক design junior শোনায়। সহজ design আর পরিষ্কার trade-off senior শোনায়। দশ হাজার user দিয়ে Google scale বানানো over engineering। সেটা senior ব্যর্থতা, bonus নয়। Notification system বললেই Kafka আঁকা দুর্বল। আগে জিজ্ঞেস করো email, SMS, push, in-app কোনটা। দিনে কত। Duplicate চলবে কিনা।

Functional মানে system কী করবে। URL ছোট করা, order তৈরি, message পাঠানো। Non-functional মানে কত ভালো করবে। নিরানব্বই দশমিক নয় শতাংশ available। Redirect একশো millisecond এর নিচে। ডেটা কখনো হারাবে না। দ্বিতীয়টাই architecture ঠিক করে। Payment হারানো চলবে না বললে transaction আর idempotency আসে। Feed পুরনো হলেও চলবে বললে cache আসে। জিজ্ঞেস করো user কত, daily active কত। Read write অনুপাত কত। Latency target p95 কত। Availability কত। Consistency কেমন, সবাই একই ডেটা সঙ্গে সঙ্গে দেখবে কিনা। Retention কতদিন। Region বা আইনের বাধা আছে কিনা। Out of scope মুখে বলো, analytics আর admin panel আজ নয়। চার ছয়টা প্রশ্ন, বিশটা নয়। Interviewer বললে তুমি ঠিক করো, assumption মুখে বলে এগিয়ে যাও। ERP inventory তে consistency কড়া, stock এর বেশি বিক্রি নয়। Social feed এ eventual চলবে। Non-functional তালিকা করে পরে ব্যবহার না করলে নম্বর কাটে।

হিসাব মোটামুটি হলেই চলবে। দশ গুণ কাছাকাছি যথেষ্ট, কারণ সিদ্ধান্ত সেই অনুযায়ী বদলায়। এক দিন প্রায় ছিয়াশি হাজার চারশো second, প্রায় এক লাখ। তাই দিনে দশ কোটি request মানে গড়ে প্রায় এক হাজার QPS। Peak গড়ের দুই তিন গুণ। Sale বা event এ দশ গুণ হতে পারে। Storage মানে দিনে item, গুণ মাপ, গুণ দিন, গুণ replication। দিনে এক কোটি URL, প্রতি row পাঁচশো byte, দিনে পাঁচ gigabyte, বছরে প্রায় এক দশমিক আট terabyte। Bandwidth মানে QPS গুণ response এর মাপ। দশ হাজার QPS, দশ kilobyte response, প্রতি second একশো megabyte। File ingress আলাদা হিসাব। দিনে দশ লাখ file, গড়ে দুই megabyte, দিনে দুই terabyte। এই এক সংখ্যাই database এ file রাখার ধারণা মেরে দেয়। Connection QPS নয়। দশ লাখ খোলা WebSocket এর খরচ memory আর file descriptor। Cache এর মাপ hot set দিয়ে। আশি বিশ নিয়ম, অল্প ডেটায় বেশিরভাগ read। সংখ্যা দিয়ে পছন্দ যুক্তি দাও। একশো QPS এ এক server আর Postgres। এক লাখ QPS এ cache, replica, হয়তো sharding। পাঁচ minute এর বেশি গণিতে নয়। নিখুঁত সংখ্যার ভান নয়, roughly, about বলো। Peak ভুলে গেলে sale এর দিন system মরবে। Availability র নয় মনে রাখো। নিরানব্বই দশমিক নয় শতাংশ মানে বছরে প্রায় আট দশমিক আট ঘণ্টা বন্ধ। নিরানব্বই দশমিক নয় নয় মানে বছরে প্রায় বাহান্ন minute। দ্বিতীয়টা দশ গুণ কষ্ট। Latency র সিঁড়ি মনে রাখো। RAM nanosecond, SSD microsecond, একই datacenter network প্রায় শূন্য দশমিক পাঁচ millisecond, disk seek দশ millisecond, মহাদেশ পেরোলে একশো পঞ্চাশ millisecond। প্রতিটা architecture সিদ্ধান্ত ডেটাকে এই সিঁড়িতে উপরে তোলা।

## [bn] API, data model, high level design

API আর data model এ তিন ছয়টা endpoint লেখো। Method, path, request, response। Table এ primary key, জরুরি column, index, সম্পর্ক। API দেখায় product বোঝো। Schema দেখায় data access pattern বোঝো। ওটাই database বাছাইয়ের আসল চালক। URL shortener এ POST urls, long url দিলে short code। GET code দিলে তিনশো দুই redirect, Location এ long url। Table urls, code primary key, long url, user id, created at, expires at। Hot access pattern মুখে বলো। শুধু code দিয়ে খোঁজা, তাই key value friendly, cache first। REST default। Server push লাগলে WebSocket, chat, presence, live voice। Client অনুযায়ী আকার অনেক বদলালে GraphQL। Order API তে idempotency key header, যাতে retry তে দুবার টাকা না কাটে। বিশটা endpoint আঁকা ফাঁদ। Primary key ছাড়া schema, lookup column এ index ছাড়া schema, ফাঁদ।

High level design মানে বাক্স আর তীরে happy path। Client থেকে CDN, load balancer, stateless app, cache, database। ধীর কাজ queue হয়ে worker এ। একটা request শুরু থেকে শেষ মুখে বলে যাও। প্রতিটা ধাপ কেন আছে বলো। কোনটা stateless, app। কোনটা stateful, database, cache, queue। Read path বলো। CDN, load balancer, app, Redis, miss হলে Postgres। Write path বলো। App, Postgres আগে, outbox একই transaction এ, cache key মোছা, queue তে email। সহজ দিয়ে শুরু করো। CDN, queue, replica তখনই যোগ করো যখন সংখ্যা বা requirement দাবি করে। কোন সংখ্যা দাবি করল, সেটা বলো। দশটা microservice বাক্স এঁকে কার ডেটা কে রাখে না বললে নম্বর নেই। Interviewer মাঝে থামিয়ে deep dive এ নেবে। সেটা ভালো, তার দিকে যাও।

## [en] Interview lines for the framework

Let me clarify scope and scale first, then I will design the simplest version that works and evolve it.

Functionally this, non-functionally I will assume read heavy, p95 under two hundred milliseconds, and strong consistency only for money and stock.

Average is about one thousand QPS, peak maybe three thousand, so a single well indexed Postgres plus cache is enough to start.

The hot access pattern is point lookup by code, so I optimise for that and keep everything else secondary.

Start simple, stateless app tier behind a load balancer, Postgres as source of truth, Redis only for the hot read path.

## [bn] এই লাইনগুলোর মানে

মানে, আগে scope আর scale, তারপর সবচেয়ে সহজ চলনসই design, তারপর বাড়ানো। কাজটা এই, মানের দিক থেকে read বেশি, p95 দুশো millisecond এর নিচে, টাকা stock এ strong consistency। গড়ে এক হাজার QPS, peak তিন হাজার, index ওয়ালা Postgres আর cache যথেষ্ট। সবচেয়ে বেশি চলা পথটা দ্রুত করো। Stateless app, Postgres মূল সত্য, Redis শুধু গরম read পথে।

## [bn] Scaling এক, vertical, horizontal, load balancer, stateless, CDN

Vertical scaling মানে একই machine বড় করা। বেশি CPU, বেশি RAM। সহজ, code বদল লাগে না। কিন্তু ছাদ আছে, আর একটাই machine মানে SPOF। Horizontal মানে machine বাড়ানো, কাজ ভাগ করা। দূর পর্যন্ত যায়, কিন্তু app stateless হতে হবে, shared state বাইরে থাকতে হবে। ক্রমটা মনে রাখো। প্রথমে vertical, সস্তা। তারপর app stateless করো। Session Redis এ, file object storage এ। তারপর load balancer এর পেছনে app বাড়াও। Database প্রথমে vertical, সবচেয়ে বড় নিরাপদ instance। App tier প্রায় সবসময় horizontal। Session file disk এ রেখে দ্বিতীয় server বসালে user এলোমেলো logout হবে। শুধু server বাড়াও বলা, state প্রতি server এ রেখে, ফাঁদ।

Load balancer request ছড়িয়ে দেয়। L4 transport স্তরে, IP আর port দেখে, দ্রুত, HTTP দেখে না। L7 application স্তরে, URL, header, cookie দেখে, TLS শেষ করতে পারে, rewrite করতে পারে। সাধারণ web API তে L7। Raw TCP বা অতি বেশি throughput এ L4। Algorithm মনে রাখো। Round robin সমান server এ। Least connections লম্বা request এ, voice বা WebSocket। Weighted বড় server বেশি পাবে। Consistent hashing একই user একই server এ, যখন লাগে। Health check, load balancer প্রতি instance এর health endpoint ডাকে। অসুস্থ instance traffic পাবে না। Deploy এর সময় drain, চলমান request শেষ করবে, নতুন নেবে না। Zero downtime release। Sticky session শেষ উপায়। Balance আর failover ভাঙে। Load balancer নিজেই SPOF হতে পারে। Managed load balancer বা জোড়া failover। Health check শুধু process চলছে দেখলে হবে না, dependency মরে থাকলেও ধরা পড়তে হবে।

Stateless app মানে যেকোনো server যেকোনো request নিতে পারে। User এর ডেটা শুধু ওই server এ আটকে নেই। State থাকে database, Redis, object storage, বা token এ। JWT বা Redis session। Upload S3 ধরনের storage এ। Cache shared Redis এ। Config environment থেকে। Log বাইরে পাঠানো। তাহলে horizontal scaling সহজ, deploy সহজ, crash এ ডেটা হারায় না। Server দুপুরে মরলে পরের request অন্য server এ যাবে, user টের পাবে না। ব্যতিক্রম WebSocket আর voice। Connection stateful। Sticky routing বা session registry লাগবে। Presence key তে কোন user কোন server এ, TTL সহ। প্রতি server এ আলাদা in memory cache, invalidation ছাড়া, সূক্ষ্ম stale bug বানায়। App server গরু ছাগলের মতো বদলিযোগ্য, পোষা প্রাণী নয়।

CDN মানে user এর কাছের edge server এ কপি। Cache hit হলে request তোমার কাছে আসেই না। Static asset, ছবি, public page CDN এ। Cache Control header দাও। Version ওয়ালা file নাম, যাতে purge লাগে না। দূরের user এর latency কমে, origin এর চাপ কমে, DDoS এর ধাক্কা কমে। Product ছবি CDN থেকে গেলে origin মাত্র পাঁচ শতাংশ traffic দেখে। কিন্তু ব্যক্তিগত ডেটা CDN এ নয়। Login করা page cache হলে একজনের ডেটা আরেকজন দেখতে পারে। Private file signed URL দিয়ে। দ্রুত বদলানো বা sensitive response CDN এ নয়। Private API CDN এড়িয়ে app cache ব্যবহার করবে।

## [bn] Scaling দুই, cache, database scaling, SQL বনাম NoSQL

Cache মানে দ্রুত কপি। স্তরগুলো শোনো। Browser, CDN, Redis app cache, database buffer cache, disk। যত উপরে hit, তত লম্বা যাত্রা বাঁচল। Read সাধারণত write এর দশ থেকে একশো গুণ। Cache database এর চাপ আর latency কমায়। কিন্তু পুরনো cache মানে ভুল ডেটা। Invalidation ই আসল ঝামেলা। Default pattern cache aside। App আগে cache দেখে। Miss হলে database পড়ে, cache ভরে। Write through মানে cache আর database একসঙ্গে লেখা। Write behind মানে cache এ লিখে পরে database এ, cache মরলে ডেটা হারাতে পারে, টাকার ক্ষেত্রে নয়। TTL নিরাপত্তা জাল। লেখার পর key মুছে দাও, database commit এর পরে। Stampede মানে cache শেষ হতেই হাজার request একসঙ্গে database এ ঝাঁপ। সমাধান lock, একজন rebuild করবে, বাকিরা অপেক্ষা বা stale দেখবে। TTL jitter, মেয়াদ এলোমেলো ছড়িয়ে দাও, সব key একসঙ্গে শেষ হবে না। Sale এর আগে hot key pre warm। Stale while revalidate, পুরনোটা দেখিয়ে পেছনে refresh। Negative caching, পাওয়া যায়নি সেটাও অল্প সময় রাখো। Cache key তে tenant id থাকবে। Tenant ছাড়া products key মানে অন্য কোম্পানির ডেটা ফাঁস। Redis মরলে কী হবে উত্তর তৈরি রাখো। Database এ fall through, প্রয়োজনে rate limit। Cache কখনো টাকা বা stock এর একমাত্র সত্য নয়। Key, TTL, invalidation, Redis down এর উত্তর ছাড়া শুধু Redis যোগ করো বললে নম্বর শূন্য।

Database scaling এর ক্রম মুখস্থ বলো। এক, index আর query ঠিক করা। দুই, connection pooling। তিন, cache। চার, read replica। পাঁচ, partitioning। ছয়, sharding। সাত, denormalise বা আলাদা store। বেশিরভাগ system index না থাকা বা N plus one query তে মরে, shard এর অভাবে নয়। WHERE, JOIN, ORDER BY column এ index। EXPLAIN দেখো। Pooling মানে PgBouncer দিয়ে পাঁচশো app connection প্রায় পঞ্চাশ database connection এ নামানো। Hot read cache করো। Replica database এর কপি, read এর জন্য। Replication lag মানে সামান্য পুরনো পড়া। Report replica তে, transaction primary তে। Partitioning এক database এর ভেতরে table ভাগ, তারিখ বা tenant অনুযায়ী। Sharding আলাদা server এ ভাগ, key অনুযায়ী, যেমন tenant id। শেষ উপায়। Cross shard join আর transaction কঠিন হয়ে যায়। Shard তখনই যখন এক machine ডেটা বা write ধরে রাখতে পারে না, আগের ধাপের পরেও, আর natural shard key আছে। SQL scale করে না বলে NoSQL এ লাফ দেওয়া ফাঁদ। Postgres বেশিরভাগ product এর পৌঁছানোর চেয়ে অনেক বেশি ধরে।

SQL বনাম NoSQL fashion দিয়ে নয়, access pattern দিয়ে। Postgres MySQL table, join, transaction, strong consistency, constraint পাহারা। NoSQL প্রতিটা এক কাজে ভালো। Key value Redis Dynamo, point lookup। Document Mongo, পুরো document একসঙ্গে, সত্যিই schemaless হলে। Search Elasticsearch, full text, ranking, prefix। Object storage file এর জন্য। Time series metrics এর পরিমাণ দাবি করলে। Default Postgres। সঙ্গে Redis cache আর counter, search engine খোঁজার জন্য, object storage file এর জন্য। প্রতিটার এক কাজ। টাকা, stock, ERP, সম্পর্ক হলে SQL। বিশাল write, সহজ key lookup হলে key value। Join শিখতে হবে না বলে NoSQL নয়। Relational ডেটা Mongo তে রেখে app code এ join লেখা classic ফাঁদ। Orders Postgres এ, product search Elasticsearch এ, Postgres থেকে sync, session Redis এ। Specialised store derived view, আবার বানানো যায়। Postgres মূল সত্য।

## [bn] Scaling তিন, queue, outbox, rate limiter, consistent hashing

Queue মানে কাজের লাইন। Email, SMS, PDF, webhook, ছবি resize, AI job। Producer job ফেলে, worker পরে করে। ধীর বা অনির্ভরযোগ্য কাজ user এর request আটকাবে না, ব্যর্থও করবে না। Checkout দুশো millisecond এ ফিরবে, invoice PDF আর email worker এ হবে। Outbox dual write সমস্যা সারায়। Dual write মানে database commit সফল, queue publish ব্যর্থ, event হারিয়ে গেল। অথবা উল্টোটা, email গেল এমন order এর যেটা নেই। Outbox মানে event টা database table এ একই transaction এ লিখে রাখা, business বদলের সঙ্গে। Relay পরে publish করে, sent চিহ্ন দেয়। Delivery at least once। Worker idempotent হতে হবে, দুবার চললেও ক্ষতি নেই। Dead letter queue ব্যর্থ job এর জন্য, alert সহ, নীরবে ফেলা নয়। Retry সীমিত, backoff আর jitter। Ordering প্রতি entity তে, global order throughput মারে। Queue গভীর হলে alarm। Marketing আগে ছাড়ো, OTP lane বাঁচাও। User এর এই response এই লাগবে এমন কাজ queue তে নয়, যেমন stock check বা auth। Fire and forget publish commit এর পরে, outbox ছাড়া, ফাঁদ। Retry limit ছাড়া job চিরদিন retry করে queue আটকে দেয়।

Rate limiter মানে সীমা। User, IP, API key অনুযায়ী, সময়ের জানালায়। বেশি হলে চারশো ঊনত্রিশ। এক খারাপ client সবার system মারবে না। Plan এর সীমা, AI খরচ নিয়ন্ত্রণ। Algorithm, fixed window সহজ, সীমানায় burst। Sliding window মসৃণ, memory বেশি। Token bucket default, burst চলবে, steady refill। Leaky bucket output মসৃণ। Counter Redis এ, atomic increment আর expiry, token bucket এ Lua script। Retry After header দাও। Edge এ IP সীমা, app এ account সীমা দামি endpoint এ। Login, OTP, password reset, public API, AI endpoint এ সবসময়। OTP ঘণ্টায় পাঁচটা প্রতি phone, বিশটা প্রতি IP। Login ব্যর্থতায় exponential delay। AI chat এ tenant অনুযায়ী প্রতি minute token। Shared NAT সাবধান, office বা university র সবাই এক IP। IP আর account দুটো মেলাও। প্রতি server এ in memory limiter মানে সীমা server সংখ্যা দিয়ে গুণ। Proxy র পেছনে আসল client IP নিরাপদে পড়তে হবে।

Consistent hashing সহজ করে বলো। Server আর key একটা বৃত্তে সাজানো। Key যাবে ঘড়ির কাঁটার দিকে পরের server এ। Server যোগ বা বাদ হলে মাত্র প্রায় এক ভাগ N key নড়ে। সাধারণ hash ভাগশেষ N হিসেবে N বদলালেই প্রায় সব key জায়গা বদলায়। Cache ঠান্ডা, database এ stampede। চার থেকে পাঁচ node হলে প্রায় বিশ শতাংশ key নড়বে, hit rate অল্প কমবে, শূন্য হবে না। Virtual node মানে প্রতি physical server বৃত্তে অনেক জায়গায়, ছড়ানো সমান হয়। Distributed cache, sharded store, কিছু load balancer এ লাগে। একটা Redis বা সহজ app load balancer এ লাগে না। নাম বললেই হবে না, ভাগশেষ N এর সমস্যাটা বলতে হবে।

## [bn] Scaling চার, CAP, replication, reliability, monolith, saga

CAP theorem। Network partition হলে, মানে server রা কথা বলতে পারছে না, তখন দুটোর একটা বাছতে হয়। Consistency, সবাই একই ডেটা দেখবে, হয়তো write বাতিল হবে। Availability, সবাই উত্তর পাবে, হয়তো পুরনো ডেটা। Partition এর সময় দুটো একসঙ্গে হয় না। Consistency model আরও আছে। Strong, read সর্বশেষ write দেখবে। Eventual, replica শীঘ্রই মিলে যাবে। Read your writes, নিজের বদল নিজে দেখবে। Monotonic read, সময়ে পেছনে যাবে না। Causal, কারণের পরে ফল। Feature অনুযায়ী বাছো, পুরো system এ এক নিয়ম নয়। টাকা, stock, seat booking strong, বাতিল মেনে নাও। Feed, like, view count eventual। Profile edit এর পর পুরনো নাম দেখালে read your writes, কিছু second primary থেকে পড়ো, বা version যাচাই। এক database এর system এ CAP প্রায় অপ্রাসঙ্গিক, সেটা মুখে বলো। Replica, multi region, distributed store এ এটা কামড়ায়। আমরা CP ও AP দুটোই বলা তাৎক্ষণিক ব্যর্থতা। Async replica থেকে strong consistency দাবি করা ভুল।

Replication, failover, backup তিন আলাদা প্রাণী। Replication অন্য machine এ কপি। Read scale আর availability। Failover primary মরলে কপিকে primary বানানো। Backup নির্দিষ্ট সময়ের কপি, ফিরে যাওয়ার জন্য। Replication তোমার ভুলও কপি করে। ভুল DELETE সঙ্গে সঙ্গে replica তেও যাবে। RTO মানে সেরে উঠতে সময়। RPO মানে কত ডেটা হারাতে পারো। Primary আর async replica, health check দিয়ে automatic failover, proxy বা DNS দিয়ে app আবার জুড়বে, code বদল লাগবে না। Backup automated, restore পরীক্ষা করা, আলাদা রাখা। টাকা হলে point in time recovery। SPOF নাম ধরে বলো। Load balancer, database primary, Redis, queue, এক region, DNS। Multi region তখনই যখন user, আইন, latency দাবি করে। Consistency র কষ্ট বহুগুণ বাড়ে। এখন কেন নয় বলতে পারা senior লক্ষণ। Primary রাতে মরলে replica প্রায় এক minute এ উঠবে। Async বলে কয়েক second এর write হারাতে পারে। Feed এ চলবে, payment এ নয়, সেখানে sync বা quorum commit। Backup আছে কিন্তু restore পরীক্ষা হয়নি মানে backup নেই। Replication কে backup বলা ভুল।

Reliability র হাতিয়ার। মূল ভয়, server কাজ করেছে, উত্তর পথে মরেছে, client retry করে। Non idempotent payment দুবার কাটে। Idempotency key client পাঠায়, server key আর ফল রাখে, duplicate এ সংরক্ষিত ফল ফেরত। Database unique constraint শেষ পাহারা। Retry শুধু idempotent কাজে, exponential backoff আর jitter, সর্বোচ্চ চেষ্টা, মোট deadline। Validation error এ retry নয়। প্রতিটা বাইরের call এ timeout। Circuit breaker, বারবার ব্যর্থ হলে খুলে যাবে, দ্রুত ব্যর্থ, cooldown এর পর half open probe, ঠিক হলে বন্ধ। Bulkhead মানে আলাদা pool, এক ধীর vendor সবাইকে অনাহারে রাখবে না। Graceful degrade, cache, stale, read only, queue করে ক্ষমা চাওয়া। টাকার flow তে state machine, pending, paid, confirmed, failed, compensated, লিখে রাখা। Support দেখতে পারবে, হাতে retry বা compensate করতে পারবে। Retry storm ফাঁদ, সব client একসঙ্গে retry করে অসুস্থ service কে মেরে ফেলে। Jitter আর breaker ঠেকায়।

Modular monolith বনাম microservices। Monolith এক deployable। Modular monolith এক deployable, ভেতরে কড়া module, নিজের table, internal interface, cross module join নয়। Microservices অনেক deployable, প্রতিটা নিজের ডেটা রাখে, network এ কথা বলে। Microservices দলকে স্বাধীন করে, আলাদা scale দেয়, failure আলাদা করে। দাম হলো distributed transaction, network failure, observability, DevOps সৈন্য। Default modular monolith। Orders, inventory, billing module। ভাগ তখনই যখন দলের আকার বাধ্য করে, scaling profile অনেক আলাদা, failure isolation লাগে, release cadence মেলে না। Voice media worker web app থেকে আলাদা হতে পারে। এক দলের ERP SaaS এ monolith জেতে। Order, stock, invoice এক transaction এ। Microservices হলে saga, সপ্তাহের জটিলতা, user এর লাভ নেই। Shared database ওয়ালা microservices distributed monolith, সব খরচ, লাভ নেই। Layer অনুযায়ী ভাগ, সব controller এক service, ফাঁদ। God module ও ফাঁদ, সীমানা থাকতে হবে।

Saga distributed transaction এর উত্তর। আলাদা service এ এক ACID transaction হয় না। ধাপে ধাপে কাজ, ব্যর্থ হলে compensation। Stock reserve, card charge, order confirm। Charge ব্যর্থ হলে stock ছেড়ে দাও। Choreography মানে event এর শৃঙ্খল। Orchestration মানে কেন্দ্রীয় coordinator, state ধরে রাখে। প্রতিটা ধাপ idempotent। State machine লিখে রাখা। Timeout compensation চালু করে। Outbox event নির্ভরযোগ্যভাবে publish করে। শুধু সত্যিই distributed হলেই saga। এক database এর ভেতরে আসল transaction ব্যবহার করো, কৃতজ্ঞ থাকো। Internet service জুড়ে two phase commit ফাঁদ। যে ধাপ ইতিমধ্যে email পাঠিয়েছে বা টাকা কেটেছে, তার compensation নেই, সেটা আগেই ভাবতে হয়। Support order এর অবস্থা দেখে হাতে সারাতে পারবে, operability র জন্য নকশা।

## [bn] Observability, SLO, security, multi tenancy

Observability মানে ভেতরে কী হচ্ছে বাইরে থেকে দেখা। Logs ঘটনা বলে। Metrics সময় ধরে সংখ্যা। Traces এক request এর যাত্রা service জুড়ে। SLO প্রতিশ্রুতি। নিরানব্বই দশমিক নয় শতাংশ request সফল, p95 তিনশো millisecond এর নিচে। Error budget মানে অনুমোদিত ব্যর্থতা। Budget পুড়ে গেলে feature থামিয়ে reliability সারাও। Structured JSON log, request id আর tenant id প্রতি লাইনে। Secret, password, personal ডেটা কখনো নয়। RED metrics প্রতি endpoint এ। Rate, errors, duration। Queue depth, dead letter size, database connection, replica lag ও মাপো। Distributed tracing থাকলে p95 spike থেকে slow query, সেখান থেকে missing index, ঘণ্টার অনুমান বাঁচে। Dashboard আর alert লক্ষণে, error rate, p95, queue depth। প্রতি CPU ঝাঁকুনিতে alert নয়, alert fatigue হয়। Health endpoint, liveness আর readiness আলাদা। Readiness dependency দেখে, liveness restart loop বানায় না। Average latency ব্যথা লুকায়। p50, p95, p99 বলো। p99 সবচেয়ে রাগী এক শতাংশ, প্রায়ই সবচেয়ে বড় customer। প্রথম দিন থেকে সস্তা সংস্করণ চালু করো। Top alert এর runbook রাখো।

Security system design এর ভেতরেই। AuthN কে তুমি, AuthZ কী করতে পারো। Tenant একটা কোম্পানি, তার ডেটা অন্যের কাছে যাবে না। Broken access control আর IDOR সবচেয়ে বড় বাস্তব ফাঁস। প্রতি request authenticate করো। প্রতি object access server এ authorize করো। প্রতি query tenant id দিয়ে scope, token থেকে নেওয়া, client এর পাঠানো নয়। Postgres row level security দ্বিতীয় দেয়াল। TLS পথে, encryption সংরক্ষণে। Secret manager এ, git এ নয়। Sensitive কাজে append only audit log, কে, কী, কখন, কোন tenant। Invoice একশো তেইশ চাইলে invoice এর tenant আর user এর tenant মেলাও, নাহলে চারশো চার বা তিন। অন্য tenant এর id দিয়ে test করো। Frontend বোতাম লুকায়, সেটা security নয়। JWT বলেই থেমে যাওয়া ফাঁদ, authorization আর tenant isolation বলতে হবে। Cache key তে tenant না থাকা, background job এ tenant context না থাকা, দুটোই ফাঁস।

## [en] Interview lines for building blocks

Scale the app horizontally because it is stateless. Scale the database vertically first because splitting it is expensive.

L7 load balancer with health checks and least connections because request durations vary.

App servers are cattle, not pets. Disposable, stateless, replaceable.

CDN for static and public content. Private API bypasses it and uses app level cache instead.

Cache aside with TTL plus delete on write, and a lock against stampede on hot keys.

I scale the database in order, index, pool, cache, replica, partition. Sharding only with proof we need it.

Postgres is my source of truth. Specialised stores are derived views I can rebuild.

Transactional outbox so the event cannot be lost between database commit and queue publish. Workers idempotent with a dead letter queue.

Token bucket in Redis, per user and per IP, four hundred twenty-nine with Retry-After. Stricter limits on auth and AI endpoints.

Consistent hashing with virtual nodes so scaling the cache moves only a small fraction of keys.

Strong consistency where money or stock is involved, eventual where stale is harmless. I choose per feature.

Managed primary with replica failover, tested backups, and I can name my remaining single points of failure.

Idempotency keys, bounded retries with backoff and jitter, timeouts everywhere, circuit breaker around third parties.

Start modular monolith, split by evidence, team, scale, or failure isolation, not by fashion.

Saga with persisted state machine and compensations. Every step idempotent.

SLOs on availability and p95, RED metrics, structured logs with correlation IDs, alerts on symptoms.

Tenant scoping enforced server side on every query, derived from the authenticated token.

## [bn] এই লাইনগুলোর মানে

মানে, app পাশাপাশি বাড়াও, database আগে বড় করো। L7 load balancer, health check, least connections। App server বদলিযোগ্য। CDN public content এ, private API বাইরে। Cache aside, TTL, লিখলে মোছা, stampede তে lock। Database ক্রমে বাড়াও, shard প্রমাণ থাকলে। Postgres মূল সত্য, বাকি derived। Outbox event হারায় না, worker idempotent, dead letter queue। Redis এ token bucket, চারশো ঊনত্রিশ। Consistent hashing এ অল্প key নড়ে। টাকায় strong, বাকিতে eventual, feature ধরে। Failover, পরীক্ষিত backup, SPOF নাম ধরে। Idempotency, backoff jitter, timeout, breaker। Modular monolith আগে, প্রমাণে ভাগ। Saga state machine আর compensation। SLO, RED, structured log, লক্ষণে alert। Tenant token থেকে, প্রতি query তে scope।

## [bn] Drill এক থেকে তিন, URL shortener, notification, chat

Drill এর ক্রম প্রতিবার একই। Requirements, estimates, API, schema, architecture, bottleneck, trade-off, interview line। Timer দিয়ে মুখে বলো।

এক, URL shortener। Requirements, short link তৈরি, দ্রুত redirect, custom alias হয়তো, expiry, click count মোটামুটি হলেই চলবে। Out of scope analytics dashboard, QR। Abuse এর জন্য rate limit আর blocklist উল্লেখ করো। Estimates, দিনে এক কোটি create, গড়ে একশো write প্রতি second, peak তিনশো। Read write একশো এক, দিনে একশো কোটি read, গড়ে দশ হাজার প্রতি second, peak ত্রিশ হাজার। Row পাঁচশো byte, দিনে পাঁচ gigabyte, বছরে এক দশমিক আট terabyte। API, POST urls, long url, alias, expiry, ফেরত code। GET code, তিনশো দুই redirect। DELETE urls code, শুধু মালিক। Schema urls, code primary key, long url, user id, created at, expires at, click count। Lookup শুধু code দিয়ে। Architecture, load balancer, stateless app, Redis cache code থেকে URL, Postgres। Code base62, ছোট বড় হাতের অক্ষর আর সংখ্যা, unique ID থেকে। সাত অক্ষরে প্রায় সাড়ে তিন trillion code। ID database sequence, counter service, বা Snowflake ধরনের। Random বানিয়ে collision যাচাই scale এ নয়। Long URL hash করলে একই URL, আলাদা user, আলাদা expiry মিলে যায়। Redirect তিনশো দুই temporary হলে analytics আর expiry কাজ করে। তিনশো এক permanent browser cache করে, দ্রুততম, tracking নেই। Click count Redis counter বা queue তে, পরে flush। প্রতি redirect এ database write কখনো নয়। Bottleneck viral hot link, cache আর CDN edge redirect। Cache hit পঁচানব্বই শতাংশের বেশি লক্ষ্য। Sequence ID অনুমানযোগ্য, privacy লাগলে random offset বা obfuscate। Delete হলে cache key মোছো।

দুই, notification system। Email, SMS, push, in-app। Template, preference, opt out, scheduled আর immediate, duplicate spam নয়, delivery status। Campaign builder out। Estimates দিনে পাঁচ কোটি, গড়ে ছয়শো প্রতি second, sale এ burst পাঁচ হাজার। Job ছোট, provider rate limit আসল ছাদ। API ভেতরের, POST notifications, user id, template, data, channels, dedupe key। Service to service auth। Schema notifications, id, user, channel, template, status queued sent delivered failed, dedupe key unique, attempts, created at। Preferences user channel opted out। Devices user push token। Architecture, validate, notification আর outbox লেখো, channel অনুযায়ী আলাদা queue। ধীর SMS push আটকাবে না। Worker provider এ পাঠায়, SES, Twilio, FCM, APNs। প্রতি provider rate limit, backoff retry, dead letter queue। Priority lane, OTP আর transactional marketing এর উপরে। In-app row লিখে WebSocket বা polling badge। Provider webhook delivered bounced status idempotent ভাবে update করে। Bottleneck provider outage, queue ধরে রাখে, breaker, দ্বিতীয় provider। Duplicate dedupe key unique constraint আটকায়। মরা push token provider feedback এ ছাঁটো। Trade-off at least once আর dedupe বেছে নাও, at most once এ হারিয়ে যায়। Marketing দেরি চলবে, OTP চলবে না, আলাদা lane।

তিন, chat আর presence। এক এক আর group chat, online presence, typing, history, receipt হয়তো, offline push। Voice video call out। Estimates এক কোটি daily user, প্রত্যেকে দিনে বিশ message, দিনে বিশ কোটি, গড়ে দুই হাজার তিনশো প্রতি second, peak দশ হাজার। Message দুশো byte, দিনে চল্লিশ gigabyte, index ছাড়া। কঠিন অংশ QPS নয়, দশ লাখ concurrent WebSocket। API realtime এ WebSocket, history তে REST cursor pagination। Event message send, ack, typing, presence। Schema conversations, participants last read message id সহ, messages conversation id আর id index সহ। Message ID time ordered, Snowflake বা ULID, ordering আর pagination স্থির। Architecture, least connections load balancer, WebSocket gateway stateful connection ধরে, pub sub Redis বা Kafka দিয়ে প্রাপকের server এ পৌঁছায়। আগে persist, তারপর deliver। Offline হলে push queue। Presence heartbeat প্রায় ত্রিশ second, Redis key TTL ষাট second, user থেকে server id। Heartbeat না এলে নিজে offline। Typing ephemeral, সংরক্ষণ নয়। ছোট group fan out on write, বিশাল channel fan out on read, সেটা মুখে বলো। Bottleneck প্রতি server connection, memory, file descriptor। Hot group। Presence write storm, batch বা debounce। Ordering প্রতি conversation এ sequence, global নয়। Trade-off persist then deliver নিরাপদ, সামান্য ধীর। Deliver first দ্রুত, হারানোর ঝুঁকি। Read receipt write খরচ, optional বা sampled।

## [bn] Drill চার থেকে সাত, file, scheduler, payment, autocomplete

চার, file upload। দুই gigabyte পর্যন্ত, resume, virus scan, thumbnail, private permission, দ্রুত download। Transcoding বিস্তারিত out। Estimates দিনে দশ লাখ file, গড়ে দুই megabyte, দিনে দুই terabyte। Bandwidth আর storage খরচ প্রধান। App server byte proxy করলে মরবে। API, POST uploads init, name size type, ফেরত upload id আর presigned URL। Client সরাসরি object storage এ multipart upload করে, part সমান্তরালে, ব্যর্থ part resume। POST uploads complete। GET files id, permission যাচাইয়ের পর signed download URL। Schema files, owner, tenant, bucket key, size, mime, status uploading scanning ready rejected। Architecture এ app শুধু auth, presigned URL, metadata। Byte client থেকে storage এ। Completion event queue তে, worker antivirus, thumbnail, transcode, metadata। Public CDN, private signed URL অল্প মেয়াদ। Type content sniffing দিয়ে যাচাই, extension দিয়ে নয়। Random object key, user এর file নাম path নয়। Bottleneck orphan multipart, lifecycle cleanup। Scan backlog, priority আর status polling বা WebSocket। Egress খরচ, CDN। Trade-off direct to storage scale করে, client logic বেশি। Through app সহজ, bandwidth memory মারে। Scale এ সবসময় direct।

পাঁচ, job scheduler, cron at scale। নির্দিষ্ট সময়ে বা recurring job, at least once, কিছু হারাবে না, run দেখা যাবে, retry। Workflow DAG out, উল্লেখ চলবে। Estimates দশ লাখ schedule, peak এ minute এ দশ হাজার execution। Precision সাধারণত এক minute এর মধ্যে, second জরুরি কিনা জিজ্ঞেস করো। API POST schedules, cron, payload, timezone। GET schedules id runs। Schema schedules, cron expression, timezone, next run at, payload, enabled, next run at এ index। Runs, schedule id, scheduled for, status, attempts, শুরু শেষ, আর schedule id ও scheduled for unique। Architecture scheduler next run at এখন বা আগে, index দিয়ে ছোট batch এ poll করে, অথবা timing wheel বা delayed queue। SKIP LOCKED দিয়ে claim, অনেক scheduler থাকলেও double fire নয়। Worker queue তে পাঠাও, worker idempotent। Next run schedule এর timezone এ হিসাব, DST ফাঁদ। বিকল্প leader আর standby, সহজ, availability কম। Bottleneck মধ্যরাতে thundering herd, সবার daily job, jitter দিয়ে ছড়াও। লম্বা job পরের run এর সঙ্গে overlap হলে policy জিজ্ঞেস করো, skip, queue, parallel। Trade-off at least once আর idempotent worker। Exactly once শেষ পর্যন্ত বাস্তবে হয় না। Database polling বনাম delayed queue।

ছয়, payment আর order। Order তৈরি, stock reserve, provider এ pay, confirm, refund। দুবার টাকা নয়, stock এর বেশি বিক্রি নয়, audit trail। Recommendation out। Estimates প্রতি second একশো order ও গুরুতর, কারণ correctness scale এর চেয়ে বড়। Sale peak দশ গুণ। টাকার ডেটা বছর ধরে থাকে। API POST orders idempotency key সহ, POST orders id pay, provider webhook signature যাচাই সহ। Schema orders idempotency key unique, order items, payments provider ref unique, inventory sku stock, ledger append only, outbox। State machine created, reserved, paid, confirmed, অথবা failed, released, refunded। Architecture এক transaction এ order আর stock reserve। Atomic update, stock কমাও যেখানে sku মেলে আর stock যথেষ্ট। Rows affected যাচাই। Oversell হবে না, লম্বা lock লাগবে না। Provider call transaction এর বাইরে, network এর জন্য DB lock ধরে রাখা নয়। Webhook সত্যের উৎস, return URL শুধু UX। Webhook signature যাচাই, provider ref দিয়ে idempotent, state একবারই বদলাবে। Timeout বা unknown হলে provider status জিজ্ঞেস করো। প্রতিদিন reconciliation job provider আর database মেলায়। Refund নতুন ledger entry, ইতিহাস বদলানো নয়। Bottleneck flash sale এ hot SKU row lock, reservation token বা queue, সাবধানে counter shard। Provider outage এ order pending, breaker, user কে সৎ বার্তা। Trade-off reserve then pay, unpaid order stock ধরে রাখে, expiry লাগে। Pay then reserve, oversell আর refund ঝুঁকি। সাধারণত reserve অল্প TTL সহ।

সাত, autocomplete, typeahead। টাইপ করতে করতে suggestion, একশো millisecond এর নিচে, সেরা প্রায় দশটা, personalisation হয়তো, typo সহ্য করা stretch। Full search page out। Estimates প্রতি keystroke এক request। এক কোটি user, দিনে বিশ keystroke, দিনে বিশ কোটি, গড়ে দুই হাজার তিনশো প্রতি second, peak দশ হাজারের বেশি। Read only, cache friendly। API GET suggest, q, limit দশ, ফেরত text আর score। Client debounce একশো পঞ্চাশ থেকে তিনশো millisecond, stale request cancel, local cache। Index memory তে trie, prefix tree, অথবা search engine prefix ngram index। Offline pipeline query log আর catalogue থেকে suggestion বানায়, popularity আর recency দিয়ে score, snapshot publish। Architecture CDN edge cache জনপ্রিয় prefix, app, in memory trie বা Elasticsearch। Index ঘণ্টায় বা দিনে rebuild, প্রতি keystroke এ নয়। Rate limit, কমপক্ষে দুই অক্ষর। Bottleneck hot prefix, আগে বানানো top list cache। Index memory। পুরনো suggestion চলবে। Trade-off trie দ্রুত, memory আর rebuild খরচ। Database LIKE সহজ, scale এ মরে, ranking নেই। Search engine নমনীয়, operational খরচ। Read মূল database ছোঁয় না, write offline pipeline এ।

## [bn] Drill আট থেকে দশ, ERP, voice AI, RAG, আর awareness

আট, multi tenant ERP SaaS, এটা ভালো করে defend করো, Dhaka র জন্য প্রাসঙ্গিক। অনেক কোম্পানি tenant। Module inventory, sales, purchase, accounting, HR। Role permission, report, audit, per tenant customisation সীমা। Per client code fork out। Estimates পাঁচশো tenant, প্রত্যেকে পঞ্চাশ user, পঁচিশ হাজার user। QPS কম, কিন্তু query জটিল, report ভারী। Correctness আর isolation raw scale এর চেয়ে বড়। API module অনুযায়ী REST, tenant auth token থেকে, প্রতি row তে tenant id। Schema shared database, shared schema, tenant id column, composite index tenant id দিয়ে শুরু, default। বিকল্প database প্রতি tenant, isolation শক্ত, ops খরচ, বড় বা regulated client এ। Schema প্রতি tenant মাঝামাঝি। প্রতি query scoped, row level security দ্বিতীয় দেয়াল। টাকা stock transaction এ, append only audit log, দরকারে soft delete। Architecture modular monolith, module bounded context, internal interface, cross module table access নয়। Postgres primary, report এর জন্য read replica, Redis cache session, queue PDF email import এর জন্য, object storage document এর জন্য, tenant বা plan অনুযায়ী feature flag, background job এ tenant context। Backup আর point in time restore। Per tenant export exit বা migration এর জন্য। Customisation config, field, workflow দিয়ে, code fork নয়। Bottleneck noisy neighbour, এক tenant এর report সবার ধীর করে। Replica, query timeout, per tenant rate limit, connection pool fairness। Report query replica আর আগে বানানো summary table, async refresh। Trade-off shared schema সস্তা, isolation শৃঙ্খলা RLS test দিয়ে। Database প্রতি tenant isolation, migration কষ্ট গুণ N। Shared দিয়ে শুরু, enterprise tier এ isolated। Monolith, এক দল, cross module transaction, সহজ deploy। ফাঁদ background job বা cache key তে tenant ভুলে যাওয়া। Products key এর বদলে tenant সহ key।

নয়, real time voice AI receptionist। Call ধরা, কথা বোঝা, স্বাভাবিক উত্তর, business ডেটা আর tool দিয়ে booking বা উত্তর, মানুষের কাছে transfer, transcript রাখা। User থামার পর প্রথম শব্দ ideally এক second এর নিচে। Outbound campaign out। Estimates concurrent call ক্ষমতার একক, যেমন একশো concurrent। প্রতি call দুদিকে streaming audio। Minute প্রতি খরচ, speech to text, LLM, text to speech। Interface telephony SIP বা WebRTC, media gateway, session server। LLM এর tool check availability, create booking, transfer to human, কড়া schema আর validation সহ। Admin API tenant অনুযায়ী prompt আর knowledge। Schema calls tenant caller শুরু duration outcome, transcripts turn, bookings সাধারণ business table এ, usage cost প্রতি call billing এর জন্য। Architecture প্রতি call stateful session server, sticky। Streaming pipeline, audio থেকে streaming speech to text, partial transcript, turn detection user শেষ করেছে কিনা, LLM token streaming আর tool call, বাক্য ধরে text to speech, পুরো উত্তর তৈরি হওয়ার আগেই শব্দ শুরু। Barge in, user মাঝখানে কথা বললে TTS playback আর LLM generation সঙ্গে সঙ্গে বাতিল। প্রতি ধাপ latency budget, p50 p95 মাপা। সহজ turn এ ছোট দ্রুত model, জটিলে বড়, routing। Fallback, provider ব্যর্থ হলে ক্ষমা আর human transfer। Silence handling, voicemail detection। Call এর পরে async summary, CRM update, quality eval score। Human escalation এ transcript summary যাবে। Bottleneck latency শৃঙ্খল, প্রতি একশো millisecond টের পাওয়া যায়। Provider rate limit, concurrent session memory, audio jitter packet loss। Trade-off cascaded speech to text, LLM, text to speech নিয়ন্ত্রণযোগ্য, debuggable, tool use, provider পছন্দ। Speech to speech model latency কম, নিয়ন্ত্রণ আর observability কম। পছন্দ আর কারণ বলো।

দশ, RAG system, company document নিয়ে chat। Private document থেকে citation সহ উত্তর, per user tenant permission, document বদলায়, না পেলে জানি না বলবে। RAG মানে retrieval augmented generation। প্রাসঙ্গিক chunk খুঁজে LLM কে দেওয়া, grounded উত্তর বানানো। Estimates এক লাখ document, প্রায় দশ লাখ chunk। Query গড়ে প্রতি second দশটা। খরচ প্রতি query token গুণ পরিমাণ। Latency retrieval তিনশো millisecond এর নিচে, প্রথম token এক দুই second এ streaming। API POST chat, question conversation id, streamed answer আর citation। POST documents ingestion, admin re index। Schema documents tenant source version acl, chunks document text embedding vector metadata, Postgres pgvector বা vector database, পাশে keyword index BM25। Architecture ingestion async, parse, chunk semantic overlap সহ, heading metadata রাখো, embed, store। বদলালে re index, মোছা document সরাও। Query তে question embed, hybrid search vector similarity আর BM25 keyword, tenant ACL filter query র ভেতরেই, rerank সেরা প্রায় পঞ্চাশ থেকে, সেরা পাঁচ আট chunk, LLM prompt citation নির্দেশ সহ, stream উত্তর। Guardrail, prompt injection প্রতিরক্ষা, document ডেটা, নির্দেশ নয়। Output যাচাই। Retrieval score কম হলে fallback, জানি না। Eval golden question answer set, retrieval ব্যর্থতা আর generation ব্যর্থতা আলাদা মাপো, feedback log। Cache সাবধানে, permission aware। Bottleneck chunking quality, stale index, ACL leak সবচেয়ে বিপজ্জনক, re index এ embedding খরচ, LLM latency খরচ। Trade-off বড় chunk context বেশি noise বেশি, ছোট chunk precision বেশি context হারায়। Vector only বনাম hybrid, নাম আর code এ hybrid জেতে। Fine tuning শেষ উপায়, প্রথম নয়।

Awareness, news feed আর collaborative editor। Feed এ fan out on write, follower দের timeline এ আগে লিখে রাখা, read দ্রুত, celebrity তে দামি। Fan out on read, পড়ার সময় মেলানো, অনেক follow হলে ধীর। Hybrid, সাধারণ user write এ, celebrity read এ মেলানো। পাঁচ কোটি follower এর celebrity post write এ ছড়ানো যায় না। Editor এ OT operational transform আর CRDT conflict free replicated data type নাম জানো। Presence WebSocket, operation log আর snapshot সত্যের উৎস। জিজ্ঞেস করলেই বলো, নিজে পুরো design শুরু করো না। গভীর জানার ভান করো না। Awareness আর সততা জেতে।

## [en] Interview lines for the ten drills

Read heavy point lookup, cache first redirect, base62 of a unique ID, async click counting.

Queue per channel with priority, dedupe keys, provider rate limits, dead letter queue. Transactional and marketing never share a lane.

Stateful WebSocket gateways, pub sub routing, presence as Redis TTL heartbeats, messages persisted with time ordered IDs.

Presigned multipart direct to object storage. App handles auth and metadata, workers scan and process async.

Indexed next run at, SKIP LOCKED claiming, unique run per scheduled time, idempotent workers, at least once by design.

Atomic stock decrement, idempotency keys, webhook as truth, append only ledger, reconciliation job.

Precomputed prefix index served from memory or cache. The write path is an offline pipeline, reads never touch the main DB.

Modular monolith, shared schema with tenant id plus row level security, replica for reports, queue for heavy work. Split only on evidence.

Streaming pipeline with sentence level text to speech and barge in cancellation. I budget latency per stage and measure p95 to first audio.

Hybrid retrieval with ACL filtering before the LLM, reranking, citations, and evals split into retrieval versus generation failure.

Hybrid fan out for feed. CRDT and OT awareness for editors, with an operation log as source of truth.

## [bn] এই লাইনগুলোর মানে

মানে, URL এ cache থেকে redirect, base62 code, click পরে গোনা। Notification channel অনুযায়ী queue, dedupe, OTP আর marketing আলাদা lane। Chat এ stateful gateway, pub sub, presence TTL heartbeat। File সরাসরি storage এ, app auth আর metadata। Scheduler index, SKIP LOCKED, unique run, at least once। Payment atomic stock, idempotency, webhook সত্য, ledger, reconciliation। Autocomplete আগে বানানো index, read database ছোঁয় না। ERP modular monolith, tenant id আর RLS, report replica, ভারী কাজ queue। Voice streaming, বাক্য ধরে TTS, barge in বাতিল, p95 মাপা। RAG hybrid retrieval, ACL LLM এর আগে, rerank, citation, eval আলাদা। Feed hybrid fan out, editor এ operation log।

## [bn] শেষ পাঁচ minute, কীভাবে শেষ করবে

শেষ পাঁচ minute নতুন প্রযুক্তির নাম নয়। Recap করো। Bottleneck আর SPOF নাম ধরে বলো। Evolution path বলো। খরচ বলো। কী monitor করবে বলো। কী ইচ্ছে করে বানাওনি বলো। দশ গুণ user এলে আগে replica আর cache, shard পরে, write saturate হলেই। SPOF database primary, failover আছে। Region একটাই, এখন মেনে নেওয়া। Monitor p95, error rate, queue depth, database connection। Interviewer জিজ্ঞেস করার আগেই what breaks first উত্তর দিয়ে দিলে senior signal। Clock মরে যাওয়া পর্যন্ত deep dive করো না। শেষে technology তালিকা দিয়ে শেষ করা ফাঁদ। Failure, খরচ, monitoring দিয়ে শেষ করো।

## [bn] Hostile follow-up, চাপের প্রশ্নের জন্য প্রস্তুতি

এবার চাপের প্রশ্ন। Interviewer তোমাকে বড় প্রযুক্তির দিকে ঠেলবে। অথবা তোমার সহজ design কে ছোট করবে। তুমি সংখ্যা দিয়ে উত্তর দেবে। প্রতিটা প্রশ্ন English এ, উত্তর English এ, তারপর বাংলায় কেন।

## [en] Hostile follow-up one

Interviewer asks. Why not microservices and Kafka from day one? That is what modern systems look like. Are you afraid of scale?

You say. I am afraid of paying distributed costs before the numbers demand them. At this scale one modular monolith gives me cross module transactions, one deploy, and one database. I would add a queue for async work, and split a module out when team size, scaling profile, or failure isolation gives me evidence. Modern is not a requirement. The requirements are.

## [bn] কেন এই উত্তর

কারণ তুমি ভয় পাওনি, খরচের হিসাব দিলে। কোন প্রমাণে ভাগ করবে সেটাও বললে। Fashion বনাম requirement, এই লাইনটা শক্ত।

## [en] Hostile follow-up two

Interviewer asks. Your database will die at scale. Shard it now and save yourself later. Why wait?

You say. Because sharding breaks joins and transactions and creates hot shard and rebalancing problems forever. First I index, pool connections, cache hot reads, and add replicas. Most systems die from a missing index, not from needing shards. I shard only when one machine cannot hold the writes or data after those steps, and I have a natural shard key.

## [bn] কেন এই উত্তর

কারণ ক্রমটা তুমি মুখস্থ বললে। Shard এর দাম নাম ধরে বললে। পরে বাঁচানোর যুক্তি উল্টে দিলে, এখন shard করলে চিরদিনের কষ্ট।

## [en] Hostile follow-up three

Interviewer asks. Cache everything, including the user dashboard. Faster is better. What could go wrong?

You say. One user could be served another user's cached page, and personal data would go stale in shared cache. I cache public, read heavy, stale tolerant data with tags and TTL. Personal data stays dynamic or in private cache with tenant scoped keys. Speed does not justify a data leak.

## [bn] কেন এই উত্তর

কারণ faster is better এর উত্তর হলো leak এর ছবি। Public বনাম personal ভাগটা পরিষ্কার। Tenant scoped key কথাটা ERP তে জীবন বাঁচায়।

## [en] Hostile follow-up four

Interviewer asks. Redis just died. Your whole design was cache first. Now what, genius?

You say. The cache is a copy, not the truth. Requests fall through to Postgres, I rate limit to protect it, and hot keys rebuild with a lock so there is no stampede. Latency rises, correctness stays. That is why I never keep money or stock truth only in cache, and I plan the Redis down path in the design.

## [bn] কেন এই উত্তর

কারণ সে তোমাকে ফাঁদে ফেলতে চেয়েছিল, তুমি আগেই পরিকল্পনা দেখালে। Correctness stays, latency rises, এই ভাগটা senior।

## [en] Hostile follow-up five

Interviewer asks. Exactly once delivery. Our business demands it. Design it, no excuses.

You say. Exactly once end to end is not realistically achievable across networks that can lose acknowledgements. What I can deliver is at least once with idempotent consumers, dedupe keys, and unique constraints, so the effect happens once. That is the honest engineering answer, and it is what payment systems actually do.

## [bn] কেন এই উত্তর

কারণ অসম্ভব দাবিতে হ্যাঁ বললে ধরা খাবে। Effect একবার, delivery at least once, এই পার্থক্যটাই আসল জ্ঞান।

## [en] Hostile follow-up six

Interviewer asks. Strong consistency everywhere. Users must never see stale data. Why are you allowing eventual consistency at all?

You say. Because strong consistency everywhere costs latency and availability, and most features do not need it. Money, stock, and seat booking are strong. Likes, view counts, feed, and search index are eventual. Profile edits get read your writes. I choose per feature, and I can name the cost of each choice.

## [bn] কেন এই উত্তর

কারণ everywhere শব্দটাই ভুল। Feature ধরে বাছাই আর খরচের নাম, এটাই CAP এর সঠিক ব্যবহার।

## [en] Hostile follow-up seven

Interviewer asks. The sale starts in one hour and traffic will be ten times normal. Your estimates used average QPS. Defend yourself.

You say. I sized for peak, not average. Average guides cost, peak guides capacity. For a known sale I pre warm hot cache keys, add jitter to TTLs, scale the stateless tier, protect the database with rate limits and queues, and watch p95 and queue depth. If the hot SKU row is the bottleneck, reservation tokens spread that load.

## [bn] কেন এই উত্তর

কারণ peak বনাম average পার্থক্যটা তুমি আগেই জানতে। Pre warm, jitter, queue, প্রতিটা নির্দিষ্ট পদক্ষেপ।

## [en] Hostile follow-up eight

Interviewer asks. Why is your app stateless? Sticky sessions are simpler. You are adding Redis for nothing.

You say. Sticky sessions break load balancing and failover. When that server dies, its users lose their sessions, and deploys become painful. Keeping sessions in Redis or in the token means any server can take any request, so I can scale, deploy, and lose a server without users noticing. Redis is not for nothing. It buys disposability.

## [bn] কেন এই উত্তর

কারণ সহজ আজ, কষ্ট কাল। Disposability শব্দটা stateless এর আসল লাভ। Deploy আর failover উদাহরণ দিলে যুক্তি সম্পূর্ণ।

## [en] Hostile follow-up nine

Interviewer asks. In your RAG design, what stops one tenant from retrieving another tenant's documents through the chatbot?

You say. The ACL filter is inside the retrieval query, before anything reaches the LLM. Tenant and permission come from the authenticated token, never from the prompt. Chunks carry tenant and ACL metadata, hybrid search filters on them, and I test cross tenant retrieval as a negative case. The model never sees documents the user cannot access.

## [bn] কেন এই উত্তর

কারণ LLM এর পরে filter করলে ইতিমধ্যে ফাঁস। আগে filter, token থেকে tenant, negative test, তিন স্তর। RAG এর সবচেয়ে বিপজ্জনক প্রশ্ন এটাই।

## [en] Hostile follow-up ten

Interviewer asks. Final question. What breaks first in your design, and how will you know before your users do?

You say. The database primary under write load, and the hot cache key during a spike. I watch p95 latency, error rate, database connections, replica lag, and queue depth, with alerts on symptoms. The cheapest next step is cache and replicas first, partitioning next, sharding only with proof. I would rather name the weakness than pretend there is none.

## [bn] কেন এই উত্তর

কারণ দুর্বলতা নিজে নাম ধরে বলা senior লক্ষণ। কীভাবে জানবে, সবচেয়ে সস্তা পরের ধাপ কী, দুটোই আছে। শেষ প্রশ্নে এটাই জেতায়।

## [bn] শেষ recap আর practice

শেষবার শহরটা বলি। User থেকে CDN, load balancer, stateless app। Fridge Redis cache, land office Postgres সত্য, ticket rail queue worker। Object storage file, search index derived, control room logs metrics traces, gate guard auth tenant rate limit। Read cache aside, write Postgres আগে outbox সহ। App বদলিযোগ্য, সত্য এক জায়গায়, derived store আবার বানানো যায়। Scale ক্রমে, index, pool, cache, replica, partition, shard শেষে। Consistency feature ধরে, টাকায় strong, feed এ eventual।

Practice এখন। প্রতিদিন একটা drill চল্লিশ minute timer দিয়ে মুখে বলো। Requirements, estimates, API, schema, architecture, bottleneck, trade-off, failure, খরচ। Rate limiter কে এগারো নম্বর drill ধরো। হিসাব দশ minute এর নিচে নামাও। প্রতিটা drill এ shard বা Kafka তে লাফ না দিয়ে শেষ করো। Hostile প্রশ্ন জোরে বলো। শেষ পাঁচ minute সবসময় রাখো, what breaks first নিজে বলো।
