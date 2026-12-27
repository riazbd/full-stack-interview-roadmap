# Node.js + TypeScript — Masterclass: Zero to Senior Interview

⬅ [README](../README.md) · [Visual poster](../visuals/node-typescript.md) · [Glossary](../glossary-bangla.md) · Prev: [Laravel + PHP](laravel-php.md) · Next: [React + Next.js](react-nextjs.md) ➡

**সূচিপত্র (Contents)**

- [Map — learning order](#map--learning-order)
- [Drills (predict first, then check)](#drills-predict-first-then-check)
- [Exit checklist — Node/TypeScript](#exit-checklist--nodetypescript)


> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/node-typescript.md) · 🏠 Memory palace room: **Cha Stall** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["One waiter event loop"] --> B["Streams and workers"] --> C["Types that protect"] --> D["Say the interview line"]
```


> For: 5+ years full-stack (TypeScript/Node/Laravel/React/PostgreSQL/MySQL), Dhaka + remote.
> Language: simple, clear English. Every jargon word is explained the first time.
> How to use: read in order. Predict output drills BEFORE running. Say **Interview line** out loud. Tick exit checklist honestly.

**Words used in this file**
- **Event loop:** Node's scheduler. It runs your JS, then checks queues of finished async work, forever.
- **Async (asynchronous):** start work, do not wait; get notified later (callback/promise).
- **Blocking:** code that holds the single JS thread so nothing else runs.
- **I/O:** input/output, network, disk, database. Slow compared to CPU.
- **Microtask:** tiny job run immediately after current code (Promise `.then`, `queueMicrotask`).
- **Backpressure:** slow consumer tells fast producer "slow down" so memory does not explode.
- **p99 latency:** 99% of requests faster than this; slowest 1% are worse. Averages hide pain; p99 shows it.

---

## Map — learning order

> 🇧🇩 **সহজ বাংলায়:** এই ফাইলের রাস্তা: আগে event loop, তারপর stream আর worker, তারপর TypeScript-এর type, শেষে production-এর ঝামেলা। 순서 মেনে পড়লে প্রতিটা পরেরটা সহজ লাগবে।

1. Event loop phases → 2. nextTick/microtask/setImmediate prediction → 3. libuv thread pool → 4. Non-blocking I/O → 5. CPU-bound + worker threads → 6. Streams/backpressure (large CSV) → 7. Buffers → 8. ESM vs CJS → 9. TS interface vs type → 10. Generics → 11. Unions/narrowing → 12. Utility types → 13. unknown vs any + zod → 14. Error handling → 15. Memory leaks → 16. Graceful shutdown → 17. Cluster/containers → 18. p99 debugging → Drills → Exit checklist

---

### Q: What are the event loop phases? Explain like I am smart but new.

> 🇧🇩 **সহজ বাংলায়:** চায়ের দোকানে একজন ওয়েটার যেমন টেবিল ঘুরে ঘুরে অর্ডার নেয়, Node-ও একটা thread (কাজ করার একমাত্র হাত) দিয়ে পালা করে কাজ সামলায়। কোন phase-এ (ধাপে) কোন callback (কাজ শেষ হলে ডাকা ফাংশন) চলবে, সেটা জানলেই output-এর order আগে থেকে বলা যায়।

**What (ki):** Node runs JS on ONE main thread. The loop repeats phases; each phase runs its queue of callbacks:
```text
1. timers      setTimeout / setInterval callbacks whose time came
2. pending     some system callbacks deferred (e.g. TCP errors)
3. idle/prepare internal only
4. poll        wait for I/O; run I/O callbacks (network, fs completion)
5. check       setImmediate callbacks
6. close       close events (socket.on('close'))
Between EVERY callback: drain nextTick queue, then microtask queue.
```
**Why (keno):** Predict output order, understand why one slow function freezes all users, debug latency.
**How (kivabe):**
```js
console.log('sync');                    // runs first, always
setTimeout(() => console.log('timer'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
// CommonJS: sync → nextTick → promise → timer/immediate (order of last two NOT guaranteed
// at top level; inside an I/O callback, setImmediate always beats setTimeout(0))
// ES module top level: promise runs BEFORE nextTick (the module itself runs as a microtask)
```
**When / When NOT (kokhon):** Use this model for ordering/debugging. Do NOT rely on timer exactness, `setTimeout(fn, 100)` means "not before 100ms", later if thread busy.
**Real-world scenario:** Health check times out though CPU low: one synchronous JSON.parse of a 50MB payload blocks the loop; timers/poll cannot run. Fix: stream/chunk/worker.
**Interview line:** "Node runs JavaScript on one thread through loop phases, timers, poll for I/O, check for setImmediate, close, draining nextTick and microtasks between callbacks." (বাংলা মানে: এক thread-এ ধাপে ধাপে callback চলে, প্রতিটার মাঝে nextTick আর microtask শেষ হয়।)
**Trap:** "Node is single-threaded so it cannot do parallel work." False: I/O + libuv pool + workers run parallel; only JS execution is single-threaded per process.

### Q: nextTick vs microtask vs setImmediate vs setTimeout(0) — predict output.

> 🇧🇩 **সহজ বাংলায়:** সাধারণ কোড শেষ হলেই আগে nextTick, তারপর Promise-এর microtask (ছোট্ট জরুরি কাজ), তারপর timer। I/O callback-এর ভেতরে থাকলে setImmediate সবসময় setTimeout(0)-এর আগে, এই একটা জায়গাতেই order guaranteed। একটা ব্যতিক্রম: ES module (import) file-এর একদম উপরের স্তরে আগে Promise, পরে nextTick।

**What (ki):** Priority after current synchronous code: `process.nextTick` queue first, then microtasks (Promises), then loop phases (timers/check). This is the CommonJS order, and the order inside callbacks. At the **top level of an ES module** promises run first, then nextTick, because the module is already running as a microtask.
**Why (keno):** Output-order screens test exactly this. The real bug behind it: recursive nextTick starves I/O forever.
**How (kivabe):**
```js
console.log('A');
setTimeout(() => console.log('B timer'), 0);
setImmediate(() => console.log('C immediate'));
Promise.resolve().then(() => {
  console.log('D promise');
  process.nextTick(() => console.log('E nextTick-in-promise'));
});
process.nextTick(() => {
  console.log('F nextTick');
  Promise.resolve().then(() => console.log('G promise-in-nextTick'));
});
console.log('H');
// Verified output (CommonJS): A H F D G E, then B/C (B/C order not guaranteed at top level)
// Same code as an ES module (.mjs): A H D F E G, then B/C
// Reading it: sync A,H → nextTick F → microtasks in queued order D,G →
// nextTick E (queued during D) → timer/immediate phase.
// Interview-safe rule: in CommonJS, nextTick before microtasks; at ESM top level, microtasks first; both before
// timers/immediate. Inside I/O callback: setImmediate before setTimeout(0).
```
```js
// Inside I/O callback — guaranteed order:
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timer'), 0);
  setImmediate(() => console.log('immediate')); // always first here
});
```
**When / When NOT (kokhon):** `queueMicrotask`/Promise for normal defer; `setImmediate` to yield to I/O between chunks; `nextTick` rarely (Node internals, emit after constructor). Never recursive nextTick/microtask loop, starves timers and I/O (event loop never advances).
**Real-world scenario:** Library emits event in constructor before caller attached listener; `process.nextTick(() => this.emit('ready'))` lets caller subscribe first.
**Interview line:** "In CommonJS: synchronous code, then nextTick, then promise microtasks, then timers and setImmediate. At ES module top level, promises run before nextTick. Inside an I/O callback setImmediate always runs before a zero timer." (বাংলা মানে: CommonJS-এ sync কোড, nextTick, microtask, তারপর timer/setImmediate; ES module-এর উপরের স্তরে microtask আগে; I/O-র ভেতরে setImmediate আগে।)
**Trap:** Claiming setTimeout(0) always before setImmediate (only timing luck at top level). `await` also schedules continuation as microtask, code after await is NOT synchronous.

### Q: What is libuv and its thread pool? Default size? What uses it?

> 🇧🇩 **সহজ বাংলায়:** libuv হলো Node-এর নিচের C library, যেটা event loop চালায়। File পড়া, DNS lookup, crypto-র মতো যেসব কাজের async OS API নেই, সেগুলো default 4টা thread-এর pool-এ (কর্মীর দলে) যায়; network কিন্তু OS নিজেই সামলায়, pool লাগে না।

**What (ki):** **libuv** is the C library under Node handling event loop + async I/O. Some operations have no async OS API, so libuv runs them on a **thread pool** (default 4 threads, `UV_THREADPOOL_SIZE` up to 1024, set before startup).
**Why (keno):** Explains why 100 parallel `fs`/`crypto` calls do not all run at once, and why DNS sometimes blocks.
**How (kivabe):**
```text
Uses thread pool: fs.* (most), dns.lookup (getaddrinfo), crypto.pbkdf2/scrypt/
randomBytes (async), zlib compression.
Does NOT: network sockets (OS async: epoll/kqueue/IOCP), timers,
dns.resolve* (c-ares, network), your JS code.
```
```bash
UV_THREADPOOL_SIZE=16 node server.js   # tune for fs/crypto-heavy apps
```
**When / When NOT (kokhon):** Raise pool for many concurrent file/crypto/zlib ops; measure first. NOT a fix for CPU-bound JS (use worker threads) or slow DB (fix query/pool).
**Real-world scenario:** Login endpoint slow under load: async `bcrypt`/`scrypt` hashing queues on 4 pool threads; other fs work waits behind it. Fix: measure, raise pool, separate auth service/workers, rate-limit login.
**Interview line:** "libuv gives Node its event loop; file system, DNS lookup, crypto, and zlib run on a thread pool of four by default, while network I/O uses OS async mechanisms." (বাংলা মানে: fs, DNS lookup, crypto, zlib চলে 4 thread-এর pool-এ; network চলে OS-এর async ব্যবস্থায়।)
**Trap:** "Thread pool runs my JS in parallel." No, JS stays on main thread. Also `dns.lookup` vs `dns.resolve` difference is a senior detail.

### Q: Non-blocking I/O — why is Node good at many connections? When is it bad?

> 🇧🇩 **সহজ বাংলায়:** DB query পাঠিয়ে Node বসে থাকে না, অন্য request-এর কাজ ধরে। তাই হাজার হাজার connection (সংযোগ) যেগুলো বেশিরভাগ সময় অপেক্ষা করে, এক process-এই সামলানো যায়; কিন্তু CPU-র ভারী হিসাব এলে সেই এক thread আটকে সবাই থেমে যায়।

**What (ki):** Starting I/O (DB query, HTTP call) does not hold thread; Node registers interest and runs other callbacks; completion arrives via poll phase.
**Why (keno):** One process holds thousands of mostly-waiting connections (APIs, realtime) with little memory per connection vs thread-per-request.
**How (kivabe):**
```js
// Concurrent: total ≈ slowest call, not sum
const [user, orders, stats] = await Promise.all([
  db.query('SELECT ... FROM users'), db.query('SELECT ... FROM orders'), api.get('/stats'),
]);
// Sequential await in loop = slow (each waits previous) unless dependent.
```
**When / When NOT (kokhon):** Fits: API gateways, realtime, I/O-heavy services. Fails alone: heavy CPU (video, big crypto, ML inference in JS), offload to workers/native/service. Also blocking sync APIs (`fs.readFileSync`, `JSON.parse` huge, sync crypto) in request path serialize every request behind them.
**Real-world scenario:** Chat/receptionist service: 10,000 sockets, most idle between small messages, Node ideal. PDF generation in same process blocks chat, move to queue + worker.
**Interview line:** "Node does not wait on I/O; it registers callbacks and serves other requests meanwhile, so it excels at many concurrent connections but CPU work must leave the main thread." (বাংলা মানে: I/O-তে অপেক্ষা না করে অন্য কাজ ধরি বলেই অনেক connection সামলাই, CPU-র কাজ main thread থেকে সরাতে হয়।)
**Trap:** `await` in a for-loop over independent calls (serialises). Unbounded `Promise.all` over 10,000 items (overwhelms DB/downstream, use concurrency limit).

### Q: CPU-bound work + worker threads — how, and alternatives?

> 🇧🇩 **সহজ বাংলায়:** বড় হিসাব main thread-এ করলে বাকি সব request লাইনে দাঁড়িয়ে থাকে। Worker thread মানে আলাদা কর্মীকে হিসাবটা দিয়ে দেওয়া, মূল ওয়েটার তখন অর্ডার নিতেই থাকে।

**What (ki):** Long JS computation blocks loop for everyone. **Worker threads** run JS on separate threads with separate V8 isolate; communicate by messages (structured clone / shared ArrayBuffer).
**Why (keno):** Keep API responsive while crunching (parsing, hashing, image, report).
**How (kivabe):**
```js
// main.js
import { Worker } from 'node:worker_threads';
const worker = new Worker(new URL('./hash-worker.js', import.meta.url), {
  workerData: { password },
});
worker.on('message', (hash) => res.json({ hash }));
worker.on('error', next);
// Production: use a pool (e.g. Piscina) — a worker per request pays thread + V8 isolate startup every time.
```
```text
Alternatives: queue + separate process/service (best for heavy/long),
native addon, child_process, move to DB (aggregate in SQL), cache result.
Rule: if it blocks >~10-50ms regularly in request path, move it.
Measure loop delay: perf_hooks.monitorEventLoopDelay()
```
**When / When NOT (kokhon):** Workers for CPU JS. NOT for I/O (already async), NOT sharing mutable objects (clone cost; use SharedArrayBuffer+Atomics only with care).
**Real-world scenario:** Report export parses 200MB JSON in request → all API p99 spikes. Move to queued job/worker pool, return 202 + download link.
**Interview line:** "CPU-bound JavaScript blocks every request, so I move it to a worker-thread pool or a queued separate process and keep the main loop for I/O." (বাংলা মানে: CPU-র ভারী JS worker pool বা আলাদা process-এ পাঠাই, main loop শুধু I/O-র জন্য রাখি।)
**Trap:** Cluster as CPU fix for single request (cluster helps across requests/cores, one heavy request still blocks its worker). Worker per request overhead.

### Q: Streams and backpressure — import a 5GB CSV without dying.

> 🇧🇩 **সহজ বাংলায়:** 5GB ফাইল একবারে memory-তে তুললে container মরে যাবে। Stream মানে পাইপ দিয়ে অল্প অল্প করে পড়া, আর backpressure (পেছন থেকে চাপ) মানে DB ধীর হলে পড়াও থামিয়ে রাখা, যাতে মাঝখানে ডেটা জমে memory না ফাটে।

**What (ki):** Stream = process data in chunks, not whole file in memory. Types: Readable, Writable, Transform, Duplex. **Backpressure:** writable says "full" (`write()` returns false); producer pauses until `drain`. `pipeline()` wires this + error handling + cleanup.
**Why (keno):** Memory stays flat whether the file is 5MB or 5GB.
**How (kivabe):**
```js
import { pipeline } from 'node:stream/promises';
import { createReadStream } from 'node:fs';
import { Transform } from 'node:stream';

let batch = [];
const toBatch = new Transform({
  objectMode: true,
  async transform(row, _enc, cb) {
    try {
      batch.push(row);
      if (batch.length >= 1000) { await db.insertBatch(batch); batch = []; }
      cb(); // only now ask for more = backpressure respected
    } catch (err) { cb(err); } // without this: unhandledRejection, and pipeline never settles
  },
  async flush(cb) {
    try { if (batch.length) await db.insertBatch(batch); cb(); } catch (err) { cb(err); }
  },
});
await pipeline(createReadStream('big.csv'), csvParser(), toBatch);
// cb(err) makes pipeline reject and destroy every stream. An async transform does NOT
// forward a rejected await by itself. Never readFile 5GB.
```
**When / When NOT (kokhon):** Large files, HTTP bodies, DB cursors, log processing. NOT tiny config files, `readFile` simpler. Always handle errors; `pipe()` alone does not forward errors (use `pipeline`).
**Real-world scenario:** CSV import OOM-killed container at 2GB. Streaming + 1,000-row batches + transaction per batch + progress/idempotent upsert → flat memory, resumable.
**Interview line:** "I stream large data in chunks with `pipeline`, batch database writes, and respect backpressure so memory stays flat no matter the file size." (বাংলা মানে: pipeline দিয়ে chunk করে পড়ি, batch করে DB-তে লিখি, backpressure মানি, memory সমান থাকে।)
**Trap:** Collecting chunks into array then joining (defeats streaming). Ignoring `write()` false return. No error handler → crash/hung stream. CSV parsing by `split(',')` (quoted commas break).

### Q: Buffers — what, why, encoding traps?

> 🇧🇩 **সহজ বাংলায়:** Buffer হলো কাঁচা byte-এর বাক্স, text নয়। বাংলার একটা অক্ষর utf8-তে 2-3 byte হতে পারে, তাই length মানে byte সংখ্যা, অক্ষর সংখ্যা নয়; chunk ভেঙে toString করলেই অক্ষর নষ্ট হয়।

**What (ki):** `Buffer` = fixed-size raw bytes outside V8 heap (for files, network, crypto). String ↔ bytes needs encoding (`utf8`, `base64`, `hex`).
**Why (keno):** Binary data is not text; wrong encoding corrupts data/security bugs.
**How (kivabe):**
```js
const buf = Buffer.from('héllo', 'utf8');
buf.length;              // bytes (é = 2 bytes), not characters
buf.toString('base64');
Buffer.alloc(1024);      // zero-filled, safe
Buffer.allocUnsafe(1024);// may contain old memory — only if you overwrite all
Buffer.concat([a, b]);   // join chunks correctly (multi-byte char may split across chunks!)
```
**When / When NOT (kokhon):** Binary protocols, file chunks, hashing. NOT for normal text logic, use strings. Use `StringDecoder` when decoding streamed chunks.
**Real-world scenario:** Bangla/emoji text corrupted in upload because each chunk `toString()` separately split multi-byte character. Fix: decoder or concat buffers first.
**Interview line:** "Buffers hold raw bytes for binary I/O; length is bytes not characters, and streamed text needs a decoder so multi-byte characters are not split." (বাংলা মানে: Buffer-এ কাঁচা byte থাকে; length byte-এ মাপা, stream-এর text-এ decoder লাগে।)
**Trap:** `allocUnsafe` leaking old memory into response. Comparing secrets with `===` instead of `crypto.timingSafeEqual`.

### Q: ESM vs CommonJS — differences that break real projects?

> 🇧🇩 **সহজ বাংলায়:** CommonJS হলো পুরনো require পদ্ধতি, ESM হলো নতুন import পদ্ধতি। ঝামেলা বাধে দুটো মেশালে: ESM-এ __dirname নেই, আর CJS থেকে ESM-only package require করলে পুরনো Node-এ (22.12-এর আগে) startup-এই crash হয়; নতুন Node-এ চলে, তবে package-এ top-level await থাকলে চলে না।

**What (ki):** CJS: `require/module.exports`, synchronous, dynamic. ESM: `import/export`, static, async loading, top-level await, strict mode always.
**Why (keno):** Interop errors (`ERR_REQUIRE_ESM` before Node 22.12, `ERR_REQUIRE_ASYNC_MODULE` when the ESM package uses top-level await, `__dirname is not defined`) crash the process at boot after a dependency upgrade, before any request arrives.
**How (kivabe):**
```js
// ESM (package.json "type":"module" or .mjs)
import express from 'express';
export const handler = () => {};
const here = import.meta.dirname; // stable since Node 22.16 / 24.0; replaces the old fileURLToPath trick
// CJS (.cjs or no type): const express = require('express'); module.exports = {}
// ESM can import CJS (default = module.exports). CJS require() of ESM:
// works without a flag since Node 22.12, but not for modules with top-level await —
// safest: dynamic import() from CJS.
const mod = await import('./esm-only.mjs');
```
**When / When NOT (kokhon):** New projects: ESM + TypeScript `module: NodeNext/Bundler` chosen deliberately. NOT mixing randomly; file extensions in ESM imports (`.js` even for `.ts` source when `tsc` compiles under NodeNext; the real `.ts` extension when Node runs the file directly with type stripping).
**Real-world scenario:** Upgrade breaks: package becomes ESM-only, and `require()` crashes at startup on an older Node, or on any Node if the package uses top-level await. Fix: supported Node version, dynamic import, or migrate the project; test boot in CI.
**Interview line:** "ESM is static and async with top-level await; CommonJS is synchronous require, interop direction matters, so I choose one module system per project and test startup." (বাংলা মানে: ESM static ও async, CJS synchronous require; এক project-এ একটাই পদ্ধতি বেছে startup test করি।)
**Trap:** Named imports from CJS that static analysis cannot detect. `__dirname`/`require` in ESM without `createRequire` shim.

### Q: TypeScript interface vs type — senior answer?

> 🇧🇩 **সহজ বাংলায়:** interface দিয়ে object-এর আকার (কোন field থাকবে) বোঝানো হয়, type দিয়ে union-সহ যেকোনো আকার। দুটোই শুধু compile time-এর চেক, runtime-এ এগুলো মুছে যায়, তাই API-র JSON এতে যাচাই হয় না।

**What (ki):** Both describe shapes. `interface`: object shapes, declaration merging, `extends`. `type`: anything, unions, primitives, tuples, mapped/conditional types.
**Why (keno):** The cost of choosing badly is inconsistency across a codebase, not wrong output: both are erased at runtime.
**How (kivabe):**
```ts
interface User { id: number; name: string }
interface Admin extends User { role: 'admin' }
interface User { email: string } // declaration merging: adds email (libs use this)

type Id = string | number;
type Result<T> = { ok: true; data: T } | { ok: false; error: string };
type Pair = [string, number];
```
**When / When NOT (kokhon):** Interface for public object contracts/class implements; type for unions/compositions. Either is fine if consistent, say so. NOT expecting runtime effect: types are erased.
**Real-world scenario:** API response union `type` models success/error; interface models `PaymentGateway` contract implemented by Stripe/mock classes.
**Interview line:** "Interfaces describe object contracts and merge; types can express unions and computed shapes, I use each where it fits and stay consistent." (বাংলা মানে: object contract-এ interface, union ও হিসাবি আকারে type; যেখানে যেটা খাটে সেটাই ব্যবহার করি।)
**Trap:** "Interface is faster/better" without reason. Believing TS types validate API JSON at runtime (they do not, see zod).

### Q: Generics — write one, constrain one, infer one.

> 🇧🇩 **সহজ বাংলায়:** Generic মানে একই ফাংশন number-এর list-এও চলবে, string-এর list-এও, কিন্তু type হারাবে না। `K extends keyof T` জাতীয় constraint (শর্ত) দিয়ে ভুল key দিলেই compile error ধরিয়ে দেওয়া যায়।

**What (ki):** Type parameter: reusable code keeping type safety (`Array<T>`, `Promise<T>`). Constraint `extends` limits allowed types.
**Why (keno):** Avoid `any`, build typed utilities/API clients/repositories.
**How (kivabe):**
```ts
function first<T>(items: T[]): T | undefined { return items[0]; }
first([1,2,3]);        // T inferred number
first(['a']);          // T inferred string

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }
getProp({ id: 1, name: 'R' }, 'name'); // string; 'nope' = compile error

async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return res.json() as Promise<T>; // still need runtime validation for trust
}
```
**When / When NOT (kokhon):** When type relationship must be preserved. NOT generic everything, if only one concrete type, write it plainly.
**Real-world scenario:** Typed repository `Repository<Order>` / API client prevents mixing `User` and `Order` responses across codebase.
**Interview line:** "Generics preserve type relationships in reusable code, and constraints like `K extends keyof T` keep them safe without falling back to any." (বাংলা মানে: generic type-এর সম্পর্ক ধরে রাখে, constraint দিয়ে any ছাড়াই নিরাপদ রাখি।)
**Trap:** `<T>` unused or only in return with cast inside (fake safety). Over-generic unreadable signatures.

### Q: Union, discriminated union, narrowing — model states properly.

> 🇧🇩 **সহজ বাংলায়:** Payment-এর অবস্থা pending, paid, failed: প্রতিটার field আলাদা। Discriminated union-এ status নামের tag (চিহ্ন) দেখেই TypeScript বুঝে যায় কোন field আছে, আর নতুন অবস্থা যোগ করে case ভুলে গেলে never check compile-এই ধরে ফেলে।

**What (ki):** Union = one of several types. **Discriminated union:** each variant has literal tag (`status: 'paid'`) so TS narrows (knows exact variant) after check.
**Why (keno):** Impossible states become unrepresentable; exhaustive checks catch missing cases.
**How (kivabe):**
```ts
type Payment =
  | { status: 'pending' }
  | { status: 'paid'; paidAt: Date; txnId: string }
  | { status: 'failed'; reason: string };

function label(p: Payment): string {
  switch (p.status) {
    case 'pending': return 'Waiting';
    case 'paid': return `Paid ${p.txnId}`;   // narrowed: txnId exists
    case 'failed': return p.reason;
    default: { const _exhaustive: never = p; return _exhaustive; }
  }
}
// Narrowing tools: typeof, instanceof, in, Array.isArray, custom type guard
function isUser(x: unknown): x is User {
  return typeof x === 'object' && x !== null && 'email' in x;
}
```
**When / When NOT (kokhon):** State machines, API results, UI states. NOT optional-everything mega-interface (`paidAt?`, `reason?` allows invalid combos).
**Real-world scenario:** Order UI: `loading | error | success(data)` union prevents "spinner + error + data" impossible screen.
**Interview line:** "I model states as discriminated unions with a literal tag, so narrowing gives exact fields per case and a never check guarantees exhaustiveness." (বাংলা মানে: literal tag-ওয়ালা union দিয়ে অবস্থা সাজাই, never check দিয়ে কোনো case বাদ পড়ে না।)
**Trap:** Type assertion `as Payment` bypassing narrowing. Non-null assertion `!` everywhere hiding real null cases.

### Q: Utility types — Partial, Pick, Omit, Record, Required, Readonly, ReturnType?

> 🇧🇩 **সহজ বাংলায়:** একটা User type থেকেই create, update, public রূপ বানানো যায় Pick, Omit, Partial দিয়ে, আলাদা করে field লিখতে হয় না। কৌশল হলো আগে Pick দিয়ে নিরাপদ field বাছা, তারপর Partial করা, নাহলে isAdmin-এর মতো field ঢুকে যেতে পারে।

**What (ki):** Built-in type transformers, derived from one source type so they stay in sync.
**Why (keno):** DTOs for create/update/public views without duplicating fields.
**How (kivabe):**
```ts
interface User { id: number; name: string; email: string; passwordHash: string }
type CreateUser = Omit<User, 'id' | 'passwordHash'>;
type UpdateUser = Partial<Pick<User, 'name' | 'email'>>;
type PublicUser = Pick<User, 'id' | 'name'>;
type RoleMap = Record<'admin' | 'member', string[]>;
type RequiredUser = Required<UpdateUser>;
type Frozen = Readonly<User>;
type HandlerResult = ReturnType<typeof handler>;
type HandlerArgs = Parameters<typeof handler>;
```
**When / When NOT (kokhon):** Derive DTOs. NOT `Partial<User>` for update if it allows changing `id`/role, Pick safe fields first, then Partial.
**Real-world scenario:** `Partial<User>` update endpoint type allowed `isAdmin` field to slip through review; `Partial<Pick<User,'name'|'email'>>` closes it at compile time (runtime validation still required).
**Interview line:** "I derive create, update, and public DTOs with Pick, Omit, and Partial from one source type, picking safe fields before making them partial." (বাংলা মানে: এক source type থেকে DTO বানাই; আগে নিরাপদ field Pick, তারপর Partial।)
**Trap:** Utility types are compile-time only, attacker JSON still needs runtime validation.

### Q: unknown vs any vs never? strict mode? zod — types ≠ runtime safety.

> 🇧🇩 **সহজ বাংলায়:** any মানে চেক বন্ধ, unknown মানে 'আগে প্রমাণ করো এটা কী'। বাইরে থেকে আসা JSON-কে `as User` বলে বিশ্বাস করা মিথ্যা কথা; zod দিয়ে runtime-এ যাচাই করলে সেই schema থেকেই type-ও পাওয়া যায়।

**What (ki):** `any` = turn off checking (dangerous). `unknown` = "could be anything, prove it before use" (safe). `never` = impossible. **zod** = runtime schema validation that also infers TS type.
**Why (keno):** External data (API, JSON, env, queue message) is untrusted; TS types disappear at runtime.
**How (kivabe):**
```ts
function parse(input: unknown): string {
  if (typeof input === 'string') return input; // narrowed
  throw new Error('expected string');
}
import { z } from 'zod';
const CreateOrder = z.object({
  customerId: z.number().int().positive(),
  items: z.array(z.object({ productId: z.number(), qty: z.number().min(1) })).min(1),
});
type CreateOrderInput = z.infer<typeof CreateOrder>;
const data = CreateOrder.parse(req.body); // throws → 422; data fully typed
// tsconfig: "strict": true (strictNullChecks, noImplicitAny, ...)
```
**When / When NOT (kokhon):** `unknown` at boundaries + zod/valibot validation. `any` only as temporary migration escape with comment. NOT `as SomeType` on req.body (lying to compiler).
**Real-world scenario:** Frontend sends `qty: "2"` string; TS type said number, math produced NaN in orders. Zod coercion/rejection at boundary fixes class of bug.
**Interview line:** "Types are erased at runtime, so I treat external input as unknown and validate with zod, inferring the TypeScript type from the schema." (বাংলা মানে: বাইরের input unknown ধরে zod দিয়ে যাচাই করি, type schema থেকেই আসে।)
**Trap:** `catch (e: any)` then `e.message` blindly, with strict, catch variable is `unknown`; narrow with `instanceof Error`.

### Q: Error handling in Node — async, unhandled rejection, operational vs programmer errors?

> 🇧🇩 **সহজ বাংলায়:** 404 বা validation error প্রত্যাশিত ভুল, সামলে উত্তর দাও। কিন্তু undefined-এর ওপর ফাংশন ডাকার মতো bug হলে process-এর অবস্থা বিশ্বাস করা যায় না, log করে restart করাই নিরাপদ। আর বাইরের প্রতিটা call-এ timeout না থাকলে ঝুলে থাকা request পুরো service ডুবিয়ে দেয়।

**What (ki):** Operational error = expected (404, validation, downstream timeout) → handle, respond. Programmer error = bug (undefined is not function) → crash + restart clean, do not continue corrupt.
**Why (keno):** Silent swallow = data corruption; crash on every 404 = downtime.
**How (kivabe):**
```js
// Express-style: async handler forwards to error middleware
app.get('/orders/:id', async (req, res, next) => {
  try {
    const order = await getOrder(req.params.id);
    if (!order) return res.status(404).json({ error: 'not_found' });
    res.json(order);
  } catch (err) { next(err); }
});
app.use((err, req, res, _next) => { // central: log with request id, map status
  logger.error({ err, requestId: req.id });
  res.status(err.status ?? 500).json({ error: 'internal' }); // no stack to client
});
process.on('unhandledRejection', (err) => { logger.fatal(err); shutdown('fatal', 1); });
process.on('uncaughtException', (err) => { logger.fatal(err); shutdown('fatal', 1); });
```
**When / When NOT (kokhon):** Retry only transient + idempotent operations with backoff/jitter. NOT retry validation/4xx. Timeouts on every external call (`AbortController`/client timeout), no timeout = hanging forever.
**Real-world scenario:** Payment API hangs, requests pile up, pool exhausted, whole service down. Fix timeout + circuit breaker + queue for non-critical path.
**Interview line:** "I separate operational errors, which I handle and map to status codes, from programmer errors, which I log and restart from; every external call gets a timeout." (বাংলা মানে: প্রত্যাশিত error সামলাই, bug হলে log করে restart; বাইরের call-এ সবসময় timeout।)
**Trap:** Empty `catch {}`. Throwing strings instead of Error (no stack). Leaking stack/SQL to client. `Promise.all` failing fast when `allSettled` needed (partial success).

### Q: Memory leaks in Node — causes, finding them?

> 🇧🇩 **সহজ বাংলায়:** Cache-এর Map-এ শুধু যোগই হচ্ছে, মুছছে না, এমন জিনিসই leak (memory আটকে থাকা)। Heap-এর baseline দিন দিন উঠতে থাকলে সন্দেহ করো, heap snapshot তুলনা করে প্রমাণ করো, তারপর cache-এ সর্বোচ্চ size আর TTL বেঁধে দাও।

**What (ki):** Memory grows and never returns: references kept alive so garbage collector (GC) cannot free. Heap = JS objects memory; RSS = total process memory.
**Why (keno):** RSS climbs for days after deploy until the OOM killer restarts the process and users see random 502s, the baseline-rising heap graph is the tell.
**How (kivabe):**
```text
Common causes: unbounded cache/Map/array, event listeners added per request
without removal, closures capturing large data, timers/intervals never cleared,
global request data, streams not destroyed.
Find: monitor heapUsed/RSS trend; --inspect + heap snapshot compare (DevTools),
clinic.js / heapdump; check listener counts (MaxListenersExceededWarning).
```
```js
// Leak:
const cache = new Map();
app.get('/x', (req,res)=>{ cache.set(req.query.key, bigData()); res.end(); });
// Fix: bounded LRU cache with max size + TTL, or Redis.
import { LRUCache } from 'lru-cache';
const cache = new LRUCache({ max: 1000, ttl: 60_000 });
```
**When / When NOT (kokhon):** Any in-process cache must be bounded. NOT raising `--max-old-space-size` as "fix" without finding leak (delays crash).
**Real-world scenario:** WebSocket server: per-connection listener on global emitter never removed on disconnect → listeners + closures grow. Fix cleanup on close + snapshot diff proves it.
**Interview line:** "Leaks are usually unbounded caches, listeners, or timers keeping references alive; I confirm with heap snapshots over time and bound every in-process cache." (বাংলা মানে: unbounded cache, listener, timer-ই সাধারণ leak; snapshot দিয়ে প্রমাণ করে cache বেঁধে দিই।)
**Trap:** Calling normal GC sawtooth a leak (heap up/down is healthy; leak = baseline keeps rising). Buffers/native memory not in heapUsed, watch RSS/external too.

### Q: Graceful shutdown — SIGTERM, draining, timeouts?

> 🇧🇩 **সহজ বাংলায়:** Deploy-এর সময় SIGTERM এলে হঠাৎ মরে যাওয়া যাবে না। নতুন request নেওয়া বন্ধ করো, হাতে থাকা কাজ শেষ করো, DB আর queue বন্ধ করে বের হও, আর সময় পেরিয়ে গেলে জোর করে exit করার timeout রাখো।

**What (ki):** On deploy/scale-down, orchestrator sends **SIGTERM**; app stops taking new work, finishes in-flight, closes DB/queue, exits before SIGKILL deadline.
**Why (keno):** Without it: dropped requests, half-written jobs, connection errors on every deploy.
**How (kivabe):**
```js
const server = app.listen(3000);
let shuttingDown = false;
async function shutdown(signal, exitCode = 0) { // crash passes 1, so the supervisor sees a failure
  if (shuttingDown) return; shuttingDown = true;
  logger.info({ signal }, 'draining');
  server.close(async () => {          // stop new, wait in-flight
    await db.end(); await queue.close();
    process.exit(exitCode);
  });
  setTimeout(() => process.exit(1), 25_000).unref(); // force before SIGKILL
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
// Health endpoint: return 503 once shuttingDown so LB stops routing.
```
**When / When NOT (kokhon):** Every production service + worker (finish current job or release it safely). Keep-alive connections: since Node 19 `server.close()` also closes idle connections and waits only for active requests, so set a request timeout and a hard deadline.
**Real-world scenario:** Kubernetes rollout drops checkout requests. Fix readiness probe + SIGTERM drain + terminationGracePeriod longer than drain timeout.
**Interview line:** "On SIGTERM I fail readiness, stop accepting connections, drain in-flight requests and jobs, close database and queue, and force-exit before the kill deadline." (বাংলা মানে: SIGTERM-এ readiness বন্ধ, চলতি কাজ drain, DB/queue বন্ধ, kill deadline-এর আগে force-exit।)
**Trap:** `process.exit(0)` immediately on SIGTERM. No force timeout → SIGKILL mid-write. Forgetting workers/consumers, only HTTP server.

### Q: Cluster vs containers vs replicas — scaling Node across cores?

> 🇧🇩 **সহজ বাংলায়:** এক process মোটামুটি এক core ব্যবহার করে, তাই একই app-এর কয়েকটা কপি (replica) load balancer-এর পেছনে চালাতে হয়। তখন session বা rate limit process-এর memory-তে রাখলে প্রতিটা কপি আলাদা হিসাব করবে, তাই state Redis বা DB-তে রাখতে হয়।

**What (ki):** One Node process uses ~1 core for JS. **Cluster:** fork workers sharing port on one machine. **Containers/replicas:** multiple processes/machines behind load balancer (modern default).
**Why (keno):** Use all cores, survive one process crash, deploy rolling.
**How (kivabe):**
```js
// cluster (single VM) — or simply run N container replicas in k8s/compose
import cluster from 'node:cluster';
import os from 'node:os';
if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();
  cluster.on('exit', () => cluster.fork()); // restart dead worker
} else { startServer(); }
```
```text
State must leave process: sessions/cache/rate-limit → Redis;
files → object storage; sticky sessions only if unavoidable (websockets
with Redis adapter preferred). DB pool math: replicas × pool size ≤ DB limit.
```
**When / When NOT (kokhon):** Replicas/containers first in cloud; cluster/PM2 on single VM. NOT in-process state assuming one instance.
**Real-world scenario:** Rate limiter in memory: 4 replicas = 4× limit. Move counter to Redis. DB connections: 10 replicas × pool 20 = 200 > DB max → queue/timeout.
**Interview line:** "I scale Node with multiple processes or container replicas behind a load balancer, keep state in Redis or the database, and budget database connections across replicas." (বাংলা মানে: replica বাড়িয়ে scale করি, state Redis/DB-তে রাখি, DB connection-এর হিসাব সব replica মিলিয়ে করি।)
**Trap:** Cluster fixing CPU-heavy single request. Forgetting pool multiplication. Local file uploads lost when replica changes.

### Q: p99 latency debugging — method, not guessing?

> 🇧🇩 **সহজ বাংলায়:** Average ভালো দেখালেও p99 মানে সবচেয়ে ধীর 1% request, ব্যবহারকারী সেটাই টের পায়। অনুমান না করে সময়টা ভাগ করো: app, DB, বাইরের API, নাকি event loop আটকে আছে, tracing দিয়েই বের হবে।

**What (ki):** p50 median, p95/p99 tail. Debug tail: measure, split by route/dependency, check event-loop delay, GC, DB, downstream, pool queues.
**Why (keno):** Users feel the tail: an average of 50ms can hide a p99 of 4s, so 1 request in 100 waits 80x the average.
**How (kivabe):**
```text
1. Confirm: which route, since when, deploy/traffic correlation? p50 vs p99.
2. Split time: app vs DB vs external API vs queue wait (tracing, e.g. OpenTelemetry).
3. Event loop delay high? → CPU block, sync work, multi-MB JSON.parse, catastrophic-backtracking regex.
4. GC pauses? → heap growth, allocation churn, leak.
5. DB: slow query log, EXPLAIN, lock waits, pool exhaustion (wait queue).
6. Downstream: timeouts, retries multiplying load, no circuit breaker.
7. Infra: CPU throttling (container limits), noisy neighbour, DNS, TLS.
Tools: monitorEventLoopDelay, --cpu-prof / clinic flame, APM traces, logs with request id.
```
```js
import { monitorEventLoopDelay } from 'node:perf_hooks';
const h = monitorEventLoopDelay({ resolution: 20 }); h.enable();
setInterval(() => logger.info({ p99LoopMs: h.percentile(99)/1e6 }), 30_000);
```
**When / When NOT (kokhon):** Always measure before optimising. NOT adding cache/cluster blindly, NOT tuning from average latency.
**Real-world scenario:** p99 spikes every minute: cron/report job in same process blocks loop + DB pool shared. Separate worker process + pool limits → tail normal.
**Interview line:** "I debug p99 by splitting time across app, database, and downstream with tracing, then check event-loop delay, GC, locks, and pool queues before changing anything." (বাংলা মানে: tracing দিয়ে সময় ভাগ করে loop delay, GC, lock, pool queue দেখি, তারপর বদলাই।)
**Trap:** Load test only happy path/small data. Retry storm: client retries + server retries = multiplication. No timeout → tail = infinity.

---

## Drills (predict first, then check)

> 🇧🇩 **সহজ বাংলায়:** আগে নিজে উত্তর ভাবো, তারপর মিলিয়ে দেখো। ভুল হলে সেটাই শেখার জায়গা, উত্তর মুখস্থ করা নয়।

**Drill 1, Order:** sync log, setTimeout 0, Promise.then, nextTick, setImmediate at top level.
*Answer:* CommonJS: sync → nextTick → promise → timer/immediate in either order (not guaranteed at top level). ES module: sync → promise → nextTick → timer/immediate.

**Drill 2, I/O callback:** inside `fs.readFile` callback, setTimeout 0 vs setImmediate. Which first?
*Answer:* setImmediate always, check phase follows poll phase where I/O callback ran.

**Drill 3, Starvation:** `function loop(){ process.nextTick(loop) } loop();` What breaks?
*Answer:* nextTick queue never empties; timers/I/O never run; process hangs at 100% CPU. Use setImmediate to yield.

**Drill 4, Thread pool:** 20 parallel async `crypto.scrypt` + `fs.readFile` on default settings. Bottleneck?
*Answer:* libuv pool = 4 threads; rest queue. Raise `UV_THREADPOOL_SIZE` before start / separate service; network calls unaffected.

**Drill 5, CSV:** Import 5GB CSV, DB insert per row awaited in loop. Two problems?
*Answer:* Memory if read whole; throughput if row-by-row. Stream + batch 500–1000 + pipeline/backpressure + idempotent upsert.

**Drill 6, TS:** `const u = req.body as User` then `u.email.toLowerCase()`. Safe?
*Answer:* No. Assertion is compile-time lie; runtime may be anything. Validate unknown with zod, then use inferred type.

**Drill 7, Union:** Add `status:'refunded'` to Payment union but forget switch case. What catches it?
*Answer:* `never` exhaustive check fails compile, exactly its purpose.

**Drill 8, Shutdown:** Deploy drops in-flight requests. Missing pieces?
*Answer:* SIGTERM handler, readiness 503, server.close drain, close DB/queue, force-exit timeout < grace period.

**Drill 9, Leak:** Heap baseline rises daily, cache is plain `Map`. Fix + proof?
*Answer:* Bounded LRU/TTL or Redis; prove with heap snapshot diff + flat heap trend after fix.

**Drill 10, p99:** Average fine, p99 5s, loop delay p99 2s. First hypothesis?
*Answer:* Main thread blocked (CPU/sync work) delaying everything, profile CPU, move work to worker/queue; not DB first.

## Exit checklist — Node/TypeScript

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা লাইনে টিক দেওয়ার আগে মুখে বলে দেখো, উদাহরণসহ। আটকে গেলে ওই Q-তে ফিরে যাও।

- [ ] I can name loop phases in order and what runs in each.
- [ ] I predict nextTick/microtask/timer/immediate, incl. I/O-callback guarantee.
- [ ] I know recursive nextTick starvation and setImmediate yielding.
- [ ] libuv pool: default 4, which APIs use it, which do not, how to resize.
- [ ] Non-blocking I/O strength/limit; Promise.all vs serial await vs unbounded.
- [ ] CPU-bound detection (loop delay) + worker pool / queue alternatives.
- [ ] Streams: pipeline, backpressure, batching, 5GB CSV design.
- [ ] Buffers: bytes vs chars, encoding, alloc vs allocUnsafe, decoder.
- [ ] ESM vs CJS interop, __dirname, dynamic import, extensions.
- [ ] Interface vs type with merging/union examples.
- [ ] Generics with constraints + keyof inference.
- [ ] Discriminated unions, narrowing, never exhaustiveness, type guards.
- [ ] Utility types; Pick-then-Partial safety.
- [ ] unknown vs any vs never; strict mode; zod boundary validation.
- [ ] Operational vs programmer errors; timeouts; unhandled rejection policy.
- [ ] Leak causes, heap snapshot method, bounded caches.
- [ ] Graceful shutdown sequence incl. readiness + force timeout.
- [ ] Cluster vs replicas; externalised state; DB pool multiplication.
- [ ] p99 method: split time, loop delay, GC, DB locks/pool, downstream.
- [ ] I said every Interview line out loud without reading.

---

⬅ [README](../README.md) · [Visual poster](../visuals/node-typescript.md) · [Glossary](../glossary-bangla.md) · Prev: [Laravel + PHP](laravel-php.md) · Next: [React + Next.js](react-nextjs.md) ➡
