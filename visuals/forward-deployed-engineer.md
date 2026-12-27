# 🧭 Forward Deployed Engineer — EXTREME DENSITY Visual

⬅ [README](../README.md) · [Master map](master-map.md) · [Deep-dive topic](../topics/forward-deployed-engineer.md) · [Audio script](../audio/scripts/forward-deployed-engineer.md) · [Glossary](../glossary-bangla.md)

> 🇧🇩 **এই পোস্টারটা কীভাবে পড়বা:** FDE মানে customer-এর মাঠে নেমে খেলা engineer। প্রথমে ONE GLANCE আর HERO MAP, তারপর table-গুলো। প্রতিটা অংশে মনে রাখো: আগে discovery, তারপর frame, তারপর ছোট slice, তারপর production, শেষে metric।
> সংখ্যা বানাবে না। Company-র বর্তমান পদ, location, eligibility তাদের নিজের careers page-এ যাচাই করবে।
> 🔵 লাইনগুলো জোরে বলো; বাংলায় মানে topic ফাইলে আছে।

**সূচি / Contents:** [👁️ ONE GLANCE](#one-glance-one-picture) · [🗺️ HERO MAP](#hero-map) · [⚖️ Role comparison](#role-comparison-one-table) · [🔍 Discovery](#discovery-questions) · [🧱 Frame](#one-page-frame) · [⚡ Prototype](#prototype-rules) · [🗄️ Data + ontology](#data--ontology) · [🏭 Production](#productionising-checklist) · [🤖 AI + evals](#ai-deployment--evals) · [👥 Stakeholders](#stakeholders-three-languages) · [✈️ Reality](#travel-remote-visa-reality) · [🎤 Interview loop](#interview-loop) · [🧪 Sample case](#sample-case-spine) · [✅ Fit + gaps](#riaz-fit--gaps-honest) · [⚠️ Traps](#career-traps) · [⚡ Drills](#drills-cover-answers-say-aloud) · [🚫 Do-not-say](#do-not-say) · [✅ Exit](#exit-checklist)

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
