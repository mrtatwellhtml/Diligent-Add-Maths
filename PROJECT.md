# Diligent Add Maths — Living Project Document

> **What this is:** a study website + installable PWA for **CSEC Additional Mathematics**, built on the same engine as the sister site *Diligent Mathematics*. Content is data: each topic is a file `content/<id>.js` assigning `window.DILIGENT_CONTENT["<id>"]`, and the engine (`assets/js/*.js`) turns it into notes, worked examples, four tiers of **randomized** practice, and past-paper questions with instant grading, an exam mode, mixed revision, search, and an offline service worker.
>
> **Status (this build):** **21 CSEC Add Maths topics are live** — the full syllabus plus a dedicated **Functions** unit (§1: domain/range, one-to-one vs many-to-one, composite, inverse, reflection in y = x) and a dedicated **Kinematics** unit (motion as calculus: v = ds/dt, a = dv/dt, s = ∫v dt, v–t graphs, instantaneous rest, maximum height), pulled out of the calculus-applications topics so students can find it directly. **401 randomized question generators**, every one machine-verified. The site now also has a **diagnostic entry test**, a **home study-plan dashboard** (next mission / review due / mastery by strand), and a **daily spaced-review** mode — all driven by the per-attempt mastery store. Coverage reaches every syllabus objective in read/calculate form, including **graph-READING** questions with generated plots: read the roots & axis of symmetry off a **quadratic graph**, read the amplitude & period off a **sin/cos graph**, and read acceleration (gradient) & distance (area) off a **velocity-time graph**. The only things NOT auto-graded are the freehand **graph-PRODUCTION** skill (drawing the curve yourself) and *writing out* an identity proof — genuinely pencil-and-paper. Earlier refinement pass also added: all-quadrant (CAST) evaluation, simplifying trig identities, rational algebraic expressions, reduction to linear form, types of data, stem-and-leaf reading, and relative frequency. Two checks are green across all topics: `am-verify.js` (logic — no throws, valid MCQ indices, finite numeric answers, no `undefined`/`NaN`) and `am-render-check.js` (every `$…$` math span rendered through the real KaTeX with `throwOnError`). Practice questions are randomized generators modelled on CSEC and Cambridge 0606 examination styles, so the numbers are fresh on every **🔁 New numbers** press and full worked solutions reveal on demand.
>
> **Last updated:** 2026-11-01 · cache `diligent-am-v15`

---

## 0. Update log — 2026-11-01 (published, Student Monitor) · cache v15

The 2026-09-04 work below (Functions, Kinematics, diagnostic, study plan, daily review) is published, and the site now reports to the tutor's **Student Monitor** as site `diligent-add-maths`, the same way Diligent Mathematics does.

1. **Student Monitor.** Every page loads `assets/js/student-monitor.js` (copied unchanged from `..\..\Student Monitor\tracker`) and `assets/js/monitor-init.js`. A one-time bar asks for the student's name; nothing is sent without one, and nothing is ever sent from `localhost`/`127.0.0.1`. Practice and revision answers report one by one (`Diligent.reportToTeacher`, called from `markAttempt`); a timed exam and the diagnostic report once each, as a whole paper (`mock`). The summary's done/total counts syllabus topics at "secure", not the exam-practice papers.
2. **Fixed: Exam mode and Mixed Revision crashed on "All topics".** The three Cambridge 0606 paper topics have no practice tiers, and `exam.js` and `revise.html` read `c.practice.easy` from every topic. This had been broken on the live site since those topics were published.

Checked: `am-verify.js` (24 topics, 432 generators, 0 errors), `am-render-check.js` (49,416 maths spans, 0 errors), and a browser smoke test (23 checks: the new pages render; answers, the exam and the diagnostic reach the tracker, with Firestore intercepted; a new visitor is asked for a name and nothing is sent before it; no page errors; no sideways scroll at 375 px).

---

## 0. Update log — 2026-09-04 (phase 2: learning environment) · cache v14

Built on the mastery store from the earlier pass. Four features; new page `diagnostic.html`, changed `index.html`/`revise.html`, new `content/kinematics.js`, `app.js` helpers.

1. **Kinematics unit** (`content/kinematics.js`, registered in `index.js`, Introductory Calculus strand). 17 generators across four tiers + 2 CSEC-style mark-scheme questions: velocity/acceleration from displacement, displacement from velocity, velocity from acceleration, instantaneous rest, maximum height, and velocity–time graph (gradient = acceleration, area = distance). Text-described (no SVG) for reliability. The calculus-applications topics keep their own kinematics questions; this is the direct-access home for the strand.
2. **Home study-plan dashboard** (`index.html`, `#study-plan`). Built from the mastery store, hidden until there's activity: a **next mission** (weakest skill via `Diligent.weakestSkill()`, falling back to weakest topic), a **review-due** card, and **mastery-by-strand** bars. Topic cards now show `% mastery` instead of a raw correct/seen count.
3. **Daily spaced review** (`revise.html?review=1`). New `Diligent.reviewDue(days)` finds secure/mixed topics not practised for N days (default 3, via per-question `ts`); review mode interleaves a short set from them, retitled "Daily Review", reusing the existing revise engine. Falls back to weakest topics, then everything.
4. **Diagnostic entry test** (`diagnostic.html`). One question from each of 14 core areas, no feedback until submit, then a strong/developing/needs-attention profile by strand + a recommended starting point. Crucially it writes every answer into the mastery store (`mode:"diagnostic"`), so the skill map and dashboard light up immediately for a new student.

New `app.js` exports: `topicLastSeen`, `reviewDue`, `weakestSkill`. Verified with `verify-content.js` (401 generators, 0 errors) and a Playwright smoke test (diagnostic renders/grades/seeds, dashboard's weakest-skill + review-due + strand branches, review-mode retitle + interleaved set). **A prior session's `revise.html` on the device was missing the `game.js` script tag; this pass restored it.**

---

## 0. Update log — 2026-09-04 (learning-system pass)

Turned the site from a practice bank toward a learning system, in five focused changes plus the formula fix. All in `assets/js/` and `content/`; service-worker cache bumped to **v13**.

1. **Mastery, not completion** (`app.js`). The progress store is now `diligent-am-progress-v2`: it records *every* attempt per question and per skill — `{a: attempts, c: corrects, ft: first-try corrects, ts: last}` — instead of the old sticky "ever answered correctly once". `topicStanding()` grades on accuracy over attempts (MIN_EVIDENCE=4 attempts). One-time best-effort migration from the v1 store is built in.
2. **Skills from `source` labels** (`app.js` + `topic.js`). New `skillBreakdown(topicId)` aggregates the per-question `source` labels ("Chain rule", "Discriminant", …) into a live per-skill mastery bar, shown at the top of a topic's **Practice** tab and refreshed on a `diligent:attempt` custom event as the student answers.
3. **Real numeric parser** (`app.js`, used by `topic.js` + `exam.js`). `Diligent.parseNumeric()` — a safe recursive-descent evaluator (no `eval`) handling fractions (`1/2`), surds (`sqrt(2)`, `√2`, `2sqrt(3)`), `pi`/`e`, powers and implicit multiplication. Fixes the old grader that stripped to digits and turned `1/2` into `12`. Short answers also get a numeric-equivalence fallback (½ vs 0.5).
4. **Three-stage hints + productive struggle** (`app.js` + `topic.js`). Hints step **recall → structure → first step** (a question may override with its own `hints` array). A wrong answer no longer auto-reveals the solution — it nudges retry, then surfaces a hint on the 2nd miss; the student can still force the solution open with the button.
5. **Functions unit** (`content/functions.js`, registered in `content/index.js` as `Section 1F`). 16 generators across four tiers + 3 CSEC-style mark-scheme questions, covering the eight §1 Functions objectives.

**Formula fix (carried over):** `protectMath()` in `app.js` escapes every `<`/`>` inside `$…$`/`$$…$$` to `\lt`/`\gt` before innerHTML, so a literal `<` in maths (e.g. `$(k+1)^2<144$`) is no longer eaten by the HTML parser. Wired through `el()` and every direct-innerHTML site in `app.js`/`topic.js`/`exam.js`, including the worked-example steps that originally leaked.

Verification this pass: `verify-content.js` (all 385 generators × 40 draws — 0 errors), a Playwright smoke test (parser correctness incl. `1/2`→0.5, no-auto-reveal, staged hints, skill panel), and a deterministic `protectMath` check on the exact reported string. Note: the full 22-topic browser render scan is slow (~2 min+); scan a few representative topics at a time rather than all at once.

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
