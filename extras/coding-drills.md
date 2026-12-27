# Coding Drills: Worked → Completion → Blank (15 Patterns)

**Nav:** [README](../README.md) · [Question Bank](../question-bank.md) · [Mock Interviews](mock-interviews.md)

## 🇧🇩 আগে বাংলায়: fading পদ্ধতিটা কী

সমাধান দেখলে মনে হয় "বুঝেছি": কিন্তু interview-তে খালি editor দেখলে আটকে যাও। কারণ দেখা আর মনে করা এক জিনিস নয়। এই ফাইলে প্রতিটা pattern তিন ধাপে সাজানো (**fading** = সাহায্য আস্তে আস্তে কমানো):

1. **Worked (সম্পূর্ণ সমাধান):** পড়ো, প্রতিটা line কেন আছে মুখে বলো। তারপর বন্ধ করো।
2. **Completion (অর্ধেক):** মূল ধাপগুলো মুছে দেওয়া। নিজে পূরণ করো, timer ১০ মিনিট।
3. **Blank (খালি):** একই pattern-এর নতুন প্রশ্ন, কোনো সাহায্য নেই। Timer ২০ মিনিট, মুখে বলতে বলতে।

এক ধাপে আটকালে আগের ধাপে ফিরে যাও: এটা পিছিয়ে যাওয়া না, এটাই পদ্ধতি। ১৫টা pattern শেষ মানে ১৫টা প্রশ্ন মুখস্থ নয়; মানে ১৫ ধরনের প্রশ্ন **চেনা**: interview-র বেশিরভাগ coding প্রশ্ন এই ১৫টার কোনো না কোনো রূপ।

সব সমাধান JavaScript-এ (তোমার stack)। প্রতিটার শেষে complexity আর বাংলা intuition এক লাইনে।

## English summary

Fifteen coding patterns taught by fading: a fully worked solution, a completion version with the key steps removed, and a blank variant problem with tests and a timer. Each pattern states its recognition signal, Bangla intuition, and time/space complexity. Solutions are in collapsible blocks so you attempt before you peek.

**How to run a pattern (45 min):** worked 10 min (read + explain aloud) → completion 10 min → blank 20 min → check tests, log mistakes 5 min. Redo the blank version after 3 days and 7 days; if it fails then, the pattern was recognised, not learned.

---

## 1. Hash Map: complement lookup (Two Sum)

**Signal:** "find a pair / have I seen this before / count occurrences" in an unsorted array.
**বাংলা intuition:** খাতায় লিখে রাখো কাকে দেখেছ; দরকারের সময় খাতা দেখো, পুরো ঘর আবার খুঁজো না।

<details><summary>Worked solution: twoSum(nums, target)</summary>

```js
function twoSum(nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
twoSum([2, 7, 11, 15], 9); // [0, 1]
```

Check the complement **before** inserting the current value, so an element never pairs with itself (`[3,3], 6` still works: first 3 stored, second 3 finds it).
</details>

**Completion (fill the blanks):**

```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = /* ___ */;
    if (/* ___ */) return [/* ___ */, i];
    seen.set(/* ___ */, i);
  }
  return [];
}
```

**Blank variant (20 min):** `firstDuplicate(nums)`: return the first value that appears twice, or `null`. Tests: `[2,1,3,1,2] → 1`, `[1,2,3] → null`, `[] → null`.

**Complexity:** O(n) time, O(n) space. Brute force pair-checking is O(n²): say both numbers in the interview.

---

## 2. Two Pointers: sorted pair sum

**Signal:** sorted array + pair/triplet, or palindrome, or "move from both ends".
**বাংলা intuition:** দুই প্রান্ত থেকে দুজন এগিয়ে আসে; যোগফল বড় হলে ডানের জন পিছায়, ছোট হলে বাঁয়ের জন এগোয়।

<details><summary>Worked solution: pairSumSorted(nums, target)</summary>

```js
function pairSumSorted(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;   // need a bigger sum
    else right--;               // need a smaller sum
  }
  return [];
}
pairSumSorted([1, 2, 4, 7, 11], 9); // [1, 3]  (2 + 7)
```

Each step discards one element forever: that is why it is O(n), not O(n²). Only valid because the array is sorted; say that condition out loud.
</details>

**Completion:**

```js
function pairSumSorted(nums, target) {
  let left = 0, right = /* ___ */;
  while (/* ___ */) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) /* ___ */; else /* ___ */;
  }
  return [];
}
```

**Blank variant (20 min):** `isPalindrome(s)` ignoring case and non-alphanumeric characters. Tests: `"Race car" → true`, `"hello" → false`, `"" → true`.

**Complexity:** O(n) time, O(1) space.

---

## 3. Sliding Window: longest substring without repeats

**Signal:** "longest/shortest subarray or substring with condition X" on contiguous data.
**বাংলা intuition:** জানালা ডানে বাড়াও; নিয়ম ভাঙলে বাঁ দিক থেকে ছোট করো: জানালা কখনো পেছনে যায় না।

<details><summary>Worked solution: lengthOfLongestSubstring(s)</summary>

```js
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map(); // char -> last index
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1; // shrink past the duplicate
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
lengthOfLongestSubstring("abcabcbb"); // 3 ("abc")
lengthOfLongestSubstring("bbbbb");    // 1
```

The `>= left` guard matters: a duplicate **outside** the current window must not move `left` backwards.
</details>

**Completion:**

```js
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (/* duplicate inside window? */) left = /* ___ */;
    lastSeen.set(ch, right);
    best = Math.max(best, /* window size */);
  }
  return best;
}
```

**Blank variant (20 min):** `maxWindowSum(nums, k)`: maximum sum of any contiguous subarray of length exactly k. Tests: `[2,1,5,1,3,2], 3 → 9`, `[1,2], 2 → 3`. (Fixed window: add entering, subtract leaving.)

**Complexity:** O(n) time, O(min(n, alphabet)) space.

---

## 4. Prefix Sum: subarray sum equals K

**Signal:** count/find subarrays with a given sum, especially with negative numbers (sliding window breaks with negatives: say why).
**বাংলা intuition:** শুরু থেকে যোগফলের খাতা রাখো; দুই জায়গার যোগফলের বিয়োগফলই মাঝের অংশের যোগফল।

<details><summary>Worked solution: subarraySum(nums, k) (count)</summary>

```js
function subarraySum(nums, k) {
  const counts = new Map([[0, 1]]); // prefix sum -> times seen
  let prefix = 0, total = 0;
  for (const n of nums) {
    prefix += n;
    total += counts.get(prefix - k) || 0; // subarrays ending here summing to k
    counts.set(prefix, (counts.get(prefix) || 0) + 1);
  }
  return total;
}
subarraySum([1, 1, 1], 2); // 2
subarraySum([1, -1, 0], 0); // 3
```

Seed `{0: 1}` so a subarray starting at index 0 is counted. Query before inserting, same reason as Two Sum.
</details>

**Completion:**

```js
function subarraySum(nums, k) {
  const counts = new Map([[/* ___ */, /* ___ */]]);
  let prefix = 0, total = 0;
  for (const n of nums) {
    prefix += n;
    total += counts.get(/* ___ */) || 0;
    counts.set(prefix, (counts.get(prefix) || 0) + 1);
  }
  return total;
}
```

**Blank variant (20 min):** `rangeSumQueries(nums, queries)`: preprocess once, answer many `[l, r]` inclusive sum queries in O(1) each. Tests: nums `[3,1,4,1,5]`, queries `[[0,2],[1,3],[0,4]] → [8,6,14]`.

**Complexity:** O(n) time, O(n) space.

---

## 5. Binary Search on the Answer

**Signal:** "minimum capacity / maximum minimum / smallest X such that feasible", and feasibility is monotonic (if X works, X+1 works).
**বাংলা intuition:** উত্তরটা আন্দাজ করে যাচাই করো; যাচাই সহজ হলে আন্দাজ অর্ধেক করে কমাও: উত্তর খোঁজা নয়, উত্তরের সীমানা খোঁজা।

<details><summary>Worked solution: minShipCapacity(weights, days)</summary>

```js
function minShipCapacity(weights, days) {
  const feasible = (cap) => {
    let used = 1, load = 0;
    for (const w of weights) {
      if (load + w > cap) { used++; load = 0; }
      load += w;
    }
    return used <= days;
  };
  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (feasible(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
}
minShipCapacity([1,2,3,4,5,6,7,8,9,10], 5); // 15
```

State the monotonicity sentence in the interview before coding: "If capacity C ships in time, any larger capacity also does: so I can binary search the smallest feasible C."
</details>

**Completion:**

```js
function minShipCapacity(weights, days) {
  const feasible = (cap) => { /* greedy day count, return used <= days */ };
  let lo = /* smallest possible */, hi = /* largest needed */;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (feasible(mid)) /* ___ */; else /* ___ */;
  }
  return lo;
}
```

**Blank variant (20 min):** classic `searchRotated(nums, target)`: binary search in a rotated sorted array, return index or -1. Tests: `[4,5,6,7,0,1,2], 0 → 4`, same array, `3 → -1`.

**Complexity:** O(n log(sum)) time, O(1) space.

---

## 6. Monotonic Stack: next greater element

**Signal:** "next greater/smaller", daily temperatures, histogram, span problems.
**বাংলা intuition:** যারা এখনো বড় কাউকে পায়নি, তারা লাইনে দাঁড়িয়ে থাকে; বড় কেউ এলেই পেছনের ছোটরা সবাই উত্তর পেয়ে যায়।

<details><summary>Worked solution: nextGreater(nums)</summary>

```js
function nextGreater(nums) {
  const res = new Array(nums.length).fill(-1);
  const stack = []; // indices, values decreasing
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      res[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return res;
}
nextGreater([2, 1, 2, 4, 3]); // [4, 2, 4, -1, -1]
```

Store **indices**, not values: you need positions for the answer and for distance variants. Each index is pushed and popped once: O(n) total, which is the sentence interviewers listen for.
</details>

**Completion:**

```js
function nextGreater(nums) {
  const res = new Array(nums.length).fill(-1);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (/* stack top is smaller than nums[i] */) {
      res[/* ___ */] = nums[i];
    }
    stack.push(/* ___ */);
  }
  return res;
}
```

**Blank variant (20 min):** `dailyTemperatures(temps)`: days to wait for a warmer day, 0 if none. Tests: `[73,74,75,71,69,72,76,73] → [1,1,4,2,1,1,0,0]`.

**Complexity:** O(n) time, O(n) space.

---

## 7. Fast & Slow Pointers: linked list middle / cycle

**Signal:** linked list middle, cycle detection, nth from end: without knowing the length.
**বাংলা intuition:** একজন দ্বিগুণ গতিতে দৌড়ায়; সে শেষে পৌঁছালে ধীরজন ঠিক মাঝখানে। চক্র থাকলে দ্রুতজন ধীরজনকে পেছন থেকে ধরে ফেলবে।

<details><summary>Worked solution: middleNode(head) and hasCycle(head)</summary>

```js
function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // for even length, the second middle
}
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```

Guard is `fast && fast.next`: checking only `fast` crashes on **odd**-length lists (`fast` lands on the last node, `fast.next` is null, then `.next` fails). Name that edge case before the interviewer does.
</details>

**Completion:**

```js
function hasCycle(head) {
  let slow = head, fast = head;
  while (/* ___ */) {
    slow = slow.next;
    fast = /* ___ */;
    if (/* ___ */) return true;
  }
  return false;
}
```

**Blank variant (20 min):** `reverseList(head)` iterative, O(1) extra space. Test: `1→2→3→null` becomes `3→2→1→null`; single node and empty list must work.

**Complexity:** O(n) time, O(1) space.

---

## 8. BFS: shortest path in a grid

**Signal:** shortest path / minimum steps in an unweighted graph or grid; level-by-level anything.
**বাংলা intuition:** পানিতে ঢিল ছুড়লে ঢেউ সব দিকে সমান গতিতে ছড়ায়: যেখানে আগে পৌঁছায়, সেটাই সবচেয়ে কাছের রাস্তা।

<details><summary>Worked solution: shortestPath(grid) 0 = open, 1 = wall, top-left to bottom-right</summary>

```js
function shortestPath(grid) {
  const rows = grid.length, cols = grid[0].length;
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return -1;
  const queue = [[0, 0, 1]]; // r, c, distance (cells)
  const visited = new Set(["0,0"]);
  let head = 0; // index pointer instead of shift(): shift is O(n)
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (head < queue.length) {
    const [r, c, d] = queue[head++];
    if (r === rows - 1 && c === cols - 1) return d;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc, key = nr + "," + nc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      if (grid[nr][nc] === 1 || visited.has(key)) continue;
      visited.add(key);
      queue.push([nr, nc, d + 1]);
    }
  }
  return -1;
}
shortestPath([[0,0,0],[1,1,0],[0,0,0]]); // 5
```

Mark visited **when enqueueing**, not when dequeuing: otherwise the same cell enters the queue many times. BFS guarantees the first arrival is shortest only because every step costs 1; weighted edges need Dijkstra. Say that boundary.
</details>

**Completion:**

```js
function shortestPath(grid) {
  const rows = grid.length, cols = grid[0].length;
  const queue = [[0, 0, 1]];
  const visited = new Set(["0,0"]);
  let head = 0;
  while (head < queue.length) {
    const [r, c, d] = queue[head++];
    if (/* reached target */) return d;
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      /* bounds, wall, visited checks; then mark + push with d + 1 */
    }
  }
  return -1;
}
```

**Blank variant (20 min):** `levelOrder(root)`: binary tree values level by level as nested arrays. Test: tree `3,9,20,null,null,15,7` → `[[3],[9,20],[15,7]]`.

**Complexity:** O(rows × cols) time and space.

---

## 9. Backtracking: subsets

**Signal:** "all combinations / permutations / subsets", constraint satisfaction (N-queens, word search).
**বাংলা intuition:** প্রতিটা সিদ্ধান্তে দুটো রাস্তা: নেব, নেব না। এক রাস্তা ঘুরে এসে পিছিয়ে অন্য রাস্তা। পিছানোর সময় আগের পছন্দ মুছে ফেলতে ভুলো না।

<details><summary>Worked solution: subsets(nums)</summary>

```js
function subsets(nums) {
  const result = [], path = [];
  function dfs(start) {
    result.push([...path]); // every node is a valid subset
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);    // choose
      dfs(i + 1);            // explore
      path.pop();            // un-choose
    }
  }
  dfs(0);
  return result;
}
subsets([1, 2, 3]);
// [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]
```

Copy the path (`[...path]`) when recording: pushing the same array reference makes every result identical. Classic bug; naming it scores points.
</details>

**Completion:**

```js
function subsets(nums) {
  const result = [], path = [];
  function dfs(start) {
    result.push(/* copy of path */);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(/* ___ */);
      /* un-choose */;
    }
  }
  dfs(0);
  return result;
}
```

**Blank variant (20 min):** `permute(nums)`: all permutations of distinct numbers. Tests: `[1,2,3]` → 6 permutations; `[1]` → `[[1]]`. (Hint you must earn: track used indices.)

**Complexity:** O(n · 2ⁿ) time, O(n) recursion depth (excluding output).

---

## 10. Top-K: frequency + bucket sort

**Signal:** "top k frequent / kth largest / most common": full sort O(n log n) is the brute force to beat or justify.
**বাংলা intuition:** আগে গুনে নাও কে কতবার এসেছে, তারপর সংখ্যা অনুযায়ী বাক্সে সাজাও: সবচেয়ে ভরা বাক্স থেকে তুললেই top-k।

<details><summary>Worked solution: topKFrequent(nums, k)</summary>

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);
  const result = [];
  for (let c = buckets.length - 1; c >= 0 && result.length < k; c--) {
    result.push(...buckets[c]);
  }
  return result.slice(0, k);
}
topKFrequent([1, 1, 1, 2, 2, 3], 2); // [1, 2]
```

Bucket index = frequency, max frequency ≤ n, so buckets are O(n). Alternative to name: min-heap of size k, O(n log k): better when k ≪ n and data streams.
</details>

**Completion:**

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  const buckets = Array.from({ length: /* ___ */ }, () => []);
  for (const [num, count] of freq) buckets[/* ___ */].push(num);
  const result = [];
  for (let c = buckets.length - 1; c >= 0 && result.length < k; c--) {
    result.push(...buckets[c]);
  }
  return result.slice(0, k);
}
```

**Blank variant (20 min):** `kthLargest(nums, k)` without full sort (quickselect or heap: implement one). Tests: `[3,2,1,5,6,4], 2 → 5`; `[3,2,3,1,2,4,5,5,6], 4 → 4`.

**Complexity:** O(n) time, O(n) space.

---

## 11. DP 1D: house robber (take / skip)

**Signal:** sequential decisions where each choice blocks the next; "maximum sum with constraint".
**বাংলা intuition:** প্রতিটা বাড়িতে দুটো হিসাব: নিলে আগেরটা বাদ, না নিলে আগের হিসাবই থাকে। বড়টা রাখো, এগিয়ে যাও।

<details><summary>Worked solution: rob(nums)</summary>

```js
function rob(nums) {
  let prev2 = 0; // best up to i-2
  let prev1 = 0; // best up to i-1
  for (const n of nums) {
    const cur = Math.max(prev1, prev2 + n); // skip n, or take n
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
rob([2, 7, 9, 3, 1]); // 12  (2 + 9 + 1)
```

Say the recurrence before the code: `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`. Then note only two previous values are needed, so the array collapses to two variables.
</details>

**Completion:**

```js
function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const n of nums) {
    const cur = Math.max(/* skip */, /* take */);
    prev2 = /* ___ */;
    prev1 = /* ___ */;
  }
  return prev1;
}
```

**Blank variant (20 min):** `climbStairs(n)`: 1 or 2 steps at a time, count ways; then state how it changes if 3-step jumps are allowed. Tests: `2 → 2`, `3 → 3`, `5 → 8`.

**Complexity:** O(n) time, O(1) space.

---

## 12. DP: coin change (unbounded)

**Signal:** minimum coins / ways to reach a target with reusable items; greedy fails ([1,3,4], amount 6: greedy 4+1+1, optimal 3+3: use this counterexample).
**বাংলা intuition:** ছোট অঙ্কের উত্তর আগে বের করে খাতায় রাখো; বড় অঙ্ক মানে একটা coin + বাকি অঙ্কের খাতার উত্তর।

<details><summary>Worked solution: coinChange(coins, amount)</summary>

```js
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
coinChange([1, 2, 5], 11); // 3  (5 + 5 + 1)
coinChange([2], 3);        // -1
```

Define `dp[a]` in words first: "fewest coins to make amount a". Infinity = unreachable; the final check converts it to -1.
</details>

**Completion:**

```js
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(/* ___ */);
  dp[0] = /* ___ */;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) dp[a] = Math.min(dp[a], /* ___ */);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

**Blank variant (20 min):** `uniquePaths(m, n)`: grid paths moving only right/down. Tests: `3,2 → 3`; `3,3 → 6`; `1,1 → 1`.

**Complexity:** O(amount × coins) time, O(amount) space.

---

## 13. Intervals: merge overlapping

**Signal:** meetings, bookings, ranges that overlap; "can attend all / minimum rooms".
**বাংলা intuition:** শুরুর সময় অনুযায়ী সাজালে, মিল আছে কিনা শুধু আগেরটার শেষের সাথে মেলালেই হয়।

<details><summary>Worked solution: mergeIntervals(intervals)</summary>

```js
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [[...sorted[0]]]; // copy, so the caller's arrays are not changed
  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = sorted[i];
    if (start <= last[1]) last[1] = Math.max(last[1], end); // overlap: extend
    else merged.push([start, end]);                          // gap: new interval
  }
  return merged;
}
mergeIntervals([[1,3],[2,6],[8,10],[15,18]]); // [[1,6],[8,10],[15,18]]
```

Sorting is the whole trick: after sorting by start, one pass suffices. Clarify with the interviewer whether touching intervals `[1,2],[2,3]` merge; that is a clarifying-question point, not a guess.
</details>

**Completion:**

```js
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => /* ___ */);
  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = sorted[i];
    if (/* overlaps last */) last[1] = /* ___ */;
    else merged.push([start, end]);
  }
  return merged;
}
```

**Blank variant (20 min):** `canAttendAll(intervals)`: true if no two meetings overlap. Tests: `[[0,30],[5,10],[15,20]] → false`; `[[7,10],[2,4]] → true`.

**Complexity:** O(n log n) time (the sort), O(n) space.

---

## 14. Union-Find: connected components

**Signal:** groups/connections merging over time, "are these connected", network/accounts merging, cycle in undirected graph.
**বাংলা intuition:** প্রতিটা দলের একজন নেতা থাকে। দুই দল মিশলে এক নেতা অন্য নেতার অধীনে যায়। একই নেতা মানে একই দল।

<details><summary>Worked solution: countComponents(n, edges)</summary>

```js
function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path compression
      x = parent[x];
    }
    return x;
  }
  let components = n;
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);
    if (ra !== rb) { parent[ra] = rb; components--; }
  }
  return components;
}
countComponents(5, [[0,1],[1,2],[3,4]]); // 2
```

Start with n components; each successful union reduces the count by exactly 1. Path compression alone makes find O(log n) amortised. Add union by size or rank to reach near-O(1), O(α(n)); name both.
</details>

**Completion:**

```js
function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }
  let components = n;
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);
    if (/* different groups */) { /* union */; components--; }
  }
  return components;
}
```

**Blank variant (20 min):** `hasRedundantEdge(n, edges)`: return the first edge that connects two already-connected nodes, else `null`. Tests: `n=3, [[0,1],[1,2],[2,0]] → [2,0]`; `n=2, [[0,1]] → null`.

**Complexity:** O(n + edges · log n) amortised with path compression only; O(n + edges · α(n)) ≈ O(n + edges) if you also union by size. O(n) space.

---

## 15. Trie: prefix search (autocomplete)

**Signal:** prefix matching, autocomplete, dictionary word search, "starts with".
**বাংলা intuition:** শব্দগুলোকে গাছের ডালের মতো সাজাও: একই শুরু মানে একই ডাল ভাগ করে নেয়, তাই prefix খোঁজা মানে ডাল ধরে হাঁটা।

<details><summary>Worked solution: Trie with insert / search / startsWith</summary>

```js
class Trie {
  constructor() { this.root = {}; }
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node[ch]) node[ch] = {};
      node = node[ch];
    }
    node.isEnd = true;
  }
  #walk(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node[ch]) return null;
      node = node[ch];
    }
    return node;
  }
  search(word) {
    const node = this.#walk(word);
    return !!node && !!node.isEnd;
  }
  startsWith(prefix) {
    return this.#walk(prefix) !== null;
  }
}
const t = new Trie();
t.insert("apple");
t.search("apple");    // true
t.search("app");      // false (prefix, not a stored word)
t.startsWith("app");  // true
```

The `isEnd` flag is the whole distinction between `search` and `startsWith`: that sentence is the interview answer. Connect it to autocomplete: walk to the prefix node, then DFS collect words below it, cap results at k.
</details>

**Completion:**

```js
class Trie {
  constructor() { this.root = {}; }
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node[ch]) node[ch] = /* ___ */;
      node = node[ch];
    }
    node.isEnd = /* ___ */;
  }
  search(word) { /* walk; true only if node exists AND isEnd */ }
  startsWith(prefix) { /* walk; true if node exists */ }
}
```

**Blank variant (20 min):** `autocomplete(words, prefix, k)`: build a Trie, return up to k words with the prefix. Tests: words `["apple","app","apply","banana"]`, prefix `"app"`, k=2 → 2 of `["app","apple","apply"]` (any order, state it).

**Complexity:** insert/search O(word length); space O(total characters stored).

---

## Pattern recognition table (60-second review)

| If the problem says… | Reach for | Pattern # |
|---|---|---|
| Pair / seen before / count occurrences | Hash map | 1 |
| Sorted array, pair, palindrome | Two pointers | 2 |
| Longest/shortest contiguous with condition | Sliding window | 3 |
| Subarray sum, negatives present | Prefix sum + map | 4 |
| Minimum X such that feasible | Binary search on answer | 5 |
| Next greater/smaller, temperatures | Monotonic stack | 6 |
| Linked list middle/cycle, unknown length | Fast & slow pointers | 7 |
| Shortest path, unweighted, levels | BFS | 8 |
| All subsets/permutations/combinations | Backtracking | 9 |
| Top k / kth largest | Bucket or heap | 10 |
| Take/skip sequential decisions | DP 1D | 11 |
| Min coins / ways to reach target | DP unbounded | 12 |
| Overlapping ranges/meetings | Sort + merge intervals | 13 |
| Groups merging, connectivity | Union-Find | 14 |
| Prefix / autocomplete / dictionary | Trie | 15 |

**বাংলা সারাংশ:** প্রশ্ন শুনে আগে pattern চেনো, তারপর code। Pattern চেনা গেলে অর্ধেক সমাধান হয়ে যায়: বাকিটা শুধু যত্নে লেখা আর edge case test করা।

## Drill log (copy per pattern)

```text
Pattern #: ___  Worked read+explained: [date]  Completion (≤10 min): [date, pass/fail]
Blank (≤20 min): [date, pass/fail]  Redo +3d: [ ]  Redo +7d: [ ]
Mistake made: ____   Edge case missed: ____
```
