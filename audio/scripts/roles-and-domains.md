# Roles and Domains এর ফাঁক ভরাট

## [bn] মানচিত্রটা আগে বুঝে নাও

শোনো রিয়াজ, এই পর্বটা ফাঁক ভরাটের পর্ব।
একষট্টিটা role আর domain যাচাই করা হয়েছে।
ষোলোটা গভীর ছিল।
আঠাশটা পাতলা ছিল।
সতেরোটা একদম ছিল না।
সেই ফাঁকগুলোই এখন ভরছি।
যা গভীর ছিল তা আবার বলব না।
শুধু ইশারা দিয়ে যাব।
নিয়ম একটাই।
যে title তুমি ধরোনি তা দাবি করবে না।
কাছাকাছি প্রমাণ দেখাবে।
যে সংখ্যা মাপোনি তা বলবে না।
সীমা নিজে বললে বিশ্বাস বাড়ে।

## [en] The ladder in English

Senior owns a system.
Staff owns a problem across teams.
Principal owns a multi year bet for the company.
Years are a weak proxy.
Blast radius is the evidence.
Which teams depended on your decision.
What did you stop or merge.
Where is the written strategy.
I have not held a principal title.
Here is my nearest scope evidence.
That honesty wins rooms.

## [bn] Customer-এর সামনের চেয়ারগুলো

Solutions engineer বিক্রির আগে প্রমাণ করে।
Forward deployed engineer বিক্রির পরে বানিয়ে দেয়।
Solutions architect constraints থেকে design আঁকে।
Support engineer ভাঙা জিনিস থেকে pattern বের করে।
Consultant চুক্তিতে scope বাঁধে।
Founding engineer অনিশ্চয়তায় সব সামলায়।
POC-তে সাফল্যের মাপ আগে ঠিক করো।
Customer-এর নিজের data দিয়ে প্রমাণ করো।
যা পারো না তা আগেই বলো।
Roadmap-এর feature shipped বলে চালাবে না।
Founding role-এ runway জিজ্ঞেস করো।
Equity আর decision rights লিখিত নাও।

## [en] Customer facing lines

I prove fit on the customer data.
We agree the success bar before the proof of concept.
I name limits before they discover them.
I architect from constraints first.
Latency, data, compliance and cost.
The diagram is the last step.
Repeat tickets are product bugs with data attached.
I escalate with reproduction and impact.

## [bn] পাশের চেয়ারগুলো

SRE নির্ভরযোগ্যতাকে সংখ্যায় বাঁধে।
Error budget শেষ হলে feature থামে।
Platform দল পাকা রাস্তা বানায়।
Adoption-ই platform-এর সাফল্য।
Data engineer-এর pipeline idempotent হয়।
একই input, একই output।
Late data পরিষ্কারভাবে restate হয়।
Mobile মানে offline-first।
পুরনো version-এর user বহুদিন থাকে।
QA ঝুঁকি অনুযায়ী test করে।
Coverage শতাংশ দিয়ে নয়।
Security engineer threat model করে।
Tech lead সিদ্ধান্ত আর deadline দুটোই ধরে।
Product engineer user-এর ব্যথা থেকে শুরু করে।

## [en] Specialist chairs

When budget remains we ship.
When it burns we fix reliability first.
A platform wins by adoption.
My pipelines are idempotent and re-runnable.
On mobile I design offline first.
I test by risk, not by coverage percentage.
I claim my rows and name my limits.

## [bn] Networking-এর কঠিন সত্য

TCP পৌঁছানো আর ক্রমের নিশ্চয়তা দেয়।
UDP তাজা খবর দেয়, হারানো নিজে সামলাও।
Voice call-এ দেরি করা packet কাজে লাগে না।
DNS-এর খেলা TTL cache-এর।
Migration-এর আগে TTL কমিয়ে রাখো।
HTTP two এক connection-এ অনেক stream চালায়।
কিন্তু এক packet হারালে সব stream আটকায়।
HTTP three QUIC-এর উপর চলে।
হারানো packet শুধু নিজের stream আটকায়।
TLS one point three-তে handshake এক round trip।
Realtime মানেই WebSocket নয়।
একদিকের খবরে SSE যথেষ্ট হতে পারে।
দুইদিকের কথায় WebSocket।
ভেতরের service-এ typed gRPC।
Reconnect আর heartbeat পরিকল্পনা ছাড়া নয়।

## [en] Networking lines

I choose TCP when order matters.
I choose UDP when freshness beats completeness.
Before a DNS migration I lower the TTL.
HTTP three isolates loss per stream.
I pick the weakest realtime tool that fits.

## [bn] Operating system আর distributed

Process আলাদা বাড়ি।
Thread এক বাড়ির ঘর, ঝগড়া মানে race।
Async অপেক্ষা লুকায়, CPU-র খরচ লুকায় না।
Async মানে parallel নয়।
এই বাক্যটা senior screen-এ ফেলে দেয়।
Deadlock-এর শর্ত চারটা।
একটা ভাঙলেই মুক্তি।
Lock সবসময় একই ক্রমে নাও।
Partition হলে হয় consistency ছাড়ো।
নয়তো availability ছাড়ো।
Booking-এ consistency আগে।
Like-এ availability আগে।
Consensus মানে quorum-এর রাজি হওয়া।
তিন node-এর cluster একটা হারালেও চলে।
দুই node-এর cluster একটা হারালে থামতেই হয়।
নিজে Paxos বানাতে যাবে না।
Timeout মানে কাজটা সফল হতেও পারে।
তাই retry-তে idempotency key লাগে।
Event যাবে outbox দিয়ে।

## [en] Distributed lines

Processes isolate, threads share and race.
Async hides latency, not CPU cost.
CAP is a per operation choice during partitions.
I rely on quorum consensus through proven systems.
Retries carry idempotency keys.
Events go through an outbox.

## [bn] Data, search, geo, media, ভাষা

Raw data অপরিবর্তনীয় রাখো।
Transform পরীক্ষা করা model দিয়ে করো।
Kafka ঘটনার replayable log।
Spark বড় হিসাবের engine।
Airflow সময়সূচি আর নির্ভরতার মালিক।
Search index হলো derived view।
আসল সত্য database-এ থাকে।
Index আবার বানানো যায়, এটাই শর্ত।
Geo-তে আগে spatial index দিয়ে ছাঁকো।
তারপর exact distance মাপো।
বড় upload সরাসরি storage-এ যাবে।
App server দিয়ে নয়।
Transcode চলবে async queue-তে।
Status user দেখতে পাবে।
ভাষার কাজ শুরু থেকে আলাদা রাখো।
বাক্যের টুকরো জোড়া দিয়ে অনুবাদ হয় না।
টাকা float-এ রাখবে না।
তারিখ UTC-তে রাখো, locale-এ দেখাও।

## [en] Data lines

I land raw data immutably.
Kafka is the log, Spark the compute, Airflow the orchestrator.
The index is a rebuildable derived view.
Uploads go direct to object storage.
I externalise strings with proper plurals.

## [bn] Quality, product, craft

ঝুঁকি যেখানে, test সেখানে গভীর।
Flaky test মানে মালিকসহ bug।
Accessibility শুরু semantic HTML দিয়ে।
Keyboard দিয়ে পুরো flow চলতে হবে।
ARIA শেষ উপায়, প্রথম নয়।
LCP, INP, CLS তিনটা আলাদা রোগ।
Field data-ই সত্য, lab score নয়।
Cloud-এর খরচ unit দিয়ে মাপো।
Cost per order, cost per user।
Pattern-এর নাম পরে, সমস্যা আগে।
Review-তে style automate করো।
Block করো শুধু আসল ঝুঁকিতে।
Estimate range দিয়ে বলো।
Unknown-গুলোর নামসহ বলো।
Product sense মানে segment, ব্যথা, metric।
তারপর সবচেয়ে ছোট slice।
Funnel আর cohort একসাথে পড়ো।
A/B test-এ আগে metric ঠিক করো।
মাঝপথে peek করে জয় ঘোষণা নয়।
Growth-এ retention আগে।
ফুটো বালতিতে পানি ঢালবে না।

## [en] Quality and product lines

I place tests by risk and change rate.
Semantic HTML first, ARIA as last resort.
I manage performance with field data and budgets.
I estimate in ranges with named unknowns.
I start with a segment and a measurable pain.
I do not peek my way to a false win.

## [bn] বিশ্বাস, বাজার, বিশ্ব

Privacy মানে কম data রাখা।
কতদিন রাখবে তা আগে ঠিক করা।
মুছতে বললে সব store থেকে মোছা।
শুধু users table নয়।
আইনজীবী নও, সেটা নিজে বলো।
Open source-এ ব্যবহারকারী হিসেবে যাও।
ছোট fix, testসহ, ভদ্রভাবে।
Portfolio-র repo README থেকে চলতে হবে।
Branding মানে মাপা case study।
নিয়মিত, ভদ্রভাবে, একই জায়গায়।
Referral চাইলে forwardable প্রমাণ দাও।
অপরিচিতকে vouch করতে বলবে না।
Recruiter screen-এ fit যাচাই হয়।
Salary band, timeline, authorisation।
গভীরতা পরের round-এর জন্য রাখো।
মিথ্যা কখনো নয়।
Global offer-এ total comp দেখো।
Equity সাবধানে মূল্য দাও।
Contractor আর employee-র হিসাব আলাদা।
Sponsorship লিখিত যাচাই করো।
ধরে নেওয়া আর লুকানো, দুটোই বিপদ।
Remote-এ লেখা update-ই উপস্থিতি।
সিদ্ধান্ত log-এ কারণসহ রাখো।
Demo মানে সমস্যা থেকে ফলের গল্প।
Backup recording সবসময় হাতে রাখো।
On-call-এর মান page-এর মানে বোঝা যায়।
Heroics মানে process-এর bug।

## [en] Market and global lines

I minimise collection and design deletion early.
My pinned repos run from the README.
I ask for referrals with a forwardable proof blurb.
In recruiter screens I confirm fit, band and timeline.
I compare total compensation in writing.
I confirm sponsorship in writing early.
I write updates a teammate can act on while I sleep.
I demo problem to result, with a fallback ready.

## [bn] শেষ অনুশীলন

এবার চোখ বন্ধ করে বলো।
Senior থেকে principal, নব্বই সেকেন্ডে।
SRE-র চেয়ার থেকে একটা design।
Product-এর চেয়ার থেকে একই design।
CAP-এর পছন্দ booking আর like দিয়ে।
Pipeline-এ late data সামলানো।
Recruiter screen-এর ষাট সেকেন্ড।
দুটো offer-এর তুলনা মুখে মুখে।
যেখানে আটকাবে, সেখানেই আবার শুনবে।
ফাঁক আর তোমাকে খুঁজতে হবে না।
মানচিত্র এখন তোমার হাতে।
প্রমাণ যেখানে শক্ত, সেখানে আগে যাও।
পাশের চেয়ারের প্রশ্ন শান্তভাবে সামলাও।
সীমা সৎভাবে বলো।
এটাই senior আচরণ।
## [bn] অনুশীলন round 1

Round 1, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 1

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 2

Round 2, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 2

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 3

Round 3, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 3

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 4

Round 4, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 4

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 5

Round 5, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 5

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 6

Round 6, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 6

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 7

Round 7, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 7

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 8

Round 8, জোরে বলো, থামবে না।
Senior system-এর মালিক, staff দলসমূহের সমস্যার মালিক।
Error budget শেষ হলে reliability আগে।
Pipeline idempotent, late data restate হয়।
TCP ক্রমে, UDP তাজা খবরে।
Partition-এ operation অনুযায়ী পছন্দ।
Retry-তে idempotency key অবশ্যই।
ঝুঁকি যেখানে, test সেখানে।
Metric ছাড়া feature অন্ধ।
সীমা নিজে বলো, প্রমাণ দেখাও।

## [en] Practice round 8

Senior owns a system, staff owns a cross team problem.
When the error budget burns, reliability comes first.
Pipelines stay idempotent and backfillable.
Freshness or completeness, I name the trade off.
Retries carry idempotency keys, always.
I test by risk and measure by cohort.
Honest limits, real evidence, calm delivery.

## [bn] অনুশীলন round 9

Round 9, এবার চেয়ার বদলে বলো।
Senior চেয়ারে schema আর payment।
SRE চেয়ারে SLO আর error budget।
Product চেয়ারে segment আর metric।
Data চেয়ারে late payment restate।
Security চেয়ারে tenant isolation।
Cost চেয়ারে cost per booking।
তথ্য বদলাবে না, lens বদলাবে।
এটাই adjacent role defence।

## [en] Practice round 9

Same system, five chairs, same facts.
Booking success is the reliability signal.
Completed bookings is the product metric.
Tenant isolation is the top security threat.
Cost per booking keeps scale honest.

## [bn] Hostile follow-up, চাপের প্রশ্ন

এবার চাপের প্রশ্ন শোনো।
Interviewer বলবে, তুমি তো staff নও, SRE নও, data engineer ও নও।
তাহলে এত role নিয়ে কথা বলছ কেন।
ভয় পাবে না, title দাবি করবে না।
বলবে, আমি title দাবি করছি না।
আমি দেখাচ্ছি একই system কে পাশের চেয়ার থেকে কীভাবে দেখি।
কারণ senior engineer কে SRE, product আর security এর সঙ্গে কাজ করতে হয়।
প্রমাণ ছাড়া বড় কথা বলবে না।
নিজের আসল কাজের উদাহরণ দেবে, সীমাটা নিজেই বলবে।

## [en] Hostile follow-up

You are not staff, not SRE, not a data engineer. Why talk about those roles?
I am not claiming those titles.
I am showing how I see the same system from the adjacent chairs.
A senior engineer works with SRE, product, data, and security every week.
Here is my nearest real evidence, and here is my honest limit.
That is the whole answer. Calm, specific, no bluff.
