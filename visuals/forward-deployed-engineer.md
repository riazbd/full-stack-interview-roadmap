# 🧭 Forward Deployed Engineer — EXTREME DENSITY Visual

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/forward-deployed-engineer.md) · [Audio script](../audio/scripts/forward-deployed-engineer.md) · [Glossary](../glossary-bangla.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** FDE মানে customer-এর মাঠে নেমে খেলা engineer। প্রথমে ONE GLANCE আর HERO MAP, তারপর table-গুলো। প্রতিটা অংশে মনে রাখো: আগে discovery, তারপর frame, তারপর ছোট slice, তারপর production, শেষে metric।
> সংখ্যা বানাবে না। Company-র বর্তমান পদ, location, eligibility তাদের নিজের careers page-এ যাচাই করবে।
> 🔵 লাইনগুলো জোরে বলো; বাংলায় মানে topic ফাইলে আছে।

**সূচি / Contents:** [👁️ ONE GLANCE](#️-one-glance--one-picture) · [🗺️ HERO MAP](#️-hero-map) · [⚖️ Role comparison](#️-role-comparison--one-table) · [🔍 Discovery](#-discovery-questions) · [🧱 Frame](#-one-page-frame) · [⚡ Prototype](#-prototype-rules) · [🗄️ Data + ontology](#️-data--ontology) · [🏭 Production](#-productionising-checklist) · [🤖 AI + evals](#-ai-deployment--evals) · [👥 Stakeholders](#-stakeholders--three-languages) · [✈️ Reality](#️-travel-remote-visa-reality) · [🎤 Interview loop](#-interview-loop) · [🧪 Sample case](#-sample-case-spine) · [✅ Fit + gaps](#-riaz-fit--gaps-honest) · [⚠️ Traps](#️-career-traps) · [⚡ Drills](#-drills--cover-answers-say-aloud) · [🚫 Do-not-say](#-do-not-say) · [✅ Exit](#-exit-checklist)

> 🟣 metaphor | 🔴 trap | 🟢 use when | 🟡 careful | 🔵 say this line
> 🟣 FDE = সেনাবাহিনীর সামনের সারির engineer: ঘাঁটির product নিয়ে customer-এর মাঠে, তাদের data, তাদের নিয়ম, তাদের মানুষের পাশে।

---

## 👁️ ONE GLANCE — one picture

> 🇧🇩 সহজ বাংলায়: পুরো চাকরিটা এক ছবিতে।

```
FDE = product-company engineer EMBEDDED with customer, owns WORKING OUTCOME in their env
spine: embed → discover → frame → prototype (days) → productionise → measure → feed product
vs: sales proves CAN work · consultant advises SHOULD work · FDE MAKES it work + owns result
discovery first: last failure story · who/frequency/cost · workaround · owner · metric · never-do
frame 1 page: user·pain·metric·data·non-goals·owner·first slice — agreed BEFORE build
prototype: thinnest slice, REAL data, shortcuts listed, real user watched; NEVER fake outputs
data: profile → source of truth → pipeline+quality checks → quarantine bad, never hand-fix
ontology-ish: objects+links+permitted actions over raw tables, scoped to ONE workflow
production: SSO/roles·residency/VPC boundary week 1·logs/alerts·backup·training·support owner·rollback
AI: eval set from THEIR cases, expert-labelled, gate changes; guardrails tiered by cost of error
    model PROPOSES → backend VALIDATES → human APPROVES (money/permissions never model-decided)
stakeholders: sponsor=outcome/risk/decision · user=workflow fit · IT=no surprises, least privilege
reality: travel/on-site common · remote usually regional · eligibility (location/visa) = gate, check first
traps: support drift · scope creep · no product loop · travel burnout
🔵 "Models are rented; outcomes are built."
```

## 🗺️ HERO MAP

> 🇧🇩 সহজ বাংলায়: Customer-এর অস্পষ্ট চাওয়া থেকে মাপা ফলাফল পর্যন্ত রাস্তা।

```mermaid
flowchart TD
    A["Vague ask: we need AI"] --> B["Discovery: shadow, stories, counts"]
    B --> C["One-page frame: user, pain, metric, non-goals"]
    C --> D{"Sponsor + user + IT agree?"}
    D -->|No| E["Conflict priced, sponsor decides"]
    E --> C
    D -->|Yes| F["Thinnest slice, real data"]
    F --> G["Eval set from their history"]
    G --> H["Prototype with real users"]
    H --> I["Measure vs baseline"]
    I -->|Evidence strong| J["Productionise: access, alerts, training"]
    I -->|Weak| K["Reframe or stop, in writing"]
    K --> C
    J --> L["Handover + product feedback"]
    L --> B
```

---

## ⚖️ Role comparison — one table

> 🇧🇩 সহজ বাংলায়: পার্থক্য দায়িত্বে: কে ফলাফলের দায় নেয়, code কোথায় চলে।

| | FDE | Product SWE | Solutions Eng | Sales Eng | Consultant |
|---|---|---|---|---|---|
| Output | Working outcome in customer env | Feature for all | Design + POC plan | Technical win | Advice / project |
| Prod code | ✅ core | ✅ core | Sometimes | Rarely | Varies |
| Embedded | ✅ days–months | ❌ | Meetings | Pre-sale | Project-length |
| Metric | Outcome + adoption + product learning | Roadmap/quality | Deal + design | Deal closed | Billable delivery |
| Risk | Bespoke support | Imaginary users | Overpromising design | Overpromising to close | No product leverage |
| Travel | Often high | Low | Moderate | Moderate | Often high |

🔵 *"A sales engineer proves it can work, a consultant advises how it should work, an FDE makes it work in production and owns whether it helped."*
🔴 "FDE = support/pre-sales, fancy title" · "SWE with travel" · trashing other roles.
🟢 Why AI cos hire FDE: LLM API rented easily; integration + private data + evals + adoption = per-customer engineering. Pilot ≠ production usage.

### FDE week (shape, not promise)

| Block | What | Rule |
|---|---|---|
| Users | Shadow, feedback sessions | Schedule access FIRST |
| Build | Slice, pipeline, evals | Protect blocks around access |
| IT/security | Access, review, change | No surprises, complete packages |
| Sponsor | Outcome update, one ask | Bad news early, brief |
| Own team | Field notes, product feedback | Patterns with counts |
| Daily | Written update: learned/built/blocked/need | Silence on site = failure signal |

🔵 *"Trust = small promises kept, limits stated early, respect for their systems and people."*
🔴 Mocking legacy stack · promising roadmap features · repeating another customer's story (confidentiality = foundation).

---

## 🔍 Discovery questions

> 🇧🇩 সহজ বাংলায়: Feature না, কাজ নিয়ে প্রশ্ন। ব্যথা, ঘনত্ব, খরচ, মালিক।

| # | Ask | Reveals |
|---|---|---|
| 1 | Last time it went wrong, step by step? | Concrete pain, not opinion |
| 2 | Who does it, how often, how long today? | Frequency × effort |
| 3 | Late/wrong → who feels it, what cost? | Business case |
| 4 | Current workaround? | Your real competitor (spreadsheet/hero) |
| 5 | Perfect = what would you stop doing? | True desired outcome |
| 6 | Who decides/pays, what number convinces? | Owner + metric |
| 7 | Data where, who grants access? | Feasibility + timeline |
| 8 | What must it NEVER do? | Guardrails, compliance |

**Shadow rules:** permission · watch one full cycle · note handoffs/waits/copy-paste · playback same day · 🔴 no screenshots/recordings of their data without explicit permission · shadow operators, not only managers.
**Worth solving?** frequency × cost of pain × behaviour-change willingness × named owner. Rank openly: pain · frequency · data readiness · risk · time-to-first-value.
🔵 *"I start with the last time it went wrong — technology comes after that."*
🔴 "What features do you want?" list-taking · loudest person's problem · "everything is priority".

## 🧱 One-page frame

> 🇧🇩 সহজ বাংলায়: এক পাতা চুক্তি: কার ব্যথা, কী মাপব, কী করব না।

| Item | Content |
|---|---|
| User | Named role, daily reality |
| Pain | Current state, with counts where measured |
| Desired change | Outcome, not technology |
| Metric | Primary + guardrails, baseline plan |
| Data needed | Sources, owner, access path |
| Constraints | Security, residency, existing stack, dates |
| Non-goals | Explicitly NOT doing |
| Owner/decider | Sponsor + daily owner + IT counterpart |
| First slice | Smallest painful, valuable piece |
| Review date | Expand / hand over / stop decision |

Conflict handling: metrics side-by-side → primary + guardrails → true conflict = sponsor's explicit decision. 🔴 Telling each party what they want to hear separately.
🔵 *"Ambiguity resolved on paper cheaply, or in production expensively — I choose paper."*

---

## ⚡ Prototype rules

> 🇧🇩 সহজ বাংলায়: খেলনাও না, পুরো product-ও না: আসল user, আসল data, ছোট slice।

| Rule | Detail |
|---|---|
| Thin vertical slice | 1 user · 1 workflow · end-to-end |
| Real data | Permitted real/realistic; hardcode config, NEVER answers |
| Shortcuts listed | Written productionisation debt, visible |
| Product first | Feature → config → glue → custom build |
| Watch user | Silent observation, friction log |
| Close loop | "Asked Tuesday → fixed Thursday" = adoption fuel |
| Behaviour > praise | Who opens it, how often, where stall |

🔴 Prototype quietly becoming production with demo security · building to impress · "just a prototype" after daily dependence.
🔵 *"Thinnest slice on real data, shortcuts open, real user watched before building more."*

## 🗄️ Data + ontology

> 🇧🇩 সহজ বাংলায়: Data পরিষ্কার থাকে না; গুনে দেখো, সত্যের উৎস ঠিক করো, নিয়ম pipeline-এ লেখো।

### Messy data playbook
```
1 inventory: system · owner · access · refresh · sensitivity
2 profile: rows · key uniqueness · nulls · distributions · date ranges · freshness
3 agree source of truth + conflict rules WITH owner, in writing
4 pipeline: extract → validate → standardise → load (idempotent, re-runnable)
5 quality checks as code: freshness · completeness · referential integrity → alert owner
6 quarantine bad records visibly — never silently drop, never hand-fix
```
🔴 "Data team will clean later" · modelling unprofiled data · "your data is garbage" (show counts kindly instead).

### Ontology-ish modelling
| Element | Means | Example (logistics) |
|---|---|---|
| Object | Business noun, stable identity | Shipment, Order, Depot |
| Properties | Key facts | Status, ETA source, carrier |
| Links | Relationships | Shipment → Order, Depot, Exceptions |
| Actions | Permitted verbs + who | Reassign depot (dispatcher only, audited) |
| Access | Role rules per object/action | Agent sees own region |
| Lineage | Back to source rows | Every field traceable |

🟢 Scope to ONE workflow. 🔴 Enterprise-wide model before delivering anything · vendor vocabulary as your own thinking.
🔵 *"Objects, links, permitted actions over raw tables — that is what users and models reason over."*

### Client pipelines vs own SaaS
| | Own SaaS | Client env |
|---|---|---|
| Control | Full | Guest: access + change windows |
| Credentials | Yours | Their vault, least-privilege service acct |
| Failure | You see logs | Alerts to named owner, runbook |
| Re-run | Convenience | Must be idempotent, checkpointed |
🔴 Personal/shared-admin credentials · their data on your cloud "temporarily".

---

## 🏭 Productionising checklist

> 🇧🇩 সহজ বাংলায়: Demo চলা ≠ production। এই তালিকাই pilot বাঁচায় বা মারে।

- [ ] SSO + roles tested with real accounts
- [ ] Deployment boundary settled: residency, VPC/private, what may leave
- [ ] LLM data path explicit: text to model provider? terms? retention?
- [ ] Secrets in their vault, least privilege, no shared logins
- [ ] Logging + monitoring + alerts to named owner
- [ ] Backup + recovery + rollback tested
- [ ] Cost controls + per-case cost visibility
- [ ] Performance under real load
- [ ] Docs + runbook (re-run, rollback, who to call)
- [ ] Training inside workflow, champions named
- [ ] Support ownership: FDE vs customer IT vs vendor support
- [ ] Go-live criteria agreed BEFORE date announced
- [ ] Old path retirement date agreed

### Deployment boundary ladder
```
vendor SaaS → SaaS + private networking/customer keys → inside customer VPC → on-prem
more customer control  ⇒  less vendor operational ease, slower updates/support
settle in WEEK 1: data lives where · processed where · logs seen by whom · updates how
```
🔴 "Encrypted, so residency doesn't matter" · "we deploy anywhere" unverified · launch date before security reviewer named.

### Security review package (submit complete, once)
| Artefact | Content |
|---|---|
| Data-flow diagram | Sources → processing → storage → outputs → deletion |
| Data inventory | Field-by-field purpose (no "just in case" access) |
| Access model | SSO, roles, least privilege, audit log |
| Retention/deletion | How long, how deleted, who verifies |
| Subprocessors | Model providers, terms, data use |
| Incident path | Contact, notification, responsibilities |

🔵 *"Reviewers approve what they understand; vagueness reads as risk."*
### Change management
Phased rollout (1 team → visible win → champion trains next) · office hours · usage measured weekly · 🔴 big-bang launch · 1-hour slide webinar as "training" · "users resist change" as blame.

---

## 🤖 AI deployment + evals

> 🇧🇩 সহজ বাংলায়: তাদের আসল case দিয়ে পরীক্ষা, ভুলের খরচ অনুযায়ী বেড়া, launch-এর আগে মাপ ঠিক করা।

### Eval set construction
| Step | Do |
|---|---|
| Collect | Common + hard + known-failure + should-refuse/escalate cases |
| Label | Expected behaviour with THEIR domain experts |
| Score | Field accuracy / rubric / citation correctness / tool-call correctness |
| Baseline | Current human process on same set = the bar |
| Gate | Every prompt/model/config change re-scored |
| Report | Averages PLUS worst failures, openly |
| Ongoing | Sample production outputs, human scoring |

🔴 Demo-chosen examples · model grading itself with no human anchor · any accuracy number unmeasured on their data.

### Guardrail tiers by cost of error
| Tier | Example | Control |
|---|---|---|
| Low | Draft reply, summary | Free flow + logging + sampled review |
| Medium | Customer-facing send, routing | Human approves, backend validates |
| High | Refund, commitment, date promise | Human approves + policy checks in code |
| Never | Permissions, account changes | Model does not hold the tool at all |

```
model PROPOSES → schema + business rules VALIDATE (server-side) → human APPROVES if tier demands
prompt = advice to probabilistic system · authorization lives in CODE
review UI must be faster than manual work, or reviewers rubber-stamp/bypass
shrink review only as eval evidence grows, explicitly with client
```

### Success metrics (agree pre-launch)
| Type | Example shape |
|---|---|
| Outcome | Median handling time, pilot scope, vs baseline period |
| Adoption | Active users, share of work through tool |
| Quality | Eval score, override/edit rate |
| Cost | Measured cost per assisted case, arithmetic shown |
| Guardrail | Complaints, escalations, policy violations |
🔴 Vanity: total prompts, registered users, demo applause · metric you cannot measure/influence · savings from unvalidated assumptions.
🔵 *"Baseline before launch, failures next to averages, model quality separated from adoption."*

---

## 👥 Stakeholders — three languages

> 🇧🇩 সহজ বাংলায়: এক সত্য, তিন ভাষা: sponsor, user, IT।

| Who | Needs | Give | Never |
|---|---|---|---|
| Exec sponsor | Outcome, risk, decision | Brief update: metric, 1 user story, top risk, 1 ask | Feature demo w/o outcome; late bad news |
| Daily user | Easier work, respect | Workflow fit, fast friction fixes, real training | Promising uncommitted features |
| IT/security | Risk controlled, no surprises | Complete info, least privilege, predictable change | End-runs via sponsor; "IT is blocking" |
| Support lead | Team survives rollout | Champions, office hours, phased plan | Big-bang launch |

**Saying no:** price request vs frame → sponsor chooses trade-off → written change. Defect = fix now · small friction = batch weekly · new scope = sponsor decision.
🔵 *"I rarely say flat no; I price it and let the sponsor choose, in writing."*
🔴 Heroic all-nighter as scope strategy · "sure, easy" before checking data/access/limits.

## ✈️ Travel, remote, visa reality

> 🇧🇩 সহজ বাংলায়: স্বপ্ন না, হিসাব। Eligibility আগে, আবেদন পরে।

| Question | Honest shape |
|---|---|
| Travel | Varies: periodic on-sites ↔ embedded most of week; read posting literally, ask recruiter practice |
| Remote | Exists, usually regional/time-zone bounded + on-site kickoff/go-live weeks |
| "Remote" title | Almost always remote WITHIN named country/region |
| Visa/sponsorship | Sometimes, never assume; ask plainly in first call |
| Clearance | Some customers (gov/defence-adjacent) require citizenship/clearance |
| Dhaka base | Filter by eligibility first; adjacent remote doors meanwhile; never misrepresent |

🔵 *"Eligibility is a gate, not a detail — I check it first and ask plainly."*
🔴 "Travel/visa no problem" if untrue · arguing "presence doesn't matter" with a presence business model.

---

## 🎤 Interview loop

> 🇧🇩 সহজ বাংলায়: Coding-এর বাইরেও case, product sense, communication — চাকরিটাই চওড়া।

| Stage | Tests | Prepare |
|---|---|---|
| Recruiter | Eligibility, travel, why-FDE | Crisp motivation, honest constraints |
| Coding | Clean correct code, communicated; may be messy-data practical | Clarify edges, narrate, test ugly cases |
| System design | Constraint-first design | Workflow→data truth→boundary→smallest arch→failure→rollout |
| Customer case | Discovery, framing, judgement | Part 12 spine, aloud, timed |
| Product sense | Patterns that generalise | Workaround log → missing primitive, counts+cost |
| Behavioural | Ambiguity, conflict, failure | STAR bank, honest endings |
| Presentation/take-home | Written clarity | 1-page frame + working slice > slide volume |

**Coding FDE-style:** clarifying questions = the skill sampled. 🔴 Silent optimisation · "AI/library would do it" instead of solving.
**Design FDE-style:** permissions/residency/integration before scale theatre. Many enterprise deployments = modest throughput, brutal access complexity.
**Case scoring:** discovery quality · framing · prioritisation · risk · communication · next steps. 🔴 Jumping to architecture · "it depends" then stopping.
🔵 *"In a case I earn the right to propose by discovering first."*

## 🧪 Sample case spine

> 🇧🇩 সহজ বাংলায়: কাল্পনিক logistics support case; ধরনটা শেখো, সংখ্যা বানাবে না।

```
prompt: "COO wants AI to fix support" (hypothetical)
0-5min  clarify: who signed/uses/can say no · painful metric · systems · never-do list
week1   shadow agents · read tickets · categorise type/frequency/time/escalation (their counts)
        interview COO + lead + agents + IT + complaints owner · data inventory
frame   user=agents, status tickets · slice=draft reply + live shipment lookup, agent sends
        metric=handling time vs baseline + override rate · non-goals=auto-reply, phone, refunds
wk2-3   eval set from history, expert-labelled · prototype grounded in tool lookup
        parallel: security package, SSO/roles, logging · daily friction log
week4   report metric + eval + worst failures + cost/case (measured) → expand / fix / stop
        product feedback: hand-built pattern → missing primitive
```

| Hostile push | Calm answer shape |
|---|---|
| Auto-send in 2 weeks | Risk priced; agent-approved slice in 2 wks; autonomy in steps; written risk acceptance if insisted |
| Agents refuse | Workflow/trust diagnosis; shadow again; fix top friction; honest report if genuinely worse |
| Data can't leave | Design in-boundary; verify product support before promising dates |
| Eval mediocre | No customer launch; internal + human approval; fix retrieval/data/scope |
| Fine-tune instead? | Style ≠ live data/permissions; grounding + workflow first |

---

## ✅ Riaz fit + gaps (honest)

> 🇧🇩 সহজ বাংলায়: যা আছে তাই বলবে, যা নেই নিজে আগে বলবে। বানানো metric না।

| Evidence (defensible) | FDE muscle it proves |
|---|---|
| Direct client work, independent senior engineer | Stakeholders, ambiguity, accountability |
| Business systems / ERP-style work | Objects, roles, permissions, correctness |
| AI voice receptionist (Riley), real-time | Grounding, guardrails, failure behaviour, real callers |
| End-to-end delivery (FE/BE/DB/deploy) | Breadth when no team to hand off to |
| Independent working | Self-direction, written communication |

| Gap | Say it plainly | Closing plan |
|---|---|---|
| No FDE title / enterprise embedding | FDE-shaped work, not vendor-inside-enterprise | Case-style retrospectives, deployment study |
| Enterprise security/procurement | Concepts known, review board not run | Learn artefacts: data-flow, SSO/SAML, audit |
| Hyperscale data/platform | Real systems, not hyperscale; state actual scale | Pipelines, quality, warehouse modelling depth |
| Location/authorisation (Dhaka) | Check eligibility first, ask plainly | Eligible/regional targets + adjacent remote roles |
| Sustained on-site embedding | State real travel capacity | No promises beyond sustainable |

**Story shape:** situation → ambiguity → clarified → built → how you knew it worked → do differently. Prepare 3: client ambiguity · AI grounding/failure · production pressure.
🔵 *"Ambiguity, stakeholders, and production ownership are my normal, not a stretch."*
🔴 Oversold scale/impact · unlaunched claimed launched · metrics from memory · "weakness: work too hard".

### Who hires + pay (verify, never invent)
```
types: data/AI platforms (integration/ontology weight) · AI model companies (use-case/evals weight)
       · startups with complex products (breadth/speed, thinner support)
names discussed as role-pattern examples: Palantir (best-known origin), OpenAI, Anthropic, Scale,
       Databricks + startup tail — NOT a claim about current openings; verify careers page each time
pay: often premium vs same-level SWE (travel + customer pressure + rare mix); structure/bands vary
       by company+city+level — NO generic number quoted here; research posting band per target
```
🔴 Social-media salary screenshots · "heard you're hiring/paying X" · famous-name application with no eligible role.

## ⚠️ Career traps

> 🇧🇩 সহজ বাংলায়: ফাঁদ চিনলে এড়ানো যায়।

| Trap | Smell | Fix |
|---|---|---|
| Support drift | Ticket queue, 1-off reports, permanent on-call | Boundaries + handover at start; time-split data |
| Scope creep | No outcome, no exit, endless additions | Frame + metric + review date + handover plan |
| No product loop | Patterns never generalise, skills narrow | Field notes, pattern memo, upstream contribution |
| Travel burnout | Always-on, heroic hours, blurred home | Honest capacity pre-offer, recovery protected |

🔵 *"Indispensable to one customer feels like security; it is a cage."*
Length ≠ trap; stagnation is. Short go-live pushes normal; permanent intensity = management problem to raise with data.

---

## ⚡ Drills — cover answers, say aloud

> 🇧🇩 সহজ বাংলায়: মুখে বলো, ধরন মেলাও।

1. What is an FDE? (60s) → embedded, outcome owner, product feedback.
2. FDE vs solutions? → accountability axis.
3. "We want a chatbot." → discovery questions, no proposal yet.
4. Prototype fast? → thin slice, real data, shortcuts open, user watched.
5. Messy data? → profile, truth, pipeline, quarantine.
6. IT blocks access? → complete package, least privilege, sponsor escalation, no end-run.
7. AI accuracy? → their-case evals, gated, failures shown, no invented %.
8. Auto-send in 2 weeks? → priced risk, approved-draft slice, written acceptance.
9. Users refuse? → shadow, friction/trust, champion, honest report.
10. Why you / why FDE? → evidence + gaps + eligibility, plainly.
11. Bank document Q&A design? → permissions, citations/refusal, residency, evals first.
12. Scope growing? → price vs frame, sponsor chooses, written.

## 🚫 Do-not-say

> 🇧🇩 সহজ বাংলায়: এই লাইনগুলো বললে কাজটা বোঝোনি মনে হবে; বদলে পাশের কলামের লাইন বলো।

| Never | Instead |
|---|---|
| "Support/pre-sales, fancy title" | Accountability definition |
| "Just want to code" | Customer evidence, or apply SWE |
| "Give requirements, I'll build exactly that" | Discovery + frame |
| "Just a prototype" (depended on) | Productionisation checklist |
| "Security review is paperwork" | Complete review package |
| "Model is smart enough" | Risk tiers + backend validation |
| Unmeasured accuracy/savings % | "I would measure by…" |
| "Other customers accepted this" | Their risk, your evidence |
| "Travel/visa no problem" (untrue) | True capacity + plain question |
| "Heard you're hiring/paying X" | Verify careers page; ask recruiter |
| "Users resist / IT blocks" | Friction diagnosis; open decision + owner |
| "Whatever customer asks" | Priced trade-offs, sponsor chooses |

## ✅ Exit checklist

> 🇧🇩 সহজ বাংলায়: না দেখে বলতে পারলে ঘর শেষ।

- [ ] Definition + role table by accountability, 60 seconds
- [ ] Why AI companies hire FDE; FDE week; trust rules
- [ ] 8 discovery questions in order; worth-solving test
- [ ] One-page frame contents; conflict decision rule
- [ ] Prototype rules; build/configure/glue order
- [ ] Messy-data playbook; ontology-ish in plain words
- [ ] Production checklist; VPC boundary week-1 questions
- [ ] Security package; change management; phased rollout
- [ ] Client evals; guardrail tiers; success metric set
- [ ] Three stakeholder languages; priced-no technique
- [ ] Travel/remote/visa reality for your own situation
- [ ] Loop stages; coding + design, FDE style; case scoring
- [ ] Sample case spine in 5 minutes + hostile follow-ups
- [ ] Fit evidence, gaps + plans, why-FDE motivation
- [ ] Company types + pay reality, zero invented numbers/openings
- [ ] Four traps + fixes

> 🇧🇩 **শেষ কথা:** আগে discovery, তারপর frame, তারপর ছোট slice, তারপর production, শেষে metric — আর প্রতিটা ধাপে সৎ হিসাব। এটাই FDE।

## 🧱 Q-by-Q wall: 43 questions, one row each

> 🇧🇩 সহজ বাংলায়: Topic ফাইলের প্রতিটা প্রশ্নের সিদ্ধান্তের নিয়ম এক সারিতে। সারি ধরে মুখে বলো, আটকালে ওই অংশের table আবার দেখো।

| প্রশ্ন | সিদ্ধান্তের নিয়ম | 🔴 ফাঁদ |
|---|---|---|
| What is an FDE? | Embedded engineer, outcome-এর দায়, product-এ feedback ফেরত | "Support-এর fancy নাম" |
| FDE vs SWE/SE/sales/consultant | দায় কার আর code কোথায় চলে, এই দুই অক্ষে ভাগ করো | সবাইকে customer-facing বলা |
| Why AI companies hire FDEs | Model ভাড়া সহজ; integration, private data, eval, adoption প্রতি customer-এ আলাদা কাজ | "AI কঠিন তাই" অস্পষ্ট উত্তর |
| FDE week | Access আগে schedule, build block রক্ষা, প্রতিদিন লিখিত update | নীরবতা; সপ্তাহ শেষে surprise |
| Earn trust as outsider | ছোট প্রতিশ্রুতি রাখো, সীমা আগেই বলো, তাদের system-কে সম্মান | Legacy নিয়ে ঠাট্টা |
| First discovery questions | শেষ ব্যর্থতার গল্প, কে/কতবার/খরচ, workaround, মালিক, metric, never-do | Feature-এর তালিকা চাওয়া |
| Shadow users | অনুমতি, পুরো cycle দেখো, handoff/wait/copy-paste নোট, সেদিনই playback | অনুমতি ছাড়া screenshot/record |
| Worth solving? | Frequency গুণ pain cost গুণ বদলের ইচ্ছা গুণ named owner | সবচেয়ে জোরে বলা মানুষের সমস্যা |
| Frame ambiguous problem | এক পাতা: user, pain, metric, data, non-goals, owner, first slice | Build শুরু করে frame খোঁজা |
| Conflicting success definitions | Metric পাশাপাশি, primary + guardrail, আসল সংঘাতে sponsor-এর লিখিত সিদ্ধান্ত | দুই পক্ষকে আলাদা আলাদা হ্যাঁ |
| Prototype in days | Thinnest slice, আসল data, shortcut তালিকা লিখিত, আসল user দেখো | ভুয়া output দিয়ে demo |
| Build vs configure vs glue | ক্রম: product feature, config, glue, শেষে custom build | প্রথম দিনেই custom সবকিছু |
| Feedback loop | জিজ্ঞেস মঙ্গলবার, ঠিক বৃহস্পতিবার; আচরণ মাপো, প্রশংসা নয় | Demo-র হাততালিকে adoption ভাবা |
| Messy client data | Inventory, profile, source of truth লিখিত, pipeline-এ নিয়ম, quarantine | হাতে ঠিক করা, নীরবে ফেলে দেওয়া |
| Ontology-ish modelling | Objects, links, permitted actions; এক workflow-এ সীমাবদ্ধ | পুরো enterprise model আগে |
| Client pipelines | Guest হিসেবে: তাদের vault, least privilege, idempotent rerun, alert মালিকের কাছে | নিজের cloud-এ তাদের data "সাময়িক" |
| Productionising | SSO/roles, boundary, logs/alerts, backup, training, support owner, rollback | Demo চললেই production ভাবা |
| VPC/private deployment | Data কোথায় থাকে, কোথায় process হয়, log কে দেখে: সপ্তাহ ১-এই ঠিক | "Encrypted, তাই residency ব্যাপার না" |
| Security review fast | সম্পূর্ণ package একবারে: data flow, inventory, access, retention, subprocessor | অর্ধেক কাগজ বারবার পাঠানো |
| Change management | Phased rollout, champion, office hours, সাপ্তাহিক usage মাপ | Big-bang launch, slide webinar |
| Evaluate AI with client | তাদের case-এ eval set, expert label, baseline মানব প্রক্রিয়া, gate প্রতিটা বদলে | Demo-বাছাই উদাহরণ, বানানো শতাংশ |
| Guardrails/human review | ভুলের খরচ অনুযায়ী tier; model প্রস্তাব, backend যাচাই, মানুষ অনুমোদন | Prompt-কেই authorization ভাবা |
| Success metrics | Launch-এর আগে baseline, outcome + adoption + quality + cost + guardrail | Vanity: মোট prompt সংখ্যা |
| Executive sponsor | Outcome, ঝুঁকি, একটা সিদ্ধান্তের অনুরোধ; খারাপ খবর আগেভাগে | Feature demo, দেরিতে খারাপ খবর |
| Daily users + IT | User-এর workflow fit; IT-র জন্য no surprise, least privilege | Sponsor দিয়ে IT-কে পাশ কাটানো |
| Saying no | দাম বলো frame-এর বিপরীতে, sponsor বাছুক, লিখিত change | বন্ধুসুলভ হ্যাঁ যা পরে মারে |
| Travel/on-site | Posting আক্ষরিক পড়ো, recruiter-কে আসল practice জিজ্ঞেস করো | না জেনে "travel সমস্যা না" |
| Visa/authorisation | Eligibility gate সবার আগে; প্রথম call-এই স্পষ্ট জিজ্ঞেস | লুকানো বা ধরে নেওয়া |
| Remote FDE | সাধারণত regional/timezone-বাঁধা, kickoff আর go-live-এ on-site | "Remote" মানেই যেকোনো দেশ ভাবা |
| Interview loop | Recruiter, coding, design, case, product sense, behavioural: চওড়া পরীক্ষা | শুধু coding তৈরি করা |
| Coding round difference | Clarifying প্রশ্নই নমুনা দক্ষতা; messy data practical হতে পারে | নীরবে optimize করা |
| System design FDE style | Constraints আগে: permission, residency, integration; scale পরে | প্রথম মিনিটে Kafka/sharding |
| Customer case scoring | Discovery, framing, prioritisation, ঝুঁকি, যোগাযোগ, পরের ধাপ | সরাসরি architecture-এ লাফ |
| Product sense loop | Workaround log থেকে missing primitive, সংখ্যা আর খরচসহ | এক customer-এর চাওয়া মানেই roadmap |
| Honest fit story | প্রমাণ: client কাজ, ERP-ধাঁচের system, real-time voice, end-to-end delivery | বানানো metric, launched দাবি |
| Gaps + closing | নিজে আগে বলো: FDE title নেই, enterprise review board চালাওনি, hyperscale নয় | "দুর্বলতা: বেশি পরিশ্রম করি" |
| Why FDE not pure SWE | Ambiguity, stakeholder, production দায়: এগুলোই স্বাভাবিক কাজ | "শুধু code লিখতে চাই" |
| Who hires | Data/AI platform, model company, জটিল product-এর startup; careers page যাচাই | গুজবের opening ধরে আবেদন |
| Pay reality | প্রায়ই SWE-এর চেয়ে premium, কিন্তু band company/city/level অনুযায়ী; সংখ্যা বানাবে না | Social media screenshot |
| Trap: support drift | Ticket queue আর 1-off report-এ আটকে যাওয়া; boundary আর handover শুরুতে | অপরিহার্য হওয়াকে নিরাপত্তা ভাবা |
| Trap: scope creep | Outcome, review date, exit ছাড়া endless যোগ | Frame ছাড়া হ্যাঁ বলতে থাকা |
| Trap: no product loop | Pattern generalize না হলে দক্ষতা সরু হয়; field note, pattern memo | এক customer-এর ভেতরে হারিয়ে যাওয়া |
| Trap: travel burnout | সৎ capacity offer-এর আগে; recovery রক্ষা; heroics নয় | সবসময় on থাকা |

> 🇧🇩 সহজ বাংলায় মনে রাখো: প্রতিটা সারির একই মেরুদণ্ড: আগে discovery, তারপর frame, তারপর ছোট slice, তারপর production, শেষে metric।

## 📅 Engagement calendar: week by week, deliverable by deliverable

> 🇧🇩 সহজ বাংলায়: কোন সপ্তাহে কী হাতে দেবে, সেটা আগেই জানা থাকলে scope creep ধরা পড়ে। তারিখ নয়, deliverable-ই প্রতিশ্রুতি।

| সময় | Deliverable | কার অনুমোদন | থামার শর্ত |
|---|---|---|---|
| দিন 1–2 | Access তালিকা, shadow schedule, data inventory শুরু | Sponsor + IT | Access-এর মালিক কেউ নেই |
| সপ্তাহ 1 শেষ | এক পাতার frame, baseline মাপের পরিকল্পনা | Sponsor + user lead + IT | Metric নিয়ে মতভেদ অমীমাংসিত |
| সপ্তাহ 2 | Eval set v1 (তাদের case, expert label), slice prototype | User lead | Eval-এ baseline-এর নিচে, কারণ অজানা |
| সপ্তাহ 3 | Prototype আসল user-এর হাতে, friction log, security package জমা | IT/security | Data boundary অমীমাংসিত |
| সপ্তাহ 4 | Metric রিপোর্ট: outcome, adoption, worst failure, cost/case | Sponsor | প্রমাণ দুর্বল হলে reframe/stop লিখিত |
| Productionise | SSO/roles, alerts, runbook, training, support owner, rollback test | IT + support lead | Go-live criteria আগে ঠিক হয়নি |
| Handover | Champion প্রশিক্ষিত, পুরনো পথ বন্ধের তারিখ, product feedback memo | Sponsor | মালিক ছাড়া system রেখে যাওয়া |

## 🧮 Eval আর cost-এর হিসাব: উদাহরণ, সংখ্যা বানানো নয়

> 🇧🇩 সহজ বাংলায়: নিচের সংখ্যাগুলো কাল্পনিক উদাহরণ, হিসাবের ধরন শেখার জন্য। Interview-তে নিজের মাপা সংখ্যা ছাড়া কোনো শতাংশ বলবে না; ধরনটা বলবে।

| হিসাব | ধরন | উদাহরণ (কাল্পনিক) |
|---|---|---|
| Eval pass rate | সঠিক case ÷ মোট case, category অনুযায়ী ভাগ | 200 case-এ 172 সঠিক = 86%, কিন্তু refund category-তে 60% হলে সেটাই headline |
| Baseline তুলনা | একই set-এ মানব প্রক্রিয়ার ফল | মানুষ 92%, model+review 94% হলে দাবি সীমিত আর সৎ |
| Override rate | Reviewer বদলেছে ÷ মোট draft | 30% override মানে draft কাজে লাগছে কিনা প্রশ্ন ওঠে |
| Cost per case | (Model + infra + review মিনিটের খরচ) ÷ case | Review সময়ই প্রায়ই সবচেয়ে বড় খরচ, token নয় |
| Adoption | সক্রিয় user ÷ যোগ্য user, সাপ্তাহিক | Registered সংখ্যা vanity; সাপ্তাহিক ব্যবহারই সত্য |
| Handling time | Median, গড় নয়; pilot scope-এ, baseline সময়ের সঙ্গে | গড় একটা লম্বা case-এ বিকৃত হয় |

🔵 *"I report averages next to worst failures, and cost per case with the review time included."*
🔴 একটা শতাংশ বলে category ভাগ লুকানো।

## 🗣️ Stakeholder scripts: তিন ভাষায় একই সত্য

> 🇧🇩 সহজ বাংলায়: একই খবর তিনজনকে তিনভাবে: sponsor-কে ফল আর ঝুঁকি, user-কে কাজের সুবিধা, IT-কে নিয়ন্ত্রণ। সত্য একটাই, জোর আলাদা।

| পরিস্থিতি | Sponsor-কে | User-কে | IT/security-কে |
|---|---|---|---|
| দেরি হচ্ছে | "Metric ঝুঁকিতে, কারণ access; সিদ্ধান্ত লাগবে বৃহস্পতিবার।" | "তোমাদের কাজ আটকাবে না, পুরনো পথ চলছে।" | "নতুন access চাই না, বিদ্যমান scope-এই থাকছি।" |
| Eval দুর্বল | "Launch পেছাচ্ছি, প্রমাণ তৈরি নয়; নতুন তারিখ এই।" | "তোমাদের উপর পরীক্ষা চালাব না।" | "Production data-তে যাচ্ছি না এখনো।" |
| Scope বাড়ছে | "এটা যোগ করলে frame-এর এই অংশ পেছাবে; বেছে নিন।" | "তোমাদের চাওয়াটা তালিকায়, sponsor-এর সিদ্ধান্তের অপেক্ষা।" | "নতুন data source লাগবে, review আবার লাগতে পারে।" |
| Go-live | "Criteria পূরণ, metric এই, ঝুঁকি এই।" | "Champion পাশে থাকবে, office hour এই সময়ে।" | "Rollback পরীক্ষিত, alert এই মালিকের কাছে।" |

## 🚫 Do-not-say: বাংলায় কারণসহ

> 🇧🇩 সহজ বাংলায়: এই লাইনগুলো বললে interviewer বুঝে যান কাজটা বোঝোনি। বদলে কী বলবে, সেটা পাশের table-এ আগেই আছে; এখানে কারণটা মনে রাখো।

| বলবে না | কেন মারে |
|---|---|
| "Requirements দিন, ঠিক সেটাই বানাব" | Discovery-ই কাজের অর্ধেক; requirements প্রায়ই ভুল সমস্যার |
| "Security review তো কাগজপত্র" | Customer-এর ঝুঁকি; অবজ্ঞা মানেই অবিশ্বাস |
| "Model যথেষ্ট smart" | Authorization code-এ থাকে, prompt-এ নয় |
| "অন্য customer মেনে নিয়েছে" | তাদের ঝুঁকি তাদের; গোপনীয়তাও ভাঙে |
| "যা চাইবেন তাই হবে" | দাম না বলা হ্যাঁ scope creep-এর বীজ |
| "Users বদল চায় না" | Friction-এর diagnosis না করে দোষ দেওয়া |

## 🔢 Numbers box: FDE মুখস্থ সংখ্যা

> 🇧🇩 সহজ বাংলায়: সংখ্যাগুলো ধরন হিসেবে মনে রাখো, প্রতিশ্রুতি হিসেবে নয়।

```text
Discovery প্রশ্ন 8টা · frame 1 পাতা · slice 1 user, 1 workflow
Eval set: common + hard + failure + refuse/escalate, expert-labelled
Guardrail tier 4টা: low / medium / high / never (model tool-ই পায় না)
Stakeholder ভাষা 3টা: sponsor / user / IT · trap 4টা
Review date ছাড়া engagement নয় · baseline ছাড়া metric নয়
```

## ⚡ Extra drills: hostile follow-up, শান্ত জবাব

> 🇧🇩 সহজ বাংলায়: চাপের প্রশ্নে গতি নয়, কাঠামো। প্রতিটা জবাবে ঝুঁকির দাম, ছোট নিরাপদ slice, আর লিখিত সিদ্ধান্ত।

| চাপ | জবাবের কাঠামো |
|---|---|
| "দুই সপ্তাহে auto-send চাই" | ঝুঁকির দাম বলো, agent-approved slice দুই সপ্তাহে, autonomy ধাপে ধাপে, জোর করলে লিখিত risk acceptance |
| "আমাদের data বাইরে যাবে না" | Boundary-র ভেতরে design, product support যাচাই করে তারপর তারিখ |
| "Eval মাঝারি, তবু launch করো" | Customer launch নয়; internal + human approval; retrieval/data/scope ঠিক করো |
| "Fine-tune করলেই হবে" | Style বনাম live data/permission আলাদা; grounding আর workflow আগে |
| "Agent-রা ব্যবহার করছে না" | আবার shadow, সেরা friction ঠিক করো, champion; সত্যিই খারাপ হলে সৎ রিপোর্ট |
| "IT access দিচ্ছে না" | সম্পূর্ণ package, least privilege, sponsor escalation; পাশ কাটানো নয় |

## 🏗️ Deployment shapes: কোথায় code চলবে, সিদ্ধান্তের ছক

> 🇧🇩 সহজ বাংলায়: Deployment-এর জায়গা ঠিক করা technical পছন্দের আগে ঝুঁকির সিদ্ধান্ত। Data কোথায় থাকে, কে দেখে, update কীভাবে আসে: এই তিন প্রশ্নের উত্তরই shape ঠিক করে।

| Shape | Data থাকে | Update আসে | কখন | 🔴 ঝুঁকি |
|---|---|---|---|---|
| Vendor SaaS | Vendor cloud | Vendor-এর ছন্দে | Data সংবেদনশীল নয়, গতি আগে | Residency শর্ত পরে জানা |
| SaaS + private networking/customer keys | Vendor, কিন্তু চাবি customer-এর | Vendor-এর ছন্দে, চাবি ঘোরানো customer-এর হাতে | মাঝারি সংবেদনশীলতা | চাবি হারালে data অচল, দায় কার লিখিত |
| Customer VPC-র ভেতরে | Customer-এর boundary | পরিকল্পিত window-তে | Regulated data, residency শর্ত | Support ধীর, log দেখা সীমিত |
| On-prem | Customer-এর ভবনে | হাতে, ধীরে | সবচেয়ে কঠিন শর্ত | Version পেছিয়ে পড়া, patch দেরি |

1. সপ্তাহ ১-এ জিজ্ঞেস করো: data কোথায় থাকবে, কোথায় process হবে, log কে দেখবে, update কীভাবে আসবে।
2. Model provider-এর কাছে কী text যাবে, retention শর্ত কী: লিখিত ছাড়া প্রতিশ্রুতি নয়।
3. Shape বদলালে তারিখ বদলায়; sponsor-কে দামসহ বলো, নীরবে মেনে নিও না।

## 🧪 Data quality checks: pipeline-এ লেখা নিয়ম

> 🇧🇩 সহজ বাংলায়: Data খারাপ হলে চিৎকার নয়, check। প্রতিটা check-এর মালিক আছে, alert যায় তার কাছে, খারাপ record quarantine-এ দৃশ্যমান থাকে।

| Check | ধরন | ব্যর্থ হলে |
|---|---|---|
| Freshness | শেষ সফল load কত পুরনো | Alert মালিককে, dashboard-এ পুরনো চিহ্ন |
| Completeness | প্রত্যাশিত row সংখ্যার সঙ্গে তুলনা | Load থামাও বা চিহ্ন দাও, নীরবে এগিও না |
| Key uniqueness | Primary key duplicate আছে কিনা | Duplicate quarantine, source-এ রিপোর্ট |
| Referential integrity | Foreign key-র লক্ষ্য আছে কিনা | Orphan তালিকা, merge-এর আগে সিদ্ধান্ত |
| Range/format | তারিখ, টাকার অঙ্ক, status-এর মান বৈধ তালিকায় | অবৈধ মান আলাদা, নিয়ম source-এর সঙ্গে ঠিক |
| Distribution shift | আজকের বণ্টন গত সপ্তাহের থেকে হঠাৎ আলাদা | মানুষ দেখুক; upstream বদল হতে পারে |

🔵 *"Bad records are quarantined visibly with counts, never silently dropped and never hand-fixed."*

## 📝 Product feedback memo: field থেকে product-এ

> 🇧🇩 সহজ বাংলায়: এক customer-এর চাওয়া roadmap নয়; বারবার দেখা pattern, সংখ্যা আর খরচসহ, সেটাই product-এর খাবার। Memo ছোট, প্রমাণসহ।

| অংশ | কী থাকবে |
|---|---|
| Pattern | Workaround-টা কী, এক বাক্যে |
| প্রমাণ | কয়টা customer, কতবার, সময়/খরচের হিসাব |
| আজকের workaround | Spreadsheet, হাতে করা ধাপ, নিজের বানানো glue |
| Missing primitive | Product-এ কোন ছোট ক্ষমতা থাকলে workaround মরে |
| ঝুঁকি | না বানালে কী হয়: churn, support চাপ, ভুল সিদ্ধান্ত |
| প্রস্তাব | সবচেয়ে ছোট product বদল, কাদের জন্য |

- Customer-এর গোপন তথ্য memo-তে নয়; pattern যাবে, তাদের data নয়।
- Memo পাঠিয়ে চুপ নয়; product দলের সিদ্ধান্ত জেনে customer-কে সৎ অবস্থা জানাও।

## 🎤 Case round-এর মিনিট ধরে ছক

> 🇧🇩 সহজ বাংলায়: Case round-এ সময়ই কাঠামো। প্রথম পাঁচ মিনিটে সমাধান নয়, প্রশ্ন। শেষ পাঁচ মিনিটে পরের ধাপ আর ঝুঁকি।

| মিনিট | কাজ |
|---|---|
| 0-5 | Clarify: কে সই করেছে, কে ব্যবহার করবে, কে না বলতে পারে, metric কী, never-do কী |
| 5-15 | Discovery প্রশ্ন: শেষ ব্যর্থতা, ঘনত্ব, খরচ, workaround, data কোথায় |
| 15-20 | Frame এক পাতায় মুখে: user, pain, metric, non-goals, first slice |
| 20-35 | Slice, data, eval, guardrail, deployment boundary |
| 35-40 | ঝুঁকি, stakeholder পরিকল্পনা, পরের ধাপ তারিখসহ |
| শেষে | প্রশ্ন: "আমার frame-এ কোন জায়গাটা সবচেয়ে দুর্বল মনে হলো?" |

🔴 প্রথম মিনিটে architecture, "it depends" বলে থেমে যাওয়া, সংখ্যা বানানো।
