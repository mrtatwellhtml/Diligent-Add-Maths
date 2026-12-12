/* ============================================================
   Diligent Add Maths — content verifier (dev tool, not shipped)
   Run from the project root:
     node tools/verify.js            # check every topic
     node tools/verify.js variation  # check one topic
     node tools/verify.js "" 5000    # all topics, 5000 runs each

   Checks each question generator: no throws, required fields,
   balanced KaTeX "$" delimiters, valid MCQ indices, and that a
   numeric solution's LAST number equals the answer key (within
   tolerance). Also flags generators with < 5 distinct versions.
   ============================================================ */
const fs = require("fs"), path = require("path");
global.window = {};
const base = path.resolve(__dirname, "..");
require(path.join(base, "assets/js/rand.js"));
for (const f of fs.readdirSync(path.join(base, "content")))
  if (f.endsWith(".js") && f !== "index.js") require(path.join(base, "content", f));

const R = global.window.DiligentRand, C = global.window.DILIGENT_CONTENT;
const topicId = process.argv[2], RUNS = parseInt(process.argv[3] || "3000", 10);
const topics = topicId ? [topicId] : Object.keys(C);

const lastNumber = h => {
  const cl = String(h).replace(/\\[a-zA-Z]+/g, " ").replace(/[a-zA-Z]/g, " ");
  const n = cl.match(/-?\d+(\.\d+)?/g);
  return n ? parseFloat(n[n.length - 1]) : null;
};
const odd = s => { let n = 0; for (let i = 0; i < s.length; i++) if (s[i] === "$" && s[i - 1] !== "\\") n++; return n % 2; };

let problems = 0;
for (const id of topics) {
  const c = C[id];
  if (!c) { console.log("NO CONTENT", id); problems++; continue; }
  const p = c.practice || {};   // the past-paper files have no practice tiers
  const all = [...(p.easy || []), ...(p.medium || []), ...(p.hard || []), ...(p.extension || []), ...(c.pastpaper || [])];
  for (const qd of all) {
    const seen = new Set();
    for (let i = 0; i < RUNS; i++) {
      let q; try { q = R.tidy(qd.gen ? qd.gen(R) : qd); } catch (e) { problems++; console.log("THROW", id, qd.id, e.message); break; }
      if (!q.prompt || !q.solution || !q.type) { problems++; console.log("FIELDS", id, qd.id); break; }
      // what students see is tidied (rand.js tidy): the question tidy; the working shows each step
      // (x − (−3) = x + 3), one line of solving per line, and tidying it again changes nothing
      const asked = [q.prompt, ...(q.options || [])].map(String).join(" ");
      if (R.tidyMath(asked) !== asked) { problems++; console.log("UNTIDY", id, qd.id, "\n ", asked.slice(0, 300)); break; }
      const untidyWork = [q.solution, ...(q.hints || [])].map(String).find((w) =>
        R.layoutWork(R.tidyMath(w, true)) !== w || /\$[^$]*([-+]\s*-\s*\d)[^$]*\$/.test(w));
      if (untidyWork) { problems++; console.log("UNTIDY WORKING", id, qd.id, "\n ", untidyWork.slice(0, 300)); break; }
      if (odd(q.prompt) || odd(q.solution)) { problems++; console.log("ODD $", id, qd.id, "\n ", q.prompt, "\n ", q.solution); break; }
      if (q.type === "mcq") {
        if (!Array.isArray(q.options) || q.options.length < 2 || new Set(q.options).size !== q.options.length ||
            typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.length) { problems++; console.log("MCQ", id, qd.id, q.options, q.answer); break; }
        q.options.forEach(o => { if (odd(o)) { problems++; console.log("ODD opt", id, qd.id, o); } });
      } else if (q.type === "numeric") {
        if (typeof q.answer !== "number" || !isFinite(q.answer)) { problems++; console.log("NUM", id, qd.id, q.answer); break; }
        const ln = lastNumber(q.solution), tol = Math.max(q.tol || 0, 0.05);
        if (ln === null || Math.abs(ln - q.answer) > tol) { problems++; console.log("SOL≠ANS", id, qd.id, "ans", q.answer, "ends", ln, "\n P:", q.prompt, "\n S:", q.solution); break; }
      } else {
        if (!(typeof q.answer === "string" || Array.isArray(q.answer))) { problems++; console.log("SHORT", id, qd.id); break; }
      }
      seen.add(q.prompt + "|" + (q.options ? q.options.join(",") : ""));
    }
    if (qd.gen && seen.size < 5) { problems++; console.log("LOW VARIETY", id, qd.id, seen.size); }
  }
  console.log("  " + id + ": " + all.length + " questions checked");
}
console.log(problems === 0 ? "✅ ALL CHECKS PASSED" : "❌ " + problems + " PROBLEM(S)");
process.exit(problems ? 1 : 0);
