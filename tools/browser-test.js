/* ============================================================
   Diligent Add Maths — browser smoke test (dev tool, not shipped)

   Drives a real Chrome through the whole app and checks that it
   actually works for a student: every topic page builds, KaTeX
   renders, examples reveal, all four practice tiers load, the
   regenerate button produces new questions, grading marks right
   and wrong answers correctly, diagrams render at a sane size,
   Mixed Revision generates a set, and the PWA installs.

   Screenshots of every page land in tools/shots/.

   Run (needs `node tools/serve.js` in another terminal):
     node tools/browser-test.js
   ============================================================ */
const puppeteer = require("puppeteer-core");
const path = require("path");
const { chromePath, BASE, clearServiceWorker, assertServer } = require("./_env");

const SHOTS = path.resolve(__dirname, "shots");
require("fs").mkdirSync(SHOTS, { recursive: true });

// every topic the registry marks live (read the registry, don't hardcode)
global.window = global.window || {};
require(path.join(__dirname, "..", "content", "index.js"));
const TOPICS = global.window.DILIGENT_TOPICS.filter(t => t.status === "live").map(t => t.id);
// the exam-paper sets (strand "Exam Practice") have notes and exam questions only: no examples or tiers
const PAPERS = new Set(global.window.DILIGENT_TOPICS.filter(t => t.strand === "Exam Practice").map(t => t.id));

let fails = [];
const fail = (where, msg) => { fails.push(where + ": " + msg); console.log("  ✗ " + where + " — " + msg); };
const ok = m => console.log("  ✓ " + m);

function watch(page, tag) {
  const errs = [];
  page.on("pageerror", e => errs.push("JS ERROR " + e.message));
  page.on("console", m => { if (m.type() === "error") errs.push("CONSOLE " + m.text()); });
  page.on("requestfailed", r => errs.push("REQ FAILED " + r.url() + " " + (r.failure()||{}).errorText));
  return errs;
}

(async () => {
  await assertServer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: "new",
    args: ["--no-sandbox"] });
  console.log("Testing " + TOPICS.length + " live topics at " + BASE);

  /* ---------------- HOME ---------------- */
  console.log("\n=== index.html ===");
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    const errs = watch(page);
    await page.goto(BASE + "/index.html", { waitUntil: "networkidle0" });
    await clearServiceWorker(page);
    // scoped to the grid: the study plan also links to topic.html
    const cards = await page.$$eval("#topic-grid .topic-card", n => n.length).catch(() => 0);
    cards >= TOPICS.length ? ok("topic grid shows " + cards + " entries")
      : fail("index", "grid shows " + cards + " links but " + TOPICS.length + " topics are live");
    await page.screenshot({ path: path.join(SHOTS, "home.png"), fullPage: true });
    errs.forEach(e => fail("index", e));
    await page.close();
  }

  /* ---------------- WEAK-TOPIC SURFACING ----------------
     The home page has to tell a student where they actually stand. The score
     dot reports the band (2/9 must not look as healthy as 9/9), and the study
     plan ("Your next mission") points at the weakest topic. Both are driven
     from the progress store (diligent-am-progress-v2), so this seeds that store
     directly and reads back what is shown.                                  */
  console.log("\n=== weak topics on the home page ===");
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1000 });
    const errs = watch(page);
    await page.goto(BASE + "/index.html", { waitUntil: "networkidle0" });

    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle0" });
    const noPlan = await page.$eval("#study-plan", n => getComputedStyle(n).display);
    noPlan === "none" ? ok("no progress yet → no study plan")
                      : fail("weak", "study plan showing with an empty store");

    /* Four deliberately chosen standings: too-little-evidence, weak, mixed and
       secure. Only the middle two should be called out. */
    const [early, weak, mixed, secure] = TOPICS;
    await page.evaluate(([early, weak, mixed, secure]) => {
      const now = Date.now();
      const fill = (n, k) => {
        const q = {};
        for (let i = 0; i < n; i++) q["q" + i] = { a: 1, c: i < k ? 1 : 0, ft: i < k ? 1 : 0, ts: now };
        return { q, s: {} };
      };
      localStorage.setItem("diligent-am-progress-v2", JSON.stringify({
        [early]:  fill(2, 0),    // 0/2  — below the evidence threshold, no verdict
        [weak]:   fill(10, 2),   // 20%  — weak
        [mixed]:  fill(10, 7),   // 70%  — mixed
        [secure]: fill(10, 10)   // 100% — secure
      }));
    }, [early, weak, mixed, secure]);
    await page.reload({ waitUntil: "networkidle0" });

    const plan = await page.evaluate(() => {
      const p = document.getElementById("study-plan");
      const first = p.querySelector('a[href^="topic.html"]');
      return {
        shown: getComputedStyle(p).display !== "none",
        mission: first ? first.getAttribute("href") : null,
        revise: Diligent.topicsToRevise().map(t => t.id)
      };
    });
    plan.shown ? ok("study plan appears once there is progress")
               : fail("weak", "study plan stayed hidden despite two weak topics");
    plan.mission === `topic.html?id=${weak}`
      ? ok("next mission is the weakest topic")
      : fail("weak", "expected the mission to be " + weak + " but it links " + plan.mission);
    plan.revise.join() === [weak, mixed].join()
      ? ok("topics to revise: the weak and mixed ones, worst first, and nothing else")
      : fail("weak", "expected [" + [weak, mixed] + "] to revise but got [" + plan.revise + "]");

    // the dot has to disagree with itself across bands, or it is telling nobody anything
    const dots = await page.evaluate(([weak, secure]) => {
      const dotFor = id => {
        const card = document.querySelector(`#topic-grid a[href="topic.html?id=${id}"]`);
        const d = card && card.querySelector(".progress-dot");
        return d ? getComputedStyle(d).backgroundColor : null;
      };
      return { weak: dotFor(weak), secure: dotFor(secure) };
    }, [weak, secure]);
    dots.weak && dots.secure && dots.weak !== dots.secure
      ? ok("score dot differs by band (weak " + dots.weak + " vs secure " + dots.secure + ")")
      : fail("weak", "score dot is the same colour for 20% and 100%: " + JSON.stringify(dots));

    await page.screenshot({ path: path.join(SHOTS, "home-weak.png"), fullPage: false });
    await page.evaluate(() => localStorage.clear());
    errs.forEach(e => fail("weak", e));
    await page.close();
  }

  /* ---------------- EACH TOPIC ---------------- */
  for (const id of TOPICS) {
    console.log("\n=== topic.html?id=" + id + " ===");
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1000 });
    const errs = watch(page);
    await page.goto(`${BASE}/topic.html?id=${id}`, { waitUntil: "networkidle0" });
    await new Promise(r => setTimeout(r, 400));

    // page actually built (not the "Topic not found" fallback)
    const built = await page.$eval("#topic-head h1", n => n.textContent.trim()).catch(() => null);
    if (!built) { fail(id, "topic head did not render"); errs.forEach(e => fail(id, e)); await page.close(); continue; }
    ok("heading: " + built);

    /* The topic pages load content on demand: exactly the ?id= topic, nothing
       else. Asserted per topic so a regression to loading the whole bank (or
       to loading the wrong file) shows up here rather than as a slow page. */
    const onDemand = await page.evaluate(() => Object.keys(window.DILIGENT_CONTENT || {}));
    (onDemand.length === 1 && onDemand[0] === id)
      ? ok("loaded on demand: only " + id)
      : fail(id, "expected " + id + " alone, got " + onDemand.length + " topic(s): " + onDemand.join(", "));

    // KaTeX actually rendered, and no KaTeX error nodes
    const math = await page.$$eval(".katex", n => n.length);
    math > 0 ? ok(math + " KaTeX nodes rendered") : fail(id, "no KaTeX output on the page");
    const kerr = await page.$$eval(".katex-error", n => n.map(x => x.textContent).slice(0, 3));
    if (kerr.length) fail(id, "KaTeX errors: " + JSON.stringify(kerr));

    // leftover math delimiters / command leaks in visible text.
    // Inspect text nodes OUTSIDE .katex — KaTeX's hidden MathML annotation
    // echoes the raw TeX, so innerText would give false positives.
    const raw = await page.evaluate(() => {
      const bad = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        if (n.parentElement.closest(".katex, script, style")) continue;
        if (/[$\\]/.test(n.nodeValue)) bad.push(n.nodeValue.trim().slice(0, 90));
      }
      return [...new Set(bad)].slice(0, 3);
    });
    if (raw.length) fail(id, "unrendered math in text: " + JSON.stringify(raw));

    // notes sections
    const notes = await page.$$eval("#panel-notes .note-section", n => n.length);
    notes > 0 ? ok(notes + " notes sections") : fail(id, "no notes sections");

    // tabs are found by name: an exam-paper set has only Notes and Exam Questions
    const tab = re => page.evaluate(src => {
      const b = [...document.querySelectorAll(".tab-btn")].find(x => new RegExp(src).test(x.textContent));
      if (b) b.click();
      return !!b;
    }, re.source);
    const has = await page.evaluate(id => {
      const c = window.DILIGENT_CONTENT[id] || {};
      return { examples: !!(c.examples || []).length, practice: !!c.practice, past: !!(c.pastpaper || []).length };
    }, id);
    if (PAPERS.has(id)) {
      ok("exam-paper set: notes and exam questions only");
      if (!has.past) fail(id, "exam-paper set has no questions");
    } else {
      if (!has.examples) fail(id, "no worked examples in the content");
      if (!has.practice) fail(id, "no practice tiers in the content");
    }

    // worked examples reveal
    if (has.examples) {
    await tab(/Worked Examples/);
    const exN = await page.$$eval("#panel-examples .example", n => n.length);
    exN > 0 ? ok(exN + " worked examples") : fail(id, "no worked examples");
    // steps reveal one at a time ("Show next step"), or all at once ("Reveal all")
    const revealed = await page.evaluate(() => {
      const b = document.querySelector("#panel-examples .reveal-btn");
      if (!b) return null;
      const card = b.closest(".example");
      const steps = [...card.querySelectorAll(".solution .step")];
      const shown = () => steps.filter(s => !s.hidden).length;
      const before = shown(); b.click();
      const afterOne = shown();
      const all = [...card.querySelectorAll("button")].find(x => /Reveal all/.test(x.textContent));
      if (all) all.click();
      return { before, afterOne, afterAll: shown(), steps: steps.length };
    });
    if (!revealed) fail(id, "no reveal button on examples");
    else if (revealed.before !== 0 || revealed.afterOne !== 1) fail(id, "example did not reveal one step at a time: " + JSON.stringify(revealed));
    else if (revealed.afterAll !== revealed.steps) fail(id, "Reveal all left steps hidden: " + JSON.stringify(revealed));
    else ok("example reveal works, one step at a time (" + revealed.steps + " steps)");
    }

    // practice: all four tiers
    if (has.practice) {
    await tab(/Practice/);
    for (let t = 0; t < 4; t++) {
      await page.evaluate(i => document.querySelectorAll(".tier-btn")[i].click(), t);
      await new Promise(r => setTimeout(r, 250));
      const info = await page.evaluate(() => ({
        label: document.querySelector(".tier-btn.active").textContent,
        n: document.querySelectorAll("#panel-practice .q-card").length,
        katex: document.querySelectorAll("#panel-practice .katex").length
      }));
      info.n > 0 ? ok("tier " + info.label + ": " + info.n + " questions, " + info.katex + " math nodes")
                 : fail(id, "tier " + info.label + " rendered no questions");
    }

    // regenerate: 🔁 New numbers must change the prompt.
    // Some topics are intentionally static (e.g. authentic-csec reproduces real
    // past-paper questions verbatim, where randomising would defeat the point),
    // so only require the button where the content actually defines generators.
    await page.evaluate(() => document.querySelectorAll(".tier-btn")[0].click());
    await new Promise(r => setTimeout(r, 200));
    const regen = await page.evaluate(async (topicId) => {
      const easy = ((window.DILIGENT_CONTENT[topicId] || {}).practice || {}).easy || [];
      const expected = easy.some(q => q.gen);
      const card = [...document.querySelectorAll("#panel-practice .q-card")]
        .find(c => [...c.querySelectorAll("button")].some(b => b.textContent.includes("New numbers")));
      if (!card) return { expected, missing: true };
      const btn = [...card.querySelectorAll("button")].find(b => b.textContent.includes("New numbers"));
      const seen = new Set();
      for (let i = 0; i < 12; i++) { seen.add(card.querySelector(".q-prompt").innerText); btn.click(); await new Promise(r => setTimeout(r, 15)); }
      return { expected, variants: seen.size };
    }, id);
    if (regen.missing) {
      regen.expected ? fail(id, "Easy tier defines gen() but rendered no regenerate button")
                     : ok("static question set by design — no regenerate button, correctly absent");
    } else regen.variants > 1 ? ok("New numbers produced " + regen.variants + " distinct prompts in 12 clicks")
                              : fail(id, "New numbers did not change the question");
    }

    // past papers / exam questions
    if (has.past) {
      await tab(/Past Papers|Exam Questions/);
      const pp = await page.$$eval("#panel-pastpaper .q-card", n => n.length);
      pp > 0 ? ok(pp + " past-paper questions") : fail(id, "no past-paper questions");
    }

    // diagrams
    if (id === "trigonometry") {
      await tab(/Practice/);
      const svg = await page.evaluate(() => {
        const s = document.querySelectorAll("#panel-practice .q-prompt svg");
        if (!s.length) return null;
        const boxes = [...s].map(x => { const b = x.getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height), texts: x.querySelectorAll("text").length }; });
        return { count: s.length, boxes: boxes.slice(0, 4) };
      });
      if (!svg) fail(id, "no SVG diagrams rendered in practice prompts");
      else {
        const bad = svg.boxes.filter(b => b.w < 40 || b.h < 40);
        bad.length ? fail(id, "SVG rendered with collapsed size: " + JSON.stringify(bad))
                   : ok(svg.count + " SVG diagrams, sizes " + JSON.stringify(svg.boxes));
      }
      await page.screenshot({ path: path.join(SHOTS, "trig-practice.png"), fullPage: false });
    }

    await tab(has.practice ? /Practice/ : /Past Papers|Exam Questions/);
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: path.join(SHOTS, "topic-" + id + ".png"), fullPage: false });
    errs.forEach(e => fail(id, e));
    await page.close();
  }

  /* ---------------- GRADING ENGINE (deterministic) ---------------- */
  console.log("\n=== grading engine ===");
  {
    const page = await browser.newPage();
    const errs = watch(page);
    await page.goto(BASE + "/topic.html?id=variation", { waitUntil: "networkidle0" });
    const r = await page.evaluate(() => {
      const out = {};
      const host = document.createElement("div"); document.body.appendChild(host);
      const drive = (qdef, typed, pick) => {
        host.innerHTML = "";
        const c = Diligent.buildQuestionCard(qdef, { label: "T" });
        host.appendChild(c);
        if (pick != null) c.querySelectorAll(".opt input")[pick].checked = true;
        else c.querySelector("input[type=text]").value = typed;
        [...c.querySelectorAll("button")].find(b => b.textContent === "Check").click();
        const fb = c.querySelector(".feedback");
        // the hint box also has class "worked"; the worked solution is the last one
        const ws = c.querySelectorAll(".worked");
        return { text: fb.textContent, cls: fb.className, workedShown: !ws[ws.length - 1].hidden };
      };
      const num = { id: "t-num", type: "numeric", answer: 42, tol: 0.01, prompt: "n?", solution: "<p>42</p>" };
      out.numRight = drive(num, "42");
      out.numWrong = drive(num, "41");
      out.numTol   = drive({ ...num, answer: 3.14159, tol: 0.01 }, "3.14");
      const mcq = { id: "t-mcq", type: "mcq", options: ["A", "B", "C"], answer: 1, prompt: "m?", solution: "<p>B</p>" };
      out.mcqRight = drive(mcq, null, 1);
      out.mcqWrong = drive(mcq, null, 2);
      const sh = { id: "t-sh", type: "short", answer: ["x = 3", "3"], prompt: "s?", solution: "<p>3</p>" };
      out.shRight = drive(sh, "  X = 3 ");
      out.shWrong = drive(sh, "4");
      host.remove();
      return out;
    });
    const expect = (k, wantOk) => {
      const got = r[k];
      const isOk = /ok/.test(got.cls) && got.text.includes("✓");
      isOk === wantOk ? ok(k + " → " + got.text.trim())
                      : fail("grading", k + " expected " + (wantOk ? "correct" : "incorrect") + " but got: " + got.text.trim());
      // productive struggle: the worked solution opens on a right answer; a wrong one gets hints first
      if (got.workedShown !== wantOk) fail("grading", k + (wantOk ? " did not reveal the worked solution after a right answer"
                                                                 : " handed over the worked solution after one wrong answer"));
    };
    expect("numRight", true); expect("numWrong", false); expect("numTol", true);
    expect("mcqRight", true); expect("mcqWrong", false);
    expect("shRight", true);  expect("shWrong", false);
    errs.forEach(e => fail("grading", e));
    await page.close();
  }

  /* ---------------- MIXED REVISION ---------------- */
  console.log("\n=== revise.html ===");
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1000 });
    const errs = watch(page);
    await page.goto(BASE + "/revise.html", { waitUntil: "networkidle0" });
    await new Promise(r => setTimeout(r, 400));
    let n = await page.$$eval(".q-card", x => x.length);
    if (!n) {
      const btn = await page.evaluate(() => {
        const b = [...document.querySelectorAll("button")].find(x => /generate|start|new set|build/i.test(x.textContent));
        if (b) { b.click(); return b.textContent.trim(); } return null;
      });
      await new Promise(r => setTimeout(r, 600));
      n = await page.$$eval(".q-card", x => x.length);
      if (btn) ok("clicked \"" + btn + "\"");
    }
    n > 0 ? ok(n + " mixed questions generated") : fail("revise", "no questions generated");

    /* Mixed Revision needs every live topic. A registry entry whose content file
       is missing is skipped by the loader rather than crashing the page, so it
       would otherwise vanish from the pool unnoticed — check for it explicitly. */
    const cov = await page.evaluate(() => ({
      loaded: Object.keys(window.DILIGENT_CONTENT || {}).length,
      live: (window.DILIGENT_TOPICS || []).filter(t => t.status === "live").length,
      failed: (window.DiligentLoader || {}).failed || []
    }));
    if (cov.failed.length) fail("revise", "content files failed to load: " + cov.failed.join(", "));
    cov.loaded === cov.live
      ? ok("all " + cov.live + " live topics loaded")
      : fail("revise", "only " + cov.loaded + " of " + cov.live + " live topics loaded");
    const kerr = await page.$$eval(".katex-error", x => x.length);
    if (kerr) fail("revise", kerr + " KaTeX error nodes");
    const mixed = await page.$$eval(".q-source, .q-num", ns => new Set(ns.map(n => n.textContent)).size);
    ok("distinct question labels/sources: " + mixed);
    await page.screenshot({ path: path.join(SHOTS, "revise.png"), fullPage: false });
    errs.forEach(e => fail("revise", e));
    await page.close();
  }

  /* ---------------- SEARCH ---------------- */
  console.log("\n=== search.html ===");
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1000 });
    const errs = watch(page);

    const find = async q => {
      await page.goto(`${BASE}/search.html?q=${encodeURIComponent(q)}`, { waitUntil: "networkidle0" });
      await new Promise(r => setTimeout(r, 350));
      return page.evaluate(() => ({
        count: document.getElementById("result-count").textContent,
        boxValue: document.getElementById("q").value,
        topics: [...document.querySelectorAll("#results h2 a")].map(a => a.textContent),
        links: [...document.querySelectorAll("#results h2 a")].map(a => a.getAttribute("href")),
        kinds: [...document.querySelectorAll("#results .chip")].map(c => c.textContent),
        loaded: Object.keys(window.DILIGENT_CONTENT || {}).length,
        live: (window.DILIGENT_TOPICS || []).filter(t => t.status === "live").length,
        groups: [...document.querySelectorAll("#results > div")].map(d => ({
          topic: d.querySelector("h2 a").textContent,
          kinds: [...d.querySelectorAll(".chip")].map(c => c.textContent)
        }))
      }));
    };

    // search reads across every topic, so the whole bank has to be there
    const ft = await find("factor theorem");
    ft.loaded === ft.live ? ok("all " + ft.live + " live topics loaded for search")
                          : fail("search", "only " + ft.loaded + " of " + ft.live + " topics loaded");
    ft.boxValue === "factor theorem" ? ok("?q= fills the box, so a search is shareable")
                                     : fail("search", "?q= not applied to the box: " + ft.boxValue);
    ft.topics[0] === "Polynomials & the Factor Theorem"
      ? ok('"factor theorem" ranks Polynomials & the Factor Theorem first')
      : fail("search", '"factor theorem" ranked [' + ft.topics.join(", ") + "]");
    /^topic\.html\?id=/.test(ft.links[0] || "")
      ? ok("results link into the topic: " + ft.links[0])
      : fail("search", "result link malformed: " + ft.links[0]);

    const cr = await find("chain rule");
    cr.topics.includes("Differentiation")
      ? ok('"chain rule" finds Differentiation')
      : fail("search", '"chain rule" found [' + cr.topics.join(", ") + "]");

    const none = await find("zzzznotathing");
    none.topics.length === 0 && /Nothing matches/.test(none.count)
      ? ok("a query that matches nothing says so, and lists nothing")
      : fail("search", "nonsense query returned " + none.topics.length + " topics: " + none.count);

    /* The index deliberately covers only stable text. Questions written out
       literally are searchable; generators are not, because their numbers are
       drawn fresh each time and a snippet would quote numbers the student will
       never see again. Two kinds of topic make that testable: the past-paper
       sets are entirely literal, Kinematics practice entirely generated. */
    const lit = await find("state the period");
    lit.topics.includes("Authentic Past Papers")
      ? ok("literal past-paper questions are searchable")
      : fail("search", "literal question not found — got [" + lit.topics.join(", ") + "]");

    /* "A body starts at … m/s" is fixed wording inside a Kinematics generator
       (kin-e3) and appears nowhere in its notes, overview or examples — so
       Kinematics showing up here at all would mean generated prompts had been
       indexed. Asserting on the group's presence rather than on the chips shown:
       only the top few rows per topic are rendered, and a generated hit scores
       too low to reach them, so a chip-based check passes even when the
       exclusion is removed. */
    const gen = await find("body starts at");
    gen.topics.includes("Kinematics")
      ? fail("search", "generated question text was indexed — Kinematics matched generator-only wording")
      : ok("generated questions stay out of the index");

    await page.screenshot({ path: path.join(SHOTS, "search.png"), fullPage: false });
    errs.forEach(e => fail("search", e));
    await page.close();
  }

  /* ---------------- EXAM MODE ---------------- */
  console.log("\n=== exam.html ===");
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1000 });
    const errs = watch(page);
    await page.goto(BASE + "/exam.html", { waitUntil: "networkidle0" });
    await new Promise(r => setTimeout(r, 400));

    const topicOpts = await page.$$eval("#exam-topic option", n => n.length);
    topicOpts >= TOPICS.length ? ok("topic picker lists " + topicOpts + " options (all + " + TOPICS.length + " topics)")
                               : fail("exam", "topic picker has " + topicOpts + " options, expected " + (TOPICS.length + 1));

    /* Grading is made deterministic by swapping one live topic's question bank
       for items whose answers we know, then sitting the exam on that topic. */
    const seed = await page.evaluate((tid) => {
      const c = window.DILIGENT_CONTENT[tid];
      c.practice = {
        easy:      [{ id: "x1", type: "numeric", answer: 42, tol: 0.01, prompt: "NUMQ", solution: "<p>42</p>" }],
        medium:    [{ id: "x2", type: "mcq", options: ["A", "B", "C"], answer: 1, prompt: "MCQQ", solution: "<p>B</p>" }],
        hard:      [{ id: "x3", type: "short", answer: ["x = 3", "3"], prompt: "SHORTQ", solution: "<p>3</p>" }],
        extension: []
      };
      c.pastpaper = [];
      return tid;
    }, TOPICS[0]);

    const sit = async (mode) => {
      await page.goto(BASE + "/exam.html", { waitUntil: "networkidle0" });
      await page.evaluate((tid) => {
        const c = window.DILIGENT_CONTENT[tid];
        c.practice = {
          easy:      [{ id: "x1", type: "numeric", answer: 42, tol: 0.01, prompt: "NUMQ", solution: "<p>42</p>" }],
          medium:    [{ id: "x2", type: "mcq", options: ["A", "B", "C"], answer: 1, prompt: "MCQQ", solution: "<p>B</p>" }],
          hard:      [{ id: "x3", type: "short", answer: ["x = 3", "3"], prompt: "SHORTQ", solution: "<p>3</p>" }],
          extension: []
        };
        c.pastpaper = [];
        document.getElementById("exam-count").value = "10";
        document.getElementById("exam-time").value = "0";      // untimed
        document.getElementById("exam-topic").value = tid;
        document.getElementById("exam-start").click();
      }, seed);
      await new Promise(r => setTimeout(r, 400));
      return page.evaluate((mode) => {
        const cards = [...document.querySelectorAll("#exam-paper .q-card")];
        if (mode !== "blank") cards.forEach(c => {
          const p = c.querySelector(".q-prompt").innerText;
          const right = mode === "right";
          if (/MCQQ/.test(p)) c.querySelectorAll(".opt input")[right ? 1 : 2].checked = true;
          else if (/NUMQ/.test(p)) c.querySelector("input[type=text]").value = right ? "42" : "41";
          else if (/SHORTQ/.test(p)) c.querySelector("input[type=text]").value = right ? " X = 3 " : "9";
        });
        [...document.querySelectorAll("#exam-paper button")].find(b => /Submit exam/.test(b.textContent)).click();
        const panel = document.getElementById("exam-result");
        const res = panel.innerText.replace(/\s+/g, " ");
        const worked = document.querySelectorAll("#exam-paper .worked:not([hidden])").length;
        const disabled = document.querySelectorAll("#exam-paper input:disabled").length;
        const inputs = document.querySelectorAll("#exam-paper input").length;
        return { cards: cards.length, res, worked, disabled, inputs,
                 // innerText still reads hidden elements, so check it is really on screen
                 resultVisible: panel.getBoundingClientRect().height > 0 &&
                                getComputedStyle(panel).display !== "none",
                 notAnswered: [...document.querySelectorAll("#exam-paper .feedback")].filter(f => /Not answered/.test(f.textContent)).length };
      }, mode);
    };

    const right = await sit("right");
    right.cards === 10 ? ok("exam paper built 10 questions")
                       : fail("exam", "asked for 10 questions, got " + right.cards);
    /^Score: 10 \/ 10\b/.test(right.res) && /100%/.test(right.res)
      ? ok("all-correct submission → " + right.res.slice(0, 40))
      : fail("exam", "all-correct submission did not score 10/10: " + right.res.slice(0, 90));
    right.resultVisible ? ok("score panel is actually visible after submit")
                        : fail("exam", "score panel computed but not displayed (display:none) — student sees no score");
    right.worked === right.cards ? ok("all " + right.worked + " worked solutions revealed after submit")
                                 : fail("exam", "only " + right.worked + "/" + right.cards + " worked solutions revealed");
    right.disabled === right.inputs && right.inputs > 0
      ? ok("all " + right.inputs + " inputs locked after submit")
      : fail("exam", "inputs not locked after submit (" + right.disabled + "/" + right.inputs + ")");

    const wrong = await sit("wrong");
    /^Score: 0 \/ 10\b/.test(wrong.res)
      ? ok("all-wrong submission → " + wrong.res.slice(0, 30))
      : fail("exam", "all-wrong submission did not score 0/10: " + wrong.res.slice(0, 90));

    const blank = await sit("blank");
    /^Score: 0 \/ 10\b/.test(blank.res) && blank.notAnswered === 10
      ? ok("blank submission → 0/10, all 10 marked “Not answered”")
      : fail("exam", "blank submission wrong: " + blank.res.slice(0, 60) + " / notAnswered=" + blank.notAnswered);

    /* A sat paper has to count towards the per-topic tally on the home page.
       Exam mode rendered its own cards and never recorded anything, so a whole
       timed paper left no trace — the store is wiped first so what is read back
       can only have come from the exam just submitted. */
    // the store (v2) keeps every attempt: q[qid] = { a: attempts, c: corrects, … }
    const readProgress = () => page.evaluate(tid => {
      const q = (JSON.parse(localStorage.getItem("diligent-am-progress-v2") || "{}")[tid] || {}).q || {};
      return { seen: Object.keys(q).sort(), correct: Object.keys(q).filter(k => q[k].c > 0).sort() };
    }, seed);

    await page.evaluate(() => localStorage.clear());
    await sit("right");
    const gotRight = await readProgress();
    gotRight.seen.join() === "x1,x2,x3" && gotRight.correct.join() === "x1,x2,x3"
      ? ok("full-marks paper recorded: seen " + gotRight.seen.join("/") + ", correct " + gotRight.correct.join("/"))
      : fail("exam", "exam attempts not recorded — seen [" + gotRight.seen + "], correct [" + gotRight.correct + "]");

    await page.evaluate(() => localStorage.clear());
    await sit("blank");
    const gotBlank = await readProgress();
    // an unanswered question was still on the paper and still scored nothing
    gotBlank.seen.join() === "x1,x2,x3" && gotBlank.correct.length === 0
      ? ok("abandoned answers recorded as seen but not correct")
      : fail("exam", "blank paper recorded wrongly — seen [" + gotBlank.seen + "], correct [" + gotBlank.correct + "]");

    // timed mode: the clock must appear and actually count down
    await page.goto(BASE + "/exam.html", { waitUntil: "networkidle0" });
    const timed = await page.evaluate(async () => {
      document.getElementById("exam-count").value = "10";
      document.getElementById("exam-time").value = "15";
      document.getElementById("exam-start").click();
      const first = document.getElementById("exam-clock").textContent;
      await new Promise(r => setTimeout(r, 2200));
      return { first, later: document.getElementById("exam-clock").textContent,
               shown: getComputedStyle(document.getElementById("exam-timerbar")).display !== "none" };
    });
    timed.shown && timed.first !== timed.later
      ? ok("timer runs: " + timed.first + " → " + timed.later)
      : fail("exam", "timer did not start/count down (" + JSON.stringify(timed) + ")");

    const kerr = await page.$$eval(".katex-error", n => n.length);
    if (kerr) fail("exam", kerr + " KaTeX error nodes on the paper");
    await page.screenshot({ path: path.join(SHOTS, "exam.png") });
    errs.forEach(e => fail("exam", e));
    await page.close();
  }

  /* ---------------- PWA / OFFLINE ---------------- */
  console.log("\n=== PWA ===");
  {
    const page = await browser.newPage();
    const errs = watch(page);
    await page.goto(BASE + "/index.html", { waitUntil: "networkidle0" });
    const man = await page.evaluate(async () => {
      const l = document.querySelector("link[rel=manifest]");
      if (!l) return null;
      const r = await fetch(l.href); const j = await r.json();
      return { name: j.name, icons: (j.icons || []).length, display: j.display, start: j.start_url };
    });
    man ? ok("manifest: " + man.name + " · " + man.icons + " icons · " + man.display) : fail("pwa", "no manifest link");
    if (man && !man.icons) fail("pwa", "manifest declares no icons");
    const sw = await page.evaluate(() => navigator.serviceWorker.ready.then(r => !!r.active).catch(e => "ERR " + e.message));
    sw === true ? ok("service worker activated") : fail("pwa", "service worker not active: " + sw);

    /* sw.js builds its precache list by importScripts()-ing the registry, so a
       new topic is cached automatically. Verify that actually happened: an
       uncached content file works online and breaks only offline, which is
       exactly the failure a browser test on a live server would otherwise miss. */
    const cached = await page.evaluate(async () => {
      const keys = await caches.keys();
      const names = [];
      for (const k of keys) {
        const reqs = await (await caches.open(k)).keys();
        reqs.forEach(r => names.push(new URL(r.url).pathname));
      }
      return names;
    });
    const wantCached = TOPICS.map(id => "content/" + id + ".js");
    const missing = wantCached.filter(p => !cached.some(c => c.endsWith("/" + p)));
    missing.length
      ? fail("pwa", missing.length + " content file(s) not precached, so offline use breaks: " + missing.slice(0, 5).join(", "))
      : ok("all " + wantCached.length + " topic files precached for offline use");

    /* KaTeX is served from this origin and precached, fonts included — the
       font list is read out of the stylesheet by sw.js rather than restated. */
    const fontState = await page.evaluate(async () => {
      const css = await (await fetch("assets/vendor/katex/katex.min.css")).text();
      const want = [...new Set([...css.matchAll(/url\(([^)]+)\)/g)]
        .map(m => "assets/vendor/katex/" + m[1].replace(/["']/g, "")))];
      const keys = await caches.keys();
      const have = [];
      for (const k of keys) (await (await caches.open(k)).keys()).forEach(r => have.push(new URL(r.url).pathname));
      return { want, missing: want.filter(p => !have.some(h => h.endsWith("/" + p))) };
    });
    fontState.missing.length
      ? fail("pwa", fontState.missing.length + " KaTeX font(s) not precached: " + fontState.missing.slice(0, 3).join(", "))
      : ok("all " + fontState.want.length + " KaTeX fonts precached");

    // icons actually exist?
    const iconState = await page.evaluate(async () => {
      const j = await (await fetch("manifest.webmanifest")).json();
      const out = [];
      for (const i of j.icons || []) { const r = await fetch(i.src); out.push(i.src + " " + r.status); }
      return out;
    });
    iconState.forEach(s => s.endsWith("200") ? ok("icon " + s) : fail("pwa", "icon missing → " + s));
    errs.forEach(e => fail("pwa", e));
    await page.close();
  }

  await browser.close();

  /* ---------------- FIRST LOAD WITH NO THIRD-PARTY NETWORK ----------------
     The case this is really about: a student installs the app from the home
     page, never opens a topic, then has no usable internet. KaTeX used to be a
     CDN script, cached only if it had already been fetched, so that student got
     raw "$x^2$" instead of mathematics. It is now same-origin and precached.

     Every external host is blocked at the resolver, which is the only way to
     make this honest. page.setOfflineMode() applies to the page's target and
     not to the service worker's, so the worker keeps its own network: with it,
     a CDN script is fetched by the worker and handed back as a 200 marked
     fromServiceWorker, and the check passes however the pages are written.
     Blocking resolution covers every target in the browser at once.        */
  console.log("\n=== first load with no third-party network ===");
  {
    const walled = await puppeteer.launch({
      executablePath: chromePath(), headless: "new",
      args: ["--no-sandbox", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"]
    });
    const page = await walled.newPage();
    await page.setViewport({ width: 1280, height: 1000 });
    const errs = watch(page);
    const blocked = [];
    page.on("requestfailed", r => { if (!r.url().includes("127.0.0.1")) blocked.push(r.url()); });

    // install from the home page, which carries no mathematics of its own
    await page.goto(BASE + "/index.html", { waitUntil: "networkidle0" });
    await clearServiceWorker(page);
    // ready resolves only once install's waitUntil — the precache — has finished
    const armed = await page.evaluate(() =>
      navigator.serviceWorker.ready.then(r => !!r.active).catch(e => "ERR " + e.message));
    armed === true ? ok("installed from the home page, precache complete")
                   : fail("offline", "service worker never became ready: " + armed);

    try {
      await page.goto(`${BASE}/topic.html?id=${TOPICS[0]}`, { waitUntil: "networkidle0" });
      await new Promise(r => setTimeout(r, 900));
      const built = await page.$eval("#topic-head h1", n => n.textContent.trim()).catch(() => null);
      built ? ok("topic page built: " + built) : fail("offline", "topic page did not build");
      const math = await page.$$eval(".katex", n => n.length);
      math > 0 ? ok(math + " KaTeX nodes rendered with no third-party network")
               : fail("offline", "no KaTeX output — maths would show as raw $ markup");
      const kerr = await page.$$eval(".katex-error", n => n.length);
      if (kerr) fail("offline", kerr + " KaTeX error nodes");
      /* The fonts have to arrive too, or the maths renders in a fallback face.
         document.fonts.check() is no use here — it answers true for a family
         nothing ever defined — so count the KaTeX faces the stylesheet actually
         registered and confirm one of them really loaded. */
      const fonts = await page.evaluate(async () => {
        const faces = [...document.fonts].filter(f => /^KaTeX/.test(f.family));
        const main = faces.find(f => f.family === "KaTeX_Main");
        if (main && main.status !== "loaded") { try { await main.load(); } catch (e) { /* reported below */ } }
        return { registered: faces.length, mainStatus: main ? main.status : "absent" };
      });
      fonts.registered > 0 && fonts.mainStatus === "loaded"
        ? ok(fonts.registered + " KaTeX font faces registered, KaTeX_Main loaded from this origin")
        : fail("offline", `KaTeX fonts unavailable (${fonts.registered} registered, KaTeX_Main ${fonts.mainStatus}) — maths renders in a fallback face`);
      blocked.length === 0
        ? ok("no request to any third-party host")
        : fail("offline", "still reaching outside this origin: " + [...new Set(blocked)].slice(0, 3).join(", "));
      await page.screenshot({ path: path.join(SHOTS, "offline-topic.png"), fullPage: false });
    } catch (e) {
      fail("offline", "navigation threw: " + e.message);
    }
    errs.forEach(e => fail("offline", e));
    await walled.close();
  }

  console.log("\n" + "=".repeat(60));
  if (fails.length) { console.log("❌ " + fails.length + " ISSUE(S):"); fails.forEach(f => console.log("  - " + f)); }
  else console.log("✅ ALL BROWSER CHECKS PASSED");
  console.log("screenshots → " + SHOTS);
  process.exit(fails.length ? 1 : 0);
})();
