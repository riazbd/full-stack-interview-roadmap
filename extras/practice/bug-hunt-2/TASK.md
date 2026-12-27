# Bug hunt 2: shop pages and a cache (Node, 45 min, AI off)

> 🇧🇩 **সহজ বাংলায়:** একটা দোকানের product page, মাঝখানে ছোট cache। Supplier API এক মিনিটের জন্য বন্ধ ছিল, এখন ঠিক, তবু আমাদের page ভাঙা। কেন? কারণ মুখে বলো, তারপর fix।

Run it (Node 22 or newer, nothing to install):

```bash
cd extras/practice/bug-hunt-2
npm test
```

**Problem A (has a failing test).** The supplier's API failed once and came back in a second. Our shoe page kept showing an error for a full minute.

**Problem B (no test yet).** A customer says: "The shoe page order is newest first. After I open the sale page and come back, the order is different. A minute later it is right again." Write a failing test first, then fix it.

**Pass**

- Problem A reproduced in the first 5 minutes.
- You said at least two guesses aloud and ruled one out with evidence.
- You kept the feature that makes 100 visitors share one API call.
- Each fix is small, and the whole test suite passes.
- Problem B has a new test that failed before your fix.

Answers: [../answers.md](../answers.md). Open them only after the timer ends.
