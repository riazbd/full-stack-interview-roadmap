# API Auth and Security Interview Course

## [bn] প্রথম এক মিনিটের রোডম্যাপ

আসসালামু আলাইকুম। আজ API, authentication, আর security একটানা শুনব। প্রথমে REST চুক্তি। Resource, method, status code, error এর আকার, pagination, versioning। তারপর reliability। Retry তে টাকা দুবার কাটবে না, rate limit, webhook। তারপর authentication, মানে তুমি কে। Session, JWT, cookie, OAuth, API key, password। তারপর authorization, মানে তুমি কী করতে পারো। Role, attribute, আর প্রতিটা object এর অনুমতি। তারপর OWASP Top Ten দুই হাজার পঁচিশের দশটা ঝুঁকি। তারপর গভীর আক্রমণ, SQL injection, XSS, CSRF, SSRF, file upload। শেষে validation, mass assignment, secret, আর security header। একটা বাক্য মনে রাখো। API হলো চুক্তি। Authentication পরিচয় প্রমাণ করে। Authorization প্রতি request এ, প্রতি object এ যাচাই করে। আর সব input শত্রু, যাচাই না হওয়া পর্যন্ত বিশ্বাস নয়।

## [bn] REST এক, resource, method, status code

REST মানে জিনিসগুলোকে noun হিসেবে সাজানো। Orders, users, invoices হলো resource। ঠিকানা দেখেই বোঝা যাবে কী হবে। কাজগুলো HTTP verb দিয়ে। GET দিয়ে list, POST দিয়ে তৈরি, GET দিয়ে একটা, PATCH দিয়ে আংশিক বদল, DELETE দিয়ে মোছা। Sub resource হতে পারে, যেমন order এর items। Workflow action হলে sub resource POST, যেমন order cancel বা invoice approve। কিন্তু verb URL এ ঢোকাবে না। getOrders, createOrder, deleteOrder খারাপ। GET দিয়ে delete করা বিপজ্জনক। Plural noun, ছোট হাতের, hyphen ব্যবহার করো। Nesting দুই স্তরের বেশি নয়। গভীর nesting শক্ত হয়ে যায়, query filter ভালো। Stateless মানে প্রতি request নিজের দরকারি তথ্য নিয়ে আসে, যেমন auth token। Server কে আগের কথোপকথন মনে রাখতে হয় না। Session ডেটা database বা Redis এ থাকতে পারে, cookie দিয়ে খুঁজে নেওয়া হয়। Protocol stateless, session থাকতেই পারে। REST CRUD আকারের API তে ভালো। Client অনুযায়ী গভীর nested read লাগলে GraphQL ভাবা যায়। ভেতরের service এর দ্রুত call এ gRPC। সত্যিকারের action এ fake CRUD বানিও না। শুধু JSON পাঠালেই RESTful হয় না। সব POST আর verb ওয়ালা URL হলে সেটা REST নয়।

Method এর তিনটা ধর্ম মনে রাখো। Safe মানে শুধু পড়ে, অবস্থা বদলায় না। GET, HEAD, OPTIONS safe। Idempotent মানে বারবার করলেও শেষ অবস্থা একবারের মতো। GET, PUT, DELETE idempotent। DELETE দুবার করলে দ্বিতীয়বার চারশো চার আসতে পারে, তবু idempotent। কারণ অবস্থা একই, মুছে গেছে। Response code এক হতে হবে এমন নয়। Cacheable মানে response রেখে আবার ব্যবহার করা যায়, মূলত GET। POST safe ও নয়, idempotent ও নয়। POST retry মানে দুটো order, দুবার টাকা কাটা। PUT পুরো resource বদলে দেয়। Client ঠিকানা বেছে দিলে PUT তৈরি বা বদল দুটোই করতে পারে। PATCH আংশিক বদল। Status paid বসানো PATCH idempotent এর মতো। Count এক বাড়ানো PATCH idempotent নয়। তাই PATCH এ মান বসাও, operation চালিও না। Browser, proxy, CDN, retry logic এই প্রতিশ্রুতির উপর ভরসা করে। GET delete করলে crawler বা prefetcher একদিন সেটা চালিয়ে দেবে।

Status code দেখেই client সিদ্ধান্ত নেয়। Retry করবে, refresh করবে, নাকি error দেখাবে। দুশো মানে সফল, body আছে। দুশো এক মানে তৈরি হয়েছে, Location header এ নতুন ঠিকানা। দুশো দুই মানে async কাজ লাইনে গেছে, শেষ হয়নি। দুশো চার মানে সফল, body নেই, delete এ চলে। তিনশো শ্রেণি redirect। চারশো মানে খারাপ request, ভাঙা JSON। চারশো এক মানে পরিচয় নেই বা ভুল। কে তুমি, সেটাই জানা যায়নি। Client login বা token refresh করবে। চারশো তিন মানে পরিচয় আছে, অনুমতি নেই। Cashier admin report চাইলে চারশো তিন। Retry করে লাভ নেই। চারশো চার মানে পাওয়া যায়নি। অন্য tenant এর invoice এর ক্ষেত্রেও চারশো চার দেওয়া যায়, যাতে অস্তিত্বই জানা না যায়। চারশো পাঁচ method চলবে না। চারশো ছয় বা চারশো পনেরো media type ভুল। চারশো নয় conflict, যেমন SKU আগে আছে, বা ইতিমধ্যে approved। চারশো বাইশ validation ব্যর্থ, field error সহ। চারশো ঊনত্রিশ rate limit, সঙ্গে Retry After। পাঁচশো server এর অপ্রত্যাশিত ভুল। পাঁচশো দুই, তিন, চার upstream খারাপ, অনুপস্থিত, বা timeout। নিয়ম সহজ। দুই শ্রেণি সফল। চার শ্রেণি client এর ভুল, একইভাবে retry নয়। পাঁচ শ্রেণি server এর ভুল, retry চলতে পারে। দুশোর ভেতরে error লুকিও না। Validation এ পাঁচশো দিও না। পাঁচশোর body তে stack trace দিও না।

## [bn] REST দুই, error, pagination, filter, version, OpenAPI

সব error একই আকারে যাবে। একটা স্থির code, যেমন VALIDATION FAILED। Client code দেখে সিদ্ধান্ত নেবে, message এর লেখা দেখে নয়। Message বদলাতে পারে, অনুবাদ হতে পারে। Message নিরাপদ হবে। SQL, stack, file path থাকবে না। Field error থাকবে, যাতে frontend ঠিক input এর নিচে দেখাতে পারে। Request id থাকবে। User screenshot পাঠালে support ওই id দিয়ে log এ ঠিক ঘটনাটা খুঁজে পাবে। বিস্তারিত শুধু server log এ। প্রতি endpoint এ আলাদা আকার বানিও না। Web, mobile, partner সবাই এক আকার পড়বে। Exception এর message সরাসরি পাঠানো তথ্য ফাঁস, আবার user এর জন্যও অকেজো।

Pagination দুই রকম। Offset মানে চল্লিশটা বাদ দিয়ে পরের বিশটা। Page তিন, প্রতি page বিশ। Admin grid এ page number আর মোট সংখ্যা লাগে, সেখানে offset ভালো। কিন্তু গভীর page ধীর। Database কে বাদ দেওয়া row গুলোও গুনতে হয়। মাঝে নতুন row এলে page সরে যায়, duplicate বা বাদ পড়ে। Cursor মানে শেষ দেখা item এর পর থেকে বিশটা। Created at আর id ধরে index দিয়ে সরাসরি পৌঁছায়। গভীরেও দ্রুত, insert এলেও স্থির। কিন্তু page সাঁইত্রিশে লাফ দেওয়া যায় না। Feed, infinite scroll, sync, export, transaction history তে cursor। একটা বাড়তি row এনে has next বোঝা যায়। মোট count সবসময় লাগে না। কোটি row এর table এ count page query এর চেয়েও দামি হতে পারে। Limit server এ বেঁধে দাও, যেমন সর্বোচ্চ একশো। Order by তে unique tiebreaker id রাখো, নাহলে page এলোমেলো হবে। Order by না থাকলে page অনির্ধারিত।

Filter, sort, search নিরাপদে করতে হয়। Status paid, branch তিন, sort created at, search নাম। কোন field চলবে তার allowlist server এ থাকবে। Public নাম থেকে column এর mapping server ঠিক করবে। মান bound parameter হিসেবে যাবে। কিন্তু column নাম bind করা যায় না। তাই sort এর column allowlist ছাড়া SQL injection এর দরজা। Status enum যাচাই করো। সাধারণ filter আর sort এর combination এ index রাখো। অজানা parameter হয় বাতিল করো, নয়তো উপেক্ষা করো, কিন্তু নিয়ম একটাই রাখো আর document করো। সব column filter হিসেবে খুলে দিও না। সেটা unindexed query বানানোর যন্ত্র, আর schema ফাঁস। Search এ দুই পাশে percent দিয়ে LIKE চালালে সাধারণ index কাজ করে না। বড় হলে full text, trigram, বা search engine লাগবে।

Versioning এর নিয়ম। Additive বদল পুরনো client ভাঙে না। নতুন optional field, নতুন endpoint। Version বাড়ানোর দরকার নেই। Breaking বদল ভাঙে। Field মোছা, নাম বদলানো, type বদলানো, মানে বদলানো, কড়া validation। সেটা নতুন version এ যাবে। URI versioning সবচেয়ে পরিচিত, যেমন v one orders। দেখা যায়, cache করা যায়, routing সহজ। Header versioning পরিষ্কার, কিন্তু test আর cache কঠিন। Mobile app সবার ফোনে update করা যায় না। Partner integration ও না। তাই deprecation ঘোষণা করো, header দাও, ব্যবহার মাপো, তারপর সরাও। Total amount এর নাম total করতে হলে আগে total যোগ করো। পুরনোটা deprecated রেখে দাও। Version two তে সরাও। প্রতি version এ পুরো codebase কপি করো না। Logic ভাগ করো, contract এর স্তর version করো। ভেতরের একটাই client, একসঙ্গে deploy হলে দ্রুত বদলানো যায়। তবু নীরবে ভাঙা বদল নয়।

OpenAPI হলো API এর লিখিত চুক্তি, machine পড়তে পারে। Endpoint, parameter, schema, error সেখানে থাকে। সেখান থেকে docs, TypeScript type, SDK, mock server, contract test তৈরি হয়। Frontend, backend, partner আগে চুক্তিতে রাজি হয়। Backend তৈরি না হলেও mock দিয়ে কাজ এগোয়। কিন্তু spec থাকলেই নিরাপদ নয়। Runtime validation দিয়ে সেটা মানাতে হয়। Zod বা FormRequest সীমানায় যাচাই করবে। হাতে লেখা docs কেউ update করে না, একদিন মিথ্যে বলে। Generated বা tested না হলে বিশ্বাস করো না। ছোট ভেতরের API তে shared type আর test যথেষ্ট হতে পারে। Public, partner, multi client হলে OpenAPI মূল্যবান।

## [en] Interview lines for REST design

REST models nouns as resources with standard HTTP verbs and stateless requests, so the API is predictable and cacheable. True workflow actions become sub-resource POSTs.

GET is safe and cacheable, PUT and DELETE are idempotent, POST is neither, so retries of POST need idempotency keys.

Two hundred one for created, two hundred two for async, four hundred one for unauthenticated, four hundred three for unauthorized, four hundred nine for conflicts, four hundred twenty-two for validation, four hundred twenty-nine with Retry-After, never two hundred wrapping an error.

One error envelope everywhere, stable code, safe message, field errors, request id, with details logged server side, never leaked.

Offset for admin grids that need page numbers, cursor for feeds and scale because it is index fast and stable under inserts, always capped and ordered with a unique tiebreaker.

Filters and sorts go through a server allowlist with validated values and supporting indexes, never raw user input into SQL structure.

Additive changes ship without a version bump. Breaking changes go to a new URI version with a deprecation window, because clients in the wild cannot be force upgraded.

The OpenAPI contract is the agreement. Docs, types, mocks, and contract tests generate from it, and runtime validation enforces it.

## [bn] এই লাইনগুলোর মানে

মানে, noun resource, verb HTTP method, stateless request। GET safe, PUT DELETE idempotent, POST নয়। Status code ঠিকমতো, দুশোর ভেতরে error নয়। একটাই error আকার, request id সহ। Admin grid এ offset, feed এ cursor। Filter sort allowlist দিয়ে। Additive বদল version ছাড়া, breaking বদল নতুন version এ। OpenAPI চুক্তি থেকে সব তৈরি, runtime validation মানায়।

## [bn] Reliability, idempotency, rate limit, webhook, retry

Network ভাঙবেই ধরে নকশা করো। Payment server এ হয়ে গেছে, কিন্তু response পথে হারিয়ে গেছে। Client জানে না টাকা কেটেছে কিনা। তাকে retry করতেই হবে। Idempotency key এখানে বাঁচায়। Client প্রতি উদ্দেশ্যের জন্য একটা unique key বানায়। Retry তে একই key পাঠায়। Server key আর ফল সংরক্ষণ করে। একই key আবার এলে পুরনো ফল ফেরত দেয়। একই payment id। দ্বিতীয়বার টাকা কাটে না। Key user আর endpoint অনুযায়ী scoped থাকবে। কাজ চলমান থাকলে চারশো নয় বা অপেক্ষা। একই key, আলাদা body হলে চারশো বাইশ, client এর bug। Key প্রায় চব্বিশ ঘণ্টা পর মেয়াদ শেষ হতে পারে। আসল পাহারা unique constraint। দুটো retry একসঙ্গে এলে একজন insert জিতবে, অন্যজন ফল পড়বে। আগে দেখে পরে insert করলে race হয়। Payment, order, refund, ফেরানো যায় না এমন POST এ key লাগবে। GET PUT DELETE স্বভাবতই idempotent। প্রতি retry তে নতুন key বানালে পুরো ব্যবস্থা অর্থহীন।

Rate limit মানে সীমা। Login এ সীমা না থাকলে bot লাখ লাখ password চেষ্টা করবে। Token bucket সবচেয়ে পরিচিত। নির্দিষ্ট হারে token জমে। Request এলে একটা token খরচ হয়। Burst চলবে bucket এর মাপ পর্যন্ত, গড় হার বাঁধা। Fixed window সহজ, কিন্তু সীমানায় দ্বিগুণ burst হতে পারে। Sliding window মসৃণ, খরচ বেশি। Leaky bucket output মসৃণ করে, দেরি বাড়ায়। হিসাব Redis এ রাখো। Atomic increment আর expiry, বা token bucket script। প্রতি server এর memory তে রাখলে সীমা server সংখ্যা দিয়ে গুণ হয়ে যায়। Deploy এ reset হয়ে যায়। Key হবে user id বা API key আগে, তারপর IP। শুধু IP হলে একই office বা NAT এর সবাই শাস্তি পায়। উত্তর চারশো ঊনত্রিশ, Retry After, আর rate limit header। Login কড়া, account আর IP দুটোতেই। Read উদার। Export এর মতো দামি কাজ কড়া। Gateway তে সাধারণ সীমা, app এ tenant quota। Rate limit authorization নয়। দামি query ঠিক করার বিকল্পও নয়।

Webhook মানে অন্য system এসে খবর দিয়ে যায়। Payment succeeded। Polling অপচয়, webhook push করে। কিন্তু ঠিকানাটা public। যে কেউ ভুয়া payment হয়েছে পাঠাতে পারে। তাই signature যাচাই লাগবেই। Sender secret দিয়ে raw body আর timestamp এর HMAC signature বানায়। Receiver raw body দিয়েই যাচাই করে, constant time compare দিয়ে। JSON parse করে আবার string বানালে byte বদলে যায়, signature মেলে না। তখন developer যাচাই বন্ধ করে দেয়, সেটাই বিপদ। Timestamp পুরনো হলে বাতিল, যেমন পাঁচ minute এর বেশি। এটা replay ঠেকায়। Event id দিয়ে dedupe করো, কারণ delivery at least once। একই event দুবার আসবেই ধরে নাও। Schema যাচাই করো। টাকার ব্যাপার হলে payload এর amount বিশ্বাস না করে provider থেকে আবার যাচাই করো। দ্রুত দুশো শ্রেণির ack দাও। ভারী কাজ queue তে পাঠাও। Synchronous process করে timeout হলে sender retry ঝড় তুলবে। Sender নিজে exponential backoff আর jitter দিয়ে retry করবে, ঘণ্টা বা দিন ধরে। শেষে dead letter আর alert। Invoice paid করার webhook duplicate এলে dedupe এর জন্য দুবার credit হবে না।

Retry আর timeout এর শৃঙ্খলা। প্রতিটা বাইরের call এ timeout। Timeout না থাকলে ঝুলে থাকা call জমে thread আর connection শেষ হয়ে যায়। নিজের caller এর timeout এর চেয়ে ছোট timeout রাখো। Retry শুধু idempotent কাজে, বা idempotency key ওয়ালা POST এ। Network বা পাঁচ শ্রেণির error এ retry চলবে। চার শ্রেণির validation বা auth error এ নয়। অপেক্ষা বাড়াও, এক second, দুই, চার। সঙ্গে jitter, মানে এলোমেলো ছড়ানো, যাতে সব client একসঙ্গে ফিরে না আসে। সর্বোচ্চ চেষ্টা আর মোট deadline বাঁধো। Circuit breaker মানে বারবার ব্যর্থ হলে কিছুক্ষণ call বন্ধ, দ্রুত ব্যর্থ হও, তারপর একটা probe পাঠিয়ে দেখো। SMS provider ধীর হলে timeout আর breaker order কে বাঁচায়। SMS queue তে পরে যাবে, checkout আটকাবে না। DB transaction এর ভেতরে retry করো না। Lock ধরে network এর অপেক্ষা করা বিপদ।

## [bn] Authentication এক, session, JWT, refresh, cookie

Authentication মানে তুমি কে। Session এ server একটা random session id বানায়। ডেটা server এ থাকে, database বা Redis এ। Browser এ শুধু id cookie তে থাকে। Logout বা ban সঙ্গে সঙ্গে কাজ করে, server record মুছলেই শেষ। JWT হলো signed token। Header, payload, signature। Payload এ user id, expiry, role থাকে। Server signature যাচাই করে, database লাগে না। কিন্তু signed মানে encrypted নয়। Payload যে কেউ পড়তে পারে। গোপন তথ্য payload এ রাখবে না। JWT মেয়াদ শেষ না হলে বাতিল করা কঠিন। চুরি হওয়া token বা banned user মেয়াদ পর্যন্ত ঢুকতে পারে। Denylist বানালে আবার state ফিরে আসে। তাই senior নকশা দুটোর একটা। হয় ছোট মেয়াদের access token, পাঁচ থেকে ষাট minute, সাধারণত পনেরো। সঙ্গে rotating refresh token, server এ বাতিলযোগ্য। অথবা web monolith এ plain session, সহজ, কম যন্ত্রাংশ। Laravel Sanctum এই ভাগটাই করে। SPA তে cookie session, mobile এ token। Staff account বন্ধ করলে session এ সঙ্গে সঙ্গে শেষ। সাত দিনের JWT হলে হতো না। JWT আধুনিক মানেই নিরাপদ নয়। localStorage এ JWT রাখলে XSS চুরি করে। Signature যাচাই করে expiry, audience, issuer না দেখলে অর্ধেক যাচাই। নিজে crypto বানিও না, পরীক্ষিত library ব্যবহার করো।

Refresh token rotation বুঝো। Access ছোট, refresh লম্বা, শুধু নতুন access আনার জন্য। প্রতিবার refresh ব্যবহারে নতুন refresh আসে, পুরনোটা বাতিল। পুরনোটা আবার এলে বুঝতে হবে চুরি হয়েছে। তখন পুরো token family বাতিল। সবাইকে আবার login। চোরের কপিও মরে যায়। Refresh token server এ hashed রাখো, password এর মতো। Web এ HttpOnly cookie, mobile এ secure storage। Device বা session এর সঙ্গে বাঁধতে পারলে ভালো। Rotation হলেও absolute সর্বোচ্চ মেয়াদ থাকবে। Refresh কখনো শেষ না হলে সেটা স্থায়ী password। Web app এ refresh JSON এ দিয়ে localStorage এ রাখানো ভুল। Public client, মানে SPA আর mobile এ rotation জরুরি। Confidential server client হলে client credentials চলতে পারে।

Cookie flag তিনটা, তিন আক্রমণ ঠেকায়। HttpOnly হলে JavaScript cookie পড়তে পারে না। XSS session চুরি করতে পারে না। Secure হলে শুধু HTTPS এ যায়। SameSite ঠিক করে cross site request এ cookie যাবে কিনা। Strict হলে কখনো cross site নয়। Lax হলে top level GET navigation এ যায়, আধুনিক default। None হলে সবসময় যায়, Secure লাগবেই, শুধু সত্যিকারের cross site embedding এ। Path, Domain, Max Age ও ঠিক রাখো। Domain সংকীর্ণ রাখো। Host prefix Secure আর Path বাধ্য করে। SameSite CSRF অনেকটা কমায়। তবু sensitive কাজে CSRF token দ্বিতীয় স্তর। Comment widget এ XSS থাকলেও HttpOnly session পড়া যাবে না। কিন্তু HttpOnly XSS থামায় না। Injected JavaScript page খোলা থাকা অবস্থায় user এর নামে কাজ করতে পারে। XSS ও সারাতে হবে।

## [bn] Authentication দুই, OAuth, API key, password

OAuth, OIDC, PKCE গুলিয়ে ফেলো না। OAuth delegated authorization। মানে app কে সীমিত অনুমতি দেওয়া, যেমন Google Drive এ ঢোকা, password না দিয়ে। OIDC তার উপর পরিচয়। id token প্রমাণ করে কে login করেছে। Login with Google হলো OIDC। PKCE public client এর বাড়তি তালা। SPA আর mobile client secret লুকাতে পারে না। Flow টা শোনো। App random code verifier বানায়, তার hash হলো code challenge। User কে provider এর কাছে পাঠায়, client id, redirect uri, scope, state, challenge সহ। User provider এই login আর consent দেয়। Password শুধু provider দেখে। Provider code আর state নিয়ে ফিরে আসে। App state যাচাই করে, এটা CSRF পাহারা। তারপর code আর verifier দিয়ে token নেয়। Access token API ডাকার জন্য। id token পরিচয়ের জন্য। Refresh token নতুন access আনার জন্য। id token এর signature, issuer, audience, expiry, nonce যাচাই করো। তারপর নিজের session বা JWT বানাও। Google token তোমার app session নয়। Redirect uri exact allowlist। খোলা redirect বিপদ। State না থাকা বিপদ। Access token কে পরিচয়ের প্রমাণ হিসেবে ব্যবহার করো না, provider যাচাই ছাড়া। Machine to machine হলে client credentials, user নেই। TV বা CLI তে device flow। Implicit আর password grant পুরনো, এড়াও। User এর Google password নিজে কখনো নেবে না।

API key machine এর পরিচয়পত্র, মানুষের login নয়। Partner server এর জন্য। লম্বা random secret, header এ যাবে। একবারই দেখাও। Database এ hash রাখো। Key এর entropy বেশি বলে SHA দুশো ছাপ্পান্ন hash যথেষ্ট, ধীর hash লাগে না। তবু hash রাখো, database ফাঁস হলে key ব্যবহারযোগ্য হবে না। Prefix রাখো চেনার জন্য, শেষ চার অক্ষর দেখাও। Scope বেঁধে দাও, যেমন শুধু orders পড়া। প্রতি key rate limit আর quota। মেয়াদ আর rotation, overlap সময় সহ। সঙ্গে সঙ্গে বাতিল করা যাবে। Last used audit রাখো। URL এ key নয়, log এ ফাঁস হয়। Frontend বা mobile code এ key নয়, বের করে নেওয়া যায়। সেখানে user auth লাগবে। সবার জন্য এক global key নয়। ফাঁস হলে ওই একটা বাতিল করলেই হবে, বাকি partner চলবে। Plaintext সংরক্ষণ ফাঁদ।

Password hashing সবচেয়ে জরুরি অভ্যাস। Argon2id পছন্দের, bcrypt ও চলবে। দুটোই ধীর, salt ওয়ালা, খরচ বাড়ানো যায়। Salt প্রতি password এর জন্য আলাদা random মান, hash এর সঙ্গে থাকে। Rainbow table ঠেকায়। ধীর মানে প্রতি অনুমানে সময় লাগে, brute force ধীর হয়। MD5 বা SHA দুশো ছাপ্পান্ন দ্রুত, তাই password এর জন্য খারাপ। Encryption উল্টানো যায়, password এ নয়। Plaintext কখনো নয়। Library constant time compare করে। Parameter বাড়ালে login এর সময় rehash করো। Login এ generic error দাও, email বা password ভুল। কোনটা ভুল বলো না। Rate limit, progressive delay, lockout, account আর IP দুটোতেই। Breached password যাচাই করো, ফাঁস হওয়া তালিকায় আছে কিনা। Sensitive account এ MFA, TOTP, WebAuthn, passkey। Reset token একবার ব্যবহার, মেয়াদসহ, hashed। Reset বা password বদলের পর পুরনো session বাতিল। User কে তার password email করলে প্রমাণ হয় plaintext রাখা আছে। Global pepper একমাত্র সুরক্ষা নয়।

## [en] Interview lines for reliability and authentication

The client sends a unique idempotency key per intended operation. The server stores key and result under a unique constraint so retries return the original outcome instead of duplicating it.

Token bucket in Redis keyed by user or API key, stricter on auth and expensive endpoints, returning four hundred twenty-nine with Retry-After.

Verify the HMAC signature on the raw body, reject stale timestamps, dedupe by event id, ack fast and process in a queue. Delivery is at least once, so handlers must be idempotent.

Timeouts on everything, retries only when idempotent with exponential backoff and jitter, and a circuit breaker to fail fast during outages.

Sessions give instant revocation with server state. JWTs give stateless verification but cannot be revoked before expiry, so I use short access tokens with revocable rotating refresh, or sessions for web monoliths.

Refresh tokens rotate on every use and are stored hashed. Replaying an old one revokes the whole family because reuse means theft.

Auth cookies are HttpOnly against XSS theft, Secure for HTTPS only, and SameSite Lax or Strict against CSRF, with CSRF tokens as a second layer.

OAuth delegates API access, OIDC adds verified identity via id token, and PKCE protects the authorization code flow for clients that cannot keep a secret.

API keys are high entropy, shown once, stored hashed, scoped, rate limited, and rotatable, and never shipped in client code.

Argon2id or bcrypt with per password salt and tuned cost, generic login errors, rate limiting, MFA, and single use hashed reset tokens.

## [bn] এই লাইনগুলোর মানে

মানে, প্রতি কাজে এক key, retry তে পুরনো ফল। Redis এ token bucket, auth এ কড়া। Webhook raw body তে signature, পুরনো timestamp বাতিল, dedupe, দ্রুত ack। সব call এ timeout, idempotent হলেই retry। Session সঙ্গে সঙ্গে বাতিল, JWT মেয়াদ পর্যন্ত। Refresh rotate হয়, পুরনোটা ফিরলে family বাতিল। Cookie তে HttpOnly, Secure, SameSite। OAuth access, OIDC পরিচয়, PKCE তালা। API key hashed, scoped, বদলানো যায়। Password এ Argon2id, salt, MFA, নিরাপদ reset।

## [bn] Authorization, RBAC, ABAC, IDOR, multi tenancy

Authorization মানে তুমি কী করতে পারো। পরিচয় ঠিক থাকলেও প্রতিটা record এ অনুমতি যাচাই করতে হয়। RBAC মানে role অনুযায়ী ক্ষমতা। Admin, manager, cashier। ABAC মানে attribute বা context অনুযায়ী সীমা। নিজের branch এর মধ্যেই approve। নির্দিষ্ট টাকার উপরে approve নয়। সময়, মালিকানা, এসব attribute। Object level authorization মানে নির্দিষ্ট record টা ধরার সময় যাচাই। শুধু endpoint এ role দেখলেই হয় না। IDOR হলো URL এ id বদলে অন্যের invoice দেখা। এক হাজার এক থেকে এক হাজার দুই। Server মালিকানা যাচাই না করলেই এটা হয়। Broken access control OWASP এর এক নম্বর। সমাধান scoped query। Invoice খুঁজবে id আর tenant id দুটো দিয়েই। Tenant আসবে token থেকে, request body থেকে কখনো নয়। না পেলে চারশো চার, অস্তিত্ব জানানো নয়। Policy layer এ নিয়ম রাখো, Laravel Policy বা Node policy function। তাহলে সব জায়গায় এক নিয়ম, test করা যায়। Default deny। নতুন endpoint বন্ধ থেকে শুরু। শুধু RBAC হলে ERP তে role বিস্ফোরণ হয়। Manager branch A, manager branch B আলাদা role বানাতে হয়। Role আর branch attribute মেলাও। Button লুকানো authorization নয়। List page এ যাচাই করে export, delete, API, GraphQL field এ ভুলে গেলে ফাঁক থাকে। Negative test লেখো। User B, user A এর id দিয়ে চেষ্টা করবে, বাতিল হবে।

Multi tenancy মানে এক system এ অনেক কোম্পানি। একজনের ডেটা আরেকজন দেখলে সেটা সবচেয়ে বড় ফাঁস। Tenant পরিচয় token বা subdomain থেকে server এ ঠিক হবে। Client এর পাঠানো tenant id বিশ্বাস নয়। প্রতিটা query তে tenant scope। Cache key তে tenant prefix। File path এ tenant। Queue job এ tenant context, আবার যাচাই। Search index এ tenant filter। Aggregate report এও scope, কারণ মোট সংখ্যাও ফাঁস করে। Global scope বা Postgres row level security দ্বিতীয় দেয়াল। Composite index tenant id দিয়ে শুরু। Cross tenant negative test প্রতি resource এ। Admin বা support এর cross tenant প্রবেশ স্পষ্ট, logged, সময় বাঁধা। অনেক ছোট tenant হলে shared schema আর tenant id। Isolation বা compliance কড়া হলে, tenant কম হলে, schema বা database প্রতি tenant। Export job scope ভুলে দুই কোম্পানির sales মিশিয়ে দিয়েছিল, এমন ঘটনা বাস্তব। RLS, scoped repository, test suite দিয়ে ঠিক হয়। Read scope করে update, delete, export ভুলে যাওয়া ফাঁদ।

## [bn] OWASP Top Ten এক, A01 থেকে A05

OWASP Top Ten দুই হাজার পঁচিশ। উত্তর সাজাও নাম, উদাহরণ, সমাধান এই ছাঁচে। A01 Broken Access Control। অন্যের record দেখা, admin endpoint ডাকা, id বদলে ডেটা বদলানো। SSRF ও এই তালিকায় এখানে ঢুকেছে। সমাধান default deny, endpoint আর object দুটোতেই policy, tenant owner scope, চারশো চার, directory listing বন্ধ, denial বাড়লে log আর alert। Frontend যাচাই যথেষ্ট নয়।

A02 Security Misconfiguration। Production এ debug mode, বিস্তারিত error, default credential, খোলা cloud storage, অপ্রয়োজনীয় port, security header নেই। আক্রমণকারী স্বয়ংক্রিয়ভাবে default খোঁজে। একটা খোলা bucket সব ফাঁস করে। সমাধান hardened config, debug বন্ধ, generic error, CSP HSTS nosniff frame header, least privilege cloud, private storage, signed URL। Config code হিসেবে review, CI তে scan। Launch এর আগে ঠিক করব বললে, checklist আর মালিক না থাকলে, হয় না। Env file বা backup web এ পাওয়া গেলে বিপদ।

A03 Software Supply Chain Failures, দুই হাজার পঁচিশে নতুন। তোমার app এর বেশিরভাগ কোড অন্যের package। Compromised update, typosquat নামের ভুয়া package, খারাপ install script, CI pipeline এ বিষ। একটা খারাপ package তোমার app এর পুরো ক্ষমতা পায়। সমাধান lockfile commit করা, CI তে dependency scan, Dependabot বা Snyk, version pin, নতুন package যোগের আগে maintainer, download, script যাচাই। Critical build এ private registry। SBOM মানে component এর তালিকা। Signed artifact। CI token least privilege। Security patch এর cadence। Dependency যত কম, ঝুঁকি তত কম। Production build এ floating latest নয়। Audit warning চিরদিন উপেক্ষা নয়।

A04 Cryptographic Failures। HTTPS ছাড়া ডেটা, দ্রুত hash এ password, code এ secret, নিজের বানানো crypto, log বা URL এ sensitive ডেটা। সমাধান পথে TLS আর HSTS, সংরক্ষণে encryption, managed key, Argon2id password এ। AES GCM বা ChaCha Poly এর মতো পরীক্ষিত algorithm, vetted library দিয়ে। Sensitive field আর backup encrypt করো। ডেটা classify করো। দরকার না হলে রেখোই না। Card number কখনো রাখবে না, payment provider token রাখবে। Password reset token plaintext রাখলে database ফাঁসে account takeover। Hashed, মেয়াদসহ, একবার ব্যবহার। Base64 encryption নয়, encoding। যে কেউ উল্টাতে পারে।

A05 Injection। Input কোড হিসেবে চালিয়ে দেওয়া। SQL injection, NoSQL, command injection, আর XSS এই দলে। Search box এ বিশেষ লেখা দিয়ে সব user বের করা যায়, যদি query string জোড়া দিয়ে বানাও। সমাধান bound parameter, prepared statement। Eloquent বা query builder binding ব্যবহার করো। Identifier এ allowlist। Output এ contextual encoding। Raw HTML এ DOMPurify। Shell এ user input দিয়ে command নয়, API বা argument array। সব input এ প্রযোজ্য। Body, query, header, cookie, file name, CSV cell। হাতে quote escape করা সমাধান নয়। WAF বাড়তি স্তর, মূল সমাধান parameterization।

## [bn] OWASP Top Ten দুই, A06 থেকে A10

A06 Insecure Design। কোড ঠিক, নকশা ভুল। দাম frontend থেকে নেওয়া। Coupon অসীম stack। Password reset এ rate limit নেই। Refund এ approval নেই। নিখুঁত কোড ভুল নকশা চালালেও আক্রমণ চলবে। সমাধান sensitive flow তে threat model। কে কীভাবে ঠকাতে পারে, কী পাবে, আগে ভাবো। ব্যবসার নিয়ম server এ। দাম database থেকে, total আবার হিসাব, limit transaction এর ভেতরে যাচাই। Abuse case test এ রাখো। Idempotency, approval workflow, audit trail নকশাতেই রাখো। Checkout total এক করে দিলে server cart আর price book দিয়ে আবার হিসাব করবে। Security শেষের checklist নয়, নকশার input।

A07 Authentication Failures। Credential stuffing, মানে ফাঁস হওয়া password জোড়া চেষ্টা করা। MFA নেই। Session id অনুমানযোগ্য। Session মেয়াদ শেষ হয় না, বাতিল হয় না। Reset দুর্বল। সমাধান Argon2id, throttle, lockout, MFA, passkey, breached password screening, cookie flag, login বা privilege বদলে session rotation, password বদলে session বাতিল, generic error, নিরাপদ reset। Session id URL এ নয়। Login এর পর session rotate না করলে fixation হয়। Authentication শুধু form নয়, পুরো ব্যবস্থা।

A08 Software and Data Integrity Failures। Update, plugin, serialized ডেটা, CI artifact যাচাই ছাড়া বিশ্বাস। আক্রমণকারী বদলে দিলে কোড চলবে। সমাধান update আর artifact এর signature checksum যাচাই। CDN script এ Subresource Integrity। Untrusted ডেটা object এ deserialize নয়। Plain JSON আর schema validation। Protected branch, reviewed merge, signed commit বা tag যেখানে সম্ভব। Webhook signature ও integrity। Import করা backup এ crafted serialized object থাকলে load এ code চলতে পারে। Schema যাচাই করা JSON সেটা বাতিল করবে। HTTP দিয়ে unsigned auto update ফাঁদ।

A09 Security Logging and Alerting Failures। আক্রমণ চলছে, কেউ জানে না। Failed login, access denial, admin action, টাকার নড়াচড়া log হয় না, alert হয় না। সমাধান structured log, request id, user, tenant, action, outcome। Sensitive বদলে audit log, কে, কী, আগের মান, পরের মান, কখন। অস্বাভাবিক কিছুতে alert। Login failure হঠাৎ বাড়া, permission denial, export এর পরিমাণ। Log অন্য জায়গায় পাঠাও, tamper resistant রাখো। Secret বা অতিরিক্ত personal ডেটা log নয়। Retention policy রাখো। রাত দুটোয় staff customer list export করলে audit আর alert সকালে প্রমাণসহ ধরবে। Debug log audit log নয়। Password token log করা ফাঁদ। আক্রমণকারী যে server দখল করেছে, log শুধু সেখানেই থাকলে সে মুছে দেবে।

A10 Mishandling of Exceptional Conditions, দুই হাজার পঁচিশে নতুন। Error হলেই অনুমতি দিয়ে দেওয়া। Partial transaction। বিস্তারিত error ফাঁস। Resource শেষ করে দেওয়া। ব্যর্থতার পর অসঙ্গত অবস্থা। আক্রমণকারী ইচ্ছে করে error ঘটায়। সমাধান fail closed। সন্দেহ হলে বন্ধ, অনুমতি নয়। বহু ধাপের টাকার কাজ transaction এ। Client এ generic error, server এ বিস্তারিত log। Timeout আর resource limit। Idempotent recovery, reconciliation। Failure path test করো, staging এ মাঝপথে database বন্ধ করে দেখো। Graceful degradation হলেও auth বাদ দেওয়া যাবে না। Permission service timeout হলে allow নয়, deny, retry, alert। Payment কেটেছে order হয়নি, transaction, idempotency, reconciliation দিয়ে ঠিক। Catch করে true ফেরত দেওয়া সবচেয়ে বিপজ্জনক অভ্যাস। Error চুপচাপ গিলে ফেলা নয়।

মনে রাখার সারি শোনো। Access, config, supply, crypto, inject, design, auth, integrity, log, except। A01 থেকে A10।

## [bn] গভীর আক্রমণ এক, SQL injection আর XSS

SQL injection এর mechanism। Email এর জায়গায় বিশেষ লেখা বসালে query র মানেই বদলে যায়, যদি string জোড়া দিয়ে query বানাও। সব user বের করা, login bypass, table মোছা, UNION দিয়ে ডেটা তোলা। সমাধান bound parameter সব জায়গায়। মান ডেটা হিসেবে যাবে, query র কাঠামো বদলাতে পারবে না। Laravel এ where binding নিজে হয়। Raw query তে binding দাও। Table, column, sort direction bind করা যায় না, allowlist লাগবে। Database user এর ক্ষমতা কম রাখো, app যেন table মুছতে না পারে। ORM ব্যবহার করলেও raw interpolation করলে রক্ষা নেই। Search, filter, import, admin tool সব জায়গায়। Quote escape করা বা WAF মূল সমাধান নয়। Parameterization ই সমাধান, WAF বাড়তি।

XSS তিন রকম। Stored, ডেটাবেসে থাকে, সব দর্শককে আক্রমণ করে। Comment, product name, supplier name। Reflected, URL এ থাকে, click করলেই চলে। DOM, client JavaScript নিজে unsafe ভাবে page এ বসায়। আক্রমণকারীর script victim এর browser এ তোমার origin এর নামে চলে। Session এর কাজ করা, ডেটা চুরি, page বদলানো, stored হলে worm এর মতো ছড়ানো। সমাধান স্তরে স্তরে। Framework escaping default, বাইপাস করো না। Raw HTML লাগলে DOMPurify। URL scheme যাচাই, javascript scheme বন্ধ। CSP safety net। HttpOnly cookie, session পড়া যাবে না। Trusted Types যেখানে চলে। Context অনুযায়ী encoding আলাদা। HTML body, attribute, JavaScript, URL এক নয়। শুধু input sanitize যথেষ্ট নয়, ডেটা পরে অন্য context এ যেতে পারে। Admin ই ঢোকায় বলে বিশ্বাস নয়। Supplier name এ script থাকলে text হিসেবে নিরাপদ, raw HTML হিসেবে বিপদ। Web, admin, email, PDF, webview সব জায়গায় render নিরাপদ হতে হবে।

## [bn] গভীর আক্রমণ দুই, CSRF, SSRF, file upload

CSRF আর CORS গুলিও না। CSRF মানে login করা browser কে ঠকিয়ে অন্য site থেকে তোমার নামে request পাঠানো। Cookie নিজে থেকেই যায়। Server ভাবে তুমিই চেয়েছ। Admin খারাপ page এ গেলে সেটা নিজে থেকে admin delete এ POST করতে পারে। CORS আলাদা। সেটা JavaScript response পড়তে পারবে কিনা ঠিক করে। CSRF পাঠানো নিয়ে, CORS পড়া নিয়ে। Simple forged form POST এ preflight হয় না, CORS CSRF থামায় না। Bearer header API তে আক্রমণকারী header বসাতে পারে না, তাই CSRF প্রায় হয় না। Cookie auth ই লক্ষ্য। সমাধান SameSite Lax বা Strict cookie। Anti CSRF token, form বা header এ গোপন token, server যাচাই করে। Laravel এ csrf, Sanctum SPA flow। Sensitive কাজে Origin বা Referer যাচাই। Password বা payout account বদলালে আবার authentication। GET কখনো অবস্থা বদলাবে না।

SSRF মানে server কে দিয়ে আক্রমণকারীর বেছে দেওয়া URL fetch করানো। Import from URL, link preview, avatar URL, webhook tester, image proxy, PDF generator প্রবেশপথ। লক্ষ্য cloud metadata ঠিকানা, এক ছয় নয় দশমিক দুই পাঁচ চার দশমিক এক ছয় নয় দশমিক দুই পাঁচ চার। সেখান থেকে cloud credential বের হতে পারে। Localhost admin, ভেতরের service, firewall এর ভেতর থেকে request যায় বলে বাধা পেরিয়ে যায়। সমাধান https only, host allowlist যেখানে সম্ভব। DNS resolve করে private, loopback, link local IP বন্ধ। Redirect এর প্রতিটা hop আবার যাচাই। Redirect সীমিত বা বন্ধ। Timeout আর response size limit। আলাদা egress, ভেতরে ঢোকার পথ নেই। Cloud metadata hardening, IMDS version two। Server credential সহ user এর URL fetch নয়। শুধু localhost লেখাটা বন্ধ করলে হবে না। আক্রমণকারী এক দুই সাত দশমিক শূন্য দশমিক শূন্য দশমিক এক, শূন্য ঠিকানা, decimal বা octal IP, DNS rebinding, redirect ব্যবহার করে। XML parser আর PDF renderer ও একই ঝুঁকি।

File upload মানে অচেনা কোড ঢোকার দরজা। Web shell চলতে পারে। SVG বা HTML দিয়ে stored XSS। Path traversal দিয়ে অন্য জায়গায় লেখা। Storage শেষ করে দেওয়া। সমাধান content inspection, magic bytes দেখে type allowlist। শুধু extension বা client এর বলা MIME বিশ্বাস নয়। Server নতুন random নাম দেবে, নিরাপদ extension। Web root এর বাইরে বা object storage এ রাখো। Signed URL দিয়ে দাও, অথবা নিরাপদ content type আর attachment disposition। Size আর count limit। Document এ virus scan। Upload করা জিনিস কখনো execute নয়। Image re encode করলে ভেতরে লুকানো payload ঝরে যায়। Avatar, invoice, attachment, import সবই। Double extension ওয়ালা shell ভুল server config এ চলতে পারে। Rename, non web storage, no execute থাকলে সেটা নিষ্ক্রিয়।

## [bn] Validation, mass assignment, secret, header

Input validation সামনের দরজা। সব input server boundary তে যাচাই, business logic এর আগে। Type, format, length, range, enum। Allowlist মানে শুধু জানা ভালোটা ঢুকবে। Blocklist মানে খারাপের তালিকা, একটা বাদ পড়বেই। Email সর্বোচ্চ দুশো চুয়ান্ন অক্ষর। Quantity এক থেকে দশ হাজার। Status draft, paid, cancelled এর একটা। Presence যাচাই। String এর জায়গায় number এলে হয় বাতিল, নয়তো ইচ্ছে করে coerce। JSON এ string এক, number এক, true আলাদা। Type confusion ফাঁদ। Nested object আর array তে cap। অজানা field হয় সরাও, নয়তো বাতিল, নিয়ম একটাই। ক্রম মনে রাখো। প্রথমে validate, তারপর authorize, তারপর business rule, শেষে DB constraint। Unique, check, foreign key শেষ দেয়াল। Quantity শূন্যের বেশি check থাকলে ফাঁক দিয়ে গেলেও আটকাবে। Error চারশো বাইশ, field message সহ। সব boundary তে। HTTP, webhook, queue message, file import, startup এ env config। Client validation শুধু UX।

Mass assignment নীরব privilege escalation। পুরো request body model এ ঢুকিয়ে দিলে কেউ is admin true পাঠিয়ে admin হয়ে যেতে পারে। Role, tenant id, balance বসিয়ে দিতে পারে। সমাধান assignable field এর allowlist। Laravel fillable, অথবা DTO schema দিয়ে জানা field বেছে নেওয়া। Identity, tenant, privilege server থেকে, auth context থেকে। Input DTO আর DB model আলাদা। Profile update এ is admin এলে allowlist ফেলে দেবে, role বদলাবে না, চেষ্টা log হবে। Guarded খালি মানে কিছুই পাহারা নেই, ফাঁদ। প্রতি create update endpoint এ এই নিয়ম।

Secret হলো চাবি। API key, database password, signing key, token। Code বা git এ নয়। Frontend bundle এ নয়। Environment বা secret manager থেকে runtime এ inject। Least privilege, প্রতি environment আলাদা। Staging secret production এর সমান নয়। Local env file gitignored। Production এ cloud secret manager বা Vault। CI secret masked আর scoped। Pre commit আর CI scanning। Bot public repo মিনিটে scan করে। Rotation এর পদ্ধতি অনুশীলন করা থাকবে। Staff চলে গেলে revoke। Access audit। ফাঁস হলে প্রথমে rotate, তারপর তদন্ত। Commit মুছলে ইতিহাস থেকে যায় না, bot আগেই তুলে নিয়েছে। Frontend এ শুধু public হওয়ার জন্য বানানো key, domain restriction সহ। NEXT PUBLIC বা VITE prefix ওয়ালা variable browser এ যায়। সেখানে secret রাখলেই ফাঁস। Log, error message, Docker layer, URL এ secret নয়। Payment key commit হলে scan alert, এক ঘণ্টার মধ্যে rotate, পুরনো revoke, ব্যবহার audit।

Transport আর header checklist। HTTPS সব জায়গায়, HSTS দিয়ে HTTPS বাধ্য করা। এক বছর max age, include subdomains। CSP script কোথা থেকে আসবে ঠিক করে, frame ancestors clickjacking ঠেকায়। X Content Type Options nosniff, MIME sniff করে upload কে script বানানো ঠেকায়। Referrer Policy URL token বা personal ডেটা অন্য site এ যাওয়া কমায়। Frame protection admin panel কে অন্য site এর frame এ বসানো ঠেকায়। Cookie flag আগেই শুনেছ। CORS exact origin। Sensitive response এ Cache Control no store, shared cache এ ব্যক্তিগত ডেটা নয়। TLS এক দশমিক দুই বা উপরে। Mixed content, মানে HTTPS page এ HTTP asset, নীরবে সব দুর্বল করে। Header একবার framework বা reverse proxy তে বসাও। Scan দিয়ে যাচাই করো। CSP report only থেকে enforce। API তেও HSTS আর nosniff। প্রতিটা header একটা নামকরা আক্রমণ ঠেকায়, খরচ প্রায় শূন্য। নাম নয়, উদ্দেশ্য বলতে পারতে হবে।

## [en] Interview lines for authorization, OWASP, attacks, and boundary

RBAC for capabilities, ABAC for contextual limits, and object level checks with tenant taken from the token on every request. UI hiding is never authorization.

Tenant comes from the token, every query and cache key is tenant scoped, row level security backs it up, and cross tenant negative tests guard it.

Deny by default and check permission on the object, with ownership from the token, never trust ids from the client.

Production config is hardened and reviewed as code, debug off, generic errors, security headers, private storage, least privilege.

Lockfiles, CI dependency scanning, reviewed additions, and least privilege CI. My supply chain is part of my attack surface.

TLS in transit, encryption at rest with managed keys, Argon2id for passwords, and never store data I do not need.

Input is always data, never code. Bound parameters for queries, contextual encoding for output, allowlists for structure.

I threat model sensitive flows and enforce business rules server side. The client proposes, the server decides.

Strong hashing, throttling, MFA, secure session lifecycle, and safe reset flows. Authentication is a system, not a login form.

Verify signatures on updates and webhooks, validate imported data against schemas, and protect the build pipeline like production.

Audit log sensitive actions with who, what, before and after, alert on anomalies, and keep logs tamper resistant and secret free.

Fail closed, transact multi step changes, leak nothing in errors, and test the failure paths. Exceptions are an attack surface.

Bound parameters everywhere so input stays data, allowlists for identifiers, least privilege database credentials as backstop.

Framework escaping by default, DOMPurify for rich HTML, URL scheme validation, CSP and HttpOnly cookies as defense in depth.

CSRF abuses automatic cookies, so I use SameSite cookies plus anti CSRF tokens and Origin checks. CORS is a separate read permission mechanism.

User supplied URLs are fetched only over https to allowlisted public hosts, with private IP ranges and redirect hops blocked. The server must not become the attacker's internal proxy.

Validate content, rename server side, store outside the web root, serve safely with limits and scanning. Uploads are untrusted code until proven otherwise.

Allowlist validation at the server boundary with types, ranges, and enums, business rules after authorization, and database constraints as the last line.

Only allowlisted fields are mass assignable. Identity, tenant, and privilege fields are set server side, never from input.

Secrets live in a manager, injected at runtime, scoped and rotatable, scanned for in CI, and a leaked secret is rotated, not just deleted.

HTTPS with HSTS, CSP, nosniff, referrer policy, and frame protection as standard headers on every response.

## [bn] এই লাইনগুলোর মানে

মানে, role ক্ষমতায়, attribute সীমায়, object ধরে যাচাই, tenant token থেকে। সব query আর cache key tenant scoped। Default deny। Config code হিসেবে review। Lockfile আর CI scan। পথে TLS, সংরক্ষণে encryption। Input ডেটা, কোড নয়। Client প্রস্তাব দেয়, server সিদ্ধান্ত নেয়। Authentication পুরো ব্যবস্থা। Signature আর schema যাচাই। Audit log আর alert। Fail closed। Bound parameter, escaping, DOMPurify, CSP। CSRF cookie র সুযোগ নেয়, CORS আলাদা। SSRF এ allowlist আর private IP বন্ধ। Upload content যাচাই, rename, web root এর বাইরে। Validation allowlist, mass assignment allowlist। Secret manager এ, ফাঁস হলে rotate। Header প্রতিটা response এ।

## [bn] Drill গুলোর সারাংশ, না দেখে বলো

প্রথম drill, invoice endpoint সাজাও। List filter আর cursor সহ GET, দুশো। Create POST, দুশো এক, idempotency key। একটা GET, দুশো বা চারশো চার। PATCH, দুশো, চারশো নয়, চারশো বাইশ। Approve POST, দুশো, চারশো তিন, চারশো নয়। Payment POST, দুশো এক, idempotent। PDF GET, signed, অল্প মেয়াদ। Partner scoped read only API key, rate limit। সব জায়গায় tenant token থেকে। দ্বিতীয় drill, double charge। POST idempotent নয়, key ছিল না। একই key retry, unique constraint এ ফল সংরক্ষণ, পুরনো payment ফেরত। Transaction আর unique payment reference পেছনে। Reconciliation job duplicate ধরে। তৃতীয় drill, vulnerability ধরো। User id সরাসরি SQL এ বসানো। SQL injection, bind করো। Auth নেই, ownership নেই, IDOR। Select star দিয়ে password hash ফাঁস, নিরাপদ field বেছে নাও। Error handling আর চারশো চার নেই। চারটেই সারাও। চতুর্থ drill, auth বাছাই। Same site web ERP তে session cookie, HttpOnly Secure SameSite, CSRF token। Mobile আর public API তে ছোট JWT, rotating refresh, reuse detection। Partner server এ scoped hashed API key বা client credentials। Google login এ OIDC code আর PKCE, id token যাচাই, নিজের session। পঞ্চম drill, এক লাইনে CSRF CORS XSS। CSRF cookie র সুযোগে ভুয়া request, SameSite আর token। CORS browser এর পড়ার অনুমতি, exact allowlist। XSS origin এ script, escaping DOMPurify CSP HttpOnly। ষষ্ঠ drill, webhook checklist ক্রমে। Raw body, HMAC constant time, timestamp, dedupe, schema, amount আবার যাচাই, idempotent transaction, দ্রুত ack, queue, audit। সপ্তম drill, OWASP rapid fire। প্রতি item দশ second। Access object, config harden, supply lock scan, crypto TLS Argon, inject bind, design threat model, auth MFA throttle, integrity signature, log audit alert, except fail closed।

## [bn] Hostile follow-up, চাপের প্রশ্নের জন্য প্রস্তুতি

এবার চাপের প্রশ্ন। Interviewer তোমার নিরাপত্তাকে আক্রমণ করবে। তুমি শান্ত থাকবে। আক্রমণের পথটা দেখাবে, তারপর প্রতিরক্ষা। প্রতিটা প্রশ্ন English এ, উত্তর English এ, তারপর বাংলায় কেন।

## [en] Hostile follow-up one

Interviewer asks. The admin button is hidden for cashiers. Nobody can click it. Why do you still check permission on the server?

You say. Because hiding a button is not authorization. A cashier can send the request directly with a tool, no button needed. The server checks role and object ownership on every request, with tenant taken from the token, and returns not found for another tenant record. The UI is convenience. The server is the boundary.

## [bn] কেন এই উত্তর

কারণ আক্রমণকারী UI ব্যবহার করে না, সরাসরি request পাঠায়। তুমি পথটা দেখালে। Tenant token থেকে কথাটা IDOR এর উত্তর।

## [en] Hostile follow-up two

Interviewer asks. JWT is stateless and modern. Sessions are old. Why would a senior ever choose sessions?

You say. Because revocation matters. With a session I delete one server record and access ends now, for logout, ban, or password change. A JWT stays valid until expiry unless I add state back. For a same site web app, sessions are simpler and safer. For mobile and APIs I use short access tokens with rotating, revocable refresh.

## [bn] কেন এই উত্তর

কারণ modern শব্দটা যুক্তি নয়। তুমি revocation দিয়ে বিচার করলে। দুটো ক্ষেত্র আলাদা করে দিলে, তাই একগুঁয়ে শোনায় না।

## [en] Hostile follow-up three

Interviewer asks. We escape quotes in the search box. SQL injection is handled. Why rewrite every query?

You say. Hand escaping misses cases, other inputs, and other contexts, and one miss dumps the table. Bound parameters make the value data by construction, never query structure. Identifiers like sort columns go through an allowlist because they cannot be bound. Escaping is a hope. Parameterization is a guarantee.

## [bn] কেন এই উত্তর

কারণ একটা miss ই যথেষ্ট। তুমি নির্মাণগত নিশ্চয়তার কথা বললে। Identifier allowlist যোগ করায় বোঝা গেল তুমি গভীরে জানো।

## [en] Hostile follow-up four

Interviewer asks. CORS is configured, so CSRF is covered. Both are cross site. Same problem, right?

You say. No, they are different axes. CSRF is a forged state changing request riding automatic cookies. CORS is browser permission for JavaScript to read a cross origin response. A simple forged form post has no preflight, so CORS never stops it. I use SameSite cookies, anti CSRF tokens, and Origin checks for CSRF.

## [bn] কেন এই উত্তর

কারণ এই গুলিয়ে ফেলাটাই পরীক্ষা। পাঠানো বনাম পড়া, এই এক লাইনে পার্থক্য পরিষ্কার। তারপর তিনটা প্রতিরক্ষা।

## [en] Hostile follow-up five

Interviewer asks. The payment timed out, so the client retries. That is correct behavior. Why did the customer get charged twice, and whose fault is it?

You say. The retry is correct, the missing idempotency is the fault. The server may have charged before the response was lost. The client must reuse the same idempotency key, and the server stores key and result under a unique constraint, so the retry returns the original payment. A unique payment reference and reconciliation job are the backstops.

## [bn] কেন এই উত্তর

কারণ তুমি client কে দোষ দিলে না। Network ব্যর্থতা স্বাভাবিক ধরে নকশা করাই senior কাজ। Unique constraint কথাটা race এর উত্তর।

## [en] Hostile follow-up six

Interviewer asks. We block the word localhost in the import URL. SSRF solved. What else could an attacker possibly do?

You say. Use the loopback IP directly, zero address forms, decimal or octal encodings, a domain that resolves to a private address, or a public URL that redirects to the metadata endpoint. So I allowlist https hosts, resolve and block private ranges, and revalidate every redirect hop, with timeouts and size limits.

## [bn] কেন এই উত্তর

কারণ blocklist এর ফাঁক তুমি নাম ধরে দেখালে। তারপর allowlist সমাধান। আক্রমণকারীর চোখে ভাবতে পারা এখানে নম্বর আনে।

## [en] Hostile follow-up seven

Interviewer asks. The frontend already validates quantity and price. Validating again on the server is duplicate work. Agree?

You say. No. Frontend validation is user experience. Anyone can bypass it and send quantity minus five or total one. The server validates type, range, and enum at the boundary, recomputes price from its own data, and database constraints are the last line. The client proposes, the server decides.

## [bn] কেন এই উত্তর

কারণ total এক উদাহরণটা টাকার ক্ষতি দেখায়। Client প্রস্তাব দেয়, server সিদ্ধান্ত নেয়, এই লাইনটা মনে গেঁথে রাখো।

## [en] Hostile follow-up eight

Interviewer asks. A secret was committed yesterday. I deleted the commit. Problem solved, yes?

You say. No. The secret was exposed the moment it was pushed, and bots scan repositories within minutes. History may still hold it. I rotate the secret first, revoke the old one, audit its usage, then clean history and add scanning so it cannot happen again. Deletion is not rotation.

## [bn] কেন এই উত্তর

কারণ ক্রমটাই এখানে পরীক্ষা। Rotate আগে, তদন্ত পরে। Deletion is not rotation, এই ছোট লাইনটা চাপের মধ্যে মনে থাকবে।

## [en] Hostile follow-up nine

Interviewer asks. Rate limiting by IP is enough. One IP, one limit. Why complicate it with accounts?

You say. Because many real users share one IP through office or carrier NAT, so IP only limits punish innocents and still let one account rotate IPs. I limit by account or API key first, with IP as a second signal, stricter on login and OTP, stored in Redis so all instances share one count.

## [bn] কেন এই উত্তর

কারণ NAT এর উদাহরণ বাস্তব। Redis কথাটা যোগ করায় বোঝা গেল scale এ কী ভাঙে তুমি জানো।

## [en] Hostile follow-up ten

Interviewer asks. Our permission service timed out and we allowed the request so users were not blocked. Availability wins. Defend your objection.

You say. Allowing on error means an attacker who can trigger timeouts gets permission. That is fail open, and it turns an outage into a breach. I fail closed, deny, retry, and alert, and I test that failure path. Availability matters, but not by granting access we could not verify.

## [bn] কেন এই উত্তর

কারণ availability এর যুক্তি শুনতে ভালো, কিন্তু নিরাপত্তায় উল্টো। Fail closed কথাটা A10 এর মূল। Test করার কথা বললে সম্পূর্ণ হয়।

## [bn] শেষ recap আর practice

শেষবার ছবিটা বলি। API চুক্তি, noun resource, verb method, ঠিক status, এক error আকার। Offset admin এ, cursor feed এ। Filter allowlist, additive বদল version ছাড়া, OpenAPI চুক্তি। Retry নিরাপদ idempotency key দিয়ে, unique constraint পাহারা। Rate limit token bucket Redis এ। Webhook signature, timestamp, dedupe, দ্রুত ack। Authentication পরিচয়, session সঙ্গে সঙ্গে বাতিল, JWT ছোট access আর rotating refresh। Cookie HttpOnly Secure SameSite। OAuth access, OIDC পরিচয়, PKCE তালা। API key hashed scoped। Password Argon2id। Authorization প্রতি object এ, tenant token থেকে। OWASP দশটা, access থেকে except। SQLi bind, XSS escape, CSRF SameSite token, SSRF allowlist। Validation allowlist, mass assignment allowlist, secret manager এ, header সব response এ।

Practice এখন। এক, invoice endpoint মুখে সাজাও status সহ। দুই, double charge এর তিন স্তর সমাধান বলো। তিন, auth বাছাই চার ক্ষেত্রে বলো। চার, OWASP দশটা দশ second করে বলো। পাঁচ, CSRF CORS XSS এক লাইনে আলাদা করো। ছয়, webhook checklist ক্রমে বলো। সাত, hostile প্রশ্ন জোরে বলো থামা ছাড়া। প্রতিটা লাইন উদাহরণসহ ষাট second এ বলতে পারলে তৈরি।
