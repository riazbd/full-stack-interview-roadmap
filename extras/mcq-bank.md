# MCQ bank: written test-এর অনুশীলন / Practice for written tests

**Nav:** [README](../README.md) · [The plan](study-calendar-90.md) · [Core cards](anki-README.md)

> 🇧🇩 **সহজ বাংলায়:** এটা পরিকল্পনার অংশ নয়। Company-র written বা MCQ test থাকলে তবেই ২টা set দাও। মোট 240টা MCQ, ৮ ভাগে ৩০টা করে: OOP, SQL, OS, DSA, JS, Laravel, React, Networking। প্রতিটায় ফাঁদ-ওয়ালা ভুল option আছে, ঠিক যেমন screening পরীক্ষায় থাকে। উত্তর spoiler-এর ভেতরে, বাংলায় ব্যাখ্যাসহ: কোনটা ঠিক, বাকিগুলো কেন ভুল।

English: 240 questions, 8 categories × 30. Distractors are traps, not filler: reversed definitions, true-but-wrong-layer answers, and output-prediction bait. Source material: the topic files linked per category; **use it only when a company has a written test: two sets are enough** ([the plan](study-calendar-90.md#add-ons-by-company-type)). Recall cards in [anki-cards.tsv](anki-cards.tsv).

## Timer দিয়ে পরীক্ষা / Timed-set instructions

> 🇧🇩 **সহজ বাংলায়:** ৩০টা প্রশ্ন, ৩০ মিনিট, ফোন বন্ধ। ২৪টা (৮০%) পেলে পাশ, ১৮-২৩ (৬০-৭৯%) হলে ওই ভাগ আবার পড়ো, ১৮-এর নিচে হলে topic ফাইল থেকে শুরু করো।

| Set | Questions | Time | Pass | If you fail |
|---|---:|---:|---|---|
| Short set | 10 (one category) | 10 min | ≥8 (80%) | Say the rule for each miss aloud |
| Mixed set | 30 (mixed: take Q1-4 from each category in rotation) | 30 min | ≥24 (80%) | Re-read the two weakest categories, take a fresh 30 in 3 days |
| Category test | 30 (one full category below) | 30 min | ≥24 (80%) | Below 18 (60%): restart that topic file; 18-23: drills + Anki tag for that topic, retake in 7 days |
| Full mock screen | 60 (mixed, unseen order) | 60 min | ≥48 (80%) | Take one more set from your weakest category. The plan does not stop |

Rules that make the score mean something:

- Timer visible, one pass, no searching, no opening spoilers mid-set. Guess rather than leave blank; mark guesses with `?` and count a guessed-right as a miss for repair purposes.
- Score first, then open spoilers. For every miss write one mistake-notebook line: question, your answer, the correct rule in one sentence. Add an Anki card if the rule is not already in the deck.
- A category counts as passed only at ≥80% twice, at least 7 days apart. Same-day retake measures memory of the answers, not the rule.
- Dhaka screening reality, stated plainly: cut-offs vary by company and are rarely published. 80% is the training target here, not a measured fact about any company.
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

- A. Having too many classes in one module, which makes the code hard to navigate
- B. Outside code putting an object into an invalid state
- C. Inheritance depth
- D. Slow method calls, because private fields are read faster than public ones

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
- B. Inheritance is always wrong, so every class should stand alone and copy the code it needs
- C. Make Rectangle final everywhere so that nobody can extend it by mistake again
- D. Subtype must keep the parent's behaviour; use composition here

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: classic LSP উদাহরণ। B বাড়াবাড়ি, inheritance অনেক জায়গায় ঠিক। A/C সমস্যার মূল, আচরণের চুক্তি, ঠিক করে না।

</details>

**Q4.** Which change follows Open/Closed best for adding a new payment method?

- A. Add a new class implementing PaymentMethod and register it, leaving checkout unchanged
- B. Copy checkout into checkout2() so the old flow stays untouched
- C. Add another if-else branch in checkout for the new method's name
- D. Add a global flag that switches checkout to the new method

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
- B. The concrete MySQL class, created once at boot
- C. A global singleton that every module can reach directly
- D. An abstraction; the concrete class is injected

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: OrderService নির্ভর করে PaymentGateway interface-এ, আসল class বাইরে থেকে আসে। B/C/A সবই concrete জিনিসে আটকে থাকা, test ও বদল কঠিন।

</details>

**Q7.** Interface with 12 methods; a class implements 3 and throws on 9. Fix?

- A. Split into small role interfaces (ISP)
- B. Make methods static
- C. Use an abstract class with 12 abstract methods instead of the interface
- D. Add default empty bodies everywhere so nothing throws any more

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: যার যেটা লাগে শুধু সেটা নেবে। D ভুল লুকায়, C একই বোঝা অন্য নামে। B প্রাসঙ্গিক নয়।

</details>

**Q8.** Polymorphism lets checkout call `pay()` on Bkash, Card, Cash without if-else. What makes it work?

- A. Private methods
- B. Copy-pasting the checkout code once per class and renaming it
- C. The same method name only; no shared type or contract is needed at all
- D. A common interface; each class supplies its own implementation

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক চুক্তি, আলাদা বাস্তবায়ন, runtime-এ বাছাই। শুধু নাম মিললে C যথেষ্ট নয়, type চুক্তি লাগে। B/A উল্টো পথ।

</details>

**Q9.** Abstract class vs interface, senior answer?

- A. Interface methods must all be private
- B. They are identical; the choice between them is only a naming style
- C. Interface can hold shared state and constructor logic; abstract class cannot
- D. Abstract class: shared code and state; interface: a contract, many allowed

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C উল্টো বলা। B ভুল, state/constructor-এ পার্থক্য আছে। A ভুল, interface method সাধারণত public।

</details>

**Q10.** Composition over inheritance: a Car HAS-A Engine instead of Car IS-A Engine because…

- A. Composition needs no classes
- B. Inheritance cannot call the parent's methods once they are overridden in the child
- C. The engine can be swapped and tested alone; a Car is not an Engine
- D. Composition is always faster, because no virtual method table is needed

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: সম্পর্কটা has-a, is-a নয়; বদল ও test সহজ। D গতির দাবি ভুল। B/A মিথ্যা।

</details>

**Q11.** Singleton's main interview critique?

- A. Cannot have methods
- B. It is slower than a factory, because every call must check the instance
- C. Hidden global state: any code can change it, so tests depend on order and cannot run alone
- D. It always uses too much memory, since the object is never freed

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D/B মাপা দাবি নয়। A ভুল, method থাকতেই পারে। সমস্যা লুকানো global নির্ভরতা।

</details>

**Q12.** Strategy pattern fits which problem?

- A. Notifying many listeners when the state of one object changes
- B. Building a complex object step by step, with many optional parts
- C. Swapping an algorithm at runtime, such as discount rules
- D. One instance only

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: algorithm বদলানোই Strategy। D Singleton, A Observer, B Builder-এর কাজ।

</details>

**Q13.** Observer pattern: order placed → email, SMS, audit log react. Trap to name?

- A. Too few classes
- B. It only works synchronously, in every language, so it always blocks checkout
- C. It cannot use interfaces, so each listener must be a concrete class
- D. Listener failure or order, and leaks from never unsubscribing

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক listener fail করলে বাকিরা? order নিশ্চিত নয়, unsubscribe না করলে leak। A/C/B ভুল দাবি।

</details>

**Q14.** Factory vs direct `new` everywhere: factory earns its place when…

- A. The class has exactly one constructor argument and no dependencies
- B. Creation branches by type or config, and callers should not know it
- C. Methods are static
- D. You want fewer files, since one factory can replace several classes

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: তৈরির সিদ্ধান্ত এক জায়গায়। A-তে সরাসরি new-ই সহজ। D/C কারণ নয়।

</details>

**Q15.** Decorator adds logging + retry around an API client without editing it. Key property?

- A. Needs global state
- B. It changes the client's signature, so callers must be updated
- C. It inherits from the client and overrides every public method
- D. It wraps the same interface, so behaviour can be stacked

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: একই interface মোড়ানো, স্তরে স্তরে সাজানো যায়। C inheritance-এর পথ। B signature বদলালে caller ভাঙে। A অপ্রাসঙ্গিক।

</details>

**Q16.** Adapter vs Facade?

- A. Both only rename methods, so either name is fine in a review
- B. No difference
- C. Adapter converts an interface; Facade simplifies a subsystem
- D. Facade converts one type to another; Adapter hides a whole subsystem

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A দুটোকেই ছোট করে। D উল্টো। B ভুল, উদ্দেশ্য আলাদা।

</details>

**Q17.** Repository pattern in Laravel: honest trade-off?

- A. Useful for repeated queries and test doubles; over Eloquent it can be just ceremony
- B. It replaces the database, so tests and production never need a real connection
- C. Always required by Laravel
- D. It makes SQL faster, because queries are compiled once and then reused

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: দরকার হলে ভালো, নাহলে বাড়তি স্তর। C ভুল, Laravel বাধ্য করে না। B/D মিথ্যা দাবি।

</details>

**Q18.** Overloading vs overriding?

- A. Overriding needs different parameters; overloading must keep exactly the same parameters
- B. Overloading: same name, different parameters; overriding: subclass replaces a parent method
- C. Overloading only in interfaces
- D. Both are resolved at runtime by looking at the object's real class

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C সংজ্ঞা গুলিয়ে ফেলে; parameter বদল মানেই overload, আচরণ বদল মানেই override।

</details>

**Q19.** `private` vs `protected` vs `public`: default choice for fields?

- A. public, because it needs less code and no getters
- B. protected always, so that any subclass can change them later
- C. private, with behaviour exposed through methods
- D. static public

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: field লুকিয়ে method দিয়ে নিয়ম রক্ষা। A যে কেউ বদলাতে পারে। B subclass-কে খুলে দেয় অকারণে। D global হয়ে যায়।

</details>

**Q20.** Immutability (readonly value object, e.g. Money) buys what?

- A. Objects that are always smaller than their mutable versions
- B. Faster database writes, because unchanged fields are skipped
- C. Safe sharing between threads and callers, no surprise changes, and easier tests
- D. Automatic caching

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: তৈরি হওয়ার পর বদলায় না, তাই ভাগ করা নিরাপদ। B/D/A নিশ্চিত সুবিধা নয়।

</details>

**Q21.** God class smell: UserManager with 40 methods doing auth, billing, reports. First move?

- A. Add comments to each method so the next reader knows its group
- B. Make the methods static so no instance has to be created
- C. Split by responsibility and extract collaborators
- D. Rename it

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: দায়িত্ব ভাগ করাই চিকিৎসা। D/B/A গঠন বদলায় না, static করলে test আরও কঠিন।

</details>

**Q22.** Tell, Don't Ask: `if (account.balance > amount) account.balance -= amount` outside the class is bad because…

- A. Subtraction is unsafe on money, so only addition should be used
- B. Getters are slow
- C. Balance should be public, so that callers do not need a getter at all
- D. The rule lives outside, so another caller can skip the check

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: নিয়ম object-এর ভেতরে `withdraw(amount)`-এ থাকা উচিত। B/A/C আসল কারণ নয়।

</details>

**Q23.** Anemic domain model: entities are bags of getters/setters, all logic in services. Senior verdict?

- A. Sometimes fine for CRUD; it hurts when rules grow and scatter
- B. Always best practice, because entities should never contain behaviour
- C. Required by every ORM, since mapped classes cannot have methods
- D. Faster than rich model

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: সহজ CRUD-এ চলে, নিয়ম বাড়লে ছড়িয়ে পড়ে। B/C বাধ্যতামূলক দাবি ভুল। D গতির প্রমাণ নেই।

</details>

**Q24.** Dependency injection container resolves `PaymentGateway` to `BkashGateway`. Who decides the mapping?

- A. The database
- B. The PHP runtime, which guesses the closest matching class name
- C. The binding in config or a provider, outside the consumer
- D. The class using it, by calling new on the gateway it prefers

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

- A. OrderService calls `new BkashGateway()` inside its own method, so it cannot be swapped
- B. A constructor that takes an interface as its parameter
- C. Events published between two modules through a message bus
- D. DTO between layers

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: concrete class + global input ভেতরে আটকানো। B/C/D আলগা করার কৌশল।

</details>

**Q27.** Value object vs entity?

- A. Entity cannot have methods; value object must have at least one
- B. Entity: identity matters (Order #5); value object: equality by value (Money 100 BDT)
- C. Value object has its own primary key and table; entity is only a snapshot of it
- D. Same thing

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C উল্টো, key entity-র। A/D ভুল।

</details>

**Q28.** Law of Demeter violation?

- A. Calling one of your own private methods
- B. `order->customer->address->city`
- C. Using interface
- D. Passing a DTO between two layers

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: অন্যের ভেতরের গঠনে হাত দেওয়া; গঠন বদলালে ভাঙে। বাকিগুলো স্বাভাবিক ব্যবহার।

</details>

**Q29.** When is inheritance the right tool?

- A. A true is-a, where the subtype keeps the parent's contract
- B. When you want to avoid writing interfaces for a small project
- C. To access private fields
- D. Code reuse only: any two classes that share a few lines should have a common parent

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D শুধু reuse-এর জন্য inheritance টানলে LSP ভাঙে। C private পাওয়া যায় না। B উল্টো।

</details>

**Q30.** Mocking in tests is easy when code depends on interfaces because…

- A. Interfaces skip assertions
- B. Mocks always run faster than the database, whatever the design is
- C. You can inject a fake; no real gateway or database needed
- D. PHPUnit refuses to mock anything that is not an interface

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

- A. GROUP BY must be written before WHERE in the text of the query
- B. SUM needs HAVING always, even when no filter on the total is used
- C. branch_id needs DISTINCT
- D. The alias revenue does not exist yet, because WHERE runs before SELECT creates it

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: WHERE চলে SELECT-এর আগে, তাই alias তখনও নেই। ঠিক করার উপায় `HAVING SUM(total) > 1000`, কারণ শর্তটা group-এর ওপর। B ভুল: SUM-এর জন্য HAVING সবসময় লাগে না, শুধু যোগফলের ওপর শর্ত দিলে লাগে। A/C অপ্রাসঙ্গিক।

</details>

**Q3.** WHERE vs HAVING?

- A. Identical, HAVING is newer
- B. HAVING only works with DISTINCT
- C. WHERE filters groups after aggregation; HAVING filters rows before it
- D. WHERE filters rows before grouping; HAVING filters groups after it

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

- A. LEFT keeps every left row, with NULLs where nothing matches; INNER keeps only matches
- B. INNER keeps every left row, with NULLs where nothing matches; LEFT keeps only matches
- C. LEFT removes duplicate rows from the left table; INNER keeps all of them
- D. LEFT is faster always

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D গতির নিশ্চয়তা নেই। B উল্টো। C DISTINCT-এর কাজ।

</details>

**Q6.** `WHERE id NOT IN (SELECT customer_id FROM orders)` returns nothing when subquery contains one NULL. Why?

- A. The index on customer_id is missing, so the subquery is skipped
- B. Orders table locked
- C. x NOT IN (..., NULL) is never TRUE; use NOT EXISTS
- D. NOT IN is deprecated and always returns an empty set in new versions

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: NULL-এর সঙ্গে তুলনা UNKNOWN, তাই কোনো row TRUE হয় না। D/A/B কারণ নয়; NOT EXISTS নিরাপদ।

</details>

**Q7.** `WHERE email = NULL` matches?

- A. Rows where email is NULL
- B. All rows
- C. No rows; must use IS NULL
- D. Rows where email is an empty string

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: NULL মানে অজানা, তাই `= NULL` কখনও TRUE হয় না। A-র জন্য `IS NULL` লাগবে, D-র জন্য `= ''`। B ভুল।

</details>

**Q8.** COUNT(*) vs COUNT(email)?

- A. COUNT(email) counts every duplicate twice; COUNT(*) counts it once
- B. COUNT(*) counts rows; COUNT(email) skips NULL emails
- C. Same always
- D. COUNT(*) skips rows containing a NULL; COUNT(email) counts all rows

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C NULL থাকলেই পার্থক্য। A/D ভুল সংজ্ঞা।

</details>

**Q9.** Second-highest salary per department, ties handled: best tool?

- A. MAX(salary) twice
- B. LIMIT 1 OFFSET 1, run once per department inside an application loop
- C. DENSE_RANK() per department by salary DESC, then rank = 2
- D. GROUP BY salary

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: tie-সহ rank ঠিক থাকে। B tie ভাঙে ও ধীর। A একটাই মান দেয়। D group করে, rank নয়।

</details>

**Q10.** ROW_NUMBER vs RANK vs DENSE_RANK on salaries 100,100,90?

- A. ROW_NUMBER 1,2,3; RANK 1,1,2; DENSE_RANK 1,1,3
- B. 1,1,2 for all
- C. ROW_NUMBER 1,2,3; RANK 1,1,3; DENSE_RANK 1,1,2
- D. All give 1,2,3

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: RANK ফাঁক রাখে, DENSE_RANK রাখে না। B/A/D ক্রম গুলিয়ে ফেলে।

</details>

**Q11.** Latest order per customer: correct pattern?

- A. ROW_NUMBER() per customer by created_at DESC, keep 1
- B. GROUP BY customer_id with MAX(created_at), selecting the other columns as they are
- C. ORDER BY created_at DESC LIMIT 1, run over the whole orders table
- D. HAVING MAX(created_at)

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: পুরো row-টা পাওয়া যায়। B loose column ভুল row দিতে পারে। C সবার মধ্যে একটা। D syntax/যুক্তি ভুল।

</details>

**Q12.** Join multiplies rows: orders JOIN order_items, then SUM(o.total) is inflated because…

- A. SUM is broken with joins, so it must always be done in the application
- B. It needs SUM(DISTINCT o.total), which is always safe for order totals
- C. Index missing
- D. The order total repeats once per item row; aggregate first

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: grain বদলে গেছে। A ভুল। B DISTINCT SUM-এ কাজের নয়। C গতির বিষয়, মানের নয়।

</details>

**Q13.** EXISTS vs IN for 'customers who have any order'?

- A. Both give the same rows; the NULL trap belongs to NOT IN, so prefer NOT EXISTS for the negative
- B. IN is always faster, because its subquery result is cached for the whole session
- C. EXISTS returns one copy of the customer for each order, so it needs DISTINCT
- D. IN cannot use an index, so it always scans the whole orders table

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: PostgreSQL আর MySQL 8 দুটোকেই সাধারণত একই semi-join বানায়, তাই `IN` বনাম `EXISTS`-এ গতির তফাত প্রায় থাকে না। আসল ফাঁদ `NOT IN`: list-এ একটা NULL থাকলে কোনো row আসে না। C ভুল: EXISTS duplicate দেয় না। B/D ভুল।

</details>

**Q14.** Anti-join: products never sold?

- A. INNER JOIN sales ... WHERE s.qty = 0, then remove duplicate products
- B. CROSS JOIN sales, then keep the products that appear only once
- C. LEFT JOIN sales ... WHERE s.id IS NULL, or NOT EXISTS
- D. UNION

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: মিল নেই এমন row বাছা। A বিক্রি হওয়া row-ই আনে। B সব জোড়া বানায়। D তালিকা জোড়ে।

</details>

**Q15.** Composite index (branch_id, created_at): query filters only created_at. Index use?

- A. Not reliably: the leading column is missing, so it cannot seek directly
- B. Full use: any column inside a composite index can be searched directly
- C. Error
- D. Full use after an automatic reorder of the index columns by the planner

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: বামদিকের column না থাকলে সরাসরি seek হয় না। ব্যতিক্রম বলতে পারলে বাড়তি নম্বর: branch_id-র আলাদা মান অল্প হলে MySQL 8.0.13+ আর PostgreSQL 18 skip scan করতে পারে। ভরসা না করে `EXPLAIN` দেখো। B/D ভুল ধারণা। C query চলবে, ধীরে।

</details>

**Q16.** Index on (status, created_at) for `WHERE status='paid' ORDER BY created_at`: why this order?

- A. Order never matters, because the planner rearranges the columns
- B. created_at must always be first, because dates have more distinct values
- C. Alphabetical
- D. Equality column first, then the range or sort column

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: সমান শর্ত আগে, সাজানো পরে। C/B/A নিয়ম নয়।

</details>

**Q17.** Which kills index use on created_at?

- A. created_at BETWEEN '2026-01-01' AND '2026-01-31'
- B. ORDER BY created_at
- C. created_at >= '2026-01-01'
- D. DATE(created_at) = '2026-01-01'

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: column-এ function লাগালে সাধারণ index মেলে না। বাকিগুলো index-বান্ধব।

</details>

**Q18.** Seq Scan in EXPLAIN is always bad?

- A. Yes: add an index on every column in the WHERE clause until it disappears
- B. Yes: it means the index is corrupted and must be rebuilt
- C. No: for a small table, or a query that needs most of the rows, reading it all is cheapest
- D. Only in MySQL

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: বেশিরভাগ row লাগলে পুরো পড়াই সস্তা। A অন্ধ index। D/B ভুল।

</details>

**Q19.** Dirty read means reading…

- A. An old backup copy instead of the live table
- B. Rows that were deleted and committed long ago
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

- A. Keep stock only in Redis and copy it to the database at the end of the day
- B. Lock whole table forever
- C. UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock > 0, then check affected rows
- D. SELECT stock in the app, check that it is above zero, then run a separate UPDATE with the new value

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: শর্তসহ atomic update, একটাই সফল হবে। D race condition। B অতিরিক্ত ও ধীর। A DB সত্যের উৎস নয়।

</details>

**Q22.** Deadlock prevention, practical set?

- A. Longer transactions, so that fewer of them can overlap at a time
- B. Disable indexes
- C. Consistent lock order, short transactions, retry on error
- D. Use SERIALIZABLE everywhere, because it makes deadlocks impossible

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A ঝুঁকি বাড়ায়। B অপ্রাসঙ্গিক। D contention বাড়ায়।

</details>

**Q23.** UNIQUE constraint vs app-level check for email?

- A. A unique constraint slows reads so much that it should be avoided
- B. Use index without unique
- C. Two requests can both pass the app check; only the constraint stops them
- D. The app check is enough if the query runs just before the insert in the same request

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: race-এ app check ফাঁকি খায়। D বিপজ্জনক। A বাড়াবাড়ি। B duplicate আটকায় না।

</details>

**Q24.** DELETE vs TRUNCATE vs DROP?

- A. DELETE removes chosen rows; TRUNCATE empties the table; DROP removes it
- B. DELETE empties the table; TRUNCATE removes the table; DROP removes chosen rows
- C. Same
- D. DROP deletes only the rows; the table and its indexes stay in place

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। DELETE-এ WHERE দেওয়া যায়। TRUNCATE-এর পর table-এর গঠন থাকে, শুধু row যায়। PostgreSQL-এ TRUNCATE transaction-এর ভেতরে rollback করা যায়; MySQL-এ যায় না (implicit commit)। B/C/D সংজ্ঞা উল্টোপাল্টা।

</details>

**Q25.** Normalization to 3NF mainly removes…

- A. Indexes
- B. All NULL values, by splitting every table in two
- C. Update, insert and delete anomalies
- D. All joins, because each fact sits in one wide table

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: এক তথ্য এক জায়গায়। D উল্টো, join বাড়তে পারে। A/B লক্ষ্য নয়।

</details>

**Q26.** Denormalize (store customer_name on order) when?

- A. Never allowed
- B. Read pain is measured, and you accept the cost of keeping the copies in step
- C. When you want to avoid creating foreign keys on the table
- D. Always, because fewer joins are faster in every situation

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: মাপা যন্ত্রণা + মূল্য মেনে। D অন্ধ। A invoice snapshot বৈধ কারণ। C ভুল উদ্দেশ্য।

</details>

**Q27.** Keyset (cursor) pagination beats OFFSET 100000 because…

- A. It seeks from the last seen key instead of discarding 100k rows
- B. The cursor sends less SQL text, so the network round trip is shorter
- C. The cursor sorts automatically, so no ORDER BY or index is needed
- D. OFFSET is deprecated

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B/D/C কারণ নয়; গভীর page-এ OFFSET ফেলে দেওয়ার কাজ করে।

</details>

**Q28.** UNION vs UNION ALL?

- A. Identical
- B. UNION ALL removes duplicates; UNION keeps them and is faster
- C. UNION ALL needs same column names only
- D. UNION removes duplicates; UNION ALL keeps them and is faster

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B উল্টো। A/C ভুল।

</details>

**Q29.** Self-join for employee + manager name needs…

- A. GROUP BY manager_id
- B. A recursive CTE always, even for a single level
- C. Two physical tables, one for employees and one for managers
- D. The same table twice, with two aliases

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C ভুল, alias-ই যথেষ্ট। B গাছের সব স্তরের জন্য। A নাম আনে না।

</details>

**Q30.** `LIKE '%rahim%'` on name cannot use normal B-tree index because…

- A. Name column too short
- B. LIKE is always case-sensitive, while the index is not
- C. A wildcard anywhere, even at the end, makes every index useless
- D. A leading wildcard gives the B-tree no known prefix, so there is nowhere to start seeking

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: শুরু জানা না থাকলে seek হয় না; trigram বা full-text index লাগে। `'rahim%'` index পায়, তবে PostgreSQL-এ collation `C` না হলে `text_pattern_ops` দিয়ে index বানাতে হয়। C/B/A ভুল ব্যাখ্যা।

</details>


## 3. OS

> 🇧🇩 **সহজ বাংলায়:** Operating system: process, thread, memory: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/dsa-oop-cs.md)।

**Q1.** Process vs thread?

- A. Process is lighter
- B. A process has its own memory; threads of one process share it
- C. Identical
- D. A thread has its own address space; processes share one with each other

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D উল্টো। C ভুল। A thread হালকা। ভাগ করা memory-ই race-এর উৎস।

</details>

**Q2.** Race condition is…

- A. The result depends on the timing of shared access
- B. A network delay that makes one of two requests arrive late
- C. A slow CPU that cannot finish both tasks before the deadline
- D. Deadlock synonym

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C/D/B আলাদা সমস্যা; deadlock আটকে থাকা, race অনিশ্চিত ফল।

</details>

**Q3.** Deadlock needs which set?

- A. High CPU only
- B. A long query, a missing index, a full connection pool, and a slow client
- C. Mutual exclusion, hold-and-wait, no preemption, circular wait
- D. Two databases

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: চার শর্ত একসঙ্গে। বাকিগুলো একা deadlock বানায় না।

</details>

**Q4.** Stack vs heap?

- A. Same memory
- B. Stack: calls and locals, freed automatically; heap: dynamic, freed manually or by GC
- C. Heap: calls and locals, freed automatically; it is always faster than the stack
- D. Stack stores open files and sockets; heap stores only the program's code

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C উল্টো: calls আর locals থাকে stack-এ। D/A ভুল।

</details>

**Q5.** Context switch cost comes from…

- A. Saving registers and losing warm caches
- B. Looking up the DNS name of the next process
- C. Waiting for the disk to spin up before each switch
- D. Compiling code

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো switch-এর খরচ নয়।

</details>

**Q6.** Concurrency vs parallelism?

- A. Parallelism needs only one core; concurrency needs at least two cores to work at all
- B. Concurrency needs GPU
- C. Same
- D. Concurrency: many tasks interleaved; parallelism: many run at the same instant

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক core-এও concurrency হয়। C/A/B ভুল।

</details>

**Q7.** Mutex vs semaphore?

- A. Identical
- B. Mutex: one owner; semaphore: up to N permits
- C. Semaphores work only for files; mutexes work only for memory
- D. Mutex: up to N owners; semaphore: exactly one owner

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D ভুল। C সীমাবদ্ধতা নয়।

</details>

**Q8.** Virtual memory lets a process…

- A. Use unlimited RAM without ever slowing down, whatever the machine has
- B. Skip CPU cache
- C. Share all of its memory with every other process by default
- D. See its own address space, isolated from other processes

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A অসীম নয়। B/C ভুল; isolation-ই বড় সুবিধা।

</details>

**Q9.** Page fault means…

- A. The page is not mapped now: a minor fault needs no disk read, a major one does
- B. The process has no permission to read the file, so the kernel returns an error code
- C. The program has crashed and must always be restarted by its supervisor
- D. Disk full

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: স্বাভাবিক ঘটনা। Minor fault: page আগে থেকেই RAM-এ, শুধু map করা বাকি, তাই disk লাগে না। Major fault: disk থেকে আনতে হয়, তাই ধীর। C/D/B অন্য error।

</details>

**Q10.** Thrashing is…

- A. The disk being defragmented while programs are running
- B. One thread waiting forever while other threads keep running
- C. CPU overheating
- D. Constant paging, so little real work gets done

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B আলাদা। RAM-এর চেয়ে working set বড় হলে হয়।

</details>

**Q11.** System call is…

- A. Compiler step
- B. A request from user mode to the kernel
- C. An HTTP request from one service to another service
- D. Calling another function inside the same process

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: mode বদলায়। D সাধারণ function call। C/A ভুল স্তর।

</details>

**Q12.** User mode vs kernel mode: why split?

- A. Only for drivers
- B. Kernel mode is slower, so ordinary code should avoid it
- C. Speed only: programs would work the same with one mode
- D. Protection: user code cannot touch hardware or another process's memory directly

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: নিরাপত্তা ও স্থিতি। C/B/A মূল কারণ নয়।

</details>

**Q13.** File descriptor leak symptom?

- A. DNS failure
- B. "Too many open files" after running for a while
- C. High CPU in the first seconds after start, then normal
- D. Clock drift

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: close না করা socket/file জমে সীমা ছোঁয়। বাকিগুলো অন্য রোগ।

</details>

**Q14.** Zombie process is…

- A. A killed process whose memory the kernel can never give back again
- B. A finished child whose parent has not collected its exit status
- C. Running forever
- D. A background service that was started without any terminal attached

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: parent wait() করেনি। C/A/D ভুল সংজ্ঞা।

</details>

**Q15.** Daemon vs foreground process?

- A. A foreground process cannot write files, but a daemon can
- B. Daemon needs GUI
- C. A daemon is faster, because the kernel gives it higher priority
- D. It runs in the background, detached from a terminal

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। বাকিগুলো ভুল দাবি।

</details>

**Q16.** Signal SIGTERM vs SIGKILL?

- A. Same
- B. SIGKILL allows cleanup if the handler finishes within ten seconds
- C. SIGTERM asks and allows cleanup; SIGKILL cannot be caught
- D. SIGKILL asks and allows cleanup; SIGTERM cannot be caught

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: graceful shutdown SIGTERM ধরেই হয়। A/B/D উল্টো।

</details>

**Q17.** CPU-bound vs I/O-bound: Node event loop suffers with…

- A. CPU-bound work on the main thread, such as hashing or a very large JSON parse
- B. Neither
- C. I/O-bound work such as database queries
- D. Both equally, because everything shares one thread

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: ভারী হিসাব loop আটকায়, সব request থামে। I/O অপেক্ষা loop ছেড়ে দেয়।

</details>

**Q18.** Preemptive vs cooperative scheduling?

- A. Same
- B. Preemptive needs app code
- C. Cooperative: the OS can interrupt a task at any time, and it is the default everywhere
- D. Preemptive: the OS can interrupt a task; cooperative: the task must yield

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A/C/B ভুল; আধুনিক OS preemptive।

</details>

**Q19.** Starvation vs deadlock?

- A. Starvation needs a circular wait; deadlock only needs one very slow task
- B. Deadlock resolves itself after a timeout; starvation never can
- C. Same
- D. Starvation: one task waits while others progress; deadlock: none progress

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B গুলিয়ে ফেলে।

</details>

**Q20.** Copy-on-write after fork() means…

- A. Pages are shared until one side writes
- B. Disk copy
- C. The full memory is copied immediately at fork time
- D. No memory is ever shared between parent and child

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: fork সস্তা হয়। C পুরনো ধারণা। D/B ভুল।

</details>

**Q21.** Cache locality: iterating array row-wise beats column-wise in C because…

- A. The compiler rewrites row loops into parallel threads
- B. Sequential access uses every cache line fully
- C. Arrays sort themselves
- D. The heap is sequential, but the stack is not

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: cache line-এর বাকি data কাজে লাগে। A/C/D ব্যাখ্যা নয়।

</details>

**Q22.** L1/L2/L3 cache vs RAM: interview point?

- A. RAM is faster, but the cache is larger and cheaper
- B. Cache is tiny but far faster, so locality matters
- C. Cache bigger than RAM
- D. The cache stores recently opened files from the disk

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/A উল্টো। D ভুল।

</details>

**Q23.** Blocking vs non-blocking I/O?

- A. Blocking waits; non-blocking returns at once and checks readiness later
- B. Non-blocking always means the work runs in parallel on several cores
- C. Blocking uses threads only
- D. They are the same, except that blocking calls have a longer timeout

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B parallelism নয়। C/D ভুল।

</details>

**Q24.** epoll/kqueue exists to…

- A. Speed up the disk by reordering reads and writes
- B. Schedule cron jobs more precisely than the normal timer
- C. Watch thousands of sockets from one thread, waking only for the ready ones
- D. Encrypt traffic

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: Node/nginx-এর ভিত্তি। বাকিগুলো অন্য কাজ।

</details>

**Q25.** OOM killer acts when…

- A. The disk is full and no more logs can be written
- B. The CPU stays at 100% for longer than one minute
- C. Too many threads only
- D. Memory is exhausted, so the kernel kills a process

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/A/C trigger নয়; container memory limit-এও একই ঘটে।

</details>

**Q26.** Load average 8 on 4 cores means…

- A. 8 GB of RAM is in use across the 4 cores of the machine
- B. About 8 tasks want to run, but only 4 can at once
- C. Error code 8
- D. The CPU is 8% busy, so the machine is nearly idle now

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C ভুল একক।

</details>

**Q27.** Inode exhaustion: disk has space but file creation fails because…

- A. RAM is full, so the kernel cannot cache the new file
- B. Permissions: the directory became read-only by itself
- C. CPU busy
- D. No inodes are left: too many small files

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: df -i দিয়ে দেখতে হয়। B আলাদা error দিত। A/C কারণ নয়।

</details>

**Q28.** Hard link vs symlink?

- A. Same
- B. Hard link: works across filesystems freely; symlink: only inside one disk
- C. Hard link: another name for one inode; symlink: a path that can dangle
- D. Symlink: shares the inode of the target, so it survives when the target is deleted

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A/D ভুল। B hard link একই filesystem-এ সীমাবদ্ধ।

</details>

**Q29.** chmod 755 means…

- A. Octal for 755 MB
- B. Everyone can read and write, nobody can execute
- C. Owner rwx, group rx, others rx
- D. Only the owner can read, everyone else is blocked

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: 7=rwx, 5=rx। B 777 হতো। D/A ভুল।

</details>

**Q30.** Swap usage high + latency spikes: first interpretation?

- A. The CPU must be upgraded first, then measure again
- B. Network issue
- C. Normal behaviour: swap is always used, so ignore it
- D. RAM pressure: the working set does not fit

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

- A. O(log n) average, O(n log n) worst with many collisions
- B. Always O(1)
- C. O(n) average
- D. O(1) average, O(n) worst with many collisions

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: collision বাড়লে chain লম্বা হয়। B interview trap। A tree map-এর। C linear search-এর।

</details>

**Q3.** Two-sum in O(n): key idea?

- A. Recursion
- B. Store seen values in a hash map and check the complement
- C. Sort the array first, then compare every pair in a nested loop
- D. Run a binary search for each element on the unsorted array

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C O(n²)। D O(n log n) হয় কিন্তু সেরা নয়। A অপ্রাসঙ্গিক।

</details>

**Q4.** Sliding window fits…

- A. Finding cycles in a graph with a moving group of nodes
- B. A contiguous part of the array, where growing or shrinking the window changes the condition steadily
- C. Any array problem, as long as the array fits into memory at once
- D. Sorting strings

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: টানা অংশ + শর্ত। C বাড়াবাড়ি। A/D অন্য pattern।

</details>

**Q5.** Two pointers on sorted array for pair sum: why move left pointer when sum too small?

- A. Cache
- B. It is random; moving either pointer gives the same result
- C. Larger values are guaranteed to be on the right
- D. Only to skip duplicates; the sum itself is not affected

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

- A. Queue; shortest path by number of edges
- B. Stack; the deepest path from the start node
- C. Hash set; cycles only
- D. Heap; the path with the minimum total weight

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B DFS-এর বর্ণনা। D Dijkstra। C অসম্পূর্ণ।

</details>

**Q8.** DFS iterative uses stack; recursion depth risk is…

- A. Hash collisions when two nodes have equal values
- B. Call stack overflow on deep or skewed input, such as a very long chain
- C. Heap overflow, because each call creates an object
- D. Queue full

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: গভীর chain-এ recursion ভাঙে। বাকিগুলো অন্য ব্যর্থতা।

</details>

**Q9.** Top-K largest from stream: best structure?

- A. Max-heap of all n elements
- B. Sort all elements after each new one
- C. Min-heap of size K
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

- A. Merge: stable, extra O(n) space; quick: in place, O(n²) worst case
- B. Same space
- C. Merge: unstable, in place, O(n²) worst case; quick: always O(n log n)
- D. Quick: always stable, so it is the default for sorting records by two keys

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/C/B ভুল দাবি।

</details>

**Q12.** Stable sort matters when…

- A. The array is small and fits into a single cache line
- B. Using heap
- C. An earlier order must survive a second sort
- D. Sorting plain numbers, where equal values look the same

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D-তে চোখে পড়ে না। A/B শর্ত নয়।

</details>

**Q13.** Linked list vs array: insert at head / random access?

- A. List: O(1) insert at the head and O(1) access, so it wins both cases
- B. Same
- C. Array: O(1) insert at the head and O(1) access, so it wins both cases
- D. List: O(1) insert, O(n) access; array: O(1) access, O(n) insert

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A একপেশে। B ভুল।

</details>

**Q14.** Detect cycle in linked list: Floyd method?

- A. Put each node's value in a hash set and look for a repeat
- B. Sort nodes
- C. Reverse the list and check whether the head has changed
- D. Slow and fast pointers meet if there is a cycle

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

- A. O(1) search, because the height is always one
- B. Sorted array
- C. O(log n) search, insert and delete
- D. No rotations are ever needed after an insert

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A hash-এর দাবি। B/D ভুল; rotation দিয়েই ভারসাম্য রাখে।

</details>

**Q17.** Trie fits which problem?

- A. Prefix search, such as autocomplete
- B. Shortest path
- C. Finding the top K numbers in a stream
- D. Detecting a cycle in a directed graph

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: অক্ষর ধরে নামা। বাকিগুলো অন্য structure-এর কাজ।

</details>

**Q18.** DP signal in a problem?

- A. A greedy choice that is obviously right at every step
- B. Overlapping subproblems and optimal substructure
- C. Sorted input
- D. Any graph with weights, because edges must be added up

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A greedy-র সংকেত। C/D যথেষ্ট নয়।

</details>

**Q19.** Memoization vs tabulation?

- A. Top-down recursion with a cache vs a bottom-up table
- B. Same code
- C. Bottom-up recursion with a cache vs a top-down table filled in loops
- D. Memoization needs sorted input

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B/C/D ভুল।

</details>

**Q20.** Greedy fails when…

- A. The input is large, so there are too many choices to compare
- B. The local best choice blocks the global optimum
- C. Negative numbers appear, and for no other reason
- D. Using heap

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: প্রমাণ ছাড়া greedy ঝুঁকি। A/D/C শর্ত নয়।

</details>

**Q21.** Dijkstra limitation?

- A. Only trees
- B. It works only on graphs where all edges are equal
- C. Negative edge weights break its greedy step
- D. It needs the nodes in a sorted array before it starts

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: negative edge-এ Bellman-Ford। B-তে BFS-ই যথেষ্ট। D/A ভুল।

</details>

**Q22.** Union-Find fits…

- A. Asking whether two nodes are connected, and merging groups
- B. Finding the shortest path between two nodes in a weighted graph
- C. Autocomplete, where words sharing a prefix are grouped together
- D. Sorting

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য pattern।

</details>

**Q23.** Monotonic stack classic use?

- A. Hashing
- B. Visiting a tree level by level in O(n)
- C. Binary search on a sorted array in O(log n)
- D. Next greater element in O(n)

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: অপেক্ষমাণ ছোট মানগুলো stack-এ থাকে। বাকিগুলো অপ্রাসঙ্গিক।

</details>

**Q24.** Prefix sum answers range sum queries in…

- A. O(1) after an O(n) build
- B. O(n²)
- C. O(n) each, after an O(n) build
- D. O(1) after an O(log n) build

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C build ছাড়া হিসাব। D/B ভুল খরচ।

</details>

**Q25.** Backtracking pruning point?

- A. Cut a branch as soon as a constraint is violated
- B. Replace the recursion with a DP table in every problem
- C. Try every combination and filter the invalid ones at the end
- D. Sort input always

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: আগেভাগে কাটলেই গাছ ছোট হয়। C পুরো খোঁজা। D/B কৌশল নয়।

</details>

**Q26.** Recursion base case missing causes…

- A. A compiler error in every programming language
- B. A wrong answer only; the function still returns
- C. Faster run
- D. Infinite recursion and a stack overflow

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B কম বলা। C/A ভুল।

</details>

**Q27.** Big-O of nested loops i<n, j<i?

- A. O(n), since the inner loop is shorter than n
- B. O(2^n)
- C. O(n²): about n²/2 steps, and constants are dropped
- D. O(n log n), since the inner loop runs half the time

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: মোট প্রায় n²/2 বার চলে, constant বাদ দিলে O(n²)। A আর D কম ধরে, B অনেক বেশি ধরে।

</details>

**Q28.** Space complexity of recursion depth n (each frame O(1))?

- A. O(n²)
- B. O(1), since each frame is constant
- C. O(log n) always, for any recursion
- D. O(n), for the call stack

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: frame জমে। B iterative ভাবনা। A/C ভুল।

</details>

**Q29.** Interval merge: first step?

- A. Sort by start, then sweep and merge
- B. Move two pointers over the unsorted list
- C. Put every start in a hash map by length
- D. Heap

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: সাজানো ছাড়া overlap ধরা যায় না। বাকিগুলো ধাপ নয়।

</details>

**Q30.** LRU cache O(1) get/put needs…

- A. Queue only, with the newest key at the back
- B. BST only
- C. Hash map + doubly linked list
- D. Array kept sorted by last-used time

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

- A. undefined three times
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

- A. Any function that is passed as a callback to another one
- B. A function plus the variables from its defining scope, kept alive after that scope ends
- C. A class method that can read the private fields of its object
- D. An anonymous function that runs as soon as it is defined

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C আংশিক বা ভুল; scope ধরে রাখাই মূল কথা।

</details>

**Q9.** Arrow function `this` comes from…

- A. The object before the dot at the call, like a normal method
- B. The surrounding scope where it is defined
- C. A new empty object, created each time it is called
- D. The global object always, in every kind of module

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

- A. Never: it always resolves with a list of statuses
- B. The slowest promise finishes, whatever its result is
- C. All of the promises have rejected, not just one
- D. The first one rejects; the others keep running, but their results are lost

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: একটা fail মানেই `Promise.all` fail; বাকিরা থামে না, শুধু তাদের ফল হারায়। C হলো `Promise.any`-এর নিয়ম (সবাই fail করলে তবেই reject)। A হলো `Promise.allSettled`, সেটা কখনও reject করে না। B ভুল।

</details>

**Q12.** Promise.allSettled vs all?

- A. all returns a status per promise; allSettled returns only values
- B. allSettled rejects faster, at the first failed promise
- C. Same behaviour; allSettled is only the newer name
- D. allSettled waits for all and reports each status

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/B/A ভুল; আংশিক সাফল্য দরকার হলে allSettled।

</details>

**Q13.** async function always returns…

- A. undefined, unless you use await inside
- B. The returned value directly, like a normal function
- C. A Promise
- D. Callback

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: return মান resolved promise-এ মোড়ানো। B/A/D ভুল।

</details>

**Q14.** Unhandled rejection risk: `async () => { throw }` called without catch/await in try?

- A. It is caught by any try block that is open anywhere in the program
- B. It returns the error object to the caller as a normal value
- C. Unhandled rejection: current Node exits with an error by default
- D. It is always silent, so the process continues as if nothing happened

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: Node 15 থেকে default-এ process exit code 1 দিয়ে বন্ধ হয়; `--unhandled-rejections` flag দিয়ে আচরণ বদলানো যায়। D/A বিপজ্জনক ধারণা। B ভুল।

</details>

**Q15.** Event loop: long synchronous loop in request handler causes…

- A. The database locks its tables until the loop ends
- B. Only that one request is slow; the others continue
- C. Memory leaks, because the loop variable is never freed
- D. All requests stall while the loop is blocked, and timers and health checks run late

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: এক thread, সবাই অপেক্ষা করে। B কম বলা। A/C অন্য রোগ।

</details>

**Q16.** process.nextTick vs Promise.then order in Node?

- A. nextTick queue first, then promise microtasks (CommonJS)
- B. The timers phase runs before both of them, then nextTick
- C. Random: the order can change on every single run
- D. Promise microtasks first, then the nextTick queue (CommonJS)

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A, CommonJS file-এ: আগে nextTick queue, তারপর promise। ES module-এর top level-এ উল্টো হয়: module নিজেই microtask-এর ভেতরে চলে, তাই promise আগে। Callback-এর ভেতরে দুই জায়গাতেই nextTick আগে। B/C ভুল।

</details>

**Q17.** setImmediate vs setTimeout(0) inside I/O callback?

- A. setImmediate runs first
- B. setTimeout always runs first
- C. Random on every run, even there
- D. Both run in the same tick together

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: I/O callback-এর ভেতরে immediate আগে। বাইরে ক্রম নিশ্চিত নয়। B/C/D ভুল।

</details>

**Q18.** Shallow copy `{...obj}` trap?

- A. It copies nothing: both names point to the same object
- B. It freezes the original, so later writes fail
- C. Nested objects are still shared with the original
- D. It is deep by default, so it is slow on large objects

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: এক স্তরই কপি। A/D/B ভুল; structuredClone deep করে।

</details>

**Q19.** `Object.freeze` is…

- A. Shallow: nested objects can still be changed
- B. The same as const, but applied to properties of every level
- C. Deep: every nested object is locked as well
- D. Encryption of the object's values in memory

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C সাধারণ ভুল। D/B ভুল। const binding আটকায়, object নয়।

</details>

**Q20.** Map vs plain object for cache keys?

- A. Plain object: it accepts any key type, while Map accepts only strings
- B. Same thing: Map is only a newer syntax for a plain object
- C. Map: any key type, insertion order and a size property; object keys become strings or symbols
- D. Map cannot be iterated, so it is only for single lookups

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A উল্টো। B/D ভুল।

</details>

**Q21.** Debounce vs throttle?

- A. They are the same; the name depends on the library that you use
- B. Debounce waits for a pause; throttle runs at most once per interval
- C. Debounce is always the right one for scroll; throttle is for typing
- D. Throttle waits for a pause; debounce runs at most once per interval

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: search input-এ debounce, scroll/resize-এ throttle। D উল্টো। A ভুল। C নিয়ম নয়।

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

- A. The arrow is fully hoisted; the declaration throws ReferenceError
- B. Both work, because all functions are moved to the top of the file
- C. The declaration works; the const arrow throws ReferenceError
- D. Both throw an error, since nothing can be used before its line

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A ক্রম গুলিয়ে ফেলে।

</details>

**Q25.** Prototype chain lookup: property not on object?

- A. It creates the property on the object with null
- B. It throws a ReferenceError for the missing name
- C. It returns null as soon as the object lacks it
- D. It walks up the prototype chain and gives undefined if nothing is found

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/C/A ভুল; class এই ব্যবস্থার ওপরের সাজ।

</details>

**Q26.** `this` in class method passed as callback unbound?

- A. It becomes the global object, even in strict mode
- B. It is always the class instance, whoever calls it
- C. It is lost; use bind or an arrow wrapper
- D. It is bound automatically by the class syntax

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: React পুরনো class component-এর classic bug। D/B ভুল। A strict-এ নয়।

</details>

**Q27.** JSON.parse(JSON.stringify(obj)) deep clone loses…

- A. Functions and undefined; Date becomes a string, circular references throw
- B. Nested objects below the second level
- C. Numbers, because they become strings
- D. Strings that contain Unicode characters

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/C টিকে থাকে। B nested কপি হয়, সেটাই উদ্দেশ্য।

</details>

**Q28.** AbortController use in fetch search box?

- A. Speed up the server by giving this request more priority
- B. Retry the request automatically when the network fails
- C. Cache the response so the same search is not sent again
- D. Cancel the old request, so a slow old answer cannot overwrite the new results

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: race আটকায়। A/B/C কাজ নয়।

</details>

**Q29.** TypeScript `unknown` vs `any`?

- A. They are the same; unknown is only the newer name for any
- B. unknown needs narrowing before use; any turns checking off
- C. unknown is a runtime type, so it also checks values in production
- D. any is safer, because the compiler checks each use of the value

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D উল্টো। C ভুল, type compile-time।

</details>

**Q30.** Types vs runtime safety: API returns wrong shape, TS type says fine. Guard?

- A. Add more interfaces, so that every field is described
- B. Validate at the boundary at runtime (e.g. zod), because types vanish after compiling
- C. Trust the type: the compiler has already checked it
- D. Use any for the response, then cast it where it is needed

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/A/D runtime-এ কিছু যাচাই করে না।

</details>


## 6. Laravel / PHP

> 🇧🇩 **সহজ বাংলায়:** Laravel lifecycle, Eloquent, queue: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/laravel-php.md)।

**Q1.** Laravel request entry point and path?

- A. Controller first → middleware → router → public/index.php → response
- B. public/index.php → bootstrap → kernel → middleware → router → controller → response
- C. artisan serve handles production traffic → router → controller → view
- D. routes/web.php directly, because nginx is configured to load that file

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/C ভুল জায়গা। A ক্রম উল্টো।

</details>

**Q2.** bind vs singleton in container?

- A. bind: cached forever after first use; singleton: new instance each time
- B. bind: new instance each time; singleton: one shared instance
- C. Same behaviour; singleton is only a shorter name for bind
- D. singleton: one instance per logged-in user, kept in the session

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/D/A ভুল; scoped request-জুড়ে একটা।

</details>

**Q3.** Service provider register() vs boot()?

- A. register runs once per route; boot runs once per controller call
- B. register only binds; boot runs after all providers are registered
- C. Both run in the same phase, so either one can use other services safely
- D. boot only binds; register runs after all providers are booted

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: register-এ অন্য service ধরা বিপজ্জনক। D উল্টো। C/A ভুল।

</details>

**Q4.** N+1 query: orders list, each shows customer name, 101 queries. Fix?

- A. Eager load: Order::with('customer')
- B. Rewrite the whole page in raw SQL
- C. Cache only the full rendered page
- D. Add an index on the customer's name

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: দুই query-তে শেষ। C লক্ষণ ঢাকে। D query সংখ্যা কমায় না। B বাড়াবাড়ি।

</details>

**Q5.** preventLazyLoading in dev helps by…

- A. Making the production queries run faster
- B. Disabling Eloquent relations completely
- C. Caching every relation after its first use
- D. Throwing when a relation is lazy loaded, so N+1 shows up early

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A/C/B কাজ নয়।

</details>

**Q6.** Mass assignment: `User::create($request->all())` with is_admin in payload, is_admin fillable. Result?

- A. Validation blocks it automatically, even without a rule
- B. Laravel strips it, because the form had no such field
- C. Privilege escalation: the attacker sends is_admin=1 and it is saved to the row
- D. An error: create() refuses an array from the request

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: fillable-এ থাকলেই বসে। A validation আলাদা করে লিখতে হয়। B/D ভুল ধারণা।

</details>

**Q7.** $fillable vs $guarded senior choice?

- A. Whitelist with $fillable; guarded = [] opens everything
- B. Same effect either way, so the choice is only about style in the team
- C. Neither matters, once the request passes through any validation
- D. guarded = [] is the safest, because the empty list blocks everything

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D উল্টো বিপদ। B/C ভুল; validation থাকলেও স্তর দুটো আলাদা।

</details>

**Q8.** Route model binding implicit: `function show(Post $post)` with missing id gives…

- A. 500, with a stack trace
- B. 404 automatically
- C. A null $post in the method
- D. An empty, unsaved Post model

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C explicit find-এর আচরণ। A/D ভুল।

</details>

**Q9.** Scoped binding prevents…

- A. Mass assignment on the child model's fields
- B. Opening a child through the wrong parent
- C. CSRF on forms that change the child
- D. Slow queries on tables with many children

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: IDOR-ধাঁচের ফাঁক বন্ধ। বাকিগুলো অন্য স্তর।

</details>

**Q10.** Middleware order trap: auth after throttle vs before?

- A. Only one middleware is allowed on a route, so order cannot matter
- B. Every middleware runs after the controller, in reverse order
- C. Order never matters, because Laravel sorts them by name
- D. Order matters: throttling by user needs auth to run first

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/B/A ভুল।

</details>

**Q11.** Queue job retries: retry_after must be…

- A. Equal to the timeout value, always
- B. Zero, so that failed jobs retry at once
- C. Shorter than the job's usual runtime
- D. Longer than the job's maximum runtime

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: নাহলে একই job দুই worker-এ। C উল্টো। B/A ভুল।

</details>

**Q12.** Idempotent job design for sending invoice email?

- A. Trust the queue: it delivers each job exactly once
- B. Send it twice if needed; the customer can ignore one
- C. A unique key plus a sent_at check before sending
- D. Disable retries, so the job can never run again

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: queue at-least-once ধরে নাও। A ভুল নিশ্চয়তা। D ব্যর্থতা লুকায়। B পণ্যের ক্ষতি।

</details>

**Q13.** ShouldQueue + dispatch after DB commit: why afterCommit?

- A. Speed: the queue is faster when no transaction is open
- B. The queue needs the commit flag to count jobs for billing
- C. It avoids serializing the model into the job's payload
- D. The worker may pick up the job before the commit and not find the row yet

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: race condition। A/B/C কারণ নয়।

</details>

**Q14.** Cache stampede on hot key expiry: guard?

- A. Disable the cache for that key, so that nothing can ever expire
- B. A bigger database server, so it can survive all of the requests
- C. One request rebuilds under a lock; others get the stale value
- D. Only a longer TTL, so the same problem happens less often

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। D শুধু পেছায়। A/B সমাধান নয়।

</details>

**Q15.** Policy vs Gate?

- A. They are the same; Gate is the old name from early versions
- B. Policy: a class per model; Gate: a closure for one check
- C. Gate works only for models; Policy works only for simple checks
- D. Policy replaces authentication, so no login is needed for it

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/C/D ভুল।

</details>

**Q16.** FormRequest over controller validation because…

- A. It is faster, because the rules are compiled once at deploy time
- B. Rules and authorization leave the controller and can be reused
- C. It skips the rules when the user is already logged in to the app
- D. It saves the model automatically once every rule has passed

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/C/D দাবি ভুল।

</details>

**Q17.** Migration on huge table: adding index in MySQL/Postgres prod, safe way?

- A. Edit the old migration that has already run, then run it again
- B. Build the index online, change columns by expand-contract, and backfill in small batches
- C. Run it at peak time, since a short table lock does no harm
- D. Drop the table and recreate it with the new index in place

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C lock-এ site থামে। D/A data/ইতিহাস নষ্ট।

</details>

**Q18.** Eloquent vs query builder vs raw SQL choice?

- A. Eloquent for models, builder for reports, raw for proven hot spots
- B. Eloquent for joins only, because the query builder cannot join tables
- C. Eloquent always, even for reports that read a million rows
- D. Raw SQL by default, because it is always the fastest of the three

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: কাজ অনুযায়ী। C/D একপেশে। B ভুল।

</details>

**Q19.** Events/listeners hurt when…

- A. Never: more events always make the code easier to change
- B. The flow is hidden, so side effects are hard to follow
- C. They are queued, because queued listeners cannot fail safely
- D. The number of classes slows down the autoloader in production

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D/C মূল ঝুঁকি নয়।

</details>

**Q20.** Testing: fake vs mock vs factory?

- A. Mock: creates database rows; fake: checks calls; factory: sends mail
- B. Same thing: three names for one tool, chosen by the test's author
- C. Factory: sends the email; mock: test data; fake: a slower database
- D. Factory: builds test data; fake: swaps a service (Mail::fake); mock: checks which calls were made

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/C/A ভুল।

</details>

**Q21.** PHP 8: constructor property promotion + readonly gives…

- A. Slower classes, because each property is checked twice
- B. Multiple inheritance through the constructor's parameters
- C. Less boilerplate, and no reassignment after init
- D. Dynamic properties that can be added after creation

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A/D/B ভুল দাবি।

</details>

**Q22.** Composer require vs require-dev + lock file?

- A. Dev packages should also ship to production, so that both match
- B. The lock file is optional in teams; each person can update freely
- C. require: development only; require-dev: what production needs
- D. require-dev: development only; the lock file pins exact versions

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A prod ভারী/ঝুঁকি। B version drift। C উল্টো।

</details>

**Q23.** PSR-4 autoloading maps…

- A. Class names to file paths by namespace
- B. Database tables to their Eloquent models
- C. Environment values to the config files
- D. Route names to their controller methods

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য ব্যবস্থা।

</details>

**Q24.** Opcache does what in production?

- A. Keeps compiled PHP bytecode in memory, so files are not parsed on each request
- B. Caches the rendered HTML of each page
- C. Replaces Redis for sessions and queues
- D. Caches the results of database queries

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/B/C ভুল স্তর।

</details>

**Q25.** PHP-FPM pool exhausted symptom?

- A. 502/504 from nginx while the database is idle
- B. Queue jobs run twice, though the workers are idle
- C. CSS files return 404 after every new deploy
- D. The database is down and refuses all connections

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D/C/B অন্য রোগের লক্ষণ।

</details>

**Q26.** belongsToMany pivot needs what for extra data like quantity?

- A. Always a JSON column on the parent model
- B. Nothing: every pivot column is loaded by default
- C. hasManyThrough instead of belongsToMany
- D. withPivot('quantity') on the relation

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B data পড়া যাবে না। A/C অন্য গঠন।

</details>

**Q27.** Soft delete trap in unique email?

- A. The deleted row still holds the email in the unique index, so signing up again fails
- B. There is no trap: the email is free again right after delete
- C. The soft delete removes the row, so its history is lost
- D. The unique index ignores rows that have a deleted_at value

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B/C/D ভুল ধারণা।

</details>

**Q28.** `php artisan queue:restart` needed after deploy because…

- A. It applies new migrations to the database
- B. Long-running workers keep the old code in memory until they restart
- C. It reloads the route list for web requests
- D. It clears the application's cached values

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: worker পুরনো code চালিয়ে যায়। বাকিগুলো কারণ নয়।

</details>

**Q29.** Horizon vs plain queue:work?

- A. They are the same command with two different names in Laravel
- B. Horizon adds a dashboard and balancing for Redis queues
- C. Horizon works only with the database queue driver, not Redis
- D. Horizon sends the emails; queue:work handles all other jobs

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/C/D ভুল।

</details>

**Q30.** CSRF token missing on POST form gives…

- A. Success, with the check silently skipped
- B. 404 Not Found
- C. 419 Page Expired
- D. 500 Server Error, always

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: Laravel-এর চেনা code। Laravel 13 আগে `Sec-Fetch-Site` header দেখে; same-origin হলে token ছাড়াই পার হয়, না হলে token মেলায়, না মিললে 419। শুধু origin দেখার mode চালু থাকলে 403 আসে। B/D/A ভুল।

</details>


## 7. React / Next.js

> 🇧🇩 **সহজ বাংলায়:** Hooks, state, rendering, Web Vitals: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/react-nextjs.md)।

**Q1.** React re-renders a component when…

- A. The DOM changes, for example through a browser extension
- B. Its CSS changes, such as a new class or a media query
- C. Its state or context changes, or its parent re-renders
- D. Every second, when React checks the tree for differences

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A উল্টো, render থেকে DOM update আসে। D/B ভুল।

</details>

**Q2.** Key prop using array index breaks when…

- A. Items are reordered, inserted or deleted
- B. The list is static and never changes at all
- C. The keys are numbers instead of strings
- D. The list is longer than about a hundred items

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: স্থির id ব্যবহার করো। B-তে সমস্যা দেখা যায় না। C/D শর্ত নয়।

</details>

**Q3.** useEffect with empty deps [] and interval capturing count: stale closure symptom?

- A. The effect runs twice on each update, so the count doubles
- B. It always sees the first count; use functional setState or keep the value in a ref
- C. Only a memory leak; the displayed count is still correct
- D. Nothing is wrong: the count updates normally each second

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: closure পুরনো মান ধরে। D ভুল। A StrictMode dev আচরণ। C আংশিক।

</details>

**Q4.** Effect cleanup runs…

- A. Always twice, right after the browser paints
- B. Only on unmount, never between two renders
- C. Before the effect re-runs, and on unmount
- D. Never, unless you call it yourself in the code

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: subscription/interval বন্ধের জায়গা। D/B/A ভুল।

</details>

**Q5.** Controlled vs uncontrolled input?

- A. Uncontrolled: always faster, so controlled inputs should be avoided today
- B. Controlled: value lives in state; uncontrolled: value lives in the DOM
- C. Controlled: needs no onChange, because React writes the value by itself
- D. Same behaviour: the difference is only in how the label is attached to it

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/C ভুল। A নিশ্চিত নয়।

</details>

**Q6.** State colocation principle?

- A. Keep all state in the URL, so that any page can be bookmarked
- B. Keep all state in Redux, so there is only one place to look
- C. Avoid passing props at all, because prop drilling is always bad
- D. Keep state close to where it is used; lift only when shared

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। B/A বাড়াবাড়ি। C দুই স্তর drilling স্বাভাবিক।

</details>

**Q7.** Server state (API data) vs client state (modal open): right homes?

- A. Server state: localStorage, so it survives a refresh; client state: Redux
- B. Both in Redux, so that the whole app has only one source of truth
- C. Server state: TanStack Query; client state: useState or Zustand
- D. Both in useState, with a manual fetch in each component that needs data

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: server data cache-এর সমস্যা। B/D/A হাতে সামলাতে গিয়ে bug।

</details>

**Q8.** Context re-render trap?

- A. Context replaces the server cache, so data becomes stale
- B. Any change of the value re-renders all consumers, so split the context or memoize the value
- C. Only class components can read it, so hooks are ignored
- D. Context never re-renders, so the screen shows old data

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C ভুল।

</details>

**Q9.** useMemo/useCallback senior answer?

- A. Wrap everything, because a memo can never cost anything
- B. Use them only for strings, since objects are always equal
- C. Use them where measurement shows a real cost
- D. Never use them, because they always make the app slower

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: মাপ ছাড়া মোড়ানো খরচ। A/D একপেশে। B ভুল।

</details>

**Q10.** React.memo child still re-renders because…

- A. Its CSS changed, so React has to compare styles again
- B. React.memo is broken when a component has more than one prop
- C. The child has state inside, so memo is switched off for it
- D. The parent passes a new object or function each render, so the shallow compare fails

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: reference বদলালেই render। B/C/A কারণ নয়।

</details>

**Q11.** Derived state anti-pattern: useEffect copying props into state. Better?

- A. Copy the props into a ref and read the ref in the JSX
- B. Compute it during render, or remount with a key
- C. Call setState directly in render on every single pass
- D. Add more effects, one for each prop that can change

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: হিসাব render-এই। D/C/A bug বাড়ায়।

</details>

**Q12.** List virtualization needed when…

- A. There are 10 rows, but each has a long text
- B. Thousands of DOM rows slow down scrolling
- C. The list uses keys that come from a database
- D. Some of the rows contain images or icons

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A অকারণ। D/C শর্ত নয়।

</details>

**Q13.** Error boundary catches…

- A. Errors thrown inside event handlers
- B. Errors during render in its subtree
- C. CSS errors in any of its children
- D. Failed fetch calls, automatically

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D হাতে ধরতে হয়। C ভুল।

</details>

**Q14.** Suspense fallback shows while…

- A. A child suspends, e.g. a lazy component
- B. Any state update is waiting to be applied
- C. Only a route change is happening, nothing else
- D. The CSS files of the page are being loaded

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো সীমাবদ্ধ/ভুল।

</details>

**Q15.** Next.js Server Component can…

- A. Use useState to keep a counter on the server
- B. Handle onClick without any client component
- C. Fetch data directly and send no client JS, but it cannot use hooks or events
- D. Read window and localStorage during render

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। A/D/B client component-এর কাজ।

</details>

**Q16.** Client Component boundary: 'use client' needed for…

- A. The page's metadata, such as title and description
- B. Hooks, event handlers and browser APIs
- C. Data fetching, because servers cannot call an API
- D. SEO, since crawlers read only client components

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C server-এও হয়। D/A server সুবিধা।

</details>

**Q17.** SSR vs SSG vs ISR choice for product page changing hourly?

- A. SSR always, even for the same content
- B. SSG once, and accept old data forever
- C. CSR only, with an empty first HTML page
- D. ISR, with timed revalidation

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A খরচ বেশি। B পুরনো দাম দেখাবে। C SEO/গতি ক্ষতি।

</details>

**Q18.** Hydration mismatch cause?

- A. A list item has no key, so React cannot match rows
- B. A slow network delivers the JavaScript after the HTML
- C. Server HTML differs from the first client render, e.g. Date.now() or window access
- D. The bundle is too large, so hydration times out

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A অন্য সমস্যা।

</details>

**Q19.** LCP measures…

- A. How much the layout shifts while loading
- B. How long the page takes to react to input
- C. When the largest content is painted
- D. The total time until every request has ended

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B INP-এর। A CLS-এর। D অস্পষ্ট।

</details>

**Q20.** INP bad on button click: likely cause?

- A. A long JS task blocks the main thread while the user is interacting
- B. The web font is still loading from the CDN
- C. The DNS lookup for the API domain is slow
- D. The hero image is too large for the screen

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো LCP/CLS দিকে।

</details>

**Q21.** CLS fix for images?

- A. Reserve space with width and height
- B. Only compress the images to a smaller size
- C. Serve the images from a CDN near the user
- D. Lazy load all images, including the hero

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: জায়গা আগে রাখা। D/B/C shift আটকায় না।

</details>

**Q22.** Bundle splitting: dynamic import for heavy chart on admin page because…

- A. The server answers the page's API calls faster than before
- B. Type safety: the chart's props are checked at build time
- C. SEO: crawlers rank pages with dynamic imports higher
- D. Users who never open the admin page do not download the chart's code at all

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B কারণ নয়।

</details>

**Q23.** Debounced search + AbortController together solve…

- A. Caching: the same search is answered from the browser's memory
- B. Too many requests, and old responses overwriting new ones
- C. Pagination: the next page of results is loaded automatically
- D. Server load only; the order of responses needs a separate fix

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: দুই আলাদা race/খরচ। D আংশিক। A/C ভুল।

</details>

**Q24.** Form validation UX senior point?

- A. Disable submit without a message until everything is right
- B. Show one alert box that lists every error at the same time
- C. Validate only on submit, then colour every field red at once
- D. Inline errors near the field, checked on blur and submit, with the user's input kept

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/B/A ব্যবহারকারীর ক্ষতি।

</details>

**Q25.** Accessibility: clickable div vs button?

- A. A div is faster, because the browser attaches no default behaviour
- B. A button cannot be styled, so a div is needed for a custom design
- C. They are the same once the div has cursor: pointer and an onClick
- D. A button gives keyboard focus, Enter/Space and a role for free

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। C/A/B ভুল।

</details>

**Q26.** Reconciliation: changing element type div→span at same position?

- A. React throws an error, because types must not change
- B. The old subtree unmounts and its state is lost
- C. It updates in place and changes only the tag name
- D. It keeps the state and moves it into the new element

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B: type বদল মানেই নতুন গাছ। C/D ভুল। A নয়।

</details>

**Q27.** StrictMode double-invokes effects in development to…

- A. Reveal missing cleanup and impure renders before the code reaches production
- B. Slow the app down, so weak devices are simulated
- C. Test the server with twice as many requests
- D. Fetch everything twice in production as well

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: dev-এই হয়। B/C/D ভুল।

</details>

**Q28.** Next.js data cache stale after mutation: fix?

- A. Ask the users to do a hard refresh after each save
- B. Restart the server after each mutation is finished
- C. Call updateTag, revalidateTag or revalidatePath
- D. Disable the cache globally, for every page and fetch

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: Next.js 16-তে নিজের লেখা সাথে সাথে দেখাতে Server Action-এ `updateTag(tag)`; একটু পরে হলেও চলে এমন data-য় `revalidateTag(tag, 'max')`; একটা page-এর জন্য `revalidatePath(path)`। B/D/A অতিরিক্ত বা অকেজো।

</details>

**Q29.** Image optimization next/image mainly gives…

- A. A smaller database, since images are stored once
- B. Right sizes, modern formats, lazy loading and reserved layout space
- C. Lower CDN billing, because no CDN is used any more
- D. A guarantee of a better position in search results

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D/C দাবি ভুল।

</details>

**Q30.** Vue ref vs React useState honest compare?

- A. React: state is mutated directly; Vue: a new object every time
- B. Identical: only the names of the functions are different
- C. Vue: mutable .value, tracked; React: a snapshot per render
- D. Vue: no reactivity at all; React: tracks each property read

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/D/A ভুল।

</details>


## 8. Networking / API / Security

> 🇧🇩 **সহজ বাংলায়:** HTTP, auth, CORS/CSRF/XSS, cache: ৩০টা প্রশ্ন, ৩০ মিনিট, পাশ ২৪। পড়ার ফাইল: [topic file](../topics/api-auth-security.md)।

**Q1.** TCP vs UDP?

- A. TCP: reliable, ordered stream; UDP: no delivery or order guarantee
- B. TCP: always used for live video, because every frame has to arrive
- C. Same guarantees; UDP is only the older name for the same protocol
- D. UDP: reliable, ordered stream; TCP: no delivery or order guarantee

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। D উল্টো। C ভুল। B live-এ UDP/WebRTC সাধারণ।

</details>

**Q2.** DNS resolves…

- A. An IP address to a MAC address
- B. A domain name to an IP address
- C. A port number to a running process
- D. A URL to the page's HTML file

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

- A. A cache for responses that both sides can reuse later
- B. Compression of the headers and body to save bandwidth
- C. An encrypted channel, plus proof of who the server is through its certificate
- D. A faster route between the client and the server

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

- A. They are the same; the choice depends on the framework
- B. 401: not logged in; 403: logged in, but not allowed
- C. 401: logged in, but not allowed; 403: not logged in
- D. 403: the page is not found; 401: the page has moved

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। A/D/C গুলিয়ে ফেলে।

</details>

**Q7.** 404 vs 409 vs 422 vs 429?

- A. 404 not found; 409 rate limit; 422 conflict; 429 validation
- B. 404 validation; 409 not found; 422 rate limit; 429 conflict
- C. 404 not found; 409 conflict; 422 validation; 429 rate limit
- D. All four are server errors, so the client should always retry

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। বাকিগুলো জোড়া ভুল।

</details>

**Q8.** Safe + idempotent methods?

- A. Safe: POST, because the server checks the body first
- B. DELETE is not idempotent, since the second call gives 404
- C. Safe: GET, HEAD; idempotent: also PUT and DELETE
- D. PATCH is always idempotent, whatever its body contains

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C: DELETE দ্বিতীয়বার 404 দিলেও অবস্থা একই। A/B/D ভুল।

</details>

**Q9.** Idempotency key on payment POST solves…

- A. The payment is processed faster by the gateway
- B. The amount and the currency are validated once
- C. Only a logged-in user can send the request
- D. A retry or double-click does not charge twice

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। বাকিগুলো অন্য স্তর।

</details>

**Q10.** CORS is enforced by…

- A. DNS, before the connection is even opened
- B. The server, which rejects every such request
- C. The firewall between the two different domains
- D. The browser, which stops JS reading a cross-origin response without permission headers

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: server code চলতেও পারে, browser পড়তে দেয় না। B সাধারণ ভুল। A/C ভুল।

</details>

**Q11.** CSRF attack rides on…

- A. Cookies that the browser sends automatically
- B. A token stolen from the user's local storage
- C. SQL text injected into a form on the site
- D. A weak password reused on many websites

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। B session hijack। C/D আলাদা আক্রমণ।

</details>

**Q12.** XSS stored vs reflected?

- A. XSS means that the server crashes; the two names are its causes
- B. Stored: saved in the database; reflected: comes from the URL
- C. Same attack; the name depends only on the browser that is used
- D. Reflected: saved in the database; stored: comes from the URL

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C/D/A ভুল; output encoding দুটোই আটকায়।

</details>

**Q13.** JWT payload is…

- A. Encoded, not encrypted: anyone can read it; the signature proves it was not changed
- B. Encrypted with the server's key
- C. Secret until the token expires
- D. Hashed, so it cannot be reversed

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: গোপন তথ্য payload-এ নয়। B/D/C বিপজ্জনক ভুল।

</details>

**Q14.** Refresh token rotation + reuse detection catches…

- A. Replay of a stolen refresh token
- B. CSRF against the refresh endpoint
- C. A weak password during registration
- D. Slow logins caused by a heavy hash

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য ঝুঁকি।

</details>

**Q15.** Cookie flags for session: HttpOnly + Secure + SameSite do…

- A. They encrypt the cookie's value inside the browser
- B. HttpOnly blocks JS reads; Secure means HTTPS only; SameSite limits cross-site sending
- C. They extend the expiry each time the user is active
- D. They make the cookie smaller, so requests are faster

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D/A/C কাজ নয়।

</details>

**Q16.** Load balancer L4 vs L7?

- A. They are the same; the number is only a product version
- B. L7 is only for UDP traffic; L4 is only for HTTP traffic
- C. L4 reads cookies and paths; L7 only sees IP and port
- D. L4 routes by IP and port; L7 by path, host and headers

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D। A/B/C ভুল স্তর।

</details>

**Q17.** Reverse proxy (nginx) in front of app gives…

- A. TLS termination, static files and routing
- B. Replication of the database to a second server
- C. Queue processing for slow background jobs
- D. Compilation of the code before each request

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। বাকিগুলো অন্য ব্যবস্থা।

</details>

**Q18.** HTTP/2 main win vs HTTP/1.1?

- A. Requests no longer need any headers
- B. Many streams share one connection, and headers are compressed
- C. Encryption is mandatory in the spec
- D. It uses UDP instead of TCP for transport

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। C বাস্তবে TLS লাগে কিন্তু spec বাধ্য নয়। D HTTP/3-এর QUIC। A ভুল।

</details>

**Q19.** HTTP/3 uses QUIC over…

- A. IP only, with no transport layer
- B. UDP, with TLS 1.3 built in
- C. WebSocket, kept open all the time
- D. TCP, with a shorter handshake

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। D HTTP/2 পর্যন্ত। A/C ভুল।

</details>

**Q20.** WebSocket vs SSE vs long polling?

- A. WebSocket: both directions; SSE: server to client; polling: repeated requests
- B. WebSocket: server to client; SSE: both directions; polling: a real server push
- C. Same: three names for one protocol, chosen by the browser at connect time
- D. SSE: both directions over one TCP socket; WebSocket: only from the client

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

- A. Only the browser's own cache answered the request
- B. The database was queried faster than on a miss
- C. The edge server answers with its own copy, so the origin never sees the request
- D. The DNS answer was cached, but the origin still worked

<details><summary>Answer / উত্তর</summary>

**C**: সঠিক C। B/A/D অন্য cache।

</details>

**Q23.** Cache-Control: no-store vs no-cache?

- A. no-store: never keep it; no-cache: keep it, but revalidate
- B. Both mean private: only the user's own browser may keep it
- C. Same effect; no-cache is only the older name for no-store
- D. no-cache: delete it now; no-store: keep it, but revalidate

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: নাম শুনে উল্টো বোঝা classic trap। C/D/B ভুল।

</details>

**Q24.** ETag / If-None-Match flow returns…

- A. 200, always with the complete body
- B. 304, with no body, when unchanged
- C. 301, with a new address to follow
- D. 204, to say that nothing exists

<details><summary>Answer / উত্তর</summary>

**B**: সঠিক B। বাকিগুলো অন্য code।

</details>

**Q25.** Rate limiting response should include…

- A. 200 with an empty body
- B. 500 and an error page
- C. 404 until the limit resets
- D. 429 + Retry-After header

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: client কখন আবার চেষ্টা করবে জানে। বাকিগুলো ভুল সংকেত।

</details>

**Q26.** Webhook receiver must verify…

- A. Only the JSON shape, since the provider is trusted
- B. The Content-Type header, which attackers cannot change
- C. Only the sender's IP address, which never changes
- D. The signature (HMAC) and timestamp, then handle duplicate deliveries

<details><summary>Answer / উত্তর</summary>

**D**: সঠিক D: জাল ও duplicate দুটোই আসে। A/C/B যথেষ্ট নয়।

</details>

**Q27.** SSRF: user supplies URL, server fetches it. Danger?

- A. The server can be sent to internal addresses
- B. The response is slow, so the user waits longer
- C. XSS, because the page's scripts run on the server
- D. Only a large payload that fills up the disk

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A: cloud metadata চুরি classic। B/D ছোট করে। C আলাদা।

</details>

**Q28.** SQL injection defence that actually works?

- A. Parameterised queries
- B. A blacklist of words like SELECT
- C. Escaping quotes by hand in each query
- D. Only hiding the database error messages

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C/B ফাঁকি খায়। D লক্ষণ ঢাকে।

</details>

**Q29.** Password storage correct?

- A. Argon2id or bcrypt with a salt
- B. Plain text with strict access control
- C. An MD5 hash, because it is very fast
- D. Reversible encryption with one app key

<details><summary>Answer / উত্তর</summary>

**A**: সঠিক A। C দ্রুত ভাঙে। D চাবি ফাঁস হলে সব খোলে। B অপরাধ।

</details>

**Q30.** Latency vs bandwidth: Dhaka→US API slow on small payloads, main culprit?

- A. Round-trip latency: every request pays for the distance
- B. Low bandwidth on the user's side
- C. CPU on the server, always
- D. Only the size of the JSON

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
