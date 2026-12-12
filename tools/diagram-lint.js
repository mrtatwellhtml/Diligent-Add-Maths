/* ============================================================
   Diligent Add Maths — diagram lint (dev tool, not shipped)

   Diagram labels are generated from the random values, so a figure
   that looks fine with "8 cm" can clip with "72 cm". This renders
   every question containing an <svg> across many variants, measures
   each label's real bounding box, and reports:
     • labels spilling outside the viewBox (clipped on screen)
     • labels overlapping each other (unreadable)

   Run (needs `node tools/serve.js` in another terminal):
     node tools/diagram-lint.js         # 150 variants per question
     node tools/diagram-lint.js 400
   ============================================================ */
const puppeteer = require("puppeteer-core");
const { chromePath, BASE, clearServiceWorker, assertServer } = require("./_env");
const N = parseInt(process.argv[2] || "150", 10);

(async () => {
  await assertServer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: "new", args: ["--no-sandbox"] });
  const page = await browser.newPage();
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

  const res = await page.evaluate((N) => {
    const clipped = [], collided = [];
    const host = document.createElement("div");
    host.style.cssText = "position:absolute;left:0;top:0;width:400px";
    document.body.appendChild(host);

    const measure = (html, where) => {
      if (!/<svg/i.test(html)) return;
      host.innerHTML = html;
      host.querySelectorAll("svg").forEach(s => {
        const [vx, vy, vw, vh] = (s.getAttribute("viewBox") || "0 0 0 0").split(/\s+/).map(Number);
        const boxes = [];
        s.querySelectorAll("text").forEach(t => {
          let bb; try { bb = t.getBBox(); } catch (e) { return; }
          boxes.push({ t: t.textContent, bb });
          const over = [];
          if (bb.x < vx - 0.5) over.push("left by " + (vx - bb.x).toFixed(1));
          if (bb.y < vy - 0.5) over.push("top by " + (vy - bb.y).toFixed(1));
          if (bb.x + bb.width > vx + vw + 0.5) over.push("right by " + (bb.x + bb.width - vx - vw).toFixed(1));
          if (bb.y + bb.height > vy + vh + 0.5) over.push("bottom by " + (bb.y + bb.height - vy - vh).toFixed(1));
          if (over.length) clipped.push({ where, label: t.textContent, over: over.join(", ") });
        });
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i].bb, c = boxes[j].bb;
          const ox = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x);
          const oy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
          if (ox > 1 && oy > 1)
            collided.push({ where, a: boxes[i].t, b: boxes[j].t, overlap: ox.toFixed(1) + "x" + oy.toFixed(1) });
        }
      });
    };

    for (const [id, c] of Object.entries(window.DILIGENT_CONTENT)) {
      (c.notes || []).forEach((s, i) => measure(s.html, `${id}/notes[${i}]`));
      (c.examples || []).forEach((e, i) => {
        measure(e.problem, `${id}/example[${i}]`);
        (e.steps || []).forEach(st => measure(st, `${id}/example[${i}] step`));
      });
      const tiers = { ...(c.practice || {}), pastpaper: c.pastpaper || [] };
      for (const [tier, list] of Object.entries(tiers))
        for (const qd of list)
          for (let i = 0; i < (qd.gen ? N : 1); i++) {
            let q; try { q = window.DiligentRand.tidy(qd.gen ? qd.gen(window.DiligentRand) : qd); } catch (e) { break; }
            measure(q.prompt, `${id}/${tier}/${qd.id} prompt`);
            measure(q.solution, `${id}/${tier}/${qd.id} solution`);
          }
    }
    host.remove();
    const uniq = (arr, key) => { const m = new Map(); arr.forEach(x => { const k = key(x); if (!m.has(k)) m.set(k, x); }); return [...m.values()]; };
    return {
      clipped: uniq(clipped, x => x.where + "|" + x.label + "|" + x.over),
      collided: uniq(collided, x => x.where + "|" + x.a + "|" + x.b)
    };
  }, N);

  await browser.close();
  console.log(`Diagram lint — ${N} variants per generated question\n`);
  if (res.clipped.length) {
    console.log("### CLIPPED LABELS (" + res.clipped.length + ")");
    res.clipped.slice(0, 20).forEach(c => console.log(`  • ${c.where}\n      "${c.label}" spills ${c.over}`));
  }
  if (res.collided.length) {
    console.log("\n### OVERLAPPING LABELS (" + res.collided.length + ")");
    res.collided.slice(0, 20).forEach(c => console.log(`  • ${c.where}\n      "${c.a}" over "${c.b}" (${c.overlap})`));
  }
  const total = res.clipped.length + res.collided.length;
  console.log(total ? "\n❌ " + total + " diagram issue(s)" : "✅ ALL DIAGRAM LABELS FIT INSIDE THE VIEWBOX, NO OVERLAPS");
  process.exit(total ? 1 : 0);
})();
