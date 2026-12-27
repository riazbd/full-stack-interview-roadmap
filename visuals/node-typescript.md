# 🍵 Node.js + TypeScript — Visual Memory Sheet
### 🏠 Memory Palace: **Cha Stall** — ONE waiter, MANY tables. He never stands still waiting for water to boil.

> 🟣 metaphor scene | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 memory-palace room

---

## 👁️ ONE GLANCE — see this, remember everything

```
┌──────────────────────────────────────────────────────────────────────┐
│   🧑 WAITER = single JS thread    🪑 TABLES = 10,000 connections     │
│   "Cha lagbe!" ─▶ note it, move on ─▶ kettle whistles ─▶ serve       │
│        NEVER stands at one table waiting for the boil                │
│                                                                      │
│   🔥 KETTLES out back = libuv (OS + 4-helper thread pool)            │
│   ⚡ VIP whisper = nextTick/microtask (served BEFORE next table)     │
│   🐌 One waiter grinding 10kg spices by hand = CPU block = ALL wait  │
│   🚰 Pipe, don't bucket = streams + backpressure                     │
│   🏷️ TypeScript = labels on jars — checked at packing, GONE at shop │
└──────────────────────────────────────────────────────────────────────┘
```

**The whole story in 1 breath:** one waiter, never waits, kettles whistle when ready — and TypeScript labels vanish before the stall opens.

---

## 🎬 HERO DIAGRAM — the cha stall at rush hour

```mermaid
flowchart LR
    A["🪑 10k tables<br/>connections"] --> B["🧑 One waiter<br/>JS thread + call stack"]
    B --> C["📋 Order notes<br/>event loop queues"]
    C --> B
    B -.-> D["🔥 Kettles<br/>libuv: OS async I/O"]
    B -.-> E["🧑‍🤝‍🧑 4 helpers<br/>thread pool"]
    D -.-> C
    E -.-> C
    B -.-> F["⚡ VIP whisper<br/>nextTick / microtasks"]
    F -.-> B
```

---

## 🟣 EVERY CONCEPT = ONE BANGLADESHI SCENE

| # | Concept | 🟣 Scene — picture it | ⚙️ Technical truth inside the scene |
|---|---------|----------------------|-------------------------------------|
| 1 | **Event loop** | Waiter circling tables forever: serve, check who raised a hand, serve again | Loop runs callbacks phase by phase; JS itself is single-threaded |
| 2 | **Non-blocking I/O** | Takes order, puts kettle on, serves next table — whistle calls him back | DB/network/disk waits happen outside JS thread; callback/promise resumes later |
| 3 | **Blocking** | Waiter stands frozen watching one kettle boil 🧊 — 50 tables wave, ignored | Sync code (`readFileSync`, huge loop) freezes EVERY request |
| 4 | **libuv** | The back-room: gas burners + helpers who actually boil, wash, fetch | C library under Node: OS async I/O (epoll/kqueue) + thread pool |
| 5 | **Thread pool (4)** | Only 4 helpers out back 🧑‍🤝‍🧑🧑‍🤝‍🧑 — 5th grinding job queues | Default 4 (`UV_THREADPOOL_SIZE`); used by fs, DNS lookup, crypto, zlib — NOT network sockets |
| 6 | **nextTick** | Owner's whisper in waiter's ear — handled before he takes one more step | `process.nextTick` queue drains first, before microtasks, between any callbacks |
| 7 | **Microtask** | VIP note slipped on top of the order pad 📌 | Promise `.then` / `queueMicrotask`; drains fully after current callback |
| 8 | **setImmediate** | "After this round of tables, do it" | Check phase — runs after poll (I/O) phase completes |
| 9 | **setTimeout(0)** | "In ~1ms, whenever the timer bell rings" — not "now" | Timers phase; minimum clamped ~1ms; order vs setImmediate at top level = coin flip |
| 10 | **Starvation** | Owner whispering non-stop forever — waiter never reaches any table 😵 | Recursive `nextTick`/microtask starves I/O; yield with `setImmediate` instead |
| 11 | **CPU-bound work** | Waiter grinding 10kg spices by hand at the counter 🌶️ | JSON parse of 100MB, bcrypt, image resize block the loop → p99 explodes |
| 12 | **Worker threads** | Hire a second grinder in the back room | Parallel JS threads; share via `postMessage`/SharedArrayBuffer; pool them, don't spawn per request |
| 13 | **Streams** | Water flowing through a pipe 🚰, cup by cup — not one giant bucket | Chunked processing; constant memory for a 5GB CSV |
| 14 | **Backpressure** | Customer sipping slowly says "slow down!" ✋ — tap eases | Slow consumer pauses producer (`pipeline` handles it); ignore it = memory flood |
| 15 | **Buffer** | Raw bytes in a steel glass 🥛 — no label saying cha or water | Fixed-size byte array outside V8 heap; encoding decides how bytes become text |
| 16 | **ESM vs CommonJS** | New printed menu (`import`) vs old handwritten khata (`require`) 📒 | ESM: static, async, top-level await, no `__dirname` · CJS: sync, dynamic, `module.exports` |
| 17 | **interface vs type** | interface = expandable guest list (names can be added) · type = sealed printed card | Interface merges + extends; type does unions/tuples/primitives — objects: either, be consistent |
| 18 | **Generics** | One tiffin carrier 🍱 that holds rice OR curry — label says which | `<T>` type parameter; constrain with `extends`; infer from arguments |
| 19 | **Discriminated union** | Token with colour: 🔴 red token = refund, 🟢 green = delivery — colour tells the story | Shared literal field (`kind: 'ok' \| 'err'`) lets TS narrow each branch safely |
| 20 | **Narrowing** | Funnel: "is it liquid? is it hot?" — each answer shrinks possibilities | `typeof`, `instanceof`, `in`, equality checks refine union → specific type |
| 21 | **Utility types** | Photocopy tricks: Partial = faint copy (all optional), Pick = crop, Omit = cut out | `Partial/Pick/Omit/Record/Required/Readonly/ReturnType` derive types, no duplication |
| 22 | **unknown vs any vs never** | unknown = sealed box, open carefully 📦 · any = no label, poison ☠️ · never = empty shelf that can't exist | unknown forces check before use · any disables checking · never = impossible branch (exhaustiveness) |
| 23 | **zod / runtime validation** | Bouncer at the door checking real ID 🪪 — jar labels don't stop fake goods | TS types erased at runtime; validate API input with zod at the boundary |
| 24 | **Operational vs programmer error** | Operational = gas finished (expected, handle) · Programmer = waiter set menu on fire (bug, crash+restart) | Handle operational (timeout, 404 upstream); let programmer errors crash to a clean process |
| 25 | **Unhandled rejection** | Order ticket fell on the floor, nobody noticed 🧾 | Modern Node crashes on unhandled rejection — attach handlers, use `try/catch` with await |
| 26 | **Memory leak** | Stall slowly filling with unwashed glasses 🥛🥛🥛 until no room to move | Growing caches, forgotten listeners, closures holding refs → heap climbs, GC thrashes |
| 27 | **Graceful shutdown** | Closing time: stop new customers, finish seated tables, then lock up 🔒 | SIGTERM → stop accepting → drain in-flight → close DB → exit; force-kill after timeout |
| 28 | **Cluster / replicas** | Open 4 identical stalls side by side, one queue feeding all | One process per core (cluster) or containers/replicas; state must live outside (Redis/DB) |
| 29 | **p99 latency** | 99 customers served fast, the 100th waited 10 minutes — THAT story is p99 | Tail latency; averages hide pain, p99/p999 expose it |

---

## 🎡 ASCII 1 — Event loop phases wheel (the waiter's round)

```
                    ┌──────────────────────────────┐
                    │  ⚡ nextTick + microtasks     │ ◀── drained after EVERY
                    │     (VIP whisper, always)     │     single callback!
                    └──────────────▲───────────────┘
                                   │ between everything
        ┌──────────┐   ┌──────────┐│  ┌──────────┐   ┌──────────┐   ┌──────────┐
        │ 1 TIMERS │─▶ │2 PENDING │─▶│ 3 IDLE   │─▶ │ 4 POLL   │─▶ │ 5 CHECK  │─▶ 6 CLOSE ─┐
        │ setTimeout│  │ deferred │  │ internal │  │ wait I/O │  │setImmediate│ socket   │
        │ setInterval│ │ TCP errs │  │  (skip)  │  │ callbacks│  │          │ 'close'  │
        └──────────┘   └──────────┘   └──────────┘   └────┬─────┘   └──────────┘   └──────────┘
              ▲                                            │                            │
              └────────────────────────────────────────────┴────────────────────────────┘
                                   loop forever ♻️

   🔢 Mnemonic: "Tea-Please-I-Poll-Check-Close"  = Timers·Pending·Idle·Poll·Check·Close
   🟢 Inside an I/O callback: setImmediate ALWAYS beats setTimeout(0) (check is next, timers are far)
   🟡 At top level: setTimeout(0) vs setImmediate = race with process start-up. Never rely on it.
```

---

## 🏁 ASCII 2 — Microtask vs macrotask race

```
   console.log('1 sync')                     START 🏁
   setTimeout(()=>log('5 timer'),0)          │
   setImmediate(()=>log('6 immediate'))      ▼
   Promise.resolve().then(()=>log('3 micro'))   1  sync          ← waiter speaks first
   process.nextTick(()=>log('2 nextTick'))      2  nextTick      ⚡ owner's whisper
   console.log('1b sync')                       3  microtask     📌 VIP note
                                                5  timer         ⏰ next loop round…
                                                6  immediate     (5/6 order may swap at top level!)

   RULE, carved in wood:   SYNC  ▶  nextTick  ▶  microtasks  ▶  (loop phases: timers/poll/check)
                            └──────── drain FULLY before moving on ────────┘
   🔴 Recursive nextTick = whisper that never ends = I/O starves, tables riot.
   🟢 Long loop chunking: setImmediate between chunks = waiter breathes, tables get served.
```

---

## 🚰 ASCII 3 — Streams pipe (5GB CSV, waiter survives)

```
   🔴 BUCKET WAY                              🟢 PIPE WAY
   readFile('5gb.csv')                        createReadStream ─▶ parse ─▶ batch 1000 ─▶ DB insert
        │                                          │              │              │
        ▼                                     chunk 64KB     transform      writable
   ┌─────────┐  RAM explodes 💥               └──── pipeline() wires backpressure ────┘
   │ 5GB in  │  GC thrash, OOM crash
   │ memory  │                                RAM: flat line ──────────────── ✅
   └─────────┘                                Slow DB? ✋ pipe pauses reading automatically.

   🟢 pipeline() over .pipe() — errors propagate, streams cleaned up on failure.
   🟡 Batch inserts (1000 rows/txn): one-by-one = waiter carrying one spoon at a time 🥄
```

---

## 🧠 ASCII 4 — Memory: stack of plates vs heap warehouse

```
        CALL STACK (plates)                 HEAP (warehouse)              OFF-HEAP
     ┌──────────────────┐              ┌────────────────────────┐      ┌──────────────┐
     │ serve()          │              │ objects · arrays       │      │ Buffers 🥛   │
     │ takeOrder()      │  refs ─────▶ │ closures · strings     │      │ (raw bytes)  │
     │ main()           │              │        ▲               │      └──────────────┘
     └──────────────────┘              │   GC = cleaner 🧹      │
      push/pop, LIFO, fast             │   unreachable = swept  │   🟡 heapUsed won't show
      recursion = plate tower          └────────────────────────┘      Buffer bloat — watch RSS
           │ too tall
           ▼ 💥 stack overflow         🔴 LEAK = glasses never returned:
                                         cache with no cap · listeners never removed ·
                                         closure gripping a huge object forever.
                                       🔍 Find: heap snapshots ×2, compare what GREW.
```

---

## 🔻 ASCII 5 — TypeScript narrowing funnel

```
        unknown / union input  ┌─────────────────────────────┐
                               │  string | number | Order    │  wide mouth: could be anything
                               └──────────────┬──────────────┘
                          typeof x==='string' │  ← guard = sieve
                               ┌──────────────▼──────────────┐
                               │  string                     │  narrower…
                               └──────────────┬──────────────┘
                          x.kind === 'paid'   │  ← discriminant = colour token 🔴🟢
                               ┌──────────────▼──────────────┐
                               │  PaidOrder  ✅ safe to use  │  spout: exact type
                               └──────────────┬──────────────┘
                          else branch         ▼  never  ← "impossible" — new variant
                                                        added? compile ERROR here 💥 (good!)
   🔵 "Discriminated unions plus a never check make illegal states unrepresentable."
```

---

## 🔢 NUMBER HOOKS — numbers that stick

| 🔢 Hook | Meaning |
|---------|---------|
| **1 waiter** | JS thread count. Everything async exists to protect him |
| **4 helpers** | libuv thread-pool default — fs/DNS/crypto/zlib queue at the 5th job |
| **6 phases** | Timers·Pending·Idle·Poll·Check·Close — "Tea-Please-I-Poll-Check-Close" |
| **~1ms** | `setTimeout(0)` real minimum — "0" is a polite lie |
| **p50 vs p99** | median comfort vs tail pain; interviewers ask p99, amateurs quote average |
| **64KB chunks** | stream highWaterMark ballpark — pipe sips, never gulps |
| **N cores = N stalls** | cluster/replicas; DB pool multiplies too: 4 replicas × pool 10 = 40 connections 🟡 |

**Mnemonic — race order:** **"Sync, Whisper, VIP, Round"** = sync → nextTick → microtask → macrotask.
**Mnemonic — shutdown:** **"Stop, Drain, Close, Exit"** (+ force timeout as the lock).
**Mnemonic — types:** **"unknown = sealed box, any = poison, never = impossible."**

---

## 🔴 TRAPS — where candidates fall

- 🔴 `await` in a loop over independent calls = waiter serving tables one-by-one, serially. `Promise.all` — but 🟡 unbounded `Promise.all(10000)` floods DB; cap concurrency.
- 🔴 Blocking the loop: `readFileSync` in a handler, giant `JSON.parse`, regex catastrophe, bcrypt sync.
- 🔴 Trusting TS at runtime: `req.body as User` — labels erased, attacker sends anything. zod at boundary.
- 🔴 `any` spreading like mould: one `any` return poisons every caller. Prefer `unknown` + narrowing.
- 🔴 `Buffer.allocUnsafe` without filling → old memory (secrets!) leaks into output. Default `alloc`.
- 🔴 Bytes ≠ characters: `'ঢাকা'.length` counts UTF-16 units, Buffer length counts bytes — emoji/Bangla break naive slicing.
- 🔴 ESM landmines: no `__dirname` (use `import.meta.url`), file extensions required in imports, CJS/ESM interop default-export surprises.
- 🔴 Catching programmer errors and continuing in corrupt state. Crash, restart clean (supervisor/container).
- 🔴 No timeouts on downstream calls → sockets pile up, pool exhausts, p99 dies. Every call gets a deadline.
- 🔴 In-memory session/cache per replica → user hits another stall, logged out. Externalise state.
- 🔴 SIGTERM handler that never exits / exits instantly mid-request. Drain with a force timeout.
- 🔴 Interface-vs-type dogma. Senior answer: capabilities + consistency, not religion.

## 🟢 USE WHEN — fast decisions

- 🟢 **Node** for I/O-heavy: APIs, realtime, proxies, BFF. **Not** CPU-heavy in-process → worker threads / queue / another service.
- 🟢 **Worker pool** for repeated CPU jobs; **queue + separate service** when jobs are long or must survive restarts.
- 🟢 **Streams + pipeline** for anything file-sized; **batch** the writes.
- 🟢 **Discriminated union** for state machines: order status, payment result, fetch state.
- 🟢 **Pick-then-Partial**: `Partial<Pick<User,'name'|'email'>>` for safe PATCH bodies — never `Partial<User>` (id/role sneak in 🔴).

---

## 🔵 INTERVIEW LINES — say these verbatim

- 🔵 "Node is one waiter with many tables: a single JS thread, non-blocking I/O via libuv, so it scales on connections, not on CPU."
- 🔵 "Microtasks and nextTick drain fully between callbacks; setImmediate yields to I/O, recursive nextTick starves it."
- 🔵 "The libuv thread pool defaults to four and serves fs, DNS, crypto and zlib — network I/O doesn't use it."
- 🔵 "For a 5GB CSV I stream with pipeline and backpressure, batching inserts — memory stays flat."
- 🔵 "TypeScript types are erased at runtime, so I validate untrusted input with zod at the boundary."
- 🔵 "I model states as discriminated unions and prove exhaustiveness with a never check."
- 🔵 "Operational errors I handle; programmer errors crash the process to a clean restart."
- 🔵 "Graceful shutdown: stop accepting, drain in-flight, close pools, exit before the force timeout."
- 🔵 "For p99 I split time first — app, DB, downstream, loop delay, GC — then fix the biggest slice, never guess."

---

## ⏱️ 60-SECOND RECALL DRILL — walk the cha stall 🚶

```
 0s  🧑 WAITER    "1 thread, never waits" + blocking = frozen waiter picture
10s  🎡 WHEEL     Tea-Please-I-Poll-Check-Close + VIP whisper between every callback
20s  🏁 RACE      Sync ▶ nextTick ▶ micro ▶ timer/immediate; starvation warning
30s  🔥 BACK ROOM libuv + 4 helpers (fs/DNS/crypto/zlib, NOT sockets); CPU → workers
40s  🚰 PIPE      streams + backpressure + pipeline; heap vs stack vs Buffer
50s  🏷️ LABELS   funnel narrowing, unknown/any/never, zod bouncer at the door
60s  🔒 CLOSING   Stop-Drain-Close-Exit + p99 split-the-time — stall closed, cha done 🍵
```

**Pass =** you saw the waiter, the wheel and the pipe without reading a paragraph. Stuck at a table? That table is today's revision. 🔁
