# Full Stack / Senior Interview Roadmap

> **🌐 Live web app (সহজ):** https://riazbd.github.io/full-stack-interview-roadmap/ — শুনুন, দেখুন, পড়ুন, সব এক tap-এ। GitHub ঘাঁটা লাগবে না।


**Nav:** [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)

## 🇧🇩 কীভাবে খুলবে (সহজ ধাপ)

1. GitHub থেকে repo টা download/clone করো: `git clone https://github.com/riazbd/full-stack-interview-roadmap`
2. Folder খুলে `visuals/masterclass-visual.html` file টা double-click করো, browser এ খুলবে, internet লাগবে না।
3. শুনতে চাইলে **পুরো কোর্স শুনুন** চাপ দাও (মোট ২০টা track)। চোখ বন্ধ করে শোনা যাবে।
4. Poster দেখতে চাইলে `visuals/` folder, পড়তে চাইলে `topics/` folder, MP3 শুনতে `audio/` folder।
5. 🇧🇩 Bangladesh module আর 🌍 Global module **সম্পূর্ণ আলাদা** — আলাদা topic, poster, audio track। একটার tactic অন্যটায় মেশাবে না। তুলনা শুধু পার্থক্য বোঝার জন্য।

## 🇧🇩 আগে বাংলায়: এটা কী, কীভাবে পড়বে

এটা ৯০ দিনের interview প্রস্তুতির পুরো সিস্টেম। লক্ষ্য ৩টা পদের interview: Full Stack Developer, Senior Full Stack Developer, Senior Software Engineer। জায়গা: ঢাকার onsite/hybrid কোম্পানি আর remote কাজ। সব resource ফ্রি।

সংখ্যায় যা আছে: ১৮টা topic masterclass ([`topics/`](topics/sql.md)), ২০টা visual poster (HTML পেজে ১২টা core poster + শেষে link করা আরো ৮টা) + [master map](visuals/master-map.md) + [interactive HTML](visuals/masterclass-visual.html) ([`visuals/`](visuals/README.md)), ২০টা audio track ([`audio/`](audio/README.md)), ৩২৮টা শব্দের [বাংলা glossary](glossary-bangla.md), ৪টা phase ফাইল, আর root-এ ৬টা drill/defence ফাইল।

প্রতিটা topic ফাইলে প্রতিটা ধারণা একইভাবে সাজানো: **কী (What), কেন (Why), কীভাবে (How), কখন / কখন নয় (When / When NOT)**, একটা বাস্তব উদাহরণ, মুখে বলার মতো ১ লাইনের interview উত্তর, সাধারণ ফাঁদ (trap), drill উত্তরসহ, শেষে exit checklist।

### পড়ার পদ্ধতি (এটাই আসল জিনিস)

1. **একটা অংশ পড়ো, তারপর ফাইল বন্ধ করো।** না দেখে মুখে বলো। আটকে গেলে শুধু আটকানো জায়গাটা খুলে দেখো। আবার বন্ধ করে বলো। বারবার পড়লে চেনা লাগে, মনে থাকে না। মুখে বলতে পারলেই শেখা হলো।
2. **৬০ সেকেন্ডের visual পদ্ধতি:** [`visuals/`](visuals/README.md)-এর একটা cheat-sheet ৬০ সেকেন্ড শুধু দেখো, পড়ো না। ঢেকে ফেলো। ঘরটা মনে মনে হেঁটে প্রতিটা জিনিসের নাম মুখে বলো, তারপর interview লাইনটা বলো। ১২টা core topic = মনে মনে একটা বাড়ির ১২টা ঘর (memory palace), প্রতিটা ঘরের জায়গা বদলায় না। বাকি ৮টা poster (software engineering, any-stack, Bangladesh, global, FDE, roles/domains, beyond-technical, extras) এই বাড়ির বাইরের আলাদা module।
3. **Spaced review (ফাঁক দিয়ে আবার দেখা):** Day 0 শেখো, Day 1 আবার, Day 3, Day 7, Day 21। Interview-এর সকালে শুধু one-glance বাক্স আর ফাঁদগুলো, নতুন কিছু না।
4. **অচেনা শব্দে আটকালে** [glossary-bangla.md](glossary-bangla.md)-তে Ctrl+F দিয়ে খোঁজো। ৩২৮টা শব্দ, সহজ বাংলায় মানে + ১ লাইনের উদাহরণ।
5. **Checkbox তখনই টিক দেবে** যখন না দেখে প্রমাণ করতে পারবে: খালি পাতায় লেখা, timer দিয়ে drill, বা মুখে উত্তর। পড়া শেষ হলেই টিক নয়।

### ৯০ দিনের phase

| Phase | দিন | কী শিখবে | পাশের পরীক্ষা |
|---|---|---|---|
| [Phase 0: Basics repair](phase-0-basics.md) | 1-14 | SQL join/aggregate/window, OOP/SOLID, JS output prediction, DSA basics, HTTP/DNS/TCP, Anki শুরু, project dossier v1 | timer দিয়ে ২০টা mixed MCQ-তে ≥80%; না দেখে ১০টা SQL query; ২ মিনিটের project pitch রেকর্ড করা |
| [Phase 1: Core depth](phase-1-core.md) | 15-35 | Index/EXPLAIN/transaction, schema drill, Laravel+Node গভীরে, REST/auth/cache/queue/WebSocket, React/Next/TS, DSA pattern, Docker/CI, OWASP | ৩০ মিনিটে ERP schema index+constraintসহ; slow query live ঠিক করা; rate limiter + autocomplete বানিয়ে বোঝানো |
| [Phase 2: Senior / design](phase-2-senior.md) | 36-60 | timer দিয়ে system design (৬-৮টা drill: multi-tenant ERP, voice AI, RAGসহ), estimation, LLD, AI workflow/evals/cost, STAR bank, salary research | সংখ্যাসহ ৪৫ মিনিটের design রেকর্ড করা; project deep dive-এ ২০টা প্রশ্নের উত্তর; প্রতিটা STAR গল্প ৩ মিনিটের নিচে |
| [Phase 3: Mock + negotiation](phase-3-mock.md) | 61-90 | সপ্তাহে ২-৩টা mock, মিশ্র speed test, কোম্পানি অনুযায়ী প্রস্তুতি, take-home অনুশীলন, negotiation script | coding/design/behavioral তিনটাতেই ধারাবাহিক mock pass; লিখিত offer নিয়ে negotiation অনুশীলন করা |

সময়ের সৎ হিসাব: দিনে ২-৩ ঘণ্টা করে P0-তে মন দিলে ৩০ দিনে ঢাকার interview-এর জন্য তৈরি। ৬০ দিনে senior remote-এর জন্য বিশ্বাসযোগ্য। ৯০ দিনে mockসহ স্বস্তি। দিনে ১-১.৫ ঘণ্টা হলে গতি অর্ধেক করো, order বদলিও না।

**P0** = অবশ্যই জানতে হবে, **P1** = জানা উচিত, **P2** = জানলে ভালো।

### প্রতিদিনের routine (২-৩ ঘণ্টা)

- [ ] ১৫ মিনিট Anki: নিজের বানানো card, সামনে প্রশ্ন, পেছনে ৩ bullet উত্তর + উদাহরণ। SQL আর JS output card সবার আগে।
- [ ] ৪৫-৬০ মিনিট timer দিয়ে অনুশীলন: SQL query / DSA pattern / coding। আগে নিজে লড়ো, timer চালু, মুখে বলতে বলতে করো।
- [ ] ৪৫ মিনিট topic গভীরে পড়া, তারপর বই বন্ধ করে খালি পাতায় মনে করা, ২ মিনিট কাউকে শেখানোর মতো করে বলা (Feynman), ভুলগুলোর Anki card বানানো।
- [ ] ৩০ মিনিট project-এর গল্প বা system design-এর ছবি না দেখে আবার আঁকা।
- [ ] সপ্তাহে: ১-২টা mock, ১টা মিশ্র MCQ test (OOP/SQL/OS/JS output), mistake notebook দেখা, ১টা code-review drill।

প্রমাণ যা বলে: নিজেকে পরীক্ষা করা (retrieval practice) বারবার পড়ার চেয়ে ভালো কাজ করে। Highlight করা আর আবার পড়া দুর্বল পদ্ধতি। ফাঁক বাড়িয়ে review করো (Day 0, 1, 3, 7, 21), topic মিশিয়ে অনুশীলন করো যাতে কোন পদ্ধতি কখন লাগবে তা বাছতে শেখো। (সাধারণ learning science, interview-নির্দিষ্ট পরীক্ষা নয়; [resources.md](resources.md) দেখো।)

প্রতি phase-এ ১টা ছোট build, সময় বাঁধা। এগুলো product নয়, বোঝানোর জন্য:

- Phase 0: ERP-র মতো schema-তে SQL report pack।
- Phase 1: rate limiter + autocomplete + queue/idempotency demo।
- Phase 2: multi-tenant RLS mini-SaaS + voice/RAG design doc।

### কার জন্য, আর কোথায় দুর্বলতা

- ৫+ বছরের অভিজ্ঞতা; stack: TypeScript, Node.js, Laravel/PHP, React/Next.js/Vue, PostgreSQL/MySQL, Redis, Docker, Python, AI/LLM system (real-time AI voice receptionist, multi-tenant SaaS/ERP)।
- আগে ঠিক করতে হবে যেগুলো: **SQL-এর ভিত্তি (join ইত্যাদি), database schema design, নিজের project-এর architecture বোঝানো, চাপের মধ্যে মনে করা।**

Senior মানে বেশি trivia নয়। Senior interview-তে দেখা হয়: শুরু থেকে শেষ পর্যন্ত দায়িত্ব (schema থেকে API থেকে UI state), যুক্তি দিয়ে trade-off বোঝানো, চালানো/নিরাপত্তা/রক্ষণাবেক্ষণের চিন্তা, অস্পষ্ট কাজ এগিয়ে নেওয়া, দলের মান বাড়ানো। Coding থাকে, কিন্তু ওজন যায় design, বিচারবুদ্ধি আর আগের কাজের গভীর প্রশ্নে।

ঢাকার ধরন (অভিজ্ঞতা থেকে, প্রতি কোম্পানিতে যাচাই করো): MCQ/written screen (OOP/SQL/OS/DSA/logic), তারপর coding assessment (২-৩টা problem বা onsite contest), তারপর technical interview (resume/project, OOP, SQL query, basic system design), শেষে HR/salary। কেউ কেউ দিনব্যাপী assessment বা take-home project + defence নেয়। **ঢাকার জন্য Phase 0 বাদ দেওয়া যাবে না:** MCQ gate-এ আটকে গেলে design দক্ষতা দেখানোর সুযোগই আসে না।

সবার আগে ঠিক করো, এই order-এ:

1. Timer দিয়ে SQL-এ সাবলীলতা (join, GROUP BY/HAVING, window function, index/EXPLAIN, transaction/isolation)।
2. Schema design-এর একটা নির্দিষ্ট পদ্ধতি (access pattern, তারপর entity, তারপর key/index)।
3. দুটো প্রধান project-এর বর্ণনা: ২ মিনিটের আর ৭ মিনিটের version, সংখ্যা, trade-off আর একটা ব্যর্থতার গল্পসহ।
4. Timer দিয়ে system design-এর কাঠামো, multi-tenancy আর real-time voice AIসহ।
5. DSA pattern ঝালাই (৫০০ problem নয়)।
6. STAR গল্পের bank + live বিজ্ঞাপন থেকে ঢাকার salary bandসহ script।

### এই সিস্টেম যেসব ব্যর্থতা ঠিক করতে বানানো

1. **MCQ/basics gate:** production-এ পারলেও সংজ্ঞা ভুলে যাওয়া। সমাধান: Phase 0-তে প্রতিদিন মিশ্র drill।
2. **চুপচাপ solve করা:** interviewer না শুনলে কৃতিত্ব দিতে পারে না। প্রতিবার মুখে: প্রশ্ন আবার বলো, পরিষ্কার করো, সহজ সমাধান, তারপর ভালো সমাধান, edge case, code, test।
3. **অগভীর ভিত্তি:** "কেন/কীভাবে" প্রশ্নে ভেঙে পড়া। নিয়ম: প্রতিটা topic-এ কেন + কোথায় ভাঙে + উদাহরণ, ২ স্তর গভীরে।
4. **নিজের project বোঝাতে না পারা:** [project-defence.md](project-defence.md); যা রক্ষা করা যাবে না তা কমাও বা বাদ দাও; "আমি" বনাম "দল" পরিষ্কার রাখো।
5. **চেনা আর মনে করা এক নয়:** সমাধান দেখলে শেখা মনে হয়। আগে নিজে চেষ্টা, খালি পাতা, Anki, ৩/৭/২১ দিন পর আবার।
6. **সংখ্যা নেই:** complexity/trade-off/testing-এর কথা সংখ্যা ছাড়া। শেষের checklist প্রতিবার মুখে বলো।
7. **আতঙ্কে ফাঁকা হয়ে যাওয়া:** তৈরি recovery script: থামো, প্রশ্ন আবার বলো, "X আমি প্রতিদিন ব্যবহার করি না, ধারণাটা হলো..., docs-এ যাচাই করব", যুক্তি চালিয়ে যাও। সৎ স্বীকারোক্তি ভুয়া সাবলীলতার চেয়ে ভালো।
8. **Design-এ বাড়াবাড়ি** (শুরুতেই microservices/Kafka/sharding): timer-এর কাঠামো, আগে সহজটা।
9. **Salary-তে প্রথম সংখ্যা বলে ফেলা / সাথে সাথে রাজি হওয়া:** [behavioral-and-salary.md](behavioral-and-salary.md)-এর script।
10. **AI-এর ওপর নির্ভরতা:** AI বন্ধ করে অনুশীলনই নিয়ম; AI চালু drill শুধু যেই round-এ AI স্পষ্টভাবে অনুমোদিত। কোম্পানি ও round অনুযায়ী নিয়ম বদলায়; বলা না থাকলে নিষেধ ধরে নাও, recruiter-কে লিখিতভাবে জিজ্ঞেস করো। নিষেধ থাকলে লুকিয়ে AI ব্যবহার কখনো নয়।

### অগ্রগতি মাপা

- [ ] Phase 0 exit test pass (তারিখ: ____)
- [ ] Phase 1 exit test pass (তারিখ: ____)
- [ ] Phase 2 exit test pass (তারিখ: ____)
- [ ] Phase 3: ৬+ mock শেষ, negotiation script অনুশীলন করা (তারিখ: ____)
- [ ] দুটো প্রধান project-এর dossier আসল সংখ্যাসহ তৈরি
- [ ] STAR bank: ৬-৮টা গল্প, প্রতিটা মুখে ৩ মিনিটের নিচে
- [ ] এই সপ্তাহে live বিজ্ঞাপন থেকে salary band আবার দেখা

### সততার নিয়ম

- সংখ্যা, ব্যবহারকারী, আয় বা launch-এর অবস্থা বানিয়ে বলা যাবে না। "কীভাবে মেপেছি"সহ মোটামুটি হিসাব ভুয়া নিখুঁত সংখ্যার চেয়ে ভালো। Resort Mela বানানো হয়েছে, launch হয়নি; সেভাবেই বলবে।
- CV-তে যে technology আছে, তা ২ স্তর গভীরে রক্ষা করতে না পারলে কমিয়ে লেখো।
- এই repo-র salary সংখ্যাগুলো আলাদা আলাদা চাকরির বিজ্ঞাপন থেকে, বাজারের median নয়। Negotiation-এর আগে live বিজ্ঞাপন আবার দেখো।

---

## English: what this is and how to use it

A 90-day interview preparation system for Full Stack Developer, Senior Full Stack Developer, and Senior Software Engineer roles: Dhaka onsite/hybrid companies and remote roles. All resources are free.

By the numbers: 18 topic masterclasses in [`topics/`](topics/sql.md), 20 visual posters (12 core posters inside the HTML page plus 8 more linked at its end) plus a [master map](visuals/master-map.md) and an [interactive HTML page](visuals/masterclass-visual.html) in [`visuals/`](visuals/README.md), 20 audio tracks in [`audio/`](audio/README.md), a [328-term Bangla glossary](glossary-bangla.md), 4 phase files, and 6 root drill/defence files.

Every topic file teaches each concept the same way: **What, Why, How, When / When NOT**, a real-world scenario, a one-line interview answer to say aloud, the common trap, drills with answers, and an exit checklist.

### The study system

1. **Read one section, close the file, say it aloud from memory.** Open it only for the part you missed, then close and repeat. Re-reading builds recognition, not recall.
2. **60-second visual method:** look at a [`visuals/`](visuals/README.md) cheat-sheet for 60 seconds without reading, cover it, walk its memory-palace room (12 core topics, 12 fixed rooms; the other 8 posters are separate modules outside the palace) naming every object aloud, then say the interview line.
3. **Spaced review:** Day 0, Day 1, Day 3, Day 7, Day 21. On the interview morning, only one-glance boxes and traps. Nothing new.
4. **Stuck on a word:** search [glossary-bangla.md](glossary-bangla.md) with Ctrl+F. 328 terms, plain Bangla meaning plus a one-line example.
5. **Tick a checkbox only when you can prove it** without looking: blank-page recall, timed drill, or spoken answer. Finishing reading is not proof.

Phases, daily routine (2-3 hours: 15 min Anki, 45-60 min timed practice, 45 min deep dive with blank-page recall, 30 min project/design redraw), failure modes, and honesty rules are in the Bangla section above with the same numbers. Priority key: **P0** must-know, **P1** should-know, **P2** nice-to-have.

Timeline: 30 days at 2-3 h/day on P0 is Dhaka-ready; 60 days is senior-remote credible; 90 days includes mocks. At 1-1.5 h/day, halve the pace, keep the order.

## Full index / পুরো সূচি

### Phases (90 days)

| Phase | Days | File |
|---|---|---|
| Phase 0: Basics repair | 1-14 | [phase-0-basics.md](phase-0-basics.md) |
| Phase 1: Core depth | 15-35 | [phase-1-core.md](phase-1-core.md) |
| Phase 2: Senior / design | 36-60 | [phase-2-senior.md](phase-2-senior.md) |
| Phase 3: Mock + negotiation | 61-90 | [phase-3-mock.md](phase-3-mock.md) |

### Topic masterclasses (18, in this order: foundation first, then Bangladesh/global/FDE/roles)

| # | Masterclass | What it makes you able to do |
|---|---|---|
| 0 | [Software Engineering](topics/software-engineering.md) | What software engineering is, SDLC, roles, principles, architecture, testing, Agile, senior mindset |
| 1 | [SQL](topics/sql.md) | Write join/window/report queries, read EXPLAIN, fix slow queries, handle transactions and races |
| 2 | [Schema Design](topics/schema-design.md) | Design ERP/SaaS schemas live: RBAC, inventory, accounting, payroll, multi-tenancy/RLS |
| 3 | [Laravel + PHP](topics/laravel-php.md) | Explain lifecycle/container/Eloquent/N+1/queues and defend production choices |
| 4 | [Node.js + TypeScript](topics/node-typescript.md) | Event loop, streams, worker threads, TS types; predict output, debug p99/memory |
| 5 | [React + Next.js](topics/react-nextjs.md) | JS core, hooks, state, RSC/SSR/ISR, Web Vitals, browser internals |
| 6 | [API, Auth & Security](topics/api-auth-security.md) | REST, idempotency, JWT/OAuth, IDOR, OWASP Top 10:2025 with fixes |
| 7 | [System Design Scenarios](topics/system-design-scenarios.md) | Timed design framework + 10 worked drills: multi-tenant ERP, voice AI, RAG included |
| 8 | [DSA, OOP & CS](topics/dsa-oop-cs.md) | Pattern recognition, SOLID/patterns, OS/networking/HTTP/Git for MCQ and coding gates |
| 9 | [DevOps & Production](topics/devops-production.md) | Docker, CI/CD, deployment, monitoring, incidents, Redis, backups |
| 10 | [AI / LLM](topics/ai-llm.md) | RAG, agents, evals, voice-AI latency, cost, AI-assisted workflow answers |
| 11 | [Real-World Scenarios](topics/real-world-scenarios.md) | 22 production incidents: first 15 minutes, diagnosis, fix, prevention, interview story |
| 12 | [Behavioral & HR](topics/behavioral-hr.md) | STAR bank, salary negotiation scripts, red flags, questions to ask |
| 13 | [Any Stack](topics/any-stack.md) | Any stack, any question: universal concepts mapped across 31 stacks, unknown-stack survival scripts |
| 14 | [Bangladesh Interviewer-Proof](topics/bangladesh-interviewer.md) | 🇧🇩 BD only: personal/tricky/nervous/Dhaka, job-hopping, dropout, credibility |
| 15 | [Global Interview](topics/global-interview.md) | 🌍 Intl only: FAANG/EU/remote, Amazon LP, visa, USD/EUR comp |
| 16 | [Forward Deployed Engineer (FDE)](topics/forward-deployed-engineer.md) | FDE role: customer-embedded, discovery, prototype, AI deployment |
| 17 | [Roles & Domains](topics/roles-and-domains.md) | Gap-audit fill: staff/principal, SRE, data, security, distributed, product |

### Visuals (20 posters + map + HTML: 12 core in-page, 8 more linked)

Start at [visuals/README.md](visuals/README.md) for the 60-second method and the 12-room memory palace (core posters; 8 more posters are linked at the end of the HTML page). Whole syllabus on one page: [visuals/master-map.md](visuals/master-map.md). Interactive page (open locally, no internet needed): [visuals/masterclass-visual.html](visuals/masterclass-visual.html) with an animated request journey, clickable palace rooms, 28 metaphor flip-cards, live search, a 60-second recall timer, and a printable cheat-sheet.

Cheat-sheets: [sql](visuals/sql.md) · [schema-design](visuals/schema-design.md) · [laravel-php](visuals/laravel-php.md) · [node-typescript](visuals/node-typescript.md) · [react-nextjs](visuals/react-nextjs.md) · [api-auth-security](visuals/api-auth-security.md) · [system-design](visuals/system-design.md) · [dsa-oop-cs](visuals/dsa-oop-cs.md) · [devops-production](visuals/devops-production.md) · [ai-llm](visuals/ai-llm.md) · [real-world-scenarios](visuals/real-world-scenarios.md) · [behavioral-hr](visuals/behavioral-hr.md) · [software-engineering](visuals/software-engineering.md) · [any-stack](visuals/any-stack.md) · [bangladesh-interviewer](visuals/bangladesh-interviewer.md) · [global-interview](visuals/global-interview.md) · [forward-deployed-engineer](visuals/forward-deployed-engineer.md) · [roles-and-domains](visuals/roles-and-domains.md) · [beyond-technical](visuals/beyond-technical.md) · [extras](visuals/extras.md)


### 🎧 Audio course: শুনুন, পড়া লাগবে না (listen, no reading needed)

Open [visuals/masterclass-visual.html](visuals/masterclass-visual.html) and press **পুরো কোর্স শুনুন / Play full course** (20 tracks: intro + 19 topics). Real MP3 narration is inside [audio/](audio/README.md): Bangla explanation plus English interview lines, hostile follow-up drills included, continuous playlist, speed control, resume where you stopped. Scripts: [audio/scripts/](audio/README.md). No internet, no API key, no asking anyone: clone, open, press play, listen eyes-closed.

### Extras (practice system)

| File | Use |
|---|---|
| [extras/study-calendar-90.md](extras/study-calendar-90.md) | Day-by-day 90-day calendar, plus 60-day and 30-day crash variants, mastery gates |
| [extras/mcq-bank.md](extras/mcq-bank.md) | 240 Dhaka-gate MCQs with trap distractors and Bangla explanations |
| [extras/anki-cards.tsv](extras/anki-cards.tsv) + [extras/anki-README.md](extras/anki-README.md) | 415 Anki flashcards, FSRS settings, import steps |
| [extras/mock-interviews.md](extras/mock-interviews.md) | 45/60-min mock scripts, rubric, 36 hostile follow-ups, story bank, debrief |
| [extras/coding-drills.md](extras/coding-drills.md) | 15 patterns, worked to completion to blank fading, solutions verified |
| [extras/english-phrases-bangla.md](extras/english-phrases-bangla.md) | 111 interview phrases with Bangla meaning and pronunciation |
| [extras/interview-day.md](extras/interview-day.md) | Day-before and morning-of system, blank-mind recovery, salary one-pager |
| [extras/company-prep-template.md](extras/company-prep-template.md) | Per-company prep template with worked ERP example |
| [extras/beyond-technical.md](extras/beyond-technical.md) | Dress, documents, offer letter, probation/bond traps, references, rejection, multiple offers |
| [DESIGN.md](DESIGN.md) | Design system: purpose and convergence tests, constrained scales, Bangla typography |
| [scripts/anti-slop-lint](scripts/anti-slop-lint) | Runnable anti-slop linter for this repo |

### Root files

| File | Use |
|---|---|
| [glossary-bangla.md](glossary-bangla.md) | 328 technical terms in plain Bangla, 11 categories, A-Z inside each category |
| [sql-and-schema.md](sql-and-schema.md) | Heaviest-weighted drill file: SQL checklist, schema ritual, ERP drills, multi-tenancy |
| [system-design.md](system-design.md) | Timed framework, building blocks, canonical drills, estimation cheat sheet |
| [project-defence.md](project-defence.md) | Dossier structure and walkthroughs for Riley and Resort Mela (built, not launched) |
| [question-bank.md](question-bank.md) | Most-asked questions per topic, for timed drilling |
| [behavioral-and-salary.md](behavioral-and-salary.md) | STAR bank, HR answers, salary scripts, Dhaka bands from individual ads |
| [resources.md](resources.md) | Free study resources only |
| [ANTI-SLOP.md](ANTI-SLOP.md) | Writing rules for this repo: numbers over adjectives, no filler |
| [INSTRUCTIONS-CHECKLIST.md](INSTRUCTIONS-CHECKLIST.md) | Checklist that every instruction for this repo was followed |

## Design principles used in these files

Benchmarks: Linear and Stripe docs for structure, Apple HIG for clarity, Duolingo for habit loops, Notion for scannable blocks. What is actually present here:

- **One job per file, stated at the top.** Nav line under every title and repeated at the bottom, so no file is a dead end. (Linear/Stripe docs: predictable location, no hunting.)
- **Same shape every time.** Topic files repeat What/Why/How/When, trap, drill, exit checklist. Root files repeat heading, Bangla summary block, checklist. You learn the shape once, then only the content is new. (Apple HIG: consistency lowers effort.)
- **Scannable blocks over paragraphs.** Tables for comparisons, checklists for actions, one idea per bullet, numbers instead of adjectives: "20 MCQ at 80%+", "Day 0/1/3/7/21", "60 seconds". (Notion-style blocks; Stripe-style specifics.)
- **Recall built into the layout.** Cover-and-say steps, blank-page checks, exit checklists you tick only on proof, spaced review dates. Progress is visible: phase exit tests and dated checkboxes. (Duolingo: short loops, visible progress, streak-friendly daily routine of 2-3 hours split into 15/45/45/30 blocks.)
- **Bangla first where it removes friction.** Glossary and README lead in Bangla; every root-file section opens with a one-to-three-line Bangla summary, then the English detail you will say in the interview.
- **Density with anchors.** Visual cheat-sheets pack matrices, decision trees, thresholds, and commands, anchored to 12 fixed memory-palace rooms with metaphors (SQL = kitchen, Node = cha stall, JWT = embassy wristband, system design = Dhaka traffic), plus 8 further posters outside the palace (software engineering, any-stack, Bangladesh, global, FDE, roles/domains, beyond-technical, extras).
- **HTML page:** live search, keyboard access, ARIA labels, dark/light toggle, print stylesheet, 60-second timer, 28 flip-cards, 12 core posters (84 matrices, 629 decision rows) plus 8 linked posters, 20-track audio playlist. Opens locally with no internet.

---

**Nav:** [Glossary 🇧🇩](glossary-bangla.md) · [Phase 0](phase-0-basics.md) · [Phase 1](phase-1-core.md) · [Phase 2](phase-2-senior.md) · [Phase 3](phase-3-mock.md) · [SQL & Schema](sql-and-schema.md) · [System Design](system-design.md) · [Project Defence](project-defence.md) · [Question Bank](question-bank.md) · [Behavioral & Salary](behavioral-and-salary.md) · [Resources](resources.md) · [Visuals](visuals/README.md)
