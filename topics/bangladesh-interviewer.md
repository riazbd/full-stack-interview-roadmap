# Bangladesh Interviewer: Personal, Tricky & Nervous Questions

⬅ [README](../README.md) · [Behavioral & HR](behavioral-hr.md) · [SQL](sql.md) · [Project Defence](../project-defence.md) · [Glossary](../glossary-bangla.md) · 🏠 Tea Adda

## সূচিপত্র (Contents)

- [Part 0: Dhaka interview room-এর আসল নিয়ম](#part-0-dhaka-interview-room-এর-আসল-নিয়ম)
- [Part A: Personal questions](#part-a-personal-questions)
- [Part B: Tricky questions](#part-b-tricky-questions)
- [Part C: Nervous-making situations](#part-c-nervous-making-situations)
- [Part D: Dhaka-specific rounds](#part-d-dhaka-specific-rounds)
- [Part E1: Deep — কেন প্রতি বছর job change?](#part-e1-deep--কেন-প্রতি-বছর-job-change)
- [Part E2: Deep — education gap / certificate](#part-e2-deep--education-gap--certificate)
- [Part F: Credibility — "5 years-এ এত কাজ কেমনে?"](#part-f-credibility--5-years-এ-এত-কাজ-কেমনে)
- [Sources](#sources)
- [Exit checklist](#exit-checklist--tick-only-when-practised-aloud)

```mermaid
flowchart LR
    A["Personal প্রশ্ন<br/>ছোট, সৎ উত্তর"] --> B["Tricky প্রশ্ন<br/>এক লাইন + উদাহরণ"]
    B --> C["চাপের মুহূর্ত<br/>থামো, ভাবো, বলো"]
    C --> D["প্রমাণ<br/>code, demo, timeline"]
    D --> E["মর্যাদা নিয়ে<br/>হ্যাঁ বা না"]
```

> For: a senior full-stack engineer (5+ years) interviewing in Dhaka.
> Bangladesh interviewers ask whatever they want: family, rent, commute, salary
> history, left join, puzzle, "কাল থেকে join করতে পারবেন?", সবই আসতে পারে।
> এই file-এর কাজ: কোনো প্রশ্নেই যেন প্রথমবার শুনছো মনে না হয়।
>
> **Honesty rules (non-negotiable):**
> - Current status: **independent / freelance senior engineer.** Never claim to be a
>   current employee of a company where you are not one now.
> - Resort Mela: **built, not launched, not sold.** No invented users, revenue,
>   or payment gateway. Commercial launch was paused for business reasons
>   outside engineering.
> - Every `____` = your real fact. Fill it before the interview, or say plainly
>   that you do not have that number. Never invent metrics, users, or revenue.
> - Dignity rule: calm, factual, forward-looking. No begging, no employer-shaming,
>   no pity story, no mocking yourself. তুমি ভিক্ষা চাইতে যাওনি; fit যাচাই করতে গেছো।
> - Personal question-এর উত্তর ছোট রাখো: এক-দুই লাইন, তারপর কাজে ফিরে আসো।

---

## Part 0: Dhaka interview room-এর আসল নিয়ম

> 🇧🇩 **সহজ বাংলায়:** এখানে অনেক interviewer প্রশ্ন করে তিনটা ভয় থেকে, লোকটা কাজ পারে তো, থাকবে তো, আর ঝামেলা করবে না তো। Personal প্রশ্নের বেশিরভাগই আসলে এই তিন ভয়েরই অন্য রূপ। ভয়টা বুঝলে উত্তর সহজ হয়ে যায়।

প্রতিটা অদ্ভুত প্রশ্নের পেছনের আসল প্রশ্নটা ধরো:

| ওরা যা জিজ্ঞেস করে | আসলে যা জানতে চায় |
|---|---|
| বাসা কোথায়? আসতে কতক্ষণ লাগে? | Late করবে? দুই মাসে ছেড়ে দেবে? |
| বাসায় laptop আছে? | বাসা থেকে কাজ / জরুরি কাজ পারবে? |
| বিয়ে করেছেন? পরিবারে কে কে? | স্থির আছে? দায়িত্বশীল? হঠাৎ উধাও হবে? |
| আগের salary কত ছিল? | কমে পাওয়া যাবে? |
| কাল থেকে join পারবেন? | কতটা desperate? অন্য কোথাও আটকে আছে? |
| এত job change কেন? | আমাদের এখানেও থাকবে না? |
| Left join কী? (হঠাৎ) | CV-র দাবি সত্যি তো? বেসিক আছে তো? |
| AI দিয়ে code লেখেন? | নিজে কিছু পারে, নাকি শুধু copy? |

**তিনটা সাধারণ নিয়ম:**

1. **ছোট উত্তর, তারপর কাজে ফেরত।** Personal প্রশ্নে জীবনী খুলো না।
   এক লাইন উত্তর + এক লাইন কাজের দিকে সেতু: "…and it doesn't affect my work."
2. **যা জানো না, সেটা পরিষ্কার বলো।** Bluff ধরার জন্যই follow-up প্রশ্ন থাকে।
   "I don't know, but here's how I'd find out", এই বাক্যটা senior-এর বাক্য।
3. **রাগ, লজ্জা, তাড়াহুড়া, তিনটাই ওদের জয়।** Dismissive tone মানেই
   তুমি খারাপ না; অনেক সময় ওটা ইচ্ছা করে চাপ দেওয়া, অনেক সময় ওদের নিজের
   অভ্যাস। তুমি শান্ত থাকলে সেটাই উত্তর।

> 🇧🇩 **সহজ বাংলায়:** মনে রাখো, interview একমুখী পরীক্ষা না। তুমিও যাচাই করছো ওরা বেতন ঠিকমতো দেয় কিনা, কাজের পরিবেশ কেমন। এই মনোভাব থাকলেই অর্ধেক nervousness কমে যায়।

**প্রতিটা entry-র ছাঁচ:** সহজ বাংলায় ব্যাখ্যা → English answer line (বাংলা মানে)
→ Trap → What NOT to say. English line-গুলো মুখস্থ না করে নিজের ভাষায় বলার
অভ্যাস করো; মুখস্থ শোনালে follow-up-এ আটকে যাবে।

---

## Part A: Personal questions

> 🇧🇩 **সহজ বাংলায়:** এই অংশের প্রশ্নগুলো আইনত অনেক দেশে করা যায় না, কিন্তু ঢাকায় হরহামেশা হয়। রাগ দেখালে তুমিই হারবে। ছোট, ভদ্র, সৎ উত্তর দিয়ে কাজের কথায় ফিরে আসো। যেটা বলতে চাও না, সেটা হাসিমুখে এড়িয়ে যাওয়ার লাইনও দেওয়া আছে।

### Q A1: আপনার পরিবারে কে কে আছেন? / Tell me about your family.

> 🇧🇩 **সহজ বাংলায়:** ওরা স্থিরতা যাচাই করছে, পরিবারের ইতিহাস না। এক লাইনে শেষ করো, বিস্তারিত দুঃখের গল্পে যেয়ো না।

- **English answer:** "I live with my family in Dhaka. My family is supportive of my work, and I keep my professional commitments separate and reliable." (বাংলা মানে: পরিবারসহ ঢাকায় থাকি, কাজের দায়িত্ব ঠিকমতো পালন করি।)
- **Trap:** পরিবারের আর্থিক অবস্থা, কার অসুখ, কে কী করে, এসব বলতে গিয়ে pity-র জায়গায় চলে যাওয়া।
- **What NOT to say:** "আমার পরিবারের অবস্থা খুব খারাপ, চাকরিটা খুব দরকার।" দরকার সত্যি হলেও এই বাক্য তোমার দাম কমায়।

### Q A2: বাবা কী করেন? মা কী করেন? / What do your parents do?

> 🇧🇩 **সহজ বাংলায়:** বাবার প্রসঙ্গে এক লাইনের বেশি না। সম্মানজনক, সংক্ষিপ্ত, তারপর থামো। মায়ের প্রসঙ্গেও একই, যতটুকু স্বস্তি লাগে ততটুকুই।

- **English answer:** "My father has passed away. My mother is at home, and family responsibilities are something I manage alongside my work without it affecting deadlines." (বাংলা মানে: বাবা মারা গেছেন। পরিবারের দায়িত্ব সামলাই, কাজে তার প্রভাব পড়ে না।)
- **Trap:** বাবার মৃত্যু নিয়ে লম্বা আবেগের গল্প; অথবা মিথ্যা পেশা বানানো।
- **What NOT to say:** এমন কিছু যা সত্যি না, বা যা শুনে ওরা তোমাকে "ঝুঁকি" ভাবে। এক লাইন, মাথা উঁচু করে, পরের প্রশ্নে যাও।

### Q A3: ভাই-বোন কয়জন? / How many siblings do you have?

> 🇧🇩 **সহজ বাংলায়:** সংখ্যাটা বলো, ওরা কী করে সেটা এক লাইনে। এর বেশি কিছু ওদের দরকার নাই।

- **English answer:** "I have ____ sibling(s). We are all settled in our own work/studies, so my schedule is predictable." (বাংলা মানে: ভাই-বোন ____ জন, সবাই নিজের কাজে আছে, আমার সময় ঠিকঠাক থাকে।)
- **Trap:** ভাই-বোনের বেকারত্ব/সমস্যা নিয়ে কথা বাড়ানো।
- **What NOT to say:** "সবার দায়িত্ব আমার উপর" ধরনের বাক্য, সত্যি হলেও ওরা শুনবে "চাপে আছে, কম বেতনে রাজি হবে।"

### Q A4: বিয়ে করেছেন? / Are you married?

> 🇧🇩 **সহজ বাংলায়:** ওরা জানতে চায় তুমি স্থির কিনা, হঠাৎ বিয়ে/সংসার নিয়ে উধাও হবে কিনা। সত্যি উত্তরটা এক লাইনে দাও, ব্যাখ্যা দিতে যেয়ো না।

- **English answer:** "Yes / Not yet. Either way, my work schedule and commitments are stable, it doesn't change my availability." (বাংলা মানে: হ্যাঁ / এখনো না। যাই হোক, কাজের সময় আর দায়িত্বে কোনো বদল আসে না।)
- **Trap:** বিয়ের পরিকল্পনা, পাত্রী খোঁজা, পরিবারের চাপ, এসব নিয়ে আড্ডা জমিয়ে ফেলা।
- **What NOT to say:** "বিয়ে করলে তো বেতন বেশি লাগবে" জাতীয় রসিকতা। Salary আলোচনা আলাদা জায়গায়।

### Q A5: বাড়ি কোথায়? গ্রামের বাড়ি কোন জেলায়? / Where is your hometown?

> 🇧🇩 **সহজ বাংলায়:** জেলার নাম বলো, ঢাকায় কতদিন আছো সেটা যোগ করো। ওদের ভয়: ঈদে/ছুটিতে লম্বা উধাও হবে কিনা, ঢাকা ছেড়ে চলে যাবে কিনা।

- **English answer:** "My hometown is ____, and I've been living and working in Dhaka for ____ years. Dhaka is my base now." (বাংলা মানে: বাড়ি ____, ঢাকায় ____ বছর ধরে আছি, ঢাকাই এখন আমার ভিত্তি।)
- **Trap:** "গ্রামে ফিরে যাওয়ার ইচ্ছা আছে", সত্যি হলেও interview-তে এই বাক্য flight risk শোনায়।
- **What NOT to say:** জেলা নিয়ে আত্মরক্ষামূলক কথা। নিজের জায়গা নিয়ে লজ্জার কিছু নাই।

### Q A6: এখন কোথায় থাকেন? / Where do you live now?

> 🇧🇩 **সহজ বাংলায়:** এলাকার নাম বললেই যথেষ্ট, পুরো ঠিকানা দেওয়ার দরকার নাই। Office থেকে দূরত্বটা নিজে থেকেই বলে দিলে পরের প্রশ্নটা শেষ হয়ে যায়।

- **English answer:** "I live in ____, Dhaka. From there to your office it's roughly ____ minutes by my usual route." (বাংলা মানে: ঢাকার ____-তে থাকি, অফিস আসতে প্রায় ____ মিনিট লাগে।)
- **Trap:** বাসার ঠিকানা, কার বাসায় থাকো, মেস নাকি ফ্ল্যাট, অপ্রয়োজনীয় বিস্তারিত।
- **What NOT to say:** "বাসা অনেক দূরে, আসতে কষ্ট হবে", কষ্ট থাকলেও সমাধানসহ বলো (আগে বের হওয়া, route জানা)।

### Q A7: বাসা ভাড়া কত? / How much is your house rent?

> 🇧🇩 **সহজ বাংলায়:** এই প্রশ্নের একটাই উদ্দেশ্য, তোমার সর্বনিম্ন বেতন আন্দাজ করা। ভাড়ার অঙ্কটা বললেই ওরা হিসাব করে ফেলবে কত কমে তুমি রাজি হবে। ভদ্রভাবে এড়িয়ে যাও।

- **English answer:** "I'd rather keep household details private, what matters is I can commute reliably and I'm evaluating roles on the work and a fair senior range." (বাংলা মানে: বাসার খরচের হিসাবটা ব্যক্তিগত রাখতে চাই; আমি কাজ আর ন্যায্য বেতনের ভিত্তিতে সিদ্ধান্ত নিই।)
- **Trap:** অঙ্ক বলে ফেলা, তারপর salary আলোচনায় সেই অঙ্কের একটু উপরে offer পাওয়া।
- **What NOT to say:** "ভাড়াই ____ টাকা, এর কমে চলবে না", এটা তোমার floor নিজে প্রকাশ করে দেওয়া।

### Q A8: অফিস আসতে কতক্ষণ লাগবে? দূর হয়ে যাবে না? / Isn't the commute too far?

> 🇧🇩 **সহজ বাংলায়:** ঢাকার traffic সবার জানা। ওরা দেখতে চায় তুমি বাস্তব হিসাব করেছো কিনা, আর দুই মাস পর "দূর" বলে ছেড়ে দেবে কিনা। Route আর সময়ের হিসাব দেখাও।

- **English answer:** "I've checked the route, about ____ minutes in normal traffic, and I leave buffer time. I've done a similar commute before, so it's a known quantity for me." (বাংলা মানে: Route দেখে নিয়েছি, প্রায় ____ মিনিট লাগে, হাতে সময় রেখে বের হই।)
- **Trap:** "কোনো সমস্যা হবে না" বলে পরে প্রতিদিন late করা; অথবা দূরত্ব নিয়ে অভিযোগের সুর।
- **What NOT to say:** "আপনারা কি যাতায়াত ভাতা দেবেন?", প্রথম round-এ না; package আলোচনায় HR-এর সঙ্গে।

### Q A9: বাসায় laptop/computer আছে? / Do you have a laptop at home?

> 🇧🇩 **সহজ বাংলায়:** এই প্রশ্ন ঢাকায় সত্যিই হয়। ওরা জানতে চায় জরুরি কাজ, বাসা থেকে কাজ, বা নিজে শেখার ব্যবস্থা আছে কিনা। সত্যি উত্তর দাও; না থাকলে বিকল্প ব্যবস্থাটা বলো।

- **English answer:** "Yes, I have my own machine at home and I use it for development and learning." / If not: "Not at the moment, I do my personal learning on ____, and for this role I'd expect the company machine to be my primary setup." (বাংলা মানে: হ্যাঁ, বাসায় নিজের machine আছে। / না থাকলে: শেখার ব্যবস্থা ____, অফিসের machine-ই মূল setup হবে।)
- **Trap:** মিথ্যা "আছে" বলা, পরে বাসা থেকে কাজের দিনে ধরা পড়বে।
- **What NOT to say:** Laptop না থাকা নিয়ে লজ্জা বা লম্বা ব্যাখ্যা। এক লাইন, তারপর কাজের কথা।

### Q A10: ধর্ম / রাজনীতি নিয়ে প্রশ্ন এলে? / Religion or politics questions

> 🇧🇩 **সহজ বাংলায়:** এই দুই বিষয়ে মত দিলেই অর্ধেক ঘর তোমার বিপক্ষে যেতে পারে। হাসিমুখে, সম্মান রেখে, কাজে ফিরে আসো। তর্কে জেতা interview-র লক্ষ্য না।

- **English answer:** "I keep personal beliefs private and treat everyone at work with respect, it has never affected how I work with a team." (বাংলা মানে: ব্যক্তিগত বিশ্বাস ব্যক্তিগত রাখি, কর্মক্ষেত্রে সবাইকে সম্মান করি।)
- **Trap:** কোনো পক্ষ নেওয়া, অন্য ধর্ম/দল নিয়ে মন্তব্য, রসিকতা।
- **What NOT to say:** "আপনারা কোন দল করেন?", পাল্টা প্রশ্নে ঘর ঠান্ডা হয়ে যায়।

### Q A11: আপনার বয়স কত? / How old are you?

> 🇧🇩 **সহজ বাংলায়:** বয়স নিয়ে দুই দিকের ফাঁদ: বেশি হলে "energy কম", কম হলে "senior কীভাবে"। বয়সটা বলে সরাসরি অভিজ্ঞতায় নিয়ে যাও।

- **English answer:** "I'm ____. What matters more for this role is 5+ years of building systems end to end, happy to walk through that work." (বাংলা মানে: বয়স ____। এই পদের জন্য বড় কথা ৫+ বছরের end-to-end কাজের অভিজ্ঞতা।)
- **Trap:** বয়স কমিয়ে/বাড়িয়ে বলা, NID/certificate-এ ধরা পড়বে।
- **What NOT to say:** "বয়স দিয়ে কী হবে?", রুক্ষ শোনায়। শান্তভাবে কাজে ফেরো।

### Q A12: এখন চাকরি নাই কেন? / Why don't you have a job right now?

> 🇧🇩 **সহজ বাংলায়:** এই প্রশ্নে বেশিরভাগ লোক আত্মরক্ষায় চলে যায়, সেখানেই হারে। তুমি বেকার না, তুমি independent/freelance কাজ করছো আর পরের ধাপটা বেছে নিচ্ছো। এই framing-টাই সত্যি, এটাই বলো।

- **English answer:** "I'm currently working independently, freelance and product builds. I'm now choosing my next step deliberately: a senior role inside a team, long-term, instead of project to project." (বাংলা মানে: এখন independent/freelance কাজ করছি। পরের ধাপটা ভেবেচিন্তে বেছে নিচ্ছি, টিমের ভেতরে long-term senior role।)
- **Trap:** "চাকরি পাচ্ছি না" / বাজারের দোষ / আগের কোম্পানির দোষ, তিনটাই দুর্বল শোনায়।
- **What NOT to say:** "যেকোনো চাকরি হলেই চলবে।" Desperate শোনালে offer-ও desperate-এর মতোই আসবে।

### Q A13: CV-তে gap কেন? এই সময়ে কী করেছেন? / Explain the gap in your CV.

> 🇧🇩 **সহজ বাংলায়:** Gap লুকানোর চেষ্টাই সন্দেহ তৈরি করে। ওই সময়ে যা বানিয়েছো সেটা দেখাও, product, freelance কাজ, শেখা। প্রমাণ থাকলে gap আর gap থাকে না।

- **English answer:** "That period I was building ____ end to end, schema, API, frontend, deployment. I can walk you through the architecture and the code. It wasn't idle time; it was independent product work." (বাংলা মানে: ওই সময়ে ____ পুরোটা বানিয়েছি, architecture আর code দুটোই দেখাতে পারবো।)
- **Trap:** ভুয়া চাকরি বসিয়ে gap ঢাকা; Resort Mela-কে launched/sold বলা।
- **What NOT to say:** "বসে ছিলাম" বা অসুখ/পরিবারের লম্বা গল্প। কাজের প্রমাণই উত্তর।

### Q A14: আগের চাকরি ছাড়লেন কেন? / Why did you leave your last job?

> 🇧🇩 **সহজ বাংলায়:** কারণ যাই হোক, বলার ভঙ্গি একটাই: সামনের দিকে তাকানো, কারো বদনাম না। Contract শেষ, project শেষ, growth, যেটা সত্যি সেটা এক লাইনে।

- **English answer:** "That engagement was project/contract-based, and it ended as planned. What I took from it was ____. Now I want the opposite shape: one team, one product, long-term." (বাংলা মানে: ওটা contract/project-ভিত্তিক ছিল, পরিকল্পনামতো শেষ হয়েছে। এখন long-term টিম চাই।)
- **Trap:** বেতন না পাওয়া, বস খারাপ, পরিবেশ খারাপ, সত্যি হলেও বদনামের সুরে বললে ওরা ভাববে তুমিই ঝামেলা।
- **What NOT to say:** কোনো কোম্পানি বা মানুষের নাম ধরে অভিযোগ।


### Q A15: এতগুলো job কেন? এক জায়গায় থাকেন না কেন? / Why so many jobs?

> 🇧🇩 **সহজ বাংলায়:** এটা এই file-এর সবচেয়ে গুরুত্বপূর্ণ প্রশ্নগুলোর একটা, তাই Part E1-এ পুরো deep উত্তর আছে। এখানে ছোট সংস্করণ: contract-ভিত্তিক কাজের ধরনটাই এমন ছিল, এখন তুমি স্থিরতা খুঁজছো।

- **English answer:** "Most of those were contract and remote project engagements with fixed scopes, when the project ended, the engagement ended. That's exactly why I'm now looking for a long-term team role." (বাংলা মানে: বেশিরভাগই নির্দিষ্ট মেয়াদের contract/project ছিল, project শেষ তো engagement শেষ। তাই এখন long-term টিম খুঁজছি।)
- **Trap:** প্রতিটা job-এর আলাদা আলাদা অজুহাত দেওয়া, শুনতে বানানো লাগে।
- **What NOT to say:** "কোথাও ভালো লাগেনি।" ওরা শুনবে: এখানেও ভালো লাগবে না।

### Q A16: Remote job শেষ হলো কেন? / Why did the remote work end?

> 🇧🇩 **সহজ বাংলায়:** Netherlands (2022–23) আর India (2023–Nov 2024), দুটোই remote contract। Contract শেষ হওয়া ব্যর্থতা না, চুক্তির ধরন। তারিখসহ পরিষ্কার বলো।

- **English answer:** "I worked remotely on contracts, Netherlands-based in 2022–23, then India-based from 2023 to November 2024. Both were fixed-scope engagements that concluded. After that I moved to independent work, and now I want a stable team." (বাংলা মানে: Remote contract-এ কাজ করেছি, 2022–23 Netherlands, 2023 থেকে Nov 2024 India। দুটোই নির্দিষ্ট scope-এর কাজ, শেষ হয়েছে।)
- **Trap:** Remote কাজকে বর্তমান বলে চালানো, বা "ওরা ছাঁটাই করেছে" ধরনের নাটক।
- **What NOT to say:** "Remote-ই আমার পছন্দ, office ভালো লাগে না", Dhaka onsite পদের interview-তে এটা নিজের পায়ে কুড়াল।

### Q A17: আগের salary কত ছিল? / What was your last salary?

> 🇧🇩 **সহজ বাংলায়:** এই অঙ্কটা বললেই তোমার নতুন বেতন ওই অঙ্কের আশেপাশে আটকে যাবে। Contract/freelance আয় মাসে মাসে বদলায়, সেটাই সত্যি, সেটাই তোমার ঢাল।

- **English answer:** "My recent work has been contract and freelance, so income varied by project, it isn't a clean monthly figure to anchor on. I'd rather we price this role: senior scope, and what's budgeted for it." (বাংলা মানে: সাম্প্রতিক কাজ contract/freelance, আয় project অনুযায়ী বদলেছে। এই পদের মূল্য দিয়েই হিসাব করি।)
- **Trap:** একটা অঙ্ক বলে ফেলা, বিশেষ করে কম অঙ্ক; বা মিথ্যা বড় অঙ্ক যা document-এ মিলবে না।
- **What NOT to say:** বাসার খরচ, ঋণ, "কমপক্ষে ____ না হলে চলবে না", নিজের floor প্রকাশ করা।

### Q A18: Expected salary কত? (lowball চাপসহ) / What is your expected salary?

> 🇧🇩 **সহজ বাংলায়:** আগে ওদের budget জানতে চাও। চাপ দিলে range দাও, একটা সংখ্যা না। Range-এর নিচের অঙ্কটাই ওরা offer করবে, তাই নিচের অঙ্কটা এমন রাখো যেটা পেলেও তুমি খুশি মনে join করবে।

- **English answer:** "For a senior full-stack scope like this, I'm looking at a range of ____ to ____, depending on the full package. What's budgeted for this level on your side?" (বাংলা মানে: এই senior scope-এর জন্য ____ থেকে ____ range ভাবছি, পুরো package-এর উপর নির্ভর করে। আপনাদের budget কত?)
- **Trap:** সঙ্গে সঙ্গে একটা কম সংখ্যা বলা; "আপনারা যা দেবেন" বলা; range বলে নিজেই কমিয়ে দেওয়া।
- **What NOT to say:** "আমার আসলে ____ হলেই চলবে, কিন্তু ____ চাইছি।" দ্বিতীয় সংখ্যাটা কেউ শুনবে না।

### Q A19: কাল থেকে join করতে পারবেন? / Can you join tomorrow?

> 🇧🇩 **সহজ বাংলায়:** ওরা দুটো জিনিস মাপছে: কতটা desperate, আর কথা রাখো কিনা। হ্যাঁ বলতে পারলে নির্দিষ্ট তারিখ বলো; না পারলে কারণসহ নির্দিষ্ট তারিখ। "দেখি" বললেই সন্দেহ।

- **English answer:** "I can join on ____, I want to close my current commitments cleanly so I start with a clear head. That date is firm." (বাংলা মানে: ____ তারিখে join করতে পারবো। চলমান দায়িত্ব পরিষ্কারভাবে শেষ করে আসতে চাই। তারিখটা পাকা।)
- **Trap:** খুশি করতে "কালই পারবো" বলে পরে পেছানো, প্রথম সপ্তাহেই বিশ্বাস শেষ।
- **What NOT to say:** "আজই join করি, বাসায় গিয়ে কী হবে" ধরনের desperate রসিকতা।

### Q A20: Overtime / weekend / রাতে কাজ করতে পারবেন? / Overtime, weekends, nights?

> 🇧🇩 **সহজ বাংলায়:** "সবসময় পারবো" বললে সেটাই নিয়ম হয়ে যাবে। "পারবো না" বললে বাদ। মাঝের সত্যি উত্তর: জরুরি প্রয়োজনে হ্যাঁ, নিয়মিত ব্যবস্থা হিসেবে পরিকল্পনা চাই।

- **English answer:** "For genuine emergencies and release deadlines, yes, I've done that before. If it's regular, I'd want us to plan it openly: rotation, compensation, or time off in lieu, whatever your policy is." (বাংলা মানে: সত্যিকারের জরুরি কাজে হ্যাঁ। নিয়মিত হলে পরিকল্পনা করে নিতে চাই, rotation বা ছুটি সমন্বয়, আপনাদের নিয়ম অনুযায়ী।)
- **Trap:** নিঃশর্ত হ্যাঁ; অথবা প্রথম round-এই শর্তের লম্বা তালিকা।
- **What NOT to say:** "আমি রাত জাগতে পারি না", production দায়িত্বের পদের জন্য এই বাক্য শেষ বাক্য হতে পারে।

### Q A21: Bond সই করবেন? Notice period কত? / Will you sign a bond? Notice period?

> 🇧🇩 **সহজ বাংলায়:** Bond মানেই খারাপ না, কিন্তু শর্ত না পড়ে সই করা খারাপ। মেয়াদ, ছাড়লে কী হবে, certificate আটকে রাখবে কিনা, এই তিনটা জানতে চাও ভদ্রভাবে।

- **English answer:** "I'm open to a reasonable commitment, I'd just like to read the terms first: duration, what happens if either side ends it early, and confirmation that original certificates stay with me." (বাংলা মানে: যুক্তিসংগত commitment-এ আপত্তি নাই, শর্তগুলো আগে পড়তে চাই। মূল certificate আমার কাছেই থাকবে তো?)
- **Trap:** চাপে পড়ে না পড়ে সই; মূল certificate জমা দেওয়া।
- **What NOT to say:** "Bond মানেই আপনারা লোক আটকে রাখেন", অভিযোগের সুরে শুরু কোরো না, প্রশ্নের সুরে করো।

### Q A22: Remote/বিদেশি offer পেলে ছেড়ে যাবেন না তো? / Won't you leave for a foreign offer?

> 🇧🇩 **সহজ বাংলায়:** Remote ইতিহাস থাকায় এই প্রশ্ন আসবেই। অস্বীকার করলে মিথ্যা শোনায়; বরং বলো তুমি এখন কী খুঁজছো আর কেন এই ধরনের ভূমিকাই সেটা দেয়।

- **English answer:** "I've done remote contract work, and I know its limits, no team, no long-term product. That's what I'm choosing now. If I'm growing here and the work is real, I'm not scanning job boards." (বাংলা মানে: Remote contract করেছি, তার সীমা জানি। এখন টিম আর long-term product বেছে নিচ্ছি।)
- **Trap:** "কখনোই যাবো না" জাতীয় আজীবন প্রতিশ্রুতি, কেউ বিশ্বাস করে না।
- **What NOT to say:** "বিদেশি offer পেলে তো যেতেই হবে", সত্যি হলেও এই ঘরে এই বাক্য বলার দরকার নাই।

### Q A23: পাশাপাশি freelancing করবেন না তো? / Will you freelance on the side?

> 🇧🇩 **সহজ বাংলায়:** ওদের ভয়: অফিসের সময়/energy বাইরে যাবে, client conflict হবে। পরিষ্কার উত্তর দাও, অফিসের কাজই প্রধান, conflict হয় এমন কিছু না।

- **English answer:** "This role would be my primary commitment. I won't take side work that conflicts with the company's clients, time, or confidentiality, and if your policy is stricter, tell me and I'll follow it." (বাংলা মানে: এই চাকরিই প্রধান দায়িত্ব। Conflict হয় এমন পাশের কাজ করবো না; আপনাদের নিয়ম কঠোর হলে সেটাই মানবো।)
- **Trap:** "রাতে freelancing তো সবাই করে", ওরা শুনবে অফিসে ঘুমাবে।
- **What NOT to say:** বর্তমান client-দের নাম/আয় নিয়ে বড়াই।

### Q A24: বাংলাদেশি কোম্পানিতে কেন, বিদেশে যান না কেন? / Why a Bangladeshi company, not abroad?

> 🇧🇩 **সহজ বাংলায়:** দেশপ্রেমের বক্তৃতা লাগবে না। ব্যবহারিক কারণ দাও: পরিবার, ঢাকায় ভিত্তি, টিমে কাজের ইচ্ছা, এখানকার product-এ অবদান।

- **English answer:** "My base and family are in Dhaka, and I've seen the remote-contract side already. I want to build something long-term with a team I can sit with. That's a deliberate choice, not a fallback." (বাংলা মানে: আমার ভিত্তি ঢাকায়, remote contract দেখা হয়ে গেছে। টিমের সঙ্গে long-term কিছু বানাতে চাই, এটা ভেবেচিন্তে নেওয়া সিদ্ধান্ত।)
- **Trap:** "বিদেশে সুযোগ পাইনি", fallback শোনায়।
- **What NOT to say:** বাংলাদেশ নিয়ে অভিযোগের তালিকা।

### Q A25: নিজের সম্পর্কে বলুন। / Tell me about yourself.

> 🇧🇩 **সহজ বাংলায়:** ছাঁচটা মনে রাখো: এখন কে → প্রমাণ (দুটো কাজ) → এই চাকরি কেন পরের ধাপ। ৬০–৯০ সেকেন্ড। শৈশব থেকে শুরু কোরো না।

- **English answer:** "I'm a senior full-stack engineer with 5+ years building web systems end to end, TypeScript/Node.js, Laravel, React/Next.js, PostgreSQL, and recently AI/LLM systems including a real-time AI voice receptionist. I currently work independently, which has meant owning schema, API, frontend, deployment, and client communication. Now I want to apply that ownership inside a team building something long-term." (বাংলা মানে: ৫+ বছর ধরে end-to-end system বানাই। এখন independent কাজ করি, এবার সেই দায়িত্ব টিমের ভেতরে কাজে লাগাতে চাই।)
- **Trap:** Technology-র লম্বা তালিকা; freelance নিয়ে ক্ষমা চাওয়ার সুর; যাচাই করা যায় না এমন সংখ্যা।
- **What NOT to say:** "আমি আসলে ____ কোম্পানিতে আছি", যেখানে এখন নেই, সেখানে আছো বলা যাবে না।

### Q A26: এই চাকরিটাই কেন চান? / Why this job?

> 🇧🇩 **সহজ বাংলায়:** ওদের product/stack/team নিয়ে অন্তত একটা নির্দিষ্ট কথা বলো, যেটা অন্য কোম্পানিতে বলা যেত না। Generic প্রশংসা সবাই ধরে ফেলে।

- **English answer:** "Three things matched: the stack is where I'm strongest, the product area, ____, is work I want to go deep in, and the role has senior scope, not just ticket execution. I applied selectively, and this was on that short list." (বাংলা মানে: Stack মিলেছে, product-এর ক্ষেত্রটা ____ আমার আগ্রহের, আর পদে senior দায়িত্ব আছে। বেছে বেছে আবেদন করেছি।)
- **Trap:** "আপনাদের কোম্পানি খুব reputed" / "বাসার কাছে" / "বেতন ভালো", মূল কারণ হিসেবে এগুলো।
- **What NOT to say:** অন্য কোম্পানির নাম ভুল করে বলা। যাওয়ার আগে ওদের website একবার দেখে যাও।

### Q A27: একা কাজ পছন্দ, নাকি টিমে? / Do you prefer working alone or in a team?

> 🇧🇩 **সহজ বাংলায়:** Independent কাজের ইতিহাস দেখে ওরা ভাবতে পারে তুমি টিমে মানাতে পারবে না। একা দায়িত্ব নেওয়ার শক্তি আর টিমে কাজের ইচ্ছা, দুটোই একসঙ্গে বলো।

- **English answer:** "I've owned whole systems alone, so I don't wait to be pushed. But the best work I've done had review, discussion, and shared ownership, that's a big reason I'm choosing a team role now." (বাংলা মানে: একা পুরো system সামলেছি, ধাক্কা লাগে না। কিন্তু সেরা কাজ হয়েছে review আর আলোচনার মধ্যে, তাই টিম বেছে নিচ্ছি।)
- **Trap:** "একাই ভালো, মানুষ ঝামেলা", এই বাক্যের পর interview প্রায় শেষ।
- **What NOT to say:** আগের টিম/সহকর্মীদের নিয়ে বিরক্তির গল্প।

### Q A28: ৫ বছর পর নিজেকে কোথায় দেখেন? / Where do you see yourself in 5 years?

> 🇧🇩 **সহজ বাংলায়:** ওরা মাপছে: থাকবে তো, বাড়বে তো। Product আর টিমের সঙ্গে বাড়ার কথা বলো; নিজের কোম্পানি খোলার পরিকল্পনা এই ঘরে বলার দরকার নাই।

- **English answer:** "In five years I want to be the person a team trusts with the hard parts, architecture decisions, production reliability, mentoring juniors, ideally on a product I've helped grow for years, not months." (বাংলা মানে: পাঁচ বছরে টিমের কঠিন অংশের ভরসার মানুষ হতে চাই, একটা product-এর সঙ্গেই বড় হতে হতে।)
- **Trap:** "নিজের startup করবো" (flight risk), "আপনার চেয়ারে" রসিকতা, বা কোনো লক্ষ্যই না থাকা।
- **What NOT to say:** "জানি না, যা হয় হবে।" Senior পদের জন্য এটা উত্তর না।

---

## Part B: Tricky questions

> 🇧🇩 **সহজ বাংলায়:** Tricky প্রশ্নের উদ্দেশ্য তোমাকে ফেল করানো না, দেখা তুমি চাপে ভাবতে পারো কিনা আর CV-র দাবি সত্যি কিনা। ছাঁচ: এক লাইনে মূল উত্তর → ছোট উদাহরণ → থামো। লম্বা বক্তৃতা দিলেই ভুল বেরিয়ে আসবে।

### Q B1: হঠাৎ — "Left join কী, বলুন তো?" / The left-join ambush

> 🇧🇩 **সহজ বাংলায়:** Ambala-র মতো জায়গায় হঠাৎ বেসিক প্রশ্ন আসে, আর সেখানেই অনেকে ঘাবড়ে যায়। বেসিক প্রশ্ন মানে সহজ নম্বর, শান্তভাবে, উদাহরণ দিয়ে বলো। এই একটা উত্তর মুখস্থ থাকলেই অর্ধেক ভয় শেষ।

- **English answer:** "A LEFT JOIN returns every row from the left table, plus matching rows from the right table; where there's no match, the right-side columns come back NULL. Example: all users, with their orders if they have any, users without orders still appear, with NULL order fields. An INNER JOIN would drop those users." (বাংলা মানে: বাম টেবিলের সব row আসবে, ডানদিকে মিল না থাকলে NULL। যেমন সব user, order থাকলে সেটাসহ, না থাকলেও user থাকবে।)
- **Trap:** শুধু সংজ্ঞা মুখস্থ বলা, উদাহরণ না দেওয়া; INNER JOIN-এর সঙ্গে গুলিয়ে ফেলা।
- **What NOT to say:** "এটা তো খুব বেসিক, senior-কে এটা জিজ্ঞেস করছেন?", অহংকার শোনায়, আর ভুল হলে দ্বিগুণ লজ্জা।

আরো বেসিক ambush যেগুলো তৈরি রাখবে: WHERE vs HAVING, primary key vs
unique key, DELETE vs TRUNCATE, index কেন দ্রুত করে, GROUP BY কী করে।
প্রতিটার জন্য এক লাইন + এক উদাহরণ। বিস্তারিত: [SQL](sql.md)।

### Q B2: "X কী? এক লাইনে বলুন।" / Define X in one line

> 🇧🇩 **সহজ বাংলায়:** এক লাইন মানে সত্যিই এক লাইন: জিনিসটা কী, কী কাজে লাগে। তারপর চাইলে উদাহরণ। সংজ্ঞা দিয়ে শুরু করে ইতিহাসে যেয়ো না।

- **English answer:** Template: "X is ____ that ____; I use it when ____." Example: "A database index is a sorted lookup structure that makes reads faster at the cost of slower writes and extra storage; I add one when a query filters or joins on that column often." (বাংলা মানে: X হলো ____, কাজ ____; আমি ব্যবহার করি যখন ____।)
- **Trap:** তিন মিনিটের বক্তৃতা; শুধু বইয়ের সংজ্ঞা, ব্যবহারের কথা নাই।
- **What NOT to say:** "X মানে হলো… মানে… আসলে…", থামো, ভাবো, তারপর এক লাইন।

### Q B3: X vs Y — rapid fire / Difference questions

> 🇧🇩 **সহজ বাংলায়:** ছাঁচ একটাই: মূল পার্থক্য এক লাইনে, তারপর কখন কোনটা। যেমন REST vs GraphQL, SQL vs NoSQL, == vs ===, var/let/const, authentication vs authorization।

- **English answer:** Template: "The core difference is ____. I choose X when ____, Y when ____." Example: "Authentication is proving who you are; authorization is what you're allowed to do. Login is authentication; role checks on an endpoint are authorization." (বাংলা মানে: মূল পার্থক্য ____। X নিই যখন ____, Y যখন ____।)
- **Trap:** দুটোরই সংজ্ঞা দিয়ে পার্থক্যটা না বলা; একটাকে "ভালো" আরেকটাকে "খারাপ" বলা।
- **What NOT to say:** "দুটোই প্রায় একই।" প্রায় একই হলে প্রশ্নটাই আসত না।

### Q B4: Output কী হবে? (JS setTimeout / Promise) / Output prediction

> 🇧🇩 **সহজ বাংলায়:** এই প্রশ্নে মুখস্থ উত্তর না, ক্রমটা বোঝা দেখতে চায়: synchronous code আগে, তারপর microtask (Promise), তারপর macrotask (setTimeout)। মুখে মুখে ধাপে ধাপে চালিয়ে দেখাও।

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
// Output: A, D, C, B
```

- **English answer:** "Synchronous code runs first: A, then D. Promise callbacks are microtasks, so C runs before timers. setTimeout is a macrotask, so B is last, even with 0 milliseconds. Output: A, D, C, B." (বাংলা মানে: আগে synchronous, তারপর Promise-এর microtask, সবার শেষে setTimeout।)
- **Trap:** তাড়াহুড়া করে B আগে বলা; "0ms মানে সঙ্গে সঙ্গে" ভাবা।
- **What NOT to say:** আন্দাজে উত্তর। ধাপে ধাপে বললে ভুল হলেও পদ্ধতির নম্বর পাবে।

### Q B5: Trick SQL প্রশ্ন / Trick SQL

> 🇧🇩 **সহজ বাংলায়:** Trick সাধারণত NULL নিয়ে: `WHERE col != 'x'` NULL row বাদ দেয়, `NOT IN` subquery-তে NULL থাকলে পুরো result খালি আসতে পারে, COUNT(*) vs COUNT(col) আলাদা। NULL দেখলেই সাবধান।

- **English answer:** "Careful with NULL here: comparisons with NULL are never true, so `!=` silently drops NULL rows. I'd write `WHERE col IS NULL OR col <> 'x'`, or use `NOT EXISTS` instead of `NOT IN` when the subquery can return NULL." (বাংলা মানে: NULL-এর সঙ্গে তুলনা কখনো true হয় না, তাই row চুপচাপ বাদ পড়ে। সেভাবে লিখতে হয় যাতে NULL সামলানো যায়।)
- **Trap:** Query মুখস্থ বলা কিন্তু কেন কাজ করবে তা না বোঝা।
- **What NOT to say:** "Production-এ চালিয়ে দেখলেই বোঝা যাবে।" Interview-তে reasoning-ই উত্তর।

### Q B6: HTTP status code বলুন / HTTP codes rapid

> 🇧🇩 **সহজ বাংলায়:** মুখস্থ তালিকা: 200 OK, 201 Created, 204 No Content, 301/302 redirect, 400 Bad Request, 401 Unauthorized (login নাই), 403 Forbidden (login আছে, অনুমতি নাই), 404 Not Found, 409 Conflict, 422 validation error, 429 too many requests, 500 server error, 502/503 gateway/service down।

- **English answer:** "401 means not authenticated, who are you? 403 means authenticated but not allowed. I use 201 for creation, 204 for success with no body, 409 for conflicts like duplicate unique values, and 422 for validation failures." (বাংলা মানে: 401 মানে পরিচয় নাই, 403 মানে পরিচয় আছে কিন্তু অনুমতি নাই।)
- **Trap:** 401 আর 403 গুলিয়ে ফেলা, এই একটাই সবচেয়ে বেশি ধরা হয়।
- **What NOT to say:** সব error-এ 400 বা 500 দেওয়ার অভ্যাসের কথা গর্ব করে বলা।

### Q B7: OOP ambush — "Polymorphism উদাহরণ দিয়ে বোঝান" / OOP ambush

> 🇧🇩 **সহজ বাংলায়:** সংজ্ঞা না, নিজের code-এর উদাহরণ: একই interface, আলাদা আচরণ। Payment gateway, notification sender, যেটা সত্যিই বানিয়েছো সেটা বলো।

- **English answer:** "Polymorphism means one interface, many behaviours. In my work: a notification sender interface with email and SMS implementations, calling code just says send(), and each class handles it its own way. Adding a new channel doesn't touch existing code." (বাংলা মানে: একই interface, আলাদা আচরণ। Email/SMS দুটোই send() মানে, ভেতরের কাজ আলাদা।)
- **Trap:** বইয়ের animal/dog উদাহরণ; চারটা pillar-এর নাম বলে থেমে যাওয়া।
- **What NOT to say:** "OOP মানে class আর object।" এটা শুরু, উত্তর না।

### Q B8: Estimate করুন — "ঢাকায় কতগুলো ___?" / Estimation questions

> 🇧🇩 **সহজ বাংলায়:** সঠিক সংখ্যা কেউ জানে না, পদ্ধতি দেখতে চায়। বড় সংখ্যাকে ছোট ছোট জানা অংশে ভাঙো, প্রতিটা ধারণা মুখে বলো, শেষে range দাও।

- **English answer:** "I'll break it down and state assumptions. Dhaka's population is roughly ____. If ____% of them ____, and each ____, that gives roughly ____, so my estimate is in the range of ____ to ____. The assumptions matter more than the final number." (বাংলা মানে: অংশে ভেঙে ধারণাগুলো বলে হিসাব করি, শেষে range দিই।)
- **Trap:** একটা সংখ্যা আন্দাজে বলে চুপ; ধারণা না বলে হিসাব করা।
- **What NOT to say:** "জানি না।" পদ্ধতি দেখালেই নম্বর।

### Q B9: Puzzle / logic প্রশ্ন / Puzzles

> 🇧🇩 **সহজ বাংলায়:** Puzzle-এ জেতা মানে উত্তর মুখস্থ থাকা না, ভাবনাটা শোনানো। প্রশ্নটা নিজের ভাষায় আবার বলো, ছোট উদাহরণ নাও, ধাপে ধাপে এগোও। আটকে গেলে কোথায় আটকেছো সেটা বলো।

- **English answer:** "Let me think aloud. If I take a small case first, ____, then the pattern looks like ____. So for the full case, ____. Let me verify with the edge case ____." (বাংলা মানে: মুখে ভেবে বলি। ছোট উদাহরণ নিলে pattern-টা এমন দাঁড়ায়, তারপর পুরোটায় প্রয়োগ করি।)
- **Trap:** চুপ করে বসে থাকা; আন্দাজে উত্তর ছুড়ে দেওয়া।
- **What NOT to say:** "এই puzzle আগে দেখেছি" বলে উত্তর দিয়ে দেওয়া, follow-up-এ ভ্যারিয়েশন আসবে।


### Q B10: অন্যদের বাদ দিয়ে আপনাকেই কেন নেবো? / Why hire you over others?

> 🇧🇩 **সহজ বাংলায়:** অন্যদের ছোট কোরো না, নিজের প্রমাণ দেখাও। তিনটা নির্দিষ্ট শক্তি, প্রতিটার পেছনে কাজের উদাহরণ। "আমি সেরা" না, "এই কাজের জন্য আমার এই প্রমাণ আছে।"

- **English answer:** "I can't speak for other candidates. What I can show: end-to-end ownership, schema to deployment; production debugging under pressure; and AI/LLM systems built for real use, not demos. If those match your hardest problems, I'm a strong fit." (বাংলা মানে: অন্য প্রার্থীদের কথা বলতে পারবো না। আমার প্রমাণ: পুরো system-এর দায়িত্ব, production-এ সমস্যা সামলানো, আসল ব্যবহারের AI system।)
- **Trap:** অন্যদের নিয়ে মন্তব্য; শুধু adjective ("hardworking, passionate") প্রমাণ ছাড়া।
- **What NOT to say:** "আমার খুব দরকার এই চাকরিটা।" দরকার দিয়ে hire হয় না, fit দিয়ে হয়।

### Q B11: আপনার তিনটা শক্তি বলুন / Three strengths

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা শক্তি = দাবি + এক লাইনের প্রমাণ। নিজের আসল তিনটা বেছে নাও; নিচেরগুলো ছাঁচ মাত্র, সত্যি না হলে বদলে নাও।

- **English answer:** "One: end-to-end ownership, I've taken systems from schema design to deployment alone. Two: debugging method, I narrow down systematically instead of guessing. Three: learning speed with proof, when I picked up ____, I shipped ____ with it. Each of these I can show in code." (বাংলা মানে: এক, পুরো system-এর দায়িত্ব। দুই, পদ্ধতিগত debugging। তিন, দ্রুত শিখে কাজে লাগানোর প্রমাণ।)
- **Trap:** শক্তির তালিকা যার একটাও এই পদের কাজে লাগে না।
- **What NOT to say:** "Perfectionist" কে শক্তি হিসেবে, পরের প্রশ্নেই ওটা দুর্বলতা হিসেবে ফিরবে।

### Q B12: আপনার তিনটা আসল দুর্বলতা বলুন / Three real weaknesses

> 🇧🇩 **সহজ বাংলায়:** ভুয়া দুর্বলতা সবাই ধরে ফেলে। আসল কিন্তু সামলানো যায় এমন দুর্বলতা বলো, প্রতিটার সঙ্গে ব্যবস্থা (system) যোগ করো। পদের জন্য মারাত্মক দুর্বলতা বেছে নিও না।

- **English answer:** "Three real ones, with how I manage each. One: I can over-invest in a hard bug, now I timebox and escalate with what I've ruled out. Two: documentation used to slip when deadlines pressed, now I write decisions down as I make them. Three: ____, I manage it by ____." (বাংলা মানে: তিনটা আসল দুর্বলতা, প্রতিটার সামলানোর ব্যবস্থাসহ।)
- **Trap:** "আমি খুব বেশি পরিশ্রম করি" / "রাগ উঠলে সামলাতে পারি না" / "টিমে কাজ ভালো লাগে না।"
- **What NOT to say:** এমন দুর্বলতা যা এই পদের মূল কাজই, যেমন backend পদের জন্য "SQL দুর্বল।"

### Q B13: একটা ব্যর্থতার গল্প বলুন / Tell me about a failure

> 🇧🇩 **সহজ বাংলায়:** ছাঁচ: প্রথম বাক্যে দায় নাও → ক্ষতি কতটা → কীভাবে সামলালে → স্থায়ীভাবে কী বদলালে। দোষ অন্যের ঘাড়ে দিলেই গল্প শেষ।

- **English answer:** "I shipped ____ without ____, and it caused ____. I owned it immediately, mitigated by ____, then added ____ so it can't recur the same way. The lesson I keep: ____." (বাংলা মানে: আমার ভুলে ____ হয়েছিল। সঙ্গে সঙ্গে দায় নিয়েছি, সামলেছি, আর স্থায়ী ব্যবস্থা নিয়েছি যাতে আবার না হয়।)
- **Trap:** ব্যর্থতাকে ছদ্ম-সাফল্য বানানো; ক্ষতির পরিমাণ লুকানো।
- **What NOT to say:** "আমার তেমন কোনো ব্যর্থতা নাই।" কেউ বিশ্বাস করবে না।

### Q B14: কাজে ভুল করেছেন কখনো? / A mistake you made

> 🇧🇩 **সহজ বাংলায়:** ব্যর্থতা আর ভুল আলাদা: ভুল ছোট, নির্দিষ্ট, আর শেখাটা পরিষ্কার। একটা আসল ভুল বেছে রাখো আগে থেকে।

- **English answer:** "Yes, I once ____ assuming ____, without verifying. It cost ____. Since then my rule is: verify the assumption before building on it, especially with data and payments." (বাংলা মানে: হ্যাঁ, একবার যাচাই না করে ধারণার উপর কাজ করেছিলাম। তারপর থেকে নিয়ম: আগে যাচাই, পরে কাজ।)
- **Trap:** ভুলের গল্পে নিজেকে নায়ক বানানো; অন্যের ভুল নিজের বলে চালানো।
- **What NOT to say:** "ভুল তো সবারই হয়" বলে এড়িয়ে যাওয়া।

### Q B15: চাপে কাজ করতে পারেন? / How do you handle pressure?

> 🇧🇩 **সহজ বাংলায়:** "পারি" বললেই হবে না, পদ্ধতি দেখাও: অগ্রাধিকার ঠিক করা, scope কমানো চোখে দেখা যায় এমনভাবে, আগেভাগে জানানো।

- **English answer:** "Pressure I handle by making trade-offs visible early: what ships, what waits, what risk remains, in writing, before the deadline, not after. I cut scope visibly; I don't cut quality silently." (বাংলা মানে: চাপে আগেভাগে হিসাবটা দেখিয়ে দিই, কী যাবে, কী অপেক্ষা করবে। মান লুকিয়ে কমাই না।)
- **Trap:** সারারাত জাগার বীরত্বের গল্পকে স্বাভাবিক পদ্ধতি বলা।
- **What NOT to say:** "চাপে আমি ভেঙে পড়ি" বা "আমার চাপই লাগে না।" দুটোই অবিশ্বাস্য।

### Q B16: Boss-এর সঙ্গে conflict হয়েছে? / Conflict with a boss

> 🇧🇩 **সহজ বাংলায়:** Boss-কে খলনায়ক বানালে ওরা ভাববে তুমিই সমস্যা। ওনার সীমাবদ্ধতা বুঝে প্রমাণ দিয়ে সিদ্ধান্তে পৌঁছানোর গল্প বলো।

- **English answer:** "I disagreed with a lead about ____. Their constraint was ____, which I understood once I asked. I brought options with trade-offs, we decided ____, and the relationship stayed good because the decision was documented." (বাংলা মানে: মতভেদ হয়েছিল, ওনার সীমাবদ্ধতা বুঝে বিকল্পসহ প্রস্তাব দিয়েছিলাম, সিদ্ধান্ত লিখে রাখায় সম্পর্কও ঠিক ছিল।)
- **Trap:** বেতন/ego নিয়ে ঝগড়ার গল্প; "আমিই ঠিক ছিলাম" সুর।
- **What NOT to say:** কোনো boss-এর নাম বা কোম্পানির নাম ধরে বদনাম।

### Q B17: Manager-এর সিদ্ধান্ত মানতে না পারলে? / Disagreeing with your manager

> 🇧🇩 **সহজ বাংলায়:** নিয়ম: প্রমাণ দিয়ে মত দাও, সিদ্ধান্ত হলে মন দিয়ে সেটাই করো। শুধু data/security ঝুঁকিতে শান্তভাবে উপরে জানাও।

- **English answer:** "I disagree with evidence, in private, once clearly. Once a decision is made, I commit to it fully. The exception is data-safety or security risk, there I escalate calmly with the risk in writing." (বাংলা মানে: প্রমাণ দিয়ে একবার পরিষ্কার মত দিই, সিদ্ধান্ত হলে পুরোপুরি সেটাই করি। Data/security ঝুঁকিতে ব্যতিক্রম।)
- **Trap:** "Boss যা বলবেন তাই" (মেরুদণ্ড নাই) বা "আমি মানবো না" (ঝামেলা)।
- **What NOT to say:** টিমের সামনে manager-কে ছোট করার গল্প।

### Q B18: Production-এ আপনার ভুলে সমস্যা হয়েছে? / Production mistake

> 🇧🇩 **সহজ বাংলায়:** এই গল্পে তিনটা জিনিস দেখে: লুকিয়েছিলে কিনা, কত দ্রুত সামলালে, পরে কী ব্যবস্থা নিলে। লুকানোই আসল অপরাধ।

- **English answer:** "Yes. I deployed ____ and it broke ____. I rolled back first, communicated what I knew, then found the root cause: ____. Afterwards I added ____, a check/test/alert, so that class of mistake gets caught before production." (বাংলা মানে: হ্যাঁ, আমার deploy-এ সমস্যা হয়েছিল। আগে rollback, তারপর কারণ, তারপর স্থায়ী ব্যবস্থা।)
- **Trap:** "Production-এ আমার ভুল হয়নি কখনো।" Senior-এর মুখে এটা মিথ্যা শোনায়।
- **What NOT to say:** User-এর data ক্ষতির কথা হালকা করে বলা।

### Q B19: উত্তর না জানলে কী করবেন? / Handling "I don't know"

> 🇧🇩 **সহজ বাংলায়:** না জানা লজ্জা না, বানিয়ে বলা লজ্জা। ছাঁচ: সোজা স্বীকার → কাছাকাছি যা জানো → কীভাবে বের করবে। এই ছাঁচটা পুরো interview বাঁচিয়ে দেয়।

- **English answer:** "I don't know that exactly. What I do know is ____. To get the exact answer I'd ____, check the docs / test it with a small case, and I'd verify before using it in production." (বাংলা মানে: ঠিকঠাক জানি না। কাছাকাছি যেটা জানি সেটা ____। সঠিকটা বের করবো এভাবে ____।)
- **Trap:** Bluff, follow-up-এই ধরা পড়বে, আর একটা bluff পুরো CV-কে সন্দেহে ফেলে।
- **What NOT to say:** "এটা তো জানার কথা ছিল" বলে নিজেকে ছোট করা। শান্ত স্বীকারোক্তিই senior সুর।

### Q B20: Bluff ধরার follow-up সামলানো / Bluff-detection follow-ups

> 🇧🇩 **সহজ বাংলায়:** "ঠিক কীভাবে মাপলেন?" "কোন version?" "নিজে লিখেছেন নাকি টিম?", এগুলো ফাঁদ না, যাচাই। যে সংখ্যা/দাবি বলবে, তার দুই স্তর গভীরে যেতে পারতে হবে। না পারলে দাবিটা ছোট করে সত্যি মাত্রায় নামিয়ে আনো।

- **English answer:** "Fair question. That number came from ____, measured by ____. My own part was ____; the team did ____. Where I'm less deep is ____, I'd rather say that plainly." (বাংলা মানে: ঠিক প্রশ্ন করেছেন। সংখ্যাটা এসেছে ____ থেকে, মেপেছি এভাবে। আমার অংশ ____, টিমের অংশ ____।)
- **Trap:** Follow-up-এ নতুন নতুন সংখ্যা বানানো; টিমের কাজ পুরোটা নিজের বলা।
- **What NOT to say:** "বিশ্বাস না হলে কিছু করার নাই।" প্রমাণ দেখানোর প্রস্তাব দাও, তর্ক না।

### Q B21: CV ধরে লাইন বাই লাইন জেরা / CV line-by-line cross-exam

> 🇧🇩 **সহজ বাংলায়:** CV-র প্রতিটা লাইনই একটা প্রতিশ্রুতি। Interview-র আগে নিজে নিজে প্রতিটা লাইনে প্রশ্ন করো: এটা কী, কেন, কীভাবে, ফল কী, আবার করলে কী বদলাবো। যে লাইনের উত্তর নাই, সেই লাইন CV থেকে ছোট করো।

- **English answer:** "Happy to go line by line. That project: the problem was ____, my role was ____, the hardest part was ____, and what I'd do differently now is ____." (বাংলা মানে: লাইন ধরে ধরে যেতে রাজি আছি। ওই project-এ সমস্যা ছিল ____, আমার ভূমিকা ____, কঠিন অংশ ____।)
- **Trap:** CV-তে এমন technology যা শুধু নাম শুনেছো; তারিখ গুলিয়ে ফেলা।
- **What NOT to say:** "ওটা আসলে টিমের কাজ, আমি ছিলাম পাশে", CV-তে নিজের বলে লিখে থাকলে এটা আত্মঘাতী।

### Q B22: Project নিয়ে গভীর জেরা / Project deep probe

> 🇧🇩 **সহজ বাংলায়:** গভীর প্রশ্নের ছাঁচ: সমস্যা → তোমার ভূমিকা → কঠিন সিদ্ধান্ত আর বিকল্প → ফল → আবার করলে কী বদলাবে। Resort Mela এলে সত্যিটা পরিষ্কার: built, not launched।

- **English answer:** "Resort Mela is a multi-tenant SaaS I built end to end, tenant isolation, booking flows, admin. Commercial launch was paused for business reasons outside engineering, so I won't claim users or revenue. What I can defend fully is the architecture and the code." (বাংলা মানে: Resort Mela পুরোটা বানিয়েছি, বাণিজ্যিক launch ব্যবসায়িক কারণে থেমে আছে, user/revenue দাবি করবো না। Architecture আর code পুরোপুরি ব্যাখ্যা করতে পারবো।)
- **Trap:** Launched/sold/payment gateway আছে বলে ফেলা; user সংখ্যা বানানো।
- **What NOT to say:** "Launch হয়নি কারণ টাকা ছিল না" ধরনের আত্মছোট করা ব্যাখ্যা। ব্যবসায়িক সিদ্ধান্ত, ব্যস।

### Q B23: Salary trap-এর নানা রূপ / Salary traps

> 🇧🇩 **সহজ বাংলায়:** রূপগুলো চেনো: "আগের বেতন কত" (anchor), "আমাদের budget কম" (আগে থেকে কমানো), "probation-এর পর বাড়বে" (লিখিত না হলে ফাঁকা), "এত চাইলে তো হবে না" (তুমি নিজে কমাবে এই আশায় চুপ থাকা)। প্রতিটার জবাব: শান্ত, নির্দিষ্ট, লিখিত।

- **English answer:** "I understand budget limits. My range is based on the senior scope of this role. If the full package, confirmation terms, increments, bonuses, works out, I'm flexible on structure, but I need the numbers in writing to decide." (বাংলা মানে: Budget-এর সীমা বুঝি। আমার range এই পদের senior scope অনুযায়ী। পুরো package লিখিত পেলে সিদ্ধান্ত নিতে পারবো।)
- **Trap:** নীরবতা ভাঙতে নিজেই দাম কমিয়ে দেওয়া। চুপ থাকাটাও একটা উত্তর।
- **What NOT to say:** "যা দেবেন তাই নেবো", এরপর যা পাবে তা নিয়ে অভিযোগের জায়গা থাকবে না।

### Q B24: Probation-এ বেতন কম, পরে বাড়বে / Probation salary

> 🇧🇩 **সহজ বাংলায়:** Probation ঠিক আছে, ফাঁকা প্রতিশ্রুতি ঠিক নাই। তিনটা জিনিস লিখিত চাও: probation কত মাস, confirmation-এ বেতন কত, মাপকাঠি কী।

- **English answer:** "I'm comfortable with a probation period. I just need three things in writing: its length, the confirmation salary, and how performance will be judged. Then both sides are clear." (বাংলা মানে: Probation-এ আপত্তি নাই। মেয়াদ, confirmation-এর বেতন, আর মূল্যায়নের মাপকাঠি, এই তিনটা লিখিত চাই।)
- **Trap:** মুখের কথায় কম বেতনে ঢুকে যাওয়া; probation বারবার বাড়ানো মেনে নেওয়া।
- **What NOT to say:** "বিশ্বাস করি, লিখিত লাগবে না।" বিশ্বাস আর লিখিত দুটোই থাকতে পারে।

### Q B25: মুখে increment-এর প্রতিশ্রুতি vs লিখিত / Verbal vs written

> 🇧🇩 **সহজ বাংলায়:** নিয়ম একটাই: যা লেখা নাই, তা হয়নি। ভদ্রভাবে বলো, "তাহলে offer letter-এ লিখে দিলেই তো হয়।" লিখতে অস্বীকার করলেই বুঝবে প্রতিশ্রুতির দাম কত।

- **English answer:** "That sounds good, could we put it in the offer letter? Amount and date. It protects both sides, and then I can sign without hesitation." (বাংলা মানে: ভালো শোনাচ্ছে, offer letter-এ অঙ্ক আর তারিখসহ লিখে দিলে দুই পক্ষই নিশ্চিন্ত, আমিও দ্বিধা ছাড়া সই করতে পারি।)
- **Trap:** মুখের কথায় অন্য সুযোগ ছেড়ে দেওয়া।
- **What NOT to say:** "আপনারা কথা রাখবেন তো?", সন্দেহের সুর না, প্রক্রিয়ার সুরে চাও।

### Q B26: অপমানজনক 15k offer এলে / The dismissive low offer

> 🇧🇩 **সহজ বাংলায়:** Senior পদের জন্য 15k-এর মতো offer এলে সেটা তোমার মূল্য না, ওদের budget বা মনোভাবের প্রকাশ। রাগ না, হাসি না, শান্তভাবে ব্যবধানটা দেখিয়ে দাও, দরজা খোলা রেখে বেরিয়ে এসো।

- **English answer:** "Thank you for the offer. Honestly, that figure is well below the senior scope we discussed, so I can't accept it. If the budget for this level changes, I'd be glad to talk again, the role itself interests me." (বাংলা মানে: Offer-এর জন্য ধন্যবাদ। এই অঙ্কটা আলোচিত senior scope-এর অনেক নিচে, নিতে পারছি না। Budget বদলালে আবার কথা বলতে রাজি আছি।)
- **Trap:** রেগে যাওয়া, অপমান ফিরিয়ে দেওয়া, বা লজ্জায় রাজি হয়ে যাওয়া।
- **What NOT to say:** "15k দিয়ে ঢাকায় চলা যায়?", তর্কে জিতলেও চাকরি পাবে না, মর্যাদাও যাবে।

### Q B27: কখন উঠে চলে আসবে? / When to walk away

> 🇧🇩 **সহজ বাংলায়:** Walk away মানে রাগ করে বেরোনো না, শান্তভাবে না বলা। লক্ষণ: মূল certificate আটকে রাখা, training/security-র নামে টাকা চাওয়া, বেতনের তারিখ নিয়ে ধোঁয়াশা, সবকিছু মুখে মুখে, অপমানজনক আচরণ বারবার।

- **English answer:** "I appreciate the time. Based on the terms as they stand, ____, I don't think this is the right fit for me, so I'll step back. I wish the team well." (বাংলা মানে: সময় দেওয়ার জন্য ধন্যবাদ। বর্তমান শর্ত অনুযায়ী এটা আমার জন্য ঠিক fit না, আমি সরে দাঁড়াচ্ছি।)
- **Trap:** Desperate হয়ে লাল পতাকা উপেক্ষা করা; পরে বেতন আটকে গেলে বেরোনো আরো কঠিন।
- **What NOT to say:** হুমকি বা বদনাম। ছোট শহর, কথা ছড়ায়, মর্যাদা নিয়ে বেরোও।

---

## Part C: Nervous-making situations

> 🇧🇩 **সহজ বাংলায়:** এই অংশটা প্রশ্ন নিয়ে না, পরিস্থিতি নিয়ে: তাড়া, বাধা, নীরবতা, অপমান। এখানে জেতা মানে সব উত্তর জানা না, জেতা মানে নিজের গতি ধরে রাখা।

### Q C1: Rapid-fire প্রশ্নের ঝড় / Rapid fire

> 🇧🇩 **সহজ বাংলায়:** দ্রুত প্রশ্ন মানেই দ্রুত উত্তর দিতে হবে এমন না। প্রতিটা উত্তরের আগে এক নিঃশ্বাস। ছোট উত্তর দাও, লম্বা ব্যাখ্যায় যেয়ো না, ঝড়ের মধ্যে লম্বা উত্তরই ভুল আনে।

- **English answer:** "Short answers, then. ____. ____. That one I don't know exactly, I'd check ____." (বাংলা মানে: ছোট করে বলছি। যেটা জানি না, সেটা পরিষ্কার বলছি।)
- **Trap:** ওদের গতিতে তাল মেলাতে গিয়ে না ভেবে বলা।
- **What NOT to say:** প্রতিটা উত্তরে "মানে আসলে…" দিয়ে শুরু করা।

### Q C2: বারবার কথা কেটে দিলে / Interrupting interviewer

> 🇧🇩 **সহজ বাংলায়:** বাধা পেলে থামো, শোনো, তারপর এক লাইনে আগের কথাটা শেষ করে নতুন প্রশ্নে যাও। গলা চড়ালে তুমিই খারাপ দেখাবে।

- **English answer:** "Of course, to finish that point in one line: ____. Now, on your question: ____." (বাংলা মানে: অবশ্যই, আগের কথাটা এক লাইনে শেষ করি, তারপর আপনার প্রশ্নে আসি।)
- **Trap:** কথা কাটাকাটিতে জড়ানো; বা পুরোপুরি চুপ হয়ে যাওয়া।
- **What NOT to say:** "আমাকে শেষ করতে দিন!", রুক্ষ। উপরের লাইনটাই একই কাজ ভদ্রভাবে করে।

### Q C3: Dismissive / তুচ্ছ করার tone / Dismissive tone

> 🇧🇩 **সহজ বাংলায়:** "এটা তো সবাই পারে" ধরনের কথা শুনলে নিজেকে প্রমাণের তাড়ায় বড় দাবি কোরো না। শান্ত গলায় নির্দিষ্ট প্রমাণ দাও। Tone ওদের, তথ্য তোমার।

- **English answer:** "That's fair to test. Here's a concrete example from my work: ____. I'm happy to go deeper on any part of it." (বাংলা মানে: যাচাই করাটা ঠিকই আছে। আমার কাজের নির্দিষ্ট উদাহরণ দিচ্ছি, যেকোনো অংশে গভীরে যেতে রাজি।)
- **Trap:** অপমানে বড় বড় দাবি করা, যা follow-up-এ টিকবে না।
- **What NOT to say:** "আপনি আমাকে ছোট করছেন।" অনুভূতি সত্যি হলেও এই বাক্য ঘরকে তোমার বিপক্ষে নেয়।

### Q C4: উত্তরের পর লম্বা নীরবতা / The silence after your answer

> 🇧🇩 **সহজ বাংলায়:** নীরবতা একটা কৌশল: তুমি অস্বস্তিতে আরো বলবে, আর বলতে গিয়ে নিজের দাম/উত্তর নষ্ট করবে। উত্তর শেষ হলে থামো। নীরবতা ভাঙা তোমার কাজ না।

- **English answer:** (Say nothing. If it stretches:) "Would you like me to go deeper on that, or move to the next area?" (বাংলা মানে: চুপ থাকো। বেশি লম্বা হলে জিজ্ঞেস করো গভীরে যাবো নাকি পরের বিষয়ে।)
- **Trap:** নীরবতা ভরতে গিয়ে salary কমানো, উত্তর বদলে ফেলা, অপ্রয়োজনীয় স্বীকারোক্তি।
- **What NOT to say:** "মানে… আসলে আমি বলতে চাইছিলাম…", নিজের ঠিক উত্তর নিজে নষ্ট করা।

### Q C5: Panel interview — সবাই একসঙ্গে / Panel interview

> 🇧🇩 **সহজ বাংলায়:** যে প্রশ্ন করছে তার দিকে তাকিয়ে উত্তর শুরু করো, মাঝে মাঝে বাকিদের দিকেও তাকাও। একজনের প্রশ্নের উত্তর অন্যজন কেটে দিলে দুটোই ছোট করে সামলাও।

- **English answer:** "Good question, short answer: ____. And to connect to what you asked earlier: ____." (বাংলা মানে: ছোট উত্তর ____। আর আগের প্রশ্নের সঙ্গে যোগ করলে ____।)
- **Trap:** শুধু সবচেয়ে senior লোকটার দিকেই তাকিয়ে থাকা; বাকিদের উপেক্ষা।
- **What NOT to say:** কারো প্রশ্নকে "এটা তো আগেই বললাম" বলে উড়িয়ে দেওয়া।

### Q C6: হঠাৎ English-এ switch / Sudden English switch

> 🇧🇩 **সহজ বাংলায়:** Bangla-তে চলছিল, হঠাৎ English, এটা ভাষা পরীক্ষা। নিখুঁত grammar লাগবে না, পরিষ্কার ছোট বাক্য লাগবে। আটকে গেলে ধীরে বলো, শব্দ খুঁজতে থামা ঠিক আছে।

- **English answer:** "Sure, let's continue in English. To answer your question: ____. If I need a moment to find the right word, I'll take it, I'd rather be precise." (বাংলা মানে: ঠিক আছে, English-এই চলুক। সঠিক শব্দ খুঁজতে এক মুহূর্ত নিলে নেবো, নির্ভুল বলতে চাই।)
- **Trap:** লম্বা জটিল বাক্য বানাতে গিয়ে হারিয়ে যাওয়া।
- **What NOT to say:** "আমার English ভালো না" দিয়ে শুরু করা। ছোট বাক্যে প্রমাণ করো উল্টোটা।

### Q C7: Whiteboard, IDE নাই / Whiteboard without IDE

> 🇧🇩 **সহজ বাংলায়:** Whiteboard-এ নিখুঁত code চায় না, চায় ভাবনা। আগে মুখে পরিকল্পনা, তারপর pseudocode, তারপর edge case। Syntax ভুল হলে নিজেই ধরিয়ে দাও।

- **English answer:** "Let me outline first: input ____, approach ____, edge cases ____. I'll write pseudocode, then refine. Time complexity should be ____ because ____." (বাংলা মানে: আগে পরিকল্পনা বলি, তারপর pseudocode, তারপর edge case আর complexity।)
- **Trap:** চুপচাপ লিখতে শুরু করা; আটকে গেলে মুছে আবার শুরু করা বারবার।
- **What NOT to say:** "IDE থাকলে পারতাম।" পরিকল্পনা শোনালেই অর্ধেক নম্বর।

### Q C8: Written MCQ / coding gate / Written test gate

> 🇧🇩 **সহজ বাংলায়:** লিখিত পরীক্ষা অনেক জায়গায় প্রথম দরজা। কৌশল: সহজগুলো আগে, আটকে গেলে চিহ্ন দিয়ে এগিয়ে যাও, শেষে ফিরে আসো। একটা প্রশ্নে পুরো সময় খেয়ো না।

- **English answer:** (In the room, if asked how it went:) "I prioritised completing the paper over perfecting one question, the ones I marked, I came back to with the remaining time." (বাংলা মানে: একটা প্রশ্ন নিখুঁত করার চেয়ে পুরো খাতা শেষ করাকে আগে রেখেছি।)
- **Trap:** প্রথম কঠিন প্রশ্নেই আটকে থাকা; না জানা MCQ-তে আন্দাজ না করে ফাঁকা রাখা (negative marking না থাকলে)।
- **What NOT to say:** পরীক্ষা খারাপ হলে প্রশ্নকর্তাকে দোষ দেওয়া।


### Q C9: Take-home task — "AI দিয়ে করেছেন?" সন্দেহ / Take-home AI suspicion

> 🇧🇩 **সহজ বাংলায়:** সন্দেহের জবাব রাগ না, walkthrough: কেন এই structure, কোথায় আটকেছিলে, কী বদলালে কী হবে। নিজের code নিজে ব্যাখ্যা করতে পারলেই সন্দেহ শেষ।

- **English answer:** "Let me walk you through it. I chose ____ because ____. The part I iterated on most was ____. If you want, change a requirement now and I'll modify it live." (বাংলা মানে: পুরোটা হেঁটে দেখাই, কেন এই সিদ্ধান্ত, কোথায় সবচেয়ে বেশি ঘষামাজা করেছি। চাইলে এখনই requirement বদলে live বদলে দেখাই।)
- **Trap:** "আমি AI ব্যবহারই করি না" মিথ্যা দাবি, ধরা পড়লে সব শেষ।
- **What NOT to say:** "সবাই তো AI দিয়ে করে।" নিজের কাজের দায়িত্ব নিজের মুখে নাও।

### Q C10: AI tools ব্যবহার করেন কেন? / Why do you use AI tools?

> 🇧🇩 **সহজ বাংলায়:** সৎ উত্তর: গতি আর খসড়ার জন্য, সিদ্ধান্ত আর যাচাই নিজের। কোন কাজে ব্যবহার করো আর কোথায় করো না, এই সীমাটা বলতে পারলেই senior শোনায়।

- **English answer:** "I use AI tools the way I use docs and search, for drafts, boilerplate, and exploring options. Architecture decisions, security-sensitive code, and final verification are mine. Nothing ships that I can't explain line by line." (বাংলা মানে: খসড়া আর বিকল্প খুঁজতে AI ব্যবহার করি। সিদ্ধান্ত, security-র code, আর শেষ যাচাই আমার নিজের।)
- **Trap:** AI নিয়ে অতিরিক্ত উচ্ছ্বাস বা পুরোপুরি অস্বীকার, দুটোই সন্দেহজনক।
- **What NOT to say:** "AI থাকলে আর শেখার দরকার নাই।"

### Q C11: AI কি আপনাকে replace করে দেবে? / Will AI replace you?

> 🇧🇩 **সহজ বাংলায়:** ভয় পাওয়ারও দরকার নাই, উড়িয়ে দেওয়ারও না। বলো কোন অংশ বদলাচ্ছে (খসড়া code) আর কোন অংশের মূল্য বাড়ছে (সমস্যা বোঝা, সিদ্ধান্ত, দায়িত্ব)।

- **English answer:** "AI is replacing typing, not judgment. The valuable parts, understanding the business problem, choosing trade-offs, owning production when it breaks, those need a person who is accountable. I use the tools and keep the accountability." (বাংলা মানে: AI টাইপিং বদলাচ্ছে, বিচারবুদ্ধি না। সমস্যা বোঝা, সিদ্ধান্ত, দায়িত্ব, এগুলো মানুষেরই থাকে।)
- **Trap:** "AI কিছুই পারবে না" অহংকার; বা "হ্যাঁ, আমরা শেষ" হতাশা।
- **What NOT to say:** Interviewer-এর কোম্পানির AI পরিকল্পনা নিয়ে ঠাট্টা।

### Q C12: প্রমাণ করুন code-টা আপনার নিজের / Prove this code is yours

> 🇧🇩 **সহজ বাংলায়:** প্রমাণ মানে তর্ক না, প্রদর্শন: repo খুলে commit history, সিদ্ধান্তের কারণ, live ছোট বদল। আমন্ত্রণ জানাও যাচাই করতে, আত্মবিশ্বাস এভাবেই দেখাতে হয়।

- **English answer:** "Please verify, here's the repository and commit history. Pick any file and I'll explain why it's written that way, and what I'd change now. I can also make a small change live if that helps." (বাংলা মানে: যাচাই করুন, repo আর commit history এখানে। যেকোনো file ধরুন, কেন এভাবে লেখা ব্যাখ্যা করবো।)
- **Trap:** প্রমাণ চাওয়ায় অপমানিত হওয়া; repo দেখাতে অস্বীকার করা।
- **What NOT to say:** "আমার কথা বিশ্বাস করতে হবে।" বিশ্বাস চাওয়া হয় না, দেখানো হয়।

### Q C13: অপমানজনক মুহূর্ত থেকে ঘুরে দাঁড়ানো / Humiliation recovery

> 🇧🇩 **সহজ বাংলায়:** কেউ হেসে উড়িয়ে দিলে, ভুল ধরে ঠাট্টা করলে, প্রথম তিন সেকেন্ডই সব। নিঃশ্বাস নাও, ভুলটা সত্যি হলে স্বীকার করো, ঠিকটা বলো, এগিয়ে যাও। মর্যাদা মানে ভুল না করা না, ভুলের পরেও স্থির থাকা।

- **English answer:** "You're right, I misstated that. The correct version is ____. Thanks for catching it, shall we continue with ____?" (বাংলা মানে: ঠিক ধরেছেন, আমি ভুল বলেছিলাম। সঠিকটা হলো ____। ধন্যবাদ, পরেরটায় যাই?)
- **Trap:** ভুল ঢাকতে আরো ভুল বলা; হাসির জবাবে রাগ; বাকি interview জুড়ে নিজেকে গুটিয়ে ফেলা।
- **What NOT to say:** নিজেকে নিয়ে ঠাট্টা করে ঘর হাসানো। ওরা হাসবে, কিন্তু hire করবে না।

---

## Part D: Dhaka-specific rounds

> 🇧🇩 **সহজ বাংলায়:** ঢাকার অনেক কোম্পানিতে কাজের ধরন নির্দিষ্ট: ERP, client-এর চাপ, কালকেই deadline, পুরনো code। এই বাস্তবতা জানো বোঝালে তুমি "বাইরের লোক" না, "কাজের লোক" শোনাবে।

### Q D1: ERP নিয়ে প্রশ্ন / ERP questions

> 🇧🇩 **সহজ বাংলায়:** ERP মানে ব্যবসার মূল কাজগুলো এক system-এ: হিসাব, inventory, HR, বিক্রি। গভীর ERP অভিজ্ঞতা না থাকলে বানিয়ো না, বরং বলো কোন অংশগুলো তোমার জানা জগতের (data model, role/permission, report, audit trail) সঙ্গে মেলে।

- **English answer:** "I haven't built a full ERP, and I won't pretend otherwise. What I have built maps closely: multi-tenant data isolation, role-based permissions, transactional workflows, and reporting. The domain rules I'd learn from your team; the engineering patterns I already own." (বাংলা মানে: পুরো ERP বানাইনি, ভান করবো না। কিন্তু tenant isolation, permission, transaction, report, এগুলো আমার জানা কাজ।)
- **Trap:** ERP অভিজ্ঞতা বানানো; accounting-এর শব্দ মুখস্থ বলে ধরা পড়া।
- **What NOT to say:** "ERP তো সহজ, CRUD-ই তো।" যারা ERP বানায় তারা এই বাক্য মনে রাখে।

### Q D2: Client-এর চাপ সামলাবেন কীভাবে? / Client pressure

> 🇧🇩 **সহজ বাংলায়:** Client চাপ দিলে দুটো ভুল হয়: সব হ্যাঁ বলা, আর client-কে শত্রু ভাবা। মাঝের পথ: চাহিদাটা লিখে নাও, বিকল্প আর সময়ের হিসাব দাও, সিদ্ধান্তটা ওদের নিতে দাও।

- **English answer:** "I separate the person from the request. I write down what's being asked, show options with time and risk for each, and let the client choose with eyes open. Most pressure drops once trade-offs are visible." (বাংলা মানে: মানুষ আর চাহিদা আলাদা করি। বিকল্প, সময়, ঝুঁকি লিখে দেখাই, সিদ্ধান্ত client-এর।)
- **Trap:** Client-এর বদনাম; "client কিছু বোঝে না" সুর।
- **What NOT to say:** "আমি client-এর সঙ্গে কথা বলি না, শুধু code লিখি।" Senior পদের জন্য এটা ঘাটতি।

### Q D3: "কালকেই deadline" — পারবেন? / Deadline is tomorrow

> 🇧🇩 **সহজ বাংলায়:** সঙ্গে সঙ্গে হ্যাঁ বললে মিথ্যা, না বললে বাদ। কাজটা ভাঙো: কাল কী দেওয়া যায় (মূল অংশ), কী পরে যাবে, ঝুঁকি কোথায়। এই হিসাবটাই senior উত্তর।

- **English answer:** "Let me split it honestly. By tomorrow I can ship ____, the core flow, tested. ____ would follow in ____ days. What I won't do is silently cut payment or data safety to hit the date." (বাংলা মানে: সৎভাবে ভাগ করি, কাল মূল অংশটা পরীক্ষাসহ দেওয়া যাবে, বাকিটা ____ দিনে। Payment/data-র নিরাপত্তা লুকিয়ে কাটবো না।)
- **Trap:** পুরোটা কাল দেওয়ার প্রতিশ্রুতি; বা হিসাব না করে না বলা।
- **What NOT to say:** "সারারাত জাগলেই হয়ে যাবে", একবারের জন্য ঠিক, পদ্ধতি হিসেবে ভুল।

### Q D4: Legacy code, কোনো documentation নাই / Legacy code, no docs

> 🇧🇩 **সহজ বাংলায়:** ঢাকার অর্ধেক চাকরিই পুরনো code সামলানো। পদ্ধতি বলো: আগে চালিয়ে দেখা, test দিয়ে আচরণ আটকানো, ছোট ছোট বদল, যা শিখলে লিখে রাখা।

- **English answer:** "My approach: get it running, trace the main flows, add tests around behaviour before changing it, then small verified changes. And I document as I learn, so the next person isn't in the same position." (বাংলা মানে: আগে চালাই, মূল flow বুঝি, বদলের আগে test দিয়ে আচরণ আটকাই, তারপর ছোট ছোট যাচাই করা বদল।)
- **Trap:** "সব ফেলে নতুন করে লিখবো", ব্যবসা চলমান system ফেলতে পারে না।
- **What NOT to say:** আগের developer-দের গালি। ওই code-ই কোম্পানির সম্পদ।

### Q D5: Non-technical boss-কে বোঝাবেন কীভাবে? / Non-technical boss

> 🇧🇩 **সহজ বাংলায়:** Jargon দিয়ে বোঝানো মানে না বোঝানো। ব্যবসার ভাষায় বলো: সময়, টাকা, ঝুঁকি, customer-এর উপর প্রভাব। উদাহরণ দাও, উপমা দাও।

- **English answer:** "I translate into business terms: what it costs, how long it takes, what risk it removes. Instead of 'we need to refactor the auth module', I'd say 'login will keep breaking for customers until we fix its foundation, two weeks now, or repeated outages later.'" (বাংলা মানে: ব্যবসার ভাষায় বলি, খরচ, সময়, ঝুঁকি। Technical শব্দে না।)
- **Trap:** Boss-কে ছোট করে কথা বলা; বা শুধু technical শব্দে ডুবিয়ে দেওয়া।
- **What NOT to say:** "উনি তো technical বোঝেন না", এই সুর ঘরে পৌঁছাবেই।

### Q D6: HR-এর 35k anchor trap / The HR salary anchor

> 🇧🇩 **সহজ বাংলায়:** Form-এ বা আগের কথায় একটা কম সংখ্যা (যেমন 35k) থাকলে HR সেটাই ধরে টানবে: "আপনি তো 35k লিখেছিলেন।" ওই সংখ্যাটা ছিল form পূরণের জন্য, চূড়ান্ত প্রত্যাশা না, শান্তভাবে সেটা পরিষ্কার করো, তারপর পদের scope দিয়ে হিসাব করো।

- **English answer:** "That figure was what I put on the application form before knowing the role's scope. Now that we've discussed senior responsibilities, ____, my expectation is the range I mentioned: ____ to ____. I'm glad to look at the full package together." (বাংলা মানে: ওই সংখ্যাটা পদের scope জানার আগে form-এ লিখেছিলাম। এখন senior দায়িত্ব জেনে আমার প্রত্যাশা এই range।)
- **Trap:** লজ্জায় 35k-তেই আটকে যাওয়া; বা রেগে "ওটা এমনি লিখেছিলাম" বলা।
- **What NOT to say:** "35k পেলেই join করবো", মুখে বললেই সেটা চুক্তি হয়ে যায়।

### Q D7: CEO/HR culture + background round / CEO/HR final round

> 🇧🇩 **সহজ বাংলায়:** শেষ round-এ code না, মানুষ দেখে: থাকবে কিনা, টিমে মিশবে কিনা, পরিবার/পটভূমি স্থির কিনা। এখানে ছোট, উষ্ণ, নির্দিষ্ট উত্তর জেতে। কোম্পানি নিয়ে একটা আসল প্রশ্ন তৈরি রাখো।

- **English answer:** "What I'm looking for is simple: a team and product I can stay with and grow. From what I've seen here, ____, this looks like that place. One thing I'd like to understand better is ____." (বাংলা মানে: আমি খুঁজছি এমন টিম আর product যেখানে থাকতে আর বাড়তে পারি। একটা বিষয় আরো বুঝতে চাই: ____।)
- **Trap:** শেষ round-কে হালকা ভাবা; salary নিয়ে নতুন দাবি তোলা (আগে মিটিয়ে থাকলে)।
- **What NOT to say:** "কোনো প্রশ্ন নাই।" আগ্রহহীন শোনায়।

---

## Part E1: Deep — কেন প্রতি বছর job change?

> 🇧🇩 **সহজ বাংলায়:** এই প্রশ্নটা তোমার interview-র কেন্দ্র। ওদের ভয় একটাই: "আমাদের এখানেও এক বছর পর চলে যাবে।" জবাবের কাঠামো: (১) কাজের ধরনটাই ছিল contract/project-ভিত্তিক, (২) প্রতিটা শেষ হওয়ার কারণ পরিষ্কার, (৩) এখন তুমি উল্টো ধরনের কাজ খুঁজছো, (৪) থাকার প্রমাণ/সংকেত। কারো বদনাম না, নিজের জন্য কান্না না।

### 30-second version

- **English answer:** "Most of my engagements were contract and remote project work with fixed scopes, Netherlands-based in 2022–23, India-based from 2023 to November 2024, then independent product and freelance work. When the project ended, the engagement ended; that was the shape of the work, not restlessness. I'm now deliberately looking for the opposite: one team, one product, long-term. That's why I'm here." (বাংলা মানে: বেশিরভাগ কাজই নির্দিষ্ট মেয়াদের contract/project ছিল, project শেষ তো engagement শেষ। এখন উল্টোটা খুঁজছি: এক টিম, এক product, long-term।)

### 2-minute version

- **English answer:** "Let me walk the timeline so it doesn't look random. In 2022–23 I worked remotely on a Netherlands-based contract, fixed scope, delivered, concluded. From 2023 to November 2024, an India-based remote engagement, again project-shaped. After that I worked independently: freelance builds and my own product work, including a multi-tenant SaaS I built end to end, built, not commercially launched, for business reasons outside engineering. Each step taught me something different: remote collaboration across time zones, then full ownership alone. What it didn't give me is a team and a product to grow with over years. That's the gap I'm choosing to close now, and it's why I'm applying selectively to senior team roles instead of taking the next contract." (বাংলা মানে: Timeline-টা হেঁটে দেখাই যাতে এলোমেলো না লাগে। প্রতিটা ধাপে আলাদা শেখা হয়েছে, কিন্তু টিম আর long-term product পাইনি, এখন সেটাই বেছে নিচ্ছি।)

### Hostile follow-up chain

> 🇧🇩 **সহজ বাংলায়:** Hostile follow-up মানে ওরা তোমার গল্পে ফাঁক খুঁজছে। প্রতিটা জবাবে একই তিন জিনিস: তথ্য, দায়, সামনের দিকে তাকানো। গলা একই রাখো, গল্প বদলিয়ো না, গল্প বদলালেই সন্দেহ।

- **Q: "তাহলে আমাদের এখানেও এক বছর পর যাবেন?"**
  - **English answer:** "That's exactly what I'm trying to change. Contract work ends by design; a team role is what I'm choosing now. Judge me on this: I'm applying selectively, I ask about the product roadmap, and I want written terms, those are the actions of someone planning to stay." (বাংলা মানে: ঠিক এটাই বদলাতে চাই। বেছে বেছে আবেদন, product নিয়ে প্রশ্ন, লিখিত শর্ত চাওয়া, এগুলো থাকার পরিকল্পনারই লক্ষণ।)
- **Q: "Contract শেষ, নাকি ওরা রাখেনি?"**
  - **English answer:** "The engagements were fixed-scope from the start, and they concluded when the scope was delivered. I won't dress it up beyond that, and I'm happy to describe exactly what I delivered in each." (বাংলা মানে: শুরু থেকেই নির্দিষ্ট scope ছিল, delivery শেষে engagement শেষ। প্রতিটায় কী deliver করেছি বলতে পারবো।)
- **Q: "এত জায়গায় কাজ করে গভীরতা এসেছে তো?"**
  - **English answer:** "Breadth came from variety; depth came from owning whole systems, schema, API, frontend, deployment, production issues. Pick any project and I'll go two levels deep: decisions, trade-offs, failures." (বাংলা মানে: বৈচিত্র্যে breadth, পুরো system-এর দায়িত্বে depth। যেকোনো project-এ দুই স্তর গভীরে যেতে পারবো।)
- **Q: "বেতন বেশি পেলেই তো আবার যাবেন?"**
  - **English answer:** "Salary matters, and I'd rather be honest about that. But I'm optimising for stability and growth now, a fair senior package here beats chasing small jumps every year. That's a lesson the contract years taught me." (বাংলা মানে: বেতন গুরুত্বপূর্ণ, সৎভাবে বলছি। কিন্তু এখন স্থিরতা আর growth-ই আগে, contract-এর বছরগুলো এটা শিখিয়েছে।)
- **Q: "আগের জায়গাগুলোর কারো সঙ্গে সমস্যা হয়েছিল?"**
  - **English answer:** "No. I left each engagement with the work delivered and relationships intact. I don't speak badly of past teams, I'd rather talk about what I built there." (বাংলা মানে: না। প্রতিটা জায়গা থেকে কাজ শেষ করে, সম্পর্ক ঠিক রেখে এসেছি।)

- **Trap:** প্রতিটা job-এর জন্য আলাদা নাটকীয় কারণ; আগের কোম্পানির বদনাম; "growth ছিল না" সব জায়গায়।
- **What NOT to say:** "আমি আসলে কোথাও বেশিদিন থাকতে পারি না" / "ভালো offer পেলেই যাবো।" আর কখনোই বর্তমান চাকরি আছে বলে ভান কোরো না যেখানে নেই।

**Commitment signals (থাকার সংকেত), কথায় না, আচরণে দেখাও:**

- কোম্পানির product/roadmap নিয়ে নির্দিষ্ট প্রশ্ন করা।
- লিখিত শর্ত চাওয়া (যে থাকতে চায়, সে শর্ত পরিষ্কার চায়)।
- Probation-এ রাজি হওয়া, মাপকাঠিসহ।
- Joining date নির্দিষ্ট বলা আর রাখা।
- "আমি বেছে বেছে আবেদন করেছি", সত্যি হলে এটা শক্তিশালী বাক্য।

---

## Part E2: Deep — education gap / certificate

> 🇧🇩 **সহজ বাংলায়:** এই অংশে কোনো নির্দিষ্ট তথ্য ধরে নেওয়া হয়নি, `____` জায়গাগুলো নিজের আসল তথ্য দিয়ে পূরণ করো। মূল নীতি: যা সত্যি তাই বলো, মর্যাদা নিয়ে বলো, আর প্রমাণটা কাজের দিকে নিয়ে যাও। ভুয়া degree/certificate কখনোই না, একটা মিথ্যা পুরো ক্যারিয়ার শেষ করে দিতে পারে, যাচাইয়ে ধরা পড়লে চাকরি যাওয়া তো আছেই।

### 30-second version

- **English answer:** "My path into engineering was not the standard degree route, ____ [your real fact, one line]. What I have instead is 5+ years of building production systems, and that work is verifiable: code, demos, and systems I can walk you through in depth. I'd rather be judged on that evidence." (বাংলা মানে: আমার পথটা প্রচলিত degree-র পথ ছিল না, ____। বদলে আছে ৫+ বছরের production কাজ, যা যাচাই করা যায়। সেই প্রমাণ দিয়েই বিচার করুন।)

### 2-minute version

- **English answer:** "Let me be straightforward. ____ [what actually happened with your studies, in two or three factual sentences, no drama, no excuses]. After that, I taught myself the way working engineers actually learn: building real things, breaking them, fixing them, and eventually delivering for clients and remote teams in the Netherlands and India. The evidence is in the work: end-to-end systems, a real-time AI voice product, a multi-tenant SaaS I built fully, not launched commercially, and I say that plainly. If a certificate is a hard requirement for this role, I understand, and I'd rather know now. If the requirement is senior engineering ability, I'm confident I can demonstrate it." (বাংলা মানে: সোজাসুজি বলি, ____। তারপর নিজে শিখেছি আসল জিনিস বানিয়ে, client আর remote টিমের জন্য deliver করে। Certificate বাধ্যতামূলক হলে এখনই জানতে চাই; দক্ষতাই মাপকাঠি হলে প্রমাণ দিতে পারবো।)

### Hostile follow-up chain

- **Q: "Certificate ছাড়া senior কীভাবে?"**
  - **English answer:** "Senior is a level of responsibility, not a document. I own systems end to end, make architecture decisions, and answer for production. Test that directly, give me a hard problem from your stack and watch how I work." (বাংলা মানে: Senior মানে দায়িত্বের মাত্রা, কাগজ না। সরাসরি পরীক্ষা করুন, কঠিন সমস্যা দিন, কাজ দেখুন।)
- **Q: "আমাদের HR তো certificate চাইবেই।"**
  - **English answer:** "I understand if it's a firm policy. What I can provide is ____ [whatever real documents you do have] plus verifiable work history. If there's flexibility for experienced hires, my work is the case I'd make." (বাংলা মানে: নিয়ম কঠোর হলে বুঝি। আমার কাছে যা আসল document আছে তা দিতে পারবো, সঙ্গে যাচাইযোগ্য কাজের ইতিহাস।)
- **Q: "পড়াশোনা শেষ করেননি কেন? মাঝপথে ছাড়বেন না তো?"**
  - **English answer:** "____ [your honest one-line reason]. What the last five years show is the opposite pattern in work: engagements delivered, systems finished. Judge the recent record." (বাংলা মানে: ____। গত পাঁচ বছরের কাজের record উল্টোটাই দেখায়, কাজ শেষ করে দেওয়ার record।)
- **Q: "বয়স অনুযায়ী অভিজ্ঞতা মিলছে না কেন?"**
  - **English answer:** "My timeline is ____. The years are accounted for, study, self-learning, then contract and independent work. I'm happy to walk through it year by year." (বাংলা মানে: আমার timeline ____। বছরগুলোর হিসাব আছে, বছর ধরে ধরে দেখাতে পারবো।)
- **Q: "তাহলে বেতনও তো কম হওয়া উচিত?"**
  - **English answer:** "I'd ask to be priced on the role and the work, the same as any senior hire. If my output is senior-level, the package should match the output, that's fair for both sides." (বাংলা মানে: পদ আর কাজের মূল্য দিয়েই হিসাব করুন। Output senior মাত্রার হলে package-ও তাই হওয়া উচিত।)

- **Trap:** শিক্ষা নিয়ে লজ্জা/আত্মছোট করা সুর; অতিরিক্ত ব্যাখ্যা; degree আছে এমন ভাব করা।
- **What NOT to say:** কখনোই ভুয়া degree, ভুয়া certificate, বা অন্যের document। "Certificate জোগাড় করে দেবো", এই বাক্যটাও না। যাচাই (verification) এলে আসল document যা আছে তাই দাও, না থাকলে পরিষ্কার বলো।

**Certificate verification সামলানো:**

- যা আছে, তার scan/কপি আগে থেকে গুছিয়ে রাখো।
- যা নাই, তা নাই, interview-তেই বলে দিলে পরে "লুকিয়েছে" অভিযোগ আসে না।
- কাজের প্রমাণের ফোল্ডার রাখো: repo link, demo link, আগের engagement-এর প্রমাণ (যা শেয়ার করা যায়)।
- HR policy কঠোর হলে সেটা তোমার ব্যর্থতা না; পরের দরজায় যাও মাথা উঁচু করে।


## Part F: Credibility — "5 years-এ এত কাজ কেমনে?"

> 🇧🇩 **সহজ বাংলায়:** "৫ বছরে এত কাজ কেমনে করছেন? কেমনে সম্ভব?", এই প্রশ্নে অনেকে রেগে যায় বা আরো বড় দাবি করে। দুটোই ভুল। সঠিক জবাব: timeline ভেঙে দেখাও, কোনটা চাকরি কোনটা পাশের কাজ আলাদা করো, AI-এর ভূমিকা সৎভাবে বলো, আর যাচাইয়ের আমন্ত্রণ দাও। সন্দেহের ওষুধ প্রমাণ, তর্ক না।

### Q F1: "5 years-এ এতগুলো project কেমনে করলেন?"

- **English answer:** "Fair question, let me break it down by year instead of asking you to trust the total. Some of it was contract work, some freelance, some my own product builds in parallel. Each piece is smaller than the list makes it sound, and I can show the code or demo for the main ones." (বাংলা মানে: ঠিক প্রশ্ন। মোট সংখ্যা বিশ্বাস করতে না বলে বছর ধরে ভেঙে দেখাই। কিছু contract, কিছু freelance, কিছু নিজের product, পাশাপাশি চলেছে।)
- **Trap:** তালিকা আরো লম্বা করা; প্রতিটা project-কে বিশাল বানানো।
- **What NOT to say:** "আমি অনেক fast কাজ করি", দাবি দিয়ে সন্দেহ যায় না, হিসাব দিয়ে যায়।

### Timeline breakdown (নিজের আসল তথ্য দিয়ে পূরণ করো)

| বছর | মূল কাজ | পাশাপাশি | প্রমাণ যা দেখাতে পারো |
|---|---|---|---|
| 2021 | ____ | ____ | ____ |
| 2022–23 | Netherlands-based remote contract | ____ | ____ |
| 2023–Nov 2024 | India-based remote engagement | ____ | ____ |
| 2025 | Independent / freelance + product builds | Resort Mela (built, not launched) | Repo / demo ____ |
| 2026 | Independent senior engineer, AI/LLM systems | ____ | Live link ____ |

> 🇧🇩 **সহজ বাংলায়:** এই টেবিলটা interview-র আগে নিজে পূরণ করে মুখস্থ রাখো। বছর ধরে হিসাব দিতে পারলেই "কেমনে সম্ভব" প্রশ্নটা মরে যায়। যেখানে তথ্য নাই, সেখানে ফাঁকা রাখো, বানিয়ো না।

### Q F2: "চাকরির পাশাপাশি এত কিছু? সময় পেলেন কই?"

- **English answer:** "They weren't all at once, and they weren't all the same size. Contract work was the main thread; my own builds filled gaps between engagements and evenings when I chose to invest in them. Some were small. The list looks bigger than any single year felt." (বাংলা মানে: সব একসঙ্গে হয়নি, সব এক মাপেরও না। Contract ছিল মূল সুতো, নিজের build গুলো ফাঁকে ফাঁকে।)
- **Trap:** "ঘুমাই না, ১৮ ঘণ্টা কাজ করি" বীরত্ব, ওরা শুনবে burnout ঝুঁকি।
- **What NOT to say:** অফিসের সময়ে পাশের কাজ করার ইঙ্গিত।

### Q F3: "AI দিয়ে বানিয়েছেন নিশ্চয়ই?" (গতির সৎ ব্যাখ্যা)

- **English answer:** "AI tools are part of my speed, and I'll say that plainly, drafts, boilerplate, exploring options. What they don't do is decide architecture, own security, or answer for production. The judgment and the accountability are mine, and I can defend any part of the code you pick." (বাংলা মানে: AI আমার গতির অংশ, সৎভাবে বলছি। কিন্তু architecture-এর সিদ্ধান্ত, security, production-এর দায় আমারই।)
- **Trap:** AI ব্যবহার পুরোপুরি অস্বীকার; বা কৃতিত্ব পুরোটা AI-কে দিয়ে নিজেকে ছোট করা।
- **What NOT to say:** "AI ছাড়া আমি কিছুই পারি না" বা "AI আমি ছুঁই না।" দুটোই মিথ্যা শোনায়।

### Q F4: "প্রমাণ কী? সবই তো মুখের কথা।"

- **English answer:** "Please verify. My GitHub is ____, live work is at ____, and I can demo ____ right now. Pick the claim you doubt most and let's go into it, code, decisions, what failed. I'd rather be checked than believed." (বাংলা মানে: যাচাই করুন। GitHub ____, live কাজ ____। সবচেয়ে সন্দেহের দাবিটা ধরুন, code ধরে ঢুকি। বিশ্বাসের চেয়ে যাচাই ভালো।)
- **Trap:** প্রমাণ চাওয়ায় অপমানিত ভাব; link দিতে গড়িমসি।
- **What NOT to say:** Client-এর গোপন code দেখানোর প্রতিশ্রুতি। যা শেয়ার করা যায়, শুধু তাই।

### Q F5: দাবি ছোট করে সত্যি মাত্রায় আনা / Shrink claims to defensible core

> 🇧🇩 **সহজ বাংলায়:** বড় দাবি টিকিয়ে রাখার চেয়ে ছোট সত্যি দাবি শক্তিশালী। "পুরো platform বানিয়েছি" না বলে "backend আর admin বানিয়েছি, frontend-এ আরেকজন ছিল", এই সততাই বিশ্বাস আনে। Interview-র আগে CV-র প্রতিটা দাবি নিজেকে জিজ্ঞেস করো: দুই স্তর গভীরে যেতে পারবো তো? না পারলে দাবিটা ছোট করো।

- **English answer:** "Let me be precise about my part: I owned ____. ____ was done by ____. I'd rather give you the exact boundary than a bigger story." (বাংলা মানে: আমার অংশটা নির্দিষ্ট করে বলি, ____ আমার, ____ অন্যের। বড় গল্পের চেয়ে সঠিক সীমানা ভালো।)
- **Trap:** টিমের কাজ নিজের বলা; user/revenue/সংখ্যা বানানো।
- **What NOT to say:** "মোটামুটি সবই আমার করা।" "মোটামুটি" শব্দটাই সন্দেহ ডাকে।

### Kahini / story probing framework (যেকোনো গল্প জেরা হলে)

> 🇧🇩 **সহজ বাংলায়:** Interviewer যখন যেকোনো গল্প ধরে জেরা করে, "তারপর কী হলো?" "কেন ওই সিদ্ধান্ত?" "আপনার অংশ কোনটা?", তখন এই পাঁচ ধাপে উত্তর দাও। গল্প যাই হোক, ছাঁচ একই।

1. **পরিস্থিতি (২ বাক্য):** কোথায়, কী সমস্যা। লম্বা পটভূমি না।
2. **তোমার দায়িত্ব:** "আমার অংশ ছিল ____।" টিমের অংশ আলাদা করে বলো।
3. **সিদ্ধান্ত আর বিকল্প:** "____ বেছে নিয়েছিলাম, কারণ ____। বিকল্প ছিল ____।"
4. **ফল:** যা সত্যি তাই। সংখ্যা থাকলে কীভাবে মেপেছো তাও বলো; না থাকলে বানিয়ো না।
5. **শেখা:** "আবার করলে ____ বদলাবো।" এই বাক্যটা senior চেনায়।

- **English answer:** Template: "The situation was ____. My responsibility was ____. I chose ____ over ____ because ____. The result was ____. What I'd do differently now: ____." (বাংলা মানে: পরিস্থিতি ____, আমার দায়িত্ব ____, ____ বেছে নিয়েছিলাম কারণ ____, ফল ____, আবার করলে ____ বদলাবো।)
- **Trap:** গল্পে নিজেকে সবসময় নায়ক বানানো; প্রতিটা গল্পে অন্যরা ভুল।
- **What NOT to say:** যে গল্পের বিস্তারিত মনে নাই, সেটা বানিয়ে পূরণ করা। "ওই অংশটা ঠিক মনে নাই, তবে মূল সিদ্ধান্তটা ছিল ____", এটাই সৎ উত্তর।

**গল্পের ব্যাংক আগে থেকে তৈরি রাখো (আসল ঘটনা দিয়ে):**

- সবচেয়ে কঠিন bug, পদ্ধতিসহ।
- একটা ব্যর্থতা/ভুল, দায় আর স্থায়ী ব্যবস্থাসহ।
- একটা মতভেদ, প্রমাণ দিয়ে মীমাংসা।
- একটা deadline, scope কেটে দেওয়ার হিসাবসহ।
- একটা project গভীরভাবে, architecture, trade-off, ব্যর্থতা।
- নতুন technology শেখা, শিখে ship করার প্রমাণসহ।

---

## Sources

> 🇧🇩 **সহজ বাংলায়:** এই file-এর প্রশ্নগুলো বানানো না, নিচের উৎসগুলো থেকে নেওয়া ধরন আর বাস্তব অভিজ্ঞতা মিলিয়ে সাজানো। কোনটা তথ্য আর কোনটা anecdote (একজনের অভিজ্ঞতা), সেটা আলাদা করে লেখা আছে।

- CareerBazar, common interview questions and answers (Bangladesh-focused
  career guidance): `careerbazar.com/career-tips/common-interview-questions-and-answers`
- BD Tech Jobs, software engineer interview questions in Bangladesh:
  `bdtechjobs.com/blog/software-engineer-interview-questions-bangladesh`
- Glassdoor interview anecdotes for Enosis, TigerIT, BJIT, and Augmedix —
  candidate-reported experiences (anecdotes, not verified company policy):
  personal/background questions, written tests, and salary discussion
  patterns recur across these reports.
- Tamim Ehsan, `interview-questions-bangladesh` GitHub collection:
  350+ questions gathered from 30+ companies, used here as a source list
  for question types, not as verified answers.
- Dhaka anecdote (labelled anecdote, Nov 2026 Facebook post): a candidate
  reported being asked about short job durations, commute distance, whether
  they had a laptop at home, and receiving a dismissive 15k offer for a
  senior-level role. One person's account, included because it matches
  patterns in the sources above, not as proof about any specific company.

> 🇧🇩 **সহজ বাংলায়:** Anecdote মানে একজনের গল্প, সেটা দিয়ে সব কোম্পানিকে বিচার কোরো না। কিন্তু প্রস্তুতি নেওয়ার জন্য এই ধরনগুলো জানা থাকলেই ঘরে গিয়ে চমকাতে হবে না।

---

## Exit checklist — tick only when practised aloud

> 🇧🇩 **সহজ বাংলায়:** পড়া আর মুখে বলা এক না। প্রতিটা লাইন জোরে বলে অভ্যাস করলে তবেই tick দাও।

**Personal (Part A):**

- [ ] পরিবার/বাবা-মা/ভাই-বোন/বিয়ে, এক লাইনের উত্তর মুখে বলতে পারি
- [ ] বাসা, এলাকা, commute-এর হিসাব নির্দিষ্ট সংখ্যায় বলতে পারি
- [ ] Rent-এর প্রশ্ন ভদ্রভাবে এড়ানোর লাইন তৈরি
- [ ] Laptop প্রশ্নের সৎ উত্তর তৈরি
- [ ] ধর্ম/রাজনীতি এড়ানোর লাইন তৈরি
- [ ] "এখন চাকরি নাই কেন", independent framing-এ ৩০ সেকেন্ডে বলতে পারি
- [ ] Gap-এর উত্তর প্রমাণসহ বলতে পারি, Resort Mela built-not-launched পরিষ্কার
- [ ] Salary history এড়ানো + expected range বলা অভ্যাস করা
- [ ] Joining date, overtime, bond, শর্তসহ শান্ত উত্তর তৈরি
- [ ] Tell me about yourself ৬০–৯০ সেকেন্ডে, why this job নির্দিষ্ট কারণসহ
- [ ] ৫ বছরের পরিকল্পনা এক লাইনে বলতে পারি

**Tricky (Part B):**

- [ ] Left join উদাহরণসহ, WHERE/HAVING, index, বেসিক ambush তৈরি
- [ ] Define X এক লাইনে, X vs Y ছাঁচে বলতে পারি
- [ ] JS output (A, D, C, B) ধাপে ধাপে বোঝাতে পারি
- [ ] NULL trick SQL, HTTP 401 vs 403 পরিষ্কার
- [ ] OOP উদাহরণ নিজের code থেকে দিতে পারি
- [ ] Estimate আর puzzle-এ মুখে ভেবে বলার অভ্যাস আছে
- [ ] তিন শক্তি প্রমাণসহ, তিন আসল দুর্বলতা ব্যবস্থাসহ
- [ ] ব্যর্থতা, ভুল, production mistake, তিনটা আলাদা গল্প তৈরি
- [ ] "I don't know" ছাঁচ মুখস্থ না, অভ্যাসে আছে
- [ ] CV-র প্রতিটা লাইন দুই স্তর গভীরে বলতে পারি, না পারলে ছোট করেছি
- [ ] Probation/verbal-vs-written/15k offer/walk-away লাইন তৈরি

**Nervous (Part C):**

- [ ] Rapid-fire-এ নিজের গতি ধরে রাখতে পারি
- [ ] বাধা, dismissive tone, নীরবতা, তিনটার জবাব তৈরি
- [ ] Panel-এ সবার দিকে তাকিয়ে উত্তর দেওয়ার অভ্যাস আছে
- [ ] হঠাৎ English switch-এ ছোট বাক্যে বলতে পারি
- [ ] Whiteboard-এ আগে পরিকল্পনা, তারপর code
- [ ] Take-home/AI সন্দেহে walkthrough আর live বদলের প্রস্তাব দিতে পারি
- [ ] অপমানজনক মুহূর্তে ভুল স্বীকার করে এগিয়ে যাওয়ার লাইন তৈরি

**Dhaka + Deep + Credibility (Part D/E/F):**

- [ ] ERP না জানলে সৎভাবে পাশের দক্ষতা দিয়ে জবাব দিতে পারি
- [ ] Client pressure, কালকের deadline, legacy code, non-technical boss, ছাঁচ তৈরি
- [ ] 35k anchor trap-এর জবাব শান্তভাবে বলতে পারি
- [ ] Job-change প্রশ্ন: ৩০ সেকেন্ড + ২ মিনিট + hostile follow-up, তিনটাই অভ্যাস করা
- [ ] Education প্রশ্ন: নিজের আসল তথ্য দিয়ে `____` পূরণ করা, ভুয়া কিছু নাই
- [ ] Timeline টেবিল 2021–2026 নিজের তথ্যে পূরণ করা
- [ ] "কেমনে সম্ভব" জবাবে বছর ধরে হিসাব + যাচাইয়ের আমন্ত্রণ দিতে পারি
- [ ] Kahini framework-এর পাঁচ ধাপে যেকোনো গল্প বলতে পারি
- [ ] সব `____` আসল তথ্য দিয়ে পূরণ করা; একটাও বানানো সংখ্যা নাই

> শেষ কথা: interviewer যা-ই জিজ্ঞেস করুক, তোমার কাজ তিনটা, সৎ থাকা,
> শান্ত থাকা, প্রমাণ দেখানো। বাকিটা ওদের সিদ্ধান্ত। মর্যাদা নিয়ে ঢুকো,
> মর্যাদা নিয়ে বেরোও, চাকরি হোক বা না হোক।
