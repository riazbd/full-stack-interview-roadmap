# Anti-Slop Rules for This Repo

## বাংলা: সহজ করে বললে

AI slop মানে এমন লেখা, কোড বা ডিজাইন যেটা দেখতে ঠিকঠাক লাগে, কিন্তু ভেতরে আসল কাজের কিছু নেই।
অনেক কথা, কম তথ্য। সুন্দর বাক্য, কিন্তু উদাহরণ নেই। বড় দাবি, কিন্তু প্রমাণ নেই।

ইন্টারভিউতে এটা বিপজ্জনক। মুখস্থ করা ফাঁপা লাইন প্রথম প্রশ্নে চলতে পারে।
দ্বিতীয় প্রশ্নে, "কেন?" বা "একটা উদাহরণ দাও", তখনই ধরা পড়ে যায়।

তাই এই repo-র নিয়ম সহজ:

1. প্রতিটা দাবির পেছনে উদাহরণ, সংখ্যা, কমান্ড বা আসল ঘটনা থাকবে।
2. যে কথা মুছে দিলে অর্থ বদলায় না, সেই কথা থাকবে না।
3. নিজে যাচাই না করে কোনো তথ্য, সংখ্যা বা citation লেখা যাবে না।
4. ডিজাইন সুন্দর হবে কাজের জন্য, দেখানোর জন্য না।
5. AI দিয়ে লেখা যাবে। AI-এর প্রথম খসড়া 그대로 ছাপা যাবে না।

মনে রাখো: slop মানে AI দিয়ে বানানো সবকিছু না।
Slop মানে যাচাই ছাড়া, ভাবনা ছাড়া, দরকার ছাড়া বানানো জিনিস।

## English: what this file bans, and why

AI slop is output that looks finished but carries little checked substance:
generic text, bloated code, templated design, invented numbers, or pages made
to fill space. Merriam-Webster defines "slop" in this sense as digital content
of low quality produced usually in quantity by means of artificial
intelligence. Simon Willison's sharper test is content that is mindlessly
generated and thrust on someone who did not ask for it. Not all AI-generated
content is slop, just as not all promotional email is spam. [1][2]

This repo bans slop for a practical reason, not a purity reason. It is an
interview roadmap. A reader who memorises filler will fail the follow-up
question. A reader who memorises a wrong default, a fake metric, or an
invented citation may repeat it to an interviewer. Every file here must help
one person answer, explain, and defend a choice under pressure. Anything that
only sounds senior is a liability.

The test for any paragraph, code sample, table, or visual in this repo:

- Can the reader say it aloud, in their own words, without looking?
- Is there a concrete example, number, command, failure mode, or trade-off?
- Would deleting it lose information? If not, delete it.
- Was every factual claim checked against a source or a runnable example?
- Does the design make recall faster, or only make the page look busy?

## Origin and history, corrected

A common shorthand says "slop" was a 2024 word of the year. The record is
close, but not that. Getting this right matters in a file about accuracy.

| When | What happened |
|---|---|
| 1700s-1800s | "Slop" meant soft mud, then food waste fed to pigs, then worthless material served in bulk. [1] |
| Sep 2022 | Early dated AI use: artist RJ Palmer complained art sites were flooded with unmodified AI-generated slop, as image generators reached the public. [1] |
| 30 Nov 2022 | ChatGPT extended the problem from images to text at scale. [1] |
| 8 May 2024 | Simon Willison argued "slop" should name unwanted AI-generated content, like "spam" for unwanted email. He did not claim to coin it. [1][2] |
| 2024 | Oxford put "slop" on its word-of-the-year shortlist. It lost to "brain rot". The American Dialect Society also had "AI slop" as a nominee that year. [1] |
| Nov-Dec 2025 | Macquarie Dictionary named "AI slop" its 2025 word of the year. Merriam-Webster named "slop" its 2025 word of the year on 15 Dec 2025. [1] |
| Jan 2026 | The American Dialect Society chose "slop" as its 2025 word of the year, noting it had moved "from the pig sty, to the algorithm". [1] |
| Sep 2025 | A related term, "workslop", was defined in Harvard Business Review for AI work content that masquerades as good work but lacks substance. [1] |

## Why slop happens

1. **Averaging.** A language model predicts likely text. Likely text is the
   average of many writers, so it drifts toward common phrases, common
   structures, and safe opinions. Rare, specific, or sharp choices are less
   likely by construction.
2. **Preference training.** Post-training with human feedback (RLHF/DPO)
   rewards answers raters prefer side by side: clear, polite, structured,
   low-risk. Research and practitioner accounts describe the side effects as
   mode collapse, length bias, neutrality, and sycophancy. The model keeps
   sharper voices in its weights but defaults to one house style. [3][4]
3. **Typicality bias in the feedback itself.** Raters tend to prefer typical
   text, and alignment amplifies that preference, narrowing output diversity.
   Doshi and Hauser's creative-writing study is often summarised as: AI raises
   the floor and lowers the ceiling. [4]
4. **Model collapse.** Training later models on earlier AI output loses the
   tails of the distribution first: the rare and surprising examples. What
   remains is the statistically probable middle (Shumailov et al., Nature,
   2024, as summarised in [4]).
5. **Economics.** Generation is now near-free; verification is not. A
   1,000-word article can cost a fraction of a cent to generate, while
   checking it costs a person real minutes. Whoever publishes without
   checking transfers the cost to the reader, reviewer, or maintainer. [1][5]
6. **No ownership.** The model does not know this repo's decisions, does not
   run the code, and does not face the interviewer. It optimises for a
   plausible response, not for a true or useful one, unless a human forces
   grounding with sources, tests, and cuts.

## The human cost

- **Reader time.** In the workslop survey (1,150 US employees, self-reported),
  40% said they had received workslop in the past month and spent on average
  1 hour 56 minutes dealing with each case. Treat the dollar extrapolation
  with caution: it rests on self-reports and an unpublished dataset. The
  direction is still clear. Slop transfers effort from creator to receiver. [1]
- **Reviewer time.** Code slop often compiles and passes lint. The defect is
  that checking it costs more than writing it saved, and the cost lands on
  the reviewer. Insecure templates can also recur across unrelated projects
  because many people prompt the same models. [5][6]
- **Maintainer time.** curl ended its bug bounty in Jan 2026 after real
  security reports fell below 5% of submissions, then saw the share recover
  after the incentive changed. Unchecked AI reports consumed expert triage. [1]
- **Trust.** About half of workslop recipients in that survey saw the sender
  as less creative, capable, and reliable afterwards. In an interview, one
  invented metric can cost the same trust in one follow-up question. [1]
- **Learning.** Recognition is not recall. Reading smooth filler feels like
  learning and produces no answer under pressure. This repo already states
  the antidote: blank-page recall, timed drills, spoken answers.

## How to read the taxonomy

Nine sections, 103 patterns. Each row gives a pattern, a short bad example
(invented here to illustrate, unless a source is cited), why it is slop, a
detection test a contributor can actually run, and how this repo avoids it.

One warning before the tables: no single word proves AI authorship, and no
single pattern is banned in every context. Humans use em dashes, lists of
three, and the word "leverage" in its real sense (negotiating leverage,
financial leverage). The tell is clustering, density, and absence of
substance. Wikipedia's editors make the same point about signs of AI writing:
judge the cluster, not one word. [7][8]

## Taxonomy 1: Text slop (19 patterns)

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Throat-clearing intro | "In today's fast-paced world, databases matter more than ever." | Delays the point; fits any topic, so it says nothing about this one. | Delete sentence 1. If nothing is lost, it was throat-clearing. | Topic files open with the concept and a scenario, not a worldview. |
| Generic filler | "It is important to note that caching is a powerful technique." | Importance is claimed, not shown. No condition, number, or failure. | Highlight every claim. Each needs a number, example, or condition beside it. | What/Why/How/When-NOT structure forces conditions and limits. |
| Hedging pile-up | "This may potentially help in some cases, generally speaking." | Protects the writer, starves the reader. No decision rule survives. | Count may/might/generally/typically per paragraph. Over 2: rewrite with the actual condition. | Interview lines state a position, then the trap states the exception. |
| Decorative vocabulary | delve, tapestry, landscape (figurative), realm, testament, vibrant | Borrowed grandeur. Signals a template, not a thought. [2][7] | Grep the word list in the checklist below. Any hit needs a plain-word replacement test. | Plain verbs: use, check, fix, measure. Technical nouns stay exact. |
| Corporate verbs | leverage, utilize, harness, unlock, elevate, streamline, empower | Inflates simple actions. "Utilize" is "use" wearing a suit. | Replace with use/help/start/improve. If meaning holds, keep the plain verb. Real senses (negotiating leverage) pass. | "Use" by default. Leverage only where bargaining power is the topic. |
| Empty adjectives | robust, seamless, cutting-edge, game-changing, comprehensive, crucial, pivotal | Praise without a measurable property. Robust against what? Seamless for whom? | Ask "measured how?" No answer in the same paragraph means cut the adjective. | Numbers and thresholds instead: latency, row counts, error rates. |
| Rule of three, reflexively | "fast, reliable, and scalable" in every section | Three items feel complete even when the real list has one item or five. [7] | Count comma-triads per page. Keep a triad only if all three items are real and distinct. | Lists match the actual cases: two when two, four when four. |
| Negative parallelism | "It's not just a cache, it's a strategy." | Fake profundity. Sets up a claim nobody made, then knocks it down. [2][7] | Grep "not just" and "not only". Delete the setup; keep only the plain claim. | State the claim once, with its condition. |
| Tacked-on -ing analysis | "..., highlighting its importance in modern systems." | A participle tail that explains significance instead of adding fact. [7] | Grep ", highlighting / showcasing / reflecting / ensuring". Cut the tail; check if a fact remains. | Sentences end on facts. Significance goes in the interview line, spoken plainly. |
| Inflated importance | "stands as a testament to", "plays a pivotal role" | Every topic cannot be pivotal. Inflation destroys priority signals. [7] | Grep testament/pivotal/crucial role. Replace with what the thing actually does. | P0/P1/P2 priority keys carry importance, not adjectives. |
| Vague attribution | "Experts say...", "Studies show...", "widely regarded as" | Authority with no name, date, or link cannot be checked. [7] | Every "studies/experts/research shows" must name who, when, or link a source. | Sources named or linked; anecdotes labelled anecdotal, verify per company. |
| Hallucinated specifics | A confident statistic, API flag, or citation that does not exist | Worse than filler: it teaches a falsehood the reader will repeat. | Spot-check every number and citation against its source before merge. No source, no number. | Honesty rules: never invent metrics, users, revenue, or launch status. |
| Fake depth | Three paragraphs restating the definition in new words | Length impersonates understanding. No mechanism, no failure mode. | Ask "how does it break?" If the text cannot answer, it is fake depth. | Every concept carries a trap and a failure scenario. |
| Summary of summary | Intro summarises, body summarises, conclusion summarises the summary | The reader reads the same claim three times and learns it zero times. | Compare first and last paragraph. If interchangeable, cut one and add a drill. | Exit checklists test recall instead of restating content. |
| Repetition across files | Same generic paragraph pasted into five topic files | Template filling. Each copy drifts out of date separately. | Grep a distinctive 6-word phrase. More than 2 files: link to one home instead. | One home per concept; other files link. Visuals compress, topics teach. |
| Sycophancy | "Great question! You're absolutely right to ask that." | Flattery is a preference-training artefact, not information. [3][4] | Grep great question / absolutely right / excellent point. Delete; answer the question. | Direct tone. Corrections and traps are stated without cushioning praise. |
| Uniform rhythm | Every paragraph 3 sentences, 15-20 words, same shape | Low burstiness reads machine-made and puts readers to sleep. [8] | Read aloud. If the beat never changes for a page, vary sentence and paragraph length. | Mix tables, drills, one-line answers, and scenarios. Short lines land. |
| Em-dash overuse | A dash in every second sentence, doing comma and colon work | One dash is style. A pile-up is a tic, and it hides weak sentence structure. [7][8] | Count per 1,000 words (audit method below). High density: convert most to periods, commas, or colons. | Dashes kept where they earn it. Density is audited, not assumed fine. |
| Listicle sameness | Every section: bold header, colon, one generic sentence, repeat | Formatting impersonates structure. Items are interchangeable. | Shuffle the list items. If order and content do not matter, the list has no logic. | Bold-first bullets only where the bold part is a real label the reader scans for. |

## Taxonomy 2: Code slop (12 patterns)

Code examples in this repo are teaching samples. They must still obey the
rules below, because readers copy them into interviews and projects.

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Over-abstraction | Interface, factory, and adapter for one caller that will never have a second | Pays complexity cost for a future that was invented to look senior. [5] | Count callers. One caller and no test double: inline it. | Smallest design first; abstraction added when a second real case appears. |
| Unused code | Unused imports, dead helpers, parameters nobody passes | Dead code still gets read, reviewed, and maintained. AI output shows elevated unused declarations. [6] | Linter with unused rules on. Zero warnings, or the sample is labelled partial. | Samples are minimal and complete enough to run or trace by hand. |
| Comment slop | `// increment i by 1` above `i++` | Restates the line. Adds reading cost, zero knowledge. | Delete the comment. If the code is still clear, the comment was slop. | Comments explain why, a trap, or a non-obvious constraint only. |
| Narrator comments | `// Now we handle the next step of the process` | The model narrating its own generation into the codebase. [6] | Grep comments starting with Now/Next/Here we. Rewrite as why, or delete. | No narration. Section intent goes in prose outside the code block. |
| Copy-paste patterns | Same 20-line block in four files with renamed variables | Duplication the model did not notice because it lacked project context. [9] | Search a distinctive line. Duplicates get one home and a link or helper. | One canonical sample per pattern; variants state only the delta. |
| Insecure defaults | String-built SQL, `verify=False`, secrets in code, permissive CORS | Insecure templates recur across projects from the same models. [5] | Grep for string interpolation in queries, disabled TLS checks, hard-coded keys. | Parameterised queries, env-based secrets, deny-by-default examples. |
| Swallowed errors | Empty `catch {}`, `except: pass`, catch-and-log-and-continue | Build stays green while the failure hides. Elevated in AI output. [5][6] | Grep empty catch/except blocks. Each must justify itself in a comment or go. | Error paths shown explicitly; traps name the silent-failure version. |
| Happy-path only | No timeout, empty state, race, or retry in the sample | Works in the demo, fails in production, teaches the wrong instinct. [9] | For each sample ask: timeout? empty? duplicate? concurrent? At least one must be handled or named. | Scenarios start from incidents: first 15 minutes, diagnosis, prevention. |
| Fake-done stub | `rate_limit()` that returns True and limits nothing | Claims a control exists when it does not. The most dangerous kind. [6] | Read the body of every function whose name promises enforcement. | If a control is out of scope, the text says so. No pretend implementations. |
| Hallucinated API | A method, flag, or package that does not exist (slopsquatting risk) | Reader copies it; worst case an attacker registers the invented package name. [1] | Verify every API and package name against official docs before merge. | Commands and APIs checked against docs; versions stated where they matter. |
| Generic naming | data, result, item, helper, manager, handler everywhere | Names carry no domain meaning, so the reader must decode every line. | Read only the names aloud. If the story is unclear, rename with domain words. | Domain names from the scenario: invoice, tenant, booking, queue. |
| Weak tests | Tests that assert mocks were called, never the outcome | False confidence. A large share of agent-authored test diffs show weak or no oracle. [6] | Break the code on purpose. If tests still pass, they assert nothing. | Drills have expected answers the reader can check without the solution open. |

## Taxonomy 3: Design and UI slop (12 patterns)

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Purple-blue gradient default | Violet-to-blue hero wash on a product with no violet in its identity | The statistical average of landing pages. Says "AI made this" before a word is read. [2][10] | Screenshot test: could this hero belong to any SaaS? If yes, it belongs to none. | Colour must mean something: topic rooms, status, or hierarchy. Decoration alone fails review. |
| Generic SaaS landing | Centred headline, subhead, two pill buttons, browser mockup, logo strip | One layout applied to every product regardless of what it does. [10] | Cover the logo. Can you tell what the product is? If not, the layout is the message. | The HTML showcase is a study tool: search, timer, flip-cards, print sheet. Function first. |
| Uniform rounded cards | Every block the same radius, same soft shadow, nested in more cards | Sameness destroys hierarchy. Nothing looks more important than anything else. [2] | Squint test: can you rank the three most important elements in 3 seconds? | Density with hierarchy: matrices and ladders where size and position carry priority. |
| Glassmorphism overuse | Frosted translucent panels over blurred blobs, text on top | Contrast drops, text gets hard to read, effect exists because it is easy to generate. [10] | Measure text contrast on the actual background. Below WCAG AA (4.5:1 body) fails. | Translucency only where text contrast still passes; solid surfaces for dense content. |
| Inter everywhere | Same font, same weights, same sizes as every generated site | Not a bad font. A non-decision. Identity and reading purpose never entered. [2] | Ask why this typeface for this content. "Default" is not an answer. | System sans for UI text and a serif display face in the HTML: a stated choice, fast to load, no webfont. |
| Emoji as icons | Rocket, fire, and bulb standing in for navigation and actions | Emoji render differently per platform, carry no precise meaning, and date instantly. | Replace each emoji with its supposed meaning in words. If you cannot, it was decoration. | Emoji in visuals are memory anchors tied to a scene, not UI controls. Buttons use text labels. |
| Emoji spam | An emoji on every heading, bullet, and table cell | Signal drowns. When everything is marked, nothing is. | Count per page (audit below). Each emoji must map to a recall hook or status. | One anchor per room or row group. Density is audited; excess gets cut, not defended. |
| Stock illustration style | Flat faceless figures, 3D blobs, gradient orbs floating nowhere | Fills space without information. The visual equivalent of filler text. | Delete the image. If understanding is unchanged, it was filler. | Diagrams encode structure: trees, ladders, flows, matrices. Metaphors anchor, data carries. |
| Meaningless animation | Everything fades up on scroll; hover tilts on static cards | Motion that teaches nothing and slows reading. Delight mistaken for decoration. | Turn animation off. If nothing is lost, it was decoration. Respect prefers-reduced-motion. | Motion only for state change: flip-cards, timer progress, request journey. Reduced-motion honoured. |
| Invented social proof | Testimonial from a person who does not exist, fake logos, fake counts | Fabrication, not design. One check destroys trust in everything else. [2] | Every name, logo, and count must be real and permissioned, or removed. | No testimonials, no invented users. Honesty rules cover metrics and launch status. |
| Eyebrow-label chrome | ALL-CAPS micro-label above every heading, arrows on every button | Template chrome that imitates editorial design without its judgement. [2] | Count eyebrow labels per page. More than the real sections need: cut. | Labels only where they aid scanning: priority keys, room numbers, status. |
| Shadow and radius soup | Five shadow depths, four radii, borders plus shadows plus glows together | No elevation system, so depth cues contradict each other. | List every radius and shadow value in the CSS. More than a small token set: consolidate. | One radius token and hairline borders in the HTML; shadow reserved for floating layers. |

## Taxonomy 4: Content and SEO slop (8 patterns)

This repo is not an SEO site. These patterns still matter because they are
the same failure in study material: pages made to exist, not to help.

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Scaled thin pages | 100 near-identical pages, one per keyword or town | Google names this scaled content abuse: many pages, little value, however made. [11] | Diff two pages. If only the keyword changed, merge or delete. | One file per topic, written to be studied, not to rank. |
| Summary-of-others content | Article that restates the top five search results | Adds no experience, test, or judgement. Reader must search again. [11] | Name one thing here that is not in the sources. If none, it is a summary. | Scenarios, traps, and drills add judgement the sources do not state. |
| Keyword stuffing | "Best SQL interview questions SQL joins SQL..." | Written for a crawler, unreadable for a person. | Read aloud. Repetition a human would not say gets cut. | Headings name the concept once, the way a candidate would say it. |
| Word-count padding | 2,000 words because "longer ranks better" | Length is not depth. Padding buries the answer. | Cut 20%. If the page improves, it was padded. | Files are long only where coverage demands it, and checklisted. |
| Clickbait headings | "You Won't Believe This One SQL Trick" | Promises what the page cannot pay. Trust cost per click. | Heading must be literally true of the section under it. | Headings are questions or concept names. The trap is labelled trap. |
| Recycled listicle | "10 Tips" with the same ten tips as every other list | Sameness across the web; no selection judgement. | Compare with two other lists. Overlap without new reasoning: rewrite or drop. | Lists are ordered by leverage for this candidate profile, with reasons. |
| Auto-translated filler | Machine-translated pages with no local check | Errors compound; idiom and fact both rot. | A fluent reader spot-checks. No checker, no publish. | Bangla is used deliberately and simply, where it aids memory. |
| Engagement bait | "Comment YES if you agree", fake urgency, rage hooks | Optimises reaction, not understanding. | Ask what the reader learns. If the answer is nothing, cut the hook. | No bait. The only call to action is a drill with an answer. |

## Taxonomy 5: UX slop (10 patterns)

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Dark patterns | Confirm-shaming, hidden unsubscribe, pre-ticked boxes | Tricks the user into what they did not choose. Trust and legality risk. | Would a user who understood the choice still pick it? If not, redesign. | No sign-ups, no tracking asks, no pre-ticked anything in the HTML tool. |
| Modal spam | Newsletter modal, cookie wall, chat bubble, survey, all at once | Interrupts the task the user came for, repeatedly. | First visit: count interruptions before content is usable. Target zero. | Content is usable on load. Search and timer wait until asked. |
| Clutter | Every feature, badge, and banner competing on one screen | Cognitive load with no hierarchy. The user scans, finds nothing, leaves. | 5-second test: state the page purpose and next action. | One job per view: look, recall, check. Density lives inside cheat-sheets by design. |
| Slow by default | Heavy hero video, unoptimised images, framework for a static page | Speed is a feature. Slowness taxes every reader, worst on cheap phones and data. | Load on a mid-range phone profile. Content readable in under 2 seconds, or trim. | Single local HTML file, no webfont, no external requests. Opens offline. |
| Inaccessible by default | Low contrast, no focus state, colour-only meaning, tiny targets | Excludes readers and fails basic craft. Generated UI often skips states. [10] | Keyboard-only pass, contrast check, 44px targets, meaning survives greyscale. | Focus-visible outlines, aria labels, reduced-motion support, text labels beside colour. |
| Missing states | No empty, loading, error, or disabled state designed | The happy path is 20% of real use. The rest looks broken. | List states per component. Any missing state is unfinished, not minimal. | Timer, search, and cards define their empty and done states. |
| Fake urgency | Countdown that resets, "only 2 left" with no stock | Manufactured pressure. A lie with a timer. | Verify the claim against real inventory or dates. Unverifiable means remove. | Deadlines in phases are study plans, labelled as plans, not pressure. |
| Forced account wall | Content locked behind sign-up before any value | Extracts data before earning trust. | Can a new reader get value in the first minute without an account? | Everything readable with no account, locally, offline. |
| Notification nagging | Permission prompts on first load, badge counts with no meaning | Trains users to ignore or block. | Each prompt must follow a user action that makes its value obvious. | No prompts. Review spacing is a suggestion in text, not a nag. |
| Inconsistent patterns | Same action, three different buttons and labels | Users must relearn each screen. Consistency is how interfaces teach. | Audit primary actions: one label, one style, one place. | Same section skeleton in every topic file, so navigation is learned once. |

## Taxonomy 6: Data slop (7 patterns)

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Fake statistics | "87% of interviewers ask this" with no survey | Precision impersonates evidence. The reader repeats a fiction. | Every percentage needs a source, sample, and date, or becomes a range with a caveat. | Anecdotes labelled anecdotal. Salary figures tied to individual ads, re-check live. |
| Invented metrics | Latency, users, or revenue the project never measured | In an interview this is not slop, it is misrepresentation. | Metric must state how it was measured. No method, no metric. | Honesty rules: ranges and order-of-magnitude with method beat fake precision. |
| Vanity metrics | Page views and stars presented as impact | Numbers that go up regardless of value hide the absence of outcomes. | Ask what decision this number changes. None: demote or delete. | Progress measured by exit tests passed, not pages read. |
| Cherry-picked chart | Truncated axis, convenient date range, missing baseline | The chart argues while pretending to report. | Check axis start, range, and baseline. Redraw honestly or remove. | Tables carry raw numbers with units, so readers can recompute. |
| Correlation as cause | "X rose after Y, so Y works" | A story pasted over coincidence. | Name one alternative explanation. If the text cannot, it has not thought. | Trade-offs and failure modes stated beside every recommendation. |
| Stale numbers as current | A 2021 salary band or version default stated as today's | Facts rot. Undated numbers rot invisibly. | Every volatile number carries a date or "check live" note. | Dated research, live-ad re-checks, version-sensitive defaults flagged. |
| Precision theatre | "Improves recall by 43.7%" from a guess | Decimal places borrow laboratory authority for an opinion. | Significant figures must match the measurement quality behind them. | Round numbers for estimates, exact numbers only for exact things. |

## Taxonomy 7: Image and video slop (8 patterns)

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Anatomy errors | Extra fingers, fused hands, melting objects | Diffusion models learn appearance, not structure. Hands expose it first. [12] | Zoom to 100%. Check hands, teeth, text, and object joins before publish. | No generated people. Diagrams and type carry the visuals. |
| Garbled text in image | Signs and labels with almost-letters | Reads as careless at a glance and breaks trust in the whole piece. | Read every word in the image aloud. Any non-word fails the image. | Text stays as text: searchable, printable, translatable. |
| Generic stock scene | Smiling team around a laptop, city skyline at dusk | Could illustrate anything, so it illustrates nothing. | Swap test: if the image fits a rival topic equally well, it fits neither. | Each visual is tied to its room and concept, not a mood. |
| AI video filler | Slow zoom over a generated scene, stock voice, captions restating audio | Minutes of runtime, seconds of content. Made for watch-time metrics. | Transcript test: read the transcript. If it fits on a card, it was a card. | No video. Recall drills replace passive watching. |
| Slideshow listicle | 56 slides, eight ads each, one sentence per slide | Pagination as ad inventory. The reader pays in clicks. [1] | Count facts per screen. One fact per screen with ads is extraction, not publishing. | Dense single views. The reader's time is the budget. |
| Uncanny realism | Almost-photo people with plastic skin and dead eyes | Realism attempted, credibility lost. Worse than honest illustration. | Ask whether a photo, diagram, or nothing serves better. Usually one does. | No realistic generated people or scenes anywhere in the repo. |
| Watermarked or stolen art | Scraped illustration with the artist's mark cropped out | Theft plus sloppiness. Legal and ethical failure in one image. | Provenance check: who made this, under what licence? Unknown means do not ship. | Original diagrams and emoji anchors. No scraped art. |
| Decorative chart image | A chart rendered as a picture with no data table | Unreadable by screen readers, unsearchable, unfixable when wrong. | Data must exist as text beside or under the image. | Matrices are Markdown tables first. The HTML keeps text as text. |

## Taxonomy 8: Documentation slop (9 patterns)

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| README that sells, never shows | Badges, slogans, no install or usage example | Marketing where the manual should be. First-run failure. | New reader test: can they run or use the thing from the README alone? | README states order, method, daily routine, and exit tests. |
| Restating the code | "This function processes the data" above `processData()` | Documentation that adds no why, when, or warning. | Delete the doc. If nothing is lost, it was restatement. | Docs explain trade-offs and traps the code cannot state. |
| Undated, unversioned claims | "The latest version supports..." with no version named | Rots silently. Readers cannot tell if it still holds. | Grep latest/new/recently. Each needs a version or date. | Dated research notes and version-sensitive flags. |
| Copy-pasted vendor text | Official docs pasted in, rebranded as explanation | No selection, no judgement, and it drifts from upstream. | Compare with upstream. Link instead of copying; add only local judgement. | Resources link out. Repo text adds scenarios and interview framing. |
| Orphan pages | Files nothing links to, describing features that moved | Dead docs mislead more than missing docs. | Link check plus orphan check on every restructure. | Every topic and visual is linked from the README and its pair file. |
| TODO graveyard | TODO/FIXME/HACK comments with no owner or date | Promises nobody tracks, shipped as if they were notes. | Grep TODO/FIXME. Each needs an owner and a date, or deletion. | Open items live in checklists with exit tests, not buried comments. |
| Changelog theatre | "Various improvements and bug fixes" every release | Says nothing while performing maintenance. | Each entry names a user-visible change, or the release says plainly that there is none. | Changes described by what the reader can now do. |
| Example that does not run | Sample code with invented flags, never executed | The reader's first experience is an error they blame on themselves. | Run every sample, or label it pseudocode. No third option. | Samples are runnable or explicitly framed as traces and drills. |
| Glossary of the obvious | Defining "database: a place where data is stored" | Filler that insults the reader and pads the page. | Define only terms the reader must distinguish from a near neighbour. | Definitions earn their place by contrast: join vs union, authn vs authz. |

## Taxonomy 9: Learning, bilingual, workslop, second-order design (18 patterns)

Added 2026-12-27 after a research pass over the wider slop literature
[17][18][19]. The first eight taxonomies cover writing, code, design,
content, UX, data, image, and documentation. Four kinds were missing
or only implied, and two of them are this repo's home ground: learning
material and Bangla-English text. A repo can pass every grep above and
still fail as teaching.

### Learning-content slop

Volume impersonating curriculum. The page count grows, recall does not.

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Definition-example-summary loop | Every topic: define it, one toy example, restate the definition | Recognition feels like learning. Under a follow-up question there is nothing to retrieve. | Cover the page. Can the reader answer "why" and "when not" aloud? If the page never asked, it never taught. | Predict-before-reading prompts, traps, and exit checklists that test recall instead of restating. |
| MCQ with joke distractors | "What does SQL stand for? A) Structured Query Language B) Banana" | A gate everyone passes measures nothing and certifies false mastery. | Read only the wrong options. If a candidate who knows nothing can eliminate them, the gate is theatre. | Distractors are real traps: the plausible wrong answer an interviewer expects to hear. |
| Blocked-only practice | 40 join questions in a row, then 40 index questions | Blocked practice feels smooth and retains badly; the exam interleaves. Method selection is never trained. | Check drill order. If the reader always knows which technique the next question wants, selection is untested. | Mixed drills across modules, labelled hard on purpose, with the reason stated. |
| Completion as mastery | "You finished 80% of the roadmap" with no retrieval check | Progress bars reward page views. Khan Academy separates mastery points from effort points for this reason. [17] | Ask what the percentage predicts. If it predicts pages seen, rename it or gate it. | Poster and block checkboxes mean "can say it without looking"; effort and mastery stay separate. |
| Scaffolding that never fades | Every problem fully worked, forever | Worked examples help novices and hinder experts (expertise reversal). Permanent scaffolding trains dependence. | Find a problem the reader must solve with steps removed, then blank. None means no fading. | Worked, then completion (steps blanked), then blank-page recall, per pattern. |

### Bilingual slop (Bangla-English)

Translation as decoration. The Bangla looks inclusive and teaches less.

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Purist translated terms | Inventing a Bangla coinage for "cache" or "deadlock" that no practitioner says | The interviewer will say the English term. Training a word nobody uses wastes the one recognition moment that matters. | Would a Dhaka engineer say this word in a standup? If not, keep the English term. | English term stays; Bangla carries intuition, example, and trap. Transliteration plus explanation beats coinage. |
| Bangla set too small | Bangla body at 13-14px, line-height 1.4, copied from Latin settings | Bangla marks sit above and below the line; Latin sizes and leading make it cramped and hard to read. [19] | Measure: Bangla prose under 16px or under 1.7 line-height fails. | 17-18px, line-height 1.7-1.8, `lang="bn"`, Hind Siliguri / Noto Sans Bengali. Rules in DESIGN.md. |
| Faux italic and letter-spacing | Italic Bangla, or tracked-out Bangla micro-labels | Bangla has no italic tradition; synthesis slants it. Letter-spacing breaks conjuncts and the headline stroke. | Grep CSS for italic or letter-spacing applied to Bangla blocks. Any hit fails. | Emphasis by weight or colour. Letter-spacing 0 for Bangla, always. |
| Random mid-sentence switching | Half a clause in Bangla, three English words, back to Bangla, no pattern | Switching has a real cognitive cost; it pays only at concept boundaries where each language does a defined job. [19] | Mark every switch. Each must sit at a term, clause, or spoken-line boundary with a reason. | Fixed pattern: English term, Bangla intuition, English spoken line. |
| Bangla summary that adds nothing | Bangla paragraph that machine-translates the English above it | Doubles reading time, adds no intuition, example, or trap. Decoration in a second language. | Delete the Bangla. If a Bangla-first reader loses nothing the English did not say, rewrite or cut. | Bangla blocks carry the analogy, the trap, or the memory hook the English states formally. |

### Workslop

Named in Harvard Business Review, September 2025: AI work content that
looks finished and shifts the checking cost to the receiver. [1][17]
This repo's version: a polished file the reader must verify before
trusting, which is the opposite of study material.

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Finished-looking, unverified | Clean tables, confident numbers, no source, no date | The reader pays the verification cost, or worse, skips it and repeats an error to an interviewer. | Pick three claims at random. Each must trace to a source, a runnable example, or an "unverified" label. | Source-or-unverified labelling; volatile numbers dated; anecdotes labelled anecdotal. |
| Uncertainty hidden | One flat answer where the honest answer is "depends on isolation level and version" | Confidence is cheap to generate and expensive to be wrong about in a follow-up question. | Search for absolutes (always, never, guarantees). Each needs its condition beside it. | Traps and when-not conditions are structural, in every topic skeleton. |
| Effort asymmetry as workflow | "AI drafted 30 pages, review them" handed to one human | Generation is near-free, checking is not. Volume without checking capacity is how slop ships. | Compare pages produced per day with pages actually read whole. If production wins, slow production. | Small checked batches, lint plus read-aloud, unknowns reported as unknowns. |

### Second-order design slop

Avoiding the first-order defaults (purple gradients, glass, neon) by
walking into the tasteful escape kit every model now produces instead:
cream with terracotta serif, near-black with acid green, broadsheet
hairlines, identical SaaS cards, template chrome. [18] The escape
converged too. DESIGN.md holds this repo's defence: derive from the
subject, then test each element.

| Pattern | Example | Why it is slop | Detection test | How this repo avoids it |
|---|---|---|---|---|
| Cream-and-terracotta editorial | `#F4F1EA` background, terracotta accent, serif headline, on any product | It signals "not AI slop" the way purple once signalled "modern". Same default, new paint. | Convergence test: would this palette fit a bakery, a fintech, and this repo unchanged? Then it fits none. | Warm paper light theme exists for print and daylight, paired with amber study-marker, recorded as a watch item in DESIGN.md. |
| Black-and-acid terminal cosplay | Near-black page, acid green mono labels, for a non-terminal product | Borrows hacker credibility the content has not earned. | Purpose test: name the study task the acid green performs. None means costume. | Dark theme is lamplight-neutral grey with amber; mono is for code and numbers only. |
| Broadsheet cosplay | Hairline rules, zero radius, newspaper columns for dense tables | Imitates editorial judgement without doing it; zero radius and hairlines everywhere flatten hierarchy. | Squint test for the three most important elements. Broadsheet chrome makes everything equal. | Radius and border tokens with stated jobs; hierarchy by weight, colour, spacing first. |
| Template chrome | ALL-CAPS eyebrows, `01 / 02 / 03`, mono micro-labels, arrow on every link, one accented headline word | Chrome that imitates a design system. Each piece is small; together they announce a template. [18] | Count eyebrows and decorative numbers per page. Each must name the scanning job it does. | Recorded as debt in DESIGN.md where it exists in the HTML; block labels kept for scanning, hero eyebrow and accented word flagged for removal. |
| Identical rounded SaaS cards | Every block the same card, radius, and soft shadow, nested | Sameness destroys ranking. The reader cannot tell a trap from a footnote. | Rank three elements in three seconds. Cards that all look alike fail. | Posters are one surface with an internal grid; semantic colour and position carry rank. |

### The two tests that catch what lists miss

Ban-lists age. Structural tells outlive vocabulary, and second-order
defaults replace first-order ones. Two tests from the 2026 anti-slop
literature generalise better than any list [17][18]:

- **Purpose test.** One honest sentence why this element, sentence, or
  section serves this repo's reader: interview recall, Bangla
  comprehension, one-glance density. No sentence, no ship.
- **Convergence test.** The same technique across unrelated sections,
  or an element that would fit any product unchanged, is a default
  repeating itself. Change it, or state the reason it repeats.

A single tell with a product reason passes. A cluster of tells with no
reason is slop, whatever the vocabulary. That is also why the linter
below reports density and clustering, not verdicts.

### Coverage map: research taxonomy to this file

The 2026-12-27 research report distilled 14 slop types. [17] Where
each is covered here, so gaps are visible rather than assumed away:

| # | Research type | Covered in |
|---|---|---|
| 1 | Writing: vocabulary | Taxonomy 1 (decorative vocabulary, corporate verbs) |
| 2 | Writing: structure | Taxonomy 1 (rule of three, negative parallelism, -ing tails, uniform rhythm) |
| 3 | Writing: puffery | Taxonomy 1 (inflated importance, empty adjectives, vague attribution) |
| 4 | Chatbot | Taxonomy 1 (sycophancy) plus Taxonomy 9 workslop; opener/closer flattery banned by the same rows |
| 5 | Code | Taxonomy 2 |
| 6 | Design, first-order | Taxonomy 3 |
| 7 | Design, second-order | Taxonomy 9, plus DESIGN.md verdict table |
| 8 | UX | Taxonomy 5 |
| 9 | Content / SEO | Taxonomy 4 |
| 10 | Image | Taxonomy 7 |
| 11 | Data | Taxonomy 6 |
| 12 | Learning-content | Taxonomy 9 |
| 13 | Bilingual | Taxonomy 9, plus DESIGN.md Bangla rules |
| 14 | Workslop | Taxonomy 9, plus Origin and Human cost above |

Documentation slop (Taxonomy 8) is this repo's own addition; the
research table folds it into content and workslop.

## Steal-this principles, applied

Mechanics borrowed from products with measured or well-documented
craft, ranked by expected impact for this repo, with honest status as
of 2026-12-27. "Partial" means present in one surface, missing in
another. Sources in [17].

| Principle (source) | Status here | Evidence / next step |
|---|---|---|
| Retrieval before explanation (Anki, testing effect) | Partial | Flip-cards and 60-second timer in HTML; topic files use drills and exit checklists. Predict-first prompts are not yet uniform. |
| Spaced review queue (Anki FSRS, simplified) | Partial | Day 0/1/3/7/21 spacing stated in study method; HTML streak counts study days. No per-card due dates yet. |
| Mastery gate separate from effort (Khan Academy) | Partial | Poster/block checkboxes mean "say it without looking"; no MCQ gate with trap distractors yet. |
| Worked, completion, blank fading (Sweller, Brilliant) | Partial | Worked scenarios and blank-page recall exist; completion versions with steps removed are rare. |
| One-glance poster, small multiples (Tufte, ByteByteGo) | Applied | Twelve posters, one grid, direct labels, print CSS. Rules codified in DESIGN.md. |
| Pattern grouping and prerequisite order (NeetCode, roadmap.sh) | Applied | Phases 0-3, master map, topic order stated once in README. |
| Keyboard-first search (Linear) | Applied, adapted | `/` search, `j`/`k` posters, shortcuts printed on page. No Cmd+K palette; search covers the job at this size. |
| Constrained design tokens (Refactoring UI, Apple HIG) | Applied | DESIGN.md scales and token list matched to the HTML; drift recorded as debt. |
| Anti-slop linter (ban-lists, density) | Applied | `scripts/anti-slop-lint`, stdlib Python, exit code plus report. First run in the audit below. |
| Diagram chosen by relationship (Mayer, Tufte) | Applied | Matrix, ladder, tree, and flow visuals per topic; rule stated in DESIGN.md. |
| Bangla intuition layer (translanguaging) | Applied, one debt | Bangla summaries with toggle and `lang="bn"`; summary size under the 17px floor, flagged in DESIGN.md. |
| Streak without guilt (Duolingo, de-dark-patterned) | Partial | Streak counts study days in HTML; no freeze, no wager, no shaming copy. Freeze is the next addition if streaks matter. |
| Mistake replay before close (Duolingo) | Not yet | Missed drill items are not re-asked in new wording at session end. |
| Interleaved mixed drills (Bjork, Rohrer) | Partial | Question bank mixes topics; a labelled mixed mode with the reason stated is not yet explicit. |
| Pressure mock with rubric (Hello Interview) | Partial | Phase 3 mocks and hostile follow-ups exist; timed rubric scorecard is not yet a single surface. |
| Story bank and project-defence ledger | Applied | Behavioural stories and decision/alternative/cost defence tables. |
| Runnable examples, consistent naming (Stripe docs) | Partial | Commands and queries in code blocks, glossary as naming law; not every sample has expected output. |
| Progressive disclosure (Notion, Stripe) | Applied | Poster details elements, Bangla toggle, surface first and depth on demand. |
| Memory-palace route for ordered lists (method of loci) | Applied | Twelve posters as a fixed route with room anchors in visuals. |
| Speed as a feature (Linear) | Applied | Single HTML file, no framework, no webfont, works offline. |
| Empty, error, done states (Nielsen) | Partial | Search no-results, timer finished, mastered-block states exist; gate-failed state arrives with MCQ gates. |
| Colour as signalling only (Mayer) | Applied | Trap/when/careful/say semantics, legend once, greyscale-safe labels. |
| Source-or-unverified labels (anti-data-slop) | Applied | Honesty rules, dated volatile numbers, this file's audit method. |

## Detection checklist

Run this before merging any substantial change. Grep first, then read.
Exclude this file from grep counts: it contains the banned words as examples.

Start with the linter, which automates the counts below and excludes
this file and DESIGN.md on its own:

```bash
scripts/anti-slop-lint          # readable report, exit 1 if flags raised
scripts/anti-slop-lint --json   # per-file counts for audit tables
```

It checks ban-list words, hype adjectives, negative parallelism,
em-dash density, rule-of-three proxy, bold-bullet share, emoji
density, and purple/violet gradients in HTML. Thresholds are review
triggers, not verdicts: read every flagged file in context. The
manual greps below remain for spot checks and patterns the linter
does not cover.

### Grep-able word and phrase list

```bash
# Buzzwords and decorative vocabulary (review every hit in context)
grep -RInE '\b(delve|tapestry|landscape|realm|testament|vibrant|myriad|plethora)\b' \
  --include='*.md' --include='*.html' topics visuals *.md
grep -RInE '\b(leverage|utilize|harness|unlock|elevate|streamline|empower|foster|underscore|showcase)\b' \
  --include='*.md' --include='*.html' topics visuals *.md
grep -RInE '\b(robust|seamless|cutting-edge|game-chang\w+|comprehensive|crucial|pivotal|innovative|revolutionary|transformative|holistic)\b' \
  --include='*.md' --include='*.html' topics visuals *.md

# Stock phrases
grep -RInE "in today's|fast-paced|important to note|when it comes to|in conclusion|furthermore|moreover" \
  --include='*.md' --include='*.html' topics visuals *.md
grep -RInE 'not (just|only)\b[^.]{0,60}\bbut\b|stands as|plays a .* role|experts say|studies show' \
  --include='*.md' --include='*.html' topics visuals *.md
grep -RInE ', (highlighting|showcasing|reflecting|ensuring|fostering)\b' \
  --include='*.md' --include='*.html' topics visuals *.md

# Code and docs hygiene
grep -RInE 'TODO|FIXME|HACK' --include='*.md' --include='*.html' topics visuals *.md
grep -RInE 'gradient|backdrop-filter|blur\(' visuals/masterclass-visual.html
```

Density checks (counts alone mislead; divide by words):

```bash
# Em dashes per file, with words, so density can be computed
for f in *.md topics/*.md visuals/*.md visuals/*.html; do
  printf '%s emdash=%s words=%s\n' "$f" "$(grep -o '—' "$f" | wc -l)" "$(wc -w < "$f")"
done
```

Working thresholds for this repo, as review triggers rather than hard bans:

- Any buzzword hit: justify in context or replace with the plain word.
  Legitimate technical senses pass (mutex unlock, cross-realm, negotiating
  leverage, noise-robust with a stated condition).
- Em dashes above roughly 8 per 1,000 words in prose: read the file and
  convert the weakest third to periods, commas, or colons. Tables and
  cheat-sheets run denser by nature; judge them separately.
- Emoji: every emoji maps to a memory anchor, room, or status. Unmapped
  emoji are decoration and get cut. Count per file; a rising count with no
  new anchors is a regression.
- Gradients, blur, and shadows in HTML: each instance states its job
  (hierarchy, state, legibility) or is removed.

### Manual checks grep cannot do

- [ ] Read the change aloud. Mark every sentence you would not say to a person.
- [ ] Delete-first pass: remove 10% of the words. If it reads better, keep cutting.
- [ ] Claim check: every number, citation, API, and default verified at source.
- [ ] Example check: at least one concrete scenario, command, or failure per concept.
- [ ] Follow-up check: could a reader answer "why?" and "when not?" from this text?
- [ ] Shuffle check: list items and sections have a real order, not a template order.
- [ ] Swap check: visuals and examples fit this topic specifically, not any topic.
- [ ] State check (UI): empty, loading, error, disabled, focus, reduced-motion.
- [ ] Keyboard and contrast check for any HTML change.
- [ ] Honesty check: no invented metric, user, testimonial, launch, or citation.

### A note on AI detectors

Do not use an AI detector score as a merge gate. Detectors measure
predictability, not authorship or quality. Early tools flagged non-native
English writers at very high false-positive rates, and OpenAI withdrew its
own classifier in 2023 for low accuracy. Newer detectors do better on long,
unedited text and worse on short, edited, or mixed text. [13] This repo
judges the work, not the tool: checked facts, concrete examples, and text a
human has cut and can defend. A detector cannot tell slop from substance.
The checklist above can.

## UI/UX principles: benchmarks and where they apply here

Borrowed from products known for craft. Each principle is stated plainly,
with where it already applies in this repo and where the repo must watch
itself. Secondary summaries were used for Linear and Stripe; Apple's
principles are from its own Human Interface Guidelines. [14][15][16]

| Benchmark | Principle worth stealing | Applied in this repo | Watch-out |
|---|---|---|---|
| Linear | Design for someone specific; opinionated defaults; plain language, no invented jargon; hierarchy through structure, not decoration. [15] | One candidate profile, one order of study, P0/P1/P2 defaults, same skeleton per topic. | Density must stay structured. A wall of equal-weight facts is clutter wearing a Linear costume. |
| Stripe docs | Task-first pages, copyable working examples, predictable navigation, numbers set so they can be scanned and compared. [15] | Commands and queries in code blocks, tables with units, topic order stated once in the README. | Examples must run or be labelled. A broken sample breaks the whole contract. |
| Apple HIG | Be clear and direct; every element earns its place; include just what is necessary; simplicity is not minimalism; design for everyone, accessibility from the start. [14] | Focus-visible states, aria labels, reduced-motion, text labels beside colour in the HTML tool. | Cheat-sheet density fights clarity. Hierarchy, not deletion, is the fix: rank, group, space. |
| Duolingo | One question at a time, immediate feedback, visible progress, short sessions that build a habit. [16] | 60-second recall timer, flip-cards, Day 0/1/3/7/21 review spacing, exit checklists as progress. | Gamification must serve recall. Streaks or badges with no learning value would be UX slop here. |
| Notion | Blank-page calm, modular blocks, progressive complexity: simple surface, power underneath, templates as scaffolding. [16] | Markdown blocks that compose: concept, scenario, drill, checklist. Readers enter at any depth. | Flexibility without a default path becomes a blank-page problem. The README order is the scaffold. Keep it. |

The tension to manage: this repo is deliberately dense (cockpit-grade
cheat-sheets) and deliberately plain (no decoration without a job). Both
can hold only if hierarchy does the work. When a visual feels busy, the fix
is ranking and grouping first, cutting second, decorating never.

## Audit method and results

Method, so any contributor can repeat it:

1. Scope: root `*.md`, `topics/*.md`, `visuals/*.md`, and
   `visuals/masterclass-visual.html`. Exclude `ANTI-SLOP.md` itself, which
   lists banned patterns as examples.
2. Count pattern hits per area with the grep commands above. Record raw
   counts and words per area, so density per 1,000 words can be compared
   across areas of very different size.
3. Read every buzzword hit in context. Classify as slop, legitimate
   technical sense, or borderline. Counts without this step overstate the
   problem: "unlock" in a mutex table is not slop.
4. Em dashes and emoji: report count and density per file, then judge
   prose, tables, and cheat-sheets separately. High density is a review
   trigger, not a verdict.
5. HTML: count gradient, blur, shadow, and radius usage; check font stack,
   focus states, aria attributes, and reduced-motion support by reading
   the CSS, not only by counting.
6. Rule-of-three and bold-first bullets: use rough proxies (comma-triads,
   bullets opening with bold) and label them proxies. They indicate where
   to read, not what to delete.

First measured audit, run 2026-12-27 with `scripts/anti-slop-lint`
(new in the same change; before it, these checks were manual greps and
no counts were recorded, which is how the placeholder above survived).
Scope as defined in step 1: 12 root files (19,529 prose words),
12 topic files (109,528), 15 visual files including the HTML
(97,973). An `extras/` directory appeared during the audit from
parallel work; the linter scans it, this table does not, and its
numbers belong to the next audit. Counts below are the post-change
state. The change itself edited no content files, and ANTI-SLOP.md
and DESIGN.md are excluded from scanning, so pre-change and
post-change content counts are identical. What changed: taxonomy
85 to 103 patterns, a design system in DESIGN.md, and a linter that
makes the next audit one command. Flags are open work, recorded, not
silenced.

| Pattern | Root *.md | topics/ | visuals/ (md+html) | Verdict after context read |
|---|---|---|---|---|
| delve / tapestry / landscape (figurative) | 0 | 0 | 0 | Clean. Full ban-list total is 10 hits in scope, listed below. |
| leverage / utilize / harness / unlock / elevate | 0 | 0 | leverage 6, unlock 2 | Leverage is negotiating leverage in salary material: legitimate sense, passes. Unlock: mutex lock/unlock passes; "stateless is the unlock" is borderline noun use, one instance, fix opportunistically. |
| robust / seamless / cutting-edge / game-changer | 0 | 0 | robust 1 | "Noise-robust STT" with accent context: measured property, passes. No seamless or game-changer anywhere. |
| furthermore / moreover | 0 | 0 | 0 | Clean. One "additionally" in topics/sql.md, plain connector in a trap note; acceptable, watch density. |
| "in today's" / "important to note" / fast-paced | 0 | 0 | 0 | Clean by grep. |
| not just X but Y | 0 | 0 | 0 | Clean. Negative parallelism detector found zero in 227,030 prose words. |
| Em dashes (count and per 1,000 words) | 68, 3.48/1000 | 692, 6.32/1000 | 601, 6.13/1000 | Area averages pass the 8/1000 trigger; 11 files individually exceed it (worst: HTML 14.83, master-map 12.37, sql-and-schema 12.07). Table-heavy files run denser by nature, so each flagged file needs a read, not a blanket cut. Open work. |
| Emoji (count, mapped to anchors?) | 0 | 59 | 2,186 | Visuals use emoji as room and row anchors by design; 9 visual files exceed the 20/1000 density trigger (worst: visuals/README 49.34, real-world-scenarios 45.05). Mapping was spot-checked, not verified emoji by emoji. Open work: confirm each maps to an anchor or cut it. |
| Rule-of-three proxy (comma triads) | 7 | 141 | 16 | Proxy only. Topics density 1.29/1000 is under the 6/1000 trigger; triads there are mostly real three-case lists. No action without a read. |
| Bold-first bullets | 7/459 (2%) | 215/798 (27%) | 0/376 | One file flagged: topics/behavioral-hr.md 183/245 (75%). Bold labels there are question stems, which aids scanning, and the density still risks soup. Review that file's bullet structure. |
| HTML gradients / blur / violet palette | n/a | n/a | 1 SVG linearGradient (green-amber-blue route), 1 backdrop blur (mobile topbar), 0 purple/violet | Passes. Gradient encodes route direction; blur is one sticky bar. Second-order chrome debt (eyebrows, accented hero word) is recorded in DESIGN.md. |
| HTML font stack (Inter or stated choice?) | n/a | n/a | Hind Siliguri / Noto Sans Bengali, Georgia serif, system mono; Inter absent | Stated choice, tied to Bangla rendering and offline use. Bangla summary size under the 17px floor is recorded debt in DESIGN.md. |
| TODO / FIXME / HACK (grep) | 0 | 0 | 0 | Clean outside this file's examples. |

Linter result on the scoped tree plus `extras/`: exit 1, 19 files
flagged, all for em-dash density, emoji density, or the one
bold-bullet file. No file flagged for ban-list density, negative
parallelism, triads, or purple gradients. Exit 1 is the honest state:
the flags name reading work, and the next audit should show them
falling because files were read and cut, never because thresholds
moved.

Audit date: 2026-12-27. Auditor: Monty (subagent), method above,
`scripts/anti-slop-lint` plus context greps. Commit audited: working
tree, uncommitted, with parallel edits in flight; re-run the linter
at merge time and update this table if counts moved.

Final audit addendum, 2026-12-27 (whole repo, after the 18-topic /
20-poster / 20-track expansion): linter scanned 85 files, 548,972
prose words. Ban-list 18 (leverage 16, realm 1, unlock 1), hype 2
(comprehensive 1, robust 1), negative parallelism 0, purple/violet
gradients 0, triads 542, em dashes 1301 (2.37/1000), emoji 3113
(5.67/1000), bold-first bullets 739/4007 (18%). Two real hits were
fixed in this audit: "additionally" in topics/sql.md and "stateless
is the unlock" in visuals/devops-production.md. Every remaining
ban/hype hit was read in context and is a legitimate sense:
leverage as seniority scope, negotiating leverage, or product
leverage; unlock as mutex lock/unlock; realm as cross-realm;
robust as noise-robust STT; comprehensive quoting the original
instruction in INSTRUCTIONS-CHECKLIST.md. Eighteen files still cross
density triggers: 13 visuals for emoji (mapped memory anchors by
design, worst visuals/README 49.62/1000), 3 for em-dash density
(topics/devops-production 9.9, visuals/beyond-technical 9.37,
visuals/global-interview 8.94 per 1000), and 2 topics for
bold-bullet share (bangladesh-interviewer 80%, behavioral-hr 75%,
where bold parts are script/question labels). These flags stay open
reading work; thresholds were not moved and the linter still exits 1.

## Rules for future contributors and AI editors

1. **Ground before you write.** Read the existing file first. Match its
   skeleton, priority keys, and tone. Do not import a generic template.
2. **No unchecked claims.** Every number, citation, API, default, and
   version is verified at source in the same session it is written, or it
   is written as a range, an anecdote, or not at all.
3. **Concrete beats smooth.** Prefer a scenario, command, threshold, or
   failure mode over a polished general sentence. If a paragraph could
   appear in any repo, it does not belong in this one.
4. **Cut first, then polish.** Draft, delete 10%, read aloud, then fix
   wording. Fact-check before style-check.
5. **Plain words by default.** Use, check, fix, measure. Buzzwords from
   the grep list need a context justification a reviewer can see.
6. **One home per concept.** Link, do not copy. Duplicated text drifts
   and doubles the audit surface.
7. **Design earns its place.** Colour, emoji, motion, and shadow each
   state their job: hierarchy, memory anchor, state, or legibility.
   Decoration with no job is removed, however good it looks.
8. **Accessibility is not a later phase.** Contrast, focus, keyboard,
   labels, and reduced-motion ship with the change, not after it.
9. **AI drafts, humans decide.** AI may research, draft, and audit. A
   human reads the final text whole, runs the checklist, and owns every
   claim. Never publish an unreviewed first draft. That is the definition
   of slop this file exists to prevent.
10. **Say what you did not check.** Unknowns are reported as unknowns.
    A clean-looking summary over unverified work is data slop about the
    work itself.

## Sources

[1] What is AI slop? Meaning, origin and examples. Zedar.
https://zedar.host/blog/ai-slop
Definition, Willison framing, word-of-the-year record, workslop survey,
curl bug bounty, slopsquatting, generation costs.

[2] The Anti-AI-Slop Toolkit. AI Creators Roundtable.
https://www.aicreatorsroundtable.com/resources/anti-ai-slop/
Writing and design tells, current design clusters, seven human rules.

[3] RLHF and alignment: industry literature sweep (unslop research notes).
https://github.com/mohamedabdallah-14/unslop/blob/HEAD/docs/research/02-rlhf-and-alignment/B-industry.md
Preference aggregation, sycophancy, length bias, mode collapse.

[4] Model collapse: is AI leading to a dull average? ai.nl.
https://www.ai.nl/en/articles/model-collapse-ai-dull-average
Shumailov et al. on model collapse, RLHF standardisation, Doshi and Hauser.

[5] AI Slop in Code: The Cost Lands on the Reviewer. Capital and Compute.
https://capitalandcompute.net/blog/ai-slop-in-code/
Review cost transfer, insecure templates recurring across projects.

[6] Is AI Generating a World of Code Slop? Luis Mori.
https://luismori.dev/article/is-ai-generating-a-world-of-code-slop/
Evidence review: complexity, weak test oracles, security as separate axis.
See also: When Code Is Cheaper to Produce Than to Justify, Ben Rombaut.
https://www.benrombaut.ca/blog/20260626_ai_slop_phase_transition/

[7] Signs of AI writing, summarised from Wikipedia's editor-maintained guide.
https://meloncheck.com/guides/signs-of-ai-writing/
Inflated importance, -ing tails, vague attribution, rule of three, clusters
over single words. See also:
https://hivly.com/blog/signs-of-ai-writing-9-tells-an-editor-cuts-with-fixes

[8] ai-slop-detection skill catalogue.
https://skills.lc/kometolabs/agent-skills/kometolabs-agent-skills-skills-ai-slop-detection-skill-md
Buzzword list, code and UI tells. See also the practitioner's checklist:
https://claudecode.directory/skills/sahilkargutkar/web-ai-slop/web-ai-slop

[9] AI Slop in Code: A Systematic Approach to Reviewing AI-Generated Code.
FutureCraft. https://futurecraft.pro/blog/ai-slop-code-review-methodology/
Happy-path-only code, architectural drift, missing project context.

[10] anti-slop-design: 12 AI slop anti-patterns.
https://github.com/wwewtech/anti-slop-design
Gradient blobs, cookie-cutter cards, emoji as icons, missing states.

[11] Does Google penalize AI content? Summary of Google Search Central
guidance and the scaled content abuse spam policy.
https://promptlyfound.com/geo/ai-content-and-google
See also: https://adfluens.io/blog/does-google-penalize-ai-content/

[12] Why does AI art screw up hands and fingers? Britannica.
https://www.britannica.com/topic/Why-does-AI-art-screw-up-hands-and-fingers-2230501

[13] Are AI Detectors Accurate? What the Studies Really Show.
https://seorocket.ai/blog/are-ai-detectors-accurate/
Detector limits, false positives for non-native writers, withdrawn classifier.

[14] Design principles. Apple Human Interface Guidelines.
https://developer.apple.com/design/human-interface-guidelines/design-principles#new_tab

[15] Linear design principles (secondary summary).
https://www.claudepluginhub.com/skills/tylergibbs1-tyler-skills/linear-design-principles
Design-system sources summary covering Stripe and Linear:
https://awesomeds.yumaker.studio/en/sources

[16] UI/UX design examples: Duolingo and Notion.
https://www.startdesigns.com/blog/ui-ux-design-examples/

[17] World-best learning UX and anti-slop research report, read
2026-12-27 (index sources only, no live verification; practitioner
catalogues flagged as secondary synthesis inside it). Slop taxonomy
of 14 types, steal-this mechanics, Tufte and Mayer rules, bilingual
typography. Kept with the repo research notes:
research_notes/world-best-learning-ux-anti-slop-20261227-0655/report.md
Key sources inside it: https://w.n14n.dev/ai-slop/ (Shaib et al. and
Kommers et al. definitions, workslop, code-slop studies),
https://selwynuy.dev/docs/writing-without-ai-slop (ban-list),
https://www.telltale-ai.com/blog/how-to-spot-ai-writing (Wikipedia
signs distilled).

[18] Second-order design defaults and the purpose/convergence tests.
https://github.com/funboy322/avoid-ai-design/blob/HEAD/references/ai-tells-catalog.md
https://funnelslayer.com/skills/s/muris11/anti-ai-slop/antislop-master
Cream-and-terracotta, black-and-acid, broadsheet, SaaS cards, and
template chrome as the converged escape kit.

[19] Bangla-English bilingual learning and typography.
https://dhakadata.com/blog/bangla-fonts-website
https://www.tithimondal.in/blog/bengali-typography-in-ui-and-logo-design
https://www.mdpi.com/2226-471X/8/3/194 (translanguaging review:
evidence modest, causal claims weak; bilingual rules here are
reasoned synthesis, labelled as such in DESIGN.md).
