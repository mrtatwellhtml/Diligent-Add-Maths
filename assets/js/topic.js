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
  function questionCard(qdef, i, tierLabel) {
    const card = Diligent.el("div", "q-card");
    card.dataset.qid = qdef.id;

    const head = Diligent.el("div", "q-head");
    head.appendChild(Diligent.el("span", "q-num", `${tierLabel} ${i + 1}`));
    const srcSpan = Diligent.el("span", "q-source");
    srcSpan.style.display = "none";
    head.appendChild(srcSpan);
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
      const q = qdef.gen ? qdef.gen(window.DiligentRand) : qdef;
      const src = q.source || qdef.source;
      if (src) { srcSpan.textContent = src; srcSpan.style.display = ""; }
      else srcSpan.style.display = "none";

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

      const hint = Diligent.el("div", "worked");
      hint.hidden = true; hint.style.background = "#fff7ed"; hint.style.borderColor = "#fed7aa";
      hint.innerHTML = `<strong>Hint</strong><p>Method: <em>${(q.source || qdef.source) || "work through it one step at a time"}</em>. Write the first line, then press <strong>Check</strong> again — still stuck? Open the worked solution.</p>`;
      body.appendChild(hint);
      hintBtn.addEventListener("click", () => { hint.hidden = !hint.hidden; Diligent.renderMath(hint); });

      const feedback = Diligent.el("div", "feedback");
      feedback.style.display = "none";
      body.appendChild(feedback);

      const worked = Diligent.el("div", "worked");
      worked.hidden = true;
      worked.innerHTML = `<strong>Worked solution</strong>${q.solution || "<p>Solution coming soon.</p>"}`;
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
          const val = parseFloat(String(sel).replace(/[^0-9.\-]/g, ""));
          correct = !isNaN(val) && numClose(val, q.answer, q.tol);
        } else { // short / expression
          const accept = Array.isArray(q.answer) ? q.answer : [q.answer];
          correct = accept.some(a => norm(a) === norm(sel));
        }
        card._tries = (card._tries || 0) + 1;
        feedback.style.display = "block";
        feedback.className = "feedback " + (correct ? "ok" : "no");
        feedback.textContent = correct ? "✓ Correct" : "✗ Not quite — try a hint or the worked solution.";
        worked.hidden = false;
        Diligent.renderMath(worked);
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
  function exampleCard(ex, i) {
    const card = Diligent.el("div", "example");
    card.appendChild(Diligent.el("h3", null, `Example ${i + 1}${ex.tag ? " · " + ex.tag : ""}`));
    card.appendChild(Diligent.el("div", "problem", ex.problem));
    const reveal = Diligent.el("button", "reveal-btn", "Show worked solution");
    const sol = Diligent.el("div", "solution");
    sol.hidden = true;
    sol.innerHTML = ex.steps.map(s => `<div class="step">${s}</div>`).join("");
    reveal.addEventListener("click", () => {
      sol.hidden = !sol.hidden;
      reveal.textContent = sol.hidden ? "Show worked solution" : "Hide worked solution";
      Diligent.renderMath(sol);
    });
    card.appendChild(reveal);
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
      document.querySelectorAll(".worked, .solution").forEach(n => { n.hidden = false; });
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

  const tabs = [
    { key: "notes", label: "Notes" },
    { key: "examples", label: "Worked Examples" },
    { key: "practice", label: "Practice" },
    { key: "pastpaper", label: "Past Papers" }
  ];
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
    ov.innerHTML = `<h2>Overview</h2>${content.overview}`;
    pNotes.appendChild(ov);
  }
  content.notes.forEach(sec => {
    const s = Diligent.el("div", "note-section");
    s.innerHTML = `<h2>${sec.heading}</h2>${sec.html}`;
    pNotes.appendChild(s);
  });
  panels.appendChild(pNotes);

  // EXAMPLES
  const pEx = Diligent.el("div", "tab-panel"); pEx.id = "panel-examples";
  pEx.appendChild(Diligent.el("p", "tier-desc", "Fully worked examples. Try each one yourself first, then reveal the steps."));
  content.examples.forEach((ex, i) => pEx.appendChild(exampleCard(ex, i)));
  panels.appendChild(pEx);

  // PRACTICE (tiers)
  const pPr = Diligent.el("div", "tab-panel"); pPr.id = "panel-practice";
  const tierMeta = [
    { key: "easy", label: "Easy", desc: "Build fluency with the core method." },
    { key: "medium", label: "Medium", desc: "Standard exam techniques and multi-step work." },
    { key: "hard", label: "Hard", desc: "Harder, exam-level multi-step problems." },
    { key: "extension", label: "Very Difficult", desc: "Above the exam — deeper reasoning and manipulation." }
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
  pPP.appendChild(Diligent.el("p", "tier-desc", "Real examination questions drawn from CSEC and Cambridge past papers, with full worked solutions."));
  const ppToolbar = Diligent.el("div", "toolbar");
  const ppPrint = Diligent.el("button", "btn ghost", "🖨 Print worksheet");
  const ppPrintS = Diligent.el("button", "btn ghost", "🖨 Print with answers");
  ppToolbar.appendChild(ppPrint); ppToolbar.appendChild(ppPrintS);
  pPP.appendChild(ppToolbar);
  (content.pastpaper || []).forEach((q, i) => pPP.appendChild(questionCard(q, i, "Q")));
  ppPrint.addEventListener("click", () => printSet(null, "Past paper worksheet", false));
  ppPrintS.addEventListener("click", () => printSet(null, "Past paper with answers", true));
  panels.appendChild(pPP);

  // initial tier
  showTier("easy");
  Diligent.renderMath(document.body);
})();
