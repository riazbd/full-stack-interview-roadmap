# Software Engineering — ভিত্তির ঘর

## [bn] শুরু করার আগে ক্রমটা বুঝে নাও

শোনো রিয়াজ, এই ঘরটা পুরো building এর ভিত্তির ঘর।
বাকি বারোটা ঘর এর ওপর দাঁড়িয়ে আছে।
SQL, DevOps, system design, সবই একেকটা ঘর।
কিন্তু software engineering নিজে কী, সেটা পরিষ্কার না হলে বাকিগুলো ভাসা ভাসা লাগবে।
আজকের ক্রমটা মনে রাখো।
আগে বুঝবে software engineering জিনিসটা কী, coding থেকে আলাদা কোথায়।
তারপর software এর জীবনচক্র, যাকে বলে SDLC।
তারপর কে কোন কাজ করে, আর junior থেকে senior হওয়া মানে আসলে কী।
তারপর principles, মানে SOLID, DRY, KISS, YAGNI।
তারপর architecture, monolith থেকে microservices পর্যন্ত।
তারপর testing আর process, মানে Agile, estimate, code review, CI আর CD।
তারপর quality র সংখ্যা, senior এর মতো ভাবা, technical debt আর legacy।
সবশেষে কয়েকটা hostile প্রশ্ন, যেখানে interviewer তোমাকে চাপে ফেলবে।
চোখ বন্ধ করে শোনো।
প্রতিটা English line এর পরে বাংলায় মানে আসবে।
যে line এ আটকাবে, শুধু সেই অংশটা আবার শুনবে।

## [bn] Software engineering মানে কী, coding থেকে আলাদা কোথায়

প্রথমে চারটা শব্দ আলাদা করো।
Computer science হলো তত্ত্ব।
Algorithm, data structure, কোনটা কত দ্রুত চলবে, এই জ্ঞান।
Coding হলো জানা সমাধানটাকে কোনো ভাষার syntax এ লেখা।
Programming হলো coding এর সঙ্গে debugging মিলিয়ে একটা চলমান program বানানো।
আর software engineering হলো তার চেয়ে বড় জিনিস।
দল নিয়ে, সময় আর বাজেটের মধ্যে, এমন software বানানো যেটা বছরের পর বছর চলে।
যেটা অন্য মানুষ বুঝতে পারে, বদলাতে পারে।
যেটা রাত তিনটায় ভাঙলে ঠিক করা যায়।
এখানে মূল শব্দ পাঁচটা।
Team, time, change, cost, risk।
দল, সময়, পরিবর্তন, খরচ, ঝুঁকি।
এই পাঁচটা শব্দ interview তে বলতে পারলেই বোঝা যাবে তুমি coder এর মতো নয়, engineer এর মতো ভাবো।
একটা উদাহরণ দিই।
Voice receptionist এর demo একটা test call ধরল, সেটা programming।
কিন্তু সেই একই system যখন আসল clinic এর call ধরে রাত দুটোয়, tenant আলাদা রাখে, latency র হিসাব রাখে, rollback এর পরিকল্পনা রাখে, তখন সেটা software engineering।
Code একই, শৃঙ্খলা আলাদা।
আরেকটা সংখ্যা মনে রাখো।
পরিণত product এ নতুন code লেখা সপ্তাহের মাত্র বিশ থেকে চল্লিশ শতাংশের মতো।
বাকিটা code পড়া, review, debugging, design নিয়ে আলোচনা, আর operation।
তাই code লেখা কাজের একটা অংশ মাত্র।

## [en] Interview line

Coding is writing instructions a computer can run. Software engineering is building software a team can change, operate, and afford for years. Code is only one of its artifacts.

## [bn] এই লাইনের মানে

মানে হলো, coding হলো computer এর জন্য নির্দেশ লেখা।
আর software engineering হলো এমন software বানানো যেটা দল বছরের পর বছর বদলাতে পারে, চালাতে পারে, খরচ সামলাতে পারে।
Code তার একটা অংশ মাত্র, পুরোটা নয়।

## [bn] কেন software engineering দরকার, না হলে কী ভাঙে

Software পাঁচভাবে ভাঙে, এটা মুখস্থ রাখো।
এক, ভুল requirement, মানে ভুল জিনিসটাই নিখুঁতভাবে বানানো।
দুই, জটিলতা বাড়তে বাড়তে নিয়ন্ত্রণের বাইরে যাওয়া।
তিন, পরিবর্তন, user বদলায়, আইন বদলায়, দাম বদলায়।
চার, সমন্বয়ের অভাব, দশজন মানুষ এক system এ কাজ করলে নিয়ম না থাকলে সবাই সবার পায়ে পা দেয়।
পাঁচ, production এর বাস্তবতা, network ভাঙে, disk ভরে, traffic হঠাৎ বাড়ে, আক্রমণকারী দরজায় টোকা দেয়।
প্রতিটা engineering অভ্যাস এই পাঁচ ঝুঁকির একটার জবাব।
যে অভ্যাস কোনো ঝুঁকি কমায় না, সেটা শুধু ceremony, বাদ দাও।
দুটো বিখ্যাত ঘটনা শোনো।
উনিশশো ছিয়ানব্বই সালে Ariane 5 rocket উৎক্ষেপণের প্রায় সাঁইত্রিশ সেকেন্ডে ধ্বংস হয়।
কারণ আগের Ariane 4 এর code পুনরায় ব্যবহার করা হয়েছিল, আর নতুন পরিস্থিতিতে একটা সংখ্যা ধারণক্ষমতার বাইরে চলে যায়।
শিক্ষা হলো, পুরনো code পুরনো অনুমান বয়ে আনে, নতুন জায়গায় আবার পরীক্ষা করতে হয়।
দ্বিতীয় ঘটনা Knight Capital, দুই হাজার বারো সাল।
Deploy এর সময় আটটা server এর একটায় পুরনো code রয়ে যায়।
প্রায় পঁয়তাল্লিশ মিনিটে কোম্পানি প্রায় চুয়াল্লিশ কোটি ডলার হারায়।
শিক্ষা হলো, deploy এর ধারাবাহিকতা আর kill switch, মানে জরুরি বন্ধের বোতাম, এগুলো কাগজপত্র নয়, engineering।
আর software কেন bridge এর মতো নয়, সেটাও বোঝো।
Bridge এর নকশা প্রায় বদলায় না, software এর requirement প্রতিদিন বদলায়।
Software কপি করা ফ্রি, কিন্তু বদলানো দামি।
জটিলতা চোখে দেখা যায় না, মানুষের মাথায় থাকে।
তাই আমরা প্রথম delivery র চেয়ে বদলানোর সহজতাকে গুরুত্ব দিই।

## [en] Interview line

Software engineering exists because software fails from wrong requirements, growing complexity, change, coordination, and production reality. Every practice I use maps to one of those risks.

## [bn] এই লাইনের মানে

মানে, software ভাঙে ভুল requirement, বাড়তি জটিলতা, পরিবর্তন, সমন্বয়ের অভাব আর production এর বাস্তবতায়।
আমার প্রতিটা অভ্যাস এই ঝুঁকিগুলোর একটার জবাব।

## [bn] পুরো মানচিত্র আর SDLC

এবার পুরো মানচিত্রটা আট ভাগে ভাগ করো।
এক, requirement, সমস্যাটা কী, কার জন্য, সফল মানে কী।
দুই, design, অংশগুলো কী, কীভাবে কথা বলবে, ভাঙলে কী হবে।
তিন, code লেখা।
চার, testing, প্রমাণ করা যে চলছে আর চলবে।
পাঁচ, deploy আর operation, নিরাপদে user এর কাছে পৌঁছানো আর চালু রাখা।
ছয়, process, কে কী করবে, কবে, বদলালে কীভাবে মানিয়ে নেবে।
সাত, মানুষ আর যোগাযোগ, সিদ্ধান্ত আর শেখা।
আট, quality, দ্রুত কিনা, নিরাপদ কিনা, বড় হলে চলবে কিনা, খরচ কত।
Junior শুধু তিন নম্বরটা দেখে।
Senior আটটাতেই ঘোরে, আর বের করে এখনকার ঝুঁকিটা কোন এলাকায়।
এবার SDLC, মানে software এর জীবনচক্র।
ছয়টা ধাপ, প্রতিটা ধাপে একটা করে আসল জিনিস, যাকে বলে artifact।
Requirement ধাপের artifact হলো acceptance criteria, মানে কোন শর্তে কাজটা সফল ধরা হবে।
Design ধাপের artifact হলো schema, API contract, আর ADR, মানে সিদ্ধান্তের লিখিত রেকর্ড।
Build ধাপের artifact হলো পরীক্ষিত pull request।
Test ধাপের artifact হলো test suite আর QA র সই।
Deploy ধাপের artifact হলো version tag সহ release, আর rollback এর উপায়।
Operate ধাপের artifact হলো dashboard, alert, runbook।
মনে রাখো, artifact না থাকলে ধাপটা আসলে হয়নি, শুধু কথা হয়েছে।
আর Agile দলে এই ধাপগুলো মাসব্যাপী গেট নয়।
একটা তিন দিনের কাজের মধ্যেই পুরো চক্রটা ছোট করে ঘোরে।
আরেকটা সত্য শোনো।
লম্বা জীবনের software এ মোট খরচের বড় অংশ, সাধারণভাবে ষাট থেকে আশি শতাংশের কথা বলা হয়, যায় পরে বদলানো আর রক্ষণাবেক্ষণে।
Code লেখার চেয়ে code পড়া হয় অনেক বেশি।
তাই পরিষ্কার নাম, test, ছোট module, এগুলো বিলাসিতা নয়, টাকা বাঁচানো।

## [en] Interview line

For each SDLC phase I can name the artifact, acceptance criteria, ADR and API contract, tested pull request, release tag with rollback, dashboards and runbooks. A phase without an artifact did not happen.

## [bn] এই লাইনের মানে

মানে, SDLC র প্রতিটা ধাপের প্রমাণ আমি নাম ধরে বলতে পারি।
Artifact ছাড়া ধাপটা আসলে হয়নি।

## [bn] Requirement এর দুই রূপ

Requirement দুই রকম।
Functional মানে system কী করবে।
যেমন tenant admin tax সহ invoice তৈরি করতে পারবে।
Non-functional মানে কত ভালো করবে।
কত দ্রুত, কত শতাংশ সময় চালু, কতটা নিরাপদ, কত user পর্যন্ত চলবে।
দ্বিতীয়টা architecture ঠিক করে দেয়।
কেউ যদি বলে, দ্রুত আর scalable বানাও, তুমি জিজ্ঞেস করবে, কত দ্রুত, p95 কত, কত user, কবে নাগাদ, বাজেট কত।
আর non-goal লিখবে, মানে এই version এ যা বানাচ্ছ না।
যেমন, প্রথম version এ SMS নেই।
এই এক লাইন পরে অনেক ঝগড়া বাঁচায়।
আর টাকার হিসাব সবসময় পূর্ণসংখ্যায়, পয়সা বা cent এ রাখবে, কখনো float এ নয়।
কারণ দশমিকের হিসাব computer এ হুবহু মেলে না।

## [en] Interview line

I separate functional requirements from non-functional ones with numbers, write acceptance criteria and non-goals, and prototype the uncertain parts before estimating.

## [bn] এই লাইনের মানে

মানে, আমি সংখ্যাসহ non-functional requirement আলাদা করি, acceptance criteria আর non-goal লিখি, আর অনিশ্চিত অংশ estimate এর আগেই prototype করি।

## [bn] কে কোন কাজ করে, আর senior মানে কী

এবার role এর মানচিত্র।
Frontend user যা দেখে আর ছোঁয়, সেটার মালিক।
Backend ব্যবসার নিয়ম, data আর API র মালিক।
Full-stack একটা feature শুরু থেকে শেষ পর্যন্ত পৌঁছে দেয়।
Mobile ফোনের app, offline sync, store release সামলায়।
DevOps build আর deploy এর নলকূপ ঠিক রাখে।
SRE নির্ভরযোগ্যতার মালিক, তার হাতে থাকে error budget।
QA প্রমাণ করে quality আছে কিনা, ঝুঁকি খুঁজে বের করে।
Data engineer pipeline আর warehouse সামলায়।
ML engineer model কে product এ বসায়, eval আর খরচ মাপে।
Security engineer হুমকি আর প্রতিরক্ষা দেখে।
Embedded hardware এর ওপর software চালায়।
Game developer প্রতি সেকেন্ডে ষাট frame এর হিসাব রাখে, মানে frame প্রতি প্রায় ষোলো দশমিক ছয় millisecond।
Platform engineer অন্য developer দের জন্য সহজ রাস্তা বানায়।
Architect অনেক system জুড়ে দিক ঠিক করে।
আর product manager বলে কী বানাব আর কেন, designer বলে user কীভাবে ব্যবহার করবে, support সবার আগে bug এর খবর পায়।
দলে যোগ দেওয়ার আগে জিজ্ঞেস করবে, কোন row এর মালিক কে।
বিশেষ করে, DevOps কে সামলায়, QA আছে নাকি developer রাই test করে।
এগুলো senior এর প্রশ্ন, আর নিজেকে বাঁচানোর প্রশ্নও।
এবার full-stack এর সৎ মডেল।
T-shaped মানে এক জায়গায় গভীর, বাকি জায়গায় কাজ চালানোর মতো চওড়া।
যেমন backend আর data তে গভীর, frontend এ শক্ত, DevOps আর security তে কাজ চালানোর জ্ঞান।
সব জায়গায় expert দাবি করলে interviewer সবচেয়ে দুর্বল জায়গাটা ধরে টান দেবে।
এবার seniority র সিঁড়ি।
Junior নির্দিষ্ট task শেষ করে, যেখানে ticket পরিষ্কার।
Mid একটা feature এর মালিক হয়।
Senior একটা system বা product এলাকার ফলাফলের মালিক হয়, অস্পষ্ট সমস্যা নিয়েও।
Staff অনেক দলের প্রযুক্তিগত দিক ঠিক করে।
Principal পুরো কোম্পানির বহু বছরের বাজি ঠিক করে।
পদবি বাড়লে তিনটা জিনিস বাড়ে।
দায়িত্বের আকার, অস্পষ্টতা সামলানোর ক্ষমতা, আর অন্যের কাজ সহজ করার ক্ষমতা।
বছর শুধু দরজা খোলে, scope এর গল্পই ঘর জেতে।
পাঁচ বছর মানে হতে পারে এক বছর পাঁচবার।

## [en] Interview line

Seniority is scope, ambiguity, and leverage. A junior completes defined tasks. A senior owns a system's outcomes under uncertainty and makes the whole team faster.

## [bn] এই লাইনের মানে

মানে, seniority হলো দায়িত্বের আকার, অস্পষ্টতা সামলানো, আর অন্যের কাজ সহজ করা।
Junior নির্দিষ্ট task শেষ করে, senior অনিশ্চয়তার মধ্যে system এর ফলাফলের মালিক হয়।

## [bn] Principles, প্রথমে SOLID

এবার principles।
প্রতিটা principle একটা আসল ব্যথা থেকে এসেছে।
নাম মুখস্থ নয়, লঙ্ঘনের উদাহরণ আর ঠিক করার উপায় জানো।
SOLID এর পাঁচটা অক্ষর একে একে শোনো।
S, Single Responsibility।
একটা class এর বদলানোর কারণ একটাই হবে।
যদি একটা service tax হিসাব করে, PDF বানায়, email পাঠায়, আবার database এও লেখে, তাহলে বদলানোর কারণ চারটা, আর একটা বদলালে বাকিগুলো ভাঙার ঝুঁকি।
ঠিক হলো ভাগ করা, tax calculator আলাদা, PDF আলাদা, mailer আলাদা।
O, Open Closed।
নতুন feature যোগ হবে পুরনো code না ভেঙে।
যদি payment gateway অনুযায়ী if else এর শিকল ছয়টা file এ ছড়িয়ে থাকে, নতুন gateway এলেই ছয় জায়গায় হাত দিতে হয়।
ঠিক হলো strategy pattern, একটা interface, প্রতিটা gateway র আলাদা class, নতুন মানে নতুন file, পুরনো logic এ হাত নয়।
L, Liskov Substitution।
Subtype কে বাবার জায়গায় বসালে আচরণ ভাঙবে না।
Square কে Rectangle এর সন্তান বানালে width বদলালে height ও বদলে যায়, প্রত্যাশা ভাঙে।
ঠিক হলো, আচরণ আলাদা হলে inheritance নয়, composition।
I, Interface Segregation।
একটা মোটা interface এর বদলে অনেক ছোট interface।
Worker interface এ work, eat, sleep থাকলে robot কে ভুয়া eat লিখতে হয়।
ভাগ করে দাও।
D, Dependency Inversion।
নির্ভরতা থাকবে abstraction এর ওপর, নির্দিষ্ট জিনিসের ওপর নয়।
Service এর ভেতরে সরাসরি database বানালে test এ fake দেওয়া যায় না।
বাইরে থেকে interface inject করো, test এ fake, production এ আসল।
আর সাবধান, SOLID ধর্ম নয়।
তিরিশ লাইনের script এ বারোটা file বানালে সেটা বাড়াবাড়ি।
দ্বিতীয় variation যখন আসে, তখনই এই নিয়মগুলো দাম দেয়।

## [en] Interview line

SOLID keeps change local. One responsibility per module, extend by adding code not editing it, subtypes honour the parent contract, small interfaces, and dependencies point at abstractions I can fake in tests.

## [bn] এই লাইনের মানে

মানে, SOLID পরিবর্তনকে ছোট জায়গায় আটকে রাখে।
এক module এক দায়িত্ব, পুরনো code না বদলে নতুন যোগ, ছোট interface, আর নির্ভরতা abstraction এর ওপর।

## [bn] DRY, KISS, YAGNI আর বাকি principles

DRY মানে একই জ্ঞান দুই জায়গায় রাখবে না।
খেয়াল করো, জ্ঞান, লাইন নয়।
Tax এর হার পনেরো শতাংশ চারটা file এ লেখা থাকলে হার বদলালে চার জায়গা খুঁজতে হয়, একটা বাদ পড়লেই invoice মিলবে না।
কিন্তু দেখতে একরকম দুটো validation যদি আলাদা ব্যবসার নিয়ম হয়, জোর করে মেলালে coupling বাড়ে।
নিয়ম হলো rule of three, দুইবার duplicate চলবে, তৃতীয়বারে abstract করো।
KISS মানে সহজ রাখো, বিরক্তিকর সহজ সমাধানটাই পছন্দ করো।
পঞ্চাশ user এর admin panel এর জন্য জটিল architecture বানানো বুদ্ধিমানের কাজ নয়।
YAGNI মানে এখন লাগবে না এমন জিনিস বানাবে না।
তিনজন user এর product এর জন্য plugin system বানানো টাকা নষ্ট।
তবে সস্তা seam রাখা যায়, যেমন প্রথম দিন থেকেই tenant পরিচয় আর currency column রাখা, কিন্তু conversion engine নয়।
এবার তিনটা শব্দ যা সব design এর পেছনে।
Separation of concerns, আলাদা কাজ আলাদা জায়গায়।
Cohesion, এক module এর ভেতরের জিনিসগুলো পরস্পর সম্পর্কিত কিনা।
Coupling, module গুলো একে অপরের সঙ্গে কতটা আটকে আছে।
লক্ষ্য এক লাইনে, ভেতরে high cohesion, বাইরে low coupling।
মাপার সহজ উপায়, discount code যোগ করতে কয়টা file বদলাতে হয়।
দুই তিনটা হলে সুস্থ, পনেরোটা হলে coupling এর সমস্যা।
Abstraction মানে জটিলতা লুকিয়ে সহজ মুখ দেখানো।
Encapsulation মানে ভেতরের অবস্থা বাইরে থেকে সরাসরি বদলাতে না দেওয়া, নিয়ম মেনে বদলাতে হয়।
টাকা, status, permission যেখানে, সেখানে encapsulation জরুরি।
যাতে কেউ invoice এর status সরাসরি paid বসিয়ে টাকার অঙ্ক ঋণাত্মক করে দিতে না পারে।
এবার production এর তিন principle।
Fail fast, ভুল হলে সঙ্গে সঙ্গে জোরে ব্যর্থ হও, চুপচাপ এগিয়ে যেয়ো না।
Idempotency, একই অনুরোধ দুইবার গেলেও ফল একবারের মতো।
Payment webhook দুইবার আসা স্বাভাবিক ঘটনা, idempotency না থাকলে tenant দুইবার credit পাবে, হিসাব মিলবে না।
সমাধান হলো প্রতিটা ঘটনার অনন্য পরিচয়ে unique বাধা, আর প্রয়োগের আগে যাচাই।
Least privilege, যার যতটুকু ক্ষমতা দরকার ঠিক ততটুকু, যাতে চাবি ফাঁস হলেও ক্ষতি ছোট থাকে।
আর মনে রাখো, queue সাধারণত at least once delivery দেয়, মানে বার্তা একবারের বেশি আসতে পারে।
Exactly once প্রায় গল্পকথা, তাই consumer কে idempotent বানাতেই হয়।

## [en] Interview line

DRY protects knowledge, not lines. KISS prefers the boring solution. YAGNI refuses imagined futures. And I design for high cohesion inside modules and low coupling between them.

## [bn] এই লাইনের মানে

মানে, DRY জ্ঞানকে রক্ষা করে লাইনকে নয়, KISS সহজ সমাধান পছন্দ করে, YAGNI কল্পনার ভবিষ্যৎ বানাতে মানা করে।
আর module এর ভেতরে cohesion বেশি, বাইরে coupling কম রাখি।

## [en] Interview line

I fail fast at boundaries, make every money or message operation idempotent because retries are guaranteed, and grant least privilege so a leaked key has a small blast radius.

## [bn] এই লাইনের মানে

মানে, আমি সীমানায় fail fast করি, টাকার প্রতিটা কাজ idempotent করি কারণ retry হবেই, আর least privilege দিই যাতে চাবি ফাঁস হলেও ক্ষতি ছোট থাকে।

## [bn] Architecture, monolith থেকে microservices

এবার architecture।
মানে system কে কীভাবে ভাগ করবে, আর অংশগুলো কীভাবে কথা বলবে।
Monolith মানে একটাই app, একটাই deploy, সাধারণত একটাই database।
Modular monolith মানে একটাই deploy, কিন্তু ভেতরে পরিষ্কার module সীমানা, এক module অন্য module এর table এ সরাসরি হাত দেয় না।
Microservices মানে অনেক ছোট service, আলাদা deploy, প্রত্যেকে নিজের data র মালিক, network দিয়ে কথা বলে।
Microservices আসলে সাংগঠনিক আকারের সমস্যা সমাধান করে।
যখন ত্রিশ পঞ্চাশ engineer একে অপরের পায়ে পা দেয়, তখন আলাদা deploy দরকার হয়।
চারজন engineer এর দলে microservices মানে পণ্যের চেয়ে নলকূপে বেশি সময়।
আর billing এর মতো জায়গায় যেখানে invoice, payment, ledger এক transaction এ মিলতে হয়, এক database এ সেটা সহজ, ছড়িয়ে গেলে সেটা গবেষণার বিষয় হয়ে যায়।
তাই default হলো modular monolith।
আলাদা করবে তখনই, যখন মাপা শর্ত মেলে।
যেমন deploy এর লাইনে দল একদিনের বেশি আটকে থাকে, বা একটা module এর বাকিদের চেয়ে দশগুণ resource লাগে, বা এক অংশের ভাঙনে বারবার পুরো system পড়ে।
Voice call processing এর মতো অংশ আলাদাভাবে বাড়ে বলে সেটা আলাদা করা যায়, billing থাকে monolith এ।
এটাই hybrid, বিশুদ্ধতার চেয়ে বাস্তব।
Serverless মানে code চলে অনুরোধ এলে, server তুমি চালাও না, ব্যবহার অনুযায়ী বিল।
হঠাৎ বাড়া ছোট কাজে দারুণ, যেমন রাতের report বা webhook।
কিন্তু লম্বা voice call বা স্থির বেশি traffic এ মানায় না, আর প্রথম call এ cold start এর দেরি হতে পারে।
Event driven মানে অংশগুলো সরাসরি ডাকে না, ঘটনা ছাড়ে।
Invoice paid ঘটনা শুনে email যায়, ledger এ entry হয়, analytics আপডেট হয়।
Email provider এক ঘণ্টা বন্ধ থাকলেও queue ঘটনা ধরে রাখে, কিছু হারায় না।
তবে consumer idempotent হতে হবে, আর dead letter queue রাখতে হবে, নাহলে একটা খারাপ বার্তা চিরদিন ঘুরতে থাকবে।
Layered architecture মানে স্তরে স্তরে, UI, service, database।
Hexagonal মানে মাঝখানে ব্যবসার নিয়ম, চারপাশে adapter, নিয়ম কোনো framework চেনে না।
তাই pricing এর নিয়ম database ছাড়াই দুইশো test এ এক সেকেন্ডের কমে যাচাই করা যায়।
CQRS মানে লেখার model আর পড়ার model আলাদা।
Event sourcing মানে বর্তমান অবস্থা না রেখে সব ঘটনা রেখে দেওয়া।
দুটোই শক্তিশালী, দুটোই বেশিরভাগ app এর জন্য বাড়াবাড়ি।
বেশিরভাগ ক্ষেত্রে summary table আর audit log দিয়েই কাজ হয়ে যায়, জটিলতার এক শতাংশ খরচে।

## [en] Interview line

I start with a modular monolith, strict internal boundaries, one deploy, one database, and extract services only when team size or a proven hot spot pays for the distributed systems cost.

## [bn] এই লাইনের মানে

মানে, আমি modular monolith দিয়ে শুরু করি, ভেতরে কড়া সীমানা, এক deploy, এক database।
Service আলাদা করি শুধু যখন দলের আকার বা প্রমাণিত hot spot সেই জটিলতার দাম দেয়।

## [bn] Testing, কোন স্তরে কতটা

এবার testing।
Test মানে প্রমাণ, code বদলালেও পুরনো আচরণ ভাঙেনি।
Unit test একটা function একা পরীক্ষা করে, millisecond এ শেষ, হাজার হাজার থাকতে পারে।
Integration test আসল database সহ অংশগুলো জোড়া লাগিয়ে পরীক্ষা করে, tenant isolation এর মতো জিনিস এখানেই ধরা পড়ে।
End to end test user এর মতো পুরো যাত্রা browser এ চালায়, login থেকে payment পর্যন্ত।
Contract test দুই service এর চুক্তি রক্ষা করে।
Load test চাপে কেমন চলে দেখে।
Security test আক্রমণ ঠেকায় কিনা দেখে, যেমন এক tenant এর token দিয়ে অন্য tenant এর invoice পড়া যায় কিনা।
UAT মানে আসল user মেনে নেয় কিনা।
Pyramid এর নিয়ম, নিচে অনেক দ্রুত unit, মাঝে কিছু integration, উপরে অল্প end to end।
উল্টো হলে, মানে বেশিরভাগই ধীর end to end, suite পঁয়তাল্লিশ মিনিট লাগে, মাঝে মাঝে এমনিতেই fail করে, তখন দল লাল suite নিয়েই merge করে ফেলে, test থাকলেও কাজে আসে না।
লক্ষ্য রাখো, pull request এর পুরো suite দশ মিনিটের কম।
আর একশো শতাংশ coverage গর্বের বিষয় নয়, ঝুঁকি যেখানে সেখানে test, টাকা, permission, status বদল।
TDD মানে আগে ব্যর্থ test, তারপর code, তারপর পরিষ্কার করা।
নিয়ম জটিল হলে, যেমন টাকার হিসাব বা state machine, TDD দারুণ।
কিন্তু সাধারণ CRUD বা UI র সাজে জোর করে চালালে ধীর হয়।
Bug ঠিক করার সময় অবশ্য আগে ব্যর্থ test লিখবে সবসময়, তাতে প্রমাণ হয় bug টা সত্যিই ধরেছ।
BDD মানে ব্যবসার ভাষায় আচরণ লেখা, Given, When, Then।
যেমন, অপ পরিশোধিত invoice আছে, webhook দুইবার এল, তাহলে invoice একবারই paid হবে, ledger এ একটাই entry থাকবে।

## [en] Interview line

I test by failure class. Unit for rules, integration against a real database for wiring and tenant isolation, a few end to end journeys users actually take, and load and security checks where the risk lives.

## [bn] এই লাইনের মানে

মানে, আমি ব্যর্থতার ধরন অনুযায়ী test করি।
নিয়মের জন্য unit, আসল database সহ integration, user এর আসল যাত্রার জন্য কয়েকটা end to end, আর ঝুঁকি যেখানে সেখানে load আর security।

## [bn] Process, Agile, estimate, review, CI CD

এবার process।
Waterfall মানে ধাপে ধাপে, ফিরে আসা কঠিন, spec স্থির আর নিয়ম কড়া হলে মানায়।
Agile মানে ছোট ছোট চক্রে শিখে বদলানো, requirement বদলালে মানায়।
Scrum মানে নির্দিষ্ট sprint, নির্দিষ্ট ভূমিকা, নির্দিষ্ট ceremony।
Kanban মানে টানা প্রবাহ, একসঙ্গে চলমান কাজের সীমা বেঁধে দেওয়া।
Spiral মানে ঝুঁকি চালিত চক্র, নতুন প্রযুক্তি আর বড় ঝুঁকিতে।
বাছাইয়ের নিয়ম একটাই, অনিশ্চয়তা বেশি হলে চক্র ছোট।
Ceremony গুলো আসলে feedback চক্র।
Daily standup বাধা বের করে, পনেরো মিনিট।
Sprint review তে আসল চলমান software দেখানো হয়, slide নয়।
Retrospective এ দল নিজের process ভালো করে, একটা করে কাজ ঠিক করে।
Definition of Done মানে শুধু code নয়, test, review, deploy, documentation সব মিলিয়ে শেষ।
এবার estimation, যেখানে সবাই হোঁচট খায়।
Story point হলো আপেক্ষিক আকার, ঘণ্টা নয়।
Velocity দলের নিজের মাপকাঠি, অন্য দলের সঙ্গে তুলনা করা যায় না, ব্যক্তির বিচারেও ব্যবহার করা যায় না।
তিন বিন্দুর হিসাব অনিশ্চয়তা দেখায়, আশাবাদী, সম্ভাব্য আর হতাশাবাদী মিলিয়ে গড়।
Estimate ব্যর্থ হয় অজানা অজানা জিনিসের জন্য, আর চাপে দেওয়া একক সংখ্যার জন্য।
তাই estimate দেবে range এ, অনুমান লিখে।
অজানা অংশ আগে ছোট spike করে জেনে নেবে।
আর forecast, commitment, target, এই তিনটা আলাদা সংখ্যা রাখবে।
Code review মানে দোষ ধরা নয়, ঝুঁকি ধরা আর জ্ঞান ছড়ানো।
ছোট pull request, চারশো লাইনের কম হলে আসল review হয়, দুই হাজার লাইন হলে সবাই শুধু অনুমোদন দিয়ে দেয়।
ADR মানে সিদ্ধান্তের ডায়েরি, কী বাছলে, কেন, কী বাদ দিলে, কখন আবার ভাববে।
README এমন হবে যাতে নতুন মানুষ ত্রিশ মিনিটে system চালু করতে পারে।
Git এ trunk based মানে ছোট branch, ঘন ঘন merge, অসমাপ্ত কাজ feature flag এর পেছনে।
CI মানে প্রতিটা পরিবর্তন স্বয়ংক্রিয়ভাবে পরীক্ষা, লাল হলে merge বন্ধ।
CD মানে পরীক্ষিত জিনিস নিরাপদে পৌঁছানো, canary তে অল্প user আগে, তারপর সবাই, আর rollback মানে আগের version এ ফিরে যাওয়া কয়েক মিনিটে।

## [en] Interview line

I choose process by uncertainty, estimate in ranges with written assumptions, keep pull requests small with real reviews, and make deploys boring with trunk based development, CI, canary, and a tested rollback.

## [bn] এই লাইনের মানে

মানে, আমি অনিশ্চয়তা দেখে process বাছি, অনুমান লিখে range এ estimate করি, ছোট pull request এ আসল review রাখি, আর deploy কে বিরক্তিকর বানাই, মানে নিরাপদ আর নিয়মিত।

## [bn] Quality র সংখ্যা

এবার quality কে সংখ্যায় বদলাও।
Reliability মানে কত শতাংশ সময় চালু।
নিরানব্বই দশমিক নয় শতাংশ মানে মাসে প্রায় তেতাল্লিশ মিনিট বন্ধ থাকার বাজেট।
হিসাবটা মুখে করতে পারো, ত্রিশ দিনের মাসে তেতাল্লিশ হাজার দুইশো মিনিট, তার শূন্য দশমিক এক শতাংশই তেতাল্লিশ মিনিট।
Performance মানে p95 latency, গড় নয়, কারণ গড় কষ্টের লেজটা লুকিয়ে ফেলে।
Scalability মানে দশগুণ user এলে কী ভাঙবে, খরচ কত বাড়বে।
Maintainability মানে পরিবর্তন কত দ্রুত আর নিরাপদ, নতুন developer কত দিনে প্রথম pull request দেয়।
Security মানে কে কী করতে পারে, আর চাবি ফাঁস হলে ক্ষতি কতটুকু।
Usability মানে user সাহায্য ছাড়া কাজ শেষ করতে পারে কিনা।
এই গুণগুলো একে অপরের সঙ্গে ঝগড়া করে।
বেশি security মানে user এর জন্য বেশি ধাপ, বেশি caching মানে পুরনো data র ঝুঁকি।
Senior এর কাজ হলো কোন দুই তিনটা গুণ এই product এর জন্য সবচেয়ে জরুরি, সেটা সংখ্যা দিয়ে ঠিক করা, সব গুণের প্রতিশ্রুতি না দেওয়া।

## [en] Interview line

I turn quality into numbers, an SLO with an error budget, p95 latency under stated load, lead time for change, then trade attributes explicitly instead of promising all of them.

## [bn] এই লাইনের মানে

মানে, আমি quality কে সংখ্যায় বদলাই, error budget সহ SLO, নির্দিষ্ট load এ p95 latency, পরিবর্তনের lead time।
তারপর সব গুণের প্রতিশ্রুতি না দিয়ে স্পষ্টভাবে trade off করি।

## [bn] Senior এর মাথা, debt, refactoring, legacy

শেষ অংশ, senior এর মতো ভাবা।
Junior ভাবে, code চললেই হলো।
Senior ভাবে, সমস্যাটা কী, ভাঙলে কী হবে, খরচ কত, ফেরত নেওয়া যাবে কীভাবে।
একই ticket, দুই রকম প্রশ্ন।
Ownership মানে আমার অংশ শেষ নয়, ফলাফল পৌঁছেছে।
Trade off মানে প্রতিটা সিদ্ধান্তে কী পাচ্ছ আর কী ছাড়ছ, দুটোই নাম ধরে বলা।
কিছু দরজা একমুখী, যেমন database বাছাই বা public API, সেখানে ধীরে সিদ্ধান্ত নাও।
কিছু দরজা দ্বিমুখী, যেমন ভেতরের module ভাগ বা UI র সাজ, সেখানে দ্রুত এগোও।
Technical debt মানে আজকের shortcut এর কালকের সুদ।
কিছু ঋণ ইচ্ছা করে নেওয়া যায়, deadline আসল হলে, শোধের পরিকল্পনা লিখে।
কিছু ঋণ অজ্ঞতায় জমে, সেটাই বিপজ্জনক।
ঋণ শোধ করবে যেখানে পরিবর্তন সবচেয়ে বেশি, ঠান্ডা code এ ঋণ থাকলেও ক্ষতি কম।
Refactoring মানে বাইরের আচরণ একই রেখে ভেতরের গঠন ভালো করা, ছোট ছোট ধাপে, প্রতিবার test সবুজ।
Rewrite মানে পুরো নতুন করে লেখা, সেটা refactoring নয়।
Legacy code মানে পুরনো code নয়, test ছাড়া code।
সেই code এর ভেতরে বছরের পর বছর ব্যবসার নিয়ম জমে থাকে, যেগুলো কোথাও লেখা নেই।
তাই rewrite চাইলে সেই নিয়মগুলো production bug হয়ে ফিরে আসে।
সঠিক পথ হলো, আগে characterisation test দিয়ে বর্তমান আচরণ আটকাও, তারপর টুকরো টুকরো করে নতুন অংশ বসাও, পুরনোটা ধীরে ধীরে ছোট করো।
আয় বন্ধ হয় না, ঝুঁকিও হঠাৎ বাড়ে না।

## [en] Interview line

Technical debt is borrowing against future change speed. I borrow deliberately with a written repayment plan, refactor hot code in small test guarded steps, and treat legacy code as frozen business knowledge, not garbage.

## [bn] এই লাইনের মানে

মানে, technical debt হলো ভবিষ্যতের পরিবর্তনের গতির বিরুদ্ধে ধার।
আমি ইচ্ছা করে ধার নিলে শোধের পরিকল্পনা লিখে রাখি, গরম code ছোট ধাপে refactor করি, আর legacy code কে আবর্জনা নয়, জমে থাকা ব্যবসার জ্ঞান মানি।

## [bn] একটা feature এর পুরো যাত্রা, ধাপে ধাপে

এবার একটা আসল উদাহরণ পুরোটা হাঁটো।
ধরো SaaS product এ discount code যোগ করতে হবে।
Junior ভাববে, একটা input field আর একটা হিসাব, দুই দিনের কাজ।
Senior প্রথমে প্রশ্ন করবে।
Discount কে দেবে, tenant admin নাকি platform?
শতাংশ নাকি নির্দিষ্ট টাকা?
একসঙ্গে দুটো code চলবে কিনা?
মেয়াদ শেষ হলে কী হবে, ব্যবহারের সীমা আছে কিনা?
Tax এর আগে না পরে discount বসবে?
Refund হলে discount এর টাকা ফেরত যাবে কিনা?
এই প্রশ্নগুলোর উত্তর না পেলে estimate দেওয়াই ভুল।
তারপর design।
Schema তে discount code এর table, কোন tenant এর, মেয়াদ, সীমা, কতবার ব্যবহৃত।
Invoice এ কোন code ব্যবহার হয়েছে তার রেকর্ড, যাতে পরে হিসাব মেলানো যায়।
API তে code যাচাই করার endpoint, ভুল code এ পরিষ্কার error।
আর সবচেয়ে জরুরি, একই code দুইজন একসঙ্গে ব্যবহার করলে সীমা যেন না ছাড়ায়, সেখানে transaction আর lock এর হিসাব।
তারপর code, ছোট ছোট pull request এ।
তারপর test, টাকার হিসাবের unit test, tenant isolation এর integration test, আর পুরো কেনার যাত্রার একটা end to end test।
তারপর review, যেখানে সহকর্মী জিজ্ঞেস করবে, এই জায়গায় tenant যাচাই কোথায়।
তারপর deploy, feature flag এর পেছনে, প্রথমে একটা tenant, তারপর সবাই।
তারপর dashboard, কত code ব্যবহার হচ্ছে, error বাড়ছে কিনা।
দেখলে, একটা ছোট feature আটটা এলাকাতেই ছুঁয়ে গেল।
এই পুরো যাত্রাটা মুখে বলতে পারলে interviewer বুঝবে তুমি সত্যিই product পৌঁছে দিয়েছ।

## [en] Interview line

A small feature touches all eight areas, requirements, design, code, tests, deployment, process, people, and quality. Estimating only the coding part is how two day tasks become two week tasks.

## [bn] এই লাইনের মানে

মানে, ছোট feature ও আটটা এলাকাই ছোঁয়।
শুধু coding এর হিসাব করলেই দুই দিনের কাজ দুই সপ্তাহ হয়ে যায়।

## [bn] Estimate এর হিসাবটা হাতে কলমে

এবার estimate এর হিসাবটা সংখ্যা দিয়ে করো।
ধরো payment gateway যোগ করতে হবে।
আশাবাদী হিসাব দুই দিন, সব ঠিকঠাক চললে।
সম্ভাব্য হিসাব ছয় দিন, sandbox পেতে দেরি, webhook এর অদ্ভুত আচরণ, refund এর পথ।
হতাশাবাদী হিসাব পনেরো দিন, bank এর অনুমোদন আটকে গেলে।
তিন বিন্দুর সূত্র, আশাবাদী যোগ চার গুণ সম্ভাব্য যোগ হতাশাবাদী, ভাগ ছয়।
দুই যোগ চব্বিশ যোগ পনেরো, মোট একচল্লিশ, ভাগ ছয়, প্রায় সাত দিন।
এবার তুমি client কে দুই দিন বলবে না, বলবে পাঁচ থেকে নয় দিন, অনুমানগুলো নাম ধরে।
Sandbox সময়মতো পেলে নিচের দিকে, আটকালে উপরের দিকে।
এই range টাই পরিকল্পনা, একক সংখ্যাটাই ফাঁদ।
আর নিজের পুরনো হিসাব মিলিয়ে দেখবে।
তোমার তিন দিনের কাজ যদি গড়ে পাঁচ দিনে শেষ হয়, তাহলে নিজের হিসাবকে সেই অনুপাতে বাড়িয়ে বলবে, লুকিয়ে নয়, খোলাখুলি।
এটাকে বলে calibration, নিজের আশাবাদকে মাপা।

## [en] Interview line

I estimate in ranges with named assumptions, spike the unknowns first, and calibrate against my own past estimates. A single optimistic number is not an estimate, it is a trap.

## [bn] এই লাইনের মানে

মানে, আমি অনুমান নাম ধরে range এ estimate করি, অজানা অংশ আগে spike করি, আর নিজের পুরনো হিসাবের সঙ্গে মিলিয়ে ঠিক করি।
একটা আশাবাদী সংখ্যা estimate নয়, ফাঁদ।

## [bn] Architecture বাছাইয়ের প্রশ্নগুলো

Architecture বাছতে গেলে নিজেকে ছয়টা প্রশ্ন করবে।
এক, দল কতজন, দক্ষতা কেমন।
দুই, consistency কতটা শক্ত লাগবে, টাকা বা মজুদের হিসাব আছে কিনা।
তিন, traffic এর আকার কেমন, স্থির নাকি হঠাৎ বাড়ে, পড়া বেশি নাকি লেখা বেশি।
চার, deploy নিয়ে আজ সত্যিই কষ্ট হচ্ছে কিনা, মাপা কষ্ট, কল্পনা নয়।
পাঁচ, operation এর পরিপক্বতা কেমন, monitoring আছে কিনা, রাতে ডাক পেলে কে উঠবে।
ছয়, বাজেট কত।
এই ছয় উত্তরের ওপর দাঁড়িয়ে সিদ্ধান্ত নেবে, ADR এ লিখে রাখবে, আর কোন শর্তে সিদ্ধান্ত বদলাবে তাও লিখবে।
তখন কেউ microservices এর কথা তুললে তুমি fashion নিয়ে তর্ক করবে না, সংখ্যা দেখাবে।
আমাদের দল ছয়জন, billing এ transaction লাগে, deploy নিয়ে মাপা কষ্ট এখনো নেই, তাই modular monolith।
শর্ত বদলালে আমিই প্রথমে আলাদা করার প্রস্তাব দেব।
এই বাক্যটাই senior বাক্য।

## [en] Interview line

I choose architecture from team size, consistency needs, traffic shape, and operations maturity, and I write the extraction triggers in an ADR so the decision can change when measurements do.

## [bn] এই লাইনের মানে

মানে, আমি architecture বাছি দলের আকার, consistency র দরকার, traffic এর আকার আর operation এর পরিপক্বতা দেখে।
আর ADR এ লিখে রাখি কখন সিদ্ধান্ত বদলাব।

## [bn] এক সপ্তাহ senior এর জীবন

শেষে একটা ছবি দেখো, senior এর এক সপ্তাহ কেমন যায়।
সোমবার সকালে dashboard দেখা, weekend এ error বেড়েছে কিনা।
তারপর design আলোচনা, নতুন feature এর সীমানা ঠিক করা।
মঙ্গলবার code, কিন্তু তার আগে পুরনো code পড়া, কারণ বদলানোর আগে বুঝতে হয়।
বুধবার দুটো pull request review, একটায় tenant যাচাই বাদ পড়েছিল, সেটা ধরা পড়ল production এর আগেই।
বৃহস্পতিবার junior সহকর্মীর সঙ্গে বসা, তার আটকে থাকা সমস্যাটা ভেঙে দেওয়া।
শুক্রবার deploy, canary তে অল্প user, dashboard এ চোখ, তারপর সবার জন্য খুলে দেওয়া।
মাঝখানে একটা incident, আগে সামলানো, তারপর কারণ খোঁজা, তারপর যাতে আবার না হয় তার ব্যবস্থা।
খেয়াল করো, code লেখা সপ্তাহের একটা অংশ, কিন্তু প্রতিটা অংশই ফলাফলের দিকে।
এই ছবিটা মাথায় রাখলে interview এর যেকোনো প্রশ্নে তুমি আসল কাজের গল্প বলতে পারবে, মুখস্থ সংজ্ঞা নয়।

## [en] Interview line

A senior week is part coding, part design, part review, part mentoring, and part operations. The common thread is owning outcomes, not just my own diff.

## [bn] এই লাইনের মানে

মানে, senior এর সপ্তাহে code, design, review, mentoring আর operation সবই থাকে।
সাধারণ সূত্র একটাই, শুধু নিজের diff নয়, ফলাফলের মালিক হওয়া।

## [bn] সংখ্যাগুলো একবার ঝালিয়ে নাও

এবার সংখ্যাগুলো একবার মুখে মুখে ঝালিয়ে নাও, কারণ interview তে সংখ্যাই প্রমাণ।
নিরানব্বই দশমিক নয় শতাংশ uptime মানে মাসে তেতাল্লিশ মিনিট বন্ধের বাজেট।
নিরানব্বই দশমিক পাঁচ মানে প্রায় সাড়ে তিন ঘণ্টা।
p95 মানে শতকরা পঁচানব্বইটা অনুরোধ এই সময়ের চেয়ে দ্রুত, বাকি পাঁচটা ধীর, আর সেই ধীররাই অভিযোগ করে।
Pull request চারশো লাইনের কম হলে আসল review হয়।
Test suite দশ মিনিটের কম হলে দল সেটা চালায়, বেশি হলে এড়িয়ে যায়।
Discount এর হিসাব, tax এর হার, এই জ্ঞান এক জায়গায় থাকবে, চার জায়গায় নয়।
টাকা সবসময় পয়সার পূর্ণসংখ্যায়।
Refactoring এর বাজেট মোট ক্ষমতার দশ থেকে বিশ শতাংশের মতো, না হলে ঋণের সুদ জমতেই থাকে।
আর estimate সবসময় range এ, অনুমানসহ।
এই সংখ্যাগুলো আঙুলের ডগায় থাকলে যেকোনো প্রশ্নের উত্তরে ওজন আসবে।

## [en] Interview line

Ninety nine point nine percent availability allows about forty three minutes of downtime a month. I quote p95 latency, not averages, keep pull requests under roughly four hundred lines, and keep the test suite under ten minutes.

## [bn] এই লাইনের মানে

মানে, নিরানব্বই দশমিক নয় শতাংশ মানে মাসে প্রায় তেতাল্লিশ মিনিট বন্ধের বাজেট।
আমি গড় নয় p95 বলি, pull request ছোট রাখি, test suite দশ মিনিটের কম রাখি।

## [bn] একটা bug এর গল্প, junior আর senior

শেষ উদাহরণটা একটা bug দিয়ে বোঝো।
খবর এল, মাঝে মাঝে invoice এর মোট টাকা মিলছে না।
Junior সরাসরি code এ ঝাঁপ দেবে, যেখানে ভুল মনে হয় সেখানে ঠিক করে দেবে।
Senior আগে bug টা আবার ঘটাবে, কোন invoice এ, কোন শর্তে।
তারপর দেখবে discount দুইবার বসছে কিনা, webhook দুইবার এসেছে কিনা, tax এর গোল করা, মানে rounding, কোথায় হচ্ছে।
কারণ খুঁজে পেলে শুধু ওই জায়গা ঠিক করবে না, একই ধরনের ভুল অন্য জায়গায় আছে কিনা খুঁজবে।
তারপর regression test লিখবে, যাতে এই bug আর ফিরতে না পারে।
আর দলকে জানাবে, কী হয়েছিল, কী বদলাল, কীভাবে ধরা পড়বে ভবিষ্যতে।
একই bug, দুই রকম কাজ।
প্রথমটা শুধু আজকের সমস্যা সারায়, দ্বিতীয়টা পুরো ধরনটাই বন্ধ করে।
Interview তে এই গল্পের ধরনটাই তোমাকে senior প্রমাণ করবে।

## [en] Interview line

When a bug appears, I reproduce it, find the root cause, check for siblings of the same bug, add a regression test, and communicate what changed. Fixing the symptom once is not the same as closing the class.

## [bn] এই লাইনের মানে

মানে, bug এলে আমি আগে আবার ঘটাই, মূল কারণ খুঁজি, একই ধরনের ভুল অন্য জায়গায় আছে কিনা দেখি, regression test যোগ করি, আর সবাইকে জানাই।
শুধু লক্ষণ সারানো আর পুরো ধরন বন্ধ করা এক নয়।

## [bn] এবার hostile প্রশ্ন, চাপের মধ্যে শান্ত উত্তর

এবার কয়েকটা hostile প্রশ্ন শোনো।
Interviewer ইচ্ছা করে তোমাকে চাপে ফেলবে, খোঁচা দেবে।
তোমার কাজ রাগ করা নয়, আত্মরক্ষাও নয়।
শান্তভাবে সংখ্যা আর উদাহরণ দিয়ে উত্তর দেওয়া।

## [en] Hostile follow-up

Software engineering is just coding with meetings. Convince me otherwise in sixty seconds.

## [en] Your answer

Coding is maybe a third of the cost of a long lived product. The rest is discovering the right requirement, changing the system safely for years, coordinating a team, and operating it under failure. Knight Capital did not die from bad typing. It died from deployment inconsistency and no kill switch. Those are engineering failures, and controlling them is my job. Meetings that do not reduce a named risk, I cut too.

## [bn] কেন এই উত্তরটা কাজ করে

তুমি তর্কে জড়ালে না, খরচের হিসাব দিলে।
আসল ঘটনার নাম নিলে, আর শেষে নিজেও অপ্রয়োজনীয় meeting বাদ দাও বললে।
এতে বোঝা যায় তুমি ceremony র পূজারি নও, ঝুঁকির হিসাব রাখো।

## [en] Hostile follow-up

Why are you not using microservices? Everyone serious does.

## [en] Your answer

For our size, single digit engineers and billing that needs transactions across invoice, payment, and ledger, microservices would buy independent scaling we do not need and charge us distributed transactions, tracing, and many pipelines. We run a modular monolith with enforced boundaries, so extraction stays cheap. My triggers are written down. Deploy queue blocking teams for over a day, one module needing ten times the resources, or repeated blast radius incidents. Voice processing already crossed the scaling trigger, so that piece is separate.

## [bn] কেন এই উত্তরটা কাজ করে

Fashion এর জবাব সংখ্যায় দিলে, দল কতজন, consistency কতটা দরকার।
আর শর্ত বদলালে সিদ্ধান্ত বদলাবে, সেটাও বললে।
শর্তসাপেক্ষ উত্তরই senior উত্তর।

## [en] Hostile follow-up

Your estimate was three days. It took eight. Why should we trust your estimates?

## [en] Your answer

Because I estimated the happy path as a single number, and that was my error. Sandbox access took three days and the refund scope was hidden. Now I estimate in ranges with written assumptions, spike the unknowns first, and track my estimate against actuals to calibrate. For that kind of integration I would now quote five to nine days, with the assumption named, and flag the risk on day one instead of day four.

## [bn] কেন এই উত্তরটা কাজ করে

অজুহাত দিলে না, নিজের ভুলটা আগে নিলে।
তারপর ব্যবস্থা কী বদলালে সেটা বললে।
দায় নেওয়াই বিশ্বাস ফেরায়।

## [en] Hostile follow-up

Tests slow us down. We ship faster without them, right?

## [en] Your answer

For the first weeks, yes. Then every change risks breaking money or tenant isolation, releases need manual regression, and velocity collapses under fear. Tests are what let us deploy daily instead of monthly. I am not asking for one hundred percent coverage. Unit tests on rules, integration on tenant isolation and payments, a dozen end to end journeys, suite under ten minutes. That is insurance priced in minutes against incidents priced in nights and churn.

## [bn] কেন এই উত্তরটা কাজ করে

প্রথমে আংশিক সত্য মেনে নিলে, তাতে বিশ্বাস বাড়ে।
তারপর সময়ের হিসাব দিলে, আজকের মিনিট বনাম কালকের রাত জাগা incident।

## [en] Hostile follow-up

The client wants it Friday. Cut the tests and the review, just ship it.

## [en] Your answer

I can hit Friday with a smaller slice. Core flow with tests and review intact, secondary reports next week behind a flag. Cutting tenant isolation tests on a billing change risks a data leak that costs the client, not just the deadline. If the Friday scope is truly fixed, I need that risk accepted in writing by the decision maker, with a rollback plan and monitoring. My recommendation stays, cut scope, never the safety floor.

## [bn] কেন এই উত্তরটা কাজ করে

শুধু না বললে না, বিকল্প দিলে।
Quality কাটা নয়, scope কাটা, এই এক লাইনেই senior বিচার বোঝা যায়।
আর ঝুঁকি নিতেই হলে লিখিত দায়িত্বের কথা বললে।

## [en] Hostile follow-up

You are full-stack, so you are mediocre at everything, correct?

## [en] Your answer

Full-stack done badly is that. Done properly it is T-shaped. I am deep in backend and data, API design, Postgres, queues, idempotency. Solid in React and Next frontend. Working level in DevOps and security. The value is shipping a feature end to end without handoff queues and designing the seams well. For deep Kubernetes, advanced animation, or model training, I bring a specialist and say so early.

## [bn] কেন এই উত্তরটা কাজ করে

গভীরতা কোথায়, শক্তি কোথায়, সীমা কোথায়, তিনটাই পরিষ্কার বললে।
সীমা স্বীকার করায় বাকি দাবিগুলো বিশ্বাসযোগ্য হয়।

## [en] Hostile follow-up

This legacy code is garbage. Rewrite it in the new framework, two weeks, yes?

## [en] Your answer

That code encodes years of billing rules nobody has written down. A two week rewrite would rediscover them as production bugs. My plan is characterisation tests pinning current totals on real historical cases, extract pricing and tax behind the existing interface, and migrate slice by slice with the old path as fallback. In two weeks I can deliver the test setup plus the first extracted module, measurably safer. A full rewrite estimate comes after rule discovery, not before.

## [bn] কেন এই উত্তরটা কাজ করে

Interviewer কে খুশি করতে code কে আবর্জনা বললে না।
সম্মান আর পদ্ধতি, দুটোই দেখালে।
দুই সপ্তাহে কী দেওয়া যায় সেটাও স্পষ্ট বললে।

## [en] Hostile follow-up

Agile is an excuse for no planning. And your velocity dropped. Are you slacking?

## [en] Your answer

Agile plans in short cycles because requirements move. We still estimate, set a sprint goal, and review working software with stakeholders. Velocity is a forecasting ruler for the team, not an individual performance metric. Pressuring it just inflates points. If velocity drops, I investigate blockers, debt interest, interrupt load, and story size before questioning effort. That diagnosis is the conversation worth having.

## [bn] কেন এই উত্তরটা কাজ করে

Velocity কে productivity বলে রক্ষা করলে না, সেটাই ফাঁদ ছিল।
কারণ খোঁজার কথা বললে, দোষারোপের কথা নয়।

## [bn] শেষ কথা

এই ঘরের মূল কথা এক বাক্যে মনে রাখো।
সঠিক সমস্যা, modular design, ছোট ছোট পরীক্ষিত অংশ, বিরক্তিকর নিরাপদ deploy, সংখ্যায় মাপা quality, আর ফলাফলের মালিক হওয়া।
Code তার একটা অংশ মাত্র।
এবার প্রতিটা English line একবার করে মুখে বলো।
যেটায় আটকাবে, শুধু সেই অংশটা আবার শুনবে।
তারপর যাবে পরের ঘরে, SQL এর ঘরে।
ভিত্তি পাকা হলে বাকি ঘরগুলো সহজ লাগবে।
