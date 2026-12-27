# Schema Design শুনে শেখা, শূন্য থেকে senior interview পর্যন্ত

## [bn] প্রথমে পুরো রাস্তাটা দেখে নাও

বসো, চা নাও। Schema design মানে database এর table গুলো এমনভাবে সাজানো যাতে আজকের কাজ চলে, কালকের বদলেও ভেঙে না পড়ে, আর ভুল data ঢুকতেই না পারে। আজ প্রথমে শিখবো schema ritual, মানে প্রতিবার একই ক্রমে ভাবার অভ্যাস। তারপর RBAC, মানে user, role, permission। তারপর inventory, stock ledger দিয়ে রাখা নাকি শুধু সংখ্যা। তারপর order, invoice, payment, টাকার পুরো প্রবাহ। তারপর double entry accounting। তারপর HR, attendance, payroll। তারপর approval workflow, audit log, soft delete। তারপর multi tenancy, মানে একই system এ অনেক কোম্পানি। তারপর বড় table এ নিরাপদ migration, JSONB বনাম column, partitioning। শেষে drill, rapid fire trap, আর hostile follow up। একটা কথা মাথায় গেঁথে নাও। Interview তে নীরবে 15 টা table আঁকলে নম্বর কম। মুখে যুক্তি বলতে বলতে এগোলে নম্বর বেশি। কারণ interviewer তোমার চিন্তাটা শুনতে চায়, শুধু ছবিটা না।

## [bn] একটাই মূল ধারণা

Schema design এর মূল ধারণা একটাই। Table আঁকার আগে জানো data কীভাবে ব্যবহার হবে। কোন screen এ কী দেখাবে, কে খুঁজবে, কত ঘন ঘন, কত data জমবে, ভুল হলে ক্ষতি কত। এই প্রশ্নগুলোর উত্তরই ঠিক করে table এর আকার, key, index, সবকিছু। সুন্দর table কিন্তু আসল query ধীর, এমন design ব্যর্থ। আবার আজকের query দ্রুত কিন্তু টাকার ইতিহাস মুছে ফেলা যায়, এমন design ও ব্যর্থ। তাই দুটোই লাগবে, গতি আর সুরক্ষা।

## [bn] Schema ritual, প্রতিবার একই ক্রম

Ritual টা মুখস্থ করো, প্রতিটা design প্রশ্নে এই ক্রমেই এগোবে। এক, access pattern। সেরা 3 থেকে 5 টা পড়া আর লেখার কাজ বলো। যেমন branch এর pending order নতুন থেকে পুরনো, প্রতি পৃষ্ঠায় 20 টা, দিনে 500 বার। Order এর detail, item আর customer সহ। প্রতিদিনের branch অনুযায়ী revenue report। দুই, entity আর lifecycle। কোন জিনিসের নিজের পরিচয় আছে, তার অবস্থা কীভাবে বদলায়। Order pending থেকে paid, shipped, delivered, অথবা cancelled। তিন, relationship আর cardinality। এক থেকে এক, এক থেকে অনেক, অনেক থেকে অনেক। চার, key আর constraint। ভুল অবস্থা যেন ঢুকতেই না পারে। পাঁচ, index। প্রতিটা গরম access pattern এর জন্য একটা করে। ছয়, audit আর soft delete। কে কী বদলালো, ফিরিয়ে আনা যাবে কিনা। সাত, migration আর ভবিষ্যৎ। 6 মাস পরে বদলাতে হলে কী হবে। মনে রাখার ছোট্ট লাইন, জিজ্ঞেস করো, নাম দাও, জোড়া দাও, সিল মারো, index দাও, ইতিহাস রাখো, সংস্কার করো। শুরুতেই 3 টা স্পষ্ট করার প্রশ্ন করা senior লক্ষণ। মূল screen কোনগুলো, data কত বড় হবে, টাকার হিসাবে কড়াকড়ি কতটা, branch বা tenant অনুযায়ী ভাগ আছে কিনা, ইতিহাস কতদিন রাখতে হবে।

## [en] Interview line

I design from access patterns first, then entities and lifecycle, relationships, constraints, indexes, audit, and migration.

## [bn] Access pattern আগে কেন, entity আগে নয় কেন

মানে, আগে ব্যবহার, তারপর table, তারপর সুরক্ষা, তারপর index। অনেকে ভাবে entity আগে আঁকাই স্বাভাবিক। সমস্যা হলো, entity দেখতে ঠিক থাকলেও আসল screen এর query ধীর বা জটিল হয়ে যেতে পারে। যেমন booking system এ আসল প্রশ্ন হলো, এই তারিখে কোন room খালি। এই একটা query র জন্য index এর রাস্তা না থাকলে পুরো design ই ব্যর্থ, table যত সুন্দরই হোক। Access pattern আগে জানলে তুমি ঠিক করো কোন তথ্য একসাথে রাখবে, কোথায় সারাংশ রাখবে, কোন report আলাদা জায়গা থেকে যাবে। Report এর ভারী হিসাব মূল লেনদেনের table এ না চালিয়ে সারাংশ table বা read replica থেকে চালানোও এই সিদ্ধান্তের অংশ।

## [bn] Entity, পরিচয়, lifecycle

প্রতিটা entity র জন্য তিনটা সিদ্ধান্ত। এক, এটা আলাদা table নাকি অন্য table এর কলাম। নিজের পরিচয়, নিজের lifecycle, অন্যের সাথে সম্পর্ক থাকলে আলাদা table। Snapshot মান হলে কলাম, যেমন order এর উপর delivery address এর অনুলিপি, কারণ customer পরে ঠিকানা বদলালেও পুরনো order এর ঠিকানা বদলাবে না। দুই, পরিচয়। ভিতরে surrogate bigint primary key, বাইরে ব্যবসার পরিচয়ে UNIQUE, যেমন order number, SKU, employee code, email। বদলে যেতে পারে এমন মান কখনো primary key কোরো না। Email বদলালে সব foreign key তে ঝামেলা হবে। তিন, lifecycle। একটা মাত্র status কলাম, CHECK constraint দিয়ে নির্দিষ্ট মানের মধ্যে আটকানো। আলাদা আলাদা boolean রাখলে cancelled আর shipped একসাথে সত্যি হয়ে যেতে পারে, যেটা অর্থহীন। Status এর মান free text রাখলেও বিপদ, বড় হাতের, ছোট হাতের, পেছনে ফাঁকা জায়গা, report ভাগ হয়ে যাবে। Status বদলের ইতিহাস আলাদা table এ রাখো, কে, কখন, কোন অবস্থা থেকে কোন অবস্থায়। প্রতিটা table এ created at আর updated at রাখো, timezone সহ।

## [bn] Relationship আর cardinality, junction table

এক থেকে এক সম্পর্কে foreign key যেকোনো একদিকে থাকে, সাথে UNIQUE। যেমন user আর তার profile। এক থেকে অনেক সম্পর্কে foreign key থাকে অনেকের দিকে। এক customer এর অনেক order, তাই orders table এ customer id। অনেক থেকে অনেক হলে মাঝখানে junction table লাগে। এক order এ অনেক product, এক product অনেক order এ, মাঝখানে order items। সম্পর্কের নিজের তথ্য junction table এই থাকে, যেমন qty আর unit price order items এ থাকে, products এ না, orders এও না। কারণ একই product আলাদা order এ আলাদা দামে বিক্রি হতে পারে। এক ঘরে কমা দিয়ে অনেক id রাখা সবচেয়ে বড় anti pattern। খোঁজা যায় না, join করা যায় না, foreign key দেওয়া যায় না, মুছলে পরিষ্কারও করা যায় না। Junction table ই উত্তর, প্রতিবার। Self relationship ও হয়, employee র manager আরেকজন employee, একই table এ manager id।

## [en] Interview line

Many to many always gets a junction table, and attributes of the relationship, like quantity and unit price, live on that junction.

## [bn] Key আর constraint নকশার অংশ, সাজসজ্জা নয়

মানে, অনেক থেকে অনেক মানেই মাঝখানে table, আর সম্পর্কের তথ্য সেখানেই। Constraint মানে database এর সিল। Primary key, foreign key আর তার delete আচরণ, UNIQUE, CHECK, NOT NULL, DEFAULT। মালিকানার সম্পর্কে CASCADE, যেমন order মুছলে item মুছবে। ইতিহাসের সম্পর্কে RESTRICT, যেমন customer মুছতে গেলে order ইতিহাস আটকাবে। CHECK দিয়ে দাম শূন্যের নিচে যাওয়া আটকাও, stock ঋণাত্মক হওয়া আটকাও, status নির্দিষ্ট তালিকায় আটকাও। কেন application এ যাচাই থাকলেও database এ লাগবে। কারণ দুটো request একই সময়ে আসতে পারে, application এর যাচাই পেরিয়ে দুটোই ঢুকে যেতে পারে। Database এর constraint কোনো race এই ভাঙে না। Index ও নকশার অংশ। প্রতিটা গরম query র জন্য index, সমান শর্ত আগে, range বা সাজানো শেষে। Postgres এ foreign key কলামে নিজে index বানাতে হয়, ভুলে গেলে join আর delete দুটোই ধীর হবে।

## [bn] টাকা, কেন DECIMAL বা NUMERIC, কখনো float নয়

টাকার কলামে float ব্যবহার করা অপরাধের কাছাকাছি। Float দশমিক সংখ্যা হুবহু রাখতে পারে না। 0.1 আর 0.2 যোগ করলে ঠিক 0.3 পাওয়া যায় না, ছোট্ট ভুল জমতে থাকে। মাস শেষে হিসাব মিলবে না, audit এ ধরা পড়বে। টাকার জন্য NUMERIC, যেমন 12 ঘর, দশমিকের পর 2 ঘর। অথবা পয়সা হিসেবে পূর্ণসংখ্যায় রাখো, যেমন 1050 পয়সা মানে 10 টাকা 50 পয়সা। দুটোই ঠিক, float কোনোভাবেই না। কোন মুদ্রা সেটাও দরকার হলে আলাদা কলামে রাখো। Rounding এর নিয়ম, মানে ভগ্নাংশ কীভাবে পূর্ণ হবে, সেটা ব্যবসার সিদ্ধান্ত, code এ এক জায়গায় রাখো।

## [en] Interview line

Money is numeric or integer minor units, never float, because float cannot represent decimal money exactly.

## [bn] Timestamp, date আর timezone

মানে, টাকা numeric এ, float এ কখনো না। সময়ের নিয়ম সহজ। মুহূর্ত বোঝালে timezone সহ timestamp, database এ UTC তে রাখো, দেখানোর সময় ব্যবহারকারীর timezone এ বদলাও। ঢাকার সময় সরাসরি রেখে দিলে বিদেশি client বা server বদলালেই হিসাব গুলিয়ে যাবে। শুধু তারিখ বোঝালে DATE রাখো, যেমন জন্মতারিখ, ছুটির দিন, হিসাবের তারিখ। জন্মতারিখে timezone নেই। Created at আর updated at প্রতিটা table এ। Updated at কে বদলাবে সেটা এক জায়গায় ঠিক করো, trigger, নাকি ORM, দুটোই না। তারিখের range দিয়ে খুঁজতে অর্ধেক খোলা range ব্যবহার করো, SQL অংশে যেমন শিখেছো।

## [bn] RBAC, user, role, permission

এবার ERP র আসল মডিউল। RBAC মানে role ভিত্তিক প্রবেশ নিয়ন্ত্রণ। Table গুলো হলো users, roles, permissions, আর মাঝখানে দুটো junction, user roles আর role permissions। Permission এর নাম কাজ অনুযায়ী দাও, যেমন order create, order approve, invoice delete। Code এ role এর নাম যাচাই কোরো না, permission যাচাই করো। কারণ আজ manager approve করতে পারে, কাল হয়তো supervisor ও পারবে। Role এর নাম ধরে code লিখলে প্রতিবার code বদলাতে হবে। Permission ধরে লিখলে শুধু তথ্য বদলালেই হয়। User সরাসরি permission পেতে পারে কিনা, সেটা দরকার অনুযায়ী, তবে সাধারণত role দিয়েই দাও, নাহলে কে কী পারে বোঝা কঠিন হয়ে যায়। Password কখনো সরাসরি রেখো না, hash করে রাখো, এটা বলতে ভুলো না।

## [bn] Branch অনুযায়ী সীমা, manager শুধু নিজের branch দেখবে

ERP তে branch scoping খুব জরুরি। Manager শুধু নিজের branch এর data দেখবে। নকশা হলো, user এর সাথে branch এর সম্পর্ক, এক user অনেক branch এ থাকতে পারে, junction table দিয়ে। প্রতিটা মূল table এ branch id রাখো, orders, invoices, stock, সবখানে। তারপর প্রতিটা query তে branch শর্ত বসাও। সবচেয়ে বড় ফাঁদ হলো, তালিকার পৃষ্ঠায় branch দিয়ে ছাঁকলে, কিন্তু detail পৃষ্ঠায় ছাঁকলে না। তখন অন্য branch এর order এর id আন্দাজ করে খুলে ফেলা যায়। নিয়ম হলো, সীমা সব জায়গায়, তালিকায়, detail এ, report এ, export এ। সীমার বাইরের জিনিসের জন্য 404 দাও, যাতে অস্তিত্বও জানা না যায়, অথবা 403 দাও যদি নীতি তাই হয়, কিন্তু সিদ্ধান্তটা সচেতনভাবে নাও। Branch id request এর body থেকে নিও না, login করা user এর তথ্য থেকে নাও। Body থেকে নিলে যে কেউ অন্য branch এর id পাঠিয়ে দেবে।

## [en] Interview line

I check permission codes, not role names, and I scope every query by branch from the authenticated user, including detail endpoints.

## [bn] Inventory, ledger বনাম শুধু সংখ্যার কলাম

মানে, permission যাচাই করি, role এর নাম নয়, আর branch এর সীমা সব query তে। এবার inventory। সহজ নকশা হলো products table এ stock qty কলাম, বিক্রি হলে কমাও, কিনলে বাড়াও। সমস্যা হলো, ইতিহাস নেই। Stock কেন কমলো, কে কমালো, কবে, কোন order এর জন্য, কিছুই জানা যায় না। ভুল হলে মেলানোর উপায় নেই। Ledger নকশায় প্রতিটা নড়াচড়া আলাদা row। কোন product, কোন branch, কতটা বাড়লো বা কমলো, কারণ কী, বিক্রি, কেনা, ফেরত, নষ্ট, স্থানান্তর, কোন document এর জন্য, কে করলো, কখন। বর্তমান stock হলো সব নড়াচড়ার যোগফল। কিন্তু প্রতিবার যোগ করা ধীর হতে পারে, তাই পাশাপাশি cached balance রাখো, একটা আলাদা table এ branch আর product অনুযায়ী বর্তমান সংখ্যা। Ledger এ row যোগ করা আর balance বদলানো একই transaction এ হবে, দুটোই হবে বা একটাও না। মাঝে মাঝে ledger যোগ করে balance মিলিয়ে দেখো, একে বলে reconciliation। Branch থেকে branch এ স্থানান্তরে দুটো row হবে, এক branch এ কমলো, আরেকটায় বাড়লো, দুটো একই transaction এ। Oversell আটকাতে atomic update আর CHECK constraint, SQL এ যেমন শিখেছো।

## [en] Interview line

Stock is an append only movements ledger plus a cached balance updated in the same transaction, so history and speed both survive.

## [bn] Product, SKU, variant, unit

মানে, stock এর ইতিহাস ledger এ, বর্তমান সংখ্যা cached balance এ, দুটো এক transaction এ। Product নকশায় আলাদা করো মূল product আর তার variant। জামা একটা product, লাল রঙের বড় মাপ আরেকটা variant। SKU থাকে variant এর গায়ে, কারণ stock গোনা হয় variant ধরে। দাম variant অনুযায়ী আলাদা হতে পারে। Barcode থাকলে সেটাও variant এ, UNIQUE সহ। Unit মানে একক, পিস, কেজি, লিটার, বাক্স। বাক্সে 12 টা পিস থাকলে রূপান্তরের নিয়ম রাখতে হয়, আর stock কোন এককে গুনবে সেটা ঠিক করতে হয়, সাধারণত সবচেয়ে ছোট এককে। Category গাছের মতো হতে পারে, parent id দিয়ে। Product মুছে ফেলার বদলে inactive করো, কারণ পুরনো order এ তার উল্লেখ আছে।

## [bn] Order, invoice, payment, তিনটা আলাদা document কেন

টাকার প্রবাহে তিনটা আলাদা document, গুলিয়ে ফেললেই হিসাব ভাঙে। Order মানে গ্রাহক কী চায়, প্রতিশ্রুতি। Invoice মানে কত টাকা দিতে হবে, দাবি। Payment মানে আসলে কত টাকা পাওয়া গেল, প্রাপ্তি। তিনটের সময় আলাদা, পরিমাণ আলাদা হতে পারে। Order এর অর্ধেক পাঠানো হলো, invoice হলো অর্ধেকের। Invoice এর টাকা দুই কিস্তিতে এলো। তাই তিনটে আলাদা table, প্রতিটার নিজের status আর lifecycle। Invoice এর item এ দাম আর করের snapshot রাখো, পরে product এর দাম বদলালেও পুরনো invoice বদলাবে না। Payment আর invoice এর মাঝে allocation table রাখো, কোন payment এর কতটা কোন invoice এ গেল। তাহলে একটা payment অনেক invoice এ ভাগ হয়, একটা invoice অনেক payment এ শোধ হয়। বকেয়া হিসাব করে বের করো, invoice এর মোট বিয়োগ allocation এর যোগ। Paid amount নামের কলাম বারবার হাতে বদলালে একদিন হিসাব মিলবে না। হিসাব করে বের করা মানই সত্য, কলামে রাখলে সেটা শুধু cache, আর cache মেলানোর ব্যবস্থা থাকতে হবে।

## [en] Interview line

Order is the promise, invoice is the claim, payment is the receipt. I connect payments to invoices through allocations and derive the due.

## [bn] Document numbering, ফাঁক আর duplicate ছাড়া

মানে, order প্রতিশ্রুতি, invoice দাবি, payment প্রাপ্তি, বকেয়া হিসাব করে বের করি। Invoice number নিয়ে ফাঁদ আছে। সবচেয়ে বড় নম্বরের সাথে 1 যোগ করা, এই উপায় race condition এ ভাঙে। দুজন একই সময়ে একই নম্বর পেয়ে যাবে। উপায় হলো আলাদা counter table, branch আর বছর অনুযায়ী একটা row, transaction এ তালা লাগিয়ে নম্বর বাড়িয়ে নাও। অথবা database sequence ব্যবহার করো, তবে sequence এ ফাঁক থাকতে পারে, transaction বাতিল হলে নম্বরটা হারিয়ে যায়। আইনি কারণে ফাঁক চলবে না এমন হলে counter row ই উত্তর, যদিও সেটা একটা জায়গায় সবাইকে অপেক্ষা করায়। নম্বরের গঠন, যেমন বছর আর ক্রম, সেটা দেখানোর জন্য, ভিতরের primary key আলাদা bigint ই থাকবে। UNIQUE constraint অবশ্যই দেবে, যাতে ভুল হলেও duplicate ঢুকতে না পারে।

## [bn] Double entry accounting কেন

Accounting এ double entry মানে প্রতিটা লেনদেনে মোট debit আর মোট credit সমান হবে। টাকা কোথাও থেকে আসে, কোথাও যায়, হাওয়া থেকে তৈরি হয় না। Table হলো accounts, মানে হিসাবের খাতের তালিকা, গাছের মতো সাজানো, প্রতিটার ধরন, সম্পদ, দায়, আয়, ব্যয়। Journal entries, মানে প্রতিটা লেনদেনের মাথা, তারিখ, বিবরণ, কোন document থেকে এলো। Journal lines, মানে প্রতিটা খাতে কত debit বা কত credit। একটা line এ হয় debit, নয় credit, দুটোই না, CHECK দিয়ে আটকাও। পুরো entry র debit আর credit সমান কিনা, সেটা posting এর transaction এ যাচাই করো। Posted entry আর বদলানো যাবে না। ভুল হলে উল্টো entry দিয়ে সংশোধন, যাকে বলে reversal। মাস শেষে period lock, বন্ধ মাসে আর entry নয়। Trial balance মানে সব খাতের মোট, journal lines group করে বের হয়। Invoice তৈরি হলে journal entry হবে, payment এলে আরেকটা। এই সংযোগটা বলতে পারলেই accounting নকশা পূর্ণ হয়।

## [bn] HR, attendance, payroll

HR নকশায় employees table, department এর সাথে সম্পর্ক, manager এর self সম্পর্ক। Attendance এ দুটো স্তর রাখো। Biometric punch এর কাঁচা row, কে কখন ঢুকলো বের হলো, এটা কখনো বদলাবে না। তার থেকে হিসাব করা daily attendance, প্রতি employee প্রতি দিন একটা row, UNIQUE দিয়ে আটকানো। Leave মানে ছুটির আবেদন, status সহ, approval ইতিহাস সহ, আর নিয়ম হলো আবেদনকারী নিজের ছুটি নিজে approve করতে পারবে না। Salary একটা কলামে রেখে বারবার বদলালে ইতিহাস হারাবে। Effective dated salary structure রাখো, কোন তারিখ থেকে কোন বেতন কাঠামো কার্যকর। Payroll run মানে মাসের বেতন হিসাবের একটা দফা, তার status, খসড়া, চূড়ান্ত, পরিশোধিত। Payslip এ হিসাবের snapshot রাখো, মূল বেতন, ভাতা, কাটতি, প্রতিটা আলাদা line এ। পরিশোধিত payroll আর বদলানো যাবে না, ভুল হলে পরের মাসে adjustment। টাকার ইতিহাস সব জায়গায় একই নিয়ম, বদল নয়, সংশোধনের নতুন row।

## [bn] Approval workflow

Approval workflow মানে অনুমোদনের ধাপ। ছুটি, কেনাকাটা, discount, সবখানেই লাগে। নকশা হলো, মূল document এ status, আর approval history table এ প্রতিটা ধাপের row, কে, কোন ধাপে, approve না reject, মন্তব্য, কখন। ধাপের নিয়ম তথ্য হিসেবে রাখলে ভালো, যেমন পরিমাণ বেশি হলে দুই ধাপ লাগবে। আবেদনকারী নিজে approve করতে পারবে না, এই নিয়ম code এও থাকবে, সম্ভব হলে database এও। একই ধাপে দুজন approve করতে গেলে একজনই জিতবে, status বদলের সময় শর্ত দিয়ে আটকাও, যেমন status এখনো pending থাকলেই বদলাবে। এটা optimistic locking এরই রূপ।

## [bn] Audit log, কে কী বদলালো

Audit log মানে কে, কখন, কোন table এর কোন row, কী বদলালো, আগের মান, নতুন মান। নকশা হলো একটা audit table, actor id, action, entity র ধরন আর id, আগের মান আর নতুন মান JSONB তে, সময়, সম্ভব হলে IP ঠিকানা। সবচেয়ে জরুরি নিয়ম, audit row মূল কাজের একই transaction এ লিখতে হবে। কাজ হলো কিন্তু audit হলো না, এমন যেন না হয়। Audit log append only, মানে শুধু যোগ হবে, বদলানো বা মোছা যাবে না। কতদিন রাখবে সেটা নীতি অনুযায়ী, পুরনো audit archive করা যায়। সব কলামের audit লাগে না, টাকা, status, permission, এই সংবেদনশীল বদলগুলোই মূল। Password বা গোপন তথ্য audit এ রেখো না।

## [bn] Soft delete, কখন, কীভাবে, খরচ কী

Soft delete মানে row না মুছে deleted at কলামে সময় বসিয়ে দেওয়া, যাতে ফিরিয়ে আনা যায় আর ইতিহাস থাকে। Master data তে এটা ভালো, যেমন customer, product। খরচগুলো জানো। প্রতিটা query তে deleted at NULL শর্ত দিতে হবে, একটা ভুললেই মোছা data ফিরে আসবে। UNIQUE এর সাথে ঝামেলা হয়, মোছা customer এর email দিয়ে নতুন customer খুলতে চাইলে UNIQUE আটকাবে। সমাধান partial unique index, মানে শুধু যাদের deleted at NULL তাদের মধ্যে email অনন্য। Foreign key মোছা row কেও নির্দেশ করে থাকে, সেটা মাথায় রাখতে হয়। Journal, audit, ledger এই ইতিহাসের table এ soft delete নয়, সেখানে reversal বা সংশোধনের row। আর আইনি কারণে সত্যিই মুছতে হলে, যেমন গ্রাহকের তথ্য মোছার অধিকার, তখন hard delete বা তথ্য মুছে ফেলার আলাদা প্রক্রিয়া লাগবে। Soft delete সব জায়গায় লাগিয়ে দেওয়া অভ্যাস না, সিদ্ধান্ত।

## [en] Interview line

I soft delete master data with partial unique indexes, but money and audit history are append only and corrected by reversal.


## [bn] Multi tenancy, তিনটা মডেল

মানে, master data তে soft delete, টাকার ইতিহাসে reversal। এবার multi tenancy, মানে একই software অনেক কোম্পানি ব্যবহার করবে, একজনের data আরেকজন কখনো দেখবে না। তিনটা মডেল আছে। এক, shared schema, সবাই একই table এ, প্রতিটা row এ tenant id। অনেক ছোট কোম্পানির জন্য এটা সস্তা আর সহজ, একটাই database সামলাতে হয়। দুই, schema per tenant, প্রতিটা কোম্পানির আলাদা schema একই database এ। মাঝারি বিচ্ছিন্নতা, কিন্তু কোম্পানি বাড়লে migration চালানো কঠিন হয়, শত শত schema তে একই বদল। তিন, database per tenant, প্রতিটা কোম্পানির আলাদা database। সবচেয়ে বেশি বিচ্ছিন্নতা, বড় গ্রাহকের জন্য, কিন্তু খরচ আর পরিচালনা সবচেয়ে বেশি। পছন্দ নির্ভর করে গ্রাহকের আকার আর সংখ্যার উপর। অনেক ছোট গ্রাহক হলে shared schema, অল্প বড় গ্রাহক হলে আলাদা database। এই যুক্তিটা বলতে পারাই আসল।

## [bn] Shared schema র নিয়ম

Shared schema নিলে নিয়ম কড়া। প্রতিটা tenant এর table এ tenant id থাকবে, একটাও বাদ না। UNIQUE হবে tenant id সহ, যেমন email পুরো system এ অনন্য না, এক tenant এর ভিতরে অনন্য। একই email দুই কোম্পানিতে থাকতেই পারে। Index এর শুরুতে tenant id রাখো, কারণ প্রায় প্রতিটা query tenant দিয়ে শুরু হয়। সবচেয়ে শক্তিশালী কৌশল হলো composite foreign key। Order এর customer শুধু আছে কিনা তাই না, একই tenant এর customer কিনা সেটাও database যাচাই করবে। এজন্য primary key তে tenant id সহ রাখা বা UNIQUE জোড়া রাখা লাগে। Tenant id কখনো request এর body থেকে নিও না। Login করা user এর token থেকে নাও। Body থেকে নিলে যে কেউ অন্য কোম্পানির id পাঠিয়ে তাদের data দেখে ফেলবে। এটা multi tenant system এর সবচেয়ে বড় নিরাপত্তা ভুল।

## [en] Interview line

In shared schema tenancy, tenant id leads every unique constraint and index, composite foreign keys keep relations inside one tenant, and tenant comes from auth, never from the request body.

## [bn] Row Level Security, নিরাপত্তার জাল

মানে, tenant id সব জায়গায়, সম্পর্কও একই tenant এর ভিতরে আটকানো, tenant আসে auth থেকে। Postgres এর Row Level Security, সংক্ষেপে RLS, হলো database স্তরের পাহারা। প্রতিটা table এ policy বসাও, এই row শুধু তখনই দেখা যাবে যখন row এর tenant id বর্তমান session এর tenant এর সমান। Application প্রতিটা transaction এর শুরুতে SET LOCAL দিয়ে tenant বসিয়ে দেয়। তাহলে application এর কোনো query তে tenant শর্ত ভুলে গেলেও database অন্য tenant এর row দেবে না। এটা নিরাপত্তার জাল, মূল দেয়াল না। দুটো সতর্কতা। এক, table এর মালিক সাধারণত RLS এড়িয়ে যায়, তাই FORCE চালু করতে হয় আর application এর user কে bypass ক্ষমতা দেওয়া যাবে না। দুই, connection pool ব্যবহার করলে session এর মান অন্য request এ গড়িয়ে যেতে পারে, তাই SET LOCAL ব্যবহার করো, যেটা transaction শেষ হলেই মুছে যায়। এই দুটো সতর্কতা বলতে পারলে বোঝা যায় তুমি সত্যিই এটা চালিয়েছো।

## [bn] Noisy neighbour, backup, tenant মোছা

Noisy neighbour মানে এক বড় tenant পুরো system ধীর করে দিলো, ছোটরা কষ্ট পেলো। সামলানোর উপায়, প্রতি tenant এর জন্য সীমা, ভারী report আলাদা জায়গায় চালানো, দরকার হলে বড় tenant কে আলাদা database এ সরানো। Per tenant backup shared schema তে কঠিন, কারণ সবার data এক table এ মিশে আছে। এক tenant কে আগের অবস্থায় ফেরাতে হলে তার row গুলো আলাদা করে বের করে আবার ঢোকাতে হয়, সময় লাগে। এই সীমাবদ্ধতা আগেই জেনে সিদ্ধান্ত নাও। Tenant চলে গেলে তার data রপ্তানি করে দেওয়ার পথ রাখো, তারপর মোছার পথ। মোছা মানে সব table থেকে ওই tenant এর row সরানো, ক্রম মেনে, foreign key র কারণে সন্তান আগে, বাবা পরে। Admin হিসেবে সব tenant দেখার পথ থাকলে সেটা আলাদা করে audit করো, কে কখন কোন tenant এর data দেখলো।

## [bn] বড় table এ নিরাপদ migration, expand contract

এবার schema বদলানো, system চালু থাকা অবস্থায়। মূল ছাঁচের নাম expand contract। ধরো একটা কলামের নাম বদলাবে বা ধরন বদলাবে। একবারে বদলে দিলে পুরনো code ভেঙে যাবে, কারণ deploy এর সময় পুরনো আর নতুন code একসাথে চলে। ধাপগুলো হলো, প্রথমে নতুন কলাম যোগ করো, পুরনোটা রেখে। তারপর code এমন করো যাতে দুটোতেই লেখে, পড়ে নতুনটা থেকে বা পুরনোটা থেকে নিরাপদভাবে। তারপর পুরনো data নতুন কলামে ভরো, ছোট ছোট ভাগে, একবারে পুরো table আটকে নয়। তারপর যাচাই করো দুটো মিলছে। শেষে পরের release এ পুরনো কলাম ফেলে দাও। প্রতিটা ধাপে পুরনো আর নতুন code দুটোই চলতে পারে, এটাই মূল নীতি। একইভাবে কলামে NOT NULL বসাতে হলে আগে data ভরো, তারপর constraint দাও।

## [en] Interview line

I change schema with expand and contract, so old and new code both work at every step, and I backfill in small batches.

## [bn] Index তৈরি তালা ছাড়া, বড় table এর অন্য নিয়ম

মানে, ধাপে ধাপে বদলাই, পুরনো নতুন দুটো code ই চলে। বড় আর ব্যস্ত table এ সাধারণভাবে index বানালে table এ তালা পড়ে, লেখা আটকে যায়, site বন্ধের মতো অবস্থা হয়। Postgres এ CREATE INDEX CONCURRENTLY ব্যবহার করো, তালা ছাড়া index বানায়, সময় বেশি লাগে কিন্তু system চলে। সাথে lock timeout বসাও, যাতে migration নিজেই অনন্তকাল অপেক্ষা করে অন্যদের আটকে না রাখে। Backfill ছোট ভাগে করো, মাঝে মাঝে বিরতি দাও, যাতে মূল কাজের গতি না কমে। বড় table এ column যোগ করা এখন সাধারণত দ্রুত, কিন্তু default মান আর ধরনের উপর নির্ভর করে, যাচাই করে নাও। Migration চালানোর আগে বলো, কতক্ষণ তালা পড়বে, ব্যর্থ হলে ফেরার পথ কী। এই প্রশ্নগুলোই senior migration এর লক্ষণ।

## [bn] JSONB বনাম column, attachment, EAV সতর্কতা

JSONB মানে এক কলামের ভিতরে নমনীয় গঠনের data। কখন ভালো। যেসব তথ্যের আকার আগে থেকে জানা নেই, যেমন বাইরের system থেকে আসা কাঁচা উত্তর, অথবা product অনুযায়ী বদলে যাওয়া বাড়তি বৈশিষ্ট্য। কখন খারাপ। যেসব তথ্য দিয়ে খুঁজবে, হিসাব করবে, constraint দেবে, সেগুলো আসল column এ রাখো। সবকিছু JSONB তে রাখলে query জটিল হয়, ভুল data ঢোকে, index ও কঠিন হয়। নিয়ম হলো, জানা, খোঁজা, আটকানো তথ্য column এ, অজানা বাড়তি তথ্য JSONB তে। Document attachment, মানে ফাইল, database এ না রেখে object storage এ রাখো, database এ শুধু ফাইলের ঠিকানা, নাম, আকার, ধরন, কে তুললো। EAV মানে প্রতিটা বৈশিষ্ট্যের জন্য আলাদা row বানানোর পুরনো কৌশল। এতে সহজ query ও জটিল হয়ে যায়, ধরন যাচাই থাকে না। প্রায় সবসময় এড়িয়ে চলো, দরকার হলে JSONB বা আসল column।

## [bn] Partitioning, read replica, archiving

Table যখন সত্যিই বিশাল হয়, তখন ভাগ করার কথা ভাবো। Partitioning মানে একটা বড় table কে ভিতরে ভিতরে ভাগ করে রাখা, সাধারণত তারিখ অনুযায়ী, প্রতি মাসের data আলাদা ভাগে। পুরনো মাস ফেলে দেওয়া বা archive করা সহজ হয়, query শুধু দরকারি ভাগ পড়ে। কিন্তু জটিলতা বাড়ে, তাই আগে index আর query ঠিক করো, তারপর মেপে দেখে partition। Read replica মানে database এর অনুলিপি যেখান থেকে শুধু পড়া যায়। Report আর ভারী পড়ার কাজ replica তে পাঠালে মূল database লেখার জন্য ফাঁকা থাকে। তবে replica একটু পিছিয়ে থাকতে পারে, তাই সদ্য লেখা data সাথে সাথে পড়তে হলে মূল database থেকেই পড়ো। Archiving মানে পুরনো data সরিয়ে সস্তা জায়গায় রাখা, মূল table হালকা রাখা। কতদিনের data গরম থাকবে, সেটা ব্যবসার সিদ্ধান্ত। আগে থেকে এইসব জটিলতা ডেকে এনো না। সংখ্যা দিয়ে বলো, কত row, কত বৃদ্ধি, কোন সীমা পেরোলে কোন পদক্ষেপ।

## [bn] Drill গুলো মুখে মুখে

এবার drill, প্রতিটা 30 মিনিট, মুখে বলতে বলতে, আগে কাগজে। এক, ERP inventory আর sales। Access pattern আগে, ledger আর balance এক transaction এ, order invoice payment আলাদা allocation সহ, RBAC permission code আর branch সীমা, টাকা numeric, index branch status তারিখ ক্রমে, atomic stock কমানো CHECK সহ, audit আর approval ইতিহাস, soft delete partial unique সহ। দুই, multi tenant SaaS। Shared schema র যুক্তি, tenant id সব unique আর index এর শুরুতে, composite foreign key, tenant auth থেকে, RLS চালু আর FORCE, SET LOCAL, প্রতি tenant এ আলাদা email অনন্য, রপ্তানি আর মোছার পথ, admin এর পথ audit সহ। তিন, 500 employee র HR আর payroll। Manager self সম্পর্ক, punch আর daily attendance আলাদা, ছুটির approval, আবেদনকারী নিজে approve নয়, effective dated salary, payroll snapshot, পরিশোধিত run অপরিবর্তনীয়। চার, accounting module। Accounts এর গাছ, journal, debit credit সমান, posted অপরিবর্তনীয়, reversal, trial balance, period lock। পাঁচ, booking system, double booking আটকানো। সময়ের range মিলে যাওয়া আটকাতে Postgres এর exclusion constraint, অথবা locking দিয়ে বিকল্প যুক্তি, status lifecycle, idempotency key, resource আর শুরুর সময় দিয়ে index। এই 5 টা দুই আলাদা দিনে মুখে বলতে পারলেই schema design তৈরি।

## [bn] Rapid fire trap

Rapid fire শোনো। এক ঘরে কমা দিয়ে id রাখলে junction table। টাকায় float হলে numeric। সবচেয়ে বড় নম্বরের সাথে 1 যোগ করে নম্বর বানালে race, counter row বা sequence। অনেক boolean status হলে একটা status, CHECK, ইতিহাস। Paid amount কলাম হাতে বদলালে payment আর allocation, বকেয়া হিসাব করে। শুধু stock সংখ্যা হলে ledger আর cached balance। Salary কলাম বদলে দিলে effective dated কাঠামো আর snapshot payslip। Multi tenant এ global unique email হলে tenant সহ unique। Tenant id body থেকে নিলে auth থেকে নাও, RLS জাল। এক deploy এ কলামের নাম বদলালে expand contract। বড় ব্যস্ত table এ সাধারণ index হলে concurrently আর lock timeout। Journal বা audit soft delete হলে append only আর reversal। Role এর নাম যাচাই করলে permission code যাচাই করো। তালিকায় branch ছাঁকনি কিন্তু detail এ নয় হলে সব জায়গায় সীমা, বাইরের জিনিসে 404। সবকিছু JSONB হলে জানা তথ্য column এ।

## [bn] Access pattern থেকে index এর তালিকা বানানো

প্রতিটা গরম query র জন্য index এর যুক্তি মুখে বলার অভ্যাস করো। Branch এর pending order নতুন থেকে পুরনো চাইলে index হবে branch, status, তারপর created at উল্টো ক্রমে। Customer এর order ইতিহাস চাইলে customer, তারপর created at। Invoice নম্বর দিয়ে খুঁজলে invoice number এর উপর UNIQUE, সেটাই index। Due report এর জন্য status আর due date। Foreign key কলামে index, যাতে join আর delete দ্রুত হয়। একই index অনেক query কে সাহায্য করতে পারে যদি শুরুর কলাম মেলে, এটাই leftmost prefix এর সুবিধা। Index বেশি হলে লেখা ধীর হয়, তাই প্রতিটা index এর পক্ষে একটা আসল query দেখাতে হবে। Query ছাড়া index নয়, এটা নিয়ম করে নাও।

## [bn] Status lifecycle এর তালিকা

প্রতিটা মূল entity র অবস্থা আর বৈধ বদল আগে থেকে লিখে রাখো। Order pending থেকে paid, shipped, delivered, অথবা cancelled। Delivered থেকে আবার pending হওয়া যাবে না। Invoice খসড়া থেকে জারি, আংশিক পরিশোধিত, পরিশোধিত, বাতিল। Payment অপেক্ষমাণ, সফল, ব্যর্থ, ফেরত। Leave আবেদন, অনুমোদিত, প্রত্যাখ্যাত, বাতিল। এই বদলগুলো code এ এক জায়গায় রাখো, যাতে অবৈধ বদল আটকানো যায়। Status ইতিহাস table এ কে কখন কোন বদল করলো রাখো। Interview তে lifecycle মুখে বললে বোঝা যায় তুমি শুধু table নয়, ব্যবসার প্রবাহটাও ভেবেছো।

## [en] Interview line

Every core entity gets one status column with a check constraint, legal transitions in one place, and a history table for who changed it.

## [bn] Constraint এর যাচাই তালিকা প্রতি module এ

মানে, status এক কলামে, বৈধ বদল এক জায়গায়, ইতিহাস আলাদা table এ। প্রতিটা module শেষ করে এই যাচাই চালাও। টাকার কলাম numeric আর ঋণাত্মক নয়। Qty শূন্যের বেশি। তারিখের ক্রম ঠিক, শেষ তারিখ শুরুর আগে নয়। UNIQUE গুলো tenant বা branch সহ যেখানে দরকার। Foreign key র delete আচরণ ঠিক করা। NOT NULL যেখানে মান ছাড়া অর্থ নেই। Default যেখানে স্বাভাবিক মান আছে। এই তালিকা মুখে চালালে interviewer বুঝবে তোমার নকশায় ফাঁক কম।

## [bn] তিনটা ছোট নকশা মুখে অনুশীলন

Booking নকশা আবার বলো। Resource, booking, সময়ের range, status, payment। Double booking আটকাতে exclusion constraint, resource সমান আর সময় মিলে গেলে আটকাবে, বাতিল booking বাদে। Purchase নকশা। Supplier, purchase order, item, goods receipt, supplier invoice, payment। Order আর receipt আলাদা, কারণ অর্ধেক মাল আসতে পারে। Subscription নকশা। Plan, subscription, invoice, payment, অবস্থা সক্রিয়, বকেয়া, বাতিল। মেয়াদ শেষের তারিখ, পরের billing তারিখ, ব্যর্থ payment এর আবার চেষ্টার নিয়ম। তিনটেতেই একই ritual, access pattern, entity, সম্পর্ক, constraint, index, audit, migration। ছাঁচ একটাই, গল্প বদলায়।

## [bn] Anti pattern এর নাম আর লক্ষণ

নাম ধরে anti pattern চেনো। এক ঘরে কমা দিয়ে তালিকা, লক্ষণ খোঁজা যায় না। সবকিছু JSONB, লক্ষণ constraint নেই। Boolean এর স্যুপ, লক্ষণ অবৈধ অবস্থা তৈরি হয়। হিসাব করা মান হাতে বদলানো, লক্ষণ হিসাব মেলে না। ইতিহাস মুছে ফেলা, লক্ষণ audit ব্যর্থ। Global unique যেখানে tenant অনুযায়ী হওয়া উচিত, লক্ষণ দ্বিতীয় কোম্পানি একই email ব্যবহার করতে পারে না। Body থেকে tenant নেওয়া, লক্ষণ অন্যের data দেখা যায়। এই নামগুলো জানলে নিজের নকশা নিজেই যাচাই করতে পারবে, interviewer ধরার আগেই।

## [bn] Data সুরক্ষা আর retention

কোন data কতদিন রাখবে, কে দেখতে পারবে, এটাও নকশা। টাকার ইতিহাস আইন অনুযায়ী অনেক বছর। Audit log নির্দিষ্ট মেয়াদ। ব্যক্তিগত তথ্য প্রয়োজনের বেশি রাখবে না, দেখার অনুমতি সীমিত রাখবে। Password hash করে, গোপন তথ্য log এ নয়। Backup নিয়মিত, আর backup থেকে ফেরানো পরীক্ষা করা, পরীক্ষা না করা backup মানে backup নেই। Archive পুরনো data সস্তা জায়গায়, কিন্তু দরকার হলে ফিরিয়ে আনার পথসহ। এই কথাগুলো নকশার শেষে বললে পূর্ণতা আসে।

## [bn] Scale এর সীমা সংখ্যা দিয়ে বলা

কখন কী যোগ করবে সংখ্যা দিয়ে বলো, অনুভূতি দিয়ে নয়। Table কোটিখানেক row পেরোলে আর query ধীর হলে আগে index আর query, তারপর partitioning ভাবো। Report মূল database কে চাপ দিলে read replica। এক tenant বিশাল হলে তাকে আলাদা database এ সরানোর পরিকল্পনা। Cache তখনই যখন একই data বারবার পড়া হয় আর পুরনো মান কিছুক্ষণ চলতে পারে। প্রতিটা পদক্ষেপের আগে মাপো, পরে আবার মাপো। আগেভাগে জটিলতা ডাকা senior কাজ নয়, সঠিক সময়ে সঠিক পদক্ষেপ নেওয়াই senior কাজ।

## [bn] 30 মিনিটের নকশা বলার ক্রম

সময় ভাগ করে নাও। প্রথম 3 মিনিট প্রশ্ন আর access pattern। পরের 7 মিনিট entity, lifecycle, সম্পর্ক। পরের 7 মিনিট key, constraint, টাকা, সময়, status। পরের 5 মিনিট index আর গরম query। পরের 4 মিনিট audit, soft delete, নিরাপত্তা সীমা। শেষ 4 মিনিট migration, scale, আর ঝুঁকি। মাঝখানে আটকে গেলে ritual এর পরের ধাপে যাও, নীরব হয়ে যেও না। কোনো সিদ্ধান্তে দ্বিধা থাকলে দুটো পথের সুবিধা অসুবিধা বলে একটা বেছে নাও, কারণসহ। Interviewer নিখুঁত নকশা খোঁজে না, যুক্তিসহ এগিয়ে যাওয়া মানুষ খোঁজে।

## [en] Interview line

I spend the first minutes on questions and access patterns, then entities, constraints, indexes, audit, and finally migration and scale.

## [bn] নকশা যাচাই করার পরীক্ষা

মানে, প্রথমে প্রশ্ন, তারপর entity, constraint, index, audit, শেষে migration। নকশা শেষ করে নিজেকে পরীক্ষা করো। দুজন একই সময়ে একই কাজ করলে কী হবে। অর্ধেক পথে ব্যর্থ হলে data কোন অবস্থায় থাকবে। ভুল তথ্য ঢোকাতে গেলে কোন constraint আটকাবে। সবচেয়ে গরম query কোন index ব্যবহার করবে। এক বছর পরে data দশগুণ হলে প্রথমে কী ভাঙবে। পুরনো code চলা অবস্থায় এই বদল কীভাবে যাবে। এই প্রশ্নগুলোর উত্তর নকশার ভিতরেই থাকলে নকশা শক্ত। না থাকলে সেখানেই ঠিক করো, interviewer এর ধরার অপেক্ষা কোরো না।

## [bn] ব্যর্থতার গল্প এক লাইনে

কয়েকটা ব্যর্থতার উত্তর তৈরি রাখো। Duplicate invoice number হলে counter row আর UNIQUE। Stock অমিল হলে ledger থেকে reconciliation। অন্য branch এর data দেখা গেলে scope সব query তে, auth থেকে। ধীর report হলে সারাংশ table বা replica, মূল লেনদেনে চাপ নয়। Migration আটকে গেলে lock timeout আর ছোট ভাগে backfill। Tenant এর data মিশে গেলে composite foreign key আর RLS। প্রতিটা উত্তরে কারণ আর ঠিক করার ধাপ, দুটোই এক নিঃশ্বাসে।


## [bn] Hostile follow up শুরু

এবার চাপের প্রশ্ন। Interviewer তোমার নকশাকে আক্রমণ করবে। প্রশ্ন English এ, তোমার উত্তর English এ, তারপর বাংলায় কারণ।

## [en] Interviewer asks. Draw the tables. Why are you asking me questions instead of designing?

## [en] You say. Because the right tables depend on the main screens, volume, and consistency rules. Two minutes of questions now prevents a design that is correct on paper and slow in production.

## [bn] কেন এই উত্তর

প্রশ্ন করা পালানো না, এটা senior আচরণ। Access pattern না জেনে আঁকা table আসল query তে ব্যর্থ হয়। দুই মিনিটের যুক্তিটা দিলে interviewer বুঝবে তুমি সময় নষ্ট করছো না।

## [en] Interviewer asks. Stock is just a number. Your ledger is over engineering. Defend it or drop it.

## [en] You say. A number tells me what we have, not why it changed. The ledger gives audit, reconciliation, and stock on any past date, and the cached balance keeps reads fast. If the business truly needs none of that, I will simplify.

## [bn] কেন এই উত্তর

শেষের বাক্যটা জরুরি। প্রয়োজনে সহজ করতে রাজি থাকা মানে তুমি জেদি না, বিচার করে সিদ্ধান্ত নাও। কিন্তু ইতিহাস আর মেলানোর প্রয়োজন ERP তে প্রায় সবসময় থাকে।

## [en] Interviewer asks. A manager changed the branch id in the request and saw another branch report. Whose fault is the schema?

## [en] You say. The application must take branch scope from the authenticated user, never the request, and apply it to lists, details, reports, and exports. The schema supports it with branch id on every core table and indexes that start with branch.

## [bn] কেন এই উত্তর

দায় এড়িয়ে যেও না, সমাধানটা বলো। Body থেকে scope নেওয়াই মূল ভুল। সব জায়গায় সীমা, এই কথাটা detail endpoint এর ফাঁদসহ বলতে হবে।

## [en] Interviewer asks. Two invoices got the same number last night. Your design caused it. Fix it now.

## [en] You say. Max plus one races under concurrency. I will use a counter row per branch and year, locked inside the transaction, with a unique constraint as the final guard.

## [bn] কেন এই উত্তর

কারণটা নাম ধরে বলো, race condition। Counter row ফাঁক ছাড়া নম্বর দেয়, UNIQUE শেষ পাহারা। Sequence এ ফাঁক থাকতে পারে, সেটা জানলে আরও ভালো।

## [en] Interviewer asks. Why not store everything in JSONB and stop arguing about columns?

## [en] You say. Because queried, constrained, and money fields need real columns for indexes, checks, and joins. JSONB is for genuinely flexible extras, not for the core model.

## [bn] কেন এই উত্তর

JSONB নমনীয়, কিন্তু খোঁজা, হিসাব, সুরক্ষা, তিনটেতেই column এগিয়ে। সীমানাটা পরিষ্কার করে বললেই উত্তর টেকে।

## [en] Interviewer asks. Rename this column on a table with fifty million rows. Production is live. Go.

## [en] You say. I will not rename in one step. I add the new column, dual write, backfill in small batches, verify, switch reads, and drop the old column in a later release.

## [bn] কেন এই উত্তর

Expand contract এর ধাপগুলো ক্রমে বলো। পুরনো আর নতুন code একসাথে চলার কথাটাই মূল। এক ধাপে বদল মানেই downtime বা ভাঙা deploy।

## [en] Interviewer asks. One tenant is huge and slowing everyone. Your shared schema failed, yes?

## [en] You say. It is a known trade off. I will add per tenant limits, move heavy reports to a replica, and if needed migrate that tenant to its own database. Shared schema was right for many small tenants.

## [bn] কেন এই উত্তর

Noisy neighbour জানা সীমাবদ্ধতা, লুকানোর কিছু নেই। ধাপে ধাপে সমাধান বললে বোঝা যায় তুমি বৃদ্ধির পথ ভেবে রেখেছো।

## [en] Interviewer asks. Delete this customer completely. They have five years of invoices. Go ahead.

## [en] You say. I will not erase financial history. I will deactivate the customer, anonymise personal fields if the law requires it, and keep invoices for audit and tax.

## [bn] কেন এই উত্তর

টাকার ইতিহাস মোছা যায় না, আইন আর audit দুটোই আটকায়। ব্যক্তিগত তথ্য মুছে ফেলা আর হিসাব রাখা, এই ভারসাম্যটাই সঠিক উত্তর।

## [bn] শেষ কথা, recap আর অনুশীলন

শেষে ছবিটা আবার দেখো। Ritual একটাই, access pattern, entity, সম্পর্ক, constraint, index, audit, migration। টাকা numeric, সময় UTC, status একটা কলামে CHECK সহ। RBAC তে permission code, branch সীমা সব জায়গায়। Stock ledger আর cached balance। Order, invoice, payment আলাদা, বকেয়া হিসাব করে। Accounting এ debit credit সমান, ভুলে reversal। Payroll এ snapshot, ইতিহাস বদলায় না। Multi tenant এ tenant id সব জায়গায়, auth থেকে, RLS জাল। বদল expand contract এ, index concurrently। অনুশীলন হিসেবে 5 টা drill মুখে বলতে বলতে কাগজে আঁকো, প্রতিটা 30 মিনিটে, দুই আলাদা দিনে। Rapid fire এর উত্তর এক লাইনে বলো। Hostile উত্তরগুলো জোরে বলো। তাহলেই schema design প্রশ্নে তুমি শুধু table আঁকবে না, যুক্তি দিয়ে নকশা দাঁড় করাবে।


## [bn] Bonus deep dive, Functional Dependency, মানে FD

এবার একটা bonus অধ্যায়, Functional Dependency, সংক্ষেপে FD। BCS, bank IT, university viva, আর কিছু senior interview তে সরাসরি FD দিয়ে হিসাব করতে দেওয়া হয়। Candidate key বের করো, BCNF কিনা বলো, table ভাঙলে lossless হবে কিনা বলো। মুখস্থ সংজ্ঞায় এখানে কাজ হয় না, হাতে হিসাব দেখাতে হয়। প্রথমে সংজ্ঞা। X থেকে Y, লেখা হয় X arrow Y, মানে দুইটা row তে X এর মান এক হলে Y এর মানও এক হতেই হবে। যেমন employee id এক হলে employee name একই হবে। কিন্তু উল্টাটা সত্য নয়। নাম এক হলেই একই কর্মচারী নয়। আরেকটা কথা, FD হলো অর্থের নিয়ম, business rule। নমুনা data দেখে FD প্রমাণ করা যায় না। Data দিয়ে FD ভুল প্রমাণ করা যায়, ঠিক প্রমাণ করা যায় না। আর X থেকে Y মানে Y unique নয়। অনেক employee একই department এ থাকতে পারে। Trivial FD হলো যেখানে ডান দিক বাম দিকেরই অংশ, যেমন AB থেকে B। এটা সবসময় সত্য, কোনো তথ্য দেয় না। Normal form যাচাইয়ের সময় trivial অংশ বাদ দিয়ে দেখতে হয়।

## [en] Interview line

X determines Y means equal X values force equal Y values in every legal instance. It is a semantic constraint, so data can refute it but never prove it.

## [bn] Armstrong এর নিয়ম আর closure হিসাব

FD থেকে নতুন FD বের করার তিনটা নিয়ম Armstrong দিয়েছেন। এক, reflexivity, কোনো set নিজের যেকোনো অংশকে নির্ধারণ করে। দুই, augmentation, দুই পাশেই একই column যোগ করলে FD টিকে থাকে। তিন, transitivity, X থেকে Y আর Y থেকে Z হলে X থেকে Z। এই তিন নিয়ম sound আর complete, মানে সব সত্য FD বের হয়, ভুল একটাও বের হয় না। এবার সবচেয়ে কাজের হিসাব, attribute closure, X plus। X জানা থাকলে FD ব্যবহার করে আর যা যা নিশ্চিত জানা যায়, তার পুরো তালিকা। পদ্ধতি সহজ। X দিয়ে শুরু করো। যেই FD র বাম দিক পুরোটা হাতে আছে, তার ডান দিক যোগ করো। নতুন কিছু যোগ না হওয়া পর্যন্ত ঘুরতে থাকো। এক পাক ঘুরে থামা সবচেয়ে সাধারণ ভুল। উদাহরণ নাও। Table এ A, B, C, D, E। নিয়ম, A থেকে B, BC থেকে D, D থেকে E। AC এর closure বের করো। শুরুতে A আর C। A থেকে B এলো। এখন B আর C দুটোই হাতে, তাই BC থেকে D এলো। D থেকে E এলো। সব column হাতে, মানে AC একটা superkey। কিন্তু শুধু A এর closure হলো A আর B, কারণ C না থাকায় BC থেকে D চালু হয় না।

## [bn] Candidate key খোঁজার কৌশল

Superkey মানে যার closure এ সব column আসে। Candidate key হলো সবচেয়ে ছোট superkey, একটা column সরালেই ভেঙে যায়। Primary key হলো candidate গুলোর মধ্য থেকে বেছে নেওয়া একটা। Prime attribute মানে যেকোনো একটা candidate key তে থাকা column। শুধু primary key তে থাকলেই prime নয়, এই ভুলটা অনেকেই করে। এবার key খোঁজার কৌশল। এক, যেসব column কোনো FD র ডান দিকে কখনো আসে না, তারা প্রতিটা key তে থাকবেই, কারণ তাদের কেউ নির্ধারণ করে না। এদের essential attribute বলে, এখান থেকে শুরু করো। দুই, যেসব column শুধু ডান দিকেই আসে, বাম দিকে কখনো নয়, তারা কোনো candidate key তে থাকে না। তিন, মাঝের column গুলো essential set এর সাথে একটা একটা করে যোগ করে closure দেখো, ছোট থেকে বড়। আগের উদাহরণে ডান দিকে আসে B, D, E। A আর C কখনো ডান দিকে আসে না, তাই প্রতিটা key তে A আর C থাকবেই। AC এর closure এ সব এসেছে, আর A একা বা C একা কিছুই পারে না। তাই একমাত্র candidate key হলো AC। Prime হলো A আর C। বাকি B, D, E non prime। একটা closure হিসাবেই উত্তর শেষ।

## [bn] Minimal cover, তিন ধাপ

একই অর্থের FD বাড়তি অংশসহ অনেকভাবে লেখা যায়। Minimal cover হলো সবচেয়ে ছোট লেখা, অর্থ হুবহু একই। তিন ধাপ। এক, ডান দিক একটা করে column করো, A থেকে BC ভেঙে A থেকে B আর A থেকে C। দুই, বাম দিকের বাড়তি column ফেলো। AB থেকে C থাকলে দেখো, B একাই C নির্ধারণ করে কিনা। করলে A বাড়তি। তিন, পুরো বাড়তি FD ফেলো। কোনো FD বাদ দিলেও বাকিগুলো থেকে সেটা বের হলে, সেটা redundant। খেয়াল রাখো, redundancy যাচাই করতে হয় ওই FD টা বাদ দিয়ে বাকি set এর closure দিয়ে। পুরো set দিয়ে যাচাই করলে সবসময়ই সত্য দেখাবে। উদাহরণ, A থেকে BC, B থেকে C, A থেকে B, AB থেকে C। ধাপে ধাপে ছোট হয়ে দাঁড়ায় শুধু A থেকে B আর B থেকে C। A থেকে C এমনিতেই transitivity দিয়ে আসে। Minimal cover সবসময় একটাই হয় না, তাই বলবে a minimal cover, the minimal cover নয়।

## [bn] Normal form এর সিঁড়ি, FD দিয়ে যাচাই

এবার normal form গুলো FD র ভাষায়। 1NF, এক ঘরে একটাই মান, comma দিয়ে তালিকা নয়। 2NF, non prime column key র এক অংশের ওপর নির্ভর করতে পারবে না। এটাকে partial dependency বলে। যেমন key হলো order id আর product id, কিন্তু product name নির্ভর করে শুধু product id র ওপর। তাহলে প্রতি order line এ product name কপি হয়ে থাকে। নাম বদলালে সব row বদলাতে হয়। একটা সুবিধা মনে রাখো, সব candidate key এক column এর হলে 2NF এমনিতেই হয়ে যায়, কারণ আংশিক নির্ভরতার জায়গাই নেই। 3NF, non prime column অন্য non prime column এর মাধ্যমে key র ওপর নির্ভর করতে পারবে না। এটা transitive dependency। যেমন order থেকে customer, customer থেকে city। City প্রতি order এ কপি থাকে, customer বাসা বদলালে পুরনো order এ পুরনো city থেকে যায়। FD র ভাষায় 3NF র শর্ত, প্রতিটা nontrivial FD তে হয় বাম দিক superkey, নয়তো ডান দিক prime। BCNF সবচেয়ে কড়া, প্রতিটা nontrivial FD র বাম দিককেই superkey হতে হবে, prime এর কোনো ছাড় নেই। সিঁড়িটা মনে রাখো, BCNF হলে 3NF, 3NF হলে 2NF, 2NF হলে 1NF।

## [en] Interview line

2NF removes partial dependence on part of a key, 3NF removes transitive dependence through non-key attributes, and BCNF requires every determinant to be a superkey.

## [bn] 3NF বনাম BCNF, classic উদাহরণ

3NF আর BCNF র ফারাক একটাই, prime column এর ছাড়। Classic উদাহরণটা শোনো। Teaching table, student id, subject, teacher। নিয়ম দুটো। প্রতিটা student একটা subject একজনের কাছেই পড়ে, মানে student আর subject মিলে teacher নির্ধারণ করে। আর প্রতিটা teacher একটাই subject পড়ান, মানে teacher থেকে subject। Candidate key দুটো, student আর subject, আবার student আর teacher। সব column ই prime। এখন teacher থেকে subject FD টা দেখো। Teacher একা superkey নয়, কারণ teacher জানলে student জানা যায় না। তাই BCNF ভাঙলো। কিন্তু subject prime, তাই 3NF ঠিক আছে। Redundancy টা চোখে দেখা যায়, teacher এর subject প্রতি student এর row তে কপি হয়ে থাকে। BCNF করতে ভাঙো, এক table এ teacher আর subject, আরেক table এ student আর teacher। কপি গেল। কিন্তু একটা নিয়ম হারালে, student আর subject মিলে একজনই teacher, এই নিয়মটা এখন দুই table জুড়ে, এক table এর ভেতরে যাচাই করা যায় না। একই student কে দুজন Mathematics teacher দিয়ে দিলেও database আপত্তি করবে না। তাই BCNF সবসময় ভালো, এই কথা বলা যাবে না। বেশিরভাগ table এমনিতেই BCNF তে পড়ে, খরচ না হলে BCNF নাও, খরচ হলে 3NF রেখে কারণটা বলো।

## [bn] Lossless join আর dependency preservation

Table ভাঙলে দুটো প্রশ্নের উত্তর দিতে হয়। এক, lossless join কিনা। ভাঙা অংশগুলো join করে আসল table হুবহু ফেরত পাওয়া যাবে তো, ভুয়া row আসবে না তো। দুই ভাগে ভাঙলে যাচাই সহজ, মিলের column গুলো এক পাশের key হলেই lossless। কারণ তখন প্রতিটা row ঠিক একটাই জোড়া পায়। মিলের column key না হলে join এ ভুয়া row জন্মায়। যেমন A থেকে B নিয়মে table ভাঙলে AC আর BC তে, C কারো key নয়, join করলে কোন B কার সাথে ছিল সেই তথ্য হারিয়ে যায়, বাড়তি row আসে। দুই, dependency preservation। পুরনো নিয়মগুলো প্রতিটা নতুন table এর ভেতরেই যাচাই করা যাবে তো, join ছাড়া। Minimal cover এর প্রতিটা FD একটা না একটা অংশের ভেতরে মাপলেই preserving। Teaching উদাহরণের BCNF ভাঙন lossless, কিন্তু preserving নয়। দুটো গ্যারান্টি মুখস্থ রাখো। BCNF decomposition সবসময় lossless, preserving নাও হতে পারে। 3NF synthesis, মানে minimal cover ধরে table বানানো, সবসময় দুটোই দেয়।

## [en] Interview line

A binary split is lossless when the common attributes are a key of one side. It is dependency-preserving when every FD of a minimal cover fits inside one piece.

## [bn] পুরো উদাহরণ, একটা table normalize করা

এবার পুরো পদ্ধতি একটা উদাহরণে। OrderLine table, order id, product id, quantity, product name, category id, category name। প্রথম ধাপ, FD লেখো, অনুমানগুলো মুখে বলো। Order আর product মিলে quantity। Product থেকে product name আর category id। Category থেকে category name। দ্বিতীয় ধাপ, key বের করো। Order id আর product id কখনো ডান দিকে আসে না, আর দুটো মিলে closure তে সব আসে। তাই একমাত্র key order id আর product id। তৃতীয় ধাপ, প্রতিটা FD যাচাই করো। Product name নির্ভর করে key র অর্ধেকের ওপর, partial dependency, 2NF ভাঙলো। Category name আসে category id ঘুরে, transitive, 3NF আর BCNF ও ভাঙলো। Table টা শুধু 1NF এ আছে। চতুর্থ ধাপ, determinant ধরে ভাঙো। Order items এ order id, product id, quantity। Products এ product id, name, category id। Categories এ category id আর category name। পঞ্চম ধাপ, যাচাই করো। প্রতিটা table এ determinant ই key, তাই BCNF। Join হচ্ছে product id আর category id দিয়ে, দুটোই এক পাশের key, তাই lossless। প্রতিটা FD এক table এর ভেতরে, তাই dependency preserving। আর unit price at sale থাকলে সেটা order items এই থাকবে, কারণ বিক্রির সময়ের দাম order line এর তথ্য, product এর নয়। ওটা সরালে ইতিহাস বদলে যাবে।

## [bn] FD প্রশ্নের তিন আকার আর ফাঁদ

শেষে মনে রাখো, FD প্রশ্ন তিন আকারে আসে। এক, FD দিয়ে সব candidate key বের করো। Essential attribute দিয়ে শুরু করো, closure হিসাব দেখাও। দুই, এই ভাঙন lossless আর preserving কিনা বলো। মিলের column key কিনা দেখো, প্রতিটা FD এক table এ মাপে কিনা দেখো। তিন, এই table normalize করো। FD লেখো, key বের করো, যাচাই করো, ভাঙো, আবার যাচাই করো। ফাঁদগুলো শুনে নাও। নমুনা data দেখে FD ধরে নেওয়া যাবে না। X থেকে Y মানে Y unique নয়, উল্টো FD ও নয়। Normal form শুধু primary key দিয়ে যাচাই করা যাবে না, সব candidate key আর সব FD দেখতে হয়। Prime মানে যেকোনো candidate key তে থাকা। Closure এক পাকে থামা যাবে না। BCNF সবসময় ভালো বলা যাবে না। Snapshot column কে violation বলা যাবে না, আগে তার FD দেখো। আর FD হাতে পেলে স্লোগান নয়, কাগজে হিসাব। এই হিসাবটা দেখাতে পারলেই theory প্রশ্নে তুমি আলাদা হয়ে যাবে।
