# Diligent Add Maths — Living Project Document

> **What this is:** a study website + installable PWA for **CSEC Additional Mathematics**, built on the same engine as the sister site *Diligent Mathematics*. Content is data: each topic is a file `content/<id>.js` assigning `window.DILIGENT_CONTENT["<id>"]`, and the engine (`assets/js/*.js`) turns it into notes, worked examples, four tiers of **randomized** practice, and past-paper questions with instant grading, an exam mode, mixed revision, search, and an offline service worker.
>
> **Status (this build):** **All 19 CSEC Add Maths syllabus topics are live.** **369 randomized question generators**, every one machine-verified. Coverage reaches every syllabus objective in read/calculate form, including **graph-READING** questions with generated plots: read the roots & axis of symmetry off a **quadratic graph**, read the amplitude & period off a **sin/cos graph**, and read acceleration (gradient) & distance (area) off a **velocity-time graph**. The only things NOT auto-graded are the freehand **graph-PRODUCTION** skill (drawing the curve yourself) and *writing out* an identity proof — genuinely pencil-and-paper. Earlier refinement pass also added: all-quadrant (CAST) evaluation, simplifying trig identities, rational algebraic expressions, reduction to linear form, types of data, stem-and-leaf reading, and relative frequency. Two checks are green across all topics: `am-verify.js` (logic — no throws, valid MCQ indices, finite numeric answers, no `undefined`/`NaN`) and `am-render-check.js` (every `$…$` math span rendered through the real KaTeX with `throwOnError`). Practice questions are randomized generators modelled on CSEC and Cambridge 0606 examination styles, so the numbers are fresh on every **🔁 New numbers** press and full worked solutions reveal on demand.
>
> **Last updated:** 2026-08-26

---

## 1. How to run and check it

Everything is plain static HTML/CSS/JS — no build step.

**Run locally:** `node tools/serve.js` → http://127.0.0.1:8000 (zero dependencies).

**Check content before shipping** (run from `tools/`):
```
node am-verify.js          # logic: exercises every generator 400×
node am-render-check.js    # rendering: every math span through KaTeX
```
Both read `../content/*.js`. `am-render-check.js` loads the bundled KaTeX at
`../assets/vendor/katex/katex.min.js`, so it needs no npm install.

**⚠ On every content change, bump `CACHE` in `sw.js`** (currently `diligent-am-v3`).
The service worker is cache-first, so installed users keep old files until that
string changes. This is the release mechanism.

---

## 2. Architecture (unchanged from the sister engine)

```
Diligent-Add-Maths/
├── index.html            # Home: hero + topic grid (built from the registry)
├── topic.html            # Universal topic page (?id=…)
├── revise.html           # Mixed Revision across all live topics
├── exam.html             # Exam mode: timed, scored after submit
├── search.html           # Global search
├── manifest.webmanifest  # PWA metadata
├── sw.js                 # Service worker (offline; bump CACHE on release)
├── assets/
│   ├── css/style.css
│   ├── js/{app,rand,loader,topic,exam,search}.js   # the engine (unchanged)
│   └── vendor/katex/…                              # KaTeX, served locally
├── content/
│   ├── index.js          # TOPIC REGISTRY (metadata + status per topic)
│   └── <id>.js           # one content file per topic (the actual work)
└── tools/                # dev only; am-verify.js + am-render-check.js added here
```

Publishing/relisting a topic = its `content/<id>.js` file plus one registry entry
with `status:"live"`. The loader (`assets/js/loader.js`) and `sw.js` both read the
registry, so there is nothing else to wire.

---

## 3. Content model

```js
window.DILIGENT_CONTENT["<id>"] = {
  id, title,
  overview: "html (KaTeX ok)",
  notes:    [ { heading, html } ],
  examples: [ { tag, problem, steps:[ "html", … ] } ],
  practice: { easy:[Q], medium:[Q], hard:[Q], extension:[Q] },  // extension = "Very Difficult"
  pastpaper: [Q]
};
```
Each content file is wrapped in an **IIFE** so its local helpers don't collide
when `revise.html`/`exam.html` load every topic at once.

**Question `Q` (randomized generator — the style used throughout):**
```js
{ id:"stable-id",
  gen: (R) => ({ type:"numeric"|"mcq"|"short", prompt, answer, solution, tol?, options?, source? }) }
```
`R = window.DiligentRand` (`int, intExcept, choice, sample, shuffle, divisors, round, fmt, mc`).
**Rebuild the solution from the same variables** so the worked steps always match
the answer. Answer types: `numeric` (`answer`, `tol`), `mcq` (`options`, `answer` index),
`short` (`answer` string or array of accepted forms).

**Authoring rule that keeps grading reliable:** prefer `numeric` answers (a value, a
coefficient, an intercept) and give a sensible `tol`. Use `short` only with several
accepted string forms. This is why most generators ask for a number.

---

## 4. Topic tracker — ALL LIVE

| # | Topic (`id`) | Syllabus | Generators |
|---|---|---|---|
| **Section 1 — Algebra, Sequences & Series** | | | |
| 1 | Polynomials & the Factor Theorem (`polynomials`) | 1A | 27 |
| 2 | Quadratic Functions (`quadratics`) | 1B | 26 |
| 3 | Simultaneous Equations (`simultaneous`) | 1B7 | 14 |
| 4 | Inequalities (`inequalities`) | 1C | 14 |
| 5 | Surds (`surds`) | 1D1 | 24 |
| 6 | Indices & Exponential Equations (`indices`) | 1D2 | 23 |
| 7 | Logarithms (`logarithms`) | 1D3–7 | 24 |
| 8 | Sequences & Series (`series`) | 1E | 21 |
| **Section 2 — Coordinate Geometry, Vectors & Trig** | | | |
| 9 | Coordinate Geometry (`coordinate-geometry`) | 2A1–3 | 16 |
| 10 | The Circle (`circle`) | 2A4–7 | 15 |
| 11 | Vectors (`vectors`) | 2B | 16 |
| 12 | Radian Measure (`radians`) | 2C1–3 | 17 |
| 13 | Trigonometry (`trigonometry`) | 2C4–12 | 17 |
| **Section 3 — Introductory Calculus** | | | |
| 14 | Differentiation (`differentiation`) | 3A | 17 |
| 15 | Applications of Differentiation (`differentiation-applications`) | 3A | 16 |
| 16 | Integration (`integration`) | 3B | 16 |
| 17 | Applications of Integration (`integration-applications`) | 3B9 | 16 |
| **Section 4 — Probability & Statistics** | | | |
| 18 | Data Analysis (`data-analysis`) | 4A | 17 |
| 19 | Probability (`probability`) | 4B | 15 |

Each generator produces unlimited fresh variants, so the practice bank is
effectively inexhaustible; every question reveals a full worked solution.

---

## 5. Source material (on this computer, under `D:\School Work (Pictures)\`)

| Purpose | Path |
|---|---|
| **Syllabus** (authoritative objectives) | `2026-2027 Mathematics\Additional Mathematics\CSEC-ADDITIONAL-MATHEMATICS-SYLLABUS-Amended-2020.pdf` |
| Textbooks (notes/examples) | `School Books\Additional Mathematics\Books\` — *A Complete Course for CSEC*, *IGCSE Additional Mathematics*, *Pure Mathematics Year 1* |
| CSEC past papers | `CSEC - 01B - Additional Mathematics\CSEC AddMaths MayJune\…\Paper 1` (2008–2024) and `…\Paper 2` (2007–2024) |
| Cambridge 0606 papers + mark schemes | `Additional Mathematics (0606)\` (2014–2021 + specimens) |

Questions are authored as randomized generators in the **style** of these CSEC/
Cambridge papers rather than transcribed verbatim, so students get unlimited fresh
practice at each question type. To ground a generator in a specific real question,
open the relevant paper above and mirror its structure in a new `gen(R)`.

---

## 6. Adding or extending a topic (repeatable)

1. Pull the objectives from the syllabus PDF (Section 5).
2. Author/extend `content/<id>.js` to the schema (Section 3): notes, ~6 examples,
   generous randomized practice across the four tiers, and a past-paper set. Keep
   answers `numeric` where possible and rebuild each `solution` from the same
   variables.
3. Run `node tools/am-verify.js` and `node tools/am-render-check.js` — both green.
4. Set `status:"live"` in `content/index.js` (already done for all 19).
5. **Bump `CACHE` in `sw.js`.**

**To add diagrams later** (optional): the engine supports inline `<svg>` in a
prompt or solution (see the sister site's `content/trigonometry.js`). All 19 topics
here are currently text/number based; SVG figures for e.g. the circle, vectors,
and trig graphs are the natural next enhancement.

---

## 7. Roadmap / ideas for future sessions

- [x] Clone + rebrand the engine to "Diligent Add Maths"
- [x] Build the topic registry from the CSEC Add Maths syllabus (19 topics)
- [x] Author all 19 topics with randomized, exam-styled practice + worked solutions
- [x] Machine-verify every generator (logic + KaTeX rendering)
- [ ] Add SVG diagrams (circle tangents, vector diagrams, trig graphs, box-plots)
- [ ] Transcribe a set of *authentic* CSEC past-paper questions verbatim (an
      `authentic-csec` topic, like the sister site) for exam realism
- [ ] Deploy to Netlify and run the browser smoke-test (`tools/browser-test.js`)
- [ ] Later: wrap with Capacitor for native Android/iOS builds

---

## 11. Gamification & pedagogical scaffolding (2026-08-26)

Added `assets/js/game.js` — a per-device (localStorage `diligent-am-game-v1`)
layer that serves all three ability levels, with no accounts:

- **XP & levels** — correct answers earn XP weighted by tier (Easy 10 → Very
  Difficult 40), ×1.5 first-try bonus, +5 streak bonus; 8 ranks Novice →
  Grandmaster. Shown as a bar on the home dashboard.
- **Streaks** — consecutive-correct (answer) streak and consecutive-day streak.
- **Daily goal** — 10 questions/day ring; completing it awards bonus XP + confetti.
- **Badges** — 13 achievements (First Solve, Centurion, On Fire, Week Warrior,
  Beyond CSEC, Flawless Exam, Topic Master, …), rendered as a wall on the home page.
- **Toasts + confetti** — lightweight, dependency-free feedback on XP/level/badge.
- **Hints (weak-learner scaffold)** — every question card now has a **💡 Hint**
  button that reveals the method (from the question's `source`) before the full
  worked solution. Universal, no per-question authoring.

**Wiring:** `Diligent.markAttempt(topicId, qId, correct, meta)` gained a 4th
`meta` arg `{tier, firstTry, mode, source}`; when present it calls
`DiligentGame.record(...)`. Practice (`topic.js`) and revision (`app.js`
`buildQuestionCard`) pass it; **exam** calls a single `DiligentGame.recordExam({correct,total})`
at submit (batch XP, flawless-exam badge) to avoid toast spam. Home page renders
`DiligentGame.renderDashboard(#game-dash)`. `game.js` injects its own CSS and is
precached in `sw.js`. Cache bumped to `diligent-am-v8`.

**Validated** in a headless browser: dashboard renders, hint toggles, checking
records XP + toast, first-try Very-Difficult = 60 XP + badge unlock, exam batch
recorded, no page errors.

---

## 12. Pedagogy upgrade — Bloom, scaffolding, mistakes, mark scheme (2026-08-26)

From a teacher's feedback. All in `assets/js/topic.js` + a `pitfalls` field per content file.

- **Bloom's taxonomy on the tiers** — Easy = Remember/Understand, Medium = Apply,
  Hard = Analyse, Very Difficult = Evaluate/Create, with an explainer above the
  tier buttons.
- **Scaffolded worked examples** — steps now reveal one at a time ("Show next
  step (n/N)") or all at once, so students self-check before each reveal.
- **Common mistakes** — each topic has a `pitfalls: [ ... ]` array (4 authentic
  misconceptions, KaTeX ok), rendered as a "⚠ Common mistakes" block in Notes.
- **Mark scheme + model answers** — Past Papers show a per-question indicative
  mark chip `[N marks]`, a "How the mark scheme works" box, and each solution is
  framed as "Mark scheme · model answer" with the M/A/B rule. Conventions
  (M method, A accuracy, B independent; cao/oe/ft/awrt/isw/soi) were taken from
  the real **Cambridge 0606 mark schemes** in `Additional Mathematics (0606)`.
  Marks are indicative (questions are randomized generators, not verbatim past
  papers), and `marksFor()` in topic.js sets them by type (mcq 1, numeric 2,
  short 3, multi-part 4).

Cache bumped to `diligent-am-v10`. All checks green; engine changes verified in a
headless browser (pitfalls block, step reveal, Bloom text, mark-scheme key, marks
chip, model-answer label — no errors).

---

## 13. Authentic Past Papers topic (2026-08-26)

New topic `content/authentic-papers.js` (id `authentic-papers`, strand "Exam
Practice") — **15 real Cambridge 0606/12 May/June 2018 questions** transcribed
verbatim (read from the PDFs for accuracy) with their **official published mark
schemes** as the model answers. Each carries `official:true`, its real `marks`
total, and a `source` citation. Covers period, discriminant range, reduction to
linear form, kinematics with ln, quotient-rule stationary point, exponential
growth, trig equations, and log laws — all in CSEC Add Maths scope.

Engine support added to `topic.js`:
- `marksFor()` now prefers `q.marks` (official) over the type heuristic.
- Past-paper solution header reads "Official Cambridge mark scheme" when
  `q.official`, else "Mark scheme · model answer".
- **Tabs are now dynamic** — a tab only shows if it has content, so this
  exam-only topic shows Notes / Worked Examples / Exam Questions (no empty
  Practice tab). `content.examMode:true` also relabels the tab "Exam Questions".

To extend: read more QP+MS PDFs from `Additional Mathematics (0606)` (and the
CSEC papers, though those are scans) and add more entries to the `pastpaper`
array, or create further `examMode` topics per paper/year. Cache bumped to v11.

### 13a. More authentic papers (2026-08-26)

Two more exam-practice topics added, same pattern (read from the PDFs, official
mark schemes, `official:true` + real `marks`):
- `paper-0606-w18` — Cambridge 0606/12 Oct/Nov 2018 (4 Q, 19 marks): trig
  equation, curve from d²y/dx², product rule with ln, chain-rule integration.
- `paper-0606-s19` — Cambridge 0606/12 May/June 2019 (7 Q, 19 marks): trig sets,
  no-calculator curve/line intersection, exponentials → quadratic, indices,
  simultaneous with fractional indices, radian arc length.

Three authentic papers now live under the "Exam Practice" strand
(`authentic-papers` = s18/12, plus the two above). Cache v12. Site total: 22
content topics, 395 questions, all machine-verified (logic + KaTeX).
