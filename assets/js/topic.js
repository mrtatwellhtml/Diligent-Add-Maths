/* ============================================================
   Diligent Add Maths — Topic page renderer & quiz engine
   ============================================================ */
(function () {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const meta = (window.DILIGENT_TOPICS || []).find(t => t.id === id);
  const content = (window.DILIGENT_CONTENT || {})[id];
  const mount = document.getElementById("topic-root");

  if (!meta || !content) {
    mount.innerHTML = `<div class="note-section"><h2>Topic not found</h2>
      <p>This topic hasn't been published yet. <a href="index.html">Back to all topics</a>.</p></div>`;
    return;
  }
  document.title = `${meta.title} · Diligent Add Maths`;

  /* ---------- normalise answers ---------- */
  function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, " "); }
  function numClose(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-6 : tol); }

  /* ---------- one interactive question (supports generators) ---------- */
  function marksFor(q) {
    if (typeof q.marks === "number") return q.marks;   // official past-paper marks
    if (q.type === "mcq") return 1;
    if (q.type === "short") { const a = Array.isArray(q.answer) ? q.answer[0] : q.answer; return /,| and |;/.test(String(a)) ? 4 : 3; }
    return 2; // numeric: a method mark + an accuracy mark
  }

  function questionCard(qdef, i, tierLabel, opts) {
    opts = opts || {};
    const card = Diligent.el("div", "q-card");
    card.dataset.qid = qdef.id;

    const head = Diligent.el("div", "q-head");
    head.appendChild(Diligent.el("span", "q-num", `${tierLabel} ${i + 1}`));
    const srcSpan = Diligent.el("span", "q-source");
    srcSpan.style.display = "none";
    head.appendChild(srcSpan);
    const marksChip = Diligent.el("span", "q-source");
    marksChip.style.display = "none";
    head.appendChild(marksChip);
    if (qdef.gen) {
      const nb = Diligent.el("button", "btn ghost", "🔁 New numbers");
      nb.style.marginLeft = "auto";
      nb.style.padding = "4px 11px";
      nb.style.fontSize = ".78rem";
      nb.addEventListener("click", () => draw());
      head.appendChild(nb);
    }
    card.appendChild(head);

    const body = Diligent.el("div", "q-body");
    card.appendChild(body);

    function draw() {
      card._tries = 0;
      const q = window.DiligentRand.tidy(qdef.gen ? qdef.gen(window.DiligentRand) : qdef);
      const src = q.source || qdef.source;
      if (src) { srcSpan.textContent = src; srcSpan.style.display = ""; }
      else srcSpan.style.display = "none";
      if (opts.markscheme) { const m = marksFor(q); marksChip.textContent = "[" + m + " mark" + (m === 1 ? "" : "s") + "]"; marksChip.style.display = ""; marksChip.style.fontWeight = "700"; }

      body.innerHTML = "";
      body.appendChild(Diligent.el("div", "q-prompt", q.prompt));

      const answerZone = Diligent.el("div", "answer-zone");
      let getSelection = () => null;

      if (q.type === "mcq") {
        const opts = Diligent.el("div", "options");
        q.options.forEach((opt, k) => {
          const label = Diligent.el("label", "opt");
          const input = document.createElement("input");
          input.type = "radio"; input.name = qdef.id; input.value = k;
          label.appendChild(input);
          label.appendChild(Diligent.el("span", null, opt));
          opts.appendChild(label);
        });
        answerZone.appendChild(opts);
        getSelection = () => {
          const c = opts.querySelector("input:checked");
          return c ? Number(c.value) : null;
        };
      } else {
        const row = Diligent.el("div", "answer-row");
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = q.placeholder || "Your answer";
        row.appendChild(input);
        answerZone.appendChild(row);
        getSelection = () => input.value;
      }
      body.appendChild(answerZone);

      const btnRow = Diligent.el("div", "answer-row");
      const check = Diligent.el("button", "btn", "Check");
      const hintBtn = Diligent.el("button", "btn ghost", "💡 Hint");
      const reveal = Diligent.el("button", "btn ghost", "Worked solution");
      btnRow.appendChild(check); btnRow.appendChild(hintBtn); btnRow.appendChild(reveal);
      body.appendChild(btnRow);

      const hints = Diligent.stagedHints(q, qdef);
      let hintStage = 0;
      const hint = Diligent.el("div", "worked");
      hint.hidden = true; hint.style.background = "#fff7ed"; hint.style.borderColor = "#fed7aa";
      body.appendChild(hint);
      function showNextHint() {
        if (hintStage >= hints.length) return;
        hint.hidden = false; hintStage++;
        hint.innerHTML = Diligent.protectMath(`<strong>Hint ${hintStage} of ${hints.length}</strong><p>${hints[hintStage - 1]}</p>` +
          (hintStage < hints.length ? `<p style="margin:.45rem 0 0"><button type="button" class="btn ghost hint-more" style="padding:3px 10px;font-size:.78rem">Next hint →</button></p>` : ``));
        const mb = hint.querySelector(".hint-more"); if (mb) mb.addEventListener("click", showNextHint);
        Diligent.renderMath(hint);
      }
      hintBtn.addEventListener("click", showNextHint);

      const feedback = Diligent.el("div", "feedback");
      feedback.style.display = "none";
      body.appendChild(feedback);

      const worked = Diligent.el("div", "worked");
      worked.hidden = true;
      const official = opts.markscheme && q.official;
      const wLabel = official ? "Official Cambridge mark scheme" : (opts.markscheme ? "Mark scheme &middot; model answer" : "Worked solution");
      const msNote = opts.markscheme ? `<div style="font-size:.78rem;color:var(--muted);margin:4px 0 8px;">${official ? "The official published mark scheme. " : ""}Each valid method step earns an <strong>M</strong> mark; each correct result earns an <strong>A</strong> mark (an A needs its M). A correct standalone statement earns a <strong>B</strong> mark.</div>` : "";
      worked.innerHTML = Diligent.protectMath(`<strong>${wLabel}</strong>${msNote}${q.solution || "<p>Solution coming soon.</p>"}`);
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
          const val = Diligent.parseNumeric(sel);
          correct = !isNaN(val) && numClose(val, q.answer, q.tol);
        } else { // short / expression
          const accept = Array.isArray(q.answer) ? q.answer : [q.answer];
          correct = accept.some(a => norm(a) === norm(sel));
          if (!correct) { // numeric-equivalence fallback (½ vs 0.5, 2/4 vs 1/2)
            const sv = Diligent.parseNumeric(sel);
            if (!isNaN(sv)) correct = accept.some(a => { const av = Diligent.parseNumeric(a); return !isNaN(av) && numClose(av, sv, q.tol); });
          }
        }
        card._tries = (card._tries || 0) + 1;
        feedback.style.display = "block";
        feedback.className = "feedback " + (correct ? "ok" : "no");
        /* Reveal the solution on success; on a miss, escalate scaffolding
           rather than handing over the answer (the button still forces it). */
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
        Diligent.markAttempt(id, qdef.id, correct, { tier: tierLabel, firstTry: card._tries === 1, mode: "practice", source: q.source || qdef.source });
      });

      reveal.addEventListener("click", () => {
        worked.hidden = !worked.hidden;
        Diligent.renderMath(worked);
      });

      Diligent.renderMath(body);
    }

    draw();
    return card;
  }

  /* ---------- worked example ---------- */
  // Scaffolded worked example: steps reveal one at a time (Bloom-style
  // guided practice), or all at once. Try it yourself before each reveal.
  function exampleCard(ex, i) {
    const card = Diligent.el("div", "example");
    card.appendChild(Diligent.el("h3", null, `Example ${i + 1}${ex.tag ? " · " + ex.tag : ""}`));
    card.appendChild(Diligent.el("div", "problem", ex.problem));
    const sol = Diligent.el("div", "solution");
    const steps = ex.steps.map(s => { const d = Diligent.el("div", "step"); d.innerHTML = Diligent.protectMath(s); d.hidden = true; return d; });
    steps.forEach(d => sol.appendChild(d));
    let shown = 0;
    const btnRow = Diligent.el("div", "answer-row");
    const next = Diligent.el("button", "reveal-btn", `Show first step (0/${steps.length})`);
    const all = Diligent.el("button", "btn ghost", "Reveal all");
    btnRow.appendChild(next); btnRow.appendChild(all);
    function updateLabel() { next.textContent = shown < steps.length ? `Show next step (${shown}/${steps.length})` : "✓ All steps shown"; if (shown >= steps.length) next.disabled = true; }
    next.addEventListener("click", () => { if (shown < steps.length) { steps[shown].hidden = false; shown++; Diligent.renderMath(sol); } updateLabel(); });
    all.addEventListener("click", () => { steps.forEach(d => d.hidden = false); shown = steps.length; updateLabel(); Diligent.renderMath(sol); });
    card.appendChild(btnRow);
    card.appendChild(sol);
    return card;
  }

  /* ---------- print a question set ---------- */
  function printSet(cards, title, withSolutions) {
    const hidden = [];
    if (!withSolutions) {
      document.querySelectorAll(".worked, .solution").forEach(n => {
        if (!n.hidden) { n.hidden = true; hidden.push(n); }
      });
    } else {
      document.querySelectorAll(".worked, .solution, .step").forEach(n => { n.hidden = false; });
      Diligent.renderMath(document.body);
    }
    const prev = document.title;
    document.title = `${meta.title} — ${title}`;
    window.print();
    document.title = prev;
    hidden.forEach(n => n.hidden = false);
  }

  /* ---------- build the page ---------- */
  const head = document.getElementById("topic-head");
  head.innerHTML = `
    <div class="crumbs"><a href="index.html">All topics</a> › ${meta.strand}</div>
    <h1>${meta.title}</h1>
    <div class="sub">${meta.form} · ${meta.term} · ${meta.blurb}</div>
    <div class="syll">CSEC Syllabus objectives: ${meta.syllabus.join(", ")}</div>`;

  const hasPractice = content.practice && ["easy", "medium", "hard", "extension"].some(k => (content.practice[k] || []).length);
  const hasExamples = (content.examples || []).length;
  const hasPast = (content.pastpaper || []).length;
  const tabs = [{ key: "notes", label: "Notes" }];
  if (hasExamples) tabs.push({ key: "examples", label: "Worked Examples" });
  if (hasPractice) tabs.push({ key: "practice", label: "Practice" });
  if (hasPast) tabs.push({ key: "pastpaper", label: content.examMode ? "Exam Questions" : "Past Papers" });
  const tabBar = document.getElementById("tab-bar");
  const panels = document.getElementById("panels");

  tabs.forEach((t, idx) => {
    const b = Diligent.el("button", "tab-btn" + (idx === 0 ? " active" : ""), t.label);
    b.addEventListener("click", () => {
      tabBar.querySelectorAll(".tab-btn").forEach(x => x.classList.remove("active"));
      panels.querySelectorAll(".tab-panel").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      document.getElementById("panel-" + t.key).classList.add("active");
    });
    tabBar.appendChild(b);
  });

  // NOTES
  const pNotes = Diligent.el("div", "tab-panel active"); pNotes.id = "panel-notes";
  if (content.overview) {
    const ov = Diligent.el("div", "note-section");
    ov.innerHTML = Diligent.protectMath(`<h2>Overview</h2>${content.overview}`);
    pNotes.appendChild(ov);
  }
  (content.notes || []).forEach(sec => {
    const s = Diligent.el("div", "note-section");
    s.innerHTML = Diligent.protectMath(`<h2>${sec.heading}</h2>${sec.html}`);
    pNotes.appendChild(s);
  });
  if (content.pitfalls && content.pitfalls.length) {
    const s = Diligent.el("div", "note-section");
    s.innerHTML = Diligent.protectMath(`<h2>⚠ Common mistakes</h2><p class="tier-desc">Where students most often lose marks on this topic — check yourself against each one.</p>` +
      `<div class="callout warn"><ul style="margin:0;padding-left:20px;">` +
      content.pitfalls.map(p => `<li style="margin:6px 0;">${p}</li>`).join("") + `</ul></div>`);
    pNotes.appendChild(s);
  }
  panels.appendChild(pNotes);

  // EXAMPLES
  const pEx = Diligent.el("div", "tab-panel"); pEx.id = "panel-examples";
  pEx.appendChild(Diligent.el("p", "tier-desc", "Fully worked examples. Try each one yourself first, then reveal the steps."));
  (content.examples || []).forEach((ex, i) => pEx.appendChild(exampleCard(ex, i)));
  panels.appendChild(pEx);

  // PRACTICE (tiers)
  const pPr = Diligent.el("div", "tab-panel"); pPr.id = "panel-practice";
  const tierMeta = [
    { key: "easy", label: "Easy", desc: "🟢 Bloom: Remember & Understand — recall the rule and apply it in a single step." },
    { key: "medium", label: "Medium", desc: "🔵 Bloom: Apply — use the standard method on a routine exam problem." },
    { key: "hard", label: "Hard", desc: "🟠 Bloom: Analyse — choose and combine methods in a multi-step, worded problem." },
    { key: "extension", label: "Very Difficult", desc: "🔴 Bloom: Evaluate & Create — justify, generalise and reason beyond the exam." }
  ];
  const tierNav = Diligent.el("div", "tier-nav");
  const tierHolder = Diligent.el("div");
  tierMeta.forEach((tm, idx) => {
    const b = Diligent.el("button", "tier-btn" + (idx === 0 ? " active" : ""), tm.label);
    b.dataset.tier = tm.key;
    b.addEventListener("click", () => {
      tierNav.querySelectorAll(".tier-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      showTier(tm.key);
    });
    tierNav.appendChild(b);
  });
  /* Live skill map — the per-question `source` labels turned into a mastery
     breakdown. Refreshes as the student answers, worst skill first. */
  const skillPanel = Diligent.el("div", "note-section");
  skillPanel.style.marginBottom = "14px";
  function renderSkillPanel() {
    const rows = Diligent.skillBreakdown(id);
    const bandColor = { secure: "#16a34a", mixed: "#d97706", weak: "#dc2626", early: "#64748b" };
    const bandWord = { secure: "Secure", mixed: "Developing", weak: "Needs work", early: "Just started" };
    if (!rows.length) {
      skillPanel.innerHTML = `<h2 style="font-size:1.05rem;">📊 Your skill map</h2>` +
        `<p class="tier-desc" style="margin:0;">Answer some practice questions and your mastery of each skill in this topic will appear here — accuracy across every attempt, weakest first — so you know exactly what to work on.</p>`;
      return;
    }
    let html = `<h2 style="font-size:1.05rem;">📊 Your skill map</h2>` +
      `<p class="tier-desc" style="margin:0 0 8px;">Mastery by skill on this topic — accuracy across every attempt, weakest first. Aim to move each bar into the green.</p>` +
      `<div style="display:flex;flex-direction:column;gap:7px;">`;
    rows.forEach(r => {
      const col = bandColor[r.band] || "#64748b";
      html += `<div style="display:grid;grid-template-columns:1fr 96px;gap:10px;align-items:center;">` +
        `<div><div style="font-size:.83rem;font-weight:600;margin-bottom:2px;">${r.skill}</div>` +
        `<div style="height:7px;background:#e2e8f0;border-radius:4px;overflow:hidden;"><div style="height:100%;width:${r.pct}%;background:${col};"></div></div></div>` +
        `<div style="text-align:right;font-size:.74rem;color:var(--muted);line-height:1.3;"><strong style="color:${col};">${r.pct}%</strong><br>${r.correct}/${r.attempts} · ${bandWord[r.band]}</div>` +
        `</div>`;
    });
    html += `</div>`;
    skillPanel.innerHTML = html;
  }
  renderSkillPanel();
  window.addEventListener("diligent:attempt", e => { if (e.detail && e.detail.topicId === id) renderSkillPanel(); });
  pPr.appendChild(skillPanel);

  pPr.appendChild(Diligent.el("p", "tier-desc", "The four tiers climb Bloom's taxonomy — from recalling a rule to reasoning beyond the exam. Start where you're comfortable and work up the ladder."));
  pPr.appendChild(tierNav);
  pPr.appendChild(tierHolder);

  function showTier(key) {
    tierHolder.innerHTML = "";
    const tm = tierMeta.find(t => t.key === key);
    tierHolder.appendChild(Diligent.el("p", "tier-desc", tm.desc));
    const toolbar = Diligent.el("div", "toolbar");
    const pw = Diligent.el("button", "btn ghost", "🖨 Print worksheet");
    const pws = Diligent.el("button", "btn ghost", "🖨 Print with answers");
    toolbar.appendChild(pw); toolbar.appendChild(pws);
    tierHolder.appendChild(toolbar);
    const items = (content.practice && content.practice[key]) || [];
    if (!items.length) {
      tierHolder.appendChild(Diligent.el("p", "tier-desc", "Questions for this tier are coming soon."));
      return;
    }
    items.forEach((q, i) => tierHolder.appendChild(questionCard(q, i, tm.label)));
    Diligent.renderMath(tierHolder);
    pw.addEventListener("click", () => printSet(null, tm.label + " worksheet", false));
    pws.addEventListener("click", () => printSet(null, tm.label + " with answers", true));
  }
  panels.appendChild(pPr);

  // PAST PAPERS
  const pPP = Diligent.el("div", "tab-panel"); pPP.id = "panel-pastpaper";
  pPP.appendChild(Diligent.el("p", "tier-desc", content.examMode
    ? "Real Cambridge 0606 examination questions with the official published mark scheme and the exact marks available."
    : "Examination-style questions in the manner of CSEC and Cambridge 0606 papers. Each shows an indicative mark and a mark-scheme model answer."));
  const msKey = Diligent.el("div", "note-section");
  msKey.innerHTML = `<h2 style="font-size:1.05rem;">How the mark scheme works</h2>` +
    `<div class="callout"><strong>Mark types:</strong> <strong>M</strong> — method (a valid method applied); ` +
    `<strong>A</strong> — accuracy (a correct answer or intermediate step; an A mark needs its M); ` +
    `<strong>B</strong> — an independent correct result or statement. ` +
    `<br><strong>Common abbreviations (Cambridge):</strong> <em>cao</em> correct answer only &middot; <em>oe</em> or equivalent &middot; ` +
    `<em>ft</em> follow through after an error &middot; <em>awrt</em> answers which round to &middot; <em>isw</em> ignore subsequent working &middot; <em>soi</em> seen or implied.</div>`;
  pPP.appendChild(msKey);
  const ppToolbar = Diligent.el("div", "toolbar");
  const ppPrint = Diligent.el("button", "btn ghost", "🖨 Print worksheet");
  const ppPrintS = Diligent.el("button", "btn ghost", "🖨 Print with mark scheme");
  ppToolbar.appendChild(ppPrint); ppToolbar.appendChild(ppPrintS);
  pPP.appendChild(ppToolbar);
  (content.pastpaper || []).forEach((q, i) => pPP.appendChild(questionCard(q, i, "Q", { markscheme: true })));
  ppPrint.addEventListener("click", () => printSet(null, "Past paper worksheet", false));
  ppPrintS.addEventListener("click", () => printSet(null, "Past paper with answers", true));
  panels.appendChild(pPP);

  // initial tier
  if (hasPractice) showTier("easy");
  Diligent.renderMath(document.body);
})();
