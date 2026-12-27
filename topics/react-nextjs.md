# React + Next.js Masterclass — From Zero to Senior Interview

⬅ [README](../README.md) · [Visual poster](../visuals/react-nextjs.md) · [Glossary](../glossary-bangla.md) · Prev: [Node.js + TypeScript](node-typescript.md) · Next: [API + Auth + Security](api-auth-security.md) ➡

**সূচিপত্র (Contents)**

- [Part 1 — JavaScript Core](#part-1--javascript-core)
- [Part 2 — React Mental Model](#part-2--react-mental-model)
- [Part 3 — Hooks Deep Dive](#part-3--hooks-deep-dive)
- [Part 4 — State Management: The Senior Decision](#part-4--state-management-the-senior-decision)
- [Part 5 — Next.js (App Router)](#part-5--nextjs-app-router)
- [Part 6 — Performance](#part-6--performance)
- [Part 7 — Browser Internals & Security Basics](#part-7--browser-internals--security-basics)
- [Part 8 — Vue Comparison](#part-8--vue-comparison)
- [Drills — Do Without Looking, Then Check](#drills--do-without-looking-then-check)
- [Exit Checklist — React / Next.js](#exit-checklist--react--nextjs)


> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/react-nextjs.md) · 🏠 Memory palace room: **Theatre Stage** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["State to render"] --> B["Hooks and state homes"] --> C["Next.js caching"] --> D["Say the interview line"]
```


> For a 5+ year full-stack engineer (React / Next.js / Node / Laravel). Simple, clear English. Every hard word is explained the first time.
> **How to use:** Read in order, each part needs the part before it. Say the **Interview line** out loud. Do the drills at the end without looking, then check answers. Finish with the exit checklist.
> **Learning order:** 1 JavaScript core → 2 React mental model → 3 Hooks → 4 State → 5 Forms & errors → 6 Next.js → 7 Performance → 8 Browser → 9 Vue comparison → Drills.

**The one-sentence mental model for everything below:** The browser runs JavaScript on one main thread (one worker doing one thing at a time), React turns state (data that changes) into UI, and Next.js decides *where* that UI is built, server, build time, or browser, and *how fresh* it is.

---

## Part 1 — JavaScript Core

> 🇧🇩 **সহজ বাংলায়:** এই অংশটা ভিত্তি। React-এর বেশিরভাগ কঠিন প্রশ্ন আসলে JavaScript-এরই প্রশ্ন, closure আর event loop ঠিক থাকলে বাকিটা সহজ।

### Q: var vs let vs const — and what is the TDZ?

> 🇧🇩 **সহজ বাংলায়:** var পুরনো আমলের, function জুড়ে ছড়িয়ে থাকে আর আগেই undefined হয়ে বসে থাকে। let/const থাকে নিজের block-এর (বন্ধনীর ভেতরের এলাকার) মধ্যে, আর ঘোষণার আগের সময়টায় (TDZ) ছুঁলেই error, চুপচাপ undefined নয়।

**What (ki):** Three ways to declare a variable (name a value). `var` is old, function-scoped (visible in whole function), and hoisted (moved to top, value `undefined`). `let`/`const` are block-scoped (visible only inside `{ }`). `const` cannot be re-assigned (given a new value), but an object inside it can still change. **TDZ = Temporal Dead Zone**, the time between entering a block and the `let`/`const` line; touching the variable then throws an error instead of giving `undefined`.
**Why (keno):** `var` bugs: a variable leaks out of loops/ifs and silently exists before its line. `let`/`const` make scope match what you see, so bugs fail loudly and early.
**How (kivabe):**
```js
console.log(a); // undefined  (var hoisted)
var a = 1;
console.log(b); // ReferenceError — TDZ
let b = 2;
const user = { name: "A" };
user.name = "B"; // OK — object changed
user = {};       // TypeError — re-assignment not allowed
```
**When / When NOT (kokhon):** Default `const`. Use `let` only when the value truly changes (counter, loop index). Never `var` in new code.
**Real-world scenario:** In a dashboard filter, `const filters = {...}` prevents accidental overwrite; `let page = 1` changes on pagination.
**Interview line:** "`const` by default, `let` when re-assignment is needed, never `var`, `let`/`const` are block-scoped with a TDZ, so use-before-declare throws instead of silently returning `undefined`." (বাংলা মানে: default const, বদলাতে হলে let, var নয়; TDZ-তে আগেই ছুঁলে error।)
**Trap:** Saying "`const` makes it immutable (unchangeable)". It does not, only the binding (the name pointing to the value) is fixed. For true immutability use `Object.freeze` (shallow) or just never mutate.

### Q: What is scope and hoisting?

> 🇧🇩 **সহজ বাংলায়:** Scope মানে নামটা কোথায় দেখা যায়। Hoisting মানে লাইন সরানো নয়, engine আগে নামগুলো নথিভুক্ত করে, তারপর লাইন ধরে চালায়; তাই function আগে ডাকা যায়, const-এ রাখা arrow function যায় না।

**What (ki):** Scope = where a name is visible. Hoisting = declarations are registered before code runs. Function declarations are fully hoisted (callable before their line); `let`/`const` are registered but in TDZ; `var` is registered as `undefined`.
**Why (keno):** Explains "why did this print undefined / throw?" output-tracing questions, common in Dhaka MCQ screens.
**How (kivabe):**
```js
greet(); // works
function greet() { console.log("hi"); }
const say = () => console.log("hi");
say(); // only works after this line — arrow function is a const value
```
**When / When NOT (kokhon):** Knowing this is for reading/debugging; still write code top-to-bottom, declare before use.
**Real-world scenario:** Moving a helper above its use works for `function helper(){}`, breaks for `const helper = () => {}`, the refactor breaks at runtime, with no compile error.
**Interview line:** "Declarations are hoisted, initializations are not, function declarations are usable early, `let`/`const` throw in the TDZ, `var` gives `undefined`." (বাংলা মানে: ঘোষণা hoist হয়, মান বসানো নয়; function আগে চলে, let/const TDZ-তে error দেয়।)
**Trap:** "Hoisting moves code to the top", it does not move lines; the engine registers names first, then runs lines in order.

### Q: What is a closure? Why does the loop print 3, 3, 3?

> 🇧🇩 **সহজ বাংলায়:** Closure মানে ফাংশনটা জন্মের জায়গার variable ব্যাগে করে নিয়ে ঘোরে, বাইরের ফাংশন শেষ হয়ে গেলেও। var দিয়ে loop চালালে সব timer একই i দেখে বলে 3,3,3; let প্রতিবার নতুন i দেয় বলে 0,1,2।

**What (ki):** A closure is a function that remembers variables from where it was *created*, even after that outer function finished. Like a backpack the function carries.
**Why (keno):** Hooks, debounce, private state, and event handlers are closures underneath. The 3,3,3 loop is the standard probe.
**How (kivabe):**
```js
function counter() {
  let count = 0;              // remembered by inner function
  return () => ++count;
}
const next = counter();
next(); // 1
next(); // 2

for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
// 3, 3, 3 — one shared var; by the time timers run, i is 3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
// 0, 1, 2 — let creates a fresh i for each loop turn
```
**When / When NOT (kokhon):** Use for: private state, factory functions, remembering an id in a click handler. Watch out: closures keep memory alive, a closure holding a 50MB array in a listener that never unsubscribes keeps all 50MB alive.
**Real-world scenario:** `onClick={() => deleteItem(item.id)}`, the handler closure remembers that row's `id`.
**Interview line:** "A closure is a function plus the variables it captured from its birthplace; with `var` the loop shares one variable so all timers see 3, with `let` each iteration gets its own binding." (বাংলা মানে: closure জন্মস্থানের variable ধরে রাখে; var-এ সবাই এক i, let-এ প্রতিবার আলাদা।)
**Trap:** Saying closure = "function inside function". The point is *remembering after the outer function returned*.

### Q: How does `this` work? The 4 rules + arrow functions

> 🇧🇩 **সহজ বাংলায়:** this ঠিক হয় ফাংশনটা কীভাবে ডাকা হলো তার ওপর, কোথায় লেখা হলো তার ওপর নয়। শুধু arrow function ব্যতিক্রম, সে চারপাশের this-টাই নেয় আর bind করেও বদলানো যায় না।

**What (ki):** `this` = "who is calling me?" It is decided at call time, not write time, except arrow functions, which take `this` from the surrounding code (lexical = from where written).
**Why (keno):** `this` bugs appear in class components, callbacks, and when passing methods as props/handlers.
**How (kivabe):** Rules in priority order: 1) `new Fn()` → new object. 2) `fn.call(obj)` / `apply` / `bind` → that obj. 3) `obj.fn()` → obj (left of the dot). 4) plain `fn()` → `undefined` in strict mode / modules, global object otherwise. Arrow: ignores all, uses outer `this`.
```js
const user = { name: "R", greet() { console.log(this.name); } };
user.greet();              // "R"  (rule 3)
const g = user.greet;
g();                       // undefined/error — caller lost
const bound = user.greet.bind(user);
bound();                   // "R"  (rule 2)
```
**When / When NOT (kokhon):** In modern React (function components) you rarely use `this`. Use arrow functions for callbacks so `this`/variables behave as expected.
**Real-world scenario:** `setTimeout(user.greet, 1000)` loses `this`; fix with `() => user.greet()` or `bind`.
**Interview line:** "`this` depends on how a function is called, new, explicit bind/call, method call, or plain call, while arrow functions capture `this` lexically from their surroundings." (বাংলা মানে: this ডাকার ধরনে ঠিক হয়; arrow function চারপাশের this নেয়।)
**Trap:** "Arrow functions don't have `this`", say precisely: they inherit it and cannot be re-bound.

### Q: Prototypes and classes — is JS class-based?

> 🇧🇩 **সহজ বাংলায়:** Java-র মতো class এখানে আসল ব্যবস্থা নয়, ভেতরে prototype chain (এক object থেকে আরেক object-এর দিকে খোঁজার শিকল)। Property নিজের কাছে না পেলে JS শিকল ধরে ওপরে খোঁজে, method তাই সব instance মিলে একটাই ভাগ করে।

**What (ki):** Every object has a hidden link to a prototype object; if a property is not found on the object, JS looks up the chain. `class` is clean syntax (sugar) over this prototype system, not a separate system like Java.
**Why (keno):** Explains inheritance, `instanceof`, why methods are shared (memory), and interview follow-ups after `this`.
**How (kivabe):**
```js
class Animal { speak() { return "..."; } }
class Dog extends Animal { speak() { return "woof"; } }
const d = new Dog();
d.speak();              // Dog.prototype first
d instanceof Animal;    // true — chain includes Animal.prototype
// d → Dog.prototype → Animal.prototype → Object.prototype → null
```
**When / When NOT (kokhon):** Use classes for stateful things with identity (a client, a parser). Prefer plain functions + objects in React code. Prefer composition (combining small pieces) over deep inheritance trees.
**Real-world scenario:** `Array.prototype.map`, every array shares one `map` function through the chain instead of copying it.
**Interview line:** "JavaScript inheritance is prototype-based, objects delegate to a prototype chain, and `class` is syntax sugar over that, with methods shared on the prototype." (বাংলা মানে: JS-এ উত্তরাধিকার prototype chain দিয়ে, class তার ওপরের সহজ লেখার ধরন।)
**Trap:** Adding methods inside the constructor (`this.speak = ...`) creates a copy per instance; class methods live once on the prototype.

### Q: `==` vs `===` and coercion traps

> 🇧🇩 **সহজ বাংলায়:** == তুলনার আগে type বদলে নেয়, তাই 0 == '' সত্যি হয়ে যায়। === type-সহ মেলায়, তাই সবসময় ওটাই; শুধু null/undefined একসাথে ধরতে `== null` চলতে পারে।

**What (ki):** `===` strict equality: same type AND same value, no conversion. `==` loose equality: converts types first (coercion = automatic type conversion), with surprising rules.
**Why (keno):** Loose equality causes real bugs: `0 == ""` is true, `null == undefined` is true, `[] == false` is true.
**How (kivabe):**
```js
0 == "";        // true  ("" → 0)
0 === "";       // false
null == undefined;  // true  — the one useful == case
null === undefined; // false
NaN === NaN;    // false — use Number.isNaN(x)
Object.is(NaN, NaN); // true
```
**When / When NOT (kokhon):** Always `===`. Only accepted exception: `value == null` to check "null or undefined" in one test, and many teams still ban it for clarity.
**Real-world scenario:** API returns `status: 0` (number) but form gives `"0"` (string); `==` hides the mismatch until it breaks elsewhere. Fix the type at the boundary instead.
**Interview line:** "I always use `===` because `==` coerces types with unintuitive rules; the only idiomatic exception is `== null` for null-or-undefined." (বাংলা মানে: সবসময় ===, কারণ == অদ্ভুত নিয়মে type বদলায়; ব্যতিক্রম শুধু == null।)
**Trap:** Comparing objects/arrays with `===` compares identity (same object in memory), not contents: `{a:1} === {a:1}` is false. This exact fact drives React re-renders and `useMemo` deps.

### Q: Event loop — microtasks vs macrotasks. Predict the output.

> 🇧🇩 **সহজ বাংলায়:** Sync কোড আগে, তারপর Promise-এর microtask সবগুলো, তারপর একটা করে timer জাতীয় macrotask। তাই 1,4,3,2; আর লম্বা loop চালালে click আর paint দুটোই আটকে থাকে।

**What (ki):** JS runs one call stack (one thing at a time). Async callbacks wait in queues. **Microtasks** (promise `.then`, `await` continuation, `queueMicrotask`) run immediately after the current synchronous code, before the browser paints. **Macrotasks** ( `setTimeout`, clicks, I/O) run one per loop turn, with rendering chances between them.
**Why (keno):** Explains UI freezing, ordering bugs, and why `await` feels "instant" but `setTimeout(0)` is not.
**How (kivabe):**
```js
console.log(1);
setTimeout(() => console.log(2), 0);   // macrotask
Promise.resolve().then(() => console.log(3)); // microtask
console.log(4);
// Output: 1, 4, 3, 2
```
Order per turn: run sync code → drain ALL microtasks → maybe paint → one macrotask → drain microtasks → …
**When / When NOT (kokhon):** Long sync loops block clicks and paint, split heavy work (chunk it, or a Web Worker = background thread). Endless microtasks starve rendering just as badly.
**Real-world scenario:** A report page parses a big CSV in one loop; the spinner never animates because paint never gets a turn. Chunk processing with `await` yields, or move it to a worker.
**Interview line:** "Synchronous code runs first, then all microtasks like promise callbacks, then one macrotask like a timer, that's why the order is 1, 4, 3, 2." (বাংলা মানে: sync, তারপর সব microtask, তারপর একটা macrotask; তাই order 1,4,3,2।)
**Trap:** "`setTimeout(fn, 0)` runs immediately", it runs after sync code, microtasks, and at least one loop turn; also browsers clamp nested timers.

### Q: Promises and async/await — all / allSettled / race, error handling

> 🇧🇩 **সহজ বাংলায়:** Promise মানে ভবিষ্যতের মানের বাক্স। Promise.all একটা fail করলেই পুরোটা fail, allSettled সবগুলোর ফল দেয়, race যেটা আগে শেষ সেটাই নেয়; dashboard-এর widget-এ partial success চললে allSettled।

**What (ki):** A Promise is a box for a future value: pending → fulfilled (success) or rejected (error). `async/await` is readable syntax over promises; `await` pauses only that function, not the thread.
**Why (keno):** Every API call in React/Next/Node is a promise; wrong combinator = lost errors or needless waiting.
**How (kivabe):**
```js
const [user, orders] = await Promise.all([getUser(), getOrders()]);
// parallel; rejects fast if ANY rejects — others keep running, result lost
const results = await Promise.allSettled([a(), b()]);
// waits for all; each is {status:"fulfilled",value} or {status:"rejected",reason}
const first = await Promise.race([fetch(url), timeout(5000)]);
// first to settle wins (success OR error)
try { await save(); } catch (e) { showError(e); } finally { setLoading(false); }
```
**When / When NOT (kokhon):** Independent calls → `Promise.all` (parallel). Independent but partial success OK (dashboard widgets) → `allSettled`. Timeout pattern → `race` (better: `AbortController`). Dependent calls (need id from first) → sequential `await`. Never `await` in a loop for independent items, that serializes and is slow.
**Real-world scenario:** Order page needs order + payment + shipment in parallel; if shipment fails, still show order, so `allSettled`, not `all`.
**Interview line:** "`Promise.all` is parallel and fail-fast, `allSettled` waits for every outcome, `race` takes the first to settle, I pick based on whether partial success is acceptable." (বাংলা মানে: all fail-fast, allSettled সব ফল দেয়, race প্রথমটাই নেয়; partial success চলবে কিনা দেখে বাছি।)
**Trap:** Forgetting `await` (you get a Promise object, truthy, so `if (promise)` passes), and unhandled rejections silently failing. Also: `forEach(async ...)` does not wait, use `for...of` or `Promise.all(map(...))`.

### Q: Implement debounce and throttle — and when each?

> 🇧🇩 **সহজ বাংলায়:** Debounce মানে থামলে তারপর একবার চালাও, search box-এর জন্য। Throttle মানে চলতে থাকলেও নির্দিষ্ট হারের বেশি নয়, scroll-এর জন্য। দুটোই API-র চাপ কমায়, কিন্তু server-এর rate limit-এর বিকল্প নয়।

**What (ki):** **Debounce:** wait until calls stop for X ms, then run once (like an elevator waiting for people). **Throttle:** run at most once every X ms during continuous calls (like a tap dripping at fixed rate).
**Why (keno):** Search inputs, resize/scroll handlers, autosave, without them you flood the API and jank (stutter) the UI.
**How (kivabe):**
```js
function debounce(fn, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
function throttle(fn, wait) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= wait) { last = now; fn(...args); }
  };
}
```
**When / When NOT (kokhon):** Debounce: search-as-you-type (300ms), autosave, resize-end layout. Throttle: scroll position, drag, mousemove, "load more" checks. Neither replaces server rate limiting, a user can still call your API directly.
**Real-world scenario:** Product search fires 8 requests for "keyboard"; debounced, it fires 1. Scroll handler for a sticky header is throttled so it runs ~every 100ms, not 200 times/sec.
**Interview line:** "Debounce waits for silence then runs once, right for search; throttle caps the rate during continuous events, right for scroll." (বাংলা মানে: debounce থামার পর একবার, search-এর জন্য; throttle হারে বাঁধা, scroll-এর জন্য।)
**Trap:** Creating the debounced function inside render without memoizing, every render makes a new timer, so debounce never works. In React, keep it in `useRef`/`useMemo` or debounce the value with a hook. Also cancel pending calls on unmount.

---

## Part 2 — React Mental Model

> 🇧🇩 **সহজ বাংলায়:** State বদলালে কী হয়, এই ছবিটা মাথায় পরিষ্কার থাকলেই re-render নিয়ে ভয় কাটে। Render, diff, commit: তিনটা আলাদা ধাপ।

### Q: What actually causes a re-render? Rendering vs reconciliation vs commit

> 🇧🇩 **সহজ বাংলায়:** Render মানে component ফাংশন ডেকে UI-এর বর্ণনা বানানো, commit মানে আসল DOM-এ শুধু বদলানো অংশটুকু লাগানো। Re-render নিজে সাধারণত সস্তা; দামি হলো DOM লেখা, layout, আর render-এর ভেতরের ভারী হিসাব।

**What (ki):** **Render** = React calls your component function to get a description of UI (a tree of elements, often called virtual DOM). **Reconciliation** = comparing new tree with old tree to find differences (diffing). **Commit** = applying only those differences to the real DOM. A component re-renders when: its state changes, its parent re-renders, or a context it consumes changes.
**Why (keno):** "Virtual DOM is fast" is a weak answer. Senior answer: re-rendering is normal and usually cheap; the expensive parts are DOM writes, layout, and heavy computation in render.
**How (kivabe):** State change → render that subtree → diff → minimal DOM updates. Props changing is not a separate trigger, parent re-rendered and passed new props. Same-value state update (`setCount(count)`) may bail out (skip) after one check render.
**When / When NOT (kokhon):** Don't fight every re-render. Optimize only with evidence (React DevTools Profiler): memoize expensive subtrees, colocate state (keep state near where it's used so small subtrees re-render).
**Real-world scenario:** Typing in a search box re-renders the whole page because the input state lives at page level; moving state into the search component (colocation) fixes it without any memo.
**Interview line:** "State change triggers render, reconciliation diffs the element tree, and commit applies minimal DOM changes, re-renders are cheap, DOM work and heavy render computation are what I profile and optimize." (বাংলা মানে: state বদলালে render, diff, তারপর ছোট্ট DOM বদল; profile করে DOM আর ভারী হিসাবই optimize করি।)
**Trap:** Saying "props change causes re-render" as root cause, or mutating state (`items.push(x); setItems(items)`), same reference, React may bail out and UI never updates. Always create new references for changed data.

### Q: Keys — why, and why is index-as-key dangerous?

> 🇧🇩 **সহজ বাংলায়:** Key হলো list-এর প্রতিটা row-র স্থায়ী পরিচয়পত্র। Index-কে key বানালে প্রথম row মুছলেই বাকিদের state এক ঘর সরে ভুল row-তে গিয়ে বসে, input-এর লেখা অন্য পণ্যের পাশে দেখায়।

**What (ki):** `key` is a stable identity label React uses to match list items between renders: "this row is the same item as before, just moved/updated."
**Why (keno):** Without stable identity, React matches by position, so component state (input text, checkbox, focus) sticks to the position, not the item.
**How (kivabe):**
```jsx
{items.map(item => <Row key={item.id} item={item} />)}   // correct
{items.map((item, i) => <Row key={i} item={item} />)}   // risky
```
Delete the first row with index keys: every row shifts up, React reuses row 0's DOM/state for what was row 1, typed text appears in the wrong row.
**When / When NOT (kokhon):** Index key is acceptable only for a static list that never reorders/filters/deletes and rows hold no state. Default: database id. No id? Generate one when data is created, never `Math.random()` in render (new key every render = remount, state lost, slow).
**Real-world scenario:** Invoice line items with quantity inputs; removing a line with index keys moves quantities to wrong products. Stable line id fixes it.
**Interview line:** "Keys give list items stable identity across renders so React preserves the right DOM and state; index keys break when items reorder or delete because state sticks to position." (বাংলা মানে: key row-কে স্থায়ী পরিচয় দেয়; index key-তে reorder/delete-এ state ভুল row-তে যায়।)
**Trap:** Using key to force remount is sometimes a feature: `<Form key={userId} />` resets all form state when user changes, a clean alternative to effect-based resetting.

### Q: Controlled vs uncontrolled components

> 🇧🇩 **সহজ বাংলায়:** Controlled input-এ মান থাকে React state-এ, প্রতিটা keystroke-এ re-render হয় কিন্তু live validation সহজ। Uncontrolled-এ মান থাকে DOM-এ, submit-এর সময় পড়ে নিলেই হয়, বড় form-এ এটাই হালকা।

**What (ki):** Controlled: React state is the source of truth, input shows `value={state}` and updates via `onChange`. Uncontrolled: the DOM holds the value; you read it via ref or form data when needed (`defaultValue`).
**Why (keno):** Controlled gives validation/formatting as you type but re-renders per keystroke; uncontrolled is simpler/faster for big forms but harder to react live.
**How (kivabe):**
```jsx
const [name, setName] = useState("");
<input value={name} onChange={e => setName(e.target.value)} />  // controlled
<input defaultValue={name} ref={nameRef} />                      // uncontrolled
```
**When / When NOT (kokhon):** Controlled for search, dependent fields, live validation, character counts. Uncontrolled (or a form library managing it) for large forms where you only need values on submit. File inputs are always uncontrolled (browsers forbid setting their value).
**Real-world scenario:** ERP product form with 40 fields re-rendering on each keystroke, use React Hook Form (mostly uncontrolled, subscribes per field) instead of one giant controlled state.
**Interview line:** "Controlled inputs keep state in React for live control; uncontrolled keep it in the DOM and read on submit, I choose per form size and live-validation needs." (বাংলা মানে: controlled-এ state React-এ, uncontrolled-এ DOM-এ; form-এর আকার আর live validation দেখে বাছি।)
**Trap:** `value` without `onChange` = read-only input warning. Switching controlled↔uncontrolled mid-life (value `undefined` → string) also warns; initialize state to `""`.

### Q: Rules of hooks — why must hooks be top-level and unconditional?

> 🇧🇩 **সহজ বাংলায়:** React hook-এর state call-এর order অনুযায়ী সাজিয়ে রাখে। Condition দিয়ে একটা hook বাদ দিলে পরেরগুলো ভুল ঘরে পড়ে, তাই hook সবসময় ওপরে, শর্ত থাকবে hook-এর ভেতরে।

**What (ki):** Hooks (`useState`, `useEffect`, …) must be called at the top level of a component/custom hook, in the same order every render, never inside conditions, loops, or after early returns.
**Why (keno):** React stores hook state in a list matched by call order. Skip one conditionally and every later hook reads the wrong slot, state corruption.
**How (kivabe):**
```jsx
// WRONG
if (user) { const [x, setX] = useState(0); }
// RIGHT — always call, condition inside
const [x, setX] = useState(0);
if (!user) return <Login />;
```
**When / When NOT (kokhon):** One exception: React 19's `use` may be called inside conditions and loops. Every other hook keeps the rule. Need conditional logic? Put the condition inside the hook/effect, or extract a child component that is conditionally rendered.
**Real-world scenario:** `useEffect` after `if (loading) return ...` works until loading flips, then hook count changes and React throws "rendered more hooks than before".
**Interview line:** "Hooks are matched by call order, so they must run unconditionally at the top level every render; conditions go inside the hook, not around it." (বাংলা মানে: hook order দিয়ে মেলানো হয়, তাই শর্ত ছাড়া ওপরে ডাকতে হয়; শর্ত hook-এর ভেতরে।)
**Trap:** Calling hooks in event handlers or plain functions. Custom hooks must start with `use` so lint rules can check them.

---

## Part 3 — Hooks Deep Dive

> 🇧🇩 **সহজ বাংলায়:** Hook মুখস্থ নয়, প্রতিটার কাজ এক লাইনে বলতে পারলেই হবে: কোনটা state, কোনটা বাইরের জগতের সঙ্গে যোগাযোগ, কোনটা শুধু মনে রাখা।

### Q: useState — functional updates, lazy init, batching

> 🇧🇩 **সহজ বাংলায়:** একই handler-এ setCount(count+1) দুবার লিখলেও count একই snapshot (ওই render-এর ছবি) বলে বাড়ে একবারই। আগের মানের ওপর নির্ভর করলে functional update `c => c+1` লিখতে হয়।

**What (ki):** `useState` holds a value across renders; setter schedules a re-render. **Batching:** multiple setters in one event are grouped into one render. **Functional update:** `setCount(c => c + 1)` computes from latest value.
**Why (keno):** Direct `setCount(count + 1)` twice in one handler uses the same stale `count` and increments once instead of twice.
**How (kivabe):**
```jsx
setCount(count + 1); setCount(count + 1); // +1 total (same snapshot)
setCount(c => c + 1); setCount(c => c + 1); // +2 total
const [data, setData] = useState(() => expensiveParse()); // lazy: runs once
const [data2, setData2] = useState(expensiveParse());     // runs EVERY render
```
**When / When NOT (kokhon):** Functional update whenever new value depends on old. Lazy initializer for expensive initial computation. Don't store derived data in state (compute during render) and don't mirror props into state without a reason.
**Real-world scenario:** Cart "add" clicked rapidly / two adds in one handler, functional updates keep count correct.
**Interview line:** "State updates are batched and based on a snapshot, so I use functional updates when the next value depends on the previous one." (বাংলা মানে: update batch হয় আর snapshot থেকে হিসাব হয়, তাই আগের মান লাগলে functional update।)
**Trap:** State is a snapshot per render: reading `count` right after `setCount` still shows old value. That is correct behavior, not a bug.

### Q: useEffect — deps array, cleanup, and "you might not need an effect"

> 🇧🇩 **সহজ বাংলায়:** Effect হলো React-এর বাইরের জগতের সঙ্গে যোগাযোগ: fetch, subscription, timer। Cleanup মানে সেই যোগাযোগ গুটিয়ে নেওয়া, যেমন পুরনো fetch abort করা; কিন্তু শুধু হিসাব করে মান বের করা render-এই হয়, effect লাগে না।

**What (ki):** `useEffect(fn, deps)` runs `fn` after render/commit when deps changed. Return a cleanup function to undo it (unsubscribe, clear timer, abort fetch). No deps array = every render; `[]` = mount only; `[a,b]` = when a or b changes (compared with `Object.is`, which is `===` except for `NaN` and `-0`).
**Why (keno):** Effects synchronize with systems outside React (network, subscriptions, DOM, timers). Using them for pure data transformation causes extra renders and loops.
**How (kivabe):**
```jsx
useEffect(() => {
  const ctrl = new AbortController();
  fetch(`/api/orders/${id}`, { signal: ctrl.signal })
    .then(r => r.json()).then(setOrder).catch(() => {});
  return () => ctrl.abort();   // cleanup: cancel stale request
}, [id]);
```
**When / When NOT (kokhon):** Effect YES: fetch on mount/id change (better: TanStack Query), subscriptions, timers, analytics, manual DOM. Effect NO: deriving data (`const full = first + last` in render), responding to a click (do it in handler), resetting state on prop change (use `key`), chaining state updates.
**Real-world scenario:** Search page: user types fast, old slow response arrives after new one and overwrites it. AbortController cleanup cancels the stale request, stale responses can no longer overwrite newer ones.
**Interview line:** "Effects sync with external systems and must clean up after themselves; derived data belongs in render, not in an effect." (বাংলা মানে: effect বাইরের system-এর সঙ্গে sync করে আর cleanup করে; derived মান render-এই হিসাব হয়।)
**Trap:** Missing deps → stale values; object/array literal in deps → new reference every render → effect loops. In dev StrictMode, effects run setup→cleanup→setup once extra to expose missing cleanup, not a production double-fetch bug to "fix" by removing StrictMode.

### Q: Stale closures in React

> 🇧🇩 **সহজ বাংলায়:** Timer বা socket handler অনেক পরে চললে সে জন্মের render-এর পুরনো মানই দেখে, এটাই stale closure। সমাধান functional update, ঠিক deps, অথবা সর্বশেষ মান রাখার ref।

**What (ki):** A handler/effect closure captures variables from the render when it was created. If it runs later (timer, subscription) it may see old values, stale = outdated.
**Why (keno):** Directly connects JS closures to React bugs; senior interviewers probe exactly this.
**How (kivabe):**
```jsx
const [count, setCount] = useState(0);
useEffect(() => {
  const t = setInterval(() => setCount(count + 1), 1000); // count frozen at 0
  return () => clearInterval(t);
}, []); // counts 0→1→1→1...
// Fix A: functional update — no need to read count
setInterval(() => setCount(c => c + 1), 1000);
// Fix B: add count to deps (interval resets each tick)
// Fix C: keep latest value in a ref for callbacks that must read it
```
**When / When NOT (kokhon):** Prefer functional updates; add honest deps; use a ref only for "latest value in a long-lived callback" (e.g. websocket handler).
**Real-world scenario:** Notification socket handler created once shows an old unread count / old tenant id after switching workspace. Ref-to-latest or re-subscribing on tenant change fixes it.
**Interview line:** "Closures capture the render's snapshot, so long-lived callbacks go stale, I fix with functional updates, correct deps, or a latest-value ref." (বাংলা মানে: closure পুরনো snapshot ধরে রাখে; functional update, ঠিক deps বা latest-value ref দিয়ে সারাই।)
**Trap:** Silencing the exhaustive-deps lint rule instead of fixing the data flow. The warning is usually pointing at a real stale bug.

### Q: useMemo / useCallback / React.memo — when, and when NOT

> 🇧🇩 **সহজ বাংলায়:** Memo মানে মনে রাখা, কিন্তু মনে রাখারও খরচ আছে। Profiler-এ প্রমাণ না থাকলে memo বসানো শুধু কোড জটিল করে; আগে state-কে ব্যবহারের জায়গার কাছে নামিয়ে আনো।

**What (ki):** `useMemo` caches a computed value; `useCallback` caches a function identity; `React.memo` skips re-rendering a component if props are shallowly equal (same references). All are performance tools, not correctness tools.
**Why (keno):** Memoizing everything adds comparison cost, memory, and code complexity, and often does nothing because a new prop object breaks it anyway.
**How (kivabe):**
```jsx
const sorted = useMemo(() => [...bigList].sort(byDate), [bigList]); // copy first: sort() mutates props/state (or use toSorted)
const onSave = useCallback(() => save(id), [id]);             // stable for memo child
const Row = memo(function Row({ item, onSave }) { ... });
// But: <Row style={{color:"red"}} /> — new object each render, memo useless
```
**When / When NOT (kokhon):** USE when: measured expensive calculation, or passing props to a memoized heavy child / list row, or a value is an effect dep and must be stable. NOT for: cheap math, every handler by default, premature optimization without Profiler evidence. First fixes are state colocation and splitting components.
**Real-world scenario:** 500-row table re-renders on each keystroke in a filter box. Memoized rows + stable callbacks make only changed rows render. Memoizing a `total = a + b` elsewhere does nothing.
**Interview line:** "I memoize only with evidence, expensive computations or stable props for memoized children, because memo itself has cost and breaks if any prop identity changes." (বাংলা মানে: প্রমাণ থাকলেই memoize করি; memo-র নিজের খরচ আছে আর prop বদলালেই ভেঙে যায়।)
**Trap:** `useCallback` alone does nothing if the child is not memoized. And React Compiler (stable 1.0 since October 2025) memoizes automatically; React's docs recommend it for new code. In Next.js 16 it is available but off by default. Still know the manual model: interviewers test it, and `useMemo`/`useCallback` remain the escape hatch, e.g. for a stable effect dependency.

### Q: useRef — DOM access and mutable values that don't render

> 🇧🇩 **সহজ বাংলায়:** Ref হলো এমন বাক্স যার মান বদলালে screen বদলায় না, যেমন timer id বা DOM node। Screen-এ দেখাতে হলে সেটা state, ref নয়।

**What (ki):** `useRef` gives a stable box `{current}` that persists across renders; changing it does NOT trigger re-render. Also used to reach a DOM node (`ref={inputRef}`).
**Why (keno):** Timers, previous values, latest-callback pattern, focus/scroll control, things that are not UI state.
**How (kivabe):**
```jsx
const inputRef = useRef(null);
useEffect(() => { inputRef.current?.focus(); }, []);
const timerRef = useRef(null); // store interval id to clear later
```
**When / When NOT (kokhon):** Ref for values the UI doesn't display. If changing it should update the screen, it is state, not a ref. Don't read/write refs during render (except lazy-init pattern), render must be pure.
**Real-world scenario:** OTP inputs auto-advance focus; a polling interval id stored in ref so cleanup can clear it.
**Interview line:** "Refs hold mutable values that persist without re-rendering, DOM nodes, timer ids, latest values, while state is for anything the UI shows." (বাংলা মানে: ref re-render ছাড়া মান ধরে রাখে; screen-এ দেখানোর জিনিস state-এ থাকে।)
**Trap:** Using ref as a state workaround to avoid renders, then UI and data silently disagree.

### Q: Custom hooks — what makes one good?

> 🇧🇩 **সহজ বাংলায়:** Custom hook মানে state আর effect-ওয়ালা যুক্তিটা আলাদা ফাংশনে গুছিয়ে রাখা, যাতে component-এ শুধু UI থাকে। ভালো hook-এর API ছোট, cleanup ঠিকঠাক, আর প্রতিটা caller নিজের আলাদা state পায়।

**What (ki):** A custom hook is a reusable function starting with `use` that calls other hooks and encapsulates stateful logic (logic with state/effects), e.g. `useDebouncedValue`, `useLocalStorage`, `usePagination`.
**Why (keno):** Shares logic without sharing UI; what separates a good one is the API: inputs, returned values, cleanup, error/loading states.
**How (kivabe):**
```jsx
function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
```
**When / When NOT (kokhon):** Extract when logic repeats or a component gets hard to read. Don't wrap one `useState` in a hook for no reason.
**Real-world scenario:** Every list page needs search + debounce + page reset; one `useListQuery` hook standardizes it across ERP modules.
**Interview line:** "Custom hooks package stateful logic behind a small API with proper cleanup, the component keeps the UI, the hook owns the behavior." (বাংলা মানে: custom hook stateful যুক্তি ছোট API-তে গুছিয়ে দেয়, component-এ UI থাকে।)
**Trap:** Returning one object with 15 fields; split by concern. Also forgetting that each caller gets its own independent state.

---

## Part 4 — State Management: The Senior Decision

> 🇧🇩 **সহজ বাংলায়:** State কোথায় থাকবে, এই সিদ্ধান্তটাই senior আর junior-এর ফারাক। ডেটাটা কার, server-এর নাকি browser-এর, আগে সেটা ঠিক করো।

### Q: Context vs TanStack Query vs Zustand/Redux — how do you choose?

> 🇧🇩 **সহজ বাংলায়:** Server-এর ডেটা TanStack Query-তে, কারণ cache, refetch, stale সামলানো তার কাজ। Theme বা current user-এর মতো কম বদলানো জিনিস Context-এ, আর জটিল shared client state হলেই Zustand/Redux; সব Redux-এ ঢোকানোই বেশিরভাগ সমস্যার মূল।

**What (ki):** Three different jobs. **Context:** pass values down the tree without prop-drilling (passing through layers that don't use it); low-frequency values like theme, current user, locale. **TanStack Query (React Query):** server state, data owned by the server, cached, refetched, with loading/error/stale handling. **Zustand/Redux:** client state, UI/app data owned by the browser, shared across distant components (cart drawer open, multi-step wizard, filters shared by many widgets).
**Why (keno):** Most "state problems" are category errors: putting server data in Redux and hand-writing cache/invalidation, or putting fast-changing state in Context and re-rendering the whole tree.
**How (kivabe):** Ask in order: 1) Is it server data? → TanStack Query (or Next.js server fetching). 2) Is it local to one component/subtree? → `useState`, colocated. 3) Is it read by many distant components and changes rarely? → Context. 4) Shared, frequently changing, complex updates? → Zustand (simple, selector-based) or Redux Toolkit (large team, strict patterns, devtools/time-travel, existing codebase).
```jsx
// TanStack Query: cache key = identity of the data
const { data, isPending, error } = useQuery({
  queryKey: ["orders", { status, page }],
  queryFn: () => fetchOrders(status, page),
});
// Zustand: components subscribe to a slice only
const count = useCartStore(s => s.items.length);
```
**When / When NOT (kokhon):** Context NOT for high-frequency updates (every consumer re-renders; no selectors). Redux NOT by default for a small app, boilerplate cost. TanStack Query NOT for pure UI state. URL search params are also state, shareable filters/pagination belong in the URL.
**Real-world scenario:** Orders list (server) in TanStack Query with invalidation after create; sidebar open + theme in Context/Zustand; filter in URL so a link can be shared with a colleague.
**Interview line:** "Server state goes to TanStack Query, local state stays colocated, Context is for rare-changing shared values, and Zustand or Redux only for complex shared client state." (বাংলা মানে: server state Query-তে, local state কাছে, Context কম-বদলানো shared মানে, জটিল হলে Zustand/Redux।)
**Trap:** "We used Redux for everything including API data" with manual loading flags everywhere, the follow-up "how did you handle caching, refetch, invalidation?" exposes it.

### Q: Prop drilling, lifting state, and composition

> 🇧🇩 **সহজ বাংলায়:** Prop drilling মানে যার দরকার নেই তার হাত দিয়ে ডেটা পাঠানো। আগে state কাছাকাছি রাখো, children দিয়ে composition করো, তাতেও না হলে তবেই Context বা store।

**What (ki):** Prop drilling = passing props through components that don't use them. Lifting state = moving state to the nearest common parent. Composition = passing components as `children`/slots instead of data through layers.
**Why (keno):** Before reaching for a store, structure fixes most sharing problems with zero libraries.
**How (kivabe):**
```jsx
// Instead of <Page user> → <Layout user> → <Header user> → <Avatar user>
// compose at the top where user is known:
<Layout header={<Header><Avatar user={user} /></Header>}>{children}</Layout>
```
**When / When NOT (kokhon):** Lift only as high as needed, lifting to root makes root re-render everything. Context/store when many distant leaves need it.
**Real-world scenario:** Dashboard layout receives a fully-built sidebar as children from the page that owns the data; layout stays dumb and reusable.
**Interview line:** "I colocate first, lift to the nearest common parent, compose with children to skip layers, and only then reach for Context or a store." (বাংলা মানে: আগে colocate, তারপর nearest parent-এ lift, children দিয়ে composition, শেষে Context/store।)
**Trap:** One mega-component holding all state "because sharing is easier", every keystroke re-renders the world.

### Q: Forms — validation, submission, and libraries

> 🇧🇩 **সহজ বাংলায়:** Client validation শুধু ব্যবহারকারীর সুবিধার জন্য, আসল যাচাই server-এ আবার হবেই। একই schema দুই জায়গায় ব্যবহার করলে নিয়ম এক থাকে, আর server-এর field error ঠিক input-এর নিচে দেখানো যায়।

**What (ki):** A form needs: values, validation (checking rules), error display, touched/dirty tracking, submit state (pending, success, server errors). React Hook Form + Zod (schema validation library) is the common stack; native form + server actions in Next.js is the other.
**Why (keno):** Hand-rolled forms reinvent edge cases; validating only on client is a security hole, server must re-validate always.
**How (kivabe):**
```jsx
const schema = z.object({ email: z.string().email(), qty: z.number().min(1) });
// client: instant feedback. server: same schema re-checked before saving.
```
Show errors after touch/submit attempt, not while first typing. Disable submit while pending, but also make the server idempotent (safe to retry), double-clicks happen. Map server field errors (422) back onto fields.
**When / When NOT (kokhon):** Small form: controlled state is fine. Large/complex: React Hook Form (uncontrolled under the hood, per-field subscriptions, fewer re-renders). Never trust client validation for money/permissions.
**Real-world scenario:** Product create form: Zod catches missing SKU instantly; server returns "SKU already exists" as a field error shown under SKU input, form values preserved.
**Interview line:** "Client validation is for UX, server validation is for truth, I use a shared schema, field-level server errors, and a pending state with idempotent submit." (বাংলা মানে: client validation UX-এর জন্য, server validation সত্যের জন্য; shared schema আর field error ব্যবহার করি।)
**Trap:** Clearing the form on error, showing all errors on first keystroke, or `type="button"` forgotten so a button submits the form.

### Q: Error boundaries and Suspense

> 🇧🇩 **সহজ বাংলায়:** একটা widget ভাঙলে পুরো page সাদা হয়ে যাওয়া চলবে না। Error boundary ভাঙা অংশটুকু আলাদা করে fallback দেখায়, Suspense loading অবস্থাটুকু ওই জায়গাতেই রাখে।

**What (ki):** An **error boundary** is a component that catches render errors in its subtree and shows fallback UI instead of a white screen. **Suspense** shows fallback UI while a child is "waiting" (lazy code or data in frameworks that support it).
**Why (keno):** One broken widget should not kill the whole ERP page; loading states should be local, not full-page spinners.
**How (kivabe):**
```jsx
<ErrorBoundary fallback={<WidgetError onRetry={...} />}>
  <Suspense fallback={<WidgetSkeleton />}>
    <SalesChart />
  </Suspense>
</ErrorBoundary>
```
Boundaries catch render/lifecycle errors, NOT event-handler errors, async errors outside render, or server errors; handle those with try/catch and query error states. Log caught errors to monitoring (e.g. Sentry) with component stack.
**When / When NOT (kokhon):** Boundary per route + per risky widget. Not one boundary at root only (whole app dies to one fallback). Skeleton should match final layout size to avoid layout shift (CLS).
**Real-world scenario:** Chart library throws on empty data; the rest of the dashboard (orders, stock) keeps working, chart card shows retry.
**Interview line:** "Error boundaries isolate render failures per widget with a retry fallback and logging, and Suspense gives local loading states instead of blocking the page." (বাংলা মানে: error boundary widget ধরে আলাদা করে, Suspense local loading দেখায়, পুরো page আটকায় না।)
**Trap:** Expecting boundaries to catch fetch errors in effects, they don't; surface those through query state.

---

## Part 5 — Next.js (App Router)

> 🇧🇩 **সহজ বাংলায়:** Next.js-এর মূল প্রশ্ন দুটো: UI কোথায় তৈরি হবে, server-এ নাকি browser-এ, আর ডেটা কতটা টাটকা থাকবে।

### Q: Server Components vs Client Components — the boundary

> 🇧🇩 **সহজ বাংলায়:** Server Component server-এই render হয়, তার JS browser-এ যায়ই না, DB আর secret সরাসরি ব্যবহার করা যায়। Client Component শুধু যেখানে click, state, browser API লাগে, সীমানাটা যত নিচে নামানো যায় তত ভালো।

**What (ki):** In App Router, components are **Server Components** by default: they render on the server, can directly access DB/files/secrets, and send no JS for themselves to the browser. **Client Components** (`"use client"` at top of file) render on server for first paint too, then hydrate (attach event handlers/state in browser), they can use hooks, events, browser APIs.
**Why (keno):** Less JS shipped = faster pages; secrets stay server-side. But interactivity needs client code, the skill is drawing the boundary low in the tree (small client leaves, big server trunk).
**How (kivabe):**
```jsx
// app/orders/page.jsx — Server Component (no directive)
export default async function Page() {
  const orders = await db.order.findMany(); // direct, no API route needed
  return <OrderTable orders={orders} />;    // client leaf gets serializable props
}
// components/OrderTable.jsx
"use client";
export function OrderTable({ orders }) { const [q, setQ] = useState(""); ... }
```
Props crossing server→client must be serializable by React: plain data, `Date` (stays a Date), `Map`, `Set`, Promises and Server Functions are fine. Ordinary functions and class instances are not. A client component can receive server components as `children`.
**When / When NOT (kokhon):** Client only where you need state/effects/events/browser APIs. Don't put `"use client"` on a whole page/layout "to make it work", that ships everything and loses server benefits. Don't fetch in client what the server already rendered.
**Real-world scenario:** Product page: server renders details/SEO content; only the image gallery and add-to-cart button are client components.
**Interview line:** "Server Components fetch and render on the server with zero client JS; I push the client boundary down to the interactive leaves and pass only serializable props across." (বাংলা মানে: Server Component server-এ render হয়ে JS পাঠায় না; client সীমানা interactive পাতায় নামিয়ে দিই।)
**Trap:** Importing a server-only module (DB, secret key) into a client component, build error or, worse, leaked secret. Mark server modules with `import "server-only"`.

### Q: SSR vs SSG vs ISR vs streaming — choose per page

> 🇧🇩 **সহজ বাংলায়:** সবার জন্য একই page হলে static, দাম বদলায় কিন্তু সবার এক হলে ISR, ব্যক্তিগত ডেটা হলে প্রতি request-এ dynamic। ভুল করে ব্যক্তিগত page cache করলে একজনের ডেটা আরেকজন দেখতে পারে।

**What (ki):** **SSG** (static generation): HTML built once at build time. **ISR** (incremental static regeneration): static, but rebuilt in background after a time window or on demand. **SSR** (server-side rendering): HTML built per request. **Streaming:** server sends page in pieces; slow parts arrive later inside Suspense fallbacks while the rest is already visible/interactive.
**Why (keno):** Freshness vs speed vs server cost trade-off, per page, the core Next.js interview decision.
**How (kivabe):**
| Page type | Choice | Why |
|---|---|---|
| Marketing, docs, blog | SSG | Same for everyone, CDN-fast |
| Product/catalog, prices change hourly | ISR (revalidate 60–3600s or on-demand) | Fast + fresh enough |
| Dashboard, account, per-user | SSR / dynamic | Personal, must be current, not cacheable shared |
| Page with one slow widget | Streaming + Suspense | Fast shell, slow part streams in |
Next.js 16 with Cache Components: one page can mix all of these. The static shell and `"use cache"` parts are prerendered; the rest runs at request time inside `<Suspense>`. The table is still the right way to think about each *part* of a page.
**When / When NOT (kokhon):** Never SSG/ISR-cache personalized or permissioned data (one user could see another's cached page). Don't SSR a static marketing page, wasted server, slower TTFB (time to first byte).
**Real-world scenario:** E-commerce: home + category = ISR; checkout + orders = dynamic SSR; recommendations widget streams in after main content.
**Interview line:** "Static for public and stable, ISR for public but changing, dynamic SSR for personal data, and streaming so slow sections don't block the shell." (বাংলা মানে: public স্থির হলে static, বদলালে ISR, ব্যক্তিগত হলে dynamic, ধীর অংশ streaming-এ।)
**Trap:** Saying "SSR is always better for SEO", SSG/ISR HTML is equally crawlable and faster. Also hydration mismatch: server HTML ≠ first client render (dates, `Math.random`, browser-only values) → React errors; render such values after mount or pass from server.

### Q: Next.js caching and revalidation — why is my data stale?

> 🇧🇩 **সহজ বাংলায়:** ডেটা পুরনো দেখালে আগে বের করো কোন cache layer (স্তর) ধরে রেখেছে: Data Cache, Full Route Cache, নাকি Router Cache। Public ডেটায় tag দিয়ে রাখলে লেখার পর ঠিক ওইটুকুই ফেলে দেওয়া যায়: নিজের বদল সাথে সাথে দেখতে হলে Server Action-এ updateTag, একটু দেরি চললে revalidateTag(tag, 'max')।

**What (ki):** Name the model first. **Older model (Next 14/15, and 16 without Cache Components)** has four layers: (1) **Data Cache**, `fetch` results cached on server across requests. (2) **Full Route Cache**, rendered HTML/RSC payload for static routes. (3) **Router Cache**, client-side cache of visited routes for instant back/forward. (4) Request memoization, same fetch in one render deduped. **Next.js 16 with Cache Components:** nothing is cached unless you write `"use cache"`; see the Next.js 16 question below.
**Why (keno):** "I updated the DB but page shows old data" is the #1 Next.js production confusion; seniors explain which layer held it.
**How (kivabe):**
```js
fetch(url, { next: { revalidate: 60, tags: ["products"] } }); // ISR-style, tagged
fetch(url, { cache: "no-store" });                            // always fresh
// after a mutation in a Server Action / route handler:
updateTag("products");            // Server Action only: this user sees the new value at once
revalidateTag("products", "max"); // stale-while-revalidate: next visitor may still get old data once
                                  // (one-argument revalidateTag("products") is deprecated in Next 16)
revalidatePath("/products");      // purge that route
router.refresh();                 // client: re-fetch current route from server
```
Note: caching defaults have changed between Next.js versions, state your version's behavior and set cache options explicitly instead of relying on defaults.
**When / When NOT (kokhon):** Cache public, read-heavy data with tags so writes can purge precisely. Never shared-cache per-user data. Time-based revalidate for "fresh enough"; tag/path revalidation right after writes for "fresh now".
**Real-world scenario:** Admin edits price → Server Action saves → `updateTag("products")` → the admin sees the new price immediately, without waiting for the timer. A payment webhook (Route Handler) that cannot serve stale data uses `revalidateTag("products", { expire: 0 })`.
**Interview line:** "I name the cache layer causing staleness, cache public data with tags, and revalidate by tag or path immediately after mutations." (বাংলা মানে: কোন layer পুরনো ডেটা ধরেছে সেটা বলি, tag দিয়ে cache করি, mutation-এর পর revalidate করি।)
**Trap:** Blaming "Next cache" vaguely, or fixing staleness by making everything `no-store` and losing all performance.

### Q: React 19 — Actions, useActionState, useOptimistic, use

> 🇧🇩 **সহজ বাংলায়:** আগে form পাঠাতে pending, error, optimistic দেখানো, সব হাতে লিখতে হতো। React 19-এ async function-কেই Action হিসেবে দিলে React নিজে pending আর error সামলায়। useOptimistic আগে ফলটা দেখিয়ে দেয়, ব্যর্থ হলে আগের মান ফিরে আসে।

**What (ki):** An **Action** is an async function run in a transition. React tracks its pending state and errors. `useActionState` returns the last result, a wrapped action and `isPending`. `useFormStatus` reads the parent form's pending state. `useOptimistic` shows the expected value at once. `use` reads a Promise or context, even inside a condition. New function components no longer need `forwardRef`; `ref` is a normal prop.
**Why (keno):** It removes hand-written `isLoading` / `error` / rollback state, the place where most form bugs live. It also shows the interviewer you used React recently.
**How (kivabe):**
```jsx
"use client";
import { useActionState, useOptimistic } from "react";

function PriceForm({ savePrice, price }) {
  const [state, formAction, isPending] = useActionState(savePrice, { error: null });
  return (
    <form action={formAction}>
      <input name="price" defaultValue={price} />
      <button disabled={isPending}>{isPending ? "Saving…" : "Save"}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}

function Favourite({ liked, toggle }) {
  const [shown, setShown] = useOptimistic(liked);
  return (
    <form action={async () => { setShown(!shown); await toggle(); }}>
      <button aria-pressed={shown}>{shown ? "★" : "☆"}</button>
    </form>
  );
}
```
**When / When NOT (kokhon):** Use for form submits and small mutations. For server data with caching, polling and pagination, TanStack Query still fits. React 19.2 also added `<Activity>` (hide UI but keep its state) and `useEffectEvent` (read the latest props inside an effect; never put it in the dependency array).
**Real-world scenario:** Favourite button: the star fills at once. If the request fails, `useOptimistic` returns to the real value, and you show a message.
**Interview line:** "React 19 Actions handle pending, errors and optimistic state for async mutations, so I write the mutation and the rollback comes with it." (বাংলা মানে: React 19-এর Action pending, error আর optimistic অবস্থা নিজে সামলায়; আমি শুধু mutation লিখি।)
**Trap:** Saying `useFormState`: it was renamed to `useActionState`. Also expecting `useOptimistic` to save anything; it only changes what is shown while the action runs.

### Q: Next.js 16 — "use cache", updateTag, proxy.ts. What changed?

> 🇧🇩 **সহজ বাংলায়:** আগে প্রশ্ন ছিল "কেন cache হয়ে গেল?", এখন Cache Components চালু থাকলে নিয়ম উল্টো: তুমি "use cache" না লিখলে কিছুই cache হয় না। তাই উত্তরের আগে বলো কোন version আর কোন model।

**What (ki):** With **Cache Components** on, dynamic code runs at request time by default and caching is opt-in with `"use cache"`. `cacheTag` and `cacheLife` label a cached part and set its lifetime. `middleware.ts` became `proxy.ts`. `params`, `searchParams`, `cookies()` and `headers()` must be awaited, and request data must sit inside `<Suspense>` or the build stops with an error. Turbopack is the default bundler. New projects from 16.4 (October 2026) have Cache Components on; existing apps may still use the older model.
**Why (keno):** "Next caches fetch by default" was true for one version, and is wrong for others. Naming the version is the senior answer.
**How (kivabe):**
```jsx
import { Suspense } from "react";
import { cacheTag, cacheLife } from "next/cache";

// Known ids are built early. Without this, `await params` is request data:
// the build fails unless you read it inside <Suspense>.
export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }];
}

async function ProductInfo({ id }) {      // same for everyone → cached
  "use cache";
  cacheTag(`product-${id}`);
  cacheLife("hours");
  const p = await db.product.find(id);
  return <h1>{p.name}</h1>;
}

export default async function Page({ params }) {
  const { id } = await params;
  return (
    <>
      <ProductInfo id={id} />
      <Suspense fallback={<StockSkeleton />}>
        <LiveStock id={id} />             {/* request time, never cached */}
      </Suspense>
    </>
  );
}
```
| Situation | Use |
|---|---|
| Server Action, the editor must see the change now | `updateTag(tag)` |
| Public content, a short delay is fine | `revalidateTag(tag, "max")` |
| Webhook in a Route Handler, stale data not allowed | `revalidateTag(tag, { expire: 0 })` |

**When / When NOT (kokhon):** Cache only what is the same for everyone who shares the key. Never put a per-user price in a shared cached part.
**Real-world scenario:** Product page: description cached for hours, stock live, price depends on the logged-in customer. One page, three rules.
**Interview line:** "First I name the version and the cache model. With Cache Components, caching is opt-in, and after a write I choose updateTag for read-your-own-write or revalidateTag with 'max' for stale-while-revalidate." (বাংলা মানে: আগে version আর cache-এর নিয়ম বলি; তারপর নিজের বদল সাথে সাথে দেখাতে updateTag, একটু দেরি চললে revalidateTag।)
**Trap:** Checking permission only in `proxy.ts`. Next.js itself says Proxy is not an authorization boundary: use it for quick redirects, and check access next to the data, in the action, route handler or data layer.

### Q: Server Actions vs Route Handlers vs API routes

> 🇧🇩 **সহজ বাংলায়:** নিজের UI-র form-এর জন্য Server Action, বাইরের system বা webhook-এর জন্য Route Handler। Action-ও আসলে public POST endpoint, তাই ভেতরে auth আর validation প্রতিবারই লাগবে।

**What (ki):** **Server Action:** a server function callable from client components/forms (`"use server"`), great for mutations from your own UI. **Route Handler:** `app/api/.../route.js` exporting GET/POST, a real HTTP endpoint for external callers, webhooks, mobile apps.
**Why (keno):** Choosing wrong means either building needless API plumbing for your own form, or exposing an action where a public API contract was needed.
**How (kivabe):**
```jsx
// Server Action
"use server";
export async function createOrder(formData) {
  const user = await requireUser();        // ALWAYS auth-check inside
  const data = schema.parse(Object.fromEntries(formData));
  await db.order.create({ data: { ...data, userId: user.id } });
  revalidatePath("/orders");
}
// Route Handler — for webhooks / third parties
export async function POST(req) { /* verify signature, process, return Response */ }
```
**When / When NOT (kokhon):** Own UI mutation → Server Action. Webhook, public API, mobile client, file download with custom headers → Route Handler. Server Actions are still public POST endpoints under the hood, authenticate and authorize inside every one; never trust hidden form fields for userId/price.
**Real-world scenario:** Checkout form uses a Server Action; the payment gateway callback hits a Route Handler that verifies the webhook signature.
**Interview line:** "Server Actions for my own UI mutations with auth and validation inside each one; Route Handlers when an external system needs an HTTP contract." (বাংলা মানে: নিজের UI mutation-এ Server Action, বাইরের HTTP contract লাগলে Route Handler; দুটোতেই auth ভেতরে।)
**Trap:** "Server Actions are safe because they're not an API", anyone can POST to them; treat as untrusted input, same as any endpoint. (CSRF: Next.js checks Origin for actions, but authz is still yours.)

### Q: Metadata, SEO, images and fonts in Next.js

> 🇧🇩 **সহজ বাংলায়:** Title আর share preview server থেকেই আসতে হবে, নাহলে Google আর Facebook ঠিকমতো পড়তে পারে না। Hero image-এ preload, বাকিগুলো lazy; প্রতিটা ছবির width/height থাকলে layout লাফায় না।

**What (ki):** `metadata` export / `generateMetadata` sets title, description, Open Graph (social share) tags server-side. `next/image` serves resized modern-format images with width/height to prevent layout shift. `next/font` self-hosts fonts and avoids flash/shift.
**Why (keno):** SEO and Core Web Vitals move ranking and conversion, so tie each metadata/image/font choice to LCP or CLS.
**How (kivabe):**
```jsx
export async function generateMetadata({ params }) {
  const { slug } = await params; // Next 15+: params is a Promise; Next 16 removed sync access
  const p = await getProduct(slug);
  return { title: p.name, description: p.summary, openGraph: { images: [p.image] } };
}
<Image src={p.image} alt={p.name} width={800} height={600} preload /> // hero only (Next 16; older versions: priority)
```
**When / When NOT (kokhon):** `preload` (called `priority` before Next 16) only for the LCP hero image; lazy-load below-fold images. Unique title/description per indexable page; `noindex` for dashboards/search-result pages.
**Real-world scenario:** Product pages get correct share previews and fast LCP from a properly sized hero image instead of a 4MB original.
**Interview line:** "Server-rendered metadata for SEO and sharing, next/image with dimensions and preload only on the hero, next/font to kill font shift." (বাংলা মানে: metadata server-এ, next/image-এ মাপসহ preload শুধু hero-তে, font-এ next/font।)
**Trap:** Client-side `document.title` hacks for SEO pages; missing alt text (accessibility + SEO).

---

## Part 6 — Performance

> 🇧🇩 **সহজ বাংলায়:** Performance মানে অনুমান নয়, মাপা। কোন metric খারাপ, কেন খারাপ, সেটা বের করে একটা কারণ সারাও।

### Q: Core Web Vitals — LCP, INP, CLS. Diagnose each.

> 🇧🇩 **সহজ বাংলায়:** LCP মানে বড় জিনিসটা কত দ্রুত দেখা গেল, INP মানে click-এর পর screen কত দ্রুত সাড়া দিল, CLS মানে জিনিসপত্র কতটা লাফালো। কোনটা খারাপ সেটা real user-এর ডেটায় দেখে কারণ ধরে সারাতে হয়।

**What (ki):** Google's user-experience metrics. **LCP** (Largest Contentful Paint): when the biggest visible element (hero image/headline) appears, loading speed. **INP** (Interaction to Next Paint): delay from click/tap/keypress to visual response, responsiveness. **CLS** (Cumulative Layout Shift): how much content jumps around while loading, visual stability.
**Why (keno):** They affect SEO ranking and conversion; naming the three metrics earns nothing without one diagnosis per metric.
**How (kivabe):**
- LCP slow → hero image shipped as a 4MB original with no preload, render-blocking CSS/JS, slow server (TTFB), client-side-only rendering. Fix: `next/image` + `preload` on the hero, SSG/ISR/CDN, less JS.
- INP slow → a >200ms JS task on click, e.g. re-rendering 2,000 rows per keystroke. Fix: split work, memoize/virtualize lists, move heavy compute to worker, debounce input handlers, smaller components.
- CLS high → images/ads without dimensions, fonts swapping, content injected above. Fix: width/height or aspect-ratio, `next/font`, reserve space with skeletons.
Measure: Lighthouse (lab) + real-user data (field), lab alone can lie; check the actual device/network of your users.
**When / When NOT (kokhon):** Optimize the metric that is actually failing for real users; a 100 Lighthouse score on a logged-in dashboard is worth less than the feature delayed to get it.
**Real-world scenario:** Storefront LCP hurt by a full-size banner; resizing + preload + CDN fixes it. Dashboard INP hurt by rendering 2,000 table rows; virtualization fixes it.
**Interview line:** "LCP is loading, INP is interaction responsiveness, CLS is layout stability, I measure with field data, then fix the specific cause: image/server for LCP, main-thread work for INP, reserved space for CLS." (বাংলা মানে: LCP loading, INP সাড়া, CLS স্থিরতা; field data দেখে নির্দিষ্ট কারণ সারাই।)
**Trap:** Quoting thresholds from memory as the answer; method + causes matter more. Also confusing FID (old metric) with INP (current).

### Q: Bundle size, code splitting, lazy loading

> 🇧🇩 **সহজ বাংলায়:** Browser-এ পাঠানো প্রতিটা KB JS download, parse, execute তিনটাই খরচ করে, সস্তা ফোনে সেটা টের পাওয়া যায়। Chart বা editor-এর মতো ভারী জিনিস শুধু দরকারের সময় lazy load করো, hero কখনোই নয়।

**What (ki):** Bundle = JS files shipped to browser. Code splitting = break into chunks loaded per route/feature. Lazy loading = download a chunk only when needed (`React.lazy` / `next/dynamic`).
**Why (keno):** Every KB of JS is download + parse + execute on possibly slow phones/networks; unused admin code should not slow the storefront.
**How (kivabe):**
```jsx
const Chart = dynamic(() => import("./Chart"), { loading: () => <Skeleton /> });
// import only what you use:
import { format } from "date-fns";        // tree-shaking drops the rest
// not: import _ from "lodash" (whole library) — use lodash-es named imports
```
Analyze with bundle analyzer; check heavy deps (moment → date-fns/dayjs, full icon packs → per-icon imports). Route-level splitting is automatic in Next.js.
**When / When NOT (kokhon):** Lazy-load below-fold, modal-only, admin-only, chart/editor code. Don't lazy-load the hero/LCP content, that delays the most important paint. Prefetch on hover/intent for likely-next routes.
**Real-world scenario:** Rich text editor used only in admin was in the main bundle; dynamic import removed it from every customer page load.
**Interview line:** "I split by route automatically, lazy-load heavy feature code like charts and editors, import libraries by name for tree-shaking, and verify with a bundle analyzer." (বাংলা মানে: route অনুযায়ী split, ভারী feature lazy, নাম ধরে import, analyzer দিয়ে যাচাই।)
**Trap:** Lazy-loading everything including above-fold content, creating waterfall delays; or optimizing KB while shipping render-blocking everything.

### Q: Virtualized lists and rendering 10,000 rows

> 🇧🇩 **সহজ বাংলায়:** 10,000 row-র DOM বানালে scroll আর click দুটোই ভারী হয়ে যায়। Virtualization-এ শুধু চোখে দেখা ~20টা row DOM-এ থাকে, বাকিগুলো scroll-এর সঙ্গে বদলে যায়।

**What (ki):** Virtualization (windowing) renders only the ~20 rows visible in the viewport plus a small buffer, recycling them on scroll, DOM stays tiny regardless of data size.
**Why (keno):** 10,000 DOM nodes = slow render, slow scroll, high memory, bad INP. Pagination is the simpler alternative when UX allows.
**How (kivabe):** Use a library (TanStack Virtual / react-window): container with fixed height, total scroll height = rows × row height, absolutely-position visible rows. Pair with server pagination or infinite scroll so you don't even download 10k rows at once. Keep row component memoized, stable keys, fixed/measured row heights.
**When / When NOT (kokhon):** Virtualize long scrollable lists/tables/logs. Prefer pagination for SEO pages, printable reports, and when users need find-in-page / select-all. Don't hand-roll virtualization in production, edge cases (variable heights, keyboard nav) are deep.
**Real-world scenario:** Stock ledger with thousands of movements scrolls smoothly virtualized; the printable monthly report uses server pagination instead.
**Interview line:** "For lists past a few hundred rows I virtualize so only visible rows exist in the DOM, combined with server-side fetching; pagination when SEO or printing matters." (বাংলা মানে: লম্বা list-এ virtualize করি যাতে শুধু দেখা row DOM-এ থাকে; SEO/print-এ pagination।)
**Trap:** Rendering all rows but hiding with CSS, DOM cost remains. Also index keys inside virtual lists breaking row state on scroll.

### Q: Search input done right — debounce, race, cancellation, cache

> 🇧🇩 **সহজ বাংলায়:** Search-এ debounce, পুরনো request abort, query অনুযায়ী cache, আর আগের ফল ধরে রাখা, এই চারটে মিললেই race আর flicker দুটোই বন্ধ। Debounce শুধু UX, server-এ rate limit আর index তবু লাগবে।

**What (ki):** The complete autocomplete pattern combining this file: debounce input, cancel stale requests, ignore out-of-order responses, cache results, show loading/empty/error states, keyboard accessible.
**Why (keno):** One build tests five things at once: debounce, cancellation, caching, response ordering, and loading states.
**How (kivabe):**
```jsx
const debounced = useDebouncedValue(query, 300);
const { data } = useQuery({
  queryKey: ["search", debounced],
  queryFn: ({ signal }) => fetch(`/api/search?q=${debounced}`, { signal }).then(r => r.json()),
  enabled: debounced.length > 1,
});
```
TanStack Query passes an AbortSignal and caches per query string; manual version uses AbortController in effect cleanup (Part 3). Keep previous results visible while loading (`placeholderData`) to avoid flicker.
**When / When NOT (kokhon):** Min characters (2–3) before searching; server must still rate-limit and use an index, debounce is UX, not protection.
**Real-world scenario:** Customer search in POS: typing "rah" shows cached instant results, slow earlier response never overwrites newer.
**Interview line:** "Debounce the input, abort stale requests, cache by query key, and keep previous data during refetch, that kills races and flicker together." (বাংলা মানে: debounce, stale request abort, query key-তে cache, আগের ডেটা ধরে রাখা; race আর flicker বন্ধ।)
**Trap:** Debounce only, no cancellation, a slow first response still overwrites the second. Order of arrival is not order of sending.

---

## Part 7 — Browser Internals & Security Basics

> 🇧🇩 **সহজ বাংলায়:** Browser কীভাবে page আঁকে আর কোথায় ডেটা রাখা নিরাপদ, এই দুটো জানলেই অনেক bug নিজে থেকেই ধরা পড়ে।

### Q: Critical rendering path — from HTML to pixels

> 🇧🇩 **সহজ বাংলায়:** HTML থেকে DOM, CSS থেকে CSSOM, তারপর layout, paint, composite। Width বদলে animation করলে প্রতিবার layout হয় বলে আটকায়; transform/opacity শুধু composite-এ হয় বলে মসৃণ।

**What (ki):** Browser parses HTML → DOM (document tree); parses CSS → CSSOM (style tree); combines → render tree; **layout** (sizes/positions, also called reflow); **paint** (draw pixels); **composite** (layer GPU assembly). JS can block parsing (unless `defer`/`async`); CSS blocks first paint.
**Why (keno):** Explains render-blocking, layout thrash, and why transform/opacity animations are smooth but width/top animations stutter.
**How (kivabe):** Reading layout (`offsetHeight`) right after writing styles in a loop forces synchronous reflow each time, batch reads, then writes. Animate `transform`/`opacity` (composite-only, no layout/paint). `defer` scripts run after parsing, in order; `async` runs whenever downloaded.
**When / When NOT (kokhon):** Inline critical CSS for above-fold on landing pages; defer non-critical JS. Don't micro-optimize a dashboard's rendering path before fixing data/API slowness, measure first.
**Real-world scenario:** Sticky header scroll handler reading `offsetTop` and writing class per scroll event causes jank; throttle + transform fixes it.
**Interview line:** "HTML to DOM, CSS to CSSOM, then layout, paint, composite, I avoid forced reflows and animate transform/opacity to stay on the compositor." (বাংলা মানে: DOM, CSSOM, layout, paint, composite; forced reflow এড়াই, transform/opacity animate করি।)
**Trap:** "Repaint and reflow are the same", reflow (layout) is the expensive one; paint without layout is cheaper; composite-only is cheapest.

### Q: Event bubbling, delegation, and React events

> 🇧🇩 **সহজ বাংলায়:** Button-এ click করলে ঘটনাটা বাবা-মা component বেয়ে ওপরে ওঠে, এটাই bubbling। তাই parent-এ একটাই listener বসিয়ে হাজার row সামলানো যায়; stopPropagation আর preventDefault কিন্তু আলাদা কাজ।

**What (ki):** Click on a button also "bubbles" up through parents to document. **Delegation:** one listener on a parent handles events for many children, checking `event.target`. React attaches listeners at the root and simulates bubbling (synthetic events).
**Why (keno):** Fewer listeners, works for dynamically added rows; also explains "my parent onClick fired too" bugs.
**How (kivabe):**
```jsx
<ul onClick={e => { const id = e.target.closest("[data-id]")?.dataset.id; if (id) select(id); }}>
```
`e.stopPropagation()` stops bubbling; `e.preventDefault()` stops browser default (form submit, link navigation), different things.
**When / When NOT (kokhon):** Delegate for big lists/menus. Don't stopPropagation everywhere by habit, it breaks analytics, outside-click-to-close, and dropdown logic.
**Real-world scenario:** Modal closes on backdrop click; clicks inside must not bubble to backdrop, check target or stop propagation on the panel only.
**Interview line:** "Events bubble to ancestors, so I can delegate one parent listener for many children; stopPropagation and preventDefault solve different problems." (বাংলা মানে: event ওপরে bubble করে বলে parent-এ এক listener-এ অনেক child সামলাই।)
**Trap:** Confusing capture vs bubble phase order in MCQ: capture goes down first, then target, then bubble up.

### Q: Storage — cookies vs localStorage vs sessionStorage vs IndexedDB

> 🇧🇩 **সহজ বাংলায়:** Auth token localStorage-এ রাখলে যেকোনো XSS সেটা পড়ে নিতে পারে। HttpOnly cookie JS পড়তেই পারে না, তাই auth ওখানে; theme-এর মতো নিরীহ পছন্দ localStorage-এ চলবে।

**What (ki):** **Cookies:** small (~4KB), sent with every request to the domain, can be HttpOnly (JS cannot read, safer for auth), expiry/path/domain rules. **localStorage:** ~5MB, JS-only, survives restart, synchronous (blocks thread). **sessionStorage:** same but per-tab, cleared on tab close. **IndexedDB:** large structured data, async, for offline apps/caches.
**Why (keno):** Wrong storage = security hole (token in localStorage readable by any XSS) or performance bug (big JSON in localStorage parsed on main thread).
**How (kivabe):** Auth session/token → HttpOnly Secure SameSite cookie (see api-auth-security file). UI prefs (theme, sidebar) → localStorage. Tab-only wizard draft → sessionStorage. Offline product catalog → IndexedDB. Never store secrets/passwords in any JS-readable storage.
**When / When NOT (kokhon):** localStorage is not a database and not secure storage; it is also per-origin (protocol+domain+port).
**Real-world scenario:** Theme flash on load fixed by reading localStorage in a tiny inline script before paint; auth stays in HttpOnly cookie so XSS cannot steal it.
**Interview line:** "Cookies for auth because HttpOnly protects them from XSS, localStorage for harmless preferences, IndexedDB for large offline data." (বাংলা মানে: auth HttpOnly cookie-তে, নিরীহ পছন্দ localStorage-এ, বড় offline ডেটা IndexedDB-তে।)
**Trap:** "localStorage is secure because it's on the user's machine", any JS on the origin (including injected) reads it.

### Q: CORS — what it is and is not

> 🇧🇩 **সহজ বাংলায়:** CORS হলো browser-এর অনুমতি ব্যবস্থা: অন্য origin-এর JS response পড়তে পারবে কিনা। এটা API-র নিরাপত্তা নয়, curl এসব মানে না; তাই exact origin allowlist করো, auth আলাদা করে রাখো।

**What (ki):** **CORS (Cross-Origin Resource Sharing):** browser rule that JS on origin A may not read responses from origin B unless B sends permission headers (`Access-Control-Allow-Origin`). Complex requests trigger a preflight `OPTIONS` check first.
**Why (keno):** Every Next.js + separate Laravel/Node API setup hits it; misunderstanding leads to insecure `*` everywhere.
**How (kivabe):**
```
Access-Control-Allow-Origin: https://app.example.com   (exact origin, not * with credentials)
Access-Control-Allow-Credentials: true                  (cookies allowed)
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```
Frontend fetch with cookies needs `credentials: "include"`. Same-origin requests (Next.js route handlers proxying to Laravel) avoid CORS entirely, a common architecture choice.
**When / When NOT (kokhon):** CORS is a browser protection for users, NOT API security, curl/Postman ignore it; your API still needs auth. Never reflect any Origin back with credentials allowed.
**Real-world scenario:** `app.` frontend calls `api.` Laravel: allowlist the exact app origin + credentials; wildcard breaks credentialed requests and would be unsafe anyway.
**Interview line:** "CORS is the browser asking the API for permission to let JS read cross-origin responses; I allowlist exact origins, and it never replaces authentication." (বাংলা মানে: CORS cross-origin response পড়ার অনুমতি; exact origin allowlist করি, auth-এর বিকল্প নয়।)
**Trap:** "Fixing CORS" by disabling it / `*` in production, or thinking CORS blocks the request from reaching the server, simple requests are sent; the browser blocks JS from *reading* the response.

### Q: CSP and XSS defense on the frontend

> 🇧🇩 **সহজ বাংলায়:** React text নিজে escape করে, কিন্তু dangerouslySetInnerHTML দিলেই সেই সুরক্ষা শেষ। দরকার হলে DOMPurify দিয়ে পরিষ্কার করো, আর CSP header রাখো শেষ জাল হিসেবে।

**What (ki):** **XSS (cross-site scripting):** attacker injects JS into your page (e.g. via a comment field) that runs in victims' browsers. **CSP (Content Security Policy):** a response header allowlisting where scripts/styles/images may load from, a safety net if injection happens.
**Why (keno):** React escapes text by default, but `dangerouslySetInnerHTML`, `href={userUrl}` (`javascript:` URLs), and third-party scripts reopen the hole.
**How (kivabe):**
```
Content-Security-Policy: default-src 'self'; script-src 'self'; img-src 'self' data: https:; frame-ancestors 'none'
```
Render user content as text; if HTML is truly needed, sanitize with DOMPurify. Validate URLs before putting in `href`. Start CSP in report-only mode, fix violations, then enforce.
**When / When NOT (kokhon):** CSP is defense-in-depth, not a substitute for escaping/sanitizing. Overly strict CSP breaks analytics/widgets, roll out gradually.
**Real-world scenario:** Product descriptions contain supplier HTML; DOMPurify strips scripts/event handlers before render, CSP blocks anything that slips through.
**Interview line:** "React escaping is the first line, DOMPurify for any raw HTML, and a strict CSP as the safety net, plus HttpOnly cookies so even successful XSS cannot steal the session." (বাংলা মানে: escaping প্রথম লাইন, raw HTML-এ DOMPurify, CSP safety net, session HttpOnly cookie-তে।)
**Trap:** Trusting frontend sanitization only, stored content must also be safe when rendered in emails, admin panels, other clients.

### Q: Accessibility basics a senior should not skip

> 🇧🇩 **সহজ বাংলায়:** Clickable div-এর বদলে button, প্রতিটা input-এ label, keyboard দিয়ে পুরো flow চলা, এগুলোই মূল। ARIA শেষ উপায়, ভুল ARIA না থাকার চেয়েও খারাপ।

**What (ki):** Semantic HTML (`button`, `label`, headings in order), keyboard navigation with visible focus, alt text, sufficient color contrast, ARIA only when native HTML cannot express it.
**Why (keno):** Legal/enterprise requirements, real users, and interviewers check it in practical rounds.
**How (kivabe):** Every input has a `<label htmlFor>`; clickable divs become `<button>`; modals trap focus and close on Escape; errors linked with `aria-describedby`; test by tabbing through the page.
**When / When NOT (kokhon):** ARIA roles on divs are a last resort, "no ARIA is better than bad ARIA".
**Real-world scenario:** POS cashier uses keyboard only; focus order and Enter-to-submit make or break speed.
**Interview line:** "Semantic HTML first, labelled inputs, visible focus, keyboard-complete flows, ARIA only to fill genuine gaps." (বাংলা মানে: semantic HTML আগে, label, visible focus, keyboard-complete flow; ARIA শুধু ফাঁক ভরতে।)
**Trap:** `outline: none` without a focus replacement; placeholder used as the only label.

---

## Part 8 — Vue Comparison

> 🇧🇩 **সহজ বাংলায়:** Vue নিয়ে বাড়িয়ে বলার দরকার নেই। মিল আর ফারাকটা সৎভাবে বলতে পারলেই যথেষ্ট, গভীরতা React-এ।

### Q: React vs Vue — how do they differ, when would you pick each?

> 🇧🇩 **সহজ বাংলায়:** React JS-প্রথম, পছন্দ নিজের; Vue template-প্রথম, reactivity নিজে থেকে track করে বলে deps array-র ঝামেলা নেই। কোনটা নেবে সেটা দল আর hiring-এর সিদ্ধান্ত, benchmark-এর নয়।

**What (ki):** Both are component UI libraries/frameworks. React: JS-first (JSX), unopinionated, the largest hiring pool and library ecosystem, you choose state/router/data tools. Vue: template-first (HTML-like templates + directives), more built-in conventions, reactivity system tracks dependencies automatically. Nuxt ≈ Next.js for Vue (SSR/file routing).
**Why (keno):** Shows breadth without pretending deep expertise you don't have; honest comparison beats fanboy answers.
**How (kivabe):**
```vue
<script setup>
import { ref, computed } from "vue";
const count = ref(0);                    // reactive value
const double = computed(() => count.value * 2); // auto-tracked, cached
</script>
<template><button @click="count++">{{ double }}</button></template>
```
Key differences: Vue reactivity (`ref`/`reactive`, Proxy-based) updates precisely what depends on changed data; React re-renders components and diffs. Vue `computed`/`watch` ≈ derived values/effects with automatic dependency tracking, no deps arrays, so no stale-closure class of bugs, but automatic tracking can hide which change triggered an update. Pinia ≈ Zustand/Redux for Vue. Composition API ≈ hooks (reusable logic), Options API is the older object style.
**When / When NOT (kokhon):** Pick by team skill, hiring pool, ecosystem needs, existing codebase, not by benchmark trivia. React: larger job market/ecosystem. Vue: gentler learning curve, template syntax many backend developers read faster.
**Real-world scenario:** Migrating a Vue admin to React for hiring reasons is a business decision; the component/state concepts transfer almost 1:1.
**Interview line:** "React is JS-first and unopinionated with the biggest ecosystem; Vue is template-first with automatic reactivity tracking and more conventions, I'd choose by team and ecosystem, the concepts transfer." (বাংলা মানে: React JS-first ও unopinionated, Vue template-first ও auto-tracking; দল আর ecosystem দেখে বাছি।)
**Trap:** Claiming one is "faster" in general, or listing Vue features you cannot explain if it's on your CV, downgrade honestly: "I have used Vue, React/Next is my depth."

---

## Drills — Do Without Looking, Then Check

> 🇧🇩 **সহজ বাংলায়:** উত্তর না দেখে আগে নিজে চেষ্টা করো। আটকালে বুঝবে কোন অংশটা আবার পড়তে হবে।

### Drill 1: Output prediction
```js
console.log("a");
setTimeout(() => console.log("b"), 0);
Promise.resolve().then(() => console.log("c"));
console.log("d");
for (var i = 0; i < 2; i++) setTimeout(() => console.log("var", i), 0);
for (let j = 0; j < 2; j++) setTimeout(() => console.log("let", j), 0);
```
**Answer:** `a, d, c, b, var 2, var 2, let 0, let 1`. Sync first (a, d), microtask (c), then macrotasks in order (b, var timers sharing one i=2, let timers each with own j).

### Drill 2: Fix the stale interval
Component should count up every second but stays at 1. Write two fixes.
**Answer:** (1) Functional update: `setInterval(() => setCount(c => c + 1), 1000)` with `[]` deps + cleanup. (2) Add `count` to deps so effect re-creates interval each tick (works, more churn). Root cause: closure captured `count = 0`.

### Drill 3: State placement design
Page: header (user name, cart count), product grid (server data, filters in URL), cart drawer (open/closed, items from server), theme toggle. Where does each state live?
**Answer:** User/theme: Context (rare change) or server-passed props. Products: TanStack Query keyed by filter params; filters in URL search params. Cart items: server state (Query) with mutation invalidation; drawer open: local/Zustand client state. No Redux needed; justify each by category (server vs client, frequency, distance).

### Drill 4: Next.js page choices
Assign SSG / ISR / dynamic / streaming: (a) blog post, (b) product page price changes daily, (c) my orders, (d) dashboard with slow chart + fast KPIs.
**Answer:** (a) SSG. (b) ISR with tag revalidation on price edit. (c) Dynamic SSR, never shared-cached. (d) Streaming: shell + KPIs first, chart in Suspense.

### Drill 5: Spot the bugs
```jsx
function List({ items }) {
  const [sel, setSel] = useState(null);
  useEffect(() => { setSel(items[0]); }, []);       // bug?
  return items.map((it, i) => (
    <div key={i} onClick={() => setSel(it)}>{it.name}</div>  // bug?
  ));
}
```
**Answer:** Effect with `[]` ignores later `items` changes (stale) and derived-from-prop state is an anti-pattern, initialize from prop, use `key` on parent to reset, or derive selection. Index key breaks identity on reorder/delete, use `it.id`. Clickable div: use `<button>` for keyboard access.

### Drill 6: Implement debounce from memory + explain throttle difference
**Answer:** See Part 1 implementation. Debounce = run after silence (search); throttle = max once per interval during activity (scroll). Mention cleanup/cancel and stable identity in React.

### Drill 7: Performance diagnosis
Mobile product page: LCP poor, layout jumps, tap on "Add" feels laggy. One cause + fix each.
**Answer:** LCP: oversized hero → `next/image`, preload, CDN/ISR. CLS: image without dimensions → width/height/aspect-ratio, font handling. INP: heavy click handler/re-render → smaller component, memoize/virtualize, split long task, optimistic UI.

---

## Exit Checklist — React / Next.js

> 🇧🇩 **সহজ বাংলায়:** প্রতিটা লাইন 60 সেকেন্ডে উদাহরণসহ মুখে বলতে পারলে তবেই টিক দাও।

Tick only when you can explain it out loud in 60 seconds with an example, no notes.

- [ ] var/let/const, TDZ, scope, hoisting, predict output
- [ ] Closures incl. loop 3,3,3 and stale-closure bug + 3 fixes
- [ ] `this` 4 rules + arrow lexical; prototypes vs class sugar
- [ ] `==` vs `===`, coercion traps, object identity
- [ ] Event loop: sync → microtasks → macrotask; predict 1,4,3,2 style output
- [ ] Promises: all / allSettled / race, await-in-loop trap, error handling
- [ ] Debounce + throttle: implement both, choose correctly, React identity trap
- [ ] Render / reconciliation / commit; what triggers re-render; mutation trap
- [ ] Keys and index-key failure; key-as-reset trick
- [ ] Controlled vs uncontrolled; rules of hooks and why
- [ ] useState functional updates, lazy init, batching, snapshot nature
- [ ] useEffect deps, cleanup, AbortController race fix, "no effect needed" cases
- [ ] useMemo/useCallback/memo: when and when NOT, Profiler-first
- [ ] useRef vs state; custom hook design with cleanup
- [ ] State decision: server (TanStack Query) vs local vs Context vs Zustand/Redux vs URL
- [ ] Forms: shared schema, server re-validation, field errors, pending/idempotent submit
- [ ] Error boundaries (what they don't catch) + Suspense skeletons
- [ ] RSC vs Client Components: boundary low, serializable props, server-only secrets
- [ ] SSG / ISR / SSR / streaming: choose per page, never cache personal data
- [ ] Next caching: old four layers vs `"use cache"`; updateTag vs revalidateTag(tag,'max'); stale-data diagnosis
- [ ] React 19 Actions: useActionState, useOptimistic, useFormStatus, use
- [ ] Server Actions vs Route Handlers; auth inside every action
- [ ] Metadata/SEO, next/image preload rules, next/font
- [ ] Core Web Vitals LCP/INP/CLS: cause + fix each, field vs lab data
- [ ] Bundle splitting, lazy loading, tree-shaking, analyzer
- [ ] Virtualized lists vs pagination
- [ ] Autocomplete pattern end-to-end (debounce + abort + cache)
- [ ] Rendering path, reflow vs paint vs composite, event delegation
- [ ] Storage choice incl. why auth cookie is HttpOnly
- [ ] CORS exact-origin + credentials; CSP + XSS defense in depth
- [ ] Accessibility basics; React vs Vue honest comparison

---

⬅ [README](../README.md) · [Visual poster](../visuals/react-nextjs.md) · [Glossary](../glossary-bangla.md) · Prev: [Node.js + TypeScript](node-typescript.md) · Next: [API + Auth + Security](api-auth-security.md) ➡
