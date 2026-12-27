# Bug hunt 1: clinic booking (Node, 45 min, AI off)

> 🇧🇩 **সহজ বাংলায়:** ছোট একটা clinic booking project। একটা test fail করছে, আর একজন customer একটা সমস্যা জানিয়েছে। দুটোই খুঁজে বের করো, মুখে বলতে বলতে। আগে কারণ, পরে fix।

Run it (Node 22 or newer, nothing to install):

```bash
cd extras/practice/bug-hunt-1
npm test
```

**Problem A (has a failing test).** The receptionist says: "Ten to ten-thirty is booked. The system will not let me book ten-thirty."

**Problem B (no test yet).** The manager says: "We close at 17:00, but a 45-minute check-up is offered at 16:30. Staff had to stay late." Write a failing test first, then fix it.

The manager also says: "It all started after we changed Friday's opening hours." That may or may not matter.

**Pass**

- Problem A reproduced in the first 5 minutes.
- You said at least two guesses aloud and ruled one out with evidence.
- You named the cause before you changed code.
- Each fix is small, and the whole test suite passes.
- Problem B has a new test that failed before your fix.

Answers: [../answers.md](../answers.md). Open them only after the timer ends.
