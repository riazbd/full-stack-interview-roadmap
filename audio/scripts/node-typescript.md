# Node আর TypeScript শুনে শেখা, শূন্য থেকে senior interview পর্যন্ত

## [bn] প্রথমে পুরো রাস্তাটা দেখে নাও

বসো, চা নাও। Node বোঝার ছবিটা একটাই, একটা চায়ের দোকান, একজন waiter, অনেকগুলো table। Waiter কখনো এক table এর পাশে দাঁড়িয়ে পানি ফোটার অপেক্ষা করে না। Order নেয়, কেটলি বসায়, পরের table এ যায়। কেটলি শিস দিলে ফিরে এসে পরিবেশন করে। এই waiter হলো JavaScript এর একটা মাত্র thread। Table গুলো হলো হাজার হাজার connection। কেটলি হলো পেছনের ব্যবস্থা, যার নাম libuv। আজ প্রথমে event loop এর ধাপ, তারপর nextTick আর microtask এর দৌড়, libuv আর thread pool, non blocking I O কেন শক্তি আর কখন দুর্বলতা। তারপর CPU ভারী কাজ আর worker thread, stream আর backpressure, buffer, ESM বনাম CommonJS। তারপর TypeScript, interface বনাম type, generics, union, utility type, unknown আর zod। শেষে error handling, memory leak, graceful shutdown, cluster বনাম replica, আর p99 latency খোঁজার পদ্ধতি। Waiter এর ছবিটা মাথায় রাখলেই সব জোড়া লাগবে।

## [bn] Event loop এর ধাপগুলো

Event loop মানে waiter এর চক্কর। প্রতিটা চক্করে কয়েকটা ধাপ থাকে, নির্দিষ্ট ক্রমে। প্রথম ধাপ timers, যেখানে সময় হয়ে যাওয়া setTimeout আর setInterval এর callback চলে। দ্বিতীয় pending, যেখানে কিছু system callback চলে, যেমন connection ব্যর্থ হওয়ার খবর। তৃতীয় poll, সবচেয়ে গুরুত্বপূর্ণ ধাপ, যেখানে তৈরি হওয়া I O র উত্তর আসে, যেমন file পড়া শেষ, network থেকে data এলো। Poll ধাপে অপেক্ষাও হয়, নতুন কাজের জন্য। চতুর্থ check, যেখানে setImmediate এর callback চলে। পঞ্চম close, যেখানে বন্ধ হওয়ার callback চলে, যেমন socket বন্ধ। মনে রাখার ছোট্ট লাইন, Tea Please I Poll Check Close, মানে timers, pending, idle আর prepare, poll, check, close। আর প্রতিটা callback শেষ হওয়ার পরপরই দুটো বিশেষ সারি খালি করা হয়, nextTick আর microtask, একটু পরেই আসছি। মূল কথা, JavaScript code একটা thread এই চলে, একটা callback চলার সময় আরেকটা চলতে পারে না। তাই একটা callback বেশি সময় নিলে সবাই আটকে যায়।

## [en] Interview line

The event loop runs timers, pending callbacks, poll for I O, check for setImmediate, and close callbacks, draining nextTick and microtasks between callbacks.

## [bn] nextTick, microtask, setImmediate, setTimeout এর দৌড়

মানে, loop এর ধাপ নির্দিষ্ট ক্রমে চলে, আর মাঝে মাঝে বিশেষ সারি খালি হয়। এবার ক্রম অনুমান করার খেলা, interview তে খুব আসে। সবার আগে synchronous code, মানে সরাসরি লেখা লাইন। তারপর nextTick এর সারি পুরোপুরি খালি হয়। তারপর microtask এর সারি, যেখানে Promise এর then আর await এর পরের অংশ থাকে। তারপর loop এর ধাপ অনুযায়ী timer, poll, check। NextTick হলো মালিকের ফিসফিস, সবার আগে শুনতে হয়। Microtask হলো VIP নোট, সাধারণ কাজের আগে। SetTimeout শূন্য মানে আসলে অন্তত 1 millisecond, timer ধাপে চলবে। SetImmediate মানে এই চক্করের check ধাপে। একটা নিশ্চিত নিয়ম জানো। I O callback এর ভিতরে setImmediate সবসময় setTimeout এর আগে চলবে, কারণ I O callback চলে poll ধাপে, তার পরের ধাপই check। কিন্তু মূল script এ দুটোর ক্রম নিশ্চিত নয়, machine এর গতির উপর নির্ভর করে। এই পার্থক্যটা বলতে পারলেই উত্তর senior হয়। আর starvation এর ফাঁদ, nextTick এর ভিতরে আবার nextTick ডাকতে থাকলে সারি কখনো খালি হবে না, timer আর I O কখনো চলবে না, process আটকে যাবে পুরো CPU খেয়ে। মাঝে মাঝে setImmediate দিয়ে loop কে নিঃশ্বাস নিতে দাও।

## [en] Interview line

In CommonJS, synchronous code runs first, then the nextTick queue, then microtasks, then timers and immediates. At the top level of an E S module, promises run before nextTick. Inside an I O callback, setImmediate always beats setTimeout zero.

## [bn] Libuv আর thread pool

মানে, CommonJS এ sync আগে, তারপর nextTick, তারপর microtask, তারপর বাকিরা। ES module এর উপরের স্তরে microtask আগে, পরে nextTick। Libuv হলো Node এর পেছনের C library, যেটা operating system এর সাথে কথা বলে। Network socket এর কাজ operating system নিজেই অসময়ে সামলায়, epoll বা kqueue দিয়ে, thread লাগে না। কিন্তু কিছু কাজ operating system অসময়ে দিতে পারে না, সেগুলোর জন্য libuv এর thread pool আছে, default মাত্র 4 টা thread। কোন কাজ pool ব্যবহার করে। File পড়া লেখা, DNS lookup, crypto র ভারী হিসাব যেমন scrypt, আর zlib দিয়ে সংকোচন। কোন কাজ pool ব্যবহার করে না। Network connection, HTTP request, database এর socket। এই পার্থক্যটা জানা জরুরি। 20 টা scrypt একসাথে চালালে 4 টা চলবে, 16 টা সারিতে অপেক্ষা করবে। দেরি হবে, কিন্তু waiter আটকাবে না। Pool এর আকার বাড়ানো যায় UV THREADPOOL SIZE দিয়ে, কিন্তু process শুরুর আগেই ঠিক করতে হয়, চলার মাঝখানে বদলানো যায় না। বেশি বাড়ালে memory আর context বদলের খরচ বাড়ে। ভারী crypto র কাজ আলাদা service এ পাঠানোও একটা পথ।

## [bn] Non blocking I O, Node কেন অনেক connection এ ভালো, কখন খারাপ

Node এর শক্তি হলো অপেক্ষা না করা। 10000 connection খোলা থাকলেও waiter একজনই, কারণ বেশিরভাগ connection বেশিরভাগ সময় অপেক্ষা করে, database এর উত্তরের, network এর। প্রতিটা connection এর জন্য আলাদা thread লাগে না, তাই memory কম লাগে। API server, chat, real time ব্যবস্থা, এগুলোতে Node দারুণ। দুর্বলতা হলো CPU ভারী কাজ। ছবি প্রক্রিয়া করা, বড় হিসাব, ভারী JSON বদলানো, এগুলো waiter কে এক জায়গায় আটকে রাখে, বাকি সব table অপেক্ষা করে, latency বেড়ে যায়। Concurrency র ছাঁচও জানো। একটার পর একটা await করলে অকারণে ধীর, যেখানে কাজগুলো স্বাধীন। Promise all দিয়ে একসাথে চালালে দ্রুত, কিন্তু একটা ব্যর্থ হলে সব ব্যর্থ। সীমা ছাড়া একসাথে হাজারটা চালালে database বা বাইরের service ডুবে যাবে। তাই সীমা বেঁধে একসাথে চালানোই senior ছাঁচ, যেমন একসাথে 10 টা করে।

## [en] Interview line

Node is strong at many waiting connections because I O waits outside the JavaScript thread, and weak at CPU work because that blocks the one thread for everyone.

## [bn] CPU ভারী কাজ আর worker thread

মানে, অপেক্ষার কাজে Node শক্তিশালী, CPU র কাজে দুর্বল, কারণ একটাই thread। CPU ভারী কাজের সমাধান worker thread। আলাদা thread এ JavaScript চলবে, মূল waiter মুক্ত থাকবে। Worker এর সাথে message পাঠিয়ে কথা হয়। Data পাঠাতে খরচ আছে, কারণ সাধারণত অনুলিপি হয়, তবে SharedArrayBuffer দিয়ে memory ভাগ করা যায় সাবধানে। Worker বানানো খরচসাপেক্ষ, তাই প্রতিটা কাজে নতুন worker নয়, worker pool রাখো, অল্প কয়েকটা worker বারবার ব্যবহার। বিকল্প পথও জানো। কাজটা queue তে পাঠিয়ে আলাদা process বা service দিয়ে করানো। অথবা কাজটা ছোট ছোট ভাগে ভেঙে মাঝে মাঝে loop কে ছেড়ে দেওয়া। কোনটা বাছবে নির্ভর করে কাজের আকার আর কত ঘন ঘন আসে তার উপর। Loop আটকাচ্ছে কিনা বোঝার উপায় event loop delay মাপা, মানে callback চলতে কত দেরি হচ্ছে।

## [bn] Stream আর backpressure, 5 GB CSV না মরে পড়া

বড় file পুরোটা memory তে তুললে process মরবে। Stream মানে পাইপ দিয়ে অল্প অল্প করে আনা, একবারে একটা chunk। Memory স্থির থাকে, file যত বড়ই হোক। Backpressure মানে ধীরে খাওয়া গ্রাহক প্রস্তুতকারককে বলছে, আস্তে করো। Database এ লেখা ধীর হলে file পড়া থামিয়ে রাখতে হয়, নাহলে memory তে data জমতে জমতে বিস্ফোরণ হবে। Pipeline ব্যবহার করো, এটা stream গুলোকে জোড়া দেয়, backpressure সামলায়, আর ভুল হলে সব বন্ধ করে পরিষ্কার করে। 5 GB CSV import এর নকশা বলো। Stream দিয়ে পড়ো, সারি ধরে ভাগ করো, 500 থেকে 1000 সারির batch বানাও, batch ধরে database এ ঢোকাও, idempotent upsert করো যাতে আবার চালালে duplicate না হয়। Row ধরে ধরে await করলে ধীর হবে, পুরো file পড়লে memory শেষ। এই দুটো ভুলের মাঝখানের পথটাই সঠিক নকশা।

## [en] Interview line

I stream large files with pipeline so backpressure pauses the producer, batch the writes, and keep memory flat regardless of file size.

## [bn] Buffer, byte বনাম অক্ষর

মানে, stream আর pipeline দিয়ে memory স্থির রাখি, batch করে লিখি। Buffer হলো কাঁচা byte এর জায়গা, JavaScript এর heap এর বাইরে থাকে। Network আর file থেকে data আসে byte হিসেবে, লেখা হিসেবে নয়। Encoding বলে দেয় byte কে কীভাবে অক্ষরে বদলাবে, সাধারণত utf 8। ফাঁদ হলো, একটা অক্ষর এক byte নাও হতে পারে। বাংলা অক্ষর utf 8 তে কয়েক byte। Chunk এর মাঝখানে অক্ষর ভেঙে গেলে ভুল অক্ষর আসবে, তাই string decoder ব্যবহার করো যেটা ভাঙা অংশ ধরে রাখে। Buffer alloc মানে শূন্য দিয়ে ভরা নিরাপদ জায়গা। AllocUnsafe মানে পুরনো data থাকতে পারে এমন জায়গা, দ্রুত কিন্তু সাবধানে, গোপন তথ্য ফাঁস হতে পারে। দৈর্ঘ্য মাপার সময় byte আর অক্ষরের পার্থক্য মনে রাখো।

## [bn] ESM বনাম CommonJS

JavaScript এ module এর দুটো ব্যবস্থা। CommonJS পুরনো, require দিয়ে আনা হয়, synchronous, মানে চলার সময়েই file পড়ে। ESM নতুন মান, import দিয়ে আনা হয়, static, মানে code চলার আগেই গঠন জানা যায়, তাই bundler অপ্রয়োজনীয় অংশ ফেলে দিতে পারে। বাস্তব ঝামেলাগুলো জানো। ESM এ dirname সরাসরি নেই, import meta থেকে বানাতে হয়। ESM এ import এ file এর extension লিখতে হয়। CommonJS থেকে ESM আনা সরাসরি যায় না অনেক ক্ষেত্রে, dynamic import লাগে। Package json এর type field ঠিক করে কোন ব্যবস্থা চলবে। দুটো মিশিয়ে ফেললেই অদ্ভুত error আসে, যেমন require is not defined। নতুন project এ ESM ই ভবিষ্যৎ, কিন্তু পুরনো library র সাথে মিলিয়ে চলতে হয়। Interview তে এই বাস্তব ঝামেলাগুলোর নাম বললেই বোঝা যায় তুমি সত্যিই project চালিয়েছো।

## [bn] TypeScript, interface বনাম type

এবার TypeScript। মনে রাখো, TypeScript এর type শুধু লেখার সময় যাচাই হয়, চলার সময় মুছে যায়। দোকান খোলার আগে label যাচাই, দোকানে label নেই। Interface আর type দুটোই object এর আকার বলে। Interface বাড়ানো যায়, একই নামে আবার ঘোষণা করলে মিশে যায়, যাকে বলে declaration merging, library র type বাড়াতে এটা কাজে লাগে। Type দিয়ে union, tuple, আর হিসাব করা type বানানো যায়, যেটা interface পারে না। সাধারণ নিয়ম, object এর আকারে interface, বাকি সবকিছুতে type। তবে দলের নিয়ম একটা থাকলেই হয়, দুটো মিশিয়ে বিশৃঙ্খলা কোরো না। আসল কথা হলো, কোনটা বাছলে তার যুক্তি বলতে পারা।

## [bn] Generics, লেখা, সীমা বাঁধা, অনুমান

Generics মানে type এর জন্য জায়গা রাখা, ব্যবহারের সময় আসল type বসবে। যেমন একটা function যেকোনো ধরনের তালিকা নিয়ে প্রথমটা ফেরত দেয়, আর ফেরতের type টা তালিকার ভিতরের type ই হবে। এতে type নিরাপত্তা থাকে, any ব্যবহার করতে হয় না। Constraint মানে সীমা বাঁধা, যেমন এই জিনিসটার id থাকতেই হবে। Extends দিয়ে সেই সীমা দাও। Inference মানে TypeScript নিজেই type অনুমান করে নেয়, তোমাকে সব জায়গায় লিখতে হয় না। Keyof দিয়ে object এর key গুলোর union বানানো যায়, যাতে ভুল key দিলে compile এই ধরা পড়ে। Generics এর উদ্দেশ্য পুনঃব্যবহার, কিন্তু অতিরিক্ত জটিল generics পড়া কঠিন করে। সহজ রাখো, দরকার হলেই বাড়াও।

## [en] Interview line

Generics keep type safety across reuse, constraints limit what types are allowed, and inference fills in the rest.

## [bn] Union, discriminated union, narrowing

মানে, generics এ নিরাপত্তা থাকে, সীমা বাঁধা যায়, অনুমান নিজে হয়। Union মানে মান কয়েকটা ধরনের একটা হতে পারে। Discriminated union হলো সবচেয়ে শক্তিশালী ছাঁচ। প্রতিটা অবস্থার একটা নির্দিষ্ট tag থাকে, যেমন payment এর status pending, paid, failed, refunded। প্রতিটা অবস্থায় শুধু তার দরকারি তথ্যই থাকে। Paid অবস্থায় transaction id আছে, failed অবস্থায় ভুলের কারণ আছে। ভুল অবস্থায় ভুল তথ্য থাকতেই পারে না। Narrowing মানে যাচাই করে সম্ভাবনা কমিয়ে আনা। Status paid কিনা দেখলেই TypeScript জানে এখন transaction id পাওয়া যাবে। Typeof, instanceof, in, এই যাচাইগুলো narrowing করে। Exhaustiveness যাচাই মানে সব অবস্থা সামলানো হয়েছে কিনা নিশ্চিত করা। Switch এর শেষে never দিয়ে যাচাই রাখলে, নতুন status যোগ করে case ভুলে গেলে compile এই error আসবে। এটা TypeScript এর সেরা সুরক্ষাগুলোর একটা।

## [bn] Utility types

Utility type মানে পুরনো type থেকে নতুন type বানানো, আবার লিখতে হয় না। Partial মানে সব field ঐচ্ছিক, update এর তথ্যের জন্য। Required মানে সব field বাধ্যতামূলক। Pick মানে কয়েকটা field বেছে নেওয়া। Omit মানে কয়েকটা field বাদ দেওয়া। Record মানে key আর value র মানচিত্রের type। Readonly মানে বদলানো যাবে না। ReturnType মানে function যা ফেরত দেয় তার type। নিরাপত্তার উদাহরণ জানো। User type থেকে password বাদ দিয়ে Omit করে public user বানাও, তাহলে ভুল করে password পাঠানোর পথ compile এই বন্ধ। Update এর জন্য Pick করে তারপর Partial করো, যাতে শুধু অনুমোদিত field ই বদলানো যায়, is admin জাতীয় field আসতেই পারে না। Type দিয়ে নিরাপত্তা বানানো senior কাজ।

## [bn] unknown, any, never, strict mode, zod

তিনটা শব্দ পরিষ্কার করো। Any মানে কোনো যাচাই নেই, বিষের মতো, এক জায়গায় ঢুকলে ছড়িয়ে পড়ে। Unknown মানে সিল করা বাক্স, ব্যবহারের আগে যাচাই করতেই হবে, বাইরে থেকে আসা data র জন্য এটাই ঠিক। Never মানে অসম্ভব অবস্থা, exhaustiveness যাচাইয়ে লাগে। Strict mode চালু রাখো, এতে null আর undefined এর ভুল আগেভাগে ধরা পড়ে। সবচেয়ে জরুরি সত্য, type চলার সময় থাকে না। Request এর body কে জোর করে User বলে দিলে সেটা মিথ্যা প্রতিশ্রুতি, আসল data যেকোনো কিছু হতে পারে, email না থাকলে code ভাঙবে। তাই সীমানায় runtime validation লাগে, zod দিয়ে। Zod schema দিয়ে যাচাই করো, পেরোলে type ও সেখান থেকে অনুমান হয়, একটাই সত্যের জায়গা থাকে। বাইরের data, request, পরিবেশের variable, বাইরের API র উত্তর, সব সীমানায় যাচাই। ভিতরে type এর উপর ভরসা করো।

## [en] Interview line

Types disappear at runtime, so I validate unknown input at the boundary with zod and infer the type from the schema. Any is poison, unknown is a sealed box, never is impossible.

## [bn] Error handling, operational বনাম programmer error

মানে, type চলার সময় মুছে যায়, তাই সীমানায় zod দিয়ে যাচাই করি। Error দুই ধরনের। Operational error মানে প্রত্যাশিত সমস্যা, network আটকালো, database সাময়িক ব্যস্ত, ব্যবহারকারী ভুল তথ্য দিলো। এগুলো সামলাও, উপযুক্ত উত্তর দাও, প্রয়োজনে আবার চেষ্টা করো। Programmer error মানে code এর ভুল, undefined এর property পড়া, ভুল যুক্তি। এগুলো সামলে লুকিয়ে রাখলে অবস্থা আরও খারাপ হয়। Process বন্ধ করে পরিষ্কারভাবে আবার শুরু করাই নিরাপদ, supervisor আবার চালু করবে। Async error এর নিয়ম, প্রতিটা promise সামলাও। Unhandled rejection আধুনিক Node এ process বন্ধ করে দেয়, আর সেটাই ঠিক আচরণ, কারণ অজানা অবস্থায় চলা বিপজ্জনক। Error হিসেবে Error object ছোড়ো, লেখা নয়, নাহলে stack trace পাবে না। Client কে stack বা SQL পাঠিও না, ভিতরের তথ্য ফাঁস হয়। Promise all একটা ব্যর্থ হলে সব ব্যর্থ করে, আংশিক সাফল্য চললে allSettled ব্যবহার করো। প্রতিটা বাইরের ডাকে timeout রাখো, নাহলে অপেক্ষা অনন্ত হতে পারে।

## [bn] Memory leak, কারণ আর খোঁজা

Memory leak মানে memory ছাড়া হচ্ছে না, ধীরে ধীরে জমছে, একদিন process মরবে। সাধারণ কারণ তিনটা। সীমা ছাড়া cache, একটা Map এ জমতেই থাকে, কখনো মোছে না। Event listener যোগ হতে থাকে, সরানো হয় না। Timer চলতেই থাকে আর জিনিস ধরে রাখে। এছাড়া বড় closure অপ্রয়োজনীয় data ধরে রাখতে পারে। সুস্থ অবস্থায় heap ওঠানামা করে, garbage collection পরিষ্কার করে, ছবিটা করাতের দাঁতের মতো। Leak হলে ভিত্তিটা প্রতিদিন উঁচু হতে থাকে। খোঁজার পদ্ধতি, সময়ের ব্যবধানে heap snapshot নাও, তুলনা করো, কোন ধরনের object বাড়ছে দেখো, কে ধরে রেখেছে সেই পথ খোঁজো। Buffer এর memory heap এর বাইরে, তাই শুধু heapUsed দেখলে হবে না, RSS আর external ও দেখো। সমাধান, cache এ সীমা আর মেয়াদ দাও, অথবা Redis এ রাখো। ঠিক করার পরে heap এর ভিত্তি স্থির আছে কিনা মেপে প্রমাণ করো।

## [en] Interview line

Leaks are usually unbounded caches, listeners, or timers keeping references alive. I confirm with heap snapshots over time and bound every in process cache.

## [bn] Graceful shutdown

মানে, leak সাধারণত সীমাহীন cache, listener, timer, snapshot দিয়ে প্রমাণ করি। Deploy এর সময় process বন্ধ হয় SIGTERM সংকেত পেয়ে। সাথে সাথে বন্ধ করে দিলে চলমান request মাঝপথে মরবে, ব্যবহারকারী error দেখবে, লেখা অর্ধেক থেকে যেতে পারে। ঠিক ক্রম হলো, প্রথমে readiness বন্ধ করো, যাতে load balancer নতুন request না পাঠায়। তারপর নতুন connection নেওয়া বন্ধ করো। চলমান request আর job শেষ হতে দাও, একে বলে draining। তারপর database আর queue এর connection বন্ধ করো। শেষে নির্দিষ্ট সময়ের মধ্যে নিজে বন্ধ হও, যাতে জোর করে মারার সময়ের আগেই শেষ হয়। জোর করে মারার সংকেত SIGKILL, সেটা এলে কিছুই সামলানো যায় না। Worker আর consumer দের কথাও ভুলো না, শুধু HTTP server বন্ধ করলেই হবে না। এই ক্রমটা মুখে বলতে পারা production অভিজ্ঞতার প্রমাণ।

## [en] Interview line

On SIGTERM I fail readiness, stop accepting connections, drain in flight requests and jobs, close database and queue, and force exit before the kill deadline.

## [bn] Cluster বনাম container বনাম replica

মানে, SIGTERM এ readiness বন্ধ, চলমান কাজ শেষ, তারপর বন্ধ, জোর করে মারার আগেই। Node এর একটা process একটা CPU core ব্যবহার করে JavaScript এর জন্য। অনেক core ব্যবহার করতে অনেক process লাগে। Cluster মানে একই machine এ অনেক process, একই port ভাগ করে। Container replica মানে অনেকগুলো আলাদা instance, load balancer এর পেছনে। আজকাল replica ই সাধারণ পথ, কারণ বাড়ানো কমানো সহজ, একটা মরলে বাকিরা থাকে। শর্ত হলো অবস্থা process এর ভিতরে রাখা যাবে না। Session, cache, file upload, এগুলো Redis, database, object storage এ রাখো, নাহলে এক replica তে login করে আরেকটায় গেলে চিনবে না। Database connection এর হিসাবও জানো। প্রতি replica র pool 10 হলে, 20 replica তে 200 connection, database এর সীমা পেরিয়ে যেতে পারে। Pool এর আকার replica সংখ্যা দিয়ে ভাগ করে ভাবো। Cluster CPU ভারী একটা request কে দ্রুত করে না, শুধু অনেক request একসাথে সামলায়।

## [bn] p99 latency খোঁজার পদ্ধতি

p99 মানে 100 জনের মধ্যে সবচেয়ে ধীর জনের কাছাকাছি সময়। গড় ভালো হলেও p99 খারাপ হতে পারে, আর ব্যবহারকারীরা ওই ধীর অভিজ্ঞতাটাই মনে রাখে। খোঁজার পদ্ধতি আন্দাজ নয়, সময় ভাগ করা। Tracing দিয়ে দেখো সময় কোথায় গেছে, নিজের app এ, database এ, নাকি বাইরের service এ। তারপর event loop delay দেখো, loop আটকে থাকলে সব দেরি হবে। Garbage collection এর বিরতি দেখো। Database এর তালা আর pool এর সারি দেখো, connection এর জন্য অপেক্ষা হচ্ছে কিনা। বাইরের service এর timeout আর retry দেখো। Retry storm একটা ফাঁদ, client ও retry করে, server ও retry করে, চাপ গুণ হয়ে বাড়ে। Timeout না থাকলে লেজ অনন্ত হয়। Load test শুধু সুখের পথে আর ছোট data দিয়ে করলে আসল সমস্যা ধরা পড়ে না। একটা উদাহরণ মনে রাখো, গড় ঠিক, p99 5 second, loop delay p99 2 second, তাহলে প্রথম সন্দেহ মূল thread আটকে আছে, CPU র কাজ সরাও, database কে আগে দোষ দিও না।

## [en] Interview line

I debug p99 by splitting time across app, database, and downstream with tracing, then check event loop delay, garbage collection, locks, and pool queues before changing anything.

## [bn] Drill গুলো মুখে মুখে

মানে, tracing দিয়ে সময় ভাগ করি, loop delay, GC, তালা, pool এর সারি দেখি। এবার drill। এক, sync log, setTimeout শূন্য, Promise then, nextTick, setImmediate মূল script এ। ক্রম, CommonJS এ sync, nextTick, promise, তারপর timer আর immediate যেকোনো ক্রমে, নিশ্চিত নয়। দুই, file পড়ার callback এর ভিতরে setTimeout শূন্য বনাম setImmediate। SetImmediate সবসময় আগে, কারণ poll এর পরের ধাপ check। তিন, nextTick নিজেকে ডাকতে থাকলে কী ভাঙে। সারি খালি হয় না, timer আর I O চলে না, process আটকে যায়। SetImmediate দিয়ে ছাড় দাও। চার, 20 টা scrypt আর file পড়া একসাথে। Thread pool মাত্র 4, বাকিরা সারিতে। Pool বাড়াও শুরুর আগে, অথবা আলাদা service। Network এ প্রভাব নেই। পাঁচ, 5 GB CSV, সারি ধরে await করে ঢোকানো। Memory র সমস্যা পুরো পড়লে, গতির সমস্যা সারি ধরে করলে। Stream, batch 500 থেকে 1000, pipeline, idempotent upsert। ছয়, request body কে জোর করে User বলা। নিরাপদ নয়, assertion compile সময়ের মিথ্যা, zod দিয়ে unknown যাচাই করো। সাত, Payment union এ refunded যোগ করে switch এ case ভুলে গেলে কে ধরবে। Never যাচাই compile ব্যর্থ করবে, এটাই তার কাজ। আট, deploy এ চলমান request পড়ে যাচ্ছে। SIGTERM handler নেই, readiness বন্ধ নেই, drain নেই, force timeout নেই। নয়, heap এর ভিত্তি প্রতিদিন বাড়ছে, cache একটা Map। সীমা ওয়ালা cache বা Redis, snapshot তুলনা দিয়ে প্রমাণ। দশ, গড় ঠিক, p99 5 second, loop delay 2 second। মূল thread আটকে আছে, CPU profile করো, কাজ worker বা queue তে সরাও।

## [bn] Async await এর ভিতরের কথা

Async function সবসময় Promise ফেরত দেয়। Await মানে ওই জায়গায় থেমে loop কে ছেড়ে দেওয়া, thread আটকে রাখা নয়। Await এর পরের অংশ microtask হিসেবে চলে। ভুল সামলাতে try catch, await এর ভুল সেখানেই ধরা পড়ে। একটার পর একটা await করলে কাজগুলো ক্রমে চলবে, স্বাধীন কাজ হলে একসাথে শুরু করে তারপর await করো, সময় বাঁচবে। Promise এর তিন অবস্থা, অপেক্ষমাণ, সফল, ব্যর্থ। একবার ঠিক হলে অবস্থা আর বদলায় না। Callback এর পুরনো ছাঁচ থেকে Promise, তারপর async await, এই ইতিহাসটা জানলে পুরনো code পড়তে পারবে।

## [bn] Promise combinator, all, allSettled, race, any

Promise all মানে সব সফল হলে ফল, একটা ব্যর্থ হলে সাথে সাথে ব্যর্থ। AllSettled মানে সবার ফল জানাও, সফল ব্যর্থ যাই হোক, আংশিক সাফল্যের জায়গায় এটা। Race মানে যেটা আগে শেষ, সেটাই ফল, timeout বানাতে কাজে লাগে, তবে হেরে যাওয়া কাজটা চলতেই থাকে, বাতিল হয় না। Any মানে প্রথম সফলটাই ফল, সব ব্যর্থ হলে তবেই ব্যর্থ। কোনটা কখন, ব্যর্থতার অর্থ কী তার উপর নির্ভর করে। সীমা বেঁধে একসাথে চালানোর ছাঁচ আবার মনে করো, হাজারটা একসাথে নয়, অল্প করে দলে দলে।

## [en] Interview line

I choose promise combinators by failure meaning, all for fail fast, allSettled for partial success, and I bound concurrency instead of firing everything at once.

## [bn] Timeout আর AbortController

মানে, ব্যর্থতার অর্থ দেখে combinator বাছি, একসাথে চালানোয় সীমা বাঁধি। প্রতিটা বাইরের ডাকে timeout রাখো। AbortController দিয়ে চলমান কাজ বাতিল করা যায়, যেমন ব্যবহারকারী চলে গেলে তার request এর কাজ থামানো, অথবা timeout হলে বাইরের ডাক ছেড়ে দেওয়া। Timeout ছাড়া একটা আটকে থাকা service তোমার সব connection ধরে রাখতে পারে। Retry করলে সীমা রাখো, অপেক্ষা বাড়িয়ে করো, আর শুধু নিরাপদ কাজেই retry করো, টাকা কাটার কাজে idempotency ছাড়া নয়। Client আর server দুজনেই retry করলে চাপ গুণ হয়, এক জায়গায় retry রাখো।

## [bn] HTTP server এর জরুরি সেটিং

Keep alive মানে একই connection এ অনেক request, প্রতিবার নতুন connection বানানোর খরচ বাঁচে। Header পাওয়ার timeout, request এর পুরো সময়ের timeout, এই সীমাগুলো না থাকলে ধীরে ধীরে data পাঠিয়ে connection ধরে রাখার আক্রমণ হতে পারে। Body র আকারের সীমা রাখো, বিশাল body memory ভরবে। Compression উত্তরে গতি বাড়ায় কিন্তু CPU খায়, ছোট উত্তরে লাভ কম। Load balancer এর পেছনে থাকলে আসল client এর IP header থেকে পাওয়া যায়, কিন্তু সেই header বিশ্বাস করার নিয়ম ঠিক করতে হয়, নাহলে ভুয়া IP পাঠানো যাবে। এই ছোট সেটিংগুলো production অভিজ্ঞতার চিহ্ন।

## [bn] Child process, worker, cluster এর পার্থক্য

Child process মানে আলাদা program চালানো, যেমন বাইরের সরঞ্জাম। Worker thread মানে একই process এ আলাদা thread এ JavaScript, memory ভাগ করা যায় সাবধানে। Cluster মানে একই app এর অনেক process, port ভাগ করে, অনেক core ব্যবহারের জন্য। Replica মানে অনেক instance load balancer এর পেছনে। CPU ভারী JavaScript কাজে worker, বাইরের program চালাতে child process, অনেক request সামলাতে replica। কোনটা কখন এই পার্থক্য পরিষ্কার করে বলো।

## [bn] EventEmitter আর listener এর ফাঁদ

EventEmitter দিয়ে ঘটনা ঘোষণা আর শোনা যায়। Listener যোগ হতে থাকলে আর না সরালে memory leak, আগেই বলেছি। সর্বোচ্চ listener এর সীমা পেরোলে Node সতর্ক করে, সেটা উপেক্ষা কোরো না, কোথাও listener জমছে। Error ঘটনার বিশেষ নিয়ম, error listener না থাকলে process বন্ধ হয়ে যেতে পারে। একবার শোনার জন্য once ব্যবহার করো যেখানে দরকার। নিজের code এ event ছড়িয়ে দিলে প্রবাহ বোঝা কঠিন হয়, Laravel এর event এর মতোই, পার্শ্ব কাজে ঠিক আছে, মূল প্রবাহে নয়।

## [bn] Stream এর চার ধরন

Readable মানে যেখান থেকে পড়া যায়, file, network উত্তর। Writable মানে যেখানে লেখা যায়, file, network অনুরোধ। Transform মানে পড়ে বদলে লেখে, যেমন সংকোচন, CSV ভাগ করা। Duplex মানে দুই দিকেই যায়, socket এর মতো। Object mode মানে byte এর বদলে object ধরে ধরে যায়। Pipeline দিয়ে জোড়া দিলে backpressure আর ভুল সামলানো দুটোই হয়। Stream এ ভুল সামলানো জরুরি, একটা ভাঙলে বাকিগুলো বন্ধ করতে হয়, pipeline সেটা করে দেয়।

## [en] Interview line

I use pipeline to connect streams so backpressure and error cleanup are handled together.

## [bn] TypeScript config এর কড়া নিয়ম

মানে, pipeline দিয়ে stream জোড়া দিই, backpressure আর ভুল পরিষ্কার একসাথে হয়। Tsconfig এ strict চালু রাখো। NoUncheckedIndexedAccess চালু থাকলে তালিকার index থেকে পাওয়া মান undefined হতে পারে বলে ধরা হয়, বাস্তবে তাই হয়। Exact optional property মানে ঐচ্ছিক field না থাকা আর undefined থাকা আলাদা। এই কড়া নিয়মগুলো প্রথমে বিরক্তিকর, পরে bug বাঁচায়। Declaration file মানে JavaScript library র জন্য type এর ঘোষণা, নিজে লিখতে হতে পারে পুরনো library র জন্য। Type গুলো package হিসেবে প্রকাশ করলে declaration তৈরি করে দাও।

## [bn] Zod এর গভীরে, transform আর refine

Zod schema শুধু যাচাই করে না, বদলেও দিতে পারে। লেখা হিসেবে আসা সংখ্যাকে সংখ্যায় বদলানো, তারিখের লেখাকে তারিখে বদলানো, এগুলো transform। Refine মানে নিজের শর্ত যোগ করা, যেমন শেষ তারিখ শুরুর পরে হতে হবে। ভুলের বার্তা ব্যবহারকারীর ভাষায় সাজানো যায়। Schema থেকে type অনুমান হয় বলে যাচাই আর type কখনো আলাদা হয়ে যায় না। পরিবেশের variable ও zod দিয়ে যাচাই করো শুরুতেই, ভুল সেটিং নিয়ে app চলার মাঝখানে ভাঙার চেয়ে শুরুতেই থামা ভালো।

## [bn] Logging, metrics, tracing

Production এ চোখ বন্ধ করে চালানো যায় না। Log গঠনমূলক রাখো, JSON আকারে, প্রতিটা request এর একটা পরিচয় নম্বরসহ, যাতে একটা request এর সব log একসাথে খোঁজা যায়। গোপন তথ্য log এ নয়, password, token কখনো নয়। Metrics মানে সংখ্যা, request এর হার, ভুলের হার, latency র p50, p95, p99, event loop delay, memory। Tracing মানে একটা request কোন কোন service এ কত সময় কাটালো তার ছবি, p99 খোঁজায় যেমন বলেছি। Alert বসাও ব্যবহারকারীর কষ্টের উপর, ভুলের হার আর latency, শুধু CPU র উপর নয়।

## [en] Interview line

I log structured JSON with a request id, track latency percentiles and event loop delay, and alert on user facing errors.

## [bn] নিরাপত্তার তালিকা Node এ

মানে, গঠনমূলক log, request id, latency র শতকরা হিসাব, ব্যবহারকারীর ভুলে alert। Input সবসময় যাচাই, zod দিয়ে সীমানায়। SQL এ parameter binding, injection আটকাতে। HTML এ বের করার সময় escape, XSS আটকাতে। গোপন তথ্য পরিবেশের variable এ, code এ নয়, version control এ নয়। Dependency র ভুল জানতে নিয়মিত audit, পুরনো package হালনাগাদ। Header দিয়ে কিছু সুরক্ষা, যেমন content type অনুমান বন্ধ করা। Rate limit দিয়ে বেশি চেষ্টা আটকানো, বিশেষ করে login এ। বড় body র সীমা, timeout, এইগুলোও নিরাপত্তা।

## [bn] Testing Node এ

Unit test ছোট অংশের, integration test database সহ, end to end test পুরো প্রবাহের। বাইরের service এর জন্য fake বা mock, কিন্তু বেশি mock করলে আসল আচরণ যাচাই হয় না। Test database আলাদা রাখো, প্রতিটা test পরিষ্কার অবস্থা থেকে শুরু। সময় নির্ভর code এ ঘড়ি নিয়ন্ত্রণ করা যায় এমনভাবে লেখো, নাহলে test ধীর আর অনিশ্চিত হবে। Flaky test, মানে মাঝে মাঝে ব্যর্থ হয়, সেটাকে উপেক্ষা কোরো না, কারণ খোঁজো। Coverage সংখ্যার চেয়ে জরুরি পথগুলো যাচাই করা বেশি দামি, টাকা, অনুমতি, সীমানার যাচাই।

## [bn] Package আর version এর শৃঙ্খলা

Package json এ script, dependency, engine এর version স্পষ্ট রাখো। Lock file version control এ রাখো, সবার machine এ একই version বসবে। Dependency কম রাখো, প্রতিটা package মানে ঝুঁকি আর রক্ষণাবেক্ষণ। ছোট কাজের জন্য বিশাল library না এনে নিজে লেখা কখনো কখনো ভালো, আবার নিরাপত্তার কাজ নিজে বানানো কখনো নয়। Node এর version নির্দিষ্ট রাখো, সব জায়গায় একই, নাহলে আমার machine এ চলে এই রোগ হবে।


## [bn] Hostile follow up শুরু

এবার চাপের প্রশ্ন। প্রশ্ন English এ, উত্তর English এ, তারপর বাংলায় কারণ।

## [en] Interviewer asks. Node is single threaded. So it cannot handle our traffic, correct?

## [en] You say. JavaScript runs on one thread per process, but I O waits outside that thread, so one process holds many connections. We scale with replicas, and move CPU work to workers or a queue.

## [bn] কেন এই উত্তর

এক thread মানেই দুর্বল নয়, অপেক্ষার কাজ বাইরে থাকে। Replica আর worker এর পথ বললে বোঝা যায় সীমাটাও জানো, সমাধানও জানো।

## [en] Interviewer asks. One endpoint got slow and now everything is slow. Why would one endpoint hurt the rest?

## [en] You say. If it blocks the event loop with CPU work or synchronous calls, every callback waits behind it. I will check event loop delay and CPU profile, then move that work off the main thread.

## [bn] কেন এই উত্তর

Waiter আটকালে সব table আটকায়। Loop delay মাপার কথা বললে আন্দাজ নয়, প্রমাণ দিয়ে এগোচ্ছো বোঝা যায়।

## [en] Interviewer asks. TypeScript types are everywhere. So runtime validation is wasted effort, yes?

## [en] You say. No. Types are erased at runtime. Request bodies and external responses can be anything, so I validate at the boundary with zod and trust types inside.

## [bn] কেন এই উত্তর

Type মুছে যাওয়ার সত্যটাই মূল। সীমানায় যাচাই, ভিতরে ভরসা, এই ভাগটা পরিষ্কার করে বলো।

## [en] Interviewer asks. Import this five gigabyte file tonight. Just read it and loop, right?

## [en] You say. Reading it whole will exhaust memory, and row by row inserts will be slow. I will stream it with pipeline, batch five hundred to a thousand rows, and upsert idempotently.

## [bn] কেন এই উত্তর

দুটো ভুলের নাম বলো, memory আর গতি। Stream, batch, idempotent, এই তিন শব্দে পুরো নকশা দাঁড়িয়ে যায়।

## [en] Interviewer asks. Memory grows every day until the process dies. We restart nightly. Problem solved?

## [en] You say. Restart hides the leak and will eventually fail under load. I will compare heap snapshots, find what keeps references alive, and bound the cache or remove the listener.

## [bn] কেন এই উত্তর

Restart সমাধান নয়, ঢাকনা। Snapshot তুলনা করে মূল কারণ খোঁজা আর সীমা বাঁধা, এটাই আসল কাজ।

## [en] Interviewer asks. Deploys drop requests. Just deploy at night when nobody notices?

## [en] You say. No. I will handle SIGTERM, fail readiness, drain in flight work, close database and queue, and force exit before the kill deadline. Then deploys are safe at any hour.

## [bn] কেন এই উত্তর

রাতে deploy করা পালানো। Graceful shutdown এর ক্রমটা বললেই বোঝা যায় production সামলানোর অভিজ্ঞতা আছে।

## [en] Interviewer asks. Average latency is fine. Why do you keep talking about p99?

## [en] You say. Because averages hide the slowest users, and at scale almost every user hits a slow call somewhere. I split time with tracing and check loop delay, garbage collection, locks, and pools.

## [bn] কেন এই উত্তর

গড় ধীর ব্যবহারকারীকে লুকিয়ে রাখে। সময় ভাগ করে খোঁজার পদ্ধতিটা বললে উত্তর শুধু মতামত থাকে না, পদ্ধতি হয়ে যায়।

## [en] Interviewer asks. Twenty password hashes at once and login crawls. Node is just slow, admit it.

## [en] You say. Hashing uses the libuv thread pool, which defaults to four threads, so the rest queue. I can raise the pool size before startup or move hashing to a separate service, and network I O is unaffected.

## [bn] কেন এই উত্তর

কারণটা নির্দিষ্ট, thread pool মাত্র 4। কোন কাজ pool ব্যবহার করে আর কোনটা করে না, এই পার্থক্য জানলেই এই উত্তর আসে।

## [bn] শেষ কথা, recap আর অনুশীলন

শেষে ছবিটা আবার দেখো। একজন waiter, অনেক table, সে কারো জন্য দাঁড়িয়ে থাকে না। Loop এর ধাপ timers, pending, poll, check, close, মাঝে nextTick আর microtask। Libuv এর pool মাত্র 4, file, DNS lookup, crypto, zlib সেখানে যায়, network যায় না। CPU র কাজ worker বা queue তে। বড় file stream এ, backpressure সহ, batch করে। Buffer byte, অক্ষর নয়। TypeScript এর label চলার সময় মুছে যায়, সীমানায় zod। Union আর never দিয়ে অবস্থা নিরাপদ। Error দুই ধরনের, operational সামলাও, programmer error এ পরিষ্কার restart। Leak মানে সীমাহীন cache, listener, timer। Shutdown মানে readiness বন্ধ, drain, close, force exit। Scale replica দিয়ে, অবস্থা বাইরে, pool এর হিসাব ভাগ করে। p99 খোঁজো সময় ভাগ করে। অনুশীলন হিসেবে 10 টা drill না দেখে বলো, ক্রম অনুমানের প্রশ্নগুলো জোরে বলো, hostile উত্তরগুলো যুক্তিসহ বলো। তাহলেই Node আর TypeScript interview তে তুমি শুধু সংজ্ঞা বলবে না, system টা চাপের মধ্যে কী করে সেটা বুঝিয়ে দেবে।
