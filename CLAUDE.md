# Summit's Next Step Website

Single-page narrative website for Summit Public Schools' next step, a pitch and concept note for funders and partners. The story (Dec 11, 2026): a school is fundamentally three things (the young people it serves, the outcomes we want them to achieve, the resources we organize to help them get there); the four outcomes persist; time, people and technology are organized around each student; the result is a school that adapts to every student, proven first at Sierra.

**Naming:** the public name is "Summit's Next Step" (nav logo, page title, Hero). Never use "Summit 3.0" in rendered copy; the CEO prefers it retired. Where a sentence needs a subject, describe the model plainly ("flexible time", "Summit's school model"). Internal source documents keep their own titles (e.g. "How Summit 3.0 Works") in code comments.

## Tech stack

- React 19, Vite 8, Tailwind CSS v4, Framer Motion
- Font: Arimo (Google Fonts)
- No router. Two pages built as two Vite entries: the main narrative (`index.html` →
  `src/main.jsx` → `App.jsx`) and How It Works (`how-it-works/index.html` →
  `src/how-it-works.jsx` → `HowItWorks.jsx`, served at `/how-it-works/`)
- `npm run dev` / `npm run build` / `npm run lint`

## The model: shared outcomes, learning experiences curated with each student (Cady, Dec 3, 2026; language updated Dec 2026)

Cady's framing from the source of truth deck (slides 5 to 14) and her script, which replaced
the "strong foundation, made precise" framing the same day. **A school is three things**: the
young people it serves, the outcomes we want for them, and the resources we organize. **The
four graduate-level outcomes** (knowledge, skills, habits, a viable pathway) are the constant.
**Learning experiences are curated with each student** (a chemistry lab, a math workshop, an
internship, a mentor conversation, a counseling session, a college course, an athletic team):
students and adults choose them together, on campus and in the community; the walls of the building no longer set
the boundaries of a Summit education. What gets redesigned is how we organize **time, people
(adult expertise), and technology**: time around students (the schedule is an output of student
needs), expertise around student needs, technology as infrastructure for human-to-human
learning. "We are no longer asking students to adapt to the school. We are building a school
that adapts to them." Today's model rests on three pillars (academics or "deep learning
experiences," mentoring, career-connected learning through Expeditions); "pillars" is fine when
it describes today's model, never as the frame for the future. Mentoring and career-connected
learning are named strengths; academics is where growth becomes consistent for every student.
The three parts keep the one color coding: **Academics** (indigo, darkest), **Mentoring** (teal,
medium), **Career-Connected Learning** (orange, lightest). Lunch is a light neutral gray, never on
a key. On campus and in community (ModelVisual) are soft mint and peach panels labeled in text.

**Strategy (Dec 2026):** Sierra proves the model while every other school begins using flexible
groupings and flexible time, and the organization builds one coherent talent system and the
infrastructure for the AI era. The word "limitless" is retired (and "infinite" with it).

- `src/elements.js` defines each part's label, fill, ink, and Tailwind classes;
  `ElementTag` / `ElementLegend` (`components/ElementTag.jsx`) pair every swatch with its label.
- Learning experiences on the main page (`LearningExperiences.jsx`) are one menu mapped to the four
  outcomes and to where each can happen (slide 12 of the source of truth deck), not sorted under
  a part of the foundation, so they use neutral accents. `src/learningExperiences.js` still groups
  experiences by part for the How It Works page (WholeSchool, LearningScience); a second pass will
  align How It Works.
- Color on the site means a part of the foundation. Accents that are not (outcomes, levers,
  argument steps, stats, progressions, UI chrome) use neutral black tints, with indigo kept for
  headings, links, and buttons.

## Section flow

Main page (`App.jsx`), wrapped in `<MotionConfig reducedMotion="user">` + `<main id="main">`, with
a skip link, a sticky `Nav` (section links plus How It Works, shown from the `xl` breakpoint), and `SiteFooter`.
Order set by Dan on Dec 11, 2026: hero, the question, what a school is, outcomes, resources, a school
that adapts, Amara's week, Sierra, Why Summit, Close.

1. **Hero** (unchanged): H1 "Every student is equipped to lead a fulfilled life." with the five
   fulfilled-life pills, strategy subhead, earnings line, stats, quote
2. **WhyChange** (`#why-change`): "Students Spend So Much Time Waiting, for Help or for the Next
   Challenge": the concern, the 150-years time argument, constraint cards, Gallup stat, then
   "What Our Community Told Us" (fall 2025 focus groups, Keep and Build; never participant counts)
3. **SchoolIs** (`#what-a-school-is`, nav "What a school is"): "A School Is Fundamentally Three
   Things" from slide 5 of the source of truth deck and its Hub script notes. Three numbered cards
   (the young people it serves, the outcomes we want them to achieve, the resources we organize to
   help them get there), each linking to the section that takes it up; then "Our outcomes stay
   constant. What we redesign is how each student reaches them," with 20+ years and 18 months
4. **Outcomes** (`#outcomes`, mint, file `Outcomes.jsx`, formerly `WhatWeWant.jsx`): "The Four
   Outcomes Every Student Builds" and the four outcome cards. The "Shared Outcomes. Learning
   Experiences Curated for Each Student." heading was retired Dec 11, 2026 (Dan: it adds no value)
5. **Resources** (`#resources`): "How We Organize Our Resources": time, people, technology cards
   (People and Technology link to How It Works), time by day, week and year, Sierra "Live now" link
6. **NextStep** (`#next-step`, peach/10, nav "How it adapts"): "A School That Adapts to Every
   Student": start with the student, the three "for each student" items, the learning experiences
   paragraph with `ModelVisual` and the walls line (moved from the old model section), then "A
   Wednesday Morning in a Summit School"
7. **AWeek** (`#a-week`): "A Week Built Around Amara", blocks colored by element, tabbed against a
   traditional bell schedule
8. **Sierra** (`#sierra`, light blue tint 1, `bg-blue-mid`): "Summit Sierra: Where We Prove the Model"
9. **WhySummit** (`#why-summit`): chapters, the 2030 sentence, "prove," how we get there, why now,
   the democracy paragraph, outcome stats, track record, then "Mentoring and Expeditions Today"
   (89% trust their mentor, 2,245 Expeditions placements with the breakdown, 2 in 3; moved from the
   retired foundation section), Summit Learning framing, the proof point the field needs
10. **Close** (`#invitation`): North Star headline, investment line, CTA, "Get in touch", bios

Retired from the main page Dec 11, 2026 and kept in the repo: `WhatStudentsGet.jsx` ("Building From
the Foundation We Already Have", which introduced the three pillars). `Motivation.jsx` moved to How It
Works. The pre-restructure site is commit `152f560` on `main`.

How It Works page (`HowItWorks.jsx`): **WholeSchool** (`#whole-school`, mint, 200 students across a
day counted by learning experience in shades of each element's color, key grouped by element;
educator roles and spaces tagged by element; partner names are real organizations labeled as
hypothetical examples), **Educators** (`#educators`, four capacities and partner
educators grouped by element, AI handles / adults do more of, "Live now"), **Technology**
(`#technology`, four-layer stack, safety, verification, "Live now"), **Motivation**
(`#purpose-to-motivation`, mint, moved from the main page Dec 11, 2026), **ExperienceTypes** (`#experience-types`, mint, "Types of Learning Experiences", Dec 2026: the types from the Nov 13 site as unnumbered neutral cards, each tagged with the parts of the model it shows up in; data in `src/experienceTypes.js`; never state how many), **LearningScience** (`#learning-science`, one note per type of learning experience, in the same order, plus the research citation).

Never describe forms of flexible time by school type or group schools on the site. Sierra is
named as the first proof point (its own section and the NextStep "Live now" line); other schools
stay unnamed. The Time/Talent/Technology table and post-industrial framing were retired in Nov
2026; the learning experience menu returned on Dec 3, 2026 as one list mapped to outcomes. Earlier
versions live in git history; the pre-Dec 3 site is on `backup/pre-foundation-precision-2026-12-03`.

## Colors

Defined **twice, intentionally**, and must be kept in sync:

- `src/index.css` `@theme` — the `--color-*` tokens behind Tailwind utility
  classes (`text-indigo`, `bg-teal`, …)
- `src/palette.js` — `brand` and `ink` objects, for the sections that drive color
  from data and need raw hex in inline `style` (SVG fills, per-item accent borders)

| Token | Hex | Use |
| --- | --- | --- |
| Indigo | `#4b4b96` | Academics; also headings, links, buttons |
| Teal | `#508278` | Mentoring |
| Orange | `#f6aa40` | Career-Connected Learning (and the Close CTA button) |
| Peach | `#ffd2b4` | soft backgrounds |
| Light Blue | `#96d2dc` | not used for categories |
| Brown | `#503c2d` | Close CTA text |
| Red | `#e6553c` | not used (never distinguish by red vs green) |
| Tan Grey | `#96a0ab` | not used for categories |
| Mint | `#ebf5f0` | section backgrounds |
| Lunch | `#d5d9de` | Lunch in schedules (light neutral) |

### The `-ink` variants — read before styling text

Most of the palette is tuned for **fills** and fails WCAG AA as **text** on light
backgrounds (peach is 1.4:1 on white, light blue 1.7:1, orange 1.9:1, tan grey
2.7:1, red 3.7:1, teal 4.4:1 — all under the 4.5:1 floor).

So: **use `-ink` for text on light backgrounds** (`text-orange-ink`,
`text-teal-ink`, `ink.peach`, …) and the base token for fills, borders, and
swatches. Every `-ink` value clears 4.5:1 against white and against all four
tinted section backgrounds. Indigo and brown already pass and are their own ink.

On the dark section (indigo, the Close) the reverse applies — the light brand colors
pass there and `-ink` would be wrong.

## Key patterns

- `SummitCharacters.jsx` — SVG character illustration library (Person, Rug,
  StudentAvatar, StudentGroup, ExperienceScene, Character), matched to the brand
  slide deck. `StudentAvatar` and `Character` (inside `StudentCircle`) are used; the rest are kept as an
  asset library.
- `Chevron.jsx` — the shared disclosure chevron for all expandable cards.
- Register (Dec 3, 2026): the site is long-term and student-centered, closer to Cady's voice than
  Dan's. Lead with students and what they need. Keep tactical parts of the three-year priorities
  off the site: no order of operations ("we start with academics"), commitments, measures, or
  priority names. The source of truth deck is the grounded tool; the site sits between the deck and
  the CEO's 60-second articulation.
- Copy follows the 2030 Strategy Source of Truth (Oct 2026). Vision, 2030 ambition, and theory of
  action are used verbatim. No em-dashes, no "not X but Y," no deficit framing of educators. Never:
  landed, deliver(ed/able), spine, ship(ping), seat, "accelerat*" for student outcomes, "pathways"
  for groups of schools, or participant counts for the Fall 2025 focus groups.
  Approved exceptions (Dan, Dec 2026): "flexible groupings and flexible time to accelerate
  learning" in Why Summit's "How we get there"; and the "rather than" lines in What's Next
  (the intro "Rather than starting with a fixed set of experiences..." and the Time card's
  "rather than a constraint those needs must fit inside"). Leave these as written.
- Numbers: the "Summit's Next Step: Strategy and 3-Year Priorities" source of truth deck (Nov 2026)
  is the source of truth for every number on the site.
- "People" over "talent" (Dec 3, 2026): the levers are time, people, and technology. Talent read cold while
  people feel threatened by AI (Cady's slide 9 image still says Talent; pending her call). The
  foundation-plus-fourth-part circle (`public/model/student-center*.png`, `StudentCircle.jsx`) was
  retired the same day when Cady skipped that slide.
- Use universal language over Summit program terms: "clear next step" (never "Concrete Next Step").
- Model terms: the story runs on young people, outcomes and resources; "learning experiences curated
  with each student" (never "limitless" or "infinite"); no "Shared Outcomes" headline; "three pillars"
  only for today's model, and not introduced on the main page; never "elements" in copy; "academics" (never "academic core", never "academic foundations"); "Career-Connected Learning" is the
  element and Expeditions is Summit's program within it; "practice and feedback" (never "applied
  practice"); "learning experiences" (never "experience types", never "eight"). No acronyms in
  copy (spell out English language arts, Personalized Learning Plan, school years). Educator roles
  are "flexible enough for educators to specialize in certain capacities", never sized ("one or
  two"). No "learner-centered" in new copy, no post-industrial framing.
- "Pathway" is the single term for a student's plan for the life they want. Don't introduce a
  second term for it ("plan for their future" was retired). Mentors guide it; Expeditions shape it.
- Section headings and card titles are title case; body text and labels stay sentence case. The
  Hero H1 and the Close North Star are sentences and stay sentence case. The five fulfilled-life
  elements are "purposeful work, financial independence, strong relationships, community, and
  health" everywhere.
- Design system (Dec 11, 2026 design pass, after Dan found the site blended together): full-width
  section fields set the rhythm. Teal band (`bg-teal-ink`, so white body text clears 4.5:1) for the
  question (`WhyChange`, no diagram: Dan found the earlier brown band and pace dots unclear), peach tint
  (`bg-peach-tint`, #faf0e6) for the community voice and the Wednesday story, indigo band for
  "A School Is Fundamentally Three Things" and the Close, mint for Resources, light blue tint 1
  (`bg-blue-mid`, #b9dce6) for Sierra so it reads as its own chapter, white for information sections. Every section uses
  `max-w-6xl`, `py-24 md:py-32`, a left-aligned h2 at `text-4xl md:text-5xl` with the intro in
  the right columns of a 12-column grid, and black body text (no lighter than `text-black/85` for
  reading text). New sections use rules, icons (`Icons.jsx`) and drawn diagrams in place of
  identical cards; no grey `border-t-4` card edges. Diagrams: the "A school" outline holding the three things, outcome and resource icons, and the
  day, week and year pictures where the changed block carries its model color. `ModelVisual`
  keeps On Campus, Each Student and In Community with no lists of experiences (Dan: reductive).
  New sections are static (no scroll animation); older sections keep their Framer Motion reveals.
  Sierra (redesigned Dec 11, 2026): heading and intro, the foundation as a band of big numbers, then
  four rows (heading and short text left, one picture right): the week in academics, the shape of a
  day with mentoring under it and the rising steps of ownership, the learning loop with what we heard
  and changed, and the five measures. Why Summit (redesigned the same day) breaks the prose with its
  data: four facts, a numbered chapters timeline with the numbers behind each chapter, the 2030
  statement beside "prove" and how we get there, one results field ("What Summit Students Have Today":
  graduates against peers, mentoring and Expeditions), why now beside beyond Summit, and the proof point. How It Works got the same system: an
  indigo header with on-page links, then mint, white, light blue, peach and white fields.
- No eyebrow labels (small colored kicker text) above section `<h2>`s, and no summary
  callouts or punchy taglines closing out a section.
- Tailwind custom colors are used as utility classes (e.g. `text-indigo`, `bg-teal`).

## Accessibility invariants

Keep these when editing — they were added deliberately:

- One `<h1>` per page (Hero; the How It Works title). Every `<section>` has an `id` and
  `aria-labelledby` pointing at its own `<h2>`.
- Anything clickable is a real `<button>` or `<a>`. The WholeSchool chart bars are
  buttons with `aria-label` spelling out the distribution they encode.
- WholeSchool's tabs follow the WAI-ARIA tabs pattern (`role="tablist"/"tab"/
  "tabpanel"`, `aria-selected`, roving `tabIndex`, arrow-key navigation).
- Expandable triggers carry `aria-expanded`; their chevrons are `aria-hidden`.
- Decorative SVGs and color swatches are `aria-hidden="true"`.
- Motion respects `prefers-reduced-motion` via `MotionConfig reducedMotion="user"`
  plus a CSS fallback in `index.css`.
- `:focus-visible` outline is defined globally in `index.css` — don't remove focus
  rings per-component.
