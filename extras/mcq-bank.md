# MCQ Bank: ঢাকার gate অনুশীলন / Dhaka-Gate MCQ Practice

> 🇧🇩 **সহজ বাংলায়:** মোট 240টা MCQ, ৮ ভাগে ৩০টা করে: OOP, SQL, OS, DSA, JS, Laravel, React, Networking। প্রতিটায় ফাঁদ-ওয়ালা ভুল option আছে, ঠিক যেমন screening পরীক্ষায় থাকে। উত্তর spoiler-এর ভেতরে, বাংলায় ব্যাখ্যাসহ: কোনটা ঠিক, বাকিগুলো কেন ভুল।

English: 240 questions, 8 categories × 30. Distractors are traps, not filler: reversed definitions, true-but-wrong-layer answers, and output-prediction bait. Source material: the topic files linked per category; study order in [study-calendar-90.md](study-calendar-90.md), recall cards in [anki-cards.tsv](anki-cards.tsv).

## Timer দিয়ে পরীক্ষা / Timed-set instructions

> 🇧🇩 **সহজ বাংলায়:** ৩০টা প্রশ্ন, ৩০ মিনিট, ফোন বন্ধ। ২৪টা (৮০%) পেলে পাশ, ১৮-২৩ (৬০-৭৯%) হলে ওই ভাগ আবার পড়ো, ১৮-এর নিচে হলে topic ফাইল থেকে শুরু করো।

| Set | Questions | Time | Pass | If you fail |
|---|---:|---:|---|---|
| Daily gate | 10 (one category) | 10 min | ≥8 (80%) | 45 min repair next morning before new topic; log every miss |
| Weekly set | 30 (mixed: take Q1-4 from each category in rotation) | 30 min | ≥24 (80%) | Re-read the two weakest categories, retake a fresh 30 in 3 days |
| Category test | 30 (one full category below) | 30 min | ≥24 (80%) | Below 18 (60%): restart that topic file; 18-23: drills + Anki tag for that topic, retake in 7 days |
| Full mock screen | 60 (mixed, unseen order) | 60 min | ≥48 (80%) | Treat as Phase gate fail: plan pauses, repair week |

Rules that make the score mean something:

- Timer visible, one pass, no searching, no opening spoilers mid-set. Guess rather than leave blank; mark guesses with `?` and count a guessed-right as a miss for repair purposes.
- Score first, then open spoilers. For every miss write one mistake-notebook line: question, your answer, the correct rule in one sentence. Add an Anki card if the rule is not already in the deck.
- A category counts as passed only at ≥80% twice, at least 7 days apart. Same-day retake measures memory of the answers, not the rule.
- Dhaka screening reality, stated plainly: cut-offs vary by company and are rarely published. 60% is a floor some screens use; 80% is the training target here because interview-day nerves and unfamiliar wording cost marks. Train above the floor.
- Mixed-set recipe without a script: start at a different offset each week (week 1: Q1-4 per category, week 2: Q5-8, and so on), shuffle category order on paper.

## সূচি / Index

| # | Category | Questions | Source topic |
|---:|---|---:|---|
| 1 | [OOP / SOLID / Patterns](#1-oop--solid--patterns): OOP, SOLID ও design pattern | 30 | [topic file](../topics/dsa-oop-cs.md) |
| 2 | [SQL](#2-sql): SQL query, join, index, transaction | 30 | [topic file](../topics/sql.md) |
| 3 | [OS](#3-os): Operating system: process, thread, memory | 30 | [topic file](../topics/dsa-oop-cs.md) |
| 4 | [DSA](#4-dsa): Data structure ও algorithm pattern | 30 | [topic file](../topics/dsa-oop-cs.md) |
| 5 | [JavaScript / TypeScript](#5-javascript--typescript): JS output prediction ও Node-এর ভিত্তি | 30 | [topic file](../topics/react-nextjs.md) |
| 6 | [Laravel / PHP](#6-laravel--php): Laravel lifecycle, Eloquent, queue | 30 | [topic file](../topics/laravel-php.md) |
| 7 | [React / Next.js](#7-react--nextjs): Hooks, state, rendering, Web Vitals | 30 | [topic file](../topics/react-nextjs.md) |
| 8 | [Networking / API / Security](#8-networking--api--security): HTTP, auth, CORS/CSRF/XSS, cache | 30 | [topic file](../topics/api-auth-security.md) |

## 1. OOP / SOLID / Patterns

> 🇧🇩 **সহজ বাংলায়:** OOP, SOLID ও design pattern: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/dsa-oop-cs.md)।

**Q1.** Encapsulation mainly protects against what?

- A. Too many classes
- B. Outside code putting an object into an invalid state
- C. Inheritance depth
- D. Slow method calls

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: private field + method দিয়ে নিয়ম রক্ষা হয়, যেমন balance negative হতে পারে না। D ভুল, গতির বিষয় নয়। A/C ভুল, class সংখ্যা বা গভীরতা encapsulation কমায় না।

</details>

**Q2.** `class Dog extends Animal` but Dog overrides `fly()` to throw an exception because dogs cannot fly. Which principle breaks?

- A. SRP
- B. ISP
- C. OCP
- D. LSP

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: subtype বসালে parent-এর আচরণ ভাঙা যাবে না, এটাই Liskov। A এক দায়িত্ব, C extension, B ছোট interface নিয়ে; এখানে সমস্যা আচরণের চুক্তি ভাঙা।

</details>

**Q3.** Square extends Rectangle and forces width=height in setters. A test sets width 5, height 4, expects area 20, gets 16. Lesson?

- A. Use static methods
- B. Inheritance is always wrong
- C. Make Rectangle final everywhere
- D. Subtype must keep parent behaviour; prefer composition/separate types here

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: classic LSP উদাহরণ। B বাড়াবাড়ি, inheritance অনেক জায়গায় ঠিক। A/C সমস্যার মূল, আচরণের চুক্তি, ঠিক করে না।

</details>

**Q4.** Which change follows Open/Closed best for adding a new payment method?

- A. Add a new class implementing PaymentMethod, checkout code unchanged
- B. Copy checkout into checkout2()
- C. Add another if-else branch in checkout
- D. Add a global flag

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: নতুন আচরণ নতুন class-এ, পুরনো code ছোঁয়া লাগে না। C প্রতিবার পুরনো code বদলায়। B duplication। D flag দিয়ে branch বাড়ে।

</details>

**Q5.** A class sends email, writes SQL, and formats PDF. First SOLID smell?

- A. LSP
- B. OCP
- C. SRP
- D. DIP

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: তিনটা আলাদা বদলের কারণ এক class-এ, SRP ভাঙে। বাকিগুলো subtype, extension, dependency নিয়ে; এখানে দায়িত্বের ভিড়ই প্রথম সমস্যা।

</details>

**Q6.** Dependency Inversion means high-level code depends on…

- A. Static helper
- B. Concrete MySQL class
- C. Global singleton
- D. Abstraction (interface), concrete class injected

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: OrderService নির্ভর করে PaymentGateway interface-এ, আসল class বাইরে থেকে আসে। B/C/A সবই concrete জিনিসে আটকে থাকা, test ও বদল কঠিন।

</details>

**Q7.** Interface with 12 methods; a class implements 3 and throws on 9. Fix?

- A. Split into small role interfaces (ISP)
- B. Make methods static
- C. Use abstract class with 12 abstract methods
- D. Add default empty bodies everywhere

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: যার যেটা লাগে শুধু সেটা নেবে। D ভুল লুকায়, C একই বোঝা অন্য নামে। B প্রাসঙ্গিক নয়।

</details>

**Q8.** Polymorphism lets checkout call `pay()` on Bkash, Card, Cash without if-else. What makes it work?

- A. Private methods
- B. Copy-paste per class
- C. Same method name only
- D. Common interface + each class its own implementation, chosen at runtime

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক চুক্তি, আলাদা বাস্তবায়ন, runtime-এ বাছাই। শুধু নাম মিললে C যথেষ্ট নয়, type চুক্তি লাগে। B/A উল্টো পথ।

</details>

**Q9.** Abstract class vs interface, senior answer?

- A. Interface methods must all be private
- B. They are identical
- C. Interface can hold shared state and constructor logic; abstract class cannot
- D. Abstract class: shared code/state for related classes; interface: capability contract, multiple allowed

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C উল্টো বলা। B ভুল, state/constructor-এ পার্থক্য আছে। A ভুল, interface method সাধারণত public।

</details>

**Q10.** Composition over inheritance: a Car HAS-A Engine instead of Car IS-A Engine because…

- A. Composition needs no classes
- B. Inheritance cannot call methods
- C. Engine can be swapped/tested alone; inheritance would claim Car is an Engine
- D. Composition is always faster

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: সম্পর্কটা has-a, is-a নয়; বদল ও test সহজ। D গতির দাবি ভুল। B/A মিথ্যা।

</details>

**Q11.** Singleton's main interview critique?

- A. Cannot have methods
- B. Slower than factory
- C. Hidden global state: hard to test, order-dependent, concurrency traps
- D. Uses too much memory always

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D/B মাপা দাবি নয়। A ভুল, method থাকতেই পারে। সমস্যা লুকানো global নির্ভরতা।

</details>

**Q12.** Strategy pattern fits which problem?

- A. Notify many listeners
- B. Build complex object step by step
- C. Swap algorithm at runtime: discount rules, sorting, payment methods
- D. One instance only

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: algorithm বদলানোই Strategy। D Singleton, A Observer, B Builder-এর কাজ।

</details>

**Q13.** Observer pattern: order placed → email, SMS, audit log react. Trap to name?

- A. Too few classes
- B. Only works synchronously in all languages
- C. Cannot use interfaces
- D. Listener failure/order and memory leaks from never unsubscribing

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক listener fail করলে বাকিরা? order নিশ্চিত নয়, unsubscribe না করলে leak। A/C/B ভুল দাবি।

</details>

**Q14.** Factory vs direct `new` everywhere: factory earns its place when…

- A. Class has one constructor argument
- B. Creation logic branches by type/config and callers should not know concrete classes
- C. Methods are static
- D. You want fewer files

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: তৈরির সিদ্ধান্ত এক জায়গায়। A-তে সরাসরি new-ই সহজ। D/C কারণ নয়।

</details>

**Q15.** Decorator adds logging + retry around an API client without editing it. Key property?

- A. Needs global state
- B. Changes client signature
- C. Inherits and overrides everything
- D. Wraps same interface, behaviour stacks by composition

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: একই interface মোড়ানো, স্তরে স্তরে সাজানো যায়। C inheritance-এর পথ। B signature বদলালে caller ভাঙে। A অপ্রাসঙ্গিক।

</details>

**Q16.** Adapter vs Facade?

- A. Both rename methods only
- B. No difference
- C. Adapter: convert one interface to another; Facade: simple front over a messy subsystem
- D. Facade converts types; Adapter hides subsystem

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A দুটোকেই ছোট করে। D উল্টো। B ভুল, উদ্দেশ্য আলাদা।

</details>

**Q17.** Repository pattern in Laravel: honest trade-off?

- A. Useful when queries repeat/test doubles needed; thin wrapper over Eloquent adds ceremony
- B. Replaces database
- C. Always required by Laravel
- D. Makes SQL faster

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: দরকার হলে ভালো, নাহলে বাড়তি স্তর। C ভুল, Laravel বাধ্য করে না। B/D মিথ্যা দাবি।

</details>

**Q18.** Overloading vs overriding?

- A. Overriding needs different params
- B. Overloading: same name, different params, compile-time; overriding: subclass replaces parent method, runtime
- C. Overloading only in interfaces
- D. Both runtime

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C সংজ্ঞা গুলিয়ে ফেলে; parameter বদল মানেই overload, আচরণ বদল মানেই override।

</details>

**Q19.** `private` vs `protected` vs `public`: default choice for fields?

- A. public, less code
- B. protected always
- C. private, expose behaviour through methods
- D. static public

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: field লুকিয়ে method দিয়ে নিয়ম রক্ষা। A যে কেউ বদলাতে পারে। B subclass-কে খুলে দেয় অকারণে। D global হয়ে যায়।

</details>

**Q20.** Immutability (readonly value object, e.g. Money) buys what?

- A. Smaller objects always
- B. Faster DB writes
- C. Safe sharing, no surprise mutation, easy reasoning/testing
- D. Automatic caching

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: তৈরি হওয়ার পর বদলায় না, তাই ভাগ করা নিরাপদ। B/D/A নিশ্চিত সুবিধা নয়।

</details>

**Q21.** God class smell: UserManager with 40 methods doing auth, billing, reports. First move?

- A. Add comments
- B. Make methods static
- C. Split by responsibility, extract collaborators behind interfaces
- D. Rename it

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: দায়িত্ব ভাগ করাই চিকিৎসা। D/B/A গঠন বদলায় না, static করলে test আরও কঠিন।

</details>

**Q22.** Tell, Don't Ask: `if (account.balance > amount) account.balance -= amount` outside the class is bad because…

- A. Subtraction is unsafe
- B. Getters are slow
- C. Balance should be public
- D. Rule lives outside; another caller can skip the check and corrupt state

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: নিয়ম object-এর ভেতরে `withdraw(amount)`-এ থাকা উচিত। B/A/C আসল কারণ নয়।

</details>

**Q23.** Anemic domain model: entities are bags of getters/setters, all logic in services. Senior verdict?

- A. Sometimes fine for CRUD; rules scattered across services hurt when invariants grow
- B. Always best practice
- C. Required for ORM
- D. Faster than rich model

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: সহজ CRUD-এ চলে, নিয়ম বাড়লে ছড়িয়ে পড়ে। B/C বাধ্যতামূলক দাবি ভুল। D গতির প্রমাণ নেই।

</details>

**Q24.** Dependency injection container resolves `PaymentGateway` to `BkashGateway`. Who decides the mapping?

- A. The database
- B. PHP runtime guesses
- C. Binding config/provider, outside the consumer
- D. The class using it

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: consumer interface চায়, mapping বাইরে বাঁধা। D হলে DIP ভাঙে। A/B ভুল।

</details>

**Q25.** Which is NOT a pillar of OOP?

- A. Polymorphism
- B. Inheritance
- C. Encapsulation
- D. Normalization

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: normalization database-এর বিষয়। বাকি তিনটা + abstraction মিলে চার স্তম্ভ।

</details>

**Q26.** Tight coupling example?

- A. OrderService does `new BkashGateway()` and reads `$_POST` inside
- B. Constructor takes interface
- C. Events between modules
- D. DTO between layers

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: concrete class + global input ভেতরে আটকানো। B/C/D আলগা করার কৌশল।

</details>

**Q27.** Value object vs entity?

- A. Entity cannot have methods
- B. Entity: identity matters (Order #5); value object: equality by value (Money 100 BDT)
- C. Value object has primary key
- D. Same thing

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C উল্টো, key entity-র। A/D ভুল।

</details>

**Q28.** Law of Demeter violation?

- A. Calling own method
- B. `order->customer->address->city` chains through strangers
- C. Using interface
- D. Passing DTO

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: অন্যের ভেতরের গঠনে হাত দেওয়া; গঠন বদলালে ভাঙে। বাকিগুলো স্বাভাবিক ব্যবহার।

</details>

**Q29.** When is inheritance the right tool?

- A. True is-a with shared behaviour and subtype keeps parent contract
- B. To avoid interfaces
- C. To access private fields
- D. Code reuse only, any two classes

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D শুধু reuse-এর জন্য inheritance টানলে LSP ভাঙে। C private পাওয়া যায় না। B উল্টো।

</details>

**Q30.** Mocking in tests is easy when code depends on interfaces because…

- A. Interfaces skip assertions
- B. Mocks run faster than DB always
- C. You inject a fake implementation; no real gateway/DB needed
- D. PHPUnit requires interfaces

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: নকল বাস্তবায়ন ঢোকানো যায়। B সবসময় সত্য নয়। A/D ভুল।

</details>


## 2. SQL

> 🇧🇩 **সহজ বাংলায়:** SQL query, join, index, transaction: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/sql.md)।

**Q1.** Execution order of a query?

- A. WHERE → SELECT → FROM → LIMIT
- B. FROM → SELECT → WHERE → HAVING
- C. FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
- D. SELECT → FROM → WHERE → GROUP BY

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D লেখার ক্রম, চলার ক্রম নয়। A/B ধাপ গুলিয়ে ফেলে; alias WHERE-এ না পাওয়ার কারণ এই ক্রম।

</details>

**Q2.** `SELECT branch_id, SUM(total) AS revenue FROM orders WHERE revenue > 1000 GROUP BY branch_id` fails because…

- A. GROUP BY must come first in text
- B. SUM needs HAVING always
- C. branch_id needs DISTINCT
- D. Alias revenue does not exist yet at WHERE time

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: WHERE চলে SELECT-এর আগে। B ভুল, শর্তটা group-এর ওপর হলে HAVING লাগত, কিন্তু error-এর কারণ alias। A/C অপ্রাসঙ্গিক।

</details>

**Q3.** WHERE vs HAVING?

- A. Identical, HAVING is newer
- B. HAVING only works with DISTINCT
- C. WHERE filters groups, HAVING filters rows
- D. WHERE filters rows before grouping; HAVING filters groups after aggregation

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C উল্টো। A/B ভুল; aggregate শর্ত HAVING-এ, row শর্ত WHERE-এ।

</details>

**Q4.** Customers with order count including zero-order customers: correct COUNT?

- A. COUNT(o.id) with LEFT JOIN
- B. COUNT(*) with LEFT JOIN
- C. SUM(o.id)
- D. COUNT(DISTINCT *)

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: মিল না পেলে o.id NULL, COUNT তা গোনে না, ফল 0। B NULL-ভরা row-টাকেও 1 গোনে। D syntax ভুল। C যোগফল, সংখ্যা নয়।

</details>

**Q5.** INNER JOIN vs LEFT JOIN?

- A. LEFT keeps all left rows, unmatched right columns NULL; INNER keeps matches only
- B. INNER keeps all left rows
- C. LEFT removes duplicates
- D. LEFT is faster always

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D গতির নিশ্চয়তা নেই। B উল্টো। C DISTINCT-এর কাজ।

</details>

**Q6.** `WHERE id NOT IN (SELECT customer_id FROM orders)` returns nothing when subquery contains one NULL. Why?

- A. Index missing
- B. Orders table locked
- C. x NOT IN (..., NULL) is never TRUE; use NOT EXISTS
- D. NOT IN is deprecated

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: NULL-এর সঙ্গে তুলনা UNKNOWN, তাই কোনো row TRUE হয় না। D/A/B কারণ নয়; NOT EXISTS নিরাপদ।

</details>

**Q7.** `WHERE email = NULL` matches?

- A. Rows with '' only
- B. All rows
- C. No rows; must use IS NULL
- D. Rows with empty email

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: NULL মানে অজানা, = দিয়ে মেলে না। D/A IS NULL বা ='' লাগবে। B ভুল।

</details>

**Q8.** COUNT(*) vs COUNT(email)?

- A. COUNT(email) counts duplicates twice
- B. COUNT(*) counts rows; COUNT(email) skips NULL emails
- C. Same always
- D. COUNT(*) skips NULL rows

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C NULL থাকলেই পার্থক্য। A/D ভুল সংজ্ঞা।

</details>

**Q9.** Second-highest salary per department, ties handled: best tool?

- A. MAX(salary) twice
- B. LIMIT 1 OFFSET 1 per department in a loop
- C. DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC), filter rank=2
- D. GROUP BY salary

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: tie-সহ rank ঠিক থাকে। B tie ভাঙে ও ধীর। A একটাই মান দেয়। D group করে, rank নয়।

</details>

**Q10.** ROW_NUMBER vs RANK vs DENSE_RANK on salaries 100,100,90?

- A. RANK 1,1,2; DENSE_RANK 1,1,3
- B. 1,1,2 for all
- C. ROW_NUMBER 1,2,3; RANK 1,1,3; DENSE_RANK 1,1,2
- D. All give 1,2,3

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: RANK ফাঁক রাখে, DENSE_RANK রাখে না। B/A/D ক্রম গুলিয়ে ফেলে।

</details>

**Q11.** Latest order per customer: correct pattern?

- A. ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC)=1, or DISTINCT ON in Postgres
- B. GROUP BY customer_id, SELECT MAX(created_at), other columns loose
- C. ORDER BY created_at LIMIT 1
- D. HAVING MAX(created_at)

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: পুরো row-টা পাওয়া যায়। B loose column ভুল row দিতে পারে। C সবার মধ্যে একটা। D syntax/যুক্তি ভুল।

</details>

**Q12.** Join multiplies rows: orders JOIN order_items, then SUM(o.total) is inflated because…

- A. SUM is broken with joins
- B. Need DISTINCT on SUM
- C. Index missing
- D. Order total repeats per item row; pre-aggregate or sum at item grain

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: grain বদলে গেছে। A ভুল। B DISTINCT SUM-এ কাজের নয়। C গতির বিষয়, মানের নয়।

</details>

**Q13.** EXISTS vs IN for 'customers who have any order'?

- A. EXISTS stops at first match and is NULL-safe; IN materialises list, NULL trap with NOT IN
- B. IN always faster
- C. EXISTS returns duplicates
- D. IN cannot use index

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B নিশ্চিত নয়। C EXISTS duplicate দেয় না। D ভুল।

</details>

**Q14.** Anti-join: products never sold?

- A. INNER JOIN sales WHERE qty=0
- B. CROSS JOIN
- C. LEFT JOIN sales ON ... WHERE s.id IS NULL, or NOT EXISTS
- D. UNION

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: মিল নেই এমন row বাছা। A বিক্রি হওয়া row-ই আনে। B সব জোড়া বানায়। D তালিকা জোড়ে।

</details>

**Q15.** Composite index (branch_id, created_at): query filters only created_at. Index use?

- A. Leftmost column missing, so B-tree cannot seek efficiently; may scan whole index
- B. Full use
- C. Error
- D. Automatic reorder

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: বামদিকের column ছাড়া seek হয় না। B/D ভুল ধারণা। C query চলবে, ধীরে।

</details>

**Q16.** Index on (status, created_at) for `WHERE status='paid' ORDER BY created_at`: why this order?

- A. Order never matters
- B. created_at first always
- C. Alphabetical
- D. Equality column first, then range/sort column

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: সমান শর্ত আগে, সাজানো পরে। C/B/A নিয়ম নয়।

</details>

**Q17.** Which kills index use on created_at?

- A. created_at BETWEEN ... AND ...
- B. ORDER BY created_at
- C. created_at >= '2026-01-01'
- D. DATE(created_at) = '2026-01-01' (function on column, no expression index)

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: column-এ function লাগালে সাধারণ index মেলে না। বাকিগুলো index-বান্ধব।

</details>

**Q18.** Seq Scan in EXPLAIN is always bad?

- A. Yes, add index
- B. Means table corrupted
- C. No: small table or most rows returned, seq scan is cheapest
- D. Only in MySQL

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: বেশিরভাগ row লাগলে পুরো পড়াই সস্তা। A অন্ধ index। D/B ভুল।

</details>

**Q19.** Dirty read means reading…

- A. Old backup
- B. Deleted rows
- C. NULL values
- D. Uncommitted data from another transaction

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/A/C অন্য ধারণা; isolation level এই ঝুঁকি আটকায়।

</details>

**Q20.** Postgres default isolation + MySQL InnoDB default?

- A. Postgres Read Committed; InnoDB Repeatable Read
- B. Both Read Uncommitted
- C. Postgres Repeatable Read; InnoDB Read Committed
- D. Both Serializable

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/B/C জোড়া ভুল; interview-তে এই জোড়াটাই জিজ্ঞেস করে।

</details>

**Q21.** Oversell guard: stock 1, two buyers. Safe update?

- A. Cache stock in Redis only
- B. Lock whole table forever
- C. UPDATE products SET stock=stock-1 WHERE id=? AND stock>0; check affected rows
- D. Read stock in app, check >0, then UPDATE

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: শর্তসহ atomic update, একটাই সফল হবে। D race condition। B অতিরিক্ত ও ধীর। A DB সত্যের উৎস নয়।

</details>

**Q22.** Deadlock prevention, practical set?

- A. Longer transactions
- B. Disable indexes
- C. Consistent lock order, short transactions, retry on deadlock error
- D. Use SERIALIZABLE everywhere

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A ঝুঁকি বাড়ায়। B অপ্রাসঙ্গিক। D contention বাড়ায়।

</details>

**Q23.** UNIQUE constraint vs app-level check for email?

- A. Unique slows reads to unusable
- B. Use index without unique
- C. DB unique is the last line: two concurrent requests both pass app check, only constraint stops duplicate
- D. App check enough

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: race-এ app check ফাঁকি খায়। D বিপজ্জনক। A বাড়াবাড়ি। B duplicate আটকায় না।

</details>

**Q24.** DELETE vs TRUNCATE vs DROP?

- A. DELETE row-wise, WHERE allowed, rollback-able; TRUNCATE empties table fast; DROP removes table
- B. TRUNCATE keeps structure? No, removes table
- C. Same
- D. DROP deletes rows only

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C/B/D সংজ্ঞা উল্টোপাল্টা।

</details>

**Q25.** Normalization to 3NF mainly removes…

- A. Indexes
- B. NULLs entirely
- C. Update/insert/delete anomalies from duplicated facts
- D. All joins

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: এক তথ্য এক জায়গায়। D উল্টো, join বাড়তে পারে। A/B লক্ষ্য নয়।

</details>

**Q26.** Denormalize (store customer_name on order) when?

- A. Never allowed
- B. Measured read pain, and you accept update cost/staleness, e.g. invoice snapshot
- C. To avoid foreign keys
- D. Always for speed

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: মাপা যন্ত্রণা + মূল্য মেনে। D অন্ধ। A invoice snapshot বৈধ কারণ। C ভুল উদ্দেশ্য।

</details>

**Q27.** Keyset (cursor) pagination beats OFFSET 100000 because…

- A. DB seeks by last seen key instead of scanning/discarding 100k rows; stable under inserts
- B. Cursor uses less SQL
- C. Cursor sorts automatically
- D. OFFSET is deprecated

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B/D/C কারণ নয়; গভীর page-এ OFFSET ফেলে দেওয়ার কাজ করে।

</details>

**Q28.** UNION vs UNION ALL?

- A. Identical
- B. UNION ALL removes duplicates
- C. UNION ALL needs same column names only
- D. UNION dedupes (sort/hash cost); UNION ALL keeps all, faster when dupes impossible

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B উল্টো। A/C ভুল।

</details>

**Q29.** Self-join for employee + manager name needs…

- A. GROUP BY manager_id
- B. Recursive CTE always
- C. Two tables
- D. Same table twice with aliases: employees e JOIN employees m ON e.manager_id=m.id (LEFT if no manager)

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C ভুল, alias-ই যথেষ্ট। B গাছের সব স্তরের জন্য। A নাম আনে না।

</details>

**Q30.** `LIKE '%rahim%'` on name cannot use normal B-tree index because…

- A. Name column too short
- B. LIKE is case-sensitive always
- C. Wildcard anywhere breaks it
- D. Leading wildcard: no known prefix to seek; use trigram/full-text index

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: শুরু জানা না থাকলে seek হয় না; 'rahim%' চলত। C/B/A ভুল ব্যাখ্যা।

</details>


## 3. OS

> 🇧🇩 **সহজ বাংলায়:** Operating system: process, thread, memory: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/dsa-oop-cs.md)।

**Q1.** Process vs thread?

- A. Process is lighter
- B. Process: own memory; threads share process memory, own stack/registers
- C. Identical
- D. Thread has own address space; process shares

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D উল্টো। C ভুল। A thread হালকা। ভাগ করা memory-ই race-এর উৎস।

</details>

**Q2.** Race condition is…

- A. Two threads, result depends on timing/order of shared access
- B. Network delay
- C. Slow CPU
- D. Deadlock synonym

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C/D/B আলাদা সমস্যা; deadlock আটকে থাকা, race অনিশ্চিত ফল।

</details>

**Q3.** Deadlock needs which set?

- A. High CPU only
- B. Long query
- C. Mutual exclusion, hold-and-wait, no preemption, circular wait
- D. Two databases

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: চার শর্ত একসঙ্গে। বাকিগুলো একা deadlock বানায় না।

</details>

**Q4.** Stack vs heap?

- A. Same memory
- B. Stack: function calls/locals, LIFO, auto-freed; heap: dynamic allocation, manual/GC managed
- C. Heap is faster always
- D. Stack stores files

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C নিশ্চিত নয়। D/A ভুল।

</details>

**Q5.** Context switch cost comes from…

- A. Saving/restoring registers, cache/TLB pollution
- B. DNS lookup
- C. Disk spin-up
- D. Compiling code

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো switch-এর খরচ নয়।

</details>

**Q6.** Concurrency vs parallelism?

- A. Parallelism needs one core
- B. Concurrency needs GPU
- C. Same
- D. Concurrency: dealing with many tasks interleaved; parallelism: executing simultaneously on cores

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক core-এও concurrency হয়। C/A/B ভুল।

</details>

**Q7.** Mutex vs semaphore?

- A. Identical
- B. Mutex: one owner locks/unlocks; semaphore: counter allows N permits
- C. Semaphore only for files
- D. Mutex allows N owners

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D ভুল। C সীমাবদ্ধতা নয়।

</details>

**Q8.** Virtual memory lets a process…

- A. Use infinite RAM
- B. Skip CPU cache
- C. Share all memory
- D. See its own address space; pages mapped to RAM/swap, isolation between processes

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A অসীম নয়। B/C ভুল; isolation-ই বড় সুবিধা।

</details>

**Q9.** Page fault means…

- A. Needed page not in RAM; OS loads it (minor) or from disk (major)
- B. Permission denied
- C. Program crashed always
- D. Disk full

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: স্বাভাবিক ঘটনা, major হলে ধীর। C/D/B অন্য error।

</details>

**Q10.** Thrashing is…

- A. Disk defragmentation
- B. Thread starvation synonym
- C. CPU overheating
- D. Too many processes, constant paging, little real work done

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B আলাদা। RAM-এর চেয়ে working set বড় হলে হয়।

</details>

**Q11.** System call is…

- A. Compiler step
- B. Request from user mode to kernel: read file, open socket, fork
- C. HTTP request
- D. Calling another function in same process

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: mode বদলায়। D সাধারণ function call। C/A ভুল স্তর।

</details>

**Q12.** User mode vs kernel mode: why split?

- A. Only for drivers
- B. Kernel mode is slower code
- C. Speed only
- D. Protection: user code cannot touch hardware/other memory directly

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: নিরাপত্তা ও স্থিতি। C/B/A মূল কারণ নয়।

</details>

**Q13.** File descriptor leak symptom?

- A. DNS failure
- B. Too many open files error after running a while
- C. High CPU at start
- D. Clock drift

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: close না করা socket/file জমে সীমা ছোঁয়। বাকিগুলো অন্য রোগ।

</details>

**Q14.** Zombie process is…

- A. Killed process
- B. Finished child whose exit status parent never collected
- C. Running forever
- D. Daemon

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: parent wait() করেনি। C/A/D ভুল সংজ্ঞা।

</details>

**Q15.** Daemon vs foreground process?

- A. Foreground cannot write files
- B. Daemon needs GUI
- C. Daemon is faster
- D. Daemon runs background, detached from terminal

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। বাকিগুলো ভুল দাবি।

</details>

**Q16.** Signal SIGTERM vs SIGKILL?

- A. Same
- B. SIGKILL allows cleanup
- C. SIGTERM: polite stop, app can clean up; SIGKILL: immediate, cannot be caught
- D. SIGTERM cannot be caught

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: graceful shutdown SIGTERM ধরেই হয়। A/B/D উল্টো।

</details>

**Q17.** CPU-bound vs I/O-bound: Node event loop suffers with…

- A. CPU-bound blocking work on main thread
- B. Neither
- C. I/O-bound
- D. Both equally

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: ভারী হিসাব loop আটকায়, সব request থামে। I/O অপেক্ষা loop ছেড়ে দেয়।

</details>

**Q18.** Preemptive vs cooperative scheduling?

- A. Same
- B. Preemptive needs app code
- C. Cooperative is OS default everywhere
- D. Preemptive: OS can interrupt running task; cooperative: task must yield

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A/C/B ভুল; আধুনিক OS preemptive।

</details>

**Q19.** Starvation vs deadlock?

- A. Starvation needs circular wait
- B. Deadlock resolves itself
- C. Same
- D. Starvation: task waits indefinitely while others progress; deadlock: circular wait, none progress

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B গুলিয়ে ফেলে।

</details>

**Q20.** Copy-on-write after fork() means…

- A. Pages shared until one side writes, then copied
- B. Disk copy
- C. Full memory copy immediately
- D. No memory shared ever

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: fork সস্তা হয়। C পুরনো ধারণা। D/B ভুল।

</details>

**Q21.** Cache locality: iterating array row-wise beats column-wise in C because…

- A. Compiler magic
- B. Sequential access pulls cache lines that get fully used
- C. Arrays sort themselves
- D. Heap is sequential

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: cache line-এর বাকি data কাজে লাগে। A/C/D ব্যাখ্যা নয়।

</details>

**Q22.** L1/L2/L3 cache vs RAM: interview point?

- A. RAM is faster
- B. Cache tiny but ~100x faster; locality decides real speed
- C. Cache bigger than RAM
- D. Cache stores files

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/A উল্টো। D ভুল।

</details>

**Q23.** Blocking vs non-blocking I/O?

- A. Blocking waits; non-blocking returns immediately, readiness via epoll/event loop
- B. Non-blocking is always parallel
- C. Blocking uses threads only
- D. Same with timeout

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B parallelism নয়। C/D ভুল।

</details>

**Q24.** epoll/kqueue exists to…

- A. Speed disk
- B. Schedule cron
- C. Watch thousands of sockets efficiently without a thread per connection
- D. Encrypt traffic

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: Node/nginx-এর ভিত্তি। বাকিগুলো অন্য কাজ।

</details>

**Q25.** OOM killer acts when…

- A. Disk full
- B. CPU 100%
- C. Too many threads only
- D. Memory exhausted; kernel kills a process to survive

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/A/C trigger নয়; container memory limit-এও একই ঘটে।

</details>

**Q26.** Load average 8 on 4 cores means…

- A. 8 GB RAM used
- B. About 8 runnable/waiting tasks; oversubscribed vs 4 cores
- C. Error code 8
- D. 8% CPU

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C ভুল একক।

</details>

**Q27.** Inode exhaustion: disk has space but file creation fails because…

- A. RAM full
- B. Permissions
- C. CPU busy
- D. No inodes left: too many small files

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: df -i দিয়ে দেখতে হয়। B আলাদা error দিত। A/C কারণ নয়।

</details>

**Q28.** Hard link vs symlink?

- A. Same
- B. Hard link crosses filesystems freely
- C. Hard link: another name for same inode; symlink: path pointer, can dangle
- D. Symlink shares inode

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A/D ভুল। B hard link একই filesystem-এ সীমাবদ্ধ।

</details>

**Q29.** chmod 755 means…

- A. Octal for 755 MB
- B. Everyone write
- C. Owner rwx, group rx, others rx
- D. Owner read only

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: 7=rwx, 5=rx। B 777 হতো। D/A ভুল।

</details>

**Q30.** Swap usage high + latency spikes: first interpretation?

- A. CPU upgrade needed first
- B. Network issue
- C. Normal, ignore
- D. RAM pressure; working set exceeds RAM, paging hurts latency

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C বিপদ লুকায়। A/B প্রমাণ ছাড়া সিদ্ধান্ত।

</details>


## 4. DSA

> 🇧🇩 **সহজ বাংলায়:** Data structure ও algorithm pattern: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/dsa-oop-cs.md)।

**Q1.** Binary search needs…

- A. Recursion always
- B. Sorted array, O(log n)
- C. Linked list
- D. Hash map

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: সাজানো না হলে মাঝখান দেখে অর্ধেক বাদ দেওয়া যায় না। D/C-তে এই কৌশল খাটে না। A iterative-ও হয়।

</details>

**Q2.** Hash map average lookup vs worst case?

- A. O(log n) average
- B. Always O(1)
- C. O(n) average
- D. O(1) average, O(n) worst with many collisions

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: collision বাড়লে chain লম্বা হয়। B interview trap। A tree map-এর। C linear search-এর।

</details>

**Q3.** Two-sum in O(n): key idea?

- A. Recursion
- B. Store seen values in hash map; check complement in O(1)
- C. Sort then nested loop
- D. Binary search each

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C O(n²)। D O(n log n) হয় কিন্তু সেরা নয়। A অপ্রাসঙ্গিক।

</details>

**Q4.** Sliding window fits…

- A. Graph cycles
- B. Contiguous subarray/substring with condition that expands/shrinks monotonically
- C. Any array problem
- D. Sorting strings

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: টানা অংশ + শর্ত। C বাড়াবাড়ি। A/D অন্য pattern।

</details>

**Q5.** Two pointers on sorted array for pair sum: why move left pointer when sum too small?

- A. Cache
- B. Random
- C. Sorted order guarantees larger values to the right, so sum must grow
- D. To skip duplicates only

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: সাজানো বলেই সিদ্ধান্ত নিরাপদ। B/D/A কারণ নয়।

</details>

**Q6.** Stack vs queue order?

- A. Stack LIFO, queue FIFO
- B. Both LIFO
- C. Both FIFO
- D. Stack FIFO, queue LIFO

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D উল্টো। B/C ভুল।

</details>

**Q7.** BFS uses which structure, and finds what in unweighted graph?

- A. Queue; shortest path in edges
- B. Stack; deepest path
- C. Hash set; cycles only
- D. Heap; min weight

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B DFS-এর বর্ণনা। D Dijkstra। C অসম্পূর্ণ।

</details>

**Q8.** DFS iterative uses stack; recursion depth risk is…

- A. Hash collision
- B. Call stack overflow on deep/skewed input
- C. Heap overflow
- D. Queue full

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: গভীর chain-এ recursion ভাঙে। বাকিগুলো অন্য ব্যর্থতা।

</details>

**Q9.** Top-K largest from stream: best structure?

- A. Max-heap of all n
- B. Sort all each time
- C. Min-heap of size K, O(n log K)
- D. Linked list

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: ছোট heap-এ K-টা রাখা। B/A বেশি খরচ। D খোঁজা ধীর।

</details>

**Q10.** Heap push/pop cost?

- A. O(n)
- B. O(n log n)
- C. O(log n)
- D. O(1)

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: গাছের উচ্চতা ধরে ওঠানামা। D peek-এর। A/B বাড়তি।

</details>

**Q11.** Merge sort vs quicksort interview trade-off?

- A. Merge: stable, O(n) extra space, guaranteed O(n log n); quick: in-place, average fast, worst O(n²)
- B. Same space
- C. Merge worst O(n²)
- D. Quick always stable

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/C/B ভুল দাবি।

</details>

**Q12.** Stable sort matters when…

- A. Array small
- B. Using heap
- C. Secondary order must survive: sort by name, then by department keeping name order inside
- D. Sorting numbers only

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D-তে চোখে পড়ে না। A/B শর্ত নয়।

</details>

**Q13.** Linked list vs array: insert at head / random access?

- A. List wins both
- B. Same
- C. Array wins both
- D. List O(1) head insert, O(n) access; array O(1) access, O(n) head insert

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A একপেশে। B ভুল।

</details>

**Q14.** Detect cycle in linked list: Floyd method?

- A. Hash set of values
- B. Sort nodes
- C. Reverse list
- D. Slow/fast pointers; they meet if cycle exists, O(1) space

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: মান নয়, node-এর মিল। A মান duplicate-এ ভুল করবে ও জায়গা খায়। C/B পদ্ধতি নয়।

</details>

**Q15.** BST inorder traversal gives…

- A. Sorted order
- B. Reverse only
- C. Level order
- D. Random order

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: বাম-মূল-ডান মানেই সাজানো। বাকিগুলো অন্য traversal।

</details>

**Q16.** Balanced BST (AVL/red-black) guarantees…

- A. O(1) search
- B. Sorted array
- C. O(log n) search/insert/delete by keeping height bounded
- D. No rotations

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A hash-এর দাবি। B/D ভুল; rotation দিয়েই ভারসাম্য রাখে।

</details>

**Q17.** Trie fits which problem?

- A. Prefix search: autocomplete, dictionary words
- B. Shortest path
- C. Top-K numbers
- D. Cycle detection

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: অক্ষর ধরে নামা। বাকিগুলো অন্য structure-এর কাজ।

</details>

**Q18.** DP signal in a problem?

- A. Greedy choice obvious
- B. Overlapping subproblems + optimal substructure; memoize/tabulate
- C. Sorted input
- D. Graph with weights

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A greedy-র সংকেত। C/D যথেষ্ট নয়।

</details>

**Q19.** Memoization vs tabulation?

- A. Top-down recursion + cache vs bottom-up table filling
- B. Same code
- C. Tabulation uses recursion
- D. Memoization needs sorted input

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B/C/D ভুল।

</details>

**Q20.** Greedy fails when…

- A. Input large
- B. Local best choice blocks global optimum; coin systems without canonical denominations
- C. Negative numbers only
- D. Using heap

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: প্রমাণ ছাড়া greedy ঝুঁকি। A/D/C শর্ত নয়।

</details>

**Q21.** Dijkstra limitation?

- A. Only trees
- B. Unweighted graphs
- C. Negative edge weights break its greedy finalization
- D. Needs sorted array

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: negative edge-এ Bellman-Ford। B-তে BFS-ই যথেষ্ট। D/A ভুল।

</details>

**Q22.** Union-Find fits…

- A. Connectivity: same component? merge sets, near O(1) amortized
- B. Shortest path
- C. Autocomplete
- D. Sorting

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য pattern।

</details>

**Q23.** Monotonic stack classic use?

- A. Hashing
- B. Level order
- C. Binary search
- D. Next greater element in O(n)

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: অপেক্ষমাণ ছোট মানগুলো stack-এ থাকে। বাকিগুলো অপ্রাসঙ্গিক।

</details>

**Q24.** Prefix sum answers range sum queries in…

- A. O(1) after O(n) build: pref[r]-pref[l-1]
- B. O(n²)
- C. O(n) each
- D. O(log n) build

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C build ছাড়া হিসাব। D/B ভুল খরচ।

</details>

**Q25.** Backtracking pruning point?

- A. Cut branch early when constraint already violated
- B. Use DP table
- C. Try all, filter at end
- D. Sort input always

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: আগেভাগে কাটলেই গাছ ছোট হয়। C পুরো খোঁজা। D/B কৌশল নয়।

</details>

**Q26.** Recursion base case missing causes…

- A. Compiler error always
- B. Wrong answer only
- C. Faster run
- D. Infinite recursion, stack overflow

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B কম বলা। C/A ভুল।

</details>

**Q27.** Big-O of nested loops i<n, j<i?

- A. O(n)
- B. O(2^n)
- C. O(n²): about n²/2 iterations, constants dropped
- D. O(n log n)

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: অর্ধেক হলেও বর্গ। A/D/B কম ধরা।

</details>

**Q28.** Space complexity of recursion depth n (each frame O(1))?

- A. O(n²)
- B. O(1)
- C. O(log n) always
- D. O(n) call stack

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: frame জমে। B iterative ভাবনা। A/C ভুল।

</details>

**Q29.** Interval merge: first step?

- A. Sort by start, then sweep merging overlaps
- B. Two pointers unsorted
- C. Hash map
- D. Heap

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: সাজানো ছাড়া overlap ধরা যায় না। বাকিগুলো ধাপ নয়।

</details>

**Q30.** LRU cache O(1) get/put needs…

- A. Queue only
- B. BST only
- C. Hash map + doubly linked list
- D. Array + sort

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: map খোঁজে, list ক্রম রাখে। D/B/A O(1) দুটোই দেয় না।

</details>


## 5. JavaScript / TypeScript

> 🇧🇩 **সহজ বাংলায়:** JS output prediction ও Node-এর ভিত্তি: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/react-nextjs.md)।

**Q1.** Output? `console.log(typeof null)`

- A. Error
- B. 'object'
- C. 'null'
- D. 'undefined'

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: পুরনো JS bug, আজও আছে। C যুক্তিসংগত কিন্তু ভুল। D/A নয়।

</details>

**Q2.** Output? `console.log(1 + '2' + 3)`

- A. '123'
- B. '15'
- C. NaN
- D. 6

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: প্রথমে '12', তারপর '123' string জোড়া। D সংখ্যার হিসাব ধরে। B ক্রম ভুল। C নয়।

</details>

**Q3.** Output? `console.log('5' - 2)`

- A. NaN
- B. '52'
- C. Error
- D. 3

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: minus string-কে সংখ্যা বানায়। B plus-এর আচরণ। A/C ভুল।

</details>

**Q4.** `[] == false` and `[] === false`?

- A. false, false
- B. true, true
- C. Error
- D. true, false

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: == coercion-এ [] খালি string হয়ে 0 হয়। === type মেলায়, false। B/A/C ভুল।

</details>

**Q5.** Output order? `console.log(1); setTimeout(()=>console.log(2),0); Promise.resolve().then(()=>console.log(3)); console.log(4)`

- A. 1,4,2,3
- B. 1,4,3,2
- C. 1,3,4,2
- D. 1,2,3,4

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: sync আগে, microtask (Promise) তারপর, macrotask (timer) শেষে। বাকিগুলো এই ক্রম ভাঙে।

</details>

**Q6.** `var` in loop with setTimeout prints (i=0..2)?

- A. undefined thrice
- B. Error
- C. 0,1,2
- D. 3,3,3

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: var একটাই binding ভাগ করে, শেষে 3। let হলে 0,1,2। A/B ভুল।

</details>

**Q7.** TDZ: `console.log(x); let x = 5`?

- A. ReferenceError
- B. undefined
- C. 5
- D. null

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: let hoist হয় কিন্তু temporal dead zone-এ ছোঁয়া যায় না। B var-এর আচরণ। C/D ভুল।

</details>

**Q8.** Closure is…

- A. Callback synonym
- B. Function plus variables from its defining scope, kept alive
- C. Class method
- D. Anonymous function

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C আংশিক বা ভুল; scope ধরে রাখাই মূল কথা।

</details>

**Q9.** Arrow function `this` comes from…

- A. Caller
- B. Surrounding lexical scope at definition
- C. New object
- D. Global always

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: arrow নিজের this বাঁধে না। A regular function-এর নিয়ম। D/C ভুল।

</details>

**Q10.** Method extracted: `const f = obj.method; f()`: this inside (strict mode)?

- A. obj
- B. undefined
- C. window always
- D. Error at extraction

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: ডাকার ধরন this ঠিক করে, খালি ডাকে undefined। A ধরে রাখে না। C sloppy mode-এ হতে পারে। D ভুল।

</details>

**Q11.** `Promise.all` rejects when…

- A. Never
- B. Slowest finishes
- C. All reject
- D. First rejection; other promises keep running but result is lost

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: একটা fail মানেই all fail, বাকিরা থামে না। C allSettled-এর ভাবনা। B/A ভুল।

</details>

**Q12.** Promise.allSettled vs all?

- A. all returns statuses
- B. allSettled rejects faster
- C. Same
- D. allSettled waits for every outcome, reports status per promise

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/B/A ভুল; আংশিক সাফল্য দরকার হলে allSettled।

</details>

**Q13.** async function always returns…

- A. undefined
- B. Value directly
- C. A Promise
- D. Callback

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: return মান resolved promise-এ মোড়ানো। B/A/D ভুল।

</details>

**Q14.** Unhandled rejection risk: `async () => { throw }` called without catch/await in try?

- A. Caught by global try
- B. Returns error object
- C. Unhandled promise rejection; Node may crash process depending on flags/version
- D. Silent always

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D/A বিপজ্জনক ধারণা। B ভুল।

</details>

**Q15.** Event loop: long synchronous loop in request handler causes…

- A. DB lock
- B. Only that request slow
- C. Memory leak
- D. All requests stall: loop blocked, timers/health checks delayed

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক thread, সবাই অপেক্ষা করে। B কম বলা। A/C অন্য রোগ।

</details>

**Q16.** process.nextTick vs Promise.then order in Node?

- A. nextTick queue runs before microtask queue
- B. Timer first
- C. Random
- D. Promise first

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: nextTick সবার আগে, অপব্যবহারে loop আটকায়। D/B/C ভুল।

</details>

**Q17.** setImmediate vs setTimeout(0) inside I/O callback?

- A. setImmediate first inside I/O cycle
- B. setTimeout always first
- C. Random always
- D. Same tick

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: I/O callback-এর ভেতরে immediate আগে। বাইরে ক্রম নিশ্চিত নয়। B/C/D ভুল।

</details>

**Q18.** Shallow copy `{...obj}` trap?

- A. Copies nothing
- B. Freezes obj
- C. Nested objects still shared; mutating nested mutates original
- D. Deep by default

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: এক স্তরই কপি। A/D/B ভুল; structuredClone deep করে।

</details>

**Q19.** `Object.freeze` is…

- A. Shallow: top-level locked, nested still mutable
- B. Same as const on properties
- C. Deep freeze
- D. Encryption

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C সাধারণ ভুল। D/B ভুল। const binding আটকায়, object নয়।

</details>

**Q20.** Map vs plain object for cache keys?

- A. Object better for any key type
- B. Same
- C. Map: any key type, insertion order, size property; object keys become strings/symbols
- D. Map cannot iterate

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A উল্টো। B/D ভুল।

</details>

**Q21.** Debounce vs throttle?

- A. Same
- B. Debounce: wait for pause; throttle: at most once per interval
- C. Debounce for scroll always
- D. Throttle waits for pause

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: search input-এ debounce, scroll/resize-এ throttle। A/D উল্টো। C নিয়ম নয়।

</details>

**Q22.** `==` null/undefined special: `null == undefined`, `null == 0`?

- A. true, false
- B. true, true
- C. Error
- D. false, false

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: null শুধু undefined-এর সমান ==-তে। B/D/C ভুল।

</details>

**Q23.** NaN checks: `NaN === NaN`, correct check?

- A. false; x == NaN
- B. false; Number.isNaN(x)
- C. true; use ==
- D. true; typeof

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: NaN নিজেরও সমান নয়। C/D/A ভুল পদ্ধতি।

</details>

**Q24.** Hoisting: function declaration vs const arrow called before definition?

- A. Arrow hoisted fully
- B. Both work
- C. Declaration hoisted fully; const arrow in TDZ, ReferenceError
- D. Both error

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A ক্রম গুলিয়ে ফেলে।

</details>

**Q25.** Prototype chain lookup: property not on object?

- A. Creates property
- B. Error
- C. Returns null
- D. Walks up prototype chain, then undefined

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/C/A ভুল; class এই ব্যবস্থার ওপরের সাজ।

</details>

**Q26.** `this` in class method passed as callback unbound?

- A. Global object in strict
- B. Class instance always
- C. Lost; bind or arrow wrapper needed
- D. Bound automatically

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: React পুরনো class component-এর classic bug। D/B ভুল। A strict-এ নয়।

</details>

**Q27.** JSON.parse(JSON.stringify(obj)) deep clone loses…

- A. Functions, undefined, Date becomes string, circular refs throw
- B. Nested objects
- C. Numbers
- D. Strings

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/C টিকে থাকে। B nested কপি হয়, সেটাই উদ্দেশ্য।

</details>

**Q28.** AbortController use in fetch search box?

- A. Speeds server
- B. Retries automatically
- C. Caches response
- D. Cancel stale request so slow old response cannot overwrite new results

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: race আটকায়। A/B/C কাজ নয়।

</details>

**Q29.** TypeScript `unknown` vs `any`?

- A. Same
- B. unknown forces narrowing before use; any disables checking
- C. unknown is runtime type
- D. any is safer

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D উল্টো। C ভুল, type compile-time।

</details>

**Q30.** Types vs runtime safety: API returns wrong shape, TS type says fine. Guard?

- A. Add more interfaces
- B. Runtime validation (zod) at boundary; types vanish at runtime
- C. Trust type
- D. Use any

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/A/D runtime-এ কিছু যাচাই করে না।

</details>


## 6. Laravel / PHP

> 🇧🇩 **সহজ বাংলায়:** Laravel lifecycle, Eloquent, queue: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/laravel-php.md)।

**Q1.** Laravel request entry point and path?

- A. Controller first
- B. public/index.php → bootstrap → HTTP kernel → middleware → router → controller → response
- C. artisan serve handles prod
- D. routes/web.php directly

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/C ভুল জায়গা। A ক্রম উল্টো।

</details>

**Q2.** bind vs singleton in container?

- A. bind caches forever
- B. bind: new instance each resolve; singleton: one shared instance per request/app
- C. Same
- D. Singleton per user session

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/D/A ভুল; scoped request-জুড়ে একটা।

</details>

**Q3.** Service provider register() vs boot()?

- A. register runs per route
- B. register: bind into container only; boot: after all registered, can use other services
- C. Same phase
- D. boot binds, register uses

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: register-এ অন্য service ধরা বিপজ্জনক। D উল্টো। C/A ভুল।

</details>

**Q4.** N+1 query: orders list, each shows customer name, 101 queries. Fix?

- A. Eager load: Order::with('customer')
- B. Raw SQL always
- C. Cache whole page only
- D. Add index on name

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: দুই query-তে শেষ। C লক্ষণ ঢাকে। D query সংখ্যা কমায় না। B বাড়াবাড়ি।

</details>

**Q5.** preventLazyLoading in dev helps by…

- A. Speeding prod
- B. Disabling Eloquent
- C. Caching relations
- D. Throwing when lazy relation accessed, exposing N+1 early

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A/C/B কাজ নয়।

</details>

**Q6.** Mass assignment: `User::create($request->all())` with is_admin in payload, is_admin fillable. Result?

- A. Validation blocks it
- B. Laravel strips unknown fields
- C. Privilege escalation: attacker sets is_admin=1
- D. Error

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: fillable-এ থাকলেই বসে। A validation আলাদা করে লিখতে হয়। B/D ভুল ধারণা।

</details>

**Q7.** $fillable vs $guarded senior choice?

- A. Whitelist fillable for sensitive models; guarded=[] opens everything
- B. Same
- C. Neither matters with validation
- D. Guarded empty array safest

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D উল্টো বিপদ। B/C ভুল; validation থাকলেও স্তর দুটো আলাদা।

</details>

**Q8.** Route model binding implicit: `function show(Post $post)` with missing id gives…

- A. 500
- B. 404 automatically
- C. Null post
- D. Empty model

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C explicit find-এর আচরণ। A/D ভুল।

</details>

**Q9.** Scoped binding prevents…

- A. Mass assignment
- B. Child model from another parent: /users/1/posts/9 where post 9 belongs to user 2 → 404
- C. CSRF
- D. Slow queries

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: IDOR-ধাঁচের ফাঁক বন্ধ। বাকিগুলো অন্য স্তর।

</details>

**Q10.** Middleware order trap: auth after throttle vs before?

- A. Only one middleware allowed
- B. Middleware runs after controller
- C. Order never matters
- D. Order changes behaviour: throttle by user needs auth first; global vs route order matters

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/B/A ভুল।

</details>

**Q11.** Queue job retries: retry_after must be…

- A. Equal to timeout always
- B. Zero
- C. Shorter than job runtime
- D. Longer than max job runtime, else job runs twice concurrently

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: নাহলে একই job দুই worker-এ। C উল্টো। B/A ভুল।

</details>

**Q12.** Idempotent job design for sending invoice email?

- A. Trust queue exactly-once
- B. Send twice, user ignores
- C. Dedupe key/unique constraint + check sent_at before sending
- D. Disable retries

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: queue at-least-once ধরে নাও। A ভুল নিশ্চয়তা। D ব্যর্থতা লুকায়। B পণ্যের ক্ষতি।

</details>

**Q13.** ShouldQueue + dispatch after DB commit: why afterCommit?

- A. Speed
- B. Queue needs commit flag for billing
- C. Avoids serialization
- D. Worker may run before transaction commits and not see the row

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: race condition। A/B/C কারণ নয়।

</details>

**Q14.** Cache stampede on hot key expiry: guard?

- A. Disable cache
- B. Bigger server
- C. Lock/jitter/early refresh so one request rebuilds, others wait or serve stale
- D. Longer TTL only

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D শুধু পেছায়। A/B সমাধান নয়।

</details>

**Q15.** Policy vs Gate?

- A. Same
- B. Policy: per-model authorization class; Gate: simple closure checks not tied to a model
- C. Gate for models only
- D. Policy replaces auth

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/C/D ভুল।

</details>

**Q16.** FormRequest over controller validation because…

- A. Faster
- B. Validation + authorization separated, controller stays thin, reusable
- C. Skips rules
- D. Auto-saves model

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/C/D দাবি ভুল।

</details>

**Q17.** Migration on huge table: adding index in MySQL/Postgres prod, safe way?

- A. Edit old migration already run
- B. Concurrent/online index build, expand-contract for column changes, backfill in batches
- C. Run in peak, lock fine
- D. Drop table, recreate

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C lock-এ site থামে। D/A data/ইতিহাস নষ্ট।

</details>

**Q18.** Eloquent vs query builder vs raw SQL choice?

- A. Eloquent for model logic/relations; builder for reports/joins; raw for proven hot spots, parameterised
- B. Builder cannot join
- C. Eloquent always
- D. Raw always fastest so default

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: কাজ অনুযায়ী। C/D একপেশে। B ভুল।

</details>

**Q19.** Events/listeners hurt when…

- A. Never
- B. Hidden flow: debugging order, transactions, and side effects become invisible
- C. Using queues
- D. Too many classes

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D/C মূল ঝুঁকি নয়।

</details>

**Q20.** Testing: fake vs mock vs factory?

- A. Mock creates DB rows
- B. Same
- C. Factory sends email
- D. Factory builds test data; fake swaps service (Mail::fake); mock asserts interactions

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/C/A ভুল।

</details>

**Q21.** PHP 8: constructor property promotion + readonly gives…

- A. Slower classes
- B. Multiple inheritance
- C. Less boilerplate; readonly prevents reassignment after init
- D. Dynamic properties

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A/D/B ভুল দাবি।

</details>

**Q22.** Composer require vs require-dev + lock file?

- A. Dev packages ship to prod fine
- B. Lock file optional in teams
- C. require is for dev
- D. require-dev only for development; composer.lock pins exact versions for reproducible installs

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A prod ভারী/ঝুঁকি। B version drift। C উল্টো।

</details>

**Q23.** PSR-4 autoloading maps…

- A. Class name to file path by namespace prefix
- B. DB tables to models
- C. Env to config
- D. Routes to controllers

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য ব্যবস্থা।

</details>

**Q24.** Opcache does what in production?

- A. Caches compiled PHP bytecode in memory, skips re-parsing files per request
- B. Caches HTML
- C. Replaces Redis
- D. Caches DB queries

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/B/C ভুল স্তর।

</details>

**Q25.** PHP-FPM pool exhausted symptom?

- A. Requests queue/timeout at nginx (502/504) while DB idle; workers all busy
- B. Queue jobs duplicate
- C. CSS breaks
- D. DB down

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/C/B অন্য রোগের লক্ষণ।

</details>

**Q26.** belongsToMany pivot needs what for extra data like quantity?

- A. JSON column always
- B. Nothing
- C. hasManyThrough
- D. Pivot table + withPivot('quantity') to read it

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B data পড়া যাবে না। A/C অন্য গঠন।

</details>

**Q27.** Soft delete trap in unique email?

- A. Deleted row still holds email in unique index; re-register fails unless partial unique/scoped
- B. No trap
- C. Soft delete removes row
- D. Unique ignores deleted

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B/C/D ভুল ধারণা।

</details>

**Q28.** `php artisan queue:restart` needed after deploy because…

- A. DB schema
- B. Long-running workers hold old code in memory
- C. Routes
- D. Cache

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: worker পুরনো code চালিয়ে যায়। বাকিগুলো কারণ নয়।

</details>

**Q29.** Horizon vs plain queue:work?

- A. Same
- B. Horizon: Redis queue dashboard, balancing, metrics; queue:work is bare worker
- C. Horizon for database queue only
- D. Horizon sends email

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/C/D ভুল।

</details>

**Q30.** CSRF token missing on POST form gives…

- A. Silent success
- B. 404
- C. 419 Page Expired
- D. 500 always

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: Laravel-এর চেনা code। B/D/A ভুল।

</details>


## 7. React / Next.js

> 🇧🇩 **সহজ বাংলায়:** Hooks, state, rendering, Web Vitals: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/react-nextjs.md)।

**Q1.** React re-renders a component when…

- A. DOM changes
- B. CSS changes
- C. State/props/context it uses change; parent re-render also re-renders children by default
- D. Every second

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A উল্টো, render থেকে DOM update আসে। D/B ভুল।

</details>

**Q2.** Key prop using array index breaks when…

- A. Items reorder/insert/delete: state sticks to position, wrong row keeps input value
- B. List static
- C. Keys are numbers
- D. List long

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: স্থির id ব্যবহার করো। B-তে সমস্যা দেখা যায় না। C/D শর্ত নয়।

</details>

**Q3.** useEffect with empty deps [] and interval capturing count: stale closure symptom?

- A. Effect runs twice
- B. Interval sees first count forever; use functional setState or ref
- C. Memory leak only
- D. Count updates fine

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: closure পুরনো মান ধরে। D ভুল। A StrictMode dev আচরণ। C আংশিক।

</details>

**Q4.** Effect cleanup runs…

- A. After paint always twice
- B. Only on unmount
- C. Before effect re-runs and on unmount
- D. Never

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: subscription/interval বন্ধের জায়গা। D/B/A ভুল।

</details>

**Q5.** Controlled vs uncontrolled input?

- A. Uncontrolled is faster always
- B. Controlled: value from state, onChange updates; uncontrolled: DOM holds value, read via ref
- C. Controlled needs no onChange
- D. Same

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/C ভুল। A নিশ্চিত নয়।

</details>

**Q6.** State colocation principle?

- A. State in URL always
- B. All state in Redux
- C. Props drilling always bad
- D. Keep state as low/close to where used as possible; lift only when shared

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/A বাড়াবাড়ি। C দুই স্তর drilling স্বাভাবিক।

</details>

**Q7.** Server state (API data) vs client state (modal open): right homes?

- A. Server state in localStorage
- B. Both Redux
- C. Server: TanStack Query cache/refetch; client: useState/Zustand
- D. Both useState with manual fetch everywhere

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: server data cache-এর সমস্যা। B/D/A হাতে সামলাতে গিয়ে bug।

</details>

**Q8.** Context re-render trap?

- A. Context replaces server cache
- B. Any context value change re-renders all consumers; split contexts or memoize value
- C. Only class components
- D. Context never re-renders

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C ভুল।

</details>

**Q9.** useMemo/useCallback senior answer?

- A. Wrap everything
- B. Only for strings
- C. Use when measured: expensive compute or stable reference for memoized child; otherwise overhead + complexity
- D. Never use

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: মাপ ছাড়া মোড়ানো খরচ। A/D একপেশে। B ভুল।

</details>

**Q10.** React.memo child still re-renders because…

- A. CSS
- B. Memo broken
- C. State inside child
- D. Parent passes new object/function prop each render, shallow compare fails

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: reference বদলালেই render। B/C/A কারণ নয়।

</details>

**Q11.** Derived state anti-pattern: useEffect copying props into state. Better?

- A. Ref copy
- B. Compute during render, or key remount when identity changes
- C. setState in render
- D. More effects

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: হিসাব render-এই। D/C/A bug বাড়ায়।

</details>

**Q12.** List virtualization needed when…

- A. 10 rows
- B. Thousands of DOM rows hurt scroll/memory; render only visible window
- C. Using keys
- D. Images present

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A অকারণ। D/C শর্ত নয়।

</details>

**Q13.** Error boundary catches…

- A. Event handler errors
- B. Render/lifecycle errors in subtree; not async/event errors
- C. CSS errors
- D. Fetch errors automatically

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D হাতে ধরতে হয়। C ভুল।

</details>

**Q14.** Suspense fallback shows while…

- A. Child suspends: lazy component or data library fetching
- B. State updates
- C. Routing only
- D. CSS loads

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো সীমাবদ্ধ/ভুল।

</details>

**Q15.** Next.js Server Component can…

- A. Use useState
- B. Handle onClick
- C. Fetch data/async directly, no client JS for it; cannot use hooks/browser APIs
- D. Access window

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A/D/B client component-এর কাজ।

</details>

**Q16.** Client Component boundary: 'use client' needed for…

- A. Metadata
- B. Interactivity: hooks, event handlers, browser APIs
- C. Data fetching
- D. SEO

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C server-এও হয়। D/A server সুবিধা।

</details>

**Q17.** SSR vs SSG vs ISR choice for product page changing hourly?

- A. SSR always
- B. SSG forever stale
- C. CSR only
- D. ISR: static speed with timed revalidation; SSR if per-request personal

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A খরচ বেশি। B পুরনো দাম দেখাবে। C SEO/গতি ক্ষতি।

</details>

**Q18.** Hydration mismatch cause?

- A. Missing key
- B. Slow network
- C. Server HTML differs from first client render: Date.now(), random, window access
- D. Large bundle

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A অন্য সমস্যা।

</details>

**Q19.** LCP measures…

- A. Layout shift
- B. Input delay
- C. Largest content paint time; hero image/text usually
- D. Total load

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B INP-এর। A CLS-এর। D অস্পষ্ট।

</details>

**Q20.** INP bad on button click: likely cause?

- A. Long JS task blocking main thread during interaction
- B. Font loading
- C. DNS
- D. Image size

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো LCP/CLS দিকে।

</details>

**Q21.** CLS fix for images?

- A. Reserve width/height or aspect-ratio so layout does not jump
- B. Compress only
- C. CDN
- D. Lazy load all

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: জায়গা আগে রাখা। D/B/C shift আটকায় না।

</details>

**Q22.** Bundle splitting: dynamic import for heavy chart on admin page because…

- A. Server faster
- B. Type safety
- C. SEO
- D. Users who never open admin do not download chart code

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B কারণ নয়।

</details>

**Q23.** Debounced search + AbortController together solve…

- A. Caching
- B. Fewer requests + stale response cannot overwrite newer results
- C. Pagination
- D. Server load only

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: দুই আলাদা race/খরচ। D আংশিক। A/C ভুল।

</details>

**Q24.** Form validation UX senior point?

- A. Disable submit silently
- B. Alert box
- C. Validate only on submit, red everywhere
- D. Inline errors near field, validate on blur/submit, keep input, aria-describedby

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/B/A ব্যবহারকারীর ক্ষতি।

</details>

**Q25.** Accessibility: clickable div vs button?

- A. Div faster
- B. Button cannot be styled
- C. Same with cursor pointer
- D. Button gives keyboard focus, Enter/Space, role free; div needs all hand-built

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B ভুল।

</details>

**Q26.** Reconciliation: changing element type div→span at same position?

- A. Error
- B. Unmounts old subtree, mounts new; state lost
- C. Updates in place
- D. Keeps state

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: type বদল মানেই নতুন গাছ। C/D ভুল। A নয়।

</details>

**Q27.** StrictMode double-invokes effects in development to…

- A. Surface missing cleanup/impure render before production
- B. Slow app
- C. Test server
- D. Double fetch in prod

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: dev-এই হয়। B/C/D ভুল।

</details>

**Q28.** Next.js data cache stale after mutation: fix?

- A. Hard refresh instruction to users
- B. Restart server
- C. revalidatePath/revalidateTag after mutation
- D. Disable cache globally

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A অতিরিক্ত বা অকেজো।

</details>

**Q29.** Image optimization next/image mainly gives…

- A. Smaller DB
- B. Responsive sizes, modern formats, lazy load, layout space reserved
- C. CDN billing
- D. SEO guarantee

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D/C দাবি ভুল।

</details>

**Q30.** Vue ref vs React useState honest compare?

- A. React mutates state
- B. Identical
- C. Vue ref: mutable .value with tracking; React state: immutable snapshot per render, setter schedules re-render
- D. Vue has no reactivity

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A ভুল।

</details>


## 8. Networking / API / Security

> 🇧🇩 **সহজ বাংলায়:** HTTP, auth, CORS/CSRF/XSS, cache: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/api-auth-security.md)।

**Q1.** TCP vs UDP?

- A. TCP: reliable ordered stream, handshake; UDP: datagrams, no delivery/order guarantee, low overhead
- B. TCP for live video always
- C. Same
- D. UDP reliable ordered

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D উল্টো। C ভুল। B live-এ UDP/WebRTC সাধারণ।

</details>

**Q2.** DNS resolves…

- A. IP to MAC
- B. Domain name to IP address (A/AAAA records)
- C. Port to process
- D. URL to HTML

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A ARP-এর। C OS-এর। D HTTP-এর।

</details>

**Q3.** URL typed: correct rough order?

- A. HTTP → DNS → TCP → TLS
- B. DNS → TCP connect → TLS handshake → HTTP request → render
- C. TCP → DNS → HTTP
- D. TLS → DNS → render

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। বাকিগুলো ধাপ উল্টে দেয়।

</details>

**Q4.** HTTPS TLS handshake establishes…

- A. Caching
- B. Compression
- C. Encrypted channel + server identity via certificate
- D. Faster routing

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D/B/A TLS-এর কাজ নয়।

</details>

**Q5.** HTTP status: created / accepted async / no content?

- A. 200/200/200
- B. 301/302/304
- C. 201 / 202 / 204
- D. 400/401/403

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A অস্পষ্ট। B redirect। D client error।

</details>

**Q6.** 401 vs 403?

- A. Same
- B. 401 unauthenticated (who are you); 403 authenticated but not allowed
- C. 401 means forbidden
- D. 403 means not found

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D/C গুলিয়ে ফেলে।

</details>

**Q7.** 404 vs 409 vs 422 vs 429?

- A. 429 validation
- B. 409 not found
- C. 404 not found; 409 conflict (version/duplicate); 422 validation; 429 rate limited
- D. All server errors

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। বাকিগুলো জোড়া ভুল।

</details>

**Q8.** Safe + idempotent methods?

- A. POST safe
- B. DELETE not idempotent by definition of effect
- C. GET/HEAD safe; GET/PUT/DELETE idempotent; POST generally neither
- D. PATCH always idempotent

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: DELETE দ্বিতীয়বার 404 দিলেও অবস্থা একই। A/B/D ভুল।

</details>

**Q9.** Idempotency key on payment POST solves…

- A. Speed
- B. Validation
- C. Auth
- D. Retry/double-click creates one charge; server stores key + result

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। বাকিগুলো অন্য স্তর।

</details>

**Q10.** CORS is enforced by…

- A. DNS
- B. Server rejecting requests
- C. Firewall
- D. Browser blocking JS reading cross-origin response without permission headers

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: server code চলতেও পারে, browser পড়তে দেয় না। B সাধারণ ভুল। A/C ভুল।

</details>

**Q11.** CSRF attack rides on…

- A. Browser automatically sending cookies with forged cross-site request; defence SameSite + token
- B. Stolen token
- C. SQL injection
- D. Weak password

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B session hijack। C/D আলাদা আক্রমণ।

</details>

**Q12.** XSS stored vs reflected?

- A. XSS is server crash
- B. Stored: payload saved, hits many users; reflected: payload in URL, hits clicker
- C. Same
- D. Reflected saved in DB

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/D/A ভুল; output encoding দুটোই আটকায়।

</details>

**Q13.** JWT payload is…

- A. Base64url encoded, readable by anyone; signature proves integrity
- B. Encrypted
- C. Secret
- D. Hashed

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: গোপন তথ্য payload-এ নয়। B/D/C বিপজ্জনক ভুল।

</details>

**Q14.** Refresh token rotation + reuse detection catches…

- A. Stolen refresh token replay: old token reuse revokes family
- B. CSRF
- C. Weak password
- D. Slow login

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য ঝুঁকি।

</details>

**Q15.** Cookie flags for session: HttpOnly + Secure + SameSite do…

- A. Encrypt cookie
- B. HttpOnly blocks JS read; Secure HTTPS only; SameSite limits cross-site sending
- C. Extend expiry
- D. Speed

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C কাজ নয়।

</details>

**Q16.** Load balancer L4 vs L7?

- A. Same
- B. L7 is UDP
- C. L4 reads cookies
- D. L4 routes by IP/port (TCP); L7 by HTTP path/host/headers

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A/B/C ভুল স্তর।

</details>

**Q17.** Reverse proxy (nginx) in front of app gives…

- A. TLS termination, static files, buffering, routing to app instances
- B. DB replication
- C. Queue processing
- D. Code compilation

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য ব্যবস্থা।

</details>

**Q18.** HTTP/2 main win vs HTTP/1.1?

- A. No headers
- B. Multiplexed streams over one connection, header compression; no head-of-line blocking per request at HTTP layer
- C. Encryption mandatory by spec
- D. UDP transport

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C বাস্তবে TLS লাগে কিন্তু spec বাধ্য নয়। D HTTP/3-এর QUIC। A ভুল।

</details>

**Q19.** HTTP/3 uses QUIC over…

- A. IP only
- B. UDP, with TLS 1.3 built in, faster handshake, stream independence
- C. WebSocket
- D. TCP

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D HTTP/2 পর্যন্ত। A/C ভুল।

</details>

**Q20.** WebSocket vs SSE vs long polling?

- A. WebSocket full-duplex; SSE server→client stream over HTTP; polling repeated requests
- B. Polling is push
- C. Same
- D. SSE is bidirectional

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C/D/B ভুল; chat-এ WebSocket, notification-এ SSE যথেষ্ট হতে পারে।

</details>

**Q21.** Port defaults: HTTP/HTTPS/Postgres/MySQL/Redis?

- A. 21/22/80/443/53
- B. 80/443/3306/5432/6379
- C. 80/443/5432/3306/6379
- D. 8080/8443/3306/5432/6380

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D/B জোড়া অদলবদল। A FTP/SSH/DNS মেশানো।

</details>

**Q22.** CDN cache hit means…

- A. Browser cache only
- B. DB queried faster
- C. Edge server serves copy; origin never sees request
- D. DNS cached

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/A/D অন্য cache।

</details>

**Q23.** Cache-Control: no-store vs no-cache?

- A. no-store: do not store at all; no-cache: store but revalidate before use
- B. Both mean private
- C. Same
- D. no-cache deletes

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: নাম শুনে উল্টো বোঝা classic trap। C/D/B ভুল।

</details>

**Q24.** ETag / If-None-Match flow returns…

- A. 200 with body always
- B. 304 Not Modified when unchanged, body skipped
- C. 301 redirect
- D. 204

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। বাকিগুলো অন্য code।

</details>

**Q25.** Rate limiting response should include…

- A. 200 empty
- B. 500
- C. 404
- D. 429 + Retry-After header

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: client কখন আবার চেষ্টা করবে জানে। বাকিগুলো ভুল সংকেত।

</details>

**Q26.** Webhook receiver must verify…

- A. Only JSON shape
- B. Content-Type
- C. Sender IP only always
- D. Signature (HMAC) + timestamp, then idempotent handling of duplicate deliveries

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: জাল ও duplicate দুটোই আসে। A/C/B যথেষ্ট নয়।

</details>

**Q27.** SSRF: user supplies URL, server fetches it. Danger?

- A. Server tricked into internal metadata/admin endpoints; allowlist + block private ranges
- B. Slow response
- C. XSS
- D. Large payload only

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: cloud metadata চুরি classic। B/D ছোট করে। C আলাদা।

</details>

**Q28.** SQL injection defence that actually works?

- A. Parameterised queries/prepared statements; input never becomes SQL text
- B. Blacklist words like SELECT
- C. Escape quotes by hand
- D. Hide error messages only

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C/B ফাঁকি খায়। D লক্ষণ ঢাকে।

</details>

**Q29.** Password storage correct?

- A. Argon2id/bcrypt with salt, slow by design
- B. Plain with access control
- C. MD5 hash
- D. Encrypted reversible

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C দ্রুত ভাঙে। D চাবি ফাঁস হলে সব খোলে। B অপরাধ।

</details>

**Q30.** Latency vs bandwidth: Dhaka→US API slow on small payloads, main culprit?

- A. Round-trip latency: each request/response pays distance; reduce round trips, cache, edge
- B. Bandwidth
- C. CPU always
- D. JSON size only

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: ছোট payload-এ bandwidth নয়, RTT। B/C/D প্রমাণ ছাড়া।

</details>

## Score sheet / নম্বরের খাতা

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা set-এর তারিখ, নম্বর, সবচেয়ে দুর্বল ভাগ লিখে রাখো। নম্বর না লিখলে উন্নতি বোঝা যায় না।

| Date | Set (daily/weekly/category/full) | Score | % | Weakest category | Repair done (date) |
|---|---|---:|---:|---|---|
| | | /30 | | | |
| | | /30 | | | |
| | | /30 | | | |
| | | /30 | | | |
| | | /30 | | | |
| | | /30 | | | |
