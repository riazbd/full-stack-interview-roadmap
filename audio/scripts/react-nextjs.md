# React and Next.js Interview Course

## [bn] প্রথম এক মিনিটের রোডম্যাপ

আসসালামু আলাইকুম। আজ আমরা React আর Next.js একটানা শুনে শিখব। প্রথমে JavaScript এর ভিত্তি। তারপর React কীভাবে state থেকে screen বানায়। তারপর hooks। তারপর state কোথায় রাখবে, সেই সিদ্ধান্ত। তারপর Next.js এ server আর client এর সীমানা, cache, আর rendering এর পছন্দ। শেষে performance, browser, security, accessibility, আর Vue এর সঙ্গে সৎ তুলনা। একটা ছবি মনে রাখো। Browser এ JavaScript একটা main thread এ চলে। React state কে UI তে বদলায়। Next.js ঠিক করে UI কোথায় তৈরি হবে, আর ডেটা কতটা টাটকা থাকবে। প্রতিটা অংশের শেষে English interview line শুনবে। তারপর বাংলায় তার মানে শুনবে। লাইনগুলো মুখে বলার অভ্যাস করো।

## [bn] JavaScript এর ভিত্তি এক, variable, scope, hoisting

প্রথম প্রশ্ন। var, let, const এর পার্থক্য কী। var পুরনো। var পুরো function জুড়ে দেখা যায়। ঘোষণার আগেই তার মান undefined হয়ে থাকে। let আর const শুধু নিজের block এর ভেতরে থাকে। Block মানে কোঁকড়া বন্ধনীর ভেতরের এলাকা। ঘোষণার আগের সময়টাকে বলে temporal dead zone, সংক্ষেপে TDZ। ওই সময়ে variable ছুঁলে error আসবে। চুপচাপ undefined আসবে না। এটা ভালো, কারণ ভুল তাড়াতাড়ি ধরা পড়ে। const মানে নামটাকে নতুন মান দেওয়া যাবে না। কিন্তু const এর ভেতরের object বদলানো যায়। যেমন user এর নাম বদলানো যায়। কিন্তু user নামে নতুন object বসানো যায় না। তাই const মানেই immutable নয়। Immutable মানে একেবারে বদলানো যায় না। নিয়মটা সহজ। Default হিসেবে const। মান সত্যিই বদলালে let। নতুন কোডে var নয়। Dashboard এর filter এ const নিরাপদ। Pagination এর page বদলায়, সেখানে let।

Scope মানে নামটা কোথায় দেখা যায়। Hoisting মানে লাইন উপরে উঠে যাওয়া নয়। Engine প্রথমে নামগুলো নথিভুক্ত করে। তারপর লাইন ধরে কোড চালায়। Function declaration পুরোপুরি আগেই তৈরি থাকে। তাই ঘোষণার আগে ডাকা যায়। কিন্তু const এ রাখা arrow function শুধু ওই লাইনে মান পায়। তার আগে ডাকলে TDZ error। var আগেই undefined পায়। এই পার্থক্য output prediction প্রশ্নে আসে। নিজে কোড লেখার সময় তবু আগে ঘোষণা করে পরে ব্যবহার করো। Refactor করার সময় সাবধান। সাধারণ function উপরে সরালে চলতে পারে। Arrow function উপরে সরালে ভাঙতে পারে।

## [bn] JavaScript এর ভিত্তি দুই, closure, this, prototype

Closure মানে function তার জন্মের জায়গার variable মনে রাখে। বাইরের function শেষ হয়ে গেলেও মনে রাখে। যেন function একটা ব্যাগে variable নিয়ে ঘোরে। Counter এর উদাহরণ ভাবো। ভেতরের function প্রতিবার count বাড়ায়। কারণ সে আগের count মনে রেখেছে। Loop এর বিখ্যাত প্রশ্নটা এখান থেকে আসে। var দিয়ে loop চালিয়ে timer বসালে তিনবার তিন ছাপা হয়। কারণ সব timer একই i দেখে। Loop শেষ হলে i হয়ে যায় তিন। let দিয়ে চালালে শূন্য, এক, দুই ছাপা হয়। কারণ প্রতিবার নতুন i তৈরি হয়। প্রতিটা closure নিজের i ধরে রাখে। React এর event handler ও closure। Delete বোতাম নিজের row এর id মনে রাখে। Debounce ও closure, কারণ সে timer মনে রাখে। Hooks এর ভেতরেও closure আছে। ফাঁদ হলো memory। বড় array ধরে রাখা listener সরানো না হলে সেই memory আটকে থাকে।

এবার this। this ঠিক হয় function কীভাবে ডাকা হলো, তার উপর। কোথায় লেখা হলো, তার উপর নয়। চারটা নিয়ম মনে রাখো। এক, new দিয়ে ডাকলে this হবে নতুন object। দুই, call, apply, bind দিয়ে ডাকলে this হবে দেওয়া object। তিন, object এর method হিসেবে ডাকলে this হবে ডটের বাঁয়ের object। চার, সাধারণভাবে ডাকলে strict mode এ this হবে undefined। Arrow function ব্যতিক্রম। সে চারপাশের this নেয়। Bind করেও সেটা বদলানো যায় না। Method আলাদা করে variable এ রাখলে caller হারিয়ে যায়। তখন this হারায়। setTimeout এ method সরাসরি দিলেও একই সমস্যা। সমাধান হলো arrow function এর ভেতরে method ডাকা, অথবা bind করা। আধুনিক React এ function component এ this প্রায় লাগে না। তবু callback বুঝতে এটা দরকার।

Prototype হলো JavaScript এর উত্তরাধিকারের আসল ব্যবস্থা। প্রতিটা object এর পেছনে আরেকটা object এর লিংক থাকে। Property নিজের কাছে না পেলে JavaScript শিকল ধরে উপরে খোঁজে। Class হলো এই ব্যবস্থার উপর পরিষ্কার লেখার ধরন। Java এর মতো আলাদা ব্যবস্থা নয়। Dog class Animal থেকে বাড়লে, Dog এর object প্রথমে Dog prototype এ খোঁজে। তারপর Animal prototype এ। তারপর Object prototype এ। শেষে null। Method prototype এ একবার থাকে। সব instance সেটা ভাগ করে। Constructor এর ভেতরে method বসালে প্রতিটা instance এ আলাদা কপি তৈরি হয়। সেটা অপচয়। Stateful জিনিসে class চলতে পারে, যেমন client বা parser। React এ সাধারণ function আর object ই বেশি। গভীর inheritance এর বদলে composition ভালো। মানে ছোট ছোট অংশ জুড়ে বানানো।

## [bn] JavaScript এর ভিত্তি তিন, সমতা, event loop, promise

দুটো সমান চিহ্ন আর তিনটে সমান চিহ্নের পার্থক্য। তিনটে সমান মানে type আর মান দুটোই মিলতে হবে। কোনো বদল হবে না। দুটো সমান তুলনার আগে type বদলে নেয়। তাই শূন্য আর খালি string সমান হয়ে যায়। খালি array আর false ও সমান হতে পারে। এগুলো অদ্ভুত নিয়ম। তাই সবসময় তিনটে সমান ব্যবহার করো। একটাই পরিচিত ব্যতিক্রম আছে। কোনো মান null অথবা undefined কিনা, একসঙ্গে দেখতে দুটো সমান আর null ব্যবহার করা যায়। অনেক দল তবু এটা নিষেধ করে, পরিষ্কার থাকার জন্য। NaN নিজের সঙ্গেও সমান নয়। NaN যাচাই করতে Number is NaN ব্যবহার করো। Object এর তুলনা মানের তুলনা নয়। দুটো আলাদা object দেখতে এক হলেও সমান নয়। তুলনা হয় একই object কিনা। এই কথাটাই React re-render আর memo এর ভিত্তি। API থেকে সংখ্যা এল, form থেকে string এল। দুটো সমান দিয়ে মেলালে ভুল লুকিয়ে থাকে। সীমানায় type ঠিক করে নাও।

Event loop বুঝলে অনেক bug পরিষ্কার হয়। JavaScript একবারে একটা কাজ করে। প্রথমে synchronous কোড চলে। তারপর সব microtask চলে। Promise এর then আর await এর পরের অংশ microtask। তারপর browser paint করার সুযোগ পায়। তারপর একটা macrotask চলে। Timer, click, আর input output এর callback macrotask। তাই এক, timer এ দুই, promise এ তিন, তারপর চার লিখলে output হবে এক, চার, তিন, দুই। setTimeout এ শূন্য দিলেও সঙ্গে সঙ্গে চলে না। Sync আর microtask শেষ হওয়ার পর চলে। লম্বা loop main thread আটকে রাখলে click আর paint দুটোই আটকে যায়। বড় CSV একবারে parse করলে spinner ঘুরবে না। কাজ ভাগ করে দাও। অথবা Web Worker এ পাঠাও। Web Worker হলো পেছনে চলা আলাদা thread। শেষ না হওয়া microtask ও paint আটকে দিতে পারে।

Promise হলো ভবিষ্যতের মানের বাক্স। অবস্থা তিনটা। Pending মানে অপেক্ষা করছে। Fulfilled মানে সফল। Rejected মানে ব্যর্থ। async await হলো promise লেখার পরিষ্কার ধরন। await শুধু ওই function থামায়। পুরো thread থামায় না। Promise all সমান্তরালে চালায়। একটা ব্যর্থ হলেই পুরোটা ব্যর্থ। বাকিগুলো চলতে থাকে, কিন্তু ফল পাওয়া যায় না। Promise allSettled সবগুলোর ফল দেয়। কোনটা সফল, কোনটা ব্যর্থ, দুটোই জানা যায়। Dashboard এর widget এ আংশিক সফল চললে allSettled ভালো। Promise race যেটা আগে শেষ হয়, সেটাই নেয়। সফল হোক বা ব্যর্থ। Timeout বানাতে race ব্যবহার হয়। তবে AbortController আরও ভালো। স্বাধীন call হলে সমান্তরালে চালাও। একটার id দিয়ে আরেকটা লাগলে পরপর await করো। Loop এর ভেতরে স্বাধীন কাজে await দিলে সব ধীর হয়ে যায়। forEach এর ভেতরে async দিলে অপেক্ষা হয় না। এটা বড় ফাঁদ। await ভুলে গেলে promise object হাতে থাকে। সেটা truthy, তাই if পরীক্ষা পাশ করে যায়। Error ধরতে try, catch, finally ব্যবহার করো। Finally তে loading বন্ধ করো।

## [bn] JavaScript এর ভিত্তি চার, debounce আর throttle

Debounce মানে থামলে তারপর একবার চালাও। Search box এ user টাইপ করতে থাকে। প্রতিটা অক্ষরে request পাঠানো অপচয়। তিনশো millisecond থামলে একবার পাঠাও। Autosave আর resize শেষে layout হিসাবেও debounce ভালো। Throttle মানে চলতে থাকলেও নির্দিষ্ট হারের বেশি নয়। Scroll, drag, mousemove এ throttle ভালো। Sticky header এর scroll handler প্রতি সেকেন্ডে দুশোবার চলার দরকার নেই। একশো millisecond এ একবার যথেষ্ট। Debounce বানাতে আগের timer বাতিল করে নতুন timer বসাতে হয়। Throttle বানাতে শেষ চলার সময় মনে রাখতে হয়। React এ সাবধান। Render এর ভেতরে নতুন debounced function বানালে প্রতিবার নতুন timer তৈরি হয়। তখন debounce কাজ করে না। Function টা ref বা memo তে স্থির রাখো। অথবা value টাকেই debounce করো। Component চলে গেলে pending call বাতিল করো। আর মনে রাখো, debounce server এর rate limit নয়। User সরাসরি API ডাকতে পারে। Server এ সীমা থাকতেই হবে।

## [en] Interview lines for JavaScript core

Const by default, let when reassignment is needed, never var. Let and const are block scoped with a temporal dead zone, so use before declare throws instead of silently returning undefined.

Declarations are hoisted, initializations are not. Function declarations are usable early, let and const throw in the temporal dead zone, and var gives undefined.

A closure is a function plus the variables it captured from its birthplace. With var the loop shares one variable so all timers see three. With let each iteration gets its own binding.

This depends on how a function is called, while arrow functions capture this lexically from their surroundings.

JavaScript inheritance is prototype based. Objects delegate to a prototype chain, and class is syntax sugar over that, with methods shared on the prototype.

I always use strict equality because loose equality coerces types with unintuitive rules. The only idiomatic exception is checking for null or undefined.

Synchronous code runs first, then all microtasks like promise callbacks, then one macrotask like a timer. That is why the order is one, four, three, two.

Promise all is parallel and fail fast. All settled waits for every outcome. Race takes the first to settle. I pick based on whether partial success is acceptable.

Debounce waits for silence then runs once, right for search. Throttle caps the rate during continuous events, right for scroll.

## [bn] এই লাইনগুলোর মানে

মানে হলো, default const, বদলাতে হলে let, var নয়। ঘোষণা আগে নথিভুক্ত হয়, মান বসানো নয়। Closure জন্মের জায়গার variable ধরে রাখে। this ডাকার ধরনে ঠিক হয়, arrow চারপাশের this নেয়। Class এর পেছনে prototype chain। সমতায় সবসময় কড়া তুলনা। ক্রম হলো sync, microtask, macrotask। Promise বাছতে হয় আংশিক সফল চলবে কিনা দেখে। Debounce থামার পর, throttle হারে বাঁধা।

## [bn] React এর মানসিক ছবি, render, key, controlled, hooks এর নিয়ম

এবার React। State বদলালে কী হয়। তিনটা ধাপ আলাদা করো। Render মানে component function ডেকে UI এর বর্ণনা বানানো। এই বর্ণনাকে element tree বলে। Reconciliation মানে নতুন বর্ণনা পুরনো বর্ণনার সঙ্গে মেলানো। কোথায় পার্থক্য, সেটা বের করা। Commit মানে আসল DOM এ শুধু বদলানো অংশটুকু লাগানো। Component আবার render হয় তিন কারণে। নিজের state বদলালে। Parent আবার render হলে। অথবা ব্যবহৃত context বদলালে। Props বদলানো আলাদা কারণ নয়। Parent render হয়ে নতুন props পাঠিয়েছে। Re-render নিজে সাধারণত সস্তা। দামি হলো DOM লেখা, layout, আর render এর ভেতরের ভারী হিসাব। তাই virtual DOM দ্রুত, এই উত্তর দুর্বল। Senior উত্তর হলো profile করে দেখা। React DevTools Profiler দিয়ে মাপো। তারপর ভারী অংশ ঠিক করো। State ব্যবহারের জায়গার কাছে রাখলে ছোট অংশ render হয়। Search box এর state page এর মাথায় থাকলে টাইপ করলেই পুরো page render হয়। State search component এ নামালেই সমস্যা কমে। Memo লাগে না। আর state সরাসরি বদলিও না। Array তে push করে একই array set করলে React ভাবতে পারে কিছু বদলায়নি। Screen পুরনো থেকে যাবে। বদলানো ডেটার জন্য নতুন reference বানাও।

Key হলো list এর প্রতিটা row এর স্থায়ী পরিচয়। React key দেখে বোঝে কোন row আগের কোন row। Index কে key বানালে বিপদ। প্রথম row মুছলে বাকিরা এক ঘর সরে যায়। React পুরনো row এর state নতুন row তে বসিয়ে দেয়। Input এর লেখা ভুল পণ্যের পাশে দেখায়। Invoice এর line item এ এটা বাস্তব bug। Database id key হিসেবে ব্যবহার করো। Id না থাকলে ডেটা তৈরির সময় id বানাও। Render এর ভেতরে random key বানিও না। প্রতিবার নতুন key মানে প্রতিবার নতুন component। State হারাবে, কাজ ধীর হবে। Index key শুধু স্থির list এ চলতে পারে। যেখানে reorder, filter, delete নেই, আর row তে state নেই। Key দিয়ে ইচ্ছে করে reset ও করা যায়। Form এ user id key দিলে user বদলালে পুরো form নতুন হয়। Effect দিয়ে reset করার চেয়ে এটা পরিষ্কার।

Controlled input এ মান থাকে React state এ। প্রতিটা keystroke এ state বদলায়, render হয়। Live validation, formatting, character count সহজ হয়। Uncontrolled input এ মান থাকে DOM এ। Submit এর সময় পড়ে নিলেই হয়। বড় form এ এটা হালকা। চল্লিশ field এর ERP form প্রতিটা অক্ষরে render হলে ভারী হয়। React Hook Form বেশিরভাগ uncontrolled ভাবে কাজ করে। প্রতিটা field আলাদা করে শোনে। File input সবসময় uncontrolled। Browser তার মান বসাতে দেয় না। Value দিয়ে onChange না দিলে input read only হয়ে যায়। Value undefined থেকে string হলে React সতর্ক করে। তাই শুরুতে খালি string দাও। Search আর নির্ভরশীল field এ controlled ভালো। শুধু submit এ মান লাগলে uncontrolled ভালো।

Hooks এর নিয়ম একটাই। Hook সবসময় component এর উপরে, শর্ত ছাড়া, একই ক্রমে ডাকতে হবে। Condition, loop, early return এর পরে hook নয়। কারণ React hook এর state call এর ক্রম অনুযায়ী সাজিয়ে রাখে। একটা hook বাদ পড়লে পরেরগুলো ভুল ঘরে পড়ে। State নষ্ট হয়। Loading হলে আগে return করে তারপর effect রাখলে প্রথমে চলতে পারে। Loading বদলালেই hook এর সংখ্যা বদলে error আসবে। সমাধান সহজ। Hook আগে ডাকো। শর্ত hook এর ভেতরে রাখো। অথবা আলাদা child component বানিয়ে শর্তে render করো। Event handler বা সাধারণ function এ hook ডাকা যায় না। Custom hook এর নাম use দিয়ে শুরু করতে হয়। তাহলে lint নিয়ম ধরতে পারে।

## [bn] Hooks গভীরে এক, useState আর useEffect

useState render এর পরেও মান ধরে রাখে। Setter নতুন render এর ব্যবস্থা করে। একই event এ অনেক setter থাকলে React সেগুলো এক render এ জড়ো করে। একে batching বলে। State প্রতিটা render এর snapshot। মানে ওই মুহূর্তের ছবি। একই handler এ count যোগ এক দুবার লিখলে দুবারই একই পুরনো count দেখে। ফলে বাড়ে একবারই। আগের মানের উপর নির্ভর করলে functional update লেখো। মানে আগের মান নিয়ে নতুন মান বানাও। তখন দুবারই বাড়বে। Cart এ দ্রুত add চাপলে এটা দরকার। ভারী হিসাব দিয়ে প্রাথমিক মান বানালে lazy initializer ব্যবহার করো। Function আকারে দিলে একবারই চলে। সরাসরি হিসাব দিলে প্রতিটা render এ চলে, ফল ফেলে দেওয়া হয়। Setter এর পরপরই state পড়লে পুরনো মান দেখবে। এটা bug নয়, snapshot এর নিয়ম। অন্য state থেকে হিসাব করা মান state এ রেখো না। Render এই হিসাব করো। Props কপি করে state এ রাখারও সাধারণত দরকার নেই।

useEffect হলো React এর বাইরের জগতের সঙ্গে যোগাযোগ। Fetch, subscription, timer, analytics, হাতে DOM বদলানো। Effect render আর commit এর পরে চলে। Dependency array বলে কখন আবার চলবে। Array না দিলে প্রতিটা render এ। খালি array দিলে শুধু mount এ। মান দিলে সেই মান বদলালে। তুলনা হয় কড়া সমতায়। Cleanup মানে যোগাযোগ গুটিয়ে নেওয়া। Subscription বন্ধ করা। Timer থামানো। পুরনো fetch abort করা। Search এ user দ্রুত টাইপ করলে পুরনো ধীর response পরে এসে নতুন ফল মুছে দিতে পারে। AbortController দিয়ে cleanup এ পুরনো request বাতিল করলে এই race বন্ধ হয়। কিন্তু সব কাজে effect লাগে না। Derived মান render এ হিসাব করো। Click এর কাজ handler এ করো। Prop বদলালে reset করতে key ব্যবহার করো। State এর শৃঙ্খল effect দিয়ে বানিও না। Dependency বাদ দিলে পুরনো মান আটকে থাকে। Object বা array সরাসরি dependency তে দিলে প্রতিবার নতুন reference তৈরি হয়। Effect বারবার চলতে থাকে। Development এ StrictMode effect একবার বাড়তি চালিয়ে cleanup যাচাই করে। এটা production এর double fetch bug নয়। StrictMode সরিয়ে সমাধান করো না। Fetch এর জন্য TanStack Query আরও ভালো, কারণ cache আর error state সে সামলায়।

## [bn] Hooks গভীরে দুই, stale closure, memo, ref, custom hook

Stale closure মানে পুরনো মান আটকে যাওয়া। Timer বা socket handler অনেক পরে চলে। সে জন্মের render এর মান দেখে। Interval এ count যোগ এক লিখে dependency খালি রাখলে count শূন্যেই আটকে থাকে। Screen এক পর্যন্ত গিয়ে থামে। সমাধান তিনটা। এক, functional update, যাতে পুরনো মান পড়তেই না হয়। দুই, ঠিক dependency দেওয়া, যাতে effect আবার তৈরি হয়। তিন, সর্বশেষ মান ref এ রাখা, যাতে লম্বা জীবনের callback সেটা পড়তে পারে। Socket handler workspace বদলানোর পর পুরনো tenant দেখালে এটাই কারণ। হয় tenant বদলালে আবার subscribe করো, নয়তো latest value ref ব্যবহার করো। Exhaustive deps lint সতর্ক করলে চুপ করিয়ে দিও না। ওই সতর্কতা সাধারণত আসল stale bug ধরিয়ে দেয়।

Memo মানে মনে রাখা। useMemo হিসাব করা মান মনে রাখে। useCallback function এর পরিচয় স্থির রাখে। React memo props একই থাকলে component render বাদ দেয়। Props এর তুলনা অগভীর। মানে reference মিললেই এক ধরা হয়। Memo নিজেও খরচ করে। তুলনা, memory, কোডের জটিলতা। Profiler এ প্রমাণ না থাকলে memo বসিও না। সস্তা যোগ বিয়োগে memo লাগে না। প্রতিটা handler এ useCallback লাগে না। Child memo করা না থাকলে useCallback একা কিছু করে না। Inline object prop দিলে প্রতিবার নতুন object তৈরি হয়। তখন memo ভেঙে যায়। কখন memo লাগবে। মাপা ভারী হিসাব হলে। পাঁচশো row এর table এ শুধু বদলানো row render করতে হলে। Effect এর dependency স্থির রাখতে হলে। আগে state কাছে নামাও, component ভাগ করো। তারপর memo। React Compiler কিছু setup এ নিজে memo করতে পারে। তবু মডেলটা জানতে হবে। Interview তে মডেলটাই পরীক্ষা হয়।

useRef একটা স্থির বাক্স। তার current মান বদলালে screen বদলায় না। DOM node ধরতে ref লাগে। Timer id রাখতে লাগে। সর্বশেষ মান রাখতে লাগে। OTP input এ focus এগিয়ে নিতে ref লাগে। Polling interval এর id ref এ রাখলে cleanup এ থামানো যায়। Screen এ দেখানোর জিনিস হলে সেটা state, ref নয়। Ref কে লুকানো state বানালে screen আর ডেটা আলাদা হয়ে যায়। Render এর ভেতরে ref পড়া বা লেখা সাধারণত ঠিক নয়। Render পরিষ্কার থাকতে হবে।

Custom hook মানে state আর effect ওয়ালা যুক্তি আলাদা function এ গুছিয়ে রাখা। নাম use দিয়ে শুরু। Component এ UI থাকে, hook এ আচরণ থাকে। useDebouncedValue, useLocalStorage, usePagination ভালো উদাহরণ। ভালো hook এর API ছোট। Input পরিষ্কার, output পরিষ্কার। Loading আর error দরকার হলে থাকে। Cleanup ঠিক থাকে। প্রতিটা caller নিজের আলাদা state পায়। Logic ভাগ হয়, state ভাগ হয় না। একই list query সব ERP module এ লাগলে একটা hook বানিয়ে মান ঠিক রাখা যায়। শুধু একটা useState মুড়িয়ে hook বানানোর দরকার নেই। পনেরো field এর একটা বড় object ফেরত দিও না। দায়িত্ব অনুযায়ী ভাগ করো।

## [en] Interview lines for React and hooks

State change triggers render, reconciliation diffs the element tree, and commit applies minimal DOM changes. Re-renders are cheap. DOM work and heavy render computation are what I profile and optimize.

Keys give list items stable identity across renders so React preserves the right DOM and state. Index keys break when items reorder or delete because state sticks to position.

Controlled inputs keep state in React for live control. Uncontrolled inputs keep it in the DOM and read on submit. I choose per form size and live validation needs.

Hooks are matched by call order, so they must run unconditionally at the top level every render. Conditions go inside the hook, not around it.

State updates are batched and based on a snapshot, so I use functional updates when the next value depends on the previous one.

Effects sync with external systems and must clean up after themselves. Derived data belongs in render, not in an effect.

Closures capture the render snapshot, so long lived callbacks go stale. I fix that with functional updates, correct dependencies, or a latest value ref.

I memoize only with evidence, expensive computations or stable props for memoized children, because memo itself has cost and breaks if any prop identity changes.

Refs hold mutable values that persist without re-rendering, DOM nodes, timer ids, and latest values, while state is for anything the UI shows.

Custom hooks package stateful logic behind a small API with proper cleanup. The component keeps the UI, the hook owns the behavior.

## [bn] এই লাইনগুলোর মানে

মানে, render, মেলানো, তারপর ছোট্ট DOM বদল। Key row কে স্থায়ী পরিচয় দেয়। Controlled এ state React এ, uncontrolled এ DOM এ। Hook ক্রম দিয়ে মেলানো হয়। আগের মান লাগলে functional update। Effect বাইরের জগতের সঙ্গে মেলায় আর cleanup করে। পুরনো snapshot আটকালে functional update, ঠিক dependency, বা latest ref। প্রমাণ থাকলেই memo। Screen এ না দেখালে ref, দেখালে state। Custom hook ছোট API তে যুক্তি গুছিয়ে দেয়।

## [bn] State কোথায় থাকবে, senior সিদ্ধান্ত

এবার সবচেয়ে গুরুত্বপূর্ণ সিদ্ধান্ত। State কোথায় থাকবে। প্রথম প্রশ্ন, ডেটাটা কার। Server এর ডেটা হলে TanStack Query। কারণ cache, refetch, stale, loading, error সামলানো তার কাজ। Orders list server এর। Create করার পর invalidate করতে হয়। Query key ডেটার পরিচয়। Status আর page বদলালে key বদলায়, নতুন ডেটা আসে। Server ডেটা Redux এ রাখলে cache নিজে বানাতে হয়। Loading flag নিজে সামলাতে হয়। Invalidation নিজে ভাবতে হয়। এটাই category error, মানে ভুল ঘরে রাখা। দ্বিতীয় প্রশ্ন, ডেটা কি এক component এর। তাহলে useState, ব্যবহারের কাছে। তৃতীয়, filter, page, search কি link এ ভাগ করা যাবে। তাহলে URL search params। সহকর্মীকে link পাঠালে একই filter দেখবে। চতুর্থ, অনেক দূরের component পড়ে, কিন্তু কম বদলায়। Theme, current user, locale। তাহলে Context। কিন্তু Context এ selector নেই। মান বদলালে সব consumer আবার render হয়। তাই দ্রুত বদলানো state Context এ নয়। পঞ্চম, shared, দ্রুত বদলায়, জটিল update। Cart drawer, multi step wizard, অনেক widget এর shared filter। তাহলে Zustand অথবা Redux। Zustand সহজ, selector দিয়ে শুধু দরকারি অংশ শোনা যায়। Redux Toolkit বড় দল, কড়া নিয়ম, devtools, পুরনো codebase এ ভালো। ছোট app এ default Redux নয়। Derived ডেটা কোথাও রাখবে না, render এ হিসাব করবে।

Prop drilling মানে যার দরকার নেই তার হাত দিয়ে ডেটা পাঠানো। Page থেকে Layout, Layout থেকে Header, Header থেকে Avatar। Layout আর Header user ব্যবহারই করে না। সমাধানের ক্রম মনে রাখো। আগে colocate, মানে state কাছে রাখো। তারপর nearest common parent এ lift করো। তারপর composition, মানে children বা slot দিয়ে তৈরি অংশ পাঠাও। যেখানে ডেটা জানা আছে, সেখানে Header বানিয়ে Layout কে দাও। Layout তখন বোকা আর reusable থাকে। Dashboard sidebar এভাবেই পাঠানো যায়। তাতেও না হলে Context বা store। State root এ তুলে দিলে প্রতিটা keystroke এ পুরো page render হয়। Sharing সহজ ভেবে mega component বানানো ফাঁদ।

Form নিয়ে কথা বলি। Form এ লাগে মান, validation, error দেখানো, touched অবস্থা, submit এর অবস্থা। React Hook Form আর Zod পরিচিত জুটি। Zod schema দিয়ে নিয়ম লেখা হয়। Client validation শুধু user এর সুবিধার জন্য। আসল যাচাই server এ আবার হবেই। টাকা আর permission client এর কথায় বিশ্বাস করা যাবে না। একই schema দুই জায়গায় ব্যবহার করলে নিয়ম এক থাকে। Error প্রথম অক্ষরেই দেখিও না। Field ছুঁয়ে যাওয়ার পর বা submit চেষ্টার পর দেখাও। Submit চললে বোতাম বন্ধ রাখো। তবু server idempotent রাখো, কারণ double click হবেই। Server field error পাঠালে ঠিক input এর নিচে দেখাও। যেমন SKU আগে থেকে আছে। Form এর মান মুছে ফেলো না। ছোট form এ controlled state চলবে। বড় form এ React Hook Form ভালো, কারণ per field subscription এ render কমে। Button এর type ভুলে গেলে সাধারণ বোতাম form submit করে দিতে পারে।

Error boundary আর Suspense। একটা widget ভাঙলে পুরো page সাদা হয়ে যাওয়া চলবে না। Error boundary তার ভেতরের render error ধরে fallback দেখায়। Chart ভাঙলে chart card এ retry দেখাবে। Orders আর stock চলতে থাকবে। Route অনুযায়ী boundary রাখো। ঝুঁকিপূর্ণ widget অনুযায়ীও রাখো। শুধু root এ একটা রাখলে পুরো app এক fallback এ মরে। Error log monitoring এ পাঠাও, component stack সহ। কিন্তু boundary সব error ধরে না। Event handler এর error ধরে না। Effect এর fetch error ধরে না। Server error ধরে না। সেগুলো try catch আর query error state দিয়ে সামলাও। Suspense অপেক্ষার সময় fallback দেখায়। Lazy code বা framework এর data loading এ। পুরো page spinner নয়, ওই জায়গায় skeleton। Skeleton এর মাপ আসল layout এর মতো রাখো। নাহলে layout লাফাবে, CLS বাড়বে।

## [bn] Next.js এক, server component আর rendering এর পছন্দ

Next.js App Router এ default হলো Server Component। সে server এ render হয়। সরাসরি database, file, secret ব্যবহার করতে পারে। তার নিজের JavaScript browser এ যায় না। Client Component এর মাথায় use client লিখতে হয়। সে প্রথম paint এর জন্য server এও render হয়। তারপর browser এ hydrate হয়, মানে event handler আর state জুড়ে যায়। Hooks, event, browser API client এ লাগে। দক্ষতা হলো সীমানা নিচে নামানো। বড় server trunk, ছোট client পাতা। Product page এ বিবরণ আর SEO content server এ। শুধু image gallery আর add to cart client এ। Orders page server এ database থেকে পড়ে table কে দেবে। Table এর search state client এ। Server থেকে client এ শুধু serializable props যাবে। মানে plain ডেটা। Function যাবে না। সাধারণ function যাবে না, তবে Date, Date হিসেবেই যাবে। Client component children হিসেবে server component পেতে পারে। পুরো page এ use client বসিয়ে দিলে সব JavaScript browser এ যাবে। Server এর লাভ শেষ। Server যা render করেছে, client এ আবার fetch করো না। Database বা secret client এ import করলে build error হতে পারে। আরও খারাপ, secret ফাঁস হতে পারে। Server module এ server only চিহ্ন দাও।

Rendering এর পছন্দ প্রতি page অনুযায়ী। SSG মানে build সময়ে HTML তৈরি। Marketing, docs, blog। সবার জন্য এক, CDN থেকে দ্রুত। ISR মানে static, কিন্তু নির্দিষ্ট সময় পর বা দাবি অনুযায়ী পেছনে আবার তৈরি হয়। Product catalog, দাম ঘণ্টায় বদলায়। ষাট থেকে তিন হাজার ছয়শো second revalidate চলতে পারে। SSR বা dynamic মানে প্রতি request এ HTML তৈরি। Dashboard, account, my orders। ব্যক্তিগত ডেটা, টাটকা থাকতে হবে, shared cache করা যাবে না। Streaming মানে page টুকরো টুকরো আসে। দ্রুত shell আর KPI আগে দেখা যায়। ধীর chart Suspense fallback এর পেছনে পরে আসে। E-commerce এ home আর category ISR। Checkout আর orders dynamic। Recommendations streaming। ব্যক্তিগত page ভুল করে cache করলে একজনের ডেটা আরেকজন দেখতে পারে। এটা নিরাপত্তার বিপদ। Static marketing page SSR করলে server অপচয়, first byte ধীর। SSR SEO এর জন্য সবসময় ভালো, এটা ভুল। SSG আর ISR এর HTML ও crawler পড়তে পারে, আর দ্রুত। Hydration mismatch আরেক ফাঁদ। Server HTML আর প্রথম client render আলাদা হলে React error দেয়। Date, random, browser এর মান এটা ঘটায়। সেগুলো mount এর পরে render করো, অথবা server থেকে পাঠাও।

## [bn] Next.js দুই, cache, server action, metadata

ডেটা পুরনো দেখালে আগে বের করো কোন cache layer ধরে রেখেছে। চারটা layer মনে রাখো। এক, request memoization। একই render এ একই fetch একবারই হয়। দুই, Data Cache। Fetch এর ফল server এ request এর পরেও থাকে। তিন, Full Route Cache। Static route এর তৈরি HTML আর RSC payload থাকে। চার, Router Cache। Browser এ দেখা route থাকে, back forward দ্রুত হয়। Public ডেটা tag দিয়ে cache করো। Admin দাম বদলালে Server Action এ updateTag দাও, admin সাথে সাথে নতুন দাম দেখবে। একটু দেরি চললে revalidateTag, সাথে max। পরের visit এ নতুন দাম। Timer এর অপেক্ষা লাগে না। Route ফেলতে revalidatePath। Client থেকে বর্তমান route আবার আনতে router refresh। সময় অনুযায়ী revalidate মানে যথেষ্ট টাটকা। লেখার পর tag revalidate মানে এখনই টাটকা। Per user ডেটা shared cache নয়। সব no store করে দিলে staleness যাবে, performance ও যাবে। সেটা আতঙ্কের সমাধান। Next.js এর version অনুযায়ী cache default বদলেছে। নিজের version এর আচরণ বলো। Option স্পষ্ট করে লেখো, default এর উপর ভরসা করো না।

Server Action নিজের UI এর mutation এর জন্য। Form থেকে server function ডাকা যায়। Checkout form order তৈরি করবে। Route Handler আসল HTTP endpoint। Webhook, mobile app, partner, public API, custom header সহ file download এর জন্য। Payment gateway callback Route Handler এ আসবে, signature যাচাই হবে। বড় ফাঁদ হলো ভাবা, Server Action API নয় বলে নিরাপদ। ভেতরে সেটা public POST endpoint। যে কেউ POST করতে পারে। প্রতিটা action এর ভেতরে authentication, authorization, validation লাগবে। Hidden field এ user id বা price বিশ্বাস করো না। User session থেকে নাও। দাম server এ হিসাব করো। Next.js action এ Origin যাচাই করে CSRF কমায়। কিন্তু authorization তোমার দায়িত্ব। লেখার পর revalidate করো।

Metadata server থেকে আসতে হবে। Title, description, Open Graph share image। Product অনুযায়ী generateMetadata দিয়ে বানাও। প্রতিটা indexable page এর title আলাদা। Dashboard আর search result এ noindex। Client এ document title বদলে SEO হয় না। next image ছবি ছোট করে, আধুনিক format এ দেয়। Width height থাকলে layout লাফায় না। Alt text লাগবে, accessibility আর SEO দুটোর জন্যই। Preload শুধু hero image এ, যেটা LCP। Next ষোলোর আগে এর নাম ছিল priority। সব ছবিতে preload দিলে লাভ শেষ। নিচের ছবি lazy load। চার megabyte এর আসল hero পাঠালে LCP মরবে। next font font নিজের server থেকে দেয়। Font বদলানোর ঝাঁকুনি আর layout shift কমে।

## [en] Interview lines for state and Next.js

Server state goes to TanStack Query, local state stays colocated, Context is for rare changing shared values, and Zustand or Redux only for complex shared client state.

I colocate first, lift to the nearest common parent, compose with children to skip layers, and only then reach for Context or a store.

Client validation is for user experience, server validation is for truth. I use a shared schema, field level server errors, and a pending state with idempotent submit.

Error boundaries isolate render failures per widget with a retry fallback and logging, and Suspense gives local loading states instead of blocking the page.

Server Components fetch and render on the server with zero client JavaScript. I push the client boundary down to the interactive leaves and pass only serializable props across.

Static for public and stable, ISR for public but changing, dynamic server rendering for personal data, and streaming so slow sections do not block the shell.

I name the cache layer causing staleness, cache public data with tags, and revalidate by tag or path immediately after mutations.

Server Actions for my own UI mutations with auth and validation inside each one. Route Handlers when an external system needs an HTTP contract.

Server rendered metadata for SEO and sharing, next image with dimensions and preload only on the hero, and next font to kill font shift.

## [bn] এই লাইনগুলোর মানে

মানে, server ডেটা Query তে, নিজেরটা কাছে, কম বদলানো shared Context এ, জটিল হলে Zustand বা Redux। আগে colocate, তারপর lift, তারপর composition। Client validation সুবিধার জন্য, server validation সত্যের জন্য। Widget ভাঙলে ওইটুকুই আলাদা। Server Component JavaScript পাঠায় না, client সীমানা পাতায়। Public স্থির হলে static, বদলালে ISR, ব্যক্তিগত হলে dynamic, ধীর অংশ streaming। Cache এর layer নাম ধরে বলো, tag দিয়ে ফেলো। নিজের UI তে action, বাইরের contract এ handler, দুটোতেই auth ভেতরে। Metadata server এ, preload শুধু hero তে।

## [bn] Performance, web vitals, bundle, virtual list, search

Performance মানে অনুমান নয়, মাপা। Core Web Vitals তিনটা। LCP মানে সবচেয়ে বড় জিনিসটা কখন দেখা গেল। Loading এর মাপ। ভালো হলো দুই দশমিক পাঁচ second বা কম। INP মানে click বা key চাপার পর screen কত দ্রুত সাড়া দিল। Responsiveness এর মাপ। ভালো হলো দুশো millisecond বা কম। CLS মানে জিনিসপত্র কতটা লাফালো। Stability এর মাপ। ভালো হলো শূন্য দশমিক এক বা কম। এই সংখ্যাগুলো real user দের পঁচাত্তর শতাংশের হিসাবে দেখা হয়। শুধু সংখ্যা মুখস্থ বললে নম্বর আসে না। প্রতিটার কারণ আর সমাধান বলতে হয়। LCP ধীর হলে দেখো hero ছবি বড় কিনা, preload আছে কিনা, server ধীর কিনা, CSS JavaScript আটকাচ্ছে কিনা, client only rendering হচ্ছে কিনা। সমাধান next image, preload, SSG ISR CDN, কম JavaScript। INP ধীর হলে click এ লম্বা JavaScript কাজ আছে। দুই হাজার row আবার render হচ্ছে কিনা দেখো। সমাধান কাজ ভাগ করা, memo, virtualize, worker, debounce, optimistic UI। CLS বেশি হলে ছবির মাপ নেই, font বদলাচ্ছে, উপরে নতুন content ঢুকছে। সমাধান width height, aspect ratio, next font, skeleton দিয়ে জায়গা রাখা। Lighthouse lab এর মাপ, মিথ্যে বলতে পারে। Real user field data দেখো। User এর আসল ফোন আর network দেখো। Logged in dashboard এ একশো score এর পেছনে feature দেরি করা বুদ্ধিমানের কাজ নয়। FID পুরনো metric, INP এখনকার। গুলিয়ে ফেলো না।

Bundle মানে browser এ পাঠানো JavaScript। প্রতিটা kilobyte download, parse, execute তিন খরচই করে। সস্তা ফোনে সেটা টের পাওয়া যায়। Code splitting মানে route বা feature অনুযায়ী টুকরো করা। Next.js route অনুযায়ী নিজে ভাগ করে। Lazy loading মানে দরকারের সময় টুকরো আনা। Chart, editor, modal, admin code, নিচের অংশ lazy করো। Rich text editor শুধু admin এ লাগে, customer এর bundle এ রাখবে না। Hero বা LCP content lazy করো না। সবচেয়ে জরুরি paint দেরি হয়ে যাবে। নাম ধরে import করলে tree shaking অব্যবহৃত অংশ ফেলে দেয়। পুরো lodash import না করে দরকারি function নাও। Moment এর বদলে হালকা date library ভাবো। Icon pack পুরোটা না নিয়ে প্রতি icon নাও। Bundle analyzer দিয়ে যাচাই করো। সম্ভাব্য পরের route hover এ prefetch করা যায়।

দশ হাজার row render করলে DOM ভারী হয়। Scroll আটকায়, click ধীর হয়, memory বাড়ে। Virtualization এ শুধু চোখে দেখা প্রায় বিশটা row DOM এ থাকে। Scroll করলে row বদলে যায়। মোট উচ্চতা হিসাব করে scrollbar ঠিক রাখা হয়। TanStack Virtual বা react window ব্যবহার করো। নিজে বানাতে যেও না। Variable height, keyboard navigation এ গভীর edge case আছে। Server pagination বা infinite scroll সঙ্গে রাখো, যাতে দশ হাজার row download ই না হয়। Row memo করো, stable key দাও, উচ্চতা ঠিক বা মাপা রাখো। কিন্তু সবসময় virtualize নয়। SEO page, printable report, find in page, select all লাগলে pagination ভালো। Stock ledger virtual, monthly report paginated। সব row render করে CSS দিয়ে লুকালে DOM খরচ থেকেই যায়। Virtual list এ index key দিলে scroll এ row state ভাঙে।

Search input ঠিকভাবে বানানো পাঁচটা ধারণার পরীক্ষা। Debounce তিনশো millisecond। কমপক্ষে দুই তিন অক্ষর হলে request। পুরনো request abort। Query অনুযায়ী cache। আগের ফল ধরে রাখা, যাতে flicker না হয়। Loading, empty, error অবস্থা দেখানো। Keyboard দিয়ে চলা। TanStack Query তে query key তে debounced লেখা রাখো। সে AbortSignal দেয়, cache রাখে। হাতে বানালে effect cleanup এ AbortController। শুধু debounce যথেষ্ট নয়। ধীর প্রথম response পরে এসে দ্বিতীয় ফল মুছে দিতে পারে। পৌঁছানোর ক্রম পাঠানোর ক্রম নয়। POS এ customer search এ cached ফল সঙ্গে সঙ্গে দেখা যাবে। Server এ তবু rate limit আর index লাগবে। Debounce শুধু UX, সুরক্ষা নয়।

## [bn] Browser, event, storage, CORS, CSP, accessibility, Vue

Critical rendering path মানে HTML থেকে pixel পর্যন্ত রাস্তা। HTML parse হয়ে DOM। CSS parse হয়ে CSSOM। দুটো মিলে render tree। তারপর layout, মানে মাপ আর অবস্থান। তারপর paint, মানে pixel আঁকা। তারপর composite, মানে layer জোড়া দেওয়া। CSS প্রথম paint আটকায়। সাধারণ JavaScript parsing আটকায়। Defer script parsing এর পরে ক্রম মেনে চলে। Async download হলেই চলে। Style লেখার পরপরই layout পড়লে browser বাধ্য হয়ে তখনই হিসাব করে। Loop এ এটা করলে layout thrash। আগে সব পড়ো, তারপর সব লেখো। Width বা top animate করলে প্রতি frame এ layout আর paint। Transform আর opacity animate করলে শুধু composite। তাই মসৃণ। Landing page এ critical CSS inline চলতে পারে। কিন্তু dashboard এর rendering micro optimize করার আগে API ধীর কিনা মাপো। Reflow আর repaint এক নয়। Layout সবচেয়ে দামি, composite সবচেয়ে সস্তা।

Event bubbling মানে click বাবা মা বেয়ে উপরে ওঠে। Capture পর্যায়ে ঘটনা নিচে নামে। Target এ পৌঁছায়। তারপর bubble হয়ে উপরে ওঠে। Delegation মানে parent এ একটা listener দিয়ে অনেক child সামলানো। কোন row তে click হলো, target থেকে কাছের data id খুঁজে বের করো। হাজার row তে হাজার listener লাগে না। নতুন row এলেও কাজ করে। React root এ listener বসিয়ে synthetic event দিয়ে bubbling এর মতো আচরণ করে। stopPropagation মানে উপরে ওঠা থামানো। preventDefault মানে browser এর default কাজ থামানো, যেমন form submit বা link যাওয়া। দুটো আলাদা। সব জায়গায় stopPropagation দিলে analytics, outside click, dropdown ভাঙতে পারে। Modal এ backdrop click এ বন্ধ হবে। ভেতরের panel এ click যেন backdrop পর্যন্ত না যায়। Target যাচাই করো, অথবা শুধু panel এ থামাও।

Storage বাছাই নিরাপত্তার প্রশ্ন। Cookie ছোট, প্রায় চার kilobyte। প্রতি request এ server এ যায়। HttpOnly হলে JavaScript পড়তে পারে না। Auth এর জন্য এটাই নিরাপদ। localStorage প্রায় পাঁচ megabyte। JavaScript পড়তে পারে। Browser বন্ধ করলেও থাকে। Synchronous, মানে main thread আটকায়। Theme, sidebar এর মতো নিরীহ পছন্দ সেখানে চলবে। Auth token সেখানে রাখলে যেকোনো XSS পড়ে নিতে পারে। sessionStorage প্রতি tab এ, tab বন্ধ হলে মুছে যায়। Wizard এর খসড়া চলতে পারে। IndexedDB বড় structured ডেটা, async। Offline product catalog সেখানে। Secret বা password কোনো JavaScript পড়তে পারা storage এ নয়। localStorage database নয়, নিরাপদ জায়গাও নয়। Origin মানে protocol, domain, port মিলিয়ে। Theme flash ঠেকাতে paint এর আগে ছোট inline script localStorage পড়তে পারে। Auth তবু HttpOnly cookie তেই থাকবে।

CORS বুঝতে হবে ঠিকভাবে। এক origin এর JavaScript অন্য origin এর response পড়তে পারবে কিনা, browser সেটা জিজ্ঞেস করে। Server permission header দিলে পড়তে পারে। জটিল request এর আগে preflight OPTIONS যায়। Exact origin allowlist করো। Credentials সহ wildcard চলবে না, নিরাপদও নয়। Cookie পাঠাতে fetch এ credentials include লাগে। CORS API security নয়। Curl বা Postman CORS মানে না। Auth আলাদা করে লাগবেই। যেকোনো Origin ফিরিয়ে দেওয়া বিপজ্জনক। Same origin proxy দিয়ে Next.js থেকে Laravel ডাকলে CORS ই থাকে না। এটা পরিচিত architecture। Simple request server এ পৌঁছে যায়। Browser শুধু JavaScript কে response পড়তে বাধা দেয়। এই পার্থক্যটা বলতে পারলে senior শোনায়।

XSS মানে আক্রমণকারীর JavaScript তোমার page এ চলা। Comment, product name, supplier HTML দিয়ে ঢুকতে পারে। React text নিজে escape করে। কিন্তু dangerouslySetInnerHTML দিলে সুরক্ষা শেষ। User এর URL href এ বসালে javascript scheme বিপজ্জনক। Raw HTML সত্যিই লাগলে DOMPurify দিয়ে পরিষ্কার করো। URL scheme যাচাই করো। CSP header শেষ জাল। সেখানে বলা থাকে script, style, image কোথা থেকে আসতে পারবে। প্রথমে report only চালাও। ভাঙা জিনিস ঠিক করো। তারপর enforce করো। কড়া CSP analytics বা widget ভাঙতে পারে, তাই ধাপে ধাপে। CSP escaping এর বিকল্প নয়। Frontend sanitization ই যথেষ্ট নয়। Stored content email, admin panel, অন্য client এও নিরাপদ হতে হবে। HttpOnly cookie থাকলে XSS সফল হলেও session পড়া যায় না।

Accessibility senior এর ন্যূনতম দায়িত্ব। Clickable div এর বদলে button। প্রতিটা input এ label। Heading ক্রম মেনে। Keyboard দিয়ে পুরো flow চলবে। Focus দেখা যাবে। Modal এ focus আটকে থাকবে, Escape এ বন্ধ হবে। ছবিতে alt text। রঙের contrast যথেষ্ট। Error aria describedby দিয়ে input এর সঙ্গে জুড়ে দাও। Placeholder একমাত্র label নয়। Outline সরিয়ে বিকল্প না দিলে keyboard user হারিয়ে যায়। ARIA শেষ উপায়। ভুল ARIA না থাকার চেয়েও খারাপ। Native HTML আগে। POS cashier keyboard দিয়ে কাজ করে। Focus order আর Enter submit তার গতির জন্য জীবন মরণ। Tab চেপে পুরো page পরীক্ষা করো।

Vue নিয়ে বাড়িয়ে বলার দরকার নেই। React JavaScript প্রথম, JSX, unopinionated। মানে state, router, data tool নিজে বাছতে হয়। Hiring pool আর ecosystem সবচেয়ে বড়। Vue template প্রথম, directive, বেশি built in নিয়ম। Nuxt হলো Vue এর Next.js এর মতো। Vue reactivity Proxy দিয়ে dependency নিজে track করে। Computed আর watch এ dependency array লাগে না। তাই stale closure জাতীয় bug কম। কিন্তু কোন বদলে update হলো, সেটা লুকিয়ে থাকতে পারে। React component আবার render করে diff করে। Vue ঠিক যেটা নির্ভর করে সেটাই update করে। Pinia হলো Vue এর Zustand বা Redux এর মতো। Composition API hooks এর মতো। Options API পুরনো object ধরন। কোনটা নেবে সেটা দল, hiring, ecosystem, পুরনো codebase এর সিদ্ধান্ত। Benchmark এর গর্ব নয়। একটা সাধারণভাবে দ্রুত, এমন দাবি করো না। Vue ব্যবহার করে থাকলে সৎভাবে বলো, React Next এ আমার গভীরতা। ধারণা প্রায় একই, তাই migration ব্যবসার সিদ্ধান্ত হতে পারে।

## [en] Interview lines for performance, browser, and Vue

LCP is loading, INP is interaction responsiveness, CLS is layout stability. I measure with field data, then fix the specific cause.

I split by route automatically, lazy load heavy feature code like charts and editors, import libraries by name for tree shaking, and verify with a bundle analyzer.

For lists past a few hundred rows I virtualize so only visible rows exist in the DOM, combined with server side fetching. Pagination when SEO or printing matters.

Debounce the input, abort stale requests, cache by query key, and keep previous data during refetch. That kills races and flicker together.

HTML to DOM, CSS to CSSOM, then layout, paint, composite. I avoid forced reflows and animate transform and opacity to stay on the compositor.

Events bubble to ancestors, so I can delegate one parent listener for many children. Stop propagation and prevent default solve different problems.

Cookies for auth because HttpOnly protects them from XSS. Local storage for harmless preferences, IndexedDB for large offline data.

CORS is the browser asking the API for permission to let JavaScript read cross origin responses. I allowlist exact origins, and it never replaces authentication.

React escaping is the first line, DOMPurify for any raw HTML, and a strict CSP as the safety net, plus HttpOnly cookies so even successful XSS cannot steal the session.

Semantic HTML first, labelled inputs, visible focus, keyboard complete flows, ARIA only to fill genuine gaps.

React is JavaScript first and unopinionated with the biggest ecosystem. Vue is template first with automatic reactivity tracking and more conventions. I would choose by team and ecosystem, the concepts transfer.

## [bn] এই লাইনগুলোর মানে

মানে, LCP loading, INP সাড়া, CLS স্থিরতা, field data দেখে কারণ সারাও। Route অনুযায়ী split, ভারী feature lazy, নাম ধরে import। লম্বা list virtualize, SEO বা print এ pagination। Debounce, abort, cache, আগের ডেটা ধরে রাখা। DOM, CSSOM, layout, paint, composite। Parent listener দিয়ে delegation। Auth HttpOnly cookie তে। CORS পড়ার অনুমতি, auth এর বিকল্প নয়। Escaping প্রথম লাইন, DOMPurify, CSP শেষ জাল। Semantic HTML, label, focus, keyboard। React আর Vue বাছাই দল আর ecosystem দিয়ে।

## [bn] Drill গুলোর সারাংশ, না দেখে বলো

এবার drill। প্রথমে output বলো। a ছাপা, timer এ b, promise এ c, তারপর d। var loop দুইবার, let loop দুইবার। উত্তর a, d, c, b, var দুই, var দুই, let শূন্য, let এক। Sync আগে, microtask তারপর, macrotask শেষে। var একই binding, let আলাদা। দ্বিতীয় drill, interval এক এ আটকে আছে। দুটো সমাধান বলো। Functional update আর খালি dependency আর cleanup। অথবা count dependency দিয়ে interval আবার বানানো। মূল কারণ closure শূন্য ধরে রেখেছে। তৃতীয় drill, state কোথায় রাখবে। Header এ user আর cart count, grid এ server product আর URL filter, drawer open closed আর server cart item, theme toggle। উত্তর, user theme Context বা server props। Product TanStack Query, filter URL এ। Cart item server Query, mutation এর পর invalidate। Drawer local বা Zustand। Redux লাগে না। কারণ প্রতিটার category, frequency, distance আলাদা। চতুর্থ drill, Next.js page বাছাই। Blog SSG। দাম প্রতিদিন বদলানো product ISR আর tag revalidation। My orders dynamic, shared cache কখনো নয়। Slow chart আর fast KPI dashboard streaming। পঞ্চম drill, bug ধরো। Effect খালি dependency দিয়ে items থেকে selection বসাচ্ছে। Items বদলালে stale। Derived prop state anti pattern। Initialize করো, key দিয়ে reset করো, অথবা derive করো। Index key identity ভাঙে, id ব্যবহার করো। Clickable div এর বদলে button। ষষ্ঠ drill, debounce মুখস্থ বানাও, throttle এর পার্থক্য বলো। Silence এর পর একবার search এ। Max rate scroll এ। Cleanup আর stable identity বলতে ভুলো না। সপ্তম drill, mobile product page। LCP খারাপ, layout লাফায়, add বোতাম ধীর। LCP তে hero ছবি, preload, CDN ISR। CLS এ মাপ, aspect ratio, font। INP তে ছোট component, memo, virtualize, কাজ ভাগ, optimistic UI।

## [bn] Hostile follow-up, চাপের প্রশ্নের জন্য প্রস্তুতি

এবার আসল পরীক্ষা। Interviewer চাপ দেবে। সে তোমার উত্তরকে আক্রমণ করবে। তুমি শান্ত থাকবে। ছোট করে, প্রমাণ দিয়ে উত্তর দেবে। প্রতিটা প্রশ্ন English এ শুনবে। তারপর তোমার উত্তর English এ। তারপর বাংলায় কেন এই উত্তর কাজ করে।

## [en] Hostile follow-up one

Interviewer asks. You said re-renders are cheap. Then why is your dashboard slow? Are you contradicting yourself?

You say. No. Rendering is usually cheap, but DOM writes, layout, and heavy computation inside render are not. I would profile first, find whether the cost is render, commit, or a long task, and fix that layer. Colocating state often removes most of the work before memoization is even needed.

## [bn] কেন এই উত্তর

কারণ তুমি পিছু হটলে না, আবার অন্ধ দাবিও করলে না। তুমি layer ভাগ করে দিলে। Profile এর কথা বললে senior শোনায়। Memo আগে নয়, state কাছে নামানো আগে, এটা বিচারবুদ্ধি দেখায়।

## [en] Hostile follow-up two

Interviewer asks. Why not just put everything in Redux? One store, one truth, simple. Why complicate it?

You say. Because server state and client state have different problems. Server data needs caching, refetching, staleness, and invalidation, which TanStack Query already solves. Putting it in Redux means rebuilding that badly by hand. I keep Redux or Zustand for complex shared client state, and I can justify each piece by category, frequency, and distance.

## [bn] কেন এই উত্তর

কারণ এক store শুনতে সহজ, কিন্তু server ডেটার সমস্যা আলাদা। তুমি category দিয়ে যুক্তি দিলে। Follow-up আসবে caching নিয়ে। তুমি আগেই উত্তর দিয়ে রাখলে।

## [en] Hostile follow-up three

Interviewer asks. Your effect has an empty dependency array and it works in production. Why are you telling me it is a bug?

You say. It works until the value it captured changes. The closure captured the first render snapshot, so a later prop or state change is invisible to it. That is a stale closure. I would either use a functional update, add the honest dependency, or read the latest value from a ref, depending on what the effect truly needs.

## [bn] কেন এই উত্তর

কারণ এখন চলছে মানেই ঠিক নয়। তুমি ভবিষ্যতের বদলের কথা বললে। তিনটা সমাধান দিলে, একটা নয়। Interviewer বুঝবে তুমি mechanism বোঝো।

## [en] Hostile follow-up four

Interviewer asks. Server Actions are just functions. Nobody can call them except my form. So auth inside is wasted effort, correct?

You say. Incorrect. A Server Action is a public POST endpoint under the hood. Anyone can send that request with their own values. So every action verifies the user, checks authorization, validates input, and never trusts a hidden field for user id or price. The form is only one possible caller.

## [bn] কেন এই উত্তর

কারণ এটা নিরাপত্তার ফাঁদ প্রশ্ন। তুমি সরাসরি না বললে, তারপর কারণ দিলে। Hidden field বিশ্বাস না করা কথাটা টাকা আর permission দুটোতেই লাগে।

## [en] Hostile follow-up five

Interviewer asks. The page shows stale price. Just set everything to no store and move on. Why are you overthinking cache?

You say. Because that trades a correctness bug for a permanent performance cost. First I name the layer holding the stale value, data cache, full route cache, or router cache. Public data gets tags, and the mutation revalidates that tag, so the next visit is fresh and everything else stays fast. No store is for personal data, not a panic fix.

## [bn] কেন এই উত্তর

কারণ সহজ সমাধানটা এখানে ভুল সমাধান। তুমি layer এর নাম বললে, tag এর কথা বললে। Senior মানে সমস্যার ঠিক জায়গায় হাত দেওয়া, সব বন্ধ করে দেওয়া নয়।

## [en] Hostile follow-up six

Interviewer asks. Index as key has worked for us for two years. Give me one concrete failure, not theory.

You say. Delete the first invoice line while quantities are typed in inputs. With index keys, React reuses row zero state for what was row one, so the typed quantity moves to the wrong product. With the line id as key, state follows the item. The bug appears only on delete, reorder, or filter, which is why it survived two years.

## [bn] কেন এই উত্তর

কারণ সে concrete উদাহরণ চেয়েছে, তুমি invoice দিয়ে দিলে। কেন দুই বছর ধরা পড়েনি, সেটাও বললে। এতে তর্ক শেষ হয়।

## [en] Hostile follow-up seven

Interviewer asks. JWT in local storage is fine. We have no XSS. Why do you keep pushing cookies?

You say. Because one XSS anywhere on the origin can read local storage and steal a long lived token. An HttpOnly cookie cannot be read by JavaScript at all, so the same bug cannot steal the session. I am not assuming you have XSS today. I am choosing storage so a future bug does less damage, and I still fix XSS with escaping and CSP.

## [bn] কেন এই উত্তর

কারণ তুমি তার দাবি অস্বীকার করলে না। তুমি বললে ভবিষ্যতের bug এর ক্ষতি কমানোই নকশা। Defense in depth, মানে স্তরে স্তরে সুরক্ষা, এটাই senior চিন্তা।

## [en] Hostile follow-up eight

Interviewer asks. Memoize every component and every handler. Then performance is solved forever. Agree?

You say. No. Memo has comparison cost, memory cost, and code complexity, and it breaks silently when any prop identity changes, like an inline object. I profile, colocate state, split components, and memoize the measured hot path, for example heavy rows in a long table. Evidence first, memo second.

## [bn] কেন এই উত্তর

কারণ সব memo করা শুনতে নিরাপদ, আসলে অপচয়। Inline object এর উদাহরণ দিলে বোঝা যায় তুমি ভেতরটা জানো। Evidence first কথাটা মনে রাখো।

## [en] Hostile follow-up nine

Interviewer asks. CORS is blocking my API. I will allow all origins with credentials and ship today. Stop me.

You say. I will. Wildcard with credentials is both unsafe and rejected by browsers for credentialed requests. Allowlist the exact app origin, allow credentials only if cookies are needed, and remember CORS is read permission for browser JavaScript, not API security. Your API still needs authentication on every request.

## [bn] কেন এই উত্তর

কারণ সে তোমাকে থামাতে বলেছে, তুমি থামালে। Exact origin, credentials, আর CORS auth নয়, তিনটে পয়েন্ট এক নিঃশ্বাসে। চাপের মধ্যে পরিষ্কার থাকাই পরীক্ষা।

## [en] Hostile follow-up ten

Interviewer asks. Why is Vue not simply better? It tracks dependencies automatically. React makes you write dependency arrays by hand.

You say. Automatic tracking removes one class of bug, and that is a real advantage. React gives a larger ecosystem and hiring pool, and explicit dependencies make data flow visible. I choose by team, hiring, and existing code, not by a single feature. My depth is React and Next.js, and the concepts transfer.

## [bn] কেন এই উত্তর

কারণ প্রতিপক্ষের ভালো দিক স্বীকার করলে তুমি বিশ্বাসযোগ্য হও। তারপর নিজের সিদ্ধান্তের কারণ দিলে। Fanboy উত্তর interviewer পছন্দ করে না, সৎ তুলনা পছন্দ করে।

## [bn] শেষ recap আর practice

শেষবার পুরো ছবিটা বলি। JavaScript এক thread এ। Closure ব্যাগের মতো মান ধরে। this caller ঠিক করে। Event loop এর ক্রম sync, microtask, macrotask। React এ state থেকে render, diff, commit। Key পরিচয়, hook ক্রম, effect বাইরের জগৎ, cleanup অবশ্যই। State এর বাড়ি ঠিক করো, server Query তে, local কাছে, URL ভাগ করার, Context কম বদলানো, Zustand Redux জটিল shared। Next.js এ server trunk, client পাতা। Public স্থির static, বদলালে ISR, ব্যক্তিগত dynamic, ধীর অংশ streaming। Cache layer নাম ধরে, tag দিয়ে revalidate। Action এও auth ভেতরে। Performance মাপো, LCP INP CLS এর কারণ সারাও। Auth HttpOnly cookie তে। CORS অনুমতি, নিরাপত্তা নয়।

Practice এখন। এক, output prediction পাঁচটা নিজে লিখে উত্তর মেলাও। দুই, stale interval দুইভাবে সারাও মুখে বলো। তিন, একটা page নিয়ে প্রতিটা state কোথায় থাকবে যুক্তি দাও। চার, blog, product, orders, dashboard এর rendering বাছাই বলো। পাঁচ, debounce আর throttle হাতে লেখো। ছয়, hostile প্রশ্নগুলো জোরে জোরে বলো, থামা ছাড়া। প্রতিটা interview line ষাট second এ উদাহরণসহ বলতে পারলে তবেই তৈরি। আজ এখানেই শেষ। কাল আবার শুনো, কিন্তু এবার উত্তর আগে নিজে বলো, তারপর মেলাও।
