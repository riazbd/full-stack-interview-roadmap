# Extras: Visual Cockpit — অনুশীলনের যন্ত্রপাতি এক দেয়ালে

⬅ [README](../README.md) · [Master map](master-map.md) · [Beyond Technical poster](beyond-technical.md) · [Glossary](../glossary-bangla.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** Topic poster শেখায় *কী জানবে*; এই poster শেখায় *কীভাবে অনুশীলন করবে* — drills, practice rounds, mock, interview-day, English বাক্য, company prep, একটাই পরিকল্পনা, Anki।
> প্রতিদিনের ছক (§7) থেকে শুরু করো, তারপর যেদিন যে যন্ত্র লাগবে সেই wall খোলো। 🔴 trap · 🔵 মুখে বলার লাইন · সংখ্যাগুলো পরিকল্পনার নিয়ম (timer, ৫-এ ৪, buffer)।

**Memory Palace: THE TRAINING GROUND** — মাঠে ৮টা station: pattern drill → MCQ shelf → mock ring → interview-day gate → English phrase bench → company scout desk → plan wall → Anki box। পাশে root drill ফাইলগুলোর মানচিত্র।
> Legend: 🔴 trap | 🟢 do | 🟡 careful | 🔵 say aloud

**সূচি (Contents):**

- [ONE GLANCE: পুরো training ground এক দেয়ালে](#one-glance-পুরো-training-ground-এক-দেয়ালে)
- [HERO MAP: প্রতিদিনের loop](#hero-map-প্রতিদিনের-loop)
- [1 Coding drills: 15 patterns, fading method](#1-coding-drills-15-patterns-fading-method)
- [2 MCQ bank: 240 questions, only for written tests](#2-mcq-bank-240-questions-only-for-written-tests)
- [3 Mock interviews: pressure system + rubric](#3-mock-interviews-pressure-system--rubric)
- [4 Interview day: checklist + recovery script](#4-interview-day-checklist--recovery-script)
- [5 English phrases: 111 ready sentences + grammar traps](#5-english-phrases-111-ready-sentences--grammar-traps)
- [6 Company prep: one company, one page](#6-company-prep-one-company-one-page)
- [7 The one plan + Anki](#7-the-one-plan--anki)
- [8 Root files map](#8-root-files-map)
- [🔴 TRAP WALL](#-trap-wall)
- [60-SECOND DRILL](#60-second-drill)
- [✅ COVERAGE CHECKLIST: every extras + root drill file](#-coverage-checklist-every-extras--root-drill-file)

## ONE GLANCE: পুরো training ground এক দেয়ালে
> 🇧🇩 সহজ বাংলায়: পড়া প্রমাণ নয় — না দেখে বলা/লেখা, timer দিয়ে অনুশীলন, record শোনা: এগুলোই প্রমাণ।

```
┌────────────────────── THE TRAINING GROUND ──────────────────────┐
│ DRILLS   15 patterns · worked→completion→blank · signal আগে     │
│ MCQ      240 = 8×30 · শুধু written test-এর company-র জন্য        │
│ MOCK     45m structured / 60m pressure · rubric 4 axis × 1–5    │
│ DAY      আগের দিন ≤45m, সন্ধ্যায় শেষ · buffer ×1.5 · card এক পাতা  │
│ ENGLISH  111 বাক্য 7 মুহূর্তে · প্রতিদিন 10টা × 3 বার জোরে        │
│ COMPANY  75 মিনিট, দিন −৪-এর মধ্যে · না জানলে blank, বানানো নয়  │
│ PLAN     12 সপ্তাহ, 150h · দিনে 2h30 · ৬টা পরীক্ষা পাশ → থামো    │
│ ANKI     415-এর মধ্যে 110 core · মুখে বলে তারপর উল্টাও           │
└────────────────────────────────────────────────────────────────┘
```

| Anchor | সত্যি এক লাইনে |
|---|---|
| Fading | সাহায্য ধাপে ধাপে সরালে তবেই নিজের পায়ে দাঁড়ানো শেখা যায় |
| মুখে পরীক্ষা | সপ্তাহে দুদিন ৫টা core প্রশ্ন, না দেখে; ৪টা পারলে পাশ, না পারলে আগে সেগুলো ঠিক করো |
| Timer | Timer-এ 0 মানে মাঝবাক্যে থামো; অসমাপ্ত = data, ব্যর্থতা নয় |
| Record | Communication স্মৃতি থেকে score করা যায় না — record করতেই হবে |
| Blank | যা জানো না তা blank রাখো; blank = জিজ্ঞেস করার প্রশ্ন |

## HERO MAP: প্রতিদিনের loop
> 🇧🇩 সহজ বাংলায়: একই চক্র প্রতিদিন — ভুল খাতা থেকে Anki, Anki থেকে মুখ, মুখ থেকে mock।

```mermaid
flowchart LR
    A["Core card 15m<br/>মুখে বলে উল্টাও"] --> B["নিজের কথা record 15m<br/>pitch, project, গল্প"]
    B --> C["এই সপ্তাহের কাজ 2h<br/>timer দিয়ে"]
    C --> D["মুখে পরীক্ষা<br/>৫-এ ৪ ?"]
    D -->|"হ্যাঁ"| E["Mock<br/>record + score"]
    D -->|"না"| F["পরের দিন ঠিক করো<br/>নতুন card বন্ধ"]
    F --> A
    E --> G["সর্বোচ্চ ৩টা fix<br/>তারিখসহ"]
    G --> A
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

## 2 MCQ bank: 240 questions, only for written tests
> 🇧🇩 সহজ বাংলায়: ৮ ভাগে ৩০টা করে, প্রতিটায় ফাঁদ-ওয়ালা ভুল option — ঠিক screening পরীক্ষার মতো। **পরিকল্পনার অংশ নয়:** company-র written বা MCQ test থাকলে তবেই ২টা set দাও। উত্তর spoiler-এ, বাংলায় ব্যাখ্যাসহ: কোনটা ঠিক, বাকিগুলো কেন ভুল। Source: [extras/mcq-bank.md](../extras/mcq-bank.md)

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
| ছোট set | 10 (এক category) | 10m | ≥8 (80%) | ভুলগুলোর নিয়ম মুখে বলো |
| মিশ্র set | 30 mixed | 30m | ≥24 | দুর্বল ২ category আবার পড়ো, ৩ দিন পর নতুন 30 |
| Category test | 30 (পুরো এক ভাগ) | 30m | ≥24 | <18 (60%): topic file থেকে শুরু; 18–23: drills+Anki, ৭ দিন পর retake |
| পুরো mock screen | 60 mixed | 60m | ≥48 | দুর্বল category থেকে আরেকটা set, পরিকল্পনা থামবে না |
- 🟢 Timer visible, এক pass, খোঁজা নয়, মাঝখানে spoiler নয় · guess করো ফাঁকার বদলে, `?` চিহ্ন দাও — guessed-right = repair-এর জন্য miss
- 🟢 Score আগে, spoiler পরে · প্রতিটা miss = mistake notebook-এ ১ লাইন (প্রশ্ন, তোমার উত্তর, সঠিক নিয়ম এক বাক্যে) + Anki card
- 🟢 Category পাশ = ≥80% **দুইবার**, কমপক্ষে ৭ দিন ব্যবধানে (একই দিন retake = উত্তরের স্মৃতি, নিয়মের নয়)
- 🟡 Dhaka cut-off company ভেদে বদলায়, প্রকাশিত নয়; 80% শুধু এখানকার অনুশীলনের লক্ষ্য, মাপা তথ্য নয়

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
| Frequency | মোট ৮টা, সপ্তাহ ৩ থেকে; অন্তত ২টা অচেনা মানুষের সঙ্গে; mock+debrief 75–90m |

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

### Scoring rubric: 4 axis × 1–5 (পাশ: কোনোটা 3-এর নিচে নয়, গড় ≥3.5, communication ≥4)
| Axis | 1 | 3 | 5 |
|---|---|---|---|
| Problem navigation | সরাসরি code, ভুল সমস্যা | Restate + ৩+ নির্দিষ্ট প্রশ্ন + assumption মুখে | লুকানো trap আগেই ধরা; requirement বদলে re-scope, restart নয় |
| Solution design | Random component, minute 2-এ Kafka/sharding | Component + data model + flow + ১ trade-off | Failure mode design-এই: idempotency, retry, audit, rollback — জিজ্ঞেসের আগে |
| Technical excellence | Normal case-ই ভুল | Normal+edge ঠিক, complexity ঠিক, index যুক্তিসহ | Race/isolation/EXPLAIN সামলানো; কোন log/metric প্রমাণ করে তা বলা |
| Communication | >1m নীরব coding, bluff | Signpost, think aloud, সৎ "জানি না, এভাবে যাচাই করব" | Clock নিজে চালাও, scope কাটার প্রস্তাব ঠিক সময়ে, summary থেকে feedback form লেখা যায় |
- 🟢 Follow-up attack bank topic অনুযায়ী: SQL/schema · Node/TS/API · Laravel/PHP · React/Next · system design · AI/LLM · behavioral/project
- 🟢 Story bank: 8–12 STAR গল্প, এক গল্প অনেক প্রশ্নে (S1 hard problem, S2 prod failure, …) — আসল ঘটনা, বানানো metric নয়
- 🟢 Debrief 15m: প্রশ্ন হুবহু, কোথায় freeze, কী পারোনি, সর্বোচ্চ ৩ fix + drill + তারিখ
- 🟢 Desensitisation ladder: চাপ ধাপে ধাপে বাড়াও; mock-এর তারিখ [পরিকল্পনায়](../extras/study-calendar-90.md)

## 4 Interview day: checklist + recovery script
> 🇧🇩 সহজ বাংলায়: আগের দিন বিকেল থেকে পরদিন সকাল পর্যন্ত এই wall-ই checklist। নতুন কিছু শেখার সময় এটা নয়। Source: [extras/interview-day.md](../extras/interview-day.md)

| কখন | কী |
|---|---|
| দিন −৪-এর মধ্যে | Company add-on 75m শেষ: round আর **AI policy লিখিত**, ৩ প্রশ্ন, বেতনের range, joining date |
| আগের দিন | ঘুমের প্রায় ৯h আগে শেষ কফি · ঝালাই ≤45m: pitch, ২ project, ১০ core উত্তর · সন্ধ্যায় সব ফাইল বন্ধ · শোয়ার আগে ৫m কালকের তালিকা |
| Onsite, আগের রাতে | ঠিকানা/তলা/নাম/ফোন offline · CV×3, খাতা, ২ কলম, যা আনতে বলেছে · পোশাক |
| Online, আগের রাতে | ঢাকার সময় দুবার মেলাও · link, camera, mic, আলো, charger, mobile data পরীক্ষা |
| Online, ৩০m আগে | এক screen · remote-access, recording, notes app আর VPN বন্ধ · phone দূরে |
| শেষ এক ঘণ্টা | স্বাভাবিক চা/কফি · ১০m হাঁটা · pitch একবার, LEFT JOIN একবার, তারপর notes নয় · ২–৫m ধীর শ্বাস |
| Travel buffer | ×1.5, কমপক্ষে +30m (40m রাস্তা→70m আগে; 90m→2h15) · বৃষ্টি/hartal ×2 · দেরি হলে শুরুর আগেই এক লাইন, পৌঁছে এক ক্ষমা |
| ঘরে প্রথম/শেষ 5m | সালাম, pitch 90s, solve-এর আগে clarify · শেষে summary + ৩ প্রশ্ন + next steps + ধন্যবাদ |
| পরে | ২h-এর মধ্যে প্রশ্ন লিখে রাখো, সর্বোচ্চ ৩ fix, তারপর বিশ্রাম |

### মাথা ফাঁকা হলে (মুখস্থ)
> 🇧🇩 মাথা ফাঁকা মানে জ্ঞান নেই তা নয়, চাপে মনে করা কঠিন হয়। ধাপ: **শ্বাস ছাড়ো → প্রশ্ন আবার বলো → ছোট উদাহরণ → মানে**।
- 🔵 "Let me restate the question. You are asking about ___. A small example: ___. So it means ___."
- 🔵 সময় লাগলে আগে জানাও: "Give me 30 seconds, then I will walk you through it."
- শ্বাস শান্ত করে, ভোলা উত্তর ফেরায় না; সেই কাজটা উদাহরণ করে। প্রতি mock-এ একবার বাধা দিতে বলো, এই লাইনগুলো অনুশীলন হবে।
- নিয়ম: একবারে এক প্রশ্ন · ধীর ≠ দুর্বল · নিজেকে অপমান নয় · পানি বা সময় চাওয়া স্বাভাবিক

### LEFT JOIN lesson: আগে উদাহরণ, তারপর সংজ্ঞা
```
customers: (1,Rahim) (2,Karim) (3,Selim)   orders: (101,cust=1) (102,cust=1)
INNER JOIN → 2 rows (শুধু match; Karim, Selim হারিয়ে যায়)
LEFT JOIN  → 4 rows (সব customer; order না থাকলে NULL)
```
- 🔵 "INNER JOIN keeps only rows that match on both sides. LEFT JOIN keeps every row from the left table, and fills NULL where the right side has no match." (প্রায় 25 সেকেন্ড; চাপে ছবি মনে করা সহজ)
- না-জানা প্রশ্নে: উদাহরণ → ধারণা এক বাক্যে → কোথায় ব্যবহার করেছ (সৎ adjacency) → যাচাইয়ের উপায় → **থামো**
- 🔴 বানানো সংজ্ঞা/metric, built-not-launched-কে launched দাবি, correction-এ তর্ক — ছোট সৎ উত্তর লম্বা bluff-এর চেয়ে ভালো; সংশোধনে: "Thank you, that makes sense: so ___."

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
> 🇧🇩 সহজ বাংলায়: প্রতি company-র জন্য ৭৫ মিনিট, interview-এর ৪ দিন আগেই শেষ। **যা জানো না blank রাখো, বানাবে না।** Blank মানে recruiter-কে জিজ্ঞেস করার প্রশ্ন। Source: [extras/company-prep-template.md](../extras/company-prep-template.md)

| মিনিট | কাজ | নিয়ম |
|---:|---|---|
| 20 | Product, customer, নতুন খবর | প্রতিটা তথ্যের পাশে source; review site = যাচাই করা নয় |
| 15 | Job ad মেলাও দুই project-এর সঙ্গে, একটা সৎ gap | Keyword হুবহু; gap-এর উত্তর তৈরি |
| 15 | Recruiter-কে জিজ্ঞেস: round, কে থাকবে, **AI policy**, in-person round | লিখিত উত্তর; না পেলে ধরে নাও AI নিষেধ |
| 15 | Pitch-এর এক লাইন বদলাও, ৩ প্রশ্ন | Website-এ উত্তর নেই এমন প্রশ্ন |
| 10 | বেতনের range, notice period, joining date | এই সপ্তাহের ৩টা ad, তারিখসহ |
- Application-এ কম বেতন লিখে ফেললে: একবার শান্তভাবে range বলো, প্রমাণসহ · ERP company হলে একবার [schema drill](../extras/erp-schema-drill.md) 30m · ওদের পাঠানো code চালানোর আগে [malware সতর্কতা](../topics/global-interview.md) পড়ো

## 7 The one plan + Anki
> 🇧🇩 সহজ বাংলায়: একটাই পরিকল্পনা, ১২ সপ্তাহ, ১৫০ ঘণ্টা। ছয়টা পরীক্ষা পাশ করলে থামো। Source: [extras/study-calendar-90.md](../extras/study-calendar-90.md), [extras/anki-README.md](../extras/anki-README.md)

### প্রতিদিনের ছক (2h30)
| Block | Min | নিয়ম |
|---|---|---|
| Core card | 15 | উত্তর মুখে বলে তারপর উল্টাও |
| নিজের কথা record | 15 | Pitch, project বা গল্প; সপ্তাহে দুদিন এখানেই ৫ প্রশ্নের পরীক্ষা |
| সপ্তাহের মূল কাজ | 120 | পরিকল্পনার তালিকা ধরে, timer দিয়ে |

- সপ্তাহে ৫ দিন পড়া, ১ দিন বাকি কাজ, ১ দিন পুরো বিশ্রাম
- মুখে পরীক্ষা: ৫টা core card, ৭+ দিন না দেখা; পাশ ৪টা; না হলে পরদিন ঠিক করো, নতুন card বন্ধ

### সপ্তাহের মানচিত্র
| সপ্তাহ | মনোযোগ |
|---|---|
| 1–2 | নিজের গল্প, দুটো project, তারপর SQL |
| 3 | SQL + schema, mock 1 |
| 4–5 | OOP দিয়ে আসল code, booking, system design, mock 2 |
| 6–7 | Node বা Laravel, API/login, bug hunt, code review, mock 3 |
| 8–9 | React + Next.js, mock 4 |
| 10 | AI দিয়ে কাজ, পুরো design; day 70-এর পর নতুন topic নয় |
| 11–12 | Mock 5–8, ছয়টা শেষ পরীক্ষা |
- কম সময়: 60, 30, 7 আর 1 দিনের পথ একই ফাইলে

### Anki: 415 cards, 110 core
- **শুধু `core` tag-এর 110টা শেখো** (100 + Node বা Laravel 10), বাকি suspend; প্রথম সপ্তাহে 25, তারপর দিনে 2
- Front = interviewer-এর প্রশ্ন (English); Back = ছোট উত্তর + **Interview line** (মুখে বলো) + সহজ বাংলা এক লাইন
- গঠন: 383 topic Q&A + 22 scenario + 10 design drill; tag অনুযায়ী topic (sql 52, dsa 48, devops 46, ai-llm 40, react 39, api 39, system-design 34, behavioral 33, schema 25, scenarios 22, laravel 19, node 18)
- Import (desktop 2m): File→Import, separator Tab, HTML on, column 3 = Tags, deck `Interview`, count 415 যাচাই; update-এ "update existing when first field matches" যাতে review history বাঁচে
- 🟡 Note: deck-এ এখনো any-stack (48Q) আর software-engineering (43Q) নেই — ওই দুই topic poster থেকে মুখে drill করো, card ধরে নয়

## 8 Root files map
> 🇧🇩 সহজ বাংলায়: Repo-র root-এর ছোট ফাইলগুলো কোনটা কখন খুলবে তার মানচিত্র।

| ফাইল | কী আছে | কখন |
|---|---|---|
| [question-bank.md](../question-bank.md) | Topic অনুযায়ী প্রশ্ন তালিকা: SQL, backend, frontend, CS/DSA/OOP, design, DevOps/security, behavioral, AI workflow | Mock-এর প্রশ্ন বাছতে, sealed set বানাতে |
| [project-defence.md](../project-defence.md) | Dossier ১ পাতা/project, walkthrough version, Riley + Resort Mela flagship, failure story, metrics honesty | Project deep-dive-এর আগে; সৎ status (built-not-launched) |
| [behavioral-hr.md](../topics/behavioral-hr.md) | গল্প, HR উত্তর, বেতনের কথা, প্রশ্ন (পুরনো behavioral-and-salary.md এখানেই মিশেছে) | সপ্তাহ 1 |
| [sql-and-schema.md](../sql-and-schema.md) | Must-know checklist, schema ritual, ERP drill 30m timed, multi-tenancy, daily drill format | Interview-এর ৩ দিন আগে |
| [system-design.md](../system-design.md) | 45–60m framework, building blocks, canonical drill, ERP + voice AI + RAG drill, estimation cheat sheet | Interview-এর ৩ দিন আগে |
| [glossary-bangla.md](../glossary-bangla.md) | সব technical শব্দ সহজ বাংলায়, topic অনুযায়ী | যেকোনো poster পড়তে আটকালে |
| [resources.md](../resources.md) | Free resource তালিকা topic অনুযায়ী + Dhaka process/salary signal (anecdotal, যাচাই করে) | গভীরে যেতে চাইলে; টাকা খরচ নয় |

## 🔴 TRAP WALL
> 🇧🇩 সহজ বাংলায়: অনুশীলনের ফাঁদগুলো — এগুলো করলে ঘণ্টা যাবে, দক্ষতা আসবে না।

| 🔴 Trap | বদলে |
|---|---|
| শুধু পড়া, না দেখে না বলা | Retrieval 45m timed — পড়া প্রমাণ নয় |
| MCQ spoiler মাঝখানে খোলা / একই দিন retake-এ পাশ দাবি | Score আগে; পাশ = 80% দুইবার, ৭ দিন ব্যবধানে |
| Guess ঠিক হলে জানা ধরা | `?` চিহ্ন; guessed-right = miss |
| Mock record না করা, স্মৃতি থেকে score | প্রতিবার record; একা হলে 24h পরে score |
| আগের রাতে নতুন topic / pressure mock | সর্বোচ্চ 45m ঝালাই, সন্ধ্যায় শেষ |
| Bluff, বানানো metric, launched দাবি | উদাহরণ→ধারণা→যাচাই→থামো; built-not-launched সৎ |
| Company তথ্য বানিয়ে মুখস্থ | UNKNOWN রাখো; blank = প্রশ্ন |
| Rest day বাদ দিয়ে পুষিয়ে নেওয়া | Plan পেছাও, রাত জেগে নয় |
| Anki উত্তর মনে মনে বলে উল্টানো | মুখে বলে তারপর উল্টাও |
| English বাক্য শুধু চোখে পড়া | প্রতিদিন ১০টা × ৩ বার জোরে, mock-এ ব্যবহার |

## 60-SECOND DRILL
> 🇧🇩 সহজ বাংলায়: Timer চালিয়ে পুরো training ground এক নিঃশ্বাসে বলো।

1. **0–15s drills+MCQ:** 15 pattern signal→complexity, worked→completion→blank; MCQ 240=8×30, শুধু written test থাকলে।
2. **15–30s mock:** 45m structured / 60m pressure, timer+record+sealed প্রশ্ন, rubric 4 axis, debrief ৩ fix।
3. **30–45s day+English:** আগের দিন ≤45m, buffer ×1.5, ফাঁকা হলে শ্বাস→restate→উদাহরণ→মানে, LEFT JOIN ছবি; 111 বাক্য ৭ মুহূর্তে, grammar trap 12টা।
4. **45–60s company+plan:** 75 মিনিট, দিন −৪-এর মধ্যে, না জানলে blank; প্রতিদিন card 15 + record 15 + কাজ 2h, সপ্তাহে দুদিন ৫-এ ৪, ছয়টা পরীক্ষা পাশ → থামো।

## ✅ COVERAGE CHECKLIST: every extras + root drill file
> 🇧🇩 সহজ বাংলায়: কোন ফাইল এই poster-এর কোথায় — বাদ পড়ল কিনা যাচাই করো।

| Source ফাইল | Encoded in |
|---|---|
| extras/coding-drills.md (15 patterns) | §1 full signal/complexity/trap table |
| extras/mcq-bank.md (240 = 8×30) | §2 category + set tables |
| extras/mock-interviews.md | §3 setup + 45/60m + rubric + story/debrief |
| extras/interview-day.md | §4 checklist timeline + recovery + LEFT JOIN + salary/questions/follow-up |
| extras/english-phrases-bangla.md (111) | §5 moment map + grammar 12 + practice |
| extras/company-prep-template.md | §6 75-minute table |
| extras/study-calendar-90.md (the one plan) | §7 day + week map, §15 |
| extras/practice-rounds.md + extras/practice/ | poster নেই: [ফাইলেই অনুশীলন](../extras/practice-rounds.md) |
| extras/version-card.md | poster নেই: [ফাইল](../extras/version-card.md) |
| extras/erp-schema-drill.md | poster নেই: [ফাইল](../extras/erp-schema-drill.md) |
| extras/anki-README.md + anki-cards.tsv (415) | §7 Anki block |
| extras/beyond-technical.md (26 §) | আলাদা poster: [beyond-technical.md](beyond-technical.md) |
| phase-0/1/2/3-*.md | শুধু পরিকল্পনার দিকে link |
| question-bank.md | §8 map |
| project-defence.md | §8 map |
| behavioral-and-salary.md | topics/behavioral-hr.md-এ মিশেছে |
| sql-and-schema.md | §8 map |
| system-design.md (root) | §8 map |
| glossary-bangla.md | §8 map |
| resources.md | §8 map |


## 9 Pattern ব্যর্থ হলে: কোন signal মিথ্যা ছিল

> 🇧🇩 সহজ বাংলায়: Pattern চেনা অর্ধেক কাজ; কখন pattern ভাঙে সেটা জানাই senior-এর চিহ্ন। প্রতিটা pattern-এর ব্যর্থতার শর্ত মুখস্থ রাখো।

| Pattern | ভাঙে যখন | তখন কী |
|---|---|---|
| Hash map | Order লাগে বা জোড়া গুনতে হয় duplicate সহ | Sort + two pointers, বা count আলাদা রাখো |
| Two pointers | Array sorted নয় আর sort করলে index হারায় | Hash map, বা index জোড়া রেখে sort |
| Sliding window | Negative সংখ্যা থাকলে window একদিকে বাড়ে না | Prefix sum + hash map |
| Prefix sum | Range update অনেক, query কম | Difference array; দুটোই বেশি হলে Fenwick/segment tree |
| Binary search on answer | Feasibility monotonic নয় | আগে monotonic প্রমাণ, নইলে অন্য পথ |
| Monotonic stack | দুই দিকের next greater লাগে | দুই pass, বাম আর ডান আলাদা |
| Fast/slow pointers | Cycle-এর শুরু বিন্দু লাগে | দেখা হওয়ার পর একটাকে মাথায় ফেরত পাঠাও |
| BFS | Edge-এর ওজন আলাদা | Dijkstra; ওজন 0/1 হলে 0-1 BFS |
| Backtracking | Duplicate উপাদান, একই ফল বারবার | Sort + একই স্তরে duplicate skip |
| Top-K bucket | K প্রায় n-এর সমান | পুরো sort-ই সস্তা, জটিলতা বাড়িও না |
| DP 1D | সিদ্ধান্ত দুই ধাপ পেছনে তাকায় | State বাড়াও, recurrence আবার লেখো |
| Coin change | Coin সীমিত সংখ্যায় | Bounded knapsack ধরন |
| Intervals | শুধু overlap আছে কিনা, merge নয় | Sort করে পাশাপাশি তুলনা যথেষ্ট |
| Union-Find | Edge মুছে ফেলতে হয় | Union-Find মোছা পারে না; offline ভাবনা |
| Trie | শব্দ সংখ্যা কম, prefix query বিরল | Hash set + সরাসরি তুলনাই যথেষ্ট |

🔵 *"The signal is a sorted array with a pair target, so two pointers; if it were unsorted with indices required, I would switch to a hash map."*

## 10 Drill সপ্তাহের ছক: 15 pattern, fading সহ

> 🇧🇩 সহজ বাংলায়: একদিনে সব pattern নয়। প্রতিদিন একটা নতুন, একটা পুরনো blank, আর ভুল খাতা। সপ্তাহ শেষে মিশ্র পরীক্ষা।

| দিন | নতুন (worked থেকে completion) | পুরনো (blank, timed) | মাপ |
|---|---|---|---|
| 1 | Hash map, two pointers | নেই | Completion 10 min-এর মধ্যে |
| 2 | Sliding window, prefix sum | Hash map blank | Signal মুখে বলা আগে |
| 3 | Binary search on answer, monotonic stack | Two pointers blank | Monotonic যুক্তি লেখা |
| 4 | Fast/slow, BFS | Sliding window blank | Edge case 2টা নিজে |
| 5 | Backtracking, top-K | Prefix sum blank | Unchoose ভুল নয় |
| 6 | DP 1D, coin change | BFS blank | Recurrence code-এর আগে |
| 7 | Intervals, union-find, trie | মিশ্র 3টা অচেনা প্রশ্ন | Pattern নাম 60 সেকেন্ডে |
| 8+ | দুর্বল pattern আবার worked থেকে | প্রতিদিন 1 blank ঘূর্ণায়মান | Drill log-এ তারিখ আর ফল |

- Blank-এ আটকালে সেদিনই completion-এ ফিরে যাও, পরের pattern-এ লাফ নয়।
- একই pattern তিনবার blank পাশ, কমপক্ষে এক সপ্তাহ ব্যবধানে, তবেই "জানা"।

## 11 MCQ repair log: ভুলের খাতার ছক

> 🇧🇩 সহজ বাংলায়: ভুল লিখে না রাখলে একই ভুল ফিরে আসে। প্রতিটা miss এক সারি: প্রশ্ন, তোমার উত্তর, সঠিক নিয়ম এক বাক্যে, ফিরে দেখার তারিখ।

| স্তম্ভ | কী লিখবে | উদাহরণের ধরন |
|---|---|---|
| তারিখ + category | কোন set-এ ভুল | SQL, weekly set |
| প্রশ্নের মূল | এক লাইনে বিষয় | LEFT JOIN-এর পর WHERE-এ ডান table-এর শর্ত |
| তোমার উত্তর | যা বেছেছিলে, guess হলে ? চিহ্ন | ? সহ ভুল option |
| সঠিক নিয়ম | এক বাক্য, নিজের ভাষায় | WHERE শর্ত LEFT JOIN-কে কার্যত INNER বানায় |
| ভুলের ধরন | জ্ঞান নেই / পড়া ভুল / তাড়াহুড়ো / ফাঁদ | ফাঁদ: শর্তের জায়গা |
| ফিরে দেখা | 3 দিন আর 7 দিন পর তারিখ | দুবার ঠিক হলে সারি বন্ধ |

| ভুলের ধরন | চিকিৎসা |
|---|---|
| জ্ঞান নেই | Topic file-এর ওই অংশ, তারপর Anki card |
| পড়া ভুল | প্রশ্নের শেষ লাইন আবার পড়ার অভ্যাস, NOT/EXCEPT আন্ডারলাইন |
| তাড়াহুড়ো | প্রতি প্রশ্নে সময়ের সীমা, কঠিনটা চিহ্ন দিয়ে এগিয়ে যাওয়া |
| ফাঁদে পড়া | ফাঁদের ধরনটা নাম দিয়ে লেখো; পরেরবার নাম চিনলেই বাঁচা |

## 12 Mock score sheet: এক পাতায় পুরো mock

> 🇧🇩 সহজ বাংলায়: Mock শেষে 15 মিনিটের debrief-ই আসল লাভ। এই ছকটা প্রতিবার পূরণ করো, নম্বর record শুনে, স্মৃতি থেকে নয়।

| অংশ | লিখবে |
|---|---|
| তারিখ, format (45/60), প্রশ্ন হুবহু | Sealed প্রশ্ন খোলার আগে বাছাই করা |
| Rubric 4 axis, প্রতিটা 1-5 | Navigation, design, excellence, communication |
| Freeze মুহূর্ত | কোন প্রশ্নে, কত সেকেন্ড, কীভাবে বের হলে |
| Bluff বা বানানো সংখ্যা | থাকলে লাল দাগ; পরের mock-এ শূন্য লক্ষ্য |
| সেরা মুহূর্ত | কোন উত্তরটা কাজ করেছে, কেন |
| সর্বোচ্চ 3 fix | প্রতিটার drill আর তারিখ |
| পরের mock-এর তারিখ | পরিকল্পনার সপ্তাহ অনুযায়ী |

| Axis | 2 পেলে মানে | 4 পেতে যা লাগে |
|---|---|---|
| Navigation | Clarify ছাড়া code শুরু | লুকানো trap আগেই ধরা, re-scope শান্তভাবে |
| Design | Component তালিকা, trade-off নেই | Failure mode design-এই: idempotency, rollback |
| Excellence | Normal case ঠিক, edge ভুল | Race/isolation/EXPLAIN, প্রমাণের log/metric নাম |
| Communication | লম্বা নীরবতা, signpost নেই | Clock নিজে চালানো, scope কাটার প্রস্তাব সময়ে |

## 13 English বাক্য ব্যবহারের পরীক্ষা: মুহূর্ত ধরে

> 🇧🇩 সহজ বাংলায়: বাক্য মুখস্থ প্রমাণ নয়, mock-এ ব্যবহার প্রমাণ। প্রতিটা মুহূর্তের জন্য একটা করে বাক্য বেছে সপ্তাহ ধরে সেটাই ব্যবহার করো।

| মুহূর্ত | এই সপ্তাহের বাক্য | ব্যবহারের প্রমাণ |
|---|---|---|
| Opening | "That is the short version; I am happy to go deeper." | Pitch 90 সেকেন্ডে শেষ |
| Clarifying | "Let me restate the problem to make sure I have it right." | Code-এর আগে restate |
| Thinking aloud | "First, the simplest solution that works." | Brute force আগে, তারপর optimize |
| Stuck | "I do not know, and I do not want to guess. Here is how I would find out." | Bluff শূন্য |
| Trade-off | "X over Y because Z." | প্রতিটা সিদ্ধান্তে কারণ |
| Salary | "Could you share the band budgeted for this role?" | Band আগে, নিজের সংখ্যা পরে |
| Closing | "Is there anything in my background that concerns you?" | শেষ প্রশ্ন হিসেবে |

- প্রতিদিন 10 বাক্য 3 বার জোরে; সপ্তাহের mock-এ অন্তত 5টা আসল ব্যবহার গুনে দেখো।
- "Actually" mock-এ সর্বোচ্চ 2 বার; record শুনে গুনো।

## 14 Company prep-এর নম্বর: one-pager তৈরি কিনা

> 🇧🇩 সহজ বাংলায়: One-pager ভরা মানেই তৈরি নয়। নিচের যাচাইয়ে প্রতিটা হ্যাঁ হতে হবে; না হলে ওই অংশটাই বাকি কাজ।

| যাচাই | হ্যাঁ মানে |
|---|---|
| Stack overlap প্রমাণসহ | প্রতিটা keyword-এর পাশে নিজের project/অভিজ্ঞতা |
| Gap-এর উত্তর 3 বাক্যে | সৎ adjacency, শেখার পরিকল্পনা, সময় |
| Domain noun চেনা | তাদের entity আর কামড়ানো নিয়ম নিজের ভাষায় |
| Schema drill (ERP হলে) | [একবার 30 min](../extras/erp-schema-drill.md) নিজে করা |
| Salary evidence 3টা, source+date | এই সপ্তাহের live ad, বানানো সংখ্যা নয় |
| AI policy লিখিত confirm | না হলে ধরে নাও no AI, no phone |
| 3টা tailored প্রশ্ন | Website-এ উত্তর নেই এমন |
| UNKNOWN তালিকা | Blank গুলোই recruiter-কে জিজ্ঞেস করার প্রশ্ন |

## 15 সপ্তাহের আকার: কাজ, পরীক্ষা, বিশ্রাম

> 🇧🇩 সহজ বাংলায়: ৫ দিন পড়া, ১ দিন বাকি কাজ, ১ দিন পুরো বিশ্রাম। বিশ্রামের দিন কেটে পুষিয়ে নিও না।

| দিন | মূল কাজ | মাপ |
|---|---|---|
| ৫টা পড়ার দিন | Card 15, record 15, মূল কাজ 120 | এর মধ্যে দুদিন ৫-এ ৪ |
| ১টা বাকি কাজের দিন | যা শেষ হয়নি শুধু সেটা | নতুন topic নয় |
| ১টা বিশ্রামের দিন | কিছু নয় | নেই |

| অবস্থা | সিদ্ধান্ত |
|---|---|
| ৫-এ ৪ হলো না | পরদিন সেগুলো ঠিক করো, নতুন card বন্ধ |
| দিনে 2 ঘণ্টা মাত্র | পরিকল্পনার 2-ঘণ্টার তালিকা ধরে কাটো |
| Interview এসে গেছে মাঝপথে | "The final 7 days" খোলো, পরে সপ্তাহে ফেরো |
| টানা ক্লান্তি, নম্বর পড়ছে | একদিন পুরো বিশ্রাম; plan পেছাও, নিজেকে শাস্তি নয় |

## 16 Anki চালানোর নিয়ম: card থেকে মুখে

> 🇧🇩 সহজ বাংলায়: Card উল্টানোর আগে উত্তর মুখে। মনে মনে বলা আর মুখে বলা এক নয়; interview মুখের পরীক্ষা।

| নিয়ম | কেন |
|---|---|
| Due আগে, new পরে | পুরনো ভুলে যাওয়া নতুন শেখার চেয়ে দামি |
| উত্তর মুখে, তারপর উল্টাও | মুখের পেশি আর শব্দ খোঁজা দুটোই অনুশীলন |
| Interview line জোরে বলো | Card-এর পেছনের লাইনটাই ঘরে বলবে |
| ভুল হলে সৎ grade | FSRS সৎ grade-এই ঠিক সময়ে ফেরত আনে |
| নিজের ভুল থেকে card বানাও | MCQ miss আর mock freeze থেকে card সবচেয়ে কাজের |
| any-stack আর software-engineering card নেই | ওই দুই poster থেকে মুখে drill, card ধরে নয় |

## 17 সংখ্যার বাক্স: extras মুখস্থ সংখ্যা

> 🇧🇩 সহজ বাংলায়: এই সংখ্যাগুলো training-এর নিয়ম। মুখে বলতে পারলে নিজের অনুশীলন নিজে চালাতে পারবে।

```text
Drills 15 pattern, worked -> completion -> blank, completion 10 min-এর মধ্যে
MCQ 240 = 8 x 30, 30 min-এ 30, শুধু written test থাকলে
Mock 45 / 60 min, 4 axis x 1-5, পাশ: কোনোটা 3-এর নিচে নয়, গড় 3.5+, communication 4+
Interview day: আগের দিন সর্বোচ্চ 45 min, সন্ধ্যায় শেষ, buffer x1.5
English 111 বাক্য, 7 মুহূর্ত, প্রতিদিন 10টা 3 বার জোরে
Company 75 min, দিন -4-এর মধ্যে, না জানলে blank
Plan 12 সপ্তাহ, 150 ঘণ্টা, দিনে 2h30, ৬টা পরীক্ষা পাশ হলে থামো
Anki 415-এর মধ্যে 110 core, উত্তর মুখে বলে উল্টাও
```

## 18 শেষ যাচাই: training ground না দেখে

> 🇧🇩 সহজ বাংলায়: প্রতিটা station-এর নিয়ম এক বাক্যে বলতে পারলে এই poster শেষ।

- [ ] 15 pattern-এর signal আর ভাঙার শর্ত
- [ ] মুখে পরীক্ষার নিয়ম (৫-এ ৪) আর ভুলের খাতার ছক
- [ ] Mock rubric 4 axis, debrief-এ সর্বোচ্চ 3 fix
- [ ] Interview-day timeline আর recovery script
- [ ] English 7 মুহূর্তের বাক্য, mock-এ ব্যবহারের প্রমাণ
- [ ] Company one-pager যাচাই তালিকা
- [ ] সপ্তাহের ছক বিশ্রামসহ, আর ছয়টা শেষ পরীক্ষা
- [ ] Anki নিয়ম: due আগে, মুখে বলে উল্টাও


## 19 Pattern skeleton: ফাঁকা পাতায় লেখার কাঠামো

> 🇧🇩 সহজ বাংলায়: Blank drill-এ code-এর আগে কাঠামো। প্রতিটা skeleton-এ তিন জিনিস: state কী, loop কীভাবে এগোয়, উত্তর কোথায় জমে। ভাষা যেকোনো, কাঠামো এক।

```text
Hash map: seen = {}; for x: need = target - x; if need in seen: return; seen[x] = index
Two pointers: l=0, r=n-1; while l<r: sum দেখো; ছোট হলে l++, বড় হলে r--
Sliding window: l=0; for r: window-এ যোগ; শর্ত ভাঙলে l সরাও; উত্তর হালনাগাদ
Prefix sum: pref=0; count={0:1}; for x: pref+=x; ans += count[pref-K]; count[pref]++
Binary search answer: lo,hi; while lo<hi: mid; feasible(mid) হলে hi=mid, নইলে lo=mid+1
Monotonic stack: stack-এ index; for i: top-এর চেয়ে বড় হলে pop করে উত্তর; push i
Fast/slow: slow এক ধাপ, fast দুই ধাপ; দেখা হলে cycle; মাঝখান পেতে fast শেষ পর্যন্ত
BFS: queue + visited; স্তরে স্তরে; দূরত্ব স্তরের সংখ্যা
Backtracking: choose -> recurse -> unchoose; শর্ত পূরণে ফল জমা
Top-K bucket: freq গোনো; bucket[freq]-এ রাখো; উপর থেকে K নাও
DP 1D: dp[i] = max(dp[i-1], dp[i-2] + val[i]); দুটো চলকেই চলে
Coin change: dp[amount] = min(dp[amount-c] + 1); dp[0]=0, বাকি অসীম
Intervals: start দিয়ে sort; overlap হলে end বাড়াও, নইলে নতুন
Union-Find: parent[]; find path compression সহ; union rank দিয়ে
Trie: node = children + end flag; insert অক্ষরে অক্ষরে; prefix হাঁটো
```

| Skeleton লেখার নিয়ম | কেন |
|---|---|
| State-এর নাম মুখে বলো code-এর আগে | Interviewer ভাবনা শুনতে পান |
| Loop invariant এক বাক্যে | ভুল হলে নিজেই ধরতে পারবে |
| Edge case তিনটা: খালি, একটা, সব একই | বেশিরভাগ bug এখানেই |
| Complexity শেষে, space সহ | উত্তর সম্পূর্ণ হয় |

## 20 Mock attack bank: topic ধরে পাল্টা প্রশ্ন

> 🇧🇩 সহজ বাংলায়: Mock-এ শুধু প্রথম প্রশ্ন নয়, পাল্টা প্রশ্নেই নম্বর। প্রতিটা topic-এর আক্রমণ আগে থেকে চেনা থাকলে ঘরে অবাক হবে না।

| Topic | পাল্টা প্রশ্ন | জবাবের কাঠামো |
|---|---|---|
| SQL/schema | "এই query 8 সেকেন্ড নিচ্ছে, এখন কী?" | EXPLAIN, index, সারি সংখ্যা, তারপর বদল |
| Node/API | "একই request দুবার এলে?" | Idempotency key, unique constraint |
| Laravel | "N+1 ধরবে কীভাবে?" | Query log, eager loading, test-এ গণনা |
| React/Next | "পেজ ধীর, কোথায় দেখবে?" | CWV field data, bundle, render কারণ |
| System design | "Traffic 10 গুণ হলে প্রথমে কী ভাঙে?" | Bottleneck নাম, সংখ্যা, ধাপে ধাপে |
| AI/LLM | "Model ভুল উত্তর দিলে?" | Eval, guardrail tier, human review |
| Behavioural | "ব্যর্থতার গল্প বলো" | STAR, নিজের ভূমিকা, শেখা, বদল |
| Project | "এটা তো launch হয়নি" | সৎ status, কী বানালে, কী শিখলে |
| Salary | "বাজেট কম, মানবে?" | Floor জানা, ভদ্র না, দরজা খোলা |
| চাপ | "10 মিনিট বাকি, কী কাটবে?" | মুখে scope কাটো, core আগে |

1. সপ্তাহের mock-এ অন্তত দুটো attack প্রশ্ন রাখো, sealed set-এ।
2. জবাবে আটকালে recovery routine: শ্বাস, restate, উদাহরণ, ধারণা, যাচাই।
3. Debrief-এ attack-এর জবাব আলাদা করে নম্বর দাও।


## 21 সপ্তাহের পুনরাবৃত্তি: ভুলে যাওয়ার বিরুদ্ধে ছক

> 🇧🇩 সহজ বাংলায়: শেখা জিনিস 1, 3, 7, 21 দিনে ফিরে না দেখলে হারিয়ে যায়। এই সিঁড়িটাই Anki আর drill দুটোতেই চলে।

| দিন | কী ফিরে দেখবে | কীভাবে |
|---|---|---|
| 1 | গতকালের topic-এর interview line | না দেখে মুখে, তারপর মেলাও |
| 3 | তিন দিন আগের MCQ ভুল | Repair log-এর সারি আবার পরীক্ষা |
| 7 | সপ্তাহ আগের pattern blank | Timed, অচেনা প্রশ্নে |
| 21 | তিন সপ্তাহ আগের mock fix | নতুন mock-এ একই জায়গা যাচাই |

- সিঁড়ি ভাঙলে দোষ নয়, আবার শুরু; কিন্তু একই জায়গায় বারবার ভাঙলে পদ্ধতি বদলাও: পড়া কম, বলা বেশি।
- Interview-এর সকালে পড়া নয়; শুধু [card](../extras/interview-day.md)।

## 22 নিজের অগ্রগতির প্রমাণ: সংখ্যায় দেখো

> 🇧🇩 সহজ বাংলায়: অনুভূতি দিয়ে অগ্রগতি মাপা যায় না। এই সংখ্যাগুলো সপ্তাহে একবার লেখো; বাড়লে পদ্ধতি ঠিক, না বাড়লে বদলাও।

| মাপ | লক্ষ্যের ধরন |
|---|---|
| সবুজ core card | 110-এর মধ্যে 99+ (৩ আলাদা দিনে, না দেখে, 90 সেকেন্ডের মধ্যে) |
| Blank drill পাশের হার | Pattern ধরে বাড়া |
| Mock rubric (শেষ ২টা) | কোনো axis 3-এর নিচে নয়, গড় ≥3.5, communication ≥4 |
| Freeze সংখ্যা mock-এ | কমতে থাকা |
| Bluff সংখ্যা | শূন্য, সবসময় |
| Anki due বকেয়া | শূন্যের কাছে |

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Beyond Technical poster](beyond-technical.md) · [Glossary](../glossary-bangla.md)
