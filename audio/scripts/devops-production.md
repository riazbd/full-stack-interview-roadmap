# DevOps আর Production

## [bn] শুরু করার আগে ক্রমটা বুঝে নাও

শোনো রিয়াজ, এই ঘরটা বাড়ির caretaker এর ঘর।
এখানে চাবি আছে, generator আছে, logbook আছে।
রাত তিনটায় বাড়ি বাঁচানোর সব জিনিস এখানে।
DevOps মানে শুধু server এ code পাঠানো নয়।
DevOps মানে আসল user এর কাছে software নির্ভরযোগ্যভাবে চালানো।
আর সেটা প্রমাণ করা automation, monitoring আর নিরাপদ release দিয়ে।
Laptop এ চললেই কাজ শেষ নয়।
ক্রমটা গুরুত্বপূর্ণ, লাফ দেবে না।
আগে Docker দিয়ে app বাঁধবে।
তারপর CI আর CD দিয়ে পাঠানো স্বয়ংক্রিয় করবে।
তারপর Linux server চালানো শিখবে।
তারপর downtime ছাড়া deploy।
তারপর env, config আর secret।
তারপর Nginx নামের সামনের দরজা।
তারপর monitoring, মানে user বলার আগেই জানা app অসুস্থ।
তারপর incident সামলানো, backup, Redis, connection pooling, scaling, আর সবশেষে খরচের হিসাব।
শুরুতেই Kubernetes এর নাম নেবে না।
একটা মেশিনে না কুলালে তবেই ওটা ভাববে।

## [bn] Docker কী সমস্যা সমাধান করে

সবচেয়ে পরিচিত কথা হলো, আমার machine এ তো চলছিল।
তোমার laptop এ Node এর এক version, server এ আরেক version।
তাই app ভাঙে।
Docker এই সমস্যাটা শেষ করে।
Docker app এর সঙ্গে তার পরিবেশটাও বেঁধে দেয়।
Node এর ঠিক version, system library, দরকারি file, সব একসাথে।
এই বাঁধা জিনিসটার নাম image।
তুমি একটা Dockerfile লেখো, সেটা হলো রেসিপি।
Build করলে image তৈরি হয়।
Run করলে সেই image এর একটা চলমান রূপ ওঠে, তার নাম container।
যেখানে Docker আছে, সেখানেই একইভাবে চলবে।
তাই যেটা পরীক্ষা করলে, সেটাই server এ যাবে।
প্রায় সব backend service এ Docker ব্যবহার করা যায়।
Local এ database আর Redis চালাতেও সুবিধা।
কিন্তু ছোট static site এর জন্য দরকার নেই।
যেখানে platform নিজেই packaging করে দেয়, সেখানেও বাড়তি কাজ।
এবার image, container আর virtual machine এর পার্থক্য বোঝো।
Image হলো ছাঁচ, বা রেসিপি, বা জমিয়ে রাখা ছবি।
Container হলো সেই ছাঁচে বানানো চলমান জিনিস।
একটা image থেকে অনেক container চলতে পারে।
Virtual machine হলো পুরো একটা আলাদা computer, নিজের operating system সহ।
তাই সেটা ভারী, উঠতে সময় লাগে।
Container host এর kernel ভাগ করে নেয়।
তাই সেকেন্ডের ভগ্নাংশে ওঠে, কম RAM খায়।
কিন্তু isolation, মানে আলাদা থাকার শক্তি, virtual machine এ বেশি।
অচেনা code চালাতে হলে বা অন্য kernel লাগলে virtual machine দরকার।
তোমার VPS নিজেই একটা virtual machine।
তার ভেতরে container চলে।
তিনটা API container একটা VPS এ চালানো সস্তা।
তিনটা virtual machine চালালে তিনটা operating system এর RAM নষ্ট হবে।
ফাঁদটা মনে রাখো।
Docker কে virtual machine বলবে না।
Container কে হালকা virtual machine বললে সঙ্গে সঙ্গে kernel ভাগ করার কথাটা যোগ করবে।

## [en] Interview line

Docker makes the environment part of the deliverable, so the artifact I test is the artifact I deploy. An image is the template, a container is a running instance, and unlike a VM it shares the host kernel, so it starts fast and stays light.

## [bn] এই দুই লাইনের মানে

প্রথম লাইনের মানে, Docker পরিবেশটাকেই পণ্যের অংশ বানিয়ে দেয়।
তাই যেটা পরীক্ষা করি, সেটাই deploy করি।
দ্বিতীয় লাইনের মানে, image ছাঁচ, container তার চলমান রূপ।
আর virtual machine এর মতো নয় বলে host kernel ভাগ করে দ্রুত ওঠে, হালকা থাকে।

## [bn] Layer, cache আর multi stage build

Dockerfile এর প্রতিটা ধাপ একটা layer।
Layer মানে file বদলের একটা জমিয়ে রাখা ছবি।
আগের layer না বদলালে সেটা cache থেকে আসে।
এখানেই বুদ্ধিটা।
আগে package এর তালিকাটা copy করো।
তারপর dependency install করো।
সবার শেষে নিজের source code copy করো।
কারণ source code প্রতিটা commit এ বদলায়।
কিন্তু dependency তালিকা কদাচিৎ বদলায়।
উল্টো করলে প্রতিবার পুরো install আবার চলবে।
Build চার মিনিট থেকে বিশ সেকেন্ডে নামতে পারে শুধু এই ক্রমের জন্য।
আরেকটা জিনিস ভুলবে না, dockerignore file।
ওটা না থাকলে node modules, git এর ইতিহাস, এমনকি env file ও image এ ঢুকে যাবে।
ধীরও হবে, secret ও ফাঁস হবে।
এবার multi stage build।
প্রথম stage এ compiler সহ build করো।
দ্বিতীয় ছোট stage এ শুধু তৈরি ফলটা নাও।
Build এর যন্ত্রপাতি production image এ থাকবে না।
Image এক গিগাবাইট থেকে দুই তিনশো মেগাবাইটে নামতে পারে।
Deploy দ্রুত হয়।
Rollback ও দ্রুত হয়।
আক্রমণকারীর হাতে যন্ত্রপাতিও কম থাকে।
আর container এর ভেতরে root হিসেবে চালাবে না।
সাধারণ user হিসেবে চালাবে।
App দখল হলেও ক্ষতি সীমিত থাকবে।

## [en] Interview line

I order Dockerfile steps from least to most volatile so dependency layers stay cached and builds stay fast. Multi-stage builds keep build tools out of the production image, so it is smaller, faster to ship, and safer.

## [bn] এই দুই লাইনের মানে

প্রথমটার মানে, কম বদলানো ধাপ আগে, বেশি বদলানো ধাপ পরে সাজাই।
তাই dependency layer cache এ থাকে, build দ্রুত হয়।
দ্বিতীয়টার মানে, build এর যন্ত্রপাতি production image এর বাইরে থাকে।
তাই image ছোট, পাঠাতে দ্রুত, নিরাপদ।

## [bn] Compose, volume, tag আর healthcheck

Docker Compose হলো একটা YAML file।
ওখানে app, Postgres, Redis, worker, সব লেখা থাকে।
একটা command দিলেই পুরো stack ওঠে।
নতুন developer এর একদিনের setup মিনিটে হয়ে যায়।
Compose এর ভেতরে service এর নামই hostname হিসেবে কাজ করে।
Database এর নাম দিলেই app তাকে খুঁজে পায়।
কিন্তু Compose অনেক মেশিনের orchestrator নয়।
এক মেশিনে না কুলালে তখন Kubernetes এর কথা আসে।
Production এ Compose ব্যবহার করলে restart policy আর healthcheck দিতেই হবে।
Secret YAML file এ লিখে git এ পাঠাবে না।
আরেকটা ফাঁদ, depends on মানে container শুরু হয়েছে, Postgres তৈরি হয়েছে এমন নয়।
App কে boot এর সময় database connection আবার চেষ্টা করতে হবে।
এবার volume।
Container মুছলে তার ভেতরের data ও মুছে যায়।
Volume বাইরে থাকে, তাই Postgres এর data বাঁচে।
Named volume database এর জন্য।
Bind mount local এ code বদল সঙ্গে সঙ্গে দেখার জন্য।
Tmpfs RAM এ থাকে, অস্থায়ী জিনিসের জন্য।
User এর upload করা file এক server এর disk এ রাখবে না।
দ্বিতীয় server এলে অর্ধেক file খুঁজে পাওয়া যাবে না।
ওগুলো object storage এ রাখবে।
আর মনে রাখো, volume backup নয়।
এবার tag আর rollback।
প্রতিটা image এ git SHA এর tag দাও।
নতুন release ভাঙলে আগের tag টা চালালেই rollback।
চাপের মধ্যে বসে debug করতে হয় না।
Latest tag দিয়ে কোনটা চলছে বোঝা যায় না।
Production server এ বসে source থেকে build ও করবে না।
ওটা পরীক্ষা না করা জিনিস।
সবশেষে healthcheck।
Process চলছে মানেই সুস্থ নয়।
Database এ পৌঁছাতে না পারলেও process থাকে।
Liveness বলে process আছে।
Readiness বলে সে সত্যিই traffic নিতে পারবে।
Deploy এর সময় traffic তখনই যাবে, যখন readiness ঠিক বলবে।
Health endpoint সবসময় ঠিক আছে বললে সেটা কিছুই প্রমাণ করে না।
আবার healthcheck এ ভারী query চালালে সেটাই load হয়ে যাবে।

## [en] Interview line

Compose gives the whole team an identical local stack with one command. Containers are disposable, so state lives in volumes or external services. Every deploy is an immutable image tagged with the git SHA, so rollback is just running the previous tag. Liveness says the process exists, readiness says it can serve traffic.

## [bn] এই লাইনগুলোর মানে

Compose এক command এ সবার জন্য একই local stack দেয়।
Container ফেলে দেওয়ার জিনিস, তাই অবস্থা volume বা বাইরের service এ থাকে।
প্রতিটা deploy git SHA দিয়ে tag করা অপরিবর্তনীয় image।
তাই rollback মানে আগের tag টা চালানো।
Liveness বলে process আছে, readiness বলে traffic নিতে পারবে।
Deploy আর load balancer readiness কেই বিশ্বাস করবে।

## [bn] CI আর CD

CI মানে প্রতিটা পরিবর্তন নিজে থেকে পরীক্ষা করা।
Pull request খুললেই test, lint আর typecheck চলবে।
লাল হলে merge হবে না।
CD এর দুটো মানে আছে।
Continuous delivery মানে deploy করার মতো release নিজে থেকে তৈরি, কিন্তু মানুষ বোতাম টেপে।
Continuous deployment মানে সব পরীক্ষা পাস করলে নিজে থেকেই production এ যায়।
কোনটা নেবে, সেটা দলের ঝুঁকির উপর নির্ভর করে।
ERP বা টাকার কাজে অনুমতির ধাপ থাকা ভালো।
মাসে একবার বড় release ই বিপদের উৎস।
ছোট ছোট পরিবর্তন, ঘন ঘন পরীক্ষা, এটাই নিরাপদ।
ভুলটা pull request এ ধরা পড়লে দশ মিনিটে ঠিক হয়।
Production এ ধরা পড়লে payroll আটকে যায়।
শুধু build হয়, test হয় না, সেটা CI নয়।
আর pipeline ত্রিশ মিনিট লাগলে developer রা আর অপেক্ষা করে না, বিশ্বাসও করে না।
এবার senior প্রশ্ন, একটা full stack SaaS এর pipeline সাজাও।
ক্রমটা মুখস্থ রাখো।
প্রথমে pull request এ lint, typecheck, unit test আর build।
Branch protection থাকবে, লাল হলে merge নয়, review লাগবে।
Main এ merge হলে git SHA tag দিয়ে image build হবে।
Registry তে পাঠানো হবে, দুর্বলতা scan হবে।
আসল Postgres আর Redis দিয়ে integration test চলবে।
তারপর staging এ সেই একই image যাবে।
Migration চলবে, smoke test চলবে, মানে login, tenant তৈরি, মূল API ঠিক আছে কিনা।
তারপর অনুমতি নিয়ে production।
সেই একই image, আবার build নয়।
Migration সাবধানে, queue worker restart, healthcheck এর বাধা পার হয়ে traffic।
তারপর পনেরো থেকে ত্রিশ মিনিট error rate আর latency এর dashboard দেখবে।
Rollback মানে আগের image tag এক command এ।
মূল নিয়মটা এক বাক্যে মনে রাখো।
একবার build করে সেই একই image staging থেকে production এ নাও।
Production এর জন্য আবার build করলে যেটা পরীক্ষা করলে, সেটা আর পাঠানো হলো না।
আর queue worker পুরনো code চালিয়ে যাচ্ছে কিনা, সেটা ভুলবে না।
Laravel এ queue restart লাগে, Node worker এরও restart লাগে।
শুক্রবার সন্ধ্যায় কেউ dashboard না দেখলে deploy দেবে না।

## [en] Interview line

CI proves every change is safe to merge. CD proves it is safe to ship, with the approval gate matched to the team's risk. Build once, test the exact image, promote that same image through staging to production, with a tested rollback path.

## [bn] এই লাইনগুলোর মানে

CI প্রমাণ করে পরিবর্তনটা merge করা নিরাপদ।
CD প্রমাণ করে পাঠানো নিরাপদ, অনুমতির ধাপটা দলের ঝুঁকি অনুযায়ী।
একবার build, সেই image ই পরীক্ষা, সেই একই image staging থেকে production এ, পরীক্ষা করা rollback পথ সহ।

## [bn] Migration আর feature flag

Deploy এর সময় পুরনো আর নতুন code একসাথে চলে।
Column এর নাম এক ধাপে বদলালে পুরনো instance গুলো ভেঙে পড়বে।
তাই expand contract পদ্ধতি।
আগে নতুন column যোগ করো।
নতুন code দুই জায়গাতেই লিখুক, পড়ার সময় নতুনটা না থাকলে পুরনোটা দেখুক।
তারপর batch ধরে পুরনো data ভরে দাও।
পরের release এ পুরনো column ফেলে দাও।
বড় table এ index বানানোর সময় Postgres এ concurrently বানাবে, যাতে লেখা আটকে না যায়।
ছোট app এ অল্প downtime চললে সহজ পথও চলতে পারে, সেটা সৎভাবে বলবে।
কিন্তু zero downtime চাইলে expand contract বাধ্যতামূলক।
ঝুঁকির migration এর আগে backup নেবে।
ভিড়ের সময় বড় table এ লম্বা lock বসাবে না।
এবার feature flag।
Code পাঠানো আর feature চালু করা আলাদা করো।
Flag হলো একটা switch, deploy ছাড়াই feature চালু বা বন্ধ করা যায়।
এক tenant এর জন্য চালু করে দেখো।
সমস্যা হলে switch বন্ধ, rollback deploy লাগবে না।
শতাংশ হিসেবেও চালু করা যায়।
কিন্তু flag test এর বিকল্প নয়।
পুরনো flag জমিয়ে রাখলে code পরীক্ষা করা যায় না।
প্রতিটা flag এর মালিক আর সরানোর তারিখ থাকতে হবে।

## [en] Interview line

Migrations are expand and contract so old and new code can run side by side during the deploy. Feature flags separate deploying code from releasing behaviour, which makes rollout and incident response much safer.

## [bn] এই লাইনগুলোর মানে

Migration expand contract, যাতে deploy এর সময় পুরনো আর নতুন code পাশাপাশি চলতে পারে।
Feature flag code deploy করা আর আচরণ চালু করা আলাদা করে।
তাই rollout আর বিপদ সামলানো অনেক নিরাপদ।

## [bn] Linux, অসুস্থ server এ প্রথম পরীক্ষা

Server অসুস্থ হলে SSH করে ঢুকবে।
আতঙ্ক ছাড়া পাঁচটা জিনিস দেখবে।
Disk ভরেছে কিনা।
RAM কতটা বাকি।
কোন process চলছে, CPU কে খাচ্ছে।
কোন port খোলা আছে।
আর শেষ একশো লাইন log।
বেশিরভাগ site down আসলে disk ভরে যাওয়া।
Log ঘোরানো না হলে disk ভরে, service মরে।
Command গুলো মুখস্থ রাখো।
Disk দেখতে df, RAM দেখতে free, process দেখতে ps আর top।
Port দেখতে ss, log দেখতে tail আর journalctl।
Log এর মধ্যে error খুঁজতে grep।
Service এর অবস্থা দেখতে systemctl।
নিজের app এর health নিজে curl করে দেখবে।
আগে triage, মানে আগে কী দেখব সেটা ঠিক করা, তারপর বদলানো।
Permission ঠিক করতে গিয়ে সবাইকে সব অধিকার দিয়ে দেবে না।
ওটা দরজা খুলে দেওয়া।
ঠিক মালিক আর কম অধিকারই সমাধান।
Secret file এ শুধু মালিকের পড়ার অধিকার থাকবে।
এবার signal আর graceful shutdown।
SIGTERM মানে ভদ্রভাবে থামো।
চলমান request শেষ করে, database connection বন্ধ করে, তারপর বের হও।
Kill nine মানে তখনই মরো, কোনো পরিষ্কার করার সুযোগ নেই।
মাঝপথে payment কেটে যেতে পারে।
Deploy এর সময় প্রথমটাই চাই।
App SIGTERM শুনবে, নতুন request নেওয়া বন্ধ করবে, চলমানগুলো শেষ করবে।
অনেকক্ষণ ঝুলে থাকলেও চলবে না, timeout থাকতে হবে।
Laravel worker এর ক্ষেত্রে queue restart চলমান job শেষ হতে দেয়।

## [en] Interview line

My first checks on a sick server are disk, memory, processes, ports, and the last hundred log lines. On SIGTERM the app drains in-flight work and closes connections, so deploys do not drop requests.

## [bn] এই লাইনগুলোর মানে

অসুস্থ server এ আমার প্রথম পরীক্ষা disk, memory, process, port, আর শেষ একশো লাইন log।
SIGTERM এলে app চলমান কাজ শেষ করে connection বন্ধ করে।
তাই deploy এ request হারায় না।

## [bn] Permission, SSH আর supervisor

App root হিসেবে চালাবে না।
SSH তে password বন্ধ করে key ব্যবহার করবে।
Private key তোমার machine এ, public key server এ।
Server internet এ উঠলেই password অনুমানের চেষ্টা শুরু হয়ে যায়।
Root login বন্ধ রাখবে, দরকারে sudo ব্যবহার করবে।
Firewall এ শুধু দরকারি port খুলবে।
SSH এর port, আর web এর দুটো port, ব্যাস।
Private key বা env file কখনো git এ পাঠাবে না।
ভুলে গেলে সঙ্গে সঙ্গে বদলে ফেলবে, কারণ git এর ইতিহাস মনে রাখে।
এবার supervisor।
শুধু background এ node চালিয়ে দিলে reboot এ app আর উঠবে না।
Crash হলে কেউ আবার চালাবে না।
Log হারিয়ে যাবে।
Systemd এই পাহারাদারের কাজ করে।
Boot এ চালু করে, crash হলে আবার ওঠায়, log জমিয়ে রাখে।
PM2 ও একই ধরনের কাজ করে Node এর জন্য।
Docker থাকলে container এর restart policy এই কাজটা করে।
শুধু web app নয়, worker আর scheduler এরও পাহারাদার লাগবে।
রাতে server reboot হলে সব নিজে উঠে আসবে, তিনটায় ফোন আসবে না।

## [en] Interview line

Non-root app user, key-only SSH, minimal open ports, and strict permissions on secrets prevent most server compromises. Production processes run under a supervisor that restarts them on crash and boot.

## [bn] এই লাইনগুলোর মানে

Root নয় এমন app user, শুধু key দিয়ে SSH, কম খোলা port, secret এ কড়া permission।
এই বিরক্তিকর মূলনীতিগুলোই বেশিরভাগ দখল ঠেকায়।
Production process supervisor এর অধীনে চলে, crash আর boot এ নিজে ওঠে।
হাতে চালানো background job কখনো নয়।

## [bn] Deploy এর তিন উপায় আর zero downtime

Downtime ছাড়া নতুন code পাঠানোর তিন উপায় আছে।
Rolling মানে instance একটা একটা করে বদলানো।
পুরনো আর নতুন কিছুক্ষণ একসাথে চলে।
Blue green মানে পুরো নতুন পরিবেশ তৈরি করে traffic ঘুরিয়ে দেওয়া।
ফেরত আসাও তত দ্রুত।
কিন্তু দ্বিগুণ খরচ লাগে কিছুক্ষণের জন্য।
Canary মানে এক থেকে পাঁচ শতাংশ traffic নতুনটায় দিয়ে metrics দেখা।
ভালো হলে ধীরে ধীরে বাড়ানো, খারাপ হলে নিজে থেকে ফেরত।
Voice receptionist এর ক্ষেত্রে অল্প কিছু call নতুন version এ পাঠিয়ে দেখা যায়।
কোনটা বাছবে, খরচ আর ঝুঁকি অনুযায়ী।
সাধারণ release এ rolling।
ঝুঁকির পরিবর্তনে canary।
তাৎক্ষণিক rollback দ্বিগুণ খরচের যোগ্য হলে blue green।
একটা ছোট VPS এ অল্প restart মেনে নেওয়া যায়, সেই হিসাবটা সৎভাবে বলবে।
কিন্তু একটাই instance restart করে zero downtime দাবি করবে না।
Zero downtime কোনো tool এর গুণ নয়, app এর গুণ।
Instance গুলো stateless হতে হবে, মানে যেকোনো instance যেকোনো request নিতে পারবে।
Session Redis বা database এ থাকবে, memory তে নয়।
File object storage এ থাকবে।
Migration পেছনের সঙ্গে মিলতে হবে।
Readiness check থাকতে হবে।
ভদ্রভাবে থামতে জানতে হবে।
অফিসের ERP রাতে deploy দিলে ছোট window চলতে পারে।
সারা বিশ্বের tenant থাকলে সত্যিকারের zero downtime লাগবে।

## [en] Interview line

Rolling is my default, canary when the change is risky, blue-green when instant rollback is worth double capacity. Zero downtime is a property of stateless instances plus compatible migrations plus readiness checks.

## [bn] এই লাইনগুলোর মানে

Rolling আমার স্বাভাবিক পছন্দ, ঝুঁকির পরিবর্তনে canary।
তাৎক্ষণিক rollback দ্বিগুণ খরচের যোগ্য হলে blue green।
Zero downtime stateless instance, মেলা migration আর readiness check এর ফল।
Deploy tool টাই সহজ অংশ।

## [bn] Env, config আর secret

একই image সব জায়গায় চলবে।
পার্থক্য শুধু environment variable এ।
Database এর ঠিকানা, API key, log এর মাত্রা, এসব code এ লিখবে না, env থেকে নেবে।
দরকারি variable না থাকলে app শুরুতেই স্পষ্ট error দিয়ে থামুক।
চুপচাপ ভুলভাবে চলার চেয়ে থামা ভালো।
Repo তে env example file রাখবে, ভুয়া মান দিয়ে।
Staging এ staging database আর sandbox payment key থাকবে।
তাহলে ভুল করে আসল card এ টাকা কাটবে না।
সবচেয়ে বড় ফাঁদটা শোনো।
Frontend এর public variable browser এ যায়।
ওখানে secret রাখলে সবার কাছে পৌঁছে গেল।
এবার secret সামলানো।
Secret manager এ রাখো, চলার সময় ঢুকিয়ে দাও।
প্রতি পরিবেশে আলাদা key।
কারো চাকরি ছাড়লে বা ফাঁসের সন্দেহ হলে বদলে ফেলো।
CI এর log এ secret ঢেকে রাখো।
Repo তে ভুলে secret গেছে কিনা scan করো।
Public repo তে AI key ফাঁস হলে মিনিটের মধ্যে bot এসে বিল উড়িয়ে দেয়।
তাই খরচের সীমা আর scanning দুটোই রাখো।
Commit মুছে ফেললেই key নিরাপদ হয় না, বদলাতেই হবে।
Authorization header সহ পুরো request log করবে না।
ছোট দলে platform এর env setting আর শৃঙ্খলাই যথেষ্ট।
বড় দলে Vault এর মতো ব্যবস্থা লাগতে পারে।

## [en] Interview line

Build once, configure per environment through env vars, and fail fast if required config is missing. Secrets live in a manager, are injected at runtime, scoped per environment, and rotated, never in git, images, or logs.

## [bn] এই লাইনগুলোর মানে

একবার build, প্রতি পরিবেশে env variable দিয়ে config।
দরকারি config না থাকলে শুরুতেই থামা।
Secret manager এ থাকে, চলার সময় ঢোকে, প্রতি পরিবেশে আলাদা, নিয়মিত বদলানো হয়।
Git, image বা log এ কখনো নয়।

## [bn] Nginx আর HTTPS

Nginx সামনের দরজা।
User Nginx এর সঙ্গে কথা বলে নিরাপদ port এ।
Nginx ভেতরে app এর port এ পাঠিয়ে দেয়।
এটাকে reverse proxy বলে।
Forward proxy উল্টোটা, সেটা client এর সামনে থাকে।
Nginx HTTPS সামলায়, static file দ্রুত দেয়, gzip করে।
Rate limit বসায়, বড় request আটকায়।
একাধিক app instance এর মধ্যে load ভাগ করে।
ভেতরের গঠন বাইরে থেকে লুকিয়ে রাখে।
Laravel এর ক্ষেত্রে Nginx আর PHP FPM মিলে কাজ করে।
WebSocket এর জন্য আলাদা header এর ব্যবস্থা লাগে।
সবচেয়ে জরুরি ফাঁদটা মনে রাখো।
Forwarded header না পাঠালে app সব user কেই নিজের machine ভাববে।
তখন rate limit আর log দুটোই অর্থহীন হবে।
আর https এর পেছনে থেকেও app http ঠিকানা বানিয়ে ফেলবে।
App এর port সরাসরি internet এ খুলে রাখবে না।
তাহলে Nginx এর সব সুরক্ষা পাশ কাটিয়ে যাওয়া যায়।
এবার HTTPS আর TLS।
TLS traffic গোপন করে, আর certificate দিয়ে প্রমাণ করে server টা আসলেই সে।
Let's Encrypt এর certificate বিনামূল্যে, নিজে থেকে নবায়ন হয়।
মেয়াদ শেষ হলে app সুস্থ থাকলেও site বন্ধ দেখায়।
তাই মেয়াদ শেষের আগেই alert রাখো।
আশি port থেকে নিরাপদ port এ পাঠিয়ে দাও, HSTS header দাও।
Code এ certificate যাচাই বন্ধ করে দেবে না।
ওটা মাঝখানে ঢুকে পড়ার দরজা খুলে দেয়।

## [en] Interview line

Nginx is the front door: TLS, static files, rate limits, and load balancing, while the app stays on an internal port. TLS everywhere public, automated renewal, and an alert before expiry.

## [bn] এই লাইনগুলোর মানে

Nginx সামনের দরজা, TLS, static file, rate limit, load balancing।
App ভেতরের port এ থাকে।
সবার জন্য খোলা জায়গায় TLS, স্বয়ংক্রিয় নবায়ন, মেয়াদের আগে alert।
মেয়াদ শেষ certificate নিজের তৈরি বিপদ।

## [bn] Monitoring, logs metrics traces আর alert

User বলার আগেই জানতে হবে app অসুস্থ।
তিনটা জিনিস লাগবে।
Log হলো প্রতিটা ঘটনার বিবরণ, সময় সহ।
Metrics হলো সময়ের সঙ্গে সংখ্যা, যেমন প্রতি সেকেন্ডে request, error এর শতাংশ, queue কত লম্বা।
Trace হলো একটা request এর পুরো যাত্রা, কোন ধাপে কত সময় গেল।
সহজ করে মনে রাখো।
Metrics বলে কিছু খারাপ হয়েছে।
Trace বলে কোথায় খারাপ হয়েছে।
Log বলে কেন খারাপ হয়েছে।
Voice call ধীর হলে trace ই বলে দেবে শোনা, ভাবা, নাকি বলা, কোন ধাপ দেরি করছে।
Log গুলো গোছানো JSON আকারে রাখবে।
প্রতিটাতে request এর পরিচয় আর tenant এর পরিচয় থাকবে।
Secret বা ব্যক্তিগত তথ্য log এ রাখবে না।
Log শুধু server এর disk এ রাখলে container মরলে log ও হারাবে।
বাইরে পাঠাবে, ঘোরাবে, মেয়াদ বাঁধবে।
শুরুতে ভালো log, uptime check আর Sentry এর মতো error tracker ই যথেষ্ট।
বড় ব্যবস্থা বানিয়ে কেউ না দেখলে লাভ নেই।
এবার alert।
CPU দেখে alert দিলে অকারণে ঘুম ভাঙবে।
Error rate না দেখলে user ই তোমার monitoring।
চারটা golden signal মনে রাখো।
Latency, traffic, errors, আর saturation, মানে resource কতটা ভরে গেছে।
Alert দেবে user এর লক্ষণে।
Error rate, p95 latency, queue এর বয়স, disk এর জায়গা, certificate এর মেয়াদ, ব্যর্থ job, payment এর ব্যর্থতা।
SLO মানে নিজের লক্ষ্য, যেমন মাসে নিরানব্বই দশমিক নয় শতাংশ request সফল হবে।
প্রতিটা alert এর সঙ্গে runbook থাকতে হবে, মানে কী করতে হবে তার লেখা নির্দেশ।
Runbook না থাকলে সেই alert মুছে ফেলো।
ঘুম ভাঙানো alert শুধু user ক্ষতিগ্রস্ত হলেই আসবে।
ধীরে বাড়তে থাকা সমস্যা dashboard এ থাকবে।
দুইশো alert কেউ পড়ে না, সেটা monitoring নয়, শব্দ।

## [en] Interview line

Metrics detect, traces locate, logs explain, and I instrument all three with a shared request ID. I alert on user-facing symptoms, and every alert has a runbook, or it gets deleted.

## [bn] এই লাইনগুলোর মানে

Metrics ধরে, traces জায়গা দেখায়, logs ব্যাখ্যা করে।
তিনটাতেই একই request পরিচয় রাখি।
User এর লক্ষণে alert দিই, প্রতিটা alert এর runbook আছে, নাহলে মুছে ফেলি।

## [bn] p50 p95 p99, গড় কেন নয়

গড় কষ্টটা লুকিয়ে রাখে।
নিরানব্বইটা request দ্রুত, একটা দশ সেকেন্ডের।
গড় দেখাবে সব ঠিক আছে।
কিন্তু ওই একজন আসল মানুষ দশ সেকেন্ড অপেক্ষা করেছে।
p95 মানে একশো জনের পঁচানব্বই জন এর চেয়ে দ্রুত পেয়েছে।
বাকি পাঁচ জন ধীর পেয়েছে।
p50 হলো মাঝখানের সাধারণ অভিজ্ঞতা।
p99 হলো সবচেয়ে ধীর এক শতাংশ।
বড় system এ p99 মানেই প্রতিদিন অনেক আসল user।
Voice AI তে এই ধীর প্রান্তটাই জীবন মরণ।
Dashboard এ p50, p95, p99 তিনটাই রাখবে।
SLO বাঁধবে p95 দিয়ে।
ধীর প্রান্তের কারণ খুঁজবে, যেমন garbage collection এর থামা, lock এর অপেক্ষা, ঠান্ডা শুরু, বা provider এর ধীরগতি।
গড় শুধু মোট হিসাবের জন্য চলতে পারে, latency এর জন্য নয়।
Senior interview তে গড় latency দিয়ে প্রমাণ দিতে যাবে না।

## [en] Interview line

I judge latency by p95 and p99, because averages hide exactly the users who are suffering.

## [bn] এই লাইনের মানে

Latency বিচার করি p95 আর p99 দিয়ে।
কারণ গড় ঠিক সেই user দের লুকিয়ে রাখে, যারা কষ্ট পাচ্ছে।

## [bn] Production ভেঙে গেলে কী করবে

ক্রমটা মুখস্থ রাখো।
আগে নিশ্চিত হও কী ভেঙেছে, কার জন্য, কখন থেকে।
Dashboard, error tracker আর শেষ deploy টা দেখো।
বেশিরভাগ বিপদ কোনো না কোনো পরিবর্তনের পরেই আসে।
তারপর আগে ক্ষতি থামাও।
Rollback করো, flag বন্ধ করো, instance বাড়াও, বা বিকল্প চালু করো।
User অপেক্ষা করছে, তখন বসে কারণ খোঁজা বীরত্ব নয়।
তারপর সবাইকে জানাও।
কী জানো, ক্ষতি কতটা, পরের খবর কখন দেবে।
চুপ থাকবে না, দোষারোপও করবে না।
তারপর প্রমাণ ধরে কারণ খোঁজো।
শুরুর সময়ের আশেপাশের log, metrics আর trace দেখো।
একটা ধারণা বানাও, পরীক্ষা করো।
তারপর সবচেয়ে ছোট নিরাপদ ঠিকটা করো।
Metrics স্বাভাবিক হলো কিনা দেখো।
সবশেষে postmortem লেখো।
সময়রেখা, আসল কারণ, আর দায়িত্বসহ কাজের তালিকা।
দোষারোপ ছাড়া, কিন্তু দায়িত্ব সহ।
একসাথে অনেক অপরীক্ষিত পরিবর্তন করবে না।
তাহলে কোনটা ঠিক করল আর কোনটা ভাঙল, বুঝবে না।
Production server এ বসে code বদলাবে না।
এবার runbook আর postmortem আলাদা করে বোঝো।
Runbook হলো জানা বিপদের ধাপে ধাপে নির্দেশ।
রাত তিনটায় মাথা কাজ করে না বলে দিনের বেলার ভাবনা লিখে রাখা।
Alert এর সঙ্গে runbook এর link থাকবে।
নতুন সদস্য একা stuck worker এর alert সামলাতে পারলে senior এর ঘুম ভাঙবে না।
Postmortem এ মানুষের ভুল লিখে থামলে চলবে না।
ব্যবস্থাটা কেন ভুলটা হতে দিল, সেটা ঠিক করো।
Guardrail, test বা alert, কিছু একটা বদলাতেই হবে।

## [en] Interview line

Mitigate first, rollback or flag off, communicate early, then diagnose with evidence and write a blameless postmortem. Every paging alert links a runbook, and every major incident ends in a postmortem with owned action items.

## [bn] এই লাইনগুলোর মানে

আগে সামলাই, rollback বা flag বন্ধ, তাড়াতাড়ি জানাই।
তারপর প্রমাণ ধরে নির্ণয় আর দোষারোপহীন postmortem।
প্রতিটা জাগানো alert এর সঙ্গে runbook।
প্রতিটা বড় বিপদের শেষে দায়িত্বসহ কাজের তালিকা।

## [bn] Backup, PITR, RPO, RTO আর restore drill

Backup পরীক্ষা না করলে সেটা আশা, backup নয়।
নিজে থেকে হবে, server এর বাইরে যাবে, encrypted থাকবে।
ব্যর্থ হলে alert আসবে।
একই disk এ রাখলে disk মরলে দুটোই যায়।
তিন দুই এক নিয়মটা মনে রাখো।
তিনটা copy, দুই ধরনের মাধ্যমে, একটা বাইরে।
কে backup মুছতে পারবে, সেটা সীমিত রাখবে।
ভুল করে tenant এর table মুছে গেলে গতকালের backup থেকে শুধু ওই tenant এর row ফেরানো যায়।
ব্যবসা বাঁচে।
এবার PITR, মানে ঠিক নির্দিষ্ট মুহূর্তে ফিরে যাওয়া।
ভুল DELETE এর ঠিক আগের মিনিটে ফেরা যায়।
পুরো দিনের order হারাতে হয় না।
এটা হয় base backup এর উপর transaction log আবার চালিয়ে।
RPO মানে কতটা data হারানো চলবে।
RTO মানে কতক্ষণ বন্ধ থাকা চলবে।
এই দুটো সংখ্যাই architecture আর খরচ ঠিক করে।
Bank এর মতো জায়গায় প্রায় শূন্য RPO লাগে, খরচও বেশি।
ভেতরের ERP তে প্রতিদিনের backup চলতে পারে।
যে data আবার বানানো যায়, যেমন cache বা search index, তার জন্য PITR লাগে না।
শূন্য data হারানো আর শূন্য downtime এর প্রতিশ্রুতি দেবে না, যদি সেই ব্যবস্থা আর বাজেট না থাকে।
এবার restore drill।
মাসে বা তিন মাসে একবার সত্যিই restore করে দেখো, সময় মাপো।
Row সংখ্যা মেলাও, app ওঠে কিনা দেখো, login হয় কিনা দেখো।
Drill এই ধরা পড়ে নতুন table backup এ নেই, বিপদের দিনে নয়।
এক tenant এর data আলাদা করে ফেরানোও অনুশীলন করো, ওটা পুরো restore এর চেয়ে কঠিন।

## [en] Interview line

Backups are automatic, offsite, encrypted, monitored, and I have restored one, because untested backups do not count. RPO is acceptable data loss, RTO is acceptable downtime, and PITR buys a small RPO by replaying transaction logs. We drill restores on a schedule and time them, so RTO is a measured number, not a guess.

## [bn] এই লাইনগুলোর মানে

Backup স্বয়ংক্রিয়, বাইরে রাখা, encrypted, নজরদারিতে।
আর আমি সত্যিই একটা restore করে দেখেছি।
RPO গ্রহণযোগ্য data হারানো, RTO গ্রহণযোগ্য বন্ধ থাকা।
নিয়মিত restore drill করে সময় মাপি, তাই RTO মাপা সংখ্যা, অনুমান নয়।

## [bn] Redis আসলে কী, cache হিসেবে কীভাবে

Redis RAM এ থাকে বলে অত্যন্ত দ্রুত।
Cache, session, queue, rate limit, lock, এসবের জন্য ভালো।
কিন্তু মূল সত্য Postgres ই।
Redis হারালে ব্যবসার data হারানো চলবে না।
একটা command একবারে পুরোটা হয়, মাঝখানে অন্য কেউ ঢুকতে পারে না।
এটাকে atomic বলে।
String, hash, list, set, sorted set, stream, অনেক ধরনের গঠন আছে।
প্রতিটা key এর মেয়াদ দেওয়া যায়।
জটিল query বা join এর জায়গা এটা নয়, ওটা Postgres।
এবার cache aside পদ্ধতি।
আগে Redis এ দেখো।
না থাকলে database থেকে এনে মেয়াদ দিয়ে রেখে দাও।
Data বদলালে cache মুছে দাও।
সবচেয়ে বিপজ্জনক ভুলটা শোনো।
Cache key তে tenant এর পরিচয় না থাকলে এক কোম্পানির data আরেকজন দেখবে।
Key তে tenant থাকবেই, দরকার হলে user ও থাকবে।
মেয়াদ কত হবে, সেটা নির্ভর করে কতটা পুরনো data চলবে তার উপর।
ত্রিশ সেকেন্ড থেকে এক ঘণ্টা, জায়গা অনুযায়ী।
মেয়াদে একটু এলোমেলো ভাব মেশাবে, যাতে সব key একসাথে শেষ না হয়।
Payment এর পরের balance এর মতো জায়গায় সাবধানে cache করবে, বা করবেই না।
মাপ না করে সবকিছু cache করা performance নয়, ঝুঁকি।

## [en] Interview line

Redis is my fast, atomic, in-memory layer for cache and coordination. Postgres remains the source of truth. Cache-aside with tenant-scoped keys, short TTLs, and delete-on-write invalidation, and I never cache across tenants.

## [bn] এই লাইনগুলোর মানে

Redis আমার দ্রুত, atomic, memory তে রাখা স্তর।
Postgres ই মূল সত্য।
Tenant অনুযায়ী আলাদা key, ছোট মেয়াদ, লেখার সময় মুছে দেওয়া।
Tenant পেরিয়ে কখনো cache নয়।

## [bn] Cache stampede, session আর queue

গরম key এর মেয়াদ শেষ হতেই শত শত request একই ভারী query database এ চালায়।
Database বসে যায়।
এটাই stampede, বা thundering herd।
সমাধান, একজন বানাক, বাকিরা একটু পুরনো data দেখুক।
মেয়াদে এলোমেলো ভাব মেশাও।
আগে থেকে cache গরম করে রাখো ভিড়ের আগে।
শুধু মেয়াদ বাড়িয়ে দিলে সমস্যা পিছিয়ে যায়, শেষ হয় না।
Deploy এর পর cache খালি হলেও একই বিপদ হয়।
এবার session।
Session Redis এ থাকলে যেকোনো instance যেকোনো user কে নিতে পারে।
Deploy এ কেউ logout হয় না।
Key মুছে দিলেই সব জায়গা থেকে logout করা যায়।
Memory তে session রেখে দুটো instance চালালেই এলোমেলো logout শুরু হবে।
JWT একটা বিকল্প, কিন্তু সেটা বাতিল করা কঠিন, দুটোই জানতে হবে।
এবার queue।
Email, report, PDF এর মতো ধীর কাজ queue তে ফেলো।
API সঙ্গে সঙ্গে উত্তর দিক।
Worker পেছনে কাজ শেষ করুক।
Job দুবার চলতে পারে ধরে নিয়ে idempotent বানাও, মানে দুবার চললেও ফল একবারের মতো।
নাহলে customer দুটো invoice email পাবে।
ব্যর্থ হলে অপেক্ষা বাড়িয়ে আবার চেষ্টা করবে, এটাকে backoff বলে।
বারবার ব্যর্থ job dead letter queue তে যাক, হারিয়ে নয়, মানুষ দেখবে বলে।
Queue তে নজরদারি না থাকলে job নীরবে জমতে থাকবে।
Laravel এ retry এর সময় job চলার সময়ের চেয়ে ছোট হলে একই job দুবার চলবে।
খুব বড় আকারে বা কড়া ক্রম লাগলে আলাদা broker ভাবতে হতে পারে।

## [en] Interview line

I prevent stampedes with TTL jitter and a rebuild lock, serving slightly stale data instead of crushing the database. Sessions in Redis make app instances stateless. Slow or retryable work goes to a queue with backoff, a dead-letter queue, and idempotent jobs.

## [bn] এই লাইনগুলোর মানে

মেয়াদে jitter আর বানানোর lock দিয়ে stampede ঠেকাই।
Database চূর্ণ করার বদলে একটু পুরনো data দিই।
Redis এ session app instance কে stateless করে।
ধীর কাজ queue তে, backoff, dead letter queue আর idempotent job সহ।

## [bn] Pub sub, rate limit, lock আর eviction

Pub sub মানে সরাসরি সম্প্রচার।
শুনতে না থাকলে message হারিয়ে গেল।
Chat এর live খবরের জন্য ঠিক আছে।
তিনটা instance এর প্রতিটা নিজের user দের কাছে খবর পৌঁছে দেয়।
কিন্তু payment এর জন্য নয়।
হারানো চলবে না এমন কাজে queue বা stream লাগবে।
Stream এ consumer group আর স্বীকার করার ব্যবস্থা থাকে, আবার পড়া যায়।
এবার rate limit।
Redis এর atomic counter দিয়ে সব instance মিলে একটাই সীমা রাখা যায়।
Login, OTP, password reset আর AI endpoint এ সীমা দিতেই হবে।
AI call মানেই টাকা খরচ।
সীমা ছাড়ালে চারশো ঊনত্রিশ উত্তর দেবে, কখন আবার চেষ্টা করবে সেটা জানিয়ে।
বাংলাদেশে অনেক user একই IP এর পেছনে থাকে, office বা mobile network এর জন্য।
তাই শুধু IP নয়, account আর IP দুটোতেই সীমা দাও, আসল user যেন আটকে না যায়।
নিজের instance এর memory তে সীমা রাখলে তিন instance মানে তিন গুণ সীমা।
এবার distributed lock।
দুটো server এর cron একসাথে চললে দুবার billing হবে, lock সেটা ঠেকায়।
Lock নেওয়ার সময় নিজের একটা অনন্য চিহ্ন রাখবে, মেয়াদও দেবে।
ছাড়ার সময় চিহ্ন মিললেই ছাড়বে, অন্যের lock মুছবে না।
মেয়াদ ছাড়া lock মানে ধারক মরলে চিরদিন আটকে থাকা।
কিন্তু টাকার সঠিকতা শুধু lock এর উপর ছেড়ো না।
Database এর unique constraint আর idempotency ও রাখো।
সবশেষে eviction।
RAM ভরে গেলে Redis কিছু key ফেলে দেয়।
Cache ফেললে ক্ষতি নেই।
Session ফেললে user logout হয়ে যায়।
Queue এর job ফেললে কাজ হারায়।
তাই cache, session, queue আলাদা instance এ, আলাদা নিয়মে রাখো।
Cache এর জন্য কম ব্যবহৃতটা ফেলার নিয়ম।
Session আর queue এর জন্য ফেলা নয়, বরং জায়গা আর নজরদারি।
সর্বোচ্চ memory নিজে বেঁধে দেবে, নাহলে Linux নিজে process মেরে দেবে।
কতটা ফেলা হচ্ছে, সেটা দেখবে।

## [en] Interview line

Pub/sub is for live fan-out where loss is acceptable. Queues or streams are for work that must not be lost. Redis atomic counters give me distributed rate limiting per user and IP. Redis locks coordinate workers, but money correctness still rests on database constraints and idempotency. Cache, sessions, and queues get separate Redis instances with different eviction policies.

## [bn] এই লাইনগুলোর মানে

Pub sub live ছড়িয়ে দেওয়ার জন্য, যেখানে হারানো চলবে।
হারানো চলবে না এমন কাজের জন্য queue বা stream।
Redis lock worker দের সমন্বয় করে, কিন্তু টাকার সঠিকতা database constraint এর উপরেই থাকে।
Cache, session, queue আলাদা instance এ, কারণ হারানোর সহনশীলতা একেবারে আলাদা।

## [bn] Connection pooling আর PgBouncer

Postgres এর প্রতিটা connection একটা process।
তাই পাঁচশোটা connection মানেই server হাঁপিয়ে ওঠে।
Connection খোলাও খরচের কাজ, হাত মেলানো, পরিচয় যাচাই, memory।
Pool সীমা বেঁধে দেয়।
App অল্প কিছু connection বারবার ধার নেয়, ফেরত দেয়।
হিসাবটা মনে রাখো।
দশটা instance, প্রতিটার pool পঞ্চাশ, মানে পাঁচশো connection।
Postgres বসে যাবে, query হালকা হলেও।
PgBouncer মাঝখানে বসে আসল connection পঞ্চাশে আটকে রাখে।
App একটু অপেক্ষা করে, কিন্তু ব্যবস্থা বাঁচে।
Pool বড় মানেই দ্রুত নয়।
একটা জায়গার পর ভিড় বাড়ে, গতি কমে।
Connection ফেরত না দিলে pool খালি হয়ে সব timeout হবে, error এর পথেও ফেরত দিতে হবে।
Timeout রাখবে, যাতে অনন্তকাল অপেক্ষা না করে তাড়াতাড়ি ব্যর্থ হয়।
মোট হিসাব database এর সর্বোচ্চ সীমার নিচে রাখবে, admin আর migration এর জন্য জায়গা ছেড়ে।
Serverless এ অনেক instance উঠলে এই সমস্যা আরও বড় হয়।

## [en] Interview line

Pooling bounds database connections to what Postgres can serve, and PgBouncer protects it when app instances multiply.

## [bn] এই লাইনের মানে

Pooling database connection কে Postgres যতটা সত্যিই সামলাতে পারে ততটায় বাঁধে।
Instance বাড়লে PgBouncer রক্ষা করে।

## [bn] Scaling, load balancer, replica আর ক্রম

শুরুতে বড় server ই সস্তা আর সহজ, এটাকে vertical scaling বলে।
কিন্তু app টা প্রথম দিন থেকেই stateless রাখো।
Session Redis এ, file object storage এ, cache Redis এ, job queue তে।
তাহলে পরে instance বাড়ানো মানে শুধু সংখ্যা বাড়ানো, নতুন করে লেখা নয়।
সেটাই horizontal scaling।
একশো user এর জন্য Kubernetes আকারের ব্যবস্থা বানাবে না।
এবার load balancer।
একটা instance মরলে load balancer সেটা বুঝে traffic বন্ধ করে দেয়।
User টেরই পায় না।
L4 শুধু TCP দেখে, দ্রুত কিন্তু সরল।
L7 HTTP দেখে, পথ বা host অনুযায়ী ভাগ করতে পারে, TLS ও সামলায়।
Round robin, least connections, weighted, এসব ভাগের নিয়ম।
Health check দিয়ে অসুস্থ instance সরিয়ে দেবে।
Deploy এর সময় পুরনো instance এর চলমান কাজ শেষ হতে দেবে।
Load balancer নিজেই একটা ব্যর্থতার জায়গা হতে পারে, managed ব্যবস্থা সেটা সামলায়।
এবার দশ গুণ user এলে ক্রমটা শোনো, এটা senior প্রশ্ন।
আগে মাপো কোথায় আটকাচ্ছে।
তারপর query আর index ঠিক করো।
তারপর cache।
তারপর connection pool।
তারপর বড় server।
তারপর read replica।
তারপর ধীর কাজ queue তে পাঠাও।
তারপর instance বাড়াও।
Sharding সবার শেষে।
মাস শেষে system ধীর হলে সাধারণত কারণটা index ছাড়া report query আর cache না থাকা, নতুন server নয়।
প্রথম মিনিটে Kafka বা sharding এর নাম নেবে না।
এবার read replica।
Replica পড়ার ভার নেয়, কিন্তু একটু পেছনে থাকে।
Profile বদলে সঙ্গে সঙ্গে পড়লে পুরনো নাম দেখাতে পারে।
তাই লেখার পরের পড়াটা primary থেকে নাও।
Payment এর পর balance দেখানোও primary থেকে।
Replica backup নয়, DELETE ও কপি হয়ে যায়।
Lag কতটা বাড়ছে সেটা দেখবে, alert দেবে।
Failover এ replica কে primary বানানোর গল্পটাও জানতে হবে।

## [en] Interview line

I scale vertically first, keep the app stateless from day one, so horizontal scaling later is adding instances, not rewriting. The load balancer plus readiness checks turn instance failure into a non-event. I scale in order of cost: queries and indexes, cache, pooling, vertical, replicas, then horizontal. Replicas scale reads, but I route read-after-write to the primary because replication lag is real.

## [bn] এই লাইনগুলোর মানে

আগে vertical বাড়াই, app প্রথম দিন থেকেই stateless রাখি।
পরে horizontal মানে instance যোগ করা, নতুন করে লেখা নয়।
খরচের ক্রমে বাড়াই, sharding শেষ আশ্রয়, প্রথম slide নয়।
Replica পড়া বাড়ায়, কিন্তু লেখার পরের পড়া primary তে পাঠাই।

## [bn] খরচের হিসাব, VM container serverless

Senior মানে শুধু চলবে কিনা নয়, মাসে কত বিল আসবে সেটাও জানা।
ঢাকার startup এ অকারণে বড় server মানেই লাভ খেয়ে ফেলা।
Server এর আকার, managed database, bandwidth, storage, AI call এর দাম, log জমিয়ে রাখার খরচ, মোটামুটি জানতে হবে।
আসল ব্যবহার মেপে server এর আকার ঠিক করো।
রাতে ভিড় কমলে কমিয়ে দাও, যদি ধরনটা তেমন হয়।
দামি call cache করো।
AI খরচে alert আর rate limit রাখো।
Log এর মেয়াদ বাঁধো।
অব্যবহৃত volume আর snapshot মুছে ফেলো।
কিন্তু backup আর monitoring কেটে খরচ বাঁচাবে না।
Data হারানোর দাম তার চেয়ে অনেক বেশি।
প্রতি মাসে আর প্রতি tenant এ কত খরচ, এই হিসাব বলতে পারতে হবে।
এবার VM, container আর serverless এর পছন্দ।
VM মানে পুরো server ভাড়া, operating system তুমি সামলাও।
Container platform এ image পাঠাও, platform চালায়।
Serverless মানে প্রতি request এ code চলে, ব্যবহার অনুযায়ী টাকা, শূন্যেও নেমে যায়।
সারাদিন চলা কাজ, worker, WebSocket আর লম্বা voice call এর জন্য container বা VM।
মাঝে মাঝে আসা ছোট কাজ, যেমন webhook বা রাতের একটা কাজ, serverless এ সস্তা।
Serverless এর ঠান্ডা শুরু latency বাড়ায়, voice এর জন্য খারাপ।
Vendor এর সঙ্গে আটকে যাওয়া আর debug এর কঠিনতাও বাড়ে।
Traffic এর আকার দেখে বাছো, fashion দেখে নয়।

## [en] Interview line

I can estimate what a design costs per month and per tenant, and I spend on reliability where data loss would cost more. Steady stateful workloads on containers, spiky short jobs on serverless. I choose by traffic shape and latency needs.

## [bn] এই লাইনগুলোর মানে

Design এর মাসিক আর প্রতি tenant খরচ হিসাব করতে পারি।
যেখানে data হারালে বেশি খরচ, সেখানে reliability তে খরচ করি।
স্থির কাজ container এ, হঠাৎ বাড়া ছোট কাজ serverless এ।

## [bn] নিজেকে যাচাই করো, drill

এবার উত্তর না দেখে মুখে বলো।
প্রথম, Dockerfile এ আগে পুরো code copy, তারপর install, ভুলটা কী।
উত্তর হলো প্রতিটা বদলে cache ভাঙে, পুরো install আবার চলে।
আগে তালিকা, install, তারপর code, সঙ্গে dockerignore।
দ্বিতীয়, দ্বিতীয় instance যোগ করতেই user logout হয়, file পাওয়া যায় না।
কারণ session memory তে, file local disk এ।
Session Redis এ, file object storage এ নাও।
তৃতীয়, column এর নাম বদলাতে গিয়ে পুরনো instance ভাঙে।
Expand contract করো, নতুন যোগ, দুই জায়গায় লেখা, পরে পুরনো ফেলা।
চতুর্থ, deploy এর পাঁচ মিনিট পর error বাড়ল, প্রথম তিন কাজ কী।
পরিধি নিশ্চিত করো, rollback বা flag বন্ধ করো, সবাইকে জানাও।
পঞ্চম, Redis এ cache session queue একসাথে, user এলোমেলো logout হয়।
Memory চাপে session ফেলে দেওয়া হচ্ছে, আলাদা instance করো।
ষষ্ঠ, দশ instance এ Postgres connection শেষ।
Pool কমাও, PgBouncer বসাও, timeout দাও, leak খোঁজো।
সপ্তম, cache শেষ হলেই dashboard query database চূর্ণ করে।
Stampede ঠেকাও, jitter, lock, পুরনো data দেখানো।
অষ্টম, site বন্ধ কিন্তু process চলছে, পাঁচটা পরীক্ষা বলো।
Disk, RAM, process, port, log, আর নিজে health ডেকে দেখা।
নবম, ঝুঁকির দাম বদল হলে canary, সাধারণ release এ rolling, তাৎক্ষণিক ফেরত চাইলে blue green।
দশম, backup একই server এ, কখনো restore হয়নি, তিনটা সমস্যা বলো।
একই disk মরলে দুটোই যায়, অপরীক্ষিত মানে অজানা, RTO মাপা নেই।
একাদশ, তিন instance এ login rate limit কীভাবে।
Redis atomic counter, IP আর account অনুযায়ী, সীমা ছাড়ালে চারশো ঊনত্রিশ।
দ্বাদশ, invoice email এর job retry হয়ে দুটো email গেল।
Idempotency আনো, অনন্য চাবি, পাঠানোর আগে পাঠানো হয়েছে কিনা যাচাই।
এই বারোটা মুখে বলতে পারলে এই ঘরটা তোমার।

## [bn] GitHub Actions এর YAML পড়া

এবার pipeline এর আসল ফাইল পড়তে শেখো।
GitHub Actions এর workflow থাকে গিটহাব ফোল্ডারের ভেতরে।
On মানে কখন চলবে, pull request খুললে নাকি main এ merge হলে।
Jobs মানে আলাদা machine এ চলা কাজের দল।
Needs না থাকলে job গুলো একসাথে parallel চলে।
Needs থাকলে একটা শেষ না হলে পরেরটা শুরু হয় না, এটাই gate।
Steps হলো এক job এর ভেতরের ধাপ, একটার পর একটা।
Uses মানে অন্যের তৈরি action, version বেঁধে দেবে।
Run মানে নিজের shell command।
Secret কখনো ফাইলে লিখবে না, secrets থেকে আসবে, log এ ঢাকা থাকবে।
Environment protection মানে production এ যাওয়ার আগে অনুমোদনকারী মানুষের অনুমতি লাগবে।
আর production এর secret শুধু সেই environment এই পাওয়া যাবে।
Concurrency মানে একই কাজের দুটো run একসাথে নয়।
সাধারণ পরীক্ষায় পুরনো run বাতিল করা ভালো।
কিন্তু deploy এর মাঝপথে বাতিল করা বিপজ্জনক, সেখানে queue তে দাঁড়াবে।
একটা বড় ফাঁদ মনে রাখো।
বাইরের fork থেকে আসা code কখনো secret ওয়ালা context এ চালাবে না।
আর নিজের server এ বসানো runner এ বাইরের code চালানো মানে নিজের server অন্যের হাতে দেওয়া।

## [en] Interview line

In GitHub Actions, triggers start workflows, jobs run in parallel unless needs orders them, secrets come from environment-scoped storage, and production is protected by reviewers plus a non-cancelling concurrency group.

## [bn] এই লাইনের মানে

Trigger কাজ শুরু করে, needs ক্রম ঠিক করে, secret environment এ আটকানো থাকে, আর production বাঁচে অনুমতির ধাপ আর concurrency দিয়ে।

## [bn] Pipeline এর ধাপ, cache, artifact আর matrix

Pipeline এর ক্রম হবে সস্তা পরীক্ষা আগে, দামি পরীক্ষা পরে।
প্রথমে lint, তারপর typecheck, তারপর unit test।
এগুলো দ্রুত ব্যর্থ হয়, তাই দ্রুত উত্তর মেলে।
তারপর একবার build, তারপর দুর্বলতা scan, তারপর আসল database দিয়ে integration test।
তারপর staging এ সেই একই জিনিস, smoke test, তারপর অনুমতি নিয়ে production।
প্রতিটা ধাপ একটা gate, লাল হলে পরের ধাপে যাওয়া যাবে না।
এবার cache আর artifact এর পার্থক্য।
Cache হলো গতির জন্য রাখা জিনিস, হারিয়ে গেলে আবার তৈরি হয়।
এর চাবি হবে lockfile এর hash, যাতে dependency বদলালে নতুন cache হয়।
Artifact হলো এই run এর আসল output, যেটা পরের job বা মানুষ ব্যবহার করবে।
Cache ভুল হলে শুধু ধীর হয়, artifact ভুল হলে ভুল জিনিস deploy হয়।
Matrix মানে একই test অনেক combination এ চালানো, যেমন দুই version এর Node।
Library বানালে এটা জরুরি।
কিন্তু নিজের app একটাই version এ চললে matrix শুধু সময় আর খরচ বাড়ায়।
তিন version আর তিন operating system মানে নয়টা job, খরচও নয় গুণ।

## [en] Interview line

I order pipeline stages cheapest first, build once, scan, and test the exact artifact. Cache is disposable speed keyed by the lockfile hash, while artifacts are the run's actual output passed between jobs.

## [bn] এই লাইনগুলোর মানে

সস্তা পরীক্ষা আগে, একবার build, সেই জিনিসটাই পরীক্ষা। Cache ফেলে দেওয়ার মতো গতি, artifact আসল output।

## [bn] GitLab CI আর Jenkins

GitLab এ pipeline ফাইলের নাম গিটল্যাব সি আই।
Stages দিয়ে ক্রম ঠিক হয়, rules দিয়ে ঠিক হয় কোন job কখন চলবে।
Production এর secret protected variable এ থাকে, শুধু protected branch এর pipeline পায়।
Manual job মানে মানুষের ক্লিক ছাড়া চলবে না, এটাই অনুমতির দরজা।
Jenkins পুরনো কিন্তু বড় company তে এখনো আছে।
Pipeline লেখা হয় Jenkinsfile এ, সাজানো কাঠামোতে।
Agent মানে কোন machine এ কাজটা চলবে।
মূল controller এ build চালাবে না, কাজ যাবে agent এ।
Credential থাকে Jenkins এর নিজের store এ, নির্দিষ্ট ধাপের বাইরে পাওয়া যায় না।
কোনটা বেছে নেবে, তার সহজ উত্তর আছে।
Code যেখানে আছে, সেখানকার CI দিয়েই শুরু করো।
Jenkins তখনই, যখন নিজের infrastructure এ পূর্ণ নিয়ন্ত্রণ বা পুরনো ব্যবস্থার বাধ্যবাধকতা আছে।
কারণ Jenkins এর controller, agent আর plugin এর রক্ষণাবেক্ষণ তোমারই দায়িত্ব।

## [en] Interview line

GitLab CI is stages plus rules, with protected variables guarding production secrets. I start with the CI native to where the code lives, and only pay Jenkins maintenance cost when control or legacy constraints demand it.

## [bn] এই লাইনগুলোর মানে

GitLab এ stage ক্রম দেয়, rules ঠিক করে job চলবে কিনা। আর tool বাছাইয়ের নিয়ম হলো, code যেখানে, CI সেখানকারটাই আগে।

## [bn] VPS এ zero downtime deploy

ছোট product এর আসল production প্রায়ই একটা VPS।
এখানে মূল কৌশল হলো symlink switch।
প্রতিটা release আলাদা folder এ বসবে।
Current নামের symlink যেদিকে ইশারা করে, সেটাই live।
গোপন config আর user এর ফাইল থাকবে shared folder এ, release এর বাইরে।
CI আগে artifact বানাবে, server এ গিয়ে git pull করে build করবে না।
নতুন release পাশের port এ তুলে health check করবে।
সুস্থ হলে symlink ঘুরিয়ে দেবে, আর Nginx reload করবে।
Reload মানে পুরনো connection শেষ হতে দেয়, নতুনগুলো নতুন version এ যায়।
তাই downtime হয় না।
তারপর বাইরে থেকে যাচাই, আর কিছুক্ষণ dashboard এ নজর।
শেষ তিন থেকে পাঁচটা release রেখে বাকি মুছে ফেলবে, নইলে disk ভরে যাবে।
Rollback মানে symlink আগের release এ ফেরানো, আবার build নয়।
Process দেখাশোনার জন্য systemd অথবা PM2, যেকোনো একটা বেছে নেবে।
দুটো একসাথে চালালে কে restart করছে বোঝা যাবে না।
আর queue worker restart deploy এর অংশ হবে, মনে রাখার উপর ছেড়ে দেবে না।

## [en] Interview line

On a VPS I deploy into a fresh release directory, health-check the new version on a side port, then switch traffic with a symlink and an Nginx reload, so rollback is switching the symlink back, not rebuilding.

## [bn] এই লাইনের মানে

নতুন folder এ release, পাশের port এ পরীক্ষা, symlink আর reload এ switch। Rollback মানে symlink ফেরানো।

## [bn] Kubernetes এর মূল ধারণা

Kubernetes মানে অনেক container এর caretaker।
তুমি ঘোষণা করো কয়টা copy চলবে, Kubernetes সেই অবস্থা ধরে রাখে।
Pod হলো চলমান container এর সবচেয়ে ছোট একক, মরে গেলে তার ঠিকানা বদলে যায়।
Deployment বলে দেয় এই app এর তিনটা copy সবসময় চলুক, আর নতুন version ধীরে ধীরে আসুক।
Service সেই copy গুলোর সামনে একটা স্থির ঠিকানা দেয়।
Ingress বাইরের traffic ভেতরে ঢোকায়, domain আর path অনুযায়ী ভাগ করে।
ConfigMap এ সাধারণ config, Secret এ গোপন config।
তবে মনে রাখো, Kubernetes এর Secret default এ শুধু encode করা, encrypt করা নয়।
Readiness probe ব্যর্থ হলে pod এ traffic যাবে না, কিন্তু restart হবে না।
Liveness probe ব্যর্থ হলে container restart হবে।
Liveness এ database check বসালে database ধীর হলেই সব pod একসাথে restart হতে থাকবে।
এটা ক্লাসিক বিপদ।
Requests মানে কতটা জায়গা ধরে রাখা হবে, limits মানে ছাদ।
Memory র ছাদ ছাড়ালে pod মেরে ফেলা হয়।
HPA মানে চাপ বাড়লে copy বাড়ানো, যেমন গড় CPU সত্তর শতাংশ ছাড়ালে।
কিন্তু worker এর জন্য CPU নয়, queue এর দৈর্ঘ্যই আসল সংকেত।
আর সৎ কথা হলো, একটা ছোট app এর জন্য Kubernetes অতিরিক্ত জটিলতা হতে পারে।

## [en] Interview line

Kubernetes keeps my declared state true: a Deployment maintains replicas and rolling updates, a Service gives pods a stable address, Ingress routes external traffic, and probes separate readiness from liveness. I reach for it only when the service count justifies the complexity.

## [bn] এই লাইনগুলোর মানে

ঘোষিত অবস্থা ধরে রাখাই Kubernetes এর কাজ। আর জটিলতার মূল্য উঠলেই এটা ব্যবহার করবে।

## [bn] Terraform আর Ansible

Infrastructure হাতে বানালে সেটা একজনের মাথায় থাকে, আবার বানানো যায় না।
তাই infrastructure ও code এ লিখতে হয়।
Terraform বানায়, Ansible সাজায়, এই পার্থক্যটা পরিষ্কার রাখো।
Terraform এ ঘোষণা করো কী চাই, একটা server, একটা database।
Plan মানে কী বদলাবে আগে দেখাও।
Apply মানে সেটা করো।
Plan এ ধ্বংসের কথা দেখলেই থামবে, বুঝে তারপর এগোবে।
State হলো Terraform এর খাতা, কোন আসল জিনিস কোন code এর সঙ্গে মেলে।
এই খাতা git এ রাখবে না, কারণ এতে secret থাকতে পারে।
দূরের backend এ encrypt করে, lock সহ রাখবে, যাতে দুজন একসাথে apply করে খাতা নষ্ট না করে।
Module মানে বারবার ব্যবহৃত কাঠামো একবার বানিয়ে staging আর production দুই জায়গায় ব্যবহার।
Ansible server এর ভেতরে গিয়ে সাজায়, SSH দিয়েই চলে, agent লাগে না।
Playbook হলো কাজের তালিকা, inventory হলো কোন কোন server এ চলবে।
এর মূল শব্দ idempotency।
মানে একই playbook দুবার চালালে দ্বিতীয়বার কিছু বদলাবে না।
কারণ প্রতিটা কাজ শেষ অবস্থা ঘোষণা করে, কাজটা করার হুকুম দেয় না।

## [en] Interview line

Terraform declares infrastructure, plan shows the diff before anything changes, and state is stored remotely with locking and encryption. Ansible configures servers over SSH with idempotent playbooks. Together they make a server rebuildable from code.

## [bn] এই লাইনগুলোর মানে

Terraform বানায় আর plan এ পার্থক্য দেখায়। Ansible idempotent ভাবে সাজায়। মিলে server code থেকে আবার বানানো যায়।

## [bn] Prometheus, Grafana, Sentry আর log

এবার হাতিয়ারগুলো আলাদা করে চেনো।
Prometheus নির্দিষ্ট সময় পরপর app এর কাছ থেকে সংখ্যা টেনে নেয় আর জমা রাখে।
Grafana সেই সংখ্যা দিয়ে dashboard আঁকে।
Counter শুধু বাড়ে, যেমন মোট request।
Gauge ওঠানামা করে, যেমন queue তে কত কাজ জমেছে।
Histogram থেকে p95 latency বের হয়।
Label দিয়ে সংখ্যা ভাগ করা যায়, কিন্তু label এ user এর পরিচয় বসালে সংখ্যার বিস্ফোরণ ঘটবে।
Alert হবে user এর কষ্টের উপর, error rate আর latency তে, শুধু CPU তে নয়।
আর শর্তটা কিছুক্ষণ ধরে সত্য হলেই alert বাজবে, মুহূর্তের ঝাঁকুনিতে নয়।
প্রতিটা alert এর সঙ্গে runbook এর link থাকবে।
Sentry হলো ভাঙা code এর খবর।
একই ভুল দশ হাজার বার হলেও একটা issue হিসেবে জমে, সংখ্যাসহ।
কোন release থেকে ভুলটা শুরু, সেটাও জানা যায়।
Frontend এ source map upload করলে আসল ফাইল আর লাইন নম্বর দেখা যায়।
তবে ব্যক্তিগত তথ্য বা secret Sentry তে পাঠাবে না।
Log এর ক্ষেত্রে নিয়ম হলো structured log, মানে JSON আকারে field ভাগ করা।
প্রতিটা লাইনে request এর পরিচয় থাকবে, যাতে এক request এর সব log এক সুতোয় গাঁথা যায়।
সব server এর log এক জায়গায় আনার জন্য Loki হালকা আর সস্তা, Grafana র সঙ্গে ভালো চলে।
ELK শক্তিশালী, যেকোনো শব্দে খোঁজা যায়, কিন্তু ভারী আর দামি।
আর log এর মেয়াদ বেঁধে দেবে, নইলে disk ভরে production বন্ধ হয়ে যাবে।

## [en] Interview line

Prometheus pulls metrics and evaluates alert rules with a duration to avoid noise, Grafana shows golden signals with deploy markers, Sentry groups errors and ties them to the release that introduced them, and structured logs aggregate centrally with bounded retention.

## [bn] এই লাইনের মানে

Prometheus সংখ্যা আর alert, Grafana ছবি, Sentry ভাঙা code এর খবর, আর structured log কেন্দ্রীয়ভাবে জমা, মেয়াদ বাঁধা।

## [bn] CDN, load balancer আর autoscaling

CDN মানে তোমার ফাইলের copy নানা শহরের server এ রাখা, user কাছেরটা থেকে পায়।
নামে hash থাকা static ফাইল এক বছর cache করা যায়, কারণ নাম বদলালেই নতুন ফাইল।
কিন্তু HTML প্রতিবার যাচাই করতে হবে, নইলে user পুরনো version এর পেজ পাবে।
ব্যক্তিগত data কখনো public cache এ নয়, এক user এর data আরেকজন পেয়ে যেতে পারে।
Load balancer এর দুই স্তর মনে রাখো।
L4 শুধু ঠিকানা আর port দেখে ভাগ করে, দ্রুত কিন্তু অন্ধ।
L7 HTTP বোঝে, domain আর path দেখে সিদ্ধান্ত নেয়।
আধুনিক web app এ প্রায় সবসময় L7।
Health check দিয়ে মরা instance বাদ যায়।
Deploy এর সময় instance সরানোর আগে চলমান connection শেষ হওয়ার সময় দেবে, এটাই draining।
Sticky session মানে এক user কে একই instance এ আটকে রাখা।
কিন্তু আসল সমাধান হলো stateless app আর Redis এ session।
Autoscaling মানে চাপ বাড়লে copy বাড়ানো।
কোন সংকেতে বাড়াবে সেটা কাজ অনুযায়ী ঠিক করবে।
Worker এর জন্য queue এর দৈর্ঘ্য, API র জন্য concurrency বা CPU।
সর্বনিম্ন সংখ্যায় কিছুটা বাড়তি জায়গা রাখবে, কারণ নতুন instance উঠতে সময় লাগে।
আর সর্বোচ্চ সংখ্যা কঠিনভাবে বেঁধে দেবে, নইলে bill আর database দুটোই বিস্ফোরণ ঘটাবে।
App এর copy বাড়ানোর আগে database connection এর হিসাব করবে।

## [en] Interview line

I cache hashed static assets at the CDN for a year, keep HTML revalidated, and never cache private responses publicly. L7 load balancing routes on host and path with health checks and connection draining, and I scale on the signal that matches the work, with a hard maximum for cost and database protection.

## [bn] এই লাইনগুলোর মানে

Hash নামের ফাইল লম্বা cache, HTML যাচাই, ব্যক্তিগত data কখনো public নয়। Load balancer এ health check আর draining, autoscaling এ কাজ অনুযায়ী সংকেত আর কঠিন সর্বোচ্চ সীমা।

## [bn] খরচ নিয়ন্ত্রণ আর security scanning

খরচের মূল কথা হলো, bill আসার আগে জানো, মাস শেষে নয়।
মাসিক বাজেটের পঞ্চাশ, আশি আর একশো শতাংশে alert বসাও।
প্রতিটা resource এ tag দাও, যাতে কোনটা কার খরচ বোঝা যায়।
ব্যবহার মেপে instance এর আকার ঠিক করো।
অব্যবহৃত disk, পুরনো snapshot, ভুলে যাওয়া test server নিয়মিত খুঁজে মুছো।
Cloud থেকে data বের করা প্রায়ই দামি, তাই CDN ব্যবহার করো আর service গুলো একই region এ রাখো।
খরচ মাপবে প্রতি tenant হিসাবে, শুধু মাস হিসাবে নয়।
আর সাশ্রয়ের নামে backup বা monitoring কাটবে না, সেটাই সবচেয়ে দামি সাশ্রয়।
এবার security scanning এর তিন ধরন।
SAST code না চালিয়ে পড়ে বিপজ্জনক pattern খোঁজে, যেমন CodeQL আর Semgrep, চলে pull request এ।
Dependency scan অন্যের library তে জানা দুর্বলতা মেলায়, যেমন Dependabot আর Trivy।
এটা শুধু pull request এ নয়, নিয়মিত schedule এও চলবে।
কারণ নতুন দুর্বলতা বের হলে পুরনো code ও ঝুঁকিতে পড়ে, code না বদলালেও।
DAST চলমান app কে staging এ আসল আক্রমণ করে পরীক্ষা করে।
কিন্তু একটা সত্য মনে রাখো।
এক tenant এর data আরেক tenant দেখতে পেলে কোনো scanner তা ধরতে পারে না।
সেটা test আর review এর কাজ।
Scan হলো জাল, নিরাপত্তার প্রমাণ নয়।

## [en] Interview line

I control cost with budget alerts before the bill, tagging, right-sizing from measured usage, and hunting idle resources. SAST reads code on the pull request, dependency scans check known vulnerabilities before deploy and on a schedule, and DAST probes the running app in staging.

## [bn] এই লাইনগুলোর মানে

খরচে আগাম alert আর মেপে আকার। নিরাপত্তায় তিন ধরনের scan, কিন্তু logic এর ভুল test এর কাজ।

## [bn] Branching, version আর changelog

Branch মানে code এর আলাদা লাইন।
আসল প্রশ্ন হলো, কতদিন আলাদা থাকবে।
অল্প দিন আলাদা থাকলে merge সহজ, মাস ধরে আলাদা থাকলে merge যুদ্ধ।
Trunk based মানে সবাই main এ ছোট ছোট pull request দিয়ে ঘন ঘন merge করে।
অসম্পূর্ণ কাজ feature flag এর পেছনে লুকিয়ে থাকে।
GitFlow তে অনেক ধরনের branch এর জাল থাকে।
সেটা তখনই মূল্য দেয়, যখন একাধিক released version একসাথে support করতে হয়।
দিনে দুবার deploy করা SaaS দলের জন্য GitFlow শুধু যন্ত্রণা বাড়ায়।
এবার version নম্বর।
Semantic versioning এ তিনটা অংশ থাকে।
প্রথমটা বাড়লে পুরনো ব্যবহার ভাঙতে পারে।
দ্বিতীয়টা বাড়লে নতুন সুবিধা, কিন্তু পুরনো চলবে।
তৃতীয়টা বাড়লে শুধু ভুল সংশোধন।
নম্বরটা সাজ নয়, user এর কাছে প্রতিশ্রুতি।
Release এ git tag দেবে, আর changelog লিখবে user এর ভাষায়, কী যোগ হলো, কী বদলাল, কী ঠিক হলো।
Commit এর কাঁচা তালিকা changelog নয়।
আর artifact এ থাকবে সঠিক commit এর পরিচয়, যাতে production এ এখন কী চলছে তার উত্তর এক লাইনে মেলে।

## [en] Interview line

I default to trunk-based development with short-lived branches, small pull requests, and feature flags for unfinished work. Semantic versioning is a compatibility promise: major breaks, minor adds, patch fixes, tagged in git and described in a human changelog.

## [bn] এই লাইনগুলোর মানে

ছোট branch, ছোট pull request, flag এর পেছনে অসম্পূর্ণ কাজ। Version নম্বর মানে সামঞ্জস্যের প্রতিশ্রুতি।

## [bn] Rollback drill, মহড়া দেওয়া পথ

শেষ বিষয়টা সবচেয়ে গুরুত্বপূর্ণ, rollback drill।
Rollback মানে নতুন version খারাপ হলে আগের ভালো version এ ফিরে যাওয়া।
Drill মানে বিপদের আগেই মহড়া।
আগের ভালো version সবসময় প্রস্তুত থাকবে, মুছে ফেলবে না।
কোন সংখ্যা দেখলে ফিরবে, সেই সীমা আগে থেকে লেখা থাকবে।
কে সিদ্ধান্ত নেবে আর কে চালাবে, নামসহ লেখা থাকবে।
Rollback এর অনুমতি আগেই দেওয়া থাকবে, বিপদের সময় অনুমতির অপেক্ষা নয়।
আর migration backward compatible থাকতে হবে, নইলে code ফেরালেও database ফিরবে না।
বিপদ এলে প্রথমে dashboard এ নিশ্চিত হও, deploy এর পর থেকেই খারাপ কিনা।
তারপর দ্রুত সিদ্ধান্ত নাও।
সন্দেহ হলে rollback এর দিকেই ঝুঁকবে, কারণ আগের version জানা ভালো, নতুনটা অজানা খারাপ।
আরেকটু দেখি বলে সময় নষ্ট করা ক্লাসিক ভুল।
দলকে জানাও, তারপর আগের artifact এ switch করো, অথবা feature flag বন্ধ করো।
Queue worker কেও আগের code এ ফিরিয়ে restart করো, এটা ভুলে যাওয়া আরেকটা ক্লাসিক ভুল।
তারপর যাচাই করো error rate স্বাভাবিকে ফিরেছে কিনা, আর কিছুক্ষণ নজর রাখো।
শেষে নতুন deploy সাময়িক বন্ধ রেখে postmortem করো, দোষ নয়, ব্যবস্থা ঠিক করা।
চাপের মধ্যে নতুন code লিখে deploy করা সাধারণত দ্বিতীয় বিপদ ডেকে আনে।

## [en] Interview line

Rollback is a rehearsed drill with pre-agreed thresholds: confirm against the deploy marker, decide fast, switch back to the previous artifact, restart workers, verify user-facing metrics recover, then postmortem. It is possible only because migrations stay backward-compatible.

## [bn] এই লাইনের মানে

আগে ঠিক করা সীমা, দ্রুত সিদ্ধান্ত, আগের version এ ফেরা, worker সহ, তারপর যাচাই আর postmortem। শর্ত হলো backward compatible migration।

## [bn] Hostile follow up, চাপের প্রশ্নে কী বলবে

এবার কঠিন অংশ।
Interviewer তোমাকে আটকাতে চাইবে।
প্রতিটা প্রশ্ন English এ শুনবে।
উত্তর English এ শুনবে, সেটাই মুখে বলবে।
তারপর বাংলায় বুঝবে কেন ওই উত্তরটা কাজ করে।
ভয় পাবে না, থামবে, তারপর উত্তর দেবে।

## [en] Hostile follow-up

You said Docker, but is a container not just a lightweight virtual machine? And why not Kubernetes from day one?

## [en] Your answer

No. A container shares the host kernel, so it starts in milliseconds and uses far less memory than a VM with its own operating system. I use Kubernetes only when one machine, or simple orchestration, is no longer enough for availability and scale. Adding it earlier buys operational cost before it buys reliability.

## [bn] কেন এই উত্তরটা কাজ করে

প্রথমে ভুল ধারণাটা শান্তভাবে ঠিক করলে।
তারপর Kubernetes না নেওয়ার কারণটা খরচ আর জটিলতা দিয়ে বোঝালে।
Interviewer আসলে দেখতে চায় তুমি fashion দেখে সিদ্ধান্ত নাও কিনা।
এক মেশিনে কুলালে সরল ব্যবস্থাই senior সিদ্ধান্ত।

## [en] Hostile follow-up

Your deploy broke production. Why would you roll back instead of fixing forward like a strong engineer?

## [en] Your answer

Because users come before my ego. If impact is severe and the fix is not obvious in minutes, I roll back or turn the flag off first, communicate, and debug with preserved logs. Fixing forward is fine only for a small, understood, tested change with rollback ready.

## [bn] কেন এই উত্তরটা কাজ করে

এখানে ফাঁদ হলো বীরত্ব দেখানো।
Rollback কে দুর্বলতা ভাবলে interviewer বুঝবে তুমি user এর চেয়ে নিজের সম্মান বড় দেখো।
শর্তটা স্পষ্ট বললে, ছোট আর বোঝা ঠিক হলে সামনে এগোনো যায়।

## [en] Hostile follow-up

We have backups on the same server. That is enough, right? And your Redis cache, what if it serves another tenant's data?

## [en] Your answer

No, a backup on the same disk dies with the disk, and an untested backup is only a hope. I keep encrypted offsite backups, monitor the job, and drill restores. For Redis, every cache key is tenant scoped, with a TTL and delete on write. A key without tenant ID in a multi-tenant system is a data leak waiting to happen.

## [bn] কেন এই উত্তরটা কাজ করে

দুটো প্রশ্নেই তুমি না বলে কারণ দিলে।
Backup আর cache, দুটোতেই আসল বিপদটা নাম ধরে বললে।
Tenant এর পরিচয় key তে না থাকা, এই একটা বাক্যই প্রমাণ করে তুমি আসল system চালিয়েছ।

## [en] Hostile follow-up

Traffic is ten times higher tomorrow. Give me your plan, and do not just say add servers.

## [en] Your answer

First I measure where it saturates: latency, traffic, errors, and saturation. Then I fix queries and indexes, add cache, bound connection pools, scale vertically, add a read replica if reads dominate, move slow work to queues, and only then add stateless instances behind a load balancer. Sharding is the last resort, not the first slide.

## [bn] কেন এই উত্তরটা কাজ করে

ক্রমটাই উত্তর।
মাপা থেকে শুরু করে সস্তা ঠিক আগে, দামি architecture পরে।
Server বাড়ানোর কথা শেষে বলায় বোঝা যায় তুমি টাকা আর সময় দুটোই বোঝো।

## [en] Hostile follow-up

A secret was committed to git, but we deleted the commit. Are we safe now?

## [en] Your answer

No. Git history and clones may still contain it, so I rotate the secret immediately, remove it from history where possible, add secret scanning, and check logs for misuse. Deleting the commit does not un-leak a credential.

## [bn] কেন এই উত্তরটা কাজ করে

এখানে হ্যাঁ বললেই ফাঁদে পড়তে।
আসল কাজ rotate করা, মানে পুরনো চাবি বাতিল করে নতুন দেওয়া।
সঙ্গে scanning যোগ করায় বোঝা যায় তুমি আবার যাতে না হয় সেটাও ভাবো।

## [bn] শেষ কথা

এই ঘরের মূল কথা এক বাক্যে মনে রাখো।
আগে বাঁধো, তারপর স্বয়ংক্রিয় করো, তারপর দেখো, তারপর সামলাও।
প্রতিটা interview line একবার করে মুখে বলো।
যেটায় আটকাবে, শুধু সেই অংশটা আবার শুনবে।
