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

  // --- lightweight progress store (localStorage) ---
  const KEY = "diligent-am-progress-v1";
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
  }
  function markAttempt(topicId, qId, correct, meta) {
    const p = loadProgress();
    p[topicId] = p[topicId] || { correct: {}, seen: {} };
    p[topicId].seen[qId] = true;
    if (correct) p[topicId].correct[qId] = true;
    saveProgress(p);
    // Gamification: only when meta is supplied (practice / revision). Exam mode
    // records a single batch via DiligentGame.recordExam to avoid toast spam.
    try { if (window.DiligentGame && meta) window.DiligentGame.record({ correct: correct, tier: meta.tier, firstTry: meta.firstTry, mode: meta.mode, source: meta.source }); } catch (e) {}
  }
  function topicScore(topicId) {
    const p = loadProgress()[topicId];
    if (!p) return { seen: 0, correct: 0 };
    return { seen: Object.keys(p.seen).length, correct: Object.keys(p.correct).length };
  }

  /* How a topic is going, for the home page. A raw "2/9 correct" was shown
     with a green dot whatever the number, which flatters a score that should
     be a prompt to go back.

     Below MIN_EVIDENCE questions nothing is judged: one unlucky question is
     not a weak topic, and calling it one would send students to revise
     something they have barely met. */
  const MIN_EVIDENCE = 3, WEAK = 50, SECURE = 80;
  function topicStanding(topicId) {
    const { seen, correct } = topicScore(topicId);
    const pct = seen ? Math.round(correct / seen * 100) : 0;
    let band = "none";
    if (seen > 0) {
      if (seen < MIN_EVIDENCE) band = "early";
      else if (pct < WEAK) band = "weak";
      else if (pct < SECURE) band = "mixed";
      else band = "secure";
    }
    return { seen, correct, pct, band };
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

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, " "); }
  function numClose(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-6 : tol); }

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
      const q = qdef.gen ? qdef.gen(window.DiligentRand) : qdef;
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

      const hint = el("div", "worked"); hint.hidden = true; hint.style.background = "#fff7ed"; hint.style.borderColor = "#fed7aa";
      hint.innerHTML = `<strong>Hint</strong><p>Method: <em>${(q.source || qdef.source) || "work through it one step at a time"}</em>. Write the first line, then press <strong>Check</strong> again — still stuck? Open the worked solution.</p>`;
      body.appendChild(hint);
      hintBtn.addEventListener("click", () => { hint.hidden = !hint.hidden; Diligent.renderMath(hint); });

      const feedback = el("div", "feedback"); feedback.style.display = "none";
      body.appendChild(feedback);
      const worked = el("div", "worked"); worked.hidden = true;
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
        } else {
          const accept = Array.isArray(q.answer) ? q.answer : [q.answer];
          correct = accept.some(a => norm(a) === norm(sel));
        }
        card._tries = (card._tries || 0) + 1;
        feedback.style.display = "block";
        feedback.className = "feedback " + (correct ? "ok" : "no");
        feedback.textContent = correct ? "✓ Correct" : "✗ Not quite — try a hint or the worked solution.";
        worked.hidden = false;
        Diligent.renderMath(worked);
        if (opts.topicId) markAttempt(opts.topicId, qdef.id, correct, { tier: opts.tier || "Revision", firstTry: card._tries === 1, mode: opts.mode || "revision", source: q.source || qdef.source });
      });
      reveal.addEventListener("click", () => { worked.hidden = !worked.hidden; Diligent.renderMath(worked); });

      Diligent.renderMath(body);
    }
    draw();
    return card;
  }

  return { renderMath, loadProgress, saveProgress, markAttempt, topicScore, topicStanding, topicsToRevise, el, buildQuestionCard };
})();
