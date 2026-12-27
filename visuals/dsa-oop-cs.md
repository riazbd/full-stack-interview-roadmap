# DSA, OOP & CS: EXTREME DENSITY Visual 🏠 Toolbox Room

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/dsa-oop-cs.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [system-design](system-design.md) · পরেরটা / Next: [devops-production](devops-production.md) ➡

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** প্রথমে ONE GLANCE আর PATTERN RECOGNITION দেখো: প্রশ্নের signal (ইঙ্গিত) দেখেই কোন tool (হাতিয়ার) লাগবে, এটাই আসল skill।
> প্রতিটা pattern পড়ার সময় মুখে বলো: কখন ব্যবহার করব, complexity (খরচ) কত, ফাঁদ কোথায়। কোড মুখস্থ করো না, template-এর আকৃতিটা মনে রাখো।
> OOP/SOLID/OS/network অংশে প্রতিটা ধারণার পাশে নিজের কাজের একটা উদাহরণ বসাও, উদাহরণ ছাড়া interviewer নম্বর দেয় না।
> 🔵 লাইনগুলো জোরে জোরে বলো, নিচে বাংলায় মানে দেওয়া আছে। শেষের checklist-এ টিক দাও শুধু যখন না দেখে বলতে পারো।

**সূচি / Contents:** [👁️ ONE GLANCE: The Toolbox Wall](#️-one-glance-the-toolbox-wall) · [🎤 THE CODING METHOD: Every Problem, Same Six Beats](#-the-coding-method-every-problem-same-six-beats) · [📈 BIG-O MEGA-TABLE: Growth, n-Budgets, and What Survives](#-big-o-mega-table-growth-n-budgets-and-what-survives) · [🗄️ DATA-STRUCTURE OPERATIONS MEGA-TABLE: The Whole Shelf, One Table](#️-data-structure-operations-mega-table-the-whole-shelf-one-table) · [🧭 PATTERN RECOGNITION: Signal → Tool (large decision tree)](#-pattern-recognition-signal--tool-large-decision-tree) · [🧰 PATTERN MEGA-MATRIX: Signal × Template × Complexity × Examples × Trap](#-pattern-mega-matrix-signal--template--complexity--examples--trap) · [🔀 SORTING GRID: Every Sort, One Table (MCQ + interview)](#-sorting-grid-every-sort-one-table-mcq--interview) · [🕸️ GRAPH ALGORITHMS GRID: Pick by Edge Weight + Question](#️-graph-algorithms-grid-pick-by-edge-weight--question) · [🔬 INTERNALS: Hash, Trees, Heap, Trie (why the Big-O is true)](#-internals-hash-trees-heap-trie-why-the-big-o-is-true) · [🏛️ OOP: 4 Pillars, One Payment Example (never recite without example)](#️-oop-4-pillars-one-payment-example-never-recite-without-example) · [🔧 SOLID GRID: 5 Tools: Rule × Violation × Fix × Example](#-solid-grid-5-tools-rule--violation--fix--example) · [🎨 DESIGN PATTERNS GRID: Problem → Pattern → Price (name all three or don't name it)](#-design-patterns-grid-problem--pattern--price-name-all-three-or-dont-name-it) · [💻 OS FLOOR: Process/Thread, Race/Deadlock, Stack/Heap](#-os-floor-processthread-racedeadlock-stackheap) · [🌐 NETWORKING NUMBERS: Ports, TCP/UDP, HTTP, TLS, DNS, Realtime](#-networking-numbers-ports-tcpudp-http-tls-dns-realtime) · [🌿 GIT GRID: Merge/Rebase, Undo Safely, PR Practice](#-git-grid-mergerebase-undo-safely-pr-practice) · [🧪 WORKED MICRO-TRACES: Signature Problems, Traced by Hand (method, not memory)](#-worked-micro-traces-signature-problems-traced-by-hand-method-not-memory) · [🧮 RECURSION + SEARCH GRID: Master Theorem in Pictures](#-recursion--search-grid-master-theorem-in-pictures) · [🛠️ LANGUAGE-METHOD COMPLEXITY: JS/PHP Daily Weapons (hidden O(n) map)](#️-language-method-complexity-jsphp-daily-weapons-hidden-on-map) · [🧬 OOP RELATIONSHIPS + CLASS VOCABULARY GRID](#-oop-relationships--class-vocabulary-grid) · [⚙️ OS NUMBERS + SCHEDULING POCKET (order-of-magnitude)](#️-os-numbers--scheduling-pocket-order-of-magnitude) · [🌳 TRAVERSAL + STRUCTURE DECISION MAP (second large mermaid)](#-traversal--structure-decision-map-second-large-mermaid) · [📚 PROBLEM BANK BY PATTERN: Drill List (method transfer, not memorisation)](#-problem-bank-by-pattern-drill-list-method-transfer-not-memorisation) · [🔢 CS NUMBERS ANNEX: Sizes, Limits, Packet Facts](#-cs-numbers-annex-sizes-limits-packet-facts) · [🧭 COMPLEXITY OF EVERYDAY PRODUCTION OPERATIONS (Big-O in work clothes)](#-complexity-of-everyday-production-operations-big-o-in-work-clothes) · [🔴 TRAP WALL: Toolbox Injuries](#-trap-wall-toolbox-injuries) · [🔵 INTERVIEW LINES: Pocket Set (one breath each)](#-interview-lines-pocket-set-one-breath-each) · [✅ COVERAGE CHECKLIST: All 48 Qs Encoded (tick only when doable aloud / whiteboard)](#-coverage-checklist-all-48-qs-encoded-tick-only-when-doable-aloud--whiteboard) · [⏱️ 60-SECOND RECALL DRILL (cover page, timer, speak aloud)](#️-60-second-recall-drill-cover-page-timer-speak-aloud)


> Source encoded in full: [`topics/dsa-oop-cs.md`](../topics/dsa-oop-cs.md): **48 Qs**, every one mapped in the Coverage Checklist at the end.
> Legend: 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful/cost | 🔵 say aloud | 🔢 number hook | 🏠 room | 👁️ one glance
> **Mantra: Restate → Example → Brute force + Big-O → Pattern by SIGNAL → Code → Edge cases aloud.**
> 🔴 Silence kills more than wrong code. Narrate the toolbox search, not just the result.

## 👁️ ONE GLANCE: The Toolbox Wall

> 🇧🇩 সহজ বাংলায়: পুরো toolbox এক দেয়ালে: কোন সমস্যায় কোন হাতিয়ার, এক নজরে।

```text
                         🏠 TOOLBOX ROOM = DSA + OOP + CS
  ┌──────────────────────────────────────────────────────────────────────────────┐
  │ TOP SHELF: 14 PATTERNS + LRU (grab by SIGNAL, never by memorised answer)    │
  │  🗂️ hash · 👉👈 two-ptr · 🪟 window · ➕ prefix · ✂️ binary · 🥞 stack        │
  │  🐢🐇 fast/slow · 🌳 tree BFS/DFS · 🏆 heap top-K · 📅 intervals             │
  │  🕸️ graph/topo/union-find · ↩️ backtrack · 🧱 DP · 💰 greedy · 🗄️ LRU        │
  │ MIDDLE: INTERNALS: hash buckets+resize · balanced/B+ tree · heap array      │
  │          2i+1/2i+2 · trie=prefix path · adjacency list · stable sort         │
  │ WORKBENCH: OOP 4 pillars · composition>inheritance · SOLID S·O·L·I·D ·      │
  │          Strategy Observer Factory Singleton Decorator Adapter Repository DI │
  │ FLOOR: CS: process/thread · race/deadlock · stack/heap/GC · TCP/UDP ·       │
  │          HTTP 1.1/2/3 · TLS · DNS→URL journey · WS/SSE/poll · Git            │
  └──────────────────────────────────────────────────────────────────────────────┘
  GOLDEN TRADE: spend SPACE to buy TIME.  Hash map O(n) space → O(1) lookup.
  GOLDEN QUESTION: "What is n?": n decides which Big-O survives (see budget table).
```

| 🔢 Pocket numbers | Value | 🔢 Pocket numbers | Value |
|---|---|---|---|
| log₂(10⁶) | ≈ 20 halvings | log₂(10⁹) | ≈ 30 |
| 2¹⁰ / 2²⁰ / 2³⁰ | 1K / 1M / 1B | 10! | 3.6M permutations |
| Hash load factor resize | > 0.75, double buckets | Heap children of i | 2i+1, 2i+2 |
| Ports HTTP/HTTPS/SSH | 80 / 443 / 22 | Postgres/MySQL/Redis | 5432 / 3306 / 6379 |
| TCP handshake | 3-way (SYN, SYN-ACK, ACK) | TLS | 1–2 RTT, then symmetric |

🔵 *"Brute force is O(n²) time, O(1) space; with a hash map I get O(n) time for O(n) space."*

## 🎤 THE CODING METHOD: Every Problem, Same Six Beats

> 🇧🇩 সহজ বাংলায়: প্রতিটা coding প্রশ্নে একই ৬ ধাপ: বোঝো, উদাহরণ, সহজ সমাধান, তারপর ভালো সমাধান, কোড, test।

| Beat | Do / say | 🔴 Trap |
|---|---|---|
| 1 Restate | Problem in your words; clarify input size, duplicates, sorted?, constraints | Coding the problem you *wish* was asked |
| 2 Example | Tiny example by hand + one edge (empty, single, all-same) | Example only from statement |
| 3 Brute force | State it + Big-O aloud, even if you won't code it | Silence while thinking (looks stuck) |
| 4 Pattern | Name signal → tool → new Big-O; justify | Jumping to code, pattern unnamed |
| 5 Code | Clean names, helper if needed, narrate invariants | Clever one-liners nobody can follow |
| 6 Test aloud | Trace example + edges through code; fix visibly | "Done" with zero tests |

## 📈 BIG-O MEGA-TABLE: Growth, n-Budgets, and What Survives

> 🇧🇩 সহজ বাংলায়: Big-O মানে data বাড়লে খরচ কত বাড়ে। n দেখেই বুঝতে হবে কোন complexity চলবে।

### The growth ladder (feel it: n = 10⁶ rows in production)

| Big-O | Name 🟣 | Ops at n=10³ | Ops at n=10⁶ | 🟢 Typical source | সহজটা O(n²), hash map নিলে O(n) সময়, বদলে O(n) জায়গা। |
|---|---|---|---|---|
| O(1) | flat: fridge label | 1 | 1 | Hash lookup, array index, heap peek |
| O(log n) | halving: dictionary | 10 | 20 | Binary search, balanced tree, heap push/pop |
| O(n) | walk the street once | 10³ | 10⁶ | One pass, hash build, BFS/DFS O(V+E) |
| O(n log n) | sort-like | 10⁴ | 2×10⁷ | Built-in sort, intervals, merge/quick/heap sort |
| O(n²) | everyone meets everyone | 10⁶ | 10¹² 💀 | Nested loops, `includes` inside loop, N+1 queries |
| O(2ⁿ) | every subset | 10³⁰⁰ 💀 |: | Backtracking subsets, naive recursion |
| O(n!) | every ordering | 💀 at n=13 |: | Permutations brute force |

```text
 ops │                                          ╱ O(2^n) subsets
     │                                       ╱
     │                          ___ O(n²) nested / N+1
     │                    ____╱
     │              __-- O(n log n) sort
     │          _-- O(n) one pass
     │       _- O(log n) halving        ───── O(1) hash/index
     └──────────────────────────────────────────────────► n
 RULES: drop constants O(2n)=O(n) · drop lower terms O(n²+n)=O(n²)
        ALWAYS state time AND space · avg vs worst when they differ
        (hash map avg O(1)/worst O(n) · quicksort avg n log n/worst n²)
```

### n-budget table: read constraints, pick complexity BEFORE coding 🔢

| n ≤ | Budget that passes (~10⁸ ops ≈ 1–2s rule of thumb) | Reach for |
|---|---|---|
| 10–12 | O(n!) permutations | Backtracking all orderings |
| 20 | O(2ⁿ) subsets (2²⁰≈10⁶) | Backtracking, bitmask DP |
| 100 | O(n³) | Floyd-Warshall, 3-loop DP |
| 1,000 | O(n²) = 10⁶ | DP table, nested loops OK |
| 10⁴ | O(n²)=10⁸ borderline 🟡 | Optimise or prune |
| 10⁵–10⁶ | **O(n log n) or O(n)** | Sort, hash, two-ptr, window, heap |
| 10⁷+ | O(n) / O(log n), low constant | Streaming, binary search, prefix |
| 10¹⁸ (value, not count) | O(log answer) | **Binary search on answer** |

### Hidden-cost traps: where O(n) secretly becomes O(n²) 🔴

| Innocent-looking code | Real cost | Fix |
|---|---|---|
| `arr.includes(x)` / `indexOf` in loop | O(n) each → O(n²) | Set/Map lookup O(1) |
| `str += char` in loop (some langs) / array `shift()` | O(n) copy each | Builder / index pointer / deque |
| Query per row (N+1) in report | O(n) queries | JOIN / eager load = O(1) queries |
| `splice`/`unshift` middle of array | O(n) shift | Swap-with-last, linked structure |
| Recursion without memo (fib) | O(2ⁿ) | Memoise → O(n) DP |
| Sorting inside loop / re-sorting per query | O(n² log n) | Sort once, prefix sums, heap |
| Substring/slice copying in recursion | O(n) per level | Pass indexes, not copies |

🔵 *"n is 10⁵, so O(n²) dies; I need O(n log n) or better: hashing gives O(n)."*

## 🗄️ DATA-STRUCTURE OPERATIONS MEGA-TABLE: The Whole Shelf, One Table

> 🇧🇩 সহজ বাংলায়: সব structure এক টেবিলে: খোঁজা, ঢোকানো, মোছা কোনটায় কত খরচ।

| Structure 🟣 | Access | Search | Insert | Delete | Space | 🟢 Grab when / 🔴 avoid |
|---|---|---|---|---|---|---|
| Array (static) 📏 shelf | **O(1)** index | O(n) | O(n) middle | O(n) middle | O(n) | Index/order · 🔴 frequent middle insert |
| Dynamic array (JS/PHP array, vector) | O(1) | O(n) | O(1) amortised end | O(n) middle | O(n) | **Default** · resize doubles, amortised |
| Linked list 🔗 chain | O(n) | O(n) | **O(1) at known node** | O(1) at known node | O(n)+ptrs | Given nodes, LRU · 🔴 "insert O(1)" overall: finding spot is O(n) |
| Stack 🥞 plates | O(1) top | O(n) | O(1) push | O(1) pop | O(n) | Nesting, undo, DFS, monotonic |
| Queue / deque 🎫 line | O(1) ends | O(n) | O(1) | O(1) | O(n) | BFS, order-of-arrival, sliding max |
| **Hash map/set** 🗂️ labelled boxes |: | **O(1) avg**, O(n) worst | O(1) avg | O(1) avg | O(n) | **Seen/count/pair** · 🔴 order/range queries |
| Balanced BST 🌳 (AVL/Red-Black) | O(log n) | O(log n) | O(log n) | O(log n) | O(n) | Ordered map, range, predecessor |
| B+tree 🗃️ wide shallow tree | O(log n), few disk reads | O(log n) | O(log n) | O(log n) | O(n) | **DB indexes**; leaves linked → range scans |
| Heap 🏆 podium | O(1) peek min/max | O(n) arbitrary | O(log n) push | O(log n) pop | O(n) | Top-K, priority, Dijkstra · 🔴 array is NOT sorted |
| Trie 🌲 letter tree | O(L) prefix | O(L) | O(L) | O(L) | O(total chars) 🟡 | Autocomplete · 🔴 memory; hash set if just contains |
| Graph: adjacency list 🕸️ |: | BFS/DFS O(V+E) | O(1) edge | O(degree) | **O(V+E)** | Sparse graphs ⭐ default |
| Graph: adjacency matrix | O(1) edge check | O(V²) scan | O(1) | O(1) | O(V²) | Dense / tiny V only |
| Union-Find 🤝 groups |: | ~O(1) amortised find | ~O(1) union |: | O(n) | Dynamic connectivity, Kruskal, islands-alt |
| Fenwick / segment tree (awareness) | O(log n) range |: | O(log n) update |: | O(n) | Range sum WITH updates (prefix sum can't) |
| Skip list / sorted set (Redis ZSET) | O(log n) rank | O(log n) | O(log n) | O(log n) | O(n) | Leaderboards, rate-limit windows |

Base trade-off line: *"Index/order → array. Lookup by key → map/set. Ends insert/delete → deque. Default array + hash map; linked list mainly when the problem hands me nodes."*

## 🧭 PATTERN RECOGNITION: Signal → Tool (large decision tree)

> 🇧🇩 সহজ বাংলায়: প্রশ্নের signal দেখে pattern চেনা: sorted হলে two pointers, contiguous হলে sliding window, এমন করে।

```mermaid
flowchart TD
    P["🎤 Problem: restate + example + brute force Big-O"] --> S{"🔎 Loudest signal?"}
    S -->|"pair / duplicate / count /<br/>anagram / seen before"| H["🗂️ 1 HASHING<br/>map/set one pass O(n)"]
    S -->|"sorted + pair / palindrome /<br/>reverse / dedupe in place"| T["👉👈 2 TWO POINTERS<br/>ends inward O(n)"]
    S -->|"longest/shortest CONTIGUOUS<br/>subarray/substring + condition"| W["🪟 3 SLIDING WINDOW<br/>expand/shrink O(n)"]
    S -->|"range sums many queries /<br/>subarray sum = k, negatives"| PS["➕ 4 PREFIX SUM<br/>+ hash map, seed 0:1"]
    S -->|"sorted / rotated / first-last /<br/>min feasible capacity-speed"| BS["✂️ 5 BINARY SEARCH<br/>on index or ANSWER O(log n)"]
    S -->|"parentheses / nesting /<br/>next greater / daily temps"| ST["🥞 6 STACK<br/>monotonic, indexes O(n)"]
    S -->|"linked list cycle / middle /<br/>nth from end / merge lists"| LL["🐢🐇 7 FAST-SLOW<br/>+ dummy head, reversal"]
    S -->|"tree depth/path/validate /<br/>level order"| TR["🌳 8 TREE DFS/BFS<br/>post-order combine O(n)"]
    S -->|"K largest/smallest/closest /<br/>merge K lists / median stream"| HP["🏆 9 HEAP TOP-K<br/>size-K heap O(n log K)"]
    S -->|"meetings / bookings /<br/>merge overlaps / rooms"| IN["📅 10 INTERVALS<br/>sort + sweep O(n log n)"]
    S -->|"islands / shortest steps /<br/>prerequisites / connectivity"| GR["🕸️ 11 GRAPH<br/>BFS/DFS/topo/union-find O(V+E)"]
    S -->|"all combos/permutations/<br/>subsets, n small, constraints"| BT["↩️ 12 BACKTRACKING<br/>choose-recurse-unchoose, prune"]
    S -->|"ways / min cost / choices<br/>over time, overlapping subproblems"| DP["🧱 13 DP<br/>state→recurrence→base"]
    S -->|"max count, sort + one pass,<br/>local choice provably safe"| GD["💰 14 GREEDY<br/>earliest-end; justify exchange"]
    S -->|"cache capacity + evict<br/>least-recently-used, O(1)"| LRU["🗄️ LRU<br/>map + doubly linked list"]
```

## 🧰 PATTERN MEGA-MATRIX: Signal × Template × Complexity × Examples × Trap

> 🇧🇩 সহজ বাংলায়: প্রতিটা pattern-এর signal, template, complexity, উদাহরণ আর ফাঁদ একসাথে।

| # Pattern | 🔊 Signal words | Template skeleton | Time / Space | Example problems | 🔴 Trap / when NOT |
|---|---|---|---|---|---|
| 1 Hashing | pair, duplicate, frequency, anagram, grouping | `need=t-x; if map.has(need)…; map.set(x,i)` | O(n)/O(n) | Two Sum, valid anagram, group anagrams, top frequent (with heap/bucket) | JS object keys→strings: use Map/Set · order/range → tree |
| 2 Two pointers | sorted pair, palindrome, container, dedupe | `l=0,r=n-1; sum<target?l++:r--` | O(n) / O(1) (+sort n log n) | Two Sum II, 3Sum, container most water, move zeroes | Move ONE pointer per step · l<r vs l<=r · unsorted pair → hashing simpler |
| 3 Sliding window | longest/shortest contiguous + condition | expand r; while invalid shrink l; track best | O(n)/O(k) | Longest substring no-repeat, min window, max avg subarray (fixed) | **Negatives break sum-window** → prefix+hash · subsequence ≠ substring |
| 4 Prefix sum | range query, subarray sum k | `pre[i+1]=pre[i]+a[i]; range=pre[r+1]-pre[l]`; map seed `{0:1}` | O(n) build, O(1) query | Range sum query, subarray sum=k, product except self (prefix×suffix) | Index offsets · forget seed · updates → Fenwick |
| 5 Binary search | sorted, rotated, boundary, min-feasible | `lo,hi,mid=lo+(hi-lo)/2; feasible(mid)?hi=mid:lo=mid+1` | O(log n)/O(1) | Search rotated, first/last position, ship packages in D days, Koko bananas | Infinite loop: lo=mid no progress · mid overflow fixed-int · needs monotonic |
| 6 Stack/monotonic | valid brackets, next greater, temps, rectangle | push index; while cur>stack.top pop+record distance | O(n)/O(n) | Valid parentheses, daily temperatures, largest rectangle, min stack | Store **indexes** not values · leftovers answer 0/none |
| 7 Linked list | cycle, middle, palindrome list, merge | slow×1 fast×2; dummy head; prev/curr/next flip | O(n)/O(1) | Cycle detect, reverse list, merge sorted, remove nth from end | Lose `next` in reversal · null-check `fast.next` |
| 8 Trees BFS/DFS | depth, path sum, level, validate BST, LCA | DFS post-order combine; BFS queue levels; BST bounds (min,max) | O(n) / O(h) DFS, O(width) BFS | Max depth, level order, validate BST, diameter, invert tree | BST check children-only = WRONG · skewed recursion depth n |
| 9 Heap top-K | K largest/smallest/closest, merge K, median | K largest→**min-heap size K**, pop when >K | O(n log K)/O(K) | Kth largest, top K frequent, merge K lists, median stream (2 heaps) | Opposite-heap confusion · K≈n just sort · JS/PHP no built-in heap: say priority queue |
| 10 Intervals | merge, insert, meeting rooms, max non-overlap | sort by start; if next.start≤cur.end extend end=max | O(n log n)/O(n) | Merge intervals, meeting rooms II (heap of ends), non-overlapping (greedy end) | Inclusive/exclusive ends: checkout day = checkin OK? · forget sort |
| 11 Graphs | islands, shortest steps, prerequisites, connected | adjacency list + visited; BFS queue / DFS stack / Kahn indegree | O(V+E)/O(V) | Number islands, course schedule (topo), rotting oranges (multi-source BFS), clone graph | No visited = infinite loop · BFS on weighted = wrong (Dijkstra) · topo+cycle impossible |
| 12 Backtracking | all subsets/perms/combos, N-Queens, word search | choose→recurse→**un-choose**; prune; sort+skip dupes | O(2ⁿ)/O(n!) exp, state it | Subsets, permutations, combination sum, generate parentheses | Forget undo state · n large → DP/greedy |
| 13 DP | ways, min/max cost, coin, subsequence match | **state in words**→recurrence→base→order→answer | O(n)/O(n²) typical | Climbing stairs, coin change, house robber, LCS/edit distance 2D, knapsack | Code table before defining dp[i] · loop order: combos vs permutations |
| 14 Greedy | max number of…, sort+pass, jump, gas | sort by **earliest end**; take if compatible; exchange argument | O(n log n)/O(1) | Activity selection, jump game, gas station, partition labels | Earliest-start/shortest = WRONG · coin change arbitrary coins: greedy fails→DP · justify or don't |
| + LRU cache | capacity, evict LRU, get/put O(1) | Map key→node + doubly linked list; get→move front; put→front, evict tail | O(1)/O(cap) | LRU cache, LFU (stretch), TTL follow-up | Array LRU O(n) · update-existing-key case · JS Map insertion-order shortcut: delete+set refresh, evict first key |

### Tiny templates worth burning in (say them while writing)

```js
// 1 HASHING: Two Sum            // 3 WINDOW: longest no-repeat
const seen = new Map();           let l=0, best=0; const last=new Map();
for (i..n){ need=t-a[i];          for (r..n){ if(last.get(s[r])>=l) l=last.get(s[r])+1;
  if(seen.has(need)) return …;      last.set(s[r],r); best=max(best,r-l+1); }
  seen.set(a[i],i); }
// 4 PREFIX+hash: subarray sum k // 5 BINARY SEARCH ON ANSWER
map={0:1}; pre=0; ans=0;          lo=min, hi=max; while(lo<hi){ mid=lo+((hi-lo)>>1);
for(x){ pre+=x; ans+=map[pre-k]||0;  feasible(mid)? hi=mid : lo=mid+1; } return lo;
        map[pre]=(map[pre]||0)+1; }
// 6 MONOTONIC STACK: next greater  // 13 DP: coin change
st=[]; for(i..n){ while(st && a[i]>a[st.top]) ans[st.pop()]=i-idx; st.push(i); }
dp=[0,∞,…,∞]; for(x=1..amt) for(c of coins) if(x>=c) dp[x]=min(dp[x],dp[x-c]+1);
```

🟣 Picture bank: hash = labelled fridge boxes · two pointers = two fingers closing a book · window = train window sliding past houses, houses enter/leave · prefix = odometer readings, trip = difference · binary search = tearing phone book in half · monotonic stack = queue of people waiting for someone taller · fast/slow = tortoise & hare on a track, meet = loop · heap = podium, only winner guaranteed visible · intervals = calendar bars, sort then sweep · graph BFS = ripple in pond, DFS = maze wall-following · backtracking = exploring cave branches, chalk-mark and retreat · DP = staircase, dp[i] written on each step · greedy = always take earliest-finishing meeting.

## 🔀 SORTING GRID: Every Sort, One Table (MCQ + interview)

> 🇧🇩 সহজ বাংলায়: সব sort এক টেবিলে: কোনটা কখন, খরচ কত, stable কিনা।

| Sort | Best | Average | Worst | Space | Stable? | In-place? | 🟢 Use / note |
|---|---|---|---|---|---|---|---|
| Bubble | O(n) sorted | O(n²) | O(n²) | O(1) | ✅ | ✅ | Teaching only |
| Insertion | O(n) nearly sorted | O(n²) | O(n²) | O(1) | ✅ | ✅ | Small/nearly-sorted; inside Timsort |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | ❌ | ✅ | Fewest swaps; still O(n²) compares |
| **Merge** | O(n log n) | O(n log n) | **O(n log n)** | O(n) | ✅ | ❌ | Guaranteed; linked lists; external sort |
| **Quick** | O(n log n) | O(n log n) | O(n²) bad pivot | O(log n) stack | ❌ | ✅ | Fastest in practice; random/median pivot |
| **Heap** | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ | ✅ | Guaranteed + in-place; worse cache behaviour |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) | ✅ | ❌ | Bounded small ints (ages, scores 0–100) |
| Radix | O(d(n+k)) | O(d(n+k)) | O(d(n+k)) | O(n+k) | ✅ | ❌ | Fixed-width ints/strings, d digits |
| Bucket | O(n) uniform | O(n) | O(n²) skewed | O(n) | ✅* | ❌ | Uniform floats in [0,1) |
| Timsort (JS/Python/Java objects) | O(n) | O(n log n) | O(n log n) | O(n) | ✅ | ❌ | **Built-in sort: use it**, state complexity+stability (JS Array.sort stable, modern spec) |

```text
 STABLE = equal items keep original order → sort by date THEN amount works
          (stable sort twice, minor key first) or one comparator.
 🔴 Implementing quicksort badly under pressure when built-in was allowed.
 🔵 "Adjacency list for sparse graphs; built-in stable sort O(n log n)."
 Comparison-sort floor: Ω(n log n): counting/radix beat it only by NOT comparing.
```

## 🕸️ GRAPH ALGORITHMS GRID: Pick by Edge Weight + Question

> 🇧🇩 সহজ বাংলায়: Graph মানে বিন্দু আর রেখার জাল। Edge-এর ওজন আছে কিনা দেখে algorithm বেছে নাও।

| Question | Algorithm | Complexity | Key detail |
|---|---|---|---|
| Shortest path, unweighted | **BFS** queue | O(V+E) | First visit = shortest; multi-source BFS (rotting oranges) |
| Explore component / cycle / islands | DFS/BFS flood fill | O(V+E) | Grid = graph, 4 neighbours; visited set mandatory |
| Shortest path, weighted ≥0 | **Dijkstra** + min-heap | O((V+E) log V) | Relax edges; 🔴 negative edges break it |
| Shortest path, negative edges | Bellman-Ford (awareness) | O(VE) | Detects negative cycle |
| All-pairs shortest | Floyd-Warshall (awareness) | O(V³) | n≤~400; DP over intermediate node |
| Dependency order (DAG) | **Topological**: Kahn indegree queue / DFS post-order | O(V+E) | Leftover nodes = **cycle exists** (course schedule) |
| Dynamic connectivity / grouping | **Union-Find** path compression + rank | ~O(α(n)) ≈ O(1) | Same-group check; Kruskal MST |
| Minimum spanning tree | Kruskal (sort edges+UF) / Prim (heap) | O(E log E) | Connect all, min total, no cycles |
| Bipartite check | BFS 2-colouring | O(V+E) | Neighbour same colour = not bipartite |

Tree traversals as walking routes 🌳: **pre-order** root→L→R (copy/serialise) · **in-order** L→root→R (**BST = sorted!**) · **post-order** L→R→root (delete, height, combine children) · **level-order** BFS queue (per-level answers). Validate BST with **(min,max) bounds passed down**, never parent-only. Height/depth/path → DFS return-up; shortest/level → BFS.

## 🔬 INTERNALS: Hash, Trees, Heap, Trie (why the Big-O is true)

> 🇧🇩 সহজ বাংলায়: ভেতরে কীভাবে কাজ করে: hash map, tree, heap, trie কেন দ্রুত, তার কারণ।

### Hash map anatomy
```text
 key ──hash()──► bucket index ──► [k1|v1]→[k2|v2]  CHAINING (list per bucket)
                              └─► probe next slots  OPEN ADDRESSING
 load factor = items/buckets ──► >0.75 RESIZE: double buckets, rehash all
 avg O(1) · worst O(n) (all collide) · amortised O(1) (rare O(n) resize spread out)
 equal keys MUST hash equal · good hash spreads evenly · memory overhead real
 🔴 "Guaranteed O(1)" · security: hash-flooding DoS → randomised hash seed
 🔵 "Chaining plus resize at load factor keeps average O(1)."
 Real world: DB hash index = equality only, no range/order. Redis dict same idea.
```

### BST → balanced → B+tree (DSA meets database)
```text
 BST: left < node < right · in-order = sorted · search ~halves IF balanced
   sorted inserts 1,2,3,4,5… ─► degenerates to LINKED LIST O(n) 💀
 Balanced (AVL / Red-Black): self-rotating, guaranteed O(log n): ordered maps
 B-tree/B+tree: WIDE + SHALLOW (100s keys/node = one disk page), leaves LINKED
   ─► Postgres index default · few levels = few disk reads · range scan walks leaves
   composite index: leftmost-prefix rule decides usable columns
 🔴 "BST is O(log n)" without the word BALANCED.
 🔵 "Balanced tree keeps O(log n); B+tree is the disk version behind DB indexes."
```

### Heap anatomy + Trie anatomy
```text
 HEAP = complete binary tree IN AN ARRAY:  children(i)=2i+1, 2i+2 · parent=(i-1)/2
   insert: append end + bubble UP · pop root: last→root + bubble DOWN · build O(n)
   PARTIAL order only: root = min/max guaranteed; search arbitrary = O(n); NOT sorted
 TRIE = edge per character, word = path, isEnd flag (+cached top suggestions/node)
   prefix search O(prefix length), INDEPENDENT of dictionary size → autocomplete
   🟡 memory heavy → radix/compressed trie awareness · contains-only → hash set wins
 🔵 "Array-backed complete tree, O(log n) push/pop, O(1) peek." /
    "Trie makes prefix lookup depend on prefix length, not data size."
```

## 🏛️ OOP: 4 Pillars, One Payment Example (never recite without example)

> 🇧🇩 সহজ বাংলায়: OOP-এর ৪ খুঁটি একটা payment উদাহরণে। উদাহরণ ছাড়া মুখস্থ সংজ্ঞা বলবে না।

| Pillar 🟣 | Means | Payment example | 🟢 Helps / 🔴 hurts |
|---|---|---|---|
| **Encapsulation** 🔒 locked box | Hide internals, expose safe methods, protect invariants | `balance` private; `pay()` validates; Order.`cancel()` checks rules vs scattered `order.status=…` | 🔴 Getter/setter for every field defeats it |
| **Abstraction** 🎭 menu, not kitchen | Show WHAT, hide HOW | `PaymentMethod.pay()` interface; caller ignores gateway detail | 🔴 Abstraction with one implementation, speculatively |
| **Inheritance** 👨‍👦 is-a | Reuse via parent type | `CardPayment`, `BkashPayment` extend/implement payment | 🔴 Deep hierarchy, fragile base class, diamond |
| **Polymorphism** 🦎 same call, diff behaviour | Override (runtime) / overload (compile-time) | `method.pay()` dispatches per type, **kills if-else by type** | 🔴 Subtype breaking parent contract (LSP) |

**Composition > inheritance:** has-a beats is-a. `OrderService` **has** `PaymentGateway` + `Notifier`; behaviour built from parts, swapped freely. Inherit only true is-a with substitutable behaviour, shallow (≤2 levels); framework extension points (Controller/Model) excepted. 🔴 `PremiumUser extends User extends Person` mess; inheritance for code reuse alone.
Plain data/DTOs + pure functions are fine: not everything needs a class.
🔵 *"Encapsulation protects invariants; polymorphism removes if-else chains by type."* / *"Compose behaviour from small parts; inherit only for true is-a."*

## 🔧 SOLID GRID: 5 Tools: Rule × Violation × Fix × Example

> 🇧🇩 সহজ বাংলায়: SOLID-এর ৫ নিয়ম: নিয়ম, ভাঙলে কী হয়, ঠিক করা কীভাবে, উদাহরণসহ।

| | Rule | 💥 Violation (recognise it) | ✅ Fix + own example | 🔵 Line |
|---|---|---|---|---|
| **S** Single Responsibility | One **reason to change** per class/module | God class: UserService = auth+email+PDF+billing; 2,000-line service "all related" | `InvoiceCalculator` / `InvoicePdfRenderer` / `InvoiceMailer`; controller=HTTP, service=rules, repository=data. Tax change touches calculator only | "One reason to change; controllers stay thin." 🟡 ≠ one method; 50 one-line classes also wrong |
| **O** Open/Closed | Open extension, closed modification | if-else chain edited for every new discount/payment | `interface Discount{apply(t)}` + `EidDiscount` new class; checkout untouched | "New variant, new class behind interface: core stays closed." 🔴 Abstracting day-one single case = YAGNI |
| **L** Liskov Substitution | Subtype usable wherever parent expected, no surprises | **Square extends Rectangle** (setWidth breaks height); `ReadOnlyRepo extends Repo` throws on save; Penguin.fly() throws | Separate shapes / immutable; split interfaces (FlyingBird) | "Subtypes honour the parent contract; Square/Rectangle is the warning." Test: substitute blindly? |
| **I** Interface Segregation | Many small interfaces > one fat | `Worker{work,eat,sleep}` forces Robot dummy eat/sleep; `IRepository` 30 stub methods | `Workable`/`Feedable`; Notifier split Email/Sms/Push senders | "Small role interfaces; no forced dummy methods." |
| **D** Dependency Inversion + Injection | Depend on abstractions; pass deps IN (constructor), don't `new` inside | `new StripeGateway()` buried in Checkout; service-locator disguised as DI | `constructor(private pay: PaymentGateway)`; test injects `FakeGateway`; Laravel/Nest container wires | "Constructor-inject interfaces at boundaries; fakes in tests." 🟡 Not every DTO needs interface |

```ts
// O + Strategy + D in six lines: the senior code snippet
interface Discount { apply(total: number): number }
class EidDiscount implements Discount { apply(t: number) { return t * 0.9 } }
class Checkout { constructor(private pay: PaymentGateway, private d: Discount) {} }
new Checkout(new StripeGateway(), new EidDiscount());   // prod
new Checkout(new FakeGateway(),  new NoDiscount());     // test, zero network
```

## 🎨 DESIGN PATTERNS GRID: Problem → Pattern → Price (name all three or don't name it)

> 🇧🇩 সহজ বাংলায়: Pattern-এর নাম বললে সমস্যা আর দামও বলতে হবে, নাহলে নাম বলো না।

| Pattern | Problem it solves | Mechanism / example | 🟡 Price / 🔴 trap |
|---|---|---|---|
| **Strategy** | Interchangeable algorithms, runtime choice | Interface + classes; discount/pricing/shipping/comparator; JS: function = strategy | 1 variant → plain function; strategy+factory+config for one if = overkill |
| **Observer / Pub-Sub** | Many react to one event, core stays ignorant | `OrderPlaced` → email/stock/analytics listeners; Laravel events, Node EventEmitter; broker topic = pub/sub decoupled | Event spaghetti, invisible flow → document events; 🔴 core txn steps needing atomicity |
| **Factory** (+Abstract Factory: families) | Creation branching/config in one place | `PaymentFactory.create(method)`; DI container is a factory | Factory-for-every-class; trivial `new User()` needs none |
| **Singleton** + critique | Truly one instance: config, pool, logger | Container singleton scope ⭐; Node module cache ≈ singleton | **Hidden global state: untestable, order-dependent, concurrency bugs.** `CurrentUser` singleton in web server = users leak across requests 💀 |
| **Decorator** | Add behaviour by wrapping, same interface | `CachedRepo implements Repo` wraps `DbRepo`; logging/retry wrappers | Wrapper chains hard to debug; TS `@decorator` syntax ≠ pattern |
| **Adapter** | Translate foreign interface to yours | `StripeAdapter implements PaymentGateway`; swap SMS vendor = new adapter only | Leaking vendor types through your interface |
| **Repository** (+Unit of Work awareness) | Collection-like data access, hide SQL/ORM | `orders.findById/save`; interface in domain, Eloquent/Prisma impl; fake in-memory for tests | Ceremony over simple CRUD (forwards calls only): say trade-off; generic `getAll()` loads whole table; leaking query builders |
| **Builder** | Step-by-step complex object | Report/query builder, optional filters/sections | Builder for 2-field object |
| **Facade** | Simple front over subsystem | Laravel `Cache`/`Storage` facades | Facade hiding everything = god object |
| **Proxy** | Stand-in controlling access | Lazy-load (ORM), auth check, caching proxy | Surprise queries (N+1 via lazy proxy) |
| **MVC** | Separate model/view/controller | Laravel/Rails request flow | Fat controller / fat model: push logic to services |
| **DI** (see SOLID-D) | Wire dependencies externally | Constructor injection, container | Service locator, `new` inside methods |

🔵 *"I pick patterns by problem, not by catalogue."* / *"Container-managed singleton for infrastructure; never global mutable business state."* / *"Repository where it earns its keep; not ceremony over CRUD."*

## 💻 OS FLOOR: Process/Thread, Race/Deadlock, Stack/Heap

> 🇧🇩 সহজ বাংলায়: Process আর thread-এর পার্থক্য, race condition (একসাথে দুজন একই জিনিস বদলানো), deadlock (দুজন দুজনের অপেক্ষায় আটকে যাওয়া)।

| | Process 🏠 separate house | Thread 🧵 roommates, shared kitchen |
|---|---|---|
| Memory | Isolated, own resources | **Shared** process memory | Stack-এ call, heap-এ object, GC অপ্রয়োজনীয় ফেলে; leak মানে ধরে রাখা আবর্জনা। |
| Cost | Heavier to create/switch | Lighter, faster switch |
| Risk | Crash contained | Shared-state races corrupt silently |
| Examples | PHP-FPM worker per request; Node cluster workers | Java/Go threads; Node worker_threads |
| 🟢 Match | CPU-bound isolation, safety | CPU-bound parallelism with synchronisation |

**Concurrency ≠ parallelism:** concurrency = *structure* (dealing with many tasks, interleaved: Node event loop, 1 thread, 10k sockets); parallelism = *execution* (many at same instant, multi-core). IO-bound → async/event loop. CPU-bound → threads/processes/workers/queue. 🔴 "Node single-threaded can't scale" → event loop + cluster + LB. Image resize on Node main thread blocks ALL requests → worker/queue.

| Hazard | Shape | Defence (push atomicity into DB) |
|---|---|---|
| **Race condition** | Outcome depends on timing; check-then-act window: `if stock>0` …decrement → two buyers, last item, both win | **Atomic `UPDATE … SET stock=stock-1 WHERE stock>0`** (rows-affected check) · unique constraints · txn + row lock · optimistic locking version column |
| **Deadlock** | A holds 1 waits 2; B holds 2 waits 1; forever | Consistent lock ordering · timeouts · short transactions |
| Mutex / semaphore / atomic | 1 holder / N permits / indivisible step | Prefer DB/atomic ops over app locks across servers |
| Lost update / double charge | Concurrent writes overwrite; retry repeats | Version check (409) · idempotency keys |

```text
 STACK 📚 plates: function calls, local primitives, fast, auto-freed on return
   recursion depth = stack depth → deep recursion = stack overflow
 HEAP 🏗️ warehouse: objects/arrays; GC frees UNREACHABLE; leak = reachable garbage
   Node long-lived: unbounded cache/listener/global array → OOM days later
   PHP per-request lifecycle hides leaks; Node exposes them
   Fixes: stream big files (don't load whole), bound caches, heap snapshots
 🔴 "GC means no memory bugs."  🔵 "Stack for calls, heap for objects,
    GC frees unreachable; leaks are reachable garbage."
```

## 🌐 NETWORKING NUMBERS: Ports, TCP/UDP, HTTP, TLS, DNS, Realtime

> 🇧🇩 সহজ বাংলায়: Port, TCP/UDP, HTTP, TLS, DNS: প্রতিদিনের network সংখ্যা আর ধারণা।

### 🔢 Ports pocket card (public edge 443 only; data services private)

| Port | Service | Port | Service | Port | Service |
|---|---|---|---|---|---|
| 22 | SSH | 53 | DNS | 80 | HTTP |
| 443 | HTTPS | 3000/8000 | Node/dev app (convention) | 3306 | MySQL |
| 5432 | Postgres | 6379 | Redis | 27017 | MongoDB |
| 5672 | RabbitMQ | 9092 | Kafka | 9200 | Elasticsearch |
| 25/587 | SMTP / submission | 9000 | PHP-FPM (convention) | 11211 | Memcached |

🔴 DB/Redis port on internet = crypto-miner within hours. Obscure port ≠ security; firewall + auth + private network. **Reverse proxy** (Nginx) before app: TLS, routing, static, rate-limit. Forward proxy before clients. L4 routes IP/port; L7 routes URL/header/cookie.

### TCP vs UDP: correctness vs timeliness
| | TCP 📬 registered mail | UDP 📣 shout across street |
|---|---|---|
| Guarantees | Connection, ordered, reliable, retransmit, flow+congestion control | Datagrams, no order/guarantee, low overhead |
| Handshake | 3-way SYN/SYN-ACK/ACK (+TLS 1–2 RTT) | None |
| 🟢 Use | HTTP, WebSocket, DB, file transfer: every byte correct | Voice/video, gaming, DNS: freshest data, loss tolerable; late packet useless |
| Anchor | Retransmitted old audio worse than tiny gap → WebRTC/UDP. **QUIC (HTTP/3) = reliability rebuilt over UDP** | 🔴 "UDP is faster" without loss/order trade-off |

### HTTP versions × methods × status
| Version | Shape | Win |
|---|---|---|
| HTTP/1.1 | Text, keep-alive, one request at a time per connection (head-of-line blocking) | Universal |
| HTTP/2 | Binary, **multiplexed streams** one connection, header compression (HPACK) | Many assets, one connection |
| HTTP/3 | **QUIC over UDP**, faster handshake, per-stream loss isolation | No TCP head-of-line blocking, mobile/network-switch friendly |

| Method | Safe? | Idempotent? | Note | Status | Means |
|---|---|---|---|---|---|
| GET | ✅ | ✅ | 🔴 side effects forbidden | 200/201/204 | OK / Created / No Content |
| PUT | ❌ | ✅ | Replace whole resource | 301/302/304 | Permanent / temporary redirect / Not Modified |
| PATCH | ❌ | 🟡 not guaranteed | Partial update | 400/401/403 | Bad request / **unauthenticated** / **forbidden** (know difference!) |
| DELETE | ❌ | ✅ | Second delete: still gone | 404/409/422 | Not found / conflict (duplicate, version) / validation |
| POST | ❌ | ❌ | Create/action → **idempotency key** for retries | 429/500/502/503 | Rate-limited (+Retry-After) / server error / bad gateway / unavailable |

🔴 200 with error body · retrying non-idempotent POST blindly · GET that deletes.

### TLS + DNS + URL journey (90-second senior opener)
```text
 TLS: ClientHello → server certificate → verify CA chain + domain
      → ECDHE key exchange (forward secrecy) → symmetric session keys → encrypted data
      cert = IDENTITY proof · ECDHE = agree keys · symmetric = carry data (fast)
      terminate at LB/CDN/Nginx · Let's Encrypt automated renewal + expiry alert
      HSTS forces HTTPS · private key never in git · 🔴 HTTPS ≠ trustworthy content
 DNS records: A/AAAA domain→IPv4/6 · CNAME alias · MX mail · TXT verification/SPF/DKIM
      TTL = cache lifetime; lower TTL BEFORE migration or change takes hours
 URL JOURNEY: parse → DNS (browser/OS/resolver caches) → TCP → TLS → HTTP request
      → CDN edge? → LB → app → cache/DB → response → parse HTML/CSS/JS → render
      caches at EVERY layer. 🔴 Starting narration at HTTP.
 🔵 "DNS, TCP, TLS, HTTP, then rendering: caches at every layer."
```

### Realtime choice grid
| | Polling | Long-polling | SSE | WebSocket |
|---|---|---|---|---|
| Direction | Client asks repeatedly | Server holds request till data | **Server→client** stream over HTTP | **Full-duplex** persistent |
| 🟢 Use | Simple status, low scale | Legacy realtime | Notifications, feed, order status, LLM token stream | Chat, presence, collaboration, voice signalling |
| Cost | Wasteful; 100k clients ×1s = self-DDoS 🔴 | Held connections | Auto-reconnect built in; text only | Stateful: sticky LB, pub/sub between servers, heartbeat, reconnect backoff |
| 🔵 | *"SSE for one-way push, WebSocket for true two-way realtime. Don't WebSocket everything: stateless HTTP scales easier."* | | | |

## 🌿 GIT GRID: Merge/Rebase, Undo Safely, PR Practice

> 🇧🇩 সহজ বাংলায়: Merge বনাম rebase, ভুল হলে নিরাপদে ফেরা, PR-এর ভালো অভ্যাস।

| | Merge | Rebase |
|---|---|---|
| Shape | Join branches, merge commit, history preserved | Replay your commits onto new base, linear, **hashes rewritten** |
| 🟢 Use | Merge PR into main (or squash) | Rebase **local** feature branch onto main before PR; daily on long branch = small conflicts |
| 🔴 Never |: | Rebase shared/public branch others built on; rebase main; force-push shared (`--force-with-lease` if unavoidable) |

| Situation | Tool | Rule |
|---|---|---|
| Same lines both sides | Conflict: edit, mark resolved, continue | Small frequent integration beats giant conflict |
| Copy one commit elsewhere | **Cherry-pick** (hotfix main→release branch) | Copies, new hash |
| Undo pushed/shared change | **Revert**: new commit undoing; audit trail kept | Shared history → revert |
| Undo local unpushed mess | **Reset** soft/mixed/hard: move branch pointer | Local only → reset; `--hard` last resort |
| Lost commits | `git reflog` rescue | Almost nothing committed is truly lost |
| Secrets committed | Rotate immediately, purge history | Deleting file in next commit does NOT un-leak |

PR practice: trunk-based/short branches · small diffs (200 lines reviewed, 2,000 rubber-stamped) · PR body what/why/how-tested/risk/rollback · CI green + branch protection · review correctness/security/tests, nit vs blocker labelled · imperative commit summary + why · squash merge, delete branch. Gitflow only if release trains truly need it.
🔵 *"Rebase my branch, merge the PR; never rewrite shared history."* / *"Revert for shared, reset only for local."* / *"Small PRs, CI gates, review for risk: not style wars."*

## 🧪 WORKED MICRO-TRACES: Signature Problems, Traced by Hand (method, not memory)

> 🇧🇩 সহজ বাংলায়: ছোট উদাহরণ হাতে চালিয়ে দেখা (trace)। পদ্ধতিটা শেখো, উত্তর মুখস্থ না।

| Problem | Brute → pattern jump | Trace in one line | Edge cases to say aloud |
|---|---|---|---|
| Two Sum `[2,7,11,15] t=9` | O(n²) pairs → hashing | see 2, need 7, store{2:0}; see 7, need 2 **found** → [0,1] | duplicate values, no solution, negative numbers |
| Longest substring `"abcabcbb"` | O(n²) substrings → window | window grows abc, next a repeats → l jumps past first a; best=3 | empty string, all same char, unicode |
| Merge intervals `[[1,3],[2,6],[8,10]]` | pairwise merge → sort+sweep | sorted; [2,6] overlaps [1,3] → extend to [1,6]; [8,10] separate | touching ends [1,2][2,3], nested, unsorted input |
| Number of islands (grid) | recount cells → flood fill | find land, DFS sink whole island (mark visited), count++ | all water, diagonal ≠ connected (4-dir), huge grid recursion depth |
| Course schedule `[[1,0]]` | try orders → topo Kahn | indegree: 0→0,1→1; queue[0], take 0, indegree1→0, take 1; taken=2=n ✅ no cycle | self-loop, disconnected courses, cycle leftover |
| Coin change `[1,2,5] amt=11` | greedy 5+5+1 works here, fails [1,3,4] amt6 → DP | dp[0]=0; dp[x]=1+min(dp[x-c]); dp[11]=3 (5+5+1) | impossible amount → -1, coin > amount, amount 0 |
| Kth largest `[3,2,1,5,6,4] k=2` | sort O(n log n) → min-heap size 2 | heap keeps {5,6}; root=5 = 2nd largest | k=1, k=n, duplicates count separately |
| Valid parentheses `"{[]}"` | count brackets (wrong) → stack | push { [ ; ] matches [, } matches {; empty ✅ | `"(]"`, unclosed, closing first |
| Binary search rotated `[4,5,6,7,0,1,2] t=0` | linear → halving with sorted-half test | mid=7, left half sorted, t outside → search right; find 0 | no rotation, duplicates (degrades O(n)), single element |
| LRU cap=2: put1,put2,get1,put3 | array scan → map+DLL | order 2,1 after get1; put3 evicts tail=2 | update existing key refreshes, get missing=-1, cap=1 |

## 🧮 RECURSION + SEARCH GRID: Master Theorem in Pictures

> 🇧🇩 সহজ বাংলায়: Recursion মানে নিজেকে নিজে ডাকা। খরচ হিসাবের ছবি এখানে।

```text
 RECURSION = base case + smaller same problem + combine. No base = stack overflow.
   call stack depth = tree height; tail recursion not optimised in JS/PHP: loop instead.
 MASTER THEOREM feel: T(n)=a·T(n/b)+f(n)   a=subproblems, b=shrink factor
   merge sort  T=2T(n/2)+O(n)   → O(n log n)   (work at every level = n)
   binary srch T=T(n/2)+O(1)    → O(log n)     (one path down)
   naive fib   T=T(n-1)+T(n-2)  → O(2^n) 💀    memoise → O(n), iterate → O(n)/O(1)
   quicksort   avg T=2T(n/2)+O(n); worst bad pivot T=T(n-1)+O(n) → O(n²)
 MEMOISATION (top-down cache) vs TABULATION (bottom-up table): same DP, pick readable.
```

| Search | Needs | Time | Note |
|---|---|---|---|
| Linear | nothing | O(n) | Small n, unsorted, one-off |
| Binary | sorted / monotonic | O(log n) | Boundary variants: first/last ≥ x (lower_bound) |
| Hash lookup | hash map built | O(1) avg | Build cost O(n); one query only → linear may win |
| BST search | balanced tree | O(log n) | Also predecessor/successor/range |
| Trie prefix | trie built | O(L) | Autocomplete; independent of dictionary size |
| BFS/DFS graph | adjacency list | O(V+E) | BFS shortest unweighted; DFS components/cycle |
| Interpolation (awareness) | uniform sorted numbers | ~O(log log n) avg | Fragile on skewed data |

## 🛠️ LANGUAGE-METHOD COMPLEXITY: JS/PHP Daily Weapons (hidden O(n) map)

> 🇧🇩 সহজ বাংলায়: JS/PHP-র তৈরি method-এর ভেতরে লুকানো খরচ: কোনটা আসলে O(n)।

| Operation | Cost | 🟡 Watch |
|---|---|---|
| `arr[i]`, `arr.length`, `push/pop` | O(1) (push amortised) | End ops cheap |
| `arr.shift/unshift/splice` | **O(n)** reindex/shift | Queue via index pointer or deque, not shift in loop |
| `arr.includes/indexOf/find` | O(n) scan | In loop → O(n²); build Set first |
| `arr.sort(cmp)` | O(n log n), stable | Comparator must be consistent; default JS sort is **string** sort: pass `(a,b)=>a-b` 🔴 classic bug |
| `map/set get/set/has/delete` | O(1) avg | Iteration order = insertion order (LRU trick) |
| `obj[key]` | O(1) avg | Keys coerced to string/symbol; prototype pollution care |
| `str[i]`, `str.length` | O(1) | Strings immutable: `+=` in loop may copy O(n²) → array join |
| `str.includes/indexOf/split` | O(n) | Regex catastrophic backtracking on evil input |
| PHP `in_array` vs `isset($map[$k])` | O(n) vs O(1) | Same trap, PHP clothes; `array_shift` O(n) reindex |
| JSON parse/stringify | O(size) | Huge payload on hot path = latency + memory |

Bit tricks pocket (awareness, MCQ): `x&1` odd? · `x&(x-1)` clears lowest set bit (power-of-two test `x>0 && (x&(x-1))===0`) · `a^b^b=a` XOR cancels pairs (single number) · `1<<k` = 2ᵏ subset masks for n≤20 · two's complement, signed overflow in fixed-int languages (JS numbers are doubles; bitwise ops coerce 32-bit).

## 🧬 OOP RELATIONSHIPS + CLASS VOCABULARY GRID

> 🇧🇩 সহজ বাংলায়: Class-এর সম্পর্কের শব্দগুলো: inheritance, composition, association কাকে বলে।

| Term | Means | Example / 🔴 confusion |
|---|---|---|
| Association | Uses-a, loose link | Teacher ↔ Student |
| Aggregation | Has-a, parts survive whole | Team has Players (player exists without team) |
| Composition | Has-a, parts die with whole | Order has OrderLines; House has Rooms |
| Inheritance | Is-a, subtype | CardPayment is-a PaymentMethod: only if substitutable (LSP) |
| Abstract class | Partial implementation + contract; cannot instantiate | Shared `pay()` skeleton, abstract `charge()`; single inheritance |
| Interface | Pure contract (role) | `Payable`, `Refundable`; implement many; ISP = small roles |
| Override vs overload | Override: subclass replaces (runtime dispatch) | Overload: same name, diff params (compile-time; JS/PHP limited: optional args) |
| Static | Belongs to class, not instance | Factory method, constants; 🔴 static mutable state = singleton trap |
| Final/sealed | Cannot extend/override | Protect invariants; 🟡 blocks test doubles |
| Value object vs entity | VO: equality by value, immutable (Money, Email) | Entity: identity over time (Order id) even as fields change |
| DTO | Plain data carrier across boundary | No behaviour needed; 🔴 DTO with business rules + DB calls |
| Coupling/cohesion | Coupling: between modules (want LOW) | Cohesion: inside module (want HIGH): SOLID in two words |

## ⚙️ OS NUMBERS + SCHEDULING POCKET (order-of-magnitude)

> 🇧🇩 সহজ বাংলায়: OS-এর মোটামুটি সংখ্যা আর scheduling (কে আগে CPU পাবে) এর ধারণা।

| 🔢 Fact | Ballpark | Why it matters |
|---|---|---|
| Context switch | ~1–10 µs | Too many threads → switch cost eats CPU |
| Page size | 4KB (huge pages 2MB) | Virtual memory paging; page fault → disk = ms pain |
| L1/L2/RAM | ~1ns / ~7ns / ~100ns | Cache locality: array scan beats pointer-chasing linked list in practice |
| SSD random read / HDD seek | ~50–150µs / ~10ms | Why DB index (few random reads) beats table scan |
| Thread stack | ~1–8MB virtual | 10k threads = memory + scheduler load; event loop/async for IO scale |
| Ephemeral ports per host | ~64k (16-bit port space) | Connection churn to one backend exhausts ports; reuse/pool connections |
| File descriptors | ulimit often 1024 default | WebSocket/file servers must raise; "too many open files" incident |
| Clock: monotonic vs wall | monotonic never jumps | Timeouts/durations use monotonic; wall clock NTP-jumps break expiry maths |

Scheduling words: **preemptive** OS interrupts threads (time slices) · **blocking IO** thread waits (pool size = concurrency cap, PHP-FPM) · **non-blocking/async IO** one thread, many sockets (Node) · **CPU-bound** saturates cores → workers = core count · **IO-bound** waits on network/DB → concurrency ≫ cores. Deadlock 4 conditions (awareness): mutual exclusion, hold-and-wait, no preemption, circular wait: break any one (lock ordering breaks circular wait).

## 🌳 TRAVERSAL + STRUCTURE DECISION MAP (second large mermaid)

> 🇧🇩 সহজ বাংলায়: Tree/graph ঘোরার পদ্ধতি আর কোন structure নেবে তার সিদ্ধান্ত-ছবি।

```mermaid
flowchart TD
    A["🌳 Hierarchical / connected data?"] --> B{"Shape?"}
    B -->|"tree: parent-children,<br/>no cycles"| C{"Need what?"}
    C -->|"height / path / validate /<br/>combine children"| D["DFS post-order<br/>return info upward O(n)"]
    C -->|"level by level /<br/>shortest in tree"| E["BFS queue<br/>level size snapshot"]
    C -->|"sorted output / search /<br/>range, BST"| F["In-order = sorted<br/>bounds min-max validate"]
    C -->|"prefix of words"| G["Trie walk O(L)<br/>cached top-k at node"]
    B -->|"graph: cycles possible"| H{"Question?"}
    H -->|"shortest steps unweighted"| I["BFS ripple O(V+E)"]
    H -->|"components / islands / cycle"| J["DFS flood fill + visited"]
    H -->|"dependency order"| K["Topo Kahn indegree<br/>leftover = cycle"]
    H -->|"weighted shortest"| L["Dijkstra + min-heap"]
    H -->|"same group? merge groups"| M["Union-Find path compression"]
    B -->|"flat array / string"| N{"Sorted or contiguous?"}
    N -->|"sorted pair/boundary"| O["Two pointers / binary search"]
    N -->|"contiguous + condition"| P["Sliding window / prefix sum"]
    N -->|"neither: pair/count/seen"| Q["Hash map one pass"]
```

## 📚 PROBLEM BANK BY PATTERN: Drill List (method transfer, not memorisation)

> 🇧🇩 সহজ বাংলায়: Pattern অনুযায়ী অনুশীলনীর তালিকা। এক pattern-এর কয়েকটা করলেই পদ্ধতি হাতে বসবে।

| Pattern | Warm-up → interview-grade progression |
|---|---|
| Hashing | Contains duplicate → Two Sum → group anagrams → top K frequent → longest consecutive sequence | একবার ঘুরেই hash দিয়ে O(n)। |
| Two pointers | Valid palindrome → Two Sum II → 3Sum → container with most water → trapping rain water (stretch) | Sorted থাকলে দুই প্রান্ত থেকে দুই pointer। |
| Sliding window | Max avg subarray → longest substring no-repeat → min size subarray sum → minimum window substring |
| Prefix sum | Range sum query → subarray sum equals K → product of array except self → continuous subarray sum |
| Binary search | Classic search → first/last position → search rotated → Koko eating bananas → ship packages in D days | শর্ত একদিকে বাড়ে-কমে, তাই উত্তরের উপর binary search। |
| Stack | Valid parentheses → min stack → daily temperatures → largest rectangle in histogram | Monotonic stack-এ পরের বড়টা O(n)-এ। |
| Linked list | Reverse list → merge two sorted → cycle detect → remove nth from end → reorder list | Fast/slow pointer, dummy head দিয়ে ধারের case সামলাই। |
| Trees | Max depth → invert tree → level order → validate BST → lowest common ancestor → diameter | DFS post-order: আগে সন্তান, পরে বাবা-মায়ে মেলাই। |
| Heap | Kth largest → top K frequent → K closest points → merge K sorted lists → find median from stream | Kটা বড়র জন্য K মাপের min-heap। |
| Intervals | Merge intervals → insert interval → meeting rooms → meeting rooms II → non-overlapping intervals | শুরু ধরে সাজিয়ে একবার ঘুরে মেলাই। |
| Graphs | Number of islands → clone graph → rotting oranges → course schedule → accounts merge (union-find) | Adjacency list আর BFS-এ সবচেয়ে ছোট রাস্তা। |
| Backtracking | Subsets → permutations → combination sum → generate parentheses → word search | ছাঁটাইসহ backtracking; সবচেয়ে খারাপে exponential, এই n-এ চলবে। |
| DP | Climbing stairs → house robber → coin change → longest increasing subsequence → edit distance | State, recurrence, base case, তারপর কোড। |
| Greedy | Best time to buy/sell stock → jump game → gas station → partition labels | সবচেয়ে আগে শেষ হওয়াটা নিই; সেরা সমাধানেও এটা বসানো যায়। |
| Design | LRU cache → implement queue using stacks → design hash map → insert/delete/getRandom O(1) |

## 🔢 CS NUMBERS ANNEX: Sizes, Limits, Packet Facts

> 🇧🇩 সহজ বাংলায়: মাপ আর সীমার সংখ্যা: int কত বড়, packet কত বড়, এমন তথ্য।

| 🔢 Fact | Value | Interview use |
|---|---|---|
| int32 range | −2.1B … 2.1B (2³¹) | Overflow: mid=(lo+hi)/2, sum of ints, epoch seconds 2038 |
| int64 / JS safe integer | 9.2×10¹⁸ / 2⁵³−1 ≈ 9×10¹⁵ | IDs beyond 2⁵³ lose precision in JS → string/BigInt |
| float | 32-bit ~7 digits, 64-bit ~15–16 digits | Money NEVER float → integer minor units / decimal |
| UUID / ULID / Snowflake | 128-bit / 128-bit sortable / 64-bit sortable | Sortable IDs = index-friendly, pagination-stable |
| MTU Ethernet / TCP MSS | 1500 B / ~1460 B | Packet overhead; small writes coalesce (Nagle) |
| IPv4 / IPv6 address | 32-bit / 128-bit | NAT, private ranges 10/8, 172.16/12, 192.168/16 |
| MAC address | 48-bit | Link layer identity, not routing |
| HTTP header / cookie limits | ~8KB header common; cookie ~4KB/domain | JWT bloat, cookie stuffing traps |
| bcrypt cost / argon2 | cost 10–12 typical, ~100–300ms verify | Password hashing deliberately slow; login rate-limit too |
| SHA-256 output | 256-bit, 64 hex chars | Hash ≠ encryption; passwords need salted slow hash, not SHA |
| Base64 expansion | +33% size | Images in JSON/base64 payload bloat |
| gzip/brotli text | ~70–90% smaller | Enable compression; already-compressed media gains ~0 |
| DNS propagation | bounded by TTL | Lower TTL 24h before migration |
| TCP TIME_WAIT | ~60s typical | Port exhaustion under connection churn; keep-alive/pooling |
| Recursion default stack | ~10⁴–10⁵ frames typical | Deep tree/graph → iterative explicit stack |

## 🧭 COMPLEXITY OF EVERYDAY PRODUCTION OPERATIONS (Big-O in work clothes)

> 🇧🇩 সহজ বাংলায়: রোজকার production কাজের Big-O: index খোঁজা, JSON parse, এমন সব।

| Production smell | Complexity truth | Senior fix |
|---|---|---|
| Report loops rows, query inside (N+1) | O(n) queries, each network+DB round trip | JOIN / eager load / batch `WHERE id IN (…)`: O(1) queries |
| Permission check scans all roles per request | O(roles) per request, hot path | Set lookup / cache claims in token |
| Search `LIKE '%term%'` full scan | O(table), index unusable (leading %) | Full-text index / Elasticsearch / trigram |
| Pagination OFFSET 100000 | DB scans+discards 100k rows O(offset) | Cursor/keyset pagination O(page) |
| Export loads all rows into memory | O(n) memory → OOM | Stream/chunk cursor, queue job, file to object storage |
| Nested loop matching two lists in PHP/JS | O(n·m) | Hash map one side: O(n+m) |
| Sorting in DB without index on ORDER BY | O(n log n) + filesort per query | Composite index matching filter+sort |
| Count(*) on huge table for dashboard | O(n) scan (InnoDB) / estimate | Cached counter, summary table, approximate count |
| Recursive category tree, query per node | O(nodes) queries | Adjacency + one fetch build in memory; nested set/materialised path for deep reads |

## 🔴 TRAP WALL: Toolbox Injuries

> 🇧🇩 সহজ বাংলায়: এই ভুলগুলো বললে বা করলে interview-তে ধরা পড়বা।

| ❌ Say / do this | ✅ Instead |
|---|---|
| `includes` inside loop, claim O(n) | Hidden scan = O(n²); Set lookup |
| Linked-list insert "O(1)" overall | Finding position O(n); O(1) only at known node |
| Hash map "guaranteed O(1)" | Avg O(1), worst O(n); chaining + resize 0.75 |
| BST always O(log n) | Only **balanced**; sorted inserts → linked list |
| Heap array is sorted | Partial order; only root guaranteed |
| Max-heap size n for K largest | **Min-heap size K**, O(n log K) |
| Sliding window with negative sums | Prefix sum + hash map |
| BST validate vs parent only | Pass (min,max) bounds down |
| Greedy coin change / earliest-start intervals | Arbitrary coins → DP; intervals → earliest **end** |
| BFS on weighted graph | Dijkstra + heap |
| DP table before defining dp[i] | State in words → recurrence → base → order |
| Definitions, no example (OOP/SOLID) | Payment/Order example per pillar/letter |
| Square extends Rectangle defended | LSP violation; separate shapes |
| Singleton defended, no critique | Container scope; never global mutable business state |
| Check-then-act on stock | Atomic UPDATE with condition in DB |
| "Node can't scale, single thread" | Event loop (IO) + cluster/workers (CPU) + LB |
| "UDP is faster" (full stop) | Timeliness vs correctness/loss/order |
| 401 vs 403 swapped; 200+error body | Unauthenticated vs forbidden; honest status |
| Rebase shared branch / reset pushed | Revert shared; reset local; reflog rescue |
| Silence, then code dump | Restate→example→brute→pattern→code→test aloud |

## 🔵 INTERVIEW LINES: Pocket Set (one breath each)

> 🇧🇩 সহজ বাংলায়: এক নিঃশ্বাসে বলার লাইন, পাশে বাংলায় মানে। জোরে বলো।

| Topic | Line | 🇧🇩 বাংলায় মানে |
|---|---|---|
| Big-O | "Brute O(n²)/O(1); hash map O(n) time for O(n) space." |
| Structures | "I trade O(n) space for O(1) lookups with a hash set." | জায়গা দিয়ে দ্রুত খোঁজা কিনি hash set দিয়ে। |
| Hashing | "Hashing: one pass, O(n) time, O(n) space." |
| Two pointers | "Sorted input suggests two pointers from both ends." |
| Window | "Contiguous substring with a condition: sliding window, O(n)." | টানা অংশের শর্ত হলে sliding window, O(n)। |
| Prefix | "Prefix sums: range O(1); with hash map, count subarrays summing to k." | Prefix sum-এ range যোগ O(1); hash মিলিয়ে subarray গোনা। |
| Binary search | "Monotonic predicate, so binary search on the answer." |
| Stack | "Monotonic decreasing stack gives next-greater in O(n)." |
| Linked list | "Fast/slow pointers O(n), O(1) space, dummy head for edges." |
| Trees | "DFS post-order: children first, combine at parent." |
| Heap | "Min-heap of size K for K largest: O(n log K)." |
| Intervals | "Sort by start, sweep once merging overlaps." |
| Graphs | "Adjacency list + BFS for shortest unweighted path, O(V+E)." |
| Backtracking | "Backtracking with pruning; exponential worst case, fine for this n." |
| DP | "State, recurrence, base case: then code. dp[i] means…" |
| Greedy | "Greedy by earliest finish; any optimal solution swaps to include it." |
| LRU | "Map plus doubly linked list: O(1) get, put, evict." | Map আর doubly linked list: সব কাজ O(1)। |
| Hash internals | "Chaining plus resize at load factor keeps average O(1)." | Chaining আর সময়মতো বড় করায় গড়ে O(1)। |
| Trees/B+ | "Balanced O(log n); B+tree is the disk version behind DB indexes." | Balanced tree O(log n); B+tree হলো disk-এর জন্য DB index-এর রূপ। |
| Heap/trie | "Array complete tree, O(log n) push/pop, O(1) peek." / "Prefix cost depends on prefix length, not data size." | Heap array-তে, push/pop O(log n); trie-তে খরচ prefix-এর দৈর্ঘ্যে। |
| OOP | "Encapsulation protects invariants; polymorphism removes if-else by type." | Encapsulation নিয়ম রক্ষা করে, polymorphism if-else কমায়। |
| SOLID | S one reason · O new class not edit · L honour contract · I small interfaces · D inject abstractions | এক দায়িত্ব, নতুন class যোগ, contract মানা, ছোট interface, abstraction-এর উপর নির্ভর। |
| Patterns | "Strategy runtime algorithms · events decouple side effects · factory hides creation · decorator wraps, adapter translates." | Strategy, events, factory, decorator, adapter: কোনটা কী কাজে। |
| OS | "Concurrency is structure, parallelism is execution; match CPU vs IO bound." | Concurrency গঠন, parallelism একসাথে চলা; CPU নাকি IO ভারী দেখে বাছি। |
| Race | "Push atomicity into the database; never check-then-act in app code." | Atomicity DB-তে ঠেলি, app-এ check-then-act না। |
| Memory | "Stack calls, heap objects, GC frees unreachable; leaks are reachable garbage." |
| Network | "TCP correctness, UDP timeliness." / "Multiplexing HTTP/2; QUIC removes TCP blocking in HTTP/3." | TCP ঠিকঠাক পৌঁছানো, UDP সময়মতো পৌঁছানো। |
| TLS/DNS | "Certificate identity, ECDHE keys, symmetric data." / "DNS, TCP, TLS, HTTP, rendering: caches every layer." | Certificate পরিচয়, চাবি বদল, তারপর গোপন data; DNS থেকে rendering পর্যন্ত cache। |
| Realtime | "SSE one-way push, WebSocket true two-way realtime." | একমুখী push-এ SSE, দুইমুখীতে WebSocket। |
| Git | "Rebase my branch, merge the PR; revert shared, reset local." | নিজের branch rebase, PR merge; shared হলে revert, local হলে reset। |

## ✅ COVERAGE CHECKLIST: All 48 Qs Encoded (tick only when doable aloud / whiteboard)

> 🇧🇩 সহজ বাংলায়: ৪৮টা প্রশ্নের তালিকা। টিক দাও শুধু না দেখে করতে পারলে।

### Part 1: Big-O & thinking (2 Qs)
- [ ] Q1 Big-O really: growth ladder, drop constants, time+space, avg vs worst, n-budgets, hidden scans → §📈
- [ ] Q2 Array vs linked list vs hash map base trade-offs → §🗄️ mega-table + golden trade

### Part 2: Patterns (15 Qs: 14 patterns + LRU)
- [ ] Q3 P1 Hashing: signal, Two Sum template, Map/Set vs object keys → §🧰
- [ ] Q4 P2 Two pointers: sorted pair, one-pointer move, hashing alternative
- [ ] Q5 P3 Sliding window: contiguous, fixed vs variable, negatives trap
- [ ] Q6 P4 Prefix sum: range O(1), subarray-k seed {0:1}, 2D awareness, Fenwick pointer
- [ ] Q7 P5 Binary search + on answer: monotonic feasible(), mid overflow, loop progress
- [ ] Q8 P6 Stack/monotonic: indexes, daily temps, leftovers
- [ ] Q9 P7 Linked list fast/slow + reversal: cycle/middle/nth/merge, dummy head
- [ ] Q10 P8 Trees BFS/DFS: traversals, BST bounds validation, O(h)/O(width) space
- [ ] Q11 P9 Heap top-K: opposite heap, O(n log K), median two heaps, no built-in JS/PHP
- [ ] Q12 P10 Intervals: merge sweep, meeting rooms heap, end inclusivity, greedy-by-end
- [ ] Q13 P11 Graphs BFS/DFS/topo/union-find: Kahn cycle detect, Dijkstra awareness, visited
- [ ] Q14 P12 Backtracking: choose-recurse-unchoose, prune, duplicate skip, exponential honesty
- [ ] Q15 P13 DP 1D/2D: state/recurrence/base/order, coin change loop order, space optimise
- [ ] Q16 P14 Greedy: exchange argument, interval earliest-end, coin-change counterexample
- [ ] Q17 LRU cache: map+DLL O(1), JS Map shortcut, TTL/thread/distributed follow-ups

### Part 3: Internals (5 Qs)
- [ ] Q18 Hash internals: chaining vs open addressing, load factor/resize, hash-flooding
- [ ] Q19 BST/balanced/B+tree: degeneration, AVL/Red-Black, DB index + leftmost prefix
- [ ] Q20 Heap internals: array 2i+1/2i+2, bubble up/down, build O(n), not sorted
- [ ] Q21 Trie: prefix O(L), isEnd, autocomplete node cache, memory/radix
- [ ] Q22 Graph representations + sorting: list vs matrix, sorting grid, stability, built-in sort

### Part 4: OOP / SOLID / patterns (14 Qs)
- [ ] Q23 Four pillars with payment example, invariant protection, DTO honesty → §🏛️
- [ ] Q24 Composition over inheritance: has-a, fragile base, shallow hierarchy
- [ ] Q25 SOLID-S: one reason to change, god class, controller/service/repository split
- [ ] Q26 SOLID-O: Discount interface, extension without modification, YAGNI guard
- [ ] Q27 SOLID-L: Square/Rectangle, ReadOnlyRepo, Penguin: contract test
- [ ] Q28 SOLID-I: fat Worker interface, small role interfaces
- [ ] Q29 SOLID-D + DI: constructor injection, FakeGateway test, container, locator trap
- [ ] Q30 Strategy: runtime algorithms, function-as-strategy, one-variant guard
- [ ] Q31 Observer/pub-sub: OrderPlaced events, ordering/error isolation, event spaghetti
- [ ] Q32 Factory + abstract factory awareness: creation in one place
- [ ] Q33 Singleton + critique: pool/config yes, CurrentUser global state never
- [ ] Q34 Decorator & Adapter: wrap vs translate, TS decorator ≠ pattern
- [ ] Q35 Repository + Unit of Work awareness: earn-its-keep vs CRUD ceremony
- [ ] Q36 Builder/Facade/Proxy/MVC awareness: problem→pattern→trade-off only

### Part 5: OS / networking / web (9 Qs)
- [ ] Q37 Process vs thread; concurrency vs parallelism; Node/PHP models → §💻
- [ ] Q38 Race/deadlock/mutex/semaphore: atomic UPDATE, lock ordering, optimistic version
- [ ] Q39 Stack vs heap/GC: reachable-garbage leaks, Node vs PHP lifecycle, streaming
- [ ] Q40 TCP vs UDP: guarantees, handshake, voice/DNS/QUIC anchors → §🌐
- [ ] Q41 HTTP 1.1/2/3 + methods/status/idempotency: multiplexing, QUIC, 401≠403, 409/422/429
- [ ] Q42 TLS handshake outline: cert/CA, ECDHE forward secrecy, HSTS, expiry automation
- [ ] Q43 DNS + URL journey in 90s: record types, TTL migration, caches every layer
- [ ] Q44 Ports/reverse proxy/L4-L7: pocket card, private data services, Nginx role
- [ ] Q45 WebSocket vs polling vs SSE: direction/cost grid, sticky+pub/sub scaling

### Part 6: Git & practice (3 Qs)
- [ ] Q46 Merge vs rebase: linear vs preserved, never rewrite shared → §🌿
- [ ] Q47 Conflict/cherry-pick/revert vs reset: reflog, force-with-lease, hotfix flow
- [ ] Q48 Branching + PR/review: trunk-based, small PRs, CI gates, commit/PR templates
- [ ] Coding method aloud end-to-end: restate→example→brute→pattern→code→edges (§🎤)
- [ ] Signature problems by method, not memory: Two Sum, longest substring, merge intervals, islands, course schedule, coin change, LRU

## ⏱️ 60-SECOND RECALL DRILL (cover page, timer, speak aloud)

> 🇧🇩 সহজ বাংলায়: ঢেকে রেখে ৬০ সেকেন্ডে পুরো toolbox মুখে বলো।

```text
 0-10s  Toolbox wall: 14 patterns + LRU by signal; golden trade space→time
 10-20s n-budget: n=20 subsets · 1k n² · 10^5 n log n · 10^18 binary-on-answer
 20-30s Mega-table: hash O(1)avg · balanced/B+ log n · heap peek1/push-pop log n
 30-40s SOLID one breath: S reason · O extend · L contract · I small · D inject
 40-50s CS floor: process/thread · atomic UPDATE · TCP/UDP · HTTP2 mux/3 QUIC
 50-60s Ports 80/443/22/5432/3306/6379 + URL journey DNS→TCP→TLS→HTTP→render
 Missed a tool twice? Scene too boring: bigger, louder, more absurd. 🏠
```

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/dsa-oop-cs.md) · [Glossary](../glossary-bangla.md) · ⬅ আগেরটা / Prev: [system-design](system-design.md) · পরেরটা / Next: [devops-production](devops-production.md) ➡
