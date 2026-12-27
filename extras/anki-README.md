# Anki Cards: আমদানি ও সেটিং / Import and Settings

> 🇧🇩 **সহজ বাংলায়:** `anki-cards.tsv` ফাইলে ৪১৫টা card আছে। সামনে interviewer-এর প্রশ্ন (English), পেছনে ছোট উত্তর + মুখে বলার interview line + সহজ বাংলা এক লাইন। Anki-তে import করে প্রতিদিন due card শেষ করো, উত্তর মুখে বলে তারপর উল্টাও।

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

## আমদানি / Import (desktop, 2 minutes)

> 🇧🇩 **সহজ বাংলায়:** Anki খুলে File → Import, ফাইলটা বেছে নাও, separator Tab, HTML চালু, তৃতীয় column-টা Tags। Deck-এর নাম দাও `Interview`।

1. Install Anki (free, desktop + Android; iOS app is paid: desktop alone is enough). Create a deck named `Interview`.
2. `File → Import`, choose `anki-cards.tsv`.
3. Set: **Field separator: Tab**. **Allow HTML in fields: on** (without this, `<br>` and `<b>` show as raw text). **Note type: Basic**. Field mapping: column 1 → `Front`, column 2 → `Back`, column 3 → `Tags`. Deck: `Interview`.
4. Import. Check the count: 415 notes. Search `tag:interview::sql` in the Browser: 52 notes means tags landed in the right column.
5. Re-importing an updated file later: choose "Update existing notes when first field matches" so review history survives. Menu wording differs slightly by Anki version; the four settings above are the ones that matter.
6. Optional sync: free AnkiWeb account, then Sync on desktop and phone. Export a backup (`File → Export`, include scheduling) before any big edit.

## FSRS সেটিং / FSRS settings

> 🇧🇩 **সহজ বাংলায়:** FSRS চালু করো, desired retention ৯০% রাখো। ৯০-দিনের ছকে দিনে ১০টা নতুন card, ৬০-দিনে ১২টা, ৩০-দিনের crash-এ ২০টা: তার বেশি নিলে review-এর চাপে ডুবে যাবে।

Deck options for the `Interview` deck (gear icon next to the deck):

| Setting | Value | Why |
|---|---|---|
| FSRS | On | Schedules from your actual recall history instead of fixed multipliers. |
| Desired retention | **0.90 (90%)** | Target: you recall 9 of 10 cards when due. 0.95 roughly doubles review load for a small gain; 0.85 leaves too many interview lines shaky. |
| New cards/day | **10** (90-day plan) | 415 cards introduced in about 42 study days, leaving days 43-90 for review + mocks. 60-day plan: 12/day. 30-day crash: 20/day, and expect 60-90 min/day of reviews by week 3: that is the cost, stated before you pick it. |
| Maximum reviews/day | 999 | A low cap hides due cards; the queue then lies to you. Finish due cards daily instead. |
| Learning steps / relearning steps | Leave defaults | FSRS handles interval growth; hand-tuned steps fight it. |
| Interval modifier / FSRS parameters | Leave at default (1.00) | Run "Optimize" (if your version shows it) after ~1,000 reviews, then monthly. Optimizing on 50 reviews fits noise. |
| Leech threshold | 8 lapses, tag only (do not auto-suspend) | A leech card is a topic you keep missing: rewrite it smaller, do not hide it. |

Order of new cards: default order follows the file (SQL first, behavioral last), which matches the [study calendar](study-calendar-90.md). To drill one topic before its calendar day, use a filtered deck: `tag:interview::sql is:new`, limit 20.

## উত্তর দেওয়ার নিয়ম / How to grade yourself

> 🇧🇩 **সহজ বাংলায়:** Card উল্টানোর আগে পুরো উত্তর মুখে বলো, interview line-সহ। আটকে গেলে Again, ঠিকঠাক হলে Good। Hard বোতামটা পাশ হিসেবে ব্যবহার কোরো না।

- Say the full answer aloud, interview line included, **before** flipping. Silent recognition is not recall; the interview is spoken.
- **Again**: blank, wrong rule, or you could not say the interview line. **Hard**: right rule, slow or missing the trap/example. **Good**: right rule + interview line, normal speed. **Easy**: instant, with example: use it rarely; Easy on a guess inflates the interval and the card vanishes until after the interview.
- Never press Hard to avoid Again. FSRS trusts your grades; lying to it breaks the schedule in your favour on screen and against you in the room.
- A card you miss twice: open the topic file section, re-read only that part, then edit the card back shorter in your own words. Cards you wrote yourself stick better than cards you only read.
- New miss from a mock or MCQ set: add one card the same day (Front = question as asked, Back = rule + interview line + বাংলা এক লাইন, tag `interview::<topic>`).

## ১/৩/৭/২১ সিঁড়ি / The 1/3/7/21 review ladder

> 🇧🇩 **সহজ বাংলায়:** নতুন topic শেখার পর দিন ১, ৩, ৭, ২১-এ আবার মুখে বলো। Anki এই ছন্দটা নিজে ধরে রাখে; সিঁড়িটা হলো calendar-এর যাচাই।

The ladder is the manual check behind FSRS, used in [study-calendar-90.md](study-calendar-90.md): learn on day 0, recall aloud on **day 1, day 3, day 7, day 21**. Each rung: close the file, say the interview lines for that day's topic, write one query or sketch from memory. A failed rung means the topic goes back into that week's repair slot, whatever Anki says. FSRS intervals will drift away from exactly 1/3/7/21 as it learns your memory: that drift is correct; the ladder stays as the spoken audit Anki cannot do.

Interview week: new cards/day = 0. Due cards + leech cards + traps only. Nothing new in the last 3 days.
