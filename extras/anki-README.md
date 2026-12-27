# Anki Cards: আমদানি ও সেটিং / Import and Settings

**Nav:** [README](../README.md) · [The plan](study-calendar-90.md) · [Practice rounds](practice-rounds.md)

> 🇧🇩 **সহজ বাংলায়:** `anki-cards.tsv` ফাইলে ৪১৫টা card আছে। সামনে interviewer-এর প্রশ্ন (English), পেছনে ছোট উত্তর + মুখে বলার interview line + সহজ বাংলা এক লাইন। সব পড়তে হবে না: ১১০টা **core** card রাখো, বাকিগুলো suspend করো। দিনে প্রায় ২টা নতুন, ১৫ মিনিট। উত্তর মুখে বলে তারপর উল্টাও।

English: [anki-cards.tsv](anki-cards.tsv) holds **415 cards** built from the Q&A and interview lines in all 12 files under [../topics/](../topics/sql.md): 383 topic Q&A cards, 22 production-scenario cards, 10 system-design drill cards. Front = the question as an interviewer asks it. Back = short answer, then **Interview line:** (say this aloud), then **সহজ বাংলা:** one line. Fields use `<br>` for line breaks; there are no tabs or newlines inside a field.

| Tag | Cards | Source |
|---|---:|---|
| `interview::sql` | 52 | [topics/sql.md](../topics/sql.md) |
| `interview::dsa-oop-cs` | 48 | [topics/dsa-oop-cs.md](../topics/dsa-oop-cs.md) |
| `interview::devops-production` | 46 | [topics/devops-production.md](../topics/devops-production.md) |
| `interview::ai-llm` | 40 | [topics/ai-llm.md](../topics/ai-llm.md) |
| `interview::react-nextjs` | 39 | [topics/react-nextjs.md](../topics/react-nextjs.md) |
| `interview::api-auth-security` | 39 | [topics/api-auth-security.md](../topics/api-auth-security.md) |
| `interview::system-design-scenarios` | 34 | [topics/system-design-scenarios.md](../topics/system-design-scenarios.md) (24 Q&A + 10 drills, drills also tagged `interview::design-drill`) |
| `interview::behavioral-hr` | 33 | [topics/behavioral-hr.md](../topics/behavioral-hr.md) |
| `interview::schema-design` | 25 | [topics/schema-design.md](../topics/schema-design.md) |
| `interview::real-world-scenarios` | 22 | [topics/real-world-scenarios.md](../topics/real-world-scenarios.md) (also tagged `interview::scenario`) |
| `interview::laravel-php` | 19 | [topics/laravel-php.md](../topics/laravel-php.md) |
| `interview::node-typescript` | 18 | [topics/node-typescript.md](../topics/node-typescript.md) |

> 🇧🇩 **আগে এটা জানুন:** এই ১১০টা core card এখন [app](../index.html)-এর ভেতরেই আছে (অনুশীলন → Core card)। তাহলে Anki লাগবে না। Anki চাইলে শুধু Anki ব্যবহার করুন, দুটো একসঙ্গে নয়।

**The 110 core cards are now inside the app** (অনুশীলন → Core card). Use Anki only if you already like it. Do not run both.

## আগে এটা করো: ১১০টা core card / Do this first: keep 110 core cards

> 🇧🇩 **সহজ বাংলায়:** ৪১৫টা card একসঙ্গে চালালে review-এর চাপে ডুবে যাবে। ১০০টা সবার জন্য, আর ১০টা তোমার backend-এর জন্য: Node অথবা Laravel। বাকিগুলো মুছবে না, শুধু suspend করবে।

| Tag | Cards | Keep |
|---|---:|---|
| `core` | 100 | Always: SQL 24, OOP/algorithms/CS 18, React 14, API and login 14, schema 10, system design 10, behavioural 10 |
| `core-node` | 10 | If the job ads you want say Node |
| `core-laravel` | 10 | If they say Laravel |

After you import (steps below), do this once in the Anki Browser:

1. Search `deck:Interview`. Select all (`Ctrl+A`). Choose `Suspend` (in the `Cards` menu, or right-click).
2. Search `deck:Interview (tag:core OR tag:core-node)`. Select all. Click suspend again to unsuspend them. You should see **110 cards**. For Laravel, use `tag:core-laravel`.
3. In week 1, learn 25 of them. After that, about 2 new cards on each study day.

Bring a suspended card back only when a mock, an interview or a job ad needs it. Short of time? The [plan](study-calendar-90.md) uses 70 cards for 60 days and 40 cards for 30 days.

**The behavioural and incident cards have blanks (`____`).** Fill them with your own true facts before you learn them. Do not invent a number.

## আমদানি / Import (desktop, 2 minutes)

> 🇧🇩 **সহজ বাংলায়:** Anki খুলে File → Import, ফাইলটা বেছে নাও, separator Tab, HTML চালু, তৃতীয় column-টা Tags। Deck-এর নাম দাও `Interview`।

1. Install Anki (free, desktop + Android; iOS app is paid: desktop alone is enough). Create a deck named `Interview`.
2. `File → Import`, choose `anki-cards.tsv`.
3. Set: **Field separator: Tab**. **Allow HTML in fields: on** (without this, `<br>` and `<b>` show as raw text). **Note type: Basic**. Field mapping: column 1 → `Front`, column 2 → `Back`, column 3 → `Tags`. Deck: `Interview`.
4. Import. Check the count: 415 notes. Search `tag:interview::sql` in the Browser: 52 notes means tags landed in the right column.
5. Re-importing an updated file later: choose "Update existing notes when first field matches" so review history survives. Menu wording differs slightly by Anki version; the four settings above are the ones that matter.
6. Optional sync: free AnkiWeb account, then Sync on desktop and phone. Export a backup (`File → Export`, include scheduling) before any big edit.

## FSRS সেটিং / FSRS settings

> 🇧🇩 **সহজ বাংলায়:** FSRS চালু করো, desired retention ৯০% রাখো। প্রথম সপ্তাহে ২৫টা নতুন card, তারপর দিনে ২টা। Suspend করা card আসবে না।

Deck options for the `Interview` deck (gear icon next to the deck):

| Setting | Value | Why |
|---|---|---|
| FSRS | On | Schedules from your actual recall history instead of fixed multipliers. |
| Desired retention | **0.90 (90%)** | Target: you recall 9 of 10 cards when due. 0.95 roughly doubles review load for a small gain; 0.85 leaves too many interview lines shaky. |
| New cards/day | **5** in week 1, then **2** | Week 1: 25 cards in 5 study days. After that, about 85 cards at 2 a day. This keeps cards near 15 minutes a day. Raise it to 3 only if you started late. |
| Maximum reviews/day | 999 | A low cap hides due cards; the queue then lies to you. Finish due cards daily instead. |
| Learning steps / relearning steps | Leave defaults | FSRS handles interval growth; hand-tuned steps fight it. |
| Interval modifier / FSRS parameters | Leave at default (1.00) | Run "Optimize" (if your version shows it) after ~1,000 reviews, then monthly. Optimizing on 50 reviews fits noise. |
| Leech threshold | 8 lapses, tag only (do not auto-suspend) | A leech card is a topic you keep missing: rewrite it smaller, do not hide it. |

Order of new cards: the default order follows the file, so SQL comes first and behavioural comes last. The [plan](study-calendar-90.md) starts with your own story, so begin with a filtered deck: `tag:core tag:interview::behavioral-hr`. Then continue in file order.

## উত্তর দেওয়ার নিয়ম / How to grade yourself

> 🇧🇩 **সহজ বাংলায়:** Card উল্টানোর আগে পুরো উত্তর মুখে বলো, interview line-সহ। আটকে গেলে Again, ঠিকঠাক হলে Good। Hard বোতামটা পাশ হিসেবে ব্যবহার কোরো না।

- Say the full answer aloud, interview line included, **before** flipping. Silent recognition is not recall; the interview is spoken.
- **Again**: blank, wrong rule, or you could not say the interview line. **Hard**: right rule, slow or missing the trap/example. **Good**: right rule + interview line, normal speed. **Easy**: instant, with example: use it rarely; Easy on a guess inflates the interval and the card vanishes until after the interview.
- Never press Hard to avoid Again. FSRS trusts your grades; lying to it breaks the schedule in your favour on screen and against you in the room.
- A card you miss twice: open the topic file section, re-read only that part, then edit the card back shorter in your own words. Cards you wrote yourself stick better than cards you only read.
- New miss from a mock or an interview: add one card the same day (Front = question as asked, Back = rule + interview line + বাংলা এক লাইন, tag `interview::<topic>`).

## মুখে বলার পরীক্ষা / The spoken gate

> 🇧🇩 **সহজ বাংলায়:** সপ্তাহে দুদিন ৫টা core card বেছে নাও, যেগুলো ৭ দিন বা তার বেশি দেখোনি। না দেখে মুখে উত্তর দাও। ৪টা পারলে পাশ। না পারলে পরের দিন ওগুলো ঠিক করো, নতুন card বন্ধ রাখো।

FSRS decides when you see a card. The [spoken gate](study-calendar-90.md#the-spoken-gate) checks that you can say it aloud. A card is **green** when you say it correctly, cold, in under 90 seconds, with an example, on 3 different days.

**In the last 7 days:** new cards per day = 0. Do only the core cards that are due.
