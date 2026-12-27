# Laravel আর PHP শুনে শেখা, শূন্য থেকে senior interview পর্যন্ত

## [bn] প্রথমে পুরো রাস্তাটা দেখে নাও

বসো, চা নাও। Laravel শেখার ক্রমটা গুরুত্বপূর্ণ। আগে বোঝো request কীভাবে ঢোকে আর বের হয়। তারপর service container, মানে Laravel কীভাবে object বানায়। তারপর service provider, middleware, routing আর model binding। তারপর Eloquent relationship, N plus 1 সমস্যা, query builder বনাম Eloquent বনাম raw SQL। তারপর mass assignment নামের নিরাপত্তা ফাঁদ, production এ migration, queue, cache। তারপর policy আর gate, FormRequest validation, event আর listener, testing। শেষে PHP 8 এর type, Composer, আর opcache সহ PHP FPM, মানে production এ PHP আসলে কীভাবে চলে। এই ক্রমে শিখলে মুখস্থ বিদ্যা হবে না। প্রতিটা অংশ আগেরটার উপর দাঁড়াবে। একটা ছবি মাথায় রাখো, restaurant এর রান্নাঘর। Order ঢোকে দরজা দিয়ে, পাহারাদার যাচাই করে, waiter নোট নেয়, chef রান্না করে, খাবার প্লেটে বের হয়। Laravel এর প্রতিটা অংশ এই রান্নাঘরের একটা station। Error code দেখেই বুঝবে কোন station এ আটকেছে।

## [bn] Request lifecycle, একটা request এর পুরো যাত্রা

Browser থেকে request আসে। সবার আগে public folder এর index.php, এটাই একমাত্র দরজা যা বাইরে থেকে দেখা যায়। তারপর bootstrap app তৈরি হয়, মানে service container জন্ম নেয়। তারপর সব service provider এর register চলে, তারপর সবার boot। তারপর global middleware, যেমন ফাঁকা জায়গা ছাঁটা, proxy কে বিশ্বাস করা। তারপর router ঠিক করে কোন URL কোন controller এ যাবে। তারপর route middleware, যেমন login আছে কিনা, বেশি request আসছে কিনা। তারপর controller চলে, তার দরকারি জিনিস container জোগাড় করে দেয়। Controller উত্তর বানায়, HTML বা JSON। সেই উত্তর আবার middleware হয়ে ফিরে যায়, উল্টো ক্রমে। শেষে উত্তর browser এ যায়, তারপর terminate callback চলে, যেখানে ধীর কাজ সেরে ফেলা যায় উত্তর পাঠানোর পরে। এবার error code এর মানচিত্র। 401 মানে login নেই। 403 মানে login আছে কিন্তু অনুমতি নেই। 404 মানে জিনিসটা পাওয়া যায়নি। 419 মানে CSRF token মেলেনি, form এর মেয়াদ শেষ। 422 মানে validation ব্যর্থ। 429 মানে বেশি request। কোন code কোথায় জন্মায় জানলে ভুল খোঁজা সহজ হয়। 419 এলে controller ঘাঁটবে না, token আর session দেখবে। আর নিরাপত্তার কথা, শুধু public folder ই web থেকে দেখা যাবে। Env file কখনো বাইরে থেকে পাওয়া যাবে না।

## [en] Interview line

Every request enters through public index, boots the container, passes global then route middleware, is matched by the router, runs the controller with injected dependencies, and the response travels back out through middleware.

## [bn] Service container, Laravel এর কারখানা

মানে, request দরজা দিয়ে ঢুকে পাহারাদার, waiter, chef হয়ে প্লেটে বের হয়। Service container হলো Laravel এর object বানানোর কারখানা আর তালিকা। তুমি বলে দাও, কেউ PaymentGateway চাইলে StripeGateway দাও। Container constructor এর type hint পড়ে দরকারি জিনিস নিজে জোগাড় করে বানিয়ে দেয়, একে বলে auto wiring। চারটা বাঁধন জানো। Bind মানে প্রতিবার নতুন object। Singleton মানে একটাই object, বারবার সেটাই। Scoped মানে প্রতি request বা প্রতি job এ একটা, পরের request এ নতুন। Instance মানে আগে থেকে বানানো জিনিসটাই দিয়ে দাও। কোনটা কখন। Interface কে implementation এর সাথে বাঁধতে bind। অবস্থা নেই এমন দামি service এ singleton। প্রতি request এর অবস্থা, যেমন বর্তমান tenant, সেখানে scoped। সবচেয়ে বড় ফাঁদ, ব্যবহারকারীর অবস্থা ধরে রাখা class কে singleton করা। Octane বা queue worker এ একই process অনেক request সামলায়, তখন একজনের তথ্য আরেকজনের কাছে গড়িয়ে যাবে। Multi tenant system এ TenantContext scoped হতেই হবে। আরেকটা ফাঁদ, সব জায়গায় app helper দিয়ে container থেকে জিনিস টানা। এতে dependency লুকিয়ে যায়, test কঠিন হয়। Constructor injection ই ঠিক পথ, class দেখলেই বোঝা যায় তার কী লাগে।

## [en] Interview line

The container auto wires constructor dependencies. Bind makes a new instance, singleton reuses one, and scoped reuses one per request or job.

## [bn] Service provider, register বনাম boot

মানে, bind নতুন, singleton একটাই, scoped প্রতি request এ একটা। Service provider হলো যেখানে binding আর app এর সেবা সাজানো হয়। দুটো ধাপ। Register এ শুধু container এ বাঁধন রাখো। তখনো অন্য provider তৈরি নাও থাকতে পারে, তাই register এর ভিতরে অন্য service ব্যবহার কোরো না। Boot চলে সবার register শেষ হওয়ার পরে। Route, event, gate, view এর কাজ boot এ করো, কারণ তখন সব তৈরি। মনে রাখার লাইন, register এ মজুত করো, boot এ রান্না শুরু করো। নিজের provider লিখবে যখন কোনো module এর binding, route, config একসাথে সাজাতে হয়, অথবা package বানাচ্ছো। ছোট app এ সবকিছু এক provider এ ঠেসে দেওয়ার দরকার নেই, কিন্তু বড় হলে module অনুযায়ী ভাগ করলে পড়তে সহজ হয়।

## [bn] Middleware, পেঁয়াজের স্তর

Middleware হলো request আর controller এর মাঝখানের স্তর। প্রতিটা স্তর হয় request কে পরের স্তরে পাঠায়, নয়তো আগেই উত্তর দিয়ে ফিরিয়ে দেয়। যেমন login না থাকলে controller পর্যন্ত যেতেই দেবে না, 401 দিয়ে ফেরত। উত্তর ফেরার পথে স্তরগুলো উল্টো ক্রমে আবার চলে, তাই উত্তর বদলানো বা সময় মাপার কাজও middleware এ হয়। নিজের middleware লিখবে যখন একই যাচাই অনেক route এ লাগে, যেমন tenant ঠিক করা, ভাষা ঠিক করা, অনুরোধের log রাখা। ক্রম গুরুত্বপূর্ণ। Tenant ঠিক করার middleware, tenant ব্যবহার করা middleware এর আগে চলতে হবে। ভারী ব্যবসার কাজ middleware এ রেখো না, ওটা controller আর service এর কাজ। Middleware হবে হালকা, দ্রুত, আর একটা মাত্র দায়িত্বের।

## [bn] Routing আর route model binding

Route মানে URL আর method মিলিয়ে কোন controller চলবে তার তালিকা। Route model binding মানে URL এর id থেকে Laravel নিজেই model খুঁজে controller এ দিয়ে দেয়। Order এর id দিলে Order model হাতে পাও, না পেলে নিজে থেকে 404। Implicit binding মানে type hint দেখেই বুঝে নেওয়া। Explicit binding মানে নিজে নিয়ম বেঁধে দেওয়া, যেমন id এর বদলে slug দিয়ে খোঁজা। Scoped binding মানে সন্তানকে বাবার ভিতরেই খোঁজা। যেমন এই customer এর এই order, order টা অন্য customer এর হলে 404। এটা IDOR আক্রমণ আটকায়, মানে id বদলে অন্যের data দেখা। কিন্তু সবচেয়ে জরুরি কথা, binding মানে শুধু খুঁজে পাওয়া, অনুমতি নয়। অন্যের order খুঁজে পেলেই দেখানো যাবে না। Policy দিয়ে যাচাই করতেই হবে, নাহলে 200 দিয়ে data ফাঁস হবে। এই পার্থক্যটা interview তে বারবার আসে।

## [en] Interview line

Route model binding finds the record and returns 404 when missing, but binding is not authorization. I still check the policy.

## [bn] Eloquent relationship এর পুরো ছক

মানে, binding খুঁজে দেয়, অনুমতি দেয় না, policy যাচাই লাগবেই। Eloquent হলো Laravel এর ORM, মানে PHP object দিয়ে কাজ করো, SQL সে লিখে দেয়। Relationship গুলো শেখো উদাহরণ দিয়ে। HasMany মানে এক customer এর অনেক order। BelongsTo মানে order একজন customer এর। HasOne মানে এক user এর এক profile। BelongsToMany মানে অনেক থেকে অনেক, মাঝখানে pivot table, যেমন student আর course। Pivot এ বাড়তি তথ্য থাকলে সেটা জানিয়ে দিতে হয়। Morph relationship মানে একটা জিনিস অনেক ধরনের জিনিসের হতে পারে, যেমন comment post এরও হতে পারে, video রও। সুবিধা হলো এক table এ সব, অসুবিধা হলো foreign key দিয়ে সুরক্ষা দেওয়া যায় না, কারণ নির্দেশটা কোন table এ যাবে ঠিক নেই। HasManyThrough মানে মাঝখানের table পেরিয়ে সম্পর্ক, যেমন country থেকে user হয়ে post। Property আর method এর পার্থক্য জানো। Relationship এর নাম property হিসেবে নিলে data আসে, method হিসেবে নিলে query তৈরি হয় যেখানে আরও শর্ত দেওয়া যায়। এই ছোট পার্থক্যে অনেকে আটকায়।

## [bn] N plus 1, ধরা, ঠিক করা, আটকানো

N plus 1 আবার, Laravel এর প্রেক্ষাপটে। 200 টা post আনলে, তারপর loop এ প্রতিটার author এর নাম নিলে, আরও 200 টা query। মোট 201। Code দেখতে পরিষ্কার, কিন্তু পৃষ্ঠা ধীর। সমাধান eager loading, with দিয়ে author একসাথে টেনে আনা। তখন 2 টা query, একটা post এর, একটা সব author এর, id এর তালিকা দিয়ে। শুধু সংখ্যা লাগলে withCount ব্যবহার করো, পুরো data টানার দরকার নেই। ধরার উপায়, development এ query log দেখা, আর preventLazyLoading চালু করা, যাতে অলসভাবে data টানতে গেলেই error আসে আর ভুলটা সাথে সাথে ধরা পড়ে। Production এ এটা চালু রাখবে কিনা সেটা সিদ্ধান্ত, কারণ error মানে পৃষ্ঠা ভাঙা। সাধারণত development আর test এ কড়া, production এ log। Interview তে সংখ্যা দিয়ে বলো, 200 post, 201 query, ঠিক করলে 2।

## [en] Interview line

N plus one is one query for the list and one per row for the relation. I eager load with with, use withCount for counts, and prevent lazy loading in development.

## [bn] Query builder বনাম Eloquent বনাম raw SQL

মানে, তালিকার জন্য এক query, প্রতি row এর জন্য আরেকটা, এটাই N plus 1, eager loading এ ঠিক হয়। কোনটা কখন ব্যবহার করবে। Eloquent যখন model এর আচরণ, relationship, event দরকার, সাধারণ CRUD এ। Query builder যখন শুধু data দরকার, model বানানোর খরচ চাও না, বড় report বা aggregate এ। 1000000 row এর মাসিক revenue report এ query builder দিয়ে SUM আর GROUP BY করো, একটা query, model বানিয়ে memory ভরবে না। Raw SQL যখন জটিল হিসাব, window function, বা database এর বিশেষ সুবিধা লাগে। Raw লিখলে অবশ্যই binding ব্যবহার করবে, মানে মান আলাদা করে পাঠাবে, লেখার ভিতরে গুঁজে দেবে না। গুঁজে দিলেই SQL injection, আক্রমণকারী query বদলে ফেলবে। পছন্দের যুক্তি বলতে পারাটাই senior লক্ষণ, একটা জিনিস সব জায়গায় চালানো নয়।

## [bn] Mass assignment, নিরাপত্তার ফাঁদ

Mass assignment মানে একসাথে অনেক field model এ বসানো। সুবিধাজনক, কিন্তু বিপজ্জনক। Request এর সব তথ্য সরাসরি User তৈরিতে দিয়ে দিলে, আক্রমণকারী বাড়তি field পাঠিয়ে দেবে, যেমন is admin সমান 1। Model এ guarded খালি থাকলে সেটা বসে যাবে, আর আক্রমণকারী নিজেই admin হয়ে যাবে। রক্ষা তিন স্তরে। এক, fillable দিয়ে অনুমোদিত field এর তালিকা রাখো, is admin সেখানে থাকবে না। দুই, request এর সব তথ্য নয়, শুধু validated তথ্য পাঠাও। তিন, test লিখে নিশ্চিত করো বাড়তি field উপেক্ষা হয়। মনে রাখার লাইন, গ্রাহককে নিজের বিল লিখতে দিও না। কোন field ব্যবহারকারী বসাতে পারবে সেটা তুমি ঠিক করবে, সে নয়।

## [en] Interview line

I use a fillable allow list and pass only validated data, so an attacker cannot set fields like is admin.

## [bn] Production এ migration নিরাপদে

মানে, অনুমোদিত field এর তালিকা আর validated তথ্য, আক্রমণকারী is admin বসাতে পারবে না। Migration মানে version নিয়ন্ত্রিত file দিয়ে database এর গঠন বদলানো। Production এ নিয়ম কড়া। চলা migration file আর বদলাবে না, নতুন migration লিখবে। বড় table এ বদল expand contract ধাপে করবে, schema design এ যেমন শিখেছো। নতুন কলাম যোগ, data ভরা ছোট ভাগে, code দুটোতেই লেখা, শেষে পুরনো ফেলা। Production এ migrate fresh বা অন্ধভাবে rollback কখনো নয়, data উড়ে যাবে। Deploy এর ক্রম ভাবো, আগে migration নাকি আগে code, দুটোই যেন একসাথে চলতে পারে। Queue worker পুরনো code চালাতে পারে, তাই কলাম ফেলার কাজ পরের release এ। Migration চালানোর আগে backup আর ফেরার পথ জানা থাকতে হবে।

## [bn] Queue, job, retry, idempotency

Queue মানে ধীর কাজ পরে করার তালিকা। Email পাঠানো, report বানানো, ছবি ছোট করা, এগুলো request এর ভিতরে করলে ব্যবহারকারী অপেক্ষা করে। ShouldQueue দিলে job তালিকায় যায়, worker পরে করে, উত্তর সাথে সাথে ফেরে। মূল সত্যটা জানো, queue job অন্তত একবার চলবে, ঠিক একবার নয়। Worker মাঝপথে মরলে job আবার চলতে পারে। তাই প্রতিটা job idempotent হতে হবে, মানে দুবার চললেও ফল একবারের মতো। Payment এর job এ আগে যাচাই করো টাকা ইতিমধ্যে কাটা হয়েছে কিনা। Retry এর নিয়ম, কয়বার চেষ্টা, মাঝে কত অপেক্ষা, যাকে বলে backoff, প্রতিবার অপেক্ষা বাড়ানো যাতে অসুস্থ service কে আরও চাপ না দাও। সবচেয়ে বিখ্যাত সংখ্যার ফাঁদ, retry after অবশ্যই job timeout এর চেয়ে বড় হতে হবে। Job চলতে লাগে 120 second, retry after 90 হলে, 90 second পরে queue ভাববে job মরে গেছে, আরেক worker কে দিয়ে দেবে, দুজন একসাথে একই কাজ করবে। Horizon হলো Redis queue দেখার আর সামলানোর dashboard। Deploy এর পরে queue restart দিতে হয়, নাহলে worker পুরনো code চালাতেই থাকবে। আর transaction এর ভিতরে job পাঠালে afterCommit ব্যবহার করো, নাহলে job চলবে কিন্তু data তখনো commit হয়নি, job data খুঁজে পাবে না।

## [en] Interview line

Queue jobs run at least once, so I make them idempotent, set retry after greater than the job timeout, use backoff, and dispatch after commit.

## [bn] Cache, cache aside, invalidation, stampede

মানে, job অন্তত একবার চলবে, তাই idempotent রাখি, retry after timeout এর চেয়ে বড়। Cache মানে দ্রুত জায়গায় অনুলিপি রাখা, যাতে বারবার database এ যেতে না হয়। মূল ছাঁচ cache aside। প্রথমে cache এ খোঁজো, পেলে দাও, না পেলে database থেকে এনে cache এ রেখে দাও। TTL মানে কতক্ষণ অনুলিপি টিকবে। Invalidation মানে data বদলালে পুরনো অনুলিপি ফেলে দেওয়া। এটাই সবচেয়ে কঠিন অংশ, কারণ ভুলে গেলে ব্যবহারকারী পুরনো data দেখবে। Cache key নকশা জরুরি। প্রতি ব্যবহারকারীর dashboard এর key তে user id আর tenant id না থাকলে প্রথম জনের data সবাই পাবে। এটা শুধু bug না, তথ্য ফাঁস। Stampede মানে cache এর মেয়াদ শেষ হওয়ার মুহূর্তে 500 টা request একসাথে database এ ঝাঁপিয়ে পড়া। সামলানোর উপায়, তালা দিয়ে একজনকে হিসাব করতে দেওয়া, বাকিরা অপেক্ষা বা পুরনো মান পাবে। অথবা TTL তে এলোমেলো ভিন্নতা যোগ করা, যাতে সব একসাথে শেষ না হয়। Driver হিসেবে Redis সাধারণত ভালো, কারণ দ্রুত আর সব server মিলে ভাগ করা যায়। File cache এক server এর বাইরে চলে না।

## [bn] Policy বনাম gate

Authorization মানে কে কী করতে পারবে। Policy হলো একটা model এর জন্য নিয়মের class, যেমন OrderPolicy তে view, update, delete এর নিয়ম। Gate হলো একক ক্ষমতার নিয়ম, কোনো model ছাড়া, যেমন admin panel এ ঢুকতে পারবে কিনা। নিয়মটা হলো, model জড়িত হলে policy, সাধারণ ক্ষমতা হলে gate। তালিকার ক্ষেত্রে শুধু একটা একটা যাচাই যথেষ্ট নয়, query তেই সীমা বসাতে হয়, যাতে অন্যের data তালিকাতেই না আসে। UI তে বোতাম লুকানো নিরাপত্তা নয়। বোতাম না দেখলেও আক্রমণকারী সরাসরি request পাঠাতে পারে। Server এ যাচাই হতেই হবে, প্রতিবার। Binding শুধু খুঁজে দেয়, policy অনুমতি দেয়, এই দুটো মিলিয়ে বলো।

## [bn] FormRequest validation

FormRequest মানে validation আর অনুমতির জন্য আলাদা class। Controller এ validation লিখলে controller ভারী হয়, একই নিয়ম অন্য জায়গায় আবার লিখতে হয়। FormRequest এ authorize বলে এই user এই কাজ করতে পারবে কিনা, rules বলে কোন field কেমন হবে, আর validated দেয় শুধু যাচাই পেরোনো তথ্য। Mass assignment এর রক্ষায় validated ই অস্ত্র। Nested array র নিয়মও হয়, যেমন order এর প্রতিটা item এর qty অন্তত 1 হতে হবে। Validation ব্যর্থ হলে 422 আসে, ভুলের তালিকাসহ। মনে রাখো, validation মানে আকার ঠিক আছে, কিন্তু ব্যবসার নিয়ম, যেমন stock আছে কিনা, সেটা service স্তরের কাজ। দুটো গুলিয়ে ফেলো না।

## [en] Interview line

Form requests hold authorize and rules, and I pass only validated data into models and services.

## [bn] Event আর listener, কখন সাহায্য, কখন ক্ষতি

মানে, FormRequest এ অনুমতি আর নিয়ম, model এ শুধু validated তথ্য। Event মানে কিছু ঘটেছে বলে ঘোষণা দেওয়া, listener মানে সেই ঘোষণা শুনে কাজ করা। Order তৈরি হলে email পাঠানো, log রাখা, পরিসংখ্যান বাড়ানো, এগুলো পার্শ্ব কাজ, event দিয়ে আলাদা রাখলে মূল code পরিষ্কার থাকে। কিন্তু মূল লেনদেনের ধাপ event এ লুকিয়ে রাখলে বিপদ। টাকা কাটা বা stock কমানো event এ থাকলে, কে কখন কী করলো বোঝা কঠিন, ব্যর্থ হলে সামলানো কঠিন, test ও কঠিন। নিয়ম হলো, পার্শ্ব কাজ event এ, মূল কাজ সরাসরি আর স্পষ্টভাবে। Listener queue তে পাঠালে মূল কাজ দ্রুত হয়, কিন্তু ব্যর্থ listener এর খবর রাখতে হবে। Event এর নাম অতীত কালে রাখো, order placed, কারণ ঘটনাটা ঘটে গেছে।

## [bn] Testing, unit, feature, factory, fake

Test দুই ধরনের। Unit test ছোট একটা অংশ আলাদা করে যাচাই করে, দ্রুত চলে। Feature test পুরো request পাঠিয়ে উত্তর যাচাই করে, যেমন login ছাড়া order দেখতে গেলে 401, অন্যের order দেখতে গেলে 403। নিরাপত্তার সীমানার test অবশ্যই লিখবে। Factory মানে test এর জন্য নমুনা data বানানোর ছাঁচ, এক লাইনে 50 জন customer বানানো যায়। Fake মানে আসল service এর বদলে নকল বসানো, যেমন Mail fake দিলে আসল email যাবে না, কিন্তু যাচাই করা যাবে email পাঠানোর চেষ্টা হয়েছিল কিনা। Queue fake, storage fake, একই ধারণা। Database test এ প্রতিটা test পরিষ্কার অবস্থা থেকে শুরু হবে, নাহলে এক test আরেকটাকে নষ্ট করবে। ভালো test এর লক্ষণ, ব্যর্থ হলে বোঝা যায় কী ভেঙেছে।

## [bn] PHP 8 এর type, senior দের জানা জিনিস

PHP 8 এ type অনেক শক্তিশালী। Strict types চালু করলে ভুল ধরনের মান চুপচাপ বদলে যাবে না, error আসবে, আর সেটাই ভালো। Union type মানে মান দুটো ধরনের একটা হতে পারে। Nullable মানে মান থাকতে পারে, নাও পারে, আর সেটা স্পষ্ট করে লিখতে হয়। Enum মানে নির্দিষ্ট মানের তালিকা, status এর জন্য দারুণ, ভুল মান ঢুকতেই পারে না। Readonly property মানে একবার বসালে আর বদলানো যায় না, অপরিবর্তনীয় data র জন্য ভালো। Constructor promotion মানে constructor এই property ঘোষণা, code ছোট হয়। Match মানে switch এর নিরাপদ রূপ, সব ক্ষেত্র সামলাতে হয়, মান ফেরত দেয়। Never type মানে function কখনো স্বাভাবিকভাবে ফেরে না, হয় error ছোড়ে নয়তো বন্ধ করে। Named argument মানে নাম ধরে মান দেওয়া, পড়তে সহজ। এইগুলো ব্যবহার করলে code নিজেই নিজের নিয়ম বলে দেয়, ভুল আগেভাগে ধরা পড়ে।

## [en] Interview line

I use strict types, enums for status, readonly for immutable data, and match for exhaustive branching.

## [bn] Composer আর autoloading

মানে, strict type, enum, readonly, match দিয়ে code নিজের নিয়ম নিজে বলে। Composer হলো PHP র package সামলানোর ব্যবস্থা। Composer json হলো কেনাকাটার তালিকা, কোন package এর কোন ধরনের version চাই। Composer lock হলো হুবহু রসিদ, ঠিক কোন version বসেছে। Lock file অবশ্যই version control এ রাখবে, নাহলে তোমার machine এ এক version, production এ আরেক version, অদ্ভুত bug হবে। Require মানে production এও লাগবে, require dev মানে শুধু development এ, যেমন test এর সরঞ্জাম। Production এ install এর সময় dev package বাদ দাও, autoloader দ্রুত করার option দাও। PSR 4 মানে namespace আর folder এর মিলের নিয়ম, class এর নাম দেখেই file কোথায় বোঝা যায়, autoloader সেই নিয়মে file খুঁজে আনে। নিজে হাতে require লেখার যুগ শেষ।

## [bn] Opcache আর PHP FPM, production এ PHP কীভাবে চলে

PHP FPM হলো PHP চালানোর ব্যবস্থা, web server এর পেছনে অনেকগুলো worker process থাকে, প্রতিটা request একটা worker সামলায়। মূল ধারণা shared nothing, মানে প্রতিটা request এর পরে অবস্থা মুছে যায়, পরের request পরিষ্কার থেকে শুরু। এতে একজনের তথ্য আরেকজনের কাছে যাওয়ার ভয় কম, কিন্তু প্রতিবার সব file পড়ে বোঝার খরচ আছে। Opcache সেই খরচ কমায়। PHP file কে bytecode এ বদলে memory তে রেখে দেয়, পরের request এ আবার পড়তে হয় না। Deploy এর পরে opcache পরিষ্কার বা FPM reload করতে হয়, নাহলে পুরনো code চলতে থাকবে। Queue worker এর ক্ষেত্রেও একই, restart না দিলে পুরনো code। Octane এর সাথে তুলনা জানো। Octane এ app memory তে থেকে যায়, দ্রুত, কিন্তু অবস্থা গড়িয়ে যাওয়ার ঝুঁকি থাকে, তাই scoped binding জরুরি হয়ে ওঠে। FPM এ রান্নাঘর প্রতি order এর পরে পরিষ্কার হয়, Octane এ হয় না। এই ছবিটা মনে রাখলেই দুটোর পার্থক্য পরিষ্কার।

## [en] Interview line

PHP FPM is shared nothing per request, opcache keeps bytecode in memory, and deploys must reload FPM and restart queue workers.

## [bn] Drill গুলো মুখে মুখে

মানে, FPM প্রতি request এ পরিষ্কার, opcache bytecode memory তে, deploy এ reload আর restart। এবার drill। এক, 200 post আর loop এ author, কয়টা query। 201, ঠিক করলে with দিয়ে 2, সাথে preventLazyLoading। দুই, TenantContext Octane এ bind, singleton, নাকি scoped। Scoped, singleton এ tenant গড়িয়ে যাবে, bind এ প্রতিবার আলাদা object হয়ে বসানো মান হারাবে। তিন, job timeout 120 second, retry after 90, কী হবে। Queue ভাববে job মরেছে, আরেক worker কে দেবে, দুবার চলবে। Retry after বাড়াও, job idempotent করো। চার, request এর সব তথ্য দিয়ে user তৈরি, guarded খালি, আক্রমণকারী is admin পাঠালো। Fillable তালিকা, validated তথ্য, test, এই তিন ধাপ। পাঁচ, চলমান worker ব্যবহার করছে এমন কলামের নাম বদল, downtime ছাড়া। Expand contract, নতুন কলাম, data ভরা, দুটোতে লেখা, পরের release এ পুরনো ফেলা। ছয়, binding আছে কিন্তু policy নেই, অন্যের order। 200, data ফাঁস। Policy থাকলে 403, অথবা অস্তিত্ব লুকাতে 404। সাত, প্রতি ব্যবহারকারীর dashboard একই cache key তে। প্রথম জনের data সবাই পাবে, key তে user আর tenant যোগ করো। আট, 1000000 row এর মাসিক revenue। Query builder aggregate, এক query, model বানানোর খরচ নেই।

## [bn] Eloquent এর জরুরি জিনিস, cast, scope, observer

Model এর ভিতরের জিনিসগুলো জানো। Cast মানে database এর মান PHP তে আসার সময় ধরন বদলে দেওয়া, যেমন তারিখকে Carbon object, JSON কে array, status কে enum। এতে code এ বারবার বদলাতে হয় না। Accessor আর mutator মানে পড়া আর লেখার সময় মান সাজানো, যেমন নামের প্রথম অক্ষর বড় করা। তবে লুকানো জাদু বেশি হলে code বোঝা কঠিন হয়, পরিমিত ব্যবহার করো। Scope মানে বারবার ব্যবহার হওয়া query শর্তের নাম দেওয়া, যেমন শুধু সক্রিয়, শুধু এই branch এর। Global scope সাবধানে, কারণ সব query তে চুপচাপ শর্ত বসে যায়, ভুলে গেলে অদ্ভুত ফল আসে। Observer মানে model এর ঘটনায় প্রতিক্রিয়া, তৈরি হলে, বদলালে, মুছলে। Audit log এর জন্য ভালো, কিন্তু মূল ব্যবসার কাজ observer এ লুকালে প্রবাহ বোঝা কঠিন হয়, event এর ক্ষেত্রে যেমন বলেছি। Soft delete model এ deleted at থাকে, সাধারণ query মোছা গুলো আনে না, দরকার হলে withTrashed দিয়ে আনা যায়।

## [bn] Relationship loading এ শর্ত আর সংখ্যা

Eager loading এ শর্ত দেওয়া যায়, যেমন শুধু paid order গুলো customer এর সাথে আনো। WithCount দিয়ে সংখ্যা, withSum দিয়ে যোগফল, পুরো data না টেনেই। Relationship এর অস্তিত্ব দিয়ে ছাঁকতে whereHas, না থাকা দিয়ে ছাঁকতে whereDoesntHave। এগুলো ভিতরে EXISTS query বানায়, duplicate বানায় না। বড় তালিকায় pagination ব্যবহার করো, সব row একবারে টেনো না। Chunk দিয়ে বড় data ভাগে ভাগে প্রক্রিয়া করো, memory স্থির থাকে। Cursor দিয়ে আরও হালকাভাবে একটা একটা করে এগোনো যায়। কোনটা কখন, data র আকার দেখে ঠিক করো।

## [en] Interview line

I eager load with constraints, use withCount and withSum for aggregates, and chunk large datasets so memory stays flat.

## [bn] Laravel এ transaction আর deadlock retry

মানে, শর্তসহ eager load, সংখ্যা আর যোগফল আলাদা করে, বড় data chunk এ। টাকার কাজে database transaction ব্যবহার করো, সব ধাপ একসাথে সফল বা সব বাতিল। Transaction এর ভিতরে বাইরের API ডেকো না, তালা ধরে অপেক্ষা হবে। Job পাঠাতে হলে afterCommit। Deadlock হলে transaction আবার চেষ্টা করার ব্যবস্থা রাখো, Laravel এ retry সংখ্যা দেওয়া যায়। Row তালা লাগাতে lockForUpdate, পড়ার জন্য shared lock। Stock কমানোর ক্ষেত্রে atomic update ই সবচেয়ে পরিষ্কার, SQL এ যেমন শিখেছো। Transaction ছোট রাখো, ভিতরে শুধু database এর কাজ।

## [bn] Authentication, Sanctum আর token এর ধারণা

Login এর দুটো জগৎ জানো। Web এ session আর cookie, সাথে CSRF সুরক্ষা, কারণ browser নিজে cookie পাঠায়। API তে token, যেমন Sanctum এর personal access token, প্রতিটা request এ header এ পাঠানো হয়। Token database এ hash করে রাখা হয়, আসল token শুধু একবার দেখানো হয়। Token এর ক্ষমতা সীমিত রাখা যায়, মেয়াদ দেওয়া যায়, বাতিল করা যায়। Password hash করে রাখো, কখনো সরাসরি নয়, নিজে hash বানানোর চেষ্টা কোরো না। Login এ বেশি চেষ্টা আটকাতে throttle ব্যবহার করো, যাতে আক্রমণকারী বারবার চেষ্টা করতে না পারে। 401 আর 403 এর পার্থক্য আবার মনে করো, login নেই বনাম অনুমতি নেই।

## [bn] নিরাপত্তার বাকি তালিকা

CSRF মানে অন্য site থেকে তোমার login ব্যবহার করে request পাঠানো, token দিয়ে আটকানো হয়, 419 এলে এটাই সন্দেহ করো। XSS মানে ব্যবহারকারীর লেখা page এ code হিসেবে চলা, Blade নিজে escape করে, কাঁচা HTML ছাপতে হলে খুব সাবধানে। SQL injection আটকাতে binding, raw query তেও। File upload এ ধরন আর আকার যাচাই করো, ফাইলের নাম নিজে বানাও, public folder এ সরাসরি রেখো না যাতে code চালানো যায়। Env file web থেকে পাওয়া যাবে না, debug mode production এ বন্ধ, নাহলে ভুলের পৃষ্ঠায় গোপন তথ্য ফাঁস হবে। এই তালিকা মুখে বলতে পারলে নিরাপত্তা প্রশ্নে আটকাবে না।

## [en] Interview line

I rely on framework protections for CSRF and XSS, use bindings against SQL injection, validate uploads, and keep debug off in production.

## [bn] Queue র গভীরে, failed job, batch, unique job

মানে, framework এর সুরক্ষা ব্যবহার করি, binding দিয়ে injection আটকাই, production এ debug বন্ধ। Failed job এর তালিকা দেখো, কারণসহ, ঠিক করে আবার চালাও। Job batch মানে অনেক job একসাথে, সব শেষ হলে পরের কাজ। Job chain মানে একটার পর একটা ক্রমে। Unique job মানে একই job একসাথে দুটো চলবে না, তালা দিয়ে আটকানো। Queue আলাদা করো গুরুত্ব অনুযায়ী, জরুরি কাজের queue আগে, ভারী report এর queue পরে, যাতে report এর ভিড়ে password reset এর email আটকে না যায়। Worker সংখ্যা কাজের ধরন অনুযায়ী ঠিক করো। Horizon দিয়ে queue এর গতি, অপেক্ষা, ব্যর্থতা দেখো। Job এর ভিতরে শুধু id পাঠাও, পুরো model পাঠালে পুরনো data নিয়ে কাজ হতে পারে, worker চালানোর সময় নতুন করে পড়ে নাও।

## [bn] Cache এর গভীরে, lock আর tag

Cache lock মানে একই হিসাব একসাথে একজনই করবে, বাকিরা অপেক্ষা করবে বা পুরনো মান পাবে, stampede আটকানোর উপায়। Cache tag মানে দল বেঁধে cache ফেলা, যেমন একটা product বদলালে তার সব cache একসাথে ফেলো, তবে সব driver tag সমর্থন করে না, Redis করে। কোন data cache করবে সিদ্ধান্তটা ভাবো। বারবার পড়া হয়, হিসাব দামি, কিছুক্ষণ পুরনো চলতে পারে, এমন data cache এর জন্য ভালো। টাকার বর্তমান অবস্থা cache থেকে দেখালে ভুল সিদ্ধান্ত হতে পারে, সাবধানে। Cache ব্যর্থ হলে system যেন database থেকে চলতে পারে, cache হলো গতি, নির্ভরতা নয়।

## [bn] File storage, mail, notification

File রাখো storage ব্যবস্থায়, local disk, অথবা S3 এর মতো object storage। Code এ disk এর নাম বদলালেই জায়গা বদলে যাবে, পথ হাতে লিখে গুঁজে দিও না। Private file সরাসরি link দিয়ে দিও না, অনুমতি যাচাই করে অস্থায়ী link দাও। Mail পাঠানো queue তে দাও, request আটকাবে না। Notification মানে একই খবর অনেক মাধ্যমে, email, database, SMS, যেখানে যেটা দরকার। Test এ mail fake আর notification fake দিয়ে যাচাই করো পাঠানো হয়েছে কিনা, আসলে না পাঠিয়েই।

## [bn] Artisan, config, env এর শৃঙ্খলা

Artisan হলো Laravel এর command line সরঞ্জাম, migration, queue, cache, সব এখান থেকে। Config file এ সেটিং থাকে, env file এ পরিবেশ অনুযায়ী গোপন মান। Code এ সরাসরি env পড়ো না, config দিয়ে পড়ো, কারণ config cache হলে env পড়া বন্ধ হয়ে যায়, অদ্ভুত bug হয়। Production এ config cache, route cache, view cache চালু রাখো গতির জন্য, deploy এর সময় নতুন করে বানাও। Scheduled task মানে নির্দিষ্ট সময়ে চলা কাজ, একটাই scheduler চালু রাখো, নাহলে একই কাজ দুবার চলবে। এই শৃঙ্খলাগুলো ছোট মনে হলেও production এ এগুলোই বাঁচায়।

## [en] Interview line

I read settings through config, never env directly in code, and I cache config and routes on deploy.

## [bn] Performance যাচাই এর তালিকা

মানে, config দিয়ে সেটিং পড়ি, deploy এ cache বানাই। Page ধীর হলে ক্রম ধরে দেখো। Query সংখ্যা কত, N plus 1 আছে কিনা। সবচেয়ে ধীর query কোনটা, index আছে কিনা। Cache করা যায় এমন হিসাব বারবার হচ্ছে কিনা। Queue তে পাঠানো যায় এমন কাজ request এ আটকে আছে কিনা। বাইরের API র উত্তরের অপেক্ষা কতক্ষণ। ছবি আর file এর আকার। Development এ query log আর profiling সরঞ্জাম দিয়ে মাপো, আন্দাজে বদল কোরো না। একটা বদল করে আবার মাপো, SQL এর EXPLAIN পদ্ধতির মতোই।

## [bn] Deploy এর যাচাই তালিকা

Deploy মানে নতুন code production এ তোলা। ক্রমটা বলো। Code টানো, Composer install production mode এ, migration চালাও expand contract মেনে, config আর route cache নতুন করো, FPM reload করো যাতে opcache পুরনো code না ধরে, queue worker restart করো, তারপর মূল পথগুলো যাচাই করো, login, order, payment এর মতো। ব্যর্থ হলে ফেরার পথ আগে থেকে জানা থাকবে। Database migration ফেরানো কঠিন, তাই সামনের দিকে ঠিক করা migration ই সাধারণত নিরাপদ। Deploy এর সময়টায় পুরনো আর নতুন code একসাথে চলতে পারে, এই সত্যটা সব সিদ্ধান্তে মনে রাখো।


## [bn] Hostile follow up শুরু

এবার চাপের প্রশ্ন। প্রশ্ন English এ, উত্তর English এ, তারপর বাংলায় কারণ।

## [en] Interviewer asks. The page takes eight seconds. Your code looks clean. Where do you look first?

## [en] You say. I check the query log for N plus one, then slow queries and missing indexes, then cache and queue candidates. Clean code can still run two hundred queries.

## [bn] কেন এই উত্তর

পরিষ্কার code মানেই দ্রুত নয়। Query log থেকে শুরু করা মানে প্রমাণ দিয়ে এগোনো। N plus 1, index, cache, queue, এই ক্রমটা মুখে বলতে পারলেই পদ্ধতি আছে বোঝা যায়।

## [en] Interviewer asks. A user became admin by sending one extra field. Explain yourself.

## [en] You say. That is mass assignment. I will use a fillable allow list, pass only validated data, and add a test proving extra fields are ignored.

## [bn] কেন এই উত্তর

নাম ধরে বলো, mass assignment। তিন স্তরের রক্ষা আর test। দায় স্বীকার করে ঠিক করার ধাপ বললে interviewer আস্থা পায়।

## [en] Interviewer asks. Your job charged a customer twice after a deploy. Why?

## [en] You say. Jobs run at least once, and retry after was probably shorter than the timeout, or the job was not idempotent. I will fix both and guard the charge with a unique key.

## [bn] কেন এই উত্তর

অন্তত একবার চলার সত্যটা জানলেই এই উত্তর আসে। Retry after আর timeout এর সম্পর্ক, idempotency, unique key, তিনটেই বলো।

## [en] Interviewer asks. Binding found the order, so showing it is fine, right?

## [en] You say. No. Binding only finds the record. Without a policy check, any logged in user can read another user order by changing the id. That is an IDOR vulnerability.

## [bn] কেন এই উত্তর

Binding বনাম authorization, এই পার্থক্যটাই পরীক্ষা। IDOR নামটা বললে বোঝা যায় তুমি নিরাপত্তার ভাষা জানো।

## [en] Interviewer asks. Why not make everything a singleton? Faster, yes?

## [en] You say. Singleton is fine for stateless services. With per user or per tenant state, it leaks between requests in Octane and queue workers. That state belongs in scoped bindings.

## [bn] কেন এই উত্তর

গতির যুক্তিতে ফাঁদে পা দিও না। অবস্থা গড়িয়ে যাওয়াই আসল ঝুঁকি। Stateless হলে singleton ঠিক, এই ভারসাম্যটা বলো।

## [en] Interviewer asks. Rename a column tonight. One migration, done. Why are you complicating it?

## [en] You say. Because old code, new code, and queue workers run together during deploy. Expand and contract keeps both working. One step rename breaks whichever side deploys second.

## [bn] কেন এই উত্তর

Deploy এর সময় দুই সংস্করণ একসাথে চলে, এই বাস্তবতাটাই মূল। Worker এর কথাটা যোগ করলে উত্তর পূর্ণ হয়।

## [en] Interviewer asks. Cache made it fast, but users see another user dashboard. Your move?

## [en] You say. The cache key is missing user and tenant. I will fix the key, invalidate the poisoned entries, and add a test with two users.

## [bn] কেন এই উত্তর

এটা শুধু bug না, তথ্য ফাঁস। Key ঠিক করা, পুরনো ভুল entry ফেলা, দুই user দিয়ে test, তিনটেই লাগবে।

## [en] Interviewer asks. Events everywhere, listeners everywhere. The order flow is impossible to follow. Defend your design.

## [en] You say. I would not defend that. Core transaction steps stay explicit in the service. Events are only for side effects like email and logging.

## [bn] কেন এই উত্তর

মূল কাজ স্পষ্ট, পার্শ্ব কাজ event এ। নিজের পুরনো নকশার ভুল স্বীকার করে নিয়মটা বলা senior আচরণ।

## [bn] শেষ কথা, recap আর অনুশীলন

শেষে ছবিটা আবার দেখো। Request দরজা দিয়ে ঢুকে middleware, router, controller হয়ে ফেরে, error code বলে দেয় কোথায় আটকেছে। Container object বানায়, bind নতুন, singleton একটা, scoped প্রতি request এ একটা। Provider এ register মজুত, boot শুরু। Binding খুঁজে দেয়, policy অনুমতি দেয়। Eloquent এ N plus 1 ধরো eager loading দিয়ে। Fillable আর validated দিয়ে mass assignment আটকাও। Migration expand contract এ। Job অন্তত একবার চলে, তাই idempotent, retry after timeout এর চেয়ে বড়। Cache key তে user আর tenant, stampede তে তালা। FormRequest এ validation, event শুধু পার্শ্ব কাজে। PHP 8 এর type, Composer lock, FPM shared nothing, opcache memory তে। অনুশীলন হিসেবে 8 টা drill না দেখে বলো, প্রতিটা interview line জোরে বলো, hostile উত্তরগুলো মুখস্থ না করে যুক্তিসহ বলো। তাহলেই Laravel interview তে তুমি শুধু feature এর নাম বলবে না, system টা কীভাবে চলে সেটা বুঝিয়ে দেবে।
