# Company Prep Template: One Company, One Page, Filled Before the Interview

**Nav:** [README](../README.md) · [Interview Day](interview-day.md) · [Mock Interviews](mock-interviews.md) · [Behavioral & Salary](../behavioral-and-salary.md)

## 🇧🇩 আগে বাংলায়: কেন প্রতিটা কোম্পানির জন্য আলাদা প্রস্তুতি

একই CV সব জায়গায় পাঠানো যায়, একই interview দেওয়া যায় না। ERP কোম্পানি schema আর report চাইবে, agency client-এর deadline সামলানো চাইবে, product কোম্পানি scale আর ownership চাইবে। এই templateটা interview-এর **২–৩ দিন আগে** পূরণ করবে: কোম্পানির stack, product, সম্ভাব্য round, তাদের domain-এর schema drill, salary band-এর প্রমাণ, আর তোমার কোন গল্প কোন প্রশ্নে যাবে।

নিয়ম: **যা জানো না তা blank রাখো, বানাবে না।** Blank মানে recruiter-কে জিজ্ঞেস করার প্রশ্ন। ভুল তথ্য মুখস্থ করে গেলে প্রথম follow-up-এই ধরা পড়বে।

## English summary

A fill-in template to complete 2–3 days before each interview: company snapshot, stack, products, likely rounds with AI policy, a schema drill in their domain, salary-band research from live ads, story mapping, your 3 questions, and red-flag checks. A fully worked example for a generic ERP firm follows: every company-specific fact is marked as a blank to verify, because inventing facts about a real company is how candidates get caught in minute two.

---

## 1. The template (copy this block per company)

```text
COMPANY PREP: [Company name]            Interview: [date, time, place/link]
Role: [exact title from ad]              Recruiter/contact: [name, phone, email]
Ad source + date seen: [BDJobs / company site / referral, YYYY-MM-DD]
Application sent: [date]   Expected salary stated in application: [amount or "not stated"]

A. SNAPSHOT (from website/ad only: mark source for each fact)
   What they sell: ____            [source: ____]
   Who buys it (industry, size): ____
   Company size / team size: ____  [source: ____ / UNKNOWN]
   Office: [area, onsite/hybrid/remote, days]
   Founded / notable clients: ____ [only if on their own site]

B. STACK
   From the ad (verbatim keywords): ____
   From their site/GitHub/blog: ____
   My overlap (prove in interview): ____
   My gaps (prepare honest adjacency answer): ____
   Stack questions they will likely ask me: 1) ____ 2) ____ 3) ____

C. PRODUCTS / DOMAIN
   Main product + core workflow in 3 sentences: ____
   Domain nouns (entities): ____
   Domain rules that bite (money, stock, approval, audit…): ____
   One problem they probably have that I can help with: ____

D. LIKELY ROUNDS (confirm with recruiter in writing)
   Round 1: [MCQ/written/coding/HR]  date ____  format ____  AI policy ____
   Round 2: ____  Round 3: ____  Final/HR: ____
   Take-home? [Y/N, hours expected, deadline]
   What to bring / install / prepare: ____

E. SCHEMA DRILL FOR THEIR DOMAIN (do timed, 30 min, before the day)
   Entities + keys: ____
   3 hardest queries they might ask: 1) ____ 2) ____ 3) ____
   Indexes + constraints I will propose: ____
   Concurrency / integrity trap in this domain: ____

F. SALARY BAND RESEARCH (live ads this week: source + date each)
   Ad 1: [role, company type, band, date] ____
   Ad 2: ____   Ad 3: ____
   My range for this role: ____ – ____ BDT/month gross
   Walk-away floor: ____
   Package items to confirm: Eid bonus / leave / probation / review / WFH

G. STORY MAPPING (from mock-interviews.md §6 bank)
   "Why us?" → [their product/problem + my matching story S__]
   Project deep-dive → [project, 2-min and 7-min versions ready]
   Hardest likely behavioral → [question] → story S__
   Gap question (stack/career) → honest answer in 3 sentences: ____

H. MY 3 QUESTIONS FOR THEM
   1) ____  2) ____  3) ____

I. RED-FLAG CHECK (fill during/after, not before)
   Salary date / overtime norm / tests+CI / why position open / turnover
   Answers heard: ____   Vague where: ____

J. LOGISTICS
   Route + buffer (interview-day.md §3): leave at ____, arrive ____
   Documents asked for: ____   Follow-up email sent: [date/time]
```

**বাংলা সারাংশ:** Template-এর প্রতিটা তথ্যের পাশে source লিখবে। Source না থাকলে UNKNOWN: সেটাই recruiter-কে জিজ্ঞেস করার প্রশ্ন।

---

## 2. How to fill each section (where the facts come from)

| Section | Source, in order of trust | Time |
|---|---|---|
| A. Snapshot | Company website → job ad → LinkedIn company page. Review sites (Glassdoor etc.) are anecdotes, not facts: note them as "unverified". | 20 min |
| B. Stack | Ad keywords verbatim first. Their engineering blog/GitHub if public. Do not assume a stack from the company type. | 15 min |
| C. Domain | Product pages, feature lists, pricing page (tiers reveal customer size). Write the core workflow in your own 3 sentences. | 20 min |
| D. Rounds | **Ask the recruiter.** One message: "Could you please share the interview process, what each round covers, and whether AI tools are allowed in any round?" Written answer beats guessing. | 5 min |
| E. Schema drill | Your own work: design their core entities timed ([sql-and-schema.md](../sql-and-schema.md) method: access patterns → entities → keys/indexes). | 30 min |
| F. Salary | 3 live ads for the same role/level this week. A band with no date and no source is a rumour. | 20 min |
| G. Stories | Your story bank; map, don't write new stories per company. | 15 min |
| H–J | Interview-day file + your calendar. | 10 min |

Total: about **2 hours 15 minutes** per serious interview. That is the correct price. Thirty minutes of generic revision is not company prep.

---

## 3. Worked example: a generic ERP firm

> **Honesty note:** "ERP firm" below is a *type* of company common in Dhaka (inventory / accounting / HR-payroll software sold to trading, manufacturing, and retail businesses), not a real named company. Every company-specific fact is left as `[VERIFY: …]`: in your real copy, you replace those from the ad, the website, and the recruiter. Domain content (entities, queries, traps) is real ERP domain knowledge you can prepare regardless of which firm it is.

```text
COMPANY PREP: [VERIFY: company name]    Interview: [VERIFY: date/time/place]
Role: [VERIFY: exact title, e.g. "Senior Full Stack Developer"]
Recruiter/contact: [VERIFY]              Ad source: [VERIFY: BDJobs, date]
Expected salary stated in application: [VERIFY: what you actually wrote : 
  if you wrote a low number to get the call, prepare the line in §4]

A. SNAPSHOT
   What they sell: ERP modules: inventory, sales/purchase, accounting,
     HR & payroll [VERIFY which modules from their site]
   Who buys it: [VERIFY: trading / garments accessories / retail chains /
     manufacturing: from client logos or case studies on their site]
   Company size / team size: [VERIFY: ad or LinkedIn; if unknown, ask]
   Office: [VERIFY: area, onsite/hybrid]

B. STACK
   From the ad (verbatim): [VERIFY: copy keywords exactly, e.g.
     "Laravel, MySQL, Vue.js, REST API": do not paraphrase]
   My overlap: Laravel + MySQL/PostgreSQL schema design, REST APIs,
     RBAC, reporting queries, multi-branch data isolation
   My gaps: [VERIFY against ad: e.g. if ad says Vue and your strength
     is React: prepare "React in production, Vue component model is
     similar, I can be productive in two weeks" only if true]
   Likely stack questions: Eloquent N+1, queue jobs for report
     generation, MySQL index choice on a large transactions table

C. PRODUCTS / DOMAIN
   Core workflow: purchase → stock in → sales order → invoice →
     stock out → payment → ledger posting → reports (stock, dues,
     profit) per branch
   Domain nouns: branch, warehouse, product, stock movement, purchase
     order, sales invoice, invoice item, payment, ledger account,
     journal entry, employee, attendance, payroll run
   Rules that bite: stock must never go negative silently; a posted
     invoice must not be edited, only reversed; every money movement
     needs an audit trail (who, when, before/after); branch A must
     never see branch B's data unless head-office role

D. LIKELY ROUNDS [all VERIFY with recruiter]
   Round 1: written/MCQ (OOP, SQL, logic): common in Dhaka ERP firms
   Round 2: technical: resume/project, SQL queries live, schema design
     for a slice of their domain (inventory or payroll)
   Round 3: HR/management: salary, notice period, joining date
   AI policy: [VERIFY in writing; assume banned]

E. SCHEMA DRILL (30 min timed, do before the day: §5 below)
F. SALARY: 3 live ads this week [VERIFY] → range/floor [fill]
G. STORIES: ownership story (schema→API→UI), integrity story
   (stock/payment correctness), client-requirement story
H. QUESTIONS: §6 below
I. RED FLAGS: salary date, overtime during client go-live, support
   duty rotation, why the position is open
J. LOGISTICS: [fill from interview-day.md §3]
```

### 4. If your application stated a low expected salary

Common trap: a low figure written on BDJobs just to get the call, then it anchors the negotiation. Prepared line, calm and factual:

> "The figure in my application was based on the limited information in the ad. After understanding the full scope of the role: [name 2 responsibilities from the interview]: and current market ranges for this level, my expectation is in the range of X to Y. I am flexible on the overall package structure."

Say it once, with the market evidence from section F ready. Do not apologise repeatedly, and do not invent a competing offer you do not have.

**বাংলা সারাংশ:** Application-এ কম সংখ্যা লিখে থাকলে লুকাবে না: একবার শান্তভাবে বলবে ওটা সীমিত তথ্যে লেখা, এখন পুরো দায়িত্ব বুঝে range এই, প্রমাণসহ।

### 5. The ERP schema drill (the part you can fully prepare today)

Design this timed, on paper, 30 minutes, speaking aloud. This is the highest-probability technical exercise at an ERP firm.

**Core entities (minimum viable, then extend):**

```text
branches(id, name)
warehouses(id, branch_id FK, name)
products(id, sku UNIQUE, name, unit, reorder_level)
stock_movements(id, product_id FK, warehouse_id FK, qty_delta,
                movement_type [purchase/sale/adjustment/transfer],
                ref_type, ref_id, created_by, created_at)
  -- current stock = SUM(qty_delta) per product+warehouse;
  -- or a stock_balances cache table updated in the same transaction
customers(id, name, phone, credit_limit)
sales_invoices(id, branch_id FK, customer_id FK, invoice_no UNIQUE,
               status [draft/posted/returned], total, paid_amount,
               created_by, posted_at)
invoice_items(id, invoice_id FK, product_id FK, qty, unit_price,
              UNIQUE(invoice_id, product_id))
payments(id, invoice_id FK, amount, method, received_at, received_by)
accounts(id, code UNIQUE, name, type [asset/liability/income/expense])
journal_entries(id, date, narration, ref_type, ref_id, created_by)
journal_lines(id, entry_id FK, account_id FK, debit, credit)
  -- rule: SUM(debit) = SUM(credit) per entry, enforced in transaction
users / roles / permissions (RBAC) + audit_logs(id, user_id, action,
  entity, entity_id, before_json, after_json, created_at)
```

**Three queries to be able to write live** (PostgreSQL syntax; MySQL equivalent of `DATE_TRUNC('month', CURRENT_DATE)` is `DATE_FORMAT(CURRENT_DATE, '%Y-%m-01')`):

```sql
-- 1. Current stock per product in one warehouse (LEFT JOIN so
--    zero-stock products still appear in the report)
SELECT p.sku, p.name, COALESCE(SUM(sm.qty_delta), 0) AS stock
FROM products p
LEFT JOIN stock_movements sm
  ON sm.product_id = p.id AND sm.warehouse_id = ?
GROUP BY p.id, p.sku, p.name;

-- 2. Customers with dues above their credit limit
SELECT c.name, c.credit_limit,
       SUM(si.total - si.paid_amount) AS due
FROM customers c
JOIN sales_invoices si
  ON si.customer_id = c.id AND si.status = 'posted'
GROUP BY c.id, c.name, c.credit_limit
HAVING SUM(si.total - si.paid_amount) > c.credit_limit;

-- 3. Top 10 products by sales value this month, one branch
SELECT p.name, SUM(ii.qty * ii.unit_price) AS sales_value
FROM invoice_items ii
JOIN sales_invoices si ON si.id = ii.invoice_id
JOIN products p ON p.id = ii.product_id
WHERE si.branch_id = ? AND si.status = 'posted'
  AND si.posted_at >= DATE_TRUNC('month', CURRENT_DATE)
GROUP BY p.id, p.name
ORDER BY sales_value DESC
LIMIT 10;
```

**Indexes and constraints to propose (with the cost stated):**

- `stock_movements(product_id, warehouse_id, created_at)`: stock and history queries; costs write speed on every movement, acceptable because reads/reports dominate.
- `sales_invoices(branch_id, status, posted_at)`: branch reports; `invoice_no UNIQUE`: duplicate invoice numbers are a data-integrity bug, not a UI problem.
- Foreign keys on every `*_id`; `CHECK (qty > 0)` on invoice items; money as `NUMERIC(14,2)`, never float.
- Tenant/branch isolation: `branch_id` on every operational table + enforced in every query/service layer, tested with a cross-branch access test.

**The concurrency trap (expect this question):** two salespeople sell the last unit simultaneously. Answer structure: check-and-decrement inside one transaction; `SELECT … FOR UPDATE` on the stock balance row (or an atomic `UPDATE … SET qty = qty - ? WHERE qty >= ?` and check affected rows); if zero rows updated, reject with "insufficient stock". Idempotency key on invoice creation so a double-click/retry does not create two invoices.

**Excel/CSV import (ERP firms always ask):** validate all rows first, report errors per row number, import in one transaction or chunked with a job queue for large files, never partial silent success; duplicate SKU handling rule stated before coding.

### 6. Questions to ask an ERP firm

1. "Which modules would I work on first: inventory, accounting, or HR/payroll?"
2. "How many client branches/tenants run on the system, and what is the largest table size you deal with?" (Their answer tells you the real scale.)
3. "How are client customisations handled: configuration, or separate code per client?" (Separate code per client = maintenance trap; ask how they manage it.)
4. "What does go-live/support duty look like for developers: rotation, hours, compensation?"
5. "Is there automated testing and CI, or is QA manual?" (Ask neutrally; the answer is culture data.)

**বাংলা সারাংশ:** ERP interview-এর সবচেয়ে সম্ভাব্য exercise: inventory/invoice schema ৩০ মিনিটে, ৩টা report query live, stock negative হওয়া ঠেকানো, branch isolation। এগুলো আজই অনুশীলন করা যায়: কোম্পানির নাম জানা লাগে না।

---

## 7. After the interview

Move sections I/J facts into the debrief log ([mock-interviews.md](mock-interviews.md) §7), send the follow-up email ([interview-day.md](interview-day.md) §9), and keep this file: if round 2 comes, you update it, you do not restart it. After a rejection, keep the schema drill and salary evidence; both transfer to the next ERP firm unchanged.
