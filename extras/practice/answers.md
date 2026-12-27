# Answers: bug hunts and code reviews

> 🇧🇩 **সহজ বাংলায়:** Timer শেষ হওয়ার আগে এই পাতা খুলো না। আগে দেখলে practice-এর লাভটাই নষ্ট। শেষে মিলিয়ে দেখো, যেটা মিস করেছ সেটা ভুলের খাতায় এক লাইনে লেখো, এক সপ্তাহ পরে আবার করো।

Each answer stays closed until you click it.

## Bug hunt 1: clinic booking

<details><summary>Problem A: cause and fix</summary>

**Cause.** `overlaps()` in `src/time.js` uses `<=`. So 10:00-10:30 and 10:30-11:00 count as overlapping, because both contain 10:30. A booking should include its start and not its end.

**Fix** in `src/time.js`:

```js
export function overlaps(a, b) {
  return a.start < b.end && b.start < a.end;
}
```

**What the bug also did:** the 12:30 slot was missing on normal days, because it touches the 13:00 break. If you noticed that, very good.

**The false clue:** Friday's hours. The failing test uses a Monday, so the Friday change cannot be the cause. Saying that aloud is "ruling out with evidence".

> 🇧🇩 **মনে রাখো:** সময়ের হিসাবে শুরু ধরা হয়, শেষ ধরা হয় না: `[start, end)`। একজন ১০:৩০-এ শেষ করলে আরেকজন ১০:৩০-এ শুরু করতে পারে।

</details>

<details><summary>Problem B: cause and fix</summary>

**Cause.** `freeSlots()` checks that the slot **starts** before closing time. It never checks when it **ends**. `book()` has the same hole: it checks `open` and forgets `close`.

**Fix** in `src/slots.js`:

```js
  for (let start = open; start + minutes <= close; start += STEP) {
```

**Fix** in `src/booking.js`:

```js
  const { open, close, breaks } = hoursFor(day);

  if (wanted.start < open || wanted.end > close) throw new Error('CLOSED');
```

**A test for it:**

```js
test('a service must end before closing time', () => {
  const store = new BookingStore();
  const checkup = { ...base, service: 'checkup' };
  assert.ok(!freeSlots(store, checkup).includes('16:30'));
  assert.throws(() => book(store, { ...checkup, at: '16:30' }), /CLOSED/);
  assert.ok(freeSlots(store, base).includes('16:30'));
});
```

If you fixed only the list, the API still accepts a late booking. An interviewer will ask about that.

</details>

## Bug hunt 2: shop pages and a cache

<details><summary>Problem A: cause and fix</summary>

**Cause.** `Cache.remember()` stores the **promise**. When the supplier fails, the stored promise is a rejected one. Everyone gets the same error until the minute ends.

**Fix** in `src/cache.js`: remove the entry when the load fails.

```js
    const value = load();
    const entry = { value, expiresAt: this.#now() + ttlMs };
    this.#entries.set(key, entry);
    value.catch(() => {
      if (this.#entries.get(key) === entry) this.#entries.delete(key);
    });
    return value;
```

**Why the `if`?** A newer entry may already be there. An old failure must not delete it.

**A wrong fix:** waiting for the result and only then storing it. That fixes the error, but then 100 visitors make 100 calls, and the second test fails.

</details>

<details><summary>Problem B: cause and fix</summary>

**Cause.** `sort()` changes the array itself. The array belongs to the cache, so the sale page changes what the shoe page sees.

**Fix** in `src/pages.js`:

```js
  const best = products.toSorted((a, b) => b.discount - a.discount).slice(0, 2);
```

`[...products].sort(...)` is also right.

**A test for it:**

```js
test('the sale page does not change the category page', async () => {
  const { catalogue } = shop();
  await salePage(catalogue, 'shoes');
  const page = await categoryPage(catalogue, 'shoes');
  assert.deepEqual(page.names, ['Runner', 'Loafer', 'Sandal']);
});
```

> 🇧🇩 **মনে রাখো:** cache থেকে পাওয়া জিনিস অন্যের জিনিস। বদলাতে হলে আগে copy করো। `sort()`, `reverse()`, `splice()` আসল array-ই বদলে দেয়।

</details>

## Bug hunt 3: invoices and payment events

<details><summary>Problem A: cause and fix</summary>

**Cause.** `Money::fromDecimal()` uses a float. `19.99 * 100` is stored as a number just below 1999, and `(int)` cuts it down to 1998. `20.00` has an exact float value, so it is fine.

**Fix** in `src/Money.php`: read the digits and never use a float.

```php
    public static function fromDecimal(string $amount): int
    {
        if (!preg_match('/^(\d+)(?:\.(\d{1,2}))?$/', $amount, $parts)) {
            throw new InvalidArgumentException("Bad amount: {$amount}");
        }

        return (int) $parts[1] * 100 + (int) str_pad($parts[2] ?? '', 2, '0');
    }
```

`(int) round((float) $amount * 100)` also passes the test. Say its limit: it hides bad input such as `19.999` or `abc`.

</details>

<details><summary>Problem B: cause and fix</summary>

**Cause.** `PaymentEvents::apply()` ignores **repeated** events, but it trusts the **order** of new ones. A late `pending` has a new ID, so it replaces `paid`.

**Fix** in `src/PaymentEvents.php`: allow only moves that go forward.

```php
    private const NEXT = [
        'draft' => ['pending', 'paid', 'failed'],
        'pending' => ['paid', 'failed'],
        'failed' => ['pending', 'paid'],
        'paid' => ['refunded'],
        'refunded' => [],
    ];
```

```php
        if (in_array($event['status'], self::NEXT[$invoice->status] ?? [], true)) {
            $invoice->status = $event['status'];
        }
```

**A test for it:**

```php
$late = new Invoice('INV-5');
$events->apply($late, ['id' => 'evt_9', 'status' => 'paid']);
$events->apply($late, ['id' => 'evt_8', 'status' => 'pending']);
check('a late pending does not undo paid', 'paid', $late->status);
```

**Say this too:** in production the seen IDs must be in the database under a unique constraint, in the same transaction as the status change. This class forgets them when the process ends.

</details>

## Code review 1: retry failed payments

**Decision: block.** Two problems can lose money or show one company's data to another.

<details><summary>The 5 serious problems, worst first</summary>

| # | Where | Problem | A comment you could write |
|---|---|---|---|
| 1 | `retry()`: `Invoice::findOrFail($id)` | No tenant filter | "Any logged-in user can start a payment on another company's invoice by changing the ID. Could we find it through `where('tenant_id', $request->user()->tenant_id)`, and check a policy too?" |
| 2 | `RetryPayment::handle()` | One invoice can be charged twice. Two clicks make two jobs. Also, if `charge()` succeeds and then times out, `$tries = 3` charges again | "Two jobs can both pass the `paid` check and charge the card twice. Could we save a payment attempt first, under a unique key, and send that key to the gateway as the idempotency key?" |
| 3 | `catch (\Throwable $e)` with only a comment | A hidden error. The customer paid but the invoice stays unpaid, so staff press retry again | "If this update fails, nobody knows, and the next retry charges again. Could we log it and let the job fail?" |
| 4 | `unpaid()` loop | N+1 queries. 50 invoices make about 100 extra queries: customer and last payment for each row | "This runs two extra queries per row. Could we use `with(['customer', 'latestPayment'])`, with a `latestOfMany` relation?" |
| 5 | `test_retry_works` | A weak test. The queue is fake, so the charge never runs. It would pass with every bug above | "Could we add three tests: another tenant gets 404, running the job twice charges once, and a failed update is not hidden?" |

**Smaller:** the gateway call sits in a job without a timeout setting; `Invoice::find()` may return `null`; the page links are missing from the paginated answer.

**Style, one line:** `==` in one place and `===` in another; unclear names `$inv` and `$x`.

</details>

## Code review 2: customer search and export

**Decision: block.** A user can read the database, and anyone logged in can email private data outside the company.

<details><summary>The 5 serious problems, worst first</summary>

| # | Where | Problem | A comment you could write |
|---|---|---|---|
| 1 | `ORDER BY ${sort}` | SQL injection. `sort` comes from the URL and goes straight into the SQL text | "`sort` can hold any SQL. Placeholders do not work for column names, so could we use a fixed list: `{ name: 'name', city: 'city' }[sort] ?? 'name'`?" |
| 2 | `POST /export` | No permission check, and any email address is accepted. The file has national ID numbers | "Any staff member can send every customer's national ID to a private address. Could we require `admin`, and only allow addresses of users in this tenant?" |
| 3 | `logger.info(..., { csv })` | The whole customer list goes into the logs | "Logs are kept longer and read by more people than the database. Could we log only the row count and who asked?" |
| 4 | `emails.forEach(async ...)` | Nobody waits for the emails. The answer is always `sent: 0`, and a failed email becomes an unhandled rejection, which stops the Node process by default | "`forEach` does not wait. Could we use `Promise.allSettled` or, better, a queue job?" |
| 5 | `exportCustomers` | 400,000 rows are loaded into memory and built into one string during a web request | "For our largest tenant this can use up memory and block other requests. Could a background job read in batches and send a short-lived download link?" |

**Smaller:** the test checks only that the result is defined, so the `sent: 0` bug passes; names with a comma or a leading `=` break the CSV or run as a formula in Excel; `page=0` or `page=abc` gives a database error; `OFFSET` gets slow on far pages; the sort needs `id` as a tie-breaker.

**Style, one line:** short name `r`, and `data` for something that is a number.

</details>

## Code review 3: booking form with live slots

**Decision: block.** The server trusts the browser, and a secret key is public.

<details><summary>The 5 serious problems, worst first</summary>

| # | Where | Problem | A comment you could write |
|---|---|---|---|
| 1 | `createBooking()` | No login check, no membership check, and the **price** comes from the browser. A Server Action is a public endpoint | "Anyone can call this with `price: 0` and any business ID. Could we call `auth()`, check membership, and read the price from the database?" |
| 2 | `NEXT_PUBLIC_SLOTS_SECRET_KEY` | `NEXT_PUBLIC_` values are put into the JavaScript that every visitor downloads | "This key is readable in the browser. Could we load the slots on the server, remove the prefix, and replace the key now?" |
| 3 | `useEffect` with `fetch` | A race. If Monday's answer arrives after Tuesday's, the screen shows Tuesday's date with Monday's slots | "On a slow network the wrong day's slots can win. Could we use an `AbortController` and cancel in the cleanup?" |
| 4 | `handleClick()` | It says "Booked!" before the server answers, and never undoes it. The promise is not awaited, so the error is lost | "If the slot is already taken, the customer still sees Booked. Could we use `useActionState` or `useOptimistic`, and show the server's error?" |
| 5 | `renders` test | It passes for an empty page. None of the problems above can fail it | "Could we test three things: a taken slot shows an error, an old answer is ignored, and the action refuses a user from another business?" |

**Smaller:** `businessId` is missing from the effect's dependencies; a `div` with `onClick` does not work with a keyboard, so use a `button`; the date input has no label; there is no loading or error state; `key={i}` should be `key={slot.id}`; a double click sends two bookings.

**Style, one line:** inline styles; `handleClick` could be called `bookSlot`.

</details>
