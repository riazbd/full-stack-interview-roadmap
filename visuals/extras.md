# Extras: Visual Cockpit — অনুশীলনের যন্ত্রপাতি এক দেয়ালে

⬅ [README](../README.md) · [Master map](master-map.md) · [Beyond Technical poster](beyond-technical.md) · [Glossary](../glossary-bangla.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** Topic poster শেখায় *কী জানবে*; এই poster শেখায় *কীভাবে অনুশীলন করবে* — drills, MCQ gate, mock, interview-day, English বাক্য, company prep, calendar, Anki।
> প্রতিদিনের ছক (§7) থেকে শুরু করো, তারপর যেদিন যে যন্ত্র লাগবে সেই wall খোলো। 🔴 trap · 🔵 মুখে বলার লাইন · সংখ্যাগুলোই নিয়ম (80% gate, timer, buffer)।

**Memory Palace: THE TRAINING GROUND** — মাঠে ৮টা station: pattern drill → MCQ gate → mock ring → interview-day gate → English phrase bench → company scout desk → calendar wall → Anki box। পাশে root drill ফাইলগুলোর মানচিত্র।
> Legend: 🔴 trap | 🟢 do | 🟡 careful | 🔵 say aloud

**সূচি (Contents):**

- [ONE GLANCE: পুরো training ground এক দেয়ালে](#one-glance-পুরো-training-ground-এক-দেয়ালে)
- [HERO MAP: প্রতিদিনের loop](#hero-map-প্রতিদিনের-loop)
- [1 Coding drills: 15 patterns, fading method](#1-coding-drills-15-patterns-fading-method)
- [2 MCQ bank: 240 questions, 80% gate](#2-mcq-bank-240-questions-80-gate)
- [3 Mock interviews: pressure system + rubric](#3-mock-interviews-pressure-system--rubric)
- [4 Interview day: checklist + recovery script](#4-interview-day-checklist--recovery-script)
- [5 English phrases: 111 ready sentences + grammar traps](#5-english-phrases-111-ready-sentences--grammar-traps)
- [6 Company prep: one company, one page](#6-company-prep-one-company-one-page)
- [7 Study calendar 90/60/30 + Anki](#7-study-calendar-906030--anki)
- [8 Root drill files map: phase / question-bank / project-defence](#8-root-drill-files-map-phase--question-bank--project-defence)
- [🔴 TRAP WALL](#trap-wall)
- [60-SECOND DRILL](#60-second-drill)
- [✅ COVERAGE CHECKLIST: every extras + root drill file](#coverage-checklist-every-extras--root-drill-file)

## ONE GLANCE: পুরো training ground এক দেয়ালে
> 🇧🇩 সহজ বাংলায়: পড়া প্রমাণ নয় — না দেখে বলা/লেখা, timer-এ gate পাশ, record শোনা: এগুলোই প্রমাণ।

```
┌────────────────────── THE TRAINING GROUND ──────────────────────┐
│ DRILLS   15 patterns · worked→completion→blank · signal আগে     │
│ MCQ      240 = 8×30 · 30min/30Q · পাশ ≥24 (80%) · guess=miss    │
│ MOCK     45m structured / 60m pressure · rubric 4 axis × 1–5    │
│ DAY      আগের দিন 22:00 শেষ · buffer ×1.5 · recovery script মুখস্থ│
│ ENGLISH  111 বাক্য 7 মুহূর্তে · প্রতিদিন 10টা × 3 বার জোরে        │
│ COMPANY  ২–৩ দিন আগে ১ পাতা · source ছাড়া UNKNOWN, বানানো নয়    │
│ CALENDAR প্রতিদিন ~2h40 · gate 80% না পেলে repair, এগোনো নয়     │
│ ANKI     415 card · উত্তর মুখে বলে তারপর উল্টাও · due আগে       │
└────────────────────────────────────────────────────────────────┘
```

| Anchor | সত্যি এক লাইনে |
|---|---|
| Fading | সাহায্য ধাপে ধাপে সরালে তবেই নিজের পায়ে দাঁড়ানো শেখা যায় |
| Gate | 80% না পেলে পরের topic নয় — ভুল ঠিক করাই পরের topic |
| Timer | Timer-এ 0 মানে মাঝবাক্যে থামো; অসমাপ্ত = data, ব্যর্থতা নয় |
| Record | Communication স্মৃতি থেকে score করা যায় না — record করতেই হবে |
| Blank | যা জানো না তা blank রাখো; blank = জিজ্ঞেস করার প্রশ্ন |

## HERO MAP: প্রতিদিনের loop
> 🇧🇩 সহজ বাংলায়: একই চক্র প্রতিদিন — ভুল খাতা থেকে Anki, Anki থেকে মুখ, মুখ থেকে mock।

```mermaid
flowchart LR
    A["Anki due 15m<br/>মুখে বলে উল্টাও"] --> B["Topic 45–60m<br/>পড়ে বন্ধ করে বলো"]
    B --> C["Poster 60s<br/>ঢেকে নাম বলো"]
    C --> D["Retrieval 45m<br/>timer, no notes"]
    D --> E["MCQ gate<br/>≥80% ?"]
    E -->|"হ্যাঁ"| F["Mock / spoken<br/>record + score"]
    E -->|"না"| G["Repair 45m<br/>ভুল category আগে"]
    G --> B
    F --> H["Mistake notebook<br/>১ লাইন + Anki card"]
    H --> A
```

## 1 Coding drills: 15 patterns, fading method
> 🇧🇩 সহজ বাংলায়: প্রতিটা pattern তিন ধাপে — প্রথমে সমাধান দেখে বোঝো (worked), তারপর অর্ধেক দেওয়া code শেষ করো (completion), শেষে ফাঁকা পাতায় নিজে (blank)। প্রশ্ন শুনে আগে pattern চেনো, তারপর code। Source: [extras/coding-drills.md](../extras/coding-drills.md)

| # | Pattern | Signal (প্রশ্নে যা শুনবে) | Complexity | 🔴 Trap |
|---|---|---|---|---|
| 1 | Hash map (Two Sum) | pair / "আগে দেখেছি?" / count, unsorted | O(n) / O(n) | Brute O(n²) না বলে সরাসরি লাফ |
| 2 | Two pointers | sorted + pair/triplet, palindrome, দুই প্রান্ত | O(n) / O(1) | Unsorted-এ চালানো |
| 3 | Sliding window | longest/shortest contiguous subarray/substring + শর্ত | O(n) / O(min(n,alphabet)) | Negative থাকলে window ভাঙে |
| 4 | Prefix sum | subarray sum = K, বিশেষ করে negative সহ | O(n) / O(n) | Seed {0:1} ভুলে যাওয়া |
| 5 | Binary search on answer | minimum capacity / smallest X যাতে feasible, monotonic | O(n log sum) / O(1) | Monotonic যাচাই না করা |
| 6 | Monotonic stack | next greater/smaller, daily temperatures, span | O(n) / O(n) | Value রাখা, index নয় |
| 7 | Fast & slow pointers | linked list middle/cycle/nth-from-end, length অজানা | O(n) / O(1) | Cycle-এ দুজন সমান ধরে নেওয়া |
| 8 | BFS | shortest path/min steps, unweighted graph/grid, level-by-level | O(rows×cols) | Weighted-এ BFS (Dijkstra লাগে) |
| 9 | Backtracking | all combinations/permutations/subsets, N-queens | O(n·2ⁿ) / O(n) depth | Choose-recurse-**unchoose** ভুলা |
| 10 | Top-K (freq + bucket) | top k frequent / kth largest / most common | O(n) / O(n) | Full sort O(n log n) অকারণে |
| 11 | DP 1D (house robber) | পরপর সিদ্ধান্ত, একটা নিলে পরেরটা বন্ধ, max sum + শর্ত | O(n) / O(1) | State/recurrence না বলে code |
| 12 | DP coin change | min coins / ways, reusable item | O(amount×coins) | Greedy বিশ্বাস — [1,3,4], 6: greedy 4+1+1, optimal 3+3 |
| 13 | Intervals | meetings/bookings/range overlap, minimum rooms | O(n log n) sort | End inclusive/exclusive গুলানো |
| 14 | Union-Find | group merge হতে থাকে, "connected কিনা", cycle undirected | ≈O(n+edges) | Path compression ছাড়া ধীর |
| 15 | Trie | prefix/autocomplete/"starts with" | O(word length) | Hash set দিয়ে prefix খোঁজা |
- 🟢 Drill log প্রতি pattern-এ: worked পড়া+ব্যাখ্যা তারিখ → completion ≤10m pass/fail → blank timed pass/fail
- 🔵 "The key observation is…" দিয়ে pattern-এর নাম আগে বলো, তারপর complexity, তারপর code

## 2 MCQ bank: 240 questions, 80% gate
> 🇧🇩 সহজ বাংলায়: ৮ ভাগে ৩০টা করে, প্রতিটায় ফাঁদ-ওয়ালা ভুল option — ঠিক screening পরীক্ষার মতো। উত্তর spoiler-এ, বাংলায় ব্যাখ্যাসহ: কোনটা ঠিক, বাকিগুলো কেন ভুল। Source: [extras/mcq-bank.md](../extras/mcq-bank.md)

| # | Category (30 করে) | Source topic |
|---|---|---|
| 1 | OOP / SOLID / Patterns | dsa-oop-cs |
| 2 | SQL | sql |
| 3 | OS (process/thread/memory) | dsa-oop-cs |
| 4 | DSA | dsa-oop-cs |
| 5 | JavaScript / TypeScript | react-nextjs |
| 6 | Laravel / PHP | laravel-php |
| 7 | React / Next.js | react-nextjs |
| 8 | Networking / API / Security | api-auth-security |

| Set | প্রশ্ন | সময় | পাশ | Fail হলে |
|---|---|---|---|---|
| Daily gate | 10 (এক category) | 10m | ≥8 (80%) | পরদিন সকালে 45m repair, নতুন topic-এর আগে; প্রতিটা miss log |
| Weekly set | 30 mixed | 30m | ≥24 | দুর্বল ২ category আবার পড়ো, ৩ দিন পর নতুন 30 |
| Category test | 30 (পুরো এক ভাগ) | 30m | ≥24 | <18 (60%): topic file থেকে শুরু; 18–23: drills+Anki, ৭ দিন পর retake |
| Full mock screen | 60 mixed | 60m | ≥48 | Phase gate fail — plan থামে, repair week |
- 🟢 Timer visible, এক pass, খোঁজা নয়, মাঝখানে spoiler নয় · guess করো ফাঁকার বদলে, `?` চিহ্ন দাও — guessed-right = repair-এর জন্য miss
- 🟢 Score আগে, spoiler পরে · প্রতিটা miss = mistake notebook-এ ১ লাইন (প্রশ্ন, তোমার উত্তর, সঠিক নিয়ম এক বাক্যে) + Anki card
- 🟢 Category পাশ = ≥80% **দুইবার**, কমপক্ষে ৭ দিন ব্যবধানে (একই দিন retake = উত্তরের স্মৃতি, নিয়মের নয়)
- 🟡 Dhaka cut-off company ভেদে বদলায়, প্রকাশিত নয়; 60% কোনো কোনো screen-এর floor, 80% এখানকার training target — floor-এর উপরে train করো

## 3 Mock interviews: pressure system + rubric
> 🇧🇩 সহজ বাংলায়: আসল ঘরের চাপ আগেই বানিয়ে অনুশীলন — timer, record, মাঝখানে বাধা, requirement বদল। Source: [extras/mock-interviews.md](../extras/mock-interviews.md)

### Setup rules (দুই format-এই)
| Rule | Concrete |
|---|---|
| Timer | Visible countdown; 0 হলে মাঝবাক্যে থামো |
| Speaking | সব ভাবনা মুখে; silence >20s = communication point lost |
| Tools | Plain editor/paper; autocomplete/AI/docs নয় — আসল round-এ লিখিত অনুমতি থাকলেই; ধরে নাও banned |
| Recording | প্রতিবার phone/screen record |
| Interviewer | সেরা: অচেনা/peer যে বাধা দেবে; চলনসই: বন্ধু attack প্রশ্ন ঠান্ডা মাথায় পড়বে; একা: record করে 24h পরে score |
| প্রশ্ন | আগে বেছে sealed: 1 coding/SQL + 1 design/project + 1 behavioral; উঁকি দিয়ে pre-solve নয় |
| Frequency | শেষ phase-এ সপ্তাহে ২–৩; senior loop-এর আগে কমপক্ষে ৬ pressure mock; mock+debrief 75–90m |

### 45m structured vs 60m pressure
| 45m block | সময় | Pass signal | 60m-এ বাড়তি চাপ |
|---|---|---|---|
| Warm-up pitch | 0–3 | 90s, সময়ে শেষ, why-this-role দিয়ে শেষ | Cold open: "60 seconds. Start." |
| Clarify | 3–8 | Code/design-এর আগেই scope confirm | Ambiguous problem; শুধু যা জিজ্ঞেস করবে তার উত্তর |
| Brute force first | 8–13 | সঠিক-কিন্তু-ধীর baseline + কেন scale-এ ভাঙে | প্রতি সিদ্ধান্তে "why?" + "what breaks first?"; ~20m-এ requirement বদল |
| Optimised design | 13–25 | Trade-off "X over Y because Z" | Implementation clock-এ; 35m-এ "10 min left: what do you cut?" — মুখে scope কাটো |
| Implement/detail | 25–38 | Core path চলে, 2m নীরবতা নেই | Failure drill: "prod down / query 8s / same row edited — next 10 minutes?" |
| Test + edge | 38–42 | 2 normal + 2 edge; bug নিজে ধরো | Behavioral ambush: conflict/deadline/cheaper candidate |
| Close | 42–45 | Complexity summary, পরিষ্কার শেষ | Salary প্রশ্ন + তোমার ১ প্রশ্ন; hard stop 60:00 |

### Scoring rubric: 4 axis × 1–5 (3 = hireable baseline)
| Axis | 1 | 3 | 5 |
|---|---|---|---|
| Problem navigation | সরাসরি code, ভুল সমস্যা | Restate + ৩+ নির্দিষ্ট প্রশ্ন + assumption মুখে | লুকানো trap আগেই ধরা; requirement বদলে re-scope, restart নয় |
| Solution design | Random component, minute 2-এ Kafka/sharding | Component + data model + flow + ১ trade-off | Failure mode design-এই: idempotency, retry, audit, rollback — জিজ্ঞেসের আগে |
| Technical excellence | Normal case-ই ভুল | Normal+edge ঠিক, complexity ঠিক, index যুক্তিসহ | Race/isolation/EXPLAIN সামলানো; কোন log/metric প্রমাণ করে তা বলা |
| Communication | >1m নীরব coding, bluff | Signpost, think aloud, সৎ "জানি না, এভাবে যাচাই করব" | Clock নিজে চালাও, scope কাটার প্রস্তাব ঠিক সময়ে, summary থেকে feedback form লেখা যায় |
- 🟢 Follow-up attack bank topic অনুযায়ী: SQL/schema · Node/TS/API · Laravel/PHP · React/Next · system design · AI/LLM · behavioral/project
- 🟢 Story bank: 8–12 STAR গল্প, এক গল্প অনেক প্রশ্নে (S1 hard problem, S2 prod failure, …) — আসল ঘটনা, বানানো metric নয়
- 🟢 Debrief 15m: প্রশ্ন হুবহু, কোথায় freeze, কী পারোনি, সর্বোচ্চ ৩ fix + drill + তারিখ
- 🟢 Desensitisation ladder: চাপ ধাপে ধাপে বাড়াও; শেষ ২–৩ সপ্তাহে weekly cadence

## 4 Interview day: checklist + recovery script
> 🇧🇩 সহজ বাংলায়: আগের দিন বিকেল থেকে পরদিন সকাল পর্যন্ত এই wall-ই checklist। নতুন কিছু শেখার সময় এটা নয়। Source: [extras/interview-day.md](../extras/interview-day.md)

| কখন | কী |
|---|---|
| আগের দিন 18:00-এর মধ্যে | Company/ঠিকানা/floor/contact offline screenshot · সময়, round type, **AI policy লিখিত confirm** (না হলে ধরে নাও no AI/phone) · কাদের সঙ্গে দেখা + ৩ tailored প্রশ্ন · route+buffer, ভাড়া, charge |
| আগের দিন রাতে | CV×3, NID copy (+মূল চাইলে), certificate শুধু চাইলে, notebook+2 কলম, salary one-pager পকেটে (নিজের চোখের জন্য) — এক folder-এ আজই |
| হালকা review ≤90m | Pitch 90s ×2 timed · 4 STAR একবার করে · JOIN/GROUP BY/index trap + ২ project architecture 7m করে · company one-pager একবার · **নতুন topic নয়, pressure mock নয়** |
| শরীর | পোশাক তৈরি (এক ধাপ formal), স্বাভাবিক dinner, alarm ×2, ঘুম ৭–৮h (10টার interview হলে 23:00-এ বিছানা) |
| সকাল T−3h→T | T−3h ওঠা, প্রথম 30m phone-scroll নয় · T−2.5h চেনা breakfast, স্বাভাবিক চা/কফি · T−2h review ≤20m তারপর ফাইল বন্ধ · T−1h45 পোশাক+ব্যাগ ছুঁয়ে যাচাই, phone ≥80% · T−1h30 বের (60m রাস্তা+30 buffer উদাহরণ) · T−15 এলাকায়, T−10..5 ঢোকা · T−5 washroom, পানি, phone silent, শ্বাস |
| Travel buffer | ×1.5, কমপক্ষে +30m (40m রাস্তা→70m আগে; 90m→2h15) · বৃষ্টি/hartal ×2 · ফেরার দ্রুত ভাড়া সঙ্গে · দেরি হলে শুরুর আগেই এক লাইন, পৌঁছে এক ক্ষমা |
| ঘরে প্রথম/শেষ 5m | সালাম, বসতে বললে বসো, পানি নাও (pause-এর হাতিয়ার), pitch 90s why-role দিয়ে শেষ, solve-এর আগে clarify · signpost, মাঝপথে check-in, clock দেখে নিজে scope কাটার প্রস্তাব · শেষে summary + ৩ প্রশ্ন + next steps/timeline + ধন্যবাদ |
| বাসায় ফিরে 15m | Debrief log তাজা থাকতে: প্রশ্ন হুবহু, freeze কোথায়, salary/process তথ্য, সর্বোচ্চ ৩ fix — তারপর বিশ্রাম; interview data, রায় নয় |

### মাথা ফাঁকা হলে: recovery routine (মুখস্থ)
> 🇧🇩 মাথা ফাঁকা মানে জ্ঞান নেই তা নয় — চাপে মনে করা আটকে যায় (রিকশায় ফেরার পথে মনে পড়াই প্রমাণ)। সমাধান routine: **শ্বাস → প্রশ্ন আবার বলা → ছোট উদাহরণ → ধারণা → যাচাইয়ের উপায়**।
- শ্বাস: box breathing 4 round (4-4-4-4) বা physiological sigh (দুই ছোট inhale, এক লম্বা exhale) ×2–3; ঘরে উত্তর শুরুর আগে এক ধীর exhale = অদৃশ্য ৫ সেকেন্ড
- 🔵 "Let me think about this for a moment. Let me restate the question: you are asking about ___. The concept, as I understand it, is ___. Let me take a small example: ___. So my answer is ___, and in production I would verify ___ in the documentation."
- নিয়ম: একবারে এক প্রশ্ন (আগের ভুল পরেরটাকে বিষাক্ত করে) · ধীর ≠ দুর্বল (৫s pause = thoughtful) · interviewer শত্রু নয় · **নিজেকে অপমান নয় কখনো** ("আমি SQL-এ খারাপ" চলমান ধারাভাষ্য নয়) · পানির চুমুক/সময় চাওয়া স্বাভাবিক

### LEFT JOIN lesson: সংজ্ঞা freeze হয়, উদাহরণ হয় না
```
customers: (1,Rahim) (2,Karim) (3,Selim)   orders: (101,cust=1) (102,cust=1)
INNER JOIN → 2 rows (শুধু match; Karim, Selim হারিয়ে যায়)
LEFT JOIN  → 4 rows (সব customer; order না থাকলে NULL)
```
- 🔵 "INNER JOIN keeps only rows that match on both sides. LEFT JOIN keeps every row from the left table, and fills NULL where the right side has no match." (25 সেকেন্ড, ছবি বলে freeze হয় না)
- না-জানা প্রশ্নে: উদাহরণ → ধারণা এক বাক্যে → কোথায় ব্যবহার করেছ (সৎ adjacency) → যাচাইয়ের উপায় → **থামো**
- 🔴 বানানো সংজ্ঞা/metric, built-not-launched-কে launched দাবি, correction-এ তর্ক — bluff-ই একমাত্র উত্তর যা "maybe"-কে trust-এর কারণে "no" বানায়; সংশোধনে: "Thank you, that makes sense: so ___."

### Salary one-pager + প্রশ্ন + follow-up
- One-pager (আগে তৈরি, পকেটে): live ad থেকে ৩ market evidence (source+date) · নিজের range gross · walk-away floor · package যাচাই (bonus/leave/probation/review/remote/overtime/notice)
- 🔵 "Could you share the salary band budgeted for this role?" · "I would like to understand the full scope first." · "I would like a day to review the offer in writing."
- প্রশ্ন বেছে ৩টা: প্রথম 90 দিনে সাফল্য · team-এর সবচেয়ে বড় technical চ্যালেঞ্জ · review/testing/deployment · পদ খালি কেন · team/reporting · next steps/timeline (round 1-এ leave/holiday/Googleable নয়)
- Follow-up: **৪ ঘণ্টার মধ্যে** ছোট thank-you (নির্দিষ্ট বিষয় উল্লেখ, নতুন দাবি নয়) · প্রতিশ্রুত তারিখ +২ কর্মদিবসে এক nudge, তারপর থামো · rejection-এ ঐচ্ছিক ধন্যবাদ+এক improvement area · offer-এ সাথে সাথে রাজি নয়, লিখিত terms দেখে তারিখ দিয়ে জানাও

## 5 English phrases: 111 ready sentences + grammar traps
> 🇧🇩 সহজ বাংলায়: সমস্যা grammar-এর চেয়ে মুহূর্তের — প্রশ্ন শুনে ফাঁকা, ভাবার সময় চুপ, না জানলে bluff বা থেমে যাওয়া। তৈরি বাক্য মুখস্থ থাকলে মাথা আসল উত্তরে মন দিতে পারে। প্রতিদিন ১০টা × ৩ বার জোরে; সপ্তাহে mock-এ অন্তত ৫টা ব্যবহার। Source: [extras/english-phrases-bangla.md](../extras/english-phrases-bangla.md) (প্রতিটা বাক্যে বাংলা মানে + কখন + উচ্চারণ)

| § | মুহূর্ত | # | নমুনা 🔵 |
|---|---|---|---|
| 1 | Opening & pitch | 1–12 | "Thank you for having me." · "That is the short version; I am happy to go deeper." |
| 2 | Clarifying | 13–30 | "Let me restate the problem to make sure I have it right." · "What scale should I design for?" · "Read-heavy or write-heavy?" |
| 3 | Thinking aloud | 31–48 | "First, the simplest solution that works." · "The key observation is…" · "Does this direction make sense before I go deeper?" |
| 4 | Don't know / stuck | 49–63 | "I do not use that every day, so let me reason from the concept." · "I do not know, and I do not want to guess." + "Here is how I would find out…" |
| 5 | Trade-offs | 64–81 | "X over Y because Z" · "For money and stock, I would not accept eventual consistency." |
| 6 | Salary & negotiation | 82–96 | Band জানতে চাওয়া, range+evidence, লিখিত offer দেখে সিদ্ধান্ত |
| 7 | Closing & questions | 97–111 | সাফল্যের সংজ্ঞা, উদ্বেগ পরিষ্কার, next steps/timeline |

### Grammar traps 12টা (বাংলায় article নেই, verb শেষে — তাই বারবার হয়)
| ❌ ভুল | ✅ ঠিক | কেন |
|---|---|---|
| I am developer. | I am **a** developer. | পেশার আগে a/an বসবেই |
| experience in Laravel framework | experience **with the** Laravel framework | নির্দিষ্ট জিনিসে the |
| I worked there since 2022. | I **have worked** there since 2022. | Since + চলছে = have worked |
| Yesterday I go to office. | Yesterday I **went** to **the** office. | Yesterday = past tense |
| working here from two years | **for** two years | দৈর্ঘ্য=for, শুরু=since |
| Discuss about the problem. | Discuss the problem. | Discuss-এর পর about নয় |
| I did a mistake. | I **made** a mistake. | Make a mistake/decision |
| running slow | running **slowly** | Verb-এর বর্ণনায় adverb |
| I and my team built it. | **My team and I** built it. | নিজেকে শেষে রাখা ভদ্র রীতি |
| What is your good name? | What is your name? | "শুভ নাম"-এর সরাসরি অনুবাদ চলে না |
| I will revert back to you. | I will **get back** to you. | Revert = আগের অবস্থায় ফেরা |
| Myself Riaz. | I am Riaz. / My name is Riaz. | Myself দিয়ে পরিচয় শুরু নয় |
- দ্রুত নিয়ম: "actually" mock-এ সর্বোচ্চ ২ বার গুনে দেখো · 50,000 = "fifty thousand" · উত্তরে শুধু "Yes" নয় — **Yes + এক বাক্য প্রমাণ**
- 14-day practice plan: প্রতিদিন এক মুহূর্তের বাক্য জোরে + mock-এ ব্যবহার করে যাচাই

## 6 Company prep: one company, one page
> 🇧🇩 সহজ বাংলায়: একই CV সব জায়গায় যায়, একই interview যায় না — ERP schema/report চাইবে, agency deadline, product scale/ownership। Interview-এর ২–৩ দিন আগে ১ পাতা পূরণ করো। **যা জানো না blank/UNKNOWN, বানাবে না** — blank মানেই recruiter-কে জিজ্ঞেস করার প্রশ্ন। Source: [extras/company-prep-template.md](../extras/company-prep-template.md)

| Block | কী থাকবে | Source/নিয়ম |
|---|---|---|
| Header | Company, তারিখ/সময়/জায়গা, exact role title, contact, ad source+date, application-এ বলা expected salary | Ad হুবহু |
| A Snapshot | কী বিক্রি করে, কারা কেনে, size, office/remote দিন, clients | Website→ad; review site = anecdote, "unverified" লেখো; প্রতি তথ্যে source |
| B Stack | Ad-এর keyword হুবহু, site/GitHub থেকে, আমার overlap (প্রমাণ), gap (সৎ adjacency), সম্ভাব্য ৩ stack প্রশ্ন | Gap লুকানো নয়, তৈরি উত্তর |
| C Products/domain | মূল workflow ৩ বাক্যে, domain noun (entity), কামড়ানো নিয়ম (money/stock/approval/audit), তাদের সম্ভাব্য সমস্যা যাতে আমি সাহায্য পারি | Domain ভাষায় কথা বলাই প্রমাণ |
| D Likely rounds | Round ধরণ/তারিখ/format/**AI policy**, take-home কিনা+ঘণ্টা+deadline, কী আনতে/install করতে হবে | Recruiter-এর কাছে লিখিত confirm |
| E Schema drill | তাদের domain-এ entities+keys, কঠিন ৩ query, index/constraint, concurrency trap | দিনের আগে timed 30m নিজে করো |
| F Salary research | Live ad ৩টা (role, company type, band, date), আমার range gross, walk-away, package যাচাই | এই সপ্তাহের ad; source+date ছাড়া সংখ্যা টেকে না |
| G Story mapping | Why-us → গল্প S__, project deep-dive 2m+7m, কঠিন behavioral → S__, gap উত্তর ৩ বাক্যে | Mock story bank থেকে |
| H আমার ৩ প্রশ্ন | Tailored, website-এ নেই এমন | §5/§4 bank থেকে বাছাই |
| I Red-flag check | Salary date, overtime norm, tests/CI, পদ খালি কেন, turnover — শোনা উত্তর + কোথায় vague | Interview-এর মধ্যে/পরে পূরণ, আগে নয় |
| J Logistics | Route+buffer, বেরোনো/পৌঁছানো সময়, চাওয়া documents, follow-up পাঠানোর তারিখ | Interview-day §3 |
- বাড়তি: application-এ কম expected salary বলে ফেললে সামলানোর কৌশল · ERP firm-এর জন্য schema drill + প্রশ্ন (worked example: generic ERP, সব company-তথ্য blank যাচাইয়ের জন্য) · interview-এর পরের ধাপ

## 7 Study calendar 90/60/30 + Anki
> 🇧🇩 সহজ বাংলায়: প্রতিদিন একই ছক, gate পাশ না হলে এগোনো নয়, সপ্তাহে একদিন বিশ্রাম একদিন mock। Source: [extras/study-calendar-90.md](../extras/study-calendar-90.md), [extras/anki-README.md](../extras/anki-README.md)

### প্রতিদিনের ছক (~2h40, 2–3h)
| Block | Min | নিয়ম |
|---|---|---|
| Anki due + new | 15 | Due আগে; উত্তর মুখে বলে তারপর উল্টাও |
| Topic section | 45–60 | একবার পড়ে ফাইল বন্ধ, মুখে ফিরিয়ে বলো; শুধু মিস করা অংশ খোলো |
| Visual poster | 5 | 60s দেখো, ঢাকো, প্রতিটা box-এর নাম + interview line মুখে |
| Retrieval task | 45 | Timed, no notes, মুখে/লিখে — এটাই প্রমাণ, পড়া নয় |
| MCQ gate | 10–30 | Timer, phone বন্ধ, সেদিনই score |
| Mock/spoken | 10–60 | Record, একবার শোনো, miss খাতায় |

### Advance rules (mastery gates)
- Daily MCQ ≥80% (8/10) তবেই এগোনো; নিচে হলে পরদিন 45m repair আগে, নতুন topic একদিন পেছায়; সপ্তাহে ২ fail হলে P2 বাদ, rest day থাকে
- Weekly (day 6): 30/30m, পাশ ≥24 · Phase gate (day 14/35/60/90): প্রতি অংশ ≥80%, fail অংশ ৩ দিনে repeat, plan থামে
- Spaced ladder: Anki daily + day-1/3/7/21-এর interview line মুখে; interview সকালে শুধু one-glance + trap, নতুন কিছু নয়
- Rest day (প্রতি day 7; day 14 gate): নতুন topic নয়, Anki due শুধু, সর্বোচ্চ 45m — বিশ্রাম বাদ দিয়ে পুষিয়ে নেওয়াই week 3 ভাঙার কারণ; plan পেছাও
- প্রতিটা miss: mistake notebook ১ লাইন + Anki card (না থাকলে)
- দিনে 1–1.5h হলে গতি অর্ধেক (90-plan ≈180 দিন), ক্রম একই; MCQ gate আর spoken slot কাটবে না, topic পড়া আগে কাটো

### Phase মানচিত্র
| Phase | দিন | মনোযোগ |
|---|---|---|
| P0 Basics repair | 1–14 | SQL fluency সবচেয়ে ভারী, OOP/SOLID MCQ gate, JS output prediction, DSA basics, OS/network/HTTP, project dossier v1 |
| P1 Core depth | 15–35 | Database depth, backend, frontend, DSA pattern, DevOps+security |
| P2 Senior/system design | 36–60 | Design framework + 6–8 timed drill, AI/LLM design, low-level/OOP design, project deep dive, behavioral+salary, ছোট build |
| P3 Mock+negotiation | 61–90 | Mock cadence, speed maintenance, company-specific prep, take-home practice, negotiation, শেষ ৩ দিন |
- 60-day variant: একই ক্রম সংকুচিত · 30-day crash: শুধু P0 gate + সবচেয়ে ভারী topic + mock — বিস্তারিত calendar ফাইলে দিন ধরে
- Exit check (যেকোনো variant): gate গুলো 80%+, pitch/project timed, mock rubric-এ কোনো axis 2-এর নিচে নয়

### Anki: 415 cards
- Front = interviewer-এর প্রশ্ন (English); Back = ছোট উত্তর + **Interview line** (মুখে বলো) + সহজ বাংলা এক লাইন
- গঠন: 383 topic Q&A + 22 scenario + 10 design drill; tag অনুযায়ী topic (sql 52, dsa 48, devops 46, ai-llm 40, react 39, api 39, system-design 34, behavioral 33, schema 25, scenarios 22, laravel 19, node 18)
- Import (desktop 2m): File→Import, separator Tab, HTML on, column 3 = Tags, deck `Interview`, count 415 যাচাই; update-এ "update existing when first field matches" যাতে review history বাঁচে
- 🟡 Note: deck-এ এখনো any-stack (48Q) আর software-engineering (43Q) নেই — ওই দুই topic poster থেকে মুখে drill করো, card ধরে নয়

## 8 Root drill files map: phase / question-bank / project-defence
> 🇧🇩 সহজ বাংলায়: Repo-র root-এ ছোট drill ফাইলগুলো — কোনটা কখন খুলবে তার মানচিত্র। এগুলো topic poster-এর বিকল্প নয়, তার উপরে চাপ দেওয়ার তালিকা।

| ফাইল | কী আছে | কখন |
|---|---|---|
| [phase-0-basics.md](../phase-0-basics.md) (89 লাইন) | Days 1–14: SQL daily, OOP/SOLID gate, JS output, DSA basics, OS/HTTP, dossier v1, exit test timed no-reference | Calendar P0 |
| [phase-1-core.md](../phase-1-core.md) (77) | Days 15–35: DB/backend/frontend depth (P0), DSA, DevOps+security, exit test | Calendar P1 |
| [phase-2-senior.md](../phase-2-senior.md) (81) | Days 36–60: design framework, 6–8 drill, AI design, project deep dive, behavioral+salary | Calendar P2 |
| [phase-3-mock.md](../phase-3-mock.md) (67) | Days 61–90: mock cadence, company prep, take-home, negotiation, শেষ ৩ দিন | Calendar P3 |
| [question-bank.md](../question-bank.md) (124) | Topic অনুযায়ী প্রশ্ন তালিকা: SQL, backend, frontend, CS/DSA/OOP, design, DevOps/security, behavioral, AI workflow | Mock-এর প্রশ্ন বাছতে, sealed set বানাতে |
| [project-defence.md](../project-defence.md) (116) | Dossier ১ পাতা/project, walkthrough version, Riley + Resort Mela flagship, failure story, metrics honesty | Project deep-dive-এর আগে; সৎ status (built-not-launched) |
| [behavioral-and-salary.md](../behavioral-and-salary.md) (78) | STAR bank 6–8 গল্প <3m, core HR, salary negotiation, প্রশ্ন বাছাই | Behavioral poster-এর সংক্ষিপ্ত সঙ্গী |
| [sql-and-schema.md](../sql-and-schema.md) (122) | Must-know checklist, schema ritual, ERP drill 30m timed, multi-tenancy, daily drill format | SQL/schema poster-এর drill তালিকা |
| [system-design.md](../system-design.md) (108) | 45–60m framework, building blocks, canonical drill, ERP + voice AI + RAG drill, estimation cheat sheet | Design poster-এর drill তালিকা |
| [glossary-bangla.md](../glossary-bangla.md) (439) | সব technical শব্দ সহজ বাংলায়, topic অনুযায়ী | যেকোনো poster পড়তে আটকালে |
| [resources.md](../resources.md) (98) | Free resource তালিকা topic অনুযায়ী + Dhaka process/salary signal (anecdotal, যাচাই করে) | গভীরে যেতে চাইলে; টাকা খরচ নয় |

## 🔴 TRAP WALL
> 🇧🇩 সহজ বাংলায়: অনুশীলনের ফাঁদগুলো — এগুলো করলে ঘণ্টা যাবে, দক্ষতা আসবে না।

| 🔴 Trap | বদলে |
|---|---|
| শুধু পড়া, না দেখে না বলা | Retrieval 45m timed — পড়া প্রমাণ নয় |
| MCQ spoiler মাঝখানে খোলা / একই দিন retake-এ পাশ দাবি | Score আগে; পাশ = 80% দুইবার, ৭ দিন ব্যবধানে |
| Guess ঠিক হলে জানা ধরা | `?` চিহ্ন; guessed-right = miss |
| Mock record না করা, স্মৃতি থেকে score | প্রতিবার record; একা হলে 24h পরে score |
| আগের রাতে নতুন topic / pressure mock | 22:00 শেষ; হালকা review ≤90m; ঘুমই প্রস্তুতি |
| Bluff, বানানো metric, launched দাবি | উদাহরণ→ধারণা→যাচাই→থামো; built-not-launched সৎ |
| Company তথ্য বানিয়ে মুখস্থ | UNKNOWN রাখো; blank = প্রশ্ন |
| Rest day বাদ দিয়ে পুষিয়ে নেওয়া | Plan পেছাও; week 3 ভাঙবে নইলে |
| Anki উত্তর মনে মনে বলে উল্টানো | মুখে বলে তারপর উল্টাও |
| English বাক্য শুধু চোখে পড়া | প্রতিদিন ১০টা × ৩ বার জোরে, mock-এ ব্যবহার |

## 60-SECOND DRILL
> 🇧🇩 সহজ বাংলায়: Timer চালিয়ে পুরো training ground এক নিঃশ্বাসে বলো।

1. **0–15s drills+MCQ:** 15 pattern signal→complexity, worked→completion→blank; MCQ 240=8×30, gate 80%, guess=miss, পাশ দুইবার ৭ দিন ব্যবধানে।
2. **15–30s mock:** 45m structured / 60m pressure, timer+record+sealed প্রশ্ন, rubric 4 axis, debrief ৩ fix।
3. **30–45s day+English:** আগের দিন 22:00, buffer ×1.5, recovery শ্বাস→restate→উদাহরণ→ধারণা→যাচাই, LEFT JOIN ছবি; 111 বাক্য ৭ মুহূর্তে, grammar trap 12টা।
4. **45–60s company+calendar:** ২–৩ দিন আগে ১ পাতা, UNKNOWN বানানো নয়; প্রতিদিন Anki15+topic60+poster5+retrieval45+MCQ+spoken, gate না পেলে repair, rest day অটুট।

## ✅ COVERAGE CHECKLIST: every extras + root drill file
> 🇧🇩 সহজ বাংলায়: কোন ফাইল এই poster-এর কোথায় — বাদ পড়ল কিনা যাচাই করো।

| Source ফাইল | Encoded in |
|---|---|
| extras/coding-drills.md (15 patterns) | §1 full signal/complexity/trap table |
| extras/mcq-bank.md (240 = 8×30) | §2 category + set/gate tables |
| extras/mock-interviews.md | §3 setup + 45/60m + rubric + story/debrief |
| extras/interview-day.md | §4 checklist timeline + recovery + LEFT JOIN + salary/questions/follow-up |
| extras/english-phrases-bangla.md (111) | §5 moment map + grammar 12 + practice |
| extras/company-prep-template.md | §6 block A–J table |
| extras/study-calendar-90.md (90/60/30) | §7 daily shape + gates + phase map |
| extras/anki-README.md + anki-cards.tsv (415) | §7 Anki block |
| extras/beyond-technical.md (26 §) | আলাদা poster: [beyond-technical.md](beyond-technical.md) |
| phase-0/1/2/3-*.md | §8 map + §7 phase table |
| question-bank.md | §8 map |
| project-defence.md | §8 map |
| behavioral-and-salary.md | §8 map |
| sql-and-schema.md | §8 map |
| system-design.md (root) | §8 map |
| glossary-bangla.md | §8 map |
| resources.md | §8 map |

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Beyond Technical poster](beyond-technical.md) · [Glossary](../glossary-bangla.md)
