# 🗺️ MASTER MAP — The Whole City on One Page

> 🏠 One house, 12 rooms ([README](README.md)). This page is the **roof terrace** (⑦ System Design): stand here and see how every room connects into one living city. 👁️ Glance at this before any system-design or "explain your stack" question.

---

## 🌆 1. The Full-Stack Universe (one picture, everything)

```mermaid
flowchart LR
    User["🧑 User<br/>clicks, types, pays"]

    subgraph EDGE["🌍 Edge - the city gate"]
        Browser["🎭 Browser / Mobile App<br/>React - Next.js - Theatre Stage"]
        CDN["📦 CDN<br/>posters already<br/>pasted near user"]
        DNS["🪧 DNS<br/>address book"]
    end

    subgraph GATE["🛂 Embassy Gate - API, Auth, Security"]
        WAF["🛡️ WAF + Rate Limit<br/>guard + queue rope"]
        LB["🚦 Load Balancer<br/>traffic police<br/>spreads cars"]
        Auth["🛂 Auth Service<br/>passport check<br/>JWT - session - OAuth"]
    end

    subgraph APP["👨‍🍳🍵 App Tier - stateless, clone freely"]
        Laravel["👨‍🍳 Laravel / PHP<br/>Restaurant Brigade"]
        Node["🍵 Node / TypeScript<br/>Cha Stall keeper"]
        API["🔌 REST / GraphQL API<br/>menu + order form"]
    end

    subgraph ASYNC["📬 Back Room - slow work leaves the counter"]
        Queue["📬 Queue<br/>order tickets<br/>on the rail"]
        Workers["🧑‍🏭 Workers<br/>cooks in the back"]
        Scheduler["⏰ Scheduler / Cron<br/>alarm clock jobs"]
    end

    subgraph DATA["🍳📜 Data - the pantry and the deeds"]
        Cache["⚡ Redis Cache<br/>fridge at arm's reach"]
        DB[("🗄️ PostgreSQL / MySQL<br/>Kitchen pantry<br/>source of truth")]
        Replica[("📖 Read Replica<br/>photocopy pantry<br/>for reading")]
        Storage["🧺 Object Storage S3<br/>warehouse<br/>images, files, backups"]
        Search["🔎 Search Index<br/>library card catalogue"]
    end

    subgraph AI["📚 AI Services - the Library wing"]
        LLM["🤖 LLM API<br/>brilliant librarian"]
        Vector[("🧭 Vector DB<br/>shelves by meaning")]
        Embed["🏷️ Embeddings<br/>meaning labels"]
    end

    subgraph OPS["🔑 Caretaker Room - DevOps around everything"]
        CICD["🏭 CI/CD<br/>assembly line<br/>test then ship"]
        Docker["📦 Docker / Containers<br/>same tiffin box<br/>everywhere"]
        Obs["📹 Observability<br/>CCTV + logbook<br/>logs, metrics, traces"]
        Alerts["🚨 Alerts<br/>fire alarm"]
        Backup["💾 Backups<br/>spare keys<br/>+ fire safe"]
    end

    User -->|"1 click"| Browser
    Browser -->|"static files"| CDN
    Browser -->|"where is it?"| DNS
    Browser -->|"HTTPS request"| WAF
    WAF --> LB
    LB -->|"who are you?"| Auth
    Auth -->|"visa stamped"| API
    API --> Laravel
    API --> Node
    Laravel -->|"hot data, ms"| Cache
    Node -->|"hot data, ms"| Cache
    Cache -->|"miss: go deeper"| DB
    Laravel -->|"read / write"| DB
    Node -->|"read / write"| DB
    DB -->|"copies itself"| Replica
    Replica -->|"reads only"| Laravel
    Laravel -->|"uploads, media"| Storage
    DB -->|"index for search"| Search
    Laravel -->|"slow job: email, PDF"| Queue
    Node -->|"slow job: notify"| Queue
    Queue --> Workers
    Scheduler --> Queue
    Workers -->|"done: update"| DB
    Workers -->|"send mail / push"| User
    Laravel -->|"ask the librarian"| LLM
    Node -->|"ask the librarian"| LLM
    Embed --> Vector
    LLM -->|"open book: RAG"| Vector
    Storage -->|"documents"| Embed
    CICD -->|"ships new version"| Docker
    Docker -->|"runs"| Laravel
    Docker -->|"runs"| Node
    Docker -->|"runs"| Workers
    Laravel -.->|"writes logbook"| Obs
    Node -.->|"writes logbook"| Obs
    DB -.->|"health signals"| Obs
    Obs -->|"something burning"| Alerts
    DB -->|"nightly copy"| Backup
    Storage -->|"versioned copy"| Backup
```

### 👁️ Read the map in 10 seconds

| Layer | 🟣 Picture | 🔵 Interview line |
|---|---|---|
| Edge | Posters near the user (CDN), address book (DNS) | "Static assets never touch my server — the CDN serves them at the edge." |
| Gate | Traffic police + embassy guard | "TLS terminates at the load balancer; auth is checked before any business logic runs." |
| App | Brigade / cha stall — **stateless** | "App servers hold no state, so I scale by cloning them behind the balancer." |
| Async | Order tickets on a rail | "Anything slow or retryable — mail, PDFs, webhooks — goes to a queue, never the request." |
| Data | Fridge (Redis) → pantry (DB) → warehouse (S3) | "Cache for hot reads, relational DB as source of truth, object storage for files — never files in the DB." |
| AI | Librarian + shelves-by-meaning | "RAG: retrieve the right pages first, then let the model answer from them — grounded, not guessing." |
| Ops | Caretaker: assembly line, CCTV, fire alarm | "If it isn't logged, metric'd and alerted, it isn't in production — it's in hope." |

> 🔴 **Trap:** drawing boxes without arrows labelled *what flows* (request? data? job?). Interviewers grade the arrows.
> 🟢 **Use when:** any "design X" / "walk me through your architecture" — start at the user, walk right, name each room as you pass it.

---

## 🛣️ 2. The 90-Day Road (you are somewhere on this road — find your marker)

```mermaid
flowchart LR
    Start(["🚪 Day 0<br/>Enter the house"]) --> P0

    subgraph P0["PHASE 0 - Days 1-14 - Foundations"]
        A1["🍳 SQL basics<br/>SELECT, JOIN, GROUP BY"]
        A2["📜 Schema thinking<br/>keys, relations"]
        A3["🧰 DSA warm-up<br/>arrays, strings, hashmap"]
        A4["☕ Your story<br/>60-second intro"]
        A1 --> A2 --> A3 --> A4
    end

    P0 --> T0{"🚧 Exit test 0<br/>Write 10 queries cold<br/>+ explain a JOIN aloud"}

    subgraph P1["PHASE 1 - Days 15-35 - Core Stack"]
        B1["👨‍🍳 Laravel deep<br/>lifecycle, Eloquent, queues"]
        B2["🍵 Node + TypeScript<br/>event loop, async"]
        B3["🎭 React / Next.js<br/>state, rendering, data"]
        B4["🛂 API + Auth<br/>REST, JWT, security"]
        B1 --> B2 --> B3 --> B4
    end

    T0 --> P1
    P1 --> T1{"🚧 Exit test 1<br/>Build + defend one<br/>full-stack feature"}

    subgraph P2["PHASE 2 - Days 36-60 - Senior Depth"]
        C1["🌆 System design<br/>scale, cache, queues"]
        C2["🔑 DevOps / production<br/>Docker, CI/CD, incidents"]
        C3["📚 AI / LLM<br/>RAG, agents, evals"]
        C4["🚑 Real scenarios<br/>debug, migrate, rescue"]
        C1 --> C2 --> C3 --> C4
    end

    T1 --> P2
    P2 --> T2{"🚧 Exit test 2<br/>Design a system<br/>on a whiteboard, timed"}

    subgraph P3["PHASE 3 - Days 61-90 - Mock + Polish"]
        D1["🎤 Mock interviews<br/>record, review, redo"]
        D2["🧰 DSA timed sets<br/>patterns, not puzzles"]
        D3["☕ Behavioral bank<br/>8 STAR stories ready"]
        D4["💰 Salary + negotiation<br/>know your number"]
        D1 --> D2 --> D3 --> D4
    end

    T2 --> P3
    P3 --> T3{"🚧 Exit test 3<br/>Two clean mocks<br/>back to back"}
    T3 --> Win(["🏆 Interview day<br/>walk the house,<br/>describe your home"])
```

| Phase | Days | 🏠 Rooms | Milestone you can *show* | 🚧 Exit test (don't pass, don't proceed) |
|---|---|---|---|---|
| **0 — Foundations** | 1–14 | ①②⑧⑫ | Queries + schema sketch from memory | 10 SQL queries cold; explain JOIN + index aloud in 2 min |
| **1 — Core stack** | 15–35 | ③④⑤⑥ | One full-stack feature, end to end | Defend every layer: route → auth → DB → response |
| **2 — Senior depth** | 36–60 | ⑦⑨⑩⑪ | Whiteboard design + incident story | Timed design: scale it ×100, name what breaks first |
| **3 — Mock + polish** | 61–90 | all 12, weekly walk | Recorded mocks improving weekly | Two clean mocks back-to-back; 8 STAR stories without notes |

> 🟡 **Careful:** the road is a loop, not a ladder — every phase, keep walking earlier rooms (Day 7 / 21 reviews). Foundations rust fastest.
> 🔢 **Number hook:** **14–35–60–90** = four gates on one road. No gate, no next stretch.

---

## 🖱️ 3. One Click's Trip Through the City (the request journey)

The single most-asked story in interviews: *"What happens when you click?"* Walk it like a courier.

```
 🧑 YOU CLICK "Place Order"
        │
  1. 🎭 STAGE     React catches the click, button spins (optimistic UI),
        │         fetch() fires — props down, cue up.
  2. 🪧 DNS       "shop.example.com — which address?" Cached answer, ~ms.
        │
  3. 🔒 TLS       Sealed envelope handshake: browser + server agree on
        │         a secret code. Nobody on the road can read the letter.
  4. 📦 CDN       Static posters (JS/CSS/images) already served near you;
        │         only the order itself travels to the city centre.
  5. 🛡️ WAF       Embassy outer guard: bot? flood? injection attempt?
        │         Rate-limit rope: too many requests → wait outside.
  6. 🚦 LB        Traffic police sends your car to the least-busy kitchen.
        │
  7. 🛂 AUTH      Passport (JWT/session) checked, visa (permission) stamped:
        │         "logged in ✓ — allowed to order ✓"
  8. 👨‍🍳 APP       Brigade/Cha Stall: validate the order form, run business
        │         rules, compute totals. Stateless — any cook could do it.
  9. ⚡ REDIS     Fridge check: menu prices cached? Session cached?
        │         Hit = milliseconds. Miss = walk to the pantry.
 10. 🍳 DB        Pantry of truth: INSERT order + items in ONE transaction —
        │         all pans land together or none do (atomicity).
 11. 📬 QUEUE     "Send confirmation email + invoice PDF" → ticket on the
        │         rail. The counter does NOT wait for the back room.
 12. ↩️ RESPONSE  JSON rides back: 201 Created + order id. Stage re-renders:
        │         spinner → "✅ Order placed". User smiles.
 13. 🧑‍🏭 WORKER   Back-room cook picks the ticket: email sent, PDF stored
        │         in the 🧺 warehouse (S3), push notification delivered.
 14. 📹 LOGS      Every step wrote in the caretaker's logbook (request id
                  follows the courier). If step 10 fails at 3 a.m., the
                  🚨 alarm rings with the exact page to open.
```

| If they ask… | Zoom into step | 🔵 Say |
|---|---|---|
| "Where's the bottleneck?" | 9–10 | "Usually the DB — so cache hot reads, index the lookup, replicate reads." |
| "What if traffic ×100?" | 4, 6, 11 | "CDN absorbs static, LB clones stateless app, queue absorbs spikes, DB is the last wall." |
| "What if it fails midway?" | 10–11, 14 | "Transaction rolls back, queue retries with backoff, idempotency key stops double orders." |
| "How do you debug prod?" | 14 | "One request id across logs, metrics and traces — follow the courier, don't guess." |

---

## 🌉 4. Topic Connection Web — "If you know X, Y is just X + …"

Never learn a room in isolation. Every new room is an old room with one wall moved.

| If you know… | Then… is just | …plus this twist | 🌉 Bridge image |
|---|---|---|---|
| 🍳 SQL tables | 📜 Schema design | deciding the shelves *before* cooking | Pantry layout drawn before buying food |
| 📜 Foreign keys | 🛂 Authorization | "belongs to" checked at the gate | Deed says whose plot; guard checks the name |
| 👨‍🍳 Laravel middleware | 🛂 Auth / WAF | same checkpoint idea, earlier on the road | Kitchen door check → embassy gate check |
| 🍵 Node event loop | 🎭 React rendering | one keeper, many orders → one stage, many cues | Cha stall bell = state-change bell |
| 🎭 React state | ⚡ Redis cache | fast local copy that can go stale | Actor's memory vs the written script |
| ⚡ Redis cache | 📦 CDN | same fridge, moved to the user's street | Fridge at arm's reach → posters on your wall |
| 📬 Queue + workers | 🍵 Async/await | waiting without blocking, across machines | Ticket rail instead of standing at the counter |
| 🧰 Hashmap | 🍳 DB index | key → shelf location, O(1) instead of scanning | Fridge label instead of opening every box |
| 🧰 Binary search | 🍳 B-tree index | halve the phone book, every time | Open middle, discard half, repeat |
| 👨‍🍳 Eloquent relations | 🍳 JOINs | the ORM writes the pan-slam for you | Brigade runner fetches from two stations |
| 🔑 Docker | 🎭 Next.js build | same tiffin box, stage set travels intact | "Works on my machine" → "same box everywhere" |
| 🔑 CI/CD pipeline | 📬 Queue | jobs in order, retry on failure, no human waiting | Assembly line fed by a ticket rail |
| 📚 RAG retrieval | 🔎 Search index | shelves organised by *meaning*, not spelling | Librarian fetches by topic, not title |
| 📚 LLM context window | 🧰 Stack / memory limits | a desk that holds only so many open books | Bigger desk ≠ smarter librarian |
| 🚑 Incident triage | 🧰 Debugging / binary search | halve the suspect list under pressure | ER: red tags first, blame never |
| ☕ STAR story | 🌆 System design answer | situation → constraints → decision → result | Same skeleton, cha adda vs whiteboard |
| 🛂 JWT | 🎭 Session cookie | passport you carry vs list at the gate | Stamped booklet vs guard's notebook |
| 🌆 Load balancer | 🍵 Node cluster | many keepers, one stall sign | Clone the keeper, share the queue rope |

> 🟢 **Use when:** stuck on a new topic — find its row, start from the room you already own, add only the twist.
> 🔵 **Interview line:** "It's the same pattern as X, with Y changed because of Z." — that sentence *is* seniority.

---

## 👁️ One Glance — The Whole Map in 15 Seconds

```
 🧑 → 🎭 Browser → 📦 CDN → 🛡️ WAF → 🚦 LB → 🛂 Auth → 👨‍🍳🍵 App (stateless, cloned)
                                                          │        │
                                                    ⚡ Redis   📬 Queue → 🧑‍🏭 Workers
                                                          │        │
                                                    🍳 DB (truth)  🧺 S3 · 📚 LLM/RAG
 🔑 Caretaker wraps it all: CI/CD ships it · 📹 logs watch it · 🚨 alerts wake you · 💾 backups save you
 🛣️ 90 days: 1–14 foundations → 15–35 core → 36–60 senior → 61–90 mocks → 🏆 walk in, describe your home
```

← Back to the house: [visuals/README.md](README.md) · Interactive: [masterclass-visual.html](masterclass-visual.html)
