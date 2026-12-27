# Gap Audit — Independent, Systematic (Monty found these, not Riaz)

> Method: full inventory (`find` + `wc -l`), heading grep of every topic/extra/root file, and keyword-hit counts across topics+extras+visuals+root (ANTI-SLOP/DESIGN excluded) for every role/domain in the universe list. Ratings are **pre-fill** (state before this audit's own fill files). **Deep** = dedicated part/file with Q&A + traps you can practise aloud. **Shallow** = table row, one Q, or scattered mentions. **Missing** = 0-2 incidental hits, nothing practisable. Keyword hits alone never counted as deep; a human read of headings/parts decided. Honest note: hit counts can false-positive (e.g. 'Raft' inside draft/craft) — flagged where seen.

## Counts (61 universe items: 24 roles + 37 domains)

| Rating | Roles | Domains | Total |
|---|---|---|---|
| Deep | 8 | 8 | **16** |
| Shallow | 12 | 16 | **28** |
| Missing | 4 | 13 | **17** |

## Inventory at audit time

| Area | Files (lines at audit) |
|---|---|
| Root | README 204, ANTI-SLOP 695, DESIGN 348, INSTRUCTIONS-CHECKLIST 56, glossary-bangla 439, phase-0..3 (89/77/81/67), behavioral-and-salary 78, project-defence 116, question-bank 124, resources 98, sql-and-schema 122, system-design 108 |
| topics/ (16) | devops-production 1754, sql 1727, real-world-scenarios 1125, software-engineering 1052, any-stack 1008, schema-design 981, bangladesh-interviewer 949, behavioral-hr 911, dsa-oop-cs 909, react-nextjs 903, system-design-scenarios 886, ai-llm 742, api-auth-security 740, laravel-php 633, node-typescript 579, forward-deployed-engineer 248 (parallel, growing) |
| visuals/ (20 md + 1 html) | masterclass-visual.html 1563, devops 1117, laravel 921, schema 819, sql 812, behavioral 811, node 799, system-design 795, dsa 794, react/real-world 791, software-engineering 787, api-auth 770, ai-llm 765, any-stack 614, bangladesh-interviewer 602, beyond-technical 381, extras 340, master-map 309, README 242 |
| audio/scripts/ (17) | devops 931, real-world 876, ai-llm 782, software-engineering 723, beyond-technical 703, behavioral 631, bangladesh-interviewer 580, dsa 355, intro 338, react 323, api-auth 317, system-design 293, schema 279, node 254, laravel 250, any-stack 162, sql 343 (+16 mp3 in audio/) |
| extras/ (10) | mcq-bank 3209, coding-drills 805, beyond-technical 796, mock-interviews 321, interview-day 279, company-prep 259, study-calendar-90 246, english-phrases 216, anki-README 67 (+anki-cards.tsv) |
| Parallel agents (treated as exists) | bangladesh-interviewer (topic/visual/audio present), global-interview (not yet on disk at audit), forward-deployed-engineer (topic present, visual/audio pending), devops deepening (1754 lines), FD section, visual audit |

## Role matrix (24)

| Role | Rating | Evidence |
|---|---|---|
| SWE (general) | deep | topics/software-engineering.md 1052 lines, Parts 1-10 |
| Senior SWE | deep | phase-2-senior.md + SE Part 3 ladder + real-world-scenarios 1125 |
| Staff engineer | shallow | SE Q10 one table row (staff/principal); 'staff engineer' 0 hits |
| Principal engineer | shallow | same Q10 table; 'principal engineer' 0 hits |
| Forward Deployed Engineer | deep* | topics/forward-deployed-engineer.md 248 lines at audit, parallel agent expanding; treated as exists per brief |
| Solutions architect | missing | 0 hits repo-wide (topics/extras/visuals/root) |
| Solutions engineer | shallow | 3 hits, all inside FDE file as contrast |
| DevOps | deep | topics/devops-production.md 1754 lines, Parts 1-22, parallel deepening |
| SRE | shallow | 12 hits; SE role table row + SLO mention, no error-budget practice |
| Platform engineer | shallow | 2 hits; SE table row only |
| Data engineer (role) | shallow | 1 hit + SE table row; no pipeline interview |
| ML / AI engineer | deep | topics/ai-llm.md 742 lines (LLM/RAG/agents/evals/voice); classic ML training shallow inside it |
| Backend | deep | node-typescript 579 + laravel-php 633 + api-auth-security 740 |
| Frontend | deep | react-nextjs 903 lines |
| Full-stack | deep | SE Q9 depth model + whole repo spine |
| Mobile | shallow | any-stack Part 5 (Flutter/RN/native concepts); no store/offline/push depth |
| QA / SDET | shallow | SE table row; SDET 3 hits; testing Part 6 = 72 lines |
| Security engineer (role) | shallow | domain deep (api-auth-security 740) but role/threat-modelling career 1 hit |
| Tech lead | shallow | 3 hits, no lead interview (planning, delegation, conflict) |
| Engineering manager | shallow | 1 hit + SE 'also in the room' line; no EM loop |
| Product engineer | missing | 1 hit in a visual; no product-sense loop |
| Founding engineer | missing | 0 hits |
| Consultant / freelance | shallow | freelance 65 hits (BD/behavioral, staying/salary angle); consulting practice (scoping, SOW, pricing) absent |
| Support engineer | missing | 0 hits |

## Domain matrix (37)

| Domain | Rating | Evidence |
|---|---|---|
| Networking TCP/UDP/DNS/HTTP2-3/TLS/WS/gRPC | shallow | dsa-oop-cs Part 5 shared with OS =160 lines; HTTP/2 15 hits, HTTP/3 9, gRPC mostly any-stack |
| OS process/thread/memory/scheduling/deadlock | shallow | same 160-line Part 5; scheduling 13 hits; deadlock mostly SQL locking |
| Distributed CAP/consensus/Raft/Paxos/vector clocks/CRDT | missing | CAP theorem 2 hits, Paxos 0, vector clock 0, consensus 0, CRDT 9; Raft hits are false positives (draft/craft) |
| Data eng ETL/warehouse/lakehouse/Kafka/Spark/Airflow | missing | ETL 7 scattered, lakehouse 0, Spark 1, Airflow 1; Kafka 70 in any-stack (messaging angle only) |
| Testing deep | shallow | SE Part 6 =72 lines pyramid/TDD; no contract/property/load/chaos/flake strategy |
| Accessibility | shallow | 12 hits; react-nextjs one Q 'basics'; no WCAG/ARIA/screen-reader practice |
| Web perf / Core Web Vitals | shallow | CWV 10 hits, one react Q + thresholds in any-stack; no field-data/budget workflow |
| Caching | deep | system-design-scenarios + devops Redis Part 10 + scenario 9 stampede |
| Queues / event-driven | deep | any-stack Kafka/RabbitMQ + SE event-driven + scenario 8 backlog |
| Search / Elasticsearch | shallow | 33 hits, any-stack Part 4 section; no relevance/analyzer/shard interview depth |
| Payments | deep | schema-design Part 4 money flow + double-entry + scenario 4 double charge |
| Maps / geo | missing | geospatial 2 hits in any-stack; no geohash/PostGIS/routing |
| Realtime | deep | any-stack Part 6 WS/gRPC + system-design realtime drills + voice pipeline |
| File / media pipelines | shallow | file upload 20 hits (security angle); 'media pipeline' 0; no transcode/chunked/resumable |
| i18n | missing | i18n 0, internationalization 0 |
| Observability | deep | devops Parts 7+18 Prometheus/Grafana/Sentry/alerts |
| Cost engineering | shallow | devops Part 13 + Part 19 cost control; no FinOps/unit-economics interview |
| Design patterns | shallow | dsa Part 4 OOP/SOLID/patterns + MCQ bank; pattern choice under pressure thin |
| Refactoring / legacy | deep | SE Part 9 + scenario 22 legacy refactor decision |
| Code review | shallow | 30 hits, SE Part 7 section; no review-as-leadership/conflict depth |
| Estimation | shallow | 27 hits, SE Part 7; no range/Monte-Carlo/commitment negotiation |
| Incident / on-call | deep | devops Part 8 + real-world scenarios; on-call health/rotation thin (12 hits) |
| Product sense | missing | 1 hit in FDE file |
| Metrics / analytics | shallow | 35 hits scattered; no North Star/funnel/cohort/event-schema depth |
| A/B testing | missing | 2 hits in ai-llm (eval angle); no experiment design/stats |
| Growth | missing | 'growth' hits are career growth, not product growth loops |
| Privacy / GDPR / compliance | missing | GDPR 1 hit, privacy 10 (AI angle); no DPA/retention/consent/deletion design |
| Open source | missing | 1 hit |
| Portfolio / GitHub | shallow | 11 hits; beyond-technical section 11 cleanup checklist only |
| Personal branding | missing | 0 hits |
| Referral / networking (people) | missing | referral 4 hits incidental; networking hits are computer networking/study plan |
| Recruiter screens | missing | 1 hit in a visual; behavioral covers HR, not recruiter-screen mechanics |
| Global negotiation | shallow | behavioral-hr Part 2 Dhaka+remote salary; global comp bands/equity thin; global-interview parallel file treated as exists |
| Visa / relocation | shallow | visa 13 hits (FDE/visuals), relocation 1; no sponsorship/relocation negotiation |
| Remote async | shallow | remote 123 hits (setup/overlap); async writing/RFC/decision-log practice thin |
| English communication | deep | extras/english-phrases-bangla 216 (111 phrases) + beyond-technical section 1 |
| Presentation / demo | missing | presentation 5 hits incidental; demo hits are product demos in FDE/BD files |

## Gap list found by this audit (the point of the exercise)

**Missing outright — Riaz would have hit these cold:** solutions architect, product engineer, founding engineer, support engineer; distributed consensus (Paxos/vector clocks/consensus = 0 hits, CAP = 2), data engineering (lakehouse 0, Spark/Airflow 1 each), maps/geo, i18n (0), product sense, A/B testing, product growth, privacy/GDPR (1 hit), open source, personal branding (0), referral/people-networking, recruiter screens, presentation/demo craft.

**Shallow — one table row or one Q pretending to be coverage:** staff, principal, solutions engineer, SRE, platform, data-engineer role, mobile, QA/SDET, security-as-role, tech lead, engineering manager, consultant practice; networking+OS squeezed into one 160-line part, testing (72 lines), accessibility, Core Web Vitals, search relevance, file/media pipelines, cost engineering, design-pattern choice, code review as leadership, estimation, metrics/analytics, portfolio depth, global negotiation, visa/relocation, remote-async writing.

**Already deep — cross-referenced, not duplicated:** SWE/senior/backend/frontend/full-stack/ML-AI/DevOps/FDE; caching, queues/event-driven, payments, realtime, observability, refactoring/legacy, incident response, English phrases.

**Structural gaps beyond topics:** (1) No role-selection guidance — which of these 24 roles fits Riaz's evidence, so he could apply blind. (2) No 'adjacent role' defence — interviews for senior SWE now borrow SRE/product/data questions. (3) Career-market mechanics (recruiter screen, referral, branding, open source, portfolio proof) were the thinnest cluster of all, despite deciding who gets the interview. (4) Global-market mechanics (visa, relocation, equity, async) thinner than Dhaka mechanics — global-interview parallel file should close part; this fill covers the rest.

## Fill delivered with this audit

- `topics/roles-and-domains.md` — deep Q&A (Bangla + English line + trap) for every missing/shallow item above; deep items cross-referenced only.
- `visuals/roles-and-domains.md` — dense poster of the same.
- `audio/scripts/roles-and-domains.md` — `## [bn]` / `## [en]` listen-eyes-closed script.

## Residual honesty

Classic ML (training, feature engineering) inside ML/AI remains shallow — ai-llm.md is LLM-systems deep, not ML-research deep; named in the fill, not papered over. Mobile native depth (Swift/Kotlin internals) is interview-survival level, not specialist level. Visa/immigration content is negotiation/process literacy, not legal advice; verify per country/employer. No salary numbers invented anywhere in the fill.
