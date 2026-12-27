# Behavioral & HR Interview — Complete Masterclass

> 👁️ **Look first, read second:** [visual cheat-sheet](../visuals/behavioral-hr.md) · 🏠 Memory palace room: **Tea Adda** · [master map](../visuals/master-map.md)

```mermaid
flowchart LR
    A["STAR film strip"] --> B["Senior signals"] --> C["Salary with dignity"] --> D["Say the interview line"]
```


> For: a 5+ years full-stack engineer targeting Senior roles in Dhaka + remote.
> This file expands `../behavioral-and-salary.md` into a full teach-from-zero guide.
> Simple, clear English. Jargon explained. Scripts you can actually say.
> **Honesty rules (non-negotiable):**
> - Current status framing: **independent / freelance senior engineer** building AI/LLM and
>   full-stack systems. Never claim to be a current employee where you are not.
> - Resort Mela: **built, not launched, not sold.** Say exactly that if it comes up.
>   "I built a multi-tenant SaaS end to end; commercial launch was paused for business
>   reasons outside engineering." Never invent users, revenue, or a payment gateway.
> - Every `____` = your real number/fact. If you don't have a number, say how you
>   measured or give an honest range. Invented metrics destroy trust.
> - Dignity rule: calm, factual, forward-looking. No begging, no employer-shaming,
>   no pity story, no mocking yourself. You are a senior professional choosing a fit.

---

## Part 0 — How behavioral interviews actually work

### What is being tested (behind every question)

Companies fear three hiring mistakes: (1) person can't do the work, (2) person is
hard to work with, (3) person will leave / cause problems. Technical rounds test (1).
Behavioral/HR rounds test (2) and (3), plus senior signals:

- **Ownership:** Do you drive work to done without being chased?
- **Judgment:** Do you make trade-offs visible, or hide problems?
- **Communication:** Can you explain clearly to PM/client/junior?
- **Growth:** Do you learn from failure, or repeat/blame?
- **Seniority:** Do you raise team quality (reviews, docs, mentoring, process)?

### The STAR method — taught properly

STAR = **Situation, Task, Action, Result.** Most candidates fail by spending 80% on
Situation. Senior distribution for a 2–3 minute answer:

| Part | Time | Content |
|---|---|---|
| Situation | ~20 seconds | Context in 2 sentences max. Company type, system, scale if real. |
| Task | ~15 seconds | Your specific responsibility. What was yours vs team's. |
| Action | ~90 seconds | **The core.** Your decisions, in order, with reasoning. "I chose X over Y because…" |
| Result | ~30 seconds | Outcome + number if real + what you learned / changed permanently. |

Rules:
- Say **"I"** for your actions, **"we"** for team outcomes. Interviewers probe: "What did *you* do?"
- One story per answer. Don't merge three projects into fog.
- End with reflection: "Since then I always…" — this is the senior marker.
- Prepare **6–8 stories**; each story can answer 3–4 different questions.
- Record yourself. If it runs over 3 minutes, cut Situation first.

### Build your story bank (fill with real events only)

| # | Story type | Your real event (fill) | Questions it can answer |
|---|---|---|---|
| 1 | Hard technical ownership | ____ | hardest bug, ambiguity, proud project, why senior |
| 2 | Production incident | ____ | failure, pressure, ownership |
| 3 | Conflict/disagreement | ____ | conflict, saying no, stakeholder mgmt |
| 4 | Failure/mistake you owned | ____ | failure, weakness, learning |
| 5 | Tight deadline / scope cut | ____ | deadline, prioritization, saying no |
| 6 | Mentoring / raising quality | ____ | mentoring, leadership, why senior |
| 7 | Ambiguity → decision | ____ | ambiguity, leadership, client work |
| 8 | Requirement change / difficult client | ____ | client handling, communication |

> If a story is weak/small, tell it honestly at its real size and extract the lesson.
> A small true story told with senior judgment beats a grand invented one.

### Answer length guide

- "Tell me about yourself": 60–90 seconds. Never 5 minutes.
- Behavioral story: 2–3 minutes, then stop and let them probe.
- HR factual (notice, salary process): 30–60 seconds, clear and calm.
- Silence after your answer is fine. Don't fill it by rambling into a trap.

---

## Part 1 — Core Q&A bank

### Q: Tell me about yourself. (60-second version)

- **What interviewer is really testing:** Can you summarize senior value clearly? Is your story coherent? Will you ramble or oversell?
- **Structure:** Present (who you are now) → Proof (2 concrete strengths/projects) → Direction (why this role fits next).
- **Example skeleton (60s):**
  > "I'm a senior full-stack engineer with 5+ years building web systems end to end —
  > TypeScript/Node.js, Laravel, React/Next.js, PostgreSQL, and more recently AI/LLM
  > systems, including a real-time AI voice receptionist. Currently I work independently
  > on freelance/product builds, which has meant owning everything: schema design, API,
  > frontend, deployment, and client communication. Two things I'm strongest at are
  > [____] and [____]. I'm now looking for a senior role where I can [own a product area /
  > work with a team long-term / ____], which is why this position interested me."
- **Trap:** Life story from childhood; listing every technology ever touched; claiming employment/launch status that isn't true; apologizing for freelance work.
- **Interview line:** "Independent work taught me ownership; now I want to apply that inside a team building something long-term."

### Q: Tell me about yourself. (90-second version — when they invite detail)

- **What interviewer is really testing:** Depth behind the summary; project credibility; communication structure.
- **Structure:** Present → Past proof #1 (project + your role + result) → Past proof #2 (different skill) → Working style → Why here.
- **Example skeleton (90s):**
  > "[60s opening]. On [project ____], I was responsible for ____; the hard part was ____,
  > and the result was ____. On [project ____], I built ____ end to end — including
  > multi-tenant data isolation / real-time voice latency work / ____ — which taught me
  > ____. My working style is: clarify the problem, make trade-offs visible, ship in
  > small verified steps, and document decisions. For my next step I want ____, and your
  > [product/team/stack] matches because ____."
- **Trap:** Metrics you can't defend under follow-up ("How exactly did you measure that?"). Only say numbers you can explain.
- **Interview line:** "Happy to go deep on either project — architecture, trade-offs, or what I'd do differently now."

### Q: What is the hardest bug you have solved?

- **What interviewer is really testing:** Debugging method under uncertainty, not luck. Senior = systematic, hypothesis-driven.
- **Structure:** Symptom → why it was hard (intermittent? prod-only? misleading logs?) → your method in order → root cause → fix + prevention.
- **Example skeleton:**
  > "The symptom was ____, only under ____ conditions. It was hard because ____.
  > I first confirmed scope with ____, checked what changed, then formed hypotheses:
  > ____, ____. I tested each with [logs/traces/reproduction script]. Root cause was
  > ____. Fix: ____. Prevention: regression test + ____ alert. It took ____; the lesson
  > was ____."
- **Trap:** "I Googled and found…" as whole method; bug solved by restart with no root cause; blaming a library without evidence.
- **Interview line:** "I debug by narrowing: confirm, isolate, hypothesize, test one variable at a time. Guessing in production is expensive."

### Q: Tell me about a conflict / disagreement at work.

- **What interviewer is really testing:** Will you be difficult? Can you disagree professionally and still deliver?
- **Structure:** Disagreement (facts, not personalities) → their constraint you learned → evidence/options you brought → decision → result + relationship after.
- **Example skeleton:**
  > "I disagreed with [PM/senior/client] about ____. Their concern was ____, which I
  > understood once I asked. I brought [data/prototype/options with trade-offs] showing
  > ____. We decided ____ because ____. Result: ____, and we kept working well because
  > the decision was documented. I learned ____."
- **Trap:** Villain story; "I was right, they were wrong"; conflict about salary/ego; saying you never have conflicts (unbelievable).
- **Interview line:** "I disagree on ideas with evidence, then commit fully once a decision is made — unless it's data-safety or security risk, where I escalate calmly."

### Q: Tell me about a failure / mistake you made.

- **What interviewer is really testing:** Honesty, ownership, learning system. This is a trust question disguised as a failure question.
- **Structure:** Own it in sentence one → impact honestly → mitigation → root cause → permanent change.
- **Example skeleton:**
  > "I caused ____ by ____. Impact was ____ for ____. I owned it immediately, mitigated
  > by ____, then fixed root cause ____. Permanently, I added [test/alert/checklist]
  > and changed my habit: now I always ____. The same failure hasn't recurred in ____."
- **Trap:** Fake failure ("I work too hard"); blaming tools/team; minimizing impact; no systemic fix.
- **Interview line:** "Mistakes are information. Hiding them is the real failure."

### Q: How do you handle ambiguity / unclear requirements?

- **What interviewer is really testing:** Senior independence. Juniors wait for perfect spec; seniors reduce uncertainty in steps.
- **Structure:** Clarify business goal → list assumptions explicitly → smallest prototype/spike for riskiest unknown → confirm with stakeholder → iterate with demos.
- **Example skeleton:**
  > "On ____, requirements were unclear about ____. I first clarified the business goal:
  > ____. I wrote my assumptions down and shared them, built a small prototype of the
  > riskiest part in ____ days, got feedback, then planned the rest. Result: ____ with
  > only ____ rework. My rule: make assumptions visible early, when changing them is cheap."
- **Trap:** "I just start coding"; or opposite — "I wait until everything is clear" (never ships).
- **Interview line:** "Ambiguity is normal. My job is to convert it into explicit assumptions and cheap experiments."

### Q: How do you mentor / help junior developers?

- **What interviewer is really testing:** Senior multiplier effect. Senior = team gets better because you're there.
- **Structure:** Concrete example → your method (review style, pairing, docs) → their growth result → your philosophy.
- **Example skeleton:**
  > "I mentored [junior/freelancer/teammate] on ____. Instead of giving answers, I asked
  > questions in code review, explained the *why*, and paired on the first ____.
  > I also wrote ____ doc/checklist so knowledge didn't live only in my head.
  > Result: they later owned ____ independently. I review for correctness, security,
  > and clarity — and I explain reasoning, not just 'change this'."
- **Trap:** "I fix their code myself" (creates dependency); harsh review style; no example at all.
- **Interview line:** "Good mentoring makes me less necessary over time, and that's the point."

### Q: How do you say no? / What if PM asks for something impossible?

- **What interviewer is really testing:** Professional boundaries + alternative-offering. Seniors don't say yes to everything, nor flat no.
- **Structure:** Understand need → show trade-off with data → offer options (cut scope / move date / phased) → let owner choose → document.
- **Example skeleton:**
  > "I rarely say flat no. I say: 'We can do ____ by [date] if we cut ____, or full scope
  > by ____. Which matters more?' When ____ was requested in ____ days, I showed the
  > breakdown and we chose ____. Result: ____, no surprise miss. A silent yes that fails
  > later helps nobody."
- **Trap:** Always-yes heroics + burnout + missed deadline; rude refusal; saying no to protect comfort without business reasoning.
- **Interview line:** "I protect the deadline by making trade-offs visible early, not by working silently longer."

### Q: Tell me about a tight deadline.

- **What interviewer is really testing:** Prioritization under pressure; quality floor; communication speed.
- **Structure:** Deadline + stakes → what you cut/protected → communication → result → prevention.
- **Example skeleton:**
  > "We had ____ days to ship ____ for ____. I split must-have vs nice-to-have with
  > [PM/client], protected [core flow/payment/data safety], deferred ____, and gave
  > daily updates. Shipped core on ____; remainder followed on ____. Quality floor —
  > tests on critical paths — was not cut. Afterwards I changed estimation to ranges
  > with assumptions."
- **Trap:** All-night hero story as normal method; cutting security/testing silently; missing deadline with no warning.
- **Interview line:** "Under deadline pressure I cut scope visibly, never quality invisibly."

### Q: Why are you leaving / why do you want to change?

- **What interviewer is really testing:** Red flags: conflict, performance issue, job-hopping, negativity. Also: will you stay?
- **Structure:** Honest current state (independent/freelance) → what you gained → what you want next that this role offers. Forward-looking only.
- **Example skeleton:**
  > "Currently I work independently on freelance and product builds. That gave me strong
  > end-to-end ownership, but I miss building one product long-term with a team, code
  > review, and shared ownership. I'm looking for a senior role where I can commit to a
  > roadmap and grow with the product. That's the move I'm making now — toward team
  > product work, not away from a problem."
- **Trap:** Employer/client shaming; money as only reason; vague "better opportunity" with no specifics; inventing a current employer.
- **Interview line:** "I'm choosing my next step deliberately: long-term product, team, and senior scope."

### Q: Why do you want to work with us / why this company?

- **What interviewer is really testing:** Did you research us? Will you stay and care? Generic answers = you'll leave for next offer.
- **Structure:** Specific product/market reason + specific technical reason + specific growth/fit reason. Research before every interview: product, customers, stack in job post, recent news, team size.
- **Example skeleton:**
  > "Three reasons. First, your product ____ serves ____, a domain where my experience
  > with ____ applies directly. Second, your stack/challenges — ____ — match where I'm
  > strong and want to go deeper. Third, the role scope: owning ____ as senior, not only
  > tickets. I've read ____ about your team/product, and [specific detail] stood out."
- **Trap:** "Your company is reputed / salary is good / it's near my home" as main reasons; copy-paste flattery; confusing them with another company.
- **Interview line:** "I applied selectively — this role matches my stack, domain interest, and senior scope."

### Q: Explain your employment gap / freelance period.

- **What interviewer is really testing:** Honesty, employability, what you did with time, risk. Calm factual answer removes the issue; defensive answer grows it.
- **Structure:** Timeline plainly → what you built/learned → clients/projects at honest scale → why now. No apology spiral, no invented employer, no pity framing.
- **Example skeleton:**
  > "After my last team role, I've worked independently: freelance projects and building
  > products end to end, including [AI voice system / multi-tenant SaaS built, launch
  > paused for business reasons]. That period strengthened my ownership — schema to
  > deployment to client handling. I'm now intentionally moving back to a team senior
  > role for long-term product work. I can walk through the code and architecture of
  > what I built."
- **Trap:** Hiding gap with fake employment; blaming market/employers at length; personal hardship detail; claiming unlaunched product as launched/sold.
- **Interview line:** "Judge the work: I can defend the architecture and code of what I built in that period."

### Q: Why should we hire you at senior level? / Why senior?

- **What interviewer is really testing:** Do you understand senior = ownership + judgment + multiplier, not just years?
- **Structure:** Ownership evidence + judgment evidence + team-raising evidence. Map to their needs.
- **Example skeleton:**
  > "Senior for me means three things, and I have evidence for each. Ownership: I've
  > taken systems from requirement to production alone — ____. Judgment: I make
  > trade-offs explicit — scope/time/quality, build vs buy, simple now vs scalable later
  > — examples: ____. Multiplier: reviews, docs, mentoring — ____. You won't need to
  > chase me for status; I surface risks early with options."
- **Trap:** "5+ years so senior"; only technology list; arrogance; comparing yourself down against others.
- **Interview line:** "Hire me if you want someone who owns outcomes, not only tickets."

### Q: What are your strengths?

- **What interviewer is really testing:** Self-awareness + relevance to role. Pick 2–3 with proof.
- **Structure:** Strength → evidence → benefit to team. Repeat per strength.
- **Example skeleton:**
  > "First, end-to-end ownership: ____. Second, calm debugging under production pressure:
  > ____. Third, clear communication with non-technical stakeholders: ____. These map
  > directly to this role's need for ____."
- **Trap:** Generic adjectives ("hardworking, passionate, team player") with no evidence; strengths irrelevant to job.
- **Interview line:** "My strengths are proven in production, not only claimed."

### Q: What is your weakness?

- **What interviewer is really testing:** Honesty + self-management system. Not a confession booth, not a trick.
- **Structure:** Real, non-fatal weakness → impact you noticed → system you use to manage it → improvement evidence.
- **Example skeleton (choose a true one, adapt):**
  > "Earlier I would dive into solving before fully clarifying requirements, which caused
  > rework on ____. Now I write assumptions and confirm the riskiest unknown first —
  > a short checklist I actually use. Rework dropped noticeably on later projects.
  > I still watch it when deadlines pressure me to skip clarification."
  > Alternatives if true: estimating optimistically → ranges + calibration; deep focus
  > making status updates late → scheduled written updates; rusty fundamentals in an
  > area → structured revision plan (name it).
- **Trap:** Fake weakness ("perfectionist", "work too hard"); fatal weakness for role ("I hate teamwork / deadlines / learning"); weakness with no management system.
- **Interview line:** "I manage it with a system, not willpower."

### Q: Where do you see yourself in 5 years?

- **What interviewer is really testing:** Retention + ambition alignment. Will this role still fit you?
- **Structure:** Grow deeper technically + broader ownership/leadership + stay in product/team context. Connect to their growth path.
- **Example skeleton:**
  > "In five years I see myself as a senior/lead engineer owning a significant product
  > area, mentoring others, and making architecture decisions with business impact.
  > I want depth in [system design / AI systems / ____] and leadership through technical
  > influence. A role like this, with ____ growth path, is the right next step toward that."
- **Trap:** "Start my own company soon" (flight risk, even if someday true — don't volunteer); "your job, boss" joke; no ambition at all.
- **Interview line:** "I want to grow *with* a product and team, not job-hop for titles."

### Q: Tell me about a project you are proud of.

- **What interviewer is really testing:** Technical depth + ownership + honesty about status/scale.
- **Structure:** Problem → your role exactly → architecture choices + trade-offs → hardest part → result/status honestly.
- **Example skeleton:**
  > "[Project] solves ____ for ____. I owned ____. Architecture: ____ because ____;
  > alternative was ____, rejected due to ____. Hardest part: ____, solved by ____.
  > Status/result: ____ [real users/metric, or honestly: built and demo-ready, launch
  > paused for business reasons]. If rebuilding today, I'd change ____."
- **Trap:** Team work claimed as solo; launch/revenue invention; can't answer follow-ups on own architecture.
- **Interview line:** "I can go two levels deep on any part — schema, API, scaling, or failure modes."

### Q: How do you handle pressure / production incident at night?

- **What interviewer is really testing:** Calm process, communication, sustainable on-call attitude.
- **Structure:** Confirm → mitigate → communicate → diagnose → fix → verify → prevent. (Full method in real-world-scenarios.md.)
- **Example skeleton:**
  > "I follow a fixed order so pressure doesn't decide for me: confirm impact, mitigate
  > first (rollback/flag/scale), communicate with next-update time, then diagnose with
  > metrics/logs. Example: ____. Afterwards postmortem and prevention, so night pages
  > become rarer, not normal."
- **Trap:** Heroic all-night normalcy; panic coding in prod; no communication.
- **Interview line:** "Calm is a process, not a personality trait."

### Q: How do you learn a new technology quickly?

- **What interviewer is really testing:** Growth ability, honesty about current gaps.
- **Structure:** Official docs first → small build → compare with known tech → production caution.
- **Example skeleton:**
  > "I start with official docs and build a small end-to-end slice — CRUD + auth + deploy
  > — not only tutorials. I map concepts to what I know: [new] vs [known]. Example:
  > I learned ____ by building ____ in ____. For production I'd add tests, error handling,
  > and review before trusting it with users."
- **Trap:** Claiming expertise in everything on CV; tutorial-only learning.
- **Interview line:** "If it's on my CV, I can defend it two levels deep — or I say my real level plainly."

### Q: How do you handle critical feedback / code review comments?

- **What interviewer is really testing:** Coachability. Seniors who can't take review poison teams.
- **Structure:** Example → separate ego → evaluate evidence → change or respectfully counter with data.
- **Example skeleton:**
  > "In review on ____, a senior challenged my design: ____. My first reaction was
  > defensive, but their point about ____ was right. I changed ____ and added ____ test.
  > Now I review my own PR before requesting review and welcome early design feedback —
  > cheaper than late code feedback."
- **Trap:** "I always accept everything" (no judgment) or "reviewers are usually wrong" (ego).
- **Interview line:** "Feedback on code is not feedback on my worth."

### Q: Can you work remotely / hybrid / onsite in Dhaka? Notice period? Joining date?

- **What interviewer is really testing:** Logistics fit + honesty. Simple questions, don't overcomplicate.
- **Structure:** Direct answer → exact availability → any real constraint stated once, calmly.
- **Example skeleton:**
  > "I'm based in Dhaka and open to [onsite/hybrid as per role]. For remote, I have a
  > stable setup, overlap hours ____, and I communicate with written daily updates.
  > My joining availability is ____ [exact date/notice]. I won't overpromise a date
  > I can't keep."
- **Trap:** Promising immediate joining then delaying; hiding constraints until offer stage.
- **Interview line:** "Exact date, kept date — that's my approach."


---

## Part 2 — Salary masterclass (Dhaka + remote)

### Principles before scripts

1. **The first number anchors the negotiation.** Anchor = first figure mentioned pulls
   final result toward it. If you name low first, you negotiate up from low. If they
   name their budget range first, you negotiate inside real budget. So: ask for their range first.
2. **Negotiate total package, not only monthly base.** Base + Eid/festival bonuses +
   performance bonus + provident fund/gratuity (retirement savings) + leave + remote days
   + review timing + title/level + notice period. A lower base with strong bonuses/reviews
   can beat higher base with nothing — calculate yearly total.
3. **Probation matters.** Probation = trial period (often 3–6 months in Bangladesh).
   Some companies pay less during probation, some pay full. Confirm: length, probation
   salary, confirmation salary, and whether increase at confirmation is automatic/written.
4. **Written beats verbal.** Verbal promises ("salary will increase after probation",
   "bonus usually…") must appear in offer letter/appointment letter. If it's not written, plan as if it doesn't exist.
5. **Competing process is leverage, bluffing is risk.** Keep other applications moving
   until signed. Never invent a fake offer — if called, credibility dies.
6. **Decide your numbers privately before the call:** target range, walk-away minimum
   (below which you politely decline), and non-money must-haves. As sole earner, your
   walk-away must be based on real household math, not pride and not panic. Write it down; don't decide under pressure on the call.
7. **Never accept on the spot.** Always: "Thank you, I'd like to review the full written
   offer and respond by ____." Professional companies respect this.

### Salary bands — ranges only, re-check live ads every time

> ⚠️ These are **individual job-ad ranges seen in Dec 2026**, not a market median and not
> a promise. Bands move fast and vary hugely by company type, stack match, English/client
> exposure, and onsite vs remote. **Re-check live ads (BDJobs, company pages, LinkedIn)
> in the same week as any negotiation** and note the date you checked: ____.

- ERP/retail/eCommerce senior full-stack, Uttara onsite, 3+ yrs: **90k–180k BDT/month** + bonuses (one ad).
- Senior product developer / team lead, Mohakhali DOHS, 5+ yrs: **100k–120k BDT/month** (one ad).
- ERP senior (.NET/Angular), Tejgaon, 4–6 yrs: **55k–65k BDT/month** (one ad — lower band example).
- Facebook-group Node/ERP senior ads around **65k–85k BDT** appeared — treat as low-end anchors, not median.
- Earlier Dec 2026 ad survey: mid-level backend ~**65k–130k**, senior backend/full-stack
  ~**140k–220k**; Dhaka onsite senior Laravel/React ~**80k–120k BDT/month**.

How to use this: your realistic band depends on stack match (Node/PostgreSQL/ERP/AI),
product vs agency, English/client-facing work, and competing offers. A very low
expectation (e.g. junior-level figure) signals junior and anchors you down for senior
roles — do not anchor there. Equally, naming the top of the widest range without
evidence ends processes. Anchor with research + your differentiators.

Remote/international roles: bands vary by country/company and contract type
(employee vs contractor, tax, payment method). Research the specific company's
range; ask about contract type, payment currency/method, and who bears fees/tax.

### Q: What is your salary expectation? (the main script — don't anchor first)

- **What interviewer is really testing:** Budget fit + negotiation maturity + self-value signal.
- **Structure:** Defer with reason → ask their budgeted range → if pressed, researched range + total-package framing.
- **Example skeleton (first response):**
  > "I'd like to understand the full role scope and package first, so we compare fairly.
  > Could you share the budgeted range for this senior position? That helps me confirm
  > alignment early and not waste your time."
- **Trap:** Naming a single low number immediately; saying "as per company policy" only (sounds evasive if repeated); naming a huge number with no research.
- **Interview line:** "I'm flexible within a fair senior range for the scope — what's budgeted for this level?"

### Q: They insist: "We need your number first."

- **What interviewer is really testing:** Will you fold and anchor low?
- **Structure:** Researched range (not single point) + total package + flexibility tied to scope/growth.
- **Example skeleton:**
  > "Based on senior full-stack roles in Dhaka with this scope — [ownership/stack/domain]
  > — I'm looking at a total package in the range of ____ to ____ BDT per month,
  > depending on bonuses, probation terms, and review cycle. If the role scope or growth
  > path is stronger, I'm open to discussing the overall package."
  > (Fill range from live ads checked this week. Bottom of range must be ≥ your walk-away.)
- **Trap:** Range so wide it means nothing; bottom below your minimum (they will offer the bottom); apologizing for the range.
- **Interview line:** State range once, calmly, then silence. Let them respond. Don't negotiate against yourself by immediately lowering.

### Q: What is your current salary? (handle carefully)

- **What interviewer is really testing:** Anchor to pay you slightly above current, regardless of role value.
- **Structure:** Redirect to role value + expectation range. If freelance income varies, say so honestly without inventing a fixed salary.
- **Example skeleton:**
  > "My current income is from independent/freelance work, so it varies by project and
  > isn't a fixed monthly salary to compare directly. For this senior role and scope,
  > my expectation is the range I shared, based on market for the position. I'm happy
  > to discuss total package structure."
- **Trap:** Inventing a current salary; revealing desperation/minimum household need; lying that can be checked via documents.
- **Interview line:** "Let's price the role and my fit for it, rather than my last project."

### Q: Probation vs confirmation salary — questions + script

- **What interviewer is really testing:** (You testing them) Transparency and fairness.
- **Structure:** Ask all four: probation length, probation pay, confirmation pay, written guarantee + review timing.
- **Example skeleton:**
  > "Could you clarify probation terms? How long is probation, what is salary during
  > probation, what does it become on confirmation, and will that confirmation salary
  > be written in the offer letter? Also, when is the first salary review after joining?"
- **Trap:** Accepting "probation salary lower, we'll increase later" verbally with no amount/date in writing; probation extending repeatedly.
- **Interview line:** "I'm comfortable with probation — I just need the confirmation terms in writing so both sides are clear."

### Q: Total package discussion

- **What interviewer is really testing:** Maturity — seniors compare yearly value, not headline monthly.
- **Structure:** List components, calculate yearly total, trade across components.
- **Example skeleton:**
  > "To compare properly, could you share the full package: base, Eid/festival bonuses
  > (how many, full or half), performance bonus criteria, provident fund/gratuity,
  > leave days, remote/hybrid days, and review cycle? I evaluate total yearly package
  > and growth, not base alone."
- **Checklist to confirm:** base, probation/confirmation, festival bonuses, yearly increment %, performance bonus, PF/gratuity, medical/insurance, leave (casual/sick/earned), weekly holidays, working hours/overtime policy, remote days, equipment, training budget, notice period both sides.
- **Trap:** Comparing only monthly base across two offers with different bonuses/probation.
- **Interview line:** "Help me see the full yearly picture and I can decide quickly."

### Q: Competing offers — using leverage honestly

- **What interviewer is really testing:** Urgency and market value.
- **Structure:** Only if real: mention timeline + that you prefer them (if true) + ask if they can match/improve by date. Never fabricate.
- **Example skeleton:**
  > "I want to be transparent: I'm in final stages with another company and need to
  > decide by ____. Your role is my preference because ____. If you can reach ____
  > total package with written confirmation terms, I'm ready to accept and close other
  > processes. Is that possible within your budget?"
- **Trap:** Fake offer bluff; ultimatum tone; using leverage repeatedly after agreement.
- **Interview line:** Honest deadline + genuine preference + clear ask = professional leverage.

### Q: Offer is lower than expected (counter-offer script)

- **What interviewer is really testing:** Negotiation skill + whether you'll accept quietly and resent/leave.
- **Structure:** Thank → enthusiasm for role → gap stated with research → specific ask → flexibility on structure → deadline.
- **Example skeleton:**
  > "Thank you for the offer. I'm genuinely excited about [role/product] and want to
  > join. The package at ____ is below the senior range I researched for this scope
  > (____–____) and below my target. If we can reach ____ [or: confirmation salary ____
  > written + review at ____ months], I'll accept promptly. Is there flexibility in
  > base, bonus, or review timing to bridge the gap?"
- **Trap:** Countering with anger/ultimatum; countering many small times (pick one clear ask); accepting verbally then renegotiating.
- **Interview line:** One calm, specific, researched counter — then let them work internally.

### Q: Exploding offer / pressure to accept today

- **What interviewer is really testing:** (Red flag test) Will pressure make you sign blind?
- **Structure:** Gratitude + need written offer + reasonable deadline (2–3 working days) + firm politeness.
- **Example skeleton:**
  > "Thank you. To decide responsibly I need the written offer with full terms, and
  > time to review it properly. I can confirm by [date, 2–3 working days]. If the offer
  > can't remain open until then, please let me know — but I can't sign without reading
  > the terms."
- **Trap:** Signing unread; paying any "training/security fee" (walk away — legitimate employers don't charge candidates).
- **Interview line:** "A good offer survives two days of reading."

### Q: Written offer — what to verify before signing

- **What interviewer is really testing:** (You testing them) Professionalism.
- **Structure:** Checklist every line against verbal discussion.
- **Verify:** job title/level, department/reporting manager, joining date, base salary,
  probation length + probation salary + confirmation salary, bonuses, PF/gratuity,
  leave, working hours/weekly holiday, remote/hybrid terms, notice period (both sides),
  bond/service agreement if any, increment/review policy, termination clauses.
- **Example skeleton (if mismatch):**
  > "Thank you for the written offer. I noticed [confirmation salary / bonus / notice]
  > differs from our discussion where ____ was mentioned. Could you update it to match,
  > so I can sign with confidence?"
- **Trap:** Signing with "we'll fix it later"; resigning/closing other processes before signed written offer.
- **Interview line:** "Once the letter matches our discussion, I'm ready to sign."

---

## Part 3 — Red flags in offers & companies

### Q: What red flags should make me pause or walk away?

- **What interviewer is really testing:** (Self-protection) Dignity + financial safety as sole earner.
- **Structure:** Flag → why it matters → question to ask → walk-away line.
- **Red flags:**
  - **Bond / service agreement:** Must stay X years or pay penalty / surrender certificates.
    Ask: duration, penalty amount, is it in writing, does salary match bond length?
    Holding original educational certificates is a serious warning. A long bond with
    low pay + probation cut = trap. Get terms in writing; take time; seek advice before signing.
  - **Probation pay cut with vague confirmation:** Lower pay now, increase "based on
    performance" with no amount/date/criteria. Ask for written confirmation salary.
  - **Long notice period one-sided:** You must give 2–3 months, they can terminate in
    days. Ask for mutual fairness.
  - **Salary paid late / irregular:** Ask tactfully about pay date; check reviews/ex-employees if possible. Late salary for a sole earner is not a small issue.
  - **No written offer / pressure to join before letter:** Don't start, don't close other options.
  - **Asking candidate for money:** Training fee, security deposit, laptop fee to "confirm job" — walk away.
  - **Unpaid overtime as culture:** "We are a family, we stay late daily" + no comp-off/pay. Ask working hours + overtime policy directly.
  - **Vague role/scope:** No team, no manager, "do everything" with senior title but junior pay/control.
  - **High turnover hints:** Role refilled repeatedly, team left recently, evasive answers about why position is open.
  - **Probation extension / confirmation delay history:** Ask average time to confirmation.
- **Example skeleton (clarifying a bond):**
  > "I see there's a service bond of ____. Could you share the exact terms in writing:
  > duration, penalty calculation, and whether any original documents are held?
  > I need to review that carefully before deciding."
- **Trap:** Signing bond under time pressure; handing original certificates; ignoring pay-date questions out of shyness.
- **Interview line:** "Clear written terms protect both sides. I'm asking so I can commit fully."

---

## Part 4 — Questions to ask the employer

Ask 3–5 tailored questions. Asking nothing signals low interest; asking only salary
signals only money. Mix role, team, product, growth, logistics.

### About the role & team
- Why is this position open — new headcount or replacement? What happened with previous person (listen to tone)?
- Team size/structure? Who would I report to? Who reviews code?
- What does success look like in first 3 and 6 months? How is performance measured?
- What would I own vs support? Senior scope: design decisions, mentoring, client contact?

### About product & engineering
- Product roadmap next 6–12 months? Main customers/domain challenges?
- Stack and legacy pain: what would I inherit? Test coverage? CI/CD? Deploy frequency?
- On-call/incident process? Recent major incident and what changed?
- For ERP/agency: product core vs per-client customization? How are customizations managed?

### About growth & culture
- Growth path to lead/architect? Examples of people promoted internally?
- Learning budget / conference / certification support?
- Working hours, hybrid/remote days, weekly holidays, overtime reality?
- How are disagreements/estimates handled with PM/clients?

### About package & process (ask HR, at right stage)
- Budgeted range for level? Probation length/pay/confirmation salary?
- Bonuses, PF/gratuity, leave, review/increment cycle?
- Notice period both sides? Bond if any?
- Next steps and timeline? When will you decide?

### Q: Do you have any questions for us? (how to use the moment)

- **What interviewer is really testing:** Interest, senior thinking, fit evaluation both ways.
- **Structure:** 1 role-success question + 1 team/engineering question + 1 growth question + close.
- **Example skeleton:**
  > "Yes, three. First, what does success in this role look like in six months?
  > Second, what's the biggest technical challenge the team faces right now?
  > Third, how does growth to lead level work here?"
- **Trap:** "No questions" (disinterest); asking about leave/salary as first questions in technical round (save package for HR stage, unless they raise it).
- **Interview line:** "I'm evaluating fit too — I want my next move to be long-term."

---

## Part 5 — Closing the interview & follow-up

### Q: How do I close strongly without sounding desperate?

- **What interviewer is really testing:** Enthusiasm + confidence + next-step clarity.
- **Structure:** Summarize fit in 2 lines → express genuine interest → ask next steps/timeline → thank.
- **Example skeleton:**
  > "Thank you for your time. Based on our discussion, my experience in ____ maps well
  > to your need for ____, and I'm genuinely interested in this role. What are the next
  > steps and timeline? Is there anything about my background you'd like me to clarify
  > before you decide?"
  > (Last question surfaces hidden concerns while you can still address them.)
- **Trap:** Begging ("I really need this job"); over-talking after close; leaving without knowing next step/date.
- **Interview line:** Confident interest + clear next step. Then stop.

### Follow-up message (within 24 hours, short)

> Subject: Thank you — [Role] interview
>
> "Thank you for speaking with me today about the [Senior Full-Stack] role.
> I enjoyed learning about [specific product/challenge]. My experience in [____]
> fits well with [their need], and I remain very interested. Please let me know
> if any additional information would help. Looking forward to next steps."
>
> Rules: one message, specific detail, no salary renegotiation by email unless offer
> stage, no repeated chasing. One polite follow-up after their stated timeline passes.

### Handling rejection / silence

- Silence past timeline: one polite check-in, then keep pipeline moving. Don't pause life for one company.
- Rejection: thank them, ask if feedback is possible (often declined — accept gracefully), keep door open.
- Never burn bridge; Dhaka tech community is small. Today's interviewer is tomorrow's referral.

---

## Part 6 — Drills (try aloud first, then check skeleton)

### Drill 1 — 60-second self-intro timer
Record it. Check: present → proof → direction? Under 70 seconds? Any invented claim?
**Pass skeleton:** independent senior, stack, 2 proofs, why this role. No life story.

### Drill 2 — Salary ambush
Interviewer: "Just give me a number." Practise: ask range → if forced, researched range + total package → silence.
**Pass:** You did not name a single low number; bottom of range ≥ walk-away.

### Drill 3 — Gap question, calm version
Answer in 45 seconds: timeline → built/learned → why now → invite technical deep-dive.
**Pass:** No apology spiral, no fake employer, no unlaunched-as-launched claim.

### Drill 4 — Failure story without blame
**Pass:** Own in sentence one, impact honest, systemic prevention, habit changed.

### Drill 5 — Saying no with options
PM: "Add payment + report by Friday." Respond with trade-off options + written choice.
**Pass:** Options + dates, not flat no, not silent yes.

### Drill 6 — Weakness with system
**Pass:** Real weakness + management system + evidence. Not "perfectionist".

### Drill 7 — Counter-offer role-play
Offer 20% below target. Deliver thank → gap/research → specific ask → flexibility.
**Pass:** One clear ask, calm tone, written-terms request, decision deadline.

### Drill 8 — Red-flag spotter
Offer: probation 6 months at 70% pay, confirmation "performance based", 2-year bond,
original certificates held, accept today. List flags + your response.
**Answer skeleton:** Probation cut + vague confirmation + bond + certificate holding +
pressure = pause. Ask all terms in writing, take 2–3 days, likely walk away unless
terms change fundamentally and salary compensates risk.

### Drill 9 — Closing
End a mock interview: fit summary + interest + next steps + hidden-concern question.
**Pass:** Under 30 seconds, confident, no begging.

### Drill 10 — Rapid-fire traps (one sentence each)
1. "Why should we pay senior salary?" → Ownership/judgment/multiplier evidence mapped to their scope.
2. "Can you join tomorrow?" → Exact honest date only.
3. "Your expected salary is high for Dhaka." → Research range + scope/differentiators + total-package flexibility, calm.
4. "We can't share budget range." → Then researched range from you, total-package framing.
5. "Probation increase is verbal, trust us." → Written confirmation terms, please.
6. "Other candidate is cheaper." → Price vs risk/ownership; don't auction yourself down in panic.
7. "Why freelance so long?" → Ownership gained, now choosing team product long-term.
8. "Will you leave for remote job?" → This role chosen deliberately for ____; long-term intent.
9. "Any weakness?" → Real + system.
10. "Questions for us?" → Success/team/growth questions ready.

---

## Part 7 — Common traps summary

- Rambling life story; no structure; stories over 3 minutes with no action/result.
- Invented metrics, employment, launch/revenue. One lie poisons all truth.
- Blaming employers/clients/team; pity/begging tone; self-mocking humour.
- Naming low salary first; accepting verbally; signing unread; closing other options before written offer.
- Comparing only base salary; ignoring probation/bonus/bond/notice.
- No questions for employer; or only money questions in technical round.
- Fake competing offer bluff.
- Promising joining date/scope you can't keep.

---

## Exit checklist — tick only when practised aloud

- [ ] 60s and 90s "tell me about yourself" recorded, honest framing, no invented claims.
- [ ] 6–8 STAR stories filled with real events, each under 3 minutes, Action-dominant.
- [ ] Hardest bug, conflict, failure, ambiguity, mentoring, saying no, deadline stories ready.
- [ ] Why leave / why us / gap / why senior answers calm, forward-looking, specific per company.
- [ ] Strengths with proof; weakness real with management system; 5-year answer retention-safe.
- [ ] Salary: private target range + walk-away written; live ads re-checked this week (date: ____).
- [ ] Scripts practised: ask budget range, forced number, current-salary redirect, counter-offer.
- [ ] Probation vs confirmation, total package, competing offer, written offer checklists memorized.
- [ ] Red flags known: bond, probation cut, one-sided notice, late salary, fees, pressure.
- [ ] 3 tailored questions per company prepared; closing script + follow-up template ready.
- [ ] Resort Mela described only as built/not launched if mentioned; independent/freelance framing consistent everywhere (CV, LinkedIn/profile, spoken).
