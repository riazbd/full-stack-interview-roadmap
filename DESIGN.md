# Design System

## বাংলা: সহজ করে বললে

এই repo-র ডিজাইন সাজানোর জন্য না। কাজ তিনটা: ইন্টারভিউর চাপের মধ্যে
মনে পড়া, বাংলায় বুঝে ইংরেজিতে বলা, আর এক নজরে পুরো টপিক দেখা।

তাই প্রতিটা রঙ, ফন্ট আর ফাঁকের পেছনে কারণ থাকতে হবে।
কারণটা এক লাইনে বলতে না পারলে সেটা বাদ।

- রঙ মানেই অর্থ: লাল = ফাঁদ, সবুজ = কখন ব্যবহার করবে,
  হলুদ = সাবধান, নীল = ইন্টারভিউতে বলার লাইন।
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
   glance and findable in under five seconds. Density is the point;
   hierarchy is what makes density usable instead of a wall.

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
| Amber accent | Highlighter pen on a printed cheat-sheet: marks progress, focus, and the current poster | Keep. One decorative hue, tied to study, not brand |
| Trap / when / careful / say colours | Each colour answers one interview question: where is the trap, when do I use it, what breaks, what do I say | Keep. Semantic only, never decoration |
| Serif display face (Georgia) | Separates poster titles and spoken lines from dense table text at a glance | Keep, with the debt note below |
| Poster numbers (`01`–`12`) | The twelve posters are a fixed route; the number is a memory-palace address the reader returns to | Keep only while the route stays fixed and referenced by number. If numbers stop being cited, they become chrome and go |
| ALL-CAPS eyebrow labels (`.eyebrow`, `.b-k`, block headings) | Block headings aid scanning inside a poster; the hero eyebrow aids nothing | Debt: keep block labels, remove or justify hero/brand eyebrows at next HTML edit |
| One italic accented word in the hero headline (`h1 em`) | None found | Debt: a known template tell. Remove at next HTML edit |
| Light theme warm paper background (`#faf9f6`) | Print and daylight reading; pairs with amber, not terracotta | Keep, watch: do not drift toward cream-plus-terracotta editorial styling |
| Emoji in visual Markdown | Each emoji is a memory anchor tied to a room, row, or scene | Keep where mapped; unmapped emoji are decoration and get cut |

Debt items are recorded here instead of being silently blessed. The
HTML file is the source of truth for current token values (next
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

| Role | Size | Line-height | Notes |
|---|---|---|---|
| Poster table text (`--pz`) | 12.5px, user-adjustable, print 10.5px | 1.5 | Density exception. Never for Bangla prose |
| UI small (nav, chips, notes) | 0.82–0.92rem | 1.45–1.55 | Labels and controls |
| Body English | 16px | 1.6 | Reading column, max about 62–72ch |
| Body Bangla | 17–18px | 1.7–1.8 | See Bangla rules below |
| Bangla headings | 1.08rem and up | 1.3–1.4 | Weight carries emphasis |
| Poster title | clamp(1.25rem, 2.6vw, 1.7rem) | 1.2 | Serif |
| Section heading | clamp(1.7rem, 3.4vw, 2.5rem) | 1.12 | Serif |
| Hero heading | clamp(2.3rem, 5.4vw, 4rem) | 1.06 | Serif, one per page |

Hierarchy order: weight and colour first, size last. Three text colours
maximum on any surface (`--ink`, `--ink-2`, `--ink-3`). De-emphasise
the competing element before enlarging the important one.

### Radius, border, shadow, motion

- Radius: `--radius` 10px for panels and posters, `--radius-s` 6px for
  inputs and nav, 99px for pills and chips, 4px for code and kbd.
  Four values, each with a job. No fifth.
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

Four background steps (`--bg`, `--bg-raise`, `--bg-inset`, `--bg-hover`),
three ink steps, two line steps. The greys are warm-neutral, matching
paper and lamplight study rather than a blue-grey SaaS slate. If a
screen reads clearly in greyscale, colour is free to mean something.
If it only reads in colour, the hierarchy is broken and colour is
hiding it.

**Grayscale-first rule.** Design and review every new surface in
greyscale first: rank the three most important elements by size,
weight, position, and spacing alone. Add colour after, only where it
encodes meaning. Meaning must also survive greyscale through a text
label, position, or shape, never colour alone.

### Hues: one decorative, four semantic

At most three hues may appear as decoration on any surface; in
practice this repo uses one, amber. The remaining hues are semantic
signals with fixed meanings everywhere, in HTML and Markdown alike:

| Token | Meaning | Interview question it answers |
|---|---|---|
| `--accent` (amber) | Study marker: progress, focus, current item, Bangla summary edge | Where am I, what is next |
| `--trap` (red) | Trap, wrong answer, failure mode | Where will I be caught |
| `--when` (green) | When to use it, correct condition | When does this apply |
| `--careful` (amber family) | Caution, cost, trade-off | What does this cost me |
| `--say` (blue) | The line to say aloud in the interview | What do I actually say |

`--careful` and `--accent` share the amber family on purpose, so the
palette holds four hue families total and only amber ever decorates.
Poster edge colours (`--pc`) reuse these same values; a poster never
introduces a new hue. Gradients have no job in this system: the single
SVG gradient in the master map encodes route direction, and no
purple or violet gradient appears anywhere. `scripts/anti-slop-lint`
flags one if it ever does.

Contrast floor: 4.5:1 for body text on its actual background, checked
in both themes. Focus is always visible: 2px `--focus` outline,
2px offset.

## Tokens (source: visuals/masterclass-visual.html)

Values below are copied from the HTML file as it stands. Where this
file and the HTML disagree, the HTML describes reality and this file
records the debt; fix the HTML or amend this file in the same change.

```css
:root{
  --font:"Hind Siliguri","Noto Sans Bengali",system-ui,-apple-system,
         "Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --serif:Georgia,"Times New Roman","Noto Serif Bengali",serif;
  --mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,
         "Liberation Mono",monospace;
  --pz:12.5px;              /* poster table size, user-adjustable */
  --radius:10px; --radius-s:6px;
  --side:264px; --max:1180px;
  --ease:cubic-bezier(.2,.7,.2,1);
}
[data-theme="dark"]{
  --bg:#0e0f11; --bg-raise:#15171a; --bg-inset:#1b1e22; --bg-hover:#20242a;
  --ink:#ece9e2; --ink-2:#b6b2a8; --ink-3:#8a877e;
  --line:#262a30; --line-strong:#343a42;
  --accent:#d9a441; --accent-ink:#171204;
  --accent-soft:rgba(217,164,65,.12);
  --trap:#f0766b;  --trap-bg:rgba(240,118,107,.10);
  --when:#5fc98a;  --when-bg:rgba(95,201,138,.10);
  --careful:#e3b341; --careful-bg:rgba(227,179,65,.10);
  --say:#7db3e8;   --say-bg:rgba(125,179,232,.10);
  --code-bg:#1d2126; --shadow:0 12px 32px rgba(0,0,0,.42);
  --focus:#e8bc5a;
}
[data-theme="light"]{
  --bg:#faf9f6; --bg-raise:#ffffff; --bg-inset:#f1efe9; --bg-hover:#eceae2;
  --ink:#1c1b18; --ink-2:#4c4a44; --ink-3:#76736a;
  --line:#e3e0d6; --line-strong:#cfcaba;
  --accent:#94650f; --accent-ink:#fff8ea;
  --accent-soft:rgba(154,107,20,.10);
  --trap:#b3372c;  --trap-bg:rgba(179,55,44,.07);
  --when:#1e7a45;  --when-bg:rgba(30,122,69,.08);
  --careful:#8a6108; --careful-bg:rgba(138,97,8,.09);
  --say:#205d99;   --say-bg:rgba(32,93,153,.08);
  --code-bg:#f0eee6; --shadow:0 12px 32px rgba(60,52,30,.14);
  --focus:#94650f;
}
```

Known mismatches between this file's rules and the HTML today:

1. Bangla summary text: fixed in the final audit. `.poster .bn p`,
   `.sec-bn`, and `.audio-cta p` now render at 17px, line-height
   1.7-1.75, with `letter-spacing:0` on every `lang="bn"` block.
2. Eyebrow labels still fail the purpose test (verdict table above);
   the italic accented hero word was de-emphasised in the final audit
   (`h1 em` now inherits style and colour).
3. Off-scale spacing values listed under Spacing.
4. Small controls (chips, buttons) sit under a 44px touch target.
   Acceptable for a desktop study tool, recorded so it is a decision
   rather than an oversight; enlarge if mobile use grows.

## Bangla typography rules

- Font stack: `"Hind Siliguri", "Noto Sans Bengali"` first, so Bangla
  and Latin share one UI voice; Georgia with `"Noto Serif Bengali"`
  for display. No webfont download: the file must open offline, so it
  uses locally installed faces and falls back cleanly.
- Every Bangla block carries `lang="bn"` (screen readers, hyphenation,
  font selection). The page itself is `lang="en"`.
- Bangla body: 17–18px, line-height 1.7–1.8. At the same nominal size
  Bangla reads smaller than Latin because marks sit above and below
  the line; in mixed lines, set Bangla about 1.06–1.12× the Latin size.
- Letter-spacing: 0 for Bangla, always. Tracking breaks conjuncts and
  the headline stroke. (Latin micro-labels may track; Bangla never.)
- No faux italics for Bangla. Emphasis comes from weight or colour.
  Serif italic is reserved for English spoken lines.
- No thin weights, nothing under 16px for Bangla prose. Poster tables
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
