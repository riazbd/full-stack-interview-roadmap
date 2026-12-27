# DSA, OOP & CS Fundamentals — Masterclass (Zero to Senior)

> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/dsa-oop-cs.md) · 🏠 Memory palace room: **Toolbox Room** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["See signal pick pattern"] --> B["Big-O budget"] --> C["SOLID tools"] --> D["Say the interview line"]
```


> For a 5+ years full-stack engineer: Dhaka MCQ + coding rounds, remote screens.
> Simple clear English. Jargon explained. Learn patterns, not memorised answers.
> Method for every coding problem: restate → example → brute force + Big-O →
> pattern → code → test edge cases aloud. Silence kills more than wrong code.

---

## Part 1 — Big-O and How to Think

### Q: What is Big-O, really?
**What (ki):** How time/memory grows as input size n grows. O(1) constant,
O(log n) halving, O(n) linear, O(n log n) sort-like, O(n²) nested loops,
O(2^n) subsets. We drop constants: O(2n) = O(n).
**Why (keno):** Interviewers check you can predict "will this survive 1M rows?"
**How (kivabe):** Count loops over input. Nested loop over same array = O(n²).
Halving each step = O(log n). Extra arrays/maps = space O(n). Always state
time *and* space, average vs worst when they differ (hash map, quicksort).
**When / When NOT (kokhon):** n ≤ ~20: exponential may pass. n ≤ 10⁴: O(n²)
maybe. n ≥ 10⁵: need O(n log n) or better. Say this reasoning aloud.
**Real-world scenario:** Report doing a query per row (N+1) is O(n) queries;
join/eager-load makes it O(1) queries. Big-O thinking in production clothes.
**Interview line:** "Brute force is O(n²) time, O(1) space; with a hash map
I can get O(n) time for O(n) space."
**Trap:** Saying O(n) for code with `array.includes` inside a loop — that is
O(n²). Hidden linear scans are the classic trap.

### Q: Arrays vs linked lists vs hash maps — base trade-offs?
**What (ki):** Array: contiguous memory, O(1) index access, O(n) insert in
middle. Linked list: nodes with pointers, O(1) insert at known node, O(n)
search, no random access. Hash map: key→value, average O(1) lookup/insert.
**Why (keno):** Every pattern below is a clever use of one of these.
**How (kivabe):** Need index/order → array. Need fast lookup by key → map/set.
Need frequent insert/delete at ends → deque/linked list (rarely in app code).
**When / When NOT (kokhon):** Default array + hash map in interviews and
production. Linked list mainly when problem explicitly gives nodes.
**Real-world scenario:** Checking "already seen?" in a loop: Set O(1) each
instead of array scan O(n) each.
**Interview line:** "I trade O(n) extra space for O(1) lookups with a hash set."
**Trap:** Using linked list thinking insert is O(1) overall — finding the
position is O(n).

---

## Part 2 — DSA Patterns (signal → idea → tiny example → complexity)

### Q: Pattern 1 — Hashing (hash map / set)?
**What (ki):** Store seen values / counts / index for O(1) lookup.
**Why (keno):** Turns "search inside loop" O(n²) into one pass O(n).
**How (kivabe):** Signal: pair/two-sum, duplicates, frequency, anagram,
"have I seen X", grouping. Two Sum: for x, need target−x; check map first.
```js
const seen = new Map();
for (let i=0;i<a.length;i++){ const need=t-a[i];
  if(seen.has(need)) return [seen.get(need), i];
  seen.set(a[i], i); }
```
**When / When NOT (kokhon):** Unsorted data + lookup need. Not when order/
range queries matter (use sorted structure / tree).
**Real-world scenario:** Dedupe webhook event IDs; count orders per customer.
**Interview line:** "Hashing: one pass, O(n) time, O(n) space."
**Trap:** Forgetting worst-case O(n) per op with bad hash/collisions; or
using object keys carelessly in JS (keys become strings) — prefer Map/Set.

### Q: Pattern 2 — Two pointers?
**What (ki):** Two indexes moving toward each other, or same direction at
different speeds, on usually sorted data.
**Why (keno):** Avoids nested loops; O(n) or O(n log n) with sort.
**How (kivabe):** Signal: sorted array pair sum, palindrome, reverse,
remove duplicates in place, container with most water.
Pair sum sorted: l=0, r=n−1; sum too small → l++; too big → r--.
**When / When NOT (kokhon):** Needs sorted/monotonic property. Unsorted +
pair → hashing is simpler; sorting costs O(n log n) but O(1) extra space.
**Real-world scenario:** Merge two sorted lists; compare versions.
**Interview line:** "Sorted input suggests two pointers from both ends."
**Trap:** Moving both pointers when only one should move; off-by-one on l<r vs l<=r.

### Q: Pattern 3 — Sliding window?
**What (ki):** A window [l..r] over array/string that expands and shrinks,
maintaining a condition (sum, distinct chars, etc.).
**Why (keno):** Subarray/substring problems in O(n) instead of O(n²).
**How (kivabe):** Signal: longest/shortest *contiguous* subarray/substring
with condition. Longest substring without repeat: expand r, if char seen
in window move l past its last index; track max length.
Fixed window: add entering, remove leaving.
**When / When NOT (kokhon):** Contiguous + condition monotonic-ish.
Negative numbers break sum-window logic (shrinking may not reduce sum) —
use prefix sum + hash map instead.
**Real-world scenario:** Max requests in any 60s window (rate limiting);
longest session without repeat event.
**Interview line:** "Contiguous substring with a condition — sliding window, O(n)."
**Trap:** Using window for non-contiguous subsequence problems.

### Q: Pattern 4 — Prefix sum?
**What (ki):** Precompute cumulative sums: prefix[i] = sum of first i items.
Range sum [l..r] = prefix[r+1] − prefix[l] in O(1).
**Why (keno):** Many range queries, or subarray-sum-equals-k with negatives.
**How (kivabe):** Subarray sum = k: map of prefix sums seen; for current
prefix p, need p−k seen before → count. Seed map {0:1}.
2D prefix for matrix rectangle sums (awareness).
**When / When NOT (kokhon):** Static array + range queries. Frequent updates
→ Fenwick/segment tree (awareness, rarely required).
**Real-world scenario:** Daily revenue prefix → any date-range total instantly.
**Interview line:** "Prefix sums turn range queries into O(1); with a hash
map they also count subarrays summing to k."
**Trap:** Index offset errors; forgetting seed {0:1}.

### Q: Pattern 5 — Binary search (and search on answer)?
**What (ki):** Halve a sorted/monotonic search space each step: O(log n).
**Why (keno):** Fast lookup; also optimises "minimum feasible X" problems.
**How (kivabe):** Signal: sorted array, rotated sorted, first/last position,
"min capacity/speed to finish in time". Template: lo, hi, mid; decide half.
Search-on-answer: define feasible(x) monotonic (if x works, larger works),
binary search smallest feasible x. E.g. ship packages in D days.
**When / When NOT (kokhon):** Needs monotonic property. Unsorted arbitrary → no.
**Real-world scenario:** `git bisect`; finding first bad deploy; pricing threshold.
**Interview line:** "Monotonic predicate, so binary search on the answer."
**Trap:** Infinite loop from mid rounding / lo=mid without progress;
overflow mid=(lo+hi)/2 in fixed-int languages — use lo+(hi-lo)/2.

### Q: Pattern 6 — Stack & monotonic stack?
**What (ki):** Stack = last-in-first-out. Monotonic stack keeps increasing
or decreasing order to find next greater/smaller element in O(n).
**Why (keno):** Matching/nesting and "next greater" problems.
**How (kivabe):** Signal: valid parentheses, undo, expression evaluation,
daily temperatures (days until warmer), largest rectangle.
Daily temps: stack of indexes with decreasing temps; when current > stack
top, pop and record distance.
**When / When NOT (kokhon):** Nesting/latest-unresolved. Queue (FIFO) for
order-of-arrival / BFS instead.
**Real-world scenario:** Browser back, editor undo, call stack itself.
**Interview line:** "Monotonic decreasing stack gives next-greater in O(n)."
**Trap:** Storing values when you need indexes (distance); forgetting leftover
stack items get answer 0/none.

### Q: Pattern 7 — Linked list fast/slow + reversal?
**What (ki):** Slow moves 1, fast moves 2. Meet = cycle. Fast ends → slow is
middle. Reversal: prev/curr/next pointer flip.
**Why (keno):** O(n) time, O(1) space, no extra set.
**How (kivabe):** Signal: cycle detection, middle, palindrome list,
remove nth from end (gap pointers), merge sorted lists (dummy head).
Always draw pointers; use dummy node to simplify head edge cases.
**When / When NOT (kokhon):** Given node structure. In app code arrays/maps
usually win; say so if asked.
**Real-world scenario:** LRU cache = hash map + doubly linked list (see below).
**Interview line:** "Fast/slow pointers: O(n), O(1) space, dummy head for edges."
**Trap:** Losing next pointer during reversal; null checks on fast.next.

### Q: Pattern 8 — Trees BFS / DFS?
**What (ki):** Binary tree: each node ≤2 children. DFS = go deep first
(pre/in/post-order, recursion/stack). BFS = level by level (queue).
BST = left < node < right; in-order traversal = sorted order.
**Why (keno):** Hierarchy everywhere: org chart, categories, DOM, file system.
**How (kivabe):** Signal: depth/height/path sum → DFS recursion returning
info upward. Level order / shortest path in unweighted tree → BFS.
Validate BST: pass (min,max) bounds down — checking only children is wrong.
Complexity O(n) time; space O(h) DFS (h=height), O(width) BFS.
**When / When NOT (kokhon):** Recursion depth risk on skewed tree (n deep)
→ mention iterative/stack or balanced tree.
**Real-world scenario:** Category tree rendering; permission inheritance.
**Interview line:** "DFS post-order: children first, combine at parent."
**Trap:** BST validation with only parent comparison; forgetting null base case.

### Q: Pattern 9 — Heap / priority queue, top-K?
**What (ki):** Heap = tree where parent is min (min-heap) or max (max-heap);
peek O(1), push/pop O(log n). Top-K: keep heap of size K.
**Why (keno):** Repeatedly need smallest/largest without full sort.
**How (kivabe):** Signal: K largest/smallest, K closest, merge K sorted
lists, median stream (two heaps), schedule by priority.
K largest: min-heap size K; push, if size>K pop min. O(n log K).
K smallest: max-heap size K. (Yes, opposite — classic confusion.)
**When / When NOT (kokhon):** K << n → heap. K ≈ n → just sort O(n log n).
JS/PHP have no built-in heap — say "priority queue" and implement/assume.
**Real-world scenario:** Job queue by priority; top 10 products by sales.
**Interview line:** "Min-heap of size K for K largest: O(n log K)."
**Trap:** Max-heap for K largest over all n (works but O(n) space, weaker answer).

### Q: Pattern 10 — Intervals?
**What (ki):** Ranges [start,end]: merge overlapping, insert, meeting rooms
(min rooms = max overlap), non-overlapping max set (greedy by end time).
**Why (keno):** Scheduling/booking is core ERP/SaaS logic.
**How (kivabe):** Sort by start (merge) or end (selection). Merge: if next
start ≤ current end, extend end = max(ends); else push new.
Meeting rooms: sort starts/ends separately or min-heap of end times.
O(n log n) from sort.
**When / When NOT (kokhon):** Clarify inclusive/exclusive ends: [1,2],[2,3]
overlap? Booking: checkout day = next checkin day usually OK.
**Real-world scenario:** Room/resource booking conflict check; leave calendar.
**Interview line:** "Sort by start, sweep once merging overlaps."
**Trap:** Forgetting sort; end-time tie handling.

### Q: Pattern 11 — Graphs BFS/DFS, topological sort, union-find?
**What (ki):** Nodes + edges. Adjacency list = map node→neighbours (default).
BFS (queue) = shortest path unweighted. DFS = explore component/cycle.
Topological sort = order respecting dependencies (DAG only).
Union-find (disjoint set) = merge groups, check same group, near O(1) amortised.
**Why (keno):** Dependencies, networks, islands/grid flood fill, course schedule.
**How (kivabe):** Signal: islands/connected components → DFS/BFS flood fill;
shortest steps → BFS; prerequisites → topo (Kahn: indegree queue; leftover
nodes = cycle); dynamic connectivity → union-find with path compression.
Weighted shortest path → Dijkstra (heap), awareness + idea.
Always visited set. Grid = graph where neighbours are 4 directions.
Complexity O(V+E).
**When / When NOT (kokhon):** BFS not for weighted edges (Dijkstra).
Topo impossible with cycle — detect and report.
**Real-world scenario:** Task dependencies, referral network, warehouse zones.
**Interview line:** "Adjacency list + BFS for shortest unweighted path, O(V+E)."
**Trap:** No visited → infinite loop; recursion depth on huge graph.

### Q: Pattern 12 — Backtracking?
**What (ki):** Build solution step by step, undo (backtrack) when stuck/
complete. Explores combinations/permutations/subsets.
**Why (keno):** Search space problems with constraints: N-Queens, Sudoku,
word search, generate parentheses.
**How (kivabe):** Template: choose → recurse → un-choose. Prune early
(skip branches that already violate constraints). Sort + skip duplicates
for unique combinations. Complexity exponential — state it honestly.
**When / When NOT (kokhon):** n small (≤ ~20) or strong pruning.
Large n → DP/greedy instead.
**Real-world scenario:** Roster/shift assignment search with constraints.
**Interview line:** "Backtracking with pruning; exponential worst case,
fine for this n."
**Trap:** Forgetting to undo state; copying arrays everywhere without need.

### Q: Pattern 13 — Dynamic programming basics (1D/2D)?
**What (ki):** DP = overlapping subproblems + optimal substructure: solve
small, reuse answers (memoisation top-down, or table bottom-up).
**Why (keno):** Counting ways, min/max cost, sequence matching.
**How (kivabe):** Signal: "number of ways", "min cost", choices over time,
coin change, climbing stairs, house robber, LCS/edit distance (2D).
Method aloud: define state dp[i] meaning in words → recurrence → base case
→ order → answer. Coin change: dp[x]=min coins; dp[x]=1+min(dp[x−c]).
Optimise space when only previous row/value needed.
**When / When NOT (kokhon):** Greedy works only with proof (exchange argument);
if unsure, DP. No overlapping subproblems → divide & conquer/backtracking.
**Real-world scenario:** Minimum delivery cost stages; text diff (LCS family).
**Interview line:** "State, recurrence, base case — then code. dp[i] means..."
**Trap:** Coding DP table before defining state in words; wrong iteration
order (coin change combinations vs permutations differ by loop order).

### Q: Pattern 14 — Greedy?
**What (ki):** Take best local choice each step, never reconsider.
**Why (keno):** Simple O(n log n) when property holds: interval scheduling
(by earliest end), jump game, gas station, Huffman (awareness).
**How (kivabe):** Signal: sort + one pass, "maximum number of...", local
choice obviously safe. Justify: exchange argument in one sentence.
Counter-check: coin change with arbitrary coins — greedy fails, DP needed.
**When / When NOT (kokhon):** Only with justification. Interviewers probe
greedy correctness hard.
**Real-world scenario:** Schedule most meetings in one room: earliest end first.
**Interview line:** "Greedy by earliest finish; any optimal solution can be
swapped to include it without loss."
**Trap:** Greedy by earliest start / shortest duration for interval scheduling — wrong.

### Q: LRU cache design (favourite senior coding question)?
**What (ki):** Cache with capacity; evict Least Recently Used. get/put O(1).
**Why (keno):** Tests combining structures under constraints.
**How (kivabe):** Hash map key→node + doubly linked list ordered by recency.
Get: move node to front. Put: insert front; if over capacity remove tail +
delete from map. In JS, Map preserves insertion order: delete+set to refresh,
evict first key — elegant interview shortcut, explain the list version too.
**When / When NOT (kokhon):** Mention TTL, thread safety, distributed version
(Redis) as follow-ups.
**Real-world scenario:** Session/product cache with bounded memory.
**Interview line:** "Map plus doubly linked list: O(1) get, put, evict."
**Trap:** Array-based LRU O(n) per op; forgetting update-existing-key case.

---

## Part 3 — Data Structure Internals

### Q: Hash map internals: hashing, collisions, resizing?
**What (ki):** Hash function turns key into bucket index. Collision = two
keys, same bucket. Resolving: chaining (list per bucket) or open addressing
(probe next slots). Load factor = items/buckets; resize (rehash) when high,
e.g. >0.75, doubling buckets.
**Why (keno):** Explains average O(1), worst O(n), and why hash quality matters.
**How (kivabe):** Good hash spreads evenly; equal keys must hash equal.
Amortised O(1): occasional O(n) resize spread over many inserts.
**When / When NOT (kokhon):** Ordered/range needs → tree map O(log n).
Security: hash-flooding DoS with crafted keys — randomised hash seed.
**Real-world scenario:** DB hash index for equality; Redis dict similarly.
**Interview line:** "Chaining plus resize at load factor keeps average O(1)."
**Trap:** Claiming guaranteed O(1); ignoring memory overhead.

### Q: BST, balanced trees, B-tree?
**What (ki):** BST search halves-ish if balanced: O(log n). Unbalanced
(sorted inserts) degenerates to linked list O(n). Balanced: AVL/Red-Black
(self-balancing). B-tree/B+tree: wide, shallow, disk-page friendly — DB indexes.
**Why (keno):** Connects DSA to database indexes interviewers love.
**How (kivabe):** In-order = sorted. B+tree leaves linked for range scans;
few levels = few disk reads. Hash index: equality only, no range/order.
**When / When NOT (kokhon):** In-memory ordered map → balanced BST.
On-disk/DB → B+tree. Pure equality → hash.
**Real-world scenario:** Postgres index is B-tree by default; composite
index order matters for leftmost-prefix queries.
**Interview line:** "Balanced tree keeps O(log n); B+tree is the disk version
behind DB indexes."
**Trap:** Saying BST is always O(log n) without "balanced".

### Q: Heap internals?
**What (ki):** Complete binary tree stored in array: children of i at
2i+1, 2i+2. Insert: append + bubble up. Pop min/max: move last to root +
bubble down. Build heap O(n).
**Why (keno):** Priority queues, top-K, Dijkstra, scheduling.
**How (kivabe):** Heap is *partially* ordered — only root is guaranteed
min/max; searching arbitrary value is O(n).
**When / When NOT (kokhon):** Need full sorted order repeatedly → sort/tree.
Need repeated min/max → heap.
**Real-world scenario:** Timer/scheduler next-job; OS process priority.
**Interview line:** "Array-backed complete tree, O(log n) push/pop, O(1) peek."
**Trap:** Claiming heap array is sorted.

### Q: Trie (prefix tree)?
**What (ki):** Tree where each edge is a character; word = path. Prefix
search in O(prefix length), independent of dictionary size.
**Why (keno):** Autocomplete, spell-check, IP routing (variant).
**How (kivabe):** Node: children map + isEnd flag (+ top suggestions cached
at node for autocomplete). Memory heavy — compress with radix tree awareness.
**When / When NOT (kokhon):** Prefix queries at scale. Simple contains →
hash set. Substring → search engine / suffix structures.
**Real-world scenario:** Typeahead index built offline, served from memory.
**Interview line:** "Trie makes prefix lookup depend on prefix length, not data size."
**Trap:** Ignoring memory cost; using trie where hash set suffices.

### Q: Graph representations + sorting awareness?
**What (ki):** Adjacency list O(V+E) space (sparse, default). Adjacency
matrix O(V²) (dense, O(1) edge check). Sorting: merge/quick/heap O(n log n)
average; quick worst O(n²), merge stable + O(n) space; counting/radix for
bounded ints O(n+k). Stable = equal items keep original order.
**Why (keno):** MCQ favourites; stability matters for multi-key sorts.
**How (kivabe):** Use built-in sort in interviews unless asked to implement;
state its complexity and stability if known (JS Array.sort stable in modern spec).
**When / When NOT (kokhon):** Nearly sorted / small n → insertion sort fine.
**Real-world scenario:** Sort by date then amount: stable sort twice, or one comparator.
**Interview line:** "Adjacency list for sparse graphs; built-in stable sort O(n log n)."
**Trap:** Implementing quicksort badly under pressure when built-in was allowed.

---

## Part 4 — OOP, SOLID, Design Patterns

### Q: Four pillars of OOP?
**What (ki):** Encapsulation (hide internals, expose safe methods),
Abstraction (show what, hide how), Inheritance (reuse via is-a),
Polymorphism (same interface, different behaviour — override/overload).
**Why (keno):** MCQ staple; senior version = when each helps/hurts.
**How (kivabe):** Example: `PaymentMethod` abstraction; `CardPayment`,
`BkashPayment` polymorphically implement `pay()`; balance field private
(encapsulation) with validated methods. JS/TS: classes + interfaces;
PHP/Laravel same ideas.
**When / When NOT (kokhon):** OOP for domain modelling with behaviour+state.
Plain data/DTOs and pure functions are fine — not everything needs a class.
**Real-world scenario:** Order status transitions encapsulated in Order
(`cancel()` checks rules) instead of scattered `order.status = ...`.
**Interview line:** "Encapsulation protects invariants; polymorphism removes
if-else chains by type."
**Trap:** Reciting definitions with no example; getter/setter for every field
(defeats encapsulation).

### Q: Composition over inheritance — why?
**What (ki):** Inheritance = is-a, tight coupling to parent. Composition =
has-a, build behaviour from parts: `OrderService` has `PaymentGateway`,
`Notifier`.
**Why (keno):** Deep hierarchies break: parent change ripples, rigid,
"fragile base class", diamond problems.
**How (kivabe):** Inherit only true is-a with substitutable behaviour.
Otherwise compose + interfaces. Prefer shallow hierarchies (≤2 levels).
**When / When NOT (kokhon):** Framework extension points (Controller, Model)
inheritance expected. Business logic: composition.
**Real-world scenario:** `PremiumUser extends User extends Person` mess vs
User has Plan, Permissions, Profile objects.
**Interview line:** "Compose behaviour from small parts; inherit only for
true is-a."
**Trap:** Inheritance for code reuse alone (Square extends Rectangle — see LSP).

### Q: SOLID — S: Single Responsibility?
**What (ki):** A class/module has one reason to change.
**Why (keno):** God classes (UserService doing auth+email+PDF+billing)
break everything on every change and cannot be tested.
**How (kivabe):** Split by actor/reason: `InvoiceCalculator`,
`InvoicePdfRenderer`, `InvoiceMailer`. Controller: HTTP only.
Service: business rules. Repository: data access.
**When / When NOT (kokhon):** Do not split into 50 one-line classes either;
cohesion matters. "One reason" ≠ "one method".
**Real-world scenario:** Tax rule change touches calculator only, PDF tests stay green.
**Interview line:** "One reason to change per class; controllers stay thin."
**Trap:** SRP quoted, then a 2,000-line service defended as "related".

### Q: SOLID — O: Open/Closed?
**What (ki):** Open for extension, closed for modification: add behaviour
without editing tested code.
**Why (keno):** Editing core for every new type risks regressions.
**How (kivabe):** Strategy/interface instead of if-else:
```ts
interface Discount { apply(total:number): number }
class EidDiscount implements Discount { apply(t:number){return t*0.9} }
```
New discount = new class, checkout code untouched.
**When / When NOT (kokhon):** Where variation is real (payments, discounts,
notifications). Speculative abstraction for one case = over-engineering.
**Real-world scenario:** Add new payment provider without touching checkout flow.
**Interview line:** "New variant, new class behind an interface — core stays closed."
**Trap:** Abstracting everything on day one (YAGNI violation).

### Q: SOLID — L: Liskov Substitution?
**What (ki):** Subtype must work wherever parent is expected, without
surprising the caller (no stronger preconditions, no weaker guarantees).
**Why (keno):** Violations cause runtime explosions in polymorphic code.
**How (kivabe):** Classic: Square extends Rectangle breaks setWidth/
setHeight independence. Fix: separate shapes, or immutable design.
Another: `ReadOnlyRepo extends Repo` throwing on save() — violation.
**When / When NOT (kokhon):** Check every inheritance: "can I substitute blindly?"
**Real-world scenario:** Bird/Penguin fly() throwing exception — split interfaces.
**Interview line:** "Subtypes must honour the parent contract; Square/Rectangle is the warning."
**Trap:** Inheritance by noun similarity instead of behaviour contract.

### Q: SOLID — I: Interface Segregation?
**What (ki):** Many small interfaces beat one fat interface; clients should
not depend on methods they do not use.
**Why (keno):** Fat interfaces force dummy implementations and coupling.
**How (kivabe):** Split `Worker {work, eat, sleep}` into `Workable`,
`Feedable`. Robot implements only Workable.
**When / When NOT (kokhon):** Especially public APIs / plugin interfaces.
**Real-world scenario:** `Notifier` split into Email/Sms/Push senders.
**Interview line:** "Small role interfaces; no forced dummy methods."
**Trap:** One `IRepository` with 30 methods every class must stub.

### Q: SOLID — D: Dependency Inversion + Dependency Injection?
**What (ki):** Depend on abstractions, not concretions. High-level policy
defines interface; low-level detail implements it. DI = passing dependencies
in (constructor) instead of creating them inside.
**Why (keno):** Testability (mock gateway), swap providers, loose coupling.
**How (kivabe):**
```ts
class Checkout { constructor(private pay: PaymentGateway) {} }
new Checkout(new StripeGateway()); // test: new Checkout(new FakeGateway())
```
Laravel container / Nest DI automate wiring; constructor injection preferred.
**When / When NOT (kokhon):** Boundaries: external services, DB, clock,
random. Not every value object needs an interface.
**Real-world scenario:** Unit test checkout without real payment calls.
**Interview line:** "Constructor-inject interfaces at boundaries; fakes in tests."
**Trap:** Service-locator / `new` inside methods hidden as "DI"; interface
for every class including DTOs.

### Q: Pattern — Strategy?
**What (ki):** Family of interchangeable algorithms behind one interface,
chosen at runtime. (Discount, pricing, shipping, sort comparator.)
**Why (keno):** Kills if-else chains; OCP in action.
**How (kivabe):** Interface + classes (above); context holds strategy,
delegates. In JS, a function can be the strategy.
**When / When NOT (kokhon):** 2+ real variants. One variant → plain function.
**Real-world scenario:** Shipping cost: standard/express/pickup strategies.
**Interview line:** "Strategy for runtime-selectable algorithms."
**Trap:** Strategy + factory + config for a single if that never changes.

### Q: Pattern — Observer / Pub-Sub?
**What (ki):** Subject notifies subscribers on change. Observer: direct
list. Pub/sub: via broker/topic, publisher/subscriber decoupled.
**Why (keno):** Order placed → email, stock, analytics react without Order
knowing them.
**How (kivabe):** Events in Laravel, EventEmitter in Node, domain events +
queue for cross-process. Handle unsubscribe, error isolation, ordering.
**When / When NOT (kokhon):** Side effects that may fail independently.
Not for core transactional steps needing atomicity.
**Real-world scenario:** `OrderPlaced` event → listeners queue email + invoice.
**Interview line:** "Domain events decouple side effects from the core flow."
**Trap:** Event spaghetti: invisible control flow nobody can trace; document events.

### Q: Pattern — Factory (+ Abstract Factory awareness)?
**What (ki):** Centralise object creation logic; callers ask factory, get
correct type. Abstract factory: families of related objects.
**Why (keno):** Creation needs config/branching in one place.
**How (kivabe):** `PaymentFactory.create(method)` returns gateway.
Simple factory function often enough; DI container is a factory too.
**When / When NOT (kokhon):** Creation logic repeated/complex. Trivial
`new User()` needs no factory.
**Real-world scenario:** Notification sender per channel created by factory.
**Interview line:** "Factory hides creation branching behind one place."
**Trap:** Factory for every class (factory-factory anti-pattern).

### Q: Pattern — Singleton + critique?
**What (ki):** One instance globally, private constructor + static access.
**Why (keno):** Config, connection pool, logger — truly single resources.
**How (kivabe):** Prefer DI container singleton scope over hand-rolled
static. In Node, module caching already gives singleton-ish behaviour.
**When / When NOT (kokhon):** Avoid for business state: hidden global =
untestable, order-dependent tests, concurrency bugs. Critique is the senior part.
**Real-world scenario:** DB pool singleton good; `CurrentUser` singleton in
web server catastrophic (users leak across requests).
**Interview line:** "Container-managed singleton for infrastructure; never
global mutable business state."
**Trap:** Defending Singleton without naming its testability cost.

### Q: Patterns — Decorator & Adapter?
**What (ki):** Decorator: wrap object, add behaviour, same interface
(logging/caching/retry wrapper). Adapter: convert one interface to another
(third-party SDK → your interface).
**Why (keno):** Extend without subclass explosion; isolate vendor lock-in.
**How (kivabe):** `CachedRepo implements Repo` wrapping `DbRepo`.
`StripeAdapter implements PaymentGateway` translating calls/errors.
TS decorators (syntax) ≠ Decorator pattern — know difference.
**When / When NOT (kokhon):** Cross-cutting wrappers; vendor boundaries.
**Real-world scenario:** Swap SMS provider by writing new adapter only.
**Interview line:** "Decorator adds behaviour by wrapping; Adapter translates interfaces."
**Trap:** Confusing the two; adapter leaking vendor types through your interface.

### Q: Pattern — Repository (+ Unit of Work awareness)?
**What (ki):** Collection-like interface over data access:
`orders.findById`, `orders.save`. Hides SQL/ORM from business logic.
**Why (keno):** Testable services, query logic in one place.
**How (kivabe):** Interface in domain, Eloquent/Prisma implementation.
Return domain objects/DTOs, not query builders leaking everywhere.
**When / When NOT (kokhon):** Complex domain / multiple data sources.
Simple CRUD app: ORM directly is honest; repository over Eloquent that
only forwards calls adds ceremony — say this trade-off.
**Real-world scenario:** Fake in-memory repository for service unit tests.
**Interview line:** "Repository where it earns its keep; not ceremony over CRUD."
**Trap:** Generic repository with `getAll()` loading whole table; leaking ORM everywhere.

### Q: Other patterns awareness: Builder, Facade, Proxy, MVC?
**What (ki):** Builder: step-by-step complex object. Facade: simple front
over subsystem. Proxy: stand-in controlling access (lazy load, auth, cache).
MVC: Model-View-Controller separation (Laravel/Rails style).
**Why (keno):** Name problem → pattern → trade-off is the scoring rubric.
**How (kivabe):** Query builder, `Cache` facade in Laravel, ORM lazy-loading proxy.
**When / When NOT (kokhon):** Name only patterns you can exemplify.
**Real-world scenario:** Report builder with optional filters/sections.
**Interview line:** "I pick patterns by problem, not by catalogue."
**Trap:** Pattern name-dropping with no problem/trade-off.

---

## Part 5 — OS, Networking, Web

### Q: Process vs thread; concurrency vs parallelism?
**What (ki):** Process: isolated memory, own resources. Thread: shares
process memory, lighter, risky shared state. Concurrency = dealing with
many tasks (interleaved). Parallelism = doing many at same instant (multi-core).
**Why (keno):** Explains Node (single thread + event loop + workers),
PHP-FPM (process per request), scaling choices.
**How (kivabe):** CPU-bound → threads/processes/workers. IO-bound →
async/event loop. Node: cluster/worker_threads for CPU; Laravel queues
for background processes.
**When / When NOT (kokhon):** Shared-memory threads need synchronisation;
processes safer, heavier.
**Real-world scenario:** Image resize in Node main thread blocks all requests
→ worker thread/queue. API waiting on DB → async is perfect.
**Interview line:** "Concurrency is structure, parallelism is execution;
match model to CPU vs IO bound."
**Trap:** "Node is single-threaded so it cannot scale" — event loop + cluster + LB.

### Q: Race condition, deadlock, mutex/semaphore?
**What (ki):** Race: outcome depends on timing of concurrent access.
Deadlock: A waits B, B waits A, forever. Mutex: one holder lock.
Semaphore: N permits. Atomic operation: indivisible step.
**Why (keno):** Oversell, double-charge, lost update bugs live here.
**How (kivabe):** Fixes: DB transactions + row locks, atomic UPDATE with
condition, unique constraints, optimistic locking (version column),
consistent lock ordering to prevent deadlock, timeouts.
**When / When NOT (kokhon):** Any shared mutable state: stock, balance, seats.
**Real-world scenario:** Two buyers, last item: atomic
`UPDATE ... WHERE stock>0` lets exactly one win.
**Interview line:** "Push atomicity into the database; do not check-then-act in app code."
**Trap:** Check-then-act (`if stock>0 then decrement`) — race window between steps.

### Q: Memory: stack vs heap; garbage collection?
**What (ki):** Stack: function calls, local primitives, fast, auto-freed on
return. Heap: objects/arrays, managed by GC (garbage collector frees
unreachable). Leak = reachable but useless references kept forever.
**Why (keno):** Explains recursion depth, memory leaks in long-running Node.
**How (kivabe):** Avoid unbounded caches/listeners; stream large files
instead of loading whole; profile heap snapshots.
**When / When NOT (kokhon):** PHP per-request lifecycle hides leaks; Node
long-lived exposes them.
**Real-world scenario:** Global array pushing every request log → OOM crash days later.
**Interview line:** "Stack for calls, heap for objects, GC frees unreachable;
leaks are reachable garbage."
**Trap:** "GC means no memory bugs."

### Q: TCP vs UDP?
**What (ki):** TCP: connection, ordered, reliable, retransmits, flow/congestion
control. UDP: fire-and-forget datagrams, no order/guarantee, low overhead.
**Why (keno):** Protocol choice for web vs realtime media/games/DNS.
**How (kivabe):** HTTP/WebSocket/DB → TCP. Voice/video, gaming, DNS → UDP
(late packet useless; app handles loss). QUIC (HTTP/3) = reliability over UDP.
**When / When NOT (kokhon):** Need every byte correct → TCP. Need freshest
data fast, loss tolerable → UDP.
**Real-world scenario:** Voice call: retransmitted old audio is worse than a
tiny gap — UDP/WebRTC.
**Interview line:** "TCP for correctness, UDP for timeliness."
**Trap:** "UDP is faster" without loss/order trade-off.

### Q: HTTP/1.1 vs 2 vs 3; methods, status, idempotent methods?
**What (ki):** 1.1: text, one request at a time per connection (keep-alive).
2: binary, multiplexed streams on one connection, header compression.
3: QUIC over UDP, faster handshake, no head-of-line blocking per stream.
Methods: GET/PUT/DELETE idempotent; POST generally not; PATCH partial.
Status: 2xx ok, 3xx redirect, 4xx client, 5xx server; know 400/401/403/
404/409/422/429/500/502/503.
**Why (keno):** Daily API work + MCQ.
**How (kivabe):** 401 unauthenticated vs 403 forbidden. 409 conflict
(duplicate/version). Retry only idempotent or key-protected requests.
**When / When NOT (kokhon):** HTTPS everywhere; HTTP/2+ via server/CDN config.
**Real-world scenario:** Double-submit POST creates two orders → idempotency key.
**Interview line:** "Multiplexing is HTTP/2's win; QUIC removes TCP blocking in HTTP/3."
**Trap:** Using GET with side effects; 200 with error body.

### Q: TLS/HTTPS handshake outline?
**What (ki):** TLS encrypts + authenticates server via certificate.
Outline: client hello → server cert → verify CA chain + domain → key
exchange (ECDHE, forward secrecy) → symmetric session keys → encrypted data.
**Why (keno):** Security awareness; mixed content, cert expiry incidents.
**How (kivabe):** TLS terminates at LB/CDN or server (Nginx + Let's Encrypt).
HSTS forces HTTPS. Private key never leaves server / never in git.
**When / When NOT (kokhon):** Always HTTPS, including internal service calls ideally.
**Real-world scenario:** Expired cert = site down for everyone; automate renewal + alert.
**Interview line:** "Certificate proves identity, ECDHE agrees keys, symmetric crypto carries data."
**Trap:** "HTTPS means site is safe/trustworthy content" — it only secures transport+identity.

### Q: DNS + what happens when you type a URL?
**What (ki):** DNS translates domain → IP (A/AAAA), CNAME alias, MX mail,
TXT verification. TTL controls caching. Journey: URL parse → DNS (browser/
OS/resolver cache) → TCP → TLS → HTTP request → server/LB → app → DB/cache
→ response → browser parse HTML/CSS/JS → render.
**Why (keno):** Classic senior opener; shows full-stack mental model.
**How (kivabe):** Narrate in order, name caching at each layer, mention
CDN edge possibly answering before origin.
**When / When NOT (kokhon):** Keep to ~90 seconds unless probed deeper.
**Real-world scenario:** DNS TTL high → IP change takes hours to propagate;
lower TTL before migration.
**Interview line:** "DNS, TCP, TLS, HTTP, then rendering — caches at every layer."
**Trap:** Starting at HTTP; forgetting DNS/TLS/rendering.

### Q: Ports, reverse proxy, load balancer L4/L7 (network view)?
**What (ki):** Port identifies service on host (80 HTTP, 443 HTTPS, 22 SSH,
5432 Postgres, 3306 MySQL, 6379 Redis). Reverse proxy (Nginx) sits before
app: TLS, routing, static files, rate limit. Forward proxy sits before clients.
**Why (keno):** Deployment/debugging basics; firewall/security groups.
**How (kivabe):** Only 80/443 public; DB/Redis private network only.
Nginx → app port (3000/9000 PHP-FPM). L4 vs L7 as in system design file.
**When / When NOT (kokhon):** Never expose DB/Redis ports to internet.
**Real-world scenario:** Redis open on internet = crypto-miner within hours.
**Interview line:** "Public edge 443 only; data services stay private behind reverse proxy."
**Trap:** Security by obscure port instead of firewall/auth.

### Q: WebSocket vs polling vs SSE?
**What (ki):** Polling: client asks repeatedly. Long-polling: server holds
request. SSE (Server-Sent Events): server→client stream over HTTP.
WebSocket: full-duplex persistent connection.
**Why (keno):** Realtime feature choice with cost/scale trade-offs.
**How (kivabe):** Notifications/feed updates → SSE or polling fine.
Chat/presence/collaboration/voice signalling → WebSocket.
Scale: sticky LB, pub/sub between servers, heartbeat, reconnect with backoff.
**When / When NOT (kokhon):** Do not WebSocket everything; stateless HTTP scales easier.
**Real-world scenario:** Order status page: SSE. Chat: WebSocket.
**Interview line:** "SSE for one-way push, WebSocket for true two-way realtime."
**Trap:** Polling every second from 100k clients without cache/backoff.

---

## Part 6 — Git & Engineering Practice

### Q: Git merge vs rebase?
**What (ki):** Merge: join branches with merge commit, history preserved.
Rebase: replay your commits onto new base, linear history, hashes rewritten.
**Why (keno):** Team workflow + conflict handling is probed.
**How (kivabe):** Rebase local feature branch onto main before PR (clean
history). Merge PR into main (or squash). Never rebase shared/public branch
others based work on.
**When / When NOT (kokhon):** Rebase private work; merge shared integration.
**Real-world scenario:** Long feature branch: rebase daily, small conflicts
instead of one giant merge conflict.
**Interview line:** "Rebase my branch, merge the PR; never rewrite shared history."
**Trap:** Rebasing main / force-pushing shared branch.

### Q: Conflict resolution, cherry-pick, revert vs reset?
**What (ki):** Conflict: same lines changed both sides; edit, mark resolved,
continue. Cherry-pick: copy one commit elsewhere. Revert: new commit undoing
(safe, public). Reset: move branch pointer, rewrite (soft/mixed/hard).
**Why (keno):** Production hotfix + undo safety.
**How (kivabe):** Hotfix on main cherry-picked to release branch.
Bad deploy merged → revert PR. Local mess unpushed → reset.
`git reflog` rescues lost commits.
**When / When NOT (kokhon):** Pushed/shared → revert. Local only → reset.
**Real-world scenario:** Revert keeps audit trail; reset on shared branch breaks teammates.
**Interview line:** "Revert for shared history, reset only for local."
**Trap:** `reset --hard` as first resort; force push without `--force-with-lease`.

### Q: Branching + PR/code review practice?
**What (ki):** Trunk-based / short feature branches, PR with description,
tests, small diffs, review for correctness/security/tests, CI green,
branch protection, squash merge, delete branch.
**Why (keno):** Senior = collaboration quality, not only code.
**How (kivabe):** Commit messages: imperative summary + why. PR template:
what/why/how tested/risk/rollback. Review: approve, request changes with
reasons, nit vs blocker labelled.
**When / When NOT (kokhon):** Gitflow only if release trains truly need it;
trunk-based default for web SaaS.
**Real-world scenario:** 2,000-line PR gets rubber stamp; 200-line PR gets real review.
**Interview line:** "Small PRs, CI gates, review for risk — not style wars."
**Trap:** Long-lived branches; committing secrets (rotate immediately if done).

---

## Exit Checklist (tick only when you can do it aloud / on whiteboard)
- [ ] Big-O: state time+space, spot hidden O(n) inside loop, n-size reasoning
- [ ] Patterns by signal: hashing, two pointers, sliding window, prefix sum,
      binary search (+on answer), stack/monotonic, linked list, trees BFS/DFS,
      heap top-K, intervals, graphs/topo/union-find, backtracking, DP, greedy
- [ ] Each pattern: tiny example coded + complexity + when NOT to use
- [ ] LRU cache O(1) design; Two Sum, longest substring, merge intervals,
      islands, course schedule, coin change from memory of *method*
- [ ] Internals: hash map collisions/resize, BST/balanced/B+tree, heap array,
      trie, graph representations, sorting stability
- [ ] OOP pillars + composition>in-heritance with own examples
- [ ] SOLID: one code example + violation per letter (Square/Rectangle ready)
- [ ] Patterns problem→pattern→trade-off: Strategy, Observer, Factory,
      Singleton+critique, Decorator, Adapter, Repository, DI
- [ ] OS: process/thread, concurrency/parallelism, race/deadlock, stack/heap/GC
- [ ] Network: TCP/UDP, HTTP 1.1/2/3, TLS outline, DNS, URL journey in 90s,
      ports/reverse proxy, WebSocket vs SSE vs polling
- [ ] Git: merge/rebase, conflict, cherry-pick, revert/reset, PR practice
- [ ] Coding method aloud: restate → example → brute force → pattern → code → edges
