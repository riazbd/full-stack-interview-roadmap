# DSA, OOP & CS — Visual Memory 🏠 Toolbox Room

> Legend: 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 room
> **Mantra: Restate → Example → Brute force + Big-O → Pattern → Code → Edge cases aloud.**
> 🔴 Silence kills more than wrong code. Narrate the toolbox search, not just the result.

## 👁️ ONE GLANCE — The Toolbox Wall

```text
                         🏠 TOOLBOX ROOM = DSA + OOP + CS
  ┌────────────────────────────────────────────────────────────────────────┐
  │  TOP SHELF — PATTERNS (grab by SIGNAL, not by memory)                  │
  │  🗂️ hash map · 👉👈 two pointers · 🪟 window · ➕ prefix · ✂️ binary    │
  │  🥞 stack · 🐢🐇 fast/slow · 🌳 tree BFS/DFS · 🏆 heap · 📅 intervals  │
  │  🕸️ graph · ↩️ backtrack · 🧱 DP · 💰 greedy · 🗄️ LRU                  │
  │                                                                        │
  │  MIDDLE SHELF — INTERNALS: hash buckets · balanced/B+ tree · heap      │
  │  array · trie · adjacency list · stable sort                           │
  │                                                                        │
  │  WORKBENCH — OOP/SOLID: 4 pillars · 5 tools (S·O·L·I·D) · patterns    │
  │  Strategy·Observer·Factory·Decorator·Adapter·Repository·DI             │
  │                                                                        │
  │  FLOOR — CS: process/thread · race/deadlock · stack/heap · TCP/UDP ·   │
  │  HTTP · TLS · DNS journey · WebSocket/SSE · Git merge/rebase           │
  └────────────────────────────────────────────────────────────────────────┘
  GOLDEN TRADE: spend SPACE to buy TIME. Hash map O(n) space → O(1) lookup.
```

🔵 *"Brute force is O(n²) time, O(1) space; with a hash map I get O(n) time for O(n) space."*

## 🗺️ HERO MAP — From Problem Statement to Right Tool

```mermaid
flowchart TD
    P["Problem read aloud - restate it"] --> E["Tiny example by hand"]
    E --> B["Brute force stated with Big-O"]
    B --> S{"Signal in the problem?"}
    S -->|"seen, pair, count, duplicate"| H["Hash map or set"]
    S -->|"sorted, pair, palindrome"| T["Two pointers"]
    S -->|"contiguous subarray or substring"| W["Sliding window"]
    S -->|"range sum, sum equals k"| PR["Prefix sum"]
    S -->|"sorted or monotonic, min feasible"| BS["Binary search"]
    S -->|"nesting, next greater"| ST["Stack or monotonic stack"]
    S -->|"top K, K closest, merge K"| HP["Heap of size K"]
    S -->|"ranges, meetings, booking"| IN["Intervals: sort and sweep"]
    S -->|"grid, islands, dependencies"| G["Graph BFS DFS topo union-find"]
    S -->|"ways, min cost, choices"| DP["DP: state, recurrence, base"]
    S -->|"all combos, constraints, small n"| BT["Backtracking: choose, recurse, undo"]
    H --> C["Code it, narrating"]
    T --> C
    W --> C
    PR --> C
    BS --> C
    ST --> C
    HP --> C
    IN --> C
    G --> C
    DP --> C
    BT --> C
    C --> X["Test edges aloud: empty, one, duplicates, negatives"]
    X --> O["State final time and space"]
```

## 📈 BIG-O — The Growth Picture (feel it, don't memorise it)

```text
  time ▲
       │                                          ╱ O(2ⁿ) subsets — explodes
       │                                       ╱
       │                                  ╱‾‾ O(n²) nested loops
       │                              ╱‾‾
       │                         ╱‾‾‾‾ O(n log n) sort-like
       │                    ___╱‾‾‾‾‾‾ O(n) one pass
       │               ____╱‾‾‾‾‾‾‾‾‾‾ O(log n) halving — nearly flat
       │  ───────────────────────────── O(1) constant — flat line
       └──────────────────────────────────────────────► n (input size)
  bars at n=16:  O(1) █  O(log n) ████  O(n) ████████████████
                 O(n log n) ████████████████████████████████████████████████
                 O(n²) ████████████████████████████████████████████████████████████████···(256)
```

| 🔢 n size | Budget that survives | 🟣 Picture |
|---|---|---|
| n ≤ 20 | O(2ⁿ) backtracking OK | Trying every outfit combination |
| n ≤ 10⁴ | O(n²) maybe | Nested loops over a para |
| n ≥ 10⁵ | O(n log n) or better | City scale — one pass or sort |
| n ≥ 10⁷ | O(n) / O(log n) only | Highway — no stopping twice |

🔢 Hooks: **halving = log** (binary search, balanced tree, heap push/pop) · **drop constants** O(2n)=O(n) · always state **time AND space**, average vs worst.
🔴 Hidden scan trap: `array.includes(x)` inside a loop = O(n²) wearing an O(n) costume. Same for query-per-row (N+1).
🟣 Big-O = "will this rickshaw survive 1M passengers?" Predict growth, not today's speed.

## 🧭 PATTERN RECOGNITION FLOWCHART — See X → Use Y

```text
  SEE "have I seen / pair / frequency / anagram / duplicate" ──► 🗂️ HASH MAP/SET
  SEE sorted array + pair/palindrome/remove-dupes-in-place ───► 👉👈 TWO POINTERS
  SEE longest/shortest CONTIGUOUS subarray/substring + rule ──► 🪟 SLIDING WINDOW
  SEE range-sum queries / subarray sum = k (negatives!) ──────► ➕ PREFIX SUM (+map)
  SEE sorted/rotated / first-last / "minimum feasible X" ─────► ✂️ BINARY SEARCH
  SEE parentheses/nesting/undo/"next greater element" ────────► 🥞 STACK (monotonic)
  SEE linked list cycle/middle/nth-from-end ──────────────────► 🐢🐇 FAST/SLOW
  SEE hierarchy: depth/path-sum ──► 🌳 DFS · level/shortest ──► 🌳 BFS (queue)
  SEE top-K / K closest / median stream ──────────────────────► 🏆 HEAP size K
  SEE [start,end] ranges / meetings / merge overlaps ─────────► 📅 INTERVALS sort+sweep
  SEE grid islands / prerequisites / connected groups ────────► 🕸️ GRAPH BFS/DFS/topo/UF
  SEE generate all combos/permutations, n small ──────────────► ↩️ BACKTRACKING
  SEE "number of ways" / min-max cost / choices over time ────► 🧱 DP
  SEE max count of non-overlapping / obvious local best ──────► 💰 GREEDY (prove it!)
  SEE cache with capacity, evict least-recent ────────────────► 🗄️ LRU = map + DLL
```

## 🧰 EACH PATTERN AS A TINY PICTURE

```text
① HASHING 🗂️ notebook of seen faces          ② TWO POINTERS 👉👈 closing doors
   two-sum: need = target − x                    sorted: l→        ←r
   check notebook BEFORE writing                 sum small→l++  sum big→r−−
   [2,7,11] t=9: seen{2} → x=7 need 2 ✓          O(n) · O(1) extra
   O(n) time · O(n) space                        🔴 move ONE pointer, not both

③ SLIDING WINDOW 🪟 train window              ④ PREFIX SUM ➕ running total tape
   [ a b c a ] expand r ──►                      prefix: 0 3 5 9 14
   repeat inside? slide l past old copy          sum[l..r]=prefix[r+1]−prefix[l]
   track max length · O(n)                       sum=k: need prefix−k seen; seed {0:1}
   🔴 negatives break sum-window → use ④         🔴 forgetting seed {0:1}

⑤ BINARY SEARCH ✂️ dictionary halving         ⑥ MONOTONIC STACK 🥞 waiting queue
   lo ─────── mid ─────── hi                     temps [73,74,75,71,69,72]
   too small → lo=mid+1                          stack holds indexes, decreasing
   too big   → hi=mid−1                          warmer day pops waiters → distance
   "min feasible": feasible(x) monotonic         🔴 store INDEXES, not values
   🔴 lo=mid no-progress = infinite loop         leftover stack → answer 0

⑦ FAST/SLOW 🐢🐇 tortoise & hare              ⑧ INTERVALS 📅 calendar sweep
   slow ×1, fast ×2 → meet = CYCLE               sort by start, sweep once:
   fast ends → slow = MIDDLE                     [1,3][2,6][8,10] → [1,6][8,10]
   reversal: prev←curr next (save next!)         next.start ≤ cur.end → extend end
   dummy head kills head edge cases              rooms = max overlap (heap of ends)
   🔴 losing `next` during reversal              🟡 [1,2][2,3] overlap? ASK (checkout day)

⑨ HEAP TOP-K 🏆 bouncer keeps K best          ⑩ LRU CACHE 🗄️ front-row seats
   K LARGEST → MIN-heap size K                   map key→node + doubly linked list
   push all; size>K → pop min (weakest out)      get → move node to FRONT
   O(n log K) · K smallest → MAX-heap (opposite!) put full → evict TAIL + delete map key
   🔴 max-heap over all n = O(n) space, weaker   JS trick: Map order; delete+set refresh

⑪ BACKTRACKING ↩️ maze with chalk             ⑫ DP 🧱 staircase, reuse steps
   choose → recurse → UN-choose                  dp[i] = meaning in WORDS first!
   prune branches already broken                 coin change: dp[x]=1+min(dp[x−c])
   sort + skip dupes for unique combos           state → recurrence → base → order
   exponential: honest, fine for n≤20            🔴 coding table before defining state
   🔴 forgetting to undo state                   🟡 loop order: combos ≠ permutations

⑬ GREEDY 💰 earliest finish first              ⑭ GRAPH 🕸️ map + visited stamp
   meetings: sort by END, take if fits           islands: flood-fill DFS/BFS
   proof: swap argument in one sentence          shortest unweighted: BFS layers
   🔴 earliest START / shortest = WRONG          prerequisites: topo (Kahn indegree)
   🔴 coin change arbitrary coins → DP, not 💰   leftover nodes after topo = CYCLE
                                                 🔴 no visited set = infinite loop
```

| Pattern | 🔵 Interview line | 🟢 Use when | 🔴 Trap |
|---|---|---|---|
| Hashing | "One pass, O(n) time, O(n) space." | Unsorted + lookup | JS object keys → strings; use Map/Set |
| Two pointers | "Sorted input suggests two pointers." | Sorted/monotonic | l<r vs l≤r off-by-one |
| Window | "Contiguous + condition — sliding window." | Subarray/substring | Non-contiguous subsequence |
| Prefix | "Range queries O(1); +map counts sum=k." | Static array, many queries | Index offset errors |
| Binary search | "Monotonic predicate — search the answer." | Sorted / feasible(x) | mid overflow: lo+(hi−lo)/2 |
| Stack | "Monotonic stack gives next-greater O(n)." | Nesting, next greater | Values vs indexes |
| Fast/slow | "O(n), O(1) space, dummy head for edges." | List cycle/middle | fast.next null check |
| Heap | "Min-heap size K for K largest, O(n log K)." | K ≪ n | K≈n → just sort |
| Intervals | "Sort by start, sweep merging overlaps." | Booking/scheduling | Inclusive vs exclusive ends |
| Graph | "Adjacency list + BFS, O(V+E)." | Grid/deps/network | BFS on weighted edges → Dijkstra |
| Backtrack | "Pruning; exponential worst, fine for this n." | Small n, constraints | Not undoing state |
| DP | "State, recurrence, base — dp[i] means…" | Ways/min-cost/choices | Greedy without proof |
| Greedy | "Earliest finish; swap argument holds." | Interval scheduling | Unproven local best |
| LRU | "Map + doubly linked list: O(1) all ops." | Bounded cache | Update-existing-key case |

## 🗄️ HASHMAP BUCKETS — Why Average O(1), Worst O(n)

```text
   key ──hash()──► bucket index = hash % buckets
   ┌─────────┬─────────┬─────────┬─────────┬─────────┐
   │ bucket0 │ bucket1 │ bucket2 │ bucket3 │ bucket4 │
   │ "rahim" │   ·     │ "karim"→│ "sadia" │   ·     │
   │         │         │ "jamal" │         │         │  ← collision: chain (list)
   └─────────┴─────────┴─────────┴─────────┴─────────┘     or probe next slot
   LOAD FACTOR = items/buckets > ~0.75 ──► RESIZE: double buckets, rehash all
   🟣 Post office pigeonholes: good hash = letters spread evenly over holes.
   🔴 All keys in ONE bucket (bad hash / attack) = linked list = O(n) per op.
   🔢 Amortised O(1): rare O(n) resize spread over many cheap inserts.
   🟡 Need order/range? → tree map O(log n). Hash = equality only, no sorting.
```

🔵 *"Chaining plus resize at load factor keeps average O(1)."* 🔴 Never claim *guaranteed* O(1).

## 🌳 TREES — Traversals as Walking Routes

```text
              4                    PRE-order  (root,L,R): 4 2 1 3 6 5 7  🟣 announce on entry
             / \                   IN-order   (L,root,R): 1 2 3 4 5 6 7  🟣 BST → SORTED!
            2   6                  POST-order (L,R,root): 1 3 2 5 7 6 4  🟣 children report up
           / \ / \                 LEVEL/BFS  (queue):    4 | 2 6 | 1 3 5 7 🟣 floor by floor
          1  3 5  7
   DFS space O(h) · BFS space O(width) · both O(n) time
   BST rule: left < node < right EVERYWHERE — validate with (min,max) bounds
   🔴 Checking only parent vs children = classic wrong BST validation.
   🔴 Sorted inserts into plain BST → linked list O(n). BALANCED (AVL/Red-Black) = O(log n).
   🟣 B+tree = wide shallow almirah for DISK: few levels, leaves linked → DB index, range scans.
   🏆 HEAP in array: children of i at 2i+1, 2i+2 · peek O(1) · push/pop O(log n) · 🔴 NOT sorted!
   🔤 TRIE: edge=letter, word=path → prefix lookup O(prefix), ignores dictionary size; memory-hungry.
```

🔵 *"DFS post-order: children first, combine at parent."* · *"Balanced tree keeps O(log n); B+tree is the disk version behind DB indexes."*

## 🏛️ OOP — 4 Pillars, One Payment Example

```text
   ENCAPSULATION 🔒        ABSTRACTION 🎭         INHERITANCE 🧬       POLYMORPHISM 🎪
   private balance,        PaymentMethod:         CardPayment IS-A      pay() → card flow
   validated methods       "pay()" — what,        PaymentMethod         pay() → bKash flow
   only. No raw setters.   not how.               (true is-a only)      same call, diff act
   🟣 Locked cash box      🟣 Menu, not kitchen    🟣 Family traits      🟣 One remote, many TVs
```

🟢 **Composition over inheritance:** `OrderService` *has* `PaymentGateway` + `Notifier` (🟣 Lego bricks) beats deep family tree (🟣 fragile grandfather — change him, everyone breaks). Inherit only true is-a; depth ≤2.
🔴 Getter/setter for every field = encapsulation theatre. Definitions with no example = MCQ-only knowledge.
🔵 *"Encapsulation protects invariants; polymorphism removes if-else chains by type."*

## 🔧 SOLID — 5 Tools on the Workbench

```text
   S │ 🔪 CHEF'S KNIFE      Single Responsibility — one reason to change
     │    InvoiceCalculator ≠ PdfRenderer ≠ Mailer. Controller=HTTP only.
     │    🔴 2,000-line "related" service · 🔴 50 one-line classes (cohesion!)
   O │ 🧩 LEGO SOCKET       Open/Closed — extend without editing tested code
     │    New discount = new class behind interface. Checkout untouched.
     │    🔴 Abstracting everything day one (YAGNI)
   L │ 🔁 SPARE PART        Liskov — subtype swaps in, nobody notices
     │    🔴 Square extends Rectangle breaks setWidth/setHeight independence
     │    🔴 Penguin.fly() throws · ReadOnlyRepo.save() throws
   I │ 🍴 SMALL CUTLERY     Interface Segregation — no forced dummy methods
     │    Worker{work,eat,sleep} → Workable + Feedable. Robot takes one.
     │    🔴 IRepository with 30 methods everyone stubs
   D │ 🔌 WALL SOCKET       Dependency Inversion — depend on socket, not appliance
     │    constructor(private pay: PaymentGateway) → Stripe in prod, Fake in test
     │    🔴 `new` hidden inside methods / service locator ≠ DI
   🔢 Hook: "S-O-L-I-D = Knife·Socket·Spare·Cutlery·Plug" — one reason, extend,
      substitute, small interfaces, inject abstractions.
```

🔵 *"One reason to change per class; new variant, new class; subtypes honour the contract; small role interfaces; constructor-inject at boundaries."*

## 🎨 DESIGN PATTERNS — Problem → Tool → Price

| Pattern | 🟣 Metaphor | 🟢 Use when | 🔴 Trap |
|---|---|---|---|
| Strategy | Swap the driver, same car | Runtime algorithm variants (discount/shipping) | Factory+config for one if |
| Observer/Pub-Sub | Noticeboard / radio station | OrderPlaced → email, stock, analytics react | Event spaghetti, invisible flow |
| Factory | Order counter: ask, receive correct type | Creation branching in one place | Factory for every class |
| Singleton | One office key | Pool/config/logger via DI container | 🔴 Global mutable business state; untestable |
| Decorator | Wrap gift, add ribbon, same box | Cache/log/retry wrapper, same interface | ≠ TS decorator syntax |
| Adapter | Travel plug converter | Vendor SDK → your interface | Leaking vendor types through |
| Repository | Librarian fetches books | Complex domain, fakeable in tests | Ceremony over plain CRUD; getAll() |
| Builder/Facade/Proxy | Custom order / front desk / security guard | Complex build / simple front / lazy+auth | Name-dropping without problem |

🔵 *"I pick patterns by problem, not by catalogue."* · *"Container singleton for infrastructure; never global mutable state."*

## 💻 CS FLOOR — OS, Network, Web, Git in Pictures

```text
  PROCESS 🏠 own house/memory      THREAD 🛏️ rooms, shared kitchen (risky shared state)
  CONCURRENCY = juggling many      PARALLELISM = many hands at once (multi-core)
  CPU-bound → workers/threads      IO-bound → async event loop (Node) · PHP-FPM = process/req
  🔴 "Node single-threaded can't scale" → event loop + cluster + LB. Image resize on main
     thread blocks ALL requests → worker/queue.

  RACE 🏁 check-then-act window    DEADLOCK 🔒 A waits B, B waits A, forever
  FIX: atomic UPDATE ... WHERE stock>0 · unique constraint · version column (optimistic)
       consistent lock order · timeouts. 🟣 Push atomicity INTO the database.
  MUTEX = one key · SEMAPHORE = N permits · ATOMIC = indivisible step

  STACK 🥞 call frames, auto-freed  HEAP 🏚️ objects, GC frees UNREACHABLE
  LEAK = reachable garbage (global array grows forever → OOM days later)
  🔴 "GC means no memory bugs." PHP per-request hides leaks; Node long-lived exposes them.

  TCP 📞 registered post: ordered, reliable, retransmit → HTTP, WebSocket, DB
  UDP 📢 shout across field: fast, loss OK, late=useless → voice/video, games, DNS
  HTTP/1.1 one-at-a-time · /2 multiplexed streams · /3 QUIC over UDP, no head-of-line block
  GET/PUT/DELETE idempotent · POST not · 401 who-are-you vs 403 not-allowed · 409 · 429
  🔴 GET with side effects · 200 with error body inside
```

```text
  🌐 URL JOURNEY (90-second story):  parse → DNS (cache layers) → TCP → TLS → HTTP
      → LB → app → cache/DB → response → browser renders HTML/CSS/JS
  TLS 🔐: hello → certificate (identity, CA chain) → ECDHE key agreement → symmetric data
      🔴 HTTPS ≠ trustworthy content; it secures transport + identity only.
  DNS 📖: A/AAAA address · CNAME alias · MX mail · TXT verify · TTL = cache lifetime
      🟡 Lower TTL BEFORE migration, else old address haunts you for hours.
  PORTS 🚪: 443 HTTPS public · 22 SSH · 5432 Postgres · 3306 MySQL · 6379 Redis
      🔴 DB/Redis on internet = crypto-miner within hours. Reverse proxy = front gate.
  REALTIME: polling = asking "yet?" · SSE = radio (server→client) · WebSocket = phone line
      🟢 Order status → SSE · chat/presence → WebSocket · 🔴 WebSocket everything
```

```text
  GIT 🌿  merge = join roads, signpost commit (history kept, shared-safe)
          rebase = replay my commits on new base (linear, hashes rewritten)
          🔴 NEVER rebase shared branch. Rebase MY branch, merge the PR.
          revert = new commit undoing (public, safe) · reset = move pointer (local only)
          cherry-pick = copy one commit · reflog = rescue lost commits 🛟
          Small PRs + CI + review for risk, not style wars. Secret committed → ROTATE now.
```

🔵 *"Concurrency is structure, parallelism is execution."* · *"TCP for correctness, UDP for timeliness."* · *"DNS, TCP, TLS, HTTP, rendering — caches at every layer."* · *"Revert for shared history, reset only for local."*

## 🔢 NUMBER HOOKS — Pocket Card

- 🔢 Halving → log n · nested same-array loops → n² · subsets → 2ⁿ · permutations → n!
- 🔢 n≤20 exponential · n≤10⁴ quadratic maybe · n≥10⁵ need n log n or better
- 🔢 Hash load factor ~0.75 → resize double · heap children 2i+1 / 2i+2
- 🔢 Graph O(V+E) · adjacency list space O(V+E), matrix O(V²) · sort O(n log n), stable keeps order
- 🔢 Ports: 443 · 22 · 5432 · 3306 · 6379 — only 443 faces the street

## 🔴 TRAP WALL — Toolbox Injuries

- 🔴 `includes`/query inside loop = hidden O(n²). Linked-list insert "O(1)" — finding spot is O(n).
- 🔴 Window on subsequence · greedy coin change · BFS on weighted graph · topo with cycle.
- 🔴 BST "always O(log n)" without *balanced*. Heap array called "sorted". Hash "guaranteed O(1)".
- 🔴 Implementing quicksort badly when built-in sort was allowed. State complexity + stability instead.
- 🔴 Square/Rectangle, fat interfaces, `new` inside methods, Singleton business state.
- 🔴 Check-then-act races, unbounded caches, exposed Redis, rebasing main, force-push without lease.
- 🔴 Coding in silence. Coding before example. No edge-case test at the end.

## ⏱️ 60-SECOND RECALL DRILL (cover page, speak aloud, timer on)

```text
  0–10s  METHOD:   restate → example → brute+Big-O → pattern → code → edges aloud
 10–25s  SIGNALS:  seen→hash · sorted→2ptr/binary · contiguous→window · range→prefix
                   nesting/next→stack · topK→heap · ranges→intervals · grid/deps→graph
                   ways/cost→DP · combos→backtrack · local-best→greedy (prove!)
 25–35s  PICTURES: hash buckets+0.75 resize · tree pre/in/post/BFS · heap 2i+1,2i+2
                   LRU map+DLL · Big-O curve + n-size budgets (20 / 10⁴ / 10⁵)
 35–45s  SOLID:    Knife·Socket·Spare·Cutlery·Plug + Square/Rectangle warning
                   patterns: Strategy·Observer·Factory·Decorator·Adapter·Repository
 45–55s  CS:       process/thread · race fix atomic UPDATE · TCP post vs UDP shout
                   URL journey DNS→TCP→TLS→HTTP→render · merge vs rebase rule
 55–60s  CLOSE:    one 🔵 line: "Trade space for time; pattern by signal, not memory."
  ✅ Pass = every signal answered <2s, no silent gaps. Repeat daily until boring.
```
