# DSA OOP and CS Fundamentals Interview Course

## [bn] প্রথম এক মিনিটের রোডম্যাপ

আসসালামু আলাইকুম। আজ DSA, OOP, আর CS fundamentals একটানা শুনব। প্রথমে Big O আর চিন্তার পদ্ধতি। তারপর চৌদ্দটা pattern আর LRU cache। Hashing, two pointers, sliding window, prefix sum, binary search, stack, linked list, tree, heap, intervals, graph, backtracking, dynamic programming, greedy। তারপর ভেতরের কাজ, hash map, tree, heap, trie, graph, sorting। তারপর OOP এর চার খুঁটি, composition, SOLID এর পাঁচ নিয়ম, design pattern। তারপর OS আর networking। Process, thread, race, deadlock, stack, heap, TCP, UDP, HTTP, TLS, DNS, port, WebSocket। শেষে Git। একটা মন্ত্র মনে রাখো। Restate, example, brute force আর Big O, signal দেখে pattern, code, edge case মুখে test। নীরবতা ভুল code এর চেয়েও বেশি মারে। Toolbox খোঁজাটা মুখে বলো। সোনার বিনিময়, জায়গা খরচ করে সময় কেনা। সোনার প্রশ্ন, n কত।

## [bn] Big O, আর array linked list hash map

Big O মানে input বাড়লে সময় আর memory কত দ্রুত বাড়ে। O of one মানে স্থির, hash lookup বা array index। O of log n মানে প্রতিবার অর্ধেক, binary search। দশ লাখে প্রায় বিশ ধাপ, একশো কোটিতে প্রায় ত্রিশ। O of n মানে একবার হাঁটা। O of n log n sort এর মতো। O of n square nested loop, সবাই সবার সঙ্গে দেখা করে। দশ হাজারে দশ কোটি ধাপ। O of two to the power n সব subset। O of n factorial সব ordering, তেরোতেই মরে। Constant বাদ দাও, দুই n মানেই n। নিচের term বাদ দাও। সবসময় time আর space দুটোই বলো। Average আর worst আলাদা হলে দুটোই বলো। Hash map average O of one, worst O of n। Quicksort average n log n, worst n square।

n দেখে budget ঠিক করো, code এর আগে। n দশ বারো হলে factorial চলতে পারে। n বিশ হলে two to the power n, প্রায় দশ লাখ। n একশো হলে n cube। n এক হাজার হলে n square দশ লাখ, চলবে। n দশ হাজার হলে n square দশ কোটি, সীমান্তে। n এক লাখ থেকে দশ লাখ হলে n log n বা n লাগবেই। n এক কোটির বেশি হলে n বা log n, কম constant। মান একশো কোটির মতো বড়, সংখ্যা নয়, হলে binary search on answer। লুকানো খরচ ধরো। Loop এর ভেতরে includes বা indexOf থাকলে প্রতিবার O of n, মোট n square। Set বা Map নিলে O of one। Array shift loop এ O of n করে। Index pointer বা deque ব্যবহার করো। Report এ প্রতি row তে query, N plus one, O of n query। Join বা eager load এ O of one query। Recursion memo ছাড়া fibonacci exponential, memo দিলে O of n। Loop এর ভেতরে sort আবার করা, string জোড়া দিয়ে copy, substring copy, সব লুকানো খরচ। Production এও একই চিন্তা।

Array, linked list, hash map এর মূল trade-off। Array পাশাপাশি memory, index দিয়ে O of one, মাঝখানে insert O of n, সব সরাতে হয়। Dynamic array শেষে push amortised O of one, resize এ দ্বিগুণ হয়। Linked list node আর pointer, জানা node এ insert O of one, কিন্তু জায়গাটা খুঁজতেই O of n, random access নেই। Hash map key থেকে value, average O of one lookup insert delete। Index বা order লাগলে array। Key দিয়ে খোঁজা লাগলে map বা set। দুই মাথায় insert delete লাগলে deque। Default array আর hash map, interview তেও production এও। Linked list মূলত যখন problem নিজে node দেয়, অথবা LRU তে। Insert O of one ভেবে linked list নেওয়া ফাঁদ, position খোঁজা O of n। Already seen যাচাইয়ে Set প্রতি বার O of one, array scan প্রতি বার O of n।

## [bn] Pattern এক থেকে চার, hashing, two pointers, sliding window, prefix sum

Pattern মানে signal দেখে হাতিয়ার চেনা। উত্তর মুখস্থ নয়, template এর আকার মনে রাখো। প্রতিটা pattern এ বলো signal, idea, ছোট উদাহরণ, complexity, কখন নয়, ফাঁদ।

এক, hashing। আগে যা দেখেছ map এ রেখে দাও, পরে O of one এ খুঁজে পাবে। Signal pair, two sum, duplicate, frequency, anagram, seen before, grouping। Two Sum এ প্রতিটা সংখ্যার জন্য দরকারি জোড়া target বিয়োগ x map এ আছে কিনা দেখো। থাকলে উত্তর, না থাকলে নিজেকে map এ রাখো। একবার ঘুরেই শেষ। দুই, সাত, এগারো, পনেরো, target নয়। দুই দেখে সাত দরকার, রাখো। সাত দেখে দুই দরকার, পেয়ে গেলে। Time O of n, space O of n। Unsorted ডেটায় lookup লাগলে hashing। Order বা range query লাগলে sorted structure বা tree। বাস্তবে webhook event dedupe, customer অনুযায়ী order count। ফাঁদ JavaScript object এর key string হয়ে যায়, Map Set ব্যবহার করো। Worst case collision এ O of n, সেটা স্বীকার করো।

দুই, two pointers। Sorted array তে দুই মাথা থেকে দুটো আঙুল। বাঁয়ে শূন্য, ডানে শেষ। যোগফল ছোট হলে বাঁয়েরটা বাড়াও, বড় হলে ডানেরটা কমাও। একবারে একটা pointer নাড়াও। Signal sorted pair sum, palindrome, reverse, in place duplicate সরানো, container with most water, move zeroes। Time O of n, space O of one। Sort করতে হলে n log n যোগ হবে। Sorted বা monotonic ধর্ম লাগবে। Unsorted pair এ hashing সহজ। Sort করলে space বাঁচে, সময় বাড়ে। বাস্তবে দুটো sorted list merge, version তুলনা। ফাঁদ দুটো pointer একসঙ্গে নাড়ানো, l ছোট r নাকি l ছোট সমান r গুলিয়ে ফেলা।

তিন, sliding window। পাশাপাশি লেগে থাকা অংশ, contiguous subarray বা substring, শর্তসহ। জানালা ডানে বাড়াও, শর্ত ভাঙলে বাঁ দিক থেকে ছোট করো। Longest substring without repeat, abcabcbb তে উত্তর তিন। Window abc পর্যন্ত বাড়ে, পরের a এলে বাঁ দিক প্রথম a এর পরে সরে যায়। Fixed window তে ঢোকা যোগ, বেরোনো বিয়োগ। Signal longest, shortest, contiguous, condition। Time O of n, space শর্ত অনুযায়ী। ঋণাত্মক সংখ্যা থাকলে sum window ভেঙে যায়, ছোট করলেই যোগ কমে না। তখন prefix sum আর hash map। Subsequence contiguous নয়, window চলবে না। বাস্তবে ষাট second এ সর্বোচ্চ request, rate limiting।

চার, prefix sum। আগে থেকে যোগফলের হিসাব। Prefix i মানে প্রথম i টা item এর যোগ। Range যোগ এক বিয়োগে, O of one। Signal অনেক range query, subarray sum সমান k, ঋণাত্মকসহ। Subarray sum k তে prefix sum এর map রাখো। বর্তমান prefix p হলে p বিয়োগ k আগে দেখা গেছে কিনা গোনো। Map শুরুতে শূন্য এক দিয়ে seed করো, ভুলে গেলে শুরুর subarray বাদ পড়বে। Product except self prefix আর suffix গুণ। দুই মাত্রার prefix matrix rectangle যোগে, ধারণা রাখো। Static array তে range query ভালো। ঘন ঘন update হলে Fenwick বা segment tree, ধারণা রাখো। বাস্তবে দৈনিক বিক্রির prefix, যেকোনো তারিখের মোট সঙ্গে সঙ্গে। ফাঁদ index offset।

## [bn] Pattern পাঁচ থেকে আট, binary search, stack, linked list, tree

পাঁচ, binary search। প্রতিবার অর্ধেক বাদ, O of log n। Signal sorted, rotated sorted, first last position, boundary। Template lo, hi, mid। Mid lo যোগ hi বিয়োগ lo ভাগ দুই, overflow এড়াতে। কোন অর্ধেক বাদ যাবে ঠিক করো। Rotated array চার পাঁচ ছয় সাত শূন্য এক দুই, target শূন্য। Mid সাত, বাঁ অর্ধেক sorted, target সেখানে নেই, ডানে যাও। Search on answer আরও শক্তিশালী। সবচেয়ে ছোট কোন মানে কাজ হবে। Feasible function monotonic, x কাজ করলে বড়টাও করে। Ship packages D দিনে, Koko bananas, min capacity, min speed। Lo hi এর মধ্যে সবচেয়ে ছোট feasible খোঁজো। Monotonic ধর্ম না থাকলে binary search নয়। বাস্তবে git bisect, প্রথম খারাপ deploy খোঁজা। ফাঁদ infinite loop, lo সমান mid করে অগ্রগতি না হওয়া। Duplicate থাকলে rotated search O of n পর্যন্ত নামতে পারে।

ছয়, stack আর monotonic stack। Stack শেষে ঢোকাটা আগে বের হয়, প্লেটের স্তূপ। Signal valid parentheses, nesting, undo, expression। Monotonic stack সাজানো ক্রম ধরে রাখে, next greater বা smaller O of n এ। Daily temperatures, কত দিন পর গরম হবে। Stack এ index রাখো, কমতে থাকা temperature। বর্তমান বড় হলে pop করে দূরত্ব লেখো। Largest rectangle, min stack ও এই পরিবার। Value নয় index রাখো, দূরত্ব লাগবে। Stack এ বাকি থাকলে উত্তর শূন্য বা নেই। Order of arrival বা BFS হলে queue, stack নয়। বাস্তবে browser back, editor undo, call stack নিজেই।

সাত, linked list fast slow আর reversal। Slow এক ধাপ, fast দুই ধাপ। মিললেই cycle। Fast শেষ হলে slow মাঝখানে। বাড়তি জায়গা লাগে না, O of n time, O of one space। Signal cycle, middle, palindrome list, nth from end gap pointer দিয়ে, merge sorted list dummy head দিয়ে। Reversal এ prev, curr, next pointer উল্টাও। Next হারিয়ে ফেলো না। Dummy node মাথার edge case সহজ করে। Fast এর next null যাচাই করো। App code এ array map সাধারণত জেতে, জিজ্ঞেস করলে বলো। LRU cache map আর doubly linked list, পরে আসছে।

আট, tree BFS DFS। Binary tree তে প্রতি node এর সর্বোচ্চ দুই child। DFS গভীরে নামে, pre in post order, recursion বা stack। BFS তলা ধরে, queue। BST তে বাঁয়ে ছোট, ডানে বড়, in order traversal sorted দেয়। Signal depth, height, path sum হলে DFS, উত্তর উপরে ফেরত। Level order বা unweighted shortest হলে BFS। Diameter, invert tree, validate BST, lowest common ancestor। Validate BST তে শুধু বাবা মায়ের সঙ্গে তুলনা যথেষ্ট নয়। Min max সীমা নিচে নামিয়ে নিতে হয়। ডান দিকের গভীর node বাঁয়ের সীমা ভাঙতে পারে। Time O of n। Space DFS এ height, BFS এ width। Skewed tree তে recursion depth n, stack overflow ঝুঁকি, iterative বা balanced tree উল্লেখ করো। Null base case ভুলো না। বাস্তবে category tree, permission inheritance, org chart, DOM, file system।

## [bn] Pattern নয় থেকে চৌদ্দ, heap, intervals, graph, backtracking, DP, greedy, LRU

নয়, heap, priority queue, top K। Heap এ parent সবচেয়ে ছোট min heap এ, সবচেয়ে বড় max heap এ। Peek O of one, push pop O of log n। Signal K largest, K smallest, K closest, merge K sorted list, median stream দুই heap দিয়ে, priority অনুযায়ী schedule। সবচেয়ে বড় Kটা চাইলে পুরো sort নয়, K আকারের min heap রাখো। শুনতে উল্টো, কিন্তু ছোটটাই বের করে দিতে হয়। Push করো, আকার K এর বেশি হলে min pop। Time O of n log K, space O of K। K smallest হলে max heap। K প্রায় n হলে sort ই ভালো। PHP তে heap আছে, SplMinHeap আর SplPriorityQueue। JavaScript এ নেই, priority queue বলো, বানাবে বা ধরে নেবে বলো। তিন দুই এক পাঁচ ছয় চার, K দুই, heap এ পাঁচ ছয় থাকে, root পাঁচ, দ্বিতীয় বড়। Duplicate আলাদা করে গুনবে। বাস্তবে job queue priority, সেরা দশ product। Max heap পুরো n জুড়ে রাখা দুর্বল উত্তর, space বেশি।

দশ, intervals। সময়ের range, start end। Merge overlapping, insert, meeting rooms, সবচেয়ে বেশি non overlapping। আগে start অনুযায়ী sort, তারপর একবার হাঁটো। পরের start বর্তমান end এর মধ্যে হলে end বাড়াও, দুটোর বড়টা। নাহলে নতুন interval। এক তিন, দুই ছয়, আট দশ মিলে এক ছয় আর আট দশ। Meeting rooms, সবচেয়ে বেশি overlap, end time এর min heap বা start end আলাদা sort। Non overlapping বাছাই end অনুযায়ী greedy। Time sort এর জন্য n log n। Inclusive exclusive আগে জিজ্ঞেস করো। এক দুই আর দুই তিন overlap কিনা। Booking এ checkout দিন পরের checkin দিন সাধারণত চলবে। Sort ভুলে যাওয়া, end tie handling ফাঁদ। বাস্তবে room booking conflict, leave calendar, resource booking।

এগারো, graph BFS DFS, topological sort, union find। Node আর edge। Adjacency list default, node থেকে neighbour দের তালিকা, space V যোগ E। BFS queue, unweighted shortest path, প্রথম পৌঁছানোই সবচেয়ে ছোট। Multi source BFS, rotting oranges। DFS component, cycle, islands flood fill। Grid ও graph, চার দিকে neighbour, visited অবশ্যই, নাহলে infinite loop। Topological sort dependency ক্রম, DAG তেই সম্ভব। Kahn পদ্ধতি indegree queue, বাকি node থাকলে cycle আছে। Course schedule, একের আগে শূন্য, indegree শূন্য থেকে শুরু, শেষে সব নেওয়া হলে cycle নেই। Union find দল মেলানো, একই দলে কিনা, path compression আর rank এ প্রায় O of one। Dynamic connectivity, Kruskal minimum spanning tree। Weighted shortest path Dijkstra heap দিয়ে, ঋণাত্মক edge এ ভাঙে। Bellman Ford ঋণাত্মকতে, Floyd Warshall সব জোড়ায়, ধারণা রাখো। Bipartite BFS দুই রঙে। Time O of V যোগ E। বড় graph এ recursion depth সাবধান। বাস্তবে task dependency, referral network, warehouse zone।

বারো, backtracking। একটা বেছে নাও, এগিয়ে যাও, আটকে গেলে ফিরে এসে অন্য পথ। Choose, recurse, un choose। Signal all subsets, permutations, combinations, N Queens, Sudoku, word search, generate parentheses। Prune করো, শর্ত ভাঙা শাখা আগেই কাটো। Sort করে duplicate skip করলে unique combination। Complexity exponential, সৎভাবে বলো। n ছোট, প্রায় বিশ বা কম, বা শক্ত pruning থাকলে চলবে। বড় n হলে DP বা greedy। State undo ভুলে যাওয়া ফাঁদ। অকারণে array copy করা ফাঁদ। বাস্তবে roster shift assignment constraint সহ খোঁজা।

তেরো, dynamic programming। একই ছোট সমস্যা বারবার এলে উত্তর রেখে দাও। Overlapping subproblems আর optimal substructure। Memoisation top down, table bottom up, একই DP। Signal number of ways, min cost, max cost, choices over time, coin change, climbing stairs, house robber, LCS edit distance দুই মাত্রায়, knapsack। পদ্ধতি মুখে বলো। প্রথমে state, dp i মানে কী কথায়। তারপর recurrence। তারপর base case। তারপর order। তারপর উত্তর। Coin change এক দুই পাঁচ, amount এগারো, উত্তর তিন, পাঁচ পাঁচ এক। dp x মানে x বানাতে সবচেয়ে কম coin। dp শূন্য সমান শূন্য। প্রতি coin এ dp x বিয়োগ coin যোগ একের মধ্যে ছোটটা। Impossible হলে বিয়োগ এক। Amount শূন্য হলে শূন্য। Greedy এক তিন চার coin এ amount ছয়ে ব্যর্থ, DP লাগবে। Loop order বদলালে combinations বনাম permutations বদলায়। শুধু আগের মান লাগলে space কমাও। State না বলে table কোড করা ফাঁদ।

চৌদ্দ, greedy। প্রতিটা ধাপে তখনকার সেরাটা নাও, পেছনে ফিরো না। Signal sort আর একবার হাঁটা, maximum number of, local choice নিরাপদ। Interval scheduling এ সবচেয়ে আগে শেষ হওয়াটা নাও, সবচেয়ে বেশি meeting বসবে। Earliest start বা shortest duration ভুল। Jump game, gas station, partition labels। যুক্তি দিতে হবে exchange argument এক বাক্যে। যেকোনো সেরা সমাধানকে ক্ষতি ছাড়াই এই পছন্দ নিতে বদলানো যায়। Coin change arbitrary coin এ greedy ব্যর্থ। যুক্তি না থাকলে DP। Interviewer greedy correctness কড়াভাবে পরীক্ষা করে।

LRU cache, senior coding এর প্রিয় প্রশ্ন। Capacity শেষ হলে least recently used ফেলে দাও। Get put দুটোই O of one। Hash map key থেকে node, doubly linked list recency ক্রমে। Get হলে node সামনে নাও। Put হলে সামনে বসাও, capacity বেশি হলে tail সরাও, map থেকে মোছো। Capacity দুই, put এক, put দুই, get এক, ক্রম দুই এক, put তিন হলে দুই বেরিয়ে যাবে। Existing key update করলেও সামনে আসবে। Get missing হলে বিয়োগ এক। Capacity এক edge case। JavaScript Map insertion order ধরে রাখে, delete করে set করলে refresh, প্রথম key evict, ছোট shortcut। তবু list সংস্করণ ব্যাখ্যা করো। Array LRU প্রতি কাজে O of n, ফাঁদ। Follow up TTL, thread safety, distributed Redis। বাস্তবে session বা product cache সীমিত memory তে।

## [en] Interview lines for Big O and patterns

Brute force is O of n squared time, O of one space. With a hash map I can get O of n time for O of n space.

I trade O of n extra space for O of one lookups with a hash set.

Hashing, one pass, O of n time, O of n space.

Sorted input suggests two pointers from both ends.

Contiguous substring with a condition, sliding window, O of n.

Prefix sums turn range queries into O of one. With a hash map they also count subarrays summing to k.

Monotonic predicate, so binary search on the answer.

Monotonic decreasing stack gives next greater in O of n.

Fast and slow pointers, O of n, O of one space, dummy head for edges.

DFS post order, children first, combine at parent.

Min heap of size K for K largest, O of n log K.

Sort by start, sweep once merging overlaps.

Adjacency list plus BFS for shortest unweighted path, O of V plus E.

Backtracking with pruning. Exponential worst case, fine for this n.

State, recurrence, base case, then code. DP of i means this.

Greedy by earliest finish. Any optimal solution can be swapped to include it without loss.

Map plus doubly linked list. O of one get, put, evict.

## [bn] এই লাইনগুলোর মানে

মানে, brute force n square, hash map এ n সময় n জায়গা। জায়গা দিয়ে দ্রুত খোঁজা কেনা। Sorted হলে two pointers। Contiguous শর্তে sliding window। Prefix sum range query এক ধাপে। Monotonic হলে উত্তরের উপর binary search। Stack পরের বড়টা দেয়। Fast slow pointer বাড়তি জায়গা ছাড়া। DFS এ আগে সন্তান, পরে বাবা। K বড়ের জন্য K আকারের min heap। Interval sort করে sweep। Graph এ adjacency list আর BFS। Backtracking pruning সহ, exponential স্বীকার করে। DP তে আগে state। Greedy earliest finish, যুক্তিসহ। LRU map আর doubly linked list।

## [bn] ভেতরের কাজ, hash, tree, heap, trie, graph, sorting

Hash map ভেতরে কীভাবে কাজ করে। Hash function key কে bucket index বানায়। Collision মানে দুটো key এক bucket এ। Chaining মানে প্রতি bucket এ list। Open addressing মানে পরের খালি slot খোঁজা। Load factor items ভাগ buckets। শূন্য দশমিক সাত পাঁচের বেশি হলে resize, bucket দ্বিগুণ, সব rehash। Average O of one, worst O of n, সব এক bucket এ পড়লে। Amortised O of one, মাঝে মাঝে O of n resize অনেক insert এ ছড়িয়ে যায়। সমান key র hash সমান হতেই হবে। ভালো hash সমানভাবে ছড়ায়। Memory overhead বাস্তব। Ordered বা range লাগলে tree map O of log n। Security তে hash flooding, বানানো key দিয়ে collision ঘটানো, randomised hash seed ঠেকায়। Database hash index শুধু equality, range বা order নয়। Redis dict একই ধারণা। Guaranteed O of one দাবি ফাঁদ।

BST, balanced tree, B tree। BST তে বাঁয়ে ছোট, ডানে বড়। Balanced হলে search প্রায় অর্ধেক হয়, O of log n। In order sorted দেয়। Sorted ক্রমে insert করলে এক দুই তিন চার পাঁচ, tree linked list হয়ে যায়, O of n। Balanced AVL বা Red Black নিজে ঘুরে ভারসাম্য রাখে, guaranteed O of log n, ordered map এর জন্য। B tree আর B plus tree চওড়া আর অগভীর। এক node এ শত শত key, এক disk page। স্তর কম, disk read কম। B plus tree র leaf জোড়া থাকে, range scan leaf ধরে হাঁটে। Postgres index default B tree। Composite index এ leftmost prefix নিয়ম, কোন column ব্যবহার হবে ঠিক করে। Hash index equality, B tree range আর order। BST সবসময় O of log n বলা, balanced শব্দ ছাড়া, ফাঁদ।

Heap ভেতরে array তেই থাকে। Complete binary tree। i নম্বরের child দুই i যোগ এক, দুই i যোগ দুই। Parent i বিয়োগ এক ভাগ দুই। Insert শেষে বসিয়ে bubble up। Pop root, শেষটা root এ এনে bubble down। Build heap O of n। শুধু root সবচেয়ে ছোট বা বড় বলে নিশ্চিত। পুরো array sorted নয়। Arbitrary খোঁজা O of n। বারবার min max লাগলে heap। পুরো sorted order বারবার লাগলে sort বা tree। বাস্তবে timer scheduler এর পরের job, OS process priority, Dijkstra।

Trie, prefix tree। প্রতি ধাপে একটা অক্ষর, word মানে পথ। Node এ children map আর isEnd flag। Autocomplete এ node এ সেরা suggestion cache রাখা যায়। Prefix খোঁজা O of prefix length, dictionary র মাপের উপর নয়। Iph দিয়ে শুরু শব্দ পুরো dictionary না ঘেঁটেই পাওয়া যায়। দাম memory, অনেকটা লাগে। Radix compressed trie ধারণা রাখো। শুধু contains হলে hash set জেতে। Substring হলে search engine বা suffix structure। বাস্তবে typeahead index offline বানিয়ে memory থেকে দেওয়া।

Graph representation আর sorting। Adjacency list space V যোগ E, sparse graph এ default। Adjacency matrix space V square, dense বা ছোট graph এ, edge আছে কিনা O of one। Sorting মনে রাখো। Bubble, insertion, selection n square, insertion প্রায় sorted বা ছোটতে ভালো, Timsort এর ভেতরে থাকে। Merge n log n সবসময়, stable, space n, linked list আর external sort এ ভালো। Quick average n log n, worst n square খারাপ pivot এ, বাস্তবে দ্রুত, random বা median pivot। Heap sort n log n, in place, stable নয়, cache আচরণ খারাপ। Counting radix bounded integer এ n যোগ k, comparison না করে n log n সীমা পেরোয়। Bucket uniform ডেটায়। Timsort JavaScript Python Java object এ built in, stable, n log n। Stable মানে সমান item আগের ক্রম রাখে। তারিখ তারপর টাকার অঙ্কে সাজাতে stable sort দুবার, ছোট key আগে, অথবা এক comparator। Interview তে built in sort ব্যবহার করো, না বললে নিজে বানিও না। Complexity আর stability বলো। JavaScript Array sort আধুনিক spec এ stable। Default sort string sort, সংখ্যায় comparator দাও, classic bug। চাপে quicksort খারাপভাবে বানানো ফাঁদ, built in চললে।

## [bn] OOP চার খুঁটি, composition, SOLID

OOP মুখস্থ সংজ্ঞায় নম্বর আসে না, নিজের উদাহরণে আসে। একটা payment উদাহরণে চার খুঁটি বলো। Encapsulation, ভেতরের অবস্থা লুকিয়ে নিরাপদ দরজা। Balance private, pay যাচাই করে। Order নিজে cancel এর নিয়ম যাচাই করে, জায়গায় জায়গায় status বসানো নয়। Invariant রক্ষা হয়। প্রতি field এ getter setter দিলে encapsulation শেষ। Abstraction, কী দেখানো, কীভাবে লুকানো। PaymentMethod pay interface, caller gateway র ভেতর জানে না। একটাই implementation থাকলে speculative abstraction নয়। Inheritance is a, parent থেকে reuse। CardPayment, BkashPayment payment এর ধরন। গভীর hierarchy, fragile base class, diamond সমস্যা। Polymorphism একই call, আলাদা আচরণ। Method pay type অনুযায়ী চলে, if else এর জঙ্গল লাগে না। Override runtime এ, overload compile time এ। Subtype parent এর প্রতিশ্রুতি ভাঙলে LSP সমস্যা। Plain data DTO আর pure function ঠিক আছে, সবকিছুতে class নয়।

Composition inheritance এর চেয়ে ভালো। Inheritance is a, শক্ত বাঁধন। Composition has a, অংশ জুড়ে বানানো। OrderService এর ভেতরে PaymentGateway আর Notifier আছে। অংশ বদলানো সহজ। Parent বদলালে সব সন্তান ভাঙে না। সত্যিকারের is a, substitutable আচরণ হলেই inherit করো। Hierarchy অগভীর, দুই স্তর পর্যন্ত। Framework extension point, Controller Model, সেখানে inheritance প্রত্যাশিত। Business logic এ composition। PremiumUser extends User extends Person জগাখিচুড়ি। তার বদলে User এর Plan, Permissions, Profile object। শুধু code reuse এর জন্য inheritance ফাঁদ, Square Rectangle তার উদাহরণ।

SOLID পাঁচটা হাতিয়ার। S Single Responsibility, বদলের একটাই কারণ। God class UserService auth email PDF billing সব করে, দুই হাজার line, সব বদলে সব ভাঙে, test হয় না। InvoiceCalculator, InvoicePdfRenderer, InvoiceMailer আলাদা। Controller HTTP, service নিয়ম, repository ডেটা। Tax বদলালে শুধু calculator ছোঁবে, PDF test সবুজ থাকবে। এক কারণ মানে এক method নয়। পঞ্চাশটা এক line এর class ও ভুল, cohesion লাগবে।

O Open Closed, extension এ খোলা, modification এ বন্ধ। নতুন discount বা payment এ if else শৃঙ্খল সম্পাদনা নয়। Discount interface, EidDiscount নতুন class, checkout অপরিবর্তিত। নতুন payment provider যোগ হলেও checkout flow ছোঁবে না। যেখানে variation বাস্তব সেখানে। একটা case এর জন্য আগাম abstraction YAGNI, over engineering।

L Liskov Substitution, সন্তানকে বাবার জায়গায় বসালে চমক নয়। Square extends Rectangle, setWidth height ও বদলে দেয়, প্রতিশ্রুতি ভাঙে। ReadOnlyRepo extends Repo, save এ throw করে, লঙ্ঘন। Penguin fly throw করে। সমাধান আলাদা shape, immutable design, interface ভাগ, FlyingBird আলাদা। প্রতি inheritance এ জিজ্ঞেস করো, অন্ধভাবে substitute করা যাবে কিনা। Noun এর মিলে inheritance নয়, আচরণের contract এ।

I Interface Segregation, অনেক ছোট interface এক মোটার চেয়ে ভালো। Worker work eat sleep, Robot কে eat sleep এর ভান করতে হয়। Workable Feedable আলাদা, Robot শুধু Workable। Notifier ভাগ করে Email Sms Push sender। এক IRepository ত্রিশ method, সব class কে stub বানাতে হয়, ফাঁদ। Public API আর plugin interface এ বিশেষ জরুরি।

D Dependency Inversion আর Injection। Abstraction এর উপর নির্ভর করো, concretion এর উপর নয়। High level policy interface ঠিক করে, low level detail সেটা বানায়। Dependency নিজে বানিও না, বাইরে থেকে constructor দিয়ে পাঠাও। Checkout এর ভেতরে new StripeGateway লুকিয়ে থাকলে test এ আসল টাকা কাটবে। Constructor এ PaymentGateway নিলে test এ FakeGateway বসে, network ছাড়া checkout পরীক্ষা হয়। Laravel container বা Nest DI wiring করে, constructor injection পছন্দের। সীমানায় interface, external service, database, clock, random। প্রতি DTO র interface লাগে না। Service locator DI র ভান, method এর ভেতরে new, ফাঁদ।

## [bn] Design pattern, সমস্যা, pattern, দাম

Pattern এর নাম বললে সমস্যা আর দামও বলতে হবে, নাহলে নাম বলো না। Strategy, একই কাজের বদলানো যায় এমন উপায়, runtime এ বাছাই। Discount, pricing, shipping standard express pickup, sort comparator। Interface আর class, JavaScript এ function ই strategy হতে পারে। এক variant হলে plain function। এক if এর জন্য strategy factory config overkill।

Observer Pub Sub, অনেকে এক ঘটনায় সাড়া দেয়, মূল অংশ তাদের চেনে না। OrderPlaced event, email stock analytics listener। Laravel event, Node EventEmitter। Broker topic হলে pub sub, publisher subscriber আলাদা। Side effect আলাদাভাবে ব্যর্থ হতে পারলে ভালো। Core transaction এর ধাপে নয়, atomicity লাগে। দাম event spaghetti, কোনটার পর কোনটা খুঁজে পাওয়া কঠিন। Event document করো, unsubscribe, error isolation, ordering ভাবো।

Factory, কোন ধরনের object বানাতে হবে সিদ্ধান্ত এক জায়গায়। PaymentFactory create method অনুযায়ী gateway। Notification sender channel অনুযায়ী। Abstract factory সম্পর্কিত object এর পরিবার। DI container ও factory। সৃষ্টি জটিল বা বারবার হলে লাগবে। সাধারণ new User এর factory নয়। প্রতি class এর factory, factory factory anti pattern।

Singleton, সারা app এ একটাই instance। Config, connection pool, logger সত্যিই একটা। Container singleton scope পছন্দের, হাতে বানানো static নয়। Node module cache singleton এর মতো আচরণ করে। সমালোচনাটাই senior অংশ। Hidden global state, test order dependent, concurrency bug। CurrentUser singleton web server এ বিপর্যয়, এক user এর ডেটা আরেকজনের request এ যাবে। Infrastructure এ container singleton, বদলাতে থাকা business state কখনো global নয়।

Decorator মুড়িয়ে আচরণ যোগ করে, একই interface। CachedRepo DbRepo কে মুড়িয়ে cache দেয়। Logging retry wrapper। Subclass বিস্ফোরণ ছাড়া বাড়ানো যায়। দাম wrapper শৃঙ্খল debug কঠিন। TypeScript decorator syntax আর Decorator pattern এক নয়। Adapter interface অনুবাদ করে। StripeAdapter নিজের PaymentGateway এর চেহারা দেয়। SMS provider বদলালে নতুন adapter ই যথেষ্ট। Vendor type নিজের interface দিয়ে ফাঁস করো না। দুটো গুলিও না। Decorator যোগ করে, Adapter অনুবাদ করে।

Repository data access এর দরজা। Orders findById, save, collection এর মতো interface। SQL ORM business logic থেকে লুকানো। Interface domain এ, Eloquent বা Prisma implementation। Domain object বা DTO ফেরত দাও, query builder সব জায়গায় ফাঁস নয়। Test এ fake in memory repository। জটিল domain বা অনেক data source এ মূল্যবান। সাধারণ CRUD এ ORM সরাসরি সৎ উত্তর। Eloquent এর ডাক শুধু এগিয়ে দেওয়া repository বাড়তি আনুষ্ঠানিকতা, trade-off স্বীকার করো। Generic getAll পুরো table তুলে আনা ফাঁদ। Unit of Work ধারণা রাখো, একসঙ্গে বদলগুলো এক transaction এ commit।

Builder ধাপে ধাপে জটিল object, report builder optional filter section সহ, query builder। দুই field এর object এ builder নয়। Facade জটিল subsystem এর সামনে সহজ মুখ, Laravel Cache Storage facade। সব লুকিয়ে god object বানিও না। Proxy মাঝখানে দাঁড়িয়ে প্রবেশ নিয়ন্ত্রণ করে, lazy load, auth, cache। ORM lazy proxy থেকে N plus one চমক আসতে পারে। MVC Model View Controller আলাদা, Laravel Rails request flow। Fat controller বা fat model হলে logic service এ ঠেলো। DI আগেই শুনেছ, constructor injection container দিয়ে। Pattern বাছো সমস্যা দেখে, তালিকা দেখে নয়। যেটা উদাহরণ দিতে পারবে না সেটার নাম বলো না।

## [en] Interview lines for internals, OOP, SOLID, and patterns

Chaining plus resize at load factor keeps average O of one.

Balanced tree keeps O of log n. B plus tree is the disk version behind database indexes.

Array backed complete tree, O of log n push and pop, O of one peek.

Trie makes prefix lookup depend on prefix length, not data size.

Adjacency list for sparse graphs. Built in stable sort, O of n log n.

Encapsulation protects invariants. Polymorphism removes if else chains by type.

Compose behaviour from small parts. Inherit only for true is a.

One reason to change per class. Controllers stay thin.

New variant, new class behind an interface. Core stays closed.

Subtypes must honour the parent contract. Square and Rectangle is the warning.

Small role interfaces. No forced dummy methods.

Constructor inject interfaces at boundaries. Fakes in tests.

Strategy for runtime selectable algorithms.

Domain events decouple side effects from the core flow.

Factory hides creation branching behind one place.

Container managed singleton for infrastructure. Never global mutable business state.

Decorator adds behaviour by wrapping. Adapter translates interfaces.

Repository where it earns its keep, not ceremony over CRUD.

I pick patterns by problem, not by catalogue.

## [bn] এই লাইনগুলোর মানে

মানে, chaining আর load factor দেখে resize করলে average O of one। Balanced tree log n, B plus tree disk এর জন্য। Heap array তে, push pop log n, peek one। Trie prefix এর দৈর্ঘ্যে খোঁজে। Sparse graph adjacency list, built in stable sort। Encapsulation নিয়ম রক্ষা করে, polymorphism if else তোলে। অংশ জুড়ে বানাও, সত্যি is a হলেই inheritance। বদলের এক কারণ, controller পাতলা। নতুন ধরন নতুন class, মূল বন্ধ। সন্তান বাবার প্রতিশ্রুতি রাখবে। ছোট interface, ফাঁকা method নয়। সীমানায় constructor inject, test এ fake। Strategy runtime বাছাই। Domain event side effect আলাদা রাখে। Factory সৃষ্টি এক জায়গায় লুকায়। Singleton infrastructure এ, business state global নয়। Decorator মুড়িয়ে যোগ, Adapter অনুবাদ। Repository কাজে লাগলে, CRUD এ আনুষ্ঠানিকতা নয়। Pattern সমস্যা দেখে।

## [bn] OS, process, thread, race, deadlock, memory

Process এর নিজের আলাদা memory, নিজের resource, crash আটকে থাকে। বানানো আর switch করা ভারী। PHP FPM প্রতি request এ worker process, Node cluster worker। Thread একই process এর memory ভাগ করে, হালকা, দ্রুত switch, কিন্তু shared state race নীরবে নষ্ট করে। Java Go thread, Node worker threads। Concurrency গঠন, অনেক কাজ সামলানো, interleaved। Node event loop এক thread এ দশ হাজার socket। Parallelism একসঙ্গে চলা, multi core এ। IO bound হলে async event loop। CPU bound হলে thread, process, worker, queue। Node main thread এ image resize সব request আটকে দেয়, worker বা queue তে পাঠাও। API database এর অপেক্ষায় থাকলে async নিখুঁত। Node single threaded বলে scale হয় না, এটা ভুল। Event loop, cluster, load balancer। Shared memory thread এ synchronisation লাগবে, process নিরাপদ কিন্তু ভারী।

Race condition মানে ফল timing এর উপর। Check then act জানালা। দুজন শেষ পণ্য কিনতে গেলে দুজনেই stock আছে দেখতে পারে, দুজনেই জিততে পারে। সমাধান atomicity database এ ঠেলে দাও। একটাই atomic update, stock কমাও যেখানে stock শূন্যের বেশি, rows affected যাচাই, একজনই জিতবে। Unique constraint, transaction আর row lock, optimistic locking version column। Lost update এ version যাচাই, conflict চারশো নয়। Double charge এ idempotency key। Deadlock A এক ধরে দুই এর অপেক্ষা, B দুই ধরে একের অপেক্ষা, চিরদিন। সমাধান consistent lock ordering, timeout, ছোট transaction। Mutex এক holder, semaphore N permit, atomic indivisible ধাপ। Server জুড়ে app lock এর বদলে DB বা atomic operation পছন্দ করো। Shared mutable state, stock, balance, seat, সব জায়গায় এই চিন্তা।

Stack এ function call, local primitive, দ্রুত, return হলেই মুছে যায়। Recursion depth মানেই stack depth, গভীর recursion stack overflow। Heap এ object array, garbage collector unreachable ফেলে দেয়। Leak মানে reachable কিন্তু অকেজো reference ধরে রাখা। Node long lived, unbounded cache, listener, global array দিনের পর দিন জমে OOM crash। প্রতি request log global array তে রাখলে কয়েক দিনে মরবে। PHP per request lifecycle leak লুকায়, Node প্রকাশ করে। সমাধান বড় file stream করো, পুরোটা load নয়। Cache bound করো। Heap snapshot profile করো। GC আছে মানেই memory bug নেই, ভুল।

## [bn] Networking, TCP UDP, HTTP, TLS, DNS, port, realtime

TCP registered mail এর মতো। Connection, ordered, reliable, retransmit, flow আর congestion control। তিন ধাপ handshake, SYN, SYN ACK, ACK। HTTP, WebSocket, database, file transfer, প্রতি byte ঠিকঠাক। UDP রাস্তায় চিৎকার। Datagram, order বা guarantee নেই, overhead কম, handshake নেই। Voice, video, gaming, DNS, তাজা ডেটা, loss চলবে। Voice call এ পুরনো শব্দ দেরিতে এলে সেটা না আসাই ভালো, ছোট gap ভালো। WebRTC UDP ব্যবহার করে। QUIC HTTP three র ভিত্তি, UDP র উপর reliability আবার বানানো। UDP দ্রুত বললেই হবে না, loss আর order trade-off বলতে হবে। সঠিকতা TCP, সময়মতো UDP।

HTTP version। One point one text, keep alive, প্রতি connection এ একবারে এক request, head of line blocking। Two binary, এক connection এ multiplexed stream, header compression HPACK, অনেক asset এক connection এ। Three QUIC UDP র উপর, handshake দ্রুত, প্রতি stream এ loss আলাদা, TCP head of line blocking নেই, mobile network বদলে ভালো। Method মনে রাখো। GET safe idempotent, side effect নিষেধ। PUT replace, idempotent। PATCH partial, idempotent নিশ্চিত নয়। DELETE idempotent, দ্বিতীয়বারও মুছে গেছে। POST create বা action, idempotent নয়, retry তে idempotency key। Status, দুশো ঠিক, দুশো এক তৈরি, দুশো চার body নেই। তিনশো এক permanent redirect, তিনশো দুই temporary, তিনশো চার not modified। চারশো খারাপ request, চারশো এক পরিচয় নেই, চারশো তিন অনুমতি নেই, পার্থক্যটা জানতেই হবে। চারশো চার নেই, চারশো নয় conflict duplicate version, চারশো বাইশ validation। চারশো ঊনত্রিশ rate limit Retry After সহ। পাঁচশো server error, পাঁচশো দুই bad gateway, পাঁচশো তিন unavailable। দুশোর ভেতরে error body নয়। Non idempotent POST অন্ধভাবে retry নয়। GET delete নয়। HTTPS সব জায়গায়, HTTP two বা three server CDN config দিয়ে।

TLS handshake outline। Client hello, server certificate, CA chain আর domain যাচাই, ECDHE key exchange forward secrecy সহ, symmetric session key, encrypted data। Certificate পরিচয় প্রমাণ করে। ECDHE চাবি ঠিক করে। Symmetric crypto ডেটা বহন করে, দ্রুত। TLS load balancer, CDN, বা Nginx এ শেষ হতে পারে। Lets Encrypt automated renewal, expiry alert। Certificate মেয়াদ শেষ হলে app ঠিক থাকলেও site সবার জন্য বন্ধ। HSTS HTTPS বাধ্য করে। Private key server ছাড়ে না, git এ কখনো নয়। HTTPS মানে content বিশ্বাসযোগ্য নয়, transport আর identity নিরাপদ। ভেতরের service call এও ideally HTTPS।

DNS নামকে IP বানায়। A আর AAAA domain থেকে IPv4 IPv6। CNAME alias, MX mail, TXT verification SPF DKIM। TTL cache এর মেয়াদ। Migration এর আগে TTL কমাও, নাহলে বদল ছড়াতে ঘণ্টা লাগবে। URL লিখলে কী হয়, নব্বই second এ বলো। URL parse, DNS browser OS resolver cache সহ, TCP, TLS, HTTP request, CDN edge হয়তো উত্তর দেবে, load balancer, app, cache database, response, browser HTML CSS JavaScript parse, render। প্রতিটা স্তরে cache। HTTP থেকে শুরু করলে অর্ধেক উত্তর বাদ। DNS, TCP, TLS, HTTP, তারপর rendering।

Port service চেনায়। বাইশ SSH, তিপ্পান্ন DNS, আশি HTTP, চারশো তেতাল্লিশ HTTPS। তিন হাজার বা আট হাজার Node dev app convention, নয় হাজার PHP FPM convention। তিন হাজার তিনশো ছয় MySQL, পাঁচ হাজার তিনশো তেতাল্লিশ Postgres, ছয় হাজার তিনশো ঊনআশি Redis, সাতাশ হাজার সতেরো MongoDB। পাঁচ হাজার ছয়শো বাহাত্তর RabbitMQ, নব্বই হাজার নব্বই দুই Kafka, বায়ান্নশো পঁচিশ SMTP, পাঁচশো সাতাশি submission। Reverse proxy Nginx app এর সামনে, TLS, routing, static file, rate limit। Forward proxy client এর সামনে। L4 IP port, L7 URL header cookie। বাইরের জন্য শুধু আশি আর চারশো তেতাল্লিশ খোলা। Database Redis private network এ। Redis internet এ খোলা থাকলে কয়েক ঘণ্টায় crypto miner। Obscure port security নয়, firewall, auth, private network।

Realtime বাছাই। Polling client বারবার জিজ্ঞেস করে। সহজ status, ছোট scale এ চলবে। এক লাখ client প্রতি second এ poll করলে নিজের উপর DDoS, cache backoff ছাড়া নয়। Long polling server request ধরে রাখে ডেটা না আসা পর্যন্ত, legacy realtime। SSE server থেকে client একমুখী stream HTTP র উপর। Notification, feed, order status, LLM token stream। Auto reconnect built in, শুধু text। WebSocket full duplex persistent connection। Chat, presence, collaboration, voice signalling। Stateful, sticky load balancer, server দের মধ্যে pub sub, heartbeat, reconnect backoff। সবকিছুতে WebSocket নয়, stateless HTTP সহজে scale করে। একমুখী push SSE, সত্যি দুমুখী WebSocket।

## [bn] Git, merge, rebase, conflict, revert, reset, PR

Git এ senior এর লক্ষণ অন্যের কাজ না ভাঙা। Merge branch জোড়ে, merge commit থাকে, ইতিহাস যেমন ছিল তেমন। Rebase তোমার commit নতুন ভিত্তির উপর আবার বসায়, সোজা লাইন, hash বদলে যায়। নিজের local feature branch main এর উপর rebase করো PR এর আগে, ইতিহাস পরিষ্কার। PR main এ merge বা squash। Shared public branch rebase কখনো নয়, অন্যরা তার উপর কাজ করেছে। Main rebase নয়, shared এ force push নয়। দরকার হলে force with lease। লম্বা feature branch প্রতিদিন rebase করলে ছোট ছোট conflict, এক বিশাল conflict নয়।

Conflict একই line দুদিকে বদলেছে। Edit করো, resolved চিহ্ন দাও, continue করো। ছোট ঘন integration বিশাল conflict এর চেয়ে ভালো। Cherry pick একটা commit অন্য জায়গায় কপি, hotfix main থেকে release branch এ। নতুন hash তৈরি হয়। Revert নতুন commit দিয়ে উল্টে দেওয়া, নিরাপদ, public, audit trail থাকে। পাঠানো shared ভুলে revert। Reset branch pointer সরানো, soft mixed hard, ইতিহাস নতুন করে লেখা। শুধু local unpushed মেসে reset। Hard reset শেষ উপায়। Reflog হারানো commit বাঁচায়, commit করা প্রায় কিছুই সত্যিই হারায় না। Secret commit হলে সঙ্গে সঙ্গে rotate, ইতিহাস purge। পরের commit এ file মুছলে leak শেষ হয় না।

Branching আর PR practice। Trunk based, ছোট feature branch। ছোট diff, দুশো line মানুষ সত্যিই পড়ে, দুই হাজার line চোখ বুলিয়ে approve করে। PR body তে what, why, how tested, risk, rollback। CI সবুজ, branch protection। Review correctness, security, test দেখে, nit আর blocker আলাদা চিহ্ন। Style যুদ্ধ নয়, ঝুঁকি দেখো। Commit message imperative summary আর why। Squash merge, branch মোছো। Gitflow শুধু release train সত্যিই লাগলে, web SaaS এ trunk based default। লম্বা branch ফাঁদ, secret commit ফাঁদ।

## [en] Interview lines for OS, networking, and Git

Concurrency is structure, parallelism is execution. Match the model to CPU bound versus IO bound.

Push atomicity into the database. Do not check then act in app code.

Stack for calls, heap for objects, garbage collection frees unreachable. Leaks are reachable garbage.

TCP for correctness, UDP for timeliness.

Multiplexing is HTTP two's win. QUIC removes TCP blocking in HTTP three.

Certificate proves identity, ECDHE agrees keys, symmetric crypto carries data.

DNS, TCP, TLS, HTTP, then rendering. Caches at every layer.

Public edge four hundred forty-three only. Data services stay private behind the reverse proxy.

SSE for one way push, WebSocket for true two way realtime. Do not WebSocket everything, stateless HTTP scales easier.

Rebase my branch, merge the PR. Never rewrite shared history.

Revert for shared history, reset only for local.

Small PRs, CI gates, review for risk, not style wars.

## [bn] এই লাইনগুলোর মানে

মানে, concurrency গঠন, parallelism একসঙ্গে চলা, CPU নাকি IO দেখে model। Atomicity database এ, আগে দেখে পরে করা নয়। Stack call এ, heap object এ, leak পৌঁছানো যায় এমন আবর্জনা। সঠিকতা TCP, সময় UDP। HTTP two multiplexing, HTTP three QUIC। Certificate পরিচয়, ECDHE চাবি, symmetric ডেটা। DNS TCP TLS HTTP rendering, প্রতি স্তরে cache। বাইরের দরজা চারশো তেতাল্লিশ, ডেটা service ভেতরে। একমুখী SSE, দুমুখী WebSocket। নিজের branch rebase, PR merge, shared ইতিহাস নয়। Shared এ revert, local এ reset। ছোট PR, CI gate, ঝুঁকি দেখে review।

## [bn] Coding method আর signature problem trace

প্রতিটা coding problem এ ছয় ধাপ। এক restate, নিজের কথায় বলো, input size, duplicate, sorted কিনা, constraint জিজ্ঞেস করো। দুই example হাতে বানাও, একটা edge, empty, single, সব একই। তিন brute force বলো Big O সহ, code না করলেও। চার pattern signal থেকে নাম বলো, নতুন Big O যুক্তি দাও। পাঁচ code, পরিষ্কার নাম, invariant মুখে বলো, চালাক এক line নয়। ছয় test মুখে, example আর edge চালিয়ে দেখাও, ভুল দেখলে ঠিক করো। Done বলে test ছাড়া থামা নয়।

Signature trace গুলো method দিয়ে মনে রাখো, উত্তর মুখস্থ নয়। Two Sum hashing। Longest substring window, abcabcbb উত্তর তিন, empty, সব একই অক্ষর, unicode edge। Merge intervals sort sweep, touching end, nested, unsorted input। Number of islands flood fill, land পেলে DFS দিয়ে পুরো island ডুবিয়ে দাও, count বাড়াও, diagonal connected নয়, চার দিক, বড় grid এ recursion depth। Course schedule topo Kahn, indegree, বাকি থাকলে cycle, self loop, disconnected। Coin change DP, greedy ব্যর্থ উদাহরণ সহ, impossible হলে বিয়োগ এক। Kth largest min heap size K, K এক, K n, duplicate। Valid parentheses stack, বন্ধনী আগে এলে, unclosed, ভুল জোড়া। Rotated binary search sorted অর্ধেক পরীক্ষা, rotation নেই, duplicate, single element। LRU map doubly linked list, existing key update, missing get, capacity এক। Recursion মানে base case, ছোট একই problem, combine। Base না থাকলে stack overflow। Memoisation top down cache, tabulation bottom up table, একই DP, পাঠযোগ্য যেটা বাছো। JavaScript PHP method এর লুকানো খরচ মনে রাখো। Includes loop এ n square। Shift n। Sort comparator ছাড়া string sort। PHP in array n, isset map one। JSON parse size অনুযায়ী। Regex catastrophic backtracking খারাপ input এ।

## [bn] Hostile follow-up, চাপের প্রশ্নের জন্য প্রস্তুতি

এবার চাপের প্রশ্ন। Interviewer তোমার complexity, pattern, design সিদ্ধান্ত আক্রমণ করবে। তুমি সংখ্যা, উদাহরণ, trade-off দিয়ে উত্তর দেবে। প্রতিটা প্রশ্ন English এ, উত্তর English এ, তারপর বাংলায় কেন।

## [en] Hostile follow-up one

Interviewer asks. Your solution is O of n squared. It passes the tests. Why are you rewriting it?

You say. Because the tests are small and production is not. At n equals one hundred thousand, n squared is ten billion operations and it will time out. The constraint tells me the budget before I code. With a hash map I get O of n time for O of n space, and I can say exactly what I traded.

## [bn] কেন এই উত্তর

কারণ test pass করা আর scale এ টেকা আলাদা। n এর সংখ্যা দিয়ে বললে যুক্তি অটুট। Trade-off নাম ধরে বলা senior লক্ষণ।

## [en] Hostile follow-up two

Interviewer asks. Just sort it and use two pointers for two sum. Why bring a hash map into this?

You say. Sorting costs O of n log n and changes the original indexes, which the problem asks me to return. Hashing is one pass, O of n, and remembers indexes. If the input were already sorted and indexes did not matter, two pointers would win on space. The signal decides, not habit.

## [bn] কেন এই উত্তর

কারণ তুমি বিকল্পকে ছোট করলে না, শর্ত বললে। Index লাগবে কিনা, sorted কিনা, এই শর্তেই pattern বাছাই।

## [en] Hostile follow-up three

Interviewer asks. Greedy works on my coin example. One, two, five, amount eleven. Why write DP at all?

You say. Because greedy needs proof, and one example is not proof. With coins one, three, four and amount six, greedy takes four, one, one, three coins, while three plus three is two coins. DP defines the state, recurrence, and base case, so it is correct for arbitrary coins. I use greedy only when I can justify the exchange argument.

## [bn] কেন এই উত্তর

কারণ counterexample একটাই যথেষ্ট। চার এক এক বনাম তিন তিন, সংখ্যা দিয়ে দেখালে তর্ক শেষ।

## [en] Hostile follow-up four

Interviewer asks. A binary search tree is O of log n. Everyone knows that. Why do you keep adding the word balanced?

You say. Because inserting sorted values one, two, three, four, five into a plain BST degenerates it into a linked list, and search becomes O of n. Balanced trees like AVL and Red Black rotate to guarantee log n. And on disk, a B plus tree is wide and shallow so each level is few page reads. The word balanced is the whole guarantee.

## [bn] কেন এই উত্তর

কারণ সবার জানা কথাটাই এখানে ফাঁদ। Sorted insert উদাহরণ এক লাইনে ভুল ভাঙে। B plus tree যোগ করায় database সংযোগ তৈরি হলো।

## [en] Hostile follow-up five

Interviewer asks. Singleton is a design pattern, it is in the book. Why are you criticising a standard pattern?

You say. I am criticising global mutable business state, not the book. A container managed singleton for a connection pool or config is fine. A current user singleton in a web server leaks users across requests and makes tests order dependent. Patterns solve problems at a price. I name the problem and the price, or I do not name the pattern.

## [bn] কেন এই উত্তর

কারণ বইয়ের নামে অন্ধ সমর্থন নয়, আবার পুরো বাতিলও নয়। Current user উদাহরণ বিপদটা ছবির মতো দেখায়।

## [en] Hostile follow-up six

Interviewer asks. Repository over Eloquent, always. Clean architecture. Why would you ever skip it?

You say. When it only forwards calls, it is ceremony, not architecture. For simple CRUD, Eloquent directly is honest and faster to change. I add a repository when the domain is complex, there are multiple data sources, or I need a fake for service tests. The trade-off is the answer, not the layer count.

## [bn] কেন এই উত্তর

কারণ always শব্দটাই ভুল। কখন লাগবে শর্ত দিয়ে বললে বিচারবুদ্ধি দেখায়। Ceremony শব্দটা মনে রাখো।

## [en] Hostile follow-up seven

Interviewer asks. Two buyers, one item left. Your code checks stock, then decrements. Walk me through the failure, slowly.

You say. Both requests read stock equals one. Both pass the check. Both decrement. We sold one item twice. The fix is to push atomicity into the database, one conditional update that decrements only where stock is greater than zero, and check rows affected. Exactly one wins. Check then act in app code is the race window.

## [bn] কেন এই উত্তর

কারণ ধীরে হেঁটে দেখানোই এখানে পরীক্ষা। দুজনেই পড়ল, দুজনেই পাশ, দুজনেই কমালো। তারপর atomic update।

## [en] Hostile follow-up eight

Interviewer asks. Node is single threaded. It cannot scale. Why is your API built on it?

You say. Single threaded describes the event loop, not the deployment. For IO bound work, one thread handles many waiting sockets without thread overhead. CPU bound work goes to worker threads or a queue, and I run multiple processes behind a load balancer. The model matches the workload. Image resizing on the main thread would be the mistake, not Node.

## [bn] কেন এই উত্তর

কারণ তুমি model আর deployment আলাদা করলে। IO বনাম CPU ভাগটা উত্তর সম্পূর্ণ করে।

## [en] Hostile follow-up nine

Interviewer asks. Rebase everything, keep history linear and beautiful. Your team merged a shared branch yesterday. Rebase that too?

You say. No. I rebase my own local branch before the pull request. Once a branch is shared and others have built on it, rebasing rewrites hashes and breaks their work. Shared history gets merged, and a bad shared change gets reverted, not reset. Beautiful history is not worth breaking teammates.

## [bn] কেন এই উত্তর

কারণ সৌন্দর্য বনাম দলের কাজ, দল জেতে। Revert বনাম reset পার্থক্য একসঙ্গে এসে গেল।

## [en] Hostile follow-up ten

Interviewer asks. You do not know this problem. You have never seen it. What do you do for the next twenty minutes?

You say. I restate it, clarify constraints, and work a tiny example by hand. I state the brute force and its Big O out loud, then look for the signal, sorted, contiguous, pair, dependency, top K, and name the pattern it suggests. Then I code cleanly and test edge cases aloud. Silence looks stuck. Narrating the search is the skill being tested.

## [bn] কেন এই উত্তর

কারণ অজানা problem এ পদ্ধতিই উত্তর। ছয় ধাপ মুখে বললে interviewer তোমার চিন্তা দেখতে পায়। নীরবতা এখানে সবচেয়ে বড় ব্যর্থতা।

## [bn] শেষ recap আর practice

শেষবার toolbox টা বলি। উপরে চৌদ্দ pattern আর LRU, signal দেখে ধরো। Hash, two pointers, window, prefix, binary, stack, fast slow, tree, heap, intervals, graph, backtracking, DP, greedy। মাঝখানে internals, hash bucket resize, balanced B plus tree, heap array, trie prefix। Workbench এ OOP চার খুঁটি, composition, SOLID, Strategy Observer Factory Singleton Decorator Adapter Repository DI। মেঝেতে CS, process thread, race atomic update, stack heap GC, TCP UDP, HTTP two multiplexing three QUIC, TLS, DNS URL journey, port, WebSocket SSE polling, Git। সোনার বিনিময় জায়গা দিয়ে সময়। সোনার প্রশ্ন n কত।

Practice এখন। প্রতিটা pattern এ একটা করে problem method দিয়ে বলো, restate example brute pattern code edge। Two Sum, longest substring, merge intervals, islands, course schedule, coin change, LRU হাতে trace করো। SOLID প্রতি অক্ষরে এক উদাহরণ আর এক লঙ্ঘন বলো, Square Rectangle তৈরি রাখো। URL journey নব্বই second এ বলো। Port মুখস্থ বলো, আশি, চারশো তেতাল্লিশ, বাইশ, পাঁচ হাজার তিনশো তেতাল্লিশ, তিন হাজার তিনশো ছয়, ছয় হাজার তিনশো ঊনআশি। Hostile প্রশ্ন জোরে বলো। Whiteboard এ বা মুখে, নোট ছাড়া বলতে পারলেই তৈরি।
