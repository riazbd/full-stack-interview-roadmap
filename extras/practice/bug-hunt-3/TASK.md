# Bug hunt 3: invoices and payment events (PHP, 45 min, AI off)

> 🇧🇩 **সহজ বাংলায়:** Invoice-এর হিসাবে ১ পয়সা কম আসছে, আর টাকা দেওয়া invoice আবার "pending" দেখাচ্ছে। টাকার code-এ ছোট ভুলও বড় ভুল। আগে কারণ খুঁজে বলো, তারপর fix।

Run it (PHP 8.2 or newer, nothing to install):

```bash
cd extras/practice/bug-hunt-3
php tests/run.php
```

**Problem A (has a failing test).** The accountant says: "One item at 19.99 taka. The invoice says 19.98. Items at 20.00 are fine."

**Problem B (no test yet).** Support says: "The customer paid, the invoice said paid, and a few seconds later it said pending again. The gateway log shows both events were sent to us, in the wrong order." Write a failing test first, then fix it.

**Pass**

- Problem A reproduced in the first 5 minutes.
- You said at least two guesses aloud and ruled one out with evidence.
- You can explain why some prices are right and others are wrong.
- Each fix is small, and the whole test suite passes.
- Problem B has a new test that failed before your fix.

Answers: [../answers.md](../answers.md). Open them only after the timer ends.
