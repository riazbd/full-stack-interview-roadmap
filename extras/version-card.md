# Version card and what is new

**Nav:** [README](../README.md) · [The plan](study-calendar-90.md) · [Practice rounds](practice-rounds.md)

> 🇧🇩 **সহজ বাংলায়:** এক ঘণ্টার কাজ। কোন version চালু, কোনটার support শেষ, আর নতুন কী এসেছে। ছোট ছোট patch number মুখস্থ করার দরকার নেই। "আমার app পুরনো version-এ" বলা লজ্জার নয়, কীভাবে upgrade করবে সেটা বলতে পারলেই হলো।

Checked on 27 December 2026. Look again before an interview if this is more than 3 months old.

## The card

| Tool | Current | Say this about support |
|---|---|---|
| React | 19 | React Compiler 1.0 has been stable since October 2025 |
| Next.js | 16 | 15 is in maintenance |
| TypeScript | 7 | 7 is a new, much faster compiler written in Go |
| Node.js | 26 LTS, 24 LTS | **20 ended in April 2026.** 22 ends in April 2027 |
| PHP | 8.6 | **8.2 security support ends on 31 December 2026** |
| Laravel | 13 | Needs PHP 8.3 or newer. **11 ended in March 2026** |
| PostgreSQL | 19 | 15 to 18 are still supported |
| MySQL | 9.7 LTS | **8.0 ended in April 2026** |
| Redis / Valkey | 8 / 9 | Two separate projects now, with different licences |

## Questions about versions

> 🇧🇩 **সহজ বাংলায়:** Version-এর প্রশ্নে সংখ্যা নয়, বিচার দেখা হয়: কোনটা আগে, কীভাবে নিরাপদে।

**Your app runs Node 20, Laravel 11 and MySQL 8.0. What do you say?**
"All three are past their end of support. I rank them by risk, starting with what faces the internet. I upgrade one at a time, behind tests."

**How do you do a big upgrade safely?**
"I read the upgrade guide, get tests on the important paths, upgrade in CI first, clear the deprecation warnings, release to a few users, and keep a way back. For a database, I practise the restore first."

**Redis or Valkey?**
"I check the licence, what my host supports, and which modules I need. For cache, queue and rate limits, I test the client and take what my host supports."

**Practice (30 minutes):** write a one-page upgrade plan for that first app.

## Laravel 13 and PHP 8.4 or newer

> 🇧🇩 **সহজ বাংলায়:** CV-তে Laravel থাকলে "নতুন কী?" প্রশ্নটা আসতে পারে। তিনটা জিনিস বলতে পারলেই যথেষ্ট।

**What is new in Laravel 13?**
"An AI SDK, JSON:API resources, request-forgery protection that checks where the request came from, and more PHP attributes. There are few breaking changes."

**Property hook or Eloquent accessor?**
"Hooks are a PHP feature for real, declared properties. Eloquent attributes are not declared properties, so there I still use accessors and casts. I use hooks in DTOs and value objects."

**What is `public private(set)`?**
"Everyone can read it. Only the class can write it. `readonly` is stricter, because it allows only one write."

## Node and TypeScript

> 🇧🇩 **সহজ বাংলায়:** Node এখন TypeScript file সরাসরি চালাতে পারে, কিন্তু type পরীক্ষা করে না। তাই CI-তে `tsc` লাগবেই।

**Can Node run TypeScript directly?**
"Yes, if the types can simply be removed. It checks nothing, so CI still needs `tsc --noEmit`. Enums and parameter properties still need a build step."

**What surprised people in TypeScript 6?**
"New defaults. `strict` is on, and `types` is empty, so names like `process` or `describe` go missing until you list the types."

**Why is TypeScript 7 fast, and what is the risk?**
"It is native code that uses several threads. Tools that used the old compiler's API need a version that supports it."

## npm safety

> 🇧🇩 **সহজ বাংলায়:** কোনো package হঠাৎ খারাপ হয়ে গেলে কী করবে? আগে থামাও, তারপর খোঁজো, তারপর সব secret বদলাও।

**How do you protect a Node project?**
"I commit the lockfile and use `npm ci`. I allow install scripts only for packages I name. I wait a few days before I take a new release. CI tokens are short-lived and can do little."

**npm 12 blocks install scripts. Are we safe?**
"No. Bad code can still run when the package is imported, or during the build. It closes one door."

**A package was attacked yesterday. First steps?**
"I check lockfiles and build logs to see if we used it. I stop deploys, pin a clean version, change every secret that machine or CI could read, rebuild from clean, and then look for misuse."

## Passkeys and OAuth

> 🇧🇩 **সহজ বাংলায়:** Passkey মানে password ছাড়া login। চাবি থাকে user-এর device-এ, server-এ থাকে শুধু তালা মেলানোর তথ্য।

**How does a passkey login work?**
"The server sends a random challenge. The device checks the user and signs the challenge with a private key. The server checks the signature, the challenge and the website address with the stored public key. There is no shared secret to steal, and a fake website cannot use it."

**What is hard about passkeys?**
"Lost devices, shared computers and account recovery. I allow several passkeys, and I make sure recovery is not weaker than login."

**Is OAuth 2.1 final?**
"Not yet. It is a draft that collects today's good practice: the code flow with PKCE, exact redirect addresses, and no implicit or password flow."

## Voice agents

> 🇧🇩 **সহজ বাংলায়:** Voice AI CV-তে থাকলে প্রথম প্রশ্ন: এই design কেন?

**A chain of speech-to-text, model and text-to-speech, or one speech-to-speech model?**
"A chain when I must read the text, change a vendor, or check each step. One model when natural turns and a fast first sound matter most. I would test both on real calls."

**What stays the same?**
"Business rules, permissions and booking writes stay in my backend, whichever voice layer I use."

**Practice (20 minutes):** draw both designs for your voice project. Mark the place where a wrong tool call is stopped.
