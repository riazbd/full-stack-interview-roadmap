# SQL শুনে শেখা, শূন্য থেকে senior interview পর্যন্ত

## [bn] প্রথমে পুরো রাস্তাটা দেখে নাও

বসো, চা নাও। আজ আমরা SQL এমনভাবে শিখবো যেন interview room এ বসেও মাথা ঠান্ডা থাকে। প্রথমে বুঝবো একটা query আসলে কোন ক্রমে চলে। তারপর join, কারণ join ই সবচেয়ে বেশি জিজ্ঞেস করা হয়। তারপর group by আর aggregate, মানে অনেক row থেকে হিসাব বের করা। তারপর window function, যেটা senior আর junior এর মধ্যে পার্থক্য তৈরি করে। তারপর subquery, CTE, আর NULL এর ফাঁদ। তারপর key, constraint, index, আর slow query ঠিক করার পদ্ধতি। শেষের দিকে transaction, locking, oversell আটকানো, normalization, pagination, আর ERP report এর আসল query। একদম শেষে drill আর rapid fire trap। পুরো সময় একটা দোকান আর ERP এর উদাহরণ মাথায় রাখবো। branches, customers, products, orders, order items, payments, employees। এই সাতটা table দিয়েই সব বুঝবো। মনে রাখো, table মানে সারি আর কলামের খাতা। Query মানে ধাপে ধাপে চলা একটা লাইন। Data আসে, ছাঁকনি হয়, জোড়া লাগে, group হয়, সাজানো হয়, শেষে যতটুকু দরকার ততটুকু দেওয়া হয়।

## [bn] Query কোন ক্রমে চলে, আর কেন এটা জানতেই হবে

তুমি query লেখো SELECT দিয়ে শুরু করে। কিন্তু database সেভাবে চালায় না। Database প্রথমে FROM আর JOIN চালায়, মানে কোন table থেকে row আসবে সেটা ঠিক করে। তারপর WHERE, মানে প্রতিটা row ছাঁকে। তারপর GROUP BY, মানে row গুলোকে group এ ভাগ করে। তারপর HAVING, মানে group ছাঁকে। তারপর SELECT, মানে কোন কলাম দেখাবে আর alias মানে ডাকনাম তৈরি হয় এখানে। তারপর DISTINCT, মানে হুবহু একই row থাকলে একটা রাখে। তারপর ORDER BY, মানে সাজায়। সবার শেষে LIMIT, মানে প্রথম কয়টা row দেবে। এই ক্রমটা মুখস্থ না, বুঝে রাখো। কারণ SELECT এ বানানো alias WHERE এ ব্যবহার করা যায় না। Alias তখনো জন্মই নেয়নি। কিন্তু ORDER BY তে alias চলবে, কারণ ORDER BY চলে SELECT এর পরে। একই কারণে WHERE এর ভিতরে SUM বা COUNT লেখা যায় না। তখনো group তৈরি হয়নি, হিসাবও হয়নি। Interview তে অনেকে ভাবে SQL উপর থেকে নিচে সাধারণ code এর মতো চলে। চলে না। SQL declarative, মানে তুমি বলো কী চাও, database নিজে ঠিক করে কীভাবে আনবে। কোন index ব্যবহার করবে, কোন join আগে করবে, এটা planner এর কাজ। তোমার কাজ হলো সঠিক প্রশ্নটা লেখা, আর planner কে ভালো রাস্তা দেওয়া।

## [en] Interview line

SQL executes FROM and JOIN first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY, and LIMIT, so aliases exist only from SELECT onwards.

## [bn] এই লাইনের মানে, আর WHERE বনাম HAVING

মানে হলো, লেখার ক্রম আর চলার ক্রম আলাদা, তাই alias SELECT এর আগে পাওয়া যায় না। এবার WHERE আর HAVING এর পার্থক্য। WHERE প্রতিটা row আলাদা করে ছাঁকে, group হওয়ার আগে। যেমন শুধু paid order নাও, শুধু এই বছরের order নাও। HAVING group তৈরি হওয়ার পরে ছাঁকে। যেমন যে customer এর paid order 3 টার বেশি, শুধু তাকে দেখাও। অথবা যে branch এর মোট বিক্রি 100000 টাকার বেশি। নিয়ম সহজ। Aggregate ছাড়া শর্ত হলে WHERE। Aggregate এর উপর শর্ত হলে HAVING। WHERE এ আগে ছাঁকলে কাজও দ্রুত হয়, কারণ কম row নিয়ে group করতে হয়। একটা ফাঁদ হলো, status paid এই শর্ত HAVING এ দেওয়া। Postgres এটা মানবে না, কারণ status group এর অংশ না। MySQL এর ঢিলা mode এ হয়তো চুপচাপ কোনো একটা row এর মান নিয়ে নেবে। দুটোই bug। আরেকটা কথা, GROUP BY ছাড়া HAVING দিলে পুরো table টাই একটা group ধরা হয়। এটা বৈধ, screening এ আসে।

## [en] Interview line

WHERE filters rows before grouping. HAVING filters groups after aggregation.

## [bn] DISTINCT কখন ভালো, কখন সন্দেহের

মানে, WHERE row ছাঁকে হিসাবের আগে, HAVING group ছাঁকে হিসাবের পরে। এবার DISTINCT। DISTINCT মানে হুবহু একই row বারবার থাকলে একবার দেখাও। যেসব শহরে branch আছে, সেই শহরের তালিকা বের করতে DISTINCT ঠিক আছে। কিন্তু join এর পরে DISTINCT লাগলে আগে সন্দেহ করো। হয়তো join একটা customer কে 40 বার বানিয়ে ফেলেছে, আর তুমি DISTINCT দিয়ে সেটা ঢাকছো। আজ UI ঠিক দেখাবে, কাল একই bug revenue এর SUM বাড়িয়ে দেবে। তাই DISTINCT লাগলেই প্রশ্ন করো, row গুলো duplicate হলো কেন। অনেক সময় আসল সমাধান EXISTS, যেটা একটু পরে আসছে। তবে COUNT DISTINCT customer id আলাদা জিনিস। ওটা মানে কয়জন আলাদা customer, ওটা কোনো সন্দেহের লক্ষণ না। আর মনে রাখো, DISTINCT এর সাথে এমন কলাম দিয়ে ORDER BY করা যায় না যেটা SELECT এ নেই, Postgres error দেবে।

## [bn] Join এর আসল ধারণা, INNER JOIN

এবার join। Join মানে দুই খাতার তথ্য মিলিয়ে একসাথে দেখা। Orders খাতায় customer id আছে, নাম আছে customers খাতায়। Join সেই নামটা order এর পাশে এনে বসায়। Join এর type ঠিক করে, মিল না পাওয়া row এর কী হবে। এটাই আসল কথা। INNER JOIN এ দুই দিকেই মিল থাকলেই row আসবে। Order আছে কিন্তু customer নেই, এমন order দেখাই যাবে না। Invoice এর তালিকায় customer এর নাম দেখাতে INNER JOIN ঠিক, কারণ প্রতিটা order এর customer থাকেই, foreign key সেটা নিশ্চিত করে। কিন্তু branch এর বিক্রি শূন্য হলেও branch টা report এ দেখাতে হলে INNER JOIN চলবে না। সবচেয়ে ভয়ংকর ভুল হলো ON শর্ত ভুলে যাওয়া। তখন প্রতিটা বাম row প্রতিটা ডান row এর সাথে জোড়া বাঁধে। 10000 গুণ 10000 মানে 100000000 row। Query আটকে যাবে, পেছনে অন্য query ও আটকাবে। তাই সবসময় স্পষ্ট করে JOIN আর ON লেখো। কমা দিয়ে table জোড়া দেওয়া পুরনো অভ্যাস ছাড়ো, ওখানে শর্ত ভুললেই লুকানো cross join হয়।

## [en] Interview line

INNER JOIN returns only rows with a match on both sides.

## [bn] LEFT JOIN, আর count এর ফাঁদ

মানে, দুই দিকেই মিল থাকলেই row আসে। এবার LEFT JOIN। বাম দিকের সব row থাকবেই। ডান দিকে মিল না পেলে ডান দিকের কলামে NULL বসবে। NULL মানে খালি, অজানা। যেমন সব customer দেখাও, যারা কখনো order করেনি তাদের পাশে order এর ঘর খালি থাকুক। সব product দেখাও, যেটা কখনো বিক্রি হয়নি সেটার বিক্রি শূন্য দেখাক। এখানে একটা বিখ্যাত ফাঁদ আছে। LEFT JOIN এর পরে COUNT star দিলে, order না করা customer এর count ও 1 দেখাবে। কারণ NULL দিয়ে ভরা একটা row তো আছেই, COUNT star row গোনে। ঠিক উপায় হলো ডান table এর id গোনা। NULL id গোনা হয় না, তাই count হবে 0। এই একটা ভুল interview তে প্রচুর ধরা পড়ে। আরেকটা কথা, কোন table বামে থাকবে সেটা তুমি ঠিক করো। যাকে সবসময় দেখাতে চাও, তাকে বামে রাখো।

## [en] Interview line

LEFT JOIN keeps all left rows and fills unmatched right columns with NULL.

## [bn] RIGHT, FULL, CROSS আর SELF join

মানে, বাম দিকের সব row থাকে, মিল না পেলে ডান দিক খালি থাকে। RIGHT JOIN হলো LEFT JOIN এর উল্টো, ডান দিকের সব row থাকে। বাস্তবে আমরা RIGHT JOIN প্রায় ব্যবহারই করি না। Table দুটোর জায়গা বদলে LEFT JOIN লিখলেই পড়তে সহজ হয়। FULL OUTER JOIN এ দুই দিকেরই সব row থাকে। মিল থাকলে জোড়া, মিল না থাকলে যে দিকের row আছে সেটা থাকে, অন্য দিক NULL। এটা reconciliation এ লাগে, যেমন bank statement আর নিজের payment খাতা মেলানো, দুই দিকের বেমিলই দেখতে হয়। মনে রাখো, FULL JOIN মানে মিলে যাওয়া row একবারই আসে, তিনবার না। CROSS JOIN মানে সব জোড়া। প্রতিটা branch এর সাথে প্রতিটা মাস, এমন ছক বানাতে এটা ইচ্ছে করে ব্যবহার হয়, যাতে বিক্রি না থাকা মাসেও শূন্য দেখানো যায়। কিন্তু ভুল করে cross join হলে সেটা সবচেয়ে খারাপ join bug। SELF JOIN মানে একই table কে নিজের সাথে জোড়া দেওয়া। Employees table এ manager id আছে, manager ও একজন employee। তখন table টার দুটো কপি নাও, একটাকে বলো employee, আরেকটাকে manager, দুটোর আলাদা alias দাও। Alias না দিলে database বুঝবেই না কোন name টা কার। কে তার manager এর চেয়ে বেশি বেতন পায়, এই প্রশ্ন self join দিয়েই হয়।

## [bn] Anti join আর semi join, মিল নেই আর মিল আছে

এবার দুটো নাম শেখো, interview তে নাম জানলে ভালো impression হয়। Anti join মানে যাদের কোনো মিল নেই। যেমন যেসব customer কখনো order করেনি। উপায় দুটো। এক, LEFT JOIN করে যেখানে ডান দিকের id NULL সেগুলো নাও। দুই, NOT EXISTS ব্যবহার করো। কিন্তু কখনো NOT IN ব্যবহার কোরো না এই কাজে। কারণ তালিকার ভিতরে একটা NULL থাকলেই NOT IN কোনো row ই ফেরত দেয় না। এই ফাঁদটা একটু পরে NULL এর অংশে পুরোপুরি বুঝবো। Semi join মানে যাদের অন্তত একটা মিল আছে, কিন্তু প্রতিটা row একবারই আসবে। যেমন যেসব customer অন্তত একটা order করেছে, তাদের তালিকা। EXISTS দিয়ে এটা হয়। EXISTS শুধু দেখে মিল আছে কিনা, মিলের row গুলো টেনে আনে না, তাই duplicate হয় না। JOIN করে DISTINCT দেওয়ার চেয়ে EXISTS পরিষ্কার, দ্রুত, আর উদ্দেশ্যটা পড়লেই বোঝা যায়। আরেকটা ছোট ফাঁদ, NULL এর সাথে সমান চিহ্ন দিয়ে তুলনা কখনো সত্য হয় না। IS NULL লিখতে হয়।

## [en] Interview line

For no match I use LEFT JOIN with IS NULL or NOT EXISTS, never NOT IN, because one NULL in the list makes NOT IN return nothing. EXISTS is a semi join. It tests existence and returns each left row once, so there are no duplicates.

## [bn] ON বনাম WHERE, LEFT JOIN এর সবচেয়ে বিখ্যাত ফাঁদ

মানে, মিল নেই এমন row এর জন্য LEFT JOIN আর IS NULL, অথবা NOT EXISTS। NOT IN কখনো না। আর EXISTS duplicate বানায় না। এবার সবচেয়ে বিখ্যাত ফাঁদ। ধরো সব customer দেখাতে চাও, সাথে তাদের paid order এর সংখ্যা। যার paid order নেই, সে 0 নিয়ে থাকবে। Paid শর্তটা যদি WHERE এ দাও, কী হবে। LEFT JOIN প্রথমে সব customer রাখবে, order না থাকলে NULL বসাবে। তারপর WHERE বলবে status paid হতে হবে। NULL paid না, তাই সেই customer বাদ পড়ে যাবে। মানে LEFT JOIN চুপচাপ INNER JOIN হয়ে গেল। সমাধান, ডান table এর শর্ত ON এর ভিতরে দাও। তখন শর্তটা মিল খোঁজার সময়ই কাজ করে, মিল না পেলেও বাম row থাকে। অনেকে WHERE এ OR status IS NULL লিখে ঠিক করার চেষ্টা করে। এটা ভঙ্গুর, শর্ত বাড়লেই ভাঙে। শর্ত ON এ সরানোই ঠিক পথ। মনে রাখার নিয়ম, বাম row বাঁচাতে চাইলে ডান table এর শর্ত ON এ, বাম table এর শর্ত WHERE এ।

## [en] Interview line

With LEFT JOIN, right table filters go in ON to keep unmatched left rows. Putting them in WHERE turns it into an INNER JOIN.

## [bn] Row multiplication, SUM কেন দ্বিগুণ হলো

মানে, ডান table এর শর্ত ON এ দিলে বাম row থাকে, WHERE এ দিলে LEFT JOIN, INNER হয়ে যায়। এবার row multiplication। একটা order এর 3 টা item আছে। Orders এর সাথে order items join করলে order এর row টা 3 বার আসবে, প্রতিটা item এর জন্য একবার। এখন যদি order এর total যোগ করো, total টা 3 বার যোগ হবে। SUM দ্বিগুণ, তিনগুণ হয়ে যাবে, আর report ভুল হবে, কেউ টেরও পাবে না। এটা বাস্তবে সবচেয়ে বেশি হওয়া report bug। সমাধান কয়েকটা। এক, আগে ছোট দিকটা, মানে child side টা, group করে যোগ করে নাও, তারপর join করো। দুই, শুধু অস্তিত্ব দরকার হলে EXISTS ব্যবহার করো, join ই কোরো না। তিন, কোনটা যোগ করছো সেটা ভাবো, item এর qty গুণ unit price যোগ করা ঠিক, কারণ সেটা item এর নিজের হিসাব। কিন্তু order এর total যোগ করা ভুল। SUM DISTINCT total দিয়ে ঠিক করার চেষ্টা কোরো না। দুটো আলাদা order এর total একই হলে একটা হারিয়ে যাবে। ভুলটা আরও সূক্ষ্ম হবে। তাই aggregate করার আগে প্রতিটা join এর cardinality ভাবো, মানে একটা row কয়টা row হয়ে যাবে। এক থেকে অনেক join মানেই বাম row বাড়বে।

## [bn] অনেক table join করার নিয়ম

তিনটা, চারটা table join করা স্বাভাবিক। নিয়ম হলো, প্রতিটা table কে ছোট alias দাও, প্রতিটা কলামের আগে table এর alias লেখো, যাতে কোন কলাম কোথা থেকে আসছে পরিষ্কার থাকে। প্রতিটা join এর ON শর্ত আলাদা করে যাচাই করো। একটা join এ একাধিক শর্ত থাকতে পারে, যেমন branch id ও মিলতে হবে, আবার তারিখের range এর ভিতরেও থাকতে হবে। Join এর ক্রম planner নিজে বদলাতে পারে, কিন্তু তোমার লেখা ক্রম পড়ার জন্য পরিষ্কার রাখো। আর বড় join এর আগে নিজেকে জিজ্ঞেস করো, শেষে row সংখ্যা কত হওয়ার কথা। সংখ্যাটা আন্দাজের চেয়ে অনেক বেশি হলে কোথাও multiplication হচ্ছে।

## [en] Interview line

Joining one to many multiplies parent rows, so I pre aggregate the child side or use EXISTS before summing parent amounts. I alias every table, qualify every column, and check each join cardinality before aggregating.

## [bn] GROUP BY এর নিয়ম

মানে, এক থেকে অনেক join মূল row বাড়িয়ে দেয়, তাই আগে child side যোগ করে নিই। এবার GROUP BY। GROUP BY মানে অনেক row কে group বানিয়ে প্রতি group এ একটা row দেওয়া। যেমন branch অনুযায়ী মোট বিক্রি। নিয়ম হলো, SELECT এ যা থাকবে তা হয় group এর কলাম হতে হবে, নয়তো aggregate হতে হবে, মানে SUM, COUNT, AVG এই ধরনের হিসাব। Branch id দিয়ে group করে customer এর নাম SELECT করা যাবে না। কোন customer এর নাম দেখাবে, group এ তো অনেক customer। Postgres এটা error দিয়ে আটকাবে। MySQL এর পুরনো ঢিলা mode চুপচাপ যেকোনো একটা নাম দেখিয়ে দিতো, সেটা ভয়ংকর bug ছিল। এখন MySQL ও কড়া mode এ এটা আটকায়। Interview তে এই নিয়মটা উদাহরণ দিয়ে বলতে পারলেই বোঝা যায় তুমি group by সত্যিই বোঝো।

## [bn] COUNT এর তিন রূপ, আর conditional aggregation

COUNT এর তিনটা রূপ আছে। COUNT star মানে row গোনো, NULL থাকলেও গোনো। COUNT কলামের নাম মানে ওই কলামে NULL না থাকলে তবেই গোনো। COUNT DISTINCT কলাম মানে কয়টা আলাদা মান আছে গোনো। LEFT JOIN এর পরে এই পার্থক্যটাই 0 আর 1 এর পার্থক্য তৈরি করে, আগেই দেখেছি। এবার conditional aggregation, report বানানোর খুব কাজের কৌশল। ধরো প্রতি branch এ paid order কয়টা, pending কয়টা, cancelled কয়টা, এক row তেই দেখাতে চাও। তখন SUM এর ভিতরে CASE দাও। Status paid হলে 1, না হলে 0, তারপর যোগ করো। একইভাবে paid টাকার যোগ, pending টাকার যোগ আলাদা কলামে আসে। এতে একবার table পড়েই পুরো report হয়, বারবার query লাগে না। Pivot ধরনের report এ এটাই প্রধান অস্ত্র।

## [bn] Aggregate আর NULL, খালি set এর হিসাব

খালি set এর উপর aggregate চালালে কী হয়, এটা screening এর প্রিয় প্রশ্ন। COUNT দেবে 0। কিন্তু SUM দেবে NULL, 0 না। AVG ও NULL। MAX, MIN ও NULL। কারণ কোনো row ই নেই, যোগফল অজানা। Report এ শূন্য দেখাতে চাইলে COALESCE ব্যবহার করো, মানে NULL হলে 0 বসাও। COALESCE মানে প্রথম যেটা NULL না, সেটাই নাও। আরেকটা কথা, aggregate সাধারণত NULL মান উপেক্ষা করে। AVG বের করার সময় NULL row গোনায় ধরা হয় না। তাই গড় ভুল হতে পারে যদি NULL মানে আসলে শূন্য হয়। তখন আগে COALESCE দিয়ে NULL কে 0 বানিয়ে তারপর AVG করো। কোনটা ঠিক, সেটা ব্যবসার নিয়মের উপর নির্ভর করে, আর interview তে এই কথাটা বলতে পারা senior লক্ষণ।

## [bn] তারিখ দিয়ে group, মাস অনুযায়ী বিক্রি

মাস অনুযায়ী বিক্রির report সবাই চায়, আর এখানে ভুলও হয় সবচেয়ে বেশি। প্রথম নিয়ম, তারিখের filter এ অর্ধেক খোলা range ব্যবহার করো। মানে মাসের প্রথম দিন থেকে পরের মাসের প্রথম দিনের আগে পর্যন্ত। শেষ দিনের 23 টা 59 মিনিট এই হিসাব কোরো না, সময়ের ভগ্নাংশে row হারাবে। দ্বিতীয়, মাস বের করতে DATE TRUNC ব্যবহার করো, মানে তারিখটাকে মাসের শুরুতে নামিয়ে আনো, তারপর সেটা দিয়ে group করো। শুধু মাসের নম্বর দিয়ে group কোরো না, তাহলে 2025 সালের জানুয়ারি আর 2026 সালের জানুয়ারি এক হয়ে যাবে। তৃতীয়, timezone খেয়াল রাখো। Database এ সময় UTC তে থাকলে, ঢাকার তারিখ অনুযায়ী মাস বদলাতে পারে মাসের প্রথম রাতে। Report কোন timezone এ হবে, সেটা আগে ঠিক করো।

## [en] Interview line

I group by the truncated month, filter with a half open date range, and decide the reporting timezone before writing the query.

## [bn] Window function, senior দের আলাদা করার জিনিস

মানে, মাস বের করে group করি, তারিখের range অর্ধেক খোলা রাখি, timezone আগে ঠিক করি। এবার window function। GROUP BY অনেক row কে এক row বানিয়ে ফেলে। Window function row গুলোকে রেখে দেয়, পাশে হিসাবের একটা নতুন কলাম যোগ করে। যেমন প্রতিটা order এর পাশে ওই customer এর মোট order সংখ্যা, অথবা ওই branch এ এই order এর rank। PARTITION BY মানে কোন group এর ভিতরে হিসাব হবে। ORDER BY মানে group এর ভিতরে কোন ক্রমে সাজিয়ে হিসাব হবে। এই দুটো শব্দ বুঝলেই window function অর্ধেক শেখা হয়ে যায়। এবার তিন ভাই। ROW NUMBER প্রতিটা row কে আলাদা নম্বর দেয়, 1, 2, 3, সমান মান হলেও নম্বর আলাদা। RANK সমান মানকে একই rank দেয়, তারপর নম্বর লাফ দেয়, যেমন 1, 1, 3। DENSE RANK সমান মানকে একই rank দেয়, কিন্তু লাফ দেয় না, 1, 1, 2। দ্বিতীয় সর্বোচ্চ বেতন বের করতে LIMIT দিয়ে একটা row বাদ দেওয়া ভুল, কারণ সমান বেতন থাকলে হিসাব ভাঙে। DENSE RANK দিয়ে rank 2 খোঁজাই ঠিক পথ।

## [bn] প্রতি group এ সর্বশেষ row, running total, LAG আর LEAD

প্রতি customer এর সর্বশেষ order বের করা classic প্রশ্ন। উপায়, customer অনুযায়ী partition করে, তারিখ অনুযায়ী উল্টো সাজিয়ে ROW NUMBER দাও। তারপর বাইরের query তে যেখানে নম্বর 1, সেগুলো নাও। Window function এর ফলাফলের উপর সরাসরি WHERE দেওয়া যায় না, কারণ WHERE চলে window হিসাবের আগে। তাই ভিতরে হিসাব, বাইরে ছাঁকনি, এই ছাঁচটা মনে রাখো। সমান তারিখের দুটো order থাকলে কোনটা সর্বশেষ, সেটা ঠিক করতে id কেও সাজানোর মধ্যে রাখো, নাহলে প্রতিবার আলাদা ফল আসতে পারে। Running total মানে চলমান যোগফল। প্রতিদিনের বিক্রির পাশে মাসের শুরু থেকে আজ পর্যন্ত মোট। SUM এর সাথে window আর ORDER BY দিলেই হয়। Moving average মানে শেষ কয়েক দিনের গড়, সেটা frame দিয়ে হয়, মানে বর্তমান row আর আগের কয়টা row নিয়ে হিসাব। LAG মানে আগের row এর মান, LEAD মানে পরের row এর মান। মাসে মাসে বিক্রি কত বাড়লো বা কমলো, LAG দিয়ে আগের মাসের বিক্রি পাশে এনে বিয়োগ করলেই হয়। প্রথম row এর আগের কিছু নেই, তাই LAG সেখানে NULL দেবে, সেটা সামলাতে হবে।

## [en] Interview line

Window functions keep the rows and add neighbour information. I use row number for latest per group, rank for ties with gaps, and dense rank for ties without gaps.

## [bn] Subquery, EXISTS, আর CTE

মানে, window function row রেখে পাশে তথ্য যোগ করে। এবার subquery, মানে query এর ভিতরে query। Scalar subquery একটা মাত্র মান দেয়, যেমন গড় বেতনের চেয়ে বেশি বেতন কারা পায়। IN subquery তালিকা দেয়, যেমন যেসব customer order করেছে তাদের id এর তালিকা। EXISTS শুধু অস্তিত্ব দেখে, আগেই শিখেছি। কোনটা কখন। অস্তিত্বের প্রশ্নে EXISTS। তালিকার সাথে মেলাতে IN, কিন্তু NULL এর ফাঁদ মনে রেখে। একটা মান লাগলে scalar। CTE মানে WITH দিয়ে query এর শুরুতে নাম দেওয়া ছোট ছোট ধাপ বানানো। বড় query কে ধাপে ধাপে ভাগ করা যায়, প্রতিটা ধাপের নাম থাকে, পড়তে সহজ হয়, ভুল খুঁজতে সহজ হয়। Nested subquery এর বদলে CTE লিখলে interviewer বোঝে তুমি পরিষ্কার code লেখো। একটা সতর্কতা, Postgres এর পুরনো version এ CTE একটা বেড়া হিসেবে কাজ করতো, planner ভিতরে ঢুকতে পারতো না। এখনকার version এ সাধারণত CTE মূল query এর সাথে মিশে যায়। তাই CTE মানেই slow, এই কথা এখন আর সবসময় সত্য না।

## [bn] Recursive CTE, গাছের মতো data

কিছু data গাছের মতো। Employee এর manager, manager এর manager, এভাবে উপরে ওঠা। Category এর ভিতরে category। একটা পণ্য বানাতে কোন কোন অংশ লাগে। এগুলোর জন্য recursive CTE। দুটো অংশ থাকে। প্রথম অংশ শুরুটা, যেমন সবচেয়ে উপরের manager, অথবা নির্দিষ্ট employee। দ্বিতীয় অংশ ধাপে ধাপে পরের স্তর আনে, নিজেকেই আবার ডেকে। সাথে স্তরের নম্বর রাখো, যাতে গভীরতা বোঝা যায়। আর অবশ্যই থামার শর্ত রাখো। Data তে ভুল করে চক্র থাকলে, মানে A এর manager B, B এর manager আবার A, তাহলে query চলতেই থাকবে। গভীরতার সীমা বা যাওয়া পথ মনে রাখা, এই পাহারা দিতেই হয়। Interview তে recursive CTE এর সাথে cycle guard এর কথা বললে senior শোনায়।

## [bn] UNION, UNION ALL, INTERSECT, EXCEPT

Set operation মানে দুটো query এর ফলাফল মেলানো। UNION দুটো ফলাফল জোড়া দেয় আর duplicate সরিয়ে দেয়। Duplicate সরাতে sort বা hash করতে হয়, তাই সময় লাগে। UNION ALL duplicate রাখে, তাই দ্রুত। Duplicate থাকা অসম্ভব হলে বা duplicate চললে UNION ALL ব্যবহার করো। INTERSECT মানে দুটোতেই আছে এমন row। EXCEPT মানে প্রথমটায় আছে, দ্বিতীয়টায় নেই। দুটো query এর কলামের সংখ্যা আর ধরন মিলতে হবে। কলামের নাম আসে প্রথম query থেকে। Screening এ UNION বনাম UNION ALL প্রায়ই আসে, উত্তর এক লাইন, একটা duplicate সরায়, আরেকটা রাখে আর দ্রুত।

## [bn] NULL, তিন মানের যুক্তি

এবার NULL এর পুরো গল্প। NULL মানে অজানা, শূন্য না, খালি লেখা না, false ও না। NULL এর সাথে যেকোনো তুলনা করলে ফল হয় UNKNOWN, সত্যিও না মিথ্যাও না। WHERE শুধু সত্যি row রাখে, UNKNOWN row বাদ পড়ে। তাই status সমান paid না, এই শর্তে যাদের status NULL তারাও বাদ পড়বে, অনেকে এখানে অবাক হয়। NULL খুঁজতে IS NULL, NULL না খুঁজতে IS NOT NULL। NOT IN এর ফাঁদ এবার পুরোপুরি বোঝো। তালিকায় একটা NULL থাকলে, প্রতিটা তুলনাই হয় মিথ্যা নয়তো UNKNOWN, কখনো পুরোপুরি সত্যি হয় না। তাই NOT IN শূন্য row দেয়। সমাধান NOT EXISTS। UNIQUE কলামে অনেকগুলো NULL থাকতে পারে, কারণ NULL আর NULL সমান ধরা হয় না। এটা দিয়ে নরম delete করা record এর email আবার ব্যবহারের সুযোগ রাখা যায়, schema design এ আসবে। COALESCE দিয়ে NULL এর বদলে অন্য মান বসাও। NULLIF দিয়ে নির্দিষ্ট মানকে NULL বানাও, যেমন শূন্য দিয়ে ভাগ আটকাতে। এই নিয়মগুলো মুখে বলতে পারা চাই।

## [en] Interview line

NULL means unknown. Comparisons with NULL give unknown, so I use IS NULL, and I avoid NOT IN because one NULL makes it return nothing.

## [bn] CASE, SQL এর if else

মানে, NULL মানে অজানা, তুলনায় UNKNOWN আসে, তাই IS NULL ব্যবহার করি। CASE হলো SQL এর if else। শর্ত অনুযায়ী আলাদা মান দেওয়া। Report এ status কে মানুষের ভাষায় বদলাতে, টাকার পরিমাণ অনুযায়ী ভাগ করতে, conditional aggregation এ, সব জায়গায় CASE লাগে। শর্তগুলো উপর থেকে নিচে পরীক্ষা হয়, প্রথম যেটা সত্যি সেটাই নেওয়া হয়। কোনোটাই সত্যি না হলে ELSE এর মান, ELSE না থাকলে NULL। ORDER BY তেও CASE ব্যবহার হয়, যেমন pending আগে, তারপর paid, তারপর shipped, নিজের পছন্দের ক্রমে সাজাতে।


## [bn] Primary key, surrogate বনাম natural, UUID বনাম bigint

এবার key আর constraint, মানে database নিজেই শেষ পাহারাদার। Primary key প্রতিটা row কে আলাদা করে চেনে, NULL হতে পারে না, duplicate হতে পারে না। Surrogate key মানে ব্যবসার অর্থ নেই এমন বানানো নম্বর, যেমন id 1, 2, 3। Natural key মানে ব্যবসার নিজের পরিচয়, যেমন email, SKU, order number। ভালো অভ্যাস হলো, primary key হিসেবে surrogate bigint নাও, আর natural পরিচয়ের উপর UNIQUE constraint দাও। কারণ email বদলাতে পারে, আর primary key বদলালে সব foreign key তে ঝামেলা হয়। UUID বনাম bigint। Bigint ছোট, দ্রুত, index এ সাজানো থাকে, নতুন row শেষে যোগ হয়। UUID যেকোনো জায়গায় বানানো যায়, বাইরে দেখালে অনুমান করা যায় না কয়টা order আছে। কিন্তু UUID বড়, এলোমেলো হলে index ছড়িয়ে যায়, লেখা ধীর হয়। তাই ভিতরে bigint, বাইরে দরকার হলে আলাদা public id বা UUID। এই ভারসাম্যটা বলতে পারলেই উত্তর senior হয়।

## [bn] Foreign key আর ON DELETE

Foreign key মানে এক table এর কলাম অন্য table এর row কে নির্দেশ করে, আর database নিশ্চিত করে ওই row টা সত্যিই আছে। Order এর customer id এমন customer কে দেখাতে পারবে না যে নেই। এবার ON DELETE, মানে মূল row মুছলে কী হবে। CASCADE মানে সাথে সাথে জড়িত row গুলোও মুছে যাবে। Order মুছলে তার item মুছবে, এটা ঠিক, কারণ item order ছাড়া অর্থহীন। RESTRICT বা NO ACTION মানে জড়িত row থাকলে মুছতেই দেবে না। Customer মুছতে গেলে তার order ইতিহাস আটকাবে, এটাই চাই, কারণ টাকার ইতিহাস মুছতে নেই। SET NULL মানে সম্পর্ক ছিন্ন করে NULL বসিয়ে দাও। Employee মুছলে তার তৈরি করা record এর created by NULL হতে পারে। নিয়ম মনে রাখো, মালিকানার সম্পর্ক হলে CASCADE, ইতিহাস হলে RESTRICT। আর Postgres foreign key কলামে নিজে থেকে index বানায় না, তোমাকে বানাতে হয়। MySQL InnoDB নিজে বানায়। এই পার্থক্যটা screening এ আসে।

## [en] Interview line

I use a surrogate bigint primary key, put unique constraints on business keys, cascade only for owned children, and restrict deletes that would erase history.

## [bn] UNIQUE, CHECK, NOT NULL, DEFAULT, আর DELETE বনাম TRUNCATE

মানে, ভিতরে bigint, ব্যবসার পরিচয়ে UNIQUE, মালিকানায় CASCADE, ইতিহাসে RESTRICT। UNIQUE মানে duplicate মান চলবে না। CHECK মানে শর্ত মানতেই হবে, যেমন দাম শূন্যের কম হতে পারবে না, status শুধু নির্দিষ্ট কয়টা মানের একটা হবে। NOT NULL মানে মান দিতেই হবে। DEFAULT মানে মান না দিলে এটা বসবে, যেমন status এর default pending, created at এর default এখনকার সময়। Constraint কেন জরুরি। Application এ ভুল থাকতে পারে, দুটো request একই সময়ে আসতে পারে, কিন্তু database এর constraint কোনোভাবেই ভাঙা যায় না। তাই টাকা, stock, status এর নিয়ম database এও রাখো। এবার DELETE, TRUNCATE, DROP। DELETE row ধরে ধরে মোছে, WHERE দেওয়া যায়, transaction এর ভিতরে ফেরত আনা যায়, trigger চলে। TRUNCATE পুরো table একবারে খালি করে, খুব দ্রুত, WHERE নেই। DROP table টাকেই ফেলে দেয়, গঠনসহ। Production এ TRUNCATE আর DROP বলার আগে দুবার ভাবো।

## [bn] Index কীভাবে কাজ করে, B tree সহজ ভাষায়

এবার index আর slow query। Index মানে বইয়ের শেষের সূচিপত্র। সূচি থাকলে পুরো বই না পড়ে সরাসরি পৃষ্ঠায় যাওয়া যায়। B tree হলো সাজানো গাছের মতো গঠন। মাঝখান থেকে তুলনা করে করে ধাপে ধাপে নেমে যাওয়া যায়। 1000000 row থাকলেও মাত্র কয়েক ধাপে row পাওয়া যায়, একে বলে logarithmic খোঁজা। Index ছাড়া database কে পুরো table পড়তে হয়, যাকে বলে sequential scan। ছোট table এ সেটাই ঠিক, বড় table এ সেটাই বিপদ। কিন্তু index ফ্রি না। প্রতিটা index লেখার সময় বাড়তি কাজ তৈরি করে, insert, update, delete সব ধীর হয়, জায়গাও লাগে। তাই প্রতিটা কলামে index দেওয়া বোকামি। যেসব কলাম দিয়ে খোঁজা, join, সাজানো হয়, সেগুলোতেই index। Clustered index মানে table এর row গুলোই index এর ক্রমে সাজানো থাকে, MySQL InnoDB তে primary key এভাবেই থাকে। Postgres এ table হলো heap, মানে row এলোমেলো জমা থাকে, সব index আলাদা করে row এর ঠিকানা দেখায়। এই পার্থক্যের কারণে Postgres এ primary key বদলানো বা UUID এর আচরণ MySQL এর চেয়ে আলাদা লাগে।

## [bn] Composite index এর ক্রম, equality আগে, range পরে

Composite index মানে একাধিক কলাম মিলিয়ে একটা index। ক্রমটাই সব। নিয়ম হলো, সমান শর্তের কলাম আগে, range বা সাজানোর কলাম শেষে। ধরো query হলো branch id সমান, status সমান paid, আর created at একটা তারিখ থেকে, সাজানো created at উল্টো ক্রমে, প্রথম 20 টা। তাহলে index হবে branch id, তারপর status, তারপর created at। কারণ প্রথম দুটো সমান শর্তে জায়গাটা ছোট হয়ে যায়, তারপর তারিখের ক্রমে হাঁটলেই সাজানো ফল পাওয়া যায়, আলাদা sort লাগে না। Leftmost prefix নিয়ম মনে রাখো। Index যদি a আর b দিয়ে হয়, শুধু b দিয়ে খুঁজলে index প্রায় কাজে আসে না। ফোন বইয়ে পদবি দিয়ে সাজানো থাকলে শুধু নাম দিয়ে খোঁজা যায় না, একই ব্যাপার। Interview তে index এর ক্রম যুক্তি দিয়ে বলতে পারাটাই আসল পরীক্ষা।

## [en] Interview line

For a composite index I put equality columns first and the range or ordering column last, so the database can seek and then read in order without sorting.

## [bn] Covering, partial, expression index আর GIN

মানে, সমান শর্ত আগে, range শেষে, তাহলে খোঁজাও হয়, সাজানোও পাওয়া যায়। Covering index মানে query এর দরকারি সব কলাম index এর ভিতরেই আছে, table এ যেতেই হয় না। একে index only scan বলে। INCLUDE দিয়ে বাড়তি কলাম index এ রাখা যায়, যেমন total, যেটা দিয়ে খোঁজা হয় না কিন্তু দেখানো হয়। Partial index মানে শুধু কিছু row এর জন্য index, যেমন শুধু pending order গুলোর জন্য। Table বড়, কিন্তু pending অল্প, index ছোট আর দ্রুত থাকে। Expression index মানে কলামের উপর হিসাব করে index, যেমন email কে ছোট হাতের অক্ষরে বদলে index, যাতে বড় ছোট অক্ষর না মেনে খোঁজা যায়। GIN index লাগে JSONB এর ভিতরে খুঁজতে, array তে খুঁজতে, full text search এ। কোন index কখন, এটা জানা senior লক্ষণ, কিন্তু প্রতিটা query তে সব index চাপিয়ে দেওয়া senior কাজ না।

## [bn] Index কখন ব্যবহার হয় না

Index থাকলেও database মাঝে মাঝে ব্যবহার করে না, আর তার কারণ থাকে। এক, কলামের উপর function দিলে, যেমন তারিখ থেকে বছর বের করে শর্ত দিলে, সাধারণ index কাজ করে না। তার বদলে তারিখের range দিয়ে শর্ত লেখো, একে বলে sargable লেখা, মানে index ব্যবহারের যোগ্য করে লেখা। দুই, মানের ধরন না মিললে, যেমন সংখ্যার কলামে লেখা দিয়ে খুঁজলে। তিন, শর্তে table এর বড় অংশই ফিরে আসলে, পুরো table পড়াই সস্তা পড়ে, planner ঠিকই করে। চার, OR দিয়ে অনেক শর্ত, বা শুরুর অংশ ছাড়া LIKE খোঁজা, যেমন মাঝখানে শব্দ খোঁজা। পাঁচ, পরিসংখ্যান পুরনো হলে planner ভুল আন্দাজ করে। তখন ANALYZE চালিয়ে পরিসংখ্যান হালনাগাদ করতে হয়। মনে রাখো, index ব্যবহার না হওয়া মানেই ভুল না। Planner খরচ হিসাব করে সিদ্ধান্ত নেয়। তোমার কাজ query টা এমনভাবে লেখা যাতে ভালো রাস্তাটা সস্তা হয়।

## [bn] EXPLAIN দিয়ে slow query ঠিক করার পদ্ধতি

Slow query ঠিক করার পদ্ধতি মুখে বলতে পারা চাই, ধাপে ধাপে। প্রথমে সমস্যাটা আবার তৈরি করো, কোন query, কত সময়, কত row। দ্বিতীয়, EXPLAIN ANALYZE চালাও, মানে পরিকল্পনা দেখো আর আসল সময়ও মাপো। তৃতীয়, সবচেয়ে ব্যয়বহুল অংশটা খোঁজো। বড় table এ sequential scan, অনেক row নিয়ে sort, ভুল আন্দাজ, যেখানে planner ভেবেছিল 10 row আসবে কিন্তু এসেছে 100000 row। চতুর্থ, একটা মাত্র বদল করো। Index যোগ করা, query আবার লেখা, অপ্রয়োজনীয় কলাম বাদ দেওয়া, যেকোনো একটা। পঞ্চম, আবার মাপো। আগের সময় আর পরের সময় পাশাপাশি রাখো। আন্দাজে index ছুড়ে দেওয়া পদ্ধতি না। আরেকটা কথা, SELECT star দিয়ে সব কলাম টানা বন্ধ করো। দরকারি কলাম নাও, network ও বাঁচে, covering index ও কাজ করে। Pagination ছাড়া বড় তালিকা টানাও slow হওয়ার বড় কারণ।

## [en] Interview line

I reproduce the slow query, read the explain analyze plan, find the most expensive node, change one thing, and measure again.

## [bn] N plus 1 query, ORM এর নীরব ঘাতক

মানে, আগে আবার তৈরি করি, plan দেখি, সবচেয়ে দামি অংশ খুঁজি, একটা বদল করি, আবার মাপি। N plus 1 মানে প্রথমে 1 টা query তে 200 টা order আনলে, তারপর প্রতিটা order এর customer এর নাম আনতে আরও 200 টা query। মোট 201 টা query, প্রতিটা ছোট, কিন্তু মিলিয়ে পৃষ্ঠা ধীর। ORM ব্যবহার করলে এটা চুপচাপ হয়, code দেখতে সুন্দর লাগে। সমাধান eager loading, মানে সম্পর্কিত data একসাথে টেনে আনা, Laravel এ with, অন্য জায়গায় include বা join। তখন 2 টা query তেই কাজ শেষ। ধরার উপায়, query log দেখা, development এ lazy loading বন্ধ করে দেওয়া যাতে ভুলটা সাথে সাথে ধরা পড়ে। Interview তে N plus 1 এর উদাহরণ সংখ্যা দিয়ে বলো, 200 order, 201 query, ঠিক করলে 2 query। সংখ্যা বললে উত্তর জীবন্ত হয়।

## [bn] Transaction আর ACID

এবার transaction। Transaction মানে কয়েকটা কাজ একটা একক হিসেবে, হয় সব হবে, নয়তো একটাও না। ACID এর চারটা অক্ষর উদাহরণ দিয়ে শেখো। Atomicity মানে সব বা কিছুই না। টাকা পাঠালে এক account থেকে কাটা আর আরেকটায় যোগ, দুটোই হবে বা একটাও না, মাঝপথে server বন্ধ হলেও। Consistency মানে নিয়ম ভাঙা অবস্থায় database যাবে না, constraint গুলো সবসময় সত্য থাকবে। Isolation মানে একই সময়ে চলা transaction গুলো একে অপরের অর্ধেক কাজ দেখবে না, ফলাফল এমন হবে যেন একটার পর একটা চলেছে, অন্তত চেষ্টা সেদিকেই। Durability মানে commit হয়ে গেলে data টিকে থাকবে, বিদ্যুৎ গেলেও। Commit মানে চূড়ান্ত করা, rollback মানে সব ফিরিয়ে নেওয়া। টাকার কাজে transaction ছাড়া চলা মানে জুয়া খেলা।

## [bn] Isolation level আর anomaly

Isolation এর স্তর আছে, যত উপরে যাবে তত নিরাপদ, তত ধীর আর তত বেশি আটকানোর সম্ভাবনা। Read Committed মানে শুধু commit হওয়া data পড়বে, Postgres এর default এটা। Repeatable Read মানে transaction এর ভিতরে একই row বারবার পড়লে একই মান পাবে, MySQL InnoDB এর default এটা। Serializable মানে সবচেয়ে কড়া, ফলাফল এমন হবে যেন একটার পর একটা চলেছে, কিন্তু ব্যর্থ হয়ে আবার চেষ্টা করতে হতে পারে। Anomaly মানে অদ্ভুত ভুল ফল। Dirty read মানে commit না হওয়া data পড়ে ফেলা। Non repeatable read মানে একই row দুবার পড়ে দুই রকম মান। Phantom মানে শর্ত দিয়ে খুঁজে দ্বিতীয়বার নতুন row দেখা। Lost update মানে দুজন একই মান পড়ে দুজনেই লিখলো, একজনের লেখা হারিয়ে গেল। MVCC মানে database পুরনো version রেখে দেয়, তাই পড়ুয়ারা লেখককে আটকায় না, লেখকরাও পড়ুয়াদের আটকায় না। এই এক লাইন MVCC এর জন্য যথেষ্ট।

## [en] Interview line

Postgres defaults to read committed, MySQL InnoDB defaults to repeatable read, and I raise isolation only where the business rule needs it, with retries.

## [bn] Oversell আটকানো, stock নিরাপদে কমানো

মানে, default স্তর দুই database এ আলাদা, দরকার হলেই স্তর বাড়াই, retry সহ। এবার oversell, মানে stock আছে 1 টা, দুজন একই সময়ে কিনলো, দুজনেই পেয়ে গেল। এটা interview এর সবচেয়ে বাস্তব প্রশ্ন। ভুল উপায় হলো আগে stock পড়া, তারপর হিসাব করে লেখা। দুজনেই 1 পড়বে, দুজনেই 0 লিখবে, বিক্রি হবে 2 টা। ঠিক উপায় এক, atomic update। একটা মাত্র update এ বলো, stock থেকে 2 কমাও, শর্ত হলো stock অন্তত 2 থাকতে হবে। তারপর দেখো কয়টা row বদলালো। 1 টা বদলালে বিক্রি হয়েছে, 0 টা বদলালে stock নেই। এই affected rows যাচাই করাটাই আসল। ঠিক উপায় দুই, row lock করে পড়া, FOR UPDATE দিয়ে, তারপর হিসাব করে লেখা, সব এক transaction এ। ঠিক উপায় তিন, optimistic locking, version নম্বর দিয়ে, একটু পরেই আসছে। সাথে CHECK constraint রাখো, stock কখনো শূন্যের নিচে যাবে না। Database নিজেই শেষ পাহারা দেবে।

## [bn] Optimistic বনাম pessimistic locking

Pessimistic locking মানে আগে তালা লাগাও, তারপর কাজ করো। FOR UPDATE দিয়ে row আটকে রাখো, অন্যরা অপেক্ষা করবে। সংঘর্ষ বেশি হলে, টাকার কাজে, এটা ভালো। কিন্তু তালা বেশিক্ষণ ধরে রাখলে সবাই আটকে যায়। Optimistic locking মানে তালা না লাগিয়ে version নম্বর রাখা। পড়ার সময় version দেখলে, লেখার সময় শর্ত দিলে version একই থাকতে হবে, আর version এক বাড়িয়ে দিলে। মাঝখানে কেউ বদলে থাকলে তোমার update কোনো row বদলাবে না, তখন আবার পড়ে আবার চেষ্টা করো। সংঘর্ষ কম হলে এটা দ্রুত আর হালকা। যেমন profile সম্পাদনা। নিয়ম সহজ, সংঘর্ষ ঘন হলে pessimistic, সংঘর্ষ বিরল হলে optimistic। SKIP LOCKED আরেকটা কাজের জিনিস। Queue এর মতো কাজে, যেখানে অনেক worker একই তালিকা থেকে কাজ নেয়, আটকে থাকা row বাদ দিয়ে পরেরটা নেওয়া যায়, কেউ অপেক্ষা করে না।

## [bn] Deadlock, কেন হয়, কীভাবে সামলাবে

Deadlock মানে দুটো transaction একে অপরের তালার জন্য অপেক্ষা করছে, কেউই এগোতে পারছে না। একজন প্রথমে order আটকালো, তারপর product চায়। আরেকজন প্রথমে product আটকালো, তারপর order চায়। বৃত্ত তৈরি হলো। Database এটা ধরে ফেলে একটাকে বাতিল করে দেয়। সামলানোর উপায় তিনটা। এক, সব জায়গায় একই ক্রমে তালা লাগাও, যেমন সবসময় আগে product id ছোট থেকে বড় ক্রমে। দুই, transaction ছোট রাখো, তালা ধরে বাইরের API ডেকো না, মানুষের উত্তরের অপেক্ষা কোরো না। তিন, deadlock হলে পুরো transaction আবার চেষ্টা করো, অল্প অপেক্ষা করে। Deadlock মানেই design ভুল না, মাঝে মাঝে হতেই পারে, retry না থাকাটাই ভুল। Interview তে এই তিনটা বললেই যথেষ্ট।

## [bn] Idempotency, নিরাপদ retry

Idempotency মানে একই কাজ বারবার করলেও ফল একবার করার মতোই। Payment এর ক্ষেত্রে এটা জীবন বাঁচায়। Network আটকে গেল, client আবার পাঠালো, টাকা যেন দুবার না কাটে। উপায় হলো idempotency key, মানে client প্রতিটা চেষ্টার জন্য একটা আলাদা পরিচয় পাঠায়, database এ সেটার উপর UNIQUE constraint থাকে। দ্বিতীয়বার একই key এলে নতুন payment তৈরি না করে আগের ফলাফলটাই ফেরত দাও। Order তৈরিতেও একই কৌশল। Queue job এর ক্ষেত্রেও একই চিন্তা, job দুবার চলতে পারে ধরে নিয়ে design করো। মনে রাখো, retry থাকবেই, তাই কাজটা retry নিরাপদ বানানোই senior কাজ।

## [en] Interview line

I make payments idempotent with a unique idempotency key, so a retry returns the first result instead of charging twice.

## [bn] Normalization, 1NF, 2NF, 3NF সহজ ভাষায়

মানে, একই key আবার এলে আগের ফল ফেরত দিই, টাকা দুবার কাটে না। Normalization মানে data এমনভাবে সাজানো যাতে একই তথ্য বারবার না থাকে, আর বদলাতে গেলে এক জায়গায় বদলালেই হয়। 1NF মানে প্রতিটা ঘরে একটাই মান। এক ঘরে কমা দিয়ে অনেকগুলো id রাখা যাবে না, আলাদা table লাগবে। 2NF মানে পুরো key এর উপর নির্ভর করা। Order item এর দাম order id আর product id দুটোর উপরই নির্ভর করে, শুধু একটার উপর না। 3NF মানে key ছাড়া অন্য কলামের উপর নির্ভর না করা। Customer এর শহর orders table এ রাখলে, customer শহর বদলালে পুরনো order গুলো ভুল দেখাবে। শহর থাকবে customers table এ, order শুধু customer id রাখবে। তবে একটা ব্যতিক্রম আছে। Invoice এ কেনার সময়ের দাম আর ঠিকানা snapshot হিসেবে রাখতে হয়, কারণ পরে দাম বদলালেও পুরনো invoice বদলাবে না। এটা ভুল না, এটা ইচ্ছে করে রাখা ইতিহাস।

## [bn] Denormalization কখন ইচ্ছে করে করবে

Denormalization মানে ইচ্ছে করে কিছু তথ্য দুই জায়গায় রাখা, পড়া দ্রুত করার জন্য। যেমন order এর মোট টাকা orders table এ রেখে দেওয়া, প্রতিবার item যোগ না করে। অথবা dashboard এর জন্য প্রতিদিনের বিক্রির সারাংশ আলাদা table এ রাখা। শর্ত হলো, কে এই বাড়তি তথ্য হালনাগাদ রাখবে সেটা পরিষ্কার থাকতে হবে, একই transaction এ, অথবা নির্ভরযোগ্য পেছনের কাজে। আর আসল তথ্য কোথায়, সেটা জানা থাকতে হবে, যাতে মিলিয়ে দেখা যায়। আগে normalize করে সঠিক করো, তারপর মেপে দেখে দরকার হলে denormalize করো। আন্দাজে আগে থেকে denormalize করা মানে ভবিষ্যতে অমিলের bug ডেকে আনা।

## [bn] Pagination, OFFSET বনাম keyset

Pagination মানে বড় তালিকা পৃষ্ঠা ধরে ধরে দেওয়া। OFFSET পদ্ধতিতে বলো প্রথম 10000 টা বাদ দিয়ে পরের 20 টা দাও। সমস্যা দুটো। এক, database কে ওই 10000 টা পড়ে ফেলে দিতে হয়, পৃষ্ঠা যত গভীর, তত ধীর। দুই, মাঝখানে নতুন row ঢুকলে তালিকা সরে যায়, একই row দুবার দেখা যায় বা একটা হারিয়ে যায়। Keyset বা cursor pagination এ বলো, শেষ দেখা row এর পর থেকে দাও। শেষ row এর created at আর id মনে রাখো, শর্ত দাও এর পরের গুলো, সাজানো একই ক্রমে। Index থাকলে যেকোনো গভীরতায় একই গতি। অসুবিধা হলো সরাসরি 50 নম্বর পৃষ্ঠায় লাফ দেওয়া যায় না। তাই admin panel এ যেখানে পৃষ্ঠা নম্বর লাগে সেখানে OFFSET চলতে পারে, কিন্তু feed বা বড় তালিকায় keyset। আর ORDER BY তে সবসময় অনন্য tiebreaker রাখো, যেমন id, নাহলে একই সময়ের row গুলোর ক্রম প্রতিবার বদলাতে পারে।

## [en] Interview line

Offset pagination gets slower with depth and drifts when rows are inserted. Keyset pagination seeks from the last seen row and stays stable.

## [bn] ERP report এক, branch আর মাসের ছক, শূন্য সহ

মানে, OFFSET গভীরে ধীর আর সরে যায়, keyset স্থির থাকে। এবার ERP report দিয়ে সব জোড়া লাগাই। প্রথম report, প্রতি branch এ প্রতি মাসে বিক্রি, বিক্রি না থাকা মাসেও শূন্য দেখাতে হবে। কৌশলটা হলো, প্রথমে CROSS JOIN দিয়ে branch আর মাসের পুরো ছক বানাও। তারপর আসল বিক্রির হিসাবের সাথে LEFT JOIN করো। মিল না পেলে COALESCE দিয়ে শূন্য বসাও। ছক না বানালে খালি মাস report থেকে হারিয়ে যাবে, আর graph এ ফাঁক দেখাবে। এই ছক বানানোর চিন্তাটাই senior report লেখার লক্ষণ।

## [bn] ERP report দুই, ledger থেকে stock, তিন, বকেয়া আর ageing

দ্বিতীয় report, প্রতি branch এ প্রতি product এর বর্তমান stock। Stock যদি movements ledger এ থাকে, মানে প্রতিটা ঢোকা আর বের হওয়ার আলাদা row, তাহলে বর্তমান stock হলো সব delta র যোগফল, branch আর product অনুযায়ী group করে। Ledger থাকলে ইতিহাসও পাওয়া যায়, কোন দিন কত ছিল তাও বলা যায়। তৃতীয় report, বকেয়া। Invoice এর মোট থেকে তার বিপরীতে দেওয়া payment এর যোগ বিয়োগ করলেই বকেয়া। যেখানে বকেয়া শূন্যের বেশি, সেগুলোই due। Ageing মানে বকেয়া কতদিনের পুরনো, 30 দিনের ভিতরে, 31 থেকে 60, 61 থেকে 90, তার বেশি। CASE দিয়ে এই ভাগগুলো বানাও। Payment সরাসরি invoice এ না রেখে আলাদা allocation table এ রাখলে একটা payment অনেক invoice এ ভাগ করা যায়, এই নকশা schema design এ বিস্তারিত আসবে।

## [bn] ERP report চার, প্রতি branch এ সেরা 3 product

চতুর্থ report, প্রতি branch এ সবচেয়ে বেশি বিক্রি হওয়া 3 টা product। প্রথমে branch আর product অনুযায়ী মোট বিক্রি বের করো। তারপর branch অনুযায়ী partition করে বিক্রির ক্রমে ROW NUMBER দাও। বাইরের query তে নম্বর 3 বা তার কম নাও। এটা top N per group ছাঁচ, window function এর সবচেয়ে কাজের ব্যবহার। সমান বিক্রি হলে কে আগে আসবে সেটা ঠিক করতে product id কে tiebreaker রাখো।

## [bn] Drill গুলো মুখে মুখে

এবার drill এর সারাংশ শোনো, পরে নিজে লিখবে, প্রতিটা 3 মিনিটের ভিতরে। এক, যেসব customer কখনো order করেনি, anti join। দুই, manager এর চেয়ে বেশি বেতন পাওয়া employee, self join। তিন, দ্বিতীয় সর্বোচ্চ আলাদা বেতন, dense rank, তারপর প্রতি department এ N তম। চার, duplicate email খোঁজা, group by করে count 1 এর বেশি। পাঁচ, 2026 সালে 100000 টাকার বেশি paid revenue ওয়ালা branch, নামসহ, বড় থেকে ছোট। ছয়, প্রতি customer এর সর্বশেষ order, row number। সাত, প্রতিদিনের paid বিক্রির running total। আট, সব product এর মোট বিক্রির পরিমাণ, কখনো বিক্রি না হওয়াটা 0 সহ, left join আর count এর ফাঁদ মনে রেখে। নয়, মাসে মাসে revenue বদল, LAG দিয়ে। দশ, product 7 এর 2 টা নিরাপদে বিক্রি, atomic update আর affected rows যাচাই। এগারো, NOT IN কেন শূন্য row দেয় আর ঠিক করা। বারো, branch, status, তারিখের query এর জন্য index এর ক্রম যুক্তি দিয়ে বলা। এই 12 টা দুই আলাদা দিনে, সময় ধরে, না দেখে লিখতে পারলেই SQL এর হাত তৈরি।

## [bn] Rapid fire trap, এক লাইনে উত্তর

এবার rapid fire। NULL এর সাথে সমান চিহ্ন দিলে সবসময় 0 row, IS NULL লাগবে। খালি set এ SUM দিলে NULL, COUNT দিলে 0। WHERE এ alias চলে না, ORDER BY তে চলে। LEFT JOIN এর পরে ডান কলামে WHERE দিলে INNER হয়ে যায়। UNION duplicate সরায়, UNION ALL রাখে আর দ্রুত। সমান মান থাকলে LIMIT দিয়ে দ্বিতীয় সর্বোচ্চ ভুল হয়। a আর b এর index শুধু b দিয়ে প্রায় কাজ করে না। Postgres foreign key তে নিজে index বানায় না, MySQL InnoDB বানায়। Postgres এর default isolation read committed, MySQL এর repeatable read। DELETE row ধরে মোছে, TRUNCATE পুরো table খালি করে। COUNT কলাম NULL বাদ দেয়, COUNT star row গোনে। Index ওয়ালা কলামে function দিলে index অকেজো, range দিয়ে লেখো। GROUP BY ছাড়া HAVING মানে পুরো table এক group। DISTINCT এর সাথে SELECT এ নেই এমন কলামে ORDER BY Postgres মানবে না। টাকার কলাম NUMERIC বা DECIMAL, কখনো float না।

## [bn] Data type বাছাই, আকারের হিসাব

Type বাছাইও নকশা। Id এর জন্য bigint, কারণ int এর সীমা 200 কোটির কাছাকাছি, বড় system এ পেরিয়ে যেতে পারে, তখন বদলানো যন্ত্রণা। টাকার জন্য numeric, দশমিকের পর 2 ঘর। সত্য মিথ্যার জন্য boolean, 0 আর 1 দিয়ে নয়, যাতে অর্থ পরিষ্কার থাকে। Status এর জন্য text সাথে CHECK, অথবা enum, তবে enum এ নতুন মান যোগ করা migration লাগে, CHECK বদলানো সহজ। লেখার জন্য text, অকারণে ছোট সীমা বেঁধে দিও না, পরে বড় নাম ঢুকবে না। সময়ের জন্য timezone সহ timestamp, শুধু তারিখের জন্য date। JSONB শুধু নমনীয় বাড়তি তথ্যের জন্য। Type ছোট রাখলে index ছোট থাকে, পড়া দ্রুত হয়, কিন্তু সীমা পেরোনোর ঝুঁকি ভেবে বাছো।

## [bn] Planner কীভাবে join এর পদ্ধতি বাছে

Database join করার তিনটা মূল পদ্ধতি জানে। Nested loop মানে বাম দিকের প্রতিটা row এর জন্য ডান দিকে খোঁজা, ছোট তালিকা আর index থাকলে দ্রুত। Hash join মানে এক দিকের hash ছক বানিয়ে অন্য দিক মেলানো, বড় তালিকায় ভালো, কিন্তু memory লাগে। Merge join মানে দুই দিক সাজানো থাকলে একসাথে হেঁটে মেলানো। Planner row সংখ্যার আন্দাজ থেকে পদ্ধতি বাছে। আন্দাজ ভুল হলে পদ্ধতিও ভুল হয়, query ধীর হয়। তাই EXPLAIN এ estimated আর actual row এর ফারাক দেখা এত জরুরি। ফারাক বড় হলে পরিসংখ্যান পুরনো, ANALYZE চালাও, অথবা শর্ত এমন যে planner বুঝতে পারছে না।

## [en] Interview line

The planner chooses nested loop, hash, or merge join from row estimates, so when estimates are wrong I fix statistics before forcing anything.

## [bn] Transaction এর ভিতরের ছোট ধাপ, savepoint

মানে, planner আন্দাজ থেকে পদ্ধতি বাছে, আন্দাজ ভুল হলে আগে পরিসংখ্যান ঠিক করি। বড় transaction এর ভিতরে savepoint দিয়ে ছোট ধাপ রাখা যায়। একটা অংশ ব্যর্থ হলে পুরো transaction না ফেলে শুধু ওই অংশে ফিরে যাওয়া যায়। ORM অনেক সময় ভিতরে ভিতরে savepoint ব্যবহার করে nested transaction সামলায়। তবে savepoint বেশি ব্যবহার করলে জটিলতা বাড়ে। মূল নিয়ম একই থাকে, transaction ছোট রাখো, বাইরের API ডাক transaction এর ভিতরে রেখো না, কারণ তালা ধরে অপেক্ষা মানে সবাই আটকে থাকা।

## [bn] Generated column আর expression এর সতর্কতা

Generated column মানে অন্য কলাম থেকে হিসাব করে database নিজেই মান বসিয়ে রাখে, যেমন মোট টাকা সমান পরিমাণ গুণ দাম। সুবিধা হলো হিসাব কখনো অমিল হয় না, আর তার উপর index ও দেওয়া যায়। কিন্তু হিসাবটা স্থির হতে হবে, আজকের তারিখের মতো বদলে যাওয়া জিনিস চলবে না। Expression index এর ক্ষেত্রেও একই, হিসাবটা একই input এ একই ফল দিতে হবে। এই সুবিধা ব্যবহারের আগে ভাবো, হিসাবটা সত্যিই সবসময় একই নিয়মে হবে কিনা। ব্যবসার নিয়ম বদলালে পুরনো data র অর্থও বদলে যেতে পারে।

## [bn] ধীর query র সাধারণ কারণের তালিকা

মুখে বলার মতো তালিকা রাখো। Index নেই বা ভুল ক্রমে আছে। কলামে function দিয়ে index অকেজো করা। অপ্রয়োজনীয় কলাম আর row টানা, pagination ছাড়া। N plus 1 query। বড় table এ sort, index দিয়ে সাজানো পাওয়া যাচ্ছে না। পরিসংখ্যান পুরনো, planner ভুল পথে। তালার জন্য অপেক্ষা, অন্য transaction আটকে রেখেছে। Connection pool শেষ, query database এ পৌঁছাতেই অপেক্ষা করছে। এই তালিকা ধরে এগোলে slow query র তদন্ত কখনো এলোমেলো হবে না। প্রতিটা কারণের প্রমাণ EXPLAIN, log, বা মাপ থেকে আসবে, আন্দাজ থেকে নয়।


## [bn] Hostile follow up শুরু, চাপের মধ্যে উত্তর

এবার আসল পরীক্ষা। Interviewer চাপ দেবে, ফাঁদ পাতবে, তোমার উত্তরকে উল্টে ধরবে। আমি প্রশ্নটা English এ বলবো, তারপর তুমি English এ যা বলবে সেটা বলবো, তারপর বাংলায় বুঝিয়ে দেবো কেন এই উত্তরটাই টেকে।

## [en] Interviewer asks. Your report total doubled after a join. You added DISTINCT and it looked fixed. Ship it?

## [en] You say. No. DISTINCT hid the bug. The join multiplied parent rows, so I will pre aggregate the child side or use EXISTS, then verify the total against the source table.

## [bn] কেন এই উত্তর

কারণ DISTINCT দিয়ে ঢাকা মানে bug টা রয়ে গেল, অন্য report এ আবার ফিরবে। Interviewer দেখতে চায় তুমি মূল কারণ খোঁজো কিনা। Source table এর সাথে মিলিয়ে যাচাই করার কথা বললে প্রমাণ হয় তুমি সংখ্যা বিশ্বাস করো না, যাচাই করো।

## [en] Interviewer asks. Stock is one unit. Two users click buy at the same second. Your code reads stock, checks it, then updates. What happens?

## [en] You say. Both can pass the check and we oversell. I will use one atomic update with a stock condition, check affected rows, and keep a check constraint so stock never goes below zero.

## [bn] কেন এই উত্তর

পড়ে তারপর লেখা মানেই race condition। Atomic update এ শর্ত আর বদল একসাথে হয়, database নিজে একজনকে জেতায়। Affected rows যাচাই না করলে তুমি জানবেই না বিক্রি হলো কিনা। Check constraint শেষ পাহারা।

## [en] Interviewer asks. Why not just put an index on every column and make everything fast?

## [en] You say. Every index taxes inserts, updates, and deletes, and uses space. I index for real access patterns, equality first and range last, then prove it with explain analyze.

## [bn] কেন এই উত্তর

Index ফ্রি না, লেখার গতি কমে। Access pattern অনুযায়ী index দেওয়া আর প্রমাণ দিয়ে দেখানো, এটাই senior উত্তর। সব কলামে index দেওয়া মুখস্থ উত্তরের লক্ষণ।

## [en] Interviewer asks. This query is slow in production right now. What do you do in the first five minutes?

## [en] You say. I reproduce it, run explain analyze, find the most expensive node, and check rows estimated versus actual. Then I change one thing and measure again. No guessing.

## [bn] কেন এই উত্তর

চাপের মধ্যে পদ্ধতি আছে কিনা সেটাই পরীক্ষা। একটা বদল করে আবার মাপা মানে তুমি জানো কোন বদলে কাজ হলো। আন্দাজে index ছোড়া মানে অন্ধকারে ঢিল।

## [en] Interviewer asks. Customers who never ordered. You wrote NOT IN. It returned zero rows. Defend it.

## [en] You say. I cannot defend it. One NULL in the subquery makes NOT IN return nothing. I will rewrite it with NOT EXISTS.

## [bn] কেন এই উত্তর

ভুল স্বীকার করে কারণটা বলা দুর্বলতা না, শক্তি। NULL এর তিন মানের যুক্তি জানলে এই ফাঁদ আর কখনো ধরবে না। Interviewer ভুল ধরার পর তোমার প্রতিক্রিয়া দেখে।

## [en] Interviewer asks. Offset pagination works on page one. Why change it for page five hundred?

## [en] You say. Offset reads and discards everything before the page, so depth gets slower, and inserts make rows repeat or disappear. Keyset seeks from the last seen row and stays stable.

## [bn] কেন এই উত্তর

Page 1 এ সবই দ্রুত লাগে। গভীর page আর মাঝখানে নতুন row, এই দুটো সমস্যার নাম বলতে পারলেই বোঝা যায় তুমি বড় data নিয়ে কাজ করেছো।

## [en] Interviewer asks. Deadlocks keep happening on orders. Is your design broken?

## [en] You say. Not necessarily. I will check lock ordering, keep transactions short, lock rows in a consistent order, and retry the whole transaction with a small backoff.

## [bn] কেন এই উত্তর

Deadlock মাঝে মাঝে হতেই পারে। একই ক্রমে তালা, ছোট transaction, আর retry, এই তিনটে থাকলে design ঠিক আছে। Retry না থাকাটাই আসল ভুল।

## [en] Interviewer asks. Money in a float column. It has worked for two years. Why touch it?

## [en] You say. Float cannot represent decimal money exactly, so small errors accumulate and totals stop matching. I will move it to numeric and reconcile the old data.

## [bn] কেন এই উত্তর

দুই বছর চলেছে মানেই ঠিক আছে এমন না। টাকার হিসাবে ছোট ভুল জমতে জমতে audit এ ধরা পড়ে। Numeric এ যাওয়া আর পুরনো data মেলানো, দুটোই বলতে হবে।

## [bn] শেষ কথা, recap আর অনুশীলন

শেষে পুরো ছবিটা আবার দেখো। Query চলে FROM থেকে LIMIT পর্যন্ত, লেখার ক্রমে না। Join এর type ঠিক করে মিল না পাওয়া row এর ভাগ্য। এক থেকে অনেক join row বাড়ায়, aggregate এর আগে সেটা ভাবো। Group by হিসাব করে, window function row রেখে পাশে হিসাব দেয়। NULL মানে অজানা, NOT IN এর ফাঁদ মনে রাখো। Constraint database এর পাহারা, index খোঁজার সূচি কিন্তু লেখায় খরচ নেয়। Transaction সব বা কিছুই না, oversell আটকাতে atomic update। Pagination এ keyset স্থির। অনুশীলন হিসেবে 12 টা drill সময় ধরে দুই দিনে লেখো। Rapid fire এর 15 টা এক লাইনে বলতে শেখো। আর hostile প্রশ্নগুলোর উত্তর জোরে জোরে মুখে বলো, যাতে চাপের মধ্যেও মুখ থেকে বের হয়। এগুলো পারলেই SQL interview তে তুমি শুধু উত্তর দেবে না, যুক্তি দিয়ে দাঁড়াবে।
