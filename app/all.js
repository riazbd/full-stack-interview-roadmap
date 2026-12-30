/* The whole interview in 28 scenes, and 16 more for other positions (JOBS, #jobs). #all is a plain list. #all/<id> is one scene: one video (videos.js), one English line, one button,
   and every question of that subject closed underneath.
   SCENES: id, g = starts a new group, name (n), big line (h), what it is (d), what experienced people know (scar), English line to say (say), and
   src = which questions belong here: [topic id, list], keep = html stays open under the film. In the list, "8" is a part of that topic and
   "q-what-is-mcp" is the start of one question's id; a question named by its id leaves its part. No list = everything of that topic that no
   other scene took. So a new question in a topic file always lands somewhere. The pictures are in visuals.js. */
"use strict";
const SCENES=[
{id:"stuck",g:"নিজেকে নিয়ে",n:"আটকে গেলে",h:"যে প্রশ্নই আসুক, এই 4 ধাপ",d:"না জানা প্রশ্নেও এটা চলে।",
 html:`<dl class="resc"><dt>মাথা ফাঁকা</dt><dd>“Let me restate the question. A small example…”</dd><dt>একটু সময় চাই</dt><dd>“Give me 30 seconds, then I will walk you through it.”</dd><dt>জানি না</dt><dd>“I have not used that. My understanding is ___. I would check it by ___.”</dd></dl>`,
 src:[["any-stack"]]},
{id:"pitch",keep:true,n:"নিজের পরিচয়",h:"আপনি কে, 60-90 সেকেন্ডে",d:"প্রায় সব interview এটা দিয়েই শুরু।",
 html:()=>{const c=DECK.find(c=>c.f.startsWith("Tell me about yourself"));return c?`<label class="mine"><span>আপনার নিজের কথায় লিখুন। শুধু সত্যি তথ্য।</span><textarea data-own="${c.k}" rows="5" placeholder="I'm a full-stack engineer with ... years. I built ... The hardest part was ... Now I want ...">${esc(store.get("own",{})[c.k]||"")}</textarea></label>`:""},
 scar:"Project যত ভালোই হোক, একটা সত্যি সংখ্যা না থাকলে গল্পটা হালকা লাগে। সংখ্যা বানাবেন না।",
 say:"I can go two levels deep on any part: schema, API, scaling, or failure modes.",
 src:[["bangladesh-interviewer"]],more:[["project-defence.md","আপনার project-এর পাতা"]]},
{id:"hr",n:"HR, বেতন",h:"গল্পের আসল অংশ: আপনি কী করলেন",d:"STAR = গল্প বলার 4টা ভাগ।",
 scar:"“আমরা করেছি” নয়, “আমি করেছি”। নিজের ভুল নিজে মেনে নিলে নম্বর বাড়ে। বেতনের সংখ্যা আগে ওদের মুখ থেকে বের করুন।",
 say:"I'm flexible within a fair senior range for the scope. What's budgeted for this level?",
 src:[["behavioral-hr"],["global-interview"],["roles-and-domains"]],more:[["extras/interview-day.md#8-questions-to-ask-them-pick-3-tailored","শেষে তাদের কী জিজ্ঞেস করবেন"]]},
{id:"pair",g:"AI যুগ",n:"AI নিয়ে coding",h:"AI লিখবে, হাল আপনার হাতে",d:"AI-assisted round = AI চালু রেখে coding interview।",
 scar:"এক prompt-এ সব চাইলে code আসবে, কিন্তু কেন এভাবে লেখা, সেটা বলতে পারবেন না। নম্বর ওখানেই। কোন round-এ AI চলবে, আগেই লিখে জিজ্ঞেস করুন।",
 say:"I will read the code and share my plan first. Then the assistant gets one small part at a time, and I check each one.",
 src:[["ai-llm",["15","16"]]],more:[["extras/practice-rounds.md#e5-ai-assisted-feature","60 মিনিটের practice, AI সহ"]]},
{id:"read",n:"অচেনা code",h:"সব file নয়, একটা রাস্তা ধরুন",d:"Debugging round = অন্যের লেখা code-এ bug খোঁজা।",
 scar:"AI-র code দেখতে সবসময় সুন্দর, তাই চোখ ঠকে। আগে দেখুন মালিক বা tenant-এর filter আছে কি না, তারপর বাকি সব।",
 say:"I run the failing test, say what I expected and what I got, and follow only that path.",
 src:[["ai-llm",["q-how-do-you-review-a-pull","q-you-get-a-repository"]],["software-engineering",["q28-","q34-","q35-"]],["roles-and-domains",["q-code-review-as"]],["any-stack",["q47-"]]],more:[["extras/practice-rounds.md#e4-bug-hunt","Bug খোঁজার 3টা practice"],["extras/practice-rounds.md#e6-review-a-pull-request","Code review-র 3টা practice"]]},
{id:"rag",n:"AI, RAG",h:"মুখস্থ নয়, বই খুলে পরীক্ষা",d:"RAG = AI-কে নিজের document খুঁজে দেওয়া।",
 scar:"ভুল উত্তর এলে আগে দেখুন ঠিক পাতাটা খুঁজে পেয়েছিল কি না, তারপর AI-কে দোষ দিন।",
 say:"RAG grounds the model in fresh private data with citations, and authorization lives in my backend, never in the prompt.",
 src:[["ai-llm"]]},
{id:"agent",n:"AI agent",h:"Model ভাবে, থামায় আপনার code",d:"Agent = model, tool আর একটা loop।",
 scar:"প্রতি ধাপে আগের সব কথা আবার পাঠাতে হয়। তাই loop লম্বা হলে খরচ বাড়ে, model খেইও হারায়। ধাপগুলো আগে থেকে জানা থাকলে agent নয়, সাধারণ workflow লিখুন।",
 say:"The exit belongs to my code: a step limit, a budget and a deadline. If the steps are known, I write a workflow instead.",
 src:[["ai-llm",["9","q-what-is-tool-calling","q-agent-vs-workflow","q-human-in-the-loop","q-what-is-context-eng","q-an-agent-works","q-one-agent"]]]},
{id:"mcp",n:"MCP",h:"আলাদা আলাদা তার নয়, একটাই plug",d:"MCP = AI app-এর tool খুঁজে ডাকার সাধারণ নিয়ম।",
 scar:"একটা app আর পাঁচটা নিজের function হলে MCP লাগে না। আর 2026-এর নতুন নিয়মে session নেই, পুরোনো tutorial-এ এখনো আছে।",
 say:"Tool calling is how the model asks for a function. MCP is the shared way to find and call tools on separate servers.",
 src:[["ai-llm",["q-what-is-mcp","q-how-do-you-secure-an-mcp"]]],more:[["extras/practice-rounds.md#e11-mcp-server-for-a-booking-system","নিজে একটা MCP server বানান"]]},
{id:"guard",n:"Agent-এর নিরাপত্তা",h:"Model ঠকতে পারে, তাই তালা tool-এ",d:"Prompt injection = লেখার ভেতরে লুকানো হুকুম।",
 scar:"“System prompt-এ মানা করে দিয়েছি” কোনো নিরাপত্তা নয়। সবাইকে email পাঠানোর tool-টাই দেবেন না। আর AI যে package-এর নাম বলে, install-এর আগে দেখুন সেটা সত্যিই আছে কি না।",
 say:"I assume the model can be fooled, so the limit is in the tool: least privilege, an allowlist, and human approval.",
 src:[["ai-llm",["q-prompt-injection","q-a-document-in","q-guardrails","q-the-agent-added"]],["api-auth-security",["q-a03-"]]]},
{id:"evals",n:"AI ঠিক করল কি না",h:"“হয়ে গেছে” শুনবেন না, database দেখুন",d:"Eval = AI-র পরীক্ষা, নম্বর সহ।",
 scar:"একবার ঠিক হওয়া মানে ঠিক নয়, একই পরীক্ষা কয়েকবার চালান। Production-এ যেটা ভুল হলো, সেটাই পরের পরীক্ষার প্রশ্ন।",
 say:"I check the final state first, then the path, and I run each case several times.",
 src:[["ai-llm",["11","q-how-do-you-evaluate-an-agent","q-what-is-hallucination"]]]},
{id:"run",g:"Database",n:"Query চলে",h:"SELECT আগে লেখেন, চলে 6 নম্বরে",d:"Query = table থেকে উত্তর ছেঁকে আনা।",
 scar:"SELECT-এ দেওয়া নতুন নাম WHERE চেনে না, কারণ WHERE আগেই চলে গেছে।",
 say:"WHERE filters rows before grouping; HAVING filters groups after aggregation.",
 src:[["sql"]]},
{id:"join",n:"JOIN",h:"মিল না পেলে কে থাকবে?",d:"JOIN = দুইটা table-এর মিল খোঁজা।",
 scar:"রিমার 2টা order, তাই JOIN-এর পর রিমা 2 বার। তার জমা টাকা SUM করলে দ্বিগুণ। আগে order যোগ, পরে JOIN। LEFT JOIN-এ ডান table-এর শর্ত ON-এ লিখুন।",
 say:"A left join keeps every customer. If one has two orders, that customer's row appears twice, so I total the orders per customer first, then join.",
 src:[["sql",["2"]]]},
{id:"index",n:"Index",h:"10 লাখ row, মাত্র 3-4 ধাপ",d:"Index = বইয়ের সূচিপত্র।",
 scar:"<code>YEAR(date) = 2026</code> লিখলে সাধারণ index কাজে লাগে না, date-এর range দিন। আর প্রতিটা index INSERT-কে একটু ধীর করে।",
 say:"I reproduce it, read EXPLAIN ANALYZE, fix one thing, and re-measure.",
 src:[["sql",["8","11"]]]},
{id:"race",n:"একসাথে 2 জন",h:"সিট 1টা, যাত্রী 2 জন",d:"Race condition = একই জিনিসে একসাথে দুজন।",
 scar:"একা test করলে এই bug ধরা পড়ে না। দোকানের stock, coupon, wallet, সবখানে একই রোগ।",
 say:"I do it in one atomic update: decrement only if stock is above zero. Then I check the affected rows.",
 src:[["sql",["9"]]]},
{id:"khata",n:"Schema",h:"Stock মুছে লেখা নয়, খাতায় লিখুন",d:"Schema = table সাজানোর নকশা।",
 scar:"শুধু <code>qty</code> column রাখলে 3 মাস পরে কেউ বলতে পারে না 5টা মাল কোথায় গেল। টাকাও float-এ নয়, <code>NUMERIC</code>-এ।",
 say:"Inventory is an append-only movements ledger with a cached balance updated in the same transaction.",
 src:[["schema-design"],["sql",["7","10","12"]]]},
{id:"loop",g:"Code",n:"Event loop",h:"একজনই কাজ করে, তাই 1, 4, 3, 2",d:"Event loop = কোন কাজ কখন হবে, তার নিয়ম।",
 scar:"একটা ভারী হিসাব চললে পুরো দোকান দাঁড়িয়ে থাকে, সব user আটকে যায়। ভারী কাজ worker বা queue-তে পাঠান।",
 say:"Synchronous code runs first, then all microtasks, then one macrotask.",
 src:[["node-typescript"],["react-nextjs",["1"]]]},
{id:"ts",n:"TypeScript",h:"Type লেখার সময় থাকে, চলার সময় নেই",d:"TypeScript = চালানোর আগেই ভুল ধরা।",
 scar:"<code>as User</code> লিখলে কিছুই যাচাই হয় না, শুধু compiler চুপ করে। বাইরে থেকে যা আসে, API বা AI-র উত্তর, ঢোকার মুখেই zod দিয়ে মেলান।",
 say:"Types disappear at runtime, so I validate outside data at the boundary and infer the type from that schema.",
 src:[["node-typescript",["q-typescript-","q-generics","q-union","q-utility","q-unknown"]],["any-stack",["q7-"]]],more:[["extras/version-card.md#node-and-typescript","নতুন version-এ কী বদলেছে"]]},
{id:"render",n:"React, Next.js",h:"এক page, তিন রকম অংশ",d:"Rendering = page-এর কোন অংশ কখন তৈরি হবে।",
 html:`<p class="lab">পুরোনো নামগুলো</p><p>SSG আগেই তৈরি, ISR কিছুক্ষণ পরপর নতুন, SSR প্রতি request-এ। আগে এগুলো ছিল পুরো page-এর নিয়ম, এখন page-এর এক এক অংশের।</p>`,
 scar:"Next.js-এ cache-এর নিয়ম version ধরে বদলেছে। তাই আগে version বলুন, তারপর উত্তর। আর একজনের তথ্য সবার cache-এ রাখলে আরেকজন দেখে ফেলে।",
 say:"I name the version first. With Cache Components, shared parts use “use cache”, live parts stream inside Suspense, and personal data never enters a shared cache.",
 src:[["react-nextjs"]]},
{id:"n1",n:"Laravel, N+1",h:"2 বার যাবেন, নাকি 101 বার?",d:"N+1 = loop-এর ভেতরে বারবার query।",
 scar:"নিজের laptop-এ 5টা row, তাই টের পাবেন না। Production-এ 5,000 row এলে page বসে যায়।",
 say:"N+1 is one query plus one per row; I eager load and verify in the query log.",
 src:[["laravel-php"]]},
{id:"dsa",n:"Coding",h:"প্রশ্নের ভেতরেই pattern লেখা থাকে",d:"Pattern = চেনা সমস্যার চেনা সমাধান।",
 scar:"আগে সহজ সমাধানটা মুখে বলুন, তারপর ভালোটা। চুপ করে code লিখলে নম্বর কমে।",
 say:"Brute force is O(n²) time; with a hash map I can get O(n) time for O(n) space.",
 src:[["dsa-oop-cs"]]},
{id:"plug",n:"Clean code",h:"Code বদলাবেন না, plug বদলান",d:"Interface = একটাই মাপ, যেটা সবাই মানে।",
 scar:"নতুন payment যোগ করতে পুরোনো code খুলতে হলে design-এ গলদ আছে। তবে এক রকম জিনিসের জন্য আগেভাগে interface বানাবেন না।",
 say:"I inject interfaces at the boundaries, so providers can change and tests can use fakes.",
 src:[["software-engineering"],["roles-and-domains",["q-design-patterns"]]]},
{id:"test",n:"Testing",h:"Code ভাঙুন, test লাল হয়?",d:"Test = code ঠিক আছে কি না, তার প্রমাণ।",
 scar:"AI নিজে code লিখে নিজেই test লিখলে দুটোতেই একই ভুল থাকতে পারে। আর দুজন একসাথে চাপার bug নকল database-এ ধরা পড়ে না, আসলটা লাগে।",
 say:"I break the code on purpose. If no test fails, the test was checking nothing.",
 src:[["software-engineering",["6","q39-"]],["ai-llm",["q-the-agent-wrote-the-tests"]],["roles-and-domains",["q-testing-deep"]],["any-stack",["q48-"]]]},
{id:"auth",g:"System",n:"Login, security",h:"গেটে ঢুকলেই সব order আপনার নয়",d:"Login = আপনি কে। Permission = কী পারবেন।",
 scar:"সবচেয়ে পরিচিত ফুটো: <code>/orders/7</code> বদলে <code>/orders/8</code> দিলেই অন্যের order। Button লুকানো নিরাপত্তা নয়।",
 say:"I check permission on every object: identity comes from the token, ownership from the database, never from a user id the client sends.",
 src:[["api-auth-security"]]},
{id:"retry",n:"API, payment",h:"টাকা কাটল কি না, জানি না",d:"Idempotency = দুবার পাঠালেও কাজ একবার।",
 scar:"Timeout মানে ব্যর্থ নয়, মানে “জানি না”। প্রতি retry-তে নতুন key বানালে পুরো জিনিসটাই বৃথা।",
 say:"The client sends one idempotency key; the server stores key and result, so retries return the original outcome.",
 src:[["api-auth-security",["1","2"]]]},
{id:"scale",n:"System design",h:"দোকান বড় করুন, ধাপে ধাপে",d:"System design = চাপ বাড়লে কী বদলাবেন।",
 html:`<p class="lab">45 মিনিটের ভাগ</p><p>Scope 5, হিসাব 5, API 5, সহজ ছবি 10, দুটো জায়গা গভীরে 15, কোথায় ভাঙবে 5।</p>`,
 scar:"প্রথমেই Kafka আর sharding আঁকলে কাঁচা লাগে। একটা ভালো index-করা Postgres আর cache অনেক দূর যায়।",
 say:"Let me clarify scope and scale first, then I will design the simplest version that works and evolve it.",
 src:[["system-design-scenarios"],["devops-production",["11","12"]],["roles-and-domains",["q-cap-","q-consensus","q-vector","q-distributed","q-http2","q-websocket","q-search","q-maps","q-file"]]]},
{id:"queue",n:"Queue, Redis",h:"উত্তর এখনই, কাজটা পেছনে",d:"Queue = কাজের লাইন, worker একটা একটা করে করে।",
 scar:"একই কাজ লাইনে দুবার আসতে পারে। তাই দুবার চললেও ফল যেন একবারই হয়। AI-র লম্বা কাজও এভাবেই চালান।",
 say:"The API returns 202 with a job id, a worker does the work, and the job is idempotent because it can arrive twice.",
 src:[["devops-production",["10"]],["ai-llm",["q-an-ai-call-takes"]],["any-stack",["7","q33-","q35-","q36-"]],["roles-and-domains",["q-kafka"]],["real-world-scenarios",["scenario-8-","scenario-9-"]]]},
{id:"ship",n:"Docker, deploy",h:"একই বাক্স, laptop থেকে production",d:"Docker = app আর তার দরকারি সব এক বাক্সে।",
 scar:"Rollback মানে নতুন code নয়, আগের image আবার চালানো। তবে database এমনভাবে বদলাতে হয়, যেন পুরোনো code-ও চলে।",
 say:"I build one image, test it, release it to a few users first, and roll back by running the previous image.",
 src:[["devops-production",["1","2","4","5","14","15","16","17","20","21","22"]],["any-stack",["8","q37-","q38-"]]]},
{id:"down",n:"Production down",h:"আগে আগুন নেভান, কারণ পরে",d:"Incident = চালু system হঠাৎ ভেঙে পড়া।",
 scar:"বেশির ভাগ দুর্ঘটনা শেষ বদলটার পরেই হয়। তাই প্রথম প্রশ্ন: “শেষ কী বদলেছে?”",
 say:"Mitigate first with a rollback, communicate early, then diagnose with evidence.",
 src:[["devops-production"],["real-world-scenarios"]]}
];

/* The other positions, on their own page (#jobs), so the 28 above stay one path that ends. Same fields as a scene, and:
   w = what the job is about (shown in the list), rounds = what the interview usually looks like, first = the scenes from the 28 that this position needs too.
   The new questions are Part 1 to 16 of topics/roles-and-domains.md. A src entry can have a third field, its title on the page. */
const RD="roles-and-domains",NOWQ="এখন যা জিজ্ঞেস করে",MOREQ="আরও প্রশ্ন";
const JOBS=[
{id:"fe",g:"যারা বানায়",n:"Frontend engineer",w:"React, widget, page-এর speed",h:"পুরোনো উত্তর পরে এলে ফেলে দিন",d:"Frontend interview = ছোট একটা widget বানানো, আর সেটা ভাঙে কি না দেখা।",
 rounds:"ছোট একটা widget বানানো, React-এর প্রশ্ন, একটা screen-এর পুরো নকশা, আর AI-র লেখা UI যাচাই।",
 scar:"Debounce দিলে request কমে, কিন্তু দুটো ধীর উত্তর উল্টো ক্রমে আসা থামে না। পুরোনোটা বাতিল করতে হয়।",
 say:"Responses can arrive out of order, so I abort the old request and render only the answer for the current query.",
 src:[[RD,["1"],NOWQ],[RD,["q-accessibility","q-web-performance"],MOREQ]],first:["render","loop","ts","pair","test"],more:[["extras/practice-rounds.md#e7-autocomplete-search","নিজে একটা autocomplete বানান"],["extras/practice-rounds.md#e9-accessible-tabs-and-modal","Keyboard দিয়ে চলে এমন tabs আর modal"]]},
{id:"mobile",n:"Mobile app",w:"Flutter, React Native, offline",h:"আগে phone-এ লিখুন, পরে server-এ পাঠান",d:"Offline-first = net না থাকলেও app চলে।",
 rounds:"একটা screen বানানো, Flutter বা React Native-এর প্রশ্ন, offline app-এর নকশা, আর আপনার নিজের publish করা app।",
 scar:"Phone থেকে version ফেরত নেওয়া যায় না। তাই আগে অল্প মানুষকে দিন, আর নতুন জিনিস দূর থেকে বন্ধ করার সুইচ রাখুন।",
 say:"The local database is the source of truth for the screen. Changes go through an outbox with unique ids, so retries are safe.",
 src:[[RD,["2"],NOWQ],[RD,["q-mobile-engineer"],MOREQ]],first:["retry","auth","ts","pair","test"]},
{id:"game",n:"Game developer",w:"Unity, 60 FPS, online game-এর দেরি",h:"গড় ভালো, তবু একটা ছবি আটকায়",d:"60 FPS = প্রতিটা ছবির জন্য মাত্র 16.7 millisecond।",
 rounds:"আপনার নিজের একটা game, C# বা C++, একটু অঙ্ক, “আটকে যায় কেন”, আর ছোট একটা game বানিয়ে আনা।",
 scar:"এক মিনিট চালিয়ে “ঠিক আছে” বলবেন না। 20 মিনিট পরে phone গরম হয়, তখন আসল গতি দেখা যায়।",
 say:"I set a frame budget, profile on the device, look at the worst frames, and find out whether the CPU or the GPU is over it.",
 src:[[RD,["15"],NOWQ]],first:["dsa","plug","race","pitch"]},
{id:"emb",n:"Embedded, firmware",w:"C, RTOS, interrupt, update",h:"Boss অপেক্ষায়, চাবি junior-এর হাতে",d:"Embedded = যন্ত্রের ভেতরে বসানো ছোট computer।",
 rounds:"C আর bit-এর প্রশ্ন, interrupt আর RTOS, একটা যন্ত্র আটকে যাওয়ার গল্প, আর এখন নিরাপদ update।",
 scar:"Watchdog যন্ত্রটাকে আবার চালু করে, কিন্তু কারণটা লুকিয়ে ফেলে। যন্ত্রকে দিয়ে লিখিয়ে নিন, কেন restart হলো।",
 say:"A medium task starves the low task that holds the lock, so the high task waits. Priority inheritance lifts the holder until it releases.",
 src:[[RD,["14"],NOWQ]],first:["dsa","race","queue","pitch"]},
{id:"ml",n:"ML, data scientist",w:"Model, RAG, fine-tuning",h:"আগে prompt, তারপর বই, শেষে ট্রেনিং",d:"RAG = বই হাতে দেওয়া। Fine-tune = অভ্যাস শেখানো।",
 rounds:"Python, ML-এর গোড়ার প্রশ্ন, LLM নিয়ে প্রশ্ন, আর একটা বড় ML design, যেমন জালিয়াতি ধরা।",
 scar:"99% নম্বর দেখলে খুশি হবেন না, ভয় পান। প্রায়ই model এমন কিছু দেখে ফেলেছে, যা আসল সময়ে জানা থাকে না।",
 say:"Missing knowledge points to retrieval, wrong behaviour points to fine-tuning, and I try a better prompt with an eval set before either.",
 src:[[RD,["6"],NOWQ],[RD,["q-classic-ml"],MOREQ]],first:["evals","rag","dsa","run"]},
{id:"fde",n:"Forward deployed",w:"Solutions-ও। Customer-এর সাথে বসে AI বসানো",h:"অস্পষ্ট কথা, আগে ছোট টুকরো করুন",d:"FDE = customer-এর অফিসে বসে তাদের আসল সমস্যাটা মেটানো।",
 rounds:"অস্পষ্ট একটা সমস্যা ভাঙা, code, customer-এর সাথে কথা বলার অভিনয়, আর নিজের একটা কাজ demo করা।",
 scar:"Demo সুন্দর হলেই কাজ শেষ নয়। তিন মাস পরে মানুষ রোজ ব্যবহার করছে কি না, সেটাই আসল নম্বর।",
 say:"Before a solution I want to know whose day this changes, which step is slowest, and what one number would prove it worked.",
 src:[[RD,["9"],NOWQ],["forward-deployed-engineer",null,"FDE, পুরোটা গভীরে"],[RD,["q-solutions-","q-presentationdemo","q-consultant"],MOREQ]],first:["agent","rag","guard","scale","pitch"]},
{id:"data",g:"যারা data নিয়ে কাজ করে",n:"Data engineer",w:"Pipeline, Iceberg, SQL",h:"দুবার চালালেও ফল একই থাকবে",d:"Pipeline = data আনা, পরিষ্কার করা, রাখা।",
 rounds:"কঠিন SQL, table সাজানো, একটা pipeline-এর নকশা, আর মাঝপথে ভেঙে গেলে কী করবেন।",
 scar:"শুধু INSERT করলে দ্বিতীয়বার চালানোয় সব দ্বিগুণ। তাই প্রতিটা দিন আলাদা বাক্স, আর নতুনটা পুরোনোটার জায়গায় বসে।",
 say:"Runs are parameterised by date and overwrite that date's partition, so a backfill is the same job with older dates.",
 src:[[RD,["4"],NOWQ],[RD,["q-data-engineer","q-warehouse"],MOREQ]],first:["run","join","index","khata","queue"]},
{id:"analyst",n:"Data analyst",w:"SQL, A/B test, সংখ্যার কারণ খোঁজা",h:"সংখ্যা কমেছে? আগে ভাগ করুন",d:"Case = একটা সংখ্যা কেন বদলাল, সেটা খুঁজে বের করা।",
 rounds:"SQL, “সংখ্যা কমে গেল কেন” ধরনের গল্প, কিছু statistics, আর একটা chart সহজ করে বোঝানো।",
 scar:"AI-র লেখা SQL চলে, তবু ভুল হতে পারে। প্রতিটা JOIN-এর পর row গুনুন: 1,000 থেকে 1,080 হলে টাকার যোগফলও ভুল।",
 say:"First I check that the drop is real, then I break it into visits and conversion, cut it by segment, and match the date with what changed.",
 src:[[RD,["5"],NOWQ],[RD,["q-metricsanalytics","q-ab-testing"],MOREQ]],first:["run","join","pair","hr"]},
{id:"sre",g:"যারা চালু রাখে",n:"DevOps, SRE, platform",w:"Kubernetes, GitOps, দুর্ঘটনা",h:"মাসে 43 মিনিট, এর বেশি নয়",d:"Error budget = কতটুকু খারাপ থাকা চলবে, আগে থেকে ঠিক করা।",
 rounds:"ভাঙা একটা system ঠিক করা, Linux আর network, Kubernetes বা Terraform হাতে-কলমে, আর একটা দুর্ঘটনার গল্প।",
 scar:"AI যে Terraform লিখল, তার code নয়, plan পড়ুন। “1 to destroy” কথাটা ওখানেই ছোট করে লেখা থাকে।",
 say:"I will say my guess, the command that tests it, and what result would prove me wrong.",
 src:[[RD,["3"],NOWQ],[RD,["q-sre-","q-platform-","q-on-call","q-cost-engineering"],MOREQ]],first:["ship","down","queue","scale"]},
{id:"qa",n:"QA, SDET",w:"Test case, Playwright, AI-র test",h:"লেখা বদলাবে, আসল কথাটা নয়",d:"AI-র উত্তর হুবহু মেলানো যায় না। যা বদলানো উচিত নয়, সেটা মেলান।",
 rounds:"“এটা test করুন”, bug report, API আর automation, আর এখন AI-র উত্তর test করা।",
 scar:"AI যে test লেখে, সে code-এর ভুলটাকেই ঠিক ধরে নিতে পারে। তাই code ইচ্ছে করে ভেঙে দেখুন, কোন test লাল হয়।",
 say:"I assert on properties, not on exact text, run each case many times, and gate the release on a pass rate.",
 src:[[RD,["7"],NOWQ],[RD,["q-qa-"],MOREQ]],first:["test","evals","read","retry"],more:[["extras/practice-rounds.md#e4-bug-hunt","Bug খোঁজার 3টা practice"]]},
{id:"sec",n:"Security engineer",w:"Threat model, চাবি চুরি, AI-র ঝুঁকি",h:"তালা prompt-এ নয়, query-তে",d:"Threat model = কে, কোথা দিয়ে, কী নিতে পারে, সেটা আগে আঁকা।",
 rounds:"একটা feature কীভাবে ভাঙবে সেটা বলা, code-এ ফুটো খোঁজা, আর এখন AI assistant-এর ঝুঁকি।",
 scar:"চাবি এক মিনিটের জন্য public হলেও সেটা চুরি হয়ে গেছে ধরুন। আগে চাবি বদলান, commit পরে মুছবেন।",
 say:"I map the trust boundaries first. My top risk is cross-tenant retrieval, so the tenant filter sits in the query, never in the prompt.",
 src:[[RD,["8"],NOWQ],[RD,["q-security-","q-privacy"],MOREQ]],first:["auth","guard","mcp","ship","read"]},
{id:"sup",n:"Support engineer",w:"Ticket, log, রাগী customer",h:"এক প্রশ্নে অর্ধেক কারণ বাদ",d:"Support = আন্দাজ না করে কারণ খোঁজা, আর মানুষটাকে জানিয়ে রাখা।",
 rounds:"একটা ভাঙা জিনিস খোঁজা, রাগী customer-এর অভিনয়, একটা email লেখা, আর log, SQL, network-এর প্রশ্ন।",
 scar:"কবে ঠিক হবে জানেন না? সেটাই বলুন, কিন্তু পরের ফোনের সময়টা দিন। আর নতুন খবর না থাকলেও ঠিক সময়ে ফোন করুন।",
 say:"First I find out how many are affected and what changed, then each question I ask cuts the possible causes in half.",
 src:[[RD,["16"],NOWQ],[RD,["q-support-engineer"],MOREQ]],first:["stuck","run","auth","down","hr"]},
{id:"lead",g:"যারা পথ দেখায়",n:"Tech lead, manager",w:"মানুষ, deadline, AI আসার পর team",h:"লেখা এখন সস্তা, বোঝা দামি",d:"AI আসার পর code লেখা নয়, review-ই সরু জায়গা।",
 rounds:"মানুষ নিয়ে প্রশ্ন, দেরি হওয়া project, একটা system design, আর AI আসার পর team-এ কী বদলেছে।",
 scar:"পদ না থাকলে থাকার ভান করবেন না। “পদ ছিল না, কিন্তু দুজন junior-কে আমি দেখেছি”, এটা অনেক শক্ত উত্তর।",
 say:"Writing got cheap and understanding did not, so I shrink the change, make the author prove it, and spend human review where the risk is.",
 src:[[RD,["10"],NOWQ],[RD,["q-tech-lead","q-engineering-manager","q-staff","q-principal","q-estimation"],MOREQ]],first:["hr","scale","down","read"]},
{id:"pm",n:"Product manager",w:"কী বানাবেন, কোনটা আগে, কোন সংখ্যা",h:"দশটা আবদার, বাছবেন তিনটা",d:"Product sense = একজন মানুষ, তার একটা কষ্ট, একটা সমাধান।",
 rounds:"“এই app আরও ভালো করুন”, কোন সংখ্যা দেখবেন, কোনটা আগে করবেন। কোথাও AI দিয়ে একটা নমুনা বানাতেও বলে।",
 scar:"“AI যোগ করো” শুনলে আগে জিজ্ঞেস করুন: ভুল হলে কতটা ক্ষতি, আর কেউ কি সেটা ধরতে পারবে?",
 say:"I will pick one user and their worst moment, give three options, choose one, and tell you what number would prove me wrong.",
 src:[[RD,["11"],NOWQ],[RD,["q-product-","q-growth"],MOREQ]],first:["hr","evals","rag","pitch"]},
{id:"ux",n:"UI/UX designer",w:"Portfolio, app-এর ভুল ধরা, AI-র আঁকা screen",h:"AI আঁকে ভরা screen, আপনি বাকি তিনটা",d:"UI = দেখতে কেমন। UX = কাজটা শেষ করা যায় কি না।",
 rounds:"নিজের একটা কাজ বোঝানো, সবার সামনে একটা নকশা, চেনা app-এর ভুল ধরা। কোথাও AI-র আঁকা screen দিয়ে বলে, ভুল কোথায়।",
 scar:"“ভালো লাগে?” জিজ্ঞেস করলে মানুষ ভদ্রতা করে হ্যাঁ বলে। একটা কাজ দিন, চুপ করে দেখুন আঙুল কোথায় থামে।",
 say:"AI made drafting cheap, so my value moved to finding the real problem, choosing with a reason, and testing with people.",
 src:[[RD,["13"],NOWQ]],first:["pitch","evals","render","hr"],more:[["topics/roles-and-domains.md#q-accessibility-wcag-senior-basics","সবার জন্য ব্যবহারযোগ্য: WCAG"]]},
{id:"bank",g:"পরীক্ষা দিয়ে চাকরি",n:"ব্যাংক, সরকারি IT",w:"MCQ, লিখিত, viva",h:"100 কোন ঘরে? আগে ঘরের মাপ",d:"এটা interview নয়, পরীক্ষা: MCQ, লিখিত, তারপর viva।",
 rounds:"আগে MCQ, তারপর লিখিত, শেষে viva। নম্বরের ভাগ পদ ধরে বদলায়, তাই আগে circular পড়ুন।",
 scar:"কাজের অভিজ্ঞতা এখানে নম্বর দেয় না। কাগজে হাতে লিখে, ঘড়ি ধরে পুরোনো প্রশ্ন করুন।",
 say:"In a bank, being correct matters more than being fast, and I have worked on systems where a mistake costs real money.",
 src:[[RD,["12"],"পরীক্ষায় যা আসে"],[RD,["q-tcp","q-dns","q-process","q-scheduling"],MOREQ]],first:["run","join","khata","dsa","hr"],more:[["#mcq","240টা MCQ"]]}
];
const ALL=[...SCENES,...JOBS];

/* Which questions belong to which scene. Every question of every topic is in exactly one. */
const isId=x=>/^[a-z]/.test(x);
function sceneUnits(id){
  const ids={},parts={};ALL.forEach(s=>s.src.forEach(([t,p])=>(p||[]).forEach(x=>{const m=isId(x)?ids:parts;(m[t]=m[t]||[]).push(x)})));
  const named=(l,u)=>(l||[]).some(x=>isId(x)&&u[0].startsWith(x));
  return ALL.find(s=>s.id===id).src.map(([t,p,name])=>[t,(UNITS[T(t)]||[]).filter(u=>p?named(p,u)||p.includes(u[2])&&!named(ids[t],u):!named(ids[t],u)&&!(parts[t]||[]).includes(u[2])),name]);
}
const sceneCount=id=>sceneUnits(id).reduce((n,x)=>n+x[1].length,0);
const sceneDone=()=>{const d=store.get("all",{});return SCENES.filter(s=>d[s.id]).length};

const groups=(L,to,done,no)=>{const G=[];L.forEach((s,i)=>{if(s.g)G.push([s.g,[]]);G[G.length-1][1].push(row(to+s.id,s.n,s.w||s.h,{lead:no?`<span class="no">${i+1}</span>`:"",end:done[s.id]?icon("check")+'<span class="sr">মাথায় আছে</span>':""}))});
  return G.map(([t,r])=>`<section><h2>${t}</h2>${rows(...r)}</section>`).join("")};
function pageJobs(){
  show(`${crumb("#all","সব বিষয়")}<h1>আপনার position কোনটা?</h1><p class="note">Full-stack, backend বা AI engineer হলে <a class="in" href="#all">মূল ${SCENES.length}টা বিষয়</a> দেখুন। বাকিদের জন্য নিচে।</p>${groups(JOBS,"#jobs/",store.get("all",{}),false)}`,{tab:"today",title:"অন্য position"});
}

function pageAll(){
  const done=store.get("all",{}),next=SCENES.find(s=>!done[s.id]),n=sceneDone(),total=SCENES.reduce((n,s)=>n+sceneCount(s.id),0);
  let h=`<h1>পুরো interview, ${SCENES.length}টা ছবিতে</h1><p class="note">এক screen-এ একটা বিষয়। ভেতরে মোট ${total}টা প্রশ্ন, উত্তর সহ।</p>`;
  h+=next?`<a class="btn go" href="#all/${next.id}"><span>${n?`এরপর: ${next.n}`:"প্রথমটা দেখুন"}</span>${icon("arrow-right")}</a>`:`<p class="lead">সবগুলো দেখা শেষ। এবার বই বন্ধ করে English লাইনগুলো একবার মুখে বলুন।</p>`;
  h+=`<p class="other"><a class="link" href="#jobs">অন্য position-এর interview?</a></p>`+groups(SCENES,"#all/",done,true);
  h+=`<details class="part more"><summary><span class="grow">আরও অনুশীলন</span></summary>${rows(row(read("project-defence.md"),"নিজের project বোঝানো","60 সেকেন্ড, 2 মিনিট আর 7 মিনিটের ছাঁচ"),row(read("extras/coding-drills.md"),"Coding, 15টা pattern","আগে দেখে, পরে না দেখে"),row(read("extras/practice-rounds.md"),"15টা practice round","সময় ধরে, pass mark সহ"),row(read("extras/mock-interviews.md"),"Mock interview","নম্বর দেওয়ার নিয়ম আর পাল্টা প্রশ্ন"),row("#mcq","240টা MCQ","লিখিত পরীক্ষা থাকলে"),row(read("extras/erp-schema-drill.md"),"ERP schema","কাগজে, 30 মিনিট"),row(read("extras/version-card.md"),"Version card","কোন version-এ কী বদলেছে"),row(read("extras/english-phrases-bangla.md"),"English বাক্য","আটকালে কী বলবেন"),row(read("extras/beyond-technical.md"),"পড়ার বাইরের সব","পোশাক, কাগজপত্র, offer letter, notice, joining"),row("#night","আগের দিনের 6টা কাজ"))}</details>`;
  show(h,{tab:"today",title:"পুরো interview"});
}

/* One scene: a video, the choice of videos, one English line. The drawing and the questions stay closed. */
async function sceneList(id,job){
  const LIST=job?JOBS:SCENES,at=LIST.findIndex(s=>s.id===id),s=LIST[at];if(!s)return job?pageJobs:pageAll;
  const [L,V]=await Promise.all([getJson("app/data/lines.json"),loadFilm(id)]);
  return ()=>{
    const done=!!store.get("all",{})[id],nx=job?null:SCENES[at+1],pv=job?null:SCENES[at-1],to=job?"#jobs":nx?"#all/"+nx.id:"#all";
    const ask=(t,by,u)=>{const x=by.get(u[0])||[u[0],u[1],"","","",""];return `<li><details><summary><span class="grow">${esc(x[1])}</span></summary>${x[3]?`<p>${esc(x[3])}</p>`:""}${x[4]?`<p class="en">“${esc(x[4])}”</p>`:""}${x[5]?`<p class="tr"><b>ফাঁদ:</b> ${esc(x[5])}</p>`:""}<a class="link" href="${esc(read(T(t)+"#"+u[0]))}">পুরোটা পড়ুন</a></details></li>`};
    const own=typeof s.html==="function"?s.html():s.html||"",W=watchList(id,V),say=s.say?`<p class="lab">মুখে বলুন</p><p class="say">“${s.say}”</p>`:"",scar=s.scar?`<p class="lab">অভিজ্ঞরা জানে</p><p>${s.scar}</p>`:"";
    show(`${job?crumb("#jobs","সব position",s.n):crumb("#all","সব বিষয়",`${at+1} / ${SCENES.length}`)}<article class="scene"><h1>${s.h.split(/(?<=[,:]) /).map(x=>`<span>${x}</span>`).join(" ")}</h1>${watchHtml(W)}${s.keep?own:""}${say}${job?`<p class="lab">কী কী থাকে</p><p>${s.rounds}</p>`:""}
    <button type="button" class="btn go" data-got><span>${done?(nx?"পরেরটা":"তালিকায় ফিরুন"):job?"মাথায় ঢুকেছে":nx?"মাথায় ঢুকেছে, পরেরটা":"মাথায় ঢুকেছে, শেষ"}</span>${icon("arrow-right")}</button>
    <div class="pair">${pv?`<a class="link" href="#all/${pv.id}">আগেরটা</a>`:""}${done?`<button type="button" class="link" data-undo>দাগ তুলে দিন</button>`:nx?`<a class="link" href="${to}">পরে দেখব</a>`:""}</div></article>
    <section><h2>প্রশ্ন আর উত্তর</h2><details class="part scene"><summary><span class="grow">এক নজরে, ছবিতে</span></summary><p class="note">${s.d}</p><div class="fig">${FIG[id]()}</div>${s.keep?"":own}${scar}${V?`<p class="lab">Film-এর কথাগুলো</p><p>${V.cap.map(c=>esc(c[1])).join(" ")}</p>`:""}</details>${sceneUnits(id).map(([t,us,name])=>{const by=new Map((L[T(t)]||[]).map(x=>[x[0],x]));return `<details class="part"><summary><span class="grow">${esc(name||subj(T(t)).t)}</span><span class="end">${us.length}টা</span></summary><ul class="qa">${us.map(u=>ask(t,by,u)).join("")}</ul></details>`}).join("")}${s.more?rows(...s.more.map(([h,t])=>row(h[0]==="#"?h:read(h),t))):""}</section>${job?`<section><h2>এগুলোও লাগবে</h2>${rows(...s.first.map(x=>SCENES.find(c=>c.id===x)).map(c=>row("#all/"+c.id,c.n,c.h)))}</section>`:""}`,{tab:"today",title:s.n});
    mountWatch(W,V,s.n);if(id==="run")runQuery();
    const mark=on=>{const d=store.get("all",{});d[id]=on;store.set("all",d)};
    main.querySelector("[data-got]").addEventListener("click",()=>{mark(true);location.hash=to});
    const un=main.querySelector("[data-undo]");if(un)un.addEventListener("click",()=>{mark(false);route(true)});
  };
}
