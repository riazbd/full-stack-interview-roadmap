# Mock Interviews: Pressure System

**Nav:** [README](../README.md) · [The plan](study-calendar-90.md) · [English Phrases](english-phrases-bangla.md) · [Interview Day](interview-day.md) · [Company Prep](company-prep-template.md) · [Coding Drills](coding-drills.md)

## 🇧🇩 আগে বাংলায়: এই ফাইলটা কী

Mock মানে শুধু প্রশ্নের উত্তর দেওয়া না। আসল interview-তে তিনটা জিনিস একসাথে হয়: **সময় কম, অচেনা মানুষ, আর মাঝখানে বাধা** (follow-up, "কেন?", "আরও দ্রুত করো")। এই ফাইলে দুই ধরনের mock আছে:

1. **45-min structured mock**: নিয়ম মেনে, শেখার জন্য। নতুন topic যাচাই করতে।
2. **60-min pressure mock**: আসল চাপের অনুকরণ। Interview-এর ৭ দিনের মধ্যে থাকলে এটাই।

প্রতিটা mock-এর শেষে ৪টা বিষয়ে 1–5 score (rubric নিচে), আর 15 মিনিটের debrief log। Score না লিখলে mockটা শুধু "ভালো লাগলো" হয়ে থাকে: পরের mock-এ একই ভুল আবার হয়।

নিয়ম একটাই: **timer চলবে, মুখে বলবে, মাঝপথে থামবে না।** আটকে গেলে recovery script ([interview-day.md](interview-day.md)) ব্যবহার করে এগিয়ে যাবে: সেটাই অনুশীলন।

## English summary

Two mock formats: a 45-minute structured mock for learning a topic, and a 60-minute pressure mock that simulates interruption, follow-up attacks, and a hard clock. Every mock is scored 1–5 on four axes (problem navigation, solution design, technical excellence, communication) with written anchors, then logged in a 15-minute debrief. A story bank of 8–12 STAR stories covers 30+ behavioral questions through a many-questions-one-story map. A desensitisation ladder raises pressure in 8 steps so a stranger, a camera, and a silent interviewer stop being new on the real day.

---

## 1. Setup rules (both formats)

| Rule | Concrete version |
|---|---|
| Timer | Visible countdown. When it hits 0, stop mid-sentence. Unfinished = data, not failure. |
| Speaking | Think aloud. If you need silence, announce it: "Give me 30 seconds". More than 20 seconds of silence that you did not announce = communication point lost. |
| Tools | Plain editor or paper. No autocomplete, no AI, no docs: unless the real round explicitly allows them. Confirm AI policy with the recruiter in writing before the real day; assume banned. |
| Recording | Phone voice recorder or screen record, every time. You cannot score communication from memory. |
| Interviewer | Best: a stranger/peer who will interrupt. Acceptable: a friend reading the attack questions (§5) cold. Solo: record, then score yourself 24h later, not immediately. |
| Question source | Pick before starting, sealed: 1 coding/SQL + 1 design or project deep-dive + 1 behavioral. Do not peek and pre-solve. |
| Frequency | Eight mocks in the [plan](study-calendar-90.md), from week 3. At least two with strangers. One mock + debrief = 75–90 min. |

**বাংলা:** Timer দেখা যাবে, মুখে বলতে হবে, recording থাকবে। প্রশ্ন আগে দেখে solve করে mock দিলে সেটা অভিনয়, অনুশীলন না।

---

## 2. The 45-minute structured mock

Use when: learning a new topic, first mock on a question type, or after a bad pressure mock to rebuild one axis.

| Block | Time | What happens | Pass signal |
|---|---|---|---|
| 0. Warm-up pitch | 0:00–3:00 | "Tell me about yourself": 90-second version, then 1 follow-up | Ends on time, ends with why this role |
| 1. Clarify | 3:00–8:00 | Restate the problem, ask 3–5 clarifying questions, state assumptions, 1–2 examples with edge cases | Interviewer confirms scope before any code/design |
| 2. Brute force first | 8:00–13:00 | Say the naive solution + its complexity/cost out loud. Name why it fails at scale | A correct-but-slow baseline exists on paper |
| 3. Optimised design | 13:00–25:00 | Pattern/data structure/schema, trade-offs, numbers (rows, QPS, latency budget) | Trade-off stated as "X over Y because Z" |
| 4. Implement / detail | 25:00–38:00 | Code or schema/API detail, talking while writing | Working core path; no silent 2-minute stretches |
| 5. Test + edge cases | 38:00–42:00 | Walk 2 normal + 2 edge cases (empty, duplicate, huge, concurrent) | Bugs found by you, not pointed out |
| 6. Close | 42:00–45:00 | Complexity summary, what you'd do with more time, 1 question to interviewer | Clean ending, no trailing apology |

**Interviewer script (structured):** interrupt only twice: once at minute ~15 with "why this approach over the alternative?", once at ~35 with an edge case. Give one hint if stuck >3 minutes; note the hint in the debrief (hinted ≠ solved).

**বাংলা সারাংশ:** ৪৫ মিনিট = pitch ৩ + প্রশ্ন পরিষ্কার করা ৫ + সহজ সমাধান ৫ + ভালো design ১২ + code ১৩ + test ৪ + শেষ ৩। Interviewer মাত্র ২ বার বাধা দেবে।

---

## 3. The 60-minute pressure mock

Use when: interview within 7 days, or structured mocks score ≥4 on all axes twice in a row.

| Block | Time | Pressure added |
|---|---|---|
| 0. Cold open | 0:00–2:00 | No small talk. "We have 60 minutes. Start: tell me about yourself, 60 seconds." Timer visible. |
| 1. Ambiguous problem | 2:00–10:00 | Problem given vaguely on purpose ("design our order system"). You must extract scope. Interviewer answers only what is asked. |
| 2. First solution + attack | 10:00–25:00 | Every design choice gets one "why?" and one "what breaks first?" (§5). Interviewer changes one requirement at ~20:00 ("now it must work for 50 branches, offline"). |
| 3. Implementation under clock | 25:00–45:00 | Code/schema live. At 35:00: "You have 10 minutes: what do you cut?" You must cut scope out loud, not speed up silently. |
| 4. Failure drill | 45:00–52:00 | "Production is down / this query takes 8 seconds / two users edited the same row. Walk me through your next 10 minutes." |
| 5. Behavioral ambush | 52:00–57:00 | One hard behavioral: conflict, missed deadline, or "why should we hire you over a cheaper candidate?" |
| 6. Salary + close | 57:00–60:00 | "What is your expected salary?": deflection script ([english-phrases-bangla.md](english-phrases-bangla.md) §6). Then your 1 question. Hard stop at 60:00. |

**Pressure rules for the interviewer:**

- Silence is a tool: after your answer, interviewer waits 5 full seconds before speaking, twice in the mock. Do not fill it with rambling; add one concrete detail or stop.
- One disagreement: "I don't think that scales." You must defend with a number or concede with a reason: both pass, folding without a reason fails.
- One "I don't know" test: a question outside your stack. Correct move: concept + how you'd verify, not bluffing.
- No hints. If fully stuck 4 minutes, interviewer moves to the next block and it goes in the log.

**বাংলা সারাংশ:** ৬০ মিনিটের pressure mock-এ মাঝখানে requirement বদলাবে, সময় কমিয়ে দেওয়া হবে, production-down প্রশ্ন আসবে, শেষে salary প্রশ্ন। Hint নেই। এটাই আসল দিনের rehearsal।

---

## 4. Scoring rubric (1–5, four axes)

Score within 1 hour, from the recording, not from feelings. **Pass bar for a senior loop: no axis below 3, average ≥3.5, communication ≥4.** Two consecutive passes at that bar = ready for that question type.

### 4.1 Problem navigation: did you find the real problem?

| Score | Anchor |
|---|---|
| 1 | Started coding/designing immediately; solved the wrong problem or a guessed scope. |
| 2 | Asked 1 generic question ("any constraints?"), then assumed the rest silently. |
| 3 | Restated problem, asked 3+ specific questions (scale, users, consistency, edge cases), stated assumptions aloud. |
| 4 | Above + prioritised: named what is in/out of scope for the time, confirmed with interviewer before building. |
| 5 | Above + caught a hidden trap (e.g. duplicate payments, tenant isolation, timezone) before the interviewer raised it, and re-scoped when the requirement changed mid-mock without restarting. |

### 4.2 Solution design: is the shape right?

| Score | Anchor |
|---|---|
| 1 | No structure; components named at random, or microservices/Kafka/sharding in minute 2 for a 1,000-user problem. |
| 2 | A shape exists but no data model / no API boundary / no flow from request to storage. |
| 3 | Clear components, data model with keys, request flow end-to-end, one stated trade-off. |
| 4 | Above + numbers: rows, read/write ratio, latency budget, where it breaks at 10× and what changes then. |
| 5 | Above + failure modes designed in: idempotency, retry/backoff, audit trail, migration/rollback path: named before being asked. |

### 4.3 Technical excellence: is the detail correct?

| Score | Anchor |
|---|---|
| 1 | Code/query does not run or is wrong on the normal case; complexity not stated or wrong. |
| 2 | Normal case works; edge cases (empty, null, duplicate) break it; one factual error (e.g. LEFT JOIN vs INNER JOIN confusion) uncorrected. |
| 3 | Correct on normal + stated edge cases; complexity/cost stated correctly; index/constraint choices justified. |
| 4 | Above + tests/walkthrough catches own bug; security basics present (auth check, parameterised query, tenant filter). |
| 5 | Above + production detail: EXPLAIN/transaction isolation/race condition handled, observability named (what log/metric proves it works). |

### 4.4 Communication: could a stranger follow and trust you?

| Score | Anchor |
|---|---|
| 1 | Silent coding >1 minute stretches; answers are fragments; bluffing when unsure. |
| 2 | Talks, but structureless: jumps between ideas, no signposting, over-apologises, fills silence with repetition. |
| 3 | Signposts ("first… then… the trade-off is…"), thinks aloud, honest "I don't know, here's how I'd check", finishes answers. |
| 4 | Above + checks in ("does this direction make sense before I go deeper?"), recovers from interruption and returns to the thread, 90-second pitch on time. |
| 5 | Above + drives the clock: proposes cutting scope at the right moment, summarises decisions unprompted, ends with a sharp question. Interviewer could write the feedback form from your summary alone. |

**Score sheet (copy per mock):**

```text
Date: ____  Format: 45 / 60  Question: ____  Interviewer: ____
Navigation __/5   Design __/5   Technical __/5   Communication __/5   Avg __
Hints used: __  Requirement change handled? Y/N  Bluffed anywhere? Y/N (where: ____)
One axis to fix next mock: ____
```

**বাংলা সারাংশ:** ৪টা অক্ষে 1–5 score। Pass মানে কোনোটা 3-এর নিচে নয়, গড় ≥3.5, communication ≥4। অনুভূতি দিয়ে নয়, recording শুনে score দেবে।

---

## 5. Follow-up attack questions by topic

The interviewer picks 3–5 per mock, cold. Your job is not to know all: it is to answer in 60–90 seconds each: claim → reason → example/number → limit.

### SQL / schema

1. "LEFT JOIN vs INNER JOIN: show me rows where they differ." (Have the 3-row example ready; see [interview-day.md](interview-day.md) §5.)
2. "This query takes 8 seconds on 2M rows. Your first 3 checks, in order?"
3. "Where exactly do you put the index, and what does it cost on writes?"
4. "Two cashiers sell the last item at the same second. What stops stock going to −1?"
5. "GROUP BY with HAVING vs WHERE: same result? When does it matter?"
6. "Your schema: what happens when a branch deletes a product that has 3 years of invoices?"
7. "N+1 query: how do you detect it in production, not in theory?"

### Node / TypeScript / API

1. "Node is single-threaded: then how does it handle 1,000 concurrent requests? Where does it actually block?"
2. "JWT vs session cookie for this app: pick one and defend it. Now argue the other side."
3. "This endpoint is called twice by a retrying client. What breaks? Make it idempotent."
4. "Rate limiting: where, what key, what limit: give numbers."
5. "Your API returns 500s at 2am. What do you look at first, second, third?"
6. "TypeScript `any` slipped into production code. What real bug does that allow?"

### Laravel / PHP

1. "Eloquent vs raw query builder: when do you drop to raw SQL? Example."
2. "Queue job failed halfway after charging the card. Retry safely: how?"
3. "Mass assignment vulnerability: show the attack and the fix."
4. "Migration on a 5M-row table in production without downtime: steps?"

### React / Next.js

1. "This page re-renders 40 times. How do you find why, in order?"
2. "Server component vs client component: decision rule, with an example from your project."
3. "Form submits twice on slow network. Fix on client, server, or both?"
4. "State: what lives in URL, what in server cache, what in local state? Why?"

### System design / senior

1. "10× users tomorrow. What breaks first, and what is the cheapest fix that buys a month?"
2. "Why not microservices here?" (If you proposed them: "Why not a monolith?")
3. "Cache invalidation: your exact strategy, and the stale-data bug it still allows."
4. "Multi-tenant: one tenant must never see another's data. Every layer where you enforce it."
5. "Estimate storage/QPS out loud. Show the arithmetic, round numbers are fine."
6. "What would you deliberately NOT build in v1?"

### AI / LLM (if on your CV)

1. "Latency budget for a voice reply: break 600ms into parts. Which part do you control?"
2. "How do you know the model got worse after a prompt change? What eval, how many cases?"
3. "Cost per conversation at 10,000 conversations/day: arithmetic, please."
4. "The model hallucinates a price. Layers of defence, cheapest first."

### Behavioral / project defence

1. "What was YOUR part vs the team's? Name one decision you personally made and one you disagreed with."
2. "Tell me about a deadline you missed. What did you tell the client, and when?"
3. "Your project has no users yet / was not launched: why should we count it?" (Answer honestly: built, not launched, what it proved, what blocked launch. Never inflate.)
4. "A senior disagrees with your design in review. Walk me through the next hour."
5. "Why are you leaving / why this company, specifically?" (Generic praise = fail; name their product/stack/problem.)

**বাংলা সারাংশ:** Attack প্রশ্নের উত্তর ৬০–৯০ সেকেন্ড: দাবি → কারণ → উদাহরণ/সংখ্যা → সীমা। সব জানা জরুরি না, গঠনটা জরুরি।

---

## 6. Story bank: 8–12 STAR stories, many questions each

Behavioral rounds reuse ~30 questions. You do not need 30 stories; you need 8–12 true stories, each mapped to the questions it can answer. Build the bank once, rehearse each story to **under 3 minutes** (Situation 30s, Task 20s, Action 90s, Result 40s).

### The 10 story slots (fill with your real events; no invented metrics)

| # | Slot | Must contain |
|---|---|---|
| S1 | Hard technical problem solved | The constraint, 2 options you rejected, measurable result or how you verified |
| S2 | Production failure / bug under pressure | Detection, your first 10 minutes, root cause, prevention added |
| S3 | Deadline missed or scope cut | When you told whom, what you cut, outcome: told early beats heroics |
| S4 | Conflict / disagreement | Their position stated fairly, how it resolved, what you changed |
| S5 | Ambiguous requirement | Questions you asked, assumption you documented, how you validated |
| S6 | Learned something fast | What, in how many days, what you shipped with it |
| S7 | Mentored / raised team quality | Review, doc, tool, or process; evidence it stuck |
| S8 | Client/stakeholder difficult conversation | Requirement you pushed back on, with the reason and the compromise |
| S9 | Failure / wrong decision | Your call, the cost, what rule you follow now |
| S10 | Ownership end-to-end | Schema → API → UI → deploy → monitoring, one feature, your decisions |
| S11 | (optional) Performance win | Before/after number and how measured (e.g. latency 14.4s → 0.6s, if that is your measured claim: be ready to show the breakdown) |
| S12 | (optional) Security / data-integrity catch | What would have leaked/broken, how you found it |

### Many-questions-one-story map (example: remap to your stories)

| Question asked | Answer with | Angle to emphasise |
|---|---|---|
| "Tell me about a challenge" | S1 | Technical depth |
| "A time you disagreed with your manager" | S4 or S8 | Fair statement of their side |
| "A time you failed" | S9 (never S3 dressed up) | Rule you follow now |
| "Tight deadline?" | S3 | Early communication |
| "Ambiguous task?" | S5 | Questions asked |
| "Why should we hire you?" | S10 + S1 | End-to-end ownership |
| "Working with difficult people?" | S4 | No blame, resolution |
| "Learned a new technology?" | S6 | Speed + shipped output |
| "Proudest work?" | S11 or S10 | Number + verification |
| "Mistake in production?" | S2 | First 10 minutes |
| "Mentoring?" | S7 | Evidence it stuck |
| "Pushback from client?" | S8 | Reason + compromise |

**Rules:** one story per answer, never two; end every story with the result and one sentence of "what I do differently now"; if a number is approximate, say "roughly, measured by X": an honest range beats a fake exact figure under follow-up.

**বাংলা সারাংশ:** ৩০টা প্রশ্নের জন্য ৩০টা গল্প লাগে না। ৮–১২টা সত্যি গল্প, প্রতিটা ৩ মিনিটের নিচে, আর কোন প্রশ্নে কোন গল্প: এই mapটাই আসল প্রস্তুতি।

---

## 7. Debrief template: 15-minute post-interview log

Do this within 2 hours of any mock **or real interview**, while memory is fresh. 15 minutes, timer on. This log is what turns one interview into preparation for the next.

```text
DEBRIEF: Date: ____  Company/mock: ____  Round: ____  Interviewer role: ____
Scores (mock) / gut rating (real): Nav __ Design __ Tech __ Comm __

1. Questions asked (verbatim as far as I remember, in order):
   - 
   - 
2. Where I was strong (specific moment + what I said):
   - 
3. Where I froze / bluffed / rambled (exact question + what happened):
   - 
4. Questions I could NOT answer (write the question, not the topic):
   - 
5. Follow-ups that exposed a shallow answer (question → the "why" I missed):
   - 
6. Signals from interviewer (energy up/down, time spent, hints, next-step words):
   - 
7. Salary/process facts learned (band, rounds left, timeline, AI policy):
   - 
8. Fix list: max 3, each with a drill and a date:
   - [ ] ____  drill: ____  by: ____
   - [ ] ____  drill: ____  by: ____
   - [ ] ____  drill: ____  by: ____
9. Anki cards made from #4/#5: count __
10. Follow-up email sent? Y/N  time: ____   (template: interview-day.md §9)
```

Rules: question #4 entries become drills within 48 hours, not "someday". If the same freeze appears in 3 logs, it is a system problem (e.g. silent coding): fix the habit with the ladder (§8), not more content.

**বাংলা সারাংশ:** Interview-এর ২ ঘণ্টার মধ্যে ১৫ মিনিটের log। না-পারা প্রশ্নগুলো ৪৮ ঘণ্টার মধ্যে drill হবে। একই freeze ৩ বার এলে সেটা জ্ঞানের সমস্যা না, অভ্যাসের সমস্যা।

---

## 8. Desensitisation ladder

Pressure feels bad mainly because it is new. Climb one rung per mock; do not skip to the top. Move up when the current rung scores average ≥3.5 with no axis below 3.

| Rung | Setup | New stressor added |
|---|---|---|
| 1 | Solo, untimed, write answers | None: content only |
| 2 | Solo, timer, speak aloud, record | Clock + own voice |
| 3 | Solo, timer, standing, camera on | Being watched (by yourself) |
| 4 | Friend/family reads questions, no follow-ups | Another person in the room |
| 5 | Peer mock, follow-ups from §5 | Interruption + "why?" |
| 6 | Stranger/peer-platform mock, camera on | Unknown judge |
| 7 | Pressure mock (§3) with requirement change + silence | Ambiguity + disagreement |
| 8 | Full simulation: formal clothes, travel to a different room/café, documents in bag, start at a fixed clock time | The whole day, end to end |

At each rung, rehearse the same 3 recovery lines until they are automatic (full scripts in [interview-day.md](interview-day.md) §4):

- "Let me restate the problem to make sure I have it right."
- "I don't use that daily: here is the concept as I understand it, and how I would verify."
- "Give me 30 seconds, then I will walk you through it."

**বাংলা সারাংশ:** চাপ নতুন বলেই ভয় লাগে। ৮ ধাপের সিঁড়ি: একা লেখা → timer+মুখে → camera → পরিচিত মানুষ → peer follow-up → অচেনা interviewer → pressure mock → পুরো দিনের simulation। এক ধাপ pass না করে পরের ধাপ নয়।

---

## 9. When to do the eight mocks

| Mock | Week in [the plan](study-calendar-90.md) | Format |
|---|---|---|
| 1 | 3 | 45 min, with a friend. Use the voice recorder |
| 2 | 5 | 45 min, include one design |
| 3 | 7 | 45 min, include code review |
| 4 | 9 | 45 min, with a stranger if you can |
| 5 and 6 | 11 | 60 min pressure mock, one with a stranger |
| 7 and 8 | 12 | 60 min pressure mock, two different interviewers |

**Interrupt me once.** Ask every partner to stop you once in the middle, so that you practise the [blank-mind script](interview-day.md#4-when-your-mind-goes-blank).

The last live mock is on day -3. After that: no new topics and no mocks. Use the [interview-day card](interview-day.md).
