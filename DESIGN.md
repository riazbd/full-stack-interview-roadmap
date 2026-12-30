# Design System

## বাংলা: সহজ করে বললে

এই repo-র ডিজাইন সাজানোর জন্য না। কাজ তিনটা: ইন্টারভিউর চাপের মধ্যে
মনে পড়া, বাংলায় বুঝে ইংরেজিতে বলা, আর এক নজরে পুরো টপিক দেখা।

তাই প্রতিটা রঙ, ফন্ট আর ফাঁকের পেছনে কারণ থাকতে হবে।
কারণটা এক লাইনে বলতে না পারলে সেটা বাদ।

- রঙ মানেই অর্থ: লাল = ফাঁদ, সবুজ = কখন ব্যবহার করবে,
  কমলা = সাবধান, নীল = ইন্টারভিউতে বলার লাইন।
  হলুদ (yellow) মানে শুধু একটা কথা: "আপনি এখন এখানে"।
- বাংলা লেখা ছোট হবে না: 17–18px, লাইনের ফাঁক বেশি।
  ইংরেজি term ইংরেজিতেই থাকবে, কারণ ইন্টারভিউয়ার ওই শব্দটাই বলবে।
- পোস্টারের জায়গা বদলাবে না। কোন জিনিস কোথায় আছে,
  সেটাই মনে রাখার একটা অংশ।

সুন্দর দেখানো দ্বিতীয় কাজ। প্রথম কাজ: প্রশ্ন শুনে উত্তর মনে পড়া।

## English: where this design comes from

Every visual decision in this repo must trace back to one of three
inputs. If it traces to none of them, it came from a template, and it
goes.

1. **The interview room.** The reader is preparing to be questioned.
   Follow-up questions ("why?", "when not?", "give an example") decide
   the outcome, so the design foregrounds traps, conditions, and one
   spoken line per concept. Calm surfaces, high contrast, no visual
   shouting: the page should lower pressure, then test recall.
2. **Bangla intuition, English terms.** The interviewer says "deadlock",
   "cache", "left join". Those words stay in English. Bangla carries
   the intuition, the example, and the trap. Translating the term away
   would train the reader for a conversation that will never happen.
3. **Density with hierarchy.** One poster per topic, readable in one
   glance and findable in under five seconds. Density is for posters
   and laptop tables only. The app shows one thing at a time.

What this rules out by construction: the first-order defaults (purple
gradient hero, gradient text, glass panels, neon glow, aurora blobs,
centred hero over three icon cards) and the second-order escapes that
models produce when told to avoid the first list (cream `#F4F1EA` with
terracotta serif, near-black with acid green, broadsheet hairlines and
zero radius, identical rounded SaaS cards, ALL-CAPS eyebrow labels,
decorative `01 / 02 / 03` numbering, mono micro-labels, an arrow on
every link, one accented word in the headline). Avoiding a cliché by
walking into the next cliché is still a cliché. The research behind
this distinction is summarised in ANTI-SLOP.md, Taxonomy 9.

## The app: `index.html` and `app/`

Direction: a **route board**. White page, one navy band, a line of stops,
and one yellow that means "you are here". The older posters page uses the
same colours and fonts.

| Rule | Why |
|---|---|
| Four places: আজ, Topic, অনুশীলন, Interview. Bottom bar on a phone, left bar from 1000px | A menu sorted by format (listen, read, posters) hides the subject the reader came for |
| আজ shows one next step with one button. Today's three steps sit under it, the week is folded | A page of equal choices is a second task |
| A row opens the work. The round stop beside it is the tick | Ticking by accident hid unfinished work |
| One question per page. The `.md` file is rendered whole and cut afterwards | Headings, saved ticks and old links stay the same |
| Order on a question page: simple Bangla, the line to say, the trap, then the details | This is what the interviewer hears first |
| Only the say-aloud line gets a filled box. Lists are plain rows | If everything is a card, nothing stands out |
| A question that was already read asks first and shows the answer after a tap | Remembering is the skill being trained |
| No streaks, no overdue counts. "আজকের মতো যথেষ্ট" is a real state | The reader is already anxious |
| No player until something plays, then one 60px bar | The page belongs to the text |
| Interface text: আপনি, digits 0-9, no emoji, icon plus word | Emoji differ between systems, and Windows shows the flag as "BD" |

Do not add: boxes around groups, cream backgrounds, gradients, shadows on
still items, or a second yellow thing on a screen.

**After you change any `.md` file**, run `npm run build` in `scripts/`
(`npm install` once). It rebuilds the search list, the question list and the
diagram pictures in `app/data/`. `npm run check` tells you if they are old,
or if a link in `app/content.js` is broken.

## The 28 scenes: `#all`

`#all` is a plain list of 28 subjects in five groups. `#all/<id>` is one
subject. Text and pages are in `app/all.js`, drawings in
`app/visuals.js`. Every question of all 18 topic files belongs to exactly
one subject or position, with a short answer from `app/data/lines.json`. The build
stops if any question has no short answer.

**Other positions: `#jobs`.** 16 more subjects, one for each position
(frontend, mobile, ML, forward deployed, data engineer, data analyst, SRE,
QA, security, lead, product, bank and government IT). They live on their own
page, so the 28 stay one path that ends. A position page looks like a subject
page, and also shows its name, the usual rounds, and which of the 28 it needs
too. Its questions are Parts 1 to 16 of `topics/roles-and-domains.md`. The
list is `JOBS` in `app/all.js`. Never state exam marks or a company's rounds
as fixed: they change, so say where to check.

An earlier version put 18 panels in six bright colours on one page. It
hurt the eyes and nothing stood out, so these rules replace it:

- **One subject per screen:** headline, one-line meaning, drawing, what
  experienced people know, an English line to say, one button. Questions
  stay closed until tapped.
- **Three tones:** ink, grey and the yellow `--now`. Yellow marks the one
  thing to look at, usually the answer. No coloured panels.
- **Nothing moves by itself.** The running query waits for a tap.
- **Few words in a drawing,** 14px or larger on a phone, labelled on the
  drawing and not in a legend.
- **Never write experience for the reader.** Their pitch, projects and
  numbers come only from them.

## Videos

Each of the 28 subjects and 16 positions opens with one video, then a short list to choose
from, then one English line to say. The drawing and the questions stay closed
below. The list is `app/videos.js`; the player is there too.

- **YouTube, chosen by hand.** Two or three for each subject. Bangla stands first,
  unless it leaves out the main point. We do not make more films ourselves:
  it takes too long.
- **Check before adding one:** the language really spoken, the subject, and
  that it plays inside the app. A Bangla title does not prove a Bangla voice.
- **Our words, their name.** The list says what the video shows, with the
  language, length and channel. No clickbait titles.
- **Nothing of YouTube's player loads before a tap,** only its picture. The
  player comes from `youtube-nocookie.com`; both addresses are in the
  Content-Security-Policy of `index.html`.
- **Our own two films** (`join`, `race`) stand first in their subjects. The
  player is `app/film.js`, the files are in `app/films/`.

## The two tests, applied to every element

Before any element ships, and again at audit time, it passes both:

- **Purpose test.** One honest sentence: why does this serve interview
  recall, Bangla comprehension, or one-glance density? "It looks
  modern" fails. "Amber marks the one line to say aloud" passes.
- **Convergence test.** Would the same element, unchanged, fit a
  fintech landing page, a coffee subscription, and a dev-tool homepage?
  If yes, it is a default wearing this repo's name. Change it or cut
  it. The same technique repeated across unrelated sections for no
  stated reason fails this test even if each instance looks fine.

Worked verdicts on elements already in `visuals/masterclass-visual.html`:

| Element | Purpose sentence | Verdict |
|---|---|---|
| Yellow `--now` | "You are here": the active place and the next step | Keep. Never for text, thin lines or icons on white (1.56:1) |
| Trap / when / careful / say colours | Each colour answers one interview question: where is the trap, when do I use it, what breaks, what do I say | Keep. Semantic only, never decoration |
| Anek Bangla 800 headings | One heavy face for Bangla and English titles, like a station sign | Keep |
| Poster numbers (`01`–`12`) | The twelve posters are a fixed route; the number is a memory-palace address the reader returns to | Keep only while the route stays fixed and referenced by number. If numbers stop being cited, they become chrome and go |
| Emoji in visual Markdown | Each emoji is a memory anchor tied to a room, row, or scene | Keep where mapped in the files. The app removes them, and turns the four colour dots into labels |

Debt items are recorded here instead of being silently blessed. The
file `app/app.css` is the source of truth for current token values (next
section); this file is the source of truth for what those values must
justify.

## Constrained scales

New work picks from these scales. A value outside the scale needs a
purpose sentence in the change description.

### Spacing

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64` px, plus fluid page padding
(`clamp(18px, 4vw, 48px)`) and section rhythm
(`clamp(44px, 6vw, 72px)`). Grouping does the hierarchy work first:
related rows sit tight, groups separate by a full scale step, sections
by two. Borders are the last resort for separation, after spacing,
background step, and type weight.

Current HTML drift, recorded honestly: several paddings sit off-scale
(14, 18, 20, 22, 26, 28px). They predate this file. Consolidate toward
the scale when a component is next touched; do not add new off-scale
values.

### Type

| Role | Font | Phone (size/line) | Laptop |
|---|---|---|---|
| আজ title | Anek Bangla 800 | 40/48 | 60/68 |
| Page title | Anek Bangla 800 | 34/43 | 42/53 |
| Section | Anek Bangla 800 | 26/35 | 30/41 |
| Question | Noto Sans Bengali 600 | 24-26/38 | 28/43 |
| Line to say aloud | Noto Sans Bengali 500 | 21/33 | 22/34 |
| Reading text | Noto Sans Bengali 400 | 18/30 | 19/32 |
| Table | Noto Sans Bengali 400 | 17/27 | 17/27 |
| Labels | Noto Sans Bengali | 16/24 | 16/24 |
| Bottom bar (smallest Bangla) | Noto Sans Bengali | 14/20 | not used |
| Code | JetBrains Mono 400 | 14/22 | 16/26 |
| Poster table text (`--pz`) | Noto Sans Bengali | 12.5px, adjustable | the same. Never for a Bangla sentence |

Text column: 36rem.

Hierarchy order: weight and colour first, size last. Three text colours
maximum on any surface. De-emphasise
the competing element before enlarging the important one.

### Radius, border, shadow, motion

- Radius: 0 for bands, 4px for inline code, 6px for buttons, inputs and
  boxes. Round only for stops, radio marks and the play button.
- Border: 1px hairlines (`--line`, `--line-strong` for emphasis).
  A border plus a shadow plus a glow on the same element is soup.
- Shadow: one token, `--shadow`, reserved for floating layers.
  Static panels sit flat on the background step.
- Motion: `--ease: cubic-bezier(.2, .7, .2, 1)`, 0.15–0.5s, state
  change only (flip-card, progress fill, chevron). Nothing animates
  on scroll. `prefers-reduced-motion` disables transitions and turns
  flip-cards into show/hide.

## Colour

### Greys carry the page

White, one pale blue-grey (`--sub`), navy ink in two strengths, one line
colour. If a screen reads clearly in greyscale, colour is free to mean
something. If it only reads in colour, the hierarchy is broken.

**Grayscale-first rule.** Design and review every new surface in
greyscale first: rank the three most important elements by size,
weight, position, and spacing alone. Add colour after, only where it
encodes meaning. Meaning must also survive greyscale through a text
label, position, or shape, never colour alone.

### Hues: one marker, four meanings

| Token | Meaning | Question it answers |
|---|---|---|
| `--now` (yellow) | The active place and the next step | Where am I |
| `--trap` (red) | Trap, wrong answer, failure mode | Where will I be caught |
| `--when` (green) | When to use it, correct answer | When does this apply |
| `--careful` (brown-orange) | Caution, cost, trade-off | What does this cost me |
| `--say` (blue) | The line to say aloud, and links in text | What do I actually say |

Each colour comes with a word or an icon, never alone. No gradients, except
the one that shows the route direction in the master map.
`scripts/anti-slop-lint` flags new ones.

Contrast floor: 4.5:1 for body text on its actual background, checked
in both themes, and 3:1 for control edges. Focus is always visible: 3px
`--focus` outline, 2px offset, yellow on navy.

## Tokens (source: app/app.css)

Change them there, here, and in `visuals/masterclass-visual.html` together.

```css
:root{color-scheme:light;
 --bg:#FFFFFF;--sub:#EEF1F4;--band:#17212E;--band-ink:#FFFFFF;--band-ink-2:#C3CCD6;--band-rule:#4F5E70;
 --ink:#17212E;--ink-2:#4A5665;--rule:#D3DAE1;--ctl:#75818F;
 --now:#FFC72C;--now-ink:#17212E;--btn:#17212E;--btn-ink:#FFFFFF;
 --plate:#FFC72C;--plate-ink:#17212E;--plate-btn:#17212E;--plate-btn-ink:#FFFFFF;
 --trap:#A8261C;--trap-bg:#FCEBE9;--when:#17663A;--when-bg:#E7F4EC;
 --careful:#8A4B00;--careful-bg:#FFF0DD;--say:#1B55A6;--say-bg:#E8F0FB;--focus:#17212E;
 --text:"Noto Sans Bengali","Symbols","Bn Fallback","Latin Fallback",system-ui,sans-serif;
 --head:"Anek Bangla","Symbols","Bn Fallback","Latin Fallback",system-ui,sans-serif;
 --mono:"JetBrains Mono","Noto Sans Bengali",ui-monospace,monospace;
 --read:18px;--pad:20px;--col:36rem;--bar:64px;--safe:env(safe-area-inset-bottom,0px);--mini:0px}
[data-theme="dark"]{color-scheme:dark;
 --bg:#12181F;--sub:#1B232D;--band:#232E3A;--band-ink:#F1F4F7;--band-ink-2:#B4BFCA;--band-rule:#5A6979;
 --ink:#E3E8ED;--ink-2:#A7B2BE;--rule:#303B47;--ctl:#7C8998;
 --now:#F2BC2E;--now-ink:#17212E;--btn:#E3E8ED;--btn-ink:#12181F;
 --plate:#12181F;--plate-ink:#E3E8ED;--plate-btn:#F2BC2E;--plate-btn-ink:#17212E;
 --trap:#FF9A8F;--trap-bg:#35201F;--when:#7FD3A0;--when-bg:#1A2E25;
 --careful:#F0AE6B;--careful-bg:#33271A;--say:#97C0F7;--say-bg:#1B2A40;--focus:#F2BC2E}
```

## Bangla typography rules

- Fonts: Noto Sans Bengali for text, Anek Bangla 800 for headings,
  JetBrains Mono for code. All three are in `app/fonts/` (158 KB in total,
  open licences beside them), so every device shows the same letters and it
  works offline. Some system fonts break words such as অদ্ভুত.
- Every Bangla block carries `lang="bn"` (screen readers, hyphenation,
  font selection). The page itself is `lang="en"`.
- Bangla body: 18px on a phone, 19px on a laptop, line-height 1.67. Noto
  Sans Bengali holds both alphabets at matching sizes, so mixed lines need
  no correction.
- Letter-spacing: 0 for Bangla, always. Tracking breaks conjuncts and
  the headline stroke. (Latin micro-labels may track; Bangla never.)
- No faux italics for Bangla. Emphasis comes from weight or colour.
- No thin weights, nothing under 16px for Bangla prose (14px only in the
  bottom bar). Poster tables
  at 12.5px hold English terms and code; a Bangla sentence never goes
  into a poster table cell.
- Switching happens at clause and concept boundaries: English term,
  then Bangla intuition, then back to the English term for the spoken
  line. Random mid-sentence switching costs comprehension and trains
  neither language.
- Glossary entry shape: term as the interviewer says it, one Bangla
  intuition line, one tiny example, the trap, the say-it sentence.

## Poster rules (Tufte, applied)

The twelve core posters inside `visuals/masterclass-visual.html` are
the core surface; eight further posters (software engineering,
any-stack, Bangladesh, global, FDE, roles/domains, beyond-technical,
extras) live as Markdown cheat-sheets linked at the end of the HTML
page, for 20 posters in total. Rules, each with its reason:

- **Small multiples.** Every core poster uses the same block grid
  (12-column, blocks span 12/6/4) and the same table shape. Learn the
  layout once, read all twelve core posters. A poster that invents its own layout
  taxes the reader for the designer's variety.
- **Direct labels.** Row and column labels sit inside the table, next
  to the data. No legend hunt: the colour legend appears once, above
  the posters, and each coloured cell also carries its meaning in text
  position (trap column, say line), so greyscale still works.
- **Fixed layout.** Poster order, block order, and block position do
  not change between visits or releases without a stated reason.
  Spatial position is a memory cue; reflowing a poster erases part of
  what the reader memorised. Print CSS keeps posters intact per page.
- **Data-ink.** Hairlines, no chartjunk, no decorative imagery inside
  posters. If removing an element loses no information, it was ink
  spent on decoration.
- **One-glance test.** A reader who knows the topic can locate any
  named item on its poster in under five seconds. A reader who does
  not know it can state the poster's mantra after one look. Fail
  either, and the fix is ranking and grouping first, cutting second,
  decorating never.
- **Density budget.** A poster holds what is frequent and slow to
  derive. What the reader knows by heart comes off the poster; it is
  crowding out what they forget under pressure.
- **Diagram by relationship.** Flowchart for steps and decisions,
  matrix for trade-offs on shared features, sequence for request flow,
  state diagram for lifecycle, tree for parts of a whole. The diagram
  type is chosen by the relationship, never by variety.

## Markdown design rules

Most of this repo is Markdown, so the system applies there too:

- One skeleton per topic file, learned once: concept, scenario,
  mechanism, trap, spoken line, drill, exit checklist. Same order,
  every file. Navigation is memory.
- Tables carry comparisons; prose carries reasoning. A table cell
  holds a phrase, not a paragraph.
- Bold-first bullets only where the bold part is a label the reader
  scans for. Bold-bullet soup is linted (`scripts/anti-slop-lint`).
- Emoji only as mapped memory anchors (room, row group, status).
  Count is audited; a rising count with no new anchors is a regression.
- Headings name the concept the way a candidate would say it. No
  clickbait, no eyebrow-style ALL-CAPS headings in Markdown.
- Priority keys (P0/P1/P2) carry importance. Adjectives do not.

## States and accessibility

Every interactive element defines its states before it ships: default,
hover, focus-visible, pressed or checked, empty, done, and
reduced-motion. Search has a no-results state; the timer has a
finished state; a mastered block dims but stays readable. Keyboard:
`/` focuses search, `j`/`k` move between posters, `Esc` clears,
`Enter` opens. Shortcuts are printed on the page, so the interface
teaches itself. Skip link first, aria labels on controls, text labels
beside every colour signal.

## Changing this system

1. State the purpose sentence and run the convergence test in the
   change description.
2. Pick values from the scales. A new token needs a job no existing
   token does, plus a row in the token list above.
3. Update the HTML and this file in the same change. Token drift
   between them is how design systems become decoration.
4. Run `scripts/anti-slop-lint` and record new flags honestly.
   Flags are review triggers; silencing the linter to go green is
   itself slop.

## Sources

Design and learning-UX research read 2026-12-27; full report kept with
the research notes for this repo. Load-bearing sources:

- Anti-slop purpose and convergence tests, second-order design tells:
  https://funnelslayer.com/skills/s/muris11/anti-ai-slop/antislop-master
  and https://github.com/funboy322/avoid-ai-design/blob/HEAD/references/ai-tells-catalog.md
- Constrained scales, grayscale-first, hierarchy by weight and colour:
  Refactoring UI summaries at
  https://www.skillopedia.ai/skills/refactoring-ui-s0xdk and
  https://github.com/cgallic/design-os/blob/HEAD/design_os/canon/refactoring-ui.md
- Small multiples, direct labelling, data-ink: Tufte principle
  summaries at https://github.com/sandbornm/agent-kit/blob/HEAD/tufte-data-viz/SKILL.md
- Cheat-sheet density and fixed spatial layout (practitioner source,
  thresholds unverified): https://deepdatawithmivaa.com/what-should-i-put-on-a-cheat-sheet/
- Bangla web typography: https://dhakadata.com/blog/bangla-fonts-website
  and https://www.tithimondal.in/blog/bengali-typography-in-ui-and-logo-design
- Signalling, coherence, contiguity (Mayer): 
  https://learn.neurako.com/docs/learning-science/dual-coding
