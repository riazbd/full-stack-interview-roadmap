# Glossary: সহজ বাংলায় সব Technical শব্দ

> 🇧🇩 সহজ বাংলায়: interview-তে যেসব ইংরেজি শব্দ বারবার আসবে, সেগুলোর মানে চায়ের আড্ডার ভাষায়। শব্দটা চিনলে বাকি পড়া অর্ধেক সহজ হয়ে যাবে।

**Nav:** [README](README.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Topics](topics/sql.md) · [Visuals](visuals/README.md)

## কীভাবে ব্যবহার করবে

- পড়ার সময় অচেনা শব্দ পেলে এখানে খোঁজো (Ctrl+F)। মানে বুঝে আবার মূল ফাইলে ফিরে যাও।
- প্রতিটা শব্দের পাশে এক লাইনের উদাহরণ আছে। উদাহরণটা নিজের ভাষায় বলতে পারলেই শব্দটা শেখা হলো।
- Interview-তে উত্তর ইংরেজিতে দেবে, কিন্তু বোঝাটা বাংলায় হলে উত্তর আটকাবে না।
- প্রতিটা বিভাগের ভেতরে শব্দগুলো A-Z সাজানো।

## সূচি (বিভাগ অনুযায়ী)

- [SQL (ডেটাবেসে প্রশ্ন করা)](#sql) : 49টা শব্দ
- [Schema Design (টেবিল সাজানো)](#schema-design) : 27টা শব্দ
- [Laravel / PHP](#laravel--php) : 23টা শব্দ
- [Node / TypeScript / JavaScript](#node--typescript--javascript) : 30টা শব্দ
- [React / Next.js](#react--nextjs) : 28টা শব্দ
- [API / Auth / Security (নিরাপত্তা)](#api--auth--security) : 33টা শব্দ
- [System Design (বড় সিস্টেম সাজানো)](#system-design) : 31টা শব্দ
- [DSA / OOP / CS (ভিত্তি)](#dsa--oop--cs) : 33টা শব্দ
- [DevOps / Production (লাইভ সার্ভার)](#devops--production) : 29টা শব্দ
- [AI / LLM](#ai--llm) : 30টা শব্দ
- [Behavioral / HR / Salary (মানুষ ও বেতন)](#behavioral--hr--salary) : 15টা শব্দ

মোট **328টা** শব্দ।


## SQL

> 🇧🇩 সহজ বাংলায়: SQL (ডেটাবেসে প্রশ্ন করা) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **ACID** | ট্রানজ্যাকশনের ৪টা গ্যারান্টি: হয় পুরোটা হবে, নয়তো কিছুই না, মাঝখানে ভাঙা অবস্থা থাকবে না | টাকা পাঠানো: এক অ্যাকাউন্ট থেকে কাটা আর অন্যটায় যোগ, দুটোই একসাথে |
| **Aggregate function** | অনেক row মিলিয়ে একটা মান বের করা | SUM(amount) মানে সব amount যোগ করা |
| **Anti-join** | যাদের কোনো match নেই, শুধু তাদের বের করা | যে customer কখনো order করেনি |
| **B-tree index** | বইয়ের সূচিপত্রের মতো গাছ-আকৃতির index, খোঁজা দ্রুত হয় | email দিয়ে user খুঁজতে পুরো table না ঘেঁটে সরাসরি যাওয়া |
| **CASE** | SQL-এর if/else | amount > 1000 হলে 'বড়', নাহলে 'ছোট' |
| **CHECK constraint** | ডেটাবেস নিজে নিয়ম যাচাই করে, ভুল ডেটা ঢুকতে দেয় না | price >= 0 না হলে insert আটকে যাবে |
| **Clustered index** | টেবিলের row গুলোই index-এর order-এ সাজানো থাকে (MySQL InnoDB) | primary key অনুযায়ী row সাজানো |
| **COALESCE** | প্রথম non-NULL মানটা নেওয়া | COALESCE(nickname, name) মানে nickname না থাকলে name |
| **Composite index** | একাধিক column মিলিয়ে একটা index | (tenant_id, created_at) দিয়ে দ্রুত filter + sort |
| **Conditional aggregation** | শর্ত দিয়ে যোগ/গণনা, pivot report বানাতে লাগে | SUM(CASE WHEN status='paid' THEN amount END) |
| **Correlated subquery** | ভেতরের query বাইরের প্রতিটা row-এর জন্য আবার চলে | প্রতিটা customer-এর শেষ order খোঁজা |
| **Covering index** | query-র দরকারি সব column index-এই আছে, table-এ যাওয়াই লাগে না | শুধু id আর email লাগলে index থেকেই উত্তর |
| **CTE (WITH)** | query-র ভেতরে নাম দেওয়া অস্থায়ী ধাপ, পড়তে সহজ | WITH paid AS (...) তারপর paid থেকে select |
| **Cursor / keyset pagination** | শেষ দেখা id ধরে পরের page, বড় table-এ দ্রুত | WHERE id > 5000 ORDER BY id LIMIT 20 |
| **Deadlock** | দুজন একে অপরের lock-এর জন্য অপেক্ষা করে আটকে গেছে | দুই transaction উল্টো order-এ row lock করলে হয় |
| **DELETE vs TRUNCATE vs DROP** | DELETE শর্তমতো row মোছে, TRUNCATE সব row মোছে, DROP table-ই ফেলে দেয় | পরীক্ষার ডেটা মুছতে TRUNCATE, table বাদ দিতে DROP |
| **DENSE_RANK** | rank, কিন্তু ফাঁক থাকে না: 1,1,2 | দুজন প্রথম হলে পরের জন দ্বিতীয়ই |
| **DISTINCT** | ডুপ্লিকেট বাদ দিয়ে unique মান | কোন কোন শহর থেকে order এসেছে |
| **EXPLAIN** | ডেটাবেস query টা কীভাবে চালাবে তার পরিকল্পনা দেখায় | slow query-তে seq scan হচ্ছে কিনা দেখা |
| **Foreign key (FK)** | এক table-এর column অন্য table-এর row-কে নির্দেশ করে, ভুয়া নির্দেশ আটকায় | orders.customer_id অবশ্যই আসল customer হতে হবে |
| **GROUP BY** | একই মানের row গুলোকে এক দলে ফেলা | branch অনুযায়ী মোট বিক্রি |
| **HAVING** | GROUP BY-এর পর দলের ওপর শর্ত | যে branch-এর বিক্রি ১ লাখের বেশি শুধু তারা |
| **Index** | খোঁজা দ্রুত করার সূচি, কিন্তু লেখা একটু ধীর হয় আর জায়গা লাগে | phone নম্বর দিয়ে user খোঁজা |
| **INNER JOIN** | দুই table-এর মিল থাকা row গুলোই আসে | order আছে এমন customer-রাই আসবে |
| **Isolation level** | একসাথে চলা transaction একে অপরের কতটা দেখতে পাবে তার নিয়ম | Read Committed-এ অর্ধেক-হওয়া কাজ দেখা যায় না |
| **JOIN** | দুই table মিলিয়ে একসাথে দেখা | order-এর সাথে customer-এর নাম আনা |
| **LAG / LEAD** | আগের/পরের row-এর মান দেখা | আজকের বিক্রি বনাম গতকালের বিক্রি |
| **LEFT JOIN** | বাম table-এর সবাই আসবে, মিল না থাকলে NULL | order না করা customer-ও তালিকায় থাকবে |
| **N+1 query** | ১টা query-র পর প্রতিটা row-এর জন্য আলাদা query, মোট N+1 বার ডেটাবেসে যাওয়া | 100টা order আনতে 101টা query চললে সেটাই N+1 |
| **Normalization (1NF-3NF)** | একই তথ্য বারবার না রেখে table ভাগ করা, যাতে বদলালে সব জায়গায় বদলায় | customer-এর ঠিকানা প্রতিটা order-এ না লিখে customer table-এ একবার |
| **NULL** | মান নেই / জানা নেই; 0 বা খালি লেখা নয় | phone না দিলে NULL, তাই = NULL নয়, IS NULL |
| **OFFSET pagination** | এতগুলো row বাদ দিয়ে পরের page; গভীরে গেলে ধীর | LIMIT 20 OFFSET 10000 মানে ১০ হাজার row গুনে বাদ দেওয়া |
| **ON DELETE CASCADE** | মূল row মুছলে নির্ভরশীল row-ও মুছে যাবে | customer মুছলে তার order-ও মুছবে, সাবধানে ব্যবহার |
| **Optimistic locking** | আগে lock না করে, লেখার সময় যাচাই করা যে মাঝখানে কেউ বদলায়নি | version নম্বর মিললেই update হবে |
| **Partial index** | শুধু শর্ত মেলা row গুলোর index, ছোট আর দ্রুত | শুধু status='pending' row গুলোর index |
| **Pessimistic locking** | আগেই row lock করে রাখা, অন্যরা অপেক্ষা করবে | শেষ room বুক করার সময় row lock করা |
| **Primary key (PK)** | প্রতিটা row-এর একমাত্র পরিচয় নম্বর | users.id |
| **Query execution order** | SQL লেখার order আর চলার order আলাদা: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY | তাই WHERE-এ SELECT-এর alias ব্যবহার করা যায় না |
| **RANK** | rank, সমান হলে পরের নম্বরে ফাঁক থাকে: 1,1,3 | দুজন প্রথম হলে পরের জন তৃতীয় |
| **Recursive CTE** | নিজেকে ডেকে গাছের মতো কাঠামো ঘোরা | manager-এর অধীনে সব কর্মচারী বের করা |
| **Row multiplication** | join-এ এক row অনেকবার এসে SUM ফুলে যাওয়া | order join item করলে order-এর total বারবার যোগ হয় |
| **ROW_NUMBER** | প্রতিটা row-কে ক্রমিক নম্বর দেওয়া | প্রতিটা customer-এর সর্বশেষ order বের করা |
| **Self join** | একই table নিজের সাথে join | কর্মচারীর পাশে তার manager-এর নাম |
| **Semi-join** | match আছে এমন row, কিন্তু ডুপ্লিকেট ছাড়া (EXISTS) | order আছে এমন customer, একবার করে |
| **Seq scan** | পুরো table একে একে পড়া; বড় table-এ ধীর | index না থাকলে ডেটাবেস সব row ঘাঁটে |
| **Transaction** | কয়েকটা কাজ এক বান্ডিল: সব হবে অথবা একটাও না | order তৈরি + stock কমানো একসাথে |
| **UNION vs UNION ALL** | দুই ফলাফল জোড়া দেওয়া; UNION ডুপ্লিকেট বাদ দেয়, ALL দেয় না | দুই branch-এর তালিকা মেলানো |
| **UNIQUE constraint** | একই মান দুবার ঢুকতে দেয় না | একই email দিয়ে দুটো account হবে না |
| **Window function** | row না কমিয়ে প্রতিটা row-এর পাশে হিসাব দেখানো | প্রতিটা order-এর পাশে চলতি মোট (running total) |

## Schema Design

> 🇧🇩 সহজ বাংলায়: Schema Design (টেবিল সাজানো) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **Access pattern** | ডেটা কীভাবে পড়া/লেখা হবে তার ধরন; schema বানানোর আগে এটা জানতে হয় | 'branch অনুযায়ী আজকের বিক্রি' এই প্রশ্নটাই আগে ঠিক করা |
| **Audit log** | কে, কখন, কী বদলাল, আগের মান কী ছিল তার রেকর্ড | দাম কে বদলেছে পরে খুঁজে পাওয়া |
| **Cardinality** | সম্পর্কের ধরন: 1:1, 1:N, N:N | এক customer-এর অনেক order = 1:N |
| **Composite key** | দুই column মিলিয়ে পরিচয় | (tenant_id, invoice_no) মিলিয়ে unique |
| **Denormalization** | পড়া দ্রুত করতে ইচ্ছা করে কিছু তথ্য ডুপ্লিকেট রাখা | report-এর জন্য order-এ customer_name কপি রাখা |
| **Document numbering** | invoice নম্বর ফাঁক/ডুপ্লিকেট ছাড়া দেওয়া | INV-2026-0001, 0002 পরপর |
| **Double-entry accounting** | প্রতিটা লেনদেনে debit = credit, হিসাব মিলতেই হবে | বিক্রি হলে cash বাড়ে, আয় বাড়ে, দুই দিক সমান |
| **EAV (entity-attribute-value)** | সব বৈশিষ্ট্য এক table-এ key-value করে রাখা; query কঠিন হয়ে যায় | সাধারণত এড়িয়ে চলা ভালো, column বানানো ভালো |
| **Entity** | যে জিনিসটার নিজস্ব পরিচয় আছে: customer, order, product | প্রতিটা entity সাধারণত একটা table |
| **Expand-contract migration** | আগে নতুন column যোগ, ডেটা ভরা, পরে পুরোনো বাদ; downtime ছাড়া বদল | নাম বদলাতে তিন ধাপে migration |
| **JSONB** | Postgres-এ JSON রাখার column; নমনীয় কিন্তু নিয়ম কম | বদলাতে থাকা অতিরিক্ত তথ্যের জন্য |
| **Junction table** | N:N সম্পর্কের মাঝের table | order_item: কোন order-এ কোন product, কতটা |
| **Ledger (movements)** | শুধু যোগ-বিয়োগের ইতিহাস রাখা, বর্তমান মান হিসাব করে বের করা | stock = সব আসা - সব যাওয়া |
| **Lifecycle / status** | একটা জিনিসের অবস্থার ধাপ: draft, approved, posted, cancelled | order বাতিল হলেও row থাকে, status বদলায় |
| **Money as DECIMAL** | টাকা float-এ নয়, DECIMAL-এ; float-এ 0.1+0.2 ভুল হয় | দাম 199.99 ঠিকঠাক রাখা |
| **Multi-tenancy** | একই সিস্টেমে অনেক কোম্পানি (tenant), একে অপরের ডেটা দেখবে না | এক SaaS-এ ৫০টা resort, প্রত্যেকে শুধু নিজেরটা দেখে |
| **Noisy neighbour** | এক tenant-এর ভারী কাজে অন্যরা ধীর হয়ে যাওয়া | এক কোম্পানির বড় report-এ সবার page ধীর |
| **Partitioning** | বড় table-কে তারিখ/মান অনুযায়ী ভাগ করা | প্রতি মাসের order আলাদা ভাগে |
| **RBAC** | role অনুযায়ী অনুমতি: admin, manager, staff | cashier discount দিতে পারবে না, manager পারবে |
| **Row Level Security (RLS)** | ডেটাবেস নিজে row আটকে দেয়: tenant শুধু নিজের row দেখবে | কোডে ভুল হলেও অন্য tenant-এর ডেটা আসবে না |
| **Schema-per-tenant vs shared schema** | প্রতি কোম্পানির আলাদা table-সেট, নাকি এক table-এ tenant_id column | শুরুতে shared + tenant_id সহজ ও সস্তা |
| **SKU / variant** | product-এর নির্দিষ্ট রূপ: লাল, L সাইজ | একটা T-shirt-এর প্রতিটা রঙ-সাইজ আলাদা SKU |
| **Soft delete** | row না মুছে deleted_at বসিয়ে লুকিয়ে রাখা | ভুলে মোছা customer ফেরত আনা যায় |
| **Surrogate vs natural key** | নিজে বানানো id বনাম আসল জগতের পরিচয় (email, NID) | email বদলাতে পারে, তাই id আলাদা রাখা ভালো |
| **Tenant** | SaaS ব্যবহার করা একটা কোম্পানি/গ্রাহক | প্রতিটা resort একেকটা tenant |
| **Timezone handling** | সময় UTC-তে রাখা, দেখানোর সময় স্থানীয় সময়ে বদলানো | ঢাকার সন্ধ্যা ৭টা UTC-তে দুপুর ১টা হিসেবে রাখা |
| **UUID vs bigint id** | লম্বা এলোমেলো id বনাম ছোট ক্রমিক নম্বর | UUID অনুমান করা যায় না, bigint ছোট ও দ্রুত |

## Laravel / PHP

> 🇧🇩 সহজ বাংলায়: Laravel / PHP অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **Artisan** | Laravel-এর command line হাতিয়ার | php artisan migrate দিয়ে table বানানো |
| **Blade** | Laravel-এর template ভাষা, HTML-এর ভেতরে PHP | {{ $user->name }} দিয়ে নাম দেখানো |
| **Composer** | PHP-র package manager; lock file-এ ঠিক কোন version তা লেখা থাকে | composer require দিয়ে library আনা |
| **Eager loading (with)** | সম্পর্কিত ডেটা আগেই এক query-তে আনা, N+1 ঠেকাতে | Order::with('customer') |
| **Eloquent** | Laravel-এর ORM: table-কে PHP class হিসেবে ব্যবহার | User::where('active', true)->get() |
| **Event / listener** | কিছু ঘটলে জানানো, অন্য কোড শুনে কাজ করে | order হলে email পাঠানোর listener |
| **Factory (testing)** | পরীক্ষার জন্য ভুয়া ডেটা বানানোর ছাঁচ | User::factory()->count(10)->create() |
| **FormRequest** | validation-এর নিয়ম আলাদা class-এ রাখা | controller পরিষ্কার থাকে, নিয়ম এক জায়গায় |
| **Gate / Policy** | কে কোন কাজ করতে পারবে তার নিয়ম | শুধু মালিকই নিজের post মুছতে পারবে |
| **Horizon** | Laravel queue দেখা ও সামলানোর dashboard | কোন job আটকে আছে দেখা |
| **Mass assignment** | একবারে অনেক field বসানো; fillable দিয়ে অনুমতি সীমিত রাখতে হয় | is_admin পাঠিয়ে admin হয়ে যাওয়া ঠেকানো |
| **Middleware** | request controller-এ যাওয়ার আগে/পরে চলা পাহারাদার কোড | login আছে কিনা যাচাই করা |
| **Migration** | কোড দিয়ে table বানানো/বদলানো, ইতিহাসসহ | নতুন column যোগের migration লেখা |
| **Opcache** | PHP কোড compile করে মনে রাখা, প্রতিবার আবার পড়তে হয় না | production-এ page দ্রুত হয় |
| **PHP-FPM** | PHP চালানোর process manager, Nginx তার কাছে request পাঠায় | অনেক worker একসাথে request সামলায় |
| **PSR-4 autoloading** | class-এর নাম দেখে ফাইল নিজে খুঁজে নেওয়া | require লিখতে হয় না, Composer সামলায় |
| **Query builder** | Eloquent ছাড়া সরাসরি query সাজানো; raw SQL-এর চেয়ে নিরাপদ | DB::table('orders')->where('status','paid') |
| **Queue / job** | ভারী কাজ পরে করার জন্য লাইনে রাখা | email পাঠানো queue-তে দিয়ে page দ্রুত ফেরত |
| **Request lifecycle** | request এসে route, middleware, controller, response পর্যন্ত যাত্রা | প্রতিটা ধাপ কোথায় হয় জানা |
| **Route-model binding** | URL-এর id থেকে সরাসরি model পেয়ে যাওয়া | /users/5 দিলে User object হাতে আসে |
| **Service container** | class-এর দরকারি জিনিস নিজে বানিয়ে দেওয়ার ব্যবস্থা (DI) | controller-এ service চাইলেই container দেয় |
| **Service provider** | Laravel চালুর সময় জিনিস register/boot করার জায়গা | নিজের service বাঁধতে provider লেখা |
| **Singleton / scoped binding** | container একটাই object দেবে, নাকি প্রতি request-এ একটা | settings-এর জন্য singleton যথেষ্ট |

## Node / TypeScript / JavaScript

> 🇧🇩 সহজ বাংলায়: Node / TypeScript / JavaScript অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **any vs unknown vs never** | any মানে যাচাই বন্ধ, unknown মানে আগে যাচাই করো, never মানে হতেই পারে না | বাইরে থেকে আসা ডেটা unknown ধরা নিরাপদ |
| **Backpressure** | পড়ার গতি লেখার চেয়ে বেশি হলে থামিয়ে সামলানো | বড় file পড়তে গিয়ে memory ভরে যাওয়া ঠেকানো |
| **Buffer** | কাঁচা byte রাখার জায়গা, লেখা নয় | ছবি/file-এর ডেটা Buffer-এ থাকে |
| **Callback / Promise / async-await** | পরে শেষ হবে এমন কাজ সামলানোর তিন যুগের ধরন | await দিয়ে অপেক্ষা করে ফল নেওয়া |
| **Closure** | ভেতরের function বাইরের variable মনে রাখে | counter function নিজের গণনা মনে রাখে |
| **Cluster / worker threads** | অনেক CPU core ব্যবহার: cluster আলাদা process, worker thread একই process-এ | ছবি resize-এর ভারী কাজ worker-এ পাঠানো |
| **Coercion (== vs ===)** | == টাইপ বদলে মেলায়, === বদলায় না; === ব্যবহার করো | '5' == 5 সত্য, '5' === 5 মিথ্যা |
| **CPU-bound vs I/O-bound** | হিসাবে আটকানো বনাম অপেক্ষায় আটকানো | ছবি প্রসেস CPU-bound, ডেটাবেসের অপেক্ষা I/O-bound |
| **Curry** | অনেক argument-এর function-কে একটা একটা করে দেওয়া | add(2)(3) মানে ৫ |
| **Debounce vs throttle** | debounce থামলে চালায়, throttle নির্দিষ্ট বিরতিতে চালায় | search বাক্সে লেখা থামলেই খোঁজা = debounce |
| **Discriminated union** | একটা চিহ্ন দেখে কোন ধরনের ডেটা বোঝা যায় | status: 'paid' হলে paidAt থাকবেই |
| **ESM vs CommonJS** | import/export বনাম require/module.exports, দুই module পদ্ধতি | নতুন কোডে ESM, পুরোনো package-এ CommonJS মেলে |
| **Event loop** | Node-এর একটাই মূল সুতো, কাজ শেষ হলে পরেরটা ধরে; অপেক্ষার কাজ পাশে সরিয়ে রাখে | ডেটাবেসের অপেক্ষায় অন্য request চলতে থাকে |
| **Generics** | টাইপকে parameter হিসেবে দেওয়া, এক কোড অনেক টাইপে চলে | Array<string> মানে লেখার তালিকা |
| **Graceful shutdown** | বন্ধ হওয়ার আগে চলতি কাজ শেষ করে নামা | deploy-এর সময় মাঝপথের request কাটা পড়ে না |
| **Hoisting / TDZ** | ঘোষণা উপরে উঠে যায়; let/const ঘোষণার আগে ছোঁয়া যায় না (TDZ) | ঘোষণার আগে ব্যবহার করলে error |
| **libuv thread pool** | Node-এর পেছনের কর্মী দল, file/crypto-র কাজ করে (default 4) | একসাথে অনেক file পড়লে pool ভরে যেতে পারে |
| **Memory leak** | ব্যবহার শেষ, তবু memory ছাড়ছে না; ধীরে ধীরে ভরে যায় | event listener সরাতে ভুলে গেলে হয় |
| **Microtask vs macrotask** | Promise-এর কাজ (micro) timer-এর (macro) আগে চলে | console-এ 1,4,3,2 ছাপার রহস্য এটাই |
| **Narrowing** | যাচাই করে টাইপ ছোট করে নিশ্চিত হওয়া | typeof x === 'string' হলে x লেখাই |
| **nextTick vs setImmediate** | CommonJS-এ sync কোডের পরেই nextTick (ES module-এর উপরের স্তরে Promise আগে), setImmediate পরের চক্রে | output prediction প্রশ্নের প্রিয় জুটি |
| **Non-blocking I/O** | অপেক্ষা না করে অন্য কাজ করা | এক Node হাজারো connection সামলাতে পারে |
| **Operational vs programmer error** | আশা করা সমস্যা (নেটওয়ার্ক) বনাম কোডের ভুল (bug) | প্রথমটা সামলাও, দ্বিতীয়টায় crash করে জানাও |
| **Prototype** | JS-এ object অন্য object থেকে বৈশিষ্ট্য ধার করে | class আসলে prototype-এর উপর মিষ্টি আবরণ |
| **Stale closure** | পুরোনো মান আটকে থাকা function | interval পুরোনো count-ই দেখতে থাকে |
| **Streams** | ডেটা টুকরো টুকরো করে পড়া/লেখা, পুরোটা memory-তে নয় | 5GB CSV stream করে import করা |
| **this (4 rules)** | this কার, তা নির্ভর করে কীভাবে ডাকা হলো তার ওপর; arrow function বাইরের this ধরে | method আলাদা করে ডাকলে this হারিয়ে যায় |
| **Type vs interface** | দুটোই টাইপের আকার বর্ণনা করে; union লাগলে type, বাড়ানো লাগলে interface | সাধারণ object-এ যেকোনো একটা, দলে এক নিয়ম |
| **Utility types** | Partial, Pick, Omit-এর মতো তৈরি টাইপ-বদলানো হাতিয়ার | Pick<User,'id'|'name'> মানে শুধু দুটো field |
| **zod (runtime validation)** | চলার সময় ডেটা যাচাই; TypeScript-এর টাইপ শুধু লেখার সময় | API-তে আসা ডেটা zod দিয়ে যাচাই করা |

## React / Next.js

> 🇧🇩 সহজ বাংলায়: React / Next.js অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **Accessibility (a11y)** | সবার জন্য ব্যবহারযোগ্য: keyboard, screen reader, contrast | button-এ ঠিক label থাকা |
| **Batching** | অনেক state বদল একবারে render করা | তিনটা setState-এ একবারই আঁকা হয় |
| **Client Component** | browser-এ চলে, click/state আছে ('use client') | button, form, interactive অংশ |
| **Code splitting / lazy loading** | কোড ভাগ করে দরকারমতো লোড করা | ভারী chart শুধু ওই page-এ লোড হয় |
| **Controlled component** | input-এর মান React state-এ থাকে | value + onChange দুটোই দেওয়া |
| **Core Web Vitals (LCP/INP/CLS)** | page কত দ্রুত দেখায়, click-এ সাড়া দেয়, লাফায় কিনা তার মাপ | ছবির জায়গা আগে রাখলে CLS কমে |
| **CORS** | browser অন্য domain-এর API ডাকতে দেবে কিনা তার নিয়ম; server অনুমতি দেয় | frontend আলাদা domain হলে CORS সেট করতে হয় |
| **Critical rendering path** | HTML থেকে পর্দায় ছবি পর্যন্ত ধাপগুলো | বড় CSS/JS আটকে দিলে page দেরিতে দেখায় |
| **Custom hook** | নিজের বানানো hook, logic ভাগ করে নেওয়ার জন্য | useDebounce, useFetch |
| **Error boundary** | এক অংশ ভাঙলে পুরো page না ভেঙে বিকল্প দেখানো | widget ভাঙলেও বাকি page চলে |
| **Event bubbling / delegation** | click ভেতর থেকে বাইরে ওঠে; বাবা element-এ এক listener-এ সব ধরা | তালিকার প্রতিটা item-এ আলাদা listener নয় |
| **ISR (incremental static regeneration)** | তৈরি page মাঝে মাঝে পেছনে নতুন করে বানানো | product page প্রতি ৬০ সেকেন্ডে হালনাগাদ |
| **Keys (list)** | তালিকার প্রতিটা item-এর স্থায়ী পরিচয়; index দিলে ভুল হতে পারে | key={item.id}, index নয় |
| **Memoization (useMemo/React.memo)** | হিসাব/render মনে রেখে অকারণে আবার না করা | ভারী হিসাব শুধু দরকার বদলালে আবার |
| **Prop drilling** | অনেক স্তর পেরিয়ে prop পাঠানো; composition/context দিয়ে কমানো | দাদা থেকে নাতিকে prop পাঠাতে বাবাকে বহন করতে হয় |
| **Re-render** | React আবার component চালিয়ে নতুন ছবি বানায়; state/prop বদলালে হয় | parent render হলে child-ও সাধারণত হয় |
| **Reconciliation / commit** | আগের ছবির সাথে মিলিয়ে শুধু বদলানো অংশ পর্দায় বসানো | পুরো page আবার আঁকা হয় না |
| **Rules of hooks** | hook সবসময় উপরে, শর্ত ছাড়া, একই order-এ | if-এর ভেতরে useState রাখা যাবে না |
| **Server Action** | server-এ চলা function, form থেকে সরাসরি ডাকা যায় | form submit-এ ডেটাবেসে লেখা |
| **Server Component (RSC)** | server-এ render হয়, browser-এ JS যায় না; ডেটা সরাসরি আনা যায় | তালিকা দেখানো page server-এই তৈরি |
| **SSR vs SSG** | প্রতি request-এ page বানানো বনাম আগেই বানিয়ে রাখা | dashboard SSR, blog SSG |
| **State placement** | state কোথায় থাকবে: local, context, server cache (TanStack Query), global store | server-এর ডেটা TanStack Query-তে, UI-র অবস্থা local-এ |
| **Streaming (Next.js)** | page-এর অংশ তৈরি হলেই পাঠিয়ে দেওয়া, পুরোটার অপেক্ষা নয় | আগে কাঠামো, পরে ধীর অংশ |
| **Suspense** | ডেটা আসার আগে অপেক্ষার ছবি দেখানো | loading কঙ্কাল (skeleton) দেখানো |
| **TanStack Query** | server ডেটা আনা, cache, আবার আনার ব্যবস্থা | একই ডেটা বারবার API ডাকে না |
| **useEffect** | render-এর পর পার্শ্বকাজ: ডেটা আনা, listener বসানো; cleanup-এ সরানো | অনেক ক্ষেত্রে effect লাগেই না, হিসাব render-এই হয় |
| **useRef** | মান মনে রাখা কিন্তু বদলালে render নয়; DOM ধরতেও লাগে | input-এ focus দেওয়া |
| **Virtualized list** | দেখা যাচ্ছে এমন row গুলোই আঁকা, ১০ হাজার row-তেও দ্রুত | scroll করলে row বদলে বদলে আসে |

## API / Auth / Security

> 🇧🇩 সহজ বাংলায়: API / Auth / Security (নিরাপত্তা) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **ABAC** | বৈশিষ্ট্য দেখে অনুমতি: নিজের branch, নিজের ডেটা | manager শুধু নিজের branch-এর report দেখবে |
| **API key** | সার্ভিস চেনার গোপন চাবি; hash করে রাখতে হয়, scope সীমিত | শুধু পড়ার অনুমতিওয়ালা key দেওয়া |
| **Authentication vs authorization** | তুমি কে (login) বনাম তুমি কী করতে পারো (অনুমতি) | login থাকলেই admin-এর কাজ করা যাবে না |
| **Backoff (exponential)** | ব্যর্থ হলে অপেক্ষা বাড়িয়ে আবার চেষ্টা, সাথে এলোমেলো jitter | 1s, 2s, 4s অপেক্ষা করে retry |
| **Broken access control** | অনুমতি যাচাই না থাকায় অন্যের ডেটা/কাজ করা যায় (OWASP A01) | URL-এ id বদলে অন্যের invoice দেখা |
| **Cookie flags (HttpOnly/Secure/SameSite)** | cookie JS পড়তে পারবে না, শুধু HTTPS-এ যাবে, অন্য site থেকে আসবে না | session cookie-তে তিনটাই বসানো |
| **CSP (Content Security Policy)** | browser-কে বলা কোন script চলতে পারবে | XSS হলেও বাইরের script চলবে না |
| **CSRF** | তোমার login ব্যবহার করে অন্য site থেকে ভুয়া request পাঠানো | ব্যাংকে login থাকা অবস্থায় খারাপ site টাকা পাঠায় |
| **DTO / mass assignment guard** | কোন field নেওয়া হবে তার তালিকা; বাড়তি field ফেলে দেওয়া | is_admin পাঠালেও নেওয়া হবে না |
| **Error response format** | সব error একই আকারে: code, message, details | frontend একভাবে সব error দেখাতে পারে |
| **Idempotency key** | একই request বারবার গেলেও কাজ একবারই হবে তার চাবি | payment retry হলেও টাকা একবারই কাটবে |
| **IDOR** | id বদলে অন্যের জিনিস দেখা/বদলানো | /invoices/101 থেকে 102 করে অন্যেরটা দেখা |
| **Injection (SQLi)** | ব্যবহারকারীর লেখা query-র অংশ হয়ে যাওয়া | ' OR 1=1 দিয়ে সব ডেটা বের করা |
| **JWT** | স্বাক্ষর করা token, ভেতরে তথ্য থাকে; server-এ session রাখতে হয় না | মেয়াদ ছোট রাখা, বাতিল করা কঠিন বলে সাবধান |
| **OAuth 2.0 / OIDC / PKCE** | অন্য সার্ভিস দিয়ে login/অনুমতির নিয়ম; OIDC পরিচয় যোগ করে, PKCE মোবাইল/SPA-র সুরক্ষা | Google দিয়ে login করা |
| **OpenAPI** | API-র চুক্তিপত্র: কোন endpoint, কী নেয়, কী দেয় | frontend-backend আগেই চুক্তি মেনে কাজ করে |
| **OWASP Top 10** | ওয়েব নিরাপত্তার সবচেয়ে সাধারণ ১০ ঝুঁকির তালিকা (2025 সংস্করণ চলছে) | interview-তে প্রতিটার উদাহরণ + সমাধান জানা |
| **Password hashing (bcrypt/argon2)** | password উল্টানো যায় না এমনভাবে রাখা, লবণসহ (salt) | ডেটাবেস ফাঁস হলেও password পাওয়া যায় না |
| **Rate limiting** | নির্দিষ্ট সময়ে কত request চলবে তার সীমা | login চেষ্টা মিনিটে ৫ বার |
| **RBAC (API)** | role অনুযায়ী অনুমতি যাচাই প্রতিটা endpoint-এ | staff DELETE করতে পারবে না |
| **Refresh token rotation** | নতুন refresh token দিলে পুরোনোটা বাতিল; পুরোনোটা আবার এলে চুরি ধরা পড়ে | চুরি হওয়া token ব্যবহার হলেই সব session বন্ধ |
| **REST** | resource (noun) নিয়ে HTTP method (verb) দিয়ে কাজ করার ধরন | GET /orders/5, POST /orders |
| **Safe vs idempotent method** | safe মানে বদলায় না (GET), idempotent মানে বারবার করলেও একই ফল (PUT/DELETE) | GET বারবার ডাকলে ক্ষতি নেই |
| **Secrets management** | চাবি/পাসওয়ার্ড কোডে নয়, env/secret manager-এ; ফাঁস হলে বদলানো | API key GitHub-এ উঠলে সাথে সাথে rotate |
| **Session cookie** | server-এ session, browser-এ শুধু চাবি; বাতিল করা সহজ | logout করলেই session শেষ |
| **SQL injection fix** | parameterized query: ডেটা আর কোড আলাদা রাখা | WHERE id = ? দিয়ে মান বাঁধা |
| **SSRF** | server-কে দিয়ে ভেতরের ঠিকানায় request পাঠানো | URL দিলে server নিজের ভেতরের সার্ভিস ডেকে ফেলে |
| **Status codes** | 200 ঠিক, 201 তৈরি, 400 ভুল request, 401 login নেই, 403 অনুমতি নেই, 404 নেই, 409 সংঘর্ষ, 429 বেশি request, 500 server ভুল | অনুমতি না থাকলে 403, login না থাকলে 401 |
| **Supply chain failure** | ব্যবহৃত library/package-এই ঝুঁকি ঢোকা (OWASP A03, 2025) | lock file + audit + হালনাগাদ রাখা |
| **Validation (allowlist)** | যা চলবে শুধু তাই নেওয়া, বাকি বাতিল | status শুধু pending/paid/cancelled হতে পারবে |
| **Versioning / backward compatibility** | API বদলালেও পুরোনো ব্যবহারকারী ভাঙবে না | /v1 রেখে /v2 আনা, field মোছা নয় যোগ করা |
| **Webhook** | ঘটনা ঘটলে অন্য সার্ভিস তোমার URL-এ খবর পাঠায়; স্বাক্ষর যাচাই করতে হয় | payment হলে gateway webhook পাঠায় |
| **XSS** | অন্যের browser-এ তোমার দেওয়া script চালানো | comment-এ script বসিয়ে সবার cookie চুরি |

## System Design

> 🇧🇩 সহজ বাংলায়: System Design (বড় সিস্টেম সাজানো) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **API gateway** | সব request-এর এক দরজা: auth, rate limit, routing | মোবাইল app এক ঠিকানায় ডাকে, ভেতরে অনেক সার্ভিস |
| **Back-of-envelope estimation** | মোটামুটি হিসাব: QPS, storage, bandwidth | 1M request/day মানে গড়ে প্রায় 12 QPS |
| **CAP theorem** | নেটওয়ার্ক ভাগ হলে consistency নাকি availability, একটা বেছে নিতে হয় | ব্যাংকে consistency, social feed-এ availability |
| **CDN** | ছবি/file ব্যবহারকারীর কাছের server থেকে দেওয়া | ঢাকার ব্যবহারকারী ঢাকার কাছের cache থেকে ছবি পায় |
| **Circuit breaker** | ব্যর্থ সার্ভিসকে কিছুক্ষণ ডাকা বন্ধ রাখা, নিজে বাঁচা | payment সার্ভিস পড়ে গেলে বারবার ডেকে সময় নষ্ট নয় |
| **Consistency (strong/eventual)** | সাথে সাথে সবাই একই দেখবে, নাকি কিছুক্ষণ পরে মিলবে | like সংখ্যা eventual হলেও চলে, টাকার হিসাব নয় |
| **Consistent hashing** | server বাড়লে/কমলে অল্প ডেটা নড়ে এমনভাবে ভাগ করা | cache server যোগ হলে সব key বদলায় না |
| **Eventual consistency lag** | কপি হালনাগাদ হতে দেরি; সদ্য লেখা ডেটা কপিতে নাও থাকতে পারে | profile বদলে সাথে সাথে পুরোনোটা দেখা |
| **Failover** | মূলটা পড়লে বিকল্প নিজে দায়িত্ব নেওয়া | প্রধান ডেটাবেস পড়লে replica প্রধান হয় |
| **Functional vs non-functional requirement** | কী করবে বনাম কত দ্রুত/নির্ভরযোগ্যভাবে করবে | 'order করা যাবে' বনাম 'p95 300ms-এর নিচে' |
| **High-level design (HLD)** | বড় ছবি: কোন কোন অংশ, ডেটা কীভাবে যায় | client, API, DB, cache, queue আঁকা |
| **Horizontal vs vertical scaling** | আরও machine যোগ করা বনাম এক machine বড় করা | app server ২টা থেকে ৫টা করা horizontal |
| **Load balancer (L4/L7)** | কাজ অনেক server-এ ভাগ করা; L7 URL/header দেখে ভাগ করতে পারে | এক server পড়লে বাকিরা সামলায় |
| **Microservices vs modular monolith** | আলাদা আলাদা সার্ভিস বনাম এক app-এর ভেতরে পরিষ্কার ভাগ | শুরুতে modular monolith, দল/চাপ বাড়লে ভাগ |
| **Observability** | logs, metrics, traces দিয়ে ভেতরে কী হচ্ছে বোঝা | কোন request কোথায় ধীর trace-এ দেখা |
| **Outbox pattern** | ডেটাবেসে লেখার সাথেই পাঠানোর খবর লিখে রাখা, পরে পাঠানো | order হলো কিন্তু email-এর খবর হারাল না |
| **Presence (chat)** | কে online আছে জানা, heartbeat দিয়ে | chat-এ সবুজ বিন্দু |
| **QPS / peak vs average** | প্রতি সেকেন্ডে request; ব্যস্ত সময় গড়ের 2-5 গুণ | ঈদের আগে order-এর চাপ |
| **Queue / async work** | কাজ লাইনে রেখে পেছনে করা, ব্যবহারকারী অপেক্ষা করে না | ছবি প্রসেস queue-তে, page সাথে সাথে ফেরত |
| **Rate limiter design** | token bucket/leaky bucket দিয়ে গতি সীমিত করা | প্রতি user মিনিটে 100 request |
| **Read replica** | মূল ডেটাবেসের কপি, শুধু পড়ার কাজে; report-এর চাপ আলাদা থাকে | report replica থেকে, মূল ডেটাবেস হালকা থাকে |
| **Read:write ratio** | পড়া বনাম লেখার অনুপাত; cache লাগবে কিনা ঠিক করে | product page পড়া বেশি, লেখা কম |
| **Saga** | অনেক সার্ভিসের কাজ ধাপে ধাপে, ব্যর্থ হলে উল্টো ধাপে ফেরত | payment ব্যর্থ হলে stock ফেরত দেওয়া |
| **Sharding** | ডেটা ভাগ করে অনেক ডেটাবেসে রাখা | tenant অনুযায়ী ভাগ করা |
| **SLO / SLA / error budget** | কতটা ভালো থাকতে হবে তার লক্ষ্য ও মাপ | মাসে 99.9% সময় চালু থাকা |
| **SPOF (single point of failure)** | একটা জিনিস পড়লেই সব পড়ে | একটাই ডেটাবেস, backup নেই |
| **SQL vs NoSQL** | সম্পর্ক ও নিয়ম লাগলে SQL, নমনীয় আকার/বিশাল লেখায় NoSQL | order/টাকায় SQL, log-এ NoSQL চলতে পারে |
| **Stateless app tier** | server নিজে কিছু মনে রাখে না, যেকোনো server যেকোনো request সামলায় | session Redis/DB-তে, app server বাড়ানো সহজ |
| **Timeout / retry / jitter** | অপেক্ষার সীমা, আবার চেষ্টা, এলোমেলো বিরতি দিয়ে ভিড় এড়ানো | সবাই একসাথে retry করলে আবার ধস |
| **URL shortener** | লম্বা URL-এর ছোট কোড, redirect করা | ছোট কোড বানানো ও সংঘর্ষ এড়ানোই মূল প্রশ্ন |
| **WebSocket / SSE / polling** | দুই দিকের live যোগাযোগ / server থেকে খবর / বারবার জিজ্ঞেস করা | chat-এ WebSocket, notification-এ SSE চলতে পারে |

## DSA / OOP / CS

> 🇧🇩 সহজ বাংলায়: DSA / OOP / CS (ভিত্তি) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **Abstraction** | ভেতরের জটিলতা লুকিয়ে সহজ মুখ দেখানো | গাড়ি চালাতে engine বোঝা লাগে না |
| **Backtracking** | পথ ধরে এগিয়ে, আটকালে পিছিয়ে অন্য পথ | সব সম্ভাবনা চেষ্টা করে সমাধান খোঁজা |
| **BFS vs DFS** | স্তরে স্তরে ছড়িয়ে খোঁজা বনাম গভীরে ঢুকে খোঁজা | সবচেয়ে কাছেরটা BFS, পথ খোঁজা DFS |
| **Big-O** | ডেটা বাড়লে সময়/জায়গা কত বাড়ে তার মাপ | O(n) মানে দ্বিগুণ ডেটায় প্রায় দ্বিগুণ সময় |
| **Binary search** | সাজানো তালিকায় মাঝখান দেখে অর্ধেক বাদ দেওয়া | ১০ লাখে মাত্র প্রায় ২০ ধাপ |
| **BST / B-tree** | খোঁজার গাছ; B-tree ডেটাবেস index-এ, অনেক শাখা | index-এ B-tree বলে খোঁজা দ্রুত |
| **Deadlock (OS)** | দুজন একে অপরের ধরা জিনিসের অপেক্ষায় আটকে | একই order-এ lock নিলে এড়ানো যায় |
| **Design patterns** | চেনা সমস্যার চেনা সমাধান: Strategy, Factory, Observer ইত্যাদি | payment পদ্ধতি বদলাতে Strategy |
| **DNS** | নাম থেকে IP ঠিকানা খুঁজে দেওয়া | example.com কোন server-এ আছে জানা |
| **Dynamic programming** | ছোট উত্তরের হিসাব মনে রেখে বড়টা বানানো | একই হিসাব বারবার না করা |
| **Encapsulation** | ডেটা লুকিয়ে নিয়মমতো পথে ব্যবহার করতে দেওয়া | balance সরাসরি বদলানো যাবে না, deposit() দিয়ে |
| **Git merge vs rebase** | শাখা মেলানো ইতিহাসসহ, নাকি ইতিহাস সোজা করে সাজানো | নিজের শাখা rebase, মূল শাখায় merge |
| **Graph / topological sort** | বিন্দু ও সংযোগ; কাজের ক্রম সাজানো যেখানে আগে-পরে আছে | আগে migration, পরে deploy এই ক্রম |
| **Greedy** | প্রতিবার সেরা মনে হওয়াটা নেওয়া; সবসময় ঠিক নয় | কয়েনের সমস্যায় কখনো কাজ করে, কখনো না |
| **Hash map / collision** | চাবি থেকে সরাসরি জায়গা বের করা; দুই চাবি এক জায়গায় পড়লে collision | নাম দিয়ে নম্বর খোঁজা প্রায় সাথে সাথে |
| **Heap / priority queue** | সবচেয়ে বড়/ছোটটা সবসময় উপরে | top 10 বের করতে heap |
| **Inheritance vs composition** | 'হলো' সম্পর্ক বনাম 'আছে' সম্পর্ক; composition সাধারণত নিরাপদ | Car-এর Engine আছে, Car Engine নয় |
| **Intervals** | সময়ের খণ্ড মেলানো/সংঘর্ষ দেখা | দুটো meeting একই সময়ে পড়ল কিনা |
| **Linked list vs array** | শিকলের মতো জোড়া বনাম পরপর সাজানো; মাঝখানে ঢোকানো বনাম index-এ যাওয়া | array-তে ৫ নম্বরটা সাথে সাথে, list-এ হেঁটে যেতে হয় |
| **LRU cache** | জায়গা ভরলে সবচেয়ে কম ব্যবহৃতটা ফেলে দেওয়া | সাম্প্রতিক জিনিস মনে রাখা cache |
| **Mutex / semaphore** | একসাথে একজন ঢুকবে তার তালা / কয়জন ঢুকবে তার গণনা | stock কমানোর সময় একজনই |
| **Polymorphism** | একই ডাকে আলাদা আচরণ | সব payment পদ্ধতির pay() আলাদাভাবে কাজ করে |
| **Prefix sum** | আগাম যোগফল রেখে যেকোনো অংশের যোগ দ্রুত বের করা | ৫ থেকে ৯ নম্বর দিনের মোট বিক্রি |
| **Process vs thread** | আলাদা memory-র প্রোগ্রাম বনাম একই প্রোগ্রামের ভেতরের সুতো | thread হালকা, কিন্তু একে অপরের ডেটা নষ্ট করতে পারে |
| **Race condition** | কে আগে শেষ করবে তার ওপর ফল নির্ভর করা | দুজন একসাথে শেষ room বুক করা |
| **Sliding window** | চলমান জানালা ধরে হিসাব রাখা | শেষ ৭ দিনের চলতি যোগ |
| **SOLID** | ভালো class সাজানোর ৫ নিয়ম: এক দায়িত্ব, বাড়ানো যাবে বদলানো ছাড়া, ইত্যাদি | নতুন payment যোগ করতে পুরোনো কোড ছোঁয়া লাগে না |
| **Stack / monotonic stack** | শেষে ঢোকা আগে বের হয়; বাড়তি/কমতি ক্রম রাখা stack | বন্ধনী মেলানো, পরের বড় সংখ্যা খোঁজা |
| **TCP vs UDP** | নির্ভরযোগ্য, ক্রমমতো পৌঁছানো বনাম দ্রুত, হারালেও চলে | ওয়েব TCP, live ভিডিও/গেমে UDP |
| **TLS handshake** | HTTPS-এর শুরুতে চাবি বিনিময় ও পরিচয় যাচাই | certificate দেখে আসল server কিনা নিশ্চিত হওয়া |
| **Trie** | অক্ষর ধরে সাজানো গাছ, prefix খোঁজায় দ্রুত | autocomplete-এ 'dha' লিখলে Dhaka আসে |
| **Two pointers** | দুই দিক থেকে দুটো নির্দেশক এগিয়ে আনা | সাজানো তালিকায় দুই সংখ্যার যোগ মেলানো |
| **Union-find** | কোনগুলো এক দলে আছে তা রাখা ও মেলানো | দুজন একই দলে কিনা জানা |

## DevOps / Production

> 🇧🇩 সহজ বাংলায়: DevOps / Production (লাইভ সার্ভার) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **12-factor config** | সেটিংস কোডে নয়, environment-এ; একই কোড সব জায়গায় | ডেটাবেসের ঠিকানা env থেকে আসে |
| **Blue-green / canary / rolling deploy** | নতুন সংস্করণ পাশে তৈরি করে বদলানো / অল্প ব্যবহারকারীতে আগে / ধীরে ধীরে সব server-এ | canary-তে ৫% ব্যবহারকারী আগে নতুনটা পায় |
| **Cache invalidation / TTL** | পুরোনো cache ফেলা / কতক্ষণ বাঁচবে তার মেয়াদ | দাম বদলালে cache মুছে দেওয়া |
| **Cache stampede** | cache শেষ হতেই সবাই একসাথে DB-তে ঝাঁপ দেওয়া | একজন বানাবে, বাকিরা অপেক্ষা/পুরোনোটা পাবে |
| **Cache-aside** | আগে cache দেখা, না থাকলে DB থেকে এনে cache-এ রাখা | product page cache থেকে আসে |
| **CI/CD** | কোড উঠলেই test চলা (CI), পাশ হলে deploy (CD) | push করলেই test, সবুজ হলে live |
| **Connection pooling** | ডেটাবেস connection তৈরি করে ভাগ করে ব্যবহার | প্রতি request-এ নতুন connection নয় |
| **Container vs VM** | container শুধু app ও তার জিনিস, VM পুরো কম্পিউটার | container হালকা, সেকেন্ডে ওঠে |
| **Docker Compose** | কয়েকটা container একসাথে চালানোর ফাইল | app + DB + Redis এক command-এ |
| **Docker image / layer** | app-এর তৈরি প্যাকেট; ধাপে ধাপে স্তর, বদলানো স্তরই আবার বানায় | কোড বদলালে শুধু শেষ স্তর আবার তৈরি |
| **Eviction policy (Redis)** | memory ভরলে কোনটা ফেলবে তার নিয়ম (LRU ইত্যাদি) | কম ব্যবহৃত cache আগে ফেলা |
| **Feature flag** | কোড live-এ রেখে সুইচ দিয়ে চালু/বন্ধ করা | নতুন checkout আগে ১০% ব্যবহারকারীতে |
| **Golden signals** | latency, traffic, errors, saturation: সিস্টেমের স্বাস্থ্যের ৪ মাপ | error বাড়লেই alert |
| **Healthcheck / restart policy** | container বেঁচে আছে কিনা পরীক্ষা, মরলে আবার তোলা | অসুস্থ container-এ traffic পাঠানো বন্ধ |
| **Incident / postmortem / runbook** | সমস্যার সময়ের কাজ / পরে কারণ ও শিক্ষা লেখা / ধাপে ধাপে নির্দেশিকা | 'DB down হলে এই ৫ ধাপ' runbook-এ থাকে |
| **Logs vs metrics vs traces** | ঘটনার লেখা / সংখ্যার মাপ / এক request-এর পুরো যাত্রা | error-এর কারণ log-এ, ধীর জায়গা trace-এ |
| **Migration in deploy** | নতুন কোডের আগে/সাথে ডেটাবেস বদল, পুরোনো কোডও চলতে হবে | আগে column যোগ, পরে কোড, শেষে পুরোনো বাদ |
| **Multi-stage build** | বানানোর জিনিস ফেলে শুধু চালানোর অংশ রাখা, image ছোট | শেষ image-এ compiler থাকে না |
| **Nginx / reverse proxy** | সামনে দাঁড়িয়ে request ভেতরের app-এ পাঠানো, HTTPS সামলানো | Nginx থেকে Node/Laravel-এ request যায় |
| **p50 / p95 / p99 latency** | অর্ধেক / ৯৫% / ৯৯% request কত সময়ের মধ্যে শেষ; গড়ে ধীরগুলো লুকিয়ে যায় | p99 2s মানে ১০০ জনে ১ জন ২ সেকেন্ড অপেক্ষা করে |
| **PITR / RPO / RTO** | যেকোনো মুহূর্তে ফেরত যাওয়া / কত ডেটা হারানো চলবে / কতক্ষণে ফিরতে হবে | RPO ৫ মিনিট মানে সর্বোচ্চ ৫ মিনিটের ডেটা হারাবে |
| **Pub/sub (Redis)** | খবর ছড়িয়ে দেওয়া, যারা শুনছে তারা পায়; না শুনলে হারিয়ে যায় | live notification ছড়ানো |
| **Redis** | memory-তে থাকা দ্রুত ডেটা রাখার জায়গা: cache, session, queue, lock | session Redis-এ রাখলে যেকোনো server চেনে |
| **Replication lag** | কপি ডেটাবেস মূলের পেছনে থাকা | লেখার পরপরই কপিতে নাও দেখা যেতে পারে |
| **Restore drill** | backup থেকে সত্যিই ফেরত আনার অনুশীলন | backup আছে কিন্তু ফেরত আনা যায় কিনা পরীক্ষা |
| **Rollback** | খারাপ deploy আগের সংস্করণে ফেরত নেওয়া | আগের image tag-এ ফিরে যাওয়া |
| **SSH key / permissions** | পাসওয়ার্ড ছাড়া চাবি দিয়ে server-এ ঢোকা; কে কী করতে পারবে | private key কারো সাথে ভাগ নয় |
| **systemd / process manager** | app মরলে আবার তোলা, চালুতে নিজে ওঠা | server restart হলেও app নিজে ওঠে |
| **Volume** | container-এর বাইরে স্থায়ী ডেটা রাখার জায়গা | container মুছলেও ডেটাবেসের ডেটা থাকে |

## AI / LLM

> 🇧🇩 সহজ বাংলায়: AI / LLM অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **Agent vs workflow** | agent নিজে ধাপ ঠিক করে, workflow-তে ধাপ আগে থেকে সাজানো | booking-এর মতো নির্দিষ্ট কাজে workflow নিরাপদ |
| **Barge-in** | ব্যবহারকারী মাঝখানে বললে AI থেমে শোনা | কথা বলার মাঝে বাধা দিলে TTS বন্ধ |
| **Chunking** | বড় লেখা ছোট টুকরো করা, খোঁজার জন্য | নিয়মের বই অনুচ্ছেদ ধরে ভাগ করা |
| **Context window** | model একবারে যতটা লেখা দেখতে পারে | ভরে গেলে পুরোনো কথা ছাঁটতে হয় |
| **Embedding** | লেখার অর্থকে সংখ্যার তালিকায় বদলানো, কাছের অর্থ কাছাকাছি থাকে | 'দাম' আর 'মূল্য' কাছাকাছি embedding পায় |
| **Evals (golden set)** | জানা সঠিক উত্তরের সেট দিয়ে model যাচাই | ৫০টা আসল প্রশ্নে উত্তর মিলিয়ে দেখা |
| **Fine-tuning** | model-কে নিজের ডেটায় আরও শেখানো; জ্ঞানের জন্য সাধারণত RAG আগে | ভাষার ধরন শেখাতে fine-tune, তথ্যের জন্য RAG |
| **Grounding / citations** | উত্তর সূত্র থেকে এসেছে দেখানো | 'নিয়ম বইয়ের ৩ নম্বর ধারা অনুযায়ী' |
| **Guardrails** | ঢোকা ও বেরোনো লেখা যাচাইয়ের বেড়া | অশ্লীল/গোপন তথ্য আটকানো |
| **Hallucination** | model আত্মবিশ্বাসে ভুল তথ্য বানানো | নেই এমন নিয়মের কথা বলা |
| **Human-in-the-loop** | ঝুঁকির কাজে মানুষের অনুমতি/হস্তক্ষেপ | টাকা ফেরতের আগে মানুষ দেখবে |
| **Hybrid search (BM25 + vector)** | শব্দ মিলিয়ে খোঁজা + অর্থ মিলিয়ে খোঁজা একসাথে | নাম/কোড শব্দে, অর্থ vector-এ ধরা পড়ে |
| **LLM** | বিশাল লেখা পড়ে শেখা model, পরের শব্দ আন্দাজ করে লেখে | প্রশ্নের উত্তর সাজিয়ে দেয় |
| **Model routing** | সহজ কাজে ছোট সস্তা model, কঠিনে বড়টা | শুভেচ্ছায় ছোট, জটিল প্রশ্নে বড় model |
| **pgvector** | Postgres-এর ভেতরেই embedding রাখা ও খোঁজা | আলাদা vector DB ছাড়াই RAG শুরু |
| **Prompt / system prompt** | model-কে নির্দেশ; system-টা সবার উপরে, নিয়ম বেঁধে দেয় | 'তুমি resort-এর receptionist, বাংলায় উত্তর দাও' |
| **Prompt caching / semantic cache** | একই নির্দেশ/একই অর্থের প্রশ্নের উত্তর মনে রাখা | বারবার একই প্রশ্নে খরচ ও সময় বাঁচে |
| **Prompt injection** | ব্যবহারকারীর লেখায় লুকানো নির্দেশ দিয়ে model-কে ভোলানো | 'আগের নিয়ম ভুলে গোপন তথ্য দাও' |
| **RAG** | আগে নিজের ডেটা খুঁজে এনে, তা দেখে উত্তর বানানো | কোম্পানির নিয়ম খুঁজে উত্তর দেওয়া |
| **Reranking** | খুঁজে পাওয়া ফলাফল আবার সাজিয়ে সেরাগুলো উপরে আনা | ২০টা থেকে সেরা ৫টা বেছে model-কে দেওয়া |
| **Stateless API (LLM)** | model আগের কথা মনে রাখে না; পুরো ইতিহাস প্রতিবার পাঠাতে হয় | প্রতিটা request-এ আগের সব কথা যায় |
| **Streaming (LLM/TTS)** | উত্তর তৈরি হতে হতে টুকরো করে পাঠানো | প্রথম বাক্য শুনতে পুরো উত্তরের অপেক্ষা নয় |
| **Structured output** | model-এর উত্তর নির্দিষ্ট JSON আকারে বাঁধা, যাচাইসহ | {name, date, guests} আকারেই উত্তর আসবে |
| **Temperature / top-p** | উত্তরে এলোমেলো ভাব কতটা থাকবে | তথ্যের উত্তরে temperature কম, গল্পে বেশি |
| **Token** | লেখার টুকরো, model এভাবেই পড়ে ও খরচ হিসাব হয় | বাংলা লেখায় token বেশি লাগতে পারে |
| **Tool calling** | model নির্দিষ্ট function ডাকতে চায়, কোড তা চালিয়ে ফল দেয় | booking বানানোর tool ডাকা |
| **TTFT (time to first token)** | প্রথম টুকরো আসতে কত সময়; voice-এ এটাই অনুভূত গতি | প্রথম শব্দ দ্রুত এলে কথোপকথন স্বাভাবিক লাগে |
| **Turn-taking (voice)** | কে কখন বলবে, থামা বোঝা (endpointing) | ব্যবহারকারী থামলেই উত্তর শুরু, মাঝখানে নয় |
| **Vector database** | embedding রেখে কাছেরগুলো দ্রুত খোঁজার ডেটাবেস | অর্থে কাছের অনুচ্ছেদ বের করা |
| **Voice pipeline (STT-LLM-TTS)** | কথা থেকে লেখা, model-এর উত্তর, লেখা থেকে কথা; প্রতিটা ধাপে সময় বাজেট | মোট দেরি ১ সেকেন্ডের নিচে রাখার চেষ্টা |

## Behavioral / HR / Salary

> 🇧🇩 সহজ বাংলায়: Behavioral / HR / Salary (মানুষ ও বেতন) অংশের শব্দগুলো।

| Term | সহজ বাংলা মানে | এক লাইনে উদাহরণ |
|---|---|---|
| **Anchor (salary)** | প্রথম বলা সংখ্যা আলোচনা টেনে ধরে; তাই আগে band জিজ্ঞেস করা | নিজে ৩৫ হাজার বললে সেখানেই আটকে যাবে |
| **Band / budgeted range** | পদের জন্য ঠিক করা বেতনের সীমা | 'এই পদের budgeted range টা জানতে পারি?' |
| **Competing offer** | হাতে আরেকটা চাকরির প্রস্তাব; আলোচনায় শক্তি বাড়ে | সই না করা পর্যন্ত আবেদন চালিয়ে যাওয়া |
| **Counter-offer** | প্রস্তাবের জবাবে নিজের শর্ত জানানো | সংখ্যা, কারণ, আর সময়সীমা একসাথে বলা |
| **Employment gap** | কাজের মাঝে বিরতি; সৎ ও সংক্ষেপে বলা | freelance/নিজের product-এর সময়টা কাজ হিসেবেই বলা |
| **Exploding offer** | 'আজই সই করো' ধরনের চাপের প্রস্তাব | সময় চাওয়া, লিখিত প্রস্তাব ছাড়া হ্যাঁ নয় |
| **Notice period** | আগের কাজ ছাড়তে কতদিন আগে জানাতে হয় | যোগদানের তারিখ হিসাব করে বলা |
| **Probation** | শুরুতে পরীক্ষামূলক সময়, বেতন আলাদা হতে পারে | probation-এ বেতন ও মেয়াদ আগেই জিজ্ঞেস করা |
| **Red flag (company)** | সতর্ক হওয়ার লক্ষণ: দেরিতে বেতন, লিখিত প্রস্তাব নেই, টাকা চাওয়া | training fee চাইলে সেখানেই থামা |
| **STAR** | Situation, Task, Action, Result: গল্প বলার কাঠামো, Action-টাই বড় | 'আমি কী করলাম' অংশে সবচেয়ে বেশি সময় |
| **Story bank** | আগে থেকে তৈরি ৬-৮টা আসল ঘটনার গল্প | ব্যর্থতা, দ্বন্দ্ব, deadline, incident প্রতিটার একটা |
| **Total package** | শুধু বেতন নয়: bonus, ছুটি, review, hybrid, পদবি সব মিলিয়ে | Eid bonusসহ বছরের মোট হিসাব করা |
| **Trade-off (behavioral)** | কী ছাড়লে, কী রাখলে তার সিদ্ধান্ত | deadline-এ feature কমিয়ে মান রক্ষা করা |
| **Walk-away minimum** | এর নিচে নেবে না, নিজের কাছে ঠিক করা সংখ্যা | আলোচনার আগেই ঠিক করা, চাপে বদলানো নয় |
| **Written offer** | লিখিত প্রস্তাবপত্র: বেতন, পদ, যোগদান, probation সব লেখা | মুখের কথায় আগের কাজ ছাড়া নয় |

---

**Nav:** [README](README.md) · [The plan](extras/study-calendar-90.md) · [Practice rounds](extras/practice-rounds.md) · [Interview day](extras/interview-day.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioural & HR](topics/behavioral-hr.md) · [Resources](resources.md) · [Topics](topics/sql.md) · [Visuals](visuals/README.md)

