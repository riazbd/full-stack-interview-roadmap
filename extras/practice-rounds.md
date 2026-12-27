# Practice rounds: 15 timed exercises with pass marks

**Nav:** [README](../README.md) · [The plan](study-calendar-90.md) · [Coding drills](coding-drills.md) · [Mock interviews](mock-interviews.md) · [Interview day](interview-day.md)

> 🇧🇩 **সহজ বাংলায়:** পড়া দিয়ে interview পাশ হয় না, করা দিয়ে হয়। এখানে ১৫টা অনুশীলন, প্রতিটার সময় আর পাশের শর্ত লেখা। Bug খোঁজা আর code review-এর কাজ তৈরি করা আছে, উত্তরও আছে, তাই বন্ধুর অপেক্ষায় থাকতে হবে না।

The time limits and pass marks are our own choices. Real companies differ, so ask the recruiter for each round's format and AI rule.

## How to do an exercise

> 🇧🇩 **সহজ বাংলায়:** Timer চালাও, মুখে বলো, record করো, শেষে পাশ না ফেল লিখে রাখো। ফেল হলে এক সপ্তাহ পরে আবার।

1. Set the timer. Record your voice or screen.
2. "AI off" means no assistant and no autocomplete from AI.
3. Say what you are doing. Silence for more than 20 seconds is a lost point.
4. When time ends, stop. Mark each pass condition yes or no.
5. If you fail, write one line about why. Try again after about a week.

**Only time for five?** Do E1, E4, E6, E7 and E13.

| # | Exercise | Time | AI | Round it prepares you for |
|---|---|---:|---|---|
| [E1](#e1-expense-splitter) | Expense splitter | 90 min | Off | Machine coding |
| [E2](#e2-parking-lot) | Parking lot | 75 min | Off | Class design |
| [E3](#e3-appointment-slots-with-concurrency) | Appointment slots | 90 min | Off | Machine coding, concurrency |
| [E4](#e4-bug-hunt) | Bug hunt, 3 ready tasks | 45 min each | Off | Debugging |
| [E5](#e5-ai-assisted-feature) | AI-assisted feature | 60 min, twice | On | AI-assisted coding |
| [E6](#e6-review-a-pull-request) | Code review, 3 ready tasks | 45 min each | Off | Code review |
| [E7](#e7-autocomplete-search) | Autocomplete | 60 min | Off | Frontend build |
| [E8](#e8-data-table-with-infinite-loading) | Data table | 60 min | Off | Frontend build |
| [E9](#e9-accessible-tabs-and-modal) | Tabs and modal | 45 min | Off | Frontend build |
| [E10](#e10-nextjs-16-catalogue-lab) | Next.js 16 lab | 120 min | After a first try | React and Next.js questions |
| [E11](#e11-mcp-server-for-a-booking-system) | MCP server | 150 min | On | AI roles only |
| [E12](#e12-payment-webhook-service) | Payment webhook | 75 min, twice | Off, then on | API and integration |
| [E13](#e13-sql-live-set) | SQL live set | 45 min, 3 times | Off | SQL live |
| [E14](#e14-system-design-with-depth) | System design | 45 min, 3 times | Off | System design |
| [E15](#e15-extend-your-own-project-live) | Extend your own project | 45 min | Off | Take-home defence |

---

## Build something that works

> 🇧🇩 **সহজ বাংলায়:** ছোট কিন্তু চলে, এমন জিনিস বানাও। প্রথম ১০ মিনিটে শুধু প্রশ্ন আর পরিকল্পনা। বেশি সাজাতে গিয়ে শেষ না হওয়াটাই সবচেয়ে সাধারণ ভুল।

**Say this if they ask:**

- **What do you do in the first 10 minutes?** "I confirm the scope, write 4 to 6 requirements, name what is out, list the main objects, choose in-memory storage, and plan what I will show at the end."
- **Which patterns do you use?** "Only where change is likely. Strategy for pricing or splitting rules, State for a clear life cycle. I name the pattern and the reason."
- **Now two users book the same slot.** "Check and write must be one step. In memory I use a lock per slot. In a database I use a unique or exclusion constraint. Then I add a test."

### E1. Expense splitter

**90 minutes, AI off.** Build a command-line app in TypeScript or PHP. Keep data in memory.

- Add people. Add an expense paid by one person.
- Split it equally, by exact amounts, or by percentage.
- Show who owes whom.
- Use whole poisha, never decimals. Decide who gets the leftover poisha, and say so.
- **At minute 65**, add a new rule: split by shares (2 shares, 1 share, 1 share).

**Pass**

- [ ] It runs with one command
- [ ] All balances together are always zero
- [ ] Percentages that do not add up to 100 are refused
- [ ] The new rule is a new class, and the old rules did not change
- [ ] 5 tests

### E2. Parking lot

**75 minutes, AI off.**

- Several floors and three vehicle sizes.
- Give a ticket, choose the nearest free spot that fits, and charge by time.
- **At minute 50**, add monthly passes and a spot that charges electric cars.

**Pass**

- [ ] Requirements written in the first 8 minutes
- [ ] Price rules and spot choice can each be replaced
- [ ] A full car park and a lost ticket are handled
- [ ] You can explain each class in one sentence

### E3. Appointment slots with concurrency

**90 minutes, AI off.** You get opening hours, breaks and the length of a service.

- Return the free slots. Then book, cancel and move a booking.
- Store times in UTC, and keep the time zone of the business.
- **At minute 55**, start 20 bookings for the same slot at the same time.

**Pass**

- [ ] Exactly one of the 20 bookings succeeds
- [ ] No two bookings overlap
- [ ] You tested a day when the clock changes (use `Europe/London`; Dhaka has none)
- [ ] You explained aloud how the database would do this

[Bug hunt 1](practice/bug-hunt-1/TASK.md) uses the same idea. Do E3 first.

### E12. Payment webhook service

**75 minutes, two rounds.** First in Laravel or Node with AI off, then in the other one with AI on. Build three endpoints: create an order, receive a signed webhook, read the status.

- Send the same event three times.
- Send events in the wrong order.
- Send one event with a bad signature.

**Pass**

- [ ] One payment is saved
- [ ] The bad signature is refused
- [ ] A late "pending" cannot undo "paid"
- [ ] All validation errors have the same shape
- [ ] One test uses a real database

**Say this if they ask:**

- **What do you build first?** "The smallest path that works, with validation and one test. Then errors, then extras."
- **How do you handle a repeated webhook?** "I check the signature on the raw body. I save the event ID under a unique constraint in the same transaction as the change. For a repeat, I return success."
- **The other API is slow or down.** "A timeout, then retry with growing waits, but only for calls that are safe to repeat. Long work goes to a queue, and the user sees a clear state."

---

## Work on code you did not write

> 🇧🇩 **সহজ বাংলায়:** আসল চাকরির বেশিরভাগ সময় যায় অন্যের code-এ। তাই এই দুই অনুশীলন সবচেয়ে কাছের। উত্তর আগে দেখো না।

### E4. Bug hunt

**45 minutes each, AI off.** Each one is a small project that runs with nothing to install. One bug has a failing test. The other is only a customer's complaint.

| Round | Project | Task |
|---|---|---|
| 1 | Clinic booking, Node | [Start](practice/bug-hunt-1/TASK.md) |
| 2 | Shop pages and a cache, Node | [Start](practice/bug-hunt-2/TASK.md) |
| 3 | Invoices and payments, PHP | [Start](practice/bug-hunt-3/TASK.md) |

**Pass:** the list is in each task. If you do not finish, a clear 2-minute explanation of what you found counts as half.

**The next level (60 minutes).** Real rounds use bigger projects. Take an open-source library you have never read. Ask a friend or an AI to choose a small merged fix, check out the commit before it, and add only that fix's test. They keep the answer in a separate file. Do not look at the project's later history.

**Say this if they ask:**

- **How do you start?** "I run the failing test, read the error and the stack trace, find the smallest way to repeat it, say my guess, and test the guess."
- **10 minutes left and no fix?** "Here is what I ruled out, the most likely cause, my evidence, and what I would check next."
- **How do you know the fix is right?** "The failing test passes, all the other tests pass, I added one nearby case, and I can explain why the bug happened."

### E5. AI-assisted feature

**60 minutes, two rounds, AI on.** Use a small project you do not know well. The bug-hunt projects are the right size, after you have fixed them.

| Round | Project | Unclear feature | Slow part |
|---|---|---|---|
| 1 | Bug hunt 1 | "Patients want a waiting list." | `freeSlots()` checks every booking for every slot. Make it work for one year and 50,000 bookings |
| 2 | Bug hunt 2 | "The boss wants a flash sale." | `Cache` never deletes old entries. Stop the memory growth |

Spend the first 10 minutes without AI: read the code and write your questions and plan.

**Pass**

- [ ] You wrote 3 questions about the unclear feature
- [ ] No prompt asked for more than one small part
- [ ] You caught at least one AI mistake and can explain it
- [ ] You can explain any line that someone points at
- [ ] You wrote or checked tests for the edge cases

**Say this if they ask:**

- **How do you split work with an agent?** "I decide the interfaces, the data model and the rules that must always hold. The agent gets small tasks with clear tests. I read each change."
- **All the agent's tests pass. Are you done?** "No. I check that the tests would fail on wrong code, and I add the cases it missed."
- **How do you give it context?** "A short file with commands, conventions and limits. Only the files it needs. Tests and linting, so it gets quick feedback."

### E6. Review a pull request

**45 minutes each, AI off.** Each task has 5 serious problems and a few small ones.

| Round | Change | Task |
|---|---|---|
| 1 | Retry failed payments, Laravel | [Start](practice/review-1-laravel.md) |
| 2 | Customer search and export, Node | [Start](practice/review-2-node.md) |
| 3 | Booking form, Next.js | [Start](practice/review-3-nextjs.md) |

**Pass:** the list is in each task.

**Say this if they ask:**

- **What order do you review in?** "Purpose, correct behaviour, security and tenant isolation, data and concurrency, failures, tests, then style."
- **How do you write a blocking comment?** "What breaks, who is hurt, and a suggestion. For example: two retries can both pass this check and charge twice. Could we add a unique key on the request ID?"
- **Approve or block?** "I block for data loss, security or wrong behaviour. For the rest, I approve with comments."

All answers: [practice/answers.md](practice/answers.md). Open them only after the timer ends.

---

## Build a user interface

> 🇧🇩 **সহজ বাংলায়:** ছোট widget, কিন্তু চারটা জিনিস দেখা হয়: ধীর network, ভুল হলে কী দেখাবে, keyboard দিয়ে চলে কি না, আর পুরনো উত্তর নতুনটাকে মুছে দেয় কি না।

Use this fake API for E7 and E8. It is slow, answers in random order, and fails 1 time in 10.

```js
const CITIES = ['Dhaka', 'Chattogram', 'Khulna', 'Sylhet', 'Rajshahi', 'Barishal', 'Rangpur', 'Mymensingh'];

export function searchCities(term, { signal } = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (Math.random() < 0.1) return reject(new Error('Server error'));
      resolve(CITIES.filter((city) => city.toLowerCase().includes(term.toLowerCase())));
    }, 200 + Math.random() * 1300);

    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

// 500 rows, 20 per page. sort is 'id' or 'name'.
export async function fetchCustomers({ page = 1, city = '', sort = 'id', signal } = {}) {
  await searchCities('', { signal });
  const all = Array.from({ length: 500 }, (_, i) => ({
    id: i + 1,
    name: `Customer ${String((i * 37) % 500).padStart(3, '0')}`,
    city: CITIES[i % CITIES.length],
  }));
  const rows = all
    .filter((row) => !city || row.city === city)
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : a.id - b.id));
  return { rows: rows.slice((page - 1) * 20, page * 20), hasMore: page * 20 < rows.length };
}
```

### E7. Autocomplete search

**60 minutes, AI off.** Build a React search box with `searchCities`.

- Wait for a pause in typing. Cancel the old request.
- Show loading, empty and error states, and a retry button.
- Arrow keys move, Enter chooses, Escape closes.

**Pass**

- [ ] An old answer never replaces a new one
- [ ] It works with the keyboard only
- [ ] Retry works
- [ ] No warnings in the console
- [ ] You showed it in one minute

### E8. Data table with infinite loading

**60 minutes, AI off.** Use `fetchCustomers`.

- Sort and filter on the server side.
- Load the next page with `IntersectionObserver`.
- Keep the filter and sort in the URL. Let the user select rows.

**Pass**

- [ ] No page loads twice
- [ ] A new filter starts the list again
- [ ] Selected rows stay selected while more rows load
- [ ] Refresh keeps the filter
- [ ] You can say when you would add virtualisation

### E9. Accessible tabs and modal

**45 minutes, AI off.** Build both without a UI library. Put two groups of tabs on one page. Open the modal from inside a tab.

**Pass**

- [ ] The two groups do not affect each other
- [ ] Arrow keys move between tabs
- [ ] Focus goes back to the button when the modal closes
- [ ] Roles and labels are correct
- [ ] The component's props fit on one screen

**Say this if they ask:**

- **How do you stop old results replacing new ones?** "I cancel the previous request, or ignore any answer that is not for the latest text. Debounce alone does not fix the race."
- **Scroll event or IntersectionObserver?** "I watch one element at the end of the list with IntersectionObserver. The browser tells me when it is visible. I guard against double loads, and I add a button for keyboard users."
- **What makes a modal accessible?** "It has a label. Focus moves in, stays in, and returns at the end. Escape closes it. The native `dialog` with `showModal()` gives most of this."

### E10. Next.js 16 catalogue lab

**120 minutes. Try alone first, then AI is allowed.** Create a new app with Cache Components on.

- The product page has a cached description, live stock, and a price for the logged-in user.
- An admin changes a price in a form with `useActionState`.
- A favourite button uses `useOptimistic`.
- A webhook also updates products.

**Pass**

- [ ] You said what is cached before each test, and you were right
- [ ] The admin sees the new price at once, with `updateTag`
- [ ] A failed favourite goes back
- [ ] The permission check is inside the action
- [ ] You explained when `revalidateTag(tag, 'max')` is better

Read first: the React 19 and Next.js 16 questions in [React and Next.js](../topics/react-nextjs.md).

---

## Talk about data and systems

> 🇧🇩 **সহজ বাংলায়:** এখানে উত্তর একটাই নয়। কীভাবে ভাবছ সেটা শোনানোই কাজ: আগে মাপো, তারপর একটা জিনিস বদলাও, আবার মাপো।

### E13. SQL live set

**45 minutes, three rounds, AI off.** Load the test data once. It makes about 1 million orders in PostgreSQL.

```sql
CREATE TABLE branches  (id int PRIMARY KEY, name text NOT NULL);
CREATE TABLE customers (id int PRIMARY KEY, name text NOT NULL, phone text);
CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id int NOT NULL REFERENCES customers(id),
  branch_id   int NOT NULL REFERENCES branches(id),
  status      text NOT NULL,
  total       numeric(12,2) NOT NULL,
  created_at  timestamptz NOT NULL
);

INSERT INTO branches  SELECT n, 'Branch ' || n FROM generate_series(1, 20) n;
INSERT INTO customers SELECT n, 'Customer ' || n, CASE WHEN n % 7 = 0 THEN NULL ELSE '017' || lpad(n::text, 8, '0') END
FROM generate_series(1, 50000) n;

-- Customers above 45000 have no orders. No orders exist for March 2026.
INSERT INTO orders (customer_id, branch_id, status, total, created_at)
SELECT 1 + floor(random() * 45000)::int,
       1 + floor(random() * 20)::int,
       (ARRAY['paid','paid','paid','unpaid','cancelled'])[1 + floor(random() * 5)::int],
       round((50 + random() * 20000)::numeric, 0),
       d
FROM (SELECT timestamptz '2025-07-01' + random() * interval '365 days' AS d
      FROM generate_series(1, 1090000)) s
WHERE d < '2026-03-01' OR d >= '2026-04-01';

ANALYZE;
```

| Round | Do |
|---|---|
| 1 | Three queries: the latest order of each customer; paid total for each month, with empty months as 0; the top 3 customers in each branch by paid total |
| 2 | Two slow queries: all orders of one customer, newest first, 20 rows; unpaid orders of one branch in the last 30 days. Read the plan, fix, measure again |
| 3 | A mix of both, spoken aloud from the first second |

**Pass**

- [ ] You said your rule for NULL and for ties
- [ ] Your results are right on a small set you can check by hand
- [ ] You read the plan before you changed anything
- [ ] You showed the time before and after
- [ ] You named what each new index costs on writes

**Say this if they ask:**

- **This query is slow. Go.** "I measure it first. I run `EXPLAIN (ANALYZE, BUFFERS)`, compare guessed rows with real rows, find the most expensive step, change one thing, and measure again."
- **Does an index on `(tenant_id, created_at)` help a filter on `created_at` only?** "Not reliably. PostgreSQL 18 and later can use skip scan if there are few tenants. With many tenants, I need another index."
- **UUID or bigint?** "Bigint inside, because it is small. If I need public or merged IDs, `uuidv7()` keeps inserts in order, but it shows the creation time."

### E14. System design with depth

**45 minutes, three rounds, AI off.** One design for each round. Record it.

| Round | Design | Model answer |
|---|---|---|
| 1 | A multi-tenant ERP, or an AI phone receptionist | [ERP](../topics/system-design-scenarios.md#drill-8-full-45-minute-version) or [voice AI](../topics/system-design-scenarios.md#drill-9-full-45-minute-version) |
| 2 | Seat booking with a 10-minute hold | Below |
| 3 | An AI chat assistant for a SaaS product | Below |

**Pass**

- [ ] Requirements are done by minute 7
- [ ] You lead. You do not wait for the next question
- [ ] Two deep parts, with exact keys, indexes or message formats
- [ ] One failure and one cost number
- [ ] You criticise your own design before they do

**Say this if they ask:**

- **How do you hold a seat for 10 minutes?** "One row for each seat and event, with status, holder and `hold_expires_at`. I take the hold with one conditional update. One changed row means I have the seat. Zero means someone else does. Confirming is a second conditional update that checks the holder and the time. Old holds free themselves, so a cleanup job is only for tidiness."

```sql
UPDATE seats
   SET status = 'held', held_by = $1, hold_expires_at = now() + interval '10 minutes'
 WHERE id = $2
   AND (status = 'free' OR (status = 'held' AND hold_expires_at < now()));
```

- **How do you control cost in an AI chat product?** "A token budget for each tenant, shorter history, prompt caching with a stable first part, a small model for easy turns, a limit on output, and the cost saved for each request."
- **Where would you go deep?** "I choose two areas I have really built, and I say so early." For you, that is tenant isolation and voice delay.

### E15. Extend your own project live

**45 minutes, AI off.** Clone your portfolio or take-home project on a clean computer. A friend chooses one change, such as "limit each tenant to 5 active calls". No friend? Write 6 changes on paper today and pick one with a dice on the day.

**Pass**

- [ ] It runs within 5 minutes
- [ ] You find the right file without searching everywhere
- [ ] The change and one test are done
- [ ] You explain one decision that you now regret

**Say this if they ask:**

- **What is the weakest part of your solution?** Name one real weakness, why you accepted it, and what would make you fix it.
- **Which decision was yours?** One decision, the other option, the evidence, the result.

---

## For AI roles only

> 🇧🇩 **সহজ বাংলায়:** CV-তে AI agent থাকলে বা AI role-এ আবেদন করলে তবেই এটা করো।

### E11. MCP server for a booking system

**150 minutes, AI allowed.** Read the MCP questions in [AI / LLM part 8](../topics/ai-llm.md) first. Use version 2 of the TypeScript SDK.

- Offer two tools: `check_availability` reads, and `create_booking` writes.
- Use a test token that holds the user and the tenant.
- Write 15 test cases. Make 5 of them attacks. In one, hide an instruction inside the customer notes.
- Run each case 3 times.

**Pass**

- [ ] The tenant never comes from what the model sends
- [ ] No case reads another tenant's data
- [ ] A repeated booking makes one row
- [ ] Your results show success rate, wrong calls, cost and time
