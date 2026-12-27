# Node.js + TypeScript: Visual Cockpit

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/node-typescript.md) · [Glossary](../glossary-bangla.md) · Prev: [Laravel + PHP](laravel-php.md) · Next: [React + Next.js](react-nextjs.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে §0 আর §1: একজন waiter (একটাই JS thread), অনেক table (connection), সে কারো জন্য দাঁড়িয়ে থাকে না।
> তারপর event loop (কাজের পালা ঘোরার নিয়ম) আর order prediction ভালো করে বোঝো, এখানেই বেশি প্রশ্ন আসে।
> TypeScript অংশে মনে রাখো: type শুধু লেখার সময়, runtime-এ (চলার সময়) থাকে না।
> 🔴 trap, 🔵 বলার লাইন; শেষে §19 drill না দেখে বলো।

### Memory Palace: **Cha Stall**: ONE waiter, MANY tables. He never stands still waiting for water to boil.
> Legend: 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say aloud
> **Versions assumed:** Node 24/26 LTS (20 ended Apr 2026), TypeScript 5.x–7, `strict:true`. Defaults = Node/V8 defaults, verify with `node -v`, flags, container limits.

---

**সূচি (Contents):**

- [§0 ONE GLANCE: one wall](#0-one-glance-one-wall)
- [§1 HERO DIAGRAM](#1-hero-diagram)
- [§2 METAPHOR ANCHORS (only anchors: truth in §3+)](#2-metaphor-anchors-only-anchors-truth-in-3)
- [§3 Q1 EVENT LOOP PHASES: the waiter's round](#3-q1-event-loop-phases-the-waiters-round)
- [§4 Q2 ORDER PREDICTION: nextTick/microtask/immediate/timer](#4-q2-order-prediction-nexttickmicrotaskimmediatetimer)
- [§5 Q3 LIBUV + THREAD POOL](#5-q3-libuv--thread-pool)
- [§6 Q4 NON-BLOCKING I/O: concurrency patterns](#6-q4-non-blocking-io-concurrency-patterns)
- [§7 Q5 CPU-BOUND + WORKER THREADS](#7-q5-cpu-bound--worker-threads)
- [§8 Q6 STREAMS + BACKPRESSURE (+Q7 buffers)](#8-q6-streams--backpressure-q7-buffers)
- [§9 Q8 ESM vs COMMONJS](#9-q8-esm-vs-commonjs)
- [§10 Q9–Q13 TYPESCRIPT COCKPIT](#10-q9q13-typescript-cockpit)
- [§11 Q14 ERROR HANDLING](#11-q14-error-handling)
- [§12 Q15 MEMORY: stack/heap/off-heap, leaks, flags](#12-q15-memory-stackheapoff-heap-leaks-flags)
- [§13 Q16 GRACEFUL SHUTDOWN](#13-q16-graceful-shutdown)
- [§14 Q17 CLUSTER vs REPLICAS + HTTP defaults](#14-q17-cluster-vs-replicas--http-defaults)
- [§15 Q18 p99 DEBUGGING: split the time](#15-q18-p99-debugging-split-the-time)
- [§16 DECISION TREES](#16-decision-trees)
- [§17 🔴 TRAP WALL](#17--trap-wall)
- [§18 🔵 INTERVIEW LINES](#18--interview-lines)
- [§19 60-SECOND RECALL + DRILLS](#19-60-second-recall--drills)
- [§20 COVERAGE CHECKLIST Q#→§ (all 18 encoded)](#20-coverage-checklist-q-all-18-encoded)

## §0 ONE GLANCE: one wall
> 🇧🇩 সহজ বাংলায়: পুরো Node এক নজরে: একজন waiter, অনেক table, সে কারো জন্য দাঁড়িয়ে থাকে না।

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🧑 WAITER = 1 JS thread/process   🪑 TABLES = 10,000 connections             │
│ "Cha lagbe!" ─▶ note it, move on ─▶ kettle whistles (callback) ─▶ serve      │
│ NEVER stands at one table waiting for the boil = non-blocking I/O           │
│ 🔥 KETTLES out back = libuv: OS async (sockets) + 4-helper thread pool      │
│ ⚡ VIP whisper = nextTick ▶ microtask, drained between EVERY callback        │
│ 🐌 Waiter grinding 10kg spices = CPU block = ALL tables wait, p99 explodes   │
│ 🚰 Pipe don't bucket = streams + backpressure, flat memory any file size    │
│ 🏷️ TS labels checked at packing, GONE at shop = validate runtime (zod)      │
│ 🔒 Closing: Stop ▶ Drain ▶ Close ▶ Exit (+force timeout)                     │
│ ORDER (CommonJS): sync ▶ nextTick ▶ microtask ▶ timers/poll/check/close     │
│ ES module top level: sync ▶ microtask ▶ nextTick ▶ timers                   │
└──────────────────────────────────────────────────────────────────────────────┘
```
**1 breath:** one waiter, never waits, kettles whistle when ready - TS labels vanish before stall opens.
**Mnemonics:** **Tea-Please-I-Poll-Check-Close** (phases) · **Sync, Whisper, VIP, Round** (race) · **unknown=sealed box, any=poison, never=impossible**.

## §1 HERO DIAGRAM
> 🇧🇩 সহজ বাংলায়: কাজের যাত্রার ছবি: অনুরোধ আসে, অপেক্ষার কাজ পেছনে যায়, তৈরি হলে উত্তর যায়।

```mermaid
flowchart LR
    A["🪑 10k connections"] --> B["🧑 JS thread<br/>call stack"]
    B --> C["📋 Event loop queues"]
    C --> B
    B -.-> D["🔥 libuv OS async<br/>epoll/kqueue/IOCP"]
    B -.-> E["🧑‍🤝‍🧑 Thread pool ×4<br/>fs·dns.lookup·crypto·zlib"]
    D -.-> C
    E -.-> C
    B -.-> F["⚡ nextTick/microtask"]
    F -.-> B
    B -.-> G["🌶️ Worker threads<br/>CPU JS"]
    B -.-> H["🚰 Streams<br/>backpressure"]
```

## §2 METAPHOR ANCHORS (only anchors: truth in §3+)
> 🇧🇩 সহজ বাংলায়: মনে রাখার ছবি শুধু আঁকড়ে ধরার জন্য; আসল নিয়ম পরের section-গুলোতে।

| # | Concept | Scene | Truth |
|---|---|---|---|
|1|Event loop|Waiter circling tables forever|Phases run callback queues; JS 1 thread/process|
|2|Non-blocking I/O|Order taken, kettle on, serve next table|Waits outside JS thread; callback resumes|
|3|Blocking|Waiter frozen watching kettle |Sync code freezes EVERY request|
|4|libuv|Back-room burners+helpers|C lib: OS async I/O + thread pool|
|5|Thread pool 4|Only 4 helpers; 5th job queues|fs/DNS-lookup/crypto/zlib, NOT sockets|
|6|nextTick|Owner's whisper, before next step|Drains first, between any callbacks|
|7|Microtask|VIP note atop order pad |Promise.then/queueMicrotask, drains fully|
|8|setImmediate|"After this round of tables"|Check phase, after poll|
|9|setTimeout(0)|"~1ms, when bell rings"|Timers phase, clamped ≥1ms|
|10|Starvation|Whispering non-stop, no table served|Recursive nextTick/microtask starves I/O|
|11|CPU-bound|Grinding 10kg spices at counter |Blocks loop → p99 explodes|
|12|Workers|Second grinder in back room|Parallel JS, postMessage/SharedArrayBuffer|
|13|Streams|Pipe cup by cup, not giant bucket|Chunked, constant memory 5GB CSV|
|14|Backpressure|Slow sipper: "slow down!" |Consumer pauses producer via pipeline|
|15|Buffer|Raw bytes, steel glass, no label |Fixed bytes off-heap; encoding→text|
|16|ESM/CJS|Printed menu vs handwritten khata |Static async vs sync dynamic require|
|17|interface/type|Expandable guest list vs sealed card|Merge+extends vs unions/tuples|
|18|Generics|Tiffin carrier label says rice/curry|`<T>` + extends constraint + inference|
|19|Discriminated union|🔴 refund token / 🟢 delivery token|Literal tag narrows branch|
|20|Narrowing|Funnel sieves shrink possibilities|typeof/instanceof/in/equality guards|
|21|Utility types|Photocopy: Partial faint, Pick crop, Omit cut|Derive DTOs, no duplication|
|22|unknown/any/never|Sealed box / poison / impossible shelf|Check-first / no-check / exhaustive|
|23|zod|Bouncer checking real ID |Runtime validation at boundary|
|24|Op vs programmer error|Gas finished vs menu on fire|Handle vs crash+clean restart|
|25|Unhandled rejection|Ticket fell on floor |Modern Node crashes; handle every promise|
|26|Leak|Unwashed glasses fill stall |Refs kept alive; heap baseline rises|
|27|Shutdown|Closing: no new, finish seated, lock |SIGTERM drain + force timeout|
|28|Cluster/replicas|4 identical stalls, one queue|Process/core or containers; state external|
|29|p99|100th customer waited 10 min|Tail latency; averages hide pain|

---

## §3 Q1 EVENT LOOP PHASES: the waiter's round
> 🇧🇩 সহজ বাংলায়: Event loop মানে কাজের পালা: কোন ধাপে timer, কোন ধাপে তৈরি I/O-র উত্তর চলবে।

```mermaid
flowchart LR
    S["▶ script / callback runs<br/>call stack empties"] --> NT["⚡ drain nextTick queue FULLY"]
    NT --> MT["📌 drain microtask queue FULLY<br/>Promise.then · queueMicrotask · await cont."]
    MT --> T["1 TIMERS<br/>setTimeout/setInterval due"]
    T --> NT
    MT --> P["2 PENDING<br/>deferred system cbs<br/>e.g. TCP ECONNREFUSED"]
    P --> I["3 IDLE/PREPARE<br/>internal only"]
    I --> PO["4 POLL<br/>wait + run I/O cbs<br/>network · fs completion"]
    PO --> C["5 CHECK<br/>setImmediate"]
    C --> CL["6 CLOSE<br/>socket.on close"]
    CL --> T
    PO -.->|"no immediate, timers pending:<br/>poll waits w/ timeout"| PO
```
Diagram simplified: nextTick+microtask drain after EVERY individual callback, in every phase - not once per loop.

### §3.1 Phase mega-table

| # | Phase | Runs | /detail |
|---|---|---|---|
|0|Main script|Top-level sync code first, always|Registers timers/I/O; loop starts after script + drains|
||nextTick queue|`process.nextTick(cb)`|Highest priority; Node-internal + emit-after-constructor pattern; recursive = starvation|
||Microtask queue|Promise reactions, `queueMicrotask`, `await` continuations|V8 queue; nextTick queue is checked BEFORE microtasks, and re-checked between microtasks queued during drain|
|1|Timers|setTimeout/setInterval whose expiry passed|Expiry = minimum, not exact; delay clamped: <1→1ms, >2³¹−1 (2147483647≈24.8 days)→1ms + warning |
|2|Pending|Some system callbacks deferred from prev iteration (TCP errors)|Rarely user-visible|
|3|Idle/prepare|Internal libuv only|Skip in interviews, name it|
|4|Poll|Retrieve new I/O events; run I/O callbacks (socket data, fs done, DNS done); block waiting if nothing else scheduled|Poll timeout computed from nearest timer; if check queue non-empty, poll doesn't block|
|5|Check|`setImmediate(cb)`|Runs right after poll ⇒ inside I/O callback, immediate beats setTimeout(0) guaranteed|
|6|Close|Close callbacks: `socket.on('close')`, `server.on('close')`|Abrupt close events queued here|
|-|Exit condition|Loop runs while ref'd handles/requests remain|`unref()` timers/sockets don't keep process alive; `ref()` re-adds|

### §3.2 What blocks, what doesn't

| Blocks waiter 🔴 | Doesn't block 🟢 |
|---|---|
|`fs.readFileSync/writeFileSync`, `execSync`, sync crypto (`pbkdf2Sync`, bcrypt sync), huge `JSON.parse/stringify`, giant regex (ReDoS), long for-loop/sort, `while` busy-wait|Async fs, network/DB/cache calls, async crypto/zlib (pool), timers, streams, worker threads|
|Rule of thumb: >~10–50ms sync in request path regularly → move/chunk/worker|Measure: `monitorEventLoopDelay`, loop delay p99, CPU profile|

🔵 *"One JS thread through timers→pending→poll(I/O)→check(setImmediate)→close, draining nextTick then microtasks between every callback."*
🔴 "Single-threaded = no parallelism" - I/O, pool, workers parallel; only JS execution serial per process.

---

## §4 Q2 ORDER PREDICTION: nextTick/microtask/immediate/timer
> 🇧🇩 সহজ বাংলায়: কোন code আগে চলবে তার ভবিষ্যদ্বাণী: sync, তারপর nextTick/microtask, তারপর timer আর I/O।

### §4.1 Queue order table (memorise)

| Priority | Queue | Source | Guarantee |
|---|---|---|---|
|1|Call stack|Sync code|Runs to completion, nothing interrupts|
|2|nextTick|`process.nextTick`|Before microtasks (CommonJS + callbacks; at ESM top level microtasks go first); drains fully incl. newly queued|
|3|Microtask|Promise.then/catch/finally, queueMicrotask, await resume|After nextTick; nextTick queued inside microtask runs before next microtask batch continues*|
|4|Macrotask phases|Timers, poll I/O, check, close|One callback → back to priority 2–3 drain|
|-|setTimeout(0) vs setImmediate top-level|Timers vs check|🔴 NOT guaranteed: depends process startup time vs 1ms clamp|
|-|setTimeout(0) vs setImmediate in I/O cb|Poll just ran, check next|🟢 setImmediate ALWAYS first|

*Precise: Node drains nextTick queue, then microtask queue; nextTicks queued during microtask drain are processed before returning to loop phases (observed in Ex.2 E after G - microtasks already queued finish first in that interleaving; interview-safe rule = in CommonJS nextTick before microtasks before phases; ESM top level swaps the first two).

### §4.2 Worked outputs (verified patterns)

```js
// Ex.1
console.log('sync');
setTimeout(()=>console.log('timer'),0);
setImmediate(()=>console.log('immediate'));
Promise.resolve().then(()=>console.log('promise'));
process.nextTick(()=>console.log('nextTick'));
// CommonJS: sync → nextTick → promise → timer/immediate (last two order NOT guaranteed top-level)
// ESM (.mjs): sync → promise → nextTick → timer/immediate

// Ex.2
console.log('A');
setTimeout(()=>console.log('B timer'),0);
setImmediate(()=>console.log('C immediate'));
Promise.resolve().then(()=>{ console.log('D promise');
  process.nextTick(()=>console.log('E nextTick-in-promise')); });
process.nextTick(()=>{ console.log('F nextTick');
  Promise.resolve().then(()=>console.log('G promise-in-nextTick')); });
console.log('H');
// CommonJS: A H F D G E, then B/C either order · ESM: A H D F E G, then B/C
// sync A,H → nextTick F (queues micro G) → microtasks D,G (D queues nextTick E) → E → phases

// Ex.3 — inside I/O: guaranteed
fs.readFile(__filename,()=>{
  setTimeout(()=>console.log('timer'),0);
  setImmediate(()=>console.log('immediate')); // ALWAYS first here
});
// Ex.4 — await is microtask
async function f(){ console.log('1'); await null; console.log('3'); }
f(); console.log('2');            // 1 2 3
// Ex.5 — starvation
(function loop(){ process.nextTick(loop); })(); // timers/I/O NEVER run, 100% CPU 🔴
// Fix chunking: setImmediate(chunk) yields to poll between chunks 🟢
```
|Tool|🟢 Use|🔴 Avoid|
|---|---|---|
|`queueMicrotask`/Promise|Normal defer, after-current-code|Recursive self-queue = starvation|
|`process.nextTick`|Emit after constructor so listeners attach; Node internals|General defer (prefer microtask/immediate)|
|`setImmediate`|Yield to I/O between CPU chunks|Assuming beats timer at top level|
|`setTimeout(fn,ms)`|Delay ≥ms|Exact timing assumption; busy loop delays it|

🔵 *"In CommonJS: sync, then nextTick, then promise microtasks, then loop phases; at ESM top level promises come first; inside I/O callback setImmediate always beats zero timer."*

---

## §5 Q3 LIBUV + THREAD POOL
> 🇧🇩 সহজ বাংলায়: Libuv পেছনের সাহায্যকারী: file আর crypto-র কাজ thread pool-এ, network socket অপারেটিং system-ই সামলায়।

| Uses pool (default **4** ) | Does NOT use pool |
|---|---|
|`fs.*` most async file ops (open/read/write/stat…)|Network sockets TCP/UDP/HTTP - OS async epoll (Linux) / kqueue (macOS) / IOCP (Windows)|
|`dns.lookup()` → getaddrinfo (system resolver, /etc/hosts)|`dns.resolve*()` → c-ares, network DNS queries|
|Async crypto: `pbkdf2`, `scrypt`, `randomBytes`, `randomFill`, keygen|Timers, your JS, Promise/microtask|
|`zlib` gzip/deflate/brotli async|Child process spawn (OS process)|
|Some `crypto` + fs in native addons via libuv work queue|DB driver network I/O (socket) - but driver may have own pool|

```bash
UV_THREADPOOL_SIZE=16 node server.js   # 🔢 default 4, max 1024, MUST set before process start
# 20 parallel scrypt/fs on default: 4 run, 16 queue in libuv — latency, not parallelism
```
Pool queueing (fs/crypto heavy, CPU idle-ish, loop delay low) → raise pool, measure · CPU-bound JS → workers (pool does NOT run your JS 🔴) · slow DB → query/pool/index, not UV size.
Scenario: login scrypt/bcrypt-async saturates 4 threads, fs waits behind → raise pool / separate auth / rate-limit login.
🔵 *"libuv = event loop + async I/O; fs, dns.lookup, crypto, zlib on 4-thread pool by default; network uses OS async."*

---

## §6 Q4 NON-BLOCKING I/O: concurrency patterns
> 🇧🇩 সহজ বাংলায়: Non-blocking মানে অপেক্ষা না করে পরের কাজে যাওয়া; একসাথে অনেক অনুরোধ সামলানোর কৌশল এখানে।

```js
// 🟢 Concurrent independent: total ≈ slowest, not sum
const [user,orders,stats] = await Promise.all([db.query(...), api.get('/stats'), cache.get('k')]);
// 🔴 Serial await loop over independent calls: total = sum
for (const id of ids) await fetchUser(id);
// 🟡 Unbounded Promise.all(10_000): floods DB/downstream/socket pool
// 🟢 Bounded concurrency: p-limit / custom semaphore, e.g. limit 10–50
// Partial success: Promise.allSettled([...]) — all results, no fail-fast
// First wins: Promise.race (timeout pattern) · Promise.any (first fulfil)
```
|Node 🟢 great|Node 🔴 bad alone|
|---|---|
|API/BFF/gateway, realtime chat/websockets, proxies, I/O aggregation, streaming|Video transcode, ML inference in JS, huge crypto/parse in-process → worker/native/queue/other service|
|10k mostly-idle connections, small memory/conn vs thread-per-request|Sync APIs in handler; CPU per request high → replicas help throughput, not single-request latency|

Connection math: each socket buffers + TLS state; DB pool is real limit (replicas × pool ≤ DB max_connections). Backpressure + timeouts protect waiter.
🔵 *"Node registers I/O and serves others meanwhile - excels at many connections; CPU must leave main thread."*

---

## §7 Q5 CPU-BOUND + WORKER THREADS
> 🇧🇩 সহজ বাংলায়: ভারী হিসাব (CPU কাজ) waiter-কে আটকে দেয়; সেটা worker thread-এ পাঠাও, মূল thread ফাঁকা রাখো।

```mermaid
flowchart TD
    A{"Blocks loop >10-50ms<br/>in request path?"} -->|no| B["Keep on main thread"]
    A -->|yes| C{"Can DB/cache do it?<br/>aggregate, index, memoise"}
    C -->|yes| D["SQL / cache 🟢 cheapest"]
    C -->|no| E{"Long / must survive restart /<br/>retry / schedule?"}
    E -->|yes| F["Queue + separate process/service<br/>202 + poll/download"]
    E -->|no| G{"JS CPU, result needed<br/>in-request?"}
    G -->|yes| H["Worker-thread POOL (Piscina)<br/>not worker-per-request 🔴"]
    G -->|native lib exists| I["Native addon / child_process<br/>sharp, ffmpeg, argon2"]
```
```js
import { Worker } from 'node:worker_threads';
const w = new Worker(new URL('./hash-worker.js', import.meta.url), { workerData:{password} });
w.on('message', hash=>res.json({hash})); w.on('error', next);
// Worker: own V8 isolate+loop, parentPort.postMessage(result)
// Share: structured clone (copy cost) · SharedArrayBuffer+Atomics (careful) · transfer ArrayBuffer (zero-copy move)
// Limits: resourceLimits { maxOldGenerationSizeMb, maxYoungGenerationSizeMb, stackSizeMb }
import { monitorEventLoopDelay } from 'node:perf_hooks'; // detect blockage, §17
```
|Option|Isolation|Overhead|🟢 When|
|---|---|---|---|
|Worker threads|Thread, shared process memory possible|Low-medium, pool reuse|CPU JS, parse/hash/image-js|
|child_process|Process|Higher, IPC serialize|Native binary, crash isolation, different runtime|
|Cluster|Process/core, shared port|Process|Throughput across cores (not single heavy request 🔴)|
|Queue+service|Full|Network/queue|Long, retryable, scalable separately|

🔵 *"CPU JS blocks everyone; worker pool or queued separate process, main loop stays for I/O."*

---

## §8 Q6 STREAMS + BACKPRESSURE (+Q7 buffers)
> 🇧🇩 সহজ বাংলায়: Stream মানে ডেটা টুকরো টুকরো করে পাঠানো, পুরোটা মেমোরিতে না তুলে; backpressure মানে গ্রহীতা ধীর হলে পাঠানোও ধীর করা।

```mermaid
flowchart LR
    R["Readable<br/>fs 64KB chunks 🔢"] --> T1["Transform<br/>csv parse"] --> T2["Transform<br/>batch 1000 rows"] --> W["Writable<br/>DB insert"]
    W -.->|"write()=false / drain<br/>✋ slow down"| T2
    T2 -.->|"pause upstream"| R
    P["pipeline() = wiring + errors + cleanup 🟢"] -.-> R
```
|Type|Examples|Key API|
|---|---|---|
|Readable|fs.createReadStream, req, DB cursor|`data/end/error`, `read()`, async iterator `for await (const chunk of stream)`|
|Writable|fs.createWriteStream, res, DB sink|`write(chunk)→bool`, `drain`, `end()`, `finish`|
|Duplex|TCP socket, websocket-ish|Readable+Writable independent|
|Transform|gzip, CSV parse, batcher|Writable in, Readable out, `_transform(chunk,enc,cb)`, `_flush(cb)`|
|Object mode|Row/object chunks vs bytes|`objectMode:true`, highWaterMark counts objects|

```js
import { pipeline } from 'node:stream/promises';
import { createReadStream } from 'node:fs';
import { Transform } from 'node:stream';
let batch=[];
const toBatch = new Transform({ objectMode:true,
  async transform(row,_enc,cb){ batch.push(row);
    if(batch.length>=1000){ await db.insertBatch(batch); batch=[]; } cb(); }, // cb = ask more
  async flush(cb){ if(batch.length) await db.insertBatch(batch); cb(); } });
await pipeline(createReadStream('big.csv'), csvParser(), toBatch);
// 5GB file, flat RAM. Errors propagate, streams destroyed. 🔴 readFile 5GB / collect chunks array
```
| Number|Value|
|---|---|
|Readable default highWaterMark|16KB (16384 bytes); object mode 16 objects|
|fs.createReadStream chunk|64KB default highWaterMark|
|Writable default highWaterMark|16KB; `write()` false above it → wait `drain`|
|Batch size|500–1000 rows/txn typical CSV→DB|
|HTTP|req/res are streams; `pipeline(req, transform, res)`; respect client disconnect `close`/AbortSignal|

🔴 `.pipe()` alone: errors NOT forwarded, no cleanup → `pipeline` · ignore write() false → memory flood · `split(',')` CSV parse (quoted commas) · no error handler.
🔵 *"Stream chunks with pipeline, batch writes, respect backpressure - memory flat at any file size."*

### §8.1 Q7 Buffers

```js
const buf = Buffer.from('héllo','utf8'); buf.length; // BYTES: é=2 bytes, ≠ characters
buf.toString('base64'); Buffer.from(str,'base64'); Buffer.from(str,'hex');
Buffer.alloc(1024);        // zero-filled 🟢 default
Buffer.allocUnsafe(1024);  // 🔴 may contain old memory/secrets; only if fully overwritten
Buffer.concat([a,b]);      // join chunks; multi-byte char may split across chunks!
import { StringDecoder } from 'node:string_decoder'; // streamed text decode 🟢
crypto.timingSafeEqual(a,b); // secret compare, same length; 🔴 === timing leak
```
|Fact|Detail|
|---|---|
|Where|Off V8 heap (external memory); heapUsed misses buffer bloat → watch RSS/external |
|Pool|Small allocUnsafe slices from 8KB pool (Buffer.poolSize=8192); alloc ≥ poolSize/2 gets own allocation|
|Encodings|utf8 (default), utf16le, latin1/binary, base64, base64url, hex, ascii|
|Bangla/emoji|`'ঢাকা'.length` = UTF-16 code units; Buffer length = UTF-8 bytes; chunk-wise toString corrupts split chars → decoder/concat|
|Use|Binary protocols, file/network chunks, crypto, image bytes; NOT normal text logic (strings)|

🔵 *"Buffers = raw bytes off-heap; length is bytes not chars; streamed text needs StringDecoder."*

---

## §9 Q8 ESM vs COMMONJS
> 🇧🇩 সহজ বাংলায়: ESM আর CommonJS দুই ধরনের module পদ্ধতি; এক project-এ একটাই রাখো, মেশালে boot-এই ভাঙে।

| Dimension | ESM `import/export` | CJS `require/module.exports` |
|---|---|---|
|Loading|Static analysis, async graph load, top-level await 🟢|Synchronous, dynamic `require(cond?'a':'b')`|
|Strict mode|Always strict|`'use strict'` opt-in|
|Globals|No `__dirname/__filename/require/module/exports`|All present|
|File marker|`"type":"module"` or `.mjs`|No type / `"type":"commonjs"` or `.cjs`|
|Imports|Extensions required in Node (`./x.js` even if source `.ts` under NodeNext)|Extension optional, folder index resolution|
|Live bindings|Imported bindings live (readonly view)|Copy of exports object values at require time|
|Interop|ESM→CJS: `import pkg from 'cjs'` default=module.exports; named imports only if statically detectable|CJS→ESM: dynamic `await import()` safest; `require(esm)` works since Node 22.12 for graphs without top-level await, else `ERR_REQUIRE_ASYNC_MODULE` (older Node: `ERR_REQUIRE_ESM`) 🔴|
|JSON|`import data from './x.json' with {type:'json'}` (syntax evolving) / fs read|`require('./x.json')` cached object (mutation shared 🔴)|
|TS config|`module: NodeNext` + `moduleResolution: NodeNext` (Node ESM rules) or `Bundler` (bundler apps)|`module: commonjs` legacy|

```js
import { fileURLToPath } from 'node:url';
const __dirname = fileURLToPath(new URL('.', import.meta.url)); // ESM shim
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const mod = await import('./esm-only.mjs'); // from CJS
```
🔴 Package flips ESM-only → prod boot crash; test startup in CI · default-export double-wrap `mod.default.default` · mixing systems randomly.
🔵 *"ESM static+async+top-level await; CJS sync require; interop direction matters - one system per project, test boot."*

---

## §10 Q9–Q13 TYPESCRIPT COCKPIT
> 🇧🇩 সহজ বাংলায়: TypeScript-এর পুরো ছবি: type লেখার সময় যাচাই হয়, চলার সময় মুছে যায়।

### §10.1 Q9 interface vs type

| | `interface` | `type` |
|---|---|---|
|Shapes|Object/function/class contracts|`Anything`: union, primitive, tuple, mapped, conditional, template literal|
|Extend|`extends A,B`; class `implements`|Intersection `A & B`|
|Declaration merging| Same name merges (lib augmentation)|🔴 Duplicate identifier error|
|Computed|🔴 No union/mapped directly| `type Keys = keyof T` etc.|
|Error messages|Often cleaner named shape|Can expand huge inline|
|🟢 Rule|Public object contracts, implements|Unions/compositions/DTO derivations. Consistent > dogma; runtime: BOTH erased|

```ts
interface User { id:number; name:string }
interface Admin extends User { role:'admin' }
interface User { email:string } // merging adds email
type Id = string|number;
type Result<T> = {ok:true;data:T}|{ok:false;error:string};
type Pair = [string,number];
```

### §10.2 Q10 Generics

```ts
function first<T>(items:T[]): T|undefined { return items[0]; }
first([1,2,3]); // T=number inferred      first(['a']); // T=string
function getProp<T,K extends keyof T>(obj:T,key:K): T[K] { return obj[key]; }
getProp({id:1,name:'R'},'name'); // string; 'nope' compile error
async function apiGet<T>(url:string): Promise<T> { /* fetch; cast inside = trust, validate runtime */ }
class Repository<T extends {id:number}> { /* constrained */ }
type Box<T=string> = { value:T };            // default type param
const id = <T,>(x:T)=>x;                     // .tsx generic arrow comma
```
🔴 `<T>` only in return + cast inside = fake safety · generic everything unreadable · `any` instead of generic.
🔵 *"Generics preserve type relationships; `K extends keyof T` constrains without any."*

### §10.3 Q11 Unions, discriminated unions, narrowing funnel

```
 unknown/union  ┌──────────────────────────┐  string|number|Payment
                └────────────┬─────────────┘
        typeof / in / instanceof / Array.isArray / equality / discriminant
                ┌────────────▼─────────────┐  Payment narrowed by status tag
                └────────────┬─────────────┘
                     switch(p.status) cases…
                else ▼ never ← new variant unhandled = COMPILE ERROR 💥 good
```
```ts
type Payment =
  | { status:'pending' }
  | { status:'paid'; paidAt:Date; txnId:string }
  | { status:'failed'; reason:string };
function label(p:Payment):string { switch(p.status){
  case 'pending': return 'Waiting';
  case 'paid': return `Paid ${p.txnId}`;       // narrowed
  case 'failed': return p.reason;
  default: { const _exhaustive:never=p; return _exhaustive; } } }
function isUser(x:unknown): x is User {        // type guard (you vouch for logic!)
  return typeof x==='object' && x!==null && 'email' in x; }
function assertUser(x:unknown): asserts x is User { if(!isUser(x)) throw new Error('bad'); }
```
|Narrowing tool|Narrows|
|---|---|
|`typeof x==='string'`|Primitives (null is 'object' 🔴 check separately)|
|`instanceof Error/Date/class`|Class instances; cross-realm/worker copies fail|
|`'key' in obj`|Property presence union|
|`Array.isArray(x)`|Array vs other|
|Equality `x===null`, discriminant `x.kind==='ok'`|Literal union members|
|Truthiness `if(x)`|Removes null/undefined/''/0/false 🟡 0/'' may be valid|
|Custom guard `x is T`, assertion `asserts x is T`|Anything - compiler trusts you 🔴 wrong guard = lie|
|Control flow|Assignment, early return, `?.`/`??` chains narrow; closure capture can lose narrowing (let vs const)|

🔴 Optional-everything mega-interface (`paidAt?;reason?` allows invalid combos) · `as Payment` bypass · `!` non-null assertion everywhere.
🔵 *"Discriminated unions + never check: illegal states unrepresentable, exhaustiveness compile-proven."*

### §10.4 Q12 Utility types mega-grid

| Utility | Transform | Example |
|---|---|---|
|`Partial<T>`|All props optional|PATCH body (after Pick!)|
|`Required<T>`|All props required|Undo Partial|
|`Readonly<T>`|All props readonly (shallow 🔴 nested mutable)|Config object|
|`Record<K,V>`|Map type|`Record<'admin'\|'member',string[]>`|
|`Pick<T,K>`|Keep keys|`Pick<User,'id'\|'name'>` public view|
|`Omit<T,K>`|Drop keys|`Omit<User,'id'\|'passwordHash'>` create DTO|
|`Exclude<U,X>`|Remove union members|`Exclude<Status,'draft'>`|
|`Extract<U,X>`|Keep union members|`Extract<Payment,{status:'paid'}>`|
|`NonNullable<T>`|Strip null/undefined|After guard|
|`Parameters<F>` / `ReturnType<F>`|Function args tuple / return|Derive from handler|
|`ConstructorParameters<C>` / `InstanceType<C>`|Class ctor args / instance|Factories|
|`Awaited<T>`|Unwrap Promise recursively|`Awaited<ReturnType<typeof fetchUser>>`|
|`Uppercase/Lowercase/Capitalize/Uncapitalize<S>`|String literal transforms|Event name mapping|
|`ThisParameterType/OmitThisParameter/ThisType`|this-typing|Library authoring|
|`NoInfer<T>` (TS 5.4)|Block inference site|Generic defaults safety|
|Mapped/conditional (build own)|`{ [K in keyof T]: T[K]\|null }`, `T extends U ? X : Y`, `infer`|DeepPartial, DeepReadonly, Flatten|
|`keyof T`, `T[K]`, `typeof value`|Keys, indexed access, value→type|Single source of truth derivations|

```ts
interface User { id:number; name:string; email:string; passwordHash:string }
type CreateUser = Omit<User,'id'|'passwordHash'>;
type UpdateUser = Partial<Pick<User,'name'|'email'>>; // 🟢 Pick-then-Partial
type PublicUser = Pick<User,'id'|'name'>;
// 🔴 Partial<User> update allows id/isAdmin-shaped fields to slip review
```
🔵 *"Derive create/update/public DTOs from one source; pick safe fields before Partial."*

### §10.5 Q13 unknown/any/never, strict, zod boundary

| Type | Meaning | Use |
|---|---|---|
|`any`|Checking OFF, contagious to callers |Temporary migration escape + comment only|
|`unknown`|Anything, prove before use |External input, catch variable (strict), JSON.parse result|
|`never`|Impossible/empty|Exhaustiveness, function never returns (throw/loop)|
|`void`|No useful return|Callbacks; ≠ undefined exactly|
|`object` / `{}`|Non-primitive / almost anything 🔴|Prefer Record<string,unknown> for dictionaries|

```ts
import { z } from 'zod';
const CreateOrder = z.object({
  customerId: z.number().int().positive(),
  items: z.array(z.object({ productId:z.number(), qty:z.number().min(1) })).min(1),
  note: z.string().max(500).optional(),
});
type CreateOrderInput = z.infer<typeof CreateOrder>; // schema = source of truth
const data = CreateOrder.parse(req.body);  // throws ZodError → 422; data typed+trusted
const safe = CreateOrder.safeParse(req.body); // {success,data|error} no throw
// env: z.object({PORT:z.coerce.number(), DATABASE_URL:z.string().url()}).parse(process.env)
```
|tsconfig strict family |`strict:true` enables: strictNullChecks, noImplicitAny, strictFunctionTypes, strictBindCallApply, strictPropertyInitialization, noImplicitThis, alwaysStrict, useUnknownInCatchVariables. Add: `noUncheckedIndexedAccess` (arr[i] → T\|undefined 🟢), `exactOptionalPropertyTypes`, `noFallthroughCasesInSwitch`, `forceConsistentCasingInFileNames`|
|---|---|
|Boundary rule|req.body/params/query, env, queue msg, webhook, DB JSON, third-party API = `unknown` → zod/valibot/ajv validate → typed inside. `as User` on input = lying 🔴|
|Catch|`catch(e)` e:unknown → `e instanceof Error ? e.message : String(e)`|

🔵 *"Types erased at runtime: external input is unknown, zod validates, TS type inferred from schema."*

---

## §11 Q14 ERROR HANDLING
> 🇧🇩 সহজ বাংলায়: Error দুই ধরনের: আশা করা ভুল সামলাও, code-এর বাগ হলে crash করে নতুন করে শুরু করো।

```mermaid
flowchart TD
    E["Error occurs"] --> Q{"Operational?<br/>expected: 404·validation<br/>timeout·downstream 5xx"}
    Q -->|yes| H["Handle: map status/code<br/>log w/ requestId, retry if<br/>transient+idempotent+backoff+jitter"]
    Q -->|no: programmer bug<br/>TypeError·invariant broken| C["Log fatal → graceful shutdown<br/>exit 1 → supervisor restarts clean<br/>🔴 do NOT continue corrupt"]
    H --> R["Client: safe error shape<br/>no stack/SQL/secrets"]
```
```js
app.get('/orders/:id', async (req,res,next)=>{ try{
  const order = await getOrder(req.params.id);
  if(!order) return res.status(404).json({error:'not_found'});
  res.json(order);
} catch(err){ next(err); } });                 // Express4: async reject NOT auto-caught 🔴
app.use((err,req,res,_next)=>{ logger.error({err,requestId:req.id});
  res.status(err.status??500).json({error:'internal'}); });
process.on('unhandledRejection', err=>{ logger.fatal(err); shutdown(1); }); // default: crash (Node15+)
process.on('uncaughtException', err=>{ logger.fatal(err); shutdown(1); });
// Every external call: timeout — AbortController / client timeout; no timeout = hang forever 🔴
const res = await fetch(url,{ signal: AbortSignal.timeout(3000) }); // 🔢 3s example budget
```
|Rule|Detail|
|---|---|
|Error types|Throw `Error` subclasses w/ code/status/cause (`new Error('x',{cause})`); 🔴 throw string (no stack)|
|Retry|Transient (timeout, 502/503, ECONNRESET) + idempotent only; exponential backoff+jitter, max attempts, deadline; 🔴 retry 4xx/validation, retry non-idempotent POST w/o idempotency key|
|Circuit breaker|Downstream failing → open fast-fail, half-open probe; prevents pile-up/pool exhaustion|
|Promise combinators|`all` fail-fast · `allSettled` partial success · `race` timeout · `any` first success|
|Domains/ALS|AsyncLocalStorage for requestId context across awaits (logging/tracing), not global vars|
|Client shape|Stable `error.code`, message safe, requestId for support; stack server-log only|

🔵 *"Operational handled+mapped; programmer = log+restart; every external call timed out."*

---

## §12 Q15 MEMORY: stack/heap/off-heap, leaks, flags
> 🇧🇩 সহজ বাংলায়: Memory কোথায় যায়, leak (মেমোরি আটকে থাকা) কীভাবে হয় আর কীভাবে ধরবা।

```
 CALL STACK (plates)        HEAP (warehouse, GC 🧹)          OFF-HEAP
 serve()                    objects·arrays·closures          Buffers, ArrayBuffers
 takeOrder()  ──refs──▶     strings·Maps                     native addon memory
 main()                     ▲ unreachable = swept            heapUsed misses this 🔴
 LIFO, recursion tower      │ baseline rising = LEAK         watch RSS + external
 too tall → RangeError 💥   sawtooth up/down = healthy GC
```
### §12.1 Memory numbers + flags

| Knob | Default / typical | Note |
|---|---|---|
|`--max-old-space-size=MB`|V8 heap limit; 64-bit Node default ~2–4GB depending version/RAM, container-aware in modern Node|Set explicitly in containers: e.g. 75% of memory limit; raising ≠ leak fix 🔴|
|`--max-semi-space-size`|Young gen sizing|GC tuning only with measurement|
|Stack size|~984KB default thread stack (`--stack-size` KB)|Deep recursion → RangeError: Maximum call stack|
|`process.memoryUsage()`|`rss, heapTotal, heapUsed, external, arrayBuffers`|Trend baseline, not single sample|
|GC|Scavenge (young, frequent, short) + Mark-Compact (old, longer pauses)|`--expose-gc` manual gc() debugging only; `--trace-gc`|
|Container OOM|RSS > cgroup limit → SIGKILL (exit 137 )|Heap limit must respect cgroup, leave room off-heap+overhead|

### §12.2 Leak causes + hunt

| Cause | Fix |
|---|---|
|Unbounded Map/cache/array growing per request|Bounded LRU max+TTL (`lru-cache {max:1000,ttl:60_000}`) or Redis|
|Event listeners added per request/connection, never removed|Remove on close; `setMaxListeners` warning = symptom not fix; check `listenerCount`|
|Closures capturing large scope, timers/intervals never cleared|Clear interval, scope narrow, WeakMap/WeakRef for caches keyed by object|
|Global request data, accumulating logs/queues in memory|Bound queues, stream logs, backpressure|
|Streams/sockets not destroyed on error/disconnect|pipeline cleanup, AbortSignal, close handlers|
|Hunt method|Monitor heapUsed/RSS trend → reproduce → `--inspect` heap snapshots ×2–3, compare retained/grew → allocation timeline; clinic/heapdump; fix → flat baseline proof|

🔵 *"Leaks = unbounded caches/listeners/timers holding refs; heap snapshot diff proves, bound every cache."*

---

## §13 Q16 GRACEFUL SHUTDOWN
> 🇧🇩 সহজ বাংলায়: Server বন্ধ করার নিয়ম: নতুন অনুরোধ থামাও, চলমান শেষ করো, তারপর বের হও।

```mermaid
sequenceDiagram
    participant K as K8s/orchestrator
    participant LB as Load balancer
    participant A as App
    participant DB as DB/Queue
    K->>A: SIGTERM (terminationGracePeriod starts, e.g. 30s 🔢)
    A->>LB: readiness 503 (stop new traffic)
    A->>A: server.close() stop accepting
    A->>A: drain in-flight (keep-alive idle: closeIdleConnections)
    A->>DB: finish/release jobs, close pools
    A->>K: exit 0 before deadline
    Note over A: force timeout 25s → exit 1<br/>before SIGKILL 🔴 mid-write
```
```js
let shuttingDown=false;
async function shutdown(signal){ if(shuttingDown) return; shuttingDown=true;
  logger.info({signal},'draining');
  server.close(async()=>{ await db.end(); await queue.close(); process.exit(0); });
  server.closeIdleConnections?.();
  setTimeout(()=>process.exit(1),25_000).unref(); } // < grace period
process.on('SIGTERM',()=>shutdown('SIGTERM'));
process.on('SIGINT',()=>shutdown('SIGINT'));
// health: /healthz liveness (process up) vs /readyz readiness (503 when draining/deps down)
```
🔴 Instant exit(0) drops requests · no force timeout → SIGKILL · forget workers/consumers/websockets · readiness=liveness conflated (kills draining pod).
🔵 *"SIGTERM: fail readiness, stop accepting, drain in-flight+jobs, close pools, exit before kill deadline."*

---

## §14 Q17 CLUSTER vs REPLICAS + HTTP defaults
> 🇧🇩 সহজ বাংলায়: একটা process-এর বদলে অনেকগুলো চালানো; state (অবস্থা) বাইরে রাখো, pool-এর হিসাব মেলাও।

| | Cluster (1 machine) | Containers/replicas (cloud 🟢 default) | Worker threads |
|---|---|---|---|
|Unit|Forked processes, shared port (round-robin Linux)|N pods/instances behind LB|Threads in 1 process|
|Cores|1 process/core JS|Scale horizontal, rolling deploy|Parallel CPU in-process|
|Crash|Primary reforks worker|Orchestrator restarts replica|Worker error ≠ process death (handle)|
|State|🔴 In-process state per worker|🔴 Same: externalise Redis/DB/object storage|SharedArrayBuffer possible|
|Use|Single VM, PM2 cluster mode|K8s/compose/cloud; readiness+SIGTERM §13|CPU tasks §7|

```js
import cluster from 'node:cluster'; import os from 'node:os';
if(cluster.isPrimary){ for(let i=0;i<os.availableParallelism();i++) cluster.fork();
  cluster.on('exit',()=>cluster.fork()); } else startServer();
```
| Math/trap|Rule|
|---|---|
|DB connections|replicas × pool-per-replica ≤ DB max. 10×20=200 > limit → queue/timeout. Budget pool small (e.g. 5–10/replica) + PgBouncer|
|Rate limit/session/cache in memory|4 replicas = 4× limit / random logout → Redis|
|Local uploads|Lost on other replica → S3/object storage|
|Sticky sessions|Only if unavoidable; websockets + Redis adapter preferred|
|HTTP server defaults|keepAliveTimeout 5s , headersTimeout 60s, requestTimeout 300s (Node 18+), maxHeaderSize 16KB; tune vs LB idle timeout (LB > app keep-alive or race 502s)|
|Socket/pool client|Undici/fetch Agent connections per origin; set timeouts connect/headers/body|

🔵 *"Replicas behind LB, state in Redis/DB, DB connections budgeted across replicas."*

---

## §15 Q18 p99 DEBUGGING: split the time
> 🇧🇩 সহজ বাংলায়: p99 ধীর হলে সময়টা ভাগ করে দেখো কোথায় যাচ্ছে; আন্দাজে ঠিক করতে যেয়ো না।

```
p50 median ──────●          average hides tail 🔴
p95 ────────────────●       p99: 1% slower than this
p99 ──────────────────────● 4s ← users remember THIS
p999 ─────────────────────────────●
```
|Step|Check|Tool/signal|
|---|---|---|
|1 Confirm|Which route, since when, deploy/traffic correlation, p50 vs p99 gap|APM, logs requestId, deploy markers|
|2 Split|App vs DB vs downstream vs queue-wait time|OpenTelemetry tracing spans|
|3 Loop delay|High → CPU block/sync/huge JSON/regex|`monitorEventLoopDelay({resolution:20})`, percentile(99)/1e6 ms; CPU prof `--cpu-prof`, clinic flame|
|4 GC|Pauses, heap growth, allocation churn, leak|memoryUsage trend, `--trace-gc`, heap snapshot|
|5 DB|Slow query, lock waits, pool queue|Slow log, EXPLAIN ANALYZE, pool metrics active/idle/waiting|
|6 Downstream|Timeouts, retry multiplication, no breaker|Span times, retry counts, deadline budgets|
|7 Infra|CPU throttling cgroup, noisy neighbour, DNS/TLS, LB|Container CPU metrics, dns timing|
|8 Verify|Fix biggest slice, re-measure p99 under load|Load test realistic data/concurrency|

```js
import { monitorEventLoopDelay } from 'node:perf_hooks';
const h=monitorEventLoopDelay({resolution:20}); h.enable();
setInterval(()=>logger.info({p99LoopMs:h.percentile(99)/1e6}),30_000);
```
🔴 Optimise from average · add cache/cluster blindly · retry storm client×server · no timeout = tail ∞ · load-test happy path only.
Scenario: p99 spike every minute = cron/report in same process blocks loop+pool → separate worker.
🔵 *"Split p99 across app/DB/downstream with tracing; check loop delay, GC, locks, pools - then fix biggest slice."*

---

## §16 DECISION TREES
> 🇧🇩 সহজ বাংলায়: কোন পরিস্থিতিতে কোন পথ নিবা তার সিদ্ধান্তের ছবি।

```
SLOW? loop delay high→CPU/sync→worker/chunk · DB span high→query/index/pool ·
 downstream high→timeout/breaker/cache · GC high→allocations/leak · queue wait→scale workers
PARALLEL? independent I/O→Promise.all bounded · partial ok→allSettled · CPU→worker pool ·
 cores→replicas · long/retryable→queue service
DATA SIZE? file-sized→stream pipeline · row set→batch/cursor · tiny→readFile/JSON fine
TYPE? state→discriminated union · DTO→Pick/Omit/Partial · boundary→unknown+zod ·
 reusable relation→generic · contract→interface
ERROR? operational→handle/map/retry-if-idempotent · programmer→crash+restart
SCALE? state external? pool math done? SIGTERM drain? readiness separate? → replicas
```

## §17 🔴 TRAP WALL
> 🇧🇩 সহজ বাংলায়: যে ভুলগুলোতে ধরা খাওয়া নিশ্চিত, এক দেয়ালে।

- 🔴 Serial `await` loop independent calls; unbounded `Promise.all(10000)` floods DB.
- 🔴 Blocking handler: readFileSync, giant JSON.parse, sync bcrypt, ReDoS regex.
- 🔴 Recursive nextTick/microtask starves I/O; setTimeout(0)>setImmediate claim top-level.
- 🔴 Thread pool runs my JS / raise UV for CPU JS / dns.lookup vs resolve confusion.
- 🔴 Collect stream chunks into array; ignore write()=false; pipe w/o error forwarding.
- 🔴 `allocUnsafe` leak; bytes≠chars; chunk toString splits Bangla/emoji.
- 🔴 ESM `__dirname`, missing extensions, ERR_REQUIRE_ESM boot crash.
- 🔴 `req.body as User`; any contagion; Partial<User> PATCH; guard that lies.
- 🔴 Empty catch; throw string; leak stack; retry 4xx/non-idempotent; no timeouts.
- 🔴 Raise heap as leak fix; unbounded Map cache; listeners never removed.
- 🔴 SIGTERM instant-exit or never-exit; readiness=liveness.
- 🔴 In-memory session/rate-limit per replica; pool multiplication; local uploads.
- 🔴 Average latency; cluster fixes single CPU request; worker-per-request.

## §18 🔵 INTERVIEW LINES
> 🇧🇩 সহজ বাংলায়: মুখে বলার তৈরি লাইন, বাংলায় মানে সহ।

- 🔵 "One waiter, many tables: single JS thread, non-blocking I/O via libuv - scales connections, not CPU." 🇧🇩 মানে: একজন waiter অনেক table সামলায় কারণ অপেক্ষার কাজ পেছনে যায়; connection বাড়ে, CPU-র শক্তি বাড়ে না।
- 🔵 "nextTick/microtasks drain between callbacks; setImmediate yields to I/O, recursive nextTick starves it." 🇧🇩 মানে: nextTick আর microtask প্রতি callback-এর ফাঁকে শেষ হয়; বারবার nextTick দিলে I/O আটকে যায়।
- 🔵 "Thread pool default 4: fs, dns.lookup, crypto, zlib - not network sockets." 🇧🇩 মানে: Thread pool-এ ৪ জন সাহায্যকারী file, DNS, crypto, compression-এর জন্য; network socket তাদের কাজ না।
- 🔵 "5GB CSV: pipeline stream, batch 1000, backpressure, flat memory." 🇧🇩 মানে: বড় file টুকরো করে পড়ো, দলে দলে লেখো, গ্রহীতা ধীর হলে ধীর করো; মেমোরি সমান থাকে।
- 🔵 "Buffers raw bytes off-heap; decoder for streamed text." 🇧🇩 মানে: Buffer কাঁচা byte রাখে heap-এর বাইরে; টুকরো লেখা জোড়া দিতে decoder লাগে।
- 🔵 "ESM static/async vs CJS sync; interop direction, one system, test boot." 🇧🇩 মানে: ESM আগে থেকে জানা আর async, CommonJS সঙ্গে সঙ্গে; একটাই পদ্ধতি রাখো, চালু হয় কিনা পরীক্ষা করো।
- 🔵 "Interface contracts merge; type does unions - consistent, not religion." 🇧🇩 মানে: Interface চুক্তি আর মিলিয়ে বাড়ানো যায়, type union পারে; যেকোনো একটা ধারাবাহিকভাবে মানো।
- 🔵 "Generics preserve relationships, keyof constraints keep safety." 🇧🇩 মানে: Generic সম্পর্কটা ধরে রাখে, keyof দিয়ে সীমা বাঁধলে ভুল key ধরাই পড়ে।
- 🔵 "Discriminated union + never exhaustiveness." 🇧🇩 মানে: আলাদা চিহ্নওয়ালা union নিলে প্রতিটা ধরন আলাদা করে সামলানো যায়, বাদ পড়লে never ধরে দেয়।
- 🔵 "Pick safe fields, then Partial." · "unknown+zod at boundary; types erased." 🇧🇩 মানে: আগে নিরাপদ field বেছে নাও, তারপর Partial; বাইরের ডেটা unknown ধরে zod দিয়ে যাচাই করো।
- 🔵 "Operational handle, programmer crash-restart, timeouts everywhere." 🇧🇩 মানে: আশা করা ভুল সামলাও, code-এর বাগে crash করে নতুন শুরু; সব বাইরের ডাকে timeout রাখো।
- 🔵 "Bounded caches, snapshot-diff leak proof." · "Stop-Drain-Close-Exit." 🇧🇩 মানে: Cache-এর সীমা বাঁধো, leak প্রমাণে দুই snapshot মেলাও; বন্ধে থামাও, শেষ করো, তারপর বের হও।
- 🔵 "Replicas, external state, pool math." · "p99: split time first, never guess." 🇧🇩 মানে: অনেক process চালাও, অবস্থা বাইরে রাখো, database pool-এর হিসাব মেলাও; p99-তে আগে সময় ভাগ করে দেখো।

## §19 60-SECOND RECALL + DRILLS
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে পুরোটা বলা আর নিজেকে যাচাই করার drill।

```
0s 🧑 WAITER 1 thread never waits; blocking=frozen waiter
10s 🎡 WHEEL Tea-Please-I-Poll-Check-Close + whisper between callbacks
20s 🏁 RACE sync▶nextTick▶micro▶timer/immediate; I/O-cb immediate wins; starvation
30s 🔥 BACK ROOM libuv 4 helpers fs/dns.lookup/crypto/zlib NOT sockets; CPU→workers
40s 🚰 PIPE pipeline+backpressure+batch; heap/stack/Buffer; leak=glasses
50s 🏷️ LABELS funnel, discriminated union+never, unknown/any/never, zod bouncer
60s 🔒 Stop-Drain-Close-Exit + p99 split-time. Stall closed 🍵
```
|Drill|Answer|
|---|---|
|Top-level order sync/timer/promise/nextTick/immediate|CJS: sync→nextTick→promise→timer/immediate either; ESM: promise before nextTick|
|I/O cb timer0 vs immediate|Immediate always (check after poll)|
|Recursive nextTick|Starves timers/I/O 100% CPU; yield setImmediate|
|20 parallel scrypt+fs default|Pool 4 queues rest; UV_THREADPOOL_SIZE pre-start|
|5GB CSV row-by-row await|Stream+pipeline+batch 500–1000+idempotent upsert|
|`req.body as User` safe?|No, assertion lie; unknown+zod|
|Add refunded variant, forget case|never check compile-fails|
|Deploy drops requests|SIGTERM+readiness503+drain+close+force timeout<grace|
|Heap baseline rises, Map cache|Bounded LRU/TTL or Redis; snapshot diff proof|
|Avg fine p99 5s loop-delay p99 2s|Main thread blocked; CPU profile→worker/queue|

## §20 COVERAGE CHECKLIST Q#→§ (all 18 encoded)
> 🇧🇩 সহজ বাংলায়: কোন প্রশ্নের উত্তর কোন section-এ আছে তার তালিকা।

| Q | Topic question | § | Q | Topic question | § |
|---|---|---|---|---|---|
|Q1|Event loop phases|§3|Q10|Generics constrain/infer|§10.2|
|Q2|nextTick/micro/immediate predict|§4|Q11|Union/discriminated/narrowing|§10.3|
|Q3|libuv thread pool default|§5|Q12|Utility types|§10.4|
|Q4|Non-blocking I/O good/bad|§6|Q13|unknown/any/never/strict/zod|§10.5|
|Q5|CPU-bound + worker threads|§7|Q14|Error handling/rejection|§11|
|Q6|Streams/backpressure 5GB CSV|§8|Q15|Memory leaks finding|§12|
|Q7|Buffers/encoding traps|§8.1|Q16|Graceful shutdown SIGTERM|§13|
|Q8|ESM vs CommonJS|§9|Q17|Cluster/containers/replicas|§14|
|Q9|interface vs type|§10.1|Q18|p99 latency debugging|§15|
|-|Drills/exit/interview lines|§16–19|-|Memory limits/flags|§12.1|

- [ ] Phases in order + drain rule; predict Ex.1–5 outputs cold.
- [ ] Pool 4 users/non-users; resize pre-start; starvation fix.
- [ ] Promise.all bounded vs serial vs allSettled; CPU decision tree.
- [ ] Pipeline CSV design; buffer bytes/decoder/allocUnsafe.
- [ ] ESM/CJS interop + __dirname shim.
- [ ] interface/type, generics, union+never, utility grid, Pick-then-Partial.
- [ ] unknown+zod boundary; strict flags; catch unknown.
- [ ] Operational vs programmer; timeouts/retry/breaker.
- [ ] Leak hunt + heap flags; shutdown sequence; pool math; p99 split.
- [ ] Said every 🔵 line aloud without reading.

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/node-typescript.md) · [Glossary](../glossary-bangla.md) · Prev: [Laravel + PHP](laravel-php.md) · Next: [React + Next.js](react-nextjs.md)
