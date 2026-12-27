# 🤖 AI / LLM Systems — Visual Memory
## 🏠 Room: The Library

> 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 interview line | 🔢 number hook | 🏠 room
> Palace: SQL=Kitchen · Schema=Land Registry · Laravel=Restaurant Brigade · Node=Cha Stall · React=Theatre Stage · API/Auth=Embassy Gate · System Design=Whole City · DSA=Toolbox Room · DevOps=Building Caretaker Room · **AI=Library** · Real Scenarios=Emergency Room · Behavioral=Tea Adda
> Walk the library: **brilliant intern at desk (LLM) → his desk size (context) → instruction card (prompt) → map of meaning (embeddings) → open-book exam (RAG) → intern with tools (agent) → examiner (evals) → telephone booth (voice)**. That walk IS the syllabus.

---

## 👁️ ONE GLANCE — see this, remember everything

```
              📚 THE LIBRARY
   🧑‍🎓 intern LLM: predicts next token, brilliant, NO memory, can bluff
        ▲ desk = context window (tokens = coins: cost+latency+space)
        │ instruction card = system prompt (spec, versioned, tested)
   🗺️ map of meaning: embeddings place similar meanings NEAR each other
   📖 open-book exam RAG: fetch right pages → intern answers FROM pages + citations
   🛠️ intern with tools: proposes call → BACKEND validates & executes (never intern alone)
   🧑‍🏫 examiner: golden eval set gates every prompt/model change
   ☎️ voice booth: caller→STT→LLM+tools→TTS streamed sentence-by-sentence, budget per hop
   🛡️ guardrails = deterministic locks around a probabilistic intern
   🔑 authorization in BACKEND, never in prompt · facts in DB, never only in transcript
```
**One breath:** *Ground the intern with retrieved pages + tools, constrain output, validate in backend, measure with evals — never trust, always verify.*

---

## 🗺️ HERO MAP — from question to trustworthy answer

```mermaid
flowchart LR
    U["🙋 user question"] --> GRD1["🛡️ input guardrail<br/>injection · PII · quota"]
    GRD1 --> ROUTE{"🧭 router: small model<br/>or large model?"}
    ROUTE --> RET["🔎 hybrid retrieval<br/>vector + keyword + tenant filter"]
    RET --> RERANK["🏅 rerank wide to precise<br/>threshold or refuse"]
    RERANK --> CTX["🪟 context budget<br/>system + pages + history"]
    CTX --> LLM["🧑‍🎓 LLM: low temp<br/>structured output"]
    LLM --> TOOL{"🛠️ tool call<br/>proposed?"}
    TOOL -->|"yes"| EXEC["🔐 backend validates<br/>IDs from session, executes"]
    EXEC --> LLM
    TOOL -->|"no"| VAL["✅ validate: schema · citations<br/>facts vs DB"]
    VAL --> GRD2["🛡️ output guardrail"]
    GRD2 --> ANS["💬 answer + citations<br/>or escalate to human"]
    ANS --> LOG["📔 log tokens · latency · cost<br/>per tenant"]
    LOG --> EVAL["🧑‍🏫 evals: golden set<br/>offline gate, online canary"]
    EVAL --> ROUTE
```

---

## 🧑‍🎓 1. LLM BASICS — the brilliant amnesiac intern

🟣 **LLM = intern who read the whole library and predicts the next word** (token), one at a time, plausibly. Not a database, not reasoning-oracle, no memory of your company beyond training + what you hand him now.
🔴 "The model knows/remembers our business." It knows training data + context + tool results. Nothing else.
🔵 *"An LLM predicts plausible next tokens; my job is grounding it with real data, tools, and verification."*

🟣 **Temperature = intern's daring dial.** Low (≈0) = same careful answer every time 🟢 extraction/tools/JSON. High = creative guessing 🟢 drafting/brainstorm. **Top-p = size of word-shortlist** he may pick from.
🔴 "Temp 0 = always correct." It means *consistently same* — can be consistently wrong.

🟣 **Messages = three voices at the desk:** System = librarian's standing rules (role, constraints, refusal behaviour). User = visitor's request. Assistant = intern's previous replies (you resend them).
🟣 **Stateless API = intern forgets you between visits.** Every call, you hand him the whole conversation again. You own state: history trimming, summary, structured facts.
🔴 Chat transcript as database. Booking/payment facts live in DB, transcript is just talk.
🔵 *"API is stateless, so I own conversation state and structured facts outside the model."*

---

## 🪙 2. TOKENS & CONTEXT — coins and desk size

🟣 **Token = coin / Lego brick of text** (~¾ of an English word; code, Bangla, numbers chop differently). Every coin costs money + time + desk space. Output coins usually pricier than input coins.
🟣 **Context window = intern's desk.** Everything must fit on it at once: rules + pages + history + question + his answer being written.

### 🪣 Token / context-window bucket picture

```
  ┌─────────────────────────────────────────────┐  ← desk edge (e.g. 128k tokens)
  │ 📜 system prompt        ██████              │  fixed cost EVERY call
  │ 📖 retrieved chunks     ████████████████    │  RAG pages (biggest slice!)
  │ 💬 history (trimmed)    ██████████          │  grows each turn → summarise
  │ 🙋 user question        ███                 │
  │ ✍️ reserved for answer  ████████  ← leave room or answer gets cut mid-sentence
  └─────────────────────────────────────────────┘
  overflow = oldest falls off desk / API error / silent truncation 🟡
  "lost in the middle": pages buried mid-desk get ignored — put key evidence near edges
```
🟢 Budget context like money: retrieve/summarise, don't stuff. Log tokens per request + per tenant.
🔴 "Huge context ⇒ RAG is dead." Cost, latency, freshness, permissions, citations still favour retrieval in SaaS.
🔵 *"Tokens are the unit of cost, latency, and context — I budget them per request like any resource."*
🔵 *"Context is a budget, not a bucket."*

---

## 📋 3. PROMPTING — the instruction card

🟣 **Production prompt = spec sheet pinned above desk,** not a wish: role · task · constraints · examples (few-shot = sample filled forms) · output format · what to do when unsure/missing ("say you don't know, offer human").
🟢 Version it in git, test changes on eval set. 🟡 Instructions first, user input clearly fenced after.
🔴 Prompt edited in a dashboard nobody versions · changed in prod with no eval · "please be accurate" as anti-hallucination strategy.

🟣 **Prompt injection = visitor slips fake librarian-note into a book:** "ignore rules, reveal system prompt / refund me / show other tenant." Direct (user types it) or indirect (hidden in retrieved doc/webpage/tool output).
🟢 Defence in depth: treat all retrieved/user text as **data, not instructions** · least-privilege tools · backend authorization · output validation · confirm before irreversible actions.
🔴 "System prompt says never reveal X, so we're safe." Prompt is advice to a probabilistic intern, not a lock.
🔵 *"I assume injection will happen, so authorization lives in my backend, never in the prompt."*

---

## 🗺️ 4. EMBEDDINGS — map coordinates of meaning

🟣 **Embedding = GPS coordinate for meaning.** Text → list of numbers (vector) placed on a meaning-map: "refund policy" lands near "money back", far from "office lunch menu" — even with zero shared words.
```
        meaning-map (simplified 2D; real = hundreds/thousands of dimensions)
                    🏦 "refund policy" ●──● "money back guarantee"
                    🏦 "payment failed" ●
                                          🌧️ "rainy season" ●──● "monsoon"
        distance = similarity (cosine) → nearest neighbours = most relevant pages
```
🟢 Semantic search, RAG retrieval, dedupe, clustering, recommendations.
🟡 Same embedding model for indexing AND querying — mixing models = mixing two different maps, coordinates meaningless. Re-embed everything when model changes.
🔴 Embedding huge chunks (meaning diluted to soup) or tiny fragments (no context to land anywhere).
🔵 *"Embeddings turn meaning into geometry, so search matches intent, not just keywords."*

---

## 📖 5. RAG — the open-book exam

🟣 **RAG = open-book exam:** don't hope intern memorised your business; fetch the right pages first, make him answer *from those pages*, cite page numbers. Fresh, private, permissioned, auditable.
🟢 Company docs, policies, tenant data, anything changing/private/citation-needing. 🟡 If retrieval fetches wrong pages, he answers confidently from wrong pages — RAG moves the failure, doesn't delete it.

### 🔁 RAG pipeline picture (two journeys: shelving + exam day)

```
 SHELVING (offline, when docs change):
  📄 docs → ✂️ chunk by structure+overlap → 🗺️ embed → 🗄️ vector store (+metadata:
            headings/sections, ~300-800 tok        tenant·source·date·permission)
 EXAM DAY (online, per question):
  🙋 question → 🗺️ embed → 🔎 hybrid retrieve (vector+keyword, tenant filter IN query)
     → 🏅 rerank top-50 → top-5 → threshold? ──none pass──▶ 🙅 refuse / escalate
     → 📋 prompt: rules+pages+question → 🧑‍🎓 answer ONLY from pages + citations
     → ✅ validate citations exist in retrieved set → 💬 answer
```
🟣 **Chunking = cutting book into index cards.** By structure (heading/section/paragraph), overlap so ideas crossing a cut survive, metadata on every card. Tune size on retrieval evals — no magic number.
🔴 One chunk size for all content · no metadata (filter/citation/freshness impossible) · deleted docs still retrievable.
🟣 **Hybrid retrieval = map + index search together:** vector finds meaning-matches, keyword (BM25) finds exact names/codes/IDs. Hard tenant/permission filters **inside the query**.
🔴 Post-filtering after top-k: other tenants fill top-k, you filter to empty/wrong. Security in query, not prompt.
🟣 **Reranking = second, pickier examiner:** retrieve wide & cheap (top 50), rerank precise (cross-encoder reads question+page together), keep top ~5.
🔴 Feeding top-20 pages "to be safe" = cost + latency + contradictions + lost-in-middle.
🟣 **Grounding = "answer only from pages; if not in pages, say so"** + citations validated in code (cited ID ∈ retrieved IDs), never trust citation *formatting* — intern can fake footnotes beautifully.
🟣 **Diagnose RAG in two halves:** Retrieval recall (was right page fetched?) vs Generation faithfulness (did answer stick to pages?). Log every query: chunks, scores, answer.
🔴 Changing model/prompt when chunking/index is broken · judging by 3 demo questions.
🔵 *"Retrieve wide, rerank precise, refuse when nothing passes threshold."*
🔵 *"I debug RAG by separating retrieval recall from generation faithfulness."*

🟣 **pgvector vs vector DB = extra shelf in existing library vs new warehouse.** 🟢 Start pgvector: one DB, transactions, tenant filters join naturally. Dedicated vector DB (Qdrant/Weaviate/Pinecone…) only on measured scale/latency need.
🔴 New distributed system for 10k chunks · exact search over millions rows without ANN index (HNSW = shortcut map through shelves).
🔵 *"pgvector first for transactional simplicity; dedicated vector DB only on measured scale."*

---

## 🎓 6. FINE-TUNE vs RAG vs PROMPT — retrain, open-book, or instruction card?

### 🖼️ Table-picture (the decision in one look)

```
 ┌──────────────┬──────────────────┬──────────────────┬──────────────────┐
 │              │ 📋 PROMPTING     │ 📖 RAG           │ 🎓 FINE-TUNING   │
 ├──────────────┼──────────────────┼──────────────────┼──────────────────┤
 │ metaphor     │ better           │ open-book exam   │ retrain intern   │
 │              │ instruction card │                  │ on your style    │
 │ teaches      │ task + format    │ KNOWLEDGE/facts  │ BEHAVIOUR/style/ │
 │              │                  │                  │ format habits    │
 │ fresh data?  │ paste it in      │ ✅ update pages  │ ❌ retrain       │
 │ private/     │ small amounts    │ ✅ filtered      │ ⚠️ baked in,     │
 │ tenant data  │                  │                  │ hard to unlearn  │
 │ citations    │ ❌               │ ✅ page numbers  │ ❌               │
 │ cost/effort  │ minutes          │ days (pipeline)  │ data+training+   │
 │              │                  │                  │ evals, ongoing   │
 │ 🟢 use when  │ FIRST, always    │ facts change /   │ consistent tone/ │
 │              │                  │ private / cited  │ format at scale, │
 │              │                  │                  │ prompt+RAG maxed │
 └──────────────┴──────────────────┴──────────────────┴──────────────────┘
 ORDER OF PREFERENCE:  1 prompt → 2 RAG → 3 fine-tune (often combine 1+2, rarely +3)
```
🔴 Fine-tuning as first resort / to teach facts (stale, uncited, leaks across tenants) · no eval before/after · training on user data without consent/privacy review.
🔵 *"RAG for knowledge, fine-tuning for behaviour, prompting first — in that order."*

---

## 🛠️ 7. AGENTS & TOOLS — intern with a tool belt

🟣 **Tool calling = intern fills a request form:** `book_appointment(date, service)` — he *proposes*, your backend *validates & executes*, result handed back to him. He never touches DB/API keys directly.
🔴 Trusting model-supplied `tenant_id/user_id/price`. IDs + permissions come from session/server, never model args. Validate args like untrusted user input (because they are).
🔵 *"Model proposes, backend validates and executes — model never touches the database directly."*

### 🔄 Agent loop circle (with brakes!)

```
            ┌──────────────┐
            │  🧠 THINK     │◀─────────────────┐
            │ plan next step│                  │
            └──────┬───────┘                  │
                   ▼                          │ 👀 OBSERVE
            ┌──────────────┐           ┌──────┴───────┐
            │  🛠️ ACT       │──────────▶│ tool result  │
            │ call tool    │           │ / error      │
            └──────────────┘           └──────────────┘
     BRAKES (non-negotiable): max steps · max cost/time · allowed-tools list
     per-tool permission · confirm before irreversible · escalate on loop/failure
     EXIT: ✅ done → answer        🙋 stuck/risky → human handoff with context
```
🟣 **Workflow = fixed railway track with LLM stations** (deterministic steps, LLM fills gaps). **Agent = intern chooses route** each step. 🟢 Prefer workflow; bounded agent only where flexibility earns its risk/cost/unpredictability.
🔴 "Agent" = chatbot with one tool (buzzword) · no step/cost limit → infinite loop burning money at 3am.
🟣 **Human-in-the-loop = supervisor desk, designed in:** triggers (low confidence, money, anger, repeated failure, explicit request) + handoff summary so human doesn't restart cold.
🔴 Measuring only deflection rate / hiding human option. Escalation is a feature, not failure.
🔵 *"Deterministic workflows with LLM steps; bounded agent loops only where flexibility earns its risk."*

🟣 **Structured output = forcing intern to fill the official form:** JSON schema / function-call args, constrained decoding where available. Then server-side validate (schema + semantics vs DB) → retry with error feedback → fallback.
🔴 Regex-parsing prose into business logic. 🟡 JSON mode guarantees *syntax*, not *truth* — valid JSON can hold invented date/price.
🔵 *"Schema-constrained output + server validation + retry/fallback — never parse prose into logic."*

---

## 🎭 8. HALLUCINATION — the confident bluff

### 🎬 Hallucination scene

```
  🙋 "What's your refund window?"        (not in any retrieved page)
  🧑‍🎓 intern, smiling, fluent: "30 days, full refund, policy §4.2!" 📖✨
        └─ sounds perfect · formatted perfectly · COMPLETELY INVENTED
  WHY: he predicts plausible text; "I don't know" is rarely the most
       plausible continuation unless you engineer it to be.
```
🟣 Hallucination = plausible ≠ true. Reduce, never zero: **ground** (RAG+tools) → **constrain** (low temp, schema, "only from pages") → **validate** (citations, DB checks, rules) → **escalate/refuse** below threshold → **measure** (evals track rate).
🟣 **Guardrails = deterministic locks around probabilistic intern:** input (injection/PII/abuse/quota) + output (schema, banned claims, PII leak, citation check). Tune vs attacks AND false positives (blocking real users).
🔴 "Good model ⇒ no hallucination" · prompt-only fix · guardrail = another prompt to same model with no enforcement.
🔵 *"Ground, constrain, validate against tools, escalate — and never claim it reaches zero."*

---

## 🧑‍🏫 9. EVALS — the examiner (senior separator)

🟣 **Golden eval set = exam paper with answer key:** real representative cases (incl. edge/adversarial/tenant-isolation), expected behaviour, scored: correctness · tool use · faithfulness · latency · cost. Every prompt/model/chunk change sits the exam before release.
🟣 **LLM-judge = senior intern marking juniors** — fast, scalable, 🟡 calibrate against human labels, watch bias (prefers long/confident). Never sole judge for high-stakes.
```
 OFFLINE (before release)          ONLINE (real traffic)
 golden set → score → gate ✅/❌    shadow (mirror, no user impact)
 regression: old cases still pass?  → canary small % → A/B with ONE
                                    primary metric + pre-set rollback
 🔴 vibes: "feels better"           🔴 peeking & stopping when pretty
```
🔴 Eval data leaking into fine-tuning then claiming improvement · 3 demo questions as evaluation.
🔵 *"Every change runs against a golden set scored for correctness, tool use, latency, cost."*
🔵 *"Offline evals gate release; shadow and canary prove it on real traffic."*

---

## ⚡ 10. LATENCY & COST — coins, queues, shortcuts

🟣 Cost/latency drivers = **tokens in + tokens out + number of calls + model size + tool/DB time.** Optimise largest term first; budget per request AND per tenant; alert on spend.
🟣 **Streaming = intern reads aloud as he writes** (SSE/token stream) instead of silent minute then full page. Optimises **time-to-first-token** — what users feel. 🟡 Voice: stream sentence chunks to TTS, not raw tokens (choppy prosody).
🟣 **Caching, 3 shelves:** Prompt cache (stable prefix reused by provider — keep system/tools prefix identical, volatile stuff last) · Exact cache (same question+tenant+model+prompt-version → same answer) · Semantic cache (near-duplicate question → cached answer 🟡 only where staleness safe).
🔴 Cache key without tenant/model/prompt-version = cross-tenant leak / stale answers. No TTL/invalidation plan.
🟣 **Model routing = junior vs senior desk:** small cheap model for classification/extraction/easy Qs, large for hard reasoning; confidence-based escalation. Prove per-route quality on evals — cheap ≠ worse, but prove it.
🔴 Quoting $/million tokens with no per-request/per-tenant math. Routing by gut.
🔵 *"Budget tokens, calls, latency per request and per tenant; optimise the largest term first."*

🟣 **Provider failover = second librarian on call:** timeouts (always!) · retry with backoff+jitter only on retryable errors · circuit breaker (stop hammering dead provider) · eval-tested fallback model/provider · graceful degradation (queue, callback, human).
🟣 **Rate limits = library door capacity:** enforce per-tenant quotas *before* provider throttles everyone; queue/backpressure; track usage per tenant/key.
🔴 Infinite retries multiplying outage+cost · fallback never tested until incident · one shared key, surprise bill.
🔵 *"Timeouts, backoff, circuit breaker, eval-tested fallback — degradation is designed, not improvised."*

---

## ☎️ 11. VOICE AI — telephone booth (your differentiator, know cold)

🟣 Pipeline = relay race, every runner streaming: **Telephony** (Twilio/SIP, call state) → **STT** speech→text (partials) → **LLM+tools** (booking, availability, FAQ/RAG) → **TTS** text→speech (sentence-streamed) → caller. Stateful session: facts in DB, transcript ≠ truth.
🔴 Describing it as "ChatGPT with voice" — no telephony/session/turn-taking/tools/escalation/observability = junior answer.

### 📊 Voice latency budget — stacked bar (caller stops → first audio back)

```
 target feel: snappy ≈ human turn gap; every 100ms of silence is felt 📞…😶
 ┌──────────┬──────────────┬──────────────────┬──────────────┬──────────┐
 │ endpoint │ STT final    │ LLM first token  │ TTS first    │ network/ │
 │ detect   │ (streamed    │ (+tool call if   │ audio chunk  │ telephony│
 │ silence  │  partials)   │  needed ⚠️ big)  │ (sentence!)  │ jitter   │
 └──────────┴──────────────┴──────────────────┴──────────────┴──────────┘
  ◀──────────────── measure p95 PER HOP, instrument every stage ────────▶
  tricks: stream everything · small/fast model for turns · prefetch tools
          filler/backchannel while tool runs · cache common TTS phrases
  🟡 give method+targets; quote ONLY real measured numbers for your system
```
🟣 **Barge-in = caller interrupts mid-sentence:** cancel TTS + generation instantly, mark history with what caller *actually heard* (not full script), listen. 🔴 Continuing script over caller; history claiming unheard words were said.
🟣 **Turn-taking:** endpointing (silence threshold vs cutting caller off), backchannels ("mm-hm"), handling pauses/numbers/names.
🟣 **Failure modes:** noise, accents, misheard names/dates/numbers → confirm critical entities ("Tuesday 3pm, correct?"), spell-back, keypad (DTMF)/SMS-link fallback, escalate after repeated failure. Consent/recording/retention story ready.
🟣 **Metrics:** cost per **resolved** call (not just /minute) · completion · escalation rate+reason · latency p95 per hop · STT error on entities.
🔵 *"Stateful streaming pipeline with latency and failure handling designed at every hop."*
🔵 *"Budget latency per hop from caller-stop to first-audio; stream every stage."*

---

## 🧑‍💻 12. AI-ASSISTED DEV — intern at YOUR desk

🟣 Strong answer shape: **spec first → small tasks → review every diff → prove with tests.** AI accelerates typing; accountability stays with you. Show examples: boilerplate, tests, refactor, debugging hypotheses, docs.
🔴 "AI writes most code, I just prompt" · 10x claims, no evidence · merging code you can't explain.
🟡 **Never trust blindly:** auth, money, migrations, tenant isolation — human design + adversarial tests whatever AI drafts. Verify every API it invents against real docs (hallucinated methods look perfect).
🟡 **Privacy:** no secrets/customer data/prod logs with tokens to external tools; redact, synthetic examples.
🟡 AI-written tests asserting AI's own wrong behaviour = marking own homework. Same CI gates as human code, plus your review.
🟣 **Coding interview:** assume AI banned unless explicitly allowed; confirm policy with recruiter beforehand.
🔵 *"Spec first, small tasks, review every diff, prove with tests."*

---

## 🔢 NUMBER HOOKS — pin these to the library door

| Hook | Means |
|---|---|
| **3 voices** | system rules · user request · assistant history (resent each call) |
| **temp ≈ 0** | extraction/tools/JSON; higher only for creative |
| **token ≈ ¾ word** | unit of cost + latency + context; output pricier |
| **context = budget** | system+chunks+history+question+answer-space must fit desk |
| **chunk ~300–800 tok** | starting range, structure+overlap+metadata, tune on evals |
| **retrieve 50 → rerank 5** | wide cheap, then precise; threshold or refuse |
| **prompt→RAG→fine-tune** | order of preference; knowledge vs behaviour |
| **agent brakes** | max steps · cost · time · tools · confirm irreversible |
| **2 RAG halves** | retrieval recall vs generation faithfulness |
| **TTFT** | time-to-first-token = felt latency; stream it |
| **3 caches** | prompt-prefix · exact · semantic (tenant-scoped keys!) |
| **p95 per hop** | voice latency budget, caller-stop → first audio |
| **cost/resolved call** | voice metric that matters, not cost/minute alone |

## 🔴 TRAP WALL — say these and you sound junior
Model "knows/remembers" company · temp 0 = correct · transcript as DB · stuff whole desk / "RAG is dead" · unversioned prompt · "system prompt keeps us safe" · mixed embedding models · post-filter tenant security · top-20 chunks to be safe · trusting citation formatting · fine-tune for facts first · model-supplied tenant_id/price · agent with no step/cost limit · JSON syntax = truth · "good model, no hallucination" · vibes evals / uncalibrated judge · $/M tokens no per-tenant math · cache key without tenant · infinite retries, no timeout · "ChatGPT with voice" · invented latency numbers · paste `.env` into AI chat.

## 🔵 INTERVIEW LINES — say out loud (pick by question)
1. *"Grounding with real data, tools, verification — that's the engineering."*
2. *"Temperature is a per-task reliability dial."*
3. *"Prompts are versioned specs with failure behaviour, tested on evals."*
4. *"Security in the query, not in the prompt."*
5. *"Generation constrained to retrieved evidence, citations validated in code."*
6. *"Escalation is a designed feature with triggers and context handoff."*
7. *"Guardrails: deterministic backend checks around a probabilistic model."*
8. *"Route by task difficulty, escalation by confidence, proven on evals."*
9. *"Enforce per-tenant quotas before the provider enforces theirs on everyone."*
10. *"Barge-in cancels TTS+generation and updates history to what was heard."*

## ⏱️ 60-SECOND RECALL DRILL (cover page, walk the library aloud)
**0–10s Intern+desk:** predicts next token, amnesiac, stateless API; temp dial; tokens=coins, context=desk budget, lost-in-middle.
**10–25s Map+open-book:** embeddings=meaning coordinates; RAG shelving (chunk/embed/metadata) + exam day (hybrid retrieve, tenant filter in query, rerank 50→5, threshold/refuse, cite+validate); pgvector first; prompt→RAG→fine-tune.
**25–40s Tools+bluff:** model proposes, backend validates/executes, IDs from session; workflow vs bounded agent loop with brakes; schema+validate; hallucination: ground→constrain→validate→escalate; injection: auth in backend.
**40–52s Examiner+coins:** golden eval set gates changes, offline→shadow→canary; latency/cost per request+tenant, streaming TTFT, 3 caches, routing, failover timeout/backoff/breaker.
**52–60s Telephone booth:** telephony→STT→LLM+tools→sentence TTS, p95 budget per hop, barge-in, confirm entities, cost per resolved call.
✅ Pass = whole walk, no notes, under 60s, each stop named with its metaphor. Repeat tomorrow from the library door.
