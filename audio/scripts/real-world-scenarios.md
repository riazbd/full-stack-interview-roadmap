# আসল Production সমস্যা, Scenario

## [bn] আগে ছাঁচটা মুখস্থ করো

শোনো রিয়াজ, এই ঘরটা emergency room।
এখানে আগে রক্ত বন্ধ করতে হয়, তারপর কারণ খুঁজতে হয়, দোষারোপ কখনো নয়।
প্রতিটা scenario একই ছাঁচে সাজানো।
আগে ক্ষতি থামাও, তারপর কারণ খোঁজো, শেষে আবার যাতে না হয় সেই ব্যবস্থা।
এই ছাঁচটা মুখস্থ থাকলে অচেনা সমস্যাতেও উত্তর সাজাতে পারবে।
ক্রমটা সাত ধাপের।
প্রথমে confirm, আসলেই ভেঙেছে কিনা, কতটা খারাপ, কারা ক্ষতিগ্রস্ত, কখন থেকে।
তারপর mitigate, মানে ক্ষতি থামানো, rollback, flag বন্ধ, instance বাড়ানো, ভিড় কমানো, queue থামানো।
তারপর communicate, দল আর user কে তাড়াতাড়ি জানানো, পরের খবর কখন দেবে সেটা সহ।
তারপর diagnose, তথ্য দিয়ে আসল কারণ খোঁজা, একবারে একটা ধারণা পরীক্ষা করে।
তারপর fix, সবচেয়ে ছোট নিরাপদ ঠিক, পরীক্ষা করে, সাবধানে deploy করে।
তারপর verify, metrics স্বাভাবিক হলো কিনা, user মুক্ত হলো কিনা, data ঠিক আছে কিনা।
সবশেষে prevent, alert, test, guardrail, postmortem এর কাজ দায়িত্ব আর তারিখ সহ।
কয়েকটা সোনার নিয়ম মুখস্থ রাখো।
আগে দেখো শেষে কী বদলেছিল, বেশিরভাগ বিপদ deploy, config বদল, traffic বদল বা বাইরের service থেকে আসে।
User রক্ত ঝরালে পুরো কারণ জানার আগেই ক্ষতি থামাও।
Production এ আন্দাজে debug করবে না, metrics, log আর trace আগে দেখবে।
গতির আগে data আর টাকা বাঁচাও, ধীর page খারাপ, কিন্তু দুবার টাকা কাটা বা অন্যের data দেখা আরও খারাপ।
প্রতিটা ঠিকের যাচাই আর প্রতিরোধ না থাকলে আবার হবে।
সময়রেখা লিখতে লিখতে যাও, বিপদের পর স্মৃতি মিথ্যা বলে।
প্রথম পনেরো মিনিটে তিনটা প্রশ্নের উত্তর চাই, কারা ক্ষতিগ্রস্ত, কখন থেকে, শেষে কী বদলেছিল।
সবকিছু একসাথে restart করবে না, প্রমাণ নষ্ট হয়, সব instance এর cache ঠান্ডা হয়ে আরও খারাপ হয়।
একটা restart করে দেখো, তারপর সিদ্ধান্ত নাও।
চারটা golden signal আবার মনে করো, latency, traffic, errors, saturation।
Latency বাড়ল কিন্তু traffic একই, মানে কিছু ধীর হয়েছে।
Latency traffic এর সঙ্গে বাড়ল, মানে ধারণক্ষমতা শেষ।
Deploy এর সময় থেকে error বাড়ল, আগে deploy কেই সন্দেহ করো।
গড় সময় দেখবে না, p95 দেখবে, কারণ গড়ে সবচেয়ে কষ্ট পাওয়া কাস্টমার লুকিয়ে থাকে।
আর সততার নিয়ম, যে সংখ্যা তোমার আসল নয় সেটা বানিয়ে বলবে না।
কীভাবে মেপেছ সেটা বলা ভুয়া নিখুঁত সংখ্যার চেয়ে ভালো।

## [en] Interview line

First I confirm scope and what changed, mitigate to protect users, communicate early, then diagnose with data, fix, verify, and prevent recurrence.

## [bn] এই লাইনের মানে

আগে পরিধি আর শেষ বদলটা নিশ্চিত করি, user বাঁচাতে ক্ষতি থামাই, তাড়াতাড়ি জানাই, তারপর তথ্য দিয়ে কারণ খুঁজে ঠিক করে যাচাই করি, আবার যাতে না হয় সেই ব্যবস্থা করি।

## [bn] Scenario এক, ধীর API endpoint

Page ধীর হলে আন্দাজে index বসাবে না।
আগে ভাগ করো সময়টা কোথায় যাচ্ছে, database এ, নিজের code এ, নাকি বাইরের API এর অপেক্ষায়।
যেখানে সময়, সেখানেই ওষুধ।
প্রথমে নিশ্চিত হও কোন endpoint, p95 এখন কত, আগে কত ছিল, কখন থেকে, সব user নাকি এক tenant।
শেষ deploy এর সঙ্গে সময় মেলে কিনা দেখো।
চারটা golden signal দেখো।
Deploy এর সঙ্গে মিললে আর ক্ষতি বড় হলে rollback বা flag বন্ধ আগে।
তারপর trace দিয়ে সময় ভাগ করো।
Database এ ধীর query, lock এর অপেক্ষা, connection pool শেষ কিনা দেখো।
বাইরের API ধীর কিনা, timeout আছে কিনা দেখো।
Timeout না থাকলে একটা ধীর বাইরের service সব আটকে দিতে পারে।
CPU বেশি হলে ভারী হিসাব, বড় JSON, বা Node এ event loop আটকে যাওয়া হতে পারে।
Memory বেশি হলে garbage collection এর থামা হতে পারে।
দশ হাজার row pagination ছাড়া পাঠাচ্ছ কিনা দেখো।
Cache এর hit rate পড়ে গেলে database এ বন্যা আসে।
ঠিকটা কারণ অনুযায়ী হবে।
ধীর query হলে index বা query বদল।
N plus one হলে একবারে data আনা।
Pagination না থাকলে cursor বা offset pagination, সর্বোচ্চ page এর মাপ বাঁধা।
বাইরের service ধীর হলে timeout, backoff সহ retry, circuit breaker, cache বা বিকল্প উত্তর।
ভারী কাজ request এ থাকলে queue তে পাঠিয়ে গৃহীত হয়েছে বলে উত্তর দাও।
Pool শেষ হলে আগে লম্বা query ঠিক করো, তারপর pool এর মাপ, সংগ্রামরত database এ বড় pool আরও খারাপ করে।
প্রতিরোধে জরুরি endpoint এ p95 alert, সব বাইরের call এ timeout, list API তে pagination বাধ্যতামূলক, বড় release এর আগে load test।

## [en] Interview line

I break latency into app, database, and external calls using traces before I guess. Then I fix the bottleneck I measured and verify p95 returns to baseline.

## [bn] এই লাইনের মানে

আন্দাজের আগে trace দিয়ে সময়টা ভাগ করি, তারপর মাপা বোতল গলাটা ঠিক করে p95 ফিরল কিনা দেখি।

## [bn] Scenario দুই, ধীর SQL query

Query ধীর মানে বেশিরভাগ সময় database পুরো table পড়ছে, index নেই বলে।
Index হলো বইয়ের সূচিপত্রের মতো খোঁজার ব্যবস্থা।
EXPLAIN দিয়ে প্রমাণ করে তারপর index বসাও, আন্দাজে নয়।
আগে ঠিক কোন query, তার parameter সহ বের করো slow log থেকে।
সেটা অন্যদের আটকে রেখেছে কিনা দেখো।
Report মূল database চূর্ণ করলে report থামাও বা read replica তে পাঠাও।
Postgres এ EXPLAIN ANALYZE, MySQL এ EXPLAIN চালাও।
বড় table এ sequential scan, মানে সব row পড়া, আছে কিনা দেখো।
আন্দাজ করা row আর আসল row এর ফারাক দেখো।
Sort বা hash disk এ গড়িয়ে যাচ্ছে কিনা দেখো।
WHERE, JOIN আর ORDER BY এর column এ index আছে কিনা দেখো।
Filter দশটা row মেলায় নাকি দশ লাখ, সেটাও দেখো, index তখনই কাজ করে যখন অনেকটা কমিয়ে আনে।
Index মারা ধরনগুলো চেনো।
Column এর উপর function, শুরুতে wildcard দিয়ে LIKE, type এর অমিল, অনেক column এ OR, composite index এর ক্রম ভুল।
Composite index এ সমতার column আগে, তারপর range বা sort এর column।
বড় ঢোকানোর পর পরিসংখ্যান পুরনো হলে ANALYZE করো।
Query দ্রুত হলেও lock এর অপেক্ষায় থাকতে পারে।
Table বড় হলে plan বদলে যেতে পারে।
ঠিক হলো ঠিক index, Postgres এ concurrently বানানো যাতে লেখা না আটকায়।
সব column না এনে দরকারিটা আনো, আগে filter করো, subquery এর বদলে join ভাবো।
ভারী report এর জন্য সারসংক্ষেপ table বা replica।
আগে পরের EXPLAIN আর সময় লিখে রাখো।
প্রতিরোধে slow query log সপ্তাহে দেখা, নতুন query তে index review, staging এ আসল আকারের data দিয়ে পরীক্ষা।
একশো test row সব performance bug লুকিয়ে রাখে।

## [en] Interview line

I do not add indexes blindly. Every index speeds reads but slows writes and uses disk, so I prove the plan change with EXPLAIN first.

## [bn] এই লাইনের মানে

আন্দাজে index বসাই না, আগে প্রমাণ দেখি, কারণ index লেখার কাজ ধীর করে।

## [bn] Scenario তিন, oversell বা stock এর race

একটা জিনিস বাকি, দুজন একই সেকেন্ডে কিনল, দুজনই পেল।
কারণ দুজনই আগে দেখেছে আছে, পরে কমিয়েছে।
দেখা আর কমানো এক ধাপে করতে হবে, database কেই সেই কাজটা দাও।
আগে দেখো কোন product, কতটা বেশি বিক্রি হলো, টাকা দেওয়া হয়েছে কিনা।
বিক্রি থামাও, support কে আক্রান্ত order এর তালিকা দাও, প্রমাণ রাখো।
Code এ খুঁজো check আর decrement আলাদা ধাপে কিনা, ওই ফাঁকটাই bug।
Transaction এর সীমানা আর isolation দেখো।
Stock শূন্যের নিচে যাবে না এমন constraint আছে কিনা দেখো।
Staging এ দুটো একসাথে request পাঠিয়ে আবার ঘটাও।
সবচেয়ে শক্ত ঠিক হলো atomic conditional update।
Stock এক কমাও, শুধু যদি stock শূন্যের বেশি হয়।
কয়টা row বদলাল সেটা দেখো, শূন্য হলে বিক্রি শেষ।
Database check আর update এক অবিভাজ্য ধাপে করে।
বিকল্প হলো row lock, SELECT FOR UPDATE দিয়ে transaction এর মধ্যে আটকে রাখা, দ্বিতীয় ক্রেতা অপেক্ষা করে শূন্য দেখবে।
Cart বা flash sale এ reservation লাগতে পারে, দশ মিনিট ধরে রাখা, টাকা না দিলে ছেড়ে দেওয়া।
শেষ প্রতিরক্ষা হিসেবে database constraint, stock কখনো ঋণাত্মক নয়।
বেশি বিক্রি হওয়া order গুলো ব্যবসার নীতি অনুযায়ী refund বা বাতিল, ক্ষমা সহ, engineering ঠিক তালিকা দেবে।
প্রতিরোধে একসাথে অনেক ক্রেতার পরীক্ষা CI তে, ঠিক একজন সফল হবে।
Check করে তারপর কাজ, এমন জায়গা review তে আটকাও।
ঋণাত্মক stock এ alert আর মিলিয়ে দেখার job রাখো।

## [en] Interview line

Check and decrement must be one atomic step in the database, with a constraint as the last line of defence.

## [bn] এই লাইনের মানে

দেখা আর কমানো database এ এক ধাপে হবে, constraint শেষ প্রতিরক্ষা।

## [bn] Scenario চার, double payment

টাকা দুইবার কাটা মানে বিশ্বাস শেষ।
ধরে নাও প্রতিটা request আবার আসবে, webhook দুইবার আসবে, তবু যেন টাকা একবারই কাটে।
সেই ব্যবস্থাই idempotency, একই কাজ বারবার হলেও ফল একবার।
আগে দেখো একজন নাকি অনেক, কোন gateway, টাকার পরিমাণ, সময়, transaction পরিচয়।
Retry loop সক্রিয়ভাবে দুবার কাটলে সেই পথ বন্ধ করো।
বন্ধ checkout গণ দুবার কাটার চেয়ে ভালো।
Record ছাড়া হাতে balance ঠিক করবে না, প্রতিটা টাকার চলাচলে audit trail লাগবে।
Support আর finance কে ঠিক পরিচয়গুলো জানাও।
একটা payment শুরু থেকে শেষ পর্যন্ত অনুসরণ করো, click, API, gateway, webhook, database।
কারণগুলো চেনো।
Double click বা client retry, idempotency key নেই।
Server timeout হয়ে আবার চেষ্টা করেছে, কিন্তু প্রথম কাটাটাই সফল হয়েছিল।
Webhook দুইবার এসেছে, gateway আবার পাঠাবেই, এটা স্বাভাবিক, handler দুবার চালিয়েছে।
দুটো instance একই job চালিয়েছে।
Gateway transaction পরিচয়ে unique constraint আছে কিনা দেখো।
Paid অবস্থা দুবার প্রয়োগ হতে পারে কিনা দেখো, শুধু pending থেকে paid যাবে এমন পাহারা আছে কিনা।
ঠিক হলো idempotency key, একই key আবার এলে আগের ফল ফেরত, আবার কাটা নয়।
Gateway সমর্থন করলে একই key তাকেও পাঠাও।
Database এ unique constraint শেষ পাহারা।
Webhook এ signature যাচাই, event পরিচয় আগে record, নতুন হলেই চালাও, তাড়াতাড়ি ঠিক আছে বলে উত্তর দাও, ভারী কাজ queue তে।
প্রতিদিন gateway আর নিজের database মিলিয়ে দেখার reconciliation job।
দুইবার কাটা টাকা gateway দিয়েই refund, আসল transaction এর সঙ্গে জুড়ে, কাস্টমারকে জানিয়ে।
কার্ডের পুরো তথ্য log করবে না, gateway token ব্যবহার করো।

## [en] Interview line

With money, I assume every request will be retried and every webhook will arrive twice. The system must be safe under repetition, not just correct once.

## [bn] এই লাইনের মানে

টাকার কাজে ধরে নিই সবকিছু আবার আসবে, তবু যেন একবারই হয়।

## [bn] Scenario পাঁচ, double booking

একই room বা slot দুজনকে দেওয়া মানে সময়ের হিসাব আর একসাথে দুটো booking আটকানো, দুটোতেই গণ্ডগোল।
আগে আক্রান্ত booking, সময় আর কাস্টমার নিশ্চিত করো।
ওই slot এ নতুন booking থামাও।
Ops কে ঠিক সংঘাতের তালিকা দাও, কে থাকবে আর ক্ষতিপূরণ ব্যবসা ঠিক করবে, engineering চুপচাপ কাউকে বাতিল করবে না।
কারণ খোঁজো, availability দেখা আর insert আলাদা ধাপে কিনা।
Timezone এর ভুল দেখো, local সময় বনাম UTC, তারিখ বনাম datetime।
সীমানার নিয়ম পরিষ্কার করো, এগারোটায় checkout আর এগারোটায় check in চলতে হবে, তাই অর্ধেক খোলা ব্যবধান।
Database এ overlap আটকানোর নিয়ম না থাকলে সে খুশি মনে দুটোই ঢোকাবে।
Website, admin panel আর partner API আলাদা logic ব্যবহার করছে কিনা দেখো।
সবচেয়ে শক্ত ঠিক Postgres exclusion constraint, একই resource এ overlap করা সময় থাকতে পারবে না।
ভুল code ও double book করতে পারবে না।
বিকল্প হলো resource row lock করে আবার overlap দেখে insert।
সময় UTC তে রাখো, দেখানোর সময় বদলাও।
Booking তৈরিতে idempotency key দাও।
Checkout চলার সময় hold রাখলে মেয়াদ দাও।
প্রতিরোধে একসাথে booking এর পরীক্ষা, ঠিক একজন জিতবে।
প্রতিদিন overlap খোঁজার audit query, পেলে alert।
সব channel এ একই booking logic, copy paste নয়।

## [en] Interview line

I put overlap protection in the database itself, so even buggy code cannot double-book the same slot.

## [bn] এই লাইনের মানে

Database এই overlap আটকানোর নিয়ম বসাই, ভুল code ও একই slot দুজনকে দিতে পারবে না।

## [bn] Scenario ছয়, tenant data leak

এক কোম্পানি আরেক কোম্পানির data দেখে ফেললে সেটা site বন্ধ থাকার চেয়েও খারাপ।
আগে ফাঁক বন্ধ করো, তারপর হিসাব বের করো কে কার কী দেখেছে, লুকাবে না।
এটাকে নিরাপত্তার ঘটনা হিসেবে নাও।
কোন tenant কী দেখল, কখন, কোন endpoint, প্রমাণ সহ নিশ্চিত করো।
কাস্টমারকে আসল data দিয়ে আরও পরীক্ষা করতে বলবে না।
Leaking endpoint বা feature flag সঙ্গে সঙ্গে বন্ধ করো।
একটা feature বন্ধ থাকা চলতে থাকা ফাঁসের চেয়ে ভালো।
Lead আর দরকারে security বা legal কে জানাও, সময়রেখা লিখতে শুরু করো।
Log সংরক্ষণ করো, কিছু মুছবে না।
পরে উত্তর দিতে হবে কে কার data ঠিক কতটা দেখেছে।
Query খোঁজো, tenant filter বাদ গেছে কিনা।
Tenant পরিচয় request body থেকে নেওয়া হচ্ছে কিনা, user সেটা বানিয়ে দিতে পারে।
পরিচয় আসবে যাচাই করা token বা session থেকে।
অন্য পথগুলোও দেখো, export, report, search, cache key তে tenant না থাকা, background job, admin impersonation, অনুমানযোগ্য file ঠিকানা।
পরপর সংখ্যার পরিচয় দিয়ে অন্যের record অনুমান করা যায় কিনা দেখো।
Log দিয়ে পরিধি বের করো, কতদিন ধরে আছে, কোন record, কোন tenant, কোন সময়।
ঠিক হলো কেন্দ্রীয় জায়গায় tenant সীমা বসানো, প্রতিটা query মনে করে দেবে এই ভরসা নয়।
সবচেয়ে শক্ত হলো Postgres row level security, database নিজেই row ছেঁকে দেয়।
Cache key তে tenant, file এ মালিকানা যাচাই আর মেয়াদওয়ালা signed ঠিকানা।
তারপর একই ধরনের সব endpoint যাচাই করো।
প্রতিরোধে প্রতিটা resource এ পরীক্ষা, tenant ক খ এর data পড়তে, বদলাতে, মুছতে পারবে না, CI তে চলবে।
আক্রান্ত কাস্টমারকে সৎভাবে তাড়াতাড়ি জানানো, company আর আইনি নির্দেশ অনুযায়ী।
ফাঁস লুকানো ফাঁসের চেয়েও বেশি বিশ্বাস নষ্ট করে।

## [en] Interview line

In multi-tenancy, I do not trust every query to remember the filter. I enforce it centrally and, where possible, in the database itself.

## [bn] এই লাইনের মানে

প্রতিটা query মনে করে filter দেবে এই ভরসা করি না, ব্যবস্থাটাই এমন করি যাতে ভুল হলেও data না বেরোয়।

## [bn] Scenario সাত, memory leak

Memory leak মানে app ধীরে ধীরে ফুলতে থাকে, restart দিলে ঠিক হয়, আবার ফোলে।
Restart ওষুধ নয়, সময় কেনা।
কোন জিনিস জমছে সেটা খুঁজে বের করাই আসল কাজ।
আগে ধরনটা নিশ্চিত করো, traffic একই থাকলেও memory বাড়ছে কিনা, সীমায় পৌঁছে restart হচ্ছে কিনা, OOM মানে memory শেষ হয়ে operating system process মেরে দিচ্ছে।
একটা একটা করে rolling restart করে সেবা ফেরাও।
নিরাপদ হলে restart এর আগে একটা instance থেকে heap snapshot নাও, heap হলো object থাকার memory।
শেষ deploy থেকে বাড়া শুরু কিনা দেখো।
Traffic কমলেও memory আগের জায়গায় না ফিরলে leak।
দুই সময়ের heap snapshot তুলনা করে দেখো কোন object বাড়তেই থাকছে।
Node এ heap এর বাইরের buffer memory ও দেখো।
সাধারণ সন্দেহভাজনগুলো চেনো।
সীমা ছাড়া global array, map বা cache।
প্রতি request এ event listener যোগ করে না সরানো।
বড় data ধরে রাখা closure।
বন্ধ না করা timer।
বন্ধ না করা database connection বা cursor।
প্রতিটা request বা log memory তে জমিয়ে রাখা।
Cache এ সর্বোচ্চ মাপ আর মেয়াদ আছে কিনা দেখো।
Staging এ একই request বারবার পাঠিয়ে memory দেখো।
ঠিক হলো প্রতিটা cache বাঁধা, সর্বোচ্চ সংখ্যা, মেয়াদ, কম ব্যবহৃতটা ফেলা।
Listener আর timer সরাও, connection finally তে বন্ধ করো।
বড় file পুরোটা memory তে না এনে stream করো।
প্রতি request এর data global অবস্থায় রাখবে না।
নিরাপত্তা জাল হিসেবে memory সীমা, alert আর ভদ্র restart রাখো, কিন্তু সেটা ঠিক নয়।
প্রতিরোধে বাড়ার হারে alert, শুধু বেশি মানে নয়।
ঘণ্টার পর ঘণ্টা load চালিয়ে soak test।
Review তে প্রশ্ন, এই global তালিকা থেকে জিনিস সরায় কে।

## [en] Interview line

Restart buys time. Heap snapshots tell me what is growing, then I bound it and prove memory stays flat under a soak test.

## [bn] এই লাইনের মানে

Restart সময় কেনে, কোন জিনিস জমছে খুঁজে সীমা বেঁধে দিই, লম্বা পরীক্ষায় দেখি আর বাড়ে না।

## [bn] Scenario আট, queue backlog

Queue লম্বা হলে আগে হিসাব করো, প্রতি সেকেন্ডে কাজ আসছে কয়টা, শেষ হচ্ছে কয়টা।
আসা বেশি হলে লাইন বাড়তেই থাকবে, worker বাড়ানো বা কাজ কমানো ছাড়া উপায় নেই।
আগে দেখো কোন queue, সবচেয়ে পুরনো job এর বয়স কত, সংখ্যার চেয়ে বয়স জরুরি।
আসার হার আর শেষের হার দেখো।
Worker বাড়ানো গেলে বাড়াও।
কম জরুরি queue থামিয়ে জরুরিটা বাঁচাও, payment marketing email এর আগে।
Poison job আছে কিনা দেখো, একটা খারাপ job বারবার ব্যর্থ হয়ে worker আটকে রাখে।
Support কে দেরির ক্ষতি জানাও।
কারণ খুঁজো, গণিত আগে।
Worker বেঁচে আছে কিনা, CPU memory ভরা কিনা, ধীর database বা বাইরের API তে timeout ছাড়া আটকে আছে কিনা।
Deploy এর পর প্রতিটা job ধীর হলো কিনা, এক tenant বড় batch পাঠাল কিনা।
Retry storm হচ্ছে কিনা, ব্যর্থ হয়ে সঙ্গে সঙ্গে আবার চেষ্টা করে load বাড়ানো।
Backoff মানে প্রতিবার অপেক্ষা বাড়ানো, সঙ্গে এলোমেলো ভাব।
Job গুলো একই table এ ধাক্কা দিচ্ছে কিনা, ভেতরে N plus one আছে কিনা।
এক লাইনে কম জরুরি কাজ জরুরির আগে পড়ে আছে কিনা।
ঠিক হলো worker বাড়ানো, তবে job idempotent হতে হবে আগে।
অগ্রাধিকার অনুযায়ী আলাদা queue, আলাদা worker দল।
প্রতি job এ timeout, সর্বোচ্চ retry, dead letter queue।
Batch করে কাজ, ভেতরে cache, ধীর query ঠিক করা।
অপব্যবহার বা বড় import এ job পাঠানো সীমিত করা, কম জরুরি কাজ পিছিয়ে দেওয়া।
প্রতিরোধে সবচেয়ে পুরনো job এর বয়সে alert, আসা যাওয়ার dashboard, ব্যর্থতার হার, dead letter এর মাপ।
প্রতিটা job idempotent, timeout, retry নীতি, dead letter, এই checklist review তে থাকবে।

## [en] Interview line

I compare arrival rate with completion rate first. If arrival is higher, no tuning fixes the maths. I need more capacity or less work.

## [bn] এই লাইনের মানে

আসা যাওয়ার হিসাব আগে করি, আসা বেশি হলে ক্ষমতা বাড়ানো বা কাজ কমানো ছাড়া উপায় নেই।

## [bn] Scenario নয়, cache stampede

জনপ্রিয় cache হঠাৎ শেষ হলে শত শত request একসাথে database এ ঝাঁপ দেয়, database বসে যায়।
একজনকে নতুন করে বানাতে দাও, বাকিরা পুরনোটাই দেখুক একটুক্ষণ।
আগে নিশ্চিত হও database CPU বেড়েছে, cache hit rate পড়েছে, একটা গরম key বা endpoint দায়ী।
সাময়িকভাবে মেয়াদ বাড়াও বা পুরনো cache দেখাও।
Endpoint এ rate limit দাও, পড়ার ক্ষমতা বাড়ানো গেলে বাড়াও।
পুরো cache খালি করবে না, তাতে stampede পুরোপুরি হবে।
কোন key শেষ হলো, অনেক key এর মেয়াদ একই ছিল কিনা দেখো।
আবার বানানোর query কত ভারী, প্রতি সেকেন্ডে কত request এর লাগে।
Lock বা single flight আছে কিনা, নাকি সবাই বানাচ্ছে।
Cache restart বা memory ভরে ফেলে দেওয়ায় গণ miss হলো কিনা।
ঠিক হলো single flight, একজন বানাবে, বাকিরা অপেক্ষা করবে বা পুরনো দেখবে।
Stale while revalidate, পুরনো দেখিয়ে পেছনে একজন হালনাগাদ করবে।
মেয়াদে এলোমেলো ভাব, যাতে সব একসাথে শেষ না হয়।
ভিড়ের আগে বা deploy এর পর জরুরি cache গরম করা।
আবার বানানো সস্তা করা, ভালো query, index, আগে হিসাব করা সারসংক্ষেপ।
পাওয়া যায়নি এই উত্তরটাও অল্পক্ষণ cache করা, যাতে বারবার miss database না মারে।
প্রতিরোধে গরম key এর checklist, hit rate এ alert, cache শেষ হওয়ার মুহূর্ত load test করা, শুধু স্থির অবস্থা নয়।

## [en] Interview line

When a hot key expires, I serve stale, let one request rebuild, and add TTL jitter so keys do not expire together.

## [bn] এই লাইনের মানে

Cache শেষ হতেই সবাই database এ ঝাঁপ দিয়েছিল, একজনকে বানাতে দিয়ে বাকিদের পুরনোটা দেখালাম।

## [bn] Scenario দশ, bad deploy আর rollback সিদ্ধান্ত

নতুন release এর পর error বাড়লে আর কারণ পরিষ্কার না হলে আগের version এ ফিরে যাও, সেটা হার মানা নয়।
কাস্টমারকে বাঁচানো আগে, নিজের সম্মান পরে।
আগে মিলটা নিশ্চিত করো, deploy এর সময় থেকে error শুরু কিনা, কোন version, কোন instance, কোন endpoint।
দ্রুত সিদ্ধান্তের নিয়ম, ক্ষতি বড় আর ঠিকটা মিনিটে পরিষ্কার না হলে আগে rollback, পরে debug।
সবাইকে জানাও কোন version ফেরাচ্ছ, কেন, পরের খবর কখন।
খারাপ version এর log সংরক্ষণ করো হারিয়ে যাওয়ার আগে।
কারণ খোঁজো, নতুন stack trace, config বা env বাদ, migration এর সমস্যা, dependency এর version।
পরিধি দেখো, সব user নাকি canary এর অংশ, এক feature নাকি পুরো app।
খারাপ code ভুল data লিখছে কিনা দেখো, লিখলে লেখা থামাও আগে।
Code rollback ভুল data ফেরায় না, data মেরামত আলাদা পরিকল্পনা।
Rollback নিরাপদ কিনা দেখো, migration পেছনের সঙ্গে মেলে কিনা।
Expand contract থাকলে পুরনো code চলতে পারে।
ঠিক হলো আগের version এ ফেরা, flag বন্ধ, বা traffic ফেরানো।
সামনে এগিয়ে ঠিক করা শুধু ছোট, বোঝা, পরীক্ষা করা বদলে, rollback তৈরি রেখে।
ভুল data script দিয়ে, review করে, backup নিয়ে ঠিক করো, সংখ্যা মিলিয়ে দেখো।
ঠিক version আবার canary দিয়ে পাঠাও, error rate দেখতে দেখতে।
প্রতিরোধে CI test, staging smoke test, ঝুঁকিতে canary বা flag, error rate বেশি হলে নিজে থেকে rollback এর শর্ত।
ছোট ঘন ঘন deploy, বিস্ফোরণের পরিধি ছোট থাকে।
আমরা কখনো rollback করি না, সামনে ঠিক করি, এই কথা বলবে না।
Interviewer শুনবে user এর চেয়ে অহংকার বড়।

## [en] Interview line

If impact is severe and the fix is not obvious in minutes, I roll back first and debug after. Rollback protects users while I investigate.

## [bn] এই লাইনের মানে

নতুন release এ error বেড়েছিল, কারণ পরিষ্কার না হওয়ায় আগের version এ ফিরে কাস্টমার বাঁচালাম।

## [bn] Scenario এগারো, database down

Database বন্ধ মানে পুরো ব্যবসা বন্ধ।
আগে জানাও, বিকল্প চালু করো, তারপর কারণ।
আর backup আছে বললেই হবে না, restore পরীক্ষা করা থাকতে হবে।
আগে নিশ্চিত হও database process বন্ধ, network, disk ভরা, connection সীমা, নাকি app এর pool এর সমস্যা।
Host এর metrics আর provider এর অবস্থা দেখো।
ব্যবস্থা থাকলে replica তে failover করো।
App কে maintenance বা শুধু পড়ার অবস্থায় রাখো, সৎ বার্তা দিয়ে।
Retry storm থামাও, app গুলো জোরে আবার চেষ্টা করলে database সেরে উঠতে পারে না।
তাড়াতাড়ি জানাও, ক্ষতি কতটা, সময় জানা না থাকলে সৎভাবে বলো জানা নেই, পরের খবর কখন।
Disk আর log না দেখে অন্ধভাবে database restart করবে না।
Data file কখনো মুছবে না।
কারণ খোঁজো, host এর CPU, memory, disk।
Database log এ crash, corruption, connection শেষ, lock এর ঝড়, লম্বা transaction আটকে রাখা।
Network, DNS, firewall বদল, certificate এর মেয়াদ।
শেষ বদল, বড় table আটকে দেওয়া migration, config বদল, credential বদল।
Replica কত পেছনে, দুটো primary একসাথে লেখা নিচ্ছে কিনা, সেটা বিপজ্জনক।
ঠিক হলো runbook অনুযায়ী restart বা failover, data ঠিক আছে কিনা আর শেষ transaction কোথায় যাচাই।
আটকে রাখা লম্বা transaction চেনা গেলে আর অনুমতি থাকলে থামাও।
আসল কারণ ঠিক করো, disk, connection, pool, migration এর lock।
Traffic ধীরে ধীরে খোলো, ঠান্ডা cache এর stampede এর দিকে খেয়াল রাখো।
প্রতিরোধে নিজে থেকে backup আর পরীক্ষা করা restore।
RPO আর RTO জানো, কত data হারানো চলবে, কতক্ষণ বন্ধ থাকা চলবে।
Replica আর failover পরীক্ষা করা, PgBouncer এর মতো pooling, disk, connection আর lag এ alert।
Runbook আর অনুশীলনী বিপদ, মানে game day।

## [en] Interview line

I confirm whether it is disk, connections, or the host, stop the retry storm, fail over or restore by runbook, verify data, and reopen gradually.

## [bn] এই লাইনের মানে

Database বন্ধ হয়েছিল, বিকল্প চালু করে data ঠিক আছে কিনা যাচাই করে ধীরে ধীরে সব খুললাম।

## [bn] Scenario বারো, traffic spike

হঠাৎ ভিড় বাড়লে আগে বুঝো আসল কাস্টমার নাকি bot আক্রমণ।
তারপর checkout এর মতো জরুরি অংশ বাঁচাও, কম জরুরি জিনিস বন্ধ করে হলেও।
আগে নিশ্চিত হও আসল user নাকি bot, কোন endpoint, কোন দেশ, কোন user agent।
আসল ভিড় নাকি DDoS, মানে ভুয়া traffic এর বন্যায় বন্ধ করে দেওয়া।
App instance বাড়াও।
Static আর সবার জন্য খোলা page CDN cache এ দাও, CDN মানে user এর কাছাকাছি জায়গা থেকে copy দেওয়া।
অপব্যবহারকারী IP আর endpoint এ rate limit দাও।
Recommendation, analytics এর মতো কম জরুরি feature বন্ধ করে checkout আর login বাঁচাও।
ব্যবসাকে জানাও কী বাঁচাচ্ছ, কী খারাপ হতে পারে।
বোতল গলা ক্রমে খোঁজো, app CPU, database connection আর CPU, cache hit rate, বাইরের সীমা, bandwidth।
একটা page বা product ই বেশি কিনা, cache করা যায় কিনা।
পড়া বেশি হলে replica বা cache সাহায্য করে, লেখা বেশি হলে কঠিন, যেখানে পারো queue তে পাঠাও।
খরচের দিকেও দেখো, সীমা ছাড়া scaling এ অবাক বিল আসতে পারে।
ঠিক হলো stateless app স্তর বাড়ানো, session আর data database বা Redis এ, local memory তে নয়।
আক্রমণাত্মক cache, CDN, Redis, HTTP cache header, ভিড়ে পুরনো দেখানো।
জরুরি নয় এমন কাজ queue তে, সরল page হলেও চলা, এটাই graceful degradation।
Rate limit আর WAF দিয়ে bot আটকানো।
জানা অনুষ্ঠানের আগে থেকে বাড়িয়ে রাখা, sale বা campaign এর সময় alert এর অপেক্ষা নয়।
প্রতিরোধে প্রত্যাশিত ভিড়ের কয়েক গুণ load test, ভাঙার জায়গা user এর আগে নিজে জানা।
Auto scaling এ যুক্তিসংগত সর্বোচ্চ সীমা আর alert, campaign এর calendar অনুযায়ী পরিকল্পনা।
একটাই database বা server এর মতো একক ব্যর্থতার জায়গা লিখে রাখা, হিসাব সহ।

## [en] Interview line

I identify the bottleneck, scale the stateless tier, cache at the CDN and Redis, rate-limit abuse, and degrade non-critical features to protect checkout.

## [bn] এই লাইনের মানে

হঠাৎ ভিড় বেড়েছিল, বোতল গলা খুঁজে জরুরি অংশ বাঁচালাম, কম জরুরি বন্ধ করে হলেও।

## [bn] Scenario তেরো, N plus one query

একশোটা order দেখাতে গিয়ে একশো একটা query চললে সেটাই N plus one।
Test এ দশটা row থাকায় ধরা পড়ে না, আসল data এলেই page বসে যায়।
একবারে সব সম্পর্কিত data এনে ফেলো।
আগে APM বা log দিয়ে নিশ্চিত হও প্রতি request এ কয়টা query, কোন endpoint, p95 এ ক্ষতি কত।
ক্ষতি বড় হলে page ছোট করো, list cache করো, বা সাময়িকভাবে page এর মাপ সীমিত করো।
Local বা staging এ query log চালু করে এক request এর query গুনো।
একই আকারের query আলাদা পরিচয় নিয়ে বারবার আসছে কিনা দেখো।
ORM এর lazy loading loop এর মধ্যে আছে কিনা খোঁজো।
ORM মানে database row কে object বানানোর library, যেমন Eloquent, Prisma, TypeORM।
Lazy loading মানে দরকার হলে তখন আনা, loop এর মধ্যে সেটাই প্রতি row তে এক query।
Serializer বা view এমন সম্পর্ক ছুঁচ্ছে কিনা যেটা আগে আনা হয়নি।
GraphQL resolver প্রতি field এ database ডাকছে কিনা, DataLoader দিয়ে batch করা যায়।
ঠিক হলো eager loading, সম্পর্কিত data এক দুই query তে আনা।
বা একটা JOIN query তে দরকারি column আনা।
বা পরিচয়গুলো জড়ো করে একবারে WHERE IN দিয়ে এনে memory তে মেলানো।
শুধু দরকারি column, pagination সহ।
আগে পরে query সংখ্যা আর p95 লিখে যাচাই করো।
প্রতিরোধে list endpoint এ query সংখ্যার test, বেশি হলে CI ব্যর্থ হবে।
প্রতি request এ query বেশি হলে alert।
Review এর নিয়ম, loop আর database একসাথে মানেই লাল পতাকা।
আসল আকারের row দিয়ে পরীক্ষা করো।

## [en] Interview line

Lazy loading in a loop caused the extra queries. I eager-loaded the relations, added pagination, and added a query-count test so it cannot regress silently.

## [bn] এই লাইনের মানে

একটা page এ শত শত query চলছিল, একবারে data এনে query কমালাম, test বসালাম যাতে ফিরে না আসে।

## [bn] Scenario চৌদ্দ, IDOR বা authorization bypass

Login করা আছে মানেই সব দেখার অধিকার আছে তা নয়।
ঠিকানায় নম্বর বদলে অন্যের invoice দেখা গেলে সেটা authorization, মানে অনুমতি যাচাই, নেই বলে হচ্ছে।
Authentication মানে তুমি কে, authorization মানে তুমি এটা পেতে পারো কিনা।
নিজের দুটো test account দিয়ে নিরাপদে নিশ্চিত হও, আসল কাস্টমারের data দিয়ে নয়।
কী data বা কাজ খোলা, শুধু পড়া নাকি বদলানো, মোছা, payment ও, সেটা দেখো।
জরুরি ভিত্তিতে অনুমতি যাচাই বসাও, সক্রিয়ভাবে অপব্যবহার হলে endpoint বন্ধ করো।
Access log সংরক্ষণ করো, lead বা security কে জানাও, সময়রেখা শুরু করো।
যে জানিয়েছে তাকে ধন্যবাদ দাও, কখনো শাস্তি নয়।
কোন endpoint পরিচয় দিয়ে আনে কিন্তু মালিকানা, tenant বা ভূমিকা যাচাই করে না, খোঁজো।
একটা IDOR মানেই সাধারণত ভাইবোন আছে, পুরো codebase এ একই ধরন খোঁজো।
Log দেখো অপব্যবহার হয়েছে কিনা, পরপর পরিচয় খোঁজার ধরন আছে কিনা।
File download, export, web বনাম mobile API, admin endpoint এ ভূমিকা যাচাই, সব দেখো, mobile API প্রায়ই ভুলে যাওয়া হয়।
ঠিক হলো প্রতিটা object মালিক বা tenant অনুযায়ী সীমিত করে আনা, বা স্পষ্ট policy যাচাই।
অন্যের object এ অনেক জায়গায় চারশো চার দেওয়া ভালো, যাতে আক্রমণকারী অস্তিত্ব নিশ্চিত করতে না পারে।
Authorization কেন্দ্রীয় করো, policy বা middleware এ, মূলত অস্বীকার ধরে নাও।
UUID অনুমান কঠিন করে, কিন্তু সেটা authorization নয়।
শুধু অনুমান করা যায় না এমন পরিচয়ের উপর ভরসা করবে না, এটা classic ফাঁদ, interview তে বলবে।
সব ভাইবোন endpoint ঠিক করো, test যোগ করো, ক খ এর object পড়তে, বদলাতে, মুছতে পারবে না।
প্রতিরোধে প্রতি endpoint এ checklist, পরিচয়, অনুমতি, tenant সীমা, input যাচাই।
CI তে অন্য user এর পরীক্ষা, মাঝে মাঝে security review।
চারশো তিন আর চারশো চার খোঁজার ধরনে alert।

## [en] Interview line

Authentication is not authorization. I scope every object to its owner or tenant, audit sibling endpoints, and add cross-user tests.

## [bn] এই লাইনের মানে

নম্বর বদলে অন্যের invoice দেখা যাচ্ছিল, মালিকানা যাচাই বসালাম আর একই ধরনের সব জায়গা খুঁজে ঠিক করলাম।

## [bn] Scenario পনেরো, data migration গোলমাল

Migration মাঝপথে আটকালে আগে থামো, হিসাব মেলাও কতটা হয়েছে, তারপর ঠিক করো এগোবে নাকি ফিরবে।
তাড়াহুড়ো করে আরও data নষ্ট করবে না।
Migration থামাও, data নষ্ট হতে থাকলে লেখা থামাও।
ঠিক কতদূর গেছে লিখে রাখো।
Schema এর অবস্থা, data এর অবস্থা, app এই অবস্থার সঙ্গে চলে কিনা দেখো।
ক্ষতি জানাও, lead এর সঙ্গে rollback নাকি roll forward ঠিক করো, backup এর জায়গা দেখো।
কী চলেছে, কী চলেনি, migration ইতিহাস, log, আগে পরের row সংখ্যা দেখো।
বড় table এ ALTER TABLE লেখা আটকে দিচ্ছে কিনা, লম্বা transaction আছে কিনা।
নমুনা row, সংখ্যা, যেখানে মান থাকার কথা সেখানে null, duplicate, এসব যাচাই করো।
নতুন code নতুন column খুঁজছে কিন্তু নেই, বা পুরনো code মোছা column এ ভাঙছে কিনা।
নিরাপদ হলে ঠিক করা idempotent script দিয়ে এগিয়ে যাও, আবার চালালেও ক্ষতি দ্বিগুণ হবে না।
Data নষ্ট হলে migration এর আগের backup থেকে ফেরাও, পরের লেখা মিলিয়ে নেওয়ার পরিকল্পনা করো, data হারানোর সময়টা ব্যবসাকে সৎভাবে বলো।
Backfill ছোট batch এ করো, মাঝে বিরতি দিয়ে, এক বিশাল transaction এ নয়।
Schema বদলে expand contract, নতুন যোগ, দুই জায়গায় লেখা বা backfill, পড়া বদলানো, পরে পুরনো সরানো।
প্রতিটা ধাপ rollback নিরাপদ।
প্রতিরোধে production আকারের copy তে staging এ migration পরীক্ষা, সময় মাপা।
ঝুঁকির migration এর ঠিক আগে backup বা snapshot, লিখিত rollback পরিকল্পনা।
Concurrent index, লম্বা lock এড়ানো, ভারী backfill ভিড়ের বাইরে job হিসেবে, অগ্রগতি আর আবার শুরু করার ব্যবস্থা সহ।
দ্বিতীয় এক জোড়া চোখ দিয়ে review।

## [en] Interview line

I stopped the migration, assessed row counts against the backup, then rolled forward with a batched idempotent script and verified counts and samples.

## [bn] এই লাইনের মানে

Migration আটকে গিয়েছিল, থামিয়ে হিসাব মিলিয়ে নিরাপদ পথে শেষ করলাম, data যাচাই করে।

## [bn] Scenario ষোলো, disk full

Disk ভরে গেলে app, database, deploy সব একসাথে মরে, অথচ আগে থেকে সতর্কবার্তা পাওয়া যায়।
সত্তর আর পঁচাশি শতাংশে alert বসালে রাত তিনটায় উঠতে হয় না।
আগে নিশ্চিত হও কোন disk, কী ভরেছে, log, upload, database, Docker image, নাকি backup।
নিরাপদে জায়গা খালি করো, পুরনো log ঘোরাও বা সংকুচিত করো, স্পষ্টভাবে নিরাপদ অস্থায়ী জিনিস মোছো, cloud হলে volume বাড়াও।
আতঙ্কে database এর data file বা অচেনা file কখনো মুছবে না।
Database আর app সেরে উঠল কিনা, error rate দেখো।
Disk ব্যবহার আর বড় directory খোঁজো, log বাড়ার হার, upload বাড়া, database বাড়া দেখো।
Log rotation আছে কিনা, production এ debug logging চালু আছে কিনা, error এর loop গিগাবাইট লিখছে কিনা।
Backup একই disk এ কিনা, classic বিপদ, backup disk ভরে যাকে বাঁচানোর কথা তাকেই মারে।
মোছা কিন্তু খোলা file আছে কিনা, process ধরে রাখলে restart না করা পর্যন্ত জায়গা খালি হয় না।
ঠিক হলো log rotation আর মেয়াদ, log কেন্দ্রীয় জায়গায় পাঠানো, production এ log এর মাত্রা বাঁধা।
Upload object storage এ, পুরনো file এর জীবনচক্রের নিয়ম।
Database, log, backup আলাদা volume এ, মাথার উপর জায়গা রেখে disk বাড়ানো।
Docker image আর artifact নিয়মিত পরিষ্কার।
প্রতিরোধে সত্তর আর পঁচাশি শতাংশে alert, সঙ্গে বাড়ার হারে alert, এই হারে কতদিনে ভরবে।
প্রতি server এর disk dashboard, মাসে ধারণক্ষমতা দেখা।
নিরাপদে পরিষ্কারের তালিকা আগে অনুমোদন করা runbook এ, যাতে রাত তিনটার সিদ্ধান্ত বানাতে না হয়।

## [en] Interview line

I freed space safely, verified recovery, then set rotation, moved files to object storage, and alerted at seventy and eighty-five percent. I monitor growth rate, not just current percentage.

## [bn] এই লাইনের মানে

Disk ভরে সব বন্ধ হয়েছিল, নিরাপদে জায়গা খালি করে আগাম সতর্কবার্তার ব্যবস্থা বসালাম।

## [bn] Scenario সতেরো, third party API down

বাইরের service বন্ধ হলে কাস্টমারের কাছে দোষটা তোমারই।
Timeout, বিকল্প পথ, আর সৎ বার্তা, এই তিনটা আগে থেকে সাজানো থাকতে হয়।
আগে নিশ্চিত হও provider এর অবস্থা আর নিজের error log।
Timeout, পাঁচশো ধরনের error, নাকি auth error।
Auth error মানে তোমারই মেয়াদ শেষ key হতে পারে, ওদের বন্ধ নয়।
বিকল্প থাকলে চালু করো, দ্বিতীয় provider, queue তে রেখে পরে চেষ্টা, cache করা data, বা হাতে করা পদ্ধতি।
সৎ বার্তা দেখাও, payment সাময়িকভাবে বন্ধ, cart জমা আছে।
Provider কে retry দিয়ে মারবে না।
Support কে ঠিক ক্ষতি আর বিকল্প জানাও।
আগে নিজের দিক দেখো, API key, quota, billing, শেষ config বদল, DNS, request এর ধরন বদল।
তারপর provider এর দিক, status page, error code, ধীর হওয়ার ধরন।
ধীর হওয়া বন্ধ হওয়ার চেয়েও খারাপ হতে পারে, thread অপেক্ষায় জমে যায়।
কোন feature নির্ভর করে দেখো, কম জরুরি analytics বা maps জরুরি checkout আটকাচ্ছে কিনা।
ঠিক হলো সব বাইরের call এ timeout।
Retry শুধু নিরাপদ বা idempotent কাজে, backoff, এলোমেলো ভাব আর সর্বোচ্চ চেষ্টা সহ।
Circuit breaker, বারবার ব্যর্থ হলে কিছুক্ষণ ডাকা বন্ধ, দ্রুত ব্যর্থ হয়ে বিকল্পে যাওয়া।
অপেক্ষা করা যায় এমন কাজ queue তে, email, SMS, report, provider ফিরলে শেষ করা, job idempotent রাখা।
জরুরি পথে বিকল্প provider, ব্যবসা খরচ যুক্তিযুক্ত মনে করলে।
পড়ার পথে cache বা পুরনো data।
ঐচ্ছিক নির্ভরতা মূল transaction আটকাবে না, order সফল হবে confirmation email ব্যর্থ হলেও, email queue দিয়ে যাবে।
প্রতিরোধে নির্ভরতার মানচিত্র, প্রতিটা বাইরের API, মালিক, বিকল্প, timeout, quota alert।
ভুয়া পরীক্ষা call আর provider error rate এ alert।
Provider বদলের আগে sandbox পরীক্ষা, বন্ধ হয়ে যাওয়ার খবর অনুসরণ।
অবস্থা জানানোর বার্তার ছাঁচ তৈরি রাখা।

## [en] Interview line

I confirmed it was not our key or config, enabled the fallback or queue, messaged users honestly, and drained the backlog with idempotent jobs when the provider recovered.

## [bn] এই লাইনের মানে

বাইরের service বন্ধ ছিল, বিকল্প পথ চালু করে কাস্টমারকে সৎভাবে জানালাম, কাজ জমিয়ে রেখে পরে শেষ করলাম।

## [bn] Scenario আঠারো, মাঝপথে requirement বদল

মাঝপথে client চাহিদা বদলালে সেটা স্বাভাবিক, চুপচাপ মেনে নিয়ে deadline মিস করাটা অস্বাভাবিক।
সময় আর খরচের হিসাব দেখিয়ে বিকল্প দাও, লিখিতভাবে ঠিক করো।
আগে পুরোটা শোনো, সঙ্গে সঙ্গে হ্যাঁ বা না বলবে না।
বদলটা নিজের ভাষায় আবার বলে নিশ্চিত হও।
কেন বদলাল জিজ্ঞেস করো, আসল ব্যবসার সমস্যা হয়তো চাওয়া সমাধানের চেয়ে ছোট।
স্পষ্ট বলো, সময়, খরচ আর মানের উপর প্রভাব দেখে অমুক সময়ে ফিরব।
চুপচাপ শুষে নিয়ে পরে deadline মিস করবে না।
প্রভাব বিশ্লেষণ করো, schema, API, UI, test, data migration, বাইরের service, নিরাপত্তা।
একটা উত্তর নয়, বিকল্প দাও।
পুরো বদল এখন, নতুন হিসাব সহ।
ছোট সংস্করণ এখন, পুরোটা পরে।
সমান আকারের কম জরুরি feature বাদ দেওয়া।
পরের phase এ পিছিয়ে দেওয়া।
Scope, time, cost আর quality, একটা বদলালে বাকিগুলো নড়ে, client কে সচেতনভাবে বাছতে দাও।
কী ভাঙতে পারে, কী আবার পরীক্ষা লাগবে, কোন ধারণা মরে গেল, সেটাও বলো।
সম্মতি লিখিত হবে, নতুন scope, হিসাব, deadline বদল, খরচ, কাজ শুরুর আগে অনুমোদন।
মুখে শুধু করে দাও বললে পরে বিবাদ হয়।
পরিকল্পনা চোখে দেখা যায় এমনভাবে হালনাগাদ করো, দলকে জানাও।
Scope শুষতে গিয়ে test বা নিরাপত্তা চুপচাপ কাটবে না।
Client জোর করলে ঝুঁকি মেনে নেওয়া লিখিত রাখো।
প্রতিরোধে ঝুঁকির জায়গায় আগে discovery বা prototype, সপ্তাহে চলমান software দেখানো যাতে বদল তাড়াতাড়ি আসে যখন সস্তা।
চুক্তিতে বদলের পদ্ধতি, ধারণাগুলো স্পষ্ট লেখা।
Modular design যাতে বদল এক জায়গায় লাগে, সব জায়গায় নয়।
Client কে খারাপ বলবে না, senior পদ্ধতি বর্ণনা করে, দোষ দেয় না।

## [en] Interview line

Changes are normal. Unmanaged changes kill projects. I make trade-offs visible early and agree the change in writing.

## [bn] এই লাইনের মানে

মাঝপথে চাহিদা বদলেছিল, সময় খরচের হিসাব দেখিয়ে বিকল্প দিলাম, লিখিতভাবে ঠিক করে এগোলাম।

## [bn] Scenario ঊনিশ, deadline মিস হবে

Deadline মিস হবে বুঝলে সেদিনই জানাও, শেষ দিনে নয়।
আগেভাগে খারাপ খবর বিকল্প সহ দিলে সেটা পেশাদারিত্ব, শেষ মুহূর্তের চমক বিশ্বাস ভাঙে।
আগে বাস্তব যাচাই করো, বাকি কাজের তালিকা, আসল গতি, কোনটা সত্যিই লাগবে আর কোনটা হলে ভালো।
বাকি কাজকে মাপা গতি দিয়ে ভাগ করো, আশাবাদ দিয়ে নয়।
Manager বা client কে জানার সঙ্গে সঙ্গে জানাও, deadline এর দিনে নয়।
আগে জানালে তারা বাছতে পারে, শেষ দিনের চমকে সব বিকল্প শেষ।
শুধু সমস্যা নয়, বিকল্প নিয়ে যাও।
কেন হলো খোঁজো, scope বেড়েছে, হিসাব কম ছিল, নির্ভরতা দেরি, মানের সমস্যায় আবার কাজ, অস্পষ্ট চাহিদা।
কোন কাজগুলো শেষের তারিখ ঠিক করে, কোনটা সমান্তরালে বা বাদ দেওয়া যায়।
মানের মেঝে ঠিক করো, data নিরাপত্তা, payment এর সঠিকতা, security, মূল flow কাটা যাবে না।
বিকল্পগুলো শোনো।
Scope কেটে MVP, সবচেয়ে ছোট কাজের সংস্করণ, মূলটা এখন, বাকিটা পরে।
Deadline পিছিয়ে পুরো scope।
সাহায্য যোগ করা, তবে সৎভাবে বলো দেরিতে লোক যোগ করলে কাজ ধীর হতে পারে, আলাদা করা যায় এমন কাজেই সাহায্য হয়।
ধাপে ধাপে দেওয়া, অংশটা আসল তারিখে, বাকিটা পরে।
সেরে ওঠা পর্যন্ত প্রতিদিন চোখে দেখা অগ্রগতি, আসল গতি দিয়ে আবার হিসাব।
প্রতিরোধে range আর ধারণা সহ হিসাব, কাজ ছোট করে ভাঙা, আসল বনাম হিসাব লিখে মিলিয়ে নেওয়া।
অজানার জন্য বাড়তি সময়, সবচেয়ে ঝুঁকির অংশ আগে prototype।
সপ্তাহে demo আর পরিকল্পনার সঙ্গে মিল, পূর্বাভাস পিছলালে তখনই ঝুঁকি তোলা।

## [en] Interview line

I would rather give bad news early with options than good news late that turns false.

## [bn] এই লাইনের মানে

বিকল্প সহ আগেভাগে খারাপ খবর দেওয়া, শেষে মিথ্যা ভালো খবরের চেয়ে ভালো।

## [bn] Scenario কুড়ি, senior বা PM এর সঙ্গে মতের অমিল

মতের অমিল হলে মানুষটার সঙ্গে নয়, সমস্যাটার সঙ্গে লড়ো।
প্রমাণ বা ছোট পরীক্ষা দিয়ে দেখাও, সিদ্ধান্ত হয়ে গেলে মন দিয়ে সেটাই করো।
আগে নিজেরটা রক্ষা করার আগে ওনার যুক্তি পুরোটা শোনো।
তোমার কাছে প্রসঙ্গ নাও থাকতে পারে, ব্যবসার deadline, client এর প্রতিশ্রুতি, বাজেট।
নিজের উদ্বেগ প্রমাণ দিয়ে বলো, data, prototype, আগের ঘটনা, খরচ, শুধু মনে হয় বলে নয়।
সিদ্ধান্ত কে নেবে সেটা চেনো।
মত দিয়ে তারপর সিদ্ধান্ত হলে পুরোপুরি মেনে কাজ করো, নিরাপত্তা, নৈতিকতা বা আইনের প্রশ্ন ছাড়া।
আসল অমিলটা কী বোঝো।
তথ্য নিয়ে হলে পরীক্ষা করা যায়, ছোট সময় বাঁধা prototype চালিয়ে data কে সিদ্ধান্ত দিতে দাও।
Trade off নিয়ে হলে খরচ, ঝুঁকি, সময় সহ বিকল্প লেখো, সিদ্ধান্তের মালিক চোখ খুলে বাছুক।
রুচি নিয়ে হলে দলের একরূপতা ব্যক্তিগত পছন্দের চেয়ে বড়, একরূপতাও একটা feature।
সিদ্ধান্ত আর যুক্তি ছোট করে লিখে রাখো, ADR বলে, যাতে প্রতি মাসে আবার তর্ক না হয়।
হারলে বেছে নেওয়া পথটা পেশাদারভাবে বানাও, উদ্বেগ আর ঝুঁকি কমানোর ব্যবস্থা লিখে রাখো।
গুরুতর ঝুঁকিতেই উপরে জানাও, data হারানো, security, বেআইনি, অসম্ভব deadline এ মিথ্যা প্রতিশ্রুতি, শান্তভাবে, ব্যক্তিগতভাবে, বিকল্প সহ।
প্রতিরোধে বড় সিদ্ধান্তে design document, review এর সংস্কৃতি যেখানে junior senior কে নিরাপদে প্রশ্ন করতে পারে।
দোষারোপহীন review, ফল মাপা, data দিয়ে সিদ্ধান্ত আবার দেখা।
গল্পে তুমি একশো শতাংশ ঠিক আর সবাই বোকা, এমন বলবে না।
Interviewer ভাববে তোমার সঙ্গে কাজ করা কেমন হবে।

## [en] Interview line

I disagree on ideas with evidence, then commit fully once a decision is made, unless it is a data safety or security risk, where I escalate calmly.

## [bn] এই লাইনের মানে

প্রমাণ দিয়ে মত দিই, সিদ্ধান্ত হলে মন দিয়ে সেটাই করি।

## [bn] Scenario একুশ, নিজের করা production bug

নিজের ভুলে production ভাঙলে সবার আগে নিজেই বলো, এটা আমার change থেকে।
লুকালে বিশ্বাস যায়, স্বীকার করে ঠিক করলে বিশ্বাস বাড়ে।
Incident channel এ সঙ্গে সঙ্গে দায় নাও, আমি ক্ষতি থামাচ্ছি বলো।
লুকাবে না, দোষ সরাবে না।
ক্ষতি থামাও, rollback, flag বন্ধ বা ঠিক, গুরুত্ব অনুযায়ী।
User আগে, অহংকার পরে।
ক্ষতি সৎভাবে জানাও, আক্রান্ত তালিকা দিয়ে support কে সাহায্য করো।
সময়রেখা বানাও, change, deploy, প্রথম error, ধরা পড়া, ক্ষতি থামানো।
Test, review বা staging কেন ধরল না খোঁজো, বাদ যাওয়া test, অপরীক্ষিত edge, config এর ফারাক, review এর ফাঁক।
Data ক্ষতি হয়েছে কিনা আর মেরামতের পরিকল্পনা দেখো।
ঠিকটা করো, সঙ্গে regression test, পুরনো code এ ব্যর্থ হবে, নতুনে পাস করবে।
দরকারে data মেরামত script দিয়ে, review করে, যাচাই করে।
Postmortem দোষারোপহীন কিন্তু দায়িত্ব সহ, কাজের তালিকায় তোমার নাম আর তারিখ।
প্রতিরোধে বাদ যাওয়া test, alert বা checklist যোগ করো, শিক্ষাটা দলের সঙ্গে ভাগ করো।
ছোট deploy, canary, ঝুঁকির পথে feature flag।
নিজের ভুলের ধরন থেকে ব্যক্তিগত checklist, যেমন সবসময় খালি, null আর বড় input পরীক্ষা করা।
কখনো বিপদ ঘটাইনি বললে হয় মিথ্যা শোনায়, নয়তো production এ পাঠাওনি শোনায়।

## [en] Interview line

I judge engineers not by zero mistakes, but by detection speed, honesty, and whether the same mistake can happen twice.

## [bn] এই লাইনের মানে

ভুল শূন্য কিনা তা দিয়ে বিচার করি না, কত তাড়াতাড়ি ধরা পড়ল আর আবার হবে কিনা তা দিয়ে করি।

## [bn] Scenario বাইশ, legacy code refactor

পুরনো code দেখতে খারাপ মানেই পুরোটা নতুন করে লিখতে হবে তা নয়, ভেতরে বছরের ব্যবসার নিয়ম লুকিয়ে থাকে।
যেখানে সবচেয়ে বেশি ব্যথা, সেখান থেকে টুকরো টুকরো করে বদলাও।
আগে বিচার না করে বোঝো, কেন এমন বানানো হয়েছিল, কী ব্যবসার নিয়ম লুকিয়ে আছে, কে নির্ভর করে।
ব্যথা মাপো, বদলাতে কত সময় লাগে, এই জায়গায় bug এর হার, incident, নতুনদের শেখার কঠিনতা।
কুৎসিত কোনো ব্যবসার যুক্তি নয়, প্রতিটা বদলে এত সময় লাগে আর এটা ভাঙে, সেটাই যুক্তি।
Test coverage দেখো, test ছাড়া refactor মানে আবার লিখে আশা করা।
কোন module সবচেয়ে বেশি বদলায় আর সবচেয়ে বেশি ভাঙে, সেখানে আগে refactor করো, সব জায়গায় নয়।
টাকা বা auth এর মতো জরুরি flow তে আগে characterization test, বর্তমান আচরণ ধরে রাখা test, আচরণ অদ্ভুত মনে হলেও।
বিকল্পগুলো জানো, রেখে দিয়ে মুড়িয়ে ব্যবহার, টুকরো টুকরো বদলানো strangler পদ্ধতি, পুরনো চলতে চলতে অংশ বদলানো, আর পুরো আবার লেখা।
পুরো আবার লেখা সবচেয়ে ঝুঁকির, লুকানো নিয়ম, লম্বা বন্ধ সময়, দ্বিতীয় system এর ফাঁদ।
পরিকল্পনা ব্যবসার ভাষায় দাও, দ্রুত delivery, কম incident, সহজ onboarding, খরচ আর সময় সহ।
ধাপে ধাপে, আগে test, একটা module আলাদা, পাঠাও, মাপো, তারপর পরেরটা।
Feature এর কাজ চলতে থাকবে।
যে code ছুঁচ্ছ সেটা একটু ভালো করে রেখে যাও, feature ticket এর ভেতরেই refactor করো যেখানে এমনিতেই বদল হচ্ছে।
শেষ কোথায় আর থামার শর্ত ঠিক করো, চিরদিন refactor ও ব্যর্থতা।
প্রতিরোধে নতুন code এ test, CI আর review এর মান, যাতে নতুন legacy তৈরি না হয়।
সিদ্ধান্তের record, মৃত code মোছা, dependency হালনাগাদের সময় ঠিক করা।
Tech debt এর তালিকা ব্যথা আর ঘনত্ব দিয়ে সাজিয়ে PM এর সঙ্গে product এর কাজের মতোই দেখা।
সব নতুন framework এ আবার লিখেছি কারণ পুরনোটা খারাপ ছিল, এটা বলবে না।
Interviewer ঝুঁকি আর অহংকার শুনবে।

## [en] Interview line

Instead of a rewrite, I add characterization tests, then replace the painful parts piece by piece while still shipping features.

## [bn] এই লাইনের মানে

পুরনো code পুরো না বদলে ব্যথার জায়গা থেকে টুকরো টুকরো করে বদলালাম, কাজও চলল।

## [bn] মিশ্র drill আর rapid fire

উত্তর না দেখে দুই মিনিটে মুখে বলো।
আটকালে সেই scenario টাই আবার শোনো, পুরো file নয়।
প্রথম, deploy এর পরপরই p95 বাড়ল, error স্বাভাবিক, প্রথম তিন পরীক্ষা কী।
পরিধি আর সময়ের মিল, ক্ষতি বড় হলে rollback এর সিদ্ধান্ত, trace দিয়ে database, app, বাইরের ভাগ।
দ্বিতীয়, একটা আসন, দুজন ক্রেতা, দুটো স্বাধীন সুরক্ষা বলো।
Atomic update বা row lock, সঙ্গে database constraint, বোনাস idempotency আর একসাথে পরীক্ষা।
তৃতীয়, payment webhook দুইবার এলো, handler কী করবে।
Signature যাচাই, পরিচয় unique constraint দিয়ে record, আগের হলে আবার না চালিয়ে ঠিক আছে বলা, পাহারা দেওয়া অবস্থা বদল, reconciliation।
চতুর্থ, queue প্রতি ঘণ্টায় হাজার বাড়ছে, worker সুস্থ, worker বাড়ানোই কি উত্তর।
না, আসা যাওয়ার হিসাব, job এর সময় বদল, poison বা retry storm, database এর বোতল গলা, অগ্রাধিকার দেখো।
পঞ্চম, cache hit পঁচানব্বই থেকে চল্লিশ শতাংশ, database CPU একশো।
Stampede এর বিপদ, পুরনো দেখাও, single flight, rate limit, পুরো cache খালি করবে না।
ষষ্ঠ, manager বলছে সামনে ঠিক করো, user বন্ধ, ঠিক জানা নেই।
ক্ষতির তথ্য দিয়ে rollback এর পরামর্শ, user আগে, log সংরক্ষণ করে offline debug, হারলে সিদ্ধান্ত লিখে সময় বেঁধে চেষ্টা, rollback তৈরি।
সপ্তম, tenant ক খ এর data একবার দেখল, refresh এ ঠিক হয়ে গেছে বলা চলবে।
না, নিরাপত্তার ঘটনা, পথ বন্ধ, log সংরক্ষণ, পরিধি ঠিক করা, কেন্দ্রীয় সীমা, পরীক্ষা, সৎ জানানো।
অষ্টম, memory প্রতিদিন বাড়ছে, সপ্তাহে restart এ সমাধান।
Restart ক্ষতি থামানো, ঠিক নয়, heap snapshot, সীমা ছাড়া বাড়া খোঁজা, cache বাঁধা, soak test, বাড়ার হারে alert।
নবম, client বড় feature যোগ করল, deadline একই, প্রথম বাক্য কী।
আমি দরকারটা বুঝেছি, scope, সময় আর খরচের প্রভাব দেখে বিকল্প নিয়ে আসছি।
দশম, নিজে production বন্ধ করেছ, failure এর গল্প কীভাবে বলবে।
প্রথম বাক্যে দায়, ক্ষতি সৎভাবে, ক্ষতি থামানোর গতি, আসল কারণ, ব্যবস্থার প্রতিরোধ, অভ্যাস বদল।
এবার rapid fire, প্রতিটার উত্তর এক বাক্যে।
গড় latency বনাম p95, গড় ধীর user লুকায়, p95 আসল কষ্ট দেখায়।
বড় connection pool সবসময় ভালো, না, database চাপে পড়ে, আগে ধীর query ঠিক করো।
UUID IDOR ঠেকায়, না, authorization যাচাই ঠেকায়।
সব ব্যর্থ payment নিজে থেকে retry, শুধু idempotent নিরাপদ কাজে, backoff আর সীমা সহ।
Backup আছে মানেই নিরাপদ, শুধু restore পরীক্ষা করা থাকলে।
Restart memory leak ঠিক করে, ক্ষতি থামায়, leak থাকে।
বেশি index সবসময় দ্রুত, পড়া দ্রুত, লেখা আর disk এর খরচ, EXPLAIN দিয়ে প্রমাণ করো।
Rollback ভুল data ফেরায়, না, data মেরামত আলাদা।
সব cache করো, পুরনো data আর বাতিল করার জটিলতা, উদ্দেশ্য আর মেয়াদ সহ cache করো।
Legacy শূন্য থেকে আবার লেখো, শেষ আশ্রয়, টুকরো টুকরো বদলানো সাধারণত জেতে।

## [bn] সাধারণ ফাঁদ যেগুলো senior interview ফেল করায়

এই ভুলগুলো জ্ঞানের অভাবে হয় না, হয় তাড়াহুড়ো আর আন্দাজে কথা বলায়।
পরিধি, ক্ষতি আর শেষ বদল নিশ্চিত না করে সমাধানে ঝাঁপ দেওয়া।
শুধু log দেখব বলা, ক্রম নেই, metrics নেই, ক্ষতি থামানো নেই, প্রতিরোধ নেই, অস্পষ্ট মানেই junior এর লক্ষণ।
সংখ্যা, user বা আয় বানানো, একটা বানানো ধরা পড়লে বাকি সব সত্যি কথাও সন্দেহ হয়।
প্রতিটা গল্পে client, PM, junior বা দলকে দোষ দেওয়া।
যাচাই নেই, ঠিক করেছি বলা কিন্তু metrics ফিরল কিনা দেখা নেই।
প্রতিরোধ নেই, একই বিপদ কাল আবার হতে পারে।
প্রথম উত্তরেই বাড়াবাড়ি, index, cache, pagination এর আগে Kafka, microservice, sharding।
গতি ঠিক করতে গিয়ে টাকা আর data নিরাপত্তা ভুলে যাওয়া।
তুমি কী করলে জিজ্ঞেস করলে সব আমরা বলা, বা দলের কাজে আমি বলা, ঠিকঠাক বলো।
নিজের করা bug লুকানো, দায় নেওয়াই senior এর লক্ষণ।
প্রতিটা উত্তরে ক্রম, মাপ, আর আবার যাতে না হয় সেই ব্যবস্থা থাকলেই ফাঁদ এড়ানো যায়।

## [bn] Hostile follow up, চাপের প্রশ্নে কী বলবে

এবার interviewer তোমাকে কোণঠাসা করতে চাইবে।
প্রশ্ন English এ, উত্তর English এ, তারপর বাংলায় কেন।
মনে রাখো, আগে ক্ষতি থামানো, তারপর কারণ।

## [en] Hostile follow-up

The API is slow. Just add an index and more servers. Why are you wasting time measuring?

## [en] Your answer

Because I do not know yet whether time is in the database, my code, or an external call. An index on the wrong query and more servers behind a saturated database only make it more expensive. I check scope, what changed, and the golden signals, break latency down with traces, then fix the measured bottleneck and verify p95.

## [bn] কেন এই উত্তরটা কাজ করে

তুমি ধীর হওয়ার অভিযোগে ঘাবড়ালে না, মাপার কারণটা টাকা আর ভুল ঠিক দিয়ে বোঝালে।
Interviewer দেখতে চায় তুমি আন্দাজে ওষুধ দাও কিনা।

## [en] Hostile follow-up

Two customers paid for one item. Your code checked stock first, so how is this your fault?

## [en] Your answer

Because check and decrement were separate steps, so both requests saw one item before either reduced it. That is a race condition in my design. I would pause the product, list affected orders for operations, then use one atomic conditional update plus a database constraint, and prove it with a parallel test where exactly one buyer succeeds.

## [bn] কেন এই উত্তরটা কাজ করে

দায় নিলে, কারণটা race condition নাম ধরে বললে।
তারপর ক্ষতি থামানো, ঠিক, আর প্রমাণ, তিনটাই দিলে।
এটাই senior এর গল্পের ছাঁচ।

## [en] Hostile follow-up

A tenant saw another tenant's invoice once. It was probably a refresh issue. Can we move on?

## [en] Your answer

No. That is a security incident until proven otherwise. I would disable the leaking path, preserve logs, scope exactly which records were accessed, enforce tenant scoping centrally and in the database where possible, audit sibling endpoints, and add cross-tenant tests. Moving on without that risks a silent leak.

## [bn] কেন এই উত্তরটা কাজ করে

একবার দেখা গেলেও সেটা নিরাপত্তার ঘটনা, এই দৃঢ়তাই পরীক্ষা।
Refresh এর অজুহাত মেনে নিলে বিশ্বাস শেষ হতো।

## [en] Hostile follow-up

Your manager orders you to fix forward while users are down. Do you disobey?

## [en] Your answer

I present the impact data and recommend rollback because the fix is unknown and users are bleeding. If the decision owner still chooses fix-forward, I record the decision, timebox the attempt, keep rollback ready, and communicate clearly. I escalate strongly only when data, money, or security is at risk.

## [bn] কেন এই উত্তরটা কাজ করে

অবাধ্যতা নয়, তথ্য দিয়ে পরামর্শ, সিদ্ধান্তের মালিককে সম্মান, আর rollback তৈরি রাখা।
এতে বোঝা যায় তুমি দলে কাজ করতে পারো, আবার user কেও ছাড়ো না।

## [en] Hostile follow-up

You caused the outage. Why should we trust you with production again?

## [en] Your answer

Because I owned it immediately, mitigated first, communicated the impact, and then fixed the root cause with a regression test and an alert so the same failure cannot repeat silently. I do not claim zero mistakes. I claim fast detection, honesty, and prevention with my name and date on the action items.

## [bn] কেন এই উত্তরটা কাজ করে

বিশ্বাস চাওয়ার বদলে প্রমাণ দিলে, দায়, গতি, প্রতিরোধ।
শূন্য ভুলের দাবি না করায় কথাটা বিশ্বাসযোগ্য হলো।

## [bn] শেষ কথা

এই ঘরের মূল কথা, আগে ক্ষতি থামাও, তারপর কারণ, শেষে প্রতিরোধ।
প্রতিটা scenario ষাট সেকেন্ডে মুখে বলতে পারলে এই file শেষ।
নিজের আসল সংখ্যা যেখানে নেই, সেখানে ফাঁকা রাখো, বানাবে না।
পাঁচটা scenario record করে নিজে শুনে দেখো।
