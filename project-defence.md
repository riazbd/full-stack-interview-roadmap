# Project Defence — Explaining Your Own Work

Interviewers probe whether you own the hard 20% or just list technologies. Prepare **2 flagship dossiers** + 1 smaller project. Honesty rules: never invent metrics, users, revenue, or launch status. If exact numbers are unavailable, give ranges/order-of-magnitude and say how they were measured. Fill every `____` below with real values before interviewing.

## Dossier structure (1 page each)

- [ ] Business problem + users (who, how many: ____)
- [ ] My role/scope/team (exact "I vs team vs AI tools": ____)
- [ ] Architecture diagram drawable from memory in <2 min (clients → gateway → services → DB/cache/queue → external APIs)
- [ ] Data model: key tables, tenant isolation, indexes that matter
- [ ] 2–3 key decisions as trade-offs: "Chose X over Y because constraint Z, gave up W, mitigated by V"
- [ ] Hardest bug/incident: symptom → hypothesis → evidence (logs/metrics) → root cause → fix → systemic prevention (test/alert/process)
- [ ] Metrics baseline → result, with measurement method
- [ ] Security/tenancy, testing, deploy, observability
- [ ] What I'd redo with today's knowledge

## Walkthrough versions

**60 seconds:** problem → what I built → my role → one hard decision → one measured result.
**2 minutes:** + architecture sketch, data model, second trade-off, failure story headline.
**7 minutes:** + deep dive on the hardest subsystem, scaling limits, cost, what breaks at 10×, redo list.

Rehearse recorded; cut filler; numbers spoken naturally.

## Flagship 1 — Riley, real-time AI phone receptionist

Honest framing: real-time AI voice receptionist; streaming STT → LLM tool calling → sentence chunker → TTS; barge-in; telephony integration; provider failover; booking correctness enforced in the database.

Fill with real values:
- [ ] Latency to first audio: p50 ____ , p95 ____ , measured how: ____
- [ ] Latency budget per stage (STT / LLM TTFT / TTS): ____
- [ ] Concurrent calls handled / tested: ____
- [ ] Cost per call/minute: ____ ; model/provider choices and why: ____
- [ ] Booking double-booking prevention: constraint design ____ ; idempotency on tool retries ____
- [ ] Barge-in implementation: what gets cancelled, in what order ____
- [ ] Failover: which providers, trigger conditions, degraded behaviour ____
- [ ] Evals: task success measured how ____ ; hallucination handling ____ ; human handoff ____
- [ ] Tests: count/coverage ____ ; what is *not* tested ____
- [ ] Hardest bug story: ____
- [ ] What I'd redo: ____

Probe bank to pre-answer:
- Why cascaded STT→LLM→TTS over speech-to-speech? What did you give up?
- Where does latency actually go? Show the budget.
- The model calls the booking tool twice — what happens?
- A provider dies mid-call — what does the caller experience?
- How do you know it's good? Evals, recordings, success rate?
- What breaks at 10× concurrent calls? First bottleneck?
- What did *you* design/code vs AI tools? Walk me through one file.

## Flagship 2 — Resort Mela, multi-tenant resort SaaS

Honest framing: **built, not launched.** Commercial launch was stopped by external circumstances (tourist-area unrest/ban); payment gateway deliberately left for later. Never claim launched/live/sold/paying customers. The engineering story is still strong: multi-tenancy, bookings, front desk, restaurant, expenses, payroll, agents, reports.

Fill with real values:
- [ ] Modules built: ____ ; tenants/branches model: ____
- [ ] Tenant isolation: tenant_id scoping ____ ; composite FKs/RLS ____ ; cross-tenant tests ____
- [ ] Double-booking prevention at DB level: constraint design ____
- [ ] Schema highlights: bookings, rooms, restaurant orders, expenses, payroll — key tables/indexes ____
- [ ] RBAC roles/permissions: ____ ; audit trail: ____
- [ ] Tests: count ____ ; what they cover ____
- [ ] Reports: heaviest query, how optimized ____
- [ ] Why no payment gateway yet (deliberate sequencing, honest): ____
- [ ] Hardest bug/design mistake: ____
- [ ] What I'd redo before launch: ____

Probe bank to pre-answer:
- Shared schema vs schema-per-tenant — why? When would you switch?
- How is tenant isolation enforced *and tested*? What if a query forgets tenant_id?
- Two guests book the last room simultaneously — walk the race.
- Payroll calculation correctness: rounding, history, corrections?
- Reporting over years of bookings: indexes, materialized views, replica?
- It's not launched — what would launch require, in order?

## Smaller project (pick one Laravel or Next.js build)

- [ ] Same dossier structure, 2-minute version only
- [ ] One trade-off, one bug, one metric — real values only

## Failure story template

- Situation (1–2 sentences, real stakes): ____
- What I did wrong / missed (owned, no blame): ____
- Impact (honest size): ____
- Fix + systemic prevention (test/alert/process that still exists): ____
- What it changed in how I work: ____

Not a humble-brag. Real, owned, systemic fix.

## Metrics honesty

- [ ] Every number on the CV can be explained: what, baseline, result, how measured, over what period
- [ ] Anything indefensible removed or downgraded on the CV
- [ ] Ranges labelled as ranges; estimates labelled as estimates
