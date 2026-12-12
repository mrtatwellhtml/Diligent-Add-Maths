/* ============================================================
   Diligent Add Maths — shared helpers
   ============================================================ */
const Diligent = (() => {
  // KaTeX auto-render (called after DOM injection).
  // KaTeX is loaded with `defer`, so it may not be ready on the first call;
  // if so, queue a full re-render for when the page finishes loading.
  let _pending = false;
  function renderMath(root) {
    if (window.renderMathInElement) {
      renderMathInElement(root || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } else if (!_pending) {
      _pending = true;
      window.addEventListener("load", function () {
        _pending = false;
        if (window.renderMathInElement) renderMath(document.body);
      });
    }
  }

  /* --- mastery store (localStorage) -----------------------------------
     v2 records EVERY attempt, not just "ever answered correctly once".
     Per topic:
       q[qId] = { a: attempts, c: corrects, ft: first-try corrects, ts: last }
       s[skill] = same, aggregated by the question's `source` label.
     This lets the site talk about *mastery* (accuracy over attempts, first-try
     reliability) instead of mere completion, and it turns the source labels
     ("Chain rule", "Discriminant", …) into a real per-skill breakdown. */
  const KEY = "diligent-am-progress-v2";
  const OLDKEY = "diligent-am-progress-v1";
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
  }
  /* One-time best-effort migration of the old sticky store: a question that was
     ever correct becomes one attempt, one correct; everything else one attempt,
     zero correct. No skills existed before, so skill maps start empty. */
  (function migrate() {
    try {
      if (localStorage.getItem(KEY)) return;
      const old = JSON.parse(localStorage.getItem(OLDKEY) || "null");
      if (!old || typeof old !== "object") return;
      const mig = {};
      for (const tid in old) {
        const o = old[tid] || {}; mig[tid] = { q: {}, s: {} };
        const seen = o.seen || {}, corr = o.correct || {};
        for (const qid in seen) { const c = corr[qid] ? 1 : 0; mig[tid].q[qid] = { a: 1, c: c, ft: c, ts: 0 }; }
      }
      localStorage.setItem(KEY, JSON.stringify(mig));
    } catch (e) {}
  })();

  function markAttempt(topicId, qId, correct, meta) {
    meta = meta || {};
    const p = loadProgress();
    const t = p[topicId] = p[topicId] || { q: {}, s: {} };
    if (!t.q) t.q = {}; if (!t.s) t.s = {};
    const now = Date.now();
    const rec = t.q[qId] = t.q[qId] || { a: 0, c: 0, ft: 0, ts: 0 };
    rec.a++; if (correct) rec.c++; if (correct && meta.firstTry) rec.ft++; rec.ts = now;
    const src = meta.source;
    if (src) {
      const s = t.s[src] = t.s[src] || { a: 0, c: 0, ft: 0, ts: 0 };
      s.a++; if (correct) s.c++; if (correct && meta.firstTry) s.ft++; s.ts = now;
    }
    saveProgress(p);
    // Gamification: only for tiered practice / revision. Exam mode records one
    // batch via DiligentGame.recordExam, so it passes no tier and is skipped.
    try { if (window.DiligentGame && meta.tier) window.DiligentGame.record({ correct: correct, tier: meta.tier, firstTry: meta.firstTry, mode: meta.mode, source: meta.source }); } catch (e) {}
    // Let live views (the topic skill panel) refresh without a reload.
    try { window.dispatchEvent(new CustomEvent("diligent:attempt", { detail: { topicId: topicId, source: src, correct: correct } })); } catch (e) {}
    // A timed exam and the diagnostic report once, as a whole paper (exam.js, diagnostic.html).
    if (meta.mode !== "exam" && meta.mode !== "diagnostic") reportToTeacher("attempt", topicId, { item: topicId + ":" + qId, right: correct ? 1 : 0, total: 1 });
  }

  /* Student Monitor: answers go to the teacher's monitor app (assets/js/monitor-init.js).
     "done" counts syllabus topics at "secure"; the exam-practice papers are not syllabus topics. */
  function reportToTeacher(kind, topicId, data) {
    if (!window.StudentMonitor) return;
    try {
      const t = (window.DILIGENT_TOPICS || []).find(x => x.id === topicId);
      const title = data.title || (t ? t.title : topicId);
      StudentMonitor.event(kind, Object.assign({ group: topicId, title: title }, data));
      const live = (window.DILIGENT_TOPICS || []).filter(x => x.status === "live" && x.strand !== "Exam Practice");
      StudentMonitor.summary({ last: (kind === "mock" ? "Sat " : "Practised: ") + title,
        done: live.filter(x => topicStanding(x.id).band === "secure").length, total: live.length });
    } catch (e) { /* reporting must never break practice */ }
  }

  function topicScore(topicId) {
    const t = loadProgress()[topicId];
    if (!t || !t.q) return { seen: 0, correct: 0, attempts: 0, correctAttempts: 0 };
    let seen = 0, correct = 0, attempts = 0, ca = 0;
    for (const qid in t.q) { const r = t.q[qid]; seen++; attempts += r.a; ca += r.c; if (r.c > 0) correct++; }
    return { seen: seen, correct: correct, attempts: attempts, correctAttempts: ca };
  }

  /* How a topic is going, for the home page. Now graded on *accuracy over
     attempts*, so answering many questions badly no longer reads as progress,
     and getting an easy one right once no longer masks later failures.

     Below MIN_EVIDENCE attempts nothing is judged: a couple of unlucky
     questions is not a weak topic, and calling it one would send students to
     revise something they have barely met. */
  const MIN_EVIDENCE = 4, WEAK = 50, SECURE = 80;
  function topicStanding(topicId) {
    const s = topicScore(topicId);
    const pct = s.attempts ? Math.round(s.correctAttempts / s.attempts * 100) : 0;
    let band = "none";
    if (s.attempts > 0) {
      if (s.attempts < MIN_EVIDENCE) band = "early";
      else if (pct < WEAK) band = "weak";
      else if (pct < SECURE) band = "mixed";
      else band = "secure";
    }
    return { seen: s.seen, correct: s.correct, pct: pct, band: band, attempts: s.attempts };
  }

  /* Per-skill mastery within a topic, worst first — the source labels turned
     into a real breakdown. */
  function skillBreakdown(topicId) {
    const t = loadProgress()[topicId];
    if (!t || !t.s) return [];
    return Object.keys(t.s).map(function (name) {
      const r = t.s[name];
      const pct = r.a ? Math.round(r.c / r.a * 100) : 0;
      let band = "early";
      if (r.a >= 3) band = pct < 50 ? "weak" : pct < 80 ? "mixed" : "secure";
      return { skill: name, attempts: r.a, correct: r.c, firstTry: r.ft, pct: pct, band: band };
    }).sort(function (a, b) { return a.pct - b.pct || b.attempts - a.attempts; });
  }

  /* Most recent attempt on any question in a topic (0 if never touched). */
  function topicLastSeen(topicId) {
    const t = loadProgress()[topicId];
    if (!t || !t.q) return 0;
    let mx = 0; for (const q in t.q) mx = Math.max(mx, t.q[q].ts || 0);
    return mx;
  }

  /* Spaced review: topics the student has a grip on (secure or mixed) but has
     not touched for `days` — memory fades, so bring them back. Oldest first. */
  function reviewDue(days) {
    const cutoff = Date.now() - (days == null ? 3 : days) * 24 * 3600 * 1000;
    return (window.DILIGENT_TOPICS || [])
      .filter(t => t.status === "live")
      .map(t => ({ id: t.id, title: t.title, last: topicLastSeen(t.id), ...topicStanding(t.id) }))
      .filter(s => (s.band === "secure" || s.band === "mixed") && s.last > 0 && s.last < cutoff)
      .sort((a, b) => a.last - b.last);
  }

  /* The single weakest skill across every topic (>= 3 attempts), for the home
     "next mission". Returns {topicId, title, skill, pct, ...} or null. */
  function weakestSkill() {
    let worst = null;
    (window.DILIGENT_TOPICS || []).filter(t => t.status === "live").forEach(t => {
      skillBreakdown(t.id).forEach(s => {
        if (s.attempts < 3) return;
        if (!worst || s.pct < worst.pct) worst = { topicId: t.id, title: t.title, ...s };
      });
    });
    return worst;
  }

  /* Topics worth going back to, worst first — weak and mixed, never the ones
     with too little evidence to call. */
  function topicsToRevise() {
    return (window.DILIGENT_TOPICS || [])
      .filter(t => t.status === "live")
      .map(t => ({ id: t.id, title: t.title, ...topicStanding(t.id) }))
      .filter(s => s.band === "weak" || s.band === "mixed")
      .sort((a, b) => a.pct - b.pct || b.seen - a.seen);
  }

  /* Inside $…$ / $$…$$, a literal "<" (or ">") followed by a letter is read by
     the browser's HTML parser as the start of a tag and destroys the maths
     before KaTeX runs. Escape them to \lt / \gt within math only, leaving the
     surrounding HTML (tags, <br>, <svg>…) untouched. */
  function protectMath(s) {
    if (s == null) return s;
    return String(s)
      .replace(/\$\$([\s\S]+?)\$\$/g, function (m, g) { return "$$" + g.replace(/</g, "\\lt ").replace(/>/g, "\\gt ") + "$$"; })
      .replace(/\$([^$]+?)\$/g, function (m, g) { return "$" + g.replace(/</g, "\\lt ").replace(/>/g, "\\gt ") + "$"; });
  }

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = protectMath(html);
    return n;
  }

  function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, " "); }
  function numClose(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-6 : tol); }

  /* Parse a student's answer into a real number. Handles integers, decimals,
     fractions (1/2), surds (sqrt(2), √2, 2sqrt(3)), pi and e, the four
     operations, powers and parentheses, plus implicit multiplication
     (2sqrt3, 2pi). Returns NaN
     if it can't — deliberately, so a nonsense answer never grades as 0 by
     accident. No eval(): a tiny recursive-descent parser over safe tokens.

     Replaces the old grader, which stripped everything but digits/./- and so
     turned "1/2" into 12 and marked it accordingly — a real defect on an
     Add Maths site. */
  function parseNumeric(str) {
    if (str == null) return NaN;
    let s = String(str).trim().toLowerCase();
    if (!s) return NaN;
    s = s.replace(/√/g, "sqrt").replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–—]/g, "-").replace(/\s+/g, "");
    const toks = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; toks.push({ t: "num", v: parseFloat(s.slice(i, j)) }); i = j; continue; }
      if (s.startsWith("sqrt", i)) { toks.push({ t: "sqrt" }); i += 4; continue; }
      if (s.startsWith("pi", i)) { toks.push({ t: "num", v: Math.PI }); i += 2; continue; }
      if (c === "e") { toks.push({ t: "num", v: Math.E }); i++; continue; }
      if ("+-*/^()".indexOf(c) >= 0) { toks.push({ t: c }); i++; continue; }
      return NaN; // an unrecognised character — not a number we can trust
    }
    let p = 0;
    const peek = () => toks[p];
    function factor() {
      const tk = peek();
      if (!tk) return NaN;
      if (tk.t === "+") { p++; return factor(); }
      if (tk.t === "-") { p++; return -factor(); }
      if (tk.t === "sqrt") { p++; return Math.sqrt(factor()); }
      if (tk.t === "(") { p++; const v = expr(); if (peek() && peek().t === ")") p++; return v; }
      if (tk.t === "num") { p++; return tk.v; }
      return NaN;
    }
    function power() { let v = factor(); if (peek() && peek().t === "^") { p++; v = Math.pow(v, factor()); } return v; }
    function term() {
      let v = power();
      while (peek()) {
        const tk = peek();
        if (tk.t === "*") { p++; v *= power(); }
        else if (tk.t === "/") { p++; v /= power(); }
        else if (tk.t === "num" || tk.t === "sqrt" || tk.t === "(") { v *= power(); } // implicit ×
        else break;
      }
      return v;
    }
    function expr() {
      let v = term();
      while (peek()) { const tk = peek(); if (tk.t === "+") { p++; v += term(); } else if (tk.t === "-") { p++; v -= term(); } else break; }
      return v;
    }
    const val = expr();
    if (p !== toks.length) return NaN;                 // trailing garbage
    return (typeof val === "number" && isFinite(val)) ? val : NaN;
  }

  /* A three-stage hint scaffold (recall → structure → first step) instead of
     the old one-word label. A question can supply its own `hints` array;
     otherwise these are built from the skill/source so every question still
     scaffolds rather than just naming the method. */
  function stagedHints(q, qdef) {
    if (q && q.hints && q.hints.length) return q.hints;
    const src = (q && q.source) || (qdef && qdef.source) || "this type of question";
    return [
      `<strong>What is this testing?</strong> It's a <em>${src}</em> question — first recall the definition or formula that applies. Which rule fits what you're given?`,
      `<strong>Set it up.</strong> Write down what you know and what's asked, then form the first line using the <em>${src}</em> method — before you substitute any numbers.`,
      `<strong>Take the first step.</strong> Do that first line now and press <strong>Check</strong> again. Still stuck after that? Open the worked solution — but attempt the opening step yourself first.`
    ];
  }

  /* Shared interactive question card (used by the topic page and the revision page).
     opts = { label, topicId } */
  function buildQuestionCard(qdef, opts) {
    opts = opts || {};
    const card = el("div", "q-card");
    card.dataset.qid = qdef.id;

    const head = el("div", "q-head");
    head.appendChild(el("span", "q-num", opts.label || ""));
    const srcSpan = el("span", "q-source");
    srcSpan.style.display = "none";
    head.appendChild(srcSpan);
    if (qdef.gen) {
      const nb = el("button", "btn ghost", "🔁 New numbers");
      nb.style.marginLeft = "auto";
      nb.style.padding = "4px 11px";
      nb.style.fontSize = ".78rem";
      nb.addEventListener("click", () => draw());
      head.appendChild(nb);
    }
    card.appendChild(head);

    const body = el("div", "q-body");
    card.appendChild(body);

    function draw() {
      card._tries = 0;
      const q = window.DiligentRand.tidy(qdef.gen ? qdef.gen(window.DiligentRand) : qdef);
      const src = q.source || qdef.source;
      if (src) { srcSpan.textContent = src; srcSpan.style.display = ""; } else srcSpan.style.display = "none";

      body.innerHTML = "";
      body.appendChild(el("div", "q-prompt", q.prompt));

      const answerZone = el("div", "answer-zone");
      let getSelection = () => null;
      if (q.type === "mcq") {
        const opts2 = el("div", "options");
        q.options.forEach((opt, k) => {
          const label = el("label", "opt");
          const input = document.createElement("input");
          input.type = "radio"; input.name = card.dataset.qid + "-" + (opts.label || ""); input.value = k;
          label.appendChild(input);
          label.appendChild(el("span", null, opt));
          opts2.appendChild(label);
        });
        answerZone.appendChild(opts2);
        getSelection = () => { const c = opts2.querySelector("input:checked"); return c ? Number(c.value) : null; };
      } else {
        const row = el("div", "answer-row");
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = q.placeholder || "Your answer";
        row.appendChild(input);
        answerZone.appendChild(row);
        getSelection = () => input.value;
      }
      body.appendChild(answerZone);

      const btnRow = el("div", "answer-row");
      const check = el("button", "btn", "Check");
      const hintBtn = el("button", "btn ghost", "💡 Hint");
      const reveal = el("button", "btn ghost", "Worked solution");
      btnRow.appendChild(check); btnRow.appendChild(hintBtn); btnRow.appendChild(reveal);
      body.appendChild(btnRow);

      const hints = stagedHints(q, qdef);
      let hintStage = 0;
      const hint = el("div", "worked"); hint.hidden = true; hint.style.background = "#fff7ed"; hint.style.borderColor = "#fed7aa";
      body.appendChild(hint);
      function showNextHint() {
        if (hintStage >= hints.length) return;
        hint.hidden = false; hintStage++;
        hint.innerHTML = protectMath(`<strong>Hint ${hintStage} of ${hints.length}</strong><p>${hints[hintStage - 1]}</p>` +
          (hintStage < hints.length ? `<p style="margin:.45rem 0 0"><button type="button" class="btn ghost hint-more" style="padding:3px 10px;font-size:.78rem">Next hint →</button></p>` : ``));
        const mb = hint.querySelector(".hint-more"); if (mb) mb.addEventListener("click", showNextHint);
        Diligent.renderMath(hint);
      }
      hintBtn.addEventListener("click", showNextHint);

      const feedback = el("div", "feedback"); feedback.style.display = "none";
      body.appendChild(feedback);
      const worked = el("div", "worked"); worked.hidden = true;
      worked.innerHTML = protectMath(`<strong>Worked solution</strong>${q.solution || "<p>Solution coming soon.</p>"}`);
      body.appendChild(worked);

      check.addEventListener("click", () => {
        const sel = getSelection();
        let correct = false;
        if (q.type === "mcq") {
          correct = sel === q.answer;
          body.querySelectorAll(".opt").forEach((o, k) => {
            o.classList.remove("correct", "wrong");
            if (k === q.answer) o.classList.add("correct");
            else if (k === sel) o.classList.add("wrong");
          });
        } else if (q.type === "numeric") {
          const val = parseNumeric(sel);
          correct = !isNaN(val) && numClose(val, q.answer, q.tol);
        } else {
          const accept = Array.isArray(q.answer) ? q.answer : [q.answer];
          correct = accept.some(a => norm(a) === norm(sel));
          if (!correct) { // numeric-equivalence fallback (½ vs 0.5, 2/4 vs 1/2)
            const sv = parseNumeric(sel);
            if (!isNaN(sv)) correct = accept.some(a => { const av = parseNumeric(a); return !isNaN(av) && numClose(av, sv, q.tol); });
          }
        }
        card._tries = (card._tries || 0) + 1;
        feedback.style.display = "block";
        feedback.className = "feedback " + (correct ? "ok" : "no");
        /* Preserve productive struggle: reveal the worked solution on success,
           but on a wrong answer escalate scaffolding instead of handing over
           the answer. The student can still force it open with the button. */
        if (correct) {
          feedback.textContent = "✓ Correct";
          worked.hidden = false; Diligent.renderMath(worked);
        } else if (card._tries === 1) {
          feedback.textContent = "✗ Not quite — try again, or tap 💡 Hint.";
        } else if (card._tries === 2) {
          feedback.textContent = "✗ Still not right. Here's a hint — or open the worked solution when you're ready.";
          if (hintStage === 0) showNextHint();
        } else {
          feedback.textContent = "✗ Not quite. Open the worked solution to see the full method.";
        }
        if (opts.topicId) markAttempt(opts.topicId, qdef.id, correct, { tier: opts.tier || "Revision", firstTry: card._tries === 1, mode: opts.mode || "revision", source: q.source || qdef.source });
      });
      reveal.addEventListener("click", () => { worked.hidden = !worked.hidden; Diligent.renderMath(worked); });

      Diligent.renderMath(body);
    }
    draw();
    return card;
  }

  return { renderMath, loadProgress, saveProgress, markAttempt, reportToTeacher, topicScore, topicStanding, topicsToRevise, skillBreakdown, topicLastSeen, reviewDue, weakestSkill, parseNumeric, stagedHints, el, buildQuestionCard, protectMath };
})();
