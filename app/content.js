"use strict";
/* What the app knows about the repo: subjects, audio, weekly tasks, final days.
   Every path and heading here is checked by scripts/check-app.mjs. */

/* id = topics/<id>.md · audio = audio/<audio>.mp3 · glance = poster inside visuals/masterclass-visual.html
   note = visuals/<note>.md · mcq = category numbers in extras/mcq-bank.md · tag = Anki tag */
const SUBJECTS=[
{id:"sql",t:"SQL",s:"Join, index, transaction",g:0,audio:"sql",glance:"p-sql",note:"sql",mcq:[2]},
{id:"schema-design",t:"Schema design",s:"Table সাজানো, FD, ERP",g:0,audio:"schema-design",glance:"p-schema",note:"schema-design",mcq:[]},
{id:"dsa-oop-cs",t:"DSA, OOP ও CS",s:"15টা pattern, SOLID, OS, network",g:0,audio:"dsa-oop-cs",glance:"p-dsa-oop-cs",note:"dsa-oop-cs",mcq:[4,1,3]},
{id:"react-nextjs",t:"React ও Next.js",s:"JavaScript, hooks, rendering",g:0,audio:"react-nextjs",glance:"p-react-next",note:"react-nextjs",mcq:[7,5]},
{id:"node-typescript",t:"Node ও TypeScript",s:"Event loop, stream, types",g:0,audio:"node-typescript",glance:"p-node-ts",note:"node-typescript",mcq:[5]},
{id:"laravel-php",t:"Laravel ও PHP",s:"Lifecycle, Eloquent, queue",g:0,audio:"laravel-php",glance:"p-laravel",note:"laravel-php",mcq:[6]},
{id:"api-auth-security",t:"API, login ও security",s:"REST, JWT, OWASP",g:0,audio:"api-auth-security",glance:"p-api-auth-security",note:"api-auth-security",mcq:[8]},
{id:"system-design-scenarios",t:"System design",s:"45 মিনিটের কাঠামো আর drill",g:0,audio:"system-design",glance:"p-system-design",note:"system-design",mcq:[]},
{id:"behavioral-hr",t:"Behavioural ও HR",s:"গল্প, নিজের পরিচয়, বেতন",g:0,audio:"behavioral-hr",glance:"p-behavioral",note:"behavioral-hr",mcq:[]},
{id:"devops-production",t:"DevOps ও production",s:"Docker, CI/CD, monitoring",g:1,audio:"devops-production",glance:"p-devops",note:"devops-production",mcq:[]},
{id:"ai-llm",t:"AI ও LLM",s:"RAG, agent, MCP",g:1,audio:"ai-llm",glance:"p-ai-llm",note:"ai-llm",mcq:[]},
{id:"real-world-scenarios",t:"Production সমস্যা",s:"ধীর API, double payment, outage",g:1,audio:"real-world-scenarios",glance:"p-scenarios",note:"real-world-scenarios",mcq:[],cut:2},
{id:"software-engineering",t:"Software engineering",s:"SDLC, testing, architecture",g:1,audio:"software-engineering",glance:null,note:"software-engineering",mcq:[]},
{id:"any-stack",t:"অচেনা stack",s:"না জানা framework-এর প্রশ্ন",g:1,audio:"any-stack",glance:null,note:"any-stack",mcq:[]},
{id:"bangladesh-interviewer",t:"বাংলাদেশ interview",s:"ব্যক্তিগত আর tricky প্রশ্ন",g:2,audio:"bangladesh-interviewer",glance:null,note:"bangladesh-interviewer",mcq:[]},
{id:"global-interview",t:"International interview",s:"US, EU, remote, নিরাপত্তা",g:2,audio:"global-interview",glance:null,note:"global-interview",mcq:[]},
{id:"forward-deployed-engineer",t:"Forward deployed engineer",s:"Customer-এর সাথে বসে কাজ",g:2,audio:"forward-deployed-engineer",glance:null,note:"forward-deployed-engineer",mcq:[]},
{id:"roles-and-domains",t:"অন্য role ও domain",s:"SRE, data, solutions, platform",g:2,audio:"roles-and-domains",glance:null,note:"roles-and-domains",mcq:[]}];
const GROUPS=["মূল বিষয়","কাজের ভেতরের বিষয়","দেশ, role আর company অনুযায়ী"];

const AUDIO=[
["intro-and-plan","শুরু ও পুরো plan",15],["software-engineering","Software engineering",42],["sql","SQL: join, index, সব প্রশ্ন",49],
["schema-design","Schema design ও FD",48],["laravel-php","Laravel ও PHP",31],["node-typescript","Node ও TypeScript",31],
["react-nextjs","React ও Next.js",61],["api-auth-security","API, login ও security",59],["system-design","System design",59],
["dsa-oop-cs","DSA, OOP ও CS",57],["devops-production","DevOps ও production",61],["ai-llm","AI ও LLM",43],
["real-world-scenarios","Production সমস্যা",52],["behavioral-hr","Behavioural ও HR",40],["any-stack","অচেনা stack",41],
["bangladesh-interviewer","বাংলাদেশ interview",24],["global-interview","International interview",34],
["forward-deployed-engineer","Forward deployed engineer",29],["roles-and-domains","অন্য role ও domain",19],
["beyond-technical","Technical-এর বাইরে: বেতন, offer, joining",26]];

const PLAN="extras/study-calendar-90.md",ROUNDS="extras/practice-rounds.md",MOCKS="extras/mock-interviews.md",DRILLS="extras/coding-drills.md";
const T=s=>"topics/"+s+".md";
/* One row per tick box in the plan file, in the same order. id is what progress is saved under: never reuse or renumber it.
   m = minutes · to = where the button goes · read = questions to go through, one at a time ([file, part numbers, optional title filter]) · also = in the plan's reading list, but with no task of its own */
const ALGO={read:[[DRILLS,["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15"]]],loop:true};
const MOCK={to:MOCKS+"#9-when-to-do-the-eight-mocks"};
const WEEKS=[
{t:"আগে নিজের গল্প",tasks:[
 {id:"1a",t:"Pitch, দুইটা project talk আর প্রথম গল্পগুলো লিখুন",m:360,to:"project-defence.md"},
 {id:"1b",t:"Behavioural part 0 থেকে 2 পড়ুন",m:135,read:[[T("behavioral-hr"),["0","1","2"]]]},
 {id:"1c",t:"Version card পড়ুন",m:60,to:"extras/version-card.md"},
 {id:"1d",t:"সময়ের খাতা শুরু করুন, প্রথম 25টা core card দেখুন",m:45,go:"#cards"}]},
{t:"গল্প শেষ, SQL শুরু",tasks:[
 {id:"2a",t:"দুইটা project আর 8টা গল্প শেষ করুন, শুধু সত্যি সংখ্যা দিয়ে",m:120,to:MOCKS+"#6-story-bank-812-star-stories-many-questions-each"},
 {id:"2b",t:"SQL পড়ুন",m:240,read:[[T("sql"),["1","2","3","4","5","6","8","9"]]]},
 {id:"2c",t:"SQL drill, ঘড়ি ধরে",m:120,to:T("sql")+"#part-13--drills-write-before-looking-answers-below-each"},
 {id:"2d",t:"Algorithm-এর পরের pattern",m:120,...ALGO,also:[[T("dsa-oop-cs"),["1","2"]]]}]},
{t:"SQL আর schema",tasks:[
 {id:"3a",t:"Schema design পড়ুন",m:120,read:[[T("schema-design"),["1","2","3","4","8"]]]},
 {id:"3b",t:"SQL live set (E13)",m:120,to:ROUNDS+"#e13-sql-live-set"},
 {id:"3c",t:"Schema drill, প্রতিটা 30 মিনিট, মুখে বুঝিয়ে",m:120,to:T("schema-design")+"#part-10--design-drills-30-minutes-each-aloud-paper-first"},
 {id:"3d",t:"Algorithm-এর পরের pattern",m:150,...ALGO},
 {id:"3e",t:"Mock 1, সাথে review",m:90,...MOCK}]},
{t:"আসল code-এ OOP",tasks:[
 {id:"4a",t:"OOP আর CS পড়ুন",m:120,read:[[T("dsa-oop-cs"),["4","5"]]]},
 {id:"4b",t:"Expense splitter বানান (E1)",m:180,to:ROUNDS+"#e1-expense-splitter"},
 {id:"4c",t:"Algorithm-এর পরের pattern",m:180,...ALGO},
 {id:"4d",t:"দুইটা project talk আবার বলুন, দুর্বল সংখ্যা বদলে মাপা সংখ্যা দিন",m:120,to:"project-defence.md#metrics-honesty"}]},
{t:"Design আর booking",tasks:[
 {id:"5a",t:"System design পড়ুন",m:120,read:[[T("system-design-scenarios"),["1","2"]]]},
 {id:"5b",t:"Booking slot বানান (E3)",m:150,to:ROUNDS+"#e3-appointment-slots-with-concurrency"},
 {id:"5c",t:"দুইটা design, ঘড়ি ধরে",m:120,read:[[T("system-design-scenarios"),["3"],/^Drill (1|6|8|9|10):/]],loop:true},
 {id:"5d",t:"Algorithm-এর পরের pattern",m:120,...ALGO},
 {id:"5e",t:"Mock 2, সাথে review",m:90,...MOCK}]},
{t:"Backend আর প্রথম bug hunt",tasks:[
 {id:"6a",t:"Node আর Laravel পড়ুন",m:210,read:[[T("node-typescript"),["Map"]],[T("laravel-php"),["Map"]]]},
 {id:"6b",t:"Parking lot বানান (E2)",m:150,to:ROUNDS+"#e2-parking-lot"},
 {id:"6c",t:"Bug hunt 1: clinic booking",m:120,to:"extras/practice/bug-hunt-1/TASK.md"},
 {id:"6d",t:"Algorithm-এর পরের pattern",m:120,...ALGO}]},
{t:"API, login আর অন্যের code",tasks:[
 {id:"7a",t:"API আর login পড়ুন",m:135,read:[[T("api-auth-security"),["1","2","3","4","6"]]]},
 {id:"7b",t:"Bug hunt 2 আর 3",m:180,to:ROUNDS+"#e4-bug-hunt"},
 {id:"7c",t:"Code review 1: Laravel",m:90,to:"extras/practice/review-1-laravel.md"},
 {id:"7d",t:"একটা schema, কাগজে",m:60,to:"extras/erp-schema-drill.md"},
 {id:"7e",t:"Algorithm-এর পরের pattern",m:45,...ALGO},
 {id:"7f",t:"Mock 3, সাথে review",m:90,...MOCK}]},
{t:"React",tasks:[
 {id:"8a",t:"React আর Next.js পড়ুন",m:180,read:[[T("react-nextjs"),["1","2","3","4","5","6"]]]},
 {id:"8b",t:"Autocomplete (E7) আর data table (E8) বানান",m:240,to:ROUNDS+"#e7-autocomplete-search"},
 {id:"8c",t:"React 19 আর Next.js 16-এর প্রশ্ন, মুখে বলুন",m:180,to:T("react-nextjs")+"#part-5--nextjs-app-router"}]},
{t:"Next.js lab আর review",tasks:[
 {id:"9a",t:"Next.js lab (E10)",m:180,to:ROUNDS+"#e10-nextjs-16-catalogue-lab"},
 {id:"9b",t:"Tabs আর modal বানান (E9)",m:120,to:ROUNDS+"#e9-accessible-tabs-and-modal"},
 {id:"9c",t:"Code review 2: Node",m:90,to:"extras/practice/review-2-node.md"},
 {id:"9d",t:"Algorithm, একটা pattern আবার",m:60,...ALGO},
 {id:"9e",t:"সবচেয়ে দুর্বল বিষয়টা ঠিক করুন",m:60,go:"#topics"},
 {id:"9f",t:"Mock 4, সাথে review",m:90,...MOCK}]},
{t:"AI নিয়ে কাজ, তারপর নতুন পড়া বন্ধ",tasks:[
 {id:"10a",t:"AI-এর সাহায্যে feature, দুইবার (E5)",m:240,to:ROUNDS+"#e5-ai-assisted-feature"},
 {id:"10b",t:"একটা পুরো design (E14)",m:120,to:ROUNDS+"#e14-system-design-with-depth"},
 {id:"10c",t:"Algorithm, পুরোনো pattern আবার",m:105,...ALGO},
 {id:"10d",t:"যা আটকায় সেটা ঠিক করুন",m:135,go:"#topics"},
 {id:"10e",t:"দিন 70: আজকের পর নতুন topic নয়",m:0,to:PLAN+"#ready-now-stop"}]},
{t:"Mock-এর সপ্তাহ",tasks:[
 {id:"11a",t:"Mock 5 আর 6, সাথে review",m:180,...MOCK},
 {id:"11b",t:"দুই-তিনটা design (E14)",m:180,to:ROUNDS+"#e14-system-design-with-depth"},
 {id:"11c",t:"নিজের project-এ live feature যোগ (E15)",m:120,to:ROUNDS+"#e15-extend-your-own-project-live"},
 {id:"11d",t:"SQL live set আবার",m:60,to:ROUNDS+"#e13-sql-live-set"},
 {id:"11e",t:"Algorithm, একটা pattern",m:30,...ALGO},
 {id:"11f",t:"যা আটকায় সেটা ঠিক করুন",m:30,go:"#topics"}]},
{t:"প্রমাণ করুন",tasks:[
 {id:"12a",t:"Mock 7 আর 8, সাথে review",m:180,...MOCK},
 {id:"12b",t:"ছয়টা exit test, আর যা ঠিক করা দরকার",m:270,to:PLAN+"#six-exit-tests"},
 {id:"12c",t:"SQL live set আবার",m:60,to:ROUNDS+"#e13-sql-live-set"},
 {id:"12d",t:"একটা schema, কাগজে",m:60,to:"extras/erp-schema-drill.md"},
 {id:"12e",t:"Algorithm, একটা pattern",m:30,...ALGO}]}];

/* 15 minutes of speaking a day. The day number picks one, so there is nothing to choose. */
const SPEAK=[
{t:"নিজের পরিচয়, 90 সেকেন্ড",d:"একবার record করুন। তারপর শুনে একটা জিনিস ঠিক করে আবার বলুন।",to:"project-defence.md#walkthrough-versions"},
{t:"প্রথম project, 2 মিনিট",d:"সমস্যা, কী বানিয়েছেন, আপনার অংশ, একটা কঠিন সিদ্ধান্ত, একটা মাপা ফল।",to:"project-defence.md#walkthrough-versions"},
{t:"5টা পুরোনো card, না দেখে",d:"4টা ঠিক বললে পাশ। না পারলে কাল ওই card-গুলোই আবার।",go:"#cards/gate"},
{t:"একটা কঠিন bug-এর গল্প, 3 মিনিট",d:"অবস্থা, আপনার কাজ, কী করলেন, ফল। বানানো সংখ্যা নয়।",to:MOCKS+"#6-story-bank-812-star-stories-many-questions-each"},
{t:"দ্বিতীয় project, 2 মিনিট",d:"শেষে নিজেকে একটা কঠিন প্রশ্ন করুন, আর সেটার উত্তর দিন।",to:"project-defence.md#walkthrough-versions"},
{t:"5টা পুরোনো card, না দেখে",d:"4টা ঠিক বললে পাশ। না পারলে কাল ওই card-গুলোই আবার।",go:"#cards/gate"},
{t:"একটা ভুল আর তা থেকে শেখা, 3 মিনিট",d:"দোষ অন্যের ঘাড়ে নয়। কী বদলেছেন সেটা বলুন।",to:"project-defence.md#failure-story-template"}];

/* The last 7 days. plan = you followed the 12 weeks. now = you start only now. Same table as "The final 7 days" in the plan file. */
const CO="extras/company-prep-template.md",CARD="extras/interview-day.md";
const LAST={
7:{plan:[["Core card",25,"#cards"]],now:[["Core card",45,"#cards"],["Pitch আর দুইটা project talk",105,"project-defence.md"]]},
6:{plan:[["Core card",25,"#cards"],["যেটা দুর্বল, শুধু সেটা",30,"#topics"]],now:[["Core card",45,"#cards"],["SQL sheet",60,"sql-and-schema.md"],["একটা coding pattern",45,DRILLS]]},
5:{plan:[["Core card",25,"#cards"],["একটা live mock",60,MOCKS+"#2-the-45-minute-structured-mock"]],now:[["Core card",45,"#cards"],["একটা live mock আর তার নোট",105,MOCKS+"#2-the-45-minute-structured-mock"]]},
4:{plan:[["Core card",25,"#cards"],["Company প্রস্তুতি",75,CO]],now:[["Core card",45,"#cards"],["Company প্রস্তুতি",75,CO],["একটা schema, কাগজে",30,"extras/erp-schema-drill.md"]]},
3:{plan:[["Core card",25,"#cards"],["শেষ live mock",60,MOCKS+"#2-the-45-minute-structured-mock"]],now:[["Core card",45,"#cards"],["শেষ live mock আর তার নোট",105,MOCKS+"#2-the-45-minute-structured-mock"]]},
2:{plan:[["Core card",25,"#cards"],["রাস্তা বা camera পরীক্ষা",20,CARD+"#3-travel-buffer-rule-dhaka"]],now:[["Core card",45,"#cards"],["সর্বোচ্চ 3টা জিনিস ঠিক করুন",30,"#topics"],["রাস্তা বা camera পরীক্ষা",20,CARD+"#3-travel-buffer-rule-dhaka"]]}};
const NIGHT=[
"দুপুর 2টার পর আর কফি নয়",
"45 মিনিট ঝালাই, মুখে বলে: পরিচয়, 2টা project, 10টা মূল উত্তর",
"ঠিকানা, নাম, phone নম্বর বা meeting link offline রাখুন",
"কাপড়, 3 কপি CV, খাতা, কলম গুছিয়ে রাখুন। Online হলে camera, mic আর mobile data পরীক্ষা",
"সন্ধ্যায় সব ফাইল বন্ধ। পড়া শেষ",
"শোয়ার আগে কালকের কাজ কাগজে লিখে সরিয়ে রাখুন"];
const HOUR=[
"রোজকার চা বা কফি, বাড়তি নয়",
"10 মিনিট হাঁটুন",
"নিজের পরিচয় একবার, LEFT JOIN-এর উদাহরণ একবার। তারপর আর notes নয়",
"2 থেকে 5 মিনিট ধীরে শ্বাস, ছাড়ার সময়টা একটু লম্বা",
"মাথা ফাঁকা হলে বলুন: “Let me restate the question.”"];

/* Bangla spellings and near words people type, turned into the word used in the files. */
const WORDS={"জয়েন":"join","লেফট":"left","রাইট":"right","ইনার":"inner","ইনডেক্স":"index","ডেডলক":"deadlock","ট্রানজেকশন":"transaction","ট্রানজ্যাকশন":"transaction","লক":"lock","কোয়েরি":"query","কুয়েরি":"query","টেবিল":"table","স্কিমা":"schema","নরমালাইজেশন":"normalization","ক্যাশ":"cache","ক্যাশিং":"caching","কিউ":"queue","মিডলওয়্যার":"middleware","রিয়্যাক্ট":"react","হুক":"hook","স্টেট":"state","নোড":"node","লারাভেল":"laravel","ডকার":"docker","টোকেন":"token","সেশন":"session","লগইন":"login","সিকিউরিটি":"security","স্যালারি":"salary","বেতন":"salary","প্রজেক্ট":"project","টেস্ট":"test","ডিজাইন":"design","প্যাটার্ন":"pattern","ক্লোজার":"closure","প্রমিজ":"promise","ইভেন্ট":"event","লুপ":"loop","এজেন্ট":"agent","পেমেন্ট":"payment","বুকিং":"booking","নোটিশ":"notice","ইনভয়েস":"invoice","স্টক":"stock","ভিসা":"visa","রিমোট":"remote"};
/* Shorter paths, in minutes per task. The totals are the main-work hours in "60 or 30 days left" in the plan file: 78 h and 34 h. */
const PATHS={
60:{"1a":360,"1b":135,"1c":60,"2a":120,"2b":240,"2c":120,"2d":120,"3a":120,"3b":120,"3c":120,"3d":150,"3e":90,"4b":180,"4c":180,"4d":60,"5a":150,"5b":150,"5c":120,"5d":120,"5e":90,"6c":120,"7a":135,"7c":90,"7d":60,"7f":90,"8b":120,"9a":180,"9b":120,"10a":240,"10b":120,"10c":90,"11b":60,"11d":60,"12a":180,"12b":210},
30:{"1a":360,"1b":60,"2a":120,"2b":180,"2c":120,"2d":120,"3a":90,"3c":120,"3d":150,"3e":90,"4b":180,"5a":90,"5c":90,"6c":120,"7c":90,"8b":60}};
