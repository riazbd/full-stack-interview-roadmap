# Forward Deployed Engineer (FDE): Masterclass for Riaz

⬅ [README](../README.md) · [Visual poster](../visuals/forward-deployed-engineer.md) · [Audio script](../audio/scripts/forward-deployed-engineer.md) · [Glossary](../glossary-bangla.md) · 🏠 Library · Related: [AI / LLM](ai-llm.md) · [System Design Scenarios](system-design-scenarios.md) · [Behavioral & HR](behavioral-hr.md)

## সূচিপত্র (Contents)

- [Learning map](#learning-map-order-matters)
- [Part 1: What an FDE actually is](#part-1-what-an-fde-actually-is)
- [Part 2: Customer-embedded work, day and week](#part-2-customer-embedded-work-day-and-week)
- [Part 3: Discovery — finding the real problem](#part-3-discovery--finding-the-real-problem)
- [Part 4: Framing ambiguous problems](#part-4-framing-ambiguous-problems)
- [Part 5: Rapid prototyping — days, not months](#part-5-rapid-prototyping--days-not-months)
- [Part 6: Data integration and ontology-ish modelling](#part-6-data-integration-and-ontology-ish-modelling)
- [Part 7: Productionising inside the client environment](#part-7-productionising-inside-the-client-environment)
- [Part 8: AI deployment and evals in a client setting](#part-8-ai-deployment-and-evals-in-a-client-setting)
- [Part 9: Stakeholder management](#part-9-stakeholder-management)
- [Part 10: Travel, on-site, remote, visa reality](#part-10-travel-on-site-remote-visa-reality)
- [Part 11: The FDE interview loop](#part-11-the-fde-interview-loop)
- [Part 12: Sample customer case walkthrough](#part-12-sample-customer-case-walkthrough)
- [Part 13: Why Riaz fits — honestly, and gaps to close](#part-13-why-riaz-fits--honestly-and-gaps-to-close)
- [Part 14: Who hires FDEs, pay reality](#part-14-who-hires-fdes-pay-reality)
- [Part 15: Career traps](#part-15-career-traps)
- [Drills](#drills-answer-aloud-then-check)
- [Do-not-say list](#do-not-say-list)
- [Exit checklist](#exit-checklist-say-each-out-loud-without-notes)

```mermaid
flowchart LR
    A["Embed with customer"] --> B["Discover real pain"]
    B --> C["Frame smallest valuable slice"]
    C --> D["Prototype in days"]
    D --> E["Productionise in their environment"]
    E --> F["Measure outcome + evals"]
    F --> G["Feed product team what generalises"]
    G --> B
```

> For: a senior full-stack / AI engineer in Dhaka considering FDE roles at AI and data companies and startups. No invented metrics, no invented openings, no invented salary numbers in this file. Company names are examples of a role *type* that has existed in the market; always verify a current posting, location, and work-authorisation line on the company's own careers page before applying or quoting anything.
> How to use: read in order once. Then practise only the **Interview line** of each Q out loud, then the drills, then the sample case with a timer. FDE interviews test judgement in front of a customer as much as code.

## Learning map (order matters)

> 🇧🇩 **সহজ বাংলায়:** FDE মানে শুধু ভালো coder না। আগে বুঝো এই চাকরিটা আসলে কী, তারপর customer-এর আসল সমস্যা খোঁজা, তারপর দ্রুত prototype, তারপর তাদের পরিবেশে production-এ তোলা, শেষে interview-তে এই পুরো গল্পটা পরিষ্কার করে বলা। এই order-এ পড়লে প্রতিটা অংশ আগেরটার উপর দাঁড়ায়।

1. **Role definition** — FDE vs SWE vs solutions / sales engineer vs consultant. If you cannot draw this line, every later answer sounds vague.
2. **Embedded work** — what a day/week looks like inside a customer's team, building, and systems.
3. **Discovery** — questions that find the painful, expensive, measurable problem behind the requested feature.
4. **Framing** — turning "we need AI" into a scoped problem with an owner, a metric, and a non-goal list.
5. **Rapid prototyping** — a working slice in days that a real user touches, not a slide deck.
6. **Data integration** — messy client data, pipelines, identity, permissions, ontology-ish modelling.
7. **Productionising** — security review, VPC / private deployment, access control, change management, support handover.
8. **AI in the client setting** — evals on their data, guardrails, human review, success metrics agreed before launch.
9. **Stakeholders** — executive sponsor, daily user, IT/security gatekeeper: three different languages.
10. **Reality check** — travel, on-site expectations, remote limits, visa and location eligibility.
11. **Interview loop** — coding, system design, customer case, product sense, communication.
12. **Your honest fit** — evidence you actually have, gaps you name yourself before they find them.

**One-sentence spine (memorise):** *An FDE is a software engineer embedded with a customer who discovers the real problem, builds a working solution fast inside the customer's constraints, productionises it safely, measures whether it helped, and feeds what generalises back into the product.*

---

## Part 1: What an FDE actually is

> 🇧🇩 **সহজ বাংলায়:** Forward deployed মানে সেনাবাহিনীর ভাষা থেকে ধার করা: ঘাঁটিতে বসে না থেকে সামনের সারিতে, মানে customer-এর পাশে গিয়ে কাজ করা। Palantir এই ধাঁচটা বিখ্যাত করেছে, এখন AI company-গুলোও একই ধাঁচে লোক নেয়, কারণ তাদের product customer-এর data আর কাজের ধরন না বুঝলে চলে না।

### Q: What is a Forward Deployed Engineer?

> 🇧🇩 **সহজ বাংলায়:** ধরো একটা AI company-র platform আছে, কিন্তু bank বা hospital সেটা নিজের data দিয়ে নিজের কাজে লাগাতে পারছে না। FDE সেই company-র engineer হয়েও bank-এর team-এর পাশে বসে, তাদের সমস্যা বুঝে, তাদের data জুড়ে, তাদের নিয়ম মেনে একটা চলমান সমাধান বানিয়ে দেয়। সে বিক্রেতাও না, শুধু support-ও না: সে engineer, কিন্তু মাঠে।

**What (ki):** An engineer employed by a product company, deployed *forward* — embedded with one or a few strategic customers — to make the product actually work for that customer's real workflow, data, and constraints, by writing production code, not only advising.
**Why (keno):** Powerful platforms (data platforms, LLM APIs, agent frameworks) do not adopt themselves. The gap between "product capability" and "customer outcome" is filled with integration, data modelling, workflow design, security review, and trust. FDEs exist to close that gap and to learn what the product is missing.
**How (kivabe):** Sit with users, map the workflow, find the painful step, build a thin working slice on the product, iterate with real users, harden it for production, measure the outcome, then hand over and report patterns back to product/engineering.
**When / When NOT (kokhon):** Right model when the product is powerful but not plug-and-play, customers are large/complex, and each deployment teaches the product team something. Wrong model when the product is self-serve and identical for everyone — then FDE becomes expensive hand-holding.
**Real-world scenario:** A logistics company buys an AI platform to summarise delivery exceptions. The FDE discovers dispatchers do not read summaries; they need a ranked exception queue with one-click actions inside the tool they already open. The build changes completely after one day of shadowing.
**Interview line:** "An FDE is a product-company engineer embedded with the customer, accountable for a working outcome in their environment, not just for shipping a feature." (বাংলা মানে: আমি customer-এর পাশে বসে তাদের পরিবেশে চলমান ফলাফলের দায়িত্ব নিই, শুধু feature বানিয়ে দিই না।)
**Trap:** "FDE is basically support / pre-sales / consulting with a fancier title." If you say that, you have told them you do not want the job.
**Do not say:** "I just want to code, customer-facing work is a distraction." That is a fine preference — for a different role. Say it here and the loop ends.

### Q: FDE vs SWE vs solutions engineer vs sales engineer vs consultant?

> 🇧🇩 **সহজ বাংলায়:** সবাই customer-এর কাছাকাছি থাকে, কিন্তু দায়িত্ব আলাদা। SWE product বানায় সবার জন্য। Sales engineer বিক্রির আগে demo দিয়ে বোঝায় product চলবে কিনা। Solutions engineer বিক্রির আশেপাশে design আর integration-এর পরিকল্পনা করে। Consultant পরামর্শ আর report দেয়, প্রায়ই অন্যের product নিয়ে। FDE নিজে production code লিখে customer-এর ভেতরে সমাধানটা চালু করে এবং ফলাফলের দায় নেয়।

| Dimension | FDE | Product SWE | Solutions Engineer | Sales Engineer | Consultant |
|---|---|---|---|---|---|
| Employer | Product company | Product company | Product company | Product company | Services firm / independent |
| Main output | Working solution in customer env + product feedback | Product feature for all customers | Solution design, integration plan, POC support | Demo, technical win in a deal | Advice, report, or delivered project |
| Writes production code? | Yes, core of job | Yes, core of job | Sometimes, often prototype/config | Rarely; demo code | Varies; often yes on projects |
| Sits with customer? | Embedded, days–months | Rarely | Meetings, workshops | Pre-sale meetings | Embedded for project |
| Success metric | Customer outcome + adoption + what product learned | Roadmap, quality, scale | Deal + successful deployment design | Deal closed | Billable delivery, client satisfaction |
| Time horizon | Weeks–months per customer, then next | Quarters/roadmap | Deal cycle | Deal cycle | Contract length |
| Biggest risk | Becoming bespoke support, scope creep | Building for imaginary users | Promising what product cannot do | Overpromising to close | No product leverage, body-shop work |
| Travel | Often significant | Low | Moderate | Moderate | Often high |

**What (ki):** The cleanest separator is *accountability*: FDE owns a running outcome inside one customer's constraints and carries lessons back to the product team. Titles vary by company — always read the posting's actual duties, not the title.
**Why (keno):** Interviewers test whether you want *this* job or any engineering job. A crisp comparison proves you chose deliberately.
**How (kivabe):** In the interview, name the axis first ("who owns the outcome, and where does the code run?"), then walk the table in words, then say why FDE fits you.
**When / When NOT (kokhon):** Do not trash the other roles; many FDE teams work shoulder-to-shoulder with solutions and sales engineers. Respect reads as maturity.
**Real-world scenario:** Sales engineer proves the platform *can* read the customer's data in a demo. FDE makes it read it every night, under their access rules, with failures alerting the right person, and dispatchers actually using it.
**Interview line:** "The difference is accountability: a sales engineer proves it can work, a consultant advises how it should work, an FDE makes it work in production and owns whether it helped." (বাংলা মানে: বিক্রেতা প্রমাণ করে চলতে পারে, পরামর্শদাতা বলে কীভাবে চলা উচিত, FDE চালু করে ফলাফলের দায় নেয়।)
**Trap:** Claiming FDE is "more senior / better" than SWE. It is a different axis: breadth, ambiguity, and customer judgement, traded against depth in one codebase.
**Do not say:** "FDE is just SWE with travel." Travel is the visible part; ambiguity and stakeholder ownership are the job.

### Q: Why do AI companies hire FDEs now?

> 🇧🇩 **সহজ বাংলায়:** LLM API কেনা সহজ, কিন্তু সেটা দিয়ে আসল কাজ করানো কঠিন: নিজের data জোড়া, ভুল উত্তর আটকানো, কর্মীদের অভ্যাস বদলানো, security team-কে রাজি করানো। Model সবার কাছে একই, জেতে সেই company যার product customer-এর কাজে সত্যি লাগে। তাই AI company-গুলো FDE নেয়।

**What (ki):** LLM capability is rented by API; durable value sits in workflow integration, private data, evals, guardrails, and adoption. Those are per-customer engineering problems.
**Why (keno):** A pilot that never reaches daily users is churn waiting to happen. FDEs convert pilots into production usage and surface the missing product primitives (connectors, eval tooling, permissions) that make the next deployment faster.
**How (kivabe):** Typical FDE work at an AI company: design the use case with the customer, build retrieval/tool integration over their data, create an eval set from their real cases, add human review where risk demands it, pass security review, train users, measure.
**When / When NOT (kokhon):** If a use case is identical across customers, productise it and stop deploying engineers. FDE effort should shrink per repeat deployment; if it does not, the feedback loop is broken.
**Real-world scenario:** Two customers both want "chat with our documents". One needs citations for legal review, the other needs refusal when the answer is not in the documents. Same model, opposite guardrails — discovered only on site.
**Interview line:** "Models are rented; outcomes are built. FDEs exist because integration, evals, and adoption are where AI pilots live or die." (বাংলা মানে: Model ভাড়া পাওয়া যায়, ফলাফল বানাতে হয়; integration আর eval-এই pilot বাঁচে বা মরে।)
**Trap:** "AI makes FDE unnecessary because the model writes the code." The bottleneck was never typing code; it is knowing what to build, with whose data, under whose rules.
**Do not say:** Any claim about a specific company's headcount, customers, or revenue you have not verified from their own material. Speak about the role pattern, not their internals.

---

## Part 2: Customer-embedded work, day and week

> 🇧🇩 **সহজ বাংলায়:** Embedded মানে customer-এর team-এর একজন হয়ে যাওয়া কিছুদিনের জন্য: তাদের standup, তাদের tool, তাদের নিয়ম। তুমি অতিথি, কিন্তু কাজের দায়িত্ব তোমার। এই ভারসাম্যটাই কঠিন: ভেতরের লোকের মতো বিশ্বাস, বাইরের লোকের মতো সততা।

### Q: What does an FDE's week actually look like?

> 🇧🇩 **সহজ বাংলায়:** সপ্তাহের অর্ধেকের বেশি যায় মানুষের সাথে: user-এর পাশে বসে কাজ দেখা, IT-র সাথে access নিয়ে কথা, manager-কে অগ্রগতি দেখানো। বাকি সময় code, data pipeline, eval। যে ভাবে FDE মানে সারাদিন একা code, সে প্রথম মাসেই ধাক্কা খাবে।

**What (ki):** A blend: shadowing users, discovery interviews, building, data wrangling, security/IT coordination, demos to sponsors, writing docs and handover notes, and reporting back to your own product team.
**Why (keno):** The scarcest resource on site is *access* — to users, data, decision-makers. Calendar time with them is precious; code can be written after hours, trust cannot.
**How (kivabe):** Protect build blocks, but schedule user time first. End each day with a short written update: what I learned, what I built, what is blocked, what I need. That note is your reputation.
**When / When NOT (kokhon):** Do not disappear for a week to "build the real thing". Silence on site reads as failure, even if the code is good.
**Real-world scenario:** Monday shadow dispatchers, Tuesday prototype queue, Wednesday user tries it and hates the sort order, Thursday fix + data access meeting, Friday demo to sponsor with before/after workflow, not feature list.
**Interview line:** "I plan my week around access to users and decision-makers first, and protect build time around that, with a written update every day." (বাংলা মানে: আগে user আর সিদ্ধান্তদাতার সময় ঠিক করি, তার ফাঁকে build করি, প্রতিদিন লিখিত update দিই।)
**Trap:** Romanticising "hacking in a war room". Most value is unglamorous: access forms, data cleaning, training, follow-ups.
**Do not say:** "I work best alone with no meetings." True or not, it disqualifies you here.

### Q: How do you earn trust as an outsider inside their team?

> 🇧🇩 **সহজ বাংলায়:** বিশ্বাস আসে ছোট প্রতিশ্রুতি রাখলে। কাল সকালে দেখাব বললে কাল সকালেই দেখাও, ভুল হলে আগে নিজে বলো, তাদের পুরনো system-কে গালি দিও না, কারণ ওটা তাদেরই বানানো বা কেনা। আর তাদের data নিয়ে কখনো হালকা কথা বলবে না।

**What (ki):** Trust = competence shown in small slices + honesty about limits + respect for their existing systems and people.
**Why (keno):** Users can kill any deployment by simply not using it. IT can kill it by slow-walking access. Both decide based on whether you are safe and useful.
**How (kivabe):** Ship something small and visible in week one. Say what the product cannot do before they discover it. Learn names and workflows. Never mock their legacy stack, spreadsheet, or process in front of them. Handle data exactly as agreed, and say so.
**When / When NOT (kokhon):** Do not promise roadmap features to win a meeting. One broken promise costs more than ten honest "not yet"s.
**Real-world scenario:** Instead of "your spreadsheet process is broken", say "this spreadsheet holds rules nobody documented; help me understand the three columns you check first, and I will automate around them, not over them."
**Interview line:** "Trust on site comes from small promises kept, limits stated early, and respect for the systems and people already there." (বাংলা মানে: ছোট প্রতিশ্রুতি রাখা, সীমা আগে বলা, আর তাদের মানুষ ও system-কে সম্মান করাই বিশ্বাস।)
**Trap:** Going native completely — defending the customer against your own product team on everything. You are a bridge; bridges carry traffic both ways.
**Do not say:** Anything about another customer's data, problems, or contract. Confidentiality is the job's foundation; one story ends your credibility everywhere.

---

## Part 3: Discovery — finding the real problem

> 🇧🇩 **সহজ বাংলায়:** Customer যা চায় আর যাতে তাদের আসল লাভ, দুটো প্রায়ই আলাদা। তারা বলে "chatbot চাই", আসল সমস্যা হয়তো প্রতিদিন দুই ঘণ্টা ধরে একই তথ্য খোঁজা। Discovery মানে প্রশ্ন করে, কাজ দেখে, সেই আসল ব্যথাটা খুঁজে বের করা।

### Q: What are your first discovery questions?

> 🇧🇩 **সহজ বাংলায়:** প্রথমে feature নিয়ে প্রশ্ন না, কাজ নিয়ে প্রশ্ন: এই কাজটা কে করে, কতবার, কত সময় লাগে, ভুল হলে কী হয়, এখন কীভাবে সামলাও, সফল হলে কী বদলাবে আর সেটা কে মাপবে। উত্তরগুলোই বলে দেয় কোথায় টাকা আর সময় নষ্ট হচ্ছে।

**What (ki):** Questions about workflow, frequency, cost of error, current workaround, decision owner, and success measure — before any technology.
**Why (keno):** Requested features are guesses. Pain with a frequency and a cost is a business case. Discovery separates the two.
**How (kivabe):** Ask, in roughly this order:
1. "Walk me through the last time this went wrong, step by step." (Concrete story beats opinion.)
2. "Who does this work, how often, and how long does it take today?"
3. "What happens when it is late or wrong — who feels it, what does it cost?"
4. "What do you do today to cope?" (Spreadsheet, WhatsApp group, one hero employee — that workaround is your real competitor.)
5. "If this worked perfectly, what would you stop doing?"
6. "Who decides this is worth paying for, and what number would convince them?"
7. "What data exists, where, and who can grant access?"
8. "What must this never do?" (Compliance, safety, customer-facing errors.)
**When / When NOT (kokhon):** Interview the daily user and the budget owner separately; they describe different problems, both true.
**Real-world scenario:** "We need AI summaries" becomes, after question 3: "Summaries are fine; approvals wait two days because one manager is the bottleneck." The build becomes an approval-routing tool with summaries attached.
**Interview line:** "I start with the last time it went wrong, who does the work, what error costs, and what number would convince the owner — technology comes after that." (বাংলা মানে: আগে শেষ ভুলের গল্প, কে কাজটা করে, ভুলের খরচ, আর মালিক কোন সংখ্যায় রাজি হবে — প্রযুক্তি তার পরে।)
**Trap:** Asking "what features do you want?" and writing down the list. That is order-taking, not discovery.
**Do not say:** "Tell me your requirements and I will build exactly that." Requirements without pain, owner, and metric are a scope-creep contract.

### Q: How do you shadow users without wasting their time?

> 🇧🇩 **সহজ বাংলায়:** User-এর পাশে চুপ করে বসে আসল কাজ দেখো, বক্তৃতা দিও না। কোথায় সে থামে, কোথায় অন্য tab খোলে, কোথায় ফোন করে — সেখানেই সমস্যা। শেষে পাঁচ মিনিটে তুমি যা বুঝলে তা বলে যাচাই করো।

**What (ki):** Observation of real work, with permission, notes on handoffs, waits, re-typing, and workarounds — then a short playback to confirm.
**Why (keno):** People describe the official process; they *do* the workaround process. The gap between the two is where FDE value lives.
**How (kivabe):** Ask permission, explain you are learning not auditing, watch one full cycle, note every system switch and copy-paste, ask "why" only at natural pauses, playback findings same day.
**When / When NOT (kokhon):** Never record screens or take screenshots with customer data without explicit permission. Ever.
**Real-world scenario:** Official process: "data flows from CRM to billing". Observed: an employee exports CSV, fixes three columns by hand, re-uploads. That hand-fix is the integration you actually need to build.
**Interview line:** "I watch one full cycle of real work and note every handoff, wait, and copy-paste — the workaround is the real process." (বাংলা মানে: আসল কাজের একটা পুরো চক্র দেখি; হাতে-করা জোড়াতালিটাই আসল process।)
**Trap:** Shadowing only managers. Managers describe intentions; operators reveal reality.
**Do not say:** "Your team is doing it wrong." Say: "The process forces this workaround; let us remove the reason for it."

### Q: How do you know a problem is worth solving?

> 🇧🇩 **সহজ বাংলায়:** তিনটা পরীক্ষা: ব্যথাটা ঘন ঘন হয় কিনা, ভুলের খরচ বড় কিনা, আর সমাধান হলে কেউ সত্যি ব্যবহার করবে কিনা। তিনটার একটা না থাকলে সেটা demo-র জন্য ভালো, deployment-এর জন্য না।

**What (ki):** Frequency × cost of pain × willingness to change behaviour, with a named owner who feels the pain.
**Why (keno):** FDE time is expensive and finite. A rare, cheap, ownerless problem will not survive contact with a busy organisation, however elegant the build.
**How (kivabe):** Score candidate use cases openly with the sponsor: pain, frequency, data readiness, risk, time-to-first-value. Pick the smallest slice with real pain and reachable data. Write down what you are *not* doing.
**When / When NOT (kokhon):** A flashy executive demo use case with no daily user is a trap unless it unlocks budget/access for the real one — and then say that out loud.
**Real-world scenario:** Daily exception queue used by 30 dispatchers beats a quarterly board-report generator used by one analyst, even though the board report demos better.
**Interview line:** "I rank use cases by frequency, cost of pain, data readiness, and whether a named owner will change behaviour — then I take the smallest painful slice." (বাংলা মানে: কত ঘন ঘন, খরচ কত, data তৈরি কিনা, মালিক আছে কিনা — এই হিসেবে সবচেয়ে ছোট ব্যথার টুকরোটা নিই।)
**Trap:** Solving the problem of the loudest person in the room.
**Do not say:** "Everything is a priority." If everything is, nothing is; make them rank, kindly, in writing.

---

## Part 4: Framing ambiguous problems

> 🇧🇩 **সহজ বাংলায়:** FDE-র কাছে সমস্যা পরিষ্কার করে দেওয়া হয় না। "আমাদের AI দরকার", "data দিয়ে কিছু করো" — এমন অস্পষ্ট কথা থেকে কাজের সংজ্ঞা বানানোই অর্ধেক চাকরি। Framing মানে: কার সমস্যা, কতটুকু, কী মাপব, কী করব না — এগুলো লিখে সবাইকে রাজি করানো।

### Q: How do you frame an ambiguous problem?

> 🇧🇩 **সহজ বাংলায়:** এক পাতায় লিখে ফেলো: কার ব্যথা, এখন কী হয়, সফল হলে কী বদলাবে, কী দিয়ে মাপব, কোন data লাগবে, কী করব না, কে সিদ্ধান্ত দেবে। এই এক পাতা sponsor-কে দিয়ে হ্যাঁ বলানোই framing। Code তার পরে।

**What (ki):** A one-page problem frame: user, pain, current state, desired change, metric, data needed, constraints, non-goals, decision owner, first slice, deadline for first value.
**Why (keno):** Ambiguity does not disappear; it either gets resolved on paper cheaply or in production expensively. The frame is also your shield against scope creep.
**How (kivabe):** Draft it from discovery, review it with user + sponsor + IT together (disagreements surface early), get explicit agreement, revisit when facts change — in writing, with a date.
**When / When NOT (kokhon):** Do not frame alone in a hotel room and present it as truth. A frame nobody agreed to is just your opinion with headings.
**Real-world scenario:** Frame v1: "Reduce dispatcher time on exception handling; first slice: ranked queue for one region; metric: time from exception to first action; non-goal: auto-resolving exceptions without human approval."
**Interview line:** "I turn ambiguity into a one-page frame — user, pain, metric, data, non-goals, owner — and get it agreed before I build." (বাংলা মানে: অস্পষ্টতাকে এক পাতায় নামাই: কার ব্যথা, কী মাপব, কী করব না, মালিক কে — রাজি করিয়ে তারপর বানাই।)
**Trap:** Framing around the technology ("build an agent") instead of the outcome ("cut approval wait"). Technology frames cannot fail, so they cannot succeed either.
**Do not say:** "We will figure it out as we go" to a sponsor spending real money. Exploration is fine; unnamed exploration is not.

### Q: How do you handle conflicting stakeholders' definitions of success?

> 🇧🇩 **সহজ বাংলায়:** Manager চায় খরচ কমুক, user চায় কাজ সহজ হোক, IT চায় ঝুঁকি না বাড়ুক। তিনটাই ঠিক। তোমার কাজ একটা মাপকাঠি ঠিক করা যাতে তিনজনই নিজের লাভ দেখে, আর যেখানে সংঘর্ষ সেখানে sponsor-কে সিদ্ধান্ত দিতে বাধ্য করা, নিজে চুপচাপ বেছে না নেওয়া।

**What (ki):** Surface each party's success metric, find the overlap, escalate true conflicts to the sponsor with options and trade-offs — never silently pick a winner.
**Why (keno):** Silent choices become political landmines at launch, when the losing party discovers they lost.
**How (kivabe):** Write metrics side by side in the frame. Propose a primary metric + guardrail metrics (e.g. speed up approvals *without* increasing error rate or access violations). Get the sponsor to confirm the ordering.
**When / When NOT (kokhon):** If the sponsor will not decide, that itself is information: the project may not have real backing. Say so, politely, early.
**Real-world scenario:** Exec wants headcount saving, users fear replacement and stop cooperating. Reframe metric to backlog cleared and overtime reduced — same system, survivable politics. (And never promise headcount outcomes you do not control.)
**Interview line:** "I put each stakeholder's metric on one page, agree a primary metric with guardrails, and make true conflicts the sponsor's explicit decision." (বাংলা মানে: সবার মাপকাঠি এক পাতায় রেখে প্রধানটা ঠিক করি, আসল সংঘর্ষ sponsor-কেই সিদ্ধান্ত দিতে বলি।)
**Trap:** Telling each party what they want to hear in separate meetings. They will compare notes; you will be the story.
**Do not say:** "Trust me, it will satisfy everyone." Name the trade-off; adults respect that.

```mermaid
flowchart TD
    A["Vague ask: we need AI"] --> B["Discovery: stories, shadowing, data check"]
    B --> C["One-page frame: user, pain, metric, non-goals"]
    C --> D{"Sponsor + user + IT agree?"}
    D -->|No| E["Surface conflict, sponsor decides"]
    E --> C
    D -->|Yes| F["Smallest valuable slice"]
    F --> G["Prototype with real users"]
    G --> H["Measure against frame metric"]
    H -->|Works| I["Productionise + expand carefully"]
    H -->|Fails| J["Kill or reframe, in writing"]
    J --> C
```

---

## Part 5: Rapid prototyping — days, not months

> 🇧🇩 **সহজ বাংলায়:** Prototype মানে খেলনা না, আবার পুরো product-ও না। আসল user আসল data দিয়ে ছুঁয়ে দেখতে পারে এমন সবচেয়ে ছোট চলমান জিনিস। উদ্দেশ্য একটাই: আমরা ঠিক সমস্যা ধরেছি কিনা সেটা সস্তায়, তাড়াতাড়ি জানা।

### Q: How do you prototype in days without building junk?

> 🇧🇩 **সহজ বাংলায়:** একটা মাত্র workflow নাও, বাকি সব বাদ দাও। আসল data-র ছোট অংশ ব্যবহার করো, design-এ সময় নষ্ট কোরো না, কিন্তু ভুল হলে user বুঝতে পারে এমন সততা রাখো। Junk হলো যেটা demo-তে চলে কিন্তু আসল data-তে ভাঙে।

**What (ki):** A thin vertical slice: one user, one workflow, real (or realistic, permitted) data, end-to-end, with known shortcuts listed openly.
**Why (keno):** Feedback on a real slice in week one is worth more than a perfect plan in month two. It also builds trust: they see progress, you see reality.
**How (kivabe):**
- Cut scope, not honesty: one region, one document type, one queue.
- Use the product's real primitives (that is the point of the deployment), glue code where needed, mark glue as temporary.
- Hardcode configuration, not answers. Faking outputs for a demo is fraud-adjacent; never.
- Put it in front of the actual user, watch silently, note where they hesitate.
- Keep a written shortcut list: what must be fixed before production (auth, error handling, scale, audit).
**When / When NOT (kokhon):** Do not prototype what a conversation could settle. Do not skip the prototype when behaviour change is the risk — users vote with their clicks.
**Real-world scenario:** Ranked exception queue for one depot, refreshed from a nightly export because live API access is still in security review. Users validate ranking logic while access paperwork proceeds in parallel.
**Interview line:** "I build the thinnest end-to-end slice on real data, list my shortcuts openly, and watch a real user use it before building more." (বাংলা মানে: আসল data দিয়ে সবচেয়ে পাতলা চলমান টুকরোটা বানাই, শর্টকাটের তালিকা খোলা রাখি, আসল user-কে ব্যবহার করতে দেখি।)
**Trap:** Prototype that quietly becomes production with demo-grade security. Name the productionisation work and schedule it; see Part 7.
**Do not say:** "It is just a prototype" after users depend on it daily. At that point it is production, whatever you call it.

### Q: Build vs configure vs glue — how do you decide on site?

> 🇧🇩 **সহজ বাংলায়:** আগে product-এর নিজের ক্ষমতা ব্যবহার করো, তারপর configuration, তারপর ছোট glue code, সবার শেষে নতুন করে বানানো। কারণ তুমি চলে গেলে customer-কে সেটা চালাতে হবে; তোমার হাতে বানানো জটিল জিনিস তারা চালাতে পারবে না।

**What (ki):** Preference order: product feature → configuration → small integration/glue → custom build, weighing who maintains it after you leave.
**Why (keno):** Bespoke code is a liability transferred to the customer and your support team. Every custom line must earn its maintenance cost.
**How (kivabe):** Ask: does the product already do 80%? Can config close the gap? Is the glue isolated, tested, documented? If custom build is unavoidable, keep it small, owned, and flagged to product as a missing primitive.
**When / When NOT (kokhon):** Custom build is right when the workflow is the customer's core differentiator or the product genuinely lacks the primitive — and then it is also product feedback.
**Real-world scenario:** Custom ranking logic in a small, tested service with clear inputs/outputs: fine. Rebuilding their entire dispatch UI because the product UI is "not pretty": scope explosion.
**Interview line:** "I exhaust product features and configuration before glue, and glue before custom builds, because the customer maintains whatever I leave behind." (বাংলা মানে: আগে product, তারপর configuration, তারপর glue; কারণ আমি চলে গেলে তারাই চালাবে।)
**Trap:** Building to impress — clever architecture nobody asked for, unmaintainable by the team inheriting it.
**Do not say:** "I rebuilt it my way because their stack is bad." You will leave; their stack stays.

### Q: How do you run the feedback loop with users?

> 🇧🇩 **সহজ বাংলায়:** সপ্তাহে নির্দিষ্ট সময়ে user-এর সাথে বসো, সে ব্যবহার করুক তুমি দেখো, তারপর তিনটা প্রশ্ন: কী কাজে লাগল, কোথায় আটকালে, কী থাকলে প্রতিদিন খুলবে। মতামত না, আচরণ দেখো: সে সত্যি খুলছে কিনা সেটাই আসল তথ্য।

**What (ki):** Short, regular sessions with real users on the real slice, plus usage observation: who opens it, how often, where they drop off.
**Why (keno):** Stated preference ("great tool!") and revealed behaviour (never opens it) diverge. FDEs are paid for the second.
**How (kivabe):** Fixed cadence, same users, watch-then-ask, log every friction point, close the loop visibly ("you asked for X on Tuesday, here it is Thursday") — that visible loop is adoption fuel.
**When / When NOT (kokhon):** Do not collect feedback you cannot act on without saying so. A suggestion box into the void teaches users to stop talking.
**Real-world scenario:** Users praise the summary but keep opening the old spreadsheet. Watching reveals the summary lacks one column they need for sign-off. One column later, spreadsheet dies.
**Interview line:** "I watch behaviour, not compliments: who opens it, where they stall, and I close the loop visibly within days." (বাংলা মানে: প্রশংসা না, আচরণ দেখি; কে খুলছে, কোথায় আটকাচ্ছে, আর কয়েক দিনে ঠিক করে দেখাই।)
**Trap:** Feedback only from the sponsor, who never uses the tool.
**Do not say:** "Users love it" without usage evidence. Say who uses it, how often, for what — or say you do not know yet.

---

## Part 6: Data integration and ontology-ish modelling

> 🇧🇩 **সহজ বাংলায়:** Customer-এর data কখনো পরিষ্কার থাকে না। একই customer তিন system-এ তিন নামে, তারিখ তিন রকম format-এ, অর্ধেক field খালি। FDE-র বড় কাজ এই জঞ্জাল থেকে বিশ্বাসযোগ্য একটা ছবি বানানো, যাতে তার উপর সিদ্ধান্ত নেওয়া যায়।

### Q: How do you approach messy client data?

> 🇧🇩 **সহজ বাংলায়:** আগে data দেখো, বিশ্বাস কোরো না। কত row, কত খালি, duplicate কত, তারিখ ঠিক আছে কিনা — গুনে দেখো। তারপর কোন system-টা সত্যের উৎস সেটা মালিকের সাথে ঠিক করো। পরিষ্কার করার নিয়ম code-এ লিখে রাখো, হাতে ঠিক করে ভুলে যেও না।

**What (ki):** Profile first (counts, nulls, duplicates, ranges, freshness), agree the source of truth per entity, encode cleaning rules in repeatable pipelines, quarantine bad records visibly instead of silently dropping them.
**Why (keno):** Every downstream number, model answer, and executive decision inherits data quality. Silent cleaning creates confident wrong answers.
**How (kivabe):**
1. Inventory sources: system, owner, access method, refresh cadence, sensitivity.
2. Profile each: row counts, key uniqueness, null rates, value distributions, date ranges.
3. Agree source of truth and conflict rules with the data owner, in writing.
4. Build pipeline: extract → validate → clean/standardise → load, idempotent and re-runnable.
5. Data quality checks as code: freshness, completeness, referential integrity; alert on failure.
6. Show the customer their own data problems with counts, kindly — it builds credibility and scopes work honestly.
**When / When NOT (kokhon):** Do not start modelling on data you have not profiled. Do not "fix" source data you do not own without the owner's agreement.
**Real-world scenario:** Customer IDs differ between CRM and billing; a mapping table maintained by one employee in a spreadsheet is the real integration. Your pipeline must treat that spreadsheet as a governed input or replace it properly — not ignore it.
**Interview line:** "I profile before I model, agree the source of truth with the owner, and encode cleaning as a re-runnable pipeline with quality checks, never hand-fixes." (বাংলা মানে: আগে data গুনে দেখি, সত্যের উৎস ঠিক করি, পরিষ্কারের নিয়ম pipeline-এ লিখি, হাতে ঠিক করি না।)
**Trap:** "The data team will clean it later." Later never comes; design for the data that exists, and price the cleaning into the plan.
**Do not say:** "Your data is garbage." Say: "Here are the counts; here is what we can trust today, and what fixing the rest would take."

### Q: What is ontology-ish modelling, in plain words?

> 🇧🇩 **সহজ বাংলায়:** Ontology মানে ব্যবসার জিনিসগুলোর মানচিত্র: customer, order, shipment, invoice — এগুলো কী, একটার সাথে আরেকটার সম্পর্ক কী, কোন নিয়মে চলবে। Palantir-এর ভাষায় এটা বিখ্যাত, কিন্তু ধারণাটা সবার: table-এর জঞ্জালকে ব্যবসার ভাষায় সাজানো, যাতে মানুষ আর AI দুজনেই বুঝতে পারে।

**What (ki):** Modelling the business as objects (customer, order, asset), their properties, links between them, and the actions allowed on them — a semantic layer over raw tables. "Ontology-ish" because most deployments need this discipline without buying anyone's full platform vocabulary.
**Why (keno):** Raw tables mirror how systems store data, not how the business thinks. Users, analysts, and LLMs all reason better over named objects with clear relationships and permissions.
**How (kivabe):** Start from the workflow's nouns and verbs. Define each object: identity (stable key), key properties, links, owner, access rules, actions (approve, assign, escalate) with who may perform them. Map sources onto objects; keep lineage back to source rows.
**When / When NOT (kokhon):** Model the slice the use case needs, not the whole enterprise. Enterprise-wide modelling projects die of their own ambition.
**Real-world scenario:** "Shipment" object links order, carrier, depot, and exception events; action "reassign depot" requires dispatcher role and writes an audit record. An LLM assistant can then answer "which shipments are stuck?" over objects, not over 14 joined tables it must guess at.
**Interview line:** "I model the business as objects, links, and permitted actions over the raw tables, scoped to the use case — that layer is what users and models can actually reason over." (বাংলা মানে: কাঁচা table-এর উপর ব্যবসার জিনিস, সম্পর্ক আর অনুমোদিত কাজের স্তর বানাই, শুধু দরকারি অংশটুকু।)
**Trap:** Modelling everything before delivering anything. One workflow's objects, live, beats a perfect enterprise diagram.
**Do not say:** Vendor vocabulary as if it were your own thinking. Explain the idea in plain words first; name the platform term second, if at all.

### Q: Pipelines in a client environment — what changes vs your own SaaS?

> 🇧🇩 **সহজ বাংলায়:** নিজের SaaS-এ তুমি মালিক: যখন খুশি deploy, log দেখো, data দেখো। Client-এর পরিবেশে তুমি অতিথি: access চাইতে হয়, change-এর অনুমতি লাগে, log দেখতেও নিয়ম। তাই pipeline এমনভাবে বানাও যাতে ব্যর্থ হলে নিজে জানায়, আবার চালালে দ্বিগুণ data না হয়।

**What (ki):** Less control, more process: restricted access, change windows, no direct production poking, credentials managed by their IT, audit requirements.
**Why (keno):** Designs that assume full control stall for weeks on access. Designs that are observable, idempotent, and boring pass review and survive your departure.
**How (kivabe):** Idempotent loads (re-run = same result), checkpointing, structured logs they can read, alerts to a named owner, secrets in their vault, least-privilege service accounts, documented runbook: how to re-run, how to roll back, who to call.
**When / When NOT (kokhon):** Never use a personal account or shared admin credential for a pipeline, however convenient. That is how deployments get shut down in audit.
**Real-world scenario:** Nightly load fails on a malformed file. Good design: yesterday's data stays live, alert fires with the offending file name, morning fix is a re-run, not an archaeology expedition.
**Interview line:** "In a client environment I design for least privilege, idempotent re-runs, and alerts a named owner can act on — boring pipelines survive audits and departures." (বাংলা মানে: কম অনুমতি, আবার চালালে একই ফল, আর দায়িত্বপ্রাপ্ত মানুষের কাছে alert — এই pipeline-ই টেকে।)
**Trap:** Building on your laptop / your cloud with their data "temporarily". Data residency and contract terms may forbid it; temporary becomes a breach.
**Do not say:** "I will just use my own account to move faster." Speed bought with their data outside agreed boundaries is not speed; it is liability.

---

## Part 7: Productionising inside the client environment

> 🇧🇩 **সহজ বাংলায়:** Prototype চলা আর production-এ চলা আলাদা জিনিস। Production মানে: security team-এর অনুমোদন, সঠিক লোকের সঠিক access, ব্যর্থ হলে জানা যাবে, নতুন কর্মী শিখতে পারবে, আর তুমি চলে গেলেও চলবে। এই অংশটাই বেশিরভাগ pilot-কে মেরে ফেলে।

### Q: What does productionising actually include?

> 🇧🇩 **সহজ বাংলায়:** তালিকাটা লম্বা: login আর permission, data কোথায় থাকবে, backup, monitoring, alert, খরচের হিসাব, user training, support-এর দায়িত্ব কার, আর বন্ধ করতে হলে কীভাবে। এগুলো "পরে দেখব" বললে pilot সেখানেই আটকে থাকে।

**What (ki):** Identity and access, data residency, secrets management, logging/monitoring/alerting, backups and recovery, cost controls, performance under real load, documentation, training, support ownership, and an exit/rollback path.
**Why (keno):** A demo proves possibility; productionisation proves the organisation can live with it. Sponsors renew the second, not the first.
**How (kivabe):** Keep a production checklist from day one (the shortcut list from Part 5), burn it down visibly with IT, and agree go-live criteria with sponsor + IT + user lead before the date is announced.
**When / When NOT (kokhon):** Do not let a launch date be announced before security review has a named reviewer and a slot. Dates announced first become pressure to skip review.
**Real-world scenario:** Go-live criteria: SSO working, role permissions tested with real user accounts, alert routed to on-call, runbook rehearsed once, training done for first team, rollback tested.
**Interview line:** "Productionising is access, monitoring, recovery, training, and support ownership — I track it as a checklist from day one, not as an afterthought." (বাংলা মানে: Production মানে access, monitoring, recovery, training আর support-এর মালিক — প্রথম দিন থেকেই তালিকা ধরে এগোই।)
**Trap:** "It works on the pilot group" with shared logins and no audit trail. Pilot shortcuts must have expiry dates.
**Do not say:** "Security review is just paperwork." It is their risk decision; treat reviewers as partners and your reviews get faster.

### Q: VPC, private deployment, data access — explain simply.

> 🇧🇩 **সহজ বাংলায়:** VPC মানে cloud-এর ভেতরে customer-এর নিজের ঘেরা জায়গা: data তাদের দেয়ালের ভেতরে থাকে, বাইরে থেকে ঢোকা নিয়ন্ত্রিত। অনেক বড় customer বলে, data আমাদের পরিবেশ ছাড়বে না। তখন তোমার software তাদের ঘেরার ভেতরে বসাতে হয়, update আর support-এর নিয়মও বদলে যায়।

**What (ki):** Deployment models from most to least customer-controlled: vendor cloud (SaaS), vendor cloud with private networking / customer-held keys, deployment inside the customer's VPC/cloud account, fully on-premises. Each step trades your operational ease for their control.
**Why (keno):** Regulated or sensitive customers (finance, health, government, defence-adjacent) often cannot send data to a vendor cloud. The deployment model is a sales and engineering decision made together, early.
**How (kivabe):** Ask early: where may data live, where may it be processed, who may see logs, how do updates arrive, how does support access work, what leaves the boundary (telemetry, model API calls)? For LLM features, be explicit: does text leave their boundary to a model provider, under what terms, with what retention?
**When / When NOT (kokhon):** Never discover the residency requirement after building on the wrong side of the boundary. It is a discovery question, week one.
**Real-world scenario:** Customer allows the app in their VPC but forbids outbound calls; the LLM feature must use an approved in-boundary endpoint or a model they host, and eval/logging design changes accordingly.
**Interview line:** "I settle the deployment boundary in week one — where data lives, what may leave, how updates and support work — because rebuilding across that boundary later is the expensive path." (বাংলা মানে: প্রথম সপ্তাহেই ঠিক করি data কোথায় থাকবে, কী বাইরে যেতে পারবে; পরে বদলানোই সবচেয়ে দামি।)
**Trap:** Promising "we can deploy anywhere" without checking what your product actually supports. Verify with your own team before the customer hears it.
**Do not say:** "Data is encrypted, so residency does not matter." Encryption and residency are different requirements; conflating them loses IT's trust instantly.

### Q: Security review and access — how do you get through it fast, honestly?

> 🇧🇩 **সহজ বাংলায়:** দ্রুত পাশের উপায় ফাঁকি না, প্রস্তুতি: data flow-এর ছবি, কোন data কেন লাগবে, কে দেখতে পারবে, কতদিন থাকবে, মুছবে কীভাবে — আগে থেকে লিখে দাও। Reviewer-এর কাজ তোমাকে আটকানো না, তাদের company-কে বাঁচানো। তুমি সেই কাজ সহজ করলে তোমার কাজও সহজ হয়।

**What (ki):** A clear data-flow diagram, data inventory with purpose per field, access model (least privilege, SSO, roles), retention/deletion, subprocessors/model providers, logging and audit, incident contact.
**Why (keno):** Reviewers approve what they understand. Vagueness reads as risk; specifics read as competence.
**How (kivabe):** Request the review checklist on day one, assign an owner on each side, submit complete answers once rather than dripping partial answers, offer a technical call with their security engineer, track findings to closure in writing.
**When / When NOT (kokhon):** Do not ask for broader data access "just in case". Every field needs a purpose; excess access is excess review time and excess risk.
**Real-world scenario:** Asking for full mailbox access for a ticket-triage assistant fails review; asking for ticket queue fields only, with PII redaction and 30-day retention, passes. Scope is a security feature.
**Interview line:** "I make review easy: data-flow diagram, purpose per field, least-privilege access, retention and deletion — submitted complete, once." (বাংলা মানে: Data কোথায় যায়, কেন লাগে, কে দেখে, কবে মুছবে — পুরোটা একবারে পরিষ্কার করে দিই।)
**Trap:** Treating access delays as IT being difficult. Escalate through the sponsor with business impact stated calmly, not by complaining about people.
**Do not say:** "Other customers accepted this." Their risk appetite is theirs; comparisons pressure reviewers into a no.

### Q: Change management — why do good tools die unused?

> 🇧🇩 **সহজ বাংলায়:** মানুষ অভ্যাস বদলাতে চায় না, বিশেষ করে যখন পুরনো উপায়ে কাজ চলছিল। নতুন tool যত ভালোই হোক, শেখানো না হলে, পুরনো উপায় বন্ধ না হলে, আর প্রথম সপ্তাহে সাহায্য না পেলে, সবাই পুরনোটায় ফিরে যায়।

**What (ki):** Adoption work: training in the workflow (not feature tours), champions inside the team, phased rollout, old path retired on an agreed date, visible wins shared by users themselves.
**Why (keno):** The deployment's metric moves only when behaviour changes. Behaviour is a management and design problem, not a code problem.
**How (kivabe):** Roll out to one team, make their win visible, train the next team with the first team's champion present, keep office hours during rollout, measure usage weekly and act on drop-off reasons.
**When / When NOT (kokhon):** Big-bang launch to everyone on day one maximises confusion and support load. Phase it unless there is a hard external deadline.
**Real-world scenario:** Queue tool launches; dispatchers keep the spreadsheet "just in case". Agreed retirement date + champion demonstrating faster mornings ends the dual-running in two weeks.
**Interview line:** "Tools die from unchanged habits, so I phase rollout, train inside the workflow, use internal champions, and retire the old path on an agreed date." (বাংলা মানে: অভ্যাস না বদলালে tool মরে; তাই ধাপে ধাপে চালু, কাজের ভেতরেই শেখানো, পুরনো পথ বন্ধের তারিখ ঠিক করা।)
**Trap:** Training as a one-hour slide webinar nobody remembers. Train on their real cases, at their desks, in their shift pattern.
**Do not say:** "Users are resistant to change" as a character judgement. Usually the change was under-explained, under-supported, or genuinely worse for them — find out which.

---

## Part 8: AI deployment and evals in a client setting

> 🇧🇩 **সহজ বাংলায়:** নিজের বানানো AI feature আর customer-এর ভেতরে AI চালানো আলাদা। এখানে ভুল উত্তরের খরচ তাদের, data তাদের, সুনাম তাদের। তাই eval মানে তাদের আসল case দিয়ে পরীক্ষা, guardrail মানে বিপজ্জনক জায়গায় বেড়া, আর human review মানে যেখানে ভুল দামি সেখানে মানুষের চোখ।

### Q: How do you evaluate an AI feature with a client?

> 🇧🇩 **সহজ বাংলায়:** তাদের আসল পুরনো case নাও, সঠিক উত্তর কী হওয়া উচিত সেটা তাদের বিশেষজ্ঞকে দিয়ে ঠিক করাও, তারপর system-কে সেই পরীক্ষায় বসাও। Demo-র বেছে নেওয়া উদাহরণে সবাই পাশ করে; আসল case-এর পরীক্ষাই সত্যি বলে।

**What (ki):** An eval set built from the client's real historical cases, with expected behaviour labelled or reviewed by their domain experts, scored before launch and re-scored on every prompt/model/config change.
**Why (keno):** Generic benchmarks say nothing about their documents, vocabulary, edge cases, or risk tolerance. Their cases are the only honest test.
**How (kivabe):**
1. Collect representative cases: common, hard, and known-failure examples; include "should refuse / escalate" cases.
2. Agree scoring: exact fields for extraction, rubric for summaries, citation correctness for retrieval answers, tool-call correctness for agents.
3. Baseline the current human process on the same set where feasible — that is the bar, not perfection.
4. Gate changes on the eval set; track regressions; sample production outputs for ongoing human scoring.
5. Report results with failure examples, not only averages. Averages hide the case that will embarrass them.
**When / When NOT (kokhon):** No launch to end users on vibes. Internal pilot with review can start earlier; external exposure waits for eval evidence proportionate to risk.
**Real-world scenario:** Ticket-triage assistant scored on last quarter's tickets: category accuracy, priority accuracy, and — separately — rate of confidently wrong routing, which the client caps much lower than overall error.
**Interview line:** "I build the eval set from the client's own historical cases, label expected behaviour with their experts, and gate every change on it — averages plus the worst failures, shown openly." (বাংলা মানে: তাদের আসল পুরনো case দিয়ে পরীক্ষা বানাই, বিশেষজ্ঞ দিয়ে উত্তর ঠিক করাই, প্রতিটা বদল সেই পরীক্ষায় পাশ করাই।)
**Trap:** Letting the model grade itself with no human-labelled anchor. Automated judges help scale scoring; they do not replace ground truth.
**Do not say:** Any accuracy number you did not measure on their data. "It felt accurate in the demo" is not a metric.

### Q: Guardrails and human review — where do you draw the line?

> 🇧🇩 **সহজ বাংলায়:** নিয়ম সহজ: ভুলের খরচ যত বেশি, মানুষের চোখ তত আগে। খসড়া লেখায় ভুল সস্তা, টাকা বা অনুমতির সিদ্ধান্তে ভুল দামি। AI প্রস্তাব দেবে, backend নিয়ম যাচাই করবে, দামি জায়গায় মানুষ অনুমোদন দেবে।

**What (ki):** Risk-tiered design: low-risk output flows freely with logging; medium-risk gets human approval; high-risk (money, permissions, external commitments, safety) is never model-decided — model proposes, deterministic backend validates, human approves where required.
**Why (keno):** One visible AI error in a sensitive place can end a deployment that was 99% useful. Guardrails protect the programme, not only the transaction.
**How (kivabe):** Classify actions by reversibility and blast radius. Enforce permissions server-side, validate structured output against schema and business rules, cap tool scope per role, log every model proposal and human decision, design the review UI so approving is faster than doing it manually — or reviewers will rubber-stamp or bypass.
**When / When NOT (kokhon):** Human review everywhere is also failure: slow, expensive, and reviewers stop reading. Tier by risk, and shrink review as eval evidence grows — explicitly, with the client.
**Real-world scenario:** Assistant drafts customer replies (low risk, sampled review), proposes refunds (human approves, backend checks policy and amount), never changes account permissions (not a tool it holds at all).
**Interview line:** "I tier by cost of error: free flow with logging for drafts, human approval for commitments, and the model never holds permissions the backend would not grant anyway." (বাংলা মানে: ভুলের খরচ অনুযায়ী স্তর: খসড়া চলবে, প্রতিশ্রুতিতে মানুষের অনুমোদন, অনুমতির ক্ষমতা model-এর হাতে নয়।)
**Trap:** Prompt-only guardrails ("the prompt says never reveal X"). Authorization lives in code; prompts are advice to a probabilistic system.
**Do not say:** "The model is smart enough to handle it." Smart is not a control. Controls are controls.

### Q: Success metrics for an AI deployment — agree them how?

> 🇧🇩 **সহজ বাংলায়:** Launch-এর আগে লিখে ঠিক করো সাফল্য মানে কী: সময় বাঁচল কত, ভুল কমল কত, কতজন ব্যবহার করছে, খরচ কত। আগে ঠিক না করলে পরে সবাই নিজের পছন্দের সংখ্যা বেছে নেয়, আর তর্ক হয়।

**What (ki):** A small metric set agreed pre-launch: outcome metric (time, cost, error, revenue-adjacent), adoption metric (active users, share of work through the tool), quality metric (eval score, override rate), cost metric (per-case model + infra cost), guardrail metric (complaints, escalations, policy violations).
**Why (keno):** Renewal and expansion decisions are made on these numbers. If you do not define and instrument them, someone else defines them against you.
**How (kivabe):** Baseline before launch, instrument from day one, report on a cadence the sponsor chooses, show distribution and failures alongside averages, and separate "model quality" from "workflow adoption" — different fixes.
**When / When NOT (kokhon):** Do not accept a metric you cannot measure or do not influence (company revenue next quarter) as your success criterion. Negotiate to the level your deployment actually touches.
**Real-world scenario:** "Median time from exception to first action, for the pilot region, vs the four weeks before launch; plus queue adoption rate and override rate." Measurable, attributable, honest.
**Interview line:** "I agree outcome, adoption, quality, cost, and guardrail metrics before launch, baseline them, and report failures next to averages." (বাংলা মানে: Launch-এর আগেই ফলাফল, ব্যবহার, মান, খরচ আর ঝুঁকির মাপ ঠিক করে baseline নিই।)
**Trap:** Vanity metrics: total prompts, total users registered, demo applause. None of these renew contracts.
**Do not say:** A savings figure computed from assumptions you never validated with the client. Show the arithmetic and let them own the assumptions.

---

## Part 9: Stakeholder management

> 🇧🇩 **সহজ বাংলায়:** একই project, তিন ধরনের মানুষ: উপরে sponsor, যিনি টাকা আর সিদ্ধান্ত দেন; মাঝে manager আর IT, যারা অনুমতি আর ঝুঁকি দেখেন; নিচে user, যিনি প্রতিদিন ব্যবহার করবেন। তিনজনের সাথে তিন ভাষায় কথা বলতে হয়, কিন্তু সত্য একটাই থাকতে হয়।

### Q: Executive sponsor — what do they need from you?

> 🇧🇩 **সহজ বাংলায়:** Sponsor code দেখতে চান না। তিনি জানতে চান: টাকার বদলে কী পেলাম, ঝুঁকি কোথায়, পরের সিদ্ধান্ত কী। সংক্ষেপে, সংখ্যায়, সৎভাবে বলো। খারাপ খবর আগে বললে বিশ্বাস বাড়ে, লুকালে একদিন বিস্ফোরণ হয়।

**What (ki):** Outcome progress against the agreed metric, risks and blockers with owners, decisions needed from them, and what happens next — in business language, briefly.
**Why (keno):** Sponsors allocate budget, air cover, and access. They can only defend what they understand.
**How (kivabe):** Regular short update (written, then discussed): metric movement, one user story, top risk, one clear ask. Bring bad news early with a plan; never let them hear it from someone else first.
**When / When NOT (kokhon):** Do not demo features to executives without the outcome frame. Features impress engineers; outcomes keep budgets.
**Real-world scenario:** "Pilot region median response time is down against baseline; adoption is the constraint, not model quality; I need your help retiring the old spreadsheet on the agreed date."
**Interview line:** "Executives get outcome, risk, and the decision I need — briefly, in their language, with bad news early." (বাংলা মানে: উপরের মানুষকে ফলাফল, ঝুঁকি আর দরকারি সিদ্ধান্ত বলি, সংক্ষেপে, খারাপ খবর আগে।)
**Trap:** Overpromising to a sponsor to keep energy up. The bill arrives at renewal.
**Do not say:** Technical jargon as a shield. If you cannot explain it plainly, you may not understand it yet.

### Q: Daily users and IT/security — what do they need?

> 🇧🇩 **সহজ বাংলায়:** User চায় তার কাজ সহজ হোক আর তাকে বোকা না বানানো হোক। IT চায় ঝুঁকি নিয়ন্ত্রণে থাকুক আর রাত তিনটায় তাদের ফোন না বাজুক। দুজনের কাছেই তোমার প্রতিশ্রুতি ছোট, নির্দিষ্ট আর রাখা — এটাই মুদ্রা।

**What (ki):** Users: respect for their expertise, tools that fit the workflow, fast response to friction, training that respects their time. IT/security: complete information, least privilege, predictable change process, no surprises.
**Why (keno):** Either group can quietly end the deployment — users by non-use, IT by non-approval. Both respond to being treated as partners early rather than obstacles late.
**How (kivabe):** Involve a user champion and an IT counterpart from week one, name them in the frame, give both a direct channel to you, and close their issues visibly.
**When / When NOT (kokhon):** Do not route around IT via the sponsor except as a last, transparent escalation on business impact. Winning that battle loses the war.
**Real-world scenario:** IT reviewer flags log retention; instead of arguing, you shorten retention, document it, and the same reviewer later speeds your next request because you were easy to approve.
**Interview line:** "Users get workflow fit and fast friction fixes; IT gets complete information and no surprises — both get involved in week one, not at launch." (বাংলা মানে: User পায় কাজের সাথে মিল আর দ্রুত সমাধান, IT পায় পুরো তথ্য আর চমকহীনতা; দুজনকেই প্রথম সপ্তাহে জড়াই।)
**Trap:** Promising users features product has not committed to, to win popularity on site.
**Do not say:** "IT is blocking us" in front of users or sponsors. Describe the open decision and its owner neutrally.

### Q: Saying no — scope creep and the friendly yes that kills you.

> 🇧🇩 **সহজ বাংলায়:** Customer প্রতিদিন নতুন ছোট অনুরোধ আনবে, সবই যুক্তিসংগত শোনাবে। সব হ্যাঁ বললে মূল কাজটাই শেষ হবে না। না বলার ধরন: হ্যাঁ, তবে এটা নিলে ওটা পিছিয়ে যাবে, কোনটা আগে চান? সিদ্ধান্ত তাদের, হিসাব তোমার।

**What (ki):** Scope management by trade-off, not refusal: every addition priced in time against the frame, sponsor chooses ordering, changes written into the frame with dates.
**Why (keno):** Unpriced yeses convert an FDE into an unbounded bespoke dev team and the original outcome never lands.
**How (kivabe):** Keep a visible backlog with rough sizes. In the weekly update, show what moved in, what moved out. Distinguish defect (fix now), small friction (batch weekly), new scope (sponsor decision).
**When / When NOT (kokhon):** A tiny fix that unblocks daily users is worth breaking plan for; adoption is the metric. A new department's wishlist is not.
**Real-world scenario:** "We can add the second region's queue this week; that moves the audit-log work by a week, which IT needs for go-live. Which do you prefer?" Sponsor picks; you are no longer the villain either way.
**Interview line:** "I rarely say a flat no; I price the request against the frame and let the sponsor choose the trade-off, in writing." (বাংলা মানে: সরাসরি না কম বলি; অনুরোধের দাম হিসাব করে sponsor-কে বেছে নিতে দিই, লিখিতভাবে।)
**Trap:** The heroic all-nighter as a scope strategy. It teaches the organisation that scope is free and burns you out (Part 15).
**Do not say:** "Sure, easy" before checking data, access, and product limits. Easy is a word that ages badly on site.

---

## Part 10: Travel, on-site, remote, visa reality

> 🇧🇩 **সহজ বাংলায়:** এই অংশটা স্বপ্ন না, হিসাব। FDE চাকরিতে প্রায়ই customer-এর শহরে যেতে হয়, কখনো সপ্তাহের পর সপ্তাহ। Remote FDE আছে, কিন্তু কম, আর প্রায়ই নির্দিষ্ট দেশ বা অঞ্চলের ভেতরে সীমাবদ্ধ। আবেদনের আগেই location আর work authorisation-এর লাইনটা পড়ে নেওয়া সবচেয়ে জরুরি কাজ।

### Q: How much travel and on-site work is normal?

> 🇧🇩 **সহজ বাংলায়:** Company ভেদে আলাদা: কোথাও মাসে কয়েক দিন, কোথাও সপ্তাহের বেশিরভাগটাই customer-এর অফিসে। কোনো নির্দিষ্ট সংখ্যা মুখস্থ কোরো না; প্রতিটা posting-এ travel-এর শতাংশ বা on-site শর্ত লেখা থাকে কিনা দেখো, না থাকলে recruiter-কে সরাসরি জিজ্ঞেস করো।

**What (ki):** Varies widely by company, customer type, and region: from mostly-remote with periodic on-sites, to embedded at a customer site most of the week. Government/defence-adjacent and large-enterprise deployments skew on-site; some AI startups run remote-first FDE teams within a region.
**Why (keno):** The role's value is presence: trust, shadowing, and access. Companies price that into location requirements.
**How (kivabe):** Read the posting's location/travel lines literally. Ask the recruiter: base location, travel expectation in practice (not policy), customer region, on-site cadence, time-zone overlap required. Decide your own limits before the loop, not after an offer.
**When / When NOT (kokhon):** Do not accept a role whose travel you already know you cannot sustain, hoping it will soften. It usually hardens around the first big customer.
**Real-world scenario:** Two postings, same title: one "remote within country X, travel up to a stated share", another "based in city Y, embedded with customers in region". These are different lives; apply accordingly.
**Interview line:** "I read location and travel terms literally and confirm practice with the recruiter early, because presence is the product in this role." (বাংলা মানে: Location আর travel-এর শর্ত হুবহু পড়ি, recruiter-এর কাছে আসল চর্চা জেনে নিই; এই চাকরিতে উপস্থিতিই পণ্য।)
**Trap:** Assuming "remote" in a title means remote from anywhere on earth. It almost always means remote within a named country/region for tax, legal, and customer-access reasons.
**Do not say:** "Travel is fine" if it is not, to get through the loop. Mismatch discovered post-offer wastes everyone's months.

### Q: Visa and work authorisation — how should a Dhaka-based engineer think?

> 🇧🇩 **সহজ বাংলায়:** সৎ হিসাব: বেশিরভাগ FDE পদ নির্দিষ্ট দেশে থাকা আর সেখানে কাজের অনুমতি থাকা মানুষের জন্য, কারণ customer-এর অফিসে যাওয়া, data access, কখনো security clearance লাগে। Sponsorship কোথাও কোথাও হয়, কিন্তু ধরে নেওয়া যাবে না। তাই কৌশল: যেখানে eligibility আছে সেখানে জোর, আর পাশাপাশি remote-বান্ধব পথও খোলা রাখা।

**What (ki):** Eligibility is a gate, not a detail: location, work authorisation, customer-site access, and sometimes citizenship/clearance requirements for certain customers. Sponsorship exists at some companies for some roles; it is never safe to assume.
**Why (keno):** Applying where you are ineligible burns time and morale; worse, discovering ineligibility late in a loop feels like failure when it was only ever a filter.
**How (kivabe):**
- Filter postings by location/authorisation lines before investing in preparation for that company.
- Ask the recruiter in the first call, plainly: "I am based in Dhaka, Bangladesh. Is this role open to candidates who would need sponsorship or relocation, or to remote work from Bangladesh?" Accept the answer gracefully.
- Build evidence that travels: public writing, demos, open-source, references — so when an eligible door opens, you are ready.
- Consider adjacent doors: remote product SWE, AI engineering, solutions roles with remote scope, regional companies, and FDE-style work for clients you can serve from Dhaka (freelance/contract deployment work) while building toward the title.
- Never misrepresent location or authorisation. One misrepresentation can blacklist you across an industry that talks to itself.
**When / When NOT (kokhon):** If a posting is silent on sponsorship, asking is legitimate; assuming yes is not.
**Real-world scenario:** A strong candidate spends weeks preparing for a role that required in-country authorisation stated in line three of the posting. The preparation was not wasted — skills transfer — but the targeting lesson is permanent.
**Interview line:** "I check location and authorisation eligibility first and ask the recruiter plainly in the first call, so effort goes where a door can actually open." (বাংলা মানে: আগে eligibility যাচাই করি, প্রথম call-এই সরাসরি জিজ্ঞেস করি, যাতে পরিশ্রম খোলা দরজাতেই যায়।)
**Trap:** Treating visa as a negotiation-stage surprise. It is a screening-stage fact.
**Do not say:** Anything untrue about where you live or your right to work somewhere. Not once, not "temporarily".

### Q: Can FDE work be done remotely at all?

> 🇧🇩 **সহজ বাংলায়:** অংশবিশেষ পারে: discovery call, prototype, eval, documentation — এগুলো remote-এ ভালো হয়। কঠিন অংশ হলো বিশ্বাস, user-এর পাশে বসে কাজ দেখা, আর রাজনীতি বোঝা। তাই remote FDE সাধারণত একই অঞ্চল বা time zone-এর ভেতরে হয়, যাতে দরকারে যাওয়া যায়।

**What (ki):** Remote FDE exists, typically bounded by region/time zone and punctuated by on-site weeks at kickoff, go-live, and trouble moments.
**Why (keno):** Screen-shared shadowing misses the hallway conversation, the paper form, the workaround nobody mentions on a call.
**How (kivabe):** If remote: over-invest in written updates, recorded demos, scheduled user sessions, and planned on-site bursts at the moments trust is formed. Make your work visible without being asked.
**When / When NOT (kokhon):** Fully-remote, any-country FDE postings are rare; verify any such posting carefully on the company's own site before investing hope.
**Real-world scenario:** Kickoff week on site, build weeks remote with daily written updates, go-live week on site again. That rhythm is the common compromise.
**Interview line:** "Remote FDE works when it is regional, written-first, and punctuated by on-site weeks at kickoff and go-live." (বাংলা মানে: Remote FDE চলে যখন অঞ্চল সীমাবদ্ধ, লেখা-নির্ভর, আর শুরু ও go-live-এ সশরীরে যাওয়া যায়।)
**Trap:** Selling yourself as "remote FDE, any time zone, no travel" to companies whose customers require presence. You are arguing with their business model.
**Do not say:** "Presence does not matter, code is code." If you believed that, you would not be applying for this role.

---

## Part 11: The FDE interview loop

> 🇧🇩 **সহজ বাংলায়:** FDE interview সাধারণ SWE loop-এর চেয়ে চওড়া: coding তো আছেই, তার উপর system design, customer scenario, product sense, আর communication। তারা দেখতে চায় তুমি অপরিচিত মানুষের সামনে অগোছালো সমস্যা নিয়ে শান্তভাবে এগোতে পারো কিনা।

### Q: What does the loop usually contain?

> 🇧🇩 **সহজ বাংলায়:** মোটামুটি পাঁচটা অংশ: recruiter-এর সাথে eligibility আর প্রত্যাশা, coding, system design, customer case, আর hiring manager-এর সাথে আচরণ ও product বোঝা। Company ভেদে ক্রম আর জোর বদলায়; recruiter-এর কাছ থেকে format জেনে নেওয়াই বুদ্ধিমানের কাজ।

| Stage | What they test | How to prepare |
|---|---|---|
| Recruiter screen | Eligibility, location/travel, motivation for FDE specifically | Crisp why-FDE story; honest constraints |
| Coding | Correct, clean, communicated problem-solving under time | Timed practice, talk while coding, test your own code |
| System design | Design under customer constraints: data, security, scale that actually matters | Practise constraint-first design (below) |
| Customer case / scenario | Discovery, framing, trade-offs, stakeholder judgement | Sample case in Part 12, aloud, with a timer |
| Product sense | What generalises, what the product should learn | Prepare "patterns I would feed back" thinking |
| Behavioural / manager | Ambiguity, conflict, failure, ownership stories | STAR stories with honest endings |
| Sometimes: presentation / take-home | Written clarity, demo, prioritisation | One-page frame + working slice beats slide volume |

**What (ki):** A wider loop than pure SWE because the job is wider. Exact format varies; ask the recruiter what each stage is and how it is scored.
**Why (keno):** Candidates fail FDE loops by preparing only coding. The case and communication stages carry real weight.
**How (kivabe):** Prepare one story bank (discovery, conflict, failure, scope trade-off, production incident, stakeholder pushback) and reuse it across stages with different emphasis.
**When / When NOT (kokhon):** Do not treat the case as a design exam with one right answer. It is a judgement exam; reasoning aloud is the answer.
**Real-world scenario:** A candidate aces coding, then in the case jumps straight to architecture without asking who the user is. Feedback: "strong engineer, not yet customer-facing." That is a no.
**Interview line:** "I prepare for the whole loop — coding, constrained design, customer case, product sense — because the job itself is that wide." (বাংলা মানে: পুরো loop-এর প্রস্তুতি নিই, কারণ চাকরিটাই অত চওড়া।)
**Trap:** Asking nothing about format and being surprised by a case stage. Recruiters expect format questions.
**Do not say:** "I am applying to FDE and SWE and solutions, whichever." Pick the story for this loop; range reads as unfocused here.

### Q: Coding round for FDE — what is different?

> 🇧🇩 **সহজ বাংলায়:** Coding-এ তারা দেখে তুমি পরিষ্কার, সঠিক code লিখতে পারো কিনা আর ভাবনাটা মুখে বলতে পারো কিনা। FDE-র ক্ষেত্রে data গোছানো, API জোড়া, অগোছালো input সামলানো — এমন বাস্তব কাজের প্রশ্নও আসতে পারে, শুধু algorithm না।

**What (ki):** Still real coding: data structures and algorithms at some companies, practical tasks (parse messy data, build a small API/client, transform records) at others. Communication while coding matters more than in pure SWE loops, because explaining to customers is the job.
**Why (keno):** An FDE who cannot code is a consultant; the title's credibility rests on building.
**How (kivabe):** Clarify input/output and edge cases aloud, state approach before typing, write clean testable code, test with your own cases including ugly ones (nulls, duplicates, malformed rows), narrate trade-offs.
**When / When NOT (kokhon):** Do not silently optimise for ten minutes. A correct, explained solution beats a clever, mute one.
**Real-world scenario:** "Given these two messy CSV exports, produce a reconciled customer list and report conflicts." The winning move is asking what counts as the same customer before writing the join.
**Interview line:** "I clarify the messy edges first, state my approach, then code cleanly and test with ugly cases while narrating trade-offs." (বাংলা মানে: আগে অগোছালো কিনারাগুলো পরিষ্কার করি, তারপর code লিখে খারাপ case দিয়েও পরীক্ষা করি।)
**Trap:** Treating clarifying questions as weakness. In FDE coding, they are the skill being sampled.
**Do not say:** "In real life I would just use a library / AI for this" as a substitute for solving. Mention tools after showing you can do it.

### Q: System design, FDE style — constraints first.

> 🇧🇩 **সহজ বাংলায়:** সাধারণ design প্রশ্নে scale নিয়ে বড় বড় কথা হয়। FDE design-এ আসল প্রশ্ন: customer-এর data কোথায়, access কে দেবে, তাদের পুরনো system-এর সাথে কীভাবে জুড়বে, ব্যর্থ হলে কী হবে। Million user-এর গল্পের আগে এই হিসাব।

**What (ki):** Design inside a named customer's constraints: existing systems, data location and quality, identity/access, deployment boundary, realistic scale, failure modes, rollout and rollback.
**Why (keno):** Interviewers are sampling whether you design for the customer in front of you or recite a generic architecture.
**How (kivabe):** Order of operations: users and workflow → data sources and truth → constraints (security, residency, existing stack) → smallest architecture that works → failure/alerting → rollout plan → what you would measure → what generalises to product.
**When / When NOT (kokhon):** Mention scale honestly: many enterprise deployments are thousands of users and modest throughput, with brutal integration and permission complexity. Designing for imaginary internet scale signals inexperience here.
**Real-world scenario:** "Design document Q&A for a bank's internal policy team." Strong answer starts with document permissions and citation/refusal behaviour, not with vector database brand names.
**Interview line:** "I design constraint-first: workflow, data truth, security boundary, then the smallest architecture, its failure modes, and rollout." (বাংলা মানে: আগে কাজ, data-র সত্য আর security-র সীমানা, তারপর সবচেয়ে ছোট architecture আর ব্যর্থতার পরিকল্পনা।)
**Trap:** Buzzword architecture with no owner, no access model, no failure plan.
**Do not say:** A specific vendor/product claim you cannot defend. Say what property you need and how you would verify a tool provides it.

### Q: Customer case / scenario round — how is it scored?

> 🇧🇩 **সহজ বাংলায়:** Case-এ একটা অগোছালো customer পরিস্থিতি দেওয়া হয়: "একটা hospital আমাদের platform কিনেছে, এখন কী করবে?" তারা দেখে তুমি প্রশ্ন করো কিনা, সমস্যা ছোট করো কিনা, ঝুঁকি চেনো কিনা, আর পরের পদক্ষেপ পরিষ্কার বলো কিনা। একটাই সঠিক উত্তর নেই, কিন্তু ভুল ধরন আছে: প্রশ্ন না করে সমাধানে ঝাঁপ দেওয়া।

**What (ki):** A simulated engagement: ambiguous customer, partial information, interviewer role-playing sponsor/user/IT. Scored on discovery quality, framing, prioritisation, risk awareness, communication, and next steps.
**Why (keno):** It is the closest simulation of the actual job available in an interview.
**How (kivabe):** Use the spine: clarify goal and owner → discovery questions → frame one-page → smallest slice → data/access/security checks → prototype plan → metrics → risks and trade-offs → what you would feed back to product. Say your assumptions aloud and invite correction.
**When / When NOT (kokhon):** If the interviewer pushes ("the CEO wants it live in two weeks"), do not collapse or stonewall: price the trade-off, propose the safe slice that fits, name what must be true.
**Real-world scenario:** See Part 12 for a full worked case with hostile follow-ups.
**Interview line:** "In a case I earn the right to propose by discovering first: owner, pain, data, constraints — then the smallest slice with metrics and risks named." (বাংলা মানে: Case-এ আগে discovery করে প্রস্তাবের অধিকার অর্জন করি, তারপর ছোট slice, মাপ আর ঝুঁকিসহ।)
**Trap:** Solving the stated request literally without asking why. That is the one move this round exists to catch.
**Do not say:** "It depends" and stop. Say what it depends on, ask, then decide with stated assumptions.

### Q: Product sense — the feedback loop back to product.

> 🇧🇩 **সহজ বাংলায়:** FDE শুধু customer-এর কাজ করে না, product team-কেও শেখায়: কোন জিনিসটা প্রতিটা customer-এর কাছে হাতে বানাতে হচ্ছে, সেটাই পরের product feature। এই চোখটা না থাকলে তুমি দামি bespoke developer, থাকলে তুমি product-এর গোয়েন্দা।

**What (ki):** Noticing repeatable patterns across deployments, distinguishing one customer's quirk from a missing product primitive, and reporting it with evidence: how often, what it cost, what the workaround was.
**Why (keno):** This loop is the economic justification for FDEs. Without it, every deployment costs the same forever.
**How (kivabe):** Keep a field-notes habit: friction log, workaround log, "built it by hand again" log. Report patterns with counts and customer impact, propose the smallest product change, and accept product's no gracefully when priorities differ.
**When / When NOT (kokhon):** Do not promise customers that your feedback becomes a feature. Promise that it will be heard with evidence attached.
**Real-world scenario:** Third deployment hand-building the same audit-log export → product ticket with three customers' requirements → primitive shipped → fourth deployment saves a week.
**Interview line:** "I log every hand-built workaround; when it repeats, that is a missing product primitive, and I report it with counts and cost." (বাংলা মানে: হাতে বানানো জোড়াতালি লিখে রাখি; বারবার হলে সেটাই product-এর ঘাটতি, হিসাবসহ জানাই।)
**Trap:** Hoarding customer knowledge as personal job security. The role rewards making yourself progressively less necessary per deployment type.
**Do not say:** "Product team never listens" as an interview story. Show how you made listening easy: evidence, sizing, trade-offs.

---

## Part 12: Sample customer case walkthrough

> 🇧🇩 **সহজ বাংলায়:** নিচের case-টা কাল্পনিক, অনুশীলনের জন্য। আসল company বা customer-এর গল্প না। ধরনটা শেখো: প্রশ্ন, framing, ছোট slice, data আর security, metric, ঝুঁকি। Interview-তে সংখ্যা বানাবে না; যা জানো না তা জিজ্ঞেস করবে বা ধারণা বলে চালাবে।

### The prompt (hypothetical)

"A regional logistics company has bought our AI platform. The COO wants to 'use AI to fix customer support'. You are the FDE. You have a first meeting tomorrow. Walk me through your first month."

### Minute 0–5: Do not solve. Clarify the engagement.

> 🇧🇩 **সহজ বাংলায়:** প্রথমেই সমাধান না। কে কিনেছে, কে ব্যবহার করবে, সাফল্য মানে কী, সময় আর বাজেটের সীমা কী — এগুলো জানো।

- "Who signed, who will use this daily, and who can say no?" (Sponsor, user, gatekeeper.)
- "What does 'fix support' mean in numbers today: ticket volume, response time, resolution time, cost per ticket, customer complaints? Which one hurts most?"
- "What systems hold tickets, orders, shipment status? Who owns access?"
- "What must the AI never do?" (Promise refunds? Quote delivery dates? See payment data?)
- State your plan shape: "Week one discovery, then a framed slice we agree, prototype with real tickets, measure, then productionise. I will not propose the build today because I do not yet know the problem."

**Interview line:** "Before proposing anything, I need the owner, the painful metric, the data sources, and the never-do list." (বাংলা মানে: প্রস্তাবের আগে মালিক, ব্যথার মাপ, data-র উৎস আর নিষেধের তালিকা চাই।)

### Week 1: Discovery

> 🇧🇩 **সহজ বাংলায়:** Support agent-দের পাশে বসো, পুরনো ticket পড়ো, কোথায় সময় যায় গুনো। COO-র ধারণা আর agent-এর বাস্তবতা মিলিয়ে দেখো।

- Shadow agents across shifts; read a sample of recent tickets end-to-end.
- Categorise tickets by type, frequency, handling time, escalation reason. (Counts from their data, not guesses.)
- Interview: COO (outcome), support lead (workflow), two agents (pain), IT (access/security), one person who handles complaints (failure cost).
- Inventory data: ticket system, order/shipment APIs, help-centre articles, identity/SSO, retention rules.
- Likely discovery shape (state as hypothesis to verify): a large share of tickets are "where is my shipment" and address changes; agents re-type order IDs between systems; answers exist in shipment data, not in documents. So the build may be tool-assisted drafting with live shipment lookup, not document chat.

### End of week 1: The one-page frame

> 🇧🇩 **সহজ বাংলায়:** এক পাতায় লিখে সবাইকে রাজি করাও। এটাই তোমার চুক্তি।

| Frame item | Example content (hypothetical) |
|---|---|
| User | Support agents handling shipment-status tickets |
| Pain | Re-typing IDs, hunting status across systems, slow first response |
| First slice | Assistant drafts reply with live shipment status; agent edits and sends |
| Metric | Median handling time for this ticket type vs baseline; agent override/edit rate |
| Guardrails | No refund promises, no delivery-date guarantees beyond carrier data, human sends every reply in pilot |
| Data needed | Ticket queue fields, shipment status API, help articles; no payment data |
| Non-goals | Full auto-reply, phone channel, other ticket types in pilot |
| Owner / decider | Support lead (daily), COO (sponsor), IT (access) |
| First value date | Prototype with agents in week 2–3, subject to access |

### Weeks 2–3: Prototype + evals

> 🇧🇩 **সহজ বাংলায়:** আসল পুরনো ticket দিয়ে পরীক্ষা বানাও, তারপর agent-দের হাতে ছোট সংস্করণ দাও। তারা ব্যবহার করুক, তুমি দেখো।

- Build eval set from historical tickets of the chosen type, expected draft behaviour reviewed by support lead; include should-escalate cases.
- Prototype: draft generation grounded in shipment tool lookup, citations to status source, structured fields validated in backend, agent approves/edits/sends.
- Daily friction log with agents; fix the top friction within days, visibly.
- Parallel track: security review package (data flow, fields, retention, model provider terms), SSO/roles, logging.

### Week 4: Measure, decide, productionise or reframe

> 🇧🇩 **সহজ বাংলায়:** সংখ্যা দেখাও, ব্যর্থ case-ও দেখাও। তারপর সিদ্ধান্ত: বড় করা, বদলানো, নাকি বন্ধ করা। তিনটাই সৎ উত্তর হতে পারে।

- Report: handling time vs baseline, edit/override rate, eval scores with worst failures, agent feedback, cost per assisted ticket (measured, with arithmetic shown).
- Go-live criteria check: access model tested, alerts owned, runbook, training, rollback.
- Expansion options priced: next ticket type, auto-send for narrow low-risk subset (only with eval evidence + explicit client risk acceptance), or stop.
- Product feedback: what you hand-built that the platform should own (e.g. shipment-status connector pattern, eval template for support drafting).

### Hostile follow-ups and calm answers

> 🇧🇩 **সহজ বাংলায়:** Interviewer চাপ দেবে। চাপে ভেঙে পড়া বা মিথ্যা প্রতিশ্রুতি দেওয়া — দুটোই খারাপ। হিসাব দেখিয়ে বিকল্প দাও।

**"COO wants full auto-reply live in two weeks. What do you say?"**
"I understand the pressure. Auto-send without eval evidence risks wrong promises to customers at scale. What I can do in two weeks is agent-approved drafts for the top ticket type, measured. If override rates and eval scores meet thresholds we agree together, we expand autonomy in steps. If you still want auto-send on that date, I need that risk accepted explicitly, in writing, with the guardrails we can enforce." (বাংলা মানে: চাপ বুঝি, কিন্তু প্রমাণ ছাড়া auto-send ঝুঁকি; দুই সপ্তাহে মাপা draft দিতে পারি, ঝুঁকি নিলে লিখিতভাবে নিন।)

**"Agents hate it and refuse to use it."**
"Then I have a workflow or trust problem, not a model problem. I would shadow again, find where it slows them or embarrasses them, fix the top friction fast, and involve the sceptical agent as a design partner. If it genuinely makes their work worse, I will say so to the sponsor with evidence rather than forcing adoption." (বাংলা মানে: তাহলে সমস্যা workflow বা বিশ্বাসে; আবার দেখে, সবচেয়ে বড় বাধা সরিয়ে, সত্যি খারাপ হলে প্রমাণসহ বলব।)

**"IT says data cannot leave our environment."**
"Then we design inside that boundary: deployment model, model endpoint options your security team approves, logging that stays in-boundary. I need to verify what our product supports in that model before promising dates, and I will confirm in writing." (বাংলা মানে: তাহলে সীমানার ভেতরেই design; product সেটা সমর্থন করে কিনা যাচাই করে লিখিতভাবে জানাব, আগে প্রতিশ্রুতি না।)

**"The eval scores are mediocre. Do you launch?"**
"Not to customers. Mediocre on their own cases means the pilot stays internal with human approval while we fix retrieval, data, or scope. Launching anyway spends the client's trust, which is the asset this role protects." (বাংলা মানে: Customer-এর সামনে না; ভেতরে মানুষের অনুমোদনে রেখে ঠিক করব।)

**"Why not just fine-tune a model on their tickets?"**
"Fine-tuning teaches style and format; it does not give live shipment status or permission-aware answers. The bottleneck here is grounded data and workflow, so retrieval plus tools plus evals first. If a behaviour gap remains after that, we can discuss fine-tuning with evidence." (বাংলা মানে: Fine-tune ধরন শেখায়, live data দেয় না; আগে grounding আর workflow।)

**Trap in this case:** Inventing ticket volumes, savings, or accuracy. Every number above is either measured from their data during discovery or labelled hypothetical in practice. In the interview, say "I would measure X" instead of stating X.
**Do not say:** "I would build an AI agent that handles support end-to-end." Unbounded agent language, no owner, no guardrails, no metric — the exact failure this round screens for.

```mermaid
flowchart LR
    A["Clarify owner + metric"] --> B["Shadow + ticket counts"]
    B --> C["One-page frame agreed"]
    C --> D["Eval set from history"]
    D --> E["Agent-approved draft prototype"]
    E --> F["Measure vs baseline"]
    F --> G{"Evidence strong?"}
    G -->|Yes| H["Productionise, expand in steps"]
    G -->|No| I["Fix scope/data or stop, in writing"]
```

---

## Part 13: Why Riaz fits — honestly, and gaps to close

> 🇧🇩 **সহজ বাংলায়:** এই অংশে বানানো গল্প নেই। যা সত্যি আছে তাই বলবে, যা নেই তা নিজে আগে বলবে। Interviewer-রা ফাঁক খুঁজে বের করবেই; নিজে বললে সেটা সততা, তারা বের করলে সেটা লুকানো।

### Q: What is your honest FDE fit story?

> 🇧🇩 **সহজ বাংলায়:** তোমার শক্তি: client-এর কাজ সরাসরি করা, ব্যবসার system (ERP ধরনের কাজ) বোঝা, AI voice receptionist-এর মতো end-to-end AI product বানানো, আর স্বাধীনভাবে পুরো delivery-র দায় নেওয়া। এগুলোই FDE-র কাঁচামাল: অগোছালো সমস্যা, আসল user, পুরো সমাধান।

**What (ki):** Evidence you can actually defend, described generically without invented metrics:
- **Direct client work as an independent senior engineer:** taking ambiguous requests, clarifying scope, delivering, and being the person the client calls — the stakeholder muscle FDE requires.
- **Business systems / ERP-style work:** workflows where data, roles, permissions, and money-adjacent correctness matter; modelling business objects and rules, not just screens.
- **AI voice receptionist work (Riley):** a real-time AI system where the model must be grounded in real availability/data, latency and failure behaviour matter, and a wrong answer reaches a real caller — guardrails and evals thinking, learned from building, described without invented numbers.
- **End-to-end delivery:** frontend, backend, database, deployment, and the unglamorous production details, owned by one person — exactly the breadth an embedded engineer needs when there is no team to hand off to.
- **Independent working:** self-direction, written communication, and accountability without a manager structuring the day.
**Why (keno):** FDE hiring managers buy demonstrated ambiguity tolerance plus building skill. Your history, told plainly, is that combination.
**How (kivabe):** Structure each story: situation → ambiguity → what you clarified → what you built → how you knew it worked → what you would do differently. Prepare three: client ambiguity, AI system grounding/failure, production problem under pressure.
**When / When NOT (kokhon):** Claim only what you can defend under follow-up questions. If a number was not measured, say how you would measure it now.
**Real-world scenario:** "A client asked for a feature; after talking to the people doing the work, the real problem was upstream in their data entry. I built the smaller fix first and we measured before expanding." (Use your real version of this shape; do not borrow this sentence as fact.)
**Interview line:** "My background is client-facing end-to-end delivery — business systems and a real-time AI voice product — so ambiguity, stakeholders, and production ownership are my normal, not a stretch." (বাংলা মানে: Client-এর সামনে পুরো delivery, ব্যবসার system আর real-time AI voice — অস্পষ্টতা আর দায়িত্বই আমার স্বাভাবিক কাজ।)
**Trap:** Overselling scale or impact you cannot evidence. One caught exaggeration poisons every true thing you said.
**Do not say:** Employer or client claims that are not accurate, launched/sold claims for anything not launched, or metrics from memory you never measured.

### Q: What are your gaps, and how are you closing them?

> 🇧🇩 **সহজ বাংলায়:** ফাঁকগুলো নিজে বলো: বড় enterprise customer-এর ভেতরে embedded থাকার অভিজ্ঞতা নেই, তাদের security review আর procurement-এর ধরন সরাসরি দেখোনি, FDE title-এ কাজ করোনি, আর location/visa eligibility অনেক পদের জন্য বাধা। প্রতিটার পাশে বলো কী করছ: পড়া, অনুশীলন, ছোট deployment ধরনের কাজ, eligibility অনুযায়ী আবেদন।

**What (ki):** Named gaps with a closing plan:
| Gap | Honest statement | Closing action |
|---|---|---|
| No FDE title / no large-enterprise embedding | "I have done FDE-shaped work for clients, not inside a Fortune-scale customer as a vendor's engineer." | Study deployment patterns; seek client work with discovery + production ownership; write up case-style retrospectives |
| Enterprise security/procurement process | "I know the concepts; I have not run a big customer's review board." | Learn the artefacts: data-flow, DPA basics, SSO/SAML, audit logging; practise the review package |
| Scale of data/platform depth | "My systems are real but not hyperscale." | Deepen data engineering: pipelines, quality checks, warehouse modelling; be precise about what scale you have handled |
| Location / authorisation | "I am based in Dhaka; I check eligibility first and ask plainly." | Target eligible/remote-regional roles; build public evidence; adjacent remote roles meanwhile |
| Travel/on-site proof | "I have not done sustained customer-site embedding." | State your real travel availability; do not promise what you cannot sustain |
**Why (keno):** Self-named gaps with plans read as seniority. Discovered gaps read as concealment.
**How (kivabe):** Volunteer the relevant gap before the follow-up forces it, pair it with the plan, then return to evidence of the adjacent strength.
**When / When NOT (kokhon):** Do not confess irrelevant weaknesses or perform humility. Name job-relevant gaps, briefly, with motion.
**Real-world scenario:** "I have not sat inside a large bank's security review. Here is the review package I would prepare, and here is the closest process I have run with a client." Then show the artefact thinking from Part 7.
**Interview line:** "I have done FDE-shaped work without the title or the enterprise setting; here are the gaps that leaves and what I am doing about each." (বাংলা মানে: Title আর enterprise পরিবেশ ছাড়া FDE-ধাঁচের কাজ করেছি; ফাঁকগুলো এই, আর প্রতিটার জন্য এই করছি।)
**Trap:** "My only weakness is I work too hard." Everyone in the room stops believing you.
**Do not say:** "Visa will not be a problem" unless you know that to be true for that role. Say what is true and ask what they can do.

### Q: Why FDE, why not pure SWE — your motivation answer.

> 🇧🇩 **সহজ বাংলায়:** উত্তরটা যেন সত্যি হয়: তুমি user-এর পাশে থেকে সমস্যা দেখতে, দ্রুত বানাতে, ফলাফল মাপতে পছন্দ করো — শুধু ticket ধরে code লিখতে না। টাকা বা title-এর কথা প্রধান যুক্তি বানিও না, যদিও সেগুলো বাস্তব।

**What (ki):** A motivation rooted in the work itself: proximity to users, ambiguity, visible outcomes, variety across problems — with eyes open about travel, context-switching, and less deep-codebase time.
**Why (keno):** Attrition in FDE comes from people who wanted SWE with a premium title. Interviewers screen for that.
**How (kivabe):** Give one concrete moment from your work where being close to the user changed what you built, then name the trade-offs you accept.
**When / When NOT (kokhon):** If on reflection you prefer deep product engineering, say so and apply there. A mismatched FDE year helps nobody.
**Real-world scenario:** "The best week of my last project was watching users work and deleting half my planned feature list. I want more of that, deliberately."
**Interview line:** "I do my best work close to the user, where the problem is still ambiguous and the outcome is measurable — that is the FDE job, including its travel and trade-offs." (বাংলা মানে: User-এর কাছে, অস্পষ্ট সমস্যা আর মাপা যায় এমন ফলাফলেই আমার সেরা কাজ; travel আর trade-offসহই চাই।)
**Trap:** "I love people" with no evidence, or "I hate meetings" anywhere in the same conversation.
**Do not say:** "FDE pays more, so here I am." Compensation matters; as a stated primary motive it predicts churn.

---

## Part 14: Who hires FDEs, pay reality

> 🇧🇩 **সহজ বাংলায়:** নামগুলো উদাহরণ, প্রতিশ্রুতি না। কোন company এখন কোন পদে লোক নিচ্ছে সেটা তাদের নিজের careers page-এ যাচাই না করে বিশ্বাস কোরো না, আর interview-তেও বানিয়ে বলো না।

### Q: Which kinds of companies hire FDEs?

> 🇧🇩 **সহজ বাংলায়:** মূলত তিন ধরন: data/AI platform company যাদের customer বড় ও জটিল, AI lab ও model company যাদের enterprise deployment লাগে, আর startup যাদের product শক্তিশালী কিন্তু plug-and-play না। Palantir ধাঁচটার সবচেয়ে পরিচিত উদাহরণ; OpenAI, Anthropic, Scale, Databricks-এর মতো নাম এই আলোচনায় আসে — তবে বর্তমান পদ, location আর eligibility প্রতিবার যাচাই করতে হবে।

**What (ki):** Role-pattern examples commonly discussed in the market include Palantir (the best-known origin of the modern FDE model), AI companies such as OpenAI and Anthropic (enterprise deployment of models), data/AI platform companies such as Databricks and Scale, plus a long tail of startups selling complex platforms into enterprises. This is a map of *where the role type exists*, not a claim about any current opening.
**Why (keno):** Targeting by company type tells you what the deployment looks like: data platform → integration/ontology weight; model company → use-case design, evals, guardrails weight; startup → breadth, speed, less support structure.
**How (kivabe):** For each target: verify on their careers page — role exists, location, travel, authorisation, customer type, technical stack. Tailor your story bank to that deployment flavour.
**When / When NOT (kokhon):** Do not quote a company's customers, revenue, headcount, or hiring plans from memory or social media. If you cannot source it from their own material, do not state it.
**Real-world scenario:** Same candidate, two applications: platform company emphasises data modelling and pipelines; model company emphasises evals, guardrails, and use-case discovery. One story bank, two emphases.
**Interview line:** "I target by deployment flavour — data platform, model deployment, or startup platform — and verify role, location, and eligibility on the company's own page before applying." (বাংলা মানে: Deployment-এর ধরন অনুযায়ী লক্ষ্য ঠিক করি, আবেদনের আগে তাদের নিজের page-এ পদ, location আর eligibility যাচাই করি।)
**Trap:** Applying to a famous name with no eligible role while ignoring a lesser-known company with a real, eligible opening.
**Do not say:** "I heard you are hiring many FDEs" unless they published it. Hearsay in an interview reads as carelessness.

### Q: Salary and compensation reality — what can you honestly say?

> 🇧🇩 **সহজ বাংলায়:** সাধারণ ধাঁচ: FDE পদে প্রায়ই একই স্তরের SWE-র তুলনায় premium থাকে, কারণ travel, customer-এর চাপ আর দুর্লভ মিশ্র দক্ষতা। কিন্তু কোনো নির্দিষ্ট সংখ্যা এই ফাইলে নেই, কারণ সংখ্যা দেশ, শহর, company আর স্তর অনুযায়ী বদলায়। সংখ্যা জানতে হলে বর্তমান posting আর বিশ্বাসযোগ্য বাজার তথ্য যাচাই করো।

**What (ki):** FDE compensation often carries a premium over comparable SWE roles at the same company, reflecting travel, customer pressure, and a rarer skill mix; structure (base, equity, bonus) and level bands vary by company and location. No specific figures are stated here because unverified numbers would be slop.
**Why (keno):** Quoting invented or stale numbers in negotiation or interviews destroys credibility and can anchor you wrongly.
**How (kivabe):** Research per target: posting ranges where published, reputable compensation databases for that city/level, recruiter conversation about band and structure. Negotiate on total compensation and level, with your evidence of scope.
**When / When NOT (kokhon):** Do not state an expected salary before understanding location, level, and structure — a Dhaka-remote number and a customer-city on-site number are different universes.
**Real-world scenario:** Asked early for expectations: "I would like to understand the level, location, and structure first; I am looking for a package in line with the band for this role and location, and I am happy to discuss once we know it is a fit."
**Interview line:** "FDE roles often carry a premium for travel and customer pressure; I research the band per company and location rather than quoting a generic number." (বাংলা মানে: Travel আর customer-চাপের জন্য প্রায়ই premium থাকে; company আর location অনুযায়ী band যাচাই করি, বানানো সংখ্যা বলি না।)
**Trap:** Anchoring to a social-media salary screenshot from another country, level, and year.
**Do not say:** Any specific company's pay as fact unless you sourced it from their posting or a verifiable disclosure.

---

## Part 15: Career traps

> 🇧🇩 **সহজ বাংলায়:** FDE ভালো চাকরি, কিন্তু ফাঁদও আছে: support হয়ে যাওয়া, সীমাহীন scope, product থেকে বিচ্ছিন্ন হয়ে পড়া, আর travel-এ পুড়ে যাওয়া। ফাঁদগুলো আগে চিনলে এড়ানো যায়।

### Q: Trap 1 — becoming support / bespoke dev team.

> 🇧🇩 **সহজ বাংলায়:** Customer তোমাকে পেয়ে গেলে সব ছোট কাজ তোমার ঘাড়ে আসবে: password reset থেকে report বানানো। সেগুলোতে ডুবে গেলে আসল deployment-এর কাজ হবে না, আর তোমার মূল্যও কমবে।

**What (ki):** Drift from outcome owner to ticket queue: password resets, one-off reports, unrelated feature requests, permanent on-call for one customer.
**Why (keno):** It feels helpful and is career-expensive: no outcome, no product learning, no exit.
**How (kivabe):** Agree support boundaries and handover early: what FDE owns, what customer IT owns, what vendor support owns, with response expectations. Track your time split; raise drift with data to your manager and sponsor.
**When / When NOT (kokhon):** Helping in a genuine incident builds trust. Owning the queue forever destroys the role.
**Real-world scenario:** Weekly report shows 60% of FDE hours on unrelated tickets; sponsor agrees to route them to support and protect deployment time. Data makes the conversation easy.
**Interview line:** "I agree support boundaries and handover at the start, and I track my time split so drift gets raised with data, not resentment." (বাংলা মানে: শুরুতে support-এর সীমানা ঠিক করি, সময়ের হিসাব রাখি, যাতে সরে যাওয়া তথ্য দিয়ে বলা যায়।)
**Trap:** Hero identity: being indispensable to one customer feels like security and is actually a cage.
**Do not say:** "I will do whatever the customer asks." That is not customer focus; it is scope abdication.

### Q: Trap 2 — scope creep and the never-ending deployment.

> 🇧🇩 **সহজ বাংলায়:** Deployment-এর শেষ না থাকলে তুমি এক customer-এর কাছেই আটকে যাবে, নতুন কিছু শিখবে না, promotion-এর গল্পও হবে না। প্রতিটা engagement-এর সাফল্যের সংজ্ঞা আর বিদায়ের শর্ত শুরুতে থাকা উচিত।

**What (ki):** No agreed outcome, no exit criteria, endless additions; you become permanent staff augmentation.
**Why (keno):** Careers compound on completed outcomes and varied problems. One endless deployment provides neither.
**How (kivabe):** Frame with metric + review date + handover plan. At review: expand deliberately, hand over, or close — in writing. Raise tenure concerns with your manager early, with the outcome record attached.
**When / When NOT (kokhon):** Long deployments at strategic customers can be excellent if scope and learning keep growing. Length is not the trap; stagnation is.
**Real-world scenario:** Month nine, same queue, no new scope: the honest conversation is handover to customer team + your move to the next deployment, framed as success, not abandonment.
**Interview line:** "Every engagement needs a metric, a review date, and a handover plan, so success has an exit and my learning keeps compounding." (বাংলা মানে: প্রতিটা কাজে মাপ, পর্যালোচনার তারিখ আর handover পরিকল্পনা থাকবে, যাতে সাফল্যের বিদায় থাকে।)
**Trap:** Measuring your worth by how long a customer keeps you.
**Do not say:** "I stayed three years because they needed me" without an outcome story. Interviewers hear stagnation.

### Q: Trap 3 — no product feedback loop, skills narrowing.

> 🇧🇩 **সহজ বাংলায়:** শুধু এক customer-এর অদ্ভুত system শিখলে তোমার দক্ষতা সরু হয়ে যাবে। Product team-এর সাথে যোগাযোগ, অন্য deployment-এর গল্প, আর নিজের engineering গভীরতা — এগুলো ধরে রাখতে হয় ইচ্ছে করে।

**What (ki):** Isolation from product engineering: your patterns never generalise, your stack knowledge dates, promotion cases weaken.
**Why (keno):** FDE value to the company and to your next employer is pattern recognition across customers plus current engineering depth.
**How (kivabe):** Field-notes habit (Part 11), regular product-team sync, internal demos, contributing fixes/primitives upstream where allowed, deliberate study time protected like a customer meeting.
**When / When NOT (kokhon):** Do not let "customer urgency" consume 100% of weeks for quarters. Urgency is real; so is skill decay.
**Real-world scenario:** An FDE who writes a monthly pattern memo becomes the person product consults on roadmap — visibility no single deployment provides.
**Interview line:** "I protect the product feedback loop and my own depth deliberately, or the role narrows into one customer's quirks." (বাংলা মানে: Product-এর সাথে যোগাযোগ আর নিজের গভীরতা ইচ্ছে করে ধরে রাখি, নইলে দক্ষতা সরু হয়ে যায়।)
**Trap:** Becoming the world's expert in one customer's legacy system and nothing else.
**Do not say:** "I do not need to keep up with engineering trends; I am customer-facing." The title contains Engineer.

### Q: Trap 4 — travel burnout and boundary collapse.

> 🇧🇩 **সহজ বাংলায়:** প্রতি সপ্তাহে অন্য শহর, রাতে customer-এর message, সপ্তাহান্তে build — এভাবে কয়েক মাসেই পুড়ে যাবে। সীমানা দুর্বলতা না; টিকে থাকার শর্ত। কোন travel তুমি সত্যি পারবে সেটা শুরুতেই সৎভাবে ঠিক করো।

**What (ki):** Sustained travel, always-on customer access, heroic hours, blurred home life — leading to exhaustion and quiet quitting or abrupt exit.
**Why (keno):** Burned-out FDEs make judgement errors in front of customers, where errors are most visible.
**How (kivabe):** Know your real travel capacity before accepting; negotiate cadence where possible; protect sleep and days off on the road; set response-time expectations with customers kindly and early; tell your manager when load is unsustainable, with data, before collapse.
**When / When NOT (kokhon):** Short intense pushes at go-live are normal. Permanent intensity is a management problem to raise, not a character test to pass silently.
**Real-world scenario:** "I can do two weeks on site per month sustainably; weekly cross-country travel I cannot. Here is how I would cover the customer well within that." Said pre-offer, this is professionalism. Said post-collapse, it is a resignation.
**Interview line:** "I state my sustainable travel capacity honestly up front and protect recovery on the road, because judgement in front of customers is the product." (বাংলা মানে: টেকসই travel-এর সীমা শুরুতেই সৎভাবে বলি; customer-এর সামনে বিচারবুদ্ধিই পণ্য।)
**Trap:** Competing on suffering with other FDEs.
**Do not say:** "I have no limits, I will do whatever it takes." Experienced managers hear a future burnout and a judgement risk.

```mermaid
flowchart TD
    A["FDE traps"] --> B["Support drift<br/>fix: boundaries + time data"]
    A --> C["Scope creep<br/>fix: frame + review date"]
    A --> D["No product loop<br/>fix: field notes + upstream"]
    A --> E["Travel burnout<br/>fix: honest capacity + recovery"]
    B --> F["Outcome owner, not ticket queue"]
    C --> F
    D --> F
    E --> F
```

---

## Drills (answer aloud, then check)

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা drill মুখে বলো, তারপর উত্তরের ধরন মিলিয়ে দেখো। হুবহু মুখস্থ না, ধরনটা ঠিক আছে কিনা সেটাই আসল।

1. **"What is an FDE?"** (60 seconds) → Embedded product-company engineer, owns working outcome in customer environment, feeds product. Not support, not sales.
2. **"FDE vs solutions engineer?"** → Accountability axis: proves/designs vs builds/owns outcome.
3. **"Customer wants a chatbot. First move?"** → Discovery: last failure story, who, frequency, cost, workaround, owner, metric. No build proposal yet.
4. **"How do you prototype fast?"** → Thinnest slice, real data, shortcuts listed, real user watched, feedback loop visible.
5. **"Their data is a mess."** → Profile, source of truth, pipeline with quality checks, quarantine bad records, show counts kindly.
6. **"IT blocks data access."** → Complete review package, least privilege, purpose per field, sponsor escalation on business impact, no end-runs.
7. **"AI accuracy?"** → Eval set from their cases, expert-labelled, gate changes, report failures with averages, no invented numbers.
8. **"CEO wants auto-send in two weeks."** → Price risk, offer measured agent-approved slice, autonomy in steps, written risk acceptance if they insist.
9. **"Users refuse the tool."** → Shadow again, friction/trust diagnosis, fix top friction, champion, honest report if it is genuinely worse.
10. **"Why you, why FDE?"** → Client end-to-end delivery + business systems + AI voice grounding; gaps named with plans; eligibility checked plainly.
11. **"Design document Q&A for a bank."** → Permissions, citations/refusal, residency, evals first; architecture second; rollout and failure plan included.
12. **"Scope keeps growing."** → Price against frame, sponsor chooses trade-off, written change, review date protected.

## Do-not-say list

> 🇧🇩 **সহজ বাংলায়:** এই লাইনগুলো বললে interview সেখানেই দুর্বল হয়ে যায়। কেন খারাপ সেটাও বুঝে নাও, শুধু মুখস্থ কোরো না।

| Do not say | Why it hurts | Say instead |
|---|---|---|
| "FDE is support / pre-sales with a fancy title" | You do not want the job | The accountability definition (Part 1) |
| "I just want to code, no customer work" | Wrong role | Apply to SWE, or show customer evidence |
| "Tell me requirements, I will build exactly that" | Order-taking, scope trap | Discovery + frame first |
| "It is just a prototype" (users depend on it) | Production denial | Name productionisation checklist |
| "Security review is paperwork" | IT trust destroyed | Review package, least privilege |
| "The model is smart enough" | No controls thinking | Risk tiers, backend validation, human approval |
| Any accuracy/savings number unmeasured | Credibility, once | "I would measure it by…" with method |
| "Other customers accepted this" | Pressure, confidentiality smell | Their risk, their decision, your evidence |
| "Travel / visa is no problem" (untrue) | Late-stage collapse, dishonesty | True capacity + plain eligibility question |
| "I heard you are hiring / paying X" | Unverified hearsay | Verify on their page; ask recruiter |
| "Users are resistant / IT is blocking" | Blame language | Friction diagnosis, open decision + owner |
| "I will do whatever the customer asks" | Scope abdication | Trade-offs priced, sponsor chooses |

## Exit checklist (say each out loud without notes)

> 🇧🇩 **সহজ বাংলায়:** নিচের প্রতিটা লাইন না দেখে মুখে বলতে পারলে এই ঘরটা শেষ। যেটায় আটকাবে, সেই Part-এ ফিরে যাও।

- [ ] FDE definition in one sentence, plus FDE vs SWE vs solutions vs sales vs consultant by accountability.
- [ ] Why AI companies hire FDEs: models rented, outcomes built; integration/evals/adoption.
- [ ] A realistic FDE week and how trust is earned as an outsider.
- [ ] Eight discovery questions, in order, without reading.
- [ ] One-page frame contents and how conflicts get decided.
- [ ] Prototype rules: thin slice, real data, shortcuts listed, never fake outputs.
- [ ] Messy data playbook: profile, source of truth, pipeline, quality checks, quarantine.
- [ ] Ontology-ish modelling in plain words, scoped to one workflow.
- [ ] Productionising checklist; VPC/deployment boundary questions for week one.
- [ ] Security review package contents; least privilege; purpose per field.
- [ ] Change management: phased rollout, champions, retire old path.
- [ ] Client evals: their cases, expert labels, gating, failure reporting.
- [ ] Guardrail tiers by cost of error; model proposes, backend validates, human approves.
- [ ] Success metrics: outcome, adoption, quality, cost, guardrail — baselined pre-launch.
- [ ] Stakeholder languages: sponsor, user, IT; saying no via priced trade-offs.
- [ ] Travel/remote/visa reality, stated honestly for your own situation.
- [ ] Interview loop stages and what each scores; coding and design, FDE style.
- [ ] The sample case spine in five minutes, with hostile follow-ups answered calmly.
- [ ] Your fit story with defensible evidence; your gaps with closing plans.
- [ ] Company types and pay reality without invented openings or numbers.
- [ ] Four career traps and their fixes.

> 🇧🇩 **শেষ কথা:** FDE হওয়া মানে শুধু ভালো engineer হওয়া না; অপরিচিত জায়গায়, অগোছালো সমস্যা নিয়ে, মানুষের বিশ্বাস ধরে রেখে, চলমান ফলাফল বানানো। তোমার client কাজ আর end-to-end delivery সেই ভিত্তি দিয়েছে। এখন দরকার ধরনটা পরিষ্কার করে বলতে পারা, ফাঁকগুলো সৎভাবে জানা, আর eligibility অনুযায়ী সঠিক দরজায় কড়া নাড়া।
