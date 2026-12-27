# React + Next.js: Visual Cockpit

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/react-nextjs.md) · [Glossary](../glossary-bangla.md) · Prev: [Node + TypeScript](node-typescript.md) · Next: [API + Auth + Security](api-auth-security.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** আগে 0 নম্বর cockpit আর 1 নম্বর anchor wall দেখো, 39টা প্রশ্নের ছবি একসাথে পাবা।
> তারপর JS-এর ভিত্তি (§2), তারপর React: state (অবস্থা/ডেটা) বদলালে UI (পর্দায় যা দেখা যায়) আবার তৈরি হয়।
> Next.js অংশে দুইটা প্রশ্ন: কোথায় তৈরি হলো, আর কতটা fresh (টাটকা) আছে।
> 🔴 trap এড়াও, 🔵 লাইন মুখে বলো, শেষে drills দিয়ে যাচাই করো।

> **Source:** [topics/react-nextjs.md](../topics/react-nextjs.md) - 746 lines, **39 Qs, all encoded below** · Palace: **Theatre Stage**
> Legend: 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say aloud

**সূচি (Contents):**

- [0. ONE-GLANCE COCKPIT: 10 seconds](#0-one-glance-cockpit-10-seconds)
- [1. CONDENSED ANCHOR WALL: all 39 Qs in one screen](#1-condensed-anchor-wall-all-39-qs-in-one-screen)
- [2. JS SEMANTICS MEGA-GRIDS](#2-js-semantics-mega-grids)
- [3. REACT MENTAL MODEL: render ≠ DOM](#3-react-mental-model-render--dom)
- [4. HOOKS MEGA-MATRIX](#4-hooks-mega-matrix)
- [5. STATE HOMES: the senior decision tree](#5-state-homes-the-senior-decision-tree)
- [6. NEXT.JS APP ROUTER: where built, how fresh](#6-nextjs-app-router-where-built-how-fresh)
- [7. PERFORMANCE: measure, then fix the failing metric](#7-performance-measure-then-fix-the-failing-metric)
- [8. BROWSER PIPELINE + SECURITY + A11Y](#8-browser-pipeline--security--a11y)
- [9. DRILLS: answers encoded (cover, say, check)](#9-drills-answers-encoded-cover-say-check)
- [🔴 10. TRAP WALL: every kill-shot, grouped](#-10-trap-wall-every-kill-shot-grouped)
- [🔵 11. INTERVIEW LINES BANK: 60-second say-aloud set](#-11-interview-lines-bank-60-second-say-aloud-set)
- [12. COVERAGE CHECKLIST: 39/39 Qs encoded](#12-coverage-checklist-3939-qs-encoded)

## 0. ONE-GLANCE COCKPIT: 10 seconds
> 🇧🇩 সহজ বাংলায়: পুরো বিষয় এক নজরে: JS এক thread-এ চলে, React state থেকে UI বানায়, Next ঠিক করে কোথায় তৈরি হবে আর কতটা fresh থাকবে।

```text
╔══════════════════════════════════════════════════════════════════════════════════════╗
║ JS BRAIN      1 thread · sync → ALL microtasks → paint? → 1 macrotask → repeat       ║
║               closure=backpack · this=caller · === identity · let=own binding        ║
║ REACT LOOP    state/context/parent → RENDER(fn→tree) → DIFF(reconcile) → COMMIT(DOM) ║
║               re-render cheap · DOM/layout/heavy-render expensive · never mutate     ║
║ HOOKS         same order every render · state=snapshot · effect=sync external world  ║
║               functional update if next←prev · cleanup everything you subscribe     ║
║ STATE HOMES   server→TanStack/Next · local→useState · URL→shareable · rare→Context   ║
║               shared-complex-client→Zustand/Redux · derive in render, don't store    ║
║ NEXT.JS       RSC default (0 JS, secrets OK) · "use client" = interactive leaf only  ║
║               SSG build · ISR static+revalidate · SSR per-request · Stream shell→parts║
║               4 caches: request-memo · Data · Full-Route · Router                    ║
║ PERF          LCP≤2.5s · INP≤200ms · CLS≤0.1 (@75th pct) · split/lazy/virtualize    ║
║ BROWSER       HTML→DOM + CSS→CSSOM → render tree → layout → paint → composite        ║
║ SECURITY      escape by default · DOMPurify raw HTML · CSP net · HttpOnly auth cookie║
╚══════════════════════════════════════════════════════════════════════════════════════╝
   ONE SENTENCE: 1-thread JS runs it · React: state→UI · Next: WHERE built + HOW FRESH
```

```mermaid
flowchart TD
    subgraph JS["🧠 JS CORE — 1 main thread"]
        A["sync stack"] --> B["drain ALL microtasks<br/>Promise.then · await · queueMicrotask"]
        B --> C{"paint chance"} --> D["ONE macrotask<br/>timer · click · I/O"] --> B
        E["closure 🎒 captured vars"] --- A
        F["this = caller · arrow = lexical"] --- A
    end
    subgraph REACT["🎭 REACT — state to UI"]
        G["state / context / parent render"] --> H["RENDER<br/>call fn, element tree"]
        H --> I["RECONCILE<br/>diff old vs new, keys=identity"]
        I --> J["COMMIT<br/>minimal DOM writes"] --> K["effects run<br/>cleanup before re-run/unmount"]
    end
    subgraph NEXT["🏠 NEXT.JS — where + freshness"]
        L["RSC trunk: server, DB, secrets, 0 JS"] --> M["Client leaves: hooks/events/browser"]
        N["SSG build-time"] --- O["ISR + revalidate/tag"] --- P["SSR per-request"] --- Q["Streaming Suspense"]
        R["4 caches"] --> S["updateTag / revalidateTag(tag,max) / Path, router.refresh"]
    end
    subgraph PERF["🚦 PROOF"]
        T["LCP ≤2.5s loading"] --- U["INP ≤200ms response"] --- V["CLS ≤0.1 stability"]
        W["bundle split, lazy, virtualize, Profiler first"]
    end
    JS --> REACT --> NEXT --> PERF
```

## 1. CONDENSED ANCHOR WALL: all 39 Qs in one screen
> 🇧🇩 সহজ বাংলায়: 39টা প্রশ্নের উত্তর এক পর্দায় ছোট করে; বিস্তারিত পরের section-গুলোতে।

| # | Q | Anchor (picture → rule) | 🔴 Kill-trap |
|---|---|---|---|
|1|var/let/const+TDZ| const-default, let-changes, var-never; TDZ=before-line=throw|`const`≠immutable object|
|2|Scope/hoisting| names registered first, lines run in order; fn-decl early, arrow=const value|"code moves to top"|
|3|Closure| backpack from birthplace; var-loop 3,3,3 · let-loop 0,1,2|≠ merely nested fn|
|4|`this`| caller decides: new>bind/call>obj.fn()>plain; arrow inherits|arrow can be re-bound|
|5|Prototype/class| chain delegation; class=sugar, methods shared once|method in ctor=copies|
|6|==/===| === type+value; == coerces; only `==null` idiom|objects === = identity|
|7|Event loop| sync→micro→paint?→macro; 1,4,3,2|`setTimeout 0`=immediate|
|8|Promises| pending→fulfilled/rejected; all/allSettled/race by partial-OK?|forget await; forEach async|
|9|Debounce/throttle| silence-then-once vs max-rate; search vs scroll|new debounced fn/render|
|10|Re-render| render→diff→commit; state/parent/context trigger|props as root cause; mutate|
|11|Keys| stable identity, state follows item not position; key=reset trick|index on reorder/delete; random|
|12|Controlled| React owns value vs DOM owns, read on submit; file always uncontrolled|value w/o onChange; undefined→""|
|13|Rules of hooks| same chairs same order; condition INSIDE hook|hook in if/loop/handler/early-return|
|14|useState| snapshot+batching; `c=>c+1`; lazy `()=>expensive()`|read-after-set expects new|
|15|useEffect| sync external + cleanup; derive in render, click in handler|missing deps; {} dep loops|
|16|Stale closure| captured snapshot frozen; functional/deps/latest-ref fixes|silence exhaustive-deps|
|17|Memo trio| useMemo=value, useCallback=fn-id, memo=skip if props shallow-eq|memoize everything; inline {} prop|
|18|useRef| stable `{current}`, no render; DOM/timer/latest|ref as hidden state UI needs|
|19|Custom hooks| `useX` packages stateful logic, small API+cleanup|15-field return; shared-state myth|
|20|State choice| server≠client≠URL≠local≠rare-shared (tree §5)|server data in Redux+manual cache|
|21|Drilling/composition| colocate→lift-nearest→children slots→Context/store|lift all to root mega-component|
|22|Forms| RHF+Zod client=UX, server=truth, 422→fields, idempotent submit|clear on error; errors on 1st key|
|23|Boundary/Suspense| isolate widget failure / local loading skeleton|boundary catches fetch/handler|
|24|RSC vs Client| server trunk, client leaves, serializable props only|`"use client"` whole page; secret leak|
|25|SSG/ISR/SSR/stream| poster / reprinted / live-per-visitor / act-by-act|cache personal data; SSR=SEO myth|
|26|Next cache|×4 name the stale layer; tag public, purge on write|all `no-store` panic fix|
|27|Actions vs Handlers| own-UI mutation vs external HTTP contract; auth inside both|"action isn't an API so safe"|
|28|Metadata/image/font| server meta/OG · sized image · preload=hero only|document.title SEO; 4MB hero|
|29|Web Vitals| LCP load · INP respond · CLS jump; field data first|quote thresholds only; FID≠INP|
|30|Bundle/split/lazy| route-auto, lazy heavy feature, named imports tree-shake|lazy hero/LCP content|
|31|Virtualize 10k| ~20 visible rows in DOM, recycle on scroll|CSS-hide all rows; index keys|
|32|Autocomplete| debounce+abort+cache+prev-data+states+keyboard|debounce w/o cancellation race|
|33|Rendering path| DOM+CSSOM→layout→paint→composite; transform/opacity cheap|reflow=paint; read-write loop thrash|
|34|Bubbling/delegation| capture↓ target bubble↑; 1 parent listener, closest()|stopPropagation=preventDefault|
|35|Storage| auth HttpOnly cookie · prefs local · tab session · big IDB|token in localStorage|
|36|CORS| browser read-permission, exact origin+credentials|CORS=API security / blocks sending|
|37|CSP/XSS| escape→DOMPurify→CSP net→HttpOnly cookie|frontend sanitize only|
|38|A11y| semantic button/label/focus/keyboard; ARIA last resort|div-click; outline:none; placeholder-label|
|39|React vs Vue| JS-first unopinionated vs template+auto-reactivity; team/ecosystem|benchmark fanboy; fake depth|

### Numbers bank: say these without thinking

| Number | Meaning | Number | Meaning |
|---|---|---|---|
|**1,4,3,2**|sync,micro,macro order|**300ms**|typical search debounce|
|**3,3,3 / 0,1,2**|var vs let loop|**2–3 chars**|min before search fires|
|**LCP ≤2.5s** good, >4s poor|75th pct field|**INP ≤200ms** good, >500 poor|75th pct|
|**CLS ≤0.1** good, >0.25 poor|unitless, 75th|**~20 rows**|virtual DOM window of 10k|
|**~4KB** cookie · **~5MB** local/session|storage scale|**4** Next cache layers|memo/Data/Route/Router|
|**60–3600s**|typical ISR revalidate window|**0 JS**|RSC itself shipped to browser|
|**500 rows**|memo-rows scenario|**2,000 rows**|INP virtualize scenario|

---

## 2. JS SEMANTICS MEGA-GRIDS
> 🇧🇩 সহজ বাংলায়: JavaScript-এর ভিত্তি: scope, closure, this, prototype, সমতা আর event loop-এর নিয়ম।

### 2.1 Declaration · scope · hoisting · TDZ

| | `var` | `let` | `const` | `function f(){}` | `const f=()=>{}` |
|---|---|---|---|---|---|
|Scope|function|block `{}`|block|block/function|block (const)|
|Hoisted as|`undefined`|TDZ |TDZ |full fn callable early|TDZ until line|
|Re-assign||| binding| (name)||
|Re-declare same scope||||varies||
|Use|never new code|value truly changes|**default**|helpers|callbacks/values|

Object inside: `o.x=1` for all - binding fixed ≠ object frozen; `Object.freeze`=shallow only.

```js
console.log(a); var a=1;        // undefined — hoisted+initialized undefined
console.log(b); let b=2;        // ReferenceError — TDZ: registered, not usable
greet(); function greet(){}     // ✅ declaration hoisted whole
say(); const say=()=>{};        // ❌ TDZ — arrow is a VALUE assigned at its line
const u={name:"A"}; u.name="B"; // ✅ mutate object · u={} ❌ TypeError re-bind
```
🔵 *"`const` by default, `let` when re-assignment is needed, never `var` - block scope + TDZ throws instead of silent `undefined`."*
🔵 *"Declarations hoisted, initializations not."* Engine = manager registers actor names before curtain; lines perform in order. Refactor trap: helper `function` moved up , `const helper=()=>` moved up .

### 2.2 Closure: capture mechanics

```text
counter() runs → count=0 → returns inner fn → counter() frame "ends"
                          inner fn 🎒{count} lives on → next()=1,2,3…
onClick={()=>deleteItem(item.id)}  🎒{item.id per row}   debounce 🎒{timer}
hooks internals 🎒   private state 🎒   factory 🎒
⚠️ long-lived listener 🎒{huge array} = memory leak (kept alive by reference)
```

| Loop | Binding | Timers see | Why |
|---|---|---|---|
|`for(var i=0;i<3;i++) setTimeout(()=>log(i))`|ONE shared i|3,3,3|timers run after loop, i final|
|`for(let i=0;i<3;i++) …`|fresh i / iteration|0,1,2|each closure own backpack|

Drill-1: `a,d,c,b,var 2,var 2,let 0,let 1` - sync a,d → micro c → macros in queue order.
🔵 *"Function + variables captured from birthplace; var shares one binding, let gives each iteration its own."*

### 2.3 `this`: 4 rules, priority order (call-time, not write-time)

| Priority | Call shape | `this` = | Example |
|---|---|---|---|
|1 `new`|`new Fn()`|brand-new object|ctor sets props on it|
|2 explicit|`fn.call(o)`/`apply(o)`/`bind(o)`|o (bind=permanent)|`bound()` → "R"|
|3 method|`obj.fn()`|left of dot = obj|`user.greet()` → "R"|
|4 plain|`fn()`|`undefined` strict/modules, global sloppy|`const g=user.greet; g()` → lost |
|- arrow|`()=>{}`|lexical surrounding, ignores 1–4, un-rebindable|callback keeps outer this|

```js
setTimeout(user.greet,1000)       // ❌ detached, this lost
setTimeout(()=>user.greet(),1000) // ✅ method call preserved
user.greet.bind(user)             // ✅ explicit
```
🟢 Modern React fn-components: rarely `this`; arrows for callbacks. 🔴 *"Arrows don't have this"* → **inherit + un-rebindable**.
🔵 *"`this` depends on how called - new, bind/call, method, plain - arrows capture lexically."*

### 2.4 Prototypes: delegation chain, class = sugar

```text
d ──▶ Dog.prototype ──▶ Animal.prototype ──▶ Object.prototype ──▶ null
speak() found at Dog (override) · instanceof Animal = chain contains Animal.prototype
Array.prototype.map — ONE shared fn for every array, not copied per instance
```
| Prototype model | Myth to kill |
|---|---|
|Object delegates lookup up chain|Java-style separate class system |
|`class` = clean syntax over prototypes|method in ctor `this.m=…` = copy/instance 🔴|
|Methods once on prototype |deep inheritance trees - prefer composition|
|Classes: stateful identity (client/parser) · React: plain fn+objects||

🔵 *"Prototype-based delegation; `class` is sugar, methods shared on prototype."*

### 2.5 Coercion / equality: trap grid

| Expression | `==` | `===` | Rule |
|---|---|---|---|
|`0 == ""`|true|false|`""→0`|
|`0=="0"` / `false==""` / `[]==false`|true|false|coerce to number/primitive|
|`null == undefined`|true|false|**only idiomatic `==`: `x==null`**|
|`null == 0`|false|false|null only loosely equals undefined|
|`NaN === NaN`|false|false|`Number.isNaN(x)`; `Object.is(NaN,NaN)=true`|
|`{a:1}==={a:1}`|false|false|**identity**, not contents → re-render/memo deps|
|`"5"+1` / `"5"-1`|`"51"` / `4`|-|`+` concatenates if either string; `-` numeric|
|Falsy|`false 0 "" null undefined NaN` · truthy traps `"0" [] {} "false"`||`if(promise)` always truthy 🔴|

Fix type at boundary (API `status:0` vs form `"0"`), never paper over with `==`.
🔵 *"Always `===`; `==` coerces unintuitively; sole exception `==null`."*

### 2.6 Event loop: order is destiny

```mermaid
flowchart LR
    S["1 SYNC stack<br/>run to empty"] --> M["2 drain ALL microtasks<br/>then/catch, await, queueMicrotask"]
    M --> P["3 paint chance"] --> T["4 ONE macrotask<br/>timer, click, I/O"]
    T --> M
    X["long sync = no paint/click<br/>chunk or Web Worker"] -.-> S
    Y["endless microtasks<br/>starve paint"] -.-> M
```

```js
log(1); setTimeout(()=>log(2),0); Promise.resolve().then(()=>log(3)); log(4);
// 1, 4, 3, 2     sync(1,4) → micro(3) → macro(2)
await x;  // resume = microtask, pauses only THIS fn, thread free
```
| Queue | Members | Timing |
|---|---|---|
|Micro|promise reactions, await continuation, queueMicrotask|after sync, ALL, before paint|
|Macro|timers, UI events, I/O|one/turn, render between; nested timers clamped|
🔴 `setTimeout(0)` ≠ immediate. Big CSV in one loop: spinner never paints → chunk/worker.
🔵 *"Sync, then all microtasks, then one macrotask - 1,4,3,2."*

### 2.7 Promises: combinator decision grid

`pending → fulfilled(value) | rejected(reason)` · `async/await` syntax over promises · `finally`=loading off.

| Combinator | Waits | First reject | Use when |
|---|---|---|---|
|`Promise.all`|all parallel|**fail-fast** (others run, result lost)|all required: user+orders|
|`Promise.allSettled`|all parallel|never rejects `[{status,value/reason}]`|partial OK: widgets; shipment may fail|
|`Promise.race`|first **settle** ok-or-err|that error wins|timeout - better AbortController|
|Sequential await|one by one|throws|dependent: need id from 1st|
|`all(items.map(f))`|parallel fan-out|fail-fast|independent list; never await-in-loop 🔴|

🔴 Forget `await` → truthy Promise · unhandled rejection silent · `forEach(async)` no wait → `for…of`/`all(map)`.
🔵 *"all=fail-fast, allSettled=every outcome, race=first settle - pick by partial-success."*

### 2.8 Debounce vs Throttle: from memory

```js
function debounce(fn,wait){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),wait); }; }
function throttle(fn,wait){ let last=0; return (...a)=>{ const n=Date.now();
  if(n-last>=wait){ last=n; fn(...a); } }; }
```
| | Debounce | Throttle |
|---|---|---|
|Picture|elevator waits for silence|tap drips max rate|
|Fires|once, Xms after LAST call|≤ once/Xms during stream|
|Use 🟢|search 300ms, autosave, resize-end|scroll, drag, mousemove, load-more|
|Effect|8 req "keyboard" → 1|200 scroll/s → ~10/s @100ms|
|React 🔴|recreated/render=new timer → useRef/useMemo/value-hook; cancel unmount|stable identity too|
|Neither|replaces server rate-limit||

🔵 *"Debounce waits for silence (search); throttle caps rate (scroll)."*

---

## 3. REACT MENTAL MODEL: render ≠ DOM
> 🇧🇩 সহজ বাংলায়: React-এর মূল ধারণা: render মানে UI-র বর্ণনা তৈরি, DOM-এ বদল তার পরের ধাপ; সরাসরি বদলানো (mutate) যাবে না।

```mermaid
flowchart LR
    T1["own state change"] --> R
    T2["parent re-renders<br/>(new props ride along)"] --> R
    T3["consumed context changes"] --> R
    R["RENDER<br/>call component fn<br/>→ element tree (virtual DOM)"] --> D["RECONCILE / DIFF<br/>new tree vs old<br/>keys match identity"]
    D --> C["COMMIT<br/>minimal real-DOM writes"] --> E["EFFECTS<br/>after commit"]
    R -. "cheap, normal, don't fight" .-> D
    C -. "expensive: DOM, layout" .-> E
    X["mutate items.push + setItems(items)<br/>same ref → bail-out → UI stale 🔴"] -.-> T1
```

| Phase | What | Cost truth |
|---|---|---|
|Render|fn → UI description tree|usually cheap; heavy compute IN render = expensive|
|Reconciliation|diff trees|element compare, keyed matching|
|Commit|apply diff to real DOM|DOM writes/layout = real cost|
|Bail-out|same-value `setCount(count)`|may render once to check, then skip subtree|

Optimize with evidence (DevTools Profiler), not fear: ① colocate state (search-box state at page level re-renders page → move into search component, zero memo) ② split components ③ memo heavy subtree.
🔴 "Virtual DOM is fast" = weak. 🔴 "Props change triggers" as root - parent rendered first.
🔵 *"Render, diff, commit minimal DOM - re-renders cheap, DOM/heavy-render profiled."*

### Keys · Controlled · Rules of hooks

| | Right | 🔴 Failure picture |
|---|---|---|
|Key|`key={item.id}` DB id; generate at creation|index: delete row0 → state/text sticks to position, wrong row|
|Key-reset|`<Form key={userId}/>` remount=resets state|effect-based reset chains|
|Random key|never|`Math.random()`/render = remount every time, state lost|
|Index OK only|static, never reorder/filter/delete, stateless rows|invoice qty inputs + delete line = qty moves product|
|Controlled|`value={s} onChange` React=truth: live validation/format/count, re-render/keystroke|value w/o onChange=read-only warning; `undefined→""` switch warning|
|Uncontrolled|`defaultValue`+ref/FormData, DOM=truth, read submit; 40-field ERP→RHF per-field subscribe|hard live reactions; file input ALWAYS uncontrolled|
|Hooks rule|top-level, same order, every render; condition inside hook / extract child|if/loop/after-early-return → slots shift → "more hooks than before"|
|Hook storage|list matched by **call order** - skip one, all later read wrong slot|handler/plain-fn hooks; custom hook must start `use` (lint)|

```jsx
if(user){ const [x,setX]=useState(0); }   // ❌ conditional
const [x,setX]=useState(0); if(!user) return <Login/>; // ✅ hooks first, return after
```
🔵 Keys: *"Stable identity so state follows item; index breaks on reorder/delete."*
🔵 Controlled: *"React-owned for live control, DOM-owned for submit-only - by form size/validation."*
🔵 Hooks: *"Matched by call order - unconditional top-level; conditions inside."*

---

## 4. HOOKS MEGA-MATRIX
> 🇧🇩 সহজ বাংলায়: Hooks-এর পুরো matrix: কোন hook কখন, কোনটা কখন না; ক্রম প্রতিবার একই থাকতে হবে।

| Hook | Job | Re-render? | Deps/cleanup | 🔴 Trap | 🟢 Use |
|---|---|---|---|---|---|
|`useState`|value across renders|setter schedules|-|snapshot read-after-set|UI data|
|`useEffect`|sync external system|after commit|deps `Object.is` compare; return cleanup|derive/click/reset in effect|fetch*, subscribe, timer, DOM, analytics|
|`useMemo`|cache computed value|-|recompute when deps change|cheap math; correctness crutch|expensive calc; stable effect-dep|
|`useCallback`|cache fn identity|-|new fn when deps change|alone w/o memo child = nothing|stable prop → memo child|
|`React.memo`|skip render if props shallow-eq|skips|-|inline `{}`/`[]`/fn prop breaks|heavy row/list item|
|`useRef`|stable `{current}` box|**never**|persist all renders|hidden UI state; read/write in render|DOM node, timer id, latest value|
|Custom `useX`|package stateful logic|per caller own state|cleanup inside|giant return; wrap-1-useState|debounce, localStorage, pagination, list-query|

\* fetch better in TanStack Query / server. StrictMode dev: effect setup→cleanup→setup extra - exposes missing cleanup, NOT prod double-fetch; don't remove StrictMode.

### 4.1 useState snapshot + batching + lazy

```js
setCount(count+1); setCount(count+1); // +1 — same snapshot count
setCount(c=>c+1);  setCount(c=>c+1);  // +2 — functional, latest each
useState(()=>expensiveParse())        // lazy: once ✅
useState(expensiveParse())            // runs EVERY render 🔴 (result discarded)
setCount(5); console.log(count);      // OLD value — snapshot, correct not bug
```
Batching: setters in one event → ONE render. Derived data → compute in render, don't store. Mirror props→state only with reason (+key reset).
🔵 *"Batched snapshot updates - functional when next depends on prev."*

### 4.2 useEffect deps grammar + NO-effect table

| Deps | Runs | | Need | Effect? | Do instead |
|---|---|---|---|---|---|
|none|every render| |derive `full=first+last`||render compute|
|`[]`|mount only| |respond to click||handler|
|`[a,b]`|a or b `===` changed| |reset on prop change||`key={id}` remount|
|missing dep|stale value 🔴| |chain state updates||compute in one handler/render|
|`[{}]`/`[[]]` literal|new ref/render → loop 🔴| |fetch/subscribe/timer/DOM/analytics||effect + cleanup|

```jsx
useEffect(()=>{ const c=new AbortController();
  fetch(`/api/orders/${id}`,{signal:c.signal}).then(r=>r.json()).then(setOrder).catch(()=>{});
  return ()=>c.abort();          // cleanup cancels stale — race fix
},[id]);
```
Race picture: type fast → slow old response lands after new → overwrites. Abort in cleanup kills old. Same pattern: unsubscribe, clearInterval, removeEventListener.
🔵 *"Effects sync external systems + clean up; derived data in render."*

### 4.3 Stale closure: 3 fixes ranked

```jsx
useEffect(()=>{ const t=setInterval(()=>setCount(count+1),1000); // count frozen 0
  return ()=>clearInterval(t); },[]);                            // 0→1→1→1
```
| Fix | Code | When |
|---|---|---|
|A functional |`setCount(c=>c+1)`, `[]` deps|next from prev, no read needed|
|B honest deps|`[count]` interval resets/tick|effect truly depends on value|
|C latest-ref|ref updated each render, callback reads ref|long-lived socket handler must read latest (tenant/count)|

🔴 Silencing exhaustive-deps - warning usually = real stale bug. Scenario: socket handler shows old tenant after workspace switch → C or re-subscribe on tenant.
🔵 *"Closures capture snapshot; long-lived callbacks go stale - functional, deps, or latest-ref."*

### 4.4 Memo trio: evidence or don't

```jsx
const sorted=useMemo(()=>[...bigList].sort(byDate),[bigList]); // copy first, sort() mutates ✅
const onSave=useCallback(()=>save(id),[id]);              // stable for memo child ✅
const Row=memo(({item,onSave})=>(...));
<Row style={{color:"red"}}/>  // new object/render → memo useless 🔴
```
| USE 🟢 | NOT 🔴 |
|---|---|
|measured expensive calc|cheap `a+b`|
|props → memoized heavy child / 500-row table (only changed rows render)|every handler by default|
|value is effect dep, must stabilize|premature, no Profiler; comparison+memory+complexity cost|
First: colocation + split. React Compiler may auto-memo some setups - model still tested. Memo = perf, never correctness.
🔵 *"Memoize with evidence only; breaks if any prop identity changes."*

### 4.5 useRef vs state · Custom hooks

```jsx
const inputRef=useRef(null); useEffect(()=>inputRef.current?.focus(),[]); // OTP auto-advance
const timerRef=useRef(null); // interval id for cleanup
```
Screen must update? → state. Screen must NOT? → ref. Render must stay pure (no ref read/write in render except lazy-init).
```js
function useDebouncedValue(value,delay=300){ const [v,setV]=useState(value);
  useEffect(()=>{ const t=setTimeout(()=>setV(value),delay); return ()=>clearTimeout(t); },[value,delay]);
  return v; }  // each caller = OWN independent state
```
Good custom hook: small API, inputs→outputs, loading/error where relevant, cleanup, one concern. `useListQuery` standardizes search+debounce+page-reset across ERP lists.
🔵 Ref: *"Mutable persistence without render - DOM, timers, latest; state for displayed."*
🔵 Custom: *"Stateful logic behind small API; component keeps UI, hook owns behavior."*

---

## 5. STATE HOMES: the senior decision tree
> 🇧🇩 সহজ বাংলায়: State কোথায় থাকবে সেই সিদ্ধান্ত: server-এর ডেটা, নিজের component, URL, নাকি সবার জন্য ভাগ করা।

```mermaid
flowchart TD
    Q{"What kind of data?"} -->|"owned by server"| S["TanStack Query / Next server fetch<br/>cache, refetch, stale, loading/error"]
    Q -->|"one component/subtree"| L["useState colocated<br/>smallest re-render blast radius"]
    Q -->|"shareable filter/page/search"| U["URL searchParams<br/>link a colleague can open"]
    Q -->|"many distant, rarely changes<br/>theme/user/locale"| C["Context<br/>no selectors: ALL consumers re-render"]
    Q -->|"shared, frequent, complex<br/>cart drawer, wizard"| Z["Zustand selector slices<br/>or Redux Toolkit: big team/devtools/existing"]
    Q -->|"derived from other state"| D["compute in render<br/>NEVER store"]
    Q -->|"form values"| F["RHF uncontrolled per-field<br/>or controlled if small/live"]
```

| Home | Owns | Update blast | Cache/invalidate | 🔴 Misuse |
|---|---|---|---|---|
|TanStack Query|server state|subscribers of queryKey|key=`["orders",{status,page}]`, invalidate after mutation|pure UI state|
|useState|local client|subtree|-|lifted to root mega-state|
|URL|filters/pagination|route|shareable/bookmarkable|secrets/private in URL|
|Context|rare shared|every consumer (no selector)|-|high-frequency (keystrokes)|
|Zustand|`s=>s.items.length` slice|slice subscribers|manual (client only)|server data + hand cache|
|Redux Toolkit|complex shared client|selector subscribers|manual|default for small app; API data + loading flags everywhere|
|Next server|RSC fetch|server render|Data Cache tags|refetch client what server rendered|

Scenario lock: orders list=Query+invalidation · sidebar/theme=Context/Zustand · filter=URL · cart items=server Query, drawer open=local/Zustand · user/theme=Context or server props. No Redux needed - justify by category/frequency/distance.
🔵 *"Server→Query, local colocated, Context rare-shared, Zustand/Redux complex shared client."*

### Composition before libraries

```text
❌ Page(user)→Layout(user)→Header(user)→Avatar(user)     prop drilling through non-users
✅ <Layout header={<Header><Avatar user={user}/></Header>}>{children}</Layout>
   compose where data known · Layout stays dumb/reusable (dashboard sidebar as children)
Order: colocate → lift to NEAREST common parent → children/slots → Context/store
🔴 lift to root "sharing easier" = every keystroke re-renders world
```
🔵 *"Colocate, lift nearest, compose children, then Context/store."*

### Forms + Errors + Suspense

| Layer | Rule |
|---|---|
|Schema|Zod shared: `email, qty≥1` - client instant UX, **server re-checks = truth** (money/permission never client-only)|
|Library|small=controlled · large/complex=RHF (uncontrolled, per-field, fewer renders) · native+Server Actions other path|
|Errors|show after touch/submit, not 1st keystroke; server 422 field errors → under field, values preserved (SKU exists)|
|Submit|pending disable + **server idempotent** (double-click); success/error state; `type="button"` or accidental submit 🔴|
|Boundary|per route + per risky widget; fallback+retry; log Sentry+component stack; chart dies, dashboard lives|
|Boundary catches|render/lifecycle ONLY - handlers, async/effect fetch, server → try/catch + query error state|
|Suspense|local skeleton ≈ final size (anti-CLS), not full-page spinner; lazy code / framework data|

```jsx
<ErrorBoundary fallback={<WidgetError onRetry={...}/>}>
  <Suspense fallback={<WidgetSkeleton/>}><SalesChart/></Suspense>
</ErrorBoundary>
```
🔵 Forms: *"Client validation UX, server truth - shared schema, field errors, idempotent pending submit."*
🔵 Boundary: *"Isolate render failure per widget + retry/log; Suspense local loading."*

---

## 6. NEXT.JS APP ROUTER: where built, how fresh
> 🇧🇩 সহজ বাংলায়: Next.js App Router: কোন অংশ server-এ তৈরি, কোনটা browser-এ, আর cache কতক্ষণ পুরনো রাখবে।

### 6.1 RSC vs Client: push boundary DOWN

```mermaid
flowchart TD
    P["app/orders/page.jsx — SERVER (default, no directive)<br/>async, db.order.findMany() direct, secrets, 0 JS shipped"] --> T["OrderTable orders=serializable"]
    T --> CL["components/OrderTable.jsx — 'use client'<br/>useState search, onClick, browser APIs, hydrates"]
    P --> CH["server child passed as children into client wrapper ✅"]
    X["import db/secret into client 🔴 build error or leaked secret<br/>guard: import 'server-only'"] -.-> CL
```

| | Server Component | Client Component |
|---|---|---|
|Directive|none (default)|`"use client"` top of file - boundary includes its imports|
|Runs|server only|server first paint + hydrate in browser|
|Can|DB/files/secrets, async/await|hooks, events, browser APIs|
|JS shipped|0 for itself|its code + deps|
|Props across|→ serializable: plain data, Date stays Date, Map/Set/Promise/Server Function ok; ordinary functions 🔴|receives server components as `children` |
|🟢|trunk: page/layout/data/SEO content|leaves: gallery, add-to-cart, table search|
|🔴|`"use client"` whole page "to make it work"|fetch client-side what server rendered|

🔵 *"RSC fetch/render server, zero client JS; boundary at interactive leaves, serializable props."*

### 6.2 Rendering strategies: mega comparison with numbers

| | SSG | ISR | SSR/dynamic 🔴live | Streaming | CSR (client-only) |
|---|---|---|---|---|---|
|Built|build time once|build/first, background regen|every request|shell now, parts as ready|browser after JS|
|Freshness|deploy-fresh|window: revalidate 60–3600s or on-demand tag|always current|per-section|API-fresh|
|TTFB/speed|CDN-fastest, ~static|CDN-fast, stale-while-revalidate|server+DB in path, slowest TTFB|fast first paint, total varies|slow LCP, blank→spinner|
|Server cost|~0/request|low|high/request|medium|API only|
|SEO| full HTML| full HTML| full HTML| shell+streamed|🟡 weak/delayed|
|Personal data| NEVER| NEVER shared-cache| per-user| dynamic parts| after auth|
|Pages|marketing/docs/blog|product/catalog hourly price, home/category|dashboard/account/checkout/orders|slow chart+fast KPIs, recommendations|admin SPA behind login|
|Trap|stale until deploy|user sees old within window|SSR static page=wasted server|fallback size≠final=CLS|SEO/LCP disaster public|

Per page, not per app: e-commerce home/category=ISR · checkout/orders=dynamic · recommendations=stream.
🔴 "SSR better for SEO" - SSG/ISR HTML equally crawlable + faster.
🔴 Hydration mismatch: server HTML ≠ first client render (date, Math.random, browser value) → render after mount or pass from server.
🔵 *"Static public-stable, ISR public-changing, SSR personal, streaming slow sections."*

### 6.3 Next cache ×4: name the stale layer

```mermaid
flowchart LR
    REQ["request / navigation"] --> RC["4 ROUTER CACHE (client)<br/>visited routes, instant back/fwd<br/>fix: router.refresh()"]
    RC --> FRC["3 FULL ROUTE CACHE (server)<br/>static HTML + RSC payload<br/>fix: revalidatePath"]
    FRC --> DC["2 DATA CACHE (server)<br/>fetch results across requests<br/>fix: updateTag / revalidateTag(tag,max) / revalidate secs"]
    DC --> RM["1 REQUEST MEMOIZATION<br/>same fetch deduped in ONE render<br/>auto, per-request only"]
    RM --> DB[("DB / API")]
    MUT["mutation: admin edits price"] -->|"updateTag('products')"| DC
```

| Layer | Lives | Holds | Purge / control |
|---|---|---|---|
|1 Request memo|server, 1 render|deduped identical fetch|automatic|
|2 Data Cache|server, across requests/users|`fetch` results|`next:{revalidate:60,tags:["products"]}` · `cache:"no-store"` always-fresh|
|3 Full Route|server|rendered static route HTML/RSC|`revalidatePath("/products")`, dynamic routes opt out|
|4 Router|browser memory|visited route payloads|`router.refresh()` re-fetch current route|

```js
fetch(url,{next:{revalidate:60,tags:["products"]}}); // public, tagged
fetch(url,{cache:"no-store"});                       // per-user/always fresh
updateTag("products"); /* Server Action, see own write */ revalidateTag("products","max"); /* stale ok */
revalidatePath("/products"); router.refresh();   // one-arg revalidateTag deprecated in Next 16
```
Public read-heavy + tags → write purges precisely, next visit fresh (no timer wait). Time-revalidate="fresh enough", tag/path after write="fresh now". Never shared-cache per-user. 🟡 Defaults changed across Next versions - state version, set options explicitly.
🔴 Vague "Next cache" blame · everything `no-store` = perf surrender.
🔵 *"Name the layer, tag public data, revalidate tag/path right after mutations."*

### 6.4 Server Actions vs Route Handlers

| | Server Action `"use server"` | Route Handler `app/api/…/route.js` |
|---|---|---|
|Caller|own UI forms/components|external: webhook, mobile, partner, public API|
|Shape|server fn called from client|real HTTP GET/POST + Response, custom headers/download|
|Auth| public POST endpoint underneath - auth+authz+validate INSIDE every one|same: verify signature/auth|
|Trust|never hidden-field userId/price|never payload amount/status blindly|
|After|revalidatePath/Tag|return status/JSON|
|Example|checkout form createOrder|payment gateway callback, verify HMAC|
CSRF: Next checks Origin for actions; authz still yours.
```jsx
"use server"; export async function createOrder(formData){
  const user=await requireUser(); const data=schema.parse(Object.fromEntries(formData));
  await db.order.create({data:{...data,userId:user.id}}); revalidatePath("/orders"); }
```
🔵 *"Actions own-UI mutations with auth inside; Handlers external HTTP contract."*

### 6.5 Metadata / image / font

| Tool | Rule | 🔴 |
|---|---|---|
|`metadata`/`generateMetadata({params})`|server title/description/OG share image per product; unique/indexable, `noindex` dashboard/search|client document.title hack|
|`next/image`|resized modern format, width/height anti-CLS, alt required, `preload` (Next 16; was `priority`) LCP hero ONLY, lazy below-fold|4MB original; preload everything|
|`next/font`|self-host, no flash/shift|external font swap CLS|

🔵 *"Server metadata, sized image preload-hero-only, next/font kills shift."*

---

## 7. PERFORMANCE: measure, then fix the failing metric
> 🇧🇩 সহজ বাংলায়: Performance মানে গতি মাপা আগে, তারপর যে মাপটা খারাপ সেটাই ঠিক করা; আন্দাজে না।

### 7.1 Core Web Vitals thresholds (field, 75th percentile)

| Metric | Measures | 🟢 Good | 🟡 Needs work | 🔴 Poor | Causes → fixes |
|---|---|---|---|---|---|
|**LCP** Largest Contentful Paint|loading: biggest hero/headline visible|≤2.5s|2.5–4.0s|>4.0s|huge hero→next/image+preload · blocking CSS/JS→split/defer · slow TTFB→SSG/ISR/CDN · CSR-only→server render|
|**INP** Interaction to Next Paint|responsiveness: tap/key→visual response|≤200ms|200–500ms|>500ms|long task→split/yield/worker · huge re-render→memo/virtualize/colocate · heavy handler→debounce, optimistic UI|
|**CLS** Cumulative Layout Shift|stability: content jumps|≤0.1|0.1–0.25|>0.25|no dimensions→w/h aspect-ratio · font swap→next/font · injected above→reserve skeleton space|

Measure: Lighthouse=lab (can lie) + real-user field data on users' actual device/network. Optimize failing metric; perfect score on logged-in dashboard ≠ goal. FID=old, INP=current.
Scenario: storefront LCP=full-size banner→resize+preload+CDN · dashboard INP=2,000 rows→virtualize · mobile drill: LCP hero, CLS dimensions, INP heavy click.
🔵 *"LCP loading, INP responsiveness, CLS stability - field data, fix specific cause."*

### 7.2 Bundle · Virtualize · Autocomplete

| Technique | Rule | Numbers/scenario |
|---|---|---|
|Route splitting|automatic Next; each route own chunks|admin code ≠ storefront download|
|Lazy/dynamic|`dynamic(()=>import("./Chart"),{loading:Skeleton})` charts/editors/modals/below-fold|editor out of customer bundle|
|Tree-shaking|named imports `import{format}from"date-fns"`; lodash-es per-fn| `import _ from"lodash"`, moment→date-fns/dayjs, icon packs→per-icon|
|Verify|bundle analyzer, heavy-dep audit|every KB = download+parse+execute slow phone|
|🔴 lazy|hero/LCP/above-fold → waterfall delay|prefetch on hover/intent likely-next |
|Virtualize|~20 visible+buffer recycled, total height=rows×rowH, absolute position; TanStack Virtual/react-window|10,000 rows: tiny DOM, smooth scroll, low memory|
|Virtualize pair|server pagination/infinite + memo rows + stable keys + fixed/measured heights|don't download 10k either; don't hand-roll (variable height/keyboard)|
|Paginate instead|SEO, print, find-in-page, select-all|stock ledger virtual · monthly report paginated|
|🔴 hide|render all + CSS display:none = DOM cost remains|index keys in virtual = row state breaks|

```jsx
const debounced=useDebouncedValue(query,300);
const {data}=useQuery({ queryKey:["search",debounced],
  queryFn:({signal})=>fetch(`/api/search?q=${debounced}`,{signal}).then(r=>r.json()),
  enabled:debounced.length>1, placeholderData:prev=>prev }); // keep prev, no flicker
```
Autocomplete = 5 concepts: debounce 300ms + min 2–3 chars + AbortSignal cancel stale + cache/queryKey + loading/empty/error + keyboard a11y. Manual: AbortController cleanup. Server still rate-limits+indexes (debounce=UX not protection). Arrival order ≠ send order 🔴.
🔵 Bundle: *"Route-split auto, lazy heavy features, named imports, analyzer-verified."*
🔵 Virtual: *"Only visible rows in DOM + server fetching; pagination for SEO/print."*
🔵 Search: *"Debounce, abort stale, cache by key, keep previous - kills race+flicker."*

---

## 8. BROWSER PIPELINE + SECURITY + A11Y
> 🇧🇩 সহজ বাংলায়: Browser কীভাবে পর্দা আঁকে, event কীভাবে ছড়ায়, ডেটা কোথায় রাখবা, নিরাপত্তা আর accessibility (সবার ব্যবহারযোগ্যতা)।

### 8.1 Critical rendering path: HTML to pixels

```mermaid
flowchart LR
    H["HTML parse"] --> DOM["DOM tree"]
    C["CSS parse<br/>blocks first paint"] --> CSSOM["CSSOM tree"]
    DOM --> RT["RENDER TREE<br/>visible nodes + styles"]
    CSSOM --> RT
    RT --> L["LAYOUT / REFLOW<br/>sizes + positions 💸💸"]
    L --> P["PAINT<br/>draw pixels 💸"]
    P --> CO["COMPOSITE<br/>GPU layers 🪙"]
    J["JS: blocks parsing<br/>defer=after parse, in order<br/>async=when downloaded"] -.-> H
    A["animate transform/opacity<br/>= composite-only ✅ smooth"] -.-> CO
    W["animate width/top<br/>= layout+paint/frame 🔴"] -.-> L
```

| Sin | Mechanism | Fix |
|---|---|---|
|Layout thrash|read `offsetHeight` after style write, in loop → forced sync reflow each time|batch reads, then writes|
|Scroll jank|handler reads offsetTop + writes class/event|throttle + transform + class toggle batched|
|Render-blocking|CSS blocks paint; sync JS blocks parse|critical CSS inline (landing), defer non-critical JS|
|Wrong priority|micro-opt dashboard path while API slow|measure first|

🔴 Reflow≠repaint: layout most expensive, paint cheaper, composite cheapest.
🔵 *"DOM+CSSOM→layout→paint→composite; avoid forced reflow, animate transform/opacity."*

### 8.2 Events capture → target → bubble

```text
document → … → parent → BUTTON (capture ↓) → target → parent → … → document (bubble ↑)
React: listeners at root, synthetic bubbling · delegation: 1 parent listener, e.target.closest("[data-id]")
stopPropagation = stop bubble (parent onClick) · preventDefault = stop browser default (submit/link) — DIFFERENT 🔴
```
🟢 Delegate big lists/menus (dynamic rows work, fewer listeners). Modal: backdrop click closes, panel click must not bubble (target check / stop on panel only). 🔴 stopPropagation everywhere breaks analytics/outside-click/dropdowns.
🔵 *"Bubble enables delegation; stopPropagation ≠ preventDefault."*

### 8.3 Storage decision grid

| | Cookie | localStorage | sessionStorage | IndexedDB |
|---|---|---|---|---|
|Size|~4KB|~5MB|~5MB|large structured|
|Sent to server|every request domain|never auto|never|never|
|JS readable|HttpOnly=NO |yes 🔴 any XSS|yes|yes|
|Lifetime|Expires/Max-Age, Path/Domain|survives restart|per-tab, tab close clears|persistent|
|Sync/async|-|sync, blocks thread|sync|async |
|🟢|auth session HttpOnly+Secure+SameSite|theme/sidebar prefs|tab wizard draft|offline catalog/cache|
|🔴|-|auth token, secrets, big JSON parse, "secure because local"|secrets|-|
Per-origin = protocol+domain+port. Theme flash: tiny inline script reads local before paint; auth stays HttpOnly.
🔵 *"HttpOnly cookie auth, local prefs, session tab-draft, IDB large offline."*

### 8.4 CORS ≠ security, CSP ≠ escaping

| | CORS | CSP | XSS defense stack |
|---|---|---|---|
|Question|may JS on origin A **read** response from B?|where may scripts/styles/images load from?|attacker JS in your origin (comment/product/href)|
|Mechanism|B sends allow headers; complex→preflight OPTIONS|response header allowlist|React escape default → DOMPurify raw HTML → validate `javascript:` URLs → CSP net → HttpOnly cookie|
|Config|`Allow-Origin: https://app.example.com` exact + `Allow-Credentials:true` + methods/headers; fetch `credentials:"include"`|`default-src 'self'; script-src 'self'; img-src 'self' data: https:; frame-ancestors 'none'`|supplier HTML sanitized; stored content also safe in email/admin/other clients|
|🔴|`*` with credentials; reflect any Origin; "CORS protects API" (curl ignores); simple request IS sent, read blocked|strict day-1 breaks widgets → report-only→fix→enforce; CSP replaces escaping|dangerouslySetInnerHTML raw; frontend-only sanitize|
|Avoid|same-origin Next proxy→Laravel = no CORS|-|-|

🔵 CORS: *"Browser read-permission, exact origins, never replaces auth."*
🔵 CSP: *"Escape, DOMPurify raw HTML, strict CSP net, HttpOnly session."*

### 8.5 Accessibility senior minimum

| | 🔴 |
|---|---|
|semantic `button/label/h1…` order; `<label htmlFor>` every input|clickable div; placeholder as only label|
|keyboard-complete, visible focus, modal focus-trap+Escape|outline:none no replacement|
|alt text, contrast, errors `aria-describedby`|bad ARIA - "no ARIA > bad ARIA", native first|
|tab through page test; POS cashier keyboard speed scenario|mouse-only flow|

🔵 *"Semantic first, labelled, visible focus, keyboard-complete - ARIA fills gaps."*

### 8.6 React vs Vue honest breadth

| | React (+Next) | Vue (+Nuxt≈Next) |
|---|---|---|
|Style|JS-first JSX, unopinionated, choose state/router/data|template-first directives, built-in conventions|
|Reactivity|re-render component + diff; manual deps|Proxy `ref/reactive`, auto-track deps, precise update|
|Derived/effect|`useMemo/useEffect` + deps array (stale-closure class)|`computed/watch` auto-tracked cached, no deps (magic may hide flow)|
|Logic reuse|hooks|Composition API≈hooks; Options API older object style|
|Store|Zustand/Redux|Pinia|
|Pick by|team, hiring pool (larger market/ecosystem), existing code|gentler curve, templates, regional strength|
```vue
<script setup>import{ref,computed}from"vue";const count=ref(0);
const double=computed(()=>count.value*2);</script>
<template><button @click="count++">{{double}}</button></template>
```
🔴 "X is faster" general claim; listing Vue depth you can't explain - *"used Vue, React/Next is my depth."* Concepts transfer ~1:1 (admin migration = business call).
🔵 *"React JS-first unopinionated biggest ecosystem; Vue template-first auto-reactivity - team/ecosystem decides."*

---

## 9. DRILLS: answers encoded (cover, say, check)
> 🇧🇩 সহজ বাংলায়: নিজেকে যাচাই করার drill: উত্তর ঢেকে রেখে আগে নিজে বলো।

| # | Drill | Answer in one breath |
|---|---|---|
|1|Output a/setTimeout b/Promise c/d/var-loop/let-loop|`a,d,c,b,var2,var2,let0,let1` sync→micro→macro, var shared, let own|
|2|Interval stuck at 1, two fixes|functional `c=>c+1`+[]+cleanup · or `[count]` deps re-create; root=closure captured 0|
|3|State: header user/cart, grid+filters, drawer, theme|user/theme Context/server props · products Query by filter, filters URL · cart items server Query+invalidate, drawer local/Zustand · no Redux|
|4|SSG/ISR/dynamic/stream: blog, product daily price, my orders, slow chart+KPIs|SSG · ISR+tag on edit · dynamic never shared · streaming shell+KPI, chart Suspense|
|5|Spot bugs: effect `[]` setSel(items[0]), index key, div click|stale/derived-prop anti-pattern→init/key-reset/derive · `it.id` key · `<button>` keyboard|
|6|Debounce from memory vs throttle|§2.8 code; silence-once search vs max-rate scroll; cleanup+stable identity|
|7|Mobile: LCP poor, jumps, tap lag|hero image/preload/CDN-ISR · dimensions/aspect/font · split/memo/virtualize/optimistic|

## 🔴 10. TRAP WALL: every kill-shot, grouped
> 🇧🇩 সহজ বাংলায়: যে ভুলগুলোতে ধরা খাওয়া নিশ্চিত, দল বেঁধে সাজানো।

```text
JS      const=immutable · hoisting moves code · closure=nested-fn · arrow re-bindable
        == safe · setTimeout0 immediate · await-in-loop · forEach-async · promise truthy
REACT   mutate state same-ref · props=root trigger · index/random keys · value-no-onChange
        conditional hooks · read-after-set · derive-in-effect · {} dep · silence deps lint
        memo-everything · useCallback w/o memo child · ref-as-state · virtual-DOM-fast claim
NEXT    use-client whole page · secret in client · cache personal · SSR=SEO · hydration mismatch
        vague cache blame · all no-store · action-not-API-safe · preload all images
PERF    thresholds-only answer · FID for INP · lazy hero · CSS-hide 10k · debounce-no-abort
        lab-only data · perfect-score dashboard
BROWSER reflow=paint · read-write thrash · stopProp=preventDefault · token localStorage
        CORS=security · *+credentials · CSP replaces escape · div-button · outline none
```

## 🔵 11. INTERVIEW LINES BANK: 60-second say-aloud set
> 🇧🇩 সহজ বাংলায়: ৬০ সেকেন্ডে মুখে বলার লাইনের তালিকা, বাংলায় মানে সহ।

| Theme | Line | বাংলা মানে |
|---|---|---|
|JS core|const-default/TDZ · declarations-not-initializations · closure backpack var3-let012 · this caller+arrow lexical · prototype sugar · === only · sync-micro-macro 1432 · all/allSettled/race · debounce-silence throttle-rate|JS-এর ভিত্তি: const আগে, closure ব্যাগের মতো মান ধরে রাখে, this ডাকনেওয়ালা ঠিক করে, সমতায় ===, ক্রম sync-micro-macro।|
|React|render-diff-commit · keys identity · controlled vs DOM-owned · hooks order · snapshot functional · effect external+cleanup · stale 3 fixes · memo evidence · ref no-render · custom small API|React: render, মেলানো, DOM বদল; key পরিচয়, hook-এর ক্রম একই, effect বাইরের জগতের সাথে মেলানো আর cleanup।|
|State|server Query / local / URL / Context rare / Zustand-Redux complex · colocate-lift-compose · form client-UX server-truth · boundary isolate, Suspense local|State-এর বাড়ি ঠিক করো: server ডেটা Query-তে, নিজেরটা component-এ, ভাগ করারটা URL-এ, জটিল হলে Zustand/Redux।|
|Next|RSC trunk client leaves serializable · SSG/ISR/SSR/stream per page · 4 caches tag-purge · action vs handler auth-inside · meta/image/font|Next: server component মূল কাণ্ড, client শুধু পাতা; পাতা অনুযায়ী SSG/ISR/SSR, চার cache, tag দিয়ে পুরনো ফেলো।|
|Perf|LCP2.5 INP200 CLS0.1 field-first · split/lazy/tree-shake/analyzer · virtualize ~20 DOM · search debounce-abort-cache-prev|গতির মাপ: LCP 2.5s, INP 200ms, CLS 0.1; code ভাগ করো, দেরিতে আনো, লম্বা তালিকা virtualize করো।|
|Browser|DOM-CSSOM-layout-paint-composite · delegation bubble · HttpOnly cookie storage · CORS read-permission · escape-DOMPurify-CSP · semantic a11y · React/Vue team choice|Browser: DOM আর CSSOM মিলে পর্দা আঁকে; event বুদবুদের মতো ওপরে ওঠে; cookie HttpOnly, CORS পড়ার অনুমতি মাত্র।|

---

## 12. COVERAGE CHECKLIST: 39/39 Qs encoded
> 🇧🇩 সহজ বাংলায়: কোন প্রশ্নের উত্তর কোথায় আছে তার তালিকা, 39টাই আছে কিনা দেখো।

- [x] **Q1–9 JS:** var/let/const TDZ §2.1 · scope/hoisting §2.1 · closure 3,3,3 §2.2 · this 4+arrow §2.3 · prototype/class §2.4 · ==/=== coercion §2.5 · event loop §2.6 · promises combinators §2.7 · debounce/throttle code §2.8
- [x] **Q10–13 Model:** re-render/render-reconcile-commit §3 · keys/index/reset §3 · controlled/uncontrolled §3 · rules of hooks §3
- [x] **Q14–19 Hooks:** useState snapshot/batch/lazy §4.1 · useEffect deps/cleanup/no-effect §4.2 · stale closure 3 fixes §4.3 · memo trio when/NOT §4.4 · useRef §4.5 · custom hooks §4.5 (+matrix §4)
- [x] **Q20–23 State/forms:** Context/Query/Zustand/Redux tree §5 · drilling/lifting/composition §5 · forms RHF/Zod/422/idempotent §5 · boundaries/Suspense §5
- [x] **Q24–28 Next:** RSC vs Client §6.1 · SSG/ISR/SSR/streaming numbers §6.2 · 4 cache layers+revalidate §6.3 · Actions vs Handlers §6.4 · metadata/image/font §6.5
- [x] **Q29–32 Perf:** Web Vitals thresholds/diagnose §7.1 · bundle/split/lazy §7.2 · virtualize 10k §7.2 · autocomplete race/cache §7.2
- [x] **Q33–39 Browser/Vue:** rendering path §8.1 · bubbling/delegation §8.2 · storage §8.3 · CORS §8.4 · CSP/XSS §8.4 · a11y §8.5 · React vs Vue §8.6
- [x] **Drills 1–7** §9 · **Exit checklist** = anchor wall §1 + lines §11 (say each 60s, example, no notes)

> Final picture: script board (state) changes → actors re-act (render) → mirror diff → set crew moves only changed props (commit). Next decides rehearsal venue; vitals prove the show landed.

---

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/react-nextjs.md) · [Glossary](../glossary-bangla.md) · Prev: [Node + TypeScript](node-typescript.md) · Next: [API + Auth + Security](api-auth-security.md)
