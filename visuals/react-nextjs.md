# 🎭 React + Next.js — Visual Memory 🏠 Theatre Stage

> **Legend:** 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 room
> **🏠 Palace:** React = **Theatre Stage** · JS = actors' memory · state = script board backstage · Next.js = where the play is rehearsed (home / theatre / live)
> **Rule:** Look → picture the scene → say the 🔵 line out loud. No reading paragraphs.

## 👁️ ONE GLANCE — the whole room in 10 seconds

```
┌─────────────────────────────────────────────────────────────────┐
│ 🎭 STAGE        state changes → actors re-act (render)          │
│ 🪞 MIRROR       new script vs old script (reconciliation/diff)  │
│ 🔨 SET CREW     only changed props moved on real stage (commit) │
│ 🎒 BACKPACK     closure = actor remembers his home village      │
│ 🪑 HOOKS ROW    same chairs, same order, every show             │
│ 🗄️ STATE MAP    server data ≠ client data ≠ URL ≠ local         │
│ 🏠➡️🎭 NEXT     SSG=printed poster · ISR=poster reprinted ·     │
│                 SSR=live show per visitor · Stream=act by act   │
│ 🚦 VITALS       LCP=curtain up · INP=actor reacts · CLS=set     │
│                 doesn't shake                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 🗺️ HERO MAP — one picture, whole topic

```mermaid
flowchart TD
    A["🎭 STATE changes backstage"] --> B["🪞 RENDER: actors re-act, new element tree"]
    B --> C["⚖️ RECONCILIATION: diff old vs new tree"]
    C --> D["🔨 COMMIT: minimal real DOM changes"]
    D --> E["👁️ Browser paints pixels"]
    F["🪑 Hooks: useState useEffect useMemo useRef"] --> B
    G["🗄️ Server state: TanStack Query"] --> A
    H["🧭 URL state: searchParams"] --> A
    I["🏠 Next.js: SSG ISR SSR Streaming"] --> J["📦 HTML arrives: build / cache / per-request"]
    J --> K["💧 Hydration: JS attaches handlers"]
    K --> B
    E --> L["🚦 LCP INP CLS measured"]
```

---

## 1. JavaScript Core — the actors' brains 🧠

### Closure 🎒 — backpack picture
```
function counter(){ let count=0; return ()=> ++count }
        ┌──────────────────────────────┐
        │  🎒 BACKPACK (captured vars) │
        │     count = 0 → 1 → 2        │  ← lives after counter() ended
        └──────────────┬───────────────┘
                  🏃 inner function carries it everywhere
```
- 🟣 **Rickshaw-puller from village:** leaves home, still remembers every lane of his village. Function leaves outer function, still remembers its variables.
- 🟣 **Loop `var` = one shared tiffin carrier** for 3 brothers → all see last food `3,3,3`. **`let` = separate tiffin each** → `0,1,2`.
- 🔴 Closure ≠ "function inside function" — point is *remembering after outer returned*.
- 🔵 "A closure is a function plus variables captured from its birthplace; `var` shares one binding, `let` gives each iteration its own."

### var / let / const + TDZ 🚧
```
var   = 🌊 flood water — leaks out of { } room, exists before line (undefined)
let   = 🚪 room-locked, TDZ = locked door before your name is called → ReferenceError
const = 🔒 nameplate fixed to house; furniture inside CAN move (obj.prop = ok)
```
- 🟣 `const` = land deed name can't change, but you can repaint rooms. Not immutable.
- 🟢 `const` default · `let` only if re-assigned · 🔴 never `var` in new code.
- 🔵 "`const` by default, `let` when re-assignment is needed; TDZ makes use-before-declare throw instead of silent `undefined`."

### Hoisting + scope 📋
- 🟣 **Wedding guest list:** names registered at gate before guests sit. `function` = VIP already seated (callable early) · `var` = chair reserved, empty (`undefined`) · `let/const` = name on list, chair locked (TDZ).
- 🔴 Hoisting does NOT move lines — engine registers names first.
- 🔵 "Declarations are hoisted, initializations are not."

### `this` — who called me? 📞 🔢 4 rules, priority order
```
1️⃣ new Fn()        → brand-new object      🆕 new rickshaw owner
2️⃣ call/apply/bind → object you forced     🎯 conductor points: "YOU drive"
3️⃣ obj.fn()        → left of the dot       👈 shopkeeper behind his counter
4️⃣ fn() plain      → undefined (strict)    🌫️ nobody called — lost in crowd
➡️ arrow fn        → inherits outer this, cannot be re-bound (shadow follows you)
```
- 🟣 `const g = user.greet; g()` = taking shopkeeper out of shop, then asking "whose shop?" — caller lost.
- 🔵 "`this` depends on how a function is called; arrows capture it lexically."

### Prototype chain 🔗 · `==` vs `===`
- 🟣 Prototype = **family recipe book**: you don't own it, you look up — `d → Dog → Animal → Object → null`. `class` = neat cover on same book, not Java.
- 🟣 `===` = NID check: same person AND same card type. `==` = "looks similar, let him in" — `0==""`, `[]==false` 🚨.
- 🔢 Only forgiven `==`: `x == null` (null-or-undefined). `NaN !== NaN` → `Number.isNaN`.
- 🔴 `{a:1} === {a:1}` → `false` (identity, not contents) — **this drives re-renders + memo deps.**

### Event loop in browser 🎡 — picture
```
        ┌─────────────┐   1. SYNC code runs to end (one worker, one job)
        │ CALL STACK  │   2. ALL microtasks drain (Promise.then, await)
        │  (1 worker) │   3. 🎨 PAINT chance
        └──────┬──────┘   4. ONE macrotask (setTimeout, click, I/O)
               │          5. back to 2 — forever
   ┌───────────┴────────────┐
   │ ⚡ MICRO queue (VIP)    │  Promise · queueMicrotask · await continuation
   │ 🐢 MACRO queue (line)   │  setTimeout · setInterval · click · fetch done
   └────────────────────────┘
   console.log(1); setTimeout(()=>log(2),0); Promise.then(()=>log(3)); log(4)
   ▶ 1 , 4 , 3 , 2     🔢 hook: "Sync → Micro → Paint → Macro"
```
- 🟣 **Cha stall, one maker:** finish current cup (sync) → serve all VIP token-holders (micro) → wipe counter for customers to see (paint) → take ONE new order from line (macro).
- 🔴 `setTimeout(fn,0)` ≠ immediate. Endless microtasks = VIPs never stop → paint starves, spinner freezes.
- 🟢 Heavy work: chunk with `await` yields, or Web Worker = second cha maker in back room.
- 🔵 "Sync first, then all microtasks, then one macrotask — that's why 1, 4, 3, 2."

### Promises 🤝 🔢 3 combinators
```
Promise.all        🏁 relay team: all must finish, ONE falls = whole team out (fail-fast)
Promise.allSettled 📋 exam results: wait for everyone, pass/fail list for each
Promise.race       ⚡ rickshaw race: first to arrive wins — even if he crashes (rejects)
```
- 🟣 Promise = **bKash pending screen**: pending → fulfilled ✅ / rejected ❌. `await` pauses only your function, not the whole bazaar.
- 🟢 Independent + all needed → `all` · partial OK (dashboard widgets) → `allSettled` · timeout → `race`/`AbortController`.
- 🔴 Forgotten `await` = holding the *receipt*, thinking it's the goods (Promise object is truthy). `forEach(async…)` never waits.
- 🔵 "`all` is parallel fail-fast, `allSettled` waits for every outcome, `race` takes first to settle."

### Debounce vs Throttle 🚿
```
DEBOUNCE  type: k·e·y·b······[300ms silence]→ 🔥 run ONCE   🛗 elevator waits till people stop entering
THROTTLE  scroll: 🔥····🔥····🔥····🔥  max 1 per X ms      🚰 tap drips at fixed rate, never floods
```
- 🟢 Debounce: search, autosave · Throttle: scroll, drag, mousemove.
- 🔴 New debounced fn every render = new elevator every time, never leaves. Keep in `useRef`/`useMemo`, cancel on unmount.
- 🔵 "Debounce waits for silence; throttle caps the rate."

---

## 2. React Mental Model 🎭

### Render → Reconciliation → Commit — tree diff picture
```
OLD tree (last show)          NEW tree (this show)         COMMIT (set crew)
      App                           App                    only these move:
     /   \                         /   \                   ✏️ text "0"→"1"
  Header  Counter              Header  Counter             🎨 class added
           │                            │                  (Header untouched)
        "count:0" ──diff──▶         "count:1"
🪞 RENDER = actors re-act whole scene in head (cheap, just descriptions)
⚖️ DIFF   = director compares two scripts line by line
🔨 COMMIT = crew moves ONLY changed props on real stage (expensive DOM)
```
- 🔢 **Re-render triggers = 3 only:** ① own state ② parent re-rendered ③ consumed context changed. Props = consequence of ②, not root cause.
- 🟣 Re-render = rehearsing in your head (cheap). DOM write = rebuilding set (expensive). Don't fear rehearsal.
- 🟢 First fix = **colocate state** (keep script board near actors who use it), not memo everywhere.
- 🔴 Mutate + same reference (`items.push(x); setItems(items)`) = same script cover, director thinks nothing changed → UI frozen. Always new reference.
- 🔵 "Render diffs the element tree, commit applies minimal DOM changes; I profile DOM/heavy render, not re-render count."

### Keys 🔑 — name tags at a wedding
```
key={item.id}  🏷️ "Rahim" tag follows Rahim wherever he sits → his plate (state) follows
key={index}    🪑 tag stuck on CHAIR → Rahim leaves, Karim sits, eats Rahim's plate 😱
```
- 🟢 DB id always · index only for static, never-reorder, stateless lists · 🔴 never `Math.random()` in render (new guest every show = remount).
- 🟢 Trick: `<Form key={userId}/>` = change name tag → fresh form, clean reset.
- 🔵 "Keys give stable identity so state follows the item, not the position."

### Controlled vs Uncontrolled 🎛️
- 🟣 Controlled = **remote-control TV**: React holds remote (`value`+`onChange`), re-render per keystroke, live validation. Uncontrolled = TV's own buttons: DOM holds value, read on submit (`defaultValue`+ref).
- 🟢 Controlled: search, live rules · Uncontrolled/RHF: 40-field ERP form · File input: always uncontrolled.
- 🔴 `value` without `onChange` = remote with dead batteries (read-only warning).

---

## 3. Hooks 🪑 — rules picture
```
EVERY render, SAME chairs, SAME order:
  🪑1 useState   🪑2 useEffect   🪑3 useRef   🪑4 useMemo
  ✅ always sit in all 4        ❌ if(user) useState  → chairs shift,
                                  hook 3 reads hook 2's bag = corruption
  RULE: top level · unconditional · condition goes INSIDE the hook
```
- 🟣 **Bus seats booked by order:** React remembers you by seat number, not name. Skip a seat one trip → everyone sits in wrong seat.
- 🔴 Hooks in conditions/loops/handlers/after early return. Custom hooks must start with `use`.
- 🔵 "Hooks are matched by call order, so unconditional top-level every render."

### useState 📸 snapshot
```
setCount(count+1); setCount(count+1)   → +1  📸 same old photo used twice
setCount(c=>c+1);  setCount(c=>c+1)    → +2  🎞️ each uses latest frame
useState(()=>expensive())  lazy: cook once 🍳   useState(expensive()) cook EVERY render 🔥
```
- 🟣 State = **photo of this render**. Reading `count` right after `setCount` shows old photo — correct, not bug. Batching = conductor collects all fares, one trip.
- 🔴 Derived data in state / mirroring props — compute in render.
- 🔵 "Functional updates when next value depends on previous."

### useEffect 🔌 sync with outside world
```
render ──▶ commit ──▶ EFFECT runs (fetch/subscribe/timer) ──▶ CLEANUP before re-run/unmount
deps:  (none)=every render · []=mount only · [a,b]=when a/b change (=== compare)
```
- 🟣 Effect = **generator connection**: plug in after show starts, unplug (cleanup) before leaving — else old generator keeps running (stale fetch overwrites new).
- 🟢 YES: fetch, subscription, timer, analytics, manual DOM. 🔴 NO: derive data, handle click, reset on prop change (use `key`).
- 🟡 StrictMode dev: setup→cleanup→setup extra — exposing missing cleanup, not a prod bug.
- 🔵 "Effects sync external systems and clean up; derived data belongs in render."

### Stale closure 🥶 — old photo in backpack
```
useEffect(()=>{ setInterval(()=>setCount(count+1),1000) },[])  count frozen at 0 → 1,1,1…
FIX A ✅ setCount(c=>c+1)   FIX B add count to deps   FIX C latest-value ref
```
- 🟣 Actor carries **last year's script** in backpack and keeps reading it. Functional update = "add 1 to whatever's on board now" — no script needed.
- 🔴 Silencing exhaustive-deps lint = taping over the warning light.

### useMemo / useCallback / memo 🧊
```
useMemo     🧊 freeze cooked dish (value)      useCallback 🧊 freeze recipe card (fn identity)
React.memo  🚪 bouncer: props same reference? → skip re-render
<Row style={{color:"red"}}/>  new object each render → bouncer sees stranger every time 🚨
```
- 🟢 Only with Profiler evidence: expensive calc, heavy memo child, stable effect dep. 🔴 Memoizing `a+b`; `useCallback` alone with non-memo child = freezing recipe nobody checks.
- 🔵 "Memoize with evidence — memo itself costs, and one new prop identity breaks it."

### useRef 📦 · Custom hooks 🧰
- 🟣 Ref = **pocket notebook**: persists, writing in it doesn't restart the play (no re-render). State = stage board everyone sees. UI shows it → state; timer id/DOM node/latest value → ref.
- 🟣 Custom hook = **ready-made cha stall kit**: `useDebouncedValue`, `usePagination` — logic packaged, each stall gets own stock (independent state), cleanup included.
- 🔴 Ref as secret state → UI and data silently disagree.

---

## 4. State Location Map 🗄️ — where does it live?
```
┌──────────────────┬────────────────────┬──────────────────────────────┐
│ 🌐 SERVER state  │ TanStack Query     │ orders, products (cache,     │
│                  │                    │ refetch, invalidate)         │
│ 📍 LOCAL state   │ useState colocated │ input text, open/closed      │
│ 🧭 URL state     │ searchParams       │ filters, page (shareable 🔗) │
│ 🎨 CONTEXT       │ theme/user/locale  │ rare change, many readers    │
│ 🏪 CLIENT store  │ Zustand / Redux    │ cart drawer, wizard (shared, │
│                  │                    │ frequent, complex)           │
└──────────────────┴────────────────────┴──────────────────────────────┘
ASK IN ORDER: server? → local? → URL? → rare+shared? → complex+shared?
```
- 🟣 Server data in Redux = **copying bazaar prices into your diary** and hand-updating — stale, no invalidation. TanStack Query = live price board with refresh.
- 🟣 Context for fast state = **loudspeaker to whole theatre** for one actor's whisper — every consumer re-renders, no selectors.
- 🟣 Prop drilling = passing cha cup hand-to-hand through 5 people who don't drink. Composition (`children`) = serve directly. Lift state only to nearest common parent, never root by default.
- 🔵 "Server state to TanStack Query, local colocated, Context for rare shared values, Zustand/Redux only for complex shared client state."

### Forms 📝 · Error Boundary + Suspense 🛡️
- 🟣 Client validation = **gate guard checking dress code** (UX); server validation = **vault lock** (truth). Shared Zod schema, 422 field errors mapped back, pending + idempotent submit, never clear form on error.
- 🟣 Error boundary = **fire door per room**: chart widget burns, dashboard survives + retry. Suspense = skeleton chair holding the seat (same size → no CLS jump).
- 🔴 Boundaries don't catch event/async/fetch errors — query state + try/catch for those.
- 🔵 "Client validation for UX, server for truth; boundaries isolate render failures per widget."

---

## 5. Next.js 🏠➡️🎭 — where is the play built?

### Server vs Client Components — boundary picture
```
🌳 SERVER trunk (default): DB/secrets direct, ZERO JS shipped, SEO HTML
   └─🍃 CLIENT leaves ("use client"): useState/onClick/browser APIs, hydrates 💧
      props crossing down = serializable plain data only (no functions)
      client can receive server component as children ✅
```
- 🟣 Server component = **kitchen cooking** (customer never sees stove/secret recipe). Client leaf = waiter taking order at table. Push boundary DOWN — small leaves, big trunk.
- 🔴 `"use client"` on whole page = sending whole kitchen to every table. Server secret imported into client = recipe leaked. Use `import "server-only"`.
- 🔵 "Server Components fetch/render with zero client JS; client boundary at interactive leaves, serializable props only."

### SSR / SSG / ISR / Streaming — timeline pictures
```
SSG    🏭 build time ──▶ 📄 poster printed ──▶ 👥👥👥 everyone sees SAME poster (CDN-fast)
       marketing · docs · blog
ISR    📄 poster ──⏰ 60s pass──▶ 🔄 reprint in background ──▶ next visitor gets fresh
       product/catalog, prices change hourly (revalidate or on-demand tag)
SSR    👤 visitor arrives ──▶ 🎭 live show cooked per person ──▶ 📄 personal page
       dashboard · account · per-user (never shared-cache!)
STREAM 📄 shell NOW ──▶ 🦴 skeleton ──▶ 🐢 slow widget streams in later
       one slow section must not block whole page
```
- 🟣 SSG = Eid greeting card printed in bulk · ISR = newspaper reprinted hourly · SSR = cha made fresh per customer · Streaming = starter served while biryani cooks.
- 🔴 SSG/ISR-cache personalized data = one customer's bill shown to next 😱. SSR for static page = cooking fresh cha for a poster.
- 🔴 Hydration mismatch: server HTML ≠ first client render (dates/`Math.random`) → render after mount or pass from server.
- 🔵 "Static for public-stable, ISR for public-changing, dynamic SSR for personal, streaming so slow parts don't block the shell."

### Caching layers 🔢 4 fridges
```
1️⃣ Data Cache      fetch results on server      2️⃣ Full Route Cache  rendered HTML/RSC
3️⃣ Router Cache    visited routes in browser    4️⃣ Request Memo      same fetch deduped in 1 render
FIX: revalidateTag("products") · revalidatePath("/products") · router.refresh() · cache:"no-store"
```
- 🟣 "DB updated but page old" = food fresh in market, old stock in one of 4 fridges — **name which fridge**. Tag public data, purge on write.
- 🔴 Fixing staleness with `no-store` everywhere = throwing away all fridges, cooking from scratch forever. Defaults change per Next version — set explicitly.

### Server Actions vs Route Handlers 🚪
- 🟣 Server Action = **inside counter** for your own UI form (`"use server"`). Route Handler = **public gate** `/api/...` for webhooks/mobile/partners.
- 🔴 Action is still a public POST endpoint — auth + validate inside EVERY one, never trust hidden `userId`/price fields.
- 🔵 "Actions for own UI mutations with auth inside; Route Handlers for external HTTP contracts."

### SEO / Image / Font 🔍
- 🟣 `generateMetadata` = shop signboard + share poster (OG) printed server-side · `next/image` = photo resized to frame (width/height = no jump) · `next/font` = own font stock, no flash.
- 🟢 `priority` ONLY hero/LCP image · lazy below-fold · `noindex` dashboards.

---

## 6. Performance 🚦

### Web Vitals traffic lights
```
🚦 LCP  Largest paint      🟢 ≤2.5s   🟡 ≤4.0s   🔴 >4.0s   🎭 curtain-up: hero visible?
🚦 INP  Interaction delay  🟢 ≤200ms  🟡 ≤500ms  🔴 >500ms  ⚡ actor reacts to clap?
🚦 CLS  Layout shift       🟢 ≤0.1    🟡 ≤0.25   🔴 >0.25   🪑 set shakes while reading?
🔢 hook: "2.5 – 200 – 0.1"  ·  LCP=loading · INP=responsiveness · CLS=stability
```
- 🟣 LCP slow = huge banner photo / slow server / render-blocking JS → `next/image`+priority, SSG/ISR/CDN. INP slow = actor doing heavy lifting mid-scene (long task, 2000 rows) → split, virtualize, worker. CLS = chairs appearing under you → reserve space, dimensions, skeletons same size.
- 🟡 Measure field (real users) + lab (Lighthouse); lab alone lies. 🔴 Quoting thresholds as the answer; FID is dead, INP is current.
- 🔵 "LCP loading, INP responsiveness, CLS stability — measure field data, fix the specific cause."

### Bundle / splitting / virtualization 📦
- 🟣 Bundle = **luggage every visitor carries**. Code-split per route (automatic), lazy-load chart/editor/admin (`next/dynamic`), named imports = pack only shirt you need (tree-shaking; `lodash` whole wardrobe 🚨).
- 🔴 Lazy-load hero/LCP = luggage arrives after show starts.
- 🟣 Virtualization = **train window**: 10,000 passengers exist, you see ~20 through window, DOM stays tiny. Pagination when SEO/print/find-in-page matters. 🔴 CSS-hiding rows = all passengers still in train.

### Search input done right 🔍 (5-in-1 interview build)
```
type → debounce 300ms → TanStack Query key ["search",q] → AbortSignal kills stale
     → cache per query → keep previous data (no flicker) → min 2-3 chars
```
- 🔵 "Debounce, abort stale, cache by key, keep previous data — kills races and flicker together."

---

## 7. Browser + Vue 🌐 (quick scenes)
- 🟣 Critical rendering path = HTML→DOM, CSS→CSSOM → render tree → layout → paint → composite. Blocking CSS/JS = gate closed before curtain.
- 🟣 Bubbling = **pond ripple upward**: click child → parent → document. Delegation = one guard at gate for all guests (one listener on list). React events delegate at root.
- 🔢 Storage: cookie 🍪 sent to server (auth, flags) · localStorage 🗄️ survives, XSS-readable 🔴 no tokens · sessionStorage tab-only · IndexedDB big/offline DB.
- 🟣 CORS = **bouncer deciding if JS may READ** cross-origin response — not security wall, not CSRF fix. CSP = guest-list for scripts (blocks inline/injected), XSS defense in depth. A11y: semantic HTML, labels, focus visible, alt text, keyboard path.
- 🟣 Vue vs React: Vue = **furnished flat** (template+reactivity built-in, gentle) · React = **empty plot + your architecture** (JSX, ecosystem, explicit). Pick by team/existing stack, not hype.

---

## 🔴 TRAP WALL — say these wrong, lose the room
```
❌ const = immutable            ❌ closure = nested function
❌ setTimeout 0 = immediate     ❌ props change = root re-render cause
❌ index key always fine        ❌ memoize everything
❌ effect for derived data      ❌ silence exhaustive-deps
❌ "use client" whole page      ❌ SSR always best for SEO
❌ Server Action = safe/private ❌ token in localStorage
❌ virtual DOM is just "fast"   ❌ lazy-load the hero
```

## 🔢 NUMBER HOOKS — chant them
```
1-4-3-2      event loop output        3        re-render triggers
4            this rules               4        Next cache layers
2.5/200/0.1  LCP / INP / CLS green    300ms    search debounce
60-3600s     ISR revalidate window    20 rows  virtual window visible
```

## ⏱️ 60-SECOND RECALL DRILL — cover file, speak, check
```
0-10s  🎭 Render→diff→commit + 3 re-render triggers + key name-tag scene
10-20s 🎒 Closure backpack + var 3,3,3 vs let 0,1,2 + event loop 1,4,3,2
20-30s 🪑 Hooks chairs rule + stale interval fix + memo evidence rule
30-40s 🗄️ State map in order: server→local→URL→context→store
40-50s 🏠 SSG poster / ISR reprint / SSR fresh cha / stream starter + 4 fridges
50-60s 🚦 2.5–200–0.1 with one fix each + search-input 5 steps
✅ Pass = every scene pictured without looking. Miss one → re-look at that picture only.
```
