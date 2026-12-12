/* ============================================================
   Diligent Add Maths — render lint (dev tool, not shipped)

   verify.js checks the MATHS. This checks what the student SEES:
   it pushes every note, worked example, and question — across many
   random variants — through the real KaTeX renderer in Chrome and
   inspects the resulting DOM for:
     • .katex-error nodes            (invalid TeX)
     • a "$" surviving outside math  (unrendered delimiter)
     • a "\" surviving outside math  (LaTeX leaking into prose, e.g.
       "cost \$34" renders literally; "\$X$" leaves an orphaned "\")

   Run (needs `node tools/serve.js` in another terminal):
     node tools/render-lint.js          # 60 variants per question
     node tools/render-lint.js 200      # more variants, slower
   ============================================================ */
const puppeteer = require("puppeteer-core");
const { chromePath, BASE, clearServiceWorker, assertServer } = require("./_env");
const N = parseInt(process.argv[2] || "60", 10);

(async () => {
  await assertServer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: "new", args: ["--no-sandbox"] });
  const page = await browser.newPage();
  page.on("pageerror", e => console.log("  JS ERROR " + e.message));
  await page.goto(BASE + "/revise.html", { waitUntil: "networkidle0" });
  await clearServiceWorker(page);

  /* Coverage guard: these lints sweep window.DILIGENT_CONTENT, so they are only
     as good as the number of topics the page actually loaded. Assert that up
     front — a silently-shrunk sweep would still print a reassuring green. */
  const coverage = await page.evaluate(() => ({
    loaded: Object.keys(window.DILIGENT_CONTENT || {}).length,
    live: (window.DILIGENT_TOPICS || []).filter(t => t.status === "live").length,
    failed: (window.DiligentLoader || {}).failed || []
  }));
  if (coverage.loaded !== coverage.live) {
    console.error(`Only ${coverage.loaded} of ${coverage.live} live topics loaded` +
      (coverage.failed.length ? ` (failed: ${coverage.failed.join(", ")})` : "") +
      " — refusing to lint a partial bank.");
    process.exit(2);
  }
  console.log(`Linting all ${coverage.loaded} live topics
`);

  const findings = await page.evaluate(async (N) => {
    const out = [];
    const box = document.createElement("div");
    box.style.cssText = "position:absolute;left:-99999px;top:0;width:800px";
    document.body.appendChild(box);

    const check = (html, where) => {
      box.innerHTML = html;
      try {
        renderMathInElement(box, {
          delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
          throwOnError: false
        });
      } catch (e) { out.push({ where, kind: "RENDER THREW", detail: e.message }); return; }

      const err = box.querySelector(".katex-error");
      if (err) out.push({ where, kind: "KATEX ERROR", detail: err.textContent.slice(0, 80), src: html.slice(0, 140) });

      const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        if (n.parentElement.closest(".katex")) continue;   // properly rendered math
        const t = n.nodeValue;
        if (t.includes("$"))
          out.push({ where, kind: "UNRENDERED $", detail: t.trim().slice(0, 90), src: html.slice(0, 140) });
        const m = t.match(/\\[a-zA-Z$]*/);
        if (m)
          out.push({ where, kind: "STRAY BACKSLASH", detail: JSON.stringify(m[0]) + "  in: " + t.trim().slice(0, 80), src: html.slice(0, 140) });
      }
    };

    for (const [id, c] of Object.entries(window.DILIGENT_CONTENT)) {
      if (c.overview) check(c.overview, id + " / overview");
      (c.notes || []).forEach((s, i) => check(s.html, `${id} / notes[${i}] "${s.heading}"`));
      (c.examples || []).forEach((e, i) => {
        check(e.problem, `${id} / example[${i}] problem`);
        (e.steps || []).forEach((s, k) => check(s, `${id} / example[${i}] step[${k}]`));
      });
      const tiers = { ...(c.practice || {}), pastpaper: c.pastpaper || [] };
      for (const [tier, list] of Object.entries(tiers)) {
        for (const qd of list) {
          const seen = new Set();
          for (let i = 0; i < (qd.gen ? N : 1); i++) {
            let q;
            try { q = window.DiligentRand.tidy(qd.gen ? qd.gen(window.DiligentRand) : qd); }
            catch (e) { out.push({ where: `${id}/${tier}/${qd.id}`, kind: "GEN THREW", detail: e.message }); break; }
            const before = out.length;
            check(q.prompt, `${id}/${tier}/${qd.id} prompt`);
            check(q.solution, `${id}/${tier}/${qd.id} solution`);
            (q.options || []).forEach((o, k) => check(String(o), `${id}/${tier}/${qd.id} option[${k}]`));
            for (let j = out.length - 1; j >= before; j--) {          // one report per distinct problem
              const key = out[j].kind + "|" + out[j].where;
              if (seen.has(key)) out.splice(j, 1); else seen.add(key);
            }
          }
        }
      }
    }
    box.remove();
    return out;
  }, N);

  await browser.close();

  console.log(`Render lint — ${N} variants per generated question\n`);
  if (!findings.length) { console.log("✅ NO RENDERING PROBLEMS FOUND"); process.exit(0); }
  const byKind = {};
  findings.forEach(f => (byKind[f.kind] = byKind[f.kind] || []).push(f));
  for (const [kind, list] of Object.entries(byKind)) {
    console.log(`\n### ${kind}  (${list.length})`);
    list.slice(0, 25).forEach(f => {
      console.log("  • " + f.where + "\n      " + f.detail);
      if (f.src) console.log("      src: " + f.src.replace(/\s+/g, " "));
    });
    if (list.length > 25) console.log("  … " + (list.length - 25) + " more");
  }
  console.log("\n❌ " + findings.length + " finding(s)");
  process.exit(1);
})();
