# Global Interview: US, EU, Remote-First & Every Company Type

⬅ [README](../README.md) · [Visual poster](../visuals/global-interview.md) · [🎧 Audio script](../audio/scripts/global-interview.md) · [Behavioral & HR](behavioral-hr.md) · [Bangladesh interviewer](bangladesh-interviewer.md) · [System design scenarios](system-design-scenarios.md) · [Glossary](../glossary-bangla.md) · 🏠 Tea Adda

## সূচিপত্র (Contents)

- [Part 0: পুরো পৃথিবীর মানচিত্র](#part-0-পুরো-পৃথিবীর-মানচিত্র)
- [Part 1: US FAANG loop](#part-1-us-faang-loop)
- [Part 2: EU interviews](#part-2-eu-interviews)
- [Part 3: Remote-first ও async কাজ](#part-3-remote-first-ও-async-কাজ)
- [Part 4: Startup, enterprise, agency, product, consultancy](#part-4-startup-enterprise-agency-product-consultancy)
- [Part 5: Take-home assignment](#part-5-take-home-assignment)
- [Part 6: Live coding platforms](#part-6-live-coding-platforms)
- [Part 7: System design-এর তিন রূপ](#part-7-system-design-এর-তিন-রূপ)
- [Part 8: Amazon Leadership Principles 16](#part-8-amazon-leadership-principles-16)
- [Part 9: Googleyness, Meta signals, culture fit](#part-9-googleyness-meta-signals-culture-fit)
- [Part 10: English clarity, fake accent নয়](#part-10-english-clarity-fake-accent-নয়)
- [Part 11: Visa ও work authorization](#part-11-visa-ও-work-authorization)
- [Part 12: Contractor বনাম employee](#part-12-contractor-বনাম-employee)
- [Part 13: USD/EUR salary negotiation](#part-13-usdeur-salary-negotiation)
- [Part 14: Background check](#part-14-background-check)
- [Part 15: Global salary research method](#part-15-global-salary-research-method)
- [Part 16: দেশভেদে offer evaluation](#part-16-দেশভেদে-offer-evaluation)
- [Part 17: Rejection ও reapply cooldown](#part-17-rejection-ও-reapply-cooldown)
- [Part 18: প্রশ্ন, red flag, drill](#part-18-প্রশ্ন-red-flag-drill)
- [Exit checklist](#exit-checklist--tick-only-when-practised-aloud)

```mermaid
flowchart LR
    A["দেশ + company type<br/>আগে চেনো"] --> B["Loop-এর ধাপ<br/>প্রতিটা ধাপে আলাদা প্রমাণ"]
    B --> C["Code + design<br/>জোরে ভাবো"]
    C --> D["Behavioral<br/>STAR গল্প"]
    D --> E["Authorization<br/>সৎ, পরিষ্কার"]
    E --> F["Total comp<br/>লিখিত হিসাব"]
    F --> G["Offer যাচাই<br/>দেশ, খরচ, ঝুঁকি"]
```

> For: a senior full-stack / AI engineer (5+ years) interviewing anywhere in
> the world — US, EU, remote-first, startup, enterprise, agency, consultancy.
> Bangladesh is one angle in this file, not the limit. Dhaka-র ঘরের নিয়ম
> আলাদা file-এ আছে; এখানে প্রশ্ন হলো: দেশ বদলালে পরীক্ষাটা কীভাবে বদলায়,
> আর কোন জিনিসটা সব জায়গায় একই থাকে।
>
> **Honesty rules (non-negotiable):**
> - Current status: **independent / freelance senior engineer.** Never claim
>   to be a current employee of a company where you are not one now.
> - Resort Mela: **built, not launched, not sold.** No invented users,
>   revenue, or payment gateway. Commercial launch was paused for business
>   reasons outside engineering.
> - Every `____` = your real fact. Fill it before the interview, or say
>   plainly that you do not have that number. Never invent metrics.
> - Work authorization: **never lie.** Not on a form, not to a recruiter,
>   not "পরে ঠিক হয়ে যাবে" ভেবে। মিথ্যা ধরা পড়ে background check-এ, আর
>   তখন offer তো যায়ই, ভবিষ্যতের দরজাও বন্ধ হয়।
> - Salary, notice period, probation, cooldown, visa rule — এগুলো দেশ,
>   company আর বছরভেদে বদলায়। এই file পদ্ধতি শেখায়; সংখ্যা প্রতিবার
>   live যাচাই করবে (job ad, recruiter, official source)। পুরনো সংখ্যা
>   মুখস্থ বলে দেবে না।
> - Tax, invoice, immigration — এখানে general ধারণা আছে, পরামর্শ নেই।
>   সিদ্ধান্তের আগে নিজের দেশের accountant / immigration lawyer-এর সঙ্গে
>   যাচাই করবে।

**প্রতিটা entry-র ছাঁচ:** সহজ বাংলায় ব্যাখ্যা → English answer line (বাংলা
মানে) → Trap → What NOT to say. English line মুখস্থ না করে নিজের ভাষায়
বলার অভ্যাস করো; মুখস্থ শোনালে follow-up-এ আটকে যাবে।

---

## Part 0: পুরো পৃথিবীর মানচিত্র

> 🇧🇩 **সহজ বাংলায়:** সারা পৃথিবীতে interview আসলে তিনটা প্রশ্নেরই পরীক্ষা — কাজটা পারবে তো, তোমার সঙ্গে কাজ করা যাবে তো, আর তোমাকে নেওয়াটা আইনত/আর্থিকভাবে সম্ভব তো। দেশ বদলালে তৃতীয় প্রশ্নটা বদলায় সবচেয়ে বেশি: visa, notice period, contractor আইন, বেতনের কাঠামো। প্রথম দুটো প্রায় একই থাকে।

| অঞ্চল / ধরন | সবচেয়ে বেশি যা পরীক্ষা করে | তোমার বাড়তি প্রস্তুতি |
|---|---|---|
| US FAANG / big tech | Coding bar, system design, behavioral rubric, level | Algorithm speed, STAR গল্পের bank, total comp হিসাব |
| US startup | গতি, ownership, product sense, ambiguity | "কী বানিয়েছ, কত দ্রুত, কী ছেড়েছ" — scope কাটার গল্প |
| EU product / enterprise | গভীরতা, স্থিরতা, process, GDPR সচেতনতা | Notice/probation বোঝা, data protection-এর বেসিক |
| Remote-first global | লিখিত যোগাযোগ, async অভ্যাস, timezone overlap | লেখার নমুনা, update-এর ছাঁচ, overlap-এর প্রতিশ্রুতি |
| Agency / consultancy | Client-এর সামনে দাঁড়ানো, billable কাজ, দ্রুত শেখা | Client communication-এর গল্প, estimate দেওয়ার পদ্ধতি |
| Bangladesh (একটা কোণ) | থাকবে তো, সত্যি বলছে তো, দাম ঠিক আছে তো | আলাদা file: [Bangladesh interviewer](bangladesh-interviewer.md) |

**যা সব জায়গায় একই:**

1. **প্রমাণ, দাবি নয়।** "আমি senior" বলা নয়; সিদ্ধান্ত, trade-off আর
   ফল দেখানো। যে সংখ্যা বলবে, কীভাবে মেপেছ তাও বলতে পারতে হবে।
2. **জোরে ভাবা।** Coding হোক বা design, নীরবতা মানে interviewer-এর
   কাছে শূন্য তথ্য। ভাবনাটা শোনানোই অর্ধেক নম্বর।
3. **সৎ সীমা।** "জানি না, এভাবে বের করব" — এই বাক্য সব দেশেই senior-এর
   বাক্য। Bluff সব দেশেই follow-up-এ ধরা পড়ে।
4. **দুই দিকের যাচাই।** তুমিও দেখছ বেতন, সময়, manager, কাজের ধরন।
   এই মনোভাব nervousness কমায় আর negotiation-এ শক্তি দেয়।

> 🇧🇩 **সহজ বাংলায়:** একটা ভুল ধারণা ভাঙো — বিদেশি interview মানেই কঠিন English আর কঠিন algorithm না। অনেক EU আর remote company-তে পরীক্ষা হলো take-home আর গভীর আলোচনা; অনেক US startup-এ পরীক্ষা হলো আসল কাজের মতো pairing। কোন company কোন পরীক্ষা নেয়, সেটা আগে জানলেই প্রস্তুতি অর্ধেক।

- **English line:** "Before we start, could you walk me through the interview process and what each stage is assessing?" (বাংলা মানে: শুরুর আগে পুরো প্রক্রিয়াটা আর প্রতিটা ধাপে কী যাচাই হয়, সেটা জানতে চাই।)
- **Trap:** সব company-কে FAANG ভেবে শুধু algorithm ঘষা; take-home বা product আলোচনার জন্য তৈরি না থাকা।
- **What NOT to say:** "I am preparing for all kinds of interviews, any process is fine." — প্রস্তুতি ছাড়া শোনায়। Process জিজ্ঞেস করা পেশাদার; না জিজ্ঞেস করে অন্ধভাবে ঢোকা নয়।

---

## Part 1: US FAANG loop

> 🇧🇩 **সহজ বাংলায়:** FAANG ধরনের বড় US tech company-তে loop মানে ধারাবাহিক ধাপের সারি, প্রতিটা ধাপে আলাদা লোক, আলাদা rubric (নম্বরের ছক)। এক ধাপে ভালো করলেই হবে না; প্রতিটা interviewer নিজের ছকে নম্বর দেয়, শেষে সবাই মিলে সিদ্ধান্ত হয়। কেউ একা তোমাকে পাশ করাতে পারে না, কিন্তু একটা ধাপের খারাপ নম্বর পুরো loop ডুবিয়ে দিতে পারে।

### 1.1 Loop-এর ধাপগুলো

| ধাপ | কে নেয় | কী যাচাই করে | তোমার কাজ |
|---|---|---|---|
| Recruiter screen | Recruiter, 20–40 মিনিট | Level, location, authorization, salary range fit, timeline | পরিষ্কার তথ্য, range নিয়ে সৎ, process জিজ্ঞেস |
| Hiring manager screen | Manager, 30–45 মিনিট | Team fit, অভিজ্ঞতার গভীরতা, কেন এই team | Project-এর গল্প গভীরে, team নিয়ে নির্দিষ্ট প্রশ্ন |
| Phone / virtual coding | Engineer, 45–60 মিনিট | Coding bar: সমস্যা ভাঙা, code, complexity | জোরে ভাবা, আগে brute force, তারপর optimize |
| Onsite / virtual onsite (loop) | 4–6 জন, একদিনে বা ভাগ করে | Coding ×2, system design, behavioral, কখনো domain | প্রতিটা ধাপ আলাদা পরীক্ষা; আগের ধাপের ক্লান্তি পরেরটায় নয় |
| Debrief / hiring committee | Interviewer-রা + কখনো আলাদা committee | সব নম্বর মিলিয়ে level ও hire সিদ্ধান্ত | তুমি থাকো না; তোমার লিখিত নম্বরই কথা বলে |
| Team match (কিছু company-তে) | একাধিক manager | কোন team-এ যাবে | নিজের আগ্রহ পরিষ্কার, কিন্তু সব দরজা খোলা রাখা |
| Offer / negotiation | Recruiter | Level অনুযায়ী band, total comp | Part 13; লিখিত হিসাব ছাড়া হ্যাঁ নয় |

ধাপের সংখ্যা, নাম আর ক্রম company ভেদে বদলায়; recruiter-এর কাছে
প্রতিবার যাচাই করবে। "Onsite" এখন অনেক জায়গায় virtual — video call-এ
একই loop, বাসা থেকে।

> 🇧🇩 **সহজ বাংলায়:** Virtual loop-এ বাড়তি পরীক্ষা হলো তোমার পরিবেশ: camera, mic, internet, শান্ত ঘর। মাঝপথে connection কাটলে সেটা তোমার নম্বর থেকে কাটে, কারণ ওরা শুধু যা দেখল তাই লিখবে। আগের দিন test call, backup internet, পানি হাতের কাছে।

- **English line:** "I have tested my setup, I have a backup connection, and I am in a quiet room for the full loop." (বাংলা মানে: setup পরীক্ষা করেছি, backup connection আছে, পুরো loop-এর জন্য শান্ত ঘরে আছি।)
- **Trap:** Virtual মানে সহজ ভাবা। Rubric একই; শুধু যাতায়াত নেই।
- **What NOT to say:** Loop-এর মাঝে "এক মিনিট, বাসায় লোক এসেছে" জাতীয় বিরতি বারবার। একবার হলে ক্ষমা চেয়ে এগিয়ে যাও, ব্যাখ্যার বক্তৃতা নয়।

### 1.2 Recruiter screen

> 🇧🇩 **সহজ বাংলায়:** Recruiter তোমার বন্ধুও না, শত্রুও না — সে fit যাচাই করে আর তথ্য সংগ্রহ করে। এখানে তিনটা জিনিস ঠিক হলে এগোবে: level মিলছে, location/authorization সম্ভব, salary range দুই পক্ষের কাছাকাছি। এখানে মিথ্যা বললে পরে background check বা offer ধাপে ধরা পড়বে।

Recruiter যা জিজ্ঞেস করবে:

- বর্তমান অবস্থা, অভিজ্ঞতা, কেন এই role, কেন এখন।
- Work authorization: কোন দেশে কাজের অনুমতি আছে, sponsorship লাগবে কিনা।
- Location ও relocation: কোথায় থাকবে, সরতে রাজি কিনা।
- Salary expectation বা বর্তমান বেতন (কিছু জায়গায় আইনত জিজ্ঞেস করা
  যায় না; তখন range জানতে চায়)।
- অন্য process চলছে কিনা, timeline, notice period / joining তারিখ।

- **English line:** "I am an independent senior engineer based in Dhaka. For this role I would need ____ — I want to be transparent about that from the start so neither of us wastes time." (বাংলা মানে: আমি ঢাকাভিত্তিক independent senior engineer। এই role-এর জন্য আমার ____ লাগবে — শুরু থেকেই পরিষ্কার বলছি যাতে কারো সময় নষ্ট না হয়।)
- **Trap:** Authorization বা salary নিয়ে ঘোরানো। Recruiter ঘোরানো শুনলেই "ঝুঁকি" লিখে রাখে।
- **What NOT to say:** "Salary is not important, anything is fine." পরে negotiation-এ এই বাক্য তোমার বিরুদ্ধে যাবে।

### 1.3 Phone screen ও coding bar

> 🇧🇩 **সহজ বাংলায়:** Coding bar মানে একটা ন্যূনতম মান: নির্দিষ্ট সময়ে একটা algorithm সমস্যা ভেঙে, চলনসই code লিখে, complexity বলতে পারা। এটা প্রতিভার পরীক্ষা না, প্রস্তুতির পরীক্ষা। Pattern চেনা থাকলে সময় বাঁচে; pattern না চিনলে মেধা দিয়েও সময়ে কুলায় না।

45–60 মিনিটের ভাগ সাধারণত এমন: পরিচয় 5 মিনিট, সমস্যা বোঝা ও
clarifying question 5 মিনিট, approach আলোচনা 5 মিনিট, code 20–25
মিনিট, test ও complexity 5–10 মিনিট, তোমার প্রশ্ন 5 মিনিট।

Coding bar-এ যা দেখে:

| সংকেত | ভালো দেখায় | খারাপ দেখায় |
|---|---|---|
| সমস্যা বোঝা | উদাহরণ দিয়ে নিশ্চিত করা, edge case জিজ্ঞেস | প্রশ্ন শেষ হওয়ার আগেই code শুরু |
| Approach | Brute force বলে তারপর ভালোটা, কারণসহ | নীরবে ভাবা, হঠাৎ জটিল সমাধান |
| Code | পরিষ্কার নাম, ছোট function, চলনসই | অর্ধেক লেখা, syntax-এ আটকানো |
| Test | নিজে উদাহরণ চালানো, edge case ধরা | "হয়ে গেছে" বলে থামা |
| Complexity | Time ও space, কেন | আন্দাজে O(n) বলা |
| আটকালে | কোথায় আটকেছ বলা, hint নেওয়া | চুপ করে থাকা, hint ফিরিয়ে দেওয়া |

- **English line:** "Let me restate the problem with a small example first, then I will give a brute-force approach and improve it." (বাংলা মানে: আগে ছোট উদাহরণ দিয়ে সমস্যাটা নিজের ভাষায় বলি, তারপর সহজ সমাধান দিয়ে সেটা ভালো করি।)
- **Trap:** সবচেয়ে ভালো সমাধান সরাসরি লিখতে গিয়ে সময় শেষ। চলনসই সমাধান আগে, optimize পরে — নম্বর আসে অগ্রগতি থেকে।
- **What NOT to say:** "I have seen this problem before." দেখে থাকলেও পদ্ধতি দেখাও; মুখস্থ উত্তর follow-up variation-এ ভাঙে।

### 1.4 Onsite coding, design, behavioral

> 🇧🇩 **সহজ বাংলায়:** Onsite-এ coding সাধারণত দুটো, একটা হয়তো আগেরটার চেয়ে কঠিন বা follow-up সহ। System design একটা, behavioral একটা। Senior level-এ design আর behavioral-এর ওজন বাড়ে; শুধু coding ভালো হলে junior level-এ offer আসতে পারে, যাকে বলে downlevel।

Downlevel বুঝে রাখো: company তোমাকে নিতে চায়, কিন্তু কম level-এ।
তখন সিদ্ধান্ত: কম level-এ ঢুকে প্রমাণ করে ওঠা, নাকি অন্য offer।
রাগ করে ফিরিয়ে দেওয়ার আগে total comp আর growth-এর পথ হিসাব করবে।

- **English line:** "If the level comes in lower than expected, I would like to understand which signals were missing, so I can judge the offer fairly." (বাংলা মানে: Level কম এলে কোন সংকেত কম ছিল সেটা বুঝতে চাই, যাতে offer-টা ঠিকভাবে বিচার করতে পারি।)
- **Trap:** প্রতিটা ধাপে একই গল্প/একই project বলা। Interviewer-রা debrief-এ নোট মেলায়; একই গল্প তিনবার শুনলে গভীরতা কম মনে হয়।
- **What NOT to say:** "The coding rounds were easy." অহংকার শোনায়, আর একটা ধাপ খারাপ হলে এই বাক্যই মনে থাকে।

### 1.5 Debrief: তুমি না থাকলেও তোমার নম্বর থাকে

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা interviewer লিখিত feedback দেয়: hire / no hire, level, প্রমাণ। Debrief-এ ওই লেখা পড়েই সিদ্ধান্ত হয়। তাই interview-তে যা বলবে তা এমনভাবে বলবে যাতে অন্য একজন সেটা লিখে রাখতে পারে: নির্দিষ্ট সিদ্ধান্ত, নির্দিষ্ট ফল, নির্দিষ্ট শিক্ষা। ঝাপসা কথা নোটে ওঠে না।

- গল্পের শেষে এক লাইনে সারাংশ দাও: "So the result was ____, and I
  changed ____ permanently." নোট নেওয়ার মতো বাক্য।
- সংখ্যা বললে মাপার পদ্ধতিও বলো, নাহলে নোটে "unverified claim" ওঠে।
- একটা ধাপ খারাপ হলে পরের ধাপে সেটা নিয়ে অভিযোগ নয়; প্রতিটা ধাপ
  নতুন পাতা।

---

## Part 2: EU interviews

> 🇧🇩 **সহজ বাংলায়:** EU মানে এক দেশ না — Germany, Netherlands, Spain, Poland, প্রতিটার শ্রম আইন, notice period, probation, বেতনের কাঠামো আলাদা। সাধারণ ছবিটা: US-এর চেয়ে process ধীর, ছুটি বেশি, চাকরির সুরক্ষা বেশি, বেতনে equity কম কিন্তু সামাজিক সুবিধা (স্বাস্থ্য, pension) কাঠামোর ভেতরে। কোনো নিয়মই পুরো EU-তে এক ভাববে না; দেশ ধরে যাচাই করবে।

### 2.1 Works council

> 🇧🇩 **সহজ বাংলায়:** অনেক EU দেশে, বিশেষ করে Germany-তে, কর্মীদের নির্বাচিত পরিষদ (works council, জার্মানিতে Betriebsrat) থাকে। Company বড় সিদ্ধান্তে তাদের সঙ্গে পরামর্শ করে — কাজের সময়, monitoring tool, ছাঁটাইয়ের নিয়ম জাতীয় বিষয়ে। তোমার interview-তে এর মানে: process ধীর হতে পারে, কিছু শর্ত company একা বদলাতে পারে না, আর কর্মীর অধিকার কাগজে লেখা থাকে। এটা ভয়ের জিনিস না; বরং শর্ত পরিষ্কার থাকার লক্ষণ।

- Interview-তে works council নিয়ে মতামতের বক্তৃতা দেবে না; বুঝে রাখবে
  যে offer-এর কিছু শর্ত (সময়, overtime নিয়ম, remote নীতি) collective
  agreement বা works council-এর চুক্তি থেকে আসতে পারে।
- "সবাইকে একই নিয়ম" শুনলে বুঝবে negotiation-এর জায়গা বেতন/level-এ,
  নিয়ম বদলানোতে নয়।

- **English line:** "I understand some terms may come from a collective agreement or works council policy. Could you tell me which parts are fixed and which are flexible?" (বাংলা মানে: কিছু শর্ত collective agreement থেকে আসতে পারে বুঝি। কোনটা স্থির আর কোনটা বদলানো যায়, সেটা জানতে চাই।)
- **Trap:** US-এর মতো সবকিছু negotiate করা যাবে ভাবা; বা works council-কে বাধা বলে মন্তব্য করা।
- **What NOT to say:** "In my country we don't have these rules, we just work." — অধিকার নিয়ে হালকা মন্তব্য EU ঘরে খারাপ শোনায়।

### 2.2 Notice period ও probation

> 🇧🇩 **সহজ বাংলায়:** EU-তে notice period লম্বা হতে পারে — কোথাও এক মাস, কোথাও তিন মাস, চাকরির মেয়াদ বাড়লে আরও বেশি। Probation-ও (পরীক্ষামূলক সময়) দেশভেদে আলাদা, কোথাও কয়েক মাস, আর সেই সময়ে notice ছোট থাকে। এই দুটো সংখ্যা offer-এর আগে লিখিত জানবে, কারণ এগুলো তোমার নিরাপত্তা আর পরের চাকরিতে যাওয়ার স্বাধীনতা দুটোই ঠিক করে।

জিজ্ঞেস করবে:

- Probation কত মাস, সেই সময়ে notice কতদিন (দুই দিকেই)।
- Probation শেষে notice কত, মেয়াদ বাড়লে বাড়ে কিনা।
- ছুটি কতদিন (আইনি ন্যূনতম + company-র বাড়তি), অসুস্থতার ছুটির নিয়ম।
- বেতন মাসে কয়বার, bonus আছে কিনা, pension-এ company কত দেয়।
- Relocation হলে: visa sponsorship, আসার খরচ, প্রথম মাসের থাকা।

- **English line:** "Could you confirm the probation length, the notice period during and after probation, and the annual leave, in writing with the offer?" (বাংলা মানে: Probation-এর মেয়াদ, probation-এর মধ্যে ও পরে notice, আর বার্ষিক ছুটি — offer-এর সঙ্গে লিখিত নিশ্চিত করতে চাই।)
- **Trap:** শুধু মাসিক বেতন দেখে হ্যাঁ বলা; ছুটি, pension, notice-এর মূল্য হিসাবে না আনা।
- **What NOT to say:** "Notice period doesn't matter, I can leave anytime." EU-তে এটা আইন ভাঙার কথা শোনায়; তুমি নিয়ম মানো সেটাই বলবে।

### 2.3 GDPR awareness

> 🇧🇩 **সহজ বাংলায়:** GDPR হলো EU-র data protection আইন। Interview-তে আইনজীবীর মতো ধারা মুখস্থ চায় না; চায় তুমি ব্যক্তিগত data নিয়ে সাবধানে ভাবো কিনা। মূল ধারণা: data সংগ্রহের বৈধ কারণ থাকতে হবে, যতটুকু দরকার ততটুকুই নেবে, যার data তার অধিকার আছে (দেখা, মুছা, সংশোধন), আর data ফাঁস হলে দ্রুত জানাতে হয়।

Engineer হিসেবে যা বলতে পারবে:

| ধারণা | কাজে মানে |
|---|---|
| Lawful basis | Data নেওয়ার আইনি ভিত্তি: সম্মতি, চুক্তি, বৈধ স্বার্থ ইত্যাদি |
| Data minimisation | দরকারের বেশি field সংগ্রহ নয়; log-এ personal data নয় |
| Purpose limitation | যে কাজে নেওয়া, সেই কাজেই ব্যবহার; অন্য কাজে নয় |
| Rights | User তার data দেখতে, মুছতে, export করতে পারে — system-এ সেই পথ থাকতে হবে |
| Retention | কতদিন রাখবে ঠিক করা; মেয়াদ শেষে মুছা |
| Security | Encryption in transit/at rest, access control, audit log |
| Breach | ফাঁস জানলে দ্রুত ভেতরে জানানো; কর্তৃপক্ষকে জানানোর সময়সীমা আইনে আছে (সাধারণত 72 ঘণ্টা) |
| Processor / DPA | তৃতীয় পক্ষকে data দিলে চুক্তি (data processing agreement) লাগে |
| Privacy by design | পরে যোগ করা নয়; schema আর flow-এর শুরু থেকেই |

- **English line:** "I design with data minimisation: collect only what the feature needs, set a retention period, and build the delete and export paths from the start, not as an afterthought." (বাংলা মানে: আমি কম data সংগ্রহের নীতিতে design করি: যতটুকু লাগে ততটুকু, রাখার মেয়াদ ঠিক করা, আর মুছা/export-এর পথ শুরু থেকেই বানানো।)
- **Trap:** "আমরা তো সব data রেখে দিই, পরে কাজে লাগতে পারে" — EU ঘরে এটা লাল সংকেত।
- **What NOT to say:** "GDPR is just a checkbox, legal handles it." Engineer-এর design সিদ্ধান্তেই GDPR বাঁচে বা ভাঙে; সেটা বোঝো দেখাও।

### 2.4 EU ঘরের অন্য নিয়ম

- **ভাষা:** অনেক team English-এ কাজ করে, কিন্তু client বা স্থানীয়
  ভূমিকায় স্থানীয় ভাষা লাগতে পারে। Job ad-এ ভাষার শর্ত পড়বে; না
  পারলে সৎভাবে বলবে শেখার পরিকল্পনাসহ, মিথ্যা বলবে না।
- **বেতনের স্বচ্ছতা:** EU-তে বেতনের range জানানোর নিয়ম বাড়ছে
  (দেশভেদে কার্যকর হওয়ার সময় আলাদা)। Range দেওয়া থাকলে সেটাই
  আলোচনার ভিত্তি; না থাকলে Part 15-এর পদ্ধতিতে research করবে।
- **কাজের সময়:** Overtime, সাপ্তাহিক সময়, ছুটি — আইনে বাঁধা থাকতে
  পারে। "রাত জেগে কাজ করি" গর্ব করে বলা এখানে উল্টো ফল দেয়।
- **Process-এর গতি:** সিদ্ধান্ত ধীর হতে পারে, ছুটির মৌসুমে আরও ধীর।
  তাড়া দেবে ভদ্রভাবে, তারিখ জানতে চেয়ে; চাপ দিয়ে নয়।

- **English line:** "I value sustainable pace: clear priorities, written decisions, and finishing work inside working hours except for real incidents." (বাংলা মানে: আমি টেকসই গতিতে বিশ্বাসী: পরিষ্কার অগ্রাধিকার, লিখিত সিদ্ধান্ত, আসল incident ছাড়া কাজের সময়ের মধ্যেই কাজ শেষ।)
- **Trap:** US startup-এর "hustle" ভাষা EU enterprise ঘরে চালানো।
- **What NOT to say:** "I can work 14 hours a day, no problem." ওরা শুনবে: এই লোক process ভাঙবে, পুড়ে যাবে, ছেড়ে যাবে।

---

## Part 3: Remote-first ও async কাজ

> 🇧🇩 **সহজ বাংলায়:** Remote-first company-তে তুমি অফিসে নেই বলে তোমার লেখাই তোমার উপস্থিতি। যে লিখে পরিষ্কার বোঝাতে পারে, সে এগিয়ে; যে শুধু call-এ ভালো, সে পিছিয়ে। Interview-তেই ওরা এটা পরীক্ষা করে: email-এর উত্তর, take-home-এর README, schedule করার ভঙ্গি — সবই নমুনা।

### 3.1 Async writing

ভালো async লেখার ছাঁচ:

1. **প্রথম লাইনে মূল কথা।** পাঠক প্রথম লাইনেই বুঝবে সিদ্ধান্ত/খবর কী।
2. **প্রসঙ্গ দুই লাইনে।** কেন, কোন সমস্যা, আগের সিদ্ধান্ত কী ছিল।
3. **বিকল্প ও trade-off।** কী কী ভেবেছ, কেন এটা বেছেছ।
4. **কী চাও, কার কাছে, কবে।** "মতামত চাই" নয়; "____ তারিখের মধ্যে
   ____ সিদ্ধান্ত চাই, না হলে ____ ধরে এগোব।"
5. **Link, screenshot, log।** প্রমাণ সঙ্গে দাও, খুঁজতে পাঠিয়ো না।

- **English line:** "I write decisions down: context, options, trade-offs, and the decision, so anyone in another timezone can pick it up without a meeting." (বাংলা মানে: আমি সিদ্ধান্ত লিখে রাখি: প্রসঙ্গ, বিকল্প, trade-off আর সিদ্ধান্ত — যাতে অন্য timezone-এর কেউ meeting ছাড়াই বুঝতে পারে।)
- **Trap:** লম্বা লেখা মানেই ভালো লেখা ভাবা। Async লেখা ছোট, গোছানো, প্রথম লাইনে মূল কথা।
- **What NOT to say:** "I prefer calls, writing slows me down." Remote-first ঘরে এটা নিজেকে বাদ দেওয়ার বাক্য।

### 3.2 Timezone overlap

> 🇧🇩 **সহজ বাংলায়:** Dhaka থেকে US-এর সঙ্গে overlap কম, EU-র সঙ্গে মাঝারি। Company জানতে চায়: প্রতিদিন কয় ঘণ্টা একসঙ্গে online থাকবে, meeting কোন সময়ে হতে পারে, জরুরি হলে কী হবে। অস্পষ্ট প্রতিশ্রুতি ("যেকোনো সময় available") বিশ্বাস হয় না; নির্দিষ্ট ঘণ্টা বললে হয়।

- নিজের overlap হিসাব করে রাখো: কোন শহরের কোন সময় তোমার কোন সময়।
  Daylight saving-এ হিসাব বদলায়, সেটাও জানো।
- প্রতিশ্রুতি দেবে যেটা টেকসই: প্রতিদিন ____ ঘণ্টা overlap, meeting-এর
  জন্য ____ থেকে ____ পর্যন্ত রাজি, এর বাইরে async।
- জরুরি incident-এর নিয়ম জিজ্ঞেস করবে: on-call আছে কিনা, তার বদলে
  ছুটি/পয়সা কী।

- **English line:** "From Dhaka I can reliably overlap ____ hours with your team, roughly ____ to ____ your time, and outside that I work async with written updates. I will not promise hours I cannot sustain." (বাংলা মানে: ঢাকা থেকে প্রতিদিন ____ ঘণ্টা নির্ভরযোগ্যভাবে overlap করতে পারি, বাকি সময় লিখিত update দিয়ে async কাজ করি। টেকসই নয় এমন প্রতিশ্রুতি দেব না।)
- **Trap:** চাকরি পেতে রাত জাগার প্রতিশ্রুতি দিয়ে দুই মাসে পুড়ে যাওয়া। ওরা এই গল্প অনেকবার দেখেছে।
- **What NOT to say:** "Timezone is not a problem at all." সমস্যা আছে, তোমার পরিকল্পনা আছে — দ্বিতীয়টা বলো।

### 3.3 Standup update ও documentation

ভালো standup update (লিখিত হলে আরও ছোট):

- গতকাল/আগের দিন: কী শেষ হলো (ফল, কাজের নাম নয়)।
- আজ: কী করবে, কোনটা সবচেয়ে গুরুত্বপূর্ণ।
- বাধা: কার কাছে কী আটকে আছে, কবে থেকে, কী চাও।

Documentation-এর অভ্যাস যা interview-তে বলবে: README যাতে নতুন লোক
চালাতে পারে, সিদ্ধান্তের ছোট নোট (ADR ধরনের), runbook incident-এর
জন্য, আর code comment শুধু "কেন" বোঝাতে, "কী" নয়।

- **English line:** "My updates are short and written: what shipped, what is next, and where I am blocked and what I need." (বাংলা মানে: আমার update ছোট আর লিখিত: কী শেষ হলো, এরপর কী, কোথায় আটকে আছি আর কী লাগবে।)
- **Trap:** "কাজ করছি" জাতীয় update। ফল আর বাধা না থাকলে update শূন্য।
- **What NOT to say:** "Documentation is a waste of time, code is self-explanatory." Remote team-এ এটা সবচেয়ে খারাপ সংকেতগুলোর একটা।

### 3.4 Remote interview-এর logistics

- Internet ও power-এর backup পরিকল্পনা বলতে পারবে: দ্বিতীয় connection,
  UPS/ব্যাটারি, প্রয়োজনে অন্য জায়গা থেকে বসা।
- Payment পদ্ধতি: কোন মাধ্যমে বেতন আসবে, কতদিনে, ফি কে দেয় —
  offer ধাপে পরিষ্কার করবে (Part 12)।
- সরঞ্জাম: laptop company দেয় নাকি ভাতা, পাঠানোর ব্যবস্থা কী।

---

## Part 4: Startup, enterprise, agency, product, consultancy

> 🇧🇩 **সহজ বাংলায়:** একই senior engineer পাঁচ ধরনের company-তে পাঁচ রকম পরীক্ষা দেয়। Startup দেখে গতি আর মালিকানা, enterprise দেখে গভীরতা আর process, agency দেখে client সামলানো, product দেখে দীর্ঘমেয়াদি ভাবনা, consultancy দেখে অচেনা সমস্যায় দ্রুত ঢোকা। কোন ঘরে আছ বুঝে গল্প বাছবে; একই গল্প সব ঘরে চালালে অর্ধেক নম্বর হারাবে।

| ধরন | আসলে যা পরীক্ষা করে | প্রিয় প্রশ্ন | তোমার জোর | Red flag (তুমি দেখবে) |
|---|---|---|---|---|
| Startup (early) | গতি, ownership, ambiguity-তে সিদ্ধান্ত, scope কাটা | "দুই সপ্তাহে কী বানাবে?" "কী ছাড়বে?" | ছোট দলে পুরো জিনিস বানানোর গল্প | Runway অস্পষ্ট, বেতন "পরে equity দিয়ে পুষিয়ে দেব", founder সব সিদ্ধান্তে |
| Startup (growth) | Scale, process বানানো, team-এ মানানো | "ভাঙতে থাকা system কীভাবে সামলাবে?" | Incident ও scale-এর গল্প | হঠাৎ অনেক নিয়োগ, manager নেই, অগ্রাধিকার প্রতি সপ্তাহে বদলায় |
| Enterprise | গভীরতা, নিরাপত্তা, compliance, ধৈর্য | "Legacy system-এ বদল কীভাবে আনবে?" | ধীরে, নিরাপদে বদলের গল্প; audit/compliance সচেতনতা | সিদ্ধান্তে মাসের পর মাস, কাজের মালিকানা ঝাপসা, শেখার পথ নেই |
| Agency | Client যোগাযোগ, estimate, একসঙ্গে অনেক project | "Client রাগ করলে?" "Estimate ভুল হলে?" | কঠিন client সামলানোর গল্প, পরিষ্কার status | সবসময় জরুরি, overtime স্বাভাবিক, এক লোকের উপর অনেক project |
| Product company | Product sense, দীর্ঘমেয়াদ, মান | "User-এর জন্য কোনটা আগে?" "পাঁচ বছর পর এই design?" | Product সিদ্ধান্তের গল্প, metric দিয়ে ভাবা | Roadmap নেই, শুধু feature-এর তালিকা, user-এর সঙ্গে যোগাযোগ নেই |
| Consultancy | দ্রুত শেখা, অচেনা codebase, উপস্থাপনা | "প্রথম সপ্তাহে কী করবে?" "Client-কে খারাপ খবর কীভাবে দেবে?" | নতুন stack/domain-এ ঢোকার গল্প | Bench-এ বসিয়ে রাখা, যেকোনো client-এ পাঠানো, শেখার সময় নেই |

### 4.1 Startup

- **English line:** "In a small team I cut scope before I cut quality: ship the smallest version that proves value, measure, then expand." (বাংলা মানে: ছোট দলে মান কমানোর আগে scope কমাই: মূল্য প্রমাণ করে এমন সবচেয়ে ছোট সংস্করণ পাঠাই, মাপি, তারপর বাড়াই।)
- **Trap:** শুধু বড় system-এর গল্প বলা; startup শুনতে চায় দ্রুত সিদ্ধান্ত আর ছাড় দেওয়ার বিচার।
- **What NOT to say:** "I need clear requirements before I start." Startup-এ requirement অস্পষ্ট থাকবেই; তুমি পরিষ্কার করবে, সেটা বলো।
- **তুমি জিজ্ঞেস করবে:** Runway কত মাসের (সরাসরি না হলেও ইঙ্গিতে),
  বেতন বনাম equity-র ভাগ, সিদ্ধান্ত কে নেয়, শেষ কবে অগ্রাধিকার বদলেছে।

### 4.2 Enterprise

- **English line:** "In a large system I change things in small, reversible steps, with tests and a rollback plan, because the cost of breaking others is higher than the cost of going slower." (বাংলা মানে: বড় system-এ ছোট, ফিরিয়ে নেওয়া যায় এমন ধাপে বদল আনি, test আর rollback পরিকল্পনাসহ — কারণ অন্যের কাজ ভাঙার খরচ ধীরে যাওয়ার খরচের চেয়ে বেশি।)
- **Trap:** "সব নতুন করে লিখে ফেলব" বলা। Enterprise ঘরে rewrite প্রস্তাব ভয়ের।
- **What NOT to say:** "Process is just bureaucracy." Process কেন আছে বুঝে তার ভেতরে কাজ করা senior-এর লক্ষণ।
- **তুমি জিজ্ঞেস করবে:** Team-এর মালিকানা কোথায় শেষ, সিদ্ধান্তের
  গতি, পুরনো system-এর অনুপাত, শেখা/বদলির সুযোগ।

### 4.3 Agency

- **English line:** "With clients I give status before they ask: what is done, what is next, what is at risk, and what I need from them." (বাংলা মানে: Client-কে চাওয়ার আগেই status দিই: কী শেষ, এরপর কী, কোথায় ঝুঁকি, তাদের কাছে কী লাগবে।)
- **Trap:** শুধু tech গল্প; agency দেখে তুমি client-এর সামনে দাঁড়াতে পারো কিনা।
- **What NOT to say:** "Clients are always wrong." Client নিয়ে অভিযোগ agency ঘরে নিজের বিরুদ্ধে যায়।
- **তুমি জিজ্ঞেস করবে:** একসঙ্গে কয়টা project, overtime-এর নিয়ম,
  client বদলালে কাজ বদলায় কিনা, billable ঘণ্টার চাপ কেমন।

### 4.4 Product company

- **English line:** "I ask who the user is and what success looks like before I discuss the stack, because the right architecture depends on the product problem." (বাংলা মানে: Stack আলোচনার আগে জিজ্ঞেস করি user কে আর সাফল্য দেখতে কেমন, কারণ ঠিক architecture product সমস্যার উপর নির্ভর করে।)
- **Trap:** Product নিয়ে সাধারণ প্রশংসা। নির্দিষ্ট পর্যবেক্ষণ বলবে: কোন flow, কোন সমস্যা, তুমি কী বদলাতে।
- **What NOT to say:** "I just build what product asks." Senior product engineer মতামত দেয়, প্রমাণসহ।
- **তুমি জিজ্ঞেস করবে:** Roadmap কীভাবে ঠিক হয়, engineer-রা user-এর
  কথা শোনে কিনা, সাফল্য কোন metric-এ মাপা হয়।

### 4.5 Consultancy

- **English line:** "In a new codebase my first week is reading, running, and mapping: how it deploys, where it breaks, and who knows what, before I propose changes." (বাংলা মানে: নতুন codebase-এ প্রথম সপ্তাহ পড়া, চালানো আর মানচিত্র বানানো: কীভাবে deploy হয়, কোথায় ভাঙে, কে কী জানে — বদলের প্রস্তাবের আগে।)
- **Trap:** প্রথম দিনেই সব বদলে দেওয়ার প্রতিশ্রুতি।
- **What NOT to say:** "I can work on any project, no preference." পছন্দ থাকা স্বাভাবিক; সীমা সৎভাবে বলা পেশাদার।
- **তুমি জিজ্ঞেস করবে:** Project কতদিনের, bench-এর নিয়ম, client
  বাছাইয়ে তোমার মতামত থাকে কিনা, ভ্রমণ লাগে কিনা।

---

## Part 5: Take-home assignment

> 🇧🇩 **সহজ বাংলায়:** Take-home মানে বাসায় বসে আসল কাজের মতো একটা ছোট project। এখানে পরীক্ষা শুধু code না — সময়ের বিচার, README, test, আর সিদ্ধান্ত লিখে রাখা। সবচেয়ে বড় ভুল: তিন দিন ধরে নিখুঁত বানাতে যাওয়া। ওরা বলেছে চার ঘণ্টা মানে চার ঘণ্টার কাজ দেখতে চায়; বেশি করলে বিচার খারাপ মনে হয়, ভালো না।

### 5.0 নিরাপত্তা আগে: নকল coding test-এ malware

> 🇧🇩 **সহজ বাংলায়:** কিছু অপরাধী recruiter সেজে "coding test" পাঠায়। সেই project চালালে, এমনকি VS Code-এ খুলে "Trust" চাপলেও, password, `.env`, browser-এর login আর cloud token চুরি হতে পারে। তাই অচেনা কারো code কখনো নিজের আসল computer-এ চালাবে না।

A joint government alert (18 September 2026) says one such campaign infected at least 30,000 PCs between about December 2025 and July 2026, and names web freelancers as targets: [seven-agency alert](https://www.ic3.gov/CSA/2026/260918.pdf). Some traps run as soon as you open and trust the folder in VS Code: [Microsoft, 11 March 2026](https://microsoft.com/en-us/security/blog/2026/03/11/contagious-interview-malware-delivered-through-fake-developer-job-interviews).

**Before you open any take-home repository:**

1. Check the company on its own website. Check that the recruiter's email uses that company's domain.
2. Open the code only in a throwaway virtual machine or a cloud workspace: no SSH keys, no `.env`, no logged-in browser, no client code.
3. In VS Code choose **Restricted Mode**. Do not open the project inside a folder you already trust; the protection then does not start.
4. Read `package.json` scripts and `.vscode/tasks.json` before you run anything. Install with scripts off first: `npm ci --ignore-scripts`.
5. Stop if they push you to run it during the call, to turn off antivirus, or to install their "meeting app".

**If you already ran something suspicious:** disconnect the machine, change passwords and revoke tokens from a different device, and tell any client whose code or keys were on it.

- **English line:** "I open external code in an isolated environment as a security habit. That adds a few minutes to setup; is that fine?" (বাংলা মানে: বাইরের code আমি আলাদা নিরাপদ জায়গায় খুলি, এটা আমার অভ্যাস।)
- **Trap:** তাড়াহুড়ায় "শুধু একবার চালিয়ে দেখি"। আসল company এই সতর্কতায় খুশি হয়; যে রাগ করে, সে-ই সন্দেহের।

### 5.1 Timebox

- শুরুর আগে পড়ো: কী চাওয়া হয়েছে, কত সময় বলা হয়েছে, জমা দেওয়ার
  পদ্ধতি, AI ব্যবহারের নিয়ম।
- সময় ভাগ করো: বোঝা ও পরিকল্পনা, মূল কাজ, test, README, শেষ যাচাই।
  README-এর সময় শেষে রাখলে বাদ পড়ে; আগে থেকে বরাদ্দ রাখো।
- Scope কাটলে লিখে দাও কী কেটেছ আর কেন। কাটা সিদ্ধান্ত লিখলে নম্বর;
  চুপচাপ বাদ দিলে অসম্পূর্ণ মনে হয়।

### 5.2 README-র ছাঁচ

1. কী বানিয়েছ, এক অনুচ্ছেদে।
2. কীভাবে চালাবে: command হুবহু, ধাপে ধাপে। নতুন লোক চালাতে না
   পারলে বাকি সব নম্বর ঝুঁকিতে।
3. সিদ্ধান্ত ও trade-off: কী বেছেছ, কী ছেড়েছ, কেন।
4. Test কীভাবে চালাবে, কী ঢাকা আছে, কী নেই।
5. বেশি সময় পেলে কী করতে — অগ্রাধিকার অনুযায়ী।
6. AI ব্যবহারের ঘোষণা (নিচে)।

### 5.3 Tests

- সব code-এ test নয়; মূল যুক্তিতে test। Happy path-এর পাশাপাশি
  edge case: খালি input, ভুল input, সীমার মান।
- Test চালানোর command README-তে; নিজে চালিয়ে দেখো পরিষ্কার
  অবস্থা থেকে চলে কিনা।

### 5.4 AI disclosure

> 🇧🇩 **সহজ বাংলায়:** AI দিয়ে code লেখা এখন স্বাভাবিক, কিন্তু নিয়ম company ভেদে আলাদা। কেউ অনুমতি দেয়, কেউ নিষেধ করে, কেউ ঘোষণা চায়। নিয়ম না পড়ে AI ব্যবহার করা আর মিথ্যা ঘোষণা — দুটোই বাদ পড়ার কারণ। সৎ ঘোষণা তোমাকে দুর্বল করে না; বরং বিচার দেখায়।

- **English line:** "I used an AI assistant for ____, and I reviewed, tested, and can explain every part of the submission. The design decisions are mine." (বাংলা মানে: ____ কাজে AI সহায়তা নিয়েছি, আর পুরো জমাটা যাচাই করেছি, test করেছি, প্রতিটা অংশ ব্যাখ্যা করতে পারি। Design সিদ্ধান্তগুলো আমার।)
- **Trap:** AI-র দেওয়া code না বুঝে জমা দেওয়া। পরের ধাপে "এই অংশটা কেন এমন" জিজ্ঞেস করবেই।
- **What NOT to say:** নিয়মে নিষেধ থাকলে "সবাই তো ব্যবহার করে" — ধরা পড়লে process সেখানেই শেষ।

### 5.5 জমা দেওয়ার আগে

- পরিষ্কার clone থেকে চালিয়ে দেখো। নিজের machine-এ চলে মানেই চলবে না।
- Secret, API key, ব্যক্তিগত তথ্য code-এ আছে কিনা খুঁজে দেখো।
- Commit ইতিহাস পরিষ্কার রাখো; একটা বিশাল commit-এর চেয়ে ধাপে ধাপে
  commit বিচার দেখায়।

---

## Part 6: Live coding platforms

> 🇧🇩 **সহজ বাংলায়:** CoderPad, HackerRank, CodeSignal — তিনটাই browser-এ code লেখার জায়গা, কিন্তু পরীক্ষার ধরন আলাদা। কোথাও interviewer পাশে বসে দেখে, কোথাও একা সময় বেঁধে test case পাশ করতে হয়। Platform চিনলে কৌশল বদলায়।

| Platform ধরন | কীভাবে হয় | কৌশল |
|---|---|---|
| CoderPad ধরন (live, interviewer সহ) | Video call + shared editor, চালানো যায় | জোরে ভাবো, ছোট উদাহরণে test করো, interviewer-কে সঙ্গে রাখো |
| HackerRank ধরন (একা, test case) | সময় বাঁধা, লুকানো test case, নম্বর case অনুযায়ী | আগে সব case পাশ করা সহজ সমাধান, তারপর গতি; edge case নিজে ভাবো |
| CodeSignal ধরন (একা, ধাপে ধাপে) | একটার পর একটা প্রশ্ন, কঠিন বাড়ে | প্রথমগুলো দ্রুত শেষ করো, কঠিনটায় সময় বাঁচাও; আটকালে এগিয়ে যাও |

### 6.1 Thinking aloud-এর ছাঁচ

1. সমস্যাটা নিজের ভাষায় বলো, উদাহরণ দাও।
2. Brute force বলো, complexity বলো।
3. কোথায় ধীর, সেটা চিহ্নিত করো; ভালো approach-এর ধারণা বলো।
4. Code লেখার আগে ছোট পরিকল্পনা মুখে বলো।
5. লিখতে লিখতে মূল সিদ্ধান্তগুলো বলো, প্রতিটা লাইন নয়।
6. উদাহরণ দিয়ে হাতে চালাও, edge case দেখো।
7. Complexity আর trade-off বলে শেষ করো।

- **English line:** "I will think aloud so you can follow my reasoning, and please interrupt if you want me to go deeper on any part." (বাংলা মানে: আমি জোরে ভাবব যাতে যুক্তিটা অনুসরণ করতে পারেন; কোনো অংশে গভীরে যেতে চাইলে মাঝখানে থামাবেন।)
- **Trap:** নীরবে নিখুঁত code লেখা। Interviewer শুধু ফল দেখে, পদ্ধতি দেখে না — অর্ধেক নম্বর হারায়।
- **What NOT to say:** "Give me five minutes of silence." ভাবতে সময় লাগলে বলো কোথায় আটকেছ; নীরবতা নয়, অগ্রগতির খবর দাও।

### 6.2 Platform-এর ফাঁদ

- Autocomplete নেই বা কম — ভাষার বেসিক syntax হাতে থাকতে হবে।
- Input পড়ার ধরন platform ভেদে আলাদা; প্রথম মিনিটে সেটা বুঝে নাও।
- লুকানো test case মানে edge case তোমাকেই ভাবতে হবে: খালি, একটা,
  বিশাল, ঋণাত্মক, duplicate।
- সময়ের ঘড়ি দেখো; শেষ পাঁচ মিনিট নতুন approach নয়, চলনসইটা গোছানো।

---

## Part 7: System design-এর তিন রূপ

> 🇧🇩 **সহজ বাংলায়:** System design এক রকম না। Product sense-এ দেখে user আর ব্যবসা বোঝো কিনা, infra design-এ দেখে scale আর ব্যর্থতা সামলাতে পারো কিনা, ML design-এ দেখে data আর model-এর পুরো জীবনচক্র বোঝো কিনা। কোন রূপটা হচ্ছে প্রথম পাঁচ মিনিটে বুঝে নেবে।

### 7.1 সব রূপের সাধারণ ছাঁচ

1. Requirement পরিষ্কার করা: কে ব্যবহার করবে, কী কাজ, কী সীমা।
2. আকারের হিসাব: user, request, data — ধারণা মুখে বলে হিসাব।
3. মূল অংশের নকশা: API, data model, প্রধান flow।
4. গভীরে যাওয়া: যেখানে ঝুঁকি বেশি সেখানে।
5. ব্যর্থতা ও trade-off: কী ভাঙতে পারে, কী ছাড় দিলে, কেন।
6. পর্যবেক্ষণ: কী মাপবে, alert কোথায়।

### 7.2 Product sense design

- প্রশ্নের ধরন: "____-এর জন্য একটা feature বানাও", "user কমছে, কী করবে।"
- দেখে: user-এর সমস্যা ধরতে পারো কিনা, অগ্রাধিকার দিতে পারো কিনা,
  সাফল্য কোন metric-এ মাপবে।
- **English line:** "Before designing, I want to pin down the user, the core problem, and how we would know it worked." (বাংলা মানে: Design-এর আগে user কে, মূল সমস্যা কী, আর সাফল্য কীভাবে বুঝব — সেটা ঠিক করতে চাই।)
- **Trap:** সঙ্গে সঙ্গে database আর server-এর ছবি আঁকা। Product ঘরে আগে সমস্যা, পরে যন্ত্র।
- **What NOT to say:** "Users will love it." কোন user, কেন, কীভাবে জানবে — সেটা বলো।

### 7.3 Infra design

- প্রশ্নের ধরন: URL shortener, rate limiter, notification system,
  file storage, chat — scale সহ।
- দেখে: bottleneck চেনা, cache/queue/sharding-এর বিচার, consistency
  বনাম availability-র trade-off, ব্যর্থতায় আচরণ।
- **English line:** "The bottleneck here is ____, so I would start simple with ____, and add ____ only when the numbers demand it." (বাংলা মানে: এখানে bottleneck হলো ____, তাই ____ দিয়ে সহজে শুরু করব, সংখ্যা দাবি করলেই ____ যোগ করব।)
- **Trap:** প্রথমেই microservice, Kafka, sharding সব ঢুকিয়ে দেওয়া। জটিলতা যুক্তি ছাড়া আনলে নম্বর কাটে।
- **What NOT to say:** "It will scale infinitely." কোথায় ভাঙবে সেটা বলাই senior-এর কাজ।

### 7.4 ML system design

- প্রশ্নের ধরন: recommendation, search ranking, fraud detection,
  AI feature-এর নকশা।
- দেখে: data কোথা থেকে আসবে, label কীভাবে, offline বনাম online
  মূল্যায়ন, latency বনাম মানের trade-off, model খারাপ হলে fallback,
  খরচের হিসাব।
- **English line:** "For an ML feature I design the fallback first: what the user sees when the model is slow, wrong, or down." (বাংলা মানে: ML feature-এ আগে fallback design করি: model ধীর, ভুল বা বন্ধ থাকলে user কী দেখবে।)
- **Trap:** শুধু model-এর নাম বলা; data pipeline, মূল্যায়ন আর খরচ বাদ দেওয়া।
- **What NOT to say:** "We will just use a bigger model." খরচ, latency আর মূল্যায়ন ছাড়া এই বাক্য শূন্য।

---

## Part 8: Amazon Leadership Principles 16

> 🇧🇩 **সহজ বাংলায়:** Amazon-এর behavioral পরীক্ষা তাদের 16টা Leadership Principle (LP) ধরে হয়। প্রতিটা interviewer এক-দুটো LP-র দায়িত্বে থাকে আর গল্প খুঁজে বের করে: "এমন সময়ের কথা বলো যখন তুমি ____ করেছিলে।" প্রস্তুতি মানে প্রতিটা LP-র জন্য একটা করে আসল গল্প সাজিয়ে রাখা, STAR ছাঁচে। গল্প বানাবে না; ছোট আসল ঘটনা বড় বানানো গল্পের চেয়ে ভালো, কারণ follow-up-এ বানানো গল্প ভাঙে।

| # | Principle | আসলে যা খোঁজে | তোমার গল্পের ধরন (আসল ঘটনা বসাবে) |
|---|---|---|---|
| 1 | Customer Obsession | User/client-এর সমস্যা থেকে শুরু | Client-এর আসল সমস্যা ধরে সমাধান বদলানো ____ |
| 2 | Ownership | তাড়া না খেয়ে শেষ পর্যন্ত দায়িত্ব | নিজের সীমানার বাইরের সমস্যা নিজে তুলে নেওয়া ____ |
| 3 | Invent and Simplify | জটিল জিনিস সহজ করা | জটিল process/code সরল করা ____ |
| 4 | Are Right, A Lot | বিচার, অন্যের মত শুনে সিদ্ধান্ত | তথ্য দেখে মত বদলানো বা ঠিক থাকা ____ |
| 5 | Learn and Be Curious | নতুন জিনিস শেখার অভ্যাস | অচেনা stack/domain নিজে শিখে কাজ করা ____ |
| 6 | Hire and Develop the Best | অন্যকে ভালো করা | Mentoring, review দিয়ে কারো মান বাড়ানো ____ |
| 7 | Insist on the Highest Standards | মানের সঙ্গে আপস না করা | খারাপ মানের কাজ ফিরিয়ে ঠিক করা ____ |
| 8 | Think Big | বড় ছবি দেখা | ছোট কাজের বাইরে বড় সুযোগ/ঝুঁকি দেখা ____ |
| 9 | Bias for Action | হিসাব করে দ্রুত সিদ্ধান্ত | অসম্পূর্ণ তথ্যে সিদ্ধান্ত নিয়ে এগোনো ____ |
| 10 | Frugality | কম খরচে বেশি ফল | খরচ/সময় বাঁচানোর সিদ্ধান্ত ____ |
| 11 | Earn Trust | সততা, ভুল স্বীকার | নিজের ভুল নিজে জানানো ____ |
| 12 | Dive Deep | গভীরে গিয়ে আসল কারণ | উপর উপর না দেখে root cause বের করা ____ |
| 13 | Have Backbone; Disagree and Commit | মতের অমিল, তারপর সিদ্ধান্ত মানা | দ্বিমত জানিয়ে শেষে সিদ্ধান্তে পুরো সমর্থন ____ |
| 14 | Deliver Results | বাধা পেরিয়ে ফল | কঠিন deadline/বাধায় কাজ শেষ করা ____ |
| 15 | Strive to be Earth's Best Employer | টিমের পরিবেশ ভালো করা | কারো কাজ সহজ/নিরাপদ করা ____ |
| 16 | Success and Scale Bring Broad Responsibility | বড় হওয়ার দায়িত্ব, সমাজ/পরিবেশ | Scale-এর পার্শ্বপ্রতিক্রিয়া ভেবে সিদ্ধান্ত ____ |

### 8.1 STAR mapping-এর নিয়ম

- এক গল্প একাধিক LP-তে চলতে পারে, কিন্তু একই loop-এ একই গল্প বারবার
  বলবে না। 6–8টা গল্প সাজাও, প্রতিটা কোন LP ঢাকে লিখে রাখো।
- গল্পে "আমি" পরিষ্কার: তুমি নিজে কী করলে। "আমরা" দিয়ে শুরু করলে
  interviewer খুঁড়বে "তুমি নিজে কী করলে" — আগেই বলে দাও।
- ফল আসল হলে সংখ্যা, না হলে সৎ বর্ণনা। সংখ্যা বানালে Dive Deep-এর
  follow-up-এ ধরা পড়বে।
- ব্যর্থতার গল্প অন্তত একটা: Earn Trust আর Learn and Be Curious
  দুটোতেই কাজে লাগে।

- **English line:** "I will give you a specific example: the situation, what I personally did, the result, and what I changed afterwards." (বাংলা মানে: নির্দিষ্ট উদাহরণ দেব: পরিস্থিতি, আমি নিজে যা করলাম, ফল, আর পরে যা বদলালাম।)
- **Trap:** Principle-এর নাম মুখস্থ বলে গল্প না দেওয়া। নাম জানা ভালো, গল্পই নম্বর।
- **What NOT to say:** "I always put customers first." সবসময় দাবি করলে একটা ব্যতিক্রমের গল্প চাইবে; নির্দিষ্ট ঘটনা বলো।

---

## Part 9: Googleyness, Meta signals, culture fit

### 9.1 Googleyness

> 🇧🇩 **সহজ বাংলায়:** Google-এর behavioral ধাপে "Googleyness" দেখে: অস্পষ্টতায় স্বস্তি, নম্রতা, দলগত কাজ, শেখার আগ্রহ, আর নিজের ভুল স্বীকারের ক্ষমতা। বুদ্ধিমত্তার প্রদর্শনী নয়; সহকর্মী হিসেবে কেমন হবে তার পরীক্ষা।

- অস্পষ্ট সমস্যায়: কীভাবে ভাঙলে, কার সাহায্য নিলে, কী শিখলে।
- মতের অমিলে: তথ্য দিয়ে বোঝানো, হারলে মেনে নেওয়া।
- ব্যর্থতায়: দোষ না দিয়ে শিক্ষা বের করা।

- **English line:** "When I do not know, I say so early, then I go find out and share what I learned with the team." (বাংলা মানে: না জানলে আগেই বলি, তারপর খুঁজে বের করে দলকে জানাই।)
- **Trap:** সব জানার ভঙ্গি। Googleyness-এ নম্রতা নম্বর, অহংকার কাটা।
- **What NOT to say:** "I work best alone, people slow me down." দলগত কাজের ঘরে এটা শেষ বাক্য হতে পারে।

### 9.2 Meta signals

> 🇧🇩 **সহজ বাংলায়:** Meta-র loop-এ coding, design (কখনো product design ঘেঁষা) আর behavioral — যেখানে গতি, প্রভাব (impact) আর নিজে উদ্যোগ নেওয়ার সংকেত খোঁজে। গল্পে "আমি কী বদলালাম আর তার ফল কী" পরিষ্কার থাকতে হবে।

- Impact: তোমার কাজে কী বদলাল, কার জন্য, কীভাবে জানলে।
- গতি: ছোট ধাপে পাঠিয়ে মাপা, বড় পরিকল্পনায় আটকে না থাকা।
- উদ্যোগ: কেউ না বললেও সমস্যা তুলে নেওয়া।

- **English line:** "I ship in small steps and measure, so I learn quickly whether the change actually helped." (বাংলা মানে: ছোট ধাপে পাঠিয়ে মাপি, যাতে দ্রুত জানি বদলটা আসলেই কাজ করেছে কিনা।)
- **Trap:** শুধু কাজের তালিকা, ফল নেই। Meta-র ছকে ফল ছাড়া কাজ অর্ধেক।
- **What NOT to say:** "My manager decided everything." উদ্যোগের সংকেত শূন্য হয়ে যায়।

### 9.3 Culture fit, সৎভাবে

> 🇧🇩 **সহজ বাংলায়:** "Culture fit" দুই রকম হতে পারে। ভালোটা: কাজের ধরন মিলছে কিনা — গতি, লেখার অভ্যাস, সিদ্ধান্তের ধরন। খারাপটা: "আমাদের মতো লোক" খোঁজা, যেটা পক্ষপাত। তুমি প্রথমটার উত্তর দেবে নির্দিষ্ট উদাহরণে, আর নিজেও যাচাই করবে ওদের ধরন তোমার সঙ্গে মেলে কিনা। মিল না হলে সেটা ব্যর্থতা না, তথ্য।

- নিজের কাজের ধরন পরিষ্কার বলো: লিখে সিদ্ধান্ত, ছোট ধাপ, সরাসরি
  মতামত — যেটা সত্যি।
- ওদের ধরন জিজ্ঞেস করো: সিদ্ধান্ত কীভাবে হয়, মতের অমিল কীভাবে
  সামলায়, ব্যর্থতায় কী হয়।
- নিজেকে বদলে "fit" দেখাতে যেয়ো না; ছয় মাস পর আসল তুমিই কাজ করবে।

- **English line:** "I work best with written decisions, direct feedback, and small shipped steps. If that matches how your team works, we will get along well." (বাংলা মানে: লিখিত সিদ্ধান্ত, সরাসরি মতামত আর ছোট ধাপে পাঠানো — এভাবে কাজ করতে স্বস্তি পাই। আপনাদের দলের ধরন মিললে ভালো জমবে।)
- **Trap:** "আমি সব পরিবেশে মানিয়ে নিই" — কিছুই বলে না, বিশ্বাসও হয় না।
- **What NOT to say:** ওদের culture নিয়ে খারাপ মন্তব্য বা নিজের দেশ/পটভূমি নিয়ে ক্ষমা চাওয়া। দুটোই অপ্রয়োজনীয়।

---

## Part 10: English clarity, fake accent নয়

> 🇧🇩 **সহজ বাংলায়:** লক্ষ্য আমেরিকান বা ব্রিটিশ accent নকল করা না; লক্ষ্য হলো প্রথমবার শুনেই বোঝা যাওয়া। Accent তোমার পরিচয়, সেটা লুকানোর কিছু নেই। বোঝা যাওয়া আসে তিন জিনিস থেকে: ধীর গতি, ছোট বাক্য, আর গোছানো কাঠামো। তাড়াহুড়া করে বললেই accent ভারী শোনায়; ধীরে বললে একই accent পরিষ্কার শোনায়।

### 10.1 গতি ও কাঠামো

- স্বাভাবিকের চেয়ে একটু ধীর। গুরুত্বপূর্ণ শব্দের আগে ছোট বিরতি।
- এক বাক্যে এক ধারণা। লম্বা বাক্য মাঝপথে ভেঙে যায়।
- কাঠামো আগে বলো: "তিনটা কারণ আছে। প্রথমটা…" — শ্রোতা মানচিত্র পায়।
- সংখ্যা ধীরে, প্রয়োজনে দুবার: "fifteen — one five" ধরনের নিশ্চিতকরণ।
- শব্দ মনে না পড়লে বর্ণনা দাও, থেমে যেয়ো না: "the thing that stores
  sessions" বললেও কথা এগোয়।

### 10.2 উদ্ধার লাইন

| অবস্থা | বলবে |
|---|---|
| প্রশ্ন বুঝোনি | "Could you repeat the question, please? I want to answer the right thing." |
| অর্ধেক বুঝেছ | "If I understand correctly, you are asking ____. Is that right?" |
| শব্দ আটকেছে | "The word is not coming. Let me describe it: ____." |
| বাক্য গুলিয়েছে | "Let me say that again, more simply." |
| সময় দরকার | "Give me a few seconds to structure my answer." |
| ওরা বুঝেছে কিনা সন্দেহ | "Shall I go deeper on that part, or move on?" |

- **English line:** "English is my second language, so I speak a bit slowly and structure my answers. Please stop me if anything is unclear." (বাংলা মানে: English আমার দ্বিতীয় ভাষা, তাই একটু ধীরে আর গুছিয়ে বলি। কিছু অস্পষ্ট হলে থামাবেন।)
- **Trap:** বারবার ক্ষমা চাওয়া ("sorry for my English" প্রতি উত্তরে)। একবার বলা পেশাদার; বারবার বলা নিজেকে ছোট করা।
- **What NOT to say:** না বুঝে "yes" বলা। ভুল বোঝা উত্তর, প্রশ্ন আবার জিজ্ঞেস করার চেয়ে অনেক খারাপ।

### 10.3 অনুশীলন

- নিজের গল্পগুলো record করে শোনো: গতি, বিরতি, বাক্যের দৈর্ঘ্য।
- প্রতিটা উত্তরের প্রথম বাক্যটা মুখস্থের মতো তৈরি রাখো; শুরু ঠিক
  হলে বাকিটা সহজ হয়।
- Technical শব্দের উচ্চারণ যাচাই করে রাখো যেগুলো তুমি বেশি ব্যবহার
  করো; বাকিটা কাঠামো দিয়ে সামলাবে।

---

## Part 11: Visa ও work authorization

> 🇧🇩 **সহজ বাংলায়:** এই অংশের একটাই আইন: কখনো মিথ্যা বলবে না। Authorization নিয়ে মিথ্যা বললে offer বাতিল, ভবিষ্যতে ওই company-তে নিষেধাজ্ঞা, আর immigration-এ সমস্যা হতে পারে। সৎভাবে বললে কিছু দরজা বন্ধ হবে ঠিকই, কিন্তু যেগুলো খুলবে সেগুলো আসল। Company-র কাছে sponsorship খরচ আর ঝামেলা; সেটা লুকালে ওরা পরে জানবেই, তখন বিশ্বাস শেষ।

### 11.1 কখন, কীভাবে বলবে

- Application form-এ যা জিজ্ঞেস করে, হুবহু সত্যি উত্তর। "Authorized to
  work in ____?" — না হলে না। "Will you now or in future require
  sponsorship?" — লাগলে হ্যাঁ।
- Recruiter screen-এ নিজে থেকে পরিষ্কার করো, শেষ ধাপ পর্যন্ত অপেক্ষা
  নয়। দেরিতে জানালে ওদের সময় নষ্টের রাগ তোমার উপর পড়ে।
- নিজের অবস্থা এক লাইনে: কোথায় থাকো, কোথায় কাজের অনুমতি আছে, কী
  লাগবে (sponsorship / relocation / remote contractor)।

- **English line:** "To be transparent: I am based in Bangladesh and I do not currently have work authorization in ____. I would need sponsorship to relocate, or I can work remotely as a contractor if that model works for you." (বাংলা মানে: পরিষ্কার করে বলি: আমি বাংলাদেশে থাকি, ____-তে কাজের অনুমতি এখন নেই। Relocate করতে sponsorship লাগবে, অথবা remote contractor হিসেবে কাজ করতে পারি যদি সেই মডেল আপনাদের চলে।)
- **Trap:** "আগে interview পাশ করি, পরে বলব" — পরে বলা মানেই লুকানো। Recruiter-এর কাছে তুমি তখন অবিশ্বস্ত।
- **What NOT to say:** "I can arrange my own visa somehow." কীভাবে, সেটা না বলতে পারলে এই বাক্য বিপজ্জনক। নির্দিষ্ট পথ থাকলে নির্দিষ্ট করে বলো, না থাকলে বলবে না।

### 11.2 বিকল্প পথগুলো

| পথ | মানে | যাচাই করবে |
|---|---|---|
| Sponsorship + relocation | Company visa-র আবেদন করে, তুমি সরে যাও | কোন visa ধরন, সময় কত, খরচ কে দেয়, পরিবার যাবে কিনা |
| Remote employee via EOR | Employer of Record: তৃতীয় কোম্পানি তোমার দেশে আইনত নিয়োগ দেয়, মূল company তাদের মাধ্যমে বেতন দেয় | EOR কে, সুবিধা কী কী, চুক্তি কার সঙ্গে, ছুটি/notice কোন আইনে |
| Contractor (নিজের দেশ থেকে) | তুমি স্বাধীন contractor, invoice দিয়ে পয়সা | Part 12: rate, IP, exclusivity, payment পদ্ধতি |
| নিজের দেশে subsidiary | Company-র স্থানীয় অফিসে নিয়োগ | বেতন স্থানীয় band-এ নাকি global, সুবিধা কী |

EOR মানে: তুমি প্রতিদিন মূল company-র team-এ কাজ করো, কিন্তু আইনত
তোমার নিয়োগকর্তা EOR কোম্পানিটা, যারা স্থানীয় আইনে বেতন, কর,
সুবিধা সামলায়। এটা বৈধ ও প্রচলিত পথ; শর্তগুলো লিখিত বুঝে নেবে।

- **English line:** "If sponsorship is not possible, would you consider a remote arrangement through an employer of record, or a contractor agreement? I am open to either if the terms are clear." (বাংলা মানে: Sponsorship সম্ভব না হলে EOR-এর মাধ্যমে remote বা contractor চুক্তি ভাববেন কিনা? শর্ত পরিষ্কার হলে দুটোতেই রাজি আছি।)
- **Trap:** যেকোনো পথে রাজি বলে পরে শর্তে আপত্তি। কোন পথে কী শর্তে রাজি, আগে নিজে ঠিক করো।
- **What NOT to say:** পর্যটক visa-তে গিয়ে কাজ করার ইঙ্গিত। এটা আইন ভাঙা; company শুনলেই বাদ দেবে।

### 11.3 Timezone commitment

Authorization-এর পাশাপাশি timezone-এর প্রতিশ্রুতিও সৎ রাখবে
(Part 3.2)। Relocation হলে কবে যেতে পারবে, পরিবার/বাসার ব্যবস্থা
কতদিন লাগবে — বাস্তব তারিখ বলো, খুশি করতে কালকের তারিখ নয়।

---

## Part 12: Contractor বনাম employee

> 🇧🇩 **সহজ বাংলায়:** Employee হলে বেতন, ছুটি, সুবিধা, চাকরির সুরক্ষা company দেয়, ঝুঁকি তাদের। Contractor হলে তুমি নিজের ব্যবসা: ছুটি নেই, সুবিধা নেই, কাজ শেষ হলে আয় শেষ, কর আর কাগজপত্র তোমার। তাই contractor rate employee বেতনের চেয়ে বেশি হওয়াই নিয়ম — একই সংখ্যা মানে তুমি কম পাচ্ছ।

### 12.1 Rate-এর হিসাব (পদ্ধতি, বাজারের সংখ্যা নয়)

```
লক্ষ্য বার্ষিক আয় (employee হলে যা চাইতে)      = A
+ ছুটির দিনের মূল্য (employee ছুটি পায়, তুমি পাও না)
+ স্বাস্থ্য / pension / সুবিধার নিজের খরচ
+ কর, হিসাবরক্ষণ, সরঞ্জাম, internet-এর খরচ
+ কাজ না থাকার ঝুঁকি (gap-এর জন্য জমা)
= Contractor হিসেবে বছরে যা তুলতে হবে        = B

Billable ঘণ্টা = বছরের কাজের দিন − ছুটি − অসুস্থতা − প্রশাসনিক সময়
Hourly rate   = B ÷ billable ঘণ্টা
```

- মাসিক retainer হলে একই হিসাব মাসে ভাগ করো; সপ্তাহে কত ঘণ্টা
  অন্তর্ভুক্ত, বেশি হলে কী হবে — লিখিত রাখো।
- Rate বলার সময় হিসাবটা দেখাতে পারলে আলোচনা শক্ত হয়: "এই rate-এর
  মধ্যে ছুটি, সুবিধা, কর সব আমার" — এটা যুক্তি, দাবি নয়।

- **English line:** "My contractor rate includes what an employer would normally cover: leave, benefits, taxes, and equipment. That is why it is higher than an equivalent salary." (বাংলা মানে: আমার contractor rate-এর মধ্যে ছুটি, সুবিধা, কর, সরঞ্জাম — নিয়োগকর্তা যা দিত সব ধরা আছে। তাই সমমানের বেতনের চেয়ে এটা বেশি।)
- **Trap:** Employee বেতনের সংখ্যাটাই contractor rate হিসেবে বলে দেওয়া। ছুটি আর সুবিধা তখন তোমার পকেট থেকে যায়।
- **What NOT to say:** "Rate is flexible, whatever you offer." নিজের হিসাব না থাকলে ওদের সংখ্যাই তোমার দাম হবে।

### 12.2 কর ও invoice (general ধারণা, পরামর্শ নয়)

- কোন দেশের আইনে তুমি কর দেবে, invoice-এ কী থাকতে হবে, বিদেশি
  আয়ের ঘোষণা কীভাবে — এগুলো নিজের দেশের accountant দিয়ে যাচাই
  করবে। এই file থেকে সিদ্ধান্ত নেবে না।
- Invoice-এর বেসিক: তোমার নাম/ব্যবসার নাম, তারিখ, কাজের বর্ণনা,
  পরিমাণ, মুদ্রা, payment-এর মাধ্যম ও সময়সীমা (যেমন net 15/30)।
- Payment দেরি হলে কী হবে চুক্তিতে লিখে রাখো; মুখের কথায় নয়।

### 12.3 IP ও exclusivity

| বিষয় | যাচাই করবে |
|---|---|
| IP ownership | কাজের ফল কার সম্পত্তি, কখন হস্তান্তর হয় (payment-এর পর কিনা) |
| আগের কাজ | তোমার আগের project/সরঞ্জাম তোমারই থাকে — চুক্তিতে পরিষ্কার কিনা |
| Exclusivity | অন্য client-এর কাজ করা যাবে কিনা; গেলে কোন শর্তে |
| Non-compete | ছাড়ার পর কোথায় কাজ করা যাবে না — মেয়াদ ও পরিধি কতটা যুক্তিসংগত |
| Confidentiality | কোন তথ্য গোপন, কতদিন |
| Termination | দুই দিকের notice, মাঝপথে শেষ হলে payment কী হবে |

- **English line:** "I am comfortable assigning IP for the work you pay for. My pre-existing tools and projects remain mine, and I would like that stated in the agreement." (বাংলা মানে: আপনারা যে কাজের পয়সা দেবেন তার IP হস্তান্তরে রাজি আছি। আমার আগের সরঞ্জাম ও project আমারই থাকবে, চুক্তিতে সেটা লেখা থাকুক চাই।)
- **Trap:** চুক্তি না পড়ে সই করা, বিশেষ করে exclusivity আর non-compete। এগুলো তোমার পরের আয় বন্ধ করে দিতে পারে।
- **What NOT to say:** "I don't need a contract, we trust each other." বিশ্বাস ভালো, লিখিত চুক্তি দুই পক্ষকেই বাঁচায়।

### 12.4 Employee বনাম contractor সিদ্ধান্ত

| দিক | Employee | Contractor |
|---|---|---|
| আয়ের স্থিরতা | বেশি | কাজ থাকলেই |
| ছুটি/সুবিধা | Company দেয় | নিজের খরচে |
| স্বাধীনতা | কম | বেশি (client বাছাই, সময়) |
| কাগজপত্র/কর | Company সামলায় | তুমি সামলাও |
| চাকরির সুরক্ষা | আইন অনুযায়ী | চুক্তি অনুযায়ী |
| Rate/বেতন | Band অনুযায়ী | হিসাব করে নিজে ঠিক করো |

---

## Part 13: USD/EUR salary negotiation

> 🇧🇩 **সহজ বাংলায়:** বড় company-তে বেতন একটা সংখ্যা না, একটা প্যাকেজ: মূল বেতন, bonus, equity (শেয়ার), sign-on, সুবিধা। শুধু মূল বেতন নিয়ে লড়লে প্যাকেজের বড় অংশ হাতছাড়া হয়। আর negotiation মানে ঝগড়া না; মানে তথ্য দিয়ে নিজের মূল্য দেখানো আর বিকল্প থাকা।

### 13.1 Total comp-এর অংশ

| অংশ | মানে | যাচাই করবে |
|---|---|---|
| Base salary | মাসিক/বার্ষিক মূল বেতন | কোন মুদ্রায়, কয়বার payment |
| Bonus | লক্ষ্য পূরণে বাড়তি, নিশ্চিত নয় | Target কত শতাংশ, আগের বছরগুলোতে কেমন দিয়েছে |
| Equity: RSU | নির্দিষ্ট সময়ে শেয়ার পাওয়া (সাধারণত public company) | মোট কত, vesting কয় বছরে, cliff কতদিন, refresh হয় কিনা |
| Equity: Options | নির্দিষ্ট দামে শেয়ার কেনার অধিকার (সাধারণত startup) | Strike price, মোট শেয়ারের কত অংশ, vesting, ছাড়লে কেনার সময়সীমা |
| Sign-on bonus | যোগ দেওয়ার সময় এককালীন | ফেরত দেওয়ার শর্ত (clawback) কতদিন |
| Benefits | স্বাস্থ্য, pension, ছুটি, সরঞ্জাম | দেশভেদে মূল্য অনেক আলাদা |
| Relocation | সরার খরচ | কতটা, ফেরতের শর্ত আছে কিনা |

Equity-র বেসিক: vesting মানে সময়ের সঙ্গে সঙ্গে অংশ পাওয়া; cliff
মানে প্রথম অংশ পাওয়ার আগের অপেক্ষা (যেমন প্রথম বছর শেষে একসঙ্গে
একটা অংশ, তারপর মাসে মাসে — কাঠামো company ভেদে বদলায়, লিখিত
যাচাই করবে)। Startup-এর equity কাগজে বড় হতে পারে, বাস্তবে শূন্যও
হতে পারে; বেতন কমিয়ে equity নেওয়া মানে ঝুঁকি কেনা — চোখ খুলে কিনবে।

### 13.2 Anchor ও range

- প্রথম সংখ্যা যে বলে, আলোচনা তার আশেপাশে ঘোরে — এটাই anchor।
  তাই research করা range বলবে, যার নিচেরটা সত্যিই গ্রহণযোগ্য।
- Range-এর ভিত্তি: একই level, একই শহর/দেশ, একই ধরনের company-র
  তথ্য (Part 15)। ভিত্তি বলতে পারলে range শক্ত হয়।
- সংখ্যা বলার পর চুপ থাকো। নিজে নিজে কমানো সবচেয়ে বড় ভুল।

- **English line:** "Based on my research for this level and location, I am looking at a total compensation range of ____ to ____, depending on the mix of base, bonus, and equity." (বাংলা মানে: এই level ও জায়গার জন্য আমার research অনুযায়ী মোট প্যাকেজ ____ থেকে ____-এর মধ্যে দেখছি, base/bonus/equity-র ভাগের উপর নির্ভর করে।)
- **Trap:** শুধু base নিয়ে কথা বলে equity/bonus ছেড়ে দেওয়া; বা range-এর নিচে এমন সংখ্যা বলা যেটা পেলেও খুশি হবে না।
- **What NOT to say:** "My current salary is ____, so anything above that is fine." বর্তমান বেতন তোমার মূল্য না; role-এর বাজারদরই ভিত্তি। কিছু জায়গায় বর্তমান বেতন জিজ্ঞেস করা আইনত নিষেধও।

### 13.3 Competing offer

- অন্য offer থাকলে সেটা তথ্য হিসেবে জানাও, হুমকি হিসেবে নয়:
  "আরেকটা offer আছে, সিদ্ধান্তের তারিখ ____, আপনাদেরটাই পছন্দ,
  কিন্তু প্যাকেজের ফারাকটা ____।"
- মিথ্যা competing offer বানাবে না। যাচাই চাইলে ধরা পড়বে, আর
  বিশ্বাস শেষ।
- Deadline চাপ দিলে সময় চাও ভদ্রভাবে; ভালো offer দুই-তিন দিন
  পড়ার সময় দেয়।

- **English line:** "I have another offer with a decision date of ____. Your team is my preference, and if we can close the gap on ____, I am ready to sign." (বাংলা মানে: আরেকটা offer আছে, সিদ্ধান্তের তারিখ ____। আপনাদের team-ই আমার পছন্দ; ____-এর ফারাকটা মেটালে সই করতে প্রস্তুত আছি।)
- **Trap:** প্রতিটা অংশে আলাদা করে লড়া। কোনটা সবচেয়ে গুরুত্বপূর্ণ ঠিক করে সেখানে জোর দাও, বাকিটায় নমনীয় থাকো।
- **What NOT to say:** "Take it or leave it." সম্পর্ক নষ্ট করে, আর বেশিরভাগ ক্ষেত্রে তুমিই হারো।

### 13.4 লিখিত ছাড়া হ্যাঁ নয়

মুখে যা বলা হলো, offer letter-এ হুবহু আছে কিনা মিলিয়ে দেখো:
level, base, bonus target, equity-র পরিমাণ ও vesting, sign-on ও
clawback, শুরুর তারিখ, location/remote শর্ত, notice/probation।
মিল না হলে সইয়ের আগে লিখিত ঠিক করাও।

---

## Part 14: Background check

> 🇧🇩 **সহজ বাংলায়:** Offer-এর পর অনেক company যাচাই করে: পরিচয়, শিক্ষা, আগের কাজের তারিখ ও পদ, কখনো reference। এখানে ধরা পড়ে মিথ্যা তারিখ, বানানো পদ, বানানো degree। তোমার সুরক্ষা একটাই: CV-তে যা আছে সব সত্যি, তারিখ মিলিয়ে রাখা, আর gap থাকলে সৎ ব্যাখ্যা তৈরি।

### 14.1 যা যাচাই হয়

| বিষয় | কী দেখে | তোমার প্রস্তুতি |
|---|---|---|
| পরিচয় | নাম, জন্মতারিখ, কাগজপত্রের মিল | নামের বানান সব জায়গায় এক রাখো |
| শিক্ষা | Degree, প্রতিষ্ঠান, বছর | Certificate তৈরি; না থাকলে CV-তে দাবি নয় |
| কাজের ইতিহাস | Company, পদ, তারিখ | তারিখ মাস-বছর মিলিয়ে রাখো; freelance হলে সেভাবেই লেখা |
| Reference | আগের manager/colleague-এর মতামত | আগে জানিয়ে রাখো, কী বলতে পারে আন্দাজ রাখো |
| আইনি/আর্থিক | দেশ ও ভূমিকা অনুযায়ী, সব জায়গায় নয় | যা জিজ্ঞেস করে সত্যি উত্তর; সম্মতি ছাড়া যাচাই হয় না সাধারণত |

### 14.2 Gap ও freelance ইতিহাস

- Gap লুকাবে না; ছোট সৎ ব্যাখ্যা: পরিবার, শেখা, freelance, নিজের
  project — যেটা সত্যি। ব্যাখ্যার চেয়ে গুরুত্বপূর্ণ: এখন তুমি কী
  পারো তার প্রমাণ।
- Freelance সময়কে কোনো company-র চাকরি বলে চালাবে না। Client-এর
  নাম বলা গেলে বলো, গোপনীয়তা থাকলে ধরন বলো: "একটা ____ ধরনের
  client-এর জন্য ____ বানিয়েছি।"
- Resort Mela: built, not launched — background check-এও একই কথা।
  জায়গাভেদে গল্প বদলালে সেটাই ধরা পড়ে।

- **English line:** "My history is straightforward: ____ years in roles, then independent work where I owned projects end to end. I am happy for you to verify dates and speak with references." (বাংলা মানে: আমার ইতিহাস সোজা: ____ বছর চাকরিতে, তারপর independent কাজ যেখানে project পুরোটা আমার দায়িত্বে ছিল। তারিখ যাচাই আর reference-এর সঙ্গে কথা বলতে স্বাগতম।)
- **Trap:** CV-তে তারিখ বাড়িয়ে gap ঢাকা। যাচাইয়ে একটা তারিখ না মিললে পুরো CV সন্দেহে পড়ে।
- **What NOT to say:** "References are not possible, trust me." Reference দিতে না পারার আসল কারণ থাকলে সেটা বলো আর বিকল্প দাও (client, colleague)।

---

## Part 15: Global salary research method

> 🇧🇩 **সহজ বাংলায়:** বেতনের সংখ্যা মুখস্থ করার জিনিস না; বের করার পদ্ধতি শেখার জিনিস। দেশ, শহর, level, company-র ধরন বদলালে সংখ্যা বদলায়। পদ্ধতি ঠিক থাকলে যেকোনো জায়গার জন্য নিজের range নিজে বানাতে পারবে।

### 15.1 ধাপে ধাপে পদ্ধতি

1. **Role ঠিক করো:** পদবি নয়, level আর দায়িত্ব। "Senior" এক
   company-তে যা, আরেকটায় তা নয়; কাজের পরিধি মেলাও।
2. **জায়গা ঠিক করো:** শহর/দেশ, remote হলে কোন দেশের band প্রযোজ্য।
3. **একাধিক উৎস দেখো:** Job ad-এ দেওয়া range (সবচেয়ে নির্ভরযোগ্য),
   বেতন-তথ্যের site, পরিচিতদের আসল অভিজ্ঞতা, recruiter-এর দেওয়া band।
4. **তারিখ দেখো:** পুরনো তথ্য পুরনো বাজার। সাম্প্রতিক তথ্যের ওজন বেশি।
5. **Total comp-এ রূপ দাও:** Base + bonus target + equity-র বার্ষিক
   মূল্য + সুবিধা। শুধু base তুলনা করলে ভুল সিদ্ধান্ত হবে।
6. **নিজের তিনটা সংখ্যা লিখে রাখো:** সর্বনিম্ন গ্রহণযোগ্য, লক্ষ্য,
   আর আশাবাদী — প্রতিটার পেছনে যুক্তি।
7. **আলোচনার সপ্তাহে আবার দেখো:** বাজার বদলায়; পুরনো research দিয়ে
   নতুন আলোচনা নয়।

### 15.2 উৎস বিচার

| উৎস | শক্তি | দুর্বলতা |
|---|---|---|
| Job ad-এর range | আসল budget-এর কাছাকাছি | Range চওড়া হতে পারে; level অনুযায়ী ভাগ থাকে |
| বেতন-তথ্যের site | অনেক তথ্য একসঙ্গে | নিজে জানানো তথ্য, পুরনো হতে পারে, level মেশানো |
| Recruiter-এর band | Company-র আসল সীমা | আলোচনার কৌশল হিসেবে কম বলতে পারে |
| পরিচিতের অভিজ্ঞতা | বাস্তব, বিস্তারিত | একজনের ঘটনা, সবার নয় |

- **English line:** "My range comes from current job postings and market data for this level and location, converted to total compensation." (বাংলা মানে: আমার range এসেছে এই level ও জায়গার সাম্প্রতিক job posting আর বাজারের তথ্য থেকে, মোট প্যাকেজে হিসাব করে।)
- **Trap:** একটা site-এর একটা সংখ্যা ধরে সেটাই দাবি করা। একাধিক উৎস মিললেই সংখ্যা বিশ্বাসযোগ্য।
- **What NOT to say:** "A website said seniors earn ____, so I want that." পদ্ধতি দেখাও, সংখ্যা ছুড়ে দিয়ো না।

---

## Part 16: দেশভেদে offer evaluation

> 🇧🇩 **সহজ বাংলায়:** এক দেশে বেশি বেতন মানেই ভালো offer না। থাকা-খাওয়ার খরচ, কর, স্বাস্থ্য খরচ, ছুটি, চাকরির সুরক্ষা, পরিবার থেকে দূরত্ব — সব মিলিয়ে হিসাব। সংখ্যাটা বড় দেখালেও মাস শেষে হাতে কত থাকে আর জীবনটা কেমন হয়, সেটাই আসল।

### 16.1 তুলনার ছক

| দিক | Offer A: ____ | Offer B: ____ |
|---|---|---|
| Base (মুদ্রা সহ) | ____ | ____ |
| Bonus target | ____ | ____ |
| Equity বার্ষিক মূল্য | ____ | ____ |
| করের পর হাতে (আন্দাজ, যাচাই করা) | ____ | ____ |
| বাসা ভাড়া ও মূল খরচ | ____ | ____ |
| স্বাস্থ্য খরচ নিজের কতটা | ____ | ____ |
| ছুটি (দিন) | ____ | ____ |
| Notice / probation | ____ | ____ |
| কাজের ধরন ও শেখা | ____ | ____ |
| Manager ও team | ____ | ____ |
| Visa/থাকার নিরাপত্তা | ____ | ____ |
| পরিবার/জীবনযাত্রা | ____ | ____ |

### 16.2 হিসাবের নিয়ম

- করের পরের হিসাব আন্দাজে নয়; ওই দেশের কর-ক্যালকুলেটর বা
  accountant দিয়ে যাচাই করা সংখ্যা বসাও। এই file করের হার দেয় না,
  কারণ হার বদলায় আর ভুল হার বিপজ্জনক।
- খরচের হিসাব শহর ধরে: একই দেশে রাজধানী আর ছোট শহরের খরচ আলাদা।
- মুদ্রার ঝুঁকি: বেতন এক মুদ্রায়, খরচ আরেক মুদ্রায় হলে বিনিময় হার
  বদলালে হিসাব বদলায়।
- টাকার বাইরের মূল্য: শেখা, manager, কাজের ধরন, থাকার অনুমতির
  স্থিরতা — এগুলোতে সংখ্যা বসানো যায় না, কিন্তু সিদ্ধান্তে ওজন দেবে।

- **English line:** "I am comparing offers on total compensation after tax and living costs, plus the work itself and long-term stability, not just the headline salary." (বাংলা মানে: Offer তুলনা করছি কর ও জীবনযাত্রার খরচের পর মোট প্যাকেজ, কাজের ধরন আর দীর্ঘমেয়াদি স্থিরতা দিয়ে — শুধু বড় বেতনের সংখ্যা দিয়ে নয়।)
- **Trap:** শুধু মুদ্রা রূপান্তর করে "এত টাকা" ভেবে খুশি হওয়া। ওই শহরে ওই টাকায় কী হয় সেটাই প্রশ্ন।
- **What NOT to say:** Recruiter-কে অন্য দেশের offer-এর সংখ্যা দিয়ে চাপ দেওয়া যেখানে খরচের হিসাব আলাদা — ওরা হিসাবটা জানে।

---

## Part 17: Rejection ও reapply cooldown

> 🇧🇩 **সহজ বাংলায়:** Rejection মানে তুমি অযোগ্য না; মানে এই team, এই সময়, এই level-এ মিল হয়নি। বড় company-তে একই পদের জন্য আবার আবেদনের আগে অপেক্ষার সময় (cooldown) থাকতে পারে — কতদিন সেটা company ভেদে আলাদা, recruiter-এর কাছে জেনে নেবে। সেই সময়টা রাগে নয়, ঘাটতি পূরণে কাজে লাগাবে।

### 17.1 Rejection এলে

1. ধন্যবাদ জানিয়ে ছোট email: সময়ের জন্য কৃতজ্ঞ, ভবিষ্যতে আগ্রহ আছে।
2. Feedback চাও ভদ্রভাবে; পেলে লিখে রাখো, না পেলে জোর করবে না।
   অনেক company নীতিগতভাবে বিস্তারিত feedback দেয় না।
3. নিজের নোট থেকে ঘাটতি বের করো: কোন ধাপে আটকেছিলে, কী প্রস্তুতি
   কম ছিল।
4. Cooldown কতদিন আর অন্য team-এ আবেদন করা যাবে কিনা জেনে নাও।

- **English line:** "Thank you for the opportunity and the team's time. If there is any feedback you can share on where I fell short, I would value it. I remain very interested in ____ and would welcome the chance to be considered again in future." (বাংলা মানে: সুযোগ আর team-এর সময়ের জন্য ধন্যবাদ। কোথায় কম পড়েছি সে বিষয়ে মতামত দিতে পারলে কৃতজ্ঞ থাকব। ____-তে আমার আগ্রহ রয়ে গেছে, ভবিষ্যতে আবার বিবেচনার সুযোগ পেলে খুশি হব।)
- **Trap:** Rejection-এর পর তর্ক করা বা সিদ্ধান্ত বদলাতে চাপ দেওয়া। দরজা বন্ধ হয়, খোলে না।
- **What NOT to say:** "You made a mistake, I was clearly the best candidate." এই বাক্যের পর reapply-এর পথ শেষ।

### 17.2 Cooldown-এর সময়টা কাজে লাগানো

- ঘাটতির তালিকা বানাও: coding গতি, design গভীরতা, গল্পের প্রমাণ —
  যেটা কম ছিল সেটায় নির্দিষ্ট অনুশীলন।
- একই company-র অন্য team/role-এ আবেদন cooldown-এর বাইরে হতে পারে;
  recruiter-কে জিজ্ঞেস করে নিশ্চিত হও, আন্দাজে আবেদন নয়।
- Recruiter-এর সঙ্গে সম্পর্ক রাখো: মাঝে মাঝে ছোট update, বিরক্ত
  করা নয়।

---

## Part 18: প্রশ্ন, red flag, drill

### 18.1 তুমি যে প্রশ্নগুলো করবে (দেশ/company অনুযায়ী বেছে নাও)

- এই role-এ প্রথম 90 দিনে সাফল্য দেখতে কেমন?
- Team-এ সিদ্ধান্ত কীভাবে হয়? মতের অমিল হলে কী হয়?
- On-call আছে কিনা, তার বদলে কী পাওয়া যায়?
- শেষ এক বছরে team থেকে কেউ ছেড়েছে কিনা, কেন? (ভদ্রভাবে)
- এই পদের আগের লোক কেন গেল / পদটা নতুন কিনা?
- Performance review কীভাবে হয়, level বাড়ার পথ কী?
- Remote হলে: overlap কত ঘণ্টা, meeting-এর সময় কোনটা, সরঞ্জাম কে দেয়?
- Relocation হলে: visa-র ধরন, সময়, খরচ, পরিবারের ব্যবস্থা?

### 18.2 Red flag — দেখলে থামো, যাচাই করো

| সংকেত | মানে হতে পারে |
|---|---|
| Interview-এর আগে তাদের code, app বা "meeting software" চালাতে চাপ দেয় | Malware হতে পারে; শুধু throwaway VM-এ খোলো ([5.0](#50-নিরাপত্তা-আগে-নকল-coding-test-এ-malware)) |
| Recruiter-এর email company-র domain থেকে নয় | নকল recruiter হতে পারে; company-র site থেকে যাচাই করো |
| Authorization নিয়ে মিথ্যা বলতে বলে | আইনি ঝুঁকি তোমার ঘাড়ে |
| চুক্তি না পড়ে আজই সই করতে চাপ | শর্তে সমস্যা লুকানো থাকতে পারে |
| বেতনের অংশ "পরে ঠিক হবে" মুখে | লিখিত না হলে হবে না ধরে নাও |
| Take-home-এ আসল product-এর কাজ, বিনা পয়সায় লম্বা | তোমার শ্রম ফ্রি নেওয়ার চেষ্টা হতে পারে |
| Interviewer বারবার ব্যক্তিগত/বৈষম্যমূলক প্রশ্ন | Team-এর সংস্কৃতির ইঙ্গিত |
| Process প্রতিবার বদলায়, কেউ কিছু জানে না | ভেতরের বিশৃঙ্খলা |
| Equity বড়, বেতন অস্বাভাবিক কম, হিসাব দিতে চায় না | ঝুঁকি তোমার, তথ্য তাদের হাতে |

### 18.3 Drill — জোরে বলে অনুশীলন

1. Recruiter screen-এর 60 সেকেন্ড: পরিচয়, authorization, range-এর
   ভিত্তি — একটানা, থামা ছাড়া।
2. একটা coding সমস্যা জোরে ভেবে: restate, brute force, optimize,
   test, complexity।
3. Amazon-এর যেকোনো 4টা LP-র গল্প STAR-এ, প্রতিটা 2–3 মিনিটে।
4. Take-home-এর README ছাঁচ মুখে বলো: কী, কীভাবে চালাবে, সিদ্ধান্ত,
   test, AI ঘোষণা।
5. Contractor rate-এর হিসাব কাগজে: A থেকে B, billable ঘণ্টা, rate।
6. দুটো কাল্পনিক offer Part 16-এর ছকে বসিয়ে সিদ্ধান্তের যুক্তি বলো।

---

## Exit checklist — tick only when practised aloud

- [ ] FAANG loop-এর প্রতিটা ধাপে কী যাচাই হয়, না দেখে বলতে পারি
- [ ] Recruiter screen-এ authorization ও range সৎভাবে, এক লাইনে বলতে পারি
- [ ] Coding bar-এর ছাঁচে (restate → brute force → optimize → test → complexity) জোরে ভেবে সমাধান করতে পারি
- [ ] EU-র works council, notice, probation, GDPR-এর বেসিক নিজের ভাষায় বলতে পারি
- [ ] Async লেখার ছাঁচ আর standup update-এর ছাঁচ মুখে বলতে পারি
- [ ] নিজের timezone overlap-এর নির্দিষ্ট ঘণ্টা হিসাব করে রাখা আছে
- [ ] পাঁচ ধরনের company-র পরীক্ষা ও red flag আলাদা করে বলতে পারি
- [ ] Take-home-এর timebox, README ছাঁচ, test ও AI ঘোষণার লাইন তৈরি
- [ ] CoderPad / HackerRank / CodeSignal ধরনের কৌশলের পার্থক্য বলতে পারি
- [ ] Product, infra, ML — তিন রূপের design প্রশ্ন চিনতে ও ছাঁচে উত্তর দিতে পারি
- [ ] Amazon-এর 16 LP-র প্রতিটার জন্য আসল গল্প সাজানো আছে (____ পূরণ করা)
- [ ] Googleyness ও Meta signals-এর গল্প তৈরি, culture fit-এর সৎ উত্তর তৈরি
- [ ] English উদ্ধার লাইনগুলো মুখে আসে; fake accent-এর চেষ্টা করি না
- [ ] Visa/authorization-এর সৎ লাইন তৈরি; EOR ও contractor বিকল্প বুঝি
- [ ] Contractor rate-এর হিসাব কাগজে করা আছে; IP/exclusivity যাচাইয়ের তালিকা জানি
- [ ] Total comp-এর অংশগুলো (base, bonus, RSU, options, sign-on, clawback) ব্যাখ্যা করতে পারি
- [ ] Salary research-এর পদ্ধতিতে নিজের তিনটা সংখ্যা (সর্বনিম্ন, লক্ষ্য, আশাবাদী) লেখা আছে
- [ ] Offer তুলনার ছক ব্যবহার করতে পারি; করের হিসাব যাচাই করে বসাই
- [ ] Background check-এর জন্য তারিখ, কাগজপত্র, reference গোছানো আছে
- [ ] Rejection email-এর ছাঁচ আর cooldown জানার প্রশ্ন তৈরি
- [ ] সব `____` আসল তথ্য দিয়ে পূরণ করা, বানানো সংখ্যা একটাও নেই
